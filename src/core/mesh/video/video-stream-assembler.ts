// The receiving side of one live video stream: packets in, decodable units
// out, per track in sequence order.
//
// Packets arrive duplicated, reordered or not at all. A DATA shard is parsed
// the moment it lands; parity rebuilds lost shards once any k symbols of a
// block are present. A missing unit is waited for until the next one that did
// arrive is about to be due: by then any parity that could rebuild it is here.
//
// Every picture names the one it is predicted from, and is released only if
// that one was. So a lost picture nothing depends on costs itself alone, and
// any other loss holds the last good picture until the next keyframe rather
// than showing corruption.
//
// Pure: the caller supplies time and confines it to one queue.

import { fecRegion, fecSymbol } from "./fec-symbol";
import type { LivePlayoutClock } from "./live-playout-clock";
import { reconstruct } from "./reed-solomon";
import { expandCount, expandSequence } from "./sequence";
import {
  decodeEntries,
  type LiveVideoConfig,
  type LiveVideoEntry,
  type VideoBurstPacket,
  type VideoTrack,
} from "./video-burst-packet";

// Every cap bounds what a hostile sender can make a viewer hold.
const MAX_TRACKED_BLOCKS = 48;
const MAX_PENDING_UNITS = 192;
const MAX_READY_UNITS = 192;
// Bytes in pending and ready units, both tracks together. The counts alone
// let a signed stream strand its whole receive allowance (24 MiB) in units
// that never finish. The High preset sends about 48 KB/s, and an honest
// stream holds about a second of it plus a keyframe, under 200 KB.
const DEFAULT_MAX_BUFFERED_BYTES = 2 * 1024 * 1024;
// Playout delays a unit may stay unfinished after its first piece. A path that
// spreads the pieces wider than that loses it, rather than holding memory.
const PENDING_EXPIRY_DELAYS = 3;
// Sequences behind the recent-loss figure the viewer's quality badge shows.
const LOSS_WINDOW = 128;
// A gap is given up this long before the next unit is due, leaving time to
// decode it.
const SKIP_LEAD_MS = 40;
// Pictures a later one may still name: a reference reaches 7 back.
const MAX_RELEASED_REFERENCES = 16;
const DEFAULT_MAX_UNIT_BYTES = 256 * 1024;

const TRACKS: readonly VideoTrack[] = ["video", "audio"];

export type LiveVideoOutput =
  | { kind: "config"; config: LiveVideoConfig }
  // A keyframe, or a picture whose reference was released.
  | {
      kind: "video";
      sequence: number;
      ptsMs: number;
      keyframe: boolean;
      data: Uint8Array;
    }
  | { kind: "audio"; sequence: number; ptsMs: number; data: Uint8Array }
  // Video units lost, or undecodable after a loss, and passed over.
  | { kind: "videoSkipped"; count: number }
  | { kind: "ended"; durationMs: number }
  | { kind: "canceled" };

export interface LiveVideoReceiveStats {
  packets: number;
  bytes: number;
  recoveredShards: number;
  videoUnits: number;
  audioUnits: number;
  skippedVideoUnits: number;
  // Bytes held in units not yet released.
  bufferedBytes: number;
  // Packet loss over the last LOSS_WINDOW sequences, 0 to 1.
  recentLoss: number;
}

interface BlockState {
  sources: Map<number, Uint8Array>;
  parities: Map<number, Uint8Array>;
  sourceCount: number | null;
  parityCount: number | null;
  complete: boolean;
}

interface PendingUnit {
  keyframe: boolean;
  discardable: boolean;
  referenceBack: number;
  ptsMs: number;
  fragments: (Uint8Array | null)[];
  received: number;
  bytes: number;
  firstMs: number;
}

interface ReadyUnit {
  ptsMs: number;
  keyframe: boolean;
  discardable: boolean;
  referenceBack: number;
  data: Uint8Array;
}

interface TrackState {
  // Map iteration is insertion order, so the first key is the oldest.
  pending: Map<number, PendingUnit>;
  ready: Map<number, ReadyUnit>;
  next: number | null;
  lastReference: number | null;
  released: number;
}

function sameConfig(a: LiveVideoConfig, b: LiveVideoConfig | null): boolean {
  return (
    b !== null &&
    a.videoCodec === b.videoCodec &&
    a.width === b.width &&
    a.height === b.height &&
    a.fps === b.fps &&
    a.bitrateKbps === b.bitrateKbps &&
    a.audioCodec === b.audioCodec &&
    a.repairWindowMs === b.repairWindowMs
  );
}

function minKey(map: ReadonlyMap<number, unknown>): number | null {
  let min: number | null = null;
  for (const key of map.keys()) if (min === null || key < min) min = key;
  return min;
}

// Where a track's playback starts: the first unit to complete, unless a
// keyframe before it is still arriving (its last fragment rebuilt from parity,
// say). Starting past that keyframe would refuse its last fragment as already
// played, and the picture would wait for the next one. Only a keyframe is worth
// that: no delta before the first keyframe can be decoded.
function playbackStart(track: TrackState, completed: number): number {
  let start = completed;
  for (const [sequence, unit] of track.pending) {
    if (unit.keyframe && sequence < start) start = sequence;
  }
  return start;
}

export class VideoStreamAssembler {
  private readonly blocks = new Map<number, BlockState>();
  private readonly tracks: Record<VideoTrack, TrackState> = {
    video: VideoStreamAssembler.track(),
    audio: VideoStreamAssembler.track(),
  };
  private lastConfig: LiveVideoConfig | null = null;
  // Pictures released that a later one may name, oldest first.
  private releasedReferences: number[] = [];
  // Pictures are being withheld for want of a keyframe.
  private withholding = false;
  private expectedUnits: Record<VideoTrack, number> | null = null;
  private endDurationMs: number | null = null;
  private finished = false;

  private packets = 0;
  private bytes = 0;
  private recoveredShards = 0;
  private skippedVideo = 0;
  private highestSequence: number | null = null;
  private readonly recent = new Set<number>();
  private buffered = 0;

  constructor(
    private readonly clock: LivePlayoutClock,
    private readonly maxUnitBytes = DEFAULT_MAX_UNIT_BYTES,
    private readonly maxBufferedBytes = DEFAULT_MAX_BUFFERED_BYTES,
  ) {}

  private static track(): TrackState {
    return {
      pending: new Map(),
      ready: new Map(),
      next: null,
      lastReference: null,
      released: 0,
    };
  }

  get config(): LiveVideoConfig | null {
    return this.lastConfig;
  }

  // The sender's END arrived, so anything still missing is tail loss rather
  // than a pause.
  get endReceived(): boolean {
    return this.expectedUnits !== null;
  }

  // A picture was withheld for want of its reference and no keyframe has come
  // since, so the viewer should ask for one. False while a new stream's first
  // keyframe is still on its way.
  get needsKeyframe(): boolean {
    return this.withholding;
  }

  get isFinished(): boolean {
    return this.finished;
  }

  stats(): LiveVideoReceiveStats {
    let recentLoss = 0;
    const high = this.highestSequence;
    if (high !== null) {
      const window = Math.min(LOSS_WINDOW, high + 1);
      let seen = 0;
      for (const s of this.recent) if (s > high - window) seen++;
      recentLoss = Math.min(Math.max(1 - seen / window, 0), 1);
    }
    return {
      packets: this.packets,
      bytes: this.bytes,
      recoveredShards: this.recoveredShards,
      videoUnits: this.tracks.video.released,
      audioUnits: this.tracks.audio.released,
      skippedVideoUnits: this.skippedVideo,
      bufferedBytes: this.buffered,
      recentLoss,
    };
  }

  onPacket(
    packet: VideoBurstPacket,
    sizeBytes: number,
    nowMs: number,
  ): LiveVideoOutput[] {
    if (this.finished) return [];
    this.packets++;
    this.bytes += sizeBytes;
    this.recordSequence(packet.sequence);
    const out: LiveVideoOutput[] = [];
    switch (packet.kind) {
      case "start":
        if (!sameConfig(packet.config, this.lastConfig)) {
          this.lastConfig = packet.config;
          this.clock.setRepairWindow(packet.config.repairWindowMs);
          out.push({ kind: "config", config: packet.config });
        }
        break;
      case "data":
        this.onData(packet.block, packet.index, packet.region, nowMs);
        break;
      case "parity":
        this.onParity(packet, nowMs);
        break;
      case "end":
        this.expectedUnits = {
          video: packet.videoUnits,
          audio: packet.audioUnits,
        };
        this.endDurationMs = packet.durationMs;
        break;
      case "canceled":
        this.finished = true;
        return [{ kind: "canceled" }];
      // A viewer's report, which travels the other way.
      case "feedback":
        break;
    }
    out.push(...this.release(nowMs));
    return out;
  }

  // Skips gaps whose deadline passed; call periodically.
  onTick(nowMs: number): LiveVideoOutput[] {
    return this.finished ? [] : this.release(nowMs);
  }

  // Releases everything buffered, skipping open gaps, without ending the
  // stream: a viewer whose link went quiet keeps what it has and carries on
  // when packets return.
  drain(): LiveVideoOutput[] {
    return this.finished ? [] : this.release(Infinity);
  }

  // Forces every buffered unit out and ends the stream.
  flush(): LiveVideoOutput[] {
    if (this.finished) return [];
    const out = this.release(Infinity);
    // release() has already ended it if END's totals were met.
    if (!this.finished) {
      this.finished = true;
      out.push({ kind: "ended", durationMs: this.endDurationMs ?? 0 });
    }
    return out;
  }

  // ---- Blocks ----

  private onData(
    block: number,
    index: number,
    region: Uint8Array,
    nowMs: number,
  ): void {
    const state = this.blockState(block);
    if (state.complete || state.sources.has(index)) return;
    if (state.sourceCount !== null && index >= state.sourceCount) return;
    state.sources.set(index, region);
    this.ingestRegion(region, nowMs, false);
    this.tryRecover(state, nowMs);
  }

  private onParity(
    p: Extract<VideoBurstPacket, { kind: "parity" }>,
    nowMs: number,
  ): void {
    const state = this.blockState(p.block);
    if (state.complete) return;
    if (
      state.sourceCount !== null &&
      (state.sourceCount !== p.sourceCount ||
        state.parityCount !== p.parityCount)
    ) {
      return;
    }
    const existing = state.parities.values().next().value;
    if (existing !== undefined && existing.length !== p.symbol.length) return;
    for (const index of state.sources.keys()) {
      if (index >= p.sourceCount) return;
    }
    state.sourceCount = p.sourceCount;
    state.parityCount = p.parityCount;
    if (!state.parities.has(p.parityIndex)) {
      state.parities.set(p.parityIndex, p.symbol);
    }
    this.tryRecover(state, nowMs);
  }

  private tryRecover(state: BlockState, nowMs: number): void {
    const k = state.sourceCount;
    if (k === null) return;
    if (state.sources.size >= k) {
      state.complete = true;
      return;
    }
    const symbolLength = state.parities.values().next().value?.length;
    if (
      state.sources.size + state.parities.size < k ||
      symbolLength === undefined
    ) {
      return;
    }
    state.complete = true;
    for (const region of state.sources.values()) {
      if (region.length + 2 > symbolLength) return;
    }
    const slots = Array.from({ length: k }, (_, i) => {
      const region = state.sources.get(i);
      return region === undefined ? null : fecSymbol(region, symbolLength);
    });
    const rebuilt = reconstruct(slots, state.parities);
    if (rebuilt === null) return;
    for (let i = 0; i < k; i++) {
      if (state.sources.has(i)) continue;
      const region = fecRegion(rebuilt[i]);
      if (region === null) continue;
      state.sources.set(i, region);
      this.recoveredShards++;
      this.ingestRegion(region, nowMs, true);
    }
  }

  private blockState(block: number): BlockState {
    const known = this.blocks.get(block);
    if (known !== undefined) return known;
    while (this.blocks.size >= MAX_TRACKED_BLOCKS) {
      this.blocks.delete(this.blocks.keys().next().value as number);
    }
    const state: BlockState = {
      sources: new Map(),
      parities: new Map(),
      sourceCount: null,
      parityCount: null,
      complete: false,
    };
    this.blocks.set(block, state);
    return state;
  }

  // ---- Units ----

  private ingestRegion(
    region: Uint8Array,
    nowMs: number,
    rebuilt: boolean,
  ): void {
    for (const entry of decodeEntries(region) ?? []) {
      this.ingestEntry(entry, nowMs, rebuilt);
    }
  }

  private ingestEntry(
    entry: LiveVideoEntry,
    nowMs: number,
    rebuilt: boolean,
  ): void {
    const track = this.tracks[entry.track];
    const sequence = expandSequence(
      entry.unitSequence,
      track.next ?? track.lastReference ?? entry.unitSequence,
    );
    if (track.next !== null && sequence < track.next) return;
    if (track.ready.has(sequence)) return;
    let pending = track.pending.get(sequence);
    if (pending === undefined) {
      if (track.pending.size >= MAX_PENDING_UNITS) {
        this.dropPending(track, track.pending.keys().next().value as number);
      }
      pending = {
        keyframe: entry.keyframe,
        discardable: entry.discardable,
        referenceBack: entry.referenceBack,
        ptsMs: entry.ptsMs,
        fragments: new Array<Uint8Array | null>(entry.fragmentCount).fill(null),
        received: 0,
        bytes: 0,
        firstMs: nowMs,
      };
      track.pending.set(sequence, pending);
      if (!rebuilt) this.clock.observe(entry.ptsMs, nowMs);
    }
    if (
      pending.fragments.length !== entry.fragmentCount ||
      pending.keyframe !== entry.keyframe ||
      pending.discardable !== entry.discardable ||
      pending.referenceBack !== entry.referenceBack ||
      pending.fragments[entry.fragmentIndex] !== null
    ) {
      return;
    }
    if (pending.bytes + entry.bytes.length > this.maxUnitBytes) {
      this.dropPending(track, sequence);
      return;
    }
    pending.bytes += entry.bytes.length;
    this.buffered += entry.bytes.length;
    pending.fragments[entry.fragmentIndex] = entry.bytes;
    pending.received++;
    if (pending.received < pending.fragments.length) return;
    track.pending.delete(sequence);
    const data = new Uint8Array(pending.bytes);
    let offset = 0;
    for (const fragment of pending.fragments as Uint8Array[]) {
      data.set(fragment, offset);
      offset += fragment.length;
    }
    if (track.next === null) track.next = playbackStart(track, sequence);
    track.lastReference = sequence;
    track.ready.set(sequence, {
      ptsMs: pending.ptsMs,
      keyframe: pending.keyframe,
      discardable: pending.discardable,
      referenceBack: pending.referenceBack,
      data,
    });
    if (track.ready.size > MAX_READY_UNITS) {
      // A backlog this deep means the head gap will never fill.
      this.skip(entry.track, minKey(track.ready) as number);
    }
  }

  private release(nowMs: number): LiveVideoOutput[] {
    const out: LiveVideoOutput[] = [];
    this.trimPending(nowMs);
    for (const type of TRACKS) {
      const track = this.tracks[type];
      while (track.next !== null) {
        const next = track.next;
        const unit = track.ready.get(next);
        if (unit !== undefined) {
          track.ready.delete(next);
          this.buffered -= unit.data.length;
          track.next = next + 1;
          track.released++;
          this.emit(type, next, unit, out);
          continue;
        }
        const target = minKey(track.ready);
        if (target === null) break;
        const due = this.clock.dueMs(track.ready.get(target)?.ptsMs ?? 0);
        // Over budget with nothing pending left to let go, ready units alone
        // are the excess: the track holding most of them skips its gap now,
        // as a full ready queue does, and the other plays on.
        if (
          nowMs === Infinity ||
          due === null ||
          nowMs >= due - SKIP_LEAD_MS ||
          (this.buffered > this.maxBufferedBytes && this.holdsMostReady(type))
        ) {
          const skipped = this.skip(type, target);
          if (type === "video" && skipped > 0) {
            out.push({ kind: "videoSkipped", count: skipped });
          }
          continue;
        }
        break;
      }
    }
    if (this.expectedUnits !== null && !this.finished) {
      const expected = this.expectedUnits;
      const done = TRACKS.every((type) => {
        const total = expected[type];
        if (total === 0) return true;
        const next = this.tracks[type].next;
        return next !== null && next >= expandCount(total, next);
      });
      if (done) {
        this.finished = true;
        out.push({ kind: "ended", durationMs: this.endDurationMs ?? 0 });
      }
    }
    return out;
  }

  private holdsMostReady(type: VideoTrack): boolean {
    const readyBytes = (track: VideoTrack): number => {
      let bytes = 0;
      for (const unit of this.tracks[track].ready.values()) {
        bytes += unit.data.length;
      }
      return bytes;
    };
    const mine = readyBytes(type);
    return TRACKS.every((other) => other === type || readyBytes(other) <= mine);
  }

  private emit(
    type: VideoTrack,
    sequence: number,
    unit: ReadyUnit,
    out: LiveVideoOutput[],
  ): void {
    if (type === "audio") {
      out.push({ kind: "audio", sequence, ptsMs: unit.ptsMs, data: unit.data });
      return;
    }
    if (unit.keyframe) {
      // Nothing after a keyframe is predicted from anything before it.
      this.releasedReferences = [];
      this.withholding = false;
    } else if (
      this.withholding ||
      !this.releasedReferences.includes(sequence - unit.referenceBack)
    ) {
      this.withholding = true;
      this.skippedVideo++;
      out.push({ kind: "videoSkipped", count: 1 });
      return;
    }
    if (!unit.discardable) {
      this.releasedReferences.push(sequence);
      if (this.releasedReferences.length > MAX_RELEASED_REFERENCES) {
        this.releasedReferences.shift();
      }
    }
    out.push({
      kind: "video",
      sequence,
      ptsMs: unit.ptsMs,
      keyframe: unit.keyframe,
      data: unit.data,
    });
  }

  private skip(type: VideoTrack, target: number): number {
    const track = this.tracks[type];
    if (track.next === null) return 0;
    const skipped = Math.max(target - track.next, 0);
    if (skipped > 0) {
      for (const sequence of track.pending.keys()) {
        if (sequence < target) this.dropPending(track, sequence);
      }
      // Whether a skipped picture mattered shows when the next names its
      // reference.
      if (type === "video") this.skippedVideo += skipped;
    }
    track.next = target;
    return skipped;
  }

  // Pending units past their expiry go, then the oldest while still over the
  // byte budget. To the viewer it is packet loss: the gap is skipped, the
  // picture may hold until the next keyframe, and the stream stays up.
  private trimPending(nowMs: number): void {
    const expiry = this.clock.delayMs * PENDING_EXPIRY_DELAYS;
    for (const type of TRACKS) {
      const track = this.tracks[type];
      for (const [sequence, unit] of track.pending) {
        if (nowMs - unit.firstMs >= expiry) this.dropPending(track, sequence);
      }
    }
    while (this.buffered > this.maxBufferedBytes) {
      // Each map's first entry is its track's oldest unit.
      let oldest: { track: TrackState; sequence: number } | null = null;
      let oldestMs = Infinity;
      for (const type of TRACKS) {
        const track = this.tracks[type];
        const head = track.pending.entries().next().value;
        if (head !== undefined && head[1].firstMs < oldestMs) {
          oldest = { track, sequence: head[0] };
          oldestMs = head[1].firstMs;
        }
      }
      if (oldest === null) return;
      this.dropPending(oldest.track, oldest.sequence);
    }
  }

  private dropPending(track: TrackState, sequence: number): void {
    const unit = track.pending.get(sequence);
    if (unit === undefined) return;
    this.buffered -= unit.bytes;
    track.pending.delete(sequence);
  }

  // ---- Sequence numbers ----

  private recordSequence(sequence: number): void {
    const expanded = expandSequence(sequence, this.highestSequence ?? sequence);
    if (this.recent.has(expanded)) return;
    this.recent.add(expanded);
    if (this.highestSequence === null || expanded > this.highestSequence) {
      this.highestSequence = expanded;
    }
    // A Set iterates in insertion order, so the first value is the oldest.
    while (this.recent.size > LOSS_WINDOW) {
      this.recent.delete(this.recent.values().next().value as number);
    }
  }
}
