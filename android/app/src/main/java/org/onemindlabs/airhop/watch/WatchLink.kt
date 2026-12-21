// The Data Layer contract with Airhop on Wear OS. android/wear holds a copy, with
// nothing shared at build time: a change here is a change there.
package org.onemindlabs.airhop.watch

internal object WatchLink {
    // One DataItem the phone overwrites; the watch gets the newest when in reach.
    const val STATE_PATH = "/airhop/state"
    const val STATE_KEY = "json"

    // A request the phone acknowledges before it acts; the answer comes back in
    // the state.
    const val PANIC_PATH = "/airhop/panic"

    // Whether a JS task will answer, or the watch should ask for the app.
    val ACK_DELIVERED = byteArrayOf(1)
    val ACK_NOT_DELIVERED = byteArrayOf(0)

    // How long a request waits for JS: enough for a cold start, too short for a
    // wipe to land as a surprise.
    const val REQUEST_TTL_MS = 90_000L

    private val REQUEST_ID = Regex("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

    // A request is only its ID, a lowercase UUID; anything else is rejected.
    fun requestId(bytes: ByteArray): String? {
        if (bytes.size != 36) return null
        val id = bytes.toString(Charsets.US_ASCII)
        return if (REQUEST_ID.matches(id)) id else null
    }
}
