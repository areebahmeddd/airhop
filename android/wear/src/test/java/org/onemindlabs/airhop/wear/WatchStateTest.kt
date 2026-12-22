package org.onemindlabs.airhop.wear

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertSame
import org.junit.Test

class WatchStateTest {

    @Test
    fun theStateThePhoneSendsIsRead() {
        assertEquals(
            WatchState(4, null),
            WatchState.parse("""{"v":1,"unread":4}"""),
        )
    }

    @Test
    fun aPhoneWithNoIdentitySendsNoCount() {
        assertEquals(
            WatchState(null, PanicAnswer("abc", PanicOutcome.ERASED)),
            WatchState.parse("""{"v":1,"answer":{"id":"abc","outcome":"erased"}}"""),
        )
    }

    @Test
    fun anAnswerIsReadWithItsOutcome() {
        val state =
            WatchState.parse("""{"v":1,"unread":0,"answer":{"id":"abc","outcome":"keys_kept"}}""")

        assertEquals(PanicAnswer("abc", PanicOutcome.KEYS_KEPT), state?.answer)
    }

    @Test
    fun anAnswerWithAnUnknownOutcomeIsDropped() {
        val state =
            WatchState.parse("""{"v":1,"unread":0,"answer":{"id":"abc","outcome":"later"}}""")

        assertEquals(WatchState(0, null), state)
    }

    @Test
    fun anotherVersionReadsAsNoState() {
        assertNull(WatchState.parse("""{"v":2,"unread":4}"""))
        assertNull(WatchState.parse("""{"unread":4}"""))
    }

    @Test
    fun aMalformedStateReadsAsNoState() {
        assertNull(WatchState.parse(null))
        assertNull(WatchState.parse(""))
        assertNull(WatchState.parse("not json"))
        assertNull(WatchState.parse("""{"v":1,"unread":"many"}"""))
        assertNull(WatchState.parse("""{"v":1,"unread":-1}"""))
    }

    @Test
    fun aWaitEndsOnItsOwnAnswer() {
        for ((outcome, result) in
            listOf(
                PanicOutcome.ERASED to PanicResult.ERASED,
                PanicOutcome.KEYS_KEPT to PanicResult.KEYS_KEPT,
            )) {
            val state = WatchState(0, PanicAnswer("id", outcome))
            assertEquals(PanicStatus.Finished(result), PanicStatus.Waiting("id").after(state, null))
        }
    }

    @Test
    fun anEarlierRequestsAnswerDoesNotEndAWait() {
        val waiting = PanicStatus.Waiting("mine")
        val state = WatchState(2, PanicAnswer("earlier", PanicOutcome.ERASED))

        assertSame(waiting, waiting.after(state, null))
        assertSame(waiting, waiting.after(WatchState(2, null), null))
        assertSame(waiting, waiting.after(null, null))
    }

    @Test
    fun onlyAWaitOrAnUnconfirmedRequestIsEndedByAnAnswer() {
        val state = WatchState(0, PanicAnswer("id", PanicOutcome.ERASED))
        val away = PanicStatus.Finished(PanicResult.PHONE_AWAY)

        assertSame(PanicStatus.Idle, PanicStatus.Idle.after(state, "id"))
        assertSame(PanicStatus.Sending, PanicStatus.Sending.after(state, "id"))
        assertSame(away, away.after(state, "id"))
    }

    @Test
    fun aLateAnswerReplacesCouldNotConfirm() {
        val unconfirmed = PanicStatus.Finished(PanicResult.UNCONFIRMED)
        val state = WatchState(0, PanicAnswer("mine", PanicOutcome.ERASED))

        assertEquals(PanicStatus.Finished(PanicResult.ERASED), unconfirmed.after(state, "mine"))
        assertSame(unconfirmed, unconfirmed.after(state, "other"))
        assertSame(unconfirmed, unconfirmed.after(state, null))
    }
}
