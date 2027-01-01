package org.onemindlabs.airhop.video

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class SoundTrackTest {
    private var nowMs = 0L
    private val written = ArrayList<Pair<Boolean, Long>>()
    private val sound = byteArrayOf(1)
    private val track =
        SoundTrack(START_US, { nowMs }) { aac, ptsUs -> written.add((aac === sound) to ptsUs) }

    private companion object {
        const val START_US = 1_000_000L
        const val FRAME_US = SoundTrack.FRAME_US
    }

    @Test
    fun aHoleIsFilledWithSilence() {
        track.add(sound, START_US)
        track.add(sound, START_US + 3 * FRAME_US)
        assertEquals(
            listOf(
                true to START_US,
                false to START_US + FRAME_US,
                false to START_US + 2 * FRAME_US,
                true to START_US + 3 * FRAME_US,
            ),
            written,
        )
    }

    @Test
    fun jitterBetweenFramesIsNoHole() {
        track.add(sound, START_US)
        track.add(sound, START_US + FRAME_US + 5_000)
        track.add(sound, START_US + 2 * FRAME_US - 5_000)
        assertEquals(3, written.size)
        assertTrue(written.all { it.first })
    }

    @Test
    fun soundFromBeforeThePictureOrAlreadyThereIsDropped() {
        track.add(sound, START_US - FRAME_US)
        track.add(sound, START_US)
        track.add(sound, START_US)
        assertEquals(listOf(true to START_US), written)
    }

    @Test
    fun aQuietStretchFollowsThePictureTenSecondsBehind() {
        nowMs = 20_000
        track.onPicture(START_US + 9_000_000)
        assertTrue(written.isEmpty())
        track.onPicture(START_US + 20_000_000)
        assertEquals(10_000_000 / FRAME_US, written.size.toLong())
        assertFalse(written.any { it.first })
    }

    @Test
    fun aStampFromTheFutureWritesNothing() {
        nowMs = 1_000
        track.add(sound, START_US + 40_000_000)
        track.onPicture(START_US + 3_600_000_000)
        assertTrue(written.isEmpty())
    }
}
