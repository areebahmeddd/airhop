// The Data Layer contract between this phone and Airhop on a Wear OS watch.
// The watch app is its own module with nothing shared at build time, so
// android/wear holds a copy of this file: a change here is a change there.
package org.onemindlabs.airhop.watch

internal object WatchLink {
    // One urgent DataItem the phone overwrites. The Data Layer keeps only the
    // newest, and syncs it to the watch whenever the two next meet.
    const val STATE_PATH = "/airhop/state"
    const val STATE_KEY = "json"

    // An RPC (MessageClient.sendRequest) the phone acknowledges at once, before
    // it acts, so the watch can tell a phone that has the request from one that
    // never got it. The answer itself comes back in the state.
    const val PANIC_PATH = "/airhop/panic"

    // The acknowledgment: the request reached a JS runtime that will answer it,
    // or it could not, so the watch asks for the app to be opened instead.
    val ACK_DELIVERED = byteArrayOf(1)
    val ACK_NOT_DELIVERED = byteArrayOf(0)

    // How long a delivered request waits for JS to take it. Past the watch's
    // own wait, so a slow cold start still answers, and short enough that the
    // wipe never lands as a surprise long after.
    const val REQUEST_TTL_MS = 90_000L

    private val REQUEST_ID = Regex("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

    // A request carries only its ID, a random UUID the watch matches the
    // answer against. Anything else is not from Airhop's watch app.
    fun requestId(bytes: ByteArray): String? {
        if (bytes.size != 36) return null
        val id = bytes.toString(Charsets.US_ASCII)
        return if (REQUEST_ID.matches(id)) id else null
    }
}
