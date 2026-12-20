// Watching live video: every stream in range becomes a row in its chat, shows
// a live picture while that chat is open, and ends as a recording.
// LIVE_VIDEO_V1 "Receiver behavior" is the contract.
//
// A stream is received whether or not anyone is watching: assembling and
// recording are cheap, and a stream only whoever had the right chat open could
// see would leave no trace for anyone else. Its row appears with the first
// picture rather than with START, so a stray START or a stream canceled within
// a second leaves nothing behind. Decoding is not cheap, so units reach the
// screen only while the chat is open, and sound only for the one stream the
// user unmuted, never over live voice.
//
// A stream quiet for 4 s shows as reconnecting and keeps its row; a quiet one
// whose END arrived finishes, and one with no END closes after 90 s. Every end
// leaves the recording rebuilt here in the row, and the sender's own file
// (video_<id>.mp4), if it arrives, takes the row over. Packets after a silence
// close open a row for the new segment, since joining two recordings needs a
// remux; the sender's file, being the whole stream, replaces both.
//
// Every wait above runs on the monotonic clock: the phone's clock set mid
// stream would read as a long silence or a burst of late frames. Wall time
// only names the recording and stamps the row.

import NativeAirhopVideo from "@bridge/NativeAirhopVideo";
import { bytesToBase64 } from "@core/encoding/base64";
import { LiveVideoPlayout } from "@core/mesh/video/live-video-playout";
import {
  decodeVideoBurstPacket,
  STREAM_ID_BYTES,
} from "@core/mesh/video/video-burst-packet";
import {
  VideoStreamAssembler,
  type LiveVideoOutput,
} from "@core/mesh/video/video-stream-assembler";
import { liveVideoFileName } from "@core/mesh/wire/file-packet";
import { bytesToHex } from "@noble/hashes/utils.js";
import {
  useChatStore,
  type ChatAttachment,
  type ChatMessage,
} from "@store/chat-store";
import { useSettingsStore } from "@store/settings-store";
import { isDmChannel } from "@utils/channel-key";
import * as FileSystem from "expo-file-system";
import {
  CACHE_FILE_PREFIX,
  deleteUnreferencedAttachments,
  enforceIncomingQuota,
  INCOMING_FILE_PREFIX,
  INCOMING_PRIVATE_FILE_PREFIX,
} from "./attachment-cache";
import { trackLiveVideoWork } from "./live-video-work";
import { sweepMediaIfDue } from "./media-retention";

// LIVE_VIDEO_V1's resource bounds. Every one caps what a hostile sender in
// range can make this phone hold.
const MAX_STREAMS = 4;
const MAX_STREAM_BYTES = 24 * 1024 * 1024;
const MAX_BYTES_PER_SECOND = 96_000;
const BURST_ALLOWANCE_SECONDS = 3;

const QUIET_MS = 4_000;
// A stream that shows no picture in this long is let go, with its empty
// recording and its MAX_STREAMS slot. A late joiner gets a picture at the next
// keyframe, two seconds at most, so this is generous. It is not shut out: a
// sender sending sound only has no keyframe to offer, and its next packet opens
// the stream again.
const PICTURE_DEADLINE_MS = 10_000;
const CLOSE_AFTER_SILENCE_MS = 90_000;
// Fine enough for 24 fps; the clock below is what keeps frames even.
const TICK_MS = 40;
// How long a stream that ended is remembered, so its END copies and stray
// late packets cannot open it again.
const FINISHED_MEMORY = 64;

// A live recording as this receiver and the sender name theirs:
// airhop_in_<ms>_video_<id>.mp4 (airhop_in_dm_ from a DM) and
// airhop_<ms>_video_<id>.mp4, stamped when the stream opened.
const LIVE_CAPTURE_NAME = new RegExp(
  `^${CACHE_FILE_PREFIX}(?:in_(?:dm_)?)?([0-9]+)_video_[0-9a-f]{${String(STREAM_ID_BYTES * 2)}}[.]mp4$`,
);
// Anything stamped before this was opened by an earlier process, so nothing
// in this one is still writing it.
const PROCESS_LOADED_AT_MS = Date.now();

export function liveVideoRowID(senderPeerID: string, streamID: string): string {
  return `live-video-${senderPeerID}-${streamID}`;
}

interface Unit {
  track: "video" | "audio";
  ptsMs: number;
  keyframe: boolean;
  data: Uint8Array;
}

interface Stream {
  key: string;
  senderPeerID: string;
  streamID: string;
  channel: string;
  rowID: string;
  assembler: VideoStreamAssembler;
  playout: LiveVideoPlayout<Unit>;
  // Set once START arrives: until then there is no recording.
  config: { width: number; height: number; hasAudio: boolean } | null;
  // Whether the row is in the chat; it is added with the first picture.
  rowAdded: boolean;
  // Video went undecoded while nobody watched; decoding resumes at a keyframe.
  decodeStale: boolean;
  recordingPath: string | null;
  openedAtMs: number;
  lastPacketMs: number;
  quiet: boolean;
  totalBytes: number;
  byteTokens: number;
  lastRefillMs: number;
}

export interface LiveVideoReceiverDeps {
  resolveNickname: (peerID: string) => string;
  // The chat on screen, or null.
  watchedChannel: () => string | null;
  // Live voice owns the speaker while anyone is talking.
  playAudio: (streamKey: string, frames: Uint8Array[]) => void;
  stopAudio: (streamKey: string) => void;
  // A stream opened, closed, went quiet or resumed; `streamCount` and
  // `liveCount` have the new numbers.
  onStreamsChanged?: () => void;
  // Monotonic milliseconds.
  now?: () => number;
}

export class LiveVideoReceiver {
  private readonly streams = new Map<string, Stream>();
  // Streams that ended, keyed like `streams`: true when their packets may
  // open a new row, false when the stream is over for good.
  private readonly finished = new Map<string, boolean>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private audibleRow: string | null = null;
  private readonly listeners = new Set<() => void>();
  private readonly now: () => number;

  constructor(private readonly deps: LiveVideoReceiverDeps) {
    this.now = deps.now ?? (() => performance.now());
  }

  static get available(): boolean {
    return NativeAirhopVideo !== null && NativeAirhopVideo !== undefined;
  }

  // Rows left live by a process that died cannot come back: their stream is
  // either over or will reopen with a fresh START. Nor can the partial
  // recordings behind them, sent or received, which no row points at any more
  // and which would otherwise sit unplayable against the received-media quota
  // until retention.
  dropStaleRows(): void {
    const chat = useChatStore.getState();
    for (const [channel, list] of Object.entries(chat.messages)) {
      for (const m of list) {
        if (m.liveVideo !== undefined) chat.removeMessage(channel, m.id);
      }
    }
    dropOrphanCaptures();
  }

  // One VideoBurstPacket from `senderPeerID`, already authenticated: signed and
  // fresh on the mesh, or sealed in that peer's Noise session.
  onPacket(senderPeerID: string, channel: string, payload: Uint8Array): void {
    if (!useSettingsStore.getState().liveVideoEnabled) return;
    if (!LiveVideoReceiver.available) return;
    const packet = decodeVideoBurstPacket(payload);
    if (packet === null || packet.streamID.length !== STREAM_ID_BYTES) return;
    const streamID = bytesToHex(packet.streamID);
    const key = `${senderPeerID}:${streamID}`;
    const now = this.now();

    let stream = this.streams.get(key);
    if (stream === undefined) {
      const reopenable = this.finished.get(key);
      if (reopenable === false) return;
      // END or CANCELED with nothing open here: never followed, forgotten, or
      // closed by silence. Opening it would end the sender's current stream.
      // One closed by silence is now over for good, and a discard takes its
      // rows.
      if (packet.kind === "end" || packet.kind === "canceled") {
        if (reopenable === true) {
          this.rememberFinished(key, false);
          if (packet.kind === "canceled") {
            removeRows(channel, senderPeerID, streamID);
          }
        }
        return;
      }
      // One camera, one stream: a sender's new stream means the old one is
      // over, even if its END was lost.
      for (const other of [...this.streams.values()]) {
        if (other.senderPeerID === senderPeerID) this.end(other, false);
      }
      if (this.streams.size >= MAX_STREAMS) return;
      stream = this.open(key, senderPeerID, streamID, channel, now);
      this.finished.delete(key);
    }

    const admitted = this.admit(stream, payload.length, now);
    if (admitted !== "ok") {
      // Over the rate is a sender past the format's bound, ended for good. The
      // total only bounds one recording: a stream over Wi-Fi Aware or LAN
      // reaches it in minutes, so its next packet opens the next segment, as
      // one resumed after a silence does.
      this.close(stream, admitted === "total" ? "reopenable" : "ended");
      return;
    }
    stream.lastPacketMs = now;
    if (stream.quiet) this.setQuiet(stream, false);
    this.apply(
      stream,
      stream.assembler.onPacket(packet, payload.length, now),
      now,
    );
    this.ensureTicking();
  }

  // The sender's own recording arrived as a file. Returns true when it took
  // the stream's rows over, in which case the caller adds no row of its own.
  absorbFinalFile(
    senderPeerID: string,
    channel: string,
    streamID: string,
    attachment: ChatAttachment,
  ): boolean {
    // A fast transfer can beat END, or even the first picture. The file is the
    // whole stream either way, so the stream is over for good and no stray
    // packet opens a row beside it.
    const key = `${senderPeerID}:${streamID}`;
    const live = this.streams.get(key);
    if (live !== undefined) this.close(live, "replaced");
    this.rememberFinished(key, false);
    const rows = streamRows(channel, senderPeerID, streamID);
    if (rows.length === 0) return false;
    const chat = useChatStore.getState();
    const [kept, ...rest] = rows;
    const rebuilt = rowFiles(rows);
    for (const row of rest) chat.removeMessage(channel, row.id);
    chat.setLiveVideoRow(channel, kept.id, {
      liveVideo: undefined,
      attachment,
    });
    // Only once no row of the stream points at them, and through the counted
    // cleanup: a forward of a rebuilt recording shares its file.
    deleteUnreferencedAttachments(rebuilt);
    return true;
  }

  // Streams being received, a picture yet or not.
  get streamCount(): number {
    return this.streams.size;
  }

  // Streams with packets arriving, not quiet ones waiting to resume.
  get liveCount(): number {
    let live = 0;
    for (const stream of this.streams.values()) if (!stream.quiet) live++;
    return live;
  }

  // ---- Sound ----

  // The one row whose sound plays, or null for none.
  get audible(): string | null {
    return this.audibleRow;
  }

  setAudible(rowID: string | null): void {
    if (rowID === this.audibleRow) return;
    const previous = this.streamForRow(this.audibleRow);
    if (previous !== undefined) this.deps.stopAudio(previous.key);
    this.audibleRow = rowID;
    for (const fn of this.listeners) fn();
  }

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  // Everything stops: the mesh went down or the app is being wiped. What was
  // received so far is still kept as a recording.
  stop(): void {
    for (const stream of [...this.streams.values()]) this.end(stream, true);
    this.stopTicking();
  }

  // ---- Internals ----

  // A stream with a row ends as its recording; one that never showed a
  // picture just goes, its recording with it. A reopenable one takes a new row
  // if its packets come back, as they do once a stopped mesh restarts.
  private end(stream: Stream, reopenable: boolean): void {
    if (stream.rowAdded) {
      this.close(stream, reopenable ? "reopenable" : "ended");
      return;
    }
    this.streams.delete(stream.key);
    this.deps.onStreamsChanged?.();
    // A resumed segment let go before its picture still has the rows of the
    // segments before it, which a later discard has to find.
    if (!reopenable) this.rememberFinished(stream.key, false);
    else if (
      streamRows(stream.channel, stream.senderPeerID, stream.streamID).length >
      0
    ) {
      this.rememberFinished(stream.key, true);
    }
    NativeAirhopVideo?.cancelRecording(stream.key);
    if (stream.recordingPath !== null) deleteFile(stream.recordingPath);
    if (this.streams.size === 0) this.stopTicking();
  }

  // "replaced" is the sender's file taking the row, which discards the
  // recording rebuilt here.
  private close(
    stream: Stream,
    why: "ended" | "reopenable" | "replaced",
  ): void {
    this.streams.delete(stream.key);
    this.deps.onStreamsChanged?.();
    this.rememberFinished(stream.key, why === "reopenable");
    this.deps.stopAudio(stream.key);
    NativeAirhopVideo?.releaseDecoder(stream.key);
    if (this.audibleRow === stream.rowID) this.setAudible(null);
    if (why === "replaced") {
      if (stream.recordingPath !== null) {
        NativeAirhopVideo?.cancelRecording(stream.key);
        deleteFile(stream.recordingPath);
      }
      return;
    }
    void trackLiveVideoWork(this.finishRecording(stream));
    if (this.streams.size === 0) this.stopTicking();
  }

  private open(
    key: string,
    senderPeerID: string,
    streamID: string,
    channel: string,
    now: number,
  ): Stream {
    // A segment after a dropout gets a row of its own, so its ID must differ
    // from the rows the stream already left.
    const base = liveVideoRowID(senderPeerID, streamID);
    const resumed = streamRows(channel, senderPeerID, streamID).length > 0;
    const stream: Stream = {
      key,
      senderPeerID,
      streamID,
      channel,
      rowID: resumed ? `${base}-${String(Date.now())}` : base,
      assembler: new VideoStreamAssembler(),
      playout: new LiveVideoPlayout<Unit>(),
      config: null,
      rowAdded: false,
      decodeStale: false,
      recordingPath: null,
      openedAtMs: now,
      lastPacketMs: now,
      quiet: false,
      totalBytes: 0,
      byteTokens: MAX_BYTES_PER_SECOND * BURST_ALLOWANCE_SECONDS,
      lastRefillMs: now,
    };
    this.streams.set(key, stream);
    this.deps.onStreamsChanged?.();
    return stream;
  }

  // The per-stream byte budget: a sustained rate with a few seconds of burst,
  // and a total per segment.
  private admit(
    stream: Stream,
    bytes: number,
    now: number,
  ): "ok" | "rate" | "total" {
    const elapsed = Math.max(0, now - stream.lastRefillMs) / 1000;
    stream.lastRefillMs = now;
    stream.byteTokens = Math.min(
      MAX_BYTES_PER_SECOND * BURST_ALLOWANCE_SECONDS,
      stream.byteTokens + elapsed * MAX_BYTES_PER_SECOND,
    );
    stream.byteTokens -= bytes;
    stream.totalBytes += bytes;
    if (stream.byteTokens < 0) return "rate";
    return stream.totalBytes <= MAX_STREAM_BYTES ? "ok" : "total";
  }

  private apply(stream: Stream, outputs: LiveVideoOutput[], now: number): void {
    for (const out of outputs) {
      switch (out.kind) {
        case "config":
          this.configure(stream, out.config);
          break;
        case "video":
        case "audio": {
          if (stream.config === null) break;
          const unit: Unit = {
            track: out.kind,
            ptsMs: out.ptsMs,
            keyframe: out.kind === "video" && out.keyframe,
            data: out.data,
          };
          this.record(stream, unit);
          stream.playout.push(unit, now);
          // The assembler releases no video before a keyframe, so this is the
          // first picture.
          if (unit.track === "video" && !stream.rowAdded) this.addRow(stream);
          break;
        }
        case "videoSkipped":
          break;
        case "ended":
          this.present(stream, stream.playout.flush());
          this.close(stream, "ended");
          return;
        case "canceled":
          this.cancel(stream);
          return;
      }
    }
  }

  private configure(
    stream: Stream,
    config: { width: number; height: number; hasAudio: boolean },
  ): void {
    if (stream.config !== null) {
      // A new START mid-stream: a new size the row should take. The recording
      // keeps the first format; a decoder reconfigures on its next keyframe.
      stream.config = { ...stream.config, ...config };
      this.updateRow(stream);
      return;
    }
    stream.config = config;
    const file = new FileSystem.File(
      FileSystem.Paths.cache,
      `${isDmChannel(stream.channel) ? INCOMING_PRIVATE_FILE_PREFIX : INCOMING_FILE_PREFIX}${String(Date.now())}_${liveVideoFileName(stream.streamID)}`,
    );
    stream.recordingPath = file.uri;
    void NativeAirhopVideo?.startRecording(
      stream.key,
      file.uri,
      config.width,
      config.height,
      config.hasAudio,
    ).catch(() => {
      stream.recordingPath = null;
    });
  }

  private addRow(stream: Stream): void {
    const config = stream.config;
    if (config === null) return;
    stream.rowAdded = true;
    const chat = useChatStore.getState();
    if (isDmChannel(stream.channel)) chat.addChannel(stream.channel);
    chat.addMessage({
      id: stream.rowID,
      channel: stream.channel,
      senderID: stream.senderPeerID,
      senderNickname: this.deps.resolveNickname(stream.senderPeerID),
      text: "",
      timestampMs: Date.now(),
      isMine: false,
      liveVideo: {
        streamID: stream.streamID,
        state: "live",
        startedAtMs: Date.now(),
        width: config.width,
        height: config.height,
        hasAudio: config.hasAudio,
      },
    });
  }

  private updateRow(stream: Stream): void {
    const row = useChatStore
      .getState()
      .messages[stream.channel]?.find((m) => m.id === stream.rowID);
    if (row?.liveVideo === undefined || stream.config === null) return;
    useChatStore.getState().setLiveVideoRow(stream.channel, stream.rowID, {
      liveVideo: {
        ...row.liveVideo,
        state: stream.quiet ? "reconnecting" : "live",
        width: stream.config.width,
        height: stream.config.height,
        hasAudio: stream.config.hasAudio,
      },
      attachment: undefined,
    });
  }

  private setQuiet(stream: Stream, quiet: boolean): void {
    stream.quiet = quiet;
    this.updateRow(stream);
    this.deps.onStreamsChanged?.();
  }

  private record(stream: Stream, unit: Unit): void {
    const native = NativeAirhopVideo;
    if (native === null || native === undefined) return;
    if (stream.recordingPath === null) return;
    const b64 = bytesToBase64(unit.data);
    if (unit.track === "video") {
      native.appendVideo(stream.key, b64, unit.ptsMs, unit.keyframe);
    } else {
      native.appendAudio(stream.key, b64, unit.ptsMs);
    }
  }

  private present(stream: Stream, units: Unit[]): void {
    if (units.length === 0) return;
    const watching = this.deps.watchedChannel() === stream.channel;
    const audible = watching && this.audibleRow === stream.rowID;
    const sound: Uint8Array[] = [];
    for (const unit of units) {
      if (unit.track === "audio") {
        if (audible) sound.push(unit.data);
      } else if (!watching) {
        // The decoder missed this unit, so the deltas after it have nothing
        // under them until the next keyframe.
        stream.decodeStale = true;
      } else if (!stream.decodeStale || unit.keyframe) {
        stream.decodeStale = false;
        NativeAirhopVideo?.decodeVideo(
          stream.key,
          bytesToBase64(unit.data),
          unit.keyframe,
        );
      }
    }
    if (sound.length > 0) this.deps.playAudio(stream.key, sound);
    // Left the thread with the sound on: release the speaker, which would
    // otherwise sit open waiting for frames and keep other apps ducked. The
    // choice stays, so coming back resumes the sound.
    else if (!watching && this.audibleRow === stream.rowID) {
      this.deps.stopAudio(stream.key);
    }
  }

  private cancel(stream: Stream): void {
    this.streams.delete(stream.key);
    this.deps.onStreamsChanged?.();
    this.rememberFinished(stream.key, false);
    this.deps.stopAudio(stream.key);
    NativeAirhopVideo?.releaseDecoder(stream.key);
    NativeAirhopVideo?.cancelRecording(stream.key);
    if (stream.recordingPath !== null) deleteFile(stream.recordingPath);
    if (this.audibleRow === stream.rowID) this.setAudible(null);
    removeRows(stream.channel, stream.senderPeerID, stream.streamID);
    if (this.streams.size === 0) this.stopTicking();
  }

  private async finishRecording(stream: Stream): Promise<void> {
    const path = stream.recordingPath;
    let attachment: ChatAttachment | null = null;
    if (path !== null) {
      const result = await NativeAirhopVideo?.finishRecording(stream.key)
        .then((r) => r ?? null)
        .catch(() => null);
      if (result !== null && result !== undefined) {
        // The age bound beside the size bound: a phone left receiving in the
        // background never returns to the app, where the sweep otherwise runs.
        // Throttled to 12 h.
        sweepMediaIfDue();
        enforceIncomingQuota(0, isDmChannel(stream.channel));
        attachment = {
          type: "video",
          uri: path,
          name: liveVideoFileName(stream.streamID),
          mimeType: "video/mp4",
          durationMs: result.durationMs,
          sizeBytes: result.sizeBytes,
        };
      }
    }
    const chat = useChatStore.getState();
    const row = chat.messages[stream.channel]?.find(
      (m) => m.id === stream.rowID,
    );
    // The sender's file got here first and the row is already its.
    if (row?.liveVideo === undefined) {
      if (attachment !== null) deleteFile(attachment.uri);
      return;
    }
    if (attachment === null) {
      chat.removeMessage(stream.channel, stream.rowID);
      return;
    }
    chat.setLiveVideoRow(stream.channel, stream.rowID, {
      liveVideo: undefined,
      attachment,
    });
  }

  private rememberFinished(key: string, reopenable: boolean): void {
    this.finished.delete(key);
    this.finished.set(key, reopenable);
    while (this.finished.size > FINISHED_MEMORY) {
      this.finished.delete(this.finished.keys().next().value as string);
    }
  }

  private streamForRow(rowID: string | null): Stream | undefined {
    if (rowID === null) return undefined;
    for (const s of this.streams.values()) if (s.rowID === rowID) return s;
    return undefined;
  }

  private ensureTicking(): void {
    if (this.timer !== null) return;
    this.timer = setInterval(() => this.tick(), TICK_MS);
  }

  private stopTicking(): void {
    if (this.timer === null) return;
    clearInterval(this.timer);
    this.timer = null;
  }

  private tick(): void {
    const now = this.now();
    for (const stream of [...this.streams.values()]) {
      if (!stream.rowAdded) {
        // Reopenable, as PICTURE_DEADLINE_MS explains.
        if (now - stream.openedAtMs >= PICTURE_DEADLINE_MS) {
          this.end(stream, true);
        } else {
          this.apply(stream, stream.assembler.onTick(now), now);
        }
        continue;
      }
      const silent = now - stream.lastPacketMs;
      if (silent >= CLOSE_AFTER_SILENCE_MS) {
        // drain, not flush: flush ends the stream for good, and one closed by
        // silence must stay open to a resumed segment.
        this.apply(stream, stream.assembler.drain(), now);
        this.present(stream, stream.playout.flush());
        if (this.streams.has(stream.key)) this.close(stream, "reopenable");
        continue;
      }
      if (silent >= QUIET_MS) {
        if (stream.assembler.endReceived) {
          // Whatever is still missing is tail loss, not a pause.
          this.apply(stream, stream.assembler.flush(), now);
          continue;
        }
        if (!stream.quiet) {
          this.setQuiet(stream, true);
          this.apply(stream, stream.assembler.drain(), now);
        }
      } else {
        this.apply(stream, stream.assembler.onTick(now), now);
      }
      if (this.streams.has(stream.key)) {
        this.present(stream, stream.playout.take(now));
      }
    }
    if (this.streams.size === 0) this.stopTicking();
  }
}

// Every row a stream left in `channel`: the first segment's, then any a stream
// resumed after a dropout opened.
function streamRows(
  channel: string,
  senderPeerID: string,
  streamID: string,
): ChatMessage[] {
  const base = liveVideoRowID(senderPeerID, streamID);
  return (useChatStore.getState().messages[channel] ?? []).filter(
    (m) => m.id === base || m.id.startsWith(`${base}-`),
  );
}

function rowFiles(rows: ChatMessage[]): string[] {
  const uris: string[] = [];
  for (const row of rows) {
    if (row.attachment !== undefined) uris.push(row.attachment.uri);
  }
  return uris;
}

// Every row a discarded stream left, segments before a dropout included, with
// the recordings rebuilt behind them unless a forward still shows one. One
// still being finished deletes itself when it finds its row gone.
function removeRows(
  channel: string,
  senderPeerID: string,
  streamID: string,
): void {
  const chat = useChatStore.getState();
  const rows = streamRows(channel, senderPeerID, streamID);
  for (const row of rows) chat.removeMessage(channel, row.id);
  deleteUnreferencedAttachments(rowFiles(rows));
}

function deleteFile(uri: string): void {
  try {
    const file = new FileSystem.File(uri);
    if (file.exists) file.delete();
  } catch {
    // Already gone; the retention sweep takes whatever a failure leaves.
  }
}

// Live recordings an earlier process left with no message holding them. A
// recording made in this process is never touched, whether or not a row has
// it yet: its stream may still be finishing.
function dropOrphanCaptures(): void {
  const held = new Set<string>();
  for (const list of Object.values(useChatStore.getState().messages)) {
    for (const m of list) {
      const uri = m.attachment?.uri;
      if (uri !== undefined) held.add(uri.slice(uri.lastIndexOf("/") + 1));
    }
  }
  try {
    const dir = new FileSystem.Directory(FileSystem.Paths.cache);
    if (!dir.exists) return;
    for (const entry of dir.list()) {
      if (!(entry instanceof FileSystem.File) || held.has(entry.name)) continue;
      const stamp = LIVE_CAPTURE_NAME.exec(entry.name);
      if (stamp === null || Number(stamp[1]) >= PROCESS_LOADED_AT_MS) continue;
      try {
        entry.delete();
      } catch {
        // Open elsewhere, or already gone; retention takes it later.
      }
    }
  } catch {
    // An unreadable cache directory; the retention sweep tries again.
  }
}
