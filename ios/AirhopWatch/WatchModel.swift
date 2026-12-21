// The watch app's state: the phone's latest, whether the phone is in reach,
// and where a panic request stands. Also the watch's WatchConnectivity
// session, since this is the one object alive for as long as the app is.
import Foundation
import Observation
import WatchConnectivity
import WidgetKit

// A request the phone has not acknowledged by now may still have reached it, so
// the watch cannot say either way.
private let sendTimeout: Duration = .seconds(15)

// The phone drops a request it has not taken within 90 s, so an answer much
// later than that is not coming. One that still lands replaces "Could not
// confirm" (PanicStatus.after).
private let answerTimeout: Duration = .seconds(90)

// How long a background wake waits for WatchConnectivity to hand over what it
// woke the app for, before letting the system suspend it again.
private let deliveryWait: Duration = .seconds(5)

@MainActor
@Observable
final class WatchModel: NSObject {
  private(set) var state: WatchState?
  // Nil until the session first reports, so the screen does not flash "Phone
  // not connected" while it activates.
  private(set) var reachable: Bool?
  private(set) var panic: PanicStatus = .idle

  @ObservationIgnored private var timeout: Task<Void, Never>?
  // The last request sent, whose answer may still land after the watch gave up.
  @ObservationIgnored private var request: String?
  @ObservationIgnored private let defaults = UserDefaults(suiteName: WatchStore.suiteName)

  override init() {
    super.init()
    state = defaults.flatMap(WatchStore.read(from:))
    WCSession.default.delegate = self
    WCSession.default.activate()
  }

  func requestWipe() {
    guard panic == .idle else { return }
    let session = WCSession.default
    guard session.activationState == .activated, session.isReachable else {
      panic = .finished(.phoneAway)
      return
    }
    let id = UUID().uuidString
    request = id
    panic = .sending
    timeout = Task {
      try? await Task.sleep(for: sendTimeout)
      if panic == .sending {
        panic = .finished(.unconfirmed)
        // The answer may already be here, ahead of the acknowledgment.
        update(nil)
      }
    }
    session.sendMessage(
      [WatchLink.panicKey: id],
      replyHandler: { reply in
        let delivered = reply[WatchLink.deliveredKey] as? Bool ?? false
        Task { @MainActor in self.acknowledged(id, delivered: delivered) }
      },
      errorHandler: { error in
        let code = (error as? WCError)?.code
        Task { @MainActor in self.failed(code) }
      }
    )
  }

  func dismissResult() {
    if case .finished = panic { panic = .idle }
  }

  // For a background wake: WatchConnectivity delivers what it woke the app for
  // through the delegate, and the system suspends the app when this returns.
  func waitForDelivery() async {
    let clock = ContinuousClock()
    let deadline = clock.now + deliveryWait
    while WCSession.default.activationState != .activated || WCSession.default.hasContentPending,
      clock.now < deadline
    {
      try? await Task.sleep(for: .milliseconds(100))
    }
  }

  // Only the errors that say the message never left mean the phone is away. A
  // reply that timed out or failed may follow a request the phone acted on.
  private func failed(_ code: WCError.Code?) {
    guard panic == .sending else { return }
    timeout?.cancel()
    switch code {
    case .notReachable, .deliveryFailed, .sessionNotActivated, .companionAppNotInstalled:
      panic = .finished(.phoneAway)
    default:
      panic = .finished(.unconfirmed)
      // The answer may already be here, ahead of the reply that failed.
      update(nil)
    }
  }

  private func acknowledged(_ id: String, delivered: Bool) {
    guard panic == .sending else { return }
    timeout?.cancel()
    // The phone refuses only a request it cannot read, which this app never
    // sends, so there is nothing more specific to say.
    guard delivered else {
      panic = .finished(.unconfirmed)
      return
    }
    panic = .waiting(id: id)
    // The answer may have landed before the acknowledgment did.
    update(nil)
    timeout = Task {
      try? await Task.sleep(for: answerTimeout)
      if panic == .waiting(id: id) { panic = .finished(.unconfirmed) }
    }
  }

  private func receive(_ json: String?) {
    guard let json else { return }
    // A version this app cannot read clears the state, so the screen asks for
    // the phone app rather than showing a count it no longer trusts.
    let next = WatchState(json: json)
    if let defaults {
      let shown = WatchStore.read(from: defaults)?.unread
      WatchStore.write(json, to: defaults)
      // The complication shows only the count, and reloads come from a daily
      // budget, so a new permission or answer does not spend one.
      if next?.unread != shown {
        WidgetCenter.shared.reloadTimelines(ofKind: WatchStore.kind)
      }
    }
    state = next
    update(nil)
  }

  // Nil keeps the state and only re-checks a waiting request against it.
  private func update(_ next: WatchState?) {
    if let next { state = next }
    let status = panic.after(state, request: request)
    if status != panic, case .finished = status { timeout?.cancel() }
    panic = status
  }
}

extension WatchModel: WCSessionDelegate {
  nonisolated func session(
    _ session: WCSession,
    activationDidCompleteWith activationState: WCSessionActivationState,
    error: Error?
  ) {
    let json = session.receivedApplicationContext[WatchLink.stateKey] as? String
    let reachable = session.isReachable
    Task { @MainActor in
      self.reachable = reachable
      self.receive(json)
    }
  }

  nonisolated func session(
    _ session: WCSession,
    didReceiveApplicationContext applicationContext: [String: Any]
  ) {
    let json = applicationContext[WatchLink.stateKey] as? String
    Task { @MainActor in self.receive(json) }
  }

  // The same state, sent as a message while the watch app is on screen, since
  // an application context lands when the system finds it convenient.
  nonisolated func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
    let json = message[WatchLink.stateKey] as? String
    Task { @MainActor in self.receive(json) }
  }

  nonisolated func sessionReachabilityDidChange(_ session: WCSession) {
    let reachable = session.isReachable
    Task { @MainActor in self.reachable = reachable }
  }
}
