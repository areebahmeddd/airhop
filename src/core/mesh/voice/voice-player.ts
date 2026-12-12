// Push-to-talk voice player: jitter buffer + ordered frame delivery.
//
// Incoming VOICE_FRAME packets from different senders may arrive out of order
// or with gaps (BLE mesh does not guarantee ordering). The jitter buffer holds
// frames for JITTER_BUFFER_MS before flushing them in sequence order, smoothing
// over network jitter while keeping latency acceptable for live PTT.
//
// One VoiceSession is created per (senderPeerID, burstID) pair, and closed by
// the burst's END (once its last DATA is in, or after a short grace), by
// CANCELED, by an inbound cap, or by the inactivity timeout. A burst closed by
// END, CANCELED or a cap is remembered, so a straggler arriving after it
// cannot open it again.

import { bytesToHex } from "@noble/hashes/utils.js";
import type { Packet } from "../wire/packet-codec";
import {
  decodeBurstPacket,
  VoiceCodec,
  type BurstPacket,
  type VoiceCodecId,
} from "./voice-capture";

// 350 ms jitter buffer, as ARCHITECTURE.md specifies.
const JITTER_BUFFER_MS = 350;

// A session is dropped if no new frame arrives within this window.
//
// This is the safety net under every burst that never says goodbye: a talker
// who walks out of range, or whose END was lost on the way. bitchat's timeout
// is 3 s on both clients too, so the same silence
// resolves at the same moment on either client rather than leaving one of them
// showing a talker the other has already given up on. Comfortably clear of the
// 350 ms jitter buffer, so ordinary gaps never trip it.
const SESSION_TIMEOUT_MS = 3_000;

// Maximum frames held in the jitter buffer per session (prevents memory abuse
// if packets arrive much faster than they are played back).
const MAX_BUFFERED_FRAMES = 64;

// Concurrent inbound bursts, bitchat's limit.
const MAX_CONCURRENT_SESSIONS = 8;

// Total audio bytes one burst may deliver before it is cut off, and the rate it
// may deliver them at, both bitchat's.
//
// The buffer cap above bounds MEMORY; these bound TIME. Without them a peer in
// range can hold the floor indefinitely, streaming into whichever room the
// listener happens to be looking at, and an honest client's own 120-second limit
// is no help because a hostile one simply does not have it. Real speech arrives
// at about 2 kB/s (16 kbps), so the rate ceiling is generous enough that a
// burst crossing it is not speech.
const MAX_BURST_BYTES = 384 * 1024;
const MAX_BYTES_PER_SECOND = 6_000;

// How long an END waits for DATA it counts but this side has not heard, as
// long as bitchat-ios waits. Each relay hop jitters every packet on its own,
// so the last DATA and the END, sent in one tick, can swap places on a relayed
// path; the straggler is tens of milliseconds behind, and one lost for good
// costs only this wait.
const END_GRACE_MS = 500;

// How many closed bursts are remembered: ended, canceled, or cut off for
// breaking a cap. A straggler after END would otherwise open a fresh session
// that clips the real tail and holds the floor for the idle timeout; one after
// CANCELED would play the words the talker took back; and a cut-off burst's
// next packet would hand a flooding peer a fresh budget. bitchat-ios caps its
// finished-burst registry at 32 too. Bounded by count alone: an entry only has
// to outlive the stragglers and floods of its own burst, and a burst is
// identified by 8 random bytes, so a talker starting a genuinely new one is
// never affected.
const MAX_CLOSED_MEMORY = 32;

// Signed distance from `b` to `a` on the 16-bit sequence ring, so a burst that
// wraps past 0xffff still orders 0xffff before 0x0000. Valid while the two are
// within half the ring of each other, which a 64-entry buffer always is.
function seqDiff(a: number, b: number): number {
  return ((a - b + 0x8000) & 0xffff) - 0x8000;
}

// ---- Types ----

// Injected playback backend, which the platform satisfies.
export interface AudioPlaybackBackend {
  // Called when the jitter buffer delivers a batch of ordered frames.
  // frames are in sequence order, ready for decoding and playback.
  playFrames(
    burstIDHex: string,
    codec: VoiceCodecId,
    frames: Uint8Array[],
  ): Promise<void>;
  // The burst finished on its own (END, the idle timeout, or a cap cutting it
  // off) and its last batch has been handed over: play out what is queued,
  // then release the speaker.
  finishSession(burstIDHex: string): void;
  // The burst was retracted: silence it at once, queued audio included.
  stopSession(burstIDHex: string): void;
}

interface BufferedFrame {
  seq: number;
  // A single DATA packet may carry multiple compressed frames.
  frames: Uint8Array[];
  arrivedMs: number;
}

// ---- VoiceSession ----

// Manages the jitter buffer for a single (peer, burstID) PTT burst.
class VoiceSession {
  readonly burstIDHex: string;
  readonly senderPeerID: string;
  readonly codec: VoiceCodecId;
  private readonly backend: AudioPlaybackBackend;
  private readonly onDone: (burstIDHex: string) => void;
  // Whether this burst is the one being heard right now. Asked at the moment
  // audio would be played rather than once at the start, because the floor can
  // free mid-burst. See VoicePlayer.holdsFloor.
  private readonly canPlay: () => boolean;

  private buffer: BufferedFrame[] = [];
  // DATA seq starts at 1 (0 is START). Null for a burst joined mid-sentence:
  // its first packet is not seq 1, and waiting for seq 1 would keep it silent
  // until the final flush. Seeded from the lowest seq heard in the jitter
  // window, so packets reordered inside it still play in order.
  private nextExpectedSeq: number | null;
  private flushTimer: ReturnType<typeof setTimeout> | null = null;
  private flushAtMs = 0;
  private timeoutTimer: ReturnType<typeof setTimeout> | null = null;
  private ended = false;
  private endReceived = false;
  // The DATA count END carried, which is how this side knows the last packet
  // is in. Null until END, and for an end inferred from silence or a cap.
  private endTotal: number | null = null;
  private graceTimer: ReturnType<typeof setTimeout> | null = null;
  // Every wait here runs on the monotonic clock: the phone's clock set mid
  // burst would otherwise read as a flood of audio, cutting it off, or as
  // gaps that never expire.
  private startMs = performance.now();
  // Cumulative audio bytes delivered by this burst, for the caps above.
  private receivedBytes = 0;

  constructor(
    burstIDHex: string,
    senderPeerID: string,
    codec: VoiceCodecId,
    backend: AudioPlaybackBackend,
    onDone: (burstIDHex: string) => void,
    canPlay: () => boolean,
    openedFromStart: boolean,
  ) {
    this.nextExpectedSeq = openedFromStart ? 1 : null;
    this.burstIDHex = burstIDHex;
    this.senderPeerID = senderPeerID;
    this.codec = codec;
    this.backend = backend;
    this.onDone = onDone;
    this.canPlay = canPlay;
    this.resetTimeout();
  }

  // Called for each DATA burst packet. Returns false when the burst broke a cap
  // and was cut off, so the caller can drop the session rather than keep feeding
  // a corpse.
  addFrames(seq: number, frames: Uint8Array[]): boolean {
    if (this.ended) return false;

    this.receivedBytes += frames.reduce((sum, f) => sum + f.length, 0);
    // +2s of slack so the very first packets, which arrive before any elapsed
    // time has accumulated, are not judged as an infinite rate.
    const elapsedSec = (performance.now() - this.startMs) / 1000 + 2;
    if (
      this.receivedBytes > MAX_BURST_BYTES ||
      this.receivedBytes > MAX_BYTES_PER_SECOND * elapsedSec
    ) {
      // Play what legitimately arrived, then close. Cutting off mid-sentence is
      // the right outcome for a burst that is no longer plausibly speech.
      this.markEnded();
      this.flush();
      this.destroy();
      return false;
    }

    this.resetTimeout();
    // Behind the playhead: its moment has passed, and playing it now would put
    // audio out of order. A duplicate adds nothing either.
    const late =
      this.nextExpectedSeq !== null && seqDiff(seq, this.nextExpectedSeq) < 0;
    if (late || this.buffer.some((entry) => entry.seq === seq)) return true;

    if (this.buffer.length >= MAX_BUFFERED_FRAMES) {
      // Drop oldest entry to make room (buffer overrun protection).
      this.buffer.shift();
    }

    this.buffer.push({ seq, frames, arrivedMs: performance.now() });

    // Sort buffer by sequence number (handles reordering).
    this.buffer.sort((a, b) => seqDiff(a.seq, b.seq));

    // The straggler an END was waiting for.
    if (this.allDataArrived()) {
      this.flush();
      return true;
    }

    // The first flush waits out the jitter window from the start of the burst.
    this.scheduleFlush(JITTER_BUFFER_MS - (performance.now() - this.startMs));
    return true;
  }

  // The burst's END, carrying how many DATA packets it sent. Finishes at once
  // when every one of them is in, and otherwise after END_GRACE_MS.
  end(totalDataPackets: number): void {
    if (this.ended) return;
    this.endReceived = true;
    this.endTotal = totalDataPackets;
    if (this.allDataArrived()) {
      this.flush();
      return;
    }
    this.graceTimer ??= setTimeout(() => {
      this.graceTimer = null;
      this.flush();
    }, END_GRACE_MS);
  }

  // An end with no END packet: the idle timeout, or a cap.
  markEnded(): void {
    this.endReceived = true;
  }

  // Force-flush all buffered frames now (called on session end or timeout).
  flush(): void {
    if (this.flushTimer !== null) {
      clearTimeout(this.flushTimer);
      this.flushTimer = null;
    }
    this.clearGrace();
    this.deliverFrames(true);
  }

  destroy(): void {
    if (this.flushTimer !== null) clearTimeout(this.flushTimer);
    if (this.timeoutTimer !== null) clearTimeout(this.timeoutTimer);
    this.clearGrace();
    this.ended = true;
    this.buffer = [];
  }

  // ---- Private ----

  // Whether every DATA packet END counted has played or sits in the buffer
  // with no hole before it. Data seqs run 1 to totalDataPackets and the buffer
  // holds nothing behind the playhead, so walking it from the playhead finds
  // the first one missing. A count below what already arrived is complete.
  private allDataArrived(): boolean {
    if (this.endTotal === null) return false;
    let next =
      this.nextExpectedSeq ??
      (this.buffer.length > 0 ? this.buffer[0].seq : null);
    // Nothing heard at all, so no hole to wait on.
    if (next === null) return true;
    for (const entry of this.buffer) {
      if (entry.seq !== next) break;
      next = (next + 1) & 0xffff;
    }
    return seqDiff(next, this.endTotal) > 0;
  }

  private clearGrace(): void {
    if (this.graceTimer === null) return;
    clearTimeout(this.graceTimer);
    this.graceTimer = null;
  }

  // Arm the flush `delayMs` from now, unless one is already due sooner.
  private scheduleFlush(delayMs: number): void {
    const delay = Math.max(0, delayMs);
    const atMs = performance.now() + delay;
    if (this.flushTimer !== null) {
      if (this.flushAtMs <= atMs) return;
      clearTimeout(this.flushTimer);
    }
    this.flushAtMs = atMs;
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      this.deliverFrames(false);
    }, delay);
  }

  private deliverFrames(isFinal: boolean): void {
    if (this.buffer.length === 0) {
      // Nothing to deliver. If END was received and no more data is expected,
      // still signal completion.
      if (isFinal && this.endReceived && !this.ended) {
        this.signalDone();
      }
      return;
    }

    // A burst joined mid-sentence starts wherever the window found it.
    this.nextExpectedSeq ??= this.buffer[0].seq;

    // Collect contiguous DATA entries starting from nextExpectedSeq. A gap is
    // waited on for one jitter window, measured from when the entry behind it
    // arrived, and then skipped: a lost packet costs its own audio, never the
    // rest of the burst.
    const toDeliver: BufferedFrame[] = [];
    const now = performance.now();
    while (this.buffer.length > 0) {
      const next = this.buffer[0];
      const gapExpired = now - next.arrivedMs >= JITTER_BUFFER_MS;
      if (isFinal || next.seq === this.nextExpectedSeq || gapExpired) {
        this.buffer.shift();
        this.nextExpectedSeq = (next.seq + 1) & 0xffff;
        toDeliver.push(next);
      } else {
        this.scheduleFlush(next.arrivedMs + JITTER_BUFFER_MS - now);
        break;
      }
    }

    if (toDeliver.length === 0) return;

    // Flatten all frames from all DATA packets in sequence order.
    const rawFrames = toDeliver.flatMap((entry) => entry.frames);

    // Somebody else has the floor: this burst is counted as a talker and still
    // finishes normally, it just makes no sound. The audio is dropped rather
    // than held, because by the time the floor frees it would be stale, and
    // the burst's own voice note carries it to this listener anyway.
    if (this.canPlay()) {
      this.backend
        .playFrames(this.burstIDHex, this.codec, rawFrames)
        .catch(() => {
          // Best-effort: playback errors are non-fatal.
        });
    }

    if (isFinal && this.buffer.length === 0 && this.endReceived) {
      this.signalDone();
    }
  }

  private signalDone(): void {
    if (this.ended) return;
    if (this.timeoutTimer !== null) {
      clearTimeout(this.timeoutTimer);
      this.timeoutTimer = null;
    }
    this.clearGrace();
    this.ended = true;
    this.backend.finishSession(this.burstIDHex);
    this.onDone(this.burstIDHex);
  }

  private resetTimeout(): void {
    if (this.timeoutTimer !== null) clearTimeout(this.timeoutTimer);
    this.timeoutTimer = setTimeout(() => {
      this.markEnded();
      this.flush();
    }, SESSION_TIMEOUT_MS);
  }
}

// ---- VoicePlayer ----

export class VoicePlayer {
  private readonly backend: AudioPlaybackBackend;
  // Told whenever the set of talkers changes, so the UI can stop naming one who
  // has stopped.
  //
  // Every other way a session ends is driven by a packet arriving, and the
  // caller re-reads `activeSessions` right after handing us that packet. The
  // idle timeout is the one that fires with nothing arriving, which is exactly
  // the case where the talker went quiet without saying so. Without this the
  // live pill naming them would outlive the audio, waiting for a packet that
  // is never coming.
  private readonly onSessionsChanged: () => void;
  // Key: "${senderPeerID}:${burstIDHex}"
  private sessions = new Map<string, VoiceSession>();
  // Which burst is being heard, of however many are arriving.
  //
  // One voice at a time. A mesh has no floor arbiter, so two people keying up
  // at once is ordinary rather than exceptional, and there is exactly one
  // speaker to play them through. Mixing was never on the table (neither client
  // does it), but neither is handing the speaker back and forth: each burst
  // arrives about fifteen packets a second, so alternating between two of them
  // tears down and rebuilds the whole decode-and-play pipeline thirty times a
  // second and leaves both voices unintelligible.
  //
  // So the first burst to produce audio keeps the speaker until it ends. The
  // others are still counted as talkers (the banner says how many), and their
  // voice notes still arrive afterwards, so nothing is lost; it is only not
  // heard live. bitchat follows the same rule.
  private floorKey: string | null = null;
  // Bursts closed by END, CANCELED or a cap, oldest first (MAX_CLOSED_MEMORY).
  // A packet for one of these opens nothing. One for a burst whose END is still
  // waiting on stragglers reaches its session, which is still open.
  private readonly closedBursts = new Set<string>();

  constructor(
    backend: AudioPlaybackBackend,
    onSessionsChanged: () => void = () => undefined,
  ) {
    this.backend = backend;
    this.onSessionsChanged = onSessionsChanged;
  }

  // Feed a raw VOICE_FRAME packet into the player.
  //
  // A group-scoped burst is refused here: it only ever travels sealed inside a
  // member's Noise session, so one broadcast in the clear is either misbuilt or
  // someone injecting audio into a group they cannot reach. bitchat-ios drops
  // it on the public path too.
  handlePacket(packet: Packet, senderPeerID: string): void {
    const burst = decodeBurstPacket(packet.payload);
    if (burst === null || burst.groupID !== undefined) return;
    this.handleBurst(burst, senderPeerID);
  }

  // The same burst bytes, however they arrived: broadcast in a VOICE_FRAME
  // packet, or sealed inside a peer's Noise session as a DM. Everything from
  // here down is scope-agnostic, which is the point of the shared format.
  //
  // A group burst (`groupID` set) is accepted here as it is, so the caller has
  // to have checked the roster and the thread first; see decodeBurstPacket.
  handleBurstPayload(payload: Uint8Array, senderPeerID: string): void {
    const burst = decodeBurstPacket(payload);
    if (!burst) return;
    this.handleBurst(burst, senderPeerID);
  }

  private handleBurst(burst: BurstPacket, senderPeerID: string): void {
    const burstIDHex = bytesToHex(burst.burstID);
    const key = `${senderPeerID}:${burstIDHex}`;
    // Already closed: every remaining packet of this burst is dead to us,
    // repeats of its END and CANCELED included.
    if (!this.sessions.has(key) && this.closedBursts.has(key)) return;

    switch (burst.kind) {
      case "start": {
        if (!this.sessions.has(key)) {
          this.openSession(key, burst.burstID, senderPeerID, burst.codec, true);
        }
        break;
      }
      case "data": {
        // A burst whose START we never saw. Two ordinary things cause this and
        // neither should mean silence: the START packet was lost (one dropped
        // packet at the head of a burst would otherwise mute the whole thing),
        // or we walked into range while somebody was already mid-sentence.
        //
        // Starting from a DATA packet is safe because the codec is not really
        // in question: 0x01 is the only value the format defines, and a burst
        // in any other codec would have been refused at the START anyway. This
        // is a receive-side recovery, so nothing on the wire changes and a
        // bitchat sender needs to do nothing differently.
        const session =
          this.sessions.get(key) ??
          this.openSession(
            key,
            burst.burstID,
            senderPeerID,
            VoiceCodec.AAC_LC_16KHZ_MONO,
            false,
          );
        if (!session.addFrames(burst.seq, burst.frames)) {
          // Cut off: free the slot, and remember the burst so its remaining
          // packets cannot open a fresh one.
          this.sessions.delete(key);
          // The floor goes with it, but the speaker is left alone: the cut-off
          // path plays what legitimately arrived before closing, and silencing
          // it here would throw away the audio it just flushed.
          this.releaseFloor(key);
          this.rememberClosed(key);
        }
        break;
      }
      case "end": {
        // Remembered even with no session here: a straggler of a burst whose
        // END arrived first has nothing to play into.
        this.rememberClosed(key);
        this.sessions.get(key)?.end(burst.totalDataPackets);
        break;
      }
      case "canceled": {
        this.rememberClosed(key);
        const session = this.sessions.get(key);
        if (session) session.destroy();
        this.sessions.delete(key);
        // The one case that silences the speaker rather than letting it finish.
        // A retraction means the talker wants what they said thrown away, and
        // up to two seconds of it can still be queued in the audio pipeline;
        // stopping the session there is what stops it being played, as in
        // bitchat.
        this.stopFloor(key, burstIDHex);
        break;
      }
    }
  }

  private openSession(
    key: string,
    burstID: Uint8Array,
    senderPeerID: string,
    codec: VoiceCodecId,
    openedFromStart: boolean,
  ): VoiceSession {
    // Only so many bursts can be in flight at once. Every one holds a jitter
    // buffer, and only one of them can be making sound, so past this point a
    // new burst buys nothing at the cost of memory. The oldest goes rather than
    // refusing the new one: a talker who just started is likelier to be the one
    // being listened to than one whose buffer has gone stale.
    if (this.sessions.size >= MAX_CONCURRENT_SESSIONS) {
      const oldest = this.sessions.keys().next().value;
      if (oldest !== undefined) {
        this.sessions.get(oldest)?.destroy();
        this.sessions.delete(oldest);
        this.releaseFloor(oldest);
      }
    }
    const session = new VoiceSession(
      bytesToHex(burstID),
      senderPeerID,
      codec,
      this.backend,
      (id) => {
        const doneKey = `${senderPeerID}:${id}`;
        this.sessions.delete(doneKey);
        // The burst finished on its own, so its tail is already queued and
        // playing out. Only the floor is given up; whoever was waiting behind
        // it is heard from their next batch on.
        this.releaseFloor(doneKey);
        this.onSessionsChanged();
      },
      () => this.holdsFloor(key),
      openedFromStart,
    );
    this.sessions.set(key, session);
    return session;
  }

  private rememberClosed(key: string): void {
    this.closedBursts.delete(key);
    if (this.closedBursts.size >= MAX_CLOSED_MEMORY) {
      const oldest = this.closedBursts.keys().next().value;
      if (oldest !== undefined) this.closedBursts.delete(oldest);
    }
    this.closedBursts.add(key);
  }

  // Whether this burst is the one being heard, taking the floor if it is free.
  // First to ask with audio in hand wins it. See floorKey.
  private holdsFloor(key: string): boolean {
    if (this.floorKey === null) this.floorKey = key;
    return this.floorKey === key;
  }

  // Give up the floor without touching what is already playing. The burst that
  // was waiting behind takes it on its next batch, so somebody who keyed up
  // while another person was talking is heard from the moment the floor frees
  // rather than not at all.
  private releaseFloor(key: string): void {
    if (this.floorKey === key) this.floorKey = null;
  }

  // Give up the floor and silence what is still queued behind it.
  private stopFloor(key: string, burstIDHex: string): void {
    if (this.floorKey !== key) return;
    this.floorKey = null;
    this.backend.stopSession(burstIDHex);
  }

  // Active PTT sessions (for UI display).
  get activeSessions(): { senderPeerID: string; burstIDHex: string }[] {
    return [...this.sessions.values()].map((s) => ({
      senderPeerID: s.senderPeerID,
      burstIDHex: s.burstIDHex,
    }));
  }

  // Tear down all sessions, as when the mesh stops.
  close(): void {
    for (const session of this.sessions.values()) session.destroy();
    this.sessions.clear();
    this.closedBursts.clear();
    this.floorKey = null;
  }
}
