import XCTest

@testable import AirhopWatchState

// The same cases as WatchStateTest.kt, so the two watches are held to one
// reading of the phone's state.
final class WatchStateTests: XCTestCase {

  // MARK: Parsing

  func testTheStateThePhoneSendsIsRead() {
    XCTAssertEqual(
      WatchState(json: #"{"v":1,"unread":4,"panic":true}"#),
      WatchState(unread: 4, panicAllowed: true, answer: nil)
    )
  }

  func testAnAnswerIsReadWithItsOutcome() {
    let state = WatchState(
      json: #"{"v":1,"unread":0,"panic":false,"answer":{"id":"abc","outcome":"keys_kept"}}"#)

    XCTAssertEqual(state?.answer, PanicAnswer(id: "abc", outcome: .keysKept))
  }

  func testAnAnswerWithAnUnknownOutcomeIsDropped() {
    let state = WatchState(
      json: #"{"v":1,"unread":0,"panic":false,"answer":{"id":"abc","outcome":"later"}}"#)

    XCTAssertEqual(state, WatchState(unread: 0, panicAllowed: false, answer: nil))
  }

  func testAnotherVersionReadsAsNoState() {
    XCTAssertNil(WatchState(json: #"{"v":2,"unread":4,"panic":true}"#))
    XCTAssertNil(WatchState(json: #"{"unread":4,"panic":true}"#))
  }

  func testAMalformedStateReadsAsNoState() {
    XCTAssertNil(WatchState(json: nil))
    XCTAssertNil(WatchState(json: ""))
    XCTAssertNil(WatchState(json: "not json"))
    XCTAssertNil(WatchState(json: #"{"v":1,"panic":true}"#))
    XCTAssertNil(WatchState(json: #"{"v":1,"unread":-1,"panic":true}"#))
  }

  // MARK: The panic flow

  func testAWaitEndsOnTheAnswerToItsOwnRequest() {
    let state = WatchState(
      unread: 0, panicAllowed: false, answer: PanicAnswer(id: "mine", outcome: .erased))

    XCTAssertEqual(PanicStatus.waiting(id: "mine").after(state, request: nil), .finished(.erased))
  }

  func testAnEarlierRequestsAnswerDoesNotEndAWait() {
    let waiting = PanicStatus.waiting(id: "mine")
    let state = WatchState(
      unread: 2, panicAllowed: true, answer: PanicAnswer(id: "earlier", outcome: .erased))

    XCTAssertEqual(waiting.after(state, request: nil), waiting)
    XCTAssertEqual(
      waiting.after(WatchState(unread: 2, panicAllowed: true, answer: nil), request: nil), waiting)
    XCTAssertEqual(waiting.after(nil, request: nil), waiting)
  }

  func testEveryOutcomeMapsToItsResult() {
    let cases: [(PanicOutcome, PanicResult)] = [
      (.erased, .erased),
      (.keysKept, .keysKept),
      (.refused, .refused),
    ]
    for (outcome, result) in cases {
      let state = WatchState(
        unread: 0, panicAllowed: true, answer: PanicAnswer(id: "id", outcome: outcome))
      XCTAssertEqual(PanicStatus.waiting(id: "id").after(state, request: nil), .finished(result))
    }
  }

  func testOnlyAWaitOrAnUnconfirmedRequestIsEndedByAnAnswer() {
    let state = WatchState(
      unread: 0, panicAllowed: true, answer: PanicAnswer(id: "id", outcome: .erased))

    XCTAssertEqual(PanicStatus.idle.after(state, request: "id"), .idle)
    XCTAssertEqual(PanicStatus.sending.after(state, request: "id"), .sending)
    XCTAssertEqual(
      PanicStatus.finished(.phoneAway).after(state, request: "id"), .finished(.phoneAway))
  }

  func testALateAnswerReplacesCouldNotConfirm() {
    let unconfirmed = PanicStatus.finished(.unconfirmed)
    let state = WatchState(
      unread: 0, panicAllowed: false, answer: PanicAnswer(id: "mine", outcome: .erased))

    XCTAssertEqual(unconfirmed.after(state, request: "mine"), .finished(.erased))
    XCTAssertEqual(unconfirmed.after(state, request: "other"), unconfirmed)
    XCTAssertEqual(unconfirmed.after(state, request: nil), unconfirmed)
  }

  // MARK: The store

  func testTheStoreKeepsTheLastState() {
    let defaults = UserDefaults(suiteName: #function)!
    defer { defaults.removePersistentDomain(forName: #function) }

    XCTAssertNil(WatchStore.read(from: defaults))
    WatchStore.write(#"{"v":1,"unread":7,"panic":false}"#, to: defaults)
    XCTAssertEqual(
      WatchStore.read(from: defaults), WatchState(unread: 7, panicAllowed: false, answer: nil))
  }
}
