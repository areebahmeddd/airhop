// The Data Layer contract with Airhop on the phone, whose watch/WatchLink.kt must
// match.
package org.onemindlabs.airhop.wear

internal object WatchLink {
    const val STATE_PATH = "/airhop/state"
    const val STATE_KEY = "json"

    const val PANIC_PATH = "/airhop/panic"
    val ACK_DELIVERED = byteArrayOf(1)

    // What the phone declares in its res/values/wear.xml.
    const val PHONE_CAPABILITY = "airhop_phone"
}
