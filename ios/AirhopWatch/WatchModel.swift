// The watch app's state: the phone's latest, whether the phone is in reach,
// and where a panic request stands. Also the watch's WatchConnectivity
// session, since this is the one object alive for as long as the app is.
import Foundation
import Observation
import WatchConnectivity
import WidgetKit

// The phone's background task gives up within about 30 s, and its JS answers
// well inside that, so an answer later than this is not coming.
private let answerTimeout: Duration = .seconds(60)

// How long a background wake waits for WatchConnectivity to hand over what it
// woke the app for, before letting the system suspend it again.
private let deliveryWait: Duration = .seconds(5)

@MainActor
@Observable
final class WatchModel: NSObject {
  private(set) var state: WatchState?
  private(set) var reachable = false
  private(set) var panic: PanicStatus = .idle

  @ObservationIgnored private var timeout: Task<Void, Never>?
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
    panic = .sending
    session.sendMessage(
      [WatchLink.panicKey: id],
      replyHandler: { reply in
        let delivered = reply[WatchLink.deliveredKey] as? Bool ?? false
        Task { @MainActor in self.acknowledged(id, delivered: delivered) }
      },
      errorHandler: { _ in
        Task { @MainActor in
          if self.panic == .sending { self.panic = .finished(.phoneAway) }
        }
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

  private func acknowledged(_ id: String, delivered: Bool) {
    guard panic == .sending else { return }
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
    if let defaults {
      WatchStore.write(json, to: defaults)
      WidgetCenter.shared.reloadTimelines(ofKind: WatchStore.kind)
    }
    // A version this app cannot read clears the state, so the screen asks for
    // the phone app rather than showing a count it no longer trusts.
    state = WatchState(json: json)
    update(nil)
  }

  // Nil keeps the state and only re-checks a waiting request against it.
  private func update(_ next: WatchState?) {
    if let next { state = next }
    let status = panic.after(state)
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

  nonisolated func sessionReachabilityDidChange(_ session: WCSession) {
    let reachable = session.isReachable
    Task { @MainActor in self.reachable = reachable }
  }
}
