// The one clock pictures and sound are played by, and the queue behind it.

import { LivePlayoutClock } from "../live-playout-clock";
import { LiveVideoPlayout, type TimedUnit } from "../live-video-playout";

const video = (ptsMs: number): TimedUnit => ({ track: "video", ptsMs });
const audio = (ptsMs: number): TimedUnit => ({ track: "audio", ptsMs });

describe("LivePlayoutClock", () => {
  test("a unit is due the stream's delay after the fastest trip", () => {
    const clock = new LivePlayoutClock();
    expect(clock.dueMs(0)).toBeNull();
    clock.setRepairWindow(460);
    clock.observe(0, 1_000);
    clock.observe(100, 1_140);
    expect(clock.dueMs(200)).toBe(1_000 + 200 + 460 + 250);
    // A quicker one shows the path is faster than it seemed.
    clock.observe(300, 1_270);
    expect(clock.dueMs(200)).toBe(970 + 200 + 710);
  });

  test("a path that turned slower for good is followed, one slow packet is not", () => {
    const clock = new LivePlayoutClock();
    clock.observe(0, 0);
    clock.observe(500, 1_200);
    expect(clock.dueMs(0)).toBe(900);
    for (let pts = 1_000; pts <= 10_000; pts += 100) {
      clock.observe(pts, pts + 400);
    }
    expect(clock.dueMs(0)).toBe(1_300);
  });
});

describe("LiveVideoPlayout", () => {
  // Due 900 ms after its pts.
  function playout(): LiveVideoPlayout<TimedUnit> {
    const clock = new LivePlayoutClock();
    clock.observe(0, 0);
    return new LiveVideoPlayout(clock);
  }

  test("the picture leaves on its moment, sound 150 ms ahead of it", () => {
    const p = playout();
    p.push(video(0));
    p.push(audio(0));
    p.push(video(125));
    expect(p.take(749)).toEqual([]);
    expect(p.take(750)).toEqual([audio(0)]);
    expect(p.take(899)).toEqual([]);
    expect(p.take(900)).toEqual([video(0)]);
    expect(p.take(1_024)).toEqual([]);
    expect(p.take(1_025)).toEqual([video(125)]);
  });

  test("what is due together leaves in presentation order", () => {
    const p = playout();
    p.push(video(80));
    p.push(audio(64));
    p.push(video(40));
    expect(p.take(980).map((u) => u.ptsMs)).toEqual([40, 64, 80]);
  });

  test("sound more than 100 ms late is dropped, a late picture still shows", () => {
    const p = playout();
    p.push(audio(0));
    p.push(audio(300));
    p.push(video(0));
    // A stall keeps the caller away.
    expect(p.take(1_050)).toEqual([video(0), audio(300)]);
    expect(p.size).toBe(0);
  });

  test("a backlog nobody drains is bounded", () => {
    const p = playout();
    for (let i = 0; i < 200; i++) p.push(video(i * 10));
    expect(p.size).toBe(96);
    expect(p.flush()[0].ptsMs).toBe(1_040);
    expect(p.size).toBe(0);
  });
});
