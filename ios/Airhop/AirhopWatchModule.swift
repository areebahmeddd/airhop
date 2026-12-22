// The phone's end of WatchConnectivity, for Airhop on Apple Watch. Carries the
// state watch-link.ts builds to the watch and holds the watch's panic request
// until JS takes it, reading neither.
//
// The session outlives any JS runtime: the app delegate activates it at launch.

import Foundation
import React
import UIKit
import WatchConnectivity

// Must match WatchLink in the watch app's State/WatchState.swift.
enum WatchConst {
  static let stateKey = "json"
  static let panicKey = "panic"
  static let deliveredKey = "delivered"

  static let panicRequestedEvent = "AirhopWatch.panicRequested"

  // As long as the watch waits for an answer, so a wipe never lands after it
  // gave up.
  static let requestTTL: Duration = .seconds(90)
}

final class AirhopWatchSession: NSObject, WCSessionDelegate {
  static let shared = AirhopWatchSession()

  // WatchConnectivity and JS call in on different queues, so mutable state is
  // touched only here.
  private let queue = DispatchQueue(label: "org.onemindlabs.airhop.watch")
  private var latestState: String?
  // A clock that runs through sleep.
  private var pendingRequest: (id: String, at: ContinuousClock.Instant)?
  private var onRequest: (@MainActor () -> Void)?

  // Main thread only.
  private var backgroundTask: UIBackgroundTaskIdentifier = .invalid

  private weak var listener: AirhopWatchModule?

  private override init() {
    super.init()
  }

  // `onRequest` starts React Native when a request relaunched the app with none.
  func activate(onRequest: @escaping @MainActor () -> Void) {
    guard WCSession.isSupported() else { return }
    queue.sync { self.onRequest = onRequest }
    WCSession.default.delegate = self
    WCSession.default.activate()
  }

  var isSupported: Bool { WCSession.isSupported() }

  func attach(_ module: AirhopWatchModule) {
    queue.sync { listener = module }
  }

  func detach(_ module: AirhopWatchModule) {
    queue.sync {
      if listener === module { listener = nil }
    }
  }

  // Kept as well as sent: a context set before activation completes, or with no
  // watch app installed, is lost.
  func setState(_ json: String) {
    queue.async {
      self.latestState = json
      self.sendLatest()
    }
  }

  func takePanicRequest() -> String? {
    queue.sync {
      defer { pendingRequest = nil }
      guard let request = pendingRequest, request.at.duration(to: .now) <= WatchConst.requestTTL
      else { return nil }
      return request.id
    }
  }

  // Queued behind the answer JS just pushed, so it is sent before iOS may
  // suspend the app. A request that landed since keeps the task.
  func endPanicRequestAfterPending(_ done: @escaping () -> Void) {
    queue.async {
      let waiting = self.pendingRequest != nil
      Task { @MainActor in
        if !waiting { self.endPanicRequest() }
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
    try? session.updateApplicationContext([WatchConst.stateKey: latestState])
    // A context lands when the system finds it convenient, and a watch app on
    // screen may be waiting on a panic answer.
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

  func sessionWatchStateDidChange(_ session: WCSession) {
    queue.async { self.sendLatest() }
  }

  func sessionDidBecomeInactive(_ session: WCSession) {}

  // The user switched watches; activating again connects to the new one.
  func sessionDidDeactivate(_ session: WCSession) {
    WCSession.default.activate()
  }

  func session(
    _ session: WCSession,
    didReceiveMessage message: [String: Any],
    replyHandler: @escaping ([String: Any]) -> Void
  ) {
    // Only the watch's own spelling, since it matches the answer by string.
    guard
      let id = message[WatchConst.panicKey] as? String,
      UUID(uuidString: id)?.uuidString == id
    else {
      replyHandler([WatchConst.deliveredKey: false])
      return
    }
    let start = queue.sync {
      pendingRequest = (id, .now)
      return onRequest
    }
    Task { @MainActor in
      // iOS suspends a background relaunch within seconds, sooner than a wipe
      // takes. JS ends this once it has answered.
      if self.backgroundTask == .invalid {
        self.backgroundTask = UIApplication.shared.beginBackgroundTask(
          withName: "Airhop watch panic"
        ) {
          // UIKit calls this on the main thread.
          MainActor.assumeIsolated { AirhopWatchSession.shared.endPanicRequest() }
        }
      }
      start?()
      self.queue.sync { self.listener }?.panicRequested()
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
    AirhopWatchSession.shared.attach(self)
  }

  override func stopObserving() {
    AirhopWatchSession.shared.detach(self)
  }

  // With the runtime gone there is nobody to tell, and the next one asks on
  // start.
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
    // A bare nil reaches JS as undefined, not the null the spec promises.
    resolve(AirhopWatchSession.shared.takePanicRequest() ?? NSNull())
  }

  @objc(endPanicRequest:rejecter:)
  func endPanicRequest(
    _ resolve: @escaping RCTPromiseResolveBlock,
    rejecter reject: @escaping RCTPromiseRejectBlock
  ) {
    AirhopWatchSession.shared.endPanicRequestAfterPending { resolve(nil) }
  }
}
