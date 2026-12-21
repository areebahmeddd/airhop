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
    fun anythingElseIsRefused() {
        val id = UUID.randomUUID().toString()
        for (request in
            listOf(
                "",
                "$id ",
                id.dropLast(1),
                "a".repeat(36),
                "zzzzzzzz-zzzz-zzzz-zzzz-zzzzzzzzzzzz",
                // The watch sends Java's lowercase form; one ID has one spelling.
                id.uppercase(),
            )) {
            assertNull(request, WatchLink.requestId(request.toByteArray(Charsets.US_ASCII)))
        }
    }
}
