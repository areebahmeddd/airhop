// The Data Layer contract between Airhop on this watch and Airhop on the phone.
// A copy of the phone's watch/WatchLink.kt, with nothing shared at build time:
// a change here is a change there.
package org.onemindlabs.airhop.wear

internal object WatchLink {
    const val STATE_PATH = "/airhop/state"
    const val STATE_KEY = "json"

    const val PANIC_PATH = "/airhop/panic"
    val ACK_DELIVERED = byteArrayOf(1)

    // What the phone declares in its res/values/wear.xml.
    const val PHONE_CAPABILITY = "airhop_phone"
}
