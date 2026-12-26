// Rate control for a live stream, as LIVE_VIDEO_V1 sets it.
//
// Two signals say whether the path keeps up. Viewers report how long packets
// queue on the way (live-video-report.ts), which only the far end can see. The
// depth of the sender's own queues covers a stream nobody reports on.
//
// Two rates come out. The packet rate is what the pacer may send. It starts at
// what the route carries unconfirmed, climbs only while reports are calm and the
// stream uses what it has, and drops under what a viewer really received once
// that viewer sees a queue. The bitrate is the encoder's target, never more than
// the packet rate can carry.
//
// When the path is far behind, video is skipped until it drains and resumes from
// a keyframe, so the stream stays live rather than drifting seconds behind.
// Pure: the caller supplies time.

import type { LiveVideoReport } from "./live-video-report";
import { MAX_PARITY_SCALE } from "./video-stream-packetizer";

const STEP_INTERVAL_MS = 1_000;
const CALM_BEFORE_INCREASE_MS = 2_000;
// A report older than this says nothing about the path as it is now.
const REPORT_FRESH_MS = 3_500;
// Queue delay under which the rate may climb, under which the path is keeping
// up, from which the sender backs off, and from which video stops.
const CLIMB_DELAY_MS = 60;
const CALM_DELAY_MS = 120;
const HIGH_DELAY_MS = 300;
const SKIP_DELAY_MS = 1_200;
// A delay that fell by less than this in a second is not draining.
const DRAINING_STEP_MS = 60;
// A live packet's usual size, for turning packets into bits.
const TYPICAL_PACKET_BITS = 280 * 8;
const MIN_PACKET_RATE = 6;
const MAX_CLIMB = 4;
const MAX_MIN_BITRATE = 12_000;
// Send at this share of what a viewer received while its queue stood.
const DRAIN_SHARE = 0.85;
// A stream using less than this of its rate has not tested the rest.
const USED_SHARE = 0.7;
// Reports closer together than this give no delivered rate worth trusting.
const MIN_RATE_INTERVAL_MS = 500;
// Loss from which parity grows, by how much, and how slowly it eases back.
const LOSS_WORTH_REPAIRING = 0.02;
const PARITY_PER_LOSS = 15;
const PARITY_EASE_INTERVAL_MS = 3_000;
const MAX_VIEWERS = 16;
const LOW_WATER = 4;

export interface CongestionDecision {
  bitrate: number;
  packetRate: number;
  parityScale: number;
  skipVideo: boolean;
  requestKeyframe: boolean;
}

interface ViewerState {
  delayMs: number;
  loss: number;
  atMs: number;
  // Packets a second it received since its report before, when known.
  deliveredRate: number | null;
}

export class LiveVideoCongestionController {
  packetRate: number;
  parityScale = 1;
  // A queue is standing, here or at a viewer, and the rate is backing off.
  congested = false;
  // So far behind that only sound goes out.
  skipping = false;
  skipEpisodes = 0;

  private startRate: number;
  private wantedBitrate: number;
  private readonly minBitrate: number;
  // Insertion order, so the first key is the viewer quiet longest.
  private readonly viewers = new Map<string, ViewerState>();
  private lastDecreaseMs = -Infinity;
  private lastIncreaseMs = -Infinity;
  private lastParityEaseMs = -Infinity;
  private calmSinceMs: number | null = null;
  // The worst delay reported 1 s and 2 s ago, which tell a draining queue from a
  // standing one.
  private delaySample: number | null = null;
  private earlierDelaySample: number | null = null;
  private delaySampledMs = -Infinity;

  constructor(
    private readonly preset: {
      videoBitrate: number;
      audioBitrate: number;
      parityRatio: number;
    },
    // Packets a second the route carries before any viewer has reported.
    packetRate: number,
  ) {
    this.startRate = Math.max(packetRate, MIN_PACKET_RATE);
    this.packetRate = this.startRate;
    this.wantedBitrate = preset.videoBitrate;
    this.minBitrate = Math.min(
      Math.floor(preset.videoBitrate * 0.3),
      MAX_MIN_BITRATE,
    );
  }

  get bitrate(): number {
    return Math.max(
      this.minBitrate,
      Math.min(this.wantedBitrate, this.carriedBitrate()),
    );
  }

  // Back off at 0.6 s of packets queued here, drop video at 1.5 s.
  get highWater(): number {
    return Math.max(6, Math.floor(this.packetRate * 0.6));
  }

  get skipWater(): number {
    return Math.max(18, Math.floor(this.packetRate * 1.5));
  }

  // The route narrowed mid-stream: start over from what the new one carries.
  narrow(packetRate: number): void {
    this.startRate = Math.max(packetRate, MIN_PACKET_RATE);
    this.packetRate = Math.min(this.packetRate, this.startRate);
  }

  // Every viewer gets the same stream, so the worst-placed one decides.
  onReport(viewer: string, report: LiveVideoReport, nowMs: number): void {
    const { received, expected } = report;
    const before = this.viewers.get(viewer);
    const interval = before === undefined ? 0 : nowMs - before.atMs;
    this.viewers.delete(viewer);
    this.viewers.set(viewer, {
      delayMs: report.queueDelayMs,
      loss: expected === 0 ? 0 : 1 - received / expected,
      atMs: nowMs,
      deliveredRate:
        interval >= MIN_RATE_INTERVAL_MS && interval <= REPORT_FRESH_MS
          ? (received * 1_000) / interval
          : null,
    });
    if (this.viewers.size > MAX_VIEWERS) {
      this.viewers.delete(this.viewers.keys().next().value as string);
    }
  }

  // `backlog` is the depth of the sender's own queues in packets, `sentRate`
  // the packets a second it sent lately, null when not yet known.
  update(
    backlog: number,
    sentRate: number | null,
    nowMs: number,
  ): CongestionDecision {
    for (const [viewer, state] of this.viewers) {
      if (nowMs - state.atMs > REPORT_FRESH_MS) this.viewers.delete(viewer);
    }
    const viewers = [...this.viewers.values()];
    const reported = viewers.length > 0;
    const delay = Math.max(0, ...viewers.map((v) => v.delayMs));
    const loss = Math.max(0, ...viewers.map((v) => v.loss));
    // Nobody confirms the faster rate any more.
    if (!reported) this.packetRate = Math.min(this.packetRate, this.startRate);
    if (nowMs - this.delaySampledMs >= STEP_INTERVAL_MS) {
      this.earlierDelaySample = this.delaySample;
      this.delaySample = reported ? delay : null;
      this.delaySampledMs = nowMs;
    }
    const draining =
      reported &&
      this.earlierDelaySample !== null &&
      delay <= this.earlierDelaySample - DRAINING_STEP_MS;
    this.congested = backlog >= this.highWater || delay >= HIGH_DELAY_MS;

    let requestKeyframe = false;
    if (backlog >= this.skipWater || delay >= SKIP_DELAY_MS) {
      if (!this.skipping) {
        this.skipEpisodes++;
        this.decrease(0.6, delay, nowMs, true);
      } else if (!draining) {
        this.decrease(0.8, delay, nowMs);
      }
      this.skipping = true;
      this.calmSinceMs = null;
      this.parityScale = 0;
    } else if (this.congested) {
      this.calmSinceMs = null;
      // A queue takes a while to drain. Cutting again while the delay already
      // falls would only drive the stream to its floor.
      if (!draining && this.decrease(0.8, delay, nowMs)) {
        // Parity repairs loss, so it is shed only when there is none.
        this.parityScale =
          loss >= LOSS_WORTH_REPAIRING
            ? 1
            : Math.max(0, this.parityScale - 0.5);
      }
    } else {
      if (this.skipping && backlog <= LOW_WATER) {
        this.skipping = false;
        requestKeyframe = true;
      }
      if (backlog <= LOW_WATER && delay <= CALM_DELAY_MS) {
        this.calmSinceMs ??= nowMs;
        if (
          nowMs - this.calmSinceMs >= CALM_BEFORE_INCREASE_MS &&
          nowMs - this.lastIncreaseMs >= STEP_INTERVAL_MS
        ) {
          const used =
            sentRate === null || sentRate >= this.packetRate * USED_SHARE;
          if (reported && used && delay <= CLIMB_DELAY_MS) {
            this.packetRate = Math.min(
              this.startRate * MAX_CLIMB,
              this.packetRate * 1.08 + 1,
            );
          }
          this.wantedBitrate = Math.min(
            this.preset.videoBitrate,
            Math.max(this.wantedBitrate, this.bitrate) +
              Math.floor(this.preset.videoBitrate / 12),
          );
          if (this.parityScale < 1) {
            this.parityScale = Math.min(1, this.parityScale + 0.5);
          }
          this.lastIncreaseMs = nowMs;
        }
      } else {
        this.calmSinceMs = null;
      }
      if (reported && !this.skipping) this.repairLoss(loss, nowMs);
    }
    return {
      bitrate: this.bitrate,
      packetRate: this.packetRate,
      parityScale: this.parityScale,
      skipVideo: this.skipping,
      requestKeyframe,
    };
  }

  // Packets missing while no queue stands were lost on the air, which parity
  // repairs: more at once, and less again only slowly.
  private repairLoss(loss: number, nowMs: number): void {
    if (this.parityScale < 1) return;
    const target =
      loss >= LOSS_WORTH_REPAIRING
        ? Math.min(MAX_PARITY_SCALE, 1 + loss * PARITY_PER_LOSS)
        : 1;
    if (target > this.parityScale) {
      this.parityScale = target;
      this.lastParityEaseMs = nowMs;
    } else if (
      target < this.parityScale &&
      nowMs - this.lastParityEaseMs >= PARITY_EASE_INTERVAL_MS
    ) {
      this.parityScale = Math.max(target, this.parityScale - 0.25);
      this.lastParityEaseMs = nowMs;
    }
  }

  // Video bits a second the packet rate has room for, after sound and parity.
  private carriedBitrate(): number {
    const parity = 1 + this.preset.parityRatio * this.parityScale;
    return Math.floor(
      (this.packetRate * TYPICAL_PACKET_BITS) / parity -
        this.preset.audioBitrate,
    );
  }

  private decrease(
    factor: number,
    delay: number,
    nowMs: number,
    force = false,
  ): boolean {
    if (!force && nowMs - this.lastDecreaseMs < STEP_INTERVAL_MS) return false;
    const cut = Math.floor(this.bitrate * factor);
    // Only for a queue a viewer saw: the pacer already bounds one here.
    if (delay >= HIGH_DELAY_MS) {
      const delivered = Math.min(
        ...[...this.viewers.values()].map((v) => v.deliveredRate ?? Infinity),
      );
      // Never under half in one step: a viewer behind a relay receives fewer
      // packets than the path could carry.
      const drained = Math.max(delivered * DRAIN_SHARE, this.packetRate / 2);
      this.packetRate = Math.max(
        MIN_PACKET_RATE,
        Math.min(this.packetRate * factor, drained),
      );
    }
    this.wantedBitrate = Math.max(
      this.minBitrate,
      Math.min(cut, this.carriedBitrate()),
    );
    this.lastDecreaseMs = nowMs;
    return true;
  }
}
