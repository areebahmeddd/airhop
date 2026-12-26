package org.onemindlabs.airhop.video

import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class VideoNalTest {
    private fun unit(vararg nals: ByteArray): ByteArray = VideoNal.join(nals.toList())

    private fun hevc(type: Int, payload: Int): ByteArray =
        byteArrayOf((type shl 1).toByte(), 1, payload.toByte())

    @Test
    fun anH264KeyframeGivesItsTwoSetsAndKeepsOnlyThePicture() {
        val sps = byteArrayOf(0x67, 1)
        val pps = byteArrayOf(0x68, 2)
        val picture = byteArrayOf(0x65, 3)
        val data = unit(byteArrayOf(0x09, 0x10), sps, pps, picture)
        val sets = VideoNal.parameterSets(data, VideoCodec.H264)!!
        assertEquals(2, sets.size)
        assertArrayEquals(sps, sets[0])
        assertArrayEquals(pps, sets[1])
        assertArrayEquals(
            unit(picture),
            VideoNal.withoutParameterSets(data, VideoCodec.H264),
        )
    }

    @Test
    fun anHevcKeyframeGivesItsThreeSetsInADecodersOrder() {
        val vps = hevc(32, 1)
        val sps = hevc(33, 2)
        val pps = hevc(34, 3)
        val picture = hevc(19, 4)
        val data = unit(hevc(35, 0), pps, sps, vps, picture)
        val sets = VideoNal.parameterSets(data, VideoCodec.HEVC)!!
        assertArrayEquals(unit(vps, sps, pps), VideoNal.join(sets))
        assertArrayEquals(
            unit(picture),
            VideoNal.withoutParameterSets(data, VideoCodec.HEVC),
        )
    }

    @Test
    fun aKeyframeMissingASetCannotStartADecoder() {
        assertNull(VideoNal.parameterSets(unit(hevc(33, 2), hevc(34, 3)), VideoCodec.HEVC))
    }
}
