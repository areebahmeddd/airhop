// The state the phone sends (src/services/watch-link.ts), the panic flow it
// drives, and where the watch keeps the last one for its complication.
//
// Compiled into the watch app, the watch widget extension and the test
// package. The same rules as WatchState.kt on Wear OS, so the two watches read
// a state alike.
//
// Its own folder because Package.swift builds it, and SwiftPM reads every
// *.lproj under a target path as a resource.
import Foundation

// Must match WatchConst in AirhopWatchModule.swift on the phone.
enum WatchLink {
  static let stateKey = "json"
  static let panicKey = "panic"
  static let deliveredKey = "delivered"
}

enum WatchStore {
  // The App Group the watch app and AirhopWatchWidget.appex share. The phone
  // app's group by name, but the watch has its own container: nothing here
  // reaches the phone's store, or the reverse.
  static let suiteName = "group.org.onemindlabs.airhop"

  // The widget's kind, which the app names when it asks for a reload.
  static let kind = "AirhopWatchUnread"

  private static let stateKey = "watchState"

  static func read(from defaults: UserDefaults) -> WatchState? {
    WatchState(json: defaults.string(forKey: stateKey))
  }

  static func write(_ json: String, to defaults: UserDefaults) {
    defaults.set(json, forKey: stateKey)
  }
}

enum PanicOutcome: String {
  case erased
  case keysKept = "keys_kept"
  case refused
}

struct PanicAnswer: Equatable {
  let id: String
  let outcome: PanicOutcome
}

struct WatchState: Equatable {
  // Must match STATE_VERSION in watch-link.ts. Any other version reads as no
  // state, which asks for the phone app to be opened, since an update there is
  // what brings the two back in step.
  static let version = 1

  let unread: Int
  let panicAllowed: Bool
  let answer: PanicAnswer?

  init(unread: Int, panicAllowed: Bool, answer: PanicAnswer?) {
    self.unread = unread
    self.panicAllowed = panicAllowed
    self.answer = answer
  }

  init?(json: String?) {
    guard
      let data = json?.data(using: .utf8),
      let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
      root["v"] as? Int == Self.version,
      let unread = root["unread"] as? Int,
      unread >= 0,
      let panic = root["panic"] as? Bool
    else { return nil }
    self.unread = unread
    self.panicAllowed = panic
    self.answer = (root["answer"] as? [String: Any]).flatMap { answer in
      guard
        let id = answer["id"] as? String,
        !id.isEmpty,
        let outcome = (answer["outcome"] as? String).flatMap(PanicOutcome.init(rawValue:))
      else { return nil }
      return PanicAnswer(id: id, outcome: outcome)
    }
  }
}

// How a panic request ended, as the watch reports it.
enum PanicResult: Equatable {
  case erased
  case keysKept
  case refused
  // Acknowledged, but no answer came back in time.
  case unconfirmed
  // The request never reached the phone.
  case phoneAway
}

enum PanicStatus: Equatable {
  case idle
  case sending
  case waiting(id: String)
  case finished(PanicResult)

  // A wait ends only on the answer to its own request: the state keeps the
  // last answer, so one to an earlier request may still be riding on it. The
  // answer to `request` also replaces "Could not confirm" when it arrives late,
  // after a wrist down or a slow phone outlasted the watch's patience.
  func after(_ state: WatchState?, request: String?) -> PanicStatus {
    let id: String?
    switch self {
    case .waiting(let waiting): id = waiting
    case .finished(.unconfirmed): id = request
    default: id = nil
    }
    guard let id, let answer = state?.answer, answer.id == id else { return self }
    switch answer.outcome {
    case .erased: return .finished(.erased)
    case .keysKept: return .finished(.keysKept)
    case .refused: return .finished(.refused)
    }
  }
}
