// When each moment of a live stream is shown and heard, on the viewer's clock.
//
// A unit is due the fastest recent trip from the sender plus the stream's delay
// after its capture. The delay is the repair window the sender announced plus a
// margin for the last parity packet to travel, so slow packets and rebuilt ones
// still arrive before their turn. "Recent" covers one to two windows, so a path
// that slows for good, or a sender's clock that drifts, is followed.
//
// Pictures and sound share the clock, which keeps them together. The assembler
// reads it too, to tell when a missing unit is too late to wait for.
// Pure: the caller supplies time.

import { RecentMinimum } from "./recent-minimum";

// Until a START announces the stream's own window.
const DEFAULT_DELAY_MS = 900;
const MARGIN_MS = 250;
const WINDOW_MS = 4_000;

export class LivePlayoutClock {
  delayMs = DEFAULT_DELAY_MS;
  private readonly trip = new RecentMinimum(WINDOW_MS);

  setRepairWindow(repairWindowMs: number): void {
    this.delayMs = repairWindowMs + MARGIN_MS;
  }

  // A unit captured at `ptsMs` began to arrive. Not for one rebuilt from parity,
  // which is late by design and says nothing about the path.
  observe(ptsMs: number, nowMs: number): void {
    this.trip.add(nowMs - ptsMs, nowMs);
  }

  // Null before the first unit.
  dueMs(ptsMs: number): number | null {
    const trip = this.trip.value;
    return trip === null ? null : trip + ptsMs + this.delayMs;
  }
}
