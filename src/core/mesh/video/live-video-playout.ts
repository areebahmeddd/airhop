// Where a viewer's units wait until the stream's clock (live-playout-clock.ts)
// says they are due.
//
// The player plays sound in arrival order with no clock of its own, so a frame
// handed over late delays every one after it for good. Sound therefore leaves a
// little early, which keeps the player fed through a stall, and a frame well
// past its moment is dropped: a click rather than lost sync.

import type { LivePlayoutClock } from "./live-playout-clock";
import type { VideoTrack } from "./video-burst-packet";

// About 2 s at the High preset (30 pictures and 16 sound frames a second). A
// queue this deep means the caller stopped draining, as when the app goes to
// the background, and what it holds is already stale.
const MAX_QUEUED = 96;
// A little over two 64 ms AAC frames.
const AUDIO_LEAD_MS = 150;
// How late sound may be and still play.
const AUDIO_LATE_MS = 100;

export interface TimedUnit {
  track: VideoTrack;
  ptsMs: number;
}

export class LiveVideoPlayout<T extends TimedUnit> {
  private queue: T[] = [];

  constructor(private readonly clock: LivePlayoutClock) {}

  get size(): number {
    return this.queue.length;
  }

  push(unit: T): void {
    if (this.queue.length >= MAX_QUEUED) this.queue.shift();
    this.queue.push(unit);
  }

  // Every queued unit whose moment has come, in presentation order.
  take(nowMs: number): T[] {
    const ready: T[] = [];
    const waiting: T[] = [];
    for (const unit of this.queue) {
      const due = this.clock.dueMs(unit.ptsMs) ?? nowMs;
      if (unit.track === "audio") {
        if (due < nowMs - AUDIO_LATE_MS) continue;
        (due - AUDIO_LEAD_MS <= nowMs ? ready : waiting).push(unit);
      } else {
        (due <= nowMs ? ready : waiting).push(unit);
      }
    }
    this.queue = waiting;
    return ready.sort((a, b) => a.ptsMs - b.ptsMs);
  }

  // Everything still queued, as when a stream ends and its tail should play.
  flush(): T[] {
    const all = this.queue.sort((a, b) => a.ptsMs - b.ptsMs);
    this.queue = [];
    return all;
  }
}
