// What a viewer tells the streamer: how long packets queue on the way, how many
// arrive, and whether the picture is stuck until a keyframe. The streamer
// cannot see any of it, since the Bluetooth stack takes packets far faster than
// it delivers them. Its rate follows these reports (live-video-congestion.ts).
//
// Queue delay is how much later packets arrive now than the fastest did lately,
// so the two phones' clocks need not agree. "Now" is the fastest of the last
// 300 ms, since a standing queue delays every packet and one slow packet says
// little.
//
// A report goes every second, every 2 s for a room stream that is going well (a
// room can hold many viewers), and at once when the picture first gets stuck.
// Pure: the caller supplies time.

import { RecentMinimum } from "./recent-minimum";
import { expandSequence } from "./sequence";
import type { VideoPacketKind } from "./video-burst-packet";

const INTERVAL_MS = 1_000;
const WELL_INTERVAL_MS = 2_000;
const URGENT_INTERVAL_MS = 200;
// Below this delay, and with this share arriving, a stream is going well.
const WELL_DELAY_MS = 120;
const WELL_SHARE = 0.95;

const FASTEST_WINDOW_MS = 30_000;
const LATEST_MS = 300;
// Bounds what a flood of packets can make each report scan.
const MAX_LATEST = 256;

export type LiveVideoReport = Extract<VideoPacketKind, { kind: "feedback" }>;

export class LiveVideoReporter {
  private readonly fastest = new RecentMinimum(FASTEST_WINDOW_MS);
  private latest: { atMs: number; trip: number }[] = [];
  private received = 0;
  private highest: number | null = null;
  private highestReported: number | null = null;
  private lastReportMs: number;
  private reportedStuck = false;

  // `perViewer` is a stream sent to this phone alone.
  constructor(
    private readonly perViewer: boolean,
    openedMs: number,
  ) {
    this.lastReportMs = openedMs;
  }

  // One packet not seen before, stamped `sentMs` on the sender's clock.
  onPacket(sequence: number, sentMs: number, nowMs: number): void {
    const trip = nowMs - sentMs;
    this.fastest.add(trip, nowMs);
    this.latest = this.latest
      .filter((p) => nowMs - p.atMs <= LATEST_MS)
      .slice(1 - MAX_LATEST);
    this.latest.push({ atMs: nowMs, trip });
    this.received++;
    const expanded = expandSequence(sequence, this.highest ?? sequence);
    this.highest = Math.max(this.highest ?? expanded, expanded);
  }

  // The report due now, or null. Nothing is owed while no packet has come.
  take(needsKeyframe: boolean, nowMs: number): LiveVideoReport | null {
    if (this.received === 0 || this.highest === null) return null;
    const since = nowMs - this.lastReportMs;
    const newlyStuck = needsKeyframe && !this.reportedStuck;
    if (since < (newlyStuck ? URGENT_INTERVAL_MS : INTERVAL_MS)) return null;

    const sent =
      this.highestReported === null
        ? this.received
        : this.highest - this.highestReported;
    const expected = Math.min(Math.max(sent, this.received), 0xffff);
    const received = Math.min(this.received, expected);
    const queueDelayMs = this.queueDelayMs();
    const well =
      !needsKeyframe &&
      received >= expected * WELL_SHARE &&
      queueDelayMs < WELL_DELAY_MS;
    if (!this.perViewer && well && since < WELL_INTERVAL_MS) return null;

    this.lastReportMs = nowMs;
    this.reportedStuck = needsKeyframe;
    this.received = 0;
    this.highestReported = this.highest;
    return {
      kind: "feedback",
      needsKeyframe,
      queueDelayMs,
      received,
      expected,
    };
  }

  private queueDelayMs(): number {
    const fastest = Math.min(...this.latest.map((p) => p.trip));
    const delay = fastest - (this.fastest.value ?? fastest);
    return Math.min(Math.max(Math.round(delay), 0), 0xffff);
  }
}
