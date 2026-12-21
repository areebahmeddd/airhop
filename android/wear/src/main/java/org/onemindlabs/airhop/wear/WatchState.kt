// The state the phone sends (src/services/watch-link.ts) and the panic flow it
// drives. Pure, so a unit test covers both without a watch.
package org.onemindlabs.airhop.wear

import org.json.JSONException
import org.json.JSONObject

// Must match STATE_VERSION in watch-link.ts. Any other version reads as no
// state, which asks for the phone app to be opened, since an update there
// is what brings the two back in step.
private const val STATE_VERSION = 1

enum class PanicOutcome(val wire: String) {
    ERASED("erased"),
    KEYS_KEPT("keys_kept"),
    REFUSED("refused"),
}

data class PanicAnswer(val id: String, val outcome: PanicOutcome)

data class WatchState(val unread: Int, val panicAllowed: Boolean, val answer: PanicAnswer?) {
    companion object {
        fun parse(json: String?): WatchState? {
            if (json == null) return null
            return try {
                val root = JSONObject(json)
                if (root.optInt("v") != STATE_VERSION) return null
                val unread = root.getInt("unread")
                if (unread < 0) return null
                WatchState(
                    unread,
                    root.getBoolean("panic"),
                    parseAnswer(root.optJSONObject("answer")),
                )
            } catch (e: JSONException) {
                null
            }
        }

        private fun parseAnswer(answer: JSONObject?): PanicAnswer? {
            if (answer == null) return null
            val id = answer.optString("id")
            val outcome =
                PanicOutcome.entries.firstOrNull { it.wire == answer.optString("outcome") }
            return if (id.isEmpty() || outcome == null) null else PanicAnswer(id, outcome)
        }
    }
}

// How a panic request ended, as the watch reports it.
enum class PanicResult {
    ERASED,
    KEYS_KEPT,
    REFUSED,
    // Acknowledged, but no answer came back in time.
    UNCONFIRMED,
    // The request never reached the phone.
    PHONE_AWAY,
    // It reached the phone, which could not start Airhop to answer it.
    OPEN_PHONE,
}

sealed interface PanicStatus {
    data object Idle : PanicStatus

    data object Sending : PanicStatus

    data class Waiting(val id: String) : PanicStatus

    data class Finished(val result: PanicResult) : PanicStatus
}

// A wait ends only on the answer to its own request: the state keeps the last
// answer, so one to an earlier request may still be riding on it. The answer to
// `request` also replaces "Could not confirm" when it arrives late, after a slow
// phone outlasted the watch's patience.
fun PanicStatus.after(state: WatchState?, request: String?): PanicStatus {
    val id =
        when (this) {
            is PanicStatus.Waiting -> id
            PanicStatus.Finished(PanicResult.UNCONFIRMED) -> request
            else -> null
        } ?: return this
    val answer = state?.answer ?: return this
    if (answer.id != id) return this
    val result =
        when (answer.outcome) {
            PanicOutcome.ERASED -> PanicResult.ERASED
            PanicOutcome.KEYS_KEPT -> PanicResult.KEYS_KEPT
            PanicOutcome.REFUSED -> PanicResult.REFUSED
        }
    return PanicStatus.Finished(result)
}
