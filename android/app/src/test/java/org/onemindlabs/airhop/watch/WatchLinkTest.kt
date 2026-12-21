package org.onemindlabs.airhop.watch

import java.util.UUID
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class WatchLinkTest {

    @Test
    fun aRandomUuidIsARequestId() {
        val id = UUID.randomUUID().toString()

        assertEquals(id, WatchLink.requestId(id.toByteArray(Charsets.US_ASCII)))
    }

    @Test
    fun anEmptyRequestIsRefused() {
        assertNull(WatchLink.requestId(ByteArray(0)))
    }

    @Test
    fun aRequestOfTheWrongLengthIsRefused() {
        val id = UUID.randomUUID().toString()

        assertNull(WatchLink.requestId("$id ".toByteArray(Charsets.US_ASCII)))
        assertNull(WatchLink.requestId(id.dropLast(1).toByteArray(Charsets.US_ASCII)))
    }

    @Test
    fun thirtySixBytesThatAreNotAUuidAreRefused() {
        assertNull(WatchLink.requestId(ByteArray(36) { 'a'.code.toByte() }))
        assertNull(
            WatchLink.requestId(
                "zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz".toByteArray(Charsets.US_ASCII)
            )
        )
    }

    @Test
    fun anUppercaseUuidIsRefused() {
        // The watch sends Java's lowercase form; one ID has one spelling.
        val id = UUID.randomUUID().toString().uppercase()

        assertNull(WatchLink.requestId(id.toByteArray(Charsets.US_ASCII)))
    }

    @Test
    fun theAcknowledgmentsDiffer() {
        assertEquals(1, WatchLink.ACK_DELIVERED.single().toInt())
        assertEquals(0, WatchLink.ACK_NOT_DELIVERED.single().toInt())
    }
}
