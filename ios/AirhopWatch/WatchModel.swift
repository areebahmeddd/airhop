// The watch app's state: the phone's latest, whether the phone is in reach,
// and where a panic request stands.
import Foundation
import Observation
import WatchConnectivity
import WidgetKit

// A request not acknowledged by now may still have reached the phone.
private let sendTimeout: Duration = .seconds(15)

// The phone drops a request it has not taken within 90 s.
private let answerTimeout: Duration = .seconds(90)

// How long a background wake waits for the state it was woken for.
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
      guard (try? await Task.sleep(for: sendTimeout)) != nil, panic == .sending else { return }
      panic = .finished(.unconfirmed)
      recheckPanic()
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

  // Holds a background wake open until the delegate has the state: the system
  // suspends the app when this returns.
  func waitForDelivery() async {
    let clock = ContinuousClock()
    let deadline = clock.now + deliveryWait
    while WCSession.default.activationState != .activated || WCSession.default.hasContentPending,
      clock.now < deadline
    {
      try? await Task.sleep(for: .milliseconds(100))
    }
    // Lets the last delivery's hop to the main actor run first.
    await Task.yield()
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
      recheckPanic()
    }
  }

  private func acknowledged(_ id: String, delivered: Bool) {
    guard panic == .sending else { return }
    timeout?.cancel()
    guard delivered else {
      panic = .finished(.unconfirmed)
      return
    }
    panic = .waiting(id: id)
    timeout = Task {
      guard (try? await Task.sleep(for: answerTimeout)) != nil, panic == .waiting(id: id) else {
        return
      }
      panic = .finished(.unconfirmed)
    }
    recheckPanic()
  }

  private func receive(_ json: String?) {
    guard let json else { return }
    let next = WatchState(json: json)
    if let defaults {
      let shown = WatchStore.read(from: defaults)?.unread
      WatchStore.write(json, to: defaults)
      // Reloads come from a daily budget, and the complication shows only the
      // count.
      if next?.unread != shown {
        WidgetCenter.shared.reloadTimelines(ofKind: WatchStore.kind)
      }
    }
    state = next
    recheckPanic()
  }

  // The answer can land before the acknowledgment, or after the wait gave up.
  private func recheckPanic() {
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

  // The same state, sent at once while the watch app is on screen.
  nonisolated func session(_ session: WCSession, didReceiveMessage message: [String: Any]) {
    let json = message[WatchLink.stateKey] as? String
    Task { @MainActor in self.receive(json) }
  }

  nonisolated func sessionReachabilityDidChange(_ session: WCSession) {
    let reachable = session.isReachable
    Task { @MainActor in self.reachable = reachable }
  }
}
