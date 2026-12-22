// The Data Layer contract with Airhop on Wear OS, whose WatchLink.kt must match.
package org.onemindlabs.airhop.watch

internal object WatchLink {
    const val STATE_PATH = "/airhop/state"
    const val STATE_KEY = "json"

    const val PANIC_PATH = "/airhop/panic"

    // Whether a JS task will answer, or the watch should ask for the app.
    val ACK_DELIVERED = byteArrayOf(1)
    val ACK_NOT_DELIVERED = byteArrayOf(0)

    // As long as the watch waits for an answer, so a wipe never lands after it
    // gave up.
    const val REQUEST_TTL_MS = 90_000L

    private val REQUEST_ID = Regex("[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}")

    fun requestId(bytes: ByteArray): String? {
        if (bytes.size != 36) return null
        val id = bytes.toString(Charsets.US_ASCII)
        return if (REQUEST_ID.matches(id)) id else null
    }
}
