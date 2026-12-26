// One stream's Opus sound as the raw AAC frames the speaker and the MP4 writer
// take: decoded to 48 kHz, averaged down to 16 kHz, encoded again.
//
// One unbroken run of sound. Every packet handed in counts as exactly 20 ms,
// and TypeScript works out which moment a frame belongs to from that alone.
// Not thread safe; every call blocks while the codecs work.
package org.onemindlabs.airhop.video

import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaFormat
import java.nio.ByteBuffer
import java.nio.ByteOrder

internal class OpusToAac {
    private companion object {
        const val MIME = "audio/opus"
        const val DECODED_RATE = 48_000
        const val RATE = 16_000
        const val PACKET_US = 20_000L
        const val PACKET_SAMPLES = 320
        const val FRAME_SAMPLES = 1_024
        const val BITRATE = 24_000
        const val INPUT_WAIT_US = 10_000L
        const val INPUT_ATTEMPTS = 20
        // How long a poll waits for output that is on its way, so a call hands
        // back its own sound rather than the last call's.
        const val OUTPUT_WAIT_US = 10_000L
        // A stream that breaks the decoder more often goes on without sound:
        // opening one takes long enough to hold up everyone else's.
        const val MAX_RESTARTS = 8
    }

    private class DecoderFailure(cause: Throwable) : Exception(cause)

    private var decoder = openDecoder()
    private var restarts = 0
    private val encoder =
        try {
            started(
                MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_AUDIO_AAC),
                encoderFormat(),
                MediaCodec.CONFIGURE_FLAG_ENCODE,
            )
        } catch (error: Exception) {
            decoder.release()
            throw error
        }
    private val info = MediaCodec.BufferInfo()
    private var channels = 1
    private var packetsIn = 0L
    // Sound out of the decoder, and the part of it that fills no frame yet.
    private var samplesOut = 0L
    private val frame = ShortArray(FRAME_SAMPLES)
    private var filled = 0
    private var framesIn = 0L

    fun transcode(packets: List<ByteArray>): List<ByteArray> {
        val out = ArrayList<ByteArray>()
        val framesBefore = framesIn
        for (packet in packets) {
            survivingBadSound {
                val index = awaitInput(decoder) { drainDecoder(0L, out) }
                decoding {
                    val buffer = decoder.getInputBuffer(index)
                    val fits = buffer != null && packet.size <= buffer.capacity()
                    if (fits) buffer?.apply { clear() }?.put(packet)
                    val size = if (fits) packet.size else 0
                    decoder.queueInputBuffer(index, 0, size, packetsIn * PACKET_US, 0)
                }
            }
            packetsIn++
        }
        survivingBadSound { drainDecoder(OUTPUT_WAIT_US, out) }
        // Nothing is on its way when this call filled no frame.
        drainEncoder(if (framesIn > framesBefore) OUTPUT_WAIT_US else 0L, out)
        return out
    }

    // The platform's decoder stops for good at a packet it cannot decode. A new
    // one takes over, and what the old one still held comes out as silence.
    private fun survivingBadSound(step: () -> Unit) {
        try {
            step()
        } catch (failure: DecoderFailure) {
            if (++restarts > MAX_RESTARTS) throw failure
            decoder.release()
            decoder = openDecoder()
        }
    }

    private fun <T> decoding(call: () -> T): T =
        try {
            call()
        } catch (error: IllegalStateException) {
            throw DecoderFailure(error)
        }

    fun release() {
        for (codec in listOf(decoder, encoder)) {
            runCatching { codec.stop() }
            runCatching { codec.release() }
        }
    }

    private fun openDecoder(): MediaCodec =
        started(MediaCodec.createDecoderByType(MIME), decoderFormat(), 0)

    private fun started(codec: MediaCodec, format: MediaFormat, flags: Int): MediaCodec =
        try {
            codec.configure(format, null, null, flags)
            codec.start()
            codec
        } catch (error: Exception) {
            codec.release()
            throw error
        }

    // The decoder wants an Ogg stream's header before the first packet. Its
    // pre-skip is 0, since a viewer may join anywhere, and the two entries
    // after it (that skip and the seek pre-roll, in ns) are 0 too.
    private fun decoderFormat(): MediaFormat {
        val head =
            ByteBuffer.allocate(19).order(ByteOrder.LITTLE_ENDIAN).apply {
                put("OpusHead".toByteArray(Charsets.US_ASCII))
                put(1) // version
                put(1) // channels
                putShort(0) // pre-skip
                putInt(RATE)
                putShort(0) // gain
                put(0) // mapping: mono or stereo
            }
        return MediaFormat.createAudioFormat(MIME, DECODED_RATE, 1).apply {
            setByteBuffer("csd-0", ByteBuffer.wrap(head.array()))
            setByteBuffer("csd-1", ByteBuffer.allocate(8))
            setByteBuffer("csd-2", ByteBuffer.allocate(8))
        }
    }

    private fun encoderFormat(): MediaFormat =
        MediaFormat.createAudioFormat(MediaFormat.MIMETYPE_AUDIO_AAC, RATE, 1).apply {
            setInteger(MediaFormat.KEY_AAC_PROFILE, MediaCodecInfo.CodecProfileLevel.AACObjectLC)
            setInteger(MediaFormat.KEY_BIT_RATE, BITRATE)
            setInteger(MediaFormat.KEY_MAX_INPUT_SIZE, FRAME_SAMPLES * 4)
        }

    // A codec with every input held is waiting for its output to be taken.
    private fun awaitInput(codec: MediaCodec, drain: () -> Unit): Int {
        repeat(INPUT_ATTEMPTS) {
            val index =
                if (codec === decoder) decoding { codec.dequeueInputBuffer(INPUT_WAIT_US) }
                else codec.dequeueInputBuffer(INPUT_WAIT_US)
            if (index >= 0) return index
            drain()
        }
        error("no input buffer")
    }

    private fun drainDecoder(firstWaitUs: Long, out: MutableList<ByteArray>) {
        drain(decoder, firstWaitUs) { buffer ->
            // Where this sound belongs. A packet that would not decode left
            // nothing, and its 20 ms go in as silence.
            val at = info.presentationTimeUs / PACKET_US * PACKET_SAMPLES
            while (samplesOut < at) add(0, out)
            val pcm = buffer.order(ByteOrder.LITTLE_ENDIAN).asShortBuffer()
            val group = DECODED_RATE / RATE * channels
            repeat(pcm.remaining() / group) {
                var sum = 0
                repeat(group) { sum += pcm.get() }
                add((sum / group).toShort(), out)
            }
        }
    }

    private fun add(sample: Short, out: MutableList<ByteArray>) {
        samplesOut++
        frame[filled++] = sample
        if (filled < FRAME_SAMPLES) return
        filled = 0
        val index = awaitInput(encoder) { drainEncoder(0L, out) }
        val buffer = checkNotNull(encoder.getInputBuffer(index)).apply { clear() }
        buffer.order(ByteOrder.LITTLE_ENDIAN).asShortBuffer().put(frame)
        encoder.queueInputBuffer(
            index,
            0,
            FRAME_SAMPLES * 2,
            framesIn * SoundTrack.FRAME_US,
            0,
        )
        framesIn++
    }

    private fun drainEncoder(firstWaitUs: Long, out: MutableList<ByteArray>) {
        drain(encoder, firstWaitUs) { buffer ->
            if (info.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG == 0) {
                out.add(ByteArray(info.size).also(buffer::get))
            }
        }
    }

    // Takes all output there is. Only the first poll may wait.
    private fun drain(codec: MediaCodec, firstWaitUs: Long, take: (ByteBuffer) -> Unit) {
        var waitUs = firstWaitUs
        while (true) {
            val index =
                if (codec === decoder) decoding { codec.dequeueOutputBuffer(info, waitUs) }
                else codec.dequeueOutputBuffer(info, waitUs)
            waitUs = 0L
            if (index == MediaCodec.INFO_TRY_AGAIN_LATER) return
            if (index == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED && codec === decoder) {
                channels = decoder.outputFormat.getInteger(MediaFormat.KEY_CHANNEL_COUNT)
            }
            if (index < 0) continue
            val buffer = codec.getOutputBuffer(index)
            if (buffer != null && info.size > 0) {
                buffer.position(info.offset)
                buffer.limit(info.offset + info.size)
                take(buffer)
            }
            codec.releaseOutputBuffer(index, false)
        }
    }
}
