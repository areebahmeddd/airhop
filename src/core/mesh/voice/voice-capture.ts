// Push-to-talk voice capture: encodes audio into VOICE_FRAME (0x29) packets.
//
// Capture and encoding belong to an AudioCaptureBackend: the platform hands
// over encoded AAC frames, and this module handles PTT session state, frame
// sequencing and packet construction.
//
// VOICE_FRAME payload format (matches bitchat-ios):
//   [burstID: 8 bytes][seq: u16 BE][flags: u8][groupID?: 16][type-specific payload]
//
//   flags 0x01 (START):    payload = [codec: u8], exactly
//   flags 0x00 (DATA):     payload = [len: u16 BE][AAC frame]... (1 to 8 frames)
//   flags 0x02 (END):      payload = [totalDataPackets: u16 BE][durationMs: u32 BE], exactly
//   flags 0x04 (CANCELED): payload empty, exactly; receivers discard the burst
//
// Bit 0x80 (GROUP_SCOPED) may be ORed onto any of those kinds. When set, the
// 16-byte group ID sits between the flags byte and the payload, and the burst
// belongs to that group's thread rather than the one-to-one DM it arrived in.
// A group burst only ever travels inside a member's Noise session, one copy per
// member; unset, the bytes are the original one-to-one and public format.
//
// seq 0 is reserved for the START packet. DATA packets start at seq 1.
// Codec 0x01 = AAC-LC 16 kHz mono.
//
// START is sent with the first captured frame, not when the button goes down.
// A burst is only real once there is audio in it, and announcing one before the
// microphone has produced anything is what turns a failed capture into a live
// bubble on the far side that never plays. See sendStartIfNeeded.
//
// DATA packets batch multiple encoded frames (each prefixed with a u16 length)
// into a single VOICE_FRAME packet up to PTT_MAX_BURST_BYTES (210 bytes) so
// the packet never needs BLE fragmentation.
import { bytesToHex, randomBytes } from "@noble/hashes/utils.js";
import { GROUP_ID_LENGTH } from "../rooms/group-protocol";
import { originTtl } from "../routing/origin-ttl";
import {
  Flags,
  PacketType,
  signPacket,
  type Packet,
} from "../wire/packet-codec";

// ---- Constants ----

// Codec values: must match bitchat's.
export const VoiceCodec = {
  AAC_LC_16KHZ_MONO: 0x01,
} as const;

export type VoiceCodecId = (typeof VoiceCodec)[keyof typeof VoiceCodec];

// Burst packet flag values.
export const BurstFlags = {
  DATA: 0x00, // Audio data frames
  START: 0x01, // Session open (carries codec byte)
  END: 0x02, // Session close (carries stats)
  CANCELED: 0x04, // Session aborted
} as const;

// Modifier bit on the flags byte: a 16-byte group ID follows it. The low seven
// bits still name the kind.
export const BURST_GROUP_SCOPED = 0x80;
const BURST_KIND_MASK = 0x7f;

// Largest AAC frame one DATA entry may carry: the 13-bit ADTS frame length
// (8,191) minus its 7-byte header, so every accepted frame can be written into
// the finalized voice note without the length field wrapping. bitchat-ios
// refuses a longer frame on decode, and so does this side.
export const MAX_FRAME_BYTES = 0x1fff - 7;

// Maximum encoded bytes per DATA packet payload (content budget per packet).
// bitchat's budget too.
const PTT_MAX_BURST_BYTES = 210;

// Maximum frames per DATA packet (guard against misconfiguration).
const MAX_FRAMES_PER_PACKET = 8;

// How long one hold may keep sending, bitchat's limit.
//
// Past this the session stays open but stops encoding: the gesture belongs to
// the user, so releasing still ends the burst normally with an END packet and
// still produces the voice note. Nothing is torn down under their finger. What
// stops is airtime, which matters because a burst is ~2 KiB/s of a link that
// carries ~18 KiB/s in total, and because every listener cuts a burst off at
// its own inbound ceiling anyway. Enforcing it here means one sender stops
// sending, rather than every receiver independently deciding to stop listening.
export const MAX_BURST_MS = 120_000;

// Ceiling on the finalized voice note kept for a burst. At ~130 bytes a frame
// and 64 ms per frame this is a little over four minutes, about the 512 KiB
// the file transfer would accept anyway. MAX_BURST_MS stops capture long before
// that on the wall clock; the cap holds if the clock is wound back mid-burst, so
// the array cannot grow without bound.
const MAX_RECORDED_FRAMES = 4096;

// Fixed burst packet header size: burstID(8) + seq(2) + flags(1) = 11 bytes.
const BURST_HEADER_SIZE = 11;

const BURST_ID_SIZE = 8;

// One AAC-LC frame is 1024 samples, which at 16 kHz is 64 ms. The receiver
// fills a missing packet with exactly this much silence.
const MS_PER_FRAME = 64;

// When the repeats of a CANCELED packet go out, in ms after the first.
//
// CANCELED is the one packet in this format whose loss the receiver cannot
// recover from. A burst that simply stops is covered on both clients by a
// three-second idle timeout that turns it into a finished voice note, which is
// the right answer for a dropped END. There is no equivalent for a retraction:
// a lost CANCELED means the far side keeps and plays exactly the audio the
// talker asked it to throw away.
//
// It is also the packet most likely to be dropped, because it is written the
// instant a burst has finished saturating the link. So it goes out three times
// over a third of a second. Repeats are idempotent on every client (a CANCELED
// for a burst already gone is ignored), and the whole retraction costs 33 bytes.
const RETRACT_REPEAT_MS = [110, 330];

// Shortest hold that counts as having said something.
//
// Below this the press was a tap on the mic rather than a hold, and both ends
// should be left with nothing: the talker sees no bubble in their own thread,
// so a listener must not be holding a third of a second of audio as a voice
// note. That is why a short burst is RETRACTED and not ended, the same call
// bitchat makes: below its own minimum it sends CANCELED and deletes the file
// rather than delivering it.
//
// The threshold itself is ours, not bitchat's (theirs is 1 s). Airhop's
// voice-note recorder uses this same floor, so a hold either becomes a message
// or does not, whichever path carries it: the delivery strategy never decides
// whether the message exists. 500 ms is short enough to be a tap. Nothing on
// the wire depends on it: receivers enforce no minimum, on either client.
export const MIN_BURST_KEEP_MS = 500;

// ---- Types ----

export interface VoiceCaptureConfig {
  senderPeerID: string; // 16 hex chars
  signingPrivKey: Uint8Array;
  codec?: VoiceCodecId;
  // Emits a signed VOICE_FRAME packet for the public mesh.
  onPacket: (packet: Packet) => void;
  // Emits the same burst payload for a DM, where it rides inside the peer's
  // Noise session instead of being broadcast in the clear. When set, the burst
  // goes here and `onPacket` is not used: a DM burst must never also be
  // broadcast, or the audio meant for one person is heard by the whole room.
  //
  // Best-effort, like the broadcast path: a frame that cannot go out right now
  // is simply not sent. See emit().
  onDmPayload?: (payload: Uint8Array) => void;
  // Scopes every packet of the burst to this group (16 bytes): the flag and
  // the ID go on the wire, and `onDmPayload` is called once per packet for the
  // caller to seal to each member. Requires `onDmPayload`, since a group
  // burst is never broadcast.
  groupID?: Uint8Array;
  // Our neighbor count, which a public burst's TTL follows (see
  // origin-ttl.ts). 0 (sparse) when not given.
  getDegree?: () => number;
}

export interface AudioCaptureBackend {
  startCapture(onFrame: (frameData: Uint8Array) => void): Promise<void>;
  // Resolves once the encoder's tail has been delivered to `onFrame`: the
  // last ~200 ms of the hold, which an encoder only emits on end of stream.
  stopCapture(): Promise<void>;
}

// ---- VoiceCaptureSession ----

export class VoiceCaptureSession {
  private readonly config: VoiceCaptureConfig;
  private readonly backend: AudioCaptureBackend;
  private readonly codec: VoiceCodecId;

  // Whether the microphone is open for this burst.
  //
  // One flag, because there is one thing that opens it and one thing that
  // closes it: the user's finger. Nothing else may end a burst early (not a
  // peer walking out of range, not a Noise session going away), because the
  // hold is also a recording, and a recording that stops when the radio does is
  // a message the talker loses half of without being told. The wire is
  // best-effort on top of that; see emit().
  //
  // Starts false, so a release or a cancel that arrives before the mic was ever
  // opened is a no-op rather than an END or a CANCELED for a zeroed burst ID.
  private open = false;
  // A release whose encoder is still flushing the end of what was said, which
  // belongs to this burst. Never set by a cancel, whose tail must not go out.
  private flushing: Promise<void> | null = null;
  // Whether this burst has announced itself. Until the first frame is captured
  // nobody has been told the burst exists, so there is nothing to end, nothing
  // to retract, and no bubble anywhere to clean up. See sendStartIfNeeded.
  private startSent = false;
  private burstID = new Uint8Array(BURST_ID_SIZE);
  // One draw per burst, in startPtt. Per frame, at ~15 a second, an observer
  // would see the top of the range within a fraction of a second.
  private burstTtl = 0;
  private seq = 0; // next seq to emit (0 = START, 1+ = DATA)
  private dataPacketCount = 0;
  private burstStartMs = 0;
  private pendingFrames: Uint8Array[] = [];
  private pendingSize = 0;
  // Every frame sent this burst, kept so the same audio can be finalized as an
  // ordinary voice note when the talker lets go. That copy is what reaches
  // anyone who was out of range while it was live, and what stays in the chat
  // afterwards. Bounded: past the cap the burst is longer than anyone will
  // listen back to, and the live audio is unaffected either way.
  private recorded: Uint8Array[] = [];
  private recordedBytes = 0;
  // Pending repeats of this burst's CANCELED packet. See RETRACT_REPEAT_MS.
  private retractTimers: ReturnType<typeof setTimeout>[] = [];
  private readonly senderIDBytes: Uint8Array;
  private readonly groupID: Uint8Array | undefined;
  // Bytes in front of the frames in every DATA packet, which the 210-byte
  // budget has to cover: 27 for a group burst, as bitchat-ios's packetizer
  // counts.
  private readonly headerSize: number;

  constructor(config: VoiceCaptureConfig, backend: AudioCaptureBackend) {
    if (config.groupID !== undefined) {
      assertGroupID(config.groupID);
      if (config.onDmPayload === undefined) {
        throw new Error("a group burst needs onDmPayload");
      }
    }
    this.config = config;
    this.backend = backend;
    this.codec = config.codec ?? VoiceCodec.AAC_LC_16KHZ_MONO;
    this.groupID = config.groupID;
    this.headerSize = burstHeaderSize(config.groupID);

    this.senderIDBytes = new Uint8Array(8);
    for (let i = 0; i < 8; i++) {
      this.senderIDBytes[i] = parseInt(
        config.senderPeerID.slice(i * 2, i * 2 + 2),
        16,
      );
    }
  }

  // Begin a PTT burst: opens the microphone. Nothing goes on the wire until the
  // first frame arrives; see sendStartIfNeeded.
  //
  // Throws if the microphone could not be opened. The burst is left closable
  // either way: the caller still has a finger on the button, and cancelPtt()
  // on a burst that never announced itself is correctly a no-op.
  async startPtt(): Promise<void> {
    if (this.open) return;
    // A press right after a release waits for that burst's tail.
    if (this.flushing !== null) await this.flushing;
    if (this.open) return;
    this.open = true;
    this.startSent = false;
    this.clearRetractTimers();
    this.burstID = randomBytes(BURST_ID_SIZE);
    this.burstTtl = originTtl(
      PacketType.VOICE_FRAME,
      this.config.getDegree?.() ?? 0,
    );
    // seq 0 belongs to START, which is emitted with the first frame; DATA
    // packets number from 1 whether or not that has happened yet.
    this.seq = 1;
    this.dataPacketCount = 0;
    // Monotonic, so the phone's clock set mid burst cannot move the ceiling.
    this.burstStartMs = performance.now();
    this.pendingFrames = [];
    this.pendingSize = 0;
    this.recorded = [];
    this.recordedBytes = 0;

    await this.backend.startCapture((frameData) => {
      if (this.open || this.flushing !== null) this.addFrame(frameData);
    });
  }

  // End the PTT burst: flush pending frames, send END packet.
  async stopPtt(): Promise<void> {
    if (!this.open) return;
    this.open = false;
    const flushing = this.backend.stopCapture();
    this.flushing = flushing;
    try {
      await flushing;
    } finally {
      this.flushing = null;
    }

    // A hold too short to be a message is retracted, not ended. See
    // MIN_BURST_KEEP_MS: the tail is deliberately not flushed first, because
    // the point is that nothing survives this press on either side.
    //
    // Measured in captured audio, not in how long the button was down. bitchat
    // checks both because its frame counter can outlive the hold; ours cannot,
    // since a frame exists only if the microphone produced it. So the frame
    // count already covers the case the wall clock is there for (a long hold
    // that captured nothing because the mic never opened), and covers it more
    // honestly, without counting the time the mic took to open as speech.
    if (this.recordedDurationMs < MIN_BURST_KEEP_MS) {
      this.discard();
      this.retract();
      return;
    }

    this.flushPending();

    // The length of the audio, not of the press. They differ by however long
    // the microphone took to open, which is hundreds of milliseconds on a cold
    // start and would otherwise be reported to the far side as speech. Same
    // quantity bitchat sends (encoded frames x frame duration).
    this.emit(
      encodeBurstEnd(
        this.burstID,
        this.seq,
        this.dataPacketCount,
        this.recordedDurationMs,
        this.groupID,
      ),
    );
  }

  // Abort the PTT burst: send CANCELED packet, discard pending frames.
  async cancelPtt(): Promise<void> {
    if (!this.open) return;
    this.open = false;
    await this.backend.stopCapture();
    this.discard();
    this.retract();
  }

  get isActive(): boolean {
    return this.open;
  }

  // The burst ID as lowercase hex, which is how both the receiver's session key
  // and bitchat's `voice_<16 hex>` note name spell it.
  get burstIDHex(): string {
    return bytesToHex(this.burstID);
  }

  // ---- Private ----

  private addFrame(frameData: Uint8Array): void {
    // Past the burst ceiling, drop the frame. Deliberately silent: the button
    // is still held, and the release path is what reports the burst as finished.
    // Dropping here caps the live stream and the finalized note together, since
    // both are fed from this one call.
    if (performance.now() - this.burstStartMs >= MAX_BURST_MS) return;

    const frameCost = 2 + frameData.length; // u16 length prefix + data
    // A single frame that cannot fit a packet on its own is dropped rather
    // than emitted oversize. The encoder's ~130-byte frames never reach this;
    // it stops a misconfigured encoder from pushing every voice packet into
    // the fragment scheduler, which is the one thing the 210-byte budget
    // exists to prevent. bitchat drops it the same way.
    if (this.headerSize + frameCost > PTT_MAX_BURST_BYTES) return;
    // This frame is going into the burst, so the burst now exists. Announce it
    // before anything carrying audio can go out ahead of it.
    this.sendStartIfNeeded();
    if (
      this.pendingFrames.length > 0 &&
      (this.headerSize + this.pendingSize + frameCost > PTT_MAX_BURST_BYTES ||
        this.pendingFrames.length >= MAX_FRAMES_PER_PACKET)
    ) {
      this.flushPending();
    }
    this.pendingFrames.push(frameData);
    this.pendingSize += frameCost;
    if (this.recorded.length < MAX_RECORDED_FRAMES) {
      this.recorded.push(frameData);
      this.recordedBytes += frameData.length;
    }
  }

  // The burst as a standalone, playable file, or null when nothing was
  // captured. Read after stopPtt; cancelPtt discards it, because a canceled
  // burst should leave nothing behind even though the live audio already
  // played on the far side.
  finalizedRecording(): Uint8Array | null {
    if (this.recorded.length === 0) return null;
    return framesToAdtsFile(this.recorded);
  }

  // Milliseconds of audio captured, from the frame count rather than the wall
  // clock: it is the length of what is actually in the file.
  get recordedDurationMs(): number {
    return this.recorded.length * MS_PER_FRAME;
  }

  // Announce the burst, once, on the first frame that will be sent.
  //
  // Deliberately not done when the button goes down. A microphone that fails to
  // open (a stale audio session, a call holding the input, a permission
  // revoked between the check and the press) would otherwise leave a START on
  // the wire with no audio behind it, and both clients turn a bare START into a
  // live bubble. The far side then shows LIVE for the three seconds its idle
  // timeout takes to give up. Sending START with the audio means a burst that
  // captured nothing is simply never mentioned. bitchat sends START with its
  // first frames for the same reason.
  private sendStartIfNeeded(): void {
    if (this.startSent) return;
    this.startSent = true;
    this.emit(encodeBurstStart(this.burstID, this.codec, this.groupID));
  }

  // Tell every listener to drop this burst, and keep saying it. See
  // RETRACT_REPEAT_MS for why once is not enough.
  //
  // Each repeat is built through emit(), so it carries its own timestamp and
  // signature: the copies are distinct packets rather than replays, which keeps
  // them clear of the freshness window and the flood deduplicator alike.
  private retract(): void {
    // Nobody was ever told about this burst, so there is nothing to take back.
    // Saying so anyway costs three signed packets on a link that carries about
    // 18 KiB/s, and every receiver would drop them as control packets for a
    // burst they never saw.
    if (!this.startSent) return;
    this.emit(encodeBurstCanceled(this.burstID, this.seq, this.groupID));
    for (const delay of RETRACT_REPEAT_MS) {
      this.retractTimers.push(
        setTimeout(() => {
          this.emit(encodeBurstCanceled(this.burstID, this.seq, this.groupID));
        }, delay),
      );
    }
  }

  // Leave nothing of this burst behind: neither the tail waiting to go out nor
  // the copy that would have become a voice note.
  private discard(): void {
    this.pendingFrames = [];
    this.pendingSize = 0;
    this.recorded = [];
    this.recordedBytes = 0;
  }

  private clearRetractTimers(): void {
    for (const timer of this.retractTimers) clearTimeout(timer);
    this.retractTimers = [];
  }

  private flushPending(): void {
    if (this.pendingFrames.length === 0) return;
    const payload = encodeBurstData(
      this.burstID,
      this.seq,
      this.pendingFrames,
      this.groupID,
    );
    this.seq = (this.seq + 1) & 0xffff;
    this.dataPacketCount = (this.dataPacketCount + 1) & 0xffff;
    this.pendingFrames = [];
    this.pendingSize = 0;
    this.emit(payload);
  }

  // Put one burst packet on the wire, if there is a wire.
  //
  // Best-effort, always. A frame that cannot go out (nobody in range, a Noise
  // session that went away when the peer walked off) is dropped and the burst
  // carries on: live audio has no queue worth waiting in, but the microphone is
  // still open and the recording is still accumulating, so the words survive as
  // the voice note the release sends. Stopping the capture here instead would
  // cost the talker the second half of a sentence every time a link flaps,
  // which on Bluetooth is often, and tell them nothing.
  private emit(burstPayload: Uint8Array): void {
    // A DM burst is sealed to one peer and never broadcast. Same bytes, and
    // the only difference is the envelope they travel in.
    if (this.config.onDmPayload !== undefined) {
      this.config.onDmPayload(burstPayload);
      return;
    }
    const packet: Packet = {
      type: PacketType.VOICE_FRAME,
      ttl: this.burstTtl,
      flags: Flags.SIGNED,
      senderID: this.senderIDBytes,
      recipientID: new Uint8Array(8), // broadcast
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: burstPayload,
    };
    packet.signature = signPacket(packet, this.config.signingPrivKey);
    this.config.onPacket(packet);
  }
}

// ---- VoiceBurstPacket encode/decode ----
// Matches bitchat-ios's encoding exactly. Each
// encoder takes an optional 16-byte group ID; without one the bytes are the
// one-to-one and public form, unchanged.

function assertGroupID(groupID: Uint8Array): void {
  if (groupID.length !== GROUP_ID_LENGTH) {
    throw new RangeError(`group ID must be ${GROUP_ID_LENGTH} bytes`);
  }
}

function burstHeaderSize(groupID: Uint8Array | undefined): number {
  return BURST_HEADER_SIZE + (groupID === undefined ? 0 : GROUP_ID_LENGTH);
}

// Writes the header, and the group ID after it when there is one. Returns
// where the kind's payload starts.
function writeBurstHeader(
  buf: Uint8Array,
  burstID: Uint8Array,
  seq: number,
  kind: number,
  groupID: Uint8Array | undefined,
): number {
  buf.set(burstID.slice(0, BURST_ID_SIZE), 0);
  new DataView(buf.buffer).setUint16(BURST_ID_SIZE, seq & 0xffff, false);
  if (groupID === undefined) {
    buf[BURST_ID_SIZE + 2] = kind;
    return BURST_HEADER_SIZE;
  }
  assertGroupID(groupID);
  buf[BURST_ID_SIZE + 2] = kind | BURST_GROUP_SCOPED;
  buf.set(groupID, BURST_HEADER_SIZE);
  return BURST_HEADER_SIZE + GROUP_ID_LENGTH;
}

export function encodeBurstStart(
  burstID: Uint8Array,
  codec: VoiceCodecId,
  groupID?: Uint8Array,
): Uint8Array {
  const buf = new Uint8Array(burstHeaderSize(groupID) + 1);
  const off = writeBurstHeader(buf, burstID, 0, BurstFlags.START, groupID);
  buf[off] = codec;
  return buf;
}

// Lenient by design: it writes whatever frames it is given, so tests can build
// the malformed packets the decoder must refuse. The session never hands it an
// empty or oversized frame.
export function encodeBurstData(
  burstID: Uint8Array,
  seq: number,
  frames: readonly Uint8Array[],
  groupID?: Uint8Array,
): Uint8Array {
  let dataSize = 0;
  for (const f of frames) dataSize += 2 + f.length;
  const buf = new Uint8Array(burstHeaderSize(groupID) + dataSize);
  let off = writeBurstHeader(buf, burstID, seq, BurstFlags.DATA, groupID);
  for (const f of frames) {
    new DataView(buf.buffer).setUint16(off, f.length, false);
    off += 2;
    buf.set(f, off);
    off += f.length;
  }
  return buf;
}

export function encodeBurstEnd(
  burstID: Uint8Array,
  seq: number,
  totalDataPackets: number,
  durationMs: number,
  groupID?: Uint8Array,
): Uint8Array {
  const buf = new Uint8Array(burstHeaderSize(groupID) + 6);
  const off = writeBurstHeader(buf, burstID, seq, BurstFlags.END, groupID);
  const view = new DataView(buf.buffer);
  view.setUint16(off, totalDataPackets & 0xffff, false);
  view.setUint32(off + 2, durationMs >>> 0, false);
  return buf;
}

export function encodeBurstCanceled(
  burstID: Uint8Array,
  seq: number,
  groupID?: Uint8Array,
): Uint8Array {
  const buf = new Uint8Array(burstHeaderSize(groupID));
  writeBurstHeader(buf, burstID, seq, BurstFlags.CANCELED, groupID);
  return buf;
}

// ---- ADTS wrapping ----

// Wrap raw AAC frames in ADTS headers to make a standalone, playable file.
//
// The frames on the wire are bare AAC: no container, no header, because the
// codec byte already says what they are and every byte saved is Bluetooth time.
// A file needs to be self-describing, and ADTS is the cheapest way to do that:
// seven bytes in front of each frame carrying the profile, sample rate, and
// channel count. Every player on both platforms reads it, and audio/aac is on
// bitchat's MIME allow-list, so the result travels as an ordinary voice note.
//
// This is what lets a live burst also become something durable: the people in
// range heard it as it was spoken, and everyone else gets the recording.
const ADTS_HEADER_BYTES = 7;
// Sampling frequency index 8 = 16 kHz, in the MPEG-4 table.
const ADTS_FREQ_INDEX_16K = 8;
// AAC-LC. ADTS stores "object type minus one", so AAC-LC (2) is written as 1.
const ADTS_PROFILE_AAC_LC = 1;
const ADTS_CHANNELS_MONO = 1;

function writeAdtsHeader(
  out: Uint8Array,
  offset: number,
  frameLen: number,
): void {
  const total = ADTS_HEADER_BYTES + frameLen;
  out[offset] = 0xff;
  // Sync word continues, MPEG-4, layer 0, no CRC.
  out[offset + 1] = 0xf1;
  out[offset + 2] =
    (ADTS_PROFILE_AAC_LC << 6) |
    (ADTS_FREQ_INDEX_16K << 2) |
    ((ADTS_CHANNELS_MONO >> 2) & 0x01);
  out[offset + 3] = ((ADTS_CHANNELS_MONO & 0x03) << 6) | ((total >> 11) & 0x03);
  out[offset + 4] = (total >> 3) & 0xff;
  // Bottom 3 bits of the length, then buffer fullness set to "variable".
  out[offset + 5] = ((total & 0x07) << 5) | 0x1f;
  out[offset + 6] = 0xfc;
}

export function framesToAdtsFile(frames: readonly Uint8Array[]): Uint8Array {
  let size = 0;
  for (const frame of frames) size += ADTS_HEADER_BYTES + frame.length;
  const out = new Uint8Array(size);
  let off = 0;
  for (const frame of frames) {
    writeAdtsHeader(out, off, frame.length);
    off += ADTS_HEADER_BYTES;
    out.set(frame, off);
    off += frame.length;
  }
  return out;
}

// ---- Parsed burst packet types ----

// `groupID` is present only on a group-scoped burst (flag 0x80). Where it may
// play is the caller's decision: the sender must be on that group's roster,
// and the burst belongs to the group's thread, never the DM it arrived in.
interface BurstHeader {
  burstID: Uint8Array;
  seq: number;
  groupID?: Uint8Array;
}

export type BurstPacket =
  | (BurstHeader & { kind: "start"; codec: VoiceCodecId })
  | (BurstHeader & { kind: "data"; frames: Uint8Array[] })
  | (BurstHeader & {
      kind: "end";
      totalDataPackets: number;
      durationMs: number;
    })
  | (BurstHeader & { kind: "canceled" });

// Strict, as bitchat-ios is: every control packet has an exact
// length, a trailing or missing byte refuses the packet, and so does any kind
// bit outside the four the format defines.
export function decodeBurstPacket(payload: Uint8Array): BurstPacket | null {
  if (payload.length < BURST_HEADER_SIZE) return null;
  const burstID = payload.slice(0, BURST_ID_SIZE);
  const seq = new DataView(
    payload.buffer,
    payload.byteOffset + BURST_ID_SIZE,
  ).getUint16(0, false);
  const flags = payload[BURST_ID_SIZE + 2];
  const kind = flags & BURST_KIND_MASK;

  const header: BurstHeader = { burstID, seq };
  let payloadStart = BURST_HEADER_SIZE;
  if ((flags & BURST_GROUP_SCOPED) !== 0) {
    payloadStart += GROUP_ID_LENGTH;
    if (payload.length < payloadStart) return null;
    header.groupID = payload.slice(BURST_HEADER_SIZE, payloadStart);
  }
  const rest = payload.slice(payloadStart);

  switch (kind) {
    case BurstFlags.START: {
      if (rest.length !== 1) return null;
      const codec = rest[0] as VoiceCodecId;
      if (codec !== VoiceCodec.AAC_LC_16KHZ_MONO) return null;
      return { ...header, kind: "start", codec };
    }
    case BurstFlags.DATA: {
      // Strict, as both bitchat decoders are: an empty or oversized frame, a
      // byte left over that cannot hold a length, or a frame past the
      // per-packet cap refuses the whole packet rather than playing whatever
      // parsed.
      const frames: Uint8Array[] = [];
      let off = 0;
      while (off < rest.length) {
        if (rest.length - off < 2 || frames.length >= MAX_FRAMES_PER_PACKET) {
          return null;
        }
        const len = new DataView(rest.buffer, rest.byteOffset + off).getUint16(
          0,
          false,
        );
        off += 2;
        if (len === 0 || len > MAX_FRAME_BYTES || off + len > rest.length) {
          return null;
        }
        frames.push(rest.slice(off, off + len));
        off += len;
      }
      if (frames.length === 0) return null;
      return { ...header, kind: "data", frames };
    }
    case BurstFlags.END: {
      if (rest.length !== 6) return null;
      const view = new DataView(rest.buffer, rest.byteOffset);
      const totalDataPackets = view.getUint16(0, false);
      const durationMs = view.getUint32(2, false);
      return { ...header, kind: "end", totalDataPackets, durationMs };
    }
    case BurstFlags.CANCELED:
      if (rest.length !== 0) return null;
      return { ...header, kind: "canceled" };
    default:
      return null;
  }
}
