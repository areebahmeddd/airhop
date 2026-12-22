import XCTest

@testable import AirhopWatchState

// The same cases as WatchStateTest.kt.
final class WatchStateTests: XCTestCase {

  func testTheStateThePhoneSendsIsRead() {
    XCTAssertEqual(
      WatchState(json: #"{"v":1,"unread":4}"#),
      WatchState(unread: 4, answer: nil)
    )
  }

  func testAPhoneWithNoIdentitySendsNoCount() {
    let state = WatchState(
      json: #"{"v":1,"answer":{"id":"abc","outcome":"erased"}}"#)

    XCTAssertEqual(
      state, WatchState(unread: nil, answer: PanicAnswer(id: "abc", outcome: .erased)))
  }

  func testAnAnswerIsReadWithItsOutcome() {
    let state = WatchState(
      json: #"{"v":1,"unread":0,"answer":{"id":"abc","outcome":"keys_kept"}}"#)

    XCTAssertEqual(state?.answer, PanicAnswer(id: "abc", outcome: .keysKept))
  }

  func testAnAnswerWithAnUnknownOutcomeIsDropped() {
    let state = WatchState(
      json: #"{"v":1,"unread":0,"answer":{"id":"abc","outcome":"later"}}"#)

    XCTAssertEqual(state, WatchState(unread: 0, answer: nil))
  }

  func testAnotherVersionReadsAsNoState() {
    XCTAssertNil(WatchState(json: #"{"v":2,"unread":4}"#))
    XCTAssertNil(WatchState(json: #"{"unread":4}"#))
  }

  func testAMalformedStateReadsAsNoState() {
    XCTAssertNil(WatchState(json: nil))
    XCTAssertNil(WatchState(json: ""))
    XCTAssertNil(WatchState(json: "not json"))
    XCTAssertNil(WatchState(json: #"{"v":1,"unread":"4"}"#))
    XCTAssertNil(WatchState(json: #"{"v":1,"unread":-1}"#))
  }

  func testAWaitEndsOnItsOwnAnswer() {
    let cases: [(PanicOutcome, PanicResult)] = [
      (.erased, .erased),
      (.keysKept, .keysKept),
    ]
    for (outcome, result) in cases {
      let state = WatchState(
        unread: 0, answer: PanicAnswer(id: "id", outcome: outcome))
      XCTAssertEqual(PanicStatus.waiting(id: "id").after(state, request: nil), .finished(result))
    }
  }

  func testAnEarlierRequestsAnswerDoesNotEndAWait() {
    let waiting = PanicStatus.waiting(id: "mine")
    let state = WatchState(
      unread: 2, answer: PanicAnswer(id: "earlier", outcome: .erased))

    XCTAssertEqual(waiting.after(state, request: nil), waiting)
    XCTAssertEqual(
      waiting.after(WatchState(unread: 2, answer: nil), request: nil), waiting)
    XCTAssertEqual(waiting.after(nil, request: nil), waiting)
  }

  func testOnlyAWaitOrAnUnconfirmedRequestIsEndedByAnAnswer() {
    let state = WatchState(
      unread: 0, answer: PanicAnswer(id: "id", outcome: .erased))

    XCTAssertEqual(PanicStatus.idle.after(state, request: "id"), .idle)
    XCTAssertEqual(PanicStatus.sending.after(state, request: "id"), .sending)
    XCTAssertEqual(
      PanicStatus.finished(.phoneAway).after(state, request: "id"), .finished(.phoneAway))
  }

  func testALateAnswerReplacesCouldNotConfirm() {
    let unconfirmed = PanicStatus.finished(.unconfirmed)
    let state = WatchState(
      unread: 0, answer: PanicAnswer(id: "mine", outcome: .erased))

    XCTAssertEqual(unconfirmed.after(state, request: "mine"), .finished(.erased))
    XCTAssertEqual(unconfirmed.after(state, request: "other"), unconfirmed)
    XCTAssertEqual(unconfirmed.after(state, request: nil), unconfirmed)
  }

  func testTheStoreKeepsTheLastState() {
    let defaults = UserDefaults(suiteName: #function)!
    defer { defaults.removePersistentDomain(forName: #function) }

    XCTAssertNil(WatchStore.read(from: defaults))
    WatchStore.write(#"{"v":1,"unread":7}"#, to: defaults)
    XCTAssertEqual(
      WatchStore.read(from: defaults), WatchState(unread: 7, answer: nil))
  }
}
