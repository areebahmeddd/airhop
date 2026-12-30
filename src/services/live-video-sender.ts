// Sending live video: the camera's encoded units and the microphone's AAC
// frames in, signed packets out, paced to what the route carries, and the same
// samples recorded into the MP4 that follows the stream as a file.
//
// Every 250 ms congestion control sets the pace from viewers' reports
// (live-video-report.ts) and from the deeper of two queues here: the pacer's and
// the radio's, as its writes reported it (LinkRegistry.broadcastFastest). A
// growing queue lowers the encoder's bitrate. A deep one drops video at the
// source, while sound keeps flowing, until it drains and a keyframe restarts the
// picture.
//
// One session per stream, one stream at a time. The caller owns the camera,
// so a viewfinder can run before and after.

import NativeAirhopVideo, {
  type CameraFacing,
} from "@bridge/NativeAirhopVideo";
import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import type { FastestResult } from "@core/mesh/links/link-registry";
import { LiveVideoCongestionController } from "@core/mesh/video/live-video-congestion";
import { LiveVideoPacer } from "@core/mesh/video/live-video-pacer";
import {
  KEYFRAME_INTERVAL_SECONDS,
  MIN_LIVE_VIDEO_MS,
  type LiveVideoQuality,
  type LiveVideoQualityName,
} from "@core/mesh/video/live-video-quality";
import type { LiveVideoReport } from "@core/mesh/video/live-video-report";
import {
  STREAM_ID_BYTES,
  type LiveVideoConfig,
} from "@core/mesh/video/video-burst-packet";
import {
  repairWindowMs,
  VideoStreamPacketizer,
} from "@core/mesh/video/video-stream-packetizer";
import {
  liveVideoFileName,
  MAX_BITCHAT_VIDEO_BYTES,
} from "@core/mesh/wire/file-packet";
import { t } from "@i18n";
import { bytesToHex, randomBytes } from "@noble/hashes/utils.js";
import { sleep } from "@utils/with-timeout";
import * as FileSystem from "expo-file-system";
import { NativeEventEmitter, type EventSubscription } from "react-native";
import { CACHE_FILE_PREFIX } from "./attachment-cache";
import type { NativeAudioCapture } from "./voice-audio-backend";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

const EVT_ENCODED = "AirhopVideo.encoded";
const EVT_CAMERA_ERROR = "AirhopVideo.cameraError";

const TICK_MS = 20;
const CONGESTION_CHECK_MS = 250;
// Checks the sending rate is measured over: a second.
const SENT_RATE_CHECKS = 4;
// At most one keyframe in this long, however many viewers ask: each costs 10
// pictures' airtime.
const KEYFRAME_SPACING_MS = 1_500;
// How long the END and the queue ahead of it may take to leave once the user
// stops. Past it the rest is dropped, and viewers still finish on silence.
const FINAL_DRAIN_MS = 8_000;
// One AAC-LC frame: 1024 samples at 16 kHz.
const AUDIO_FRAME_MS = 64;

// What the studio's timer and signal meter show.
export interface LiveVideoSendStats {
  elapsedMs: number;
  // A queue is standing, here or at a viewer, and the rate is backing off.
  congested: boolean;
  // So far behind that only sound is going out.
  skipping: boolean;
}

// What the diagnostics report says about the stream: its settings and how it
// is coping, never who is watching.
export interface LiveVideoSendSummary extends LiveVideoSendStats {
  quality: LiveVideoQualityName;
  withSound: boolean;
  // Where congestion control has the encoder now, in bits per second.
  videoBitrate: number;
  // The pacing now, in packets a second.
  packetRate: number;
}

export interface FinishedLiveVideo {
  uri: string;
  name: string;
  durationMs: number;
  sizeBytes: number;
  // Small enough to follow the stream as an ordinary file.
  fitsAsFile: boolean;
}

interface Deps {
  // Hands one VideoBurstPacket to the mesh: signed and broadcast, or sealed
  // to the one peer of a DM.
  send: (payload: Uint8Array) => void;
  // The microphone, or null for a silent stream.
  audio: NativeAudioCapture | null;
  // Ends the stream on the session's own initiative: the camera was taken.
  onFailure: () => void;
  // Packets a second the route carries unconfirmed (see live-video-quality.ts).
  packetBudget: number;
  // The route's budget now, read with every congestion check. Only a lower
  // one counts, for the rest of the stream: a route that narrows to Bluetooth
  // and widens again a moment later would otherwise swing the stream between
  // a picture and sound alone.
  routeBudget?: () => number;
  // Monotonic milliseconds.
  now?: () => number;
}

export class LiveVideoSendSession {
  readonly streamID: string;
  private readonly packetizer: VideoStreamPacketizer;
  // The packetizer's own config, which it reads on every START, so a sound
  // track withdrawn here reaches viewers with the next one.
  private readonly streamConfig: LiveVideoConfig;
  private readonly pacer: LiveVideoPacer;
  private readonly congestion: LiveVideoCongestionController;
  private readonly recordingKey: string;
  private readonly recording: FileSystem.File;
  private readonly now: () => number;
  private readonly wipeGeneration = currentWipeGeneration();
  // Whether sound goes out: a microphone was given, it opened, and it has not
  // failed since.
  private withSound: boolean;
  private startedAtMs = 0;
  // When the encoder had started, the zero both tracks' timestamps count from.
  // The camera stamps video from its own start, inside startEncoding. Sound
  // stamped from any earlier moment would run behind the picture by however
  // long the encoder took to build.
  private mediaOriginMs = 0;
  private lastCongestionMs = -Infinity;
  private awaitingKeyframe = false;
  // A keyframe is wanted (a viewer asked, or the picture restarts) and goes
  // once KEYFRAME_SPACING_MS allows.
  private keyframeWanted = false;
  private lastKeyframeMs = -Infinity;
  // Packets sent, now and at each of the last few checks.
  private packetsSent = 0;
  private sentAtChecks: { atMs: number; packets: number }[] = [];
  private audioFrames = 0;
  private audioOffsetMs: number | null = null;
  // Since the last congestion check: link writes refused, against link writes
  // attempted, so one refusing neighbor of three reads as a third. And the
  // radio's queue depth as the latest write reported it, in packets.
  private refusedInWindow = 0;
  private writesInWindow = 0;
  private queuedInWindow = 0;
  private packetBudget: number;
  // Live from start() until stop() is called.
  private running = false;
  // stop()'s answer, shared by every caller: the studio and the mesh can both
  // end one stream, and both must get its recording.
  private stopping: Promise<FinishedLiveVideo | null> | null = null;
  // Units still accepted: through the encoder's and the microphone's flush,
  // which stop() waits for, so the stream's last moments are not lost.
  private accepting = false;
  private timer: ReturnType<typeof setInterval> | null = null;
  private encodedSub: EventSubscription | null = null;
  private errorSub: EventSubscription | null = null;

  constructor(
    private readonly quality: LiveVideoQuality,
    private readonly deps: Deps,
  ) {
    // Monotonic, so the phone's clock set mid stream neither shifts the sound
    // against the picture nor cuts the final drain short.
    this.now = deps.now ?? (() => performance.now());
    this.withSound = deps.audio !== null;
    const id = randomBytes(STREAM_ID_BYTES);
    this.streamID = bytesToHex(id);
    this.recordingKey = `send:${this.streamID}`;
    this.streamConfig = {
      videoCodec: "h264",
      width: quality.width,
      height: quality.height,
      fps: quality.fps,
      bitrateKbps: Math.round(quality.videoBitrate / 1000),
      audioCodec: deps.audio !== null ? "aac" : "none",
      repairWindowMs: repairWindowMs(quality.fec),
    };
    this.packetizer = new VideoStreamPacketizer(
      id,
      this.streamConfig,
      quality.fec,
    );
    this.packetBudget = deps.packetBudget;
    this.pacer = LiveVideoPacer.forQuality(quality, this.packetBudget);
    this.congestion = new LiveVideoCongestionController(
      {
        videoBitrate: quality.videoBitrate,
        audioBitrate: quality.audioBitrate,
        parityRatio: quality.fec.parityRatio,
      },
      this.packetBudget,
    );
    this.recording = new FileSystem.File(
      FileSystem.Paths.cache,
      `${CACHE_FILE_PREFIX}${String(Date.now())}_${liveVideoFileName(this.streamID)}`,
    );
  }

  static openCamera(
    quality: LiveVideoQuality,
    facing: CameraFacing,
  ): Promise<void> {
    const native = NativeAirhopVideo;
    if (!native) return Promise.reject(new Error(t("chat.live_video.failed")));
    return native.startCamera({
      facing,
      width: quality.width,
      height: quality.height,
      fps: quality.fps,
      bitrate: quality.videoBitrate,
      keyframeIntervalSeconds: KEYFRAME_INTERVAL_SECONDS,
    });
  }

  static setFacing(facing: CameraFacing): Promise<void> {
    return NativeAirhopVideo?.setFacing(facing) ?? Promise.resolve();
  }

  static closeCamera(): Promise<void> {
    return NativeAirhopVideo?.stopCamera() ?? Promise.resolve();
  }

  get isRunning(): boolean {
    return this.running;
  }

  stats(): LiveVideoSendStats {
    return {
      elapsedMs: this.running ? this.now() - this.startedAtMs : 0,
      congested: this.congestion.congested,
      skipping: this.congestion.skipping,
    };
  }

  summary(): LiveVideoSendSummary {
    return {
      ...this.stats(),
      quality: this.quality.name,
      withSound: this.withSound,
      videoBitrate: this.congestion.bitrate,
      packetRate: Math.round(this.congestion.packetRate),
    };
  }

  // Goes live on the camera the caller already opened.
  async start(): Promise<void> {
    const native = NativeAirhopVideo;
    if (!native) throw new Error(t("chat.live_video.failed"));
    await native.startRecording(
      this.recordingKey,
      this.recording.uri,
      this.streamConfig.videoCodec,
      this.quality.width,
      this.quality.height,
      this.deps.audio !== null,
    );
    // Ended while the recording was opening: nothing has gone on air yet.
    if (this.stopping !== null) {
      native.cancelRecording(this.recordingKey);
      return;
    }
    const emitter = new NativeEventEmitter(
      native as unknown as ConstructorParameters<typeof NativeEventEmitter>[0],
    );
    this.encodedSub = emitter.addListener(
      EVT_ENCODED,
      (e: { dataBase64?: string; ptsMs?: number; keyframe?: boolean }) => {
        if (typeof e.dataBase64 !== "string" || typeof e.ptsMs !== "number") {
          return;
        }
        this.onVideo(e.dataBase64, e.ptsMs, e.keyframe === true);
      },
    );
    this.errorSub = emitter.addListener(EVT_CAMERA_ERROR, () => {
      if (this.running) this.deps.onFailure();
    });
    this.startedAtMs = this.now();
    this.running = true;
    this.accepting = true;
    this.pacer.enqueue(this.packetizer.start(), 0);
    this.timer = setInterval(() => this.tick(), TICK_MS);
    try {
      await native.startEncoding();
    } catch (err) {
      await this.stop(true);
      throw err;
    }
    this.mediaOriginMs = this.now();
    // A stop during startEncoding has already shut the microphone. Opening it
    // now would leave it on with nothing to close it.
    const audio = this.deps.audio;
    if (audio === null || this.stopping !== null) return;
    // The microphone is a bonus: a stream that cannot get one goes on silent.
    await audio
      .startCapture((frame) => this.onAudio(frame))
      .catch(() => this.dropSound());
    // Stopped while it was opening, after end() had closed it.
    if (this.stopping !== null) await audio.stopCapture();
  }

  // Whether sound is going out now.
  get soundOn(): boolean {
    return this.withSound;
  }

  // The microphone would not open, or was lost mid-stream: the picture goes
  // on silent. The first START promised sound, and viewers offer a sound
  // toggle on it. A keyframe always carries a fresh START, so asking for one
  // now tells every viewer within a frame.
  dropSound(): void {
    if (!this.withSound || this.stopping !== null) return;
    this.withSound = false;
    this.streamConfig.audioCodec = "none";
    NativeAirhopVideo?.requestKeyframe();
    // Nothing more is coming from a microphone that failed. This releases its
    // event subscriptions, and is a no-op on one that never opened.
    void this.deps.audio?.stopCapture().catch(() => undefined);
  }

  // What one packet's writes came to (LinkRegistry.broadcastFastest): links
  // that took it, links that refused it, crowded ones passed by, and the
  // typical queue depth across them.
  noteWrites(result: FastestResult): void {
    this.writesInWindow += result.sent + result.refused + result.skipped;
    this.refusedInWindow += result.refused;
    if (result.sent + result.skipped > 0) this.queuedInWindow = result.queued;
  }

  // A report naming another stream, as when it crosses the end of the last, is
  // ignored.
  onReport(viewer: string, streamID: string, report: LiveVideoReport): void {
    if (!this.running || streamID !== this.streamID) return;
    this.congestion.onReport(viewer, report, this.elapsed());
    // While video is skipped the restart brings a keyframe anyway.
    if (report.needsKeyframe && !this.congestion.skipping) {
      this.keyframeWanted = true;
    }
  }

  // Ends the stream: END (or CANCELED), the queue drained, the recording
  // finished. Null when canceled, too short, or nothing was recorded.
  stop(canceled: boolean): Promise<FinishedLiveVideo | null> {
    this.stopping ??= this.running ? this.end(canceled) : Promise.resolve(null);
    return this.stopping;
  }

  // ---- Internals ----

  private async end(canceled: boolean): Promise<FinishedLiveVideo | null> {
    this.running = false;
    const native = NativeAirhopVideo;
    // Both flushes emit their last units before they resolve, and those still
    // go into the stream and the file.
    await this.deps.audio?.stopCapture().catch(() => undefined);
    await native?.stopEncoding().catch(() => undefined);
    this.accepting = false;
    this.encodedSub?.remove();
    this.errorSub?.remove();
    this.encodedSub = null;
    this.errorSub = null;
    if (this.timer !== null) clearInterval(this.timer);
    this.timer = null;

    const durationMs = this.now() - this.startedAtMs;
    const valid = !canceled && durationMs >= MIN_LIVE_VIDEO_MS;
    const at = this.elapsed();
    this.pacer.enqueue(
      valid ? this.packetizer.finish(durationMs, at) : this.packetizer.cancel(),
      at,
    );
    await this.finalDrain();

    if (!valid) {
      native?.cancelRecording(this.recordingKey);
      discard(this.recording);
      return null;
    }
    const result = await native
      ?.finishRecording(this.recordingKey)
      .catch(() => null);
    if (result === null || result === undefined) return null;
    // A panic wipe ran while the stream drained: a file finished after it
    // would be the one thing to survive the wipe.
    if (!isCurrentWipeGeneration(this.wipeGeneration)) {
      discard(this.recording);
      return null;
    }
    return {
      uri: this.recording.uri,
      name: liveVideoFileName(this.streamID),
      durationMs: result.durationMs,
      sizeBytes: result.sizeBytes,
      fitsAsFile: result.sizeBytes <= MAX_BITCHAT_VIDEO_BYTES,
    };
  }

  private elapsed(): number {
    return this.now() - this.startedAtMs;
  }

  private onVideo(dataBase64: string, ptsMs: number, keyframe: boolean): void {
    if (!this.accepting) return;
    NativeAirhopVideo?.appendVideo(
      this.recordingKey,
      dataBase64,
      ptsMs,
      keyframe,
    );
    // While the queue is far behind, and until a fresh keyframe once it
    // drains, video is dropped here: queued deltas would only arrive stale.
    if (this.congestion.skipping || (this.awaitingKeyframe && !keyframe)) {
      return;
    }
    const data = base64ToBytes(dataBase64);
    if (data.length === 0) return;
    const at = this.elapsed();
    if (keyframe) {
      this.awaitingKeyframe = false;
      this.keyframeWanted = false;
      this.lastKeyframeMs = at;
    }
    this.pacer.enqueue(
      this.packetizer.add({ track: "video", ptsMs, keyframe, data }, at),
      at,
    );
    // One too big to send left the pictures after it without their reference.
    if (this.packetizer.needsKeyframe) this.keyframeWanted = true;
  }

  private onAudio(frame: Uint8Array): void {
    if (!this.accepting) return;
    // The first frame anchors the audio clock to the media origin the camera
    // stamps video from. After that every frame is exactly 64 ms on, as the
    // encoder made it.
    this.audioOffsetMs ??= this.now() - this.mediaOriginMs;
    const ptsMs = this.audioOffsetMs + this.audioFrames * AUDIO_FRAME_MS;
    this.audioFrames++;
    NativeAirhopVideo?.appendAudio(
      this.recordingKey,
      bytesToBase64(frame),
      ptsMs,
    );
    const at = this.elapsed();
    this.pacer.enqueue(
      this.packetizer.add(
        { track: "audio", ptsMs, keyframe: false, data: frame },
        at,
      ),
      at,
    );
  }

  private tick(): void {
    const at = this.elapsed();
    if (at - this.lastCongestionMs >= CONGESTION_CHECK_MS) {
      this.lastCongestionMs = at;
      // The preset is fixed on air, so a stream whose route narrows paces and
      // backs off as one started on the narrower route would.
      const budget = this.deps.routeBudget?.() ?? this.packetBudget;
      if (budget < this.packetBudget) {
        this.packetBudget = budget;
        this.congestion.narrow(budget);
      }
      const decision = this.congestion.update(
        Math.max(this.pacer.backlog, this.radioBacklog()),
        this.sentRate(at),
        at,
      );
      this.pacer.repace(this.quality, decision.packetRate);
      this.packetizer.parityScale = decision.parityScale;
      NativeAirhopVideo?.setBitrate(decision.bitrate);
      if (decision.skipVideo) this.awaitingKeyframe = true;
      if (decision.requestKeyframe) this.keyframeWanted = true;
    }
    if (
      this.keyframeWanted &&
      at - this.lastKeyframeMs >= KEYFRAME_SPACING_MS
    ) {
      this.keyframeWanted = false;
      this.lastKeyframeMs = at;
      NativeAirhopVideo?.requestKeyframe();
    }
    this.pacer.enqueue(this.packetizer.tick(at), at);
    this.pacer.drain(at, (packet) => this.sendPacket(packet));
  }

  // Packets a second over the last few checks, null until there are enough.
  private sentRate(at: number): number | null {
    this.sentAtChecks.push({ atMs: at, packets: this.packetsSent });
    if (this.sentAtChecks.length <= SENT_RATE_CHECKS) return null;
    const since = this.sentAtChecks.shift();
    if (since === undefined || at <= since.atMs) return null;
    return ((this.packetsSent - since.packets) * 1_000) / (at - since.atMs);
  }

  private sendPacket(packet: Uint8Array): void {
    this.packetsSent++;
    this.deps.send(packet);
  }

  // The radio's backlog in packets: the queue depth its writes reported, or
  // more when writes were refused, since a refusal is a queue already full.
  // Any refusal reads as a queue at its high water, and refusals for half the
  // writes as one far enough behind to drop video.
  private radioBacklog(): number {
    const queued = this.queuedInWindow;
    const refused = this.refusedInWindow;
    const writes = this.writesInWindow;
    this.queuedInWindow = 0;
    this.refusedInWindow = 0;
    this.writesInWindow = 0;
    if (refused === 0) return queued;
    const full =
      refused * 2 >= writes
        ? this.congestion.skipWater
        : this.congestion.highWater;
    return Math.max(queued, full);
  }

  private async finalDrain(): Promise<void> {
    const deadline = this.now() + FINAL_DRAIN_MS;
    while (this.pacer.backlog > 0 && this.now() < deadline) {
      const wait = this.pacer.drain(
        this.elapsed(),
        (packet) => this.sendPacket(packet),
        true,
      );
      if (wait > 0) await sleep(Math.min(wait, 50));
    }
    this.pacer.clear();
  }
}

function discard(file: FileSystem.File): void {
  try {
    if (file.exists) file.delete();
  } catch {
    // Never written, or already gone.
  }
}
