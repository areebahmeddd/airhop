// The phone's end of WatchConnectivity, for Airhop on Apple Watch.
//
// Carries the state string src/services/watch-link.ts builds down to the watch
// and holds the panic request the watch sent until JS takes it. Reads neither:
// the payload is opaque here, and whether a request is honored is decided in
// TypeScript. Mirrors AirhopWatchModule.kt, which does the same over the Wear
// OS Data Layer.
//
// The session lives in AirhopWatchSession, activated from the app delegate at
// launch: iOS relaunches the app in the background for a watch message and
// delivers it to whichever delegate is set by then, which is before JS exists.

import Foundation
import React
import UIKit
import WatchConnectivity

// Must match WatchLink in the watch app's State/WatchState.swift.
enum WatchConst {
  // The application context's one key. iOS keeps only the newest context and
  // hands it to the watch when the two next meet.
  static let stateKey = "json"
  // A message carrying a panic request's ID, a random UUID the watch matches
  // the answer against. The reply acknowledges it before the phone acts.
  static let panicKey = "panic"
  static let deliveredKey = "delivered"

  static let panicRequestedEvent = "AirhopWatch.panicRequested"

  // How long a delivered request waits for JS to take it. Past the watch's own
  // wait, so a slow cold start still answers, and short enough that the wipe
  // never lands as a surprise long after.
  static let requestTTL: Duration = .seconds(90)
}

final class AirhopWatchSession: NSObject, WCSessionDelegate {
  static let shared = AirhopWatchSession()

  // WatchConnectivity calls its delegate on a background queue of its own, and
  // JS calls in on another, so everything mutable is touched here only.
  private let queue = DispatchQueue(label: "org.onemindlabs.airhop.watch")
  private var latestState: String?
  // The request and when it arrived, on a clock that runs through sleep.
  private var pendingRequest: (id: String, at: ContinuousClock.Instant)?
  private var onRequest: (@MainActor () -> Void)?

  // Main thread only.
  private var backgroundTask: UIBackgroundTaskIdentifier = .invalid

  // Weak: the module a JS listener is attached to, nil while none is.
  weak var listener: AirhopWatchModule?

  private override init() {
    super.init()
  }

  // Called from the app delegate at launch. `onRequest` runs on the main thread
  // when a request arrives, so a background relaunch can start what answers it.
  func activate(onRequest: @escaping @MainActor () -> Void) {
    guard WCSession.isSupported() else { return }
    queue.sync { self.onRequest = onRequest }
    WCSession.default.delegate = self
    WCSession.default.activate()
  }

  var isSupported: Bool { WCSession.isSupported() }

  // Kept, then sent when it can be: a context set before activation completes,
  // or with no watch app installed, throws and is gone.
  func setState(_ json: String) {
    queue.async {
      self.latestState = json
      self.sendLatest()
    }
  }

  func takePanicRequest() -> String? {
    queue.sync {
      defer { pendingRequest = nil }
      // A request is never queued: one JS did not take in time is dropped.
      guard let request = pendingRequest, request.at.duration(to: .now) <= WatchConst.requestTTL
      else { return nil }
      return request.id
    }
  }

  // Behind any state already handed to `queue`, so the answer JS pushed just
  // before is with WatchConnectivity before iOS may suspend the app.
  func endPanicRequestAfterPending(_ done: @escaping () -> Void) {
    queue.async {
      Task { @MainActor in
        self.endPanicRequest()
        done()
      }
    }
  }

  @MainActor
  func endPanicRequest() {
    guard backgroundTask != .invalid else { return }
    UIApplication.shared.endBackgroundTask(backgroundTask)
    backgroundTask = .invalid
  }

  // On `queue`.
  private func sendLatest() {
    let session = WCSession.default
    guard
      let latestState,
      session.activationState == .activated,
      session.isPaired,
      session.isWatchAppInstalled
    else { return }
    // Throws only for the states the guard has ruled out, or one that changed
    // since; the next sessionWatchStateDidChange sends it again.
    try? session.updateApplicationContext([WatchConst.stateKey: latestState])
    // A context lands when the system finds it convenient. A watch app on
    // screen, which may be waiting on a panic answer, gets it now as well.
    if session.isReachable {
      session.sendMessage([WatchConst.stateKey: latestState], replyHandler: nil)
    }
  }

  // MARK: WCSessionDelegate

  func session(
    _ session: WCSession,
    activationDidCompleteWith activationState: WCSessionActivationState,
    error: Error?
  ) {
    queue.async { self.sendLatest() }
  }

  // A watch paired, unpaired, or installed or removed Airhop.
  func sessionWatchStateDidChange(_ session: WCSession) {
    queue.async { self.sendLatest() }
  }

  func sessionDidBecomeInactive(_ session: WCSession) {}

  // The user switched to another watch. Apple's documented response is to
  // activate again, which connects the session to the new one.
  func sessionDidDeactivate(_ session: WCSession) {
    WCSession.default.activate()
  }

  func session(
    _ session: WCSession,
    didReceiveMessage message: [String: Any],
    replyHandler: @escaping ([String: Any]) -> Void
  ) {
    // One spelling per ID, as the watch generates it, so the answer it waits
    // for carries the same string back.
    guard
      let id = message[WatchConst.panicKey] as? String,
      UUID(uuidString: id)?.uuidString == id
    else {
      replyHandler([WatchConst.deliveredKey: false])
      return
    }
    // One slot: a second request before the first is answered replaces it, and
    // the first watch's wait times out into "Could not confirm".
    let start = queue.sync {
      pendingRequest = (id, .now)
      return onRequest
    }
    Task { @MainActor in
      // Time to start React Native and wipe while iOS would otherwise suspend
      // a background relaunch within seconds. JS ends it when it has answered.
      if self.backgroundTask == .invalid {
        self.backgroundTask = UIApplication.shared.beginBackgroundTask(
          withName: "Airhop watch panic"
        ) {
          // UIKit calls the expiration handler on the main thread.
          MainActor.assumeIsolated { AirhopWatchSession.shared.endPanicRequest() }
        }
      }
      start?()
      self.listener?.panicRequested()
    }
    replyHandler([WatchConst.deliveredKey: true])
  }
}

@objc(AirhopWatchModule)
final class AirhopWatchModule: RCTEventEmitter {

  @objc override static func requiresMainQueueSetup() -> Bool { false }

  override func supportedEvents() -> [String]! {
    [WatchConst.panicRequestedEvent]
  }

  override func startObserving() {
    AirhopWatchSession.shared.listener = self
  }

  override func stopObserving() {
    if AirhopWatchSession.shared.listener === self {
      AirhopWatchSession.shared.listener = nil
    }
  }

  // A departed runtime traps on send; JS asks for the request itself on start.
  func panicRequested() {
    guard bridge != nil else { return }
    sendEvent(withName: WatchConst.panicRequestedEvent, body: [:])
  }

  // MARK: Exported

  @objc(setState:resolver:rejecter:)
  func setState(
    _ json: String,
    resolve: @escaping RCTPromiseResolveBlock,
    reject: @escaping RCTPromiseRejectBlock
  ) {
    guard AirhopWatchSession.shared.isSupported else {
      reject("UNSUPPORTED", "WatchConnectivity is not supported on this device", nil)
      return
    }
    AirhopWatchSession.shared.setState(json)
    resolve(nil)
  }

  @objc(takePanicRequest:rejecter:)
  func takePanicRequest(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    resolve(AirhopWatchSession.shared.takePanicRequest())
  }

  @objc(endPanicRequest:rejecter:)
  func endPanicRequest(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    AirhopWatchSession.shared.endPanicRequestAfterPending { resolve(nil) }
  }
}
