// The sender's congestion control and its pacing queue.

import { LiveVideoCongestionController } from "../live-video-congestion";
import { LiveVideoPacer } from "../live-video-pacer";
import { BLE_PACKET_BUDGET, LIVE_VIDEO_QUALITIES } from "../live-video-quality";
import type { LiveVideoReport } from "../live-video-report";

const LOW = {
  videoBitrate: LIVE_VIDEO_QUALITIES.low.videoBitrate,
  audioBitrate: LIVE_VIDEO_QUALITIES.low.audioBitrate,
  parityRatio: LIVE_VIDEO_QUALITIES.low.fec.parityRatio,
};

const report = (
  queueDelayMs: number,
  received = 20,
  expected = received,
): LiveVideoReport => ({
  kind: "feedback",
  needsKeyframe: false,
  queueDelayMs,
  received,
  expected,
});

describe("LiveVideoCongestionController", () => {
  const controller = (): LiveVideoCongestionController =>
    new LiveVideoCongestionController(LOW, BLE_PACKET_BUDGET);

  test("a queue here backs the bitrate off, then it recovers gradually", () => {
    const c = controller();
    expect(c.bitrate).toBe(18_000);
    c.update(20, null, 0);
    expect(c.bitrate).toBe(14_400);
    // Rate-limited: a second high sample inside a second does not compound.
    c.update(20, null, 500);
    expect(c.bitrate).toBe(14_400);
    c.update(20, null, 1_000);
    expect(c.bitrate).toBe(11_520);
    // Calm: nothing for 2 s, then a step a second, capped at the preset.
    let now = 2_000;
    c.update(0, null, now);
    expect(c.bitrate).toBe(11_520);
    for (let i = 0; i < 20; i++) c.update(0, null, (now += 1_000));
    expect(c.bitrate).toBe(18_000);
    // The pacer already bounds a queue here, so its rate never moved.
    expect(c.packetRate).toBe(BLE_PACKET_BUDGET);
  });

  test("a deep queue skips video and resumes with a keyframe", () => {
    const c = controller();
    const deep = c.update(80, null, 0);
    expect(deep.skipVideo).toBe(true);
    expect(deep.requestKeyframe).toBe(false);
    expect(c.update(30, null, 250).skipVideo).toBe(true);
    const drained = c.update(2, null, 500);
    expect(drained.skipVideo).toBe(false);
    expect(drained.requestKeyframe).toBe(true);
    expect(c.update(2, null, 750).requestKeyframe).toBe(false);
    expect(c.skipEpisodes).toBe(1);
  });

  test("the bitrate never drops below the floor", () => {
    const c = controller();
    for (let now = 0; now < 30_000; now += 250) c.update(100, null, now);
    expect(c.bitrate).toBe(5_400);
  });

  test("a viewer's queue brings the packet rate under what it received", () => {
    const c = controller();
    c.onReport("a", report(50, 20), 0);
    c.update(0, 20, 0);
    // 15 packets in the last second, half a second of them still queued.
    c.onReport("a", report(500, 15), 1_000);
    const decision = c.update(0, 20, 1_000);
    expect(decision.packetRate).toBeCloseTo(15 * 0.85, 5);
    expect(c.congested).toBe(true);
    expect(decision.skipVideo).toBe(false);
  });

  test("a queue already draining is not cut for again", () => {
    const c = controller();
    let rate = 0;
    for (const [second, delay] of [900, 700, 500, 350].entries()) {
      c.onReport("a", report(delay), second * 1_000);
      const next = c.update(0, 20, second * 1_000).packetRate;
      if (second >= 2) expect(next).toBe(rate);
      rate = next;
    }
  });

  test("calm reports let a stream that uses its rate climb, and silence takes it back", () => {
    const c = controller();
    let now = 0;
    for (; now <= 10_000; now += 1_000) {
      c.onReport("a", report(10), now);
      c.update(0, c.packetRate, now);
    }
    expect(c.packetRate).toBeGreaterThan(BLE_PACKET_BUDGET * 1.5);
    // One not using its rate has not shown the path carries more.
    const before = c.packetRate;
    for (const end = now + 5_000; now <= end; now += 1_000) {
      c.onReport("a", report(10), now);
      c.update(0, 5, now);
    }
    expect(c.packetRate).toBe(before);
    // Nobody confirms it any more.
    c.update(0, 5, now + 4_000);
    expect(c.packetRate).toBe(BLE_PACKET_BUDGET);
  });

  test("the worst-placed viewer decides", () => {
    const c = controller();
    c.onReport("near", report(5), 0);
    c.onReport("far", report(1_500), 0);
    expect(c.update(0, null, 0).skipVideo).toBe(true);
  });

  test("loss without a queue grows parity, and it eases back slowly", () => {
    const c = controller();
    c.onReport("a", report(10, 18, 20), 0);
    expect(c.update(0, null, 0).parityScale).toBeCloseTo(2.5, 5);
    c.onReport("a", report(10), 1_000);
    expect(c.update(0, null, 1_000).parityScale).toBeCloseTo(2.5, 5);
    c.onReport("a", report(10), 3_000);
    expect(c.update(0, null, 3_000).parityScale).toBeCloseTo(2.25, 5);
  });

  test("a route that narrows starts over from what the new one carries", () => {
    const c = new LiveVideoCongestionController(LOW, 300);
    c.narrow(BLE_PACKET_BUDGET);
    expect(c.update(0, null, 0).packetRate).toBe(BLE_PACKET_BUDGET);
  });
});

describe("LiveVideoPacer", () => {
  const packet = (n = 352): Uint8Array => new Uint8Array(n);

  test("holds a burst to the packet budget", () => {
    const pacer = new LiveVideoPacer(1_000_000, 10);
    pacer.enqueue(
      Array.from({ length: 20 }, () => packet()),
      0,
    );
    const sent: Uint8Array[] = [];
    // Six go at once (the burst allowance), then one per 100 ms.
    expect(pacer.drain(0, (p) => sent.push(p))).toBeGreaterThan(0);
    expect(sent).toHaveLength(6);
    pacer.drain(500, (p) => sent.push(p));
    expect(sent).toHaveLength(11);
    expect(pacer.backlog).toBe(9);
  });

  test("drops what waited past the deadline, unless it is the final drain", () => {
    const pacer = new LiveVideoPacer(1_000_000, 1);
    pacer.enqueue(
      Array.from({ length: 10 }, () => packet()),
      0,
    );
    let sent = 0;
    pacer.drain(0, () => sent++);
    pacer.drain(1_300, () => sent++);
    expect(pacer.staleDropped).toBe(10 - sent);
    expect(pacer.backlog).toBe(0);

    const final = new LiveVideoPacer(1_000_000, 1);
    final.enqueue([packet(), packet()], 0);
    final.drain(5_000, () => undefined, true);
    expect(final.staleDropped).toBe(0);
  });

  test("Low over Bluetooth paces under the route's budget", () => {
    const pacer = LiveVideoPacer.forQuality(
      LIVE_VIDEO_QUALITIES.low,
      BLE_PACKET_BUDGET,
    );
    pacer.enqueue(
      Array.from({ length: 200 }, () => packet()),
      0,
    );
    let sent = 0;
    for (let now = 0; now <= 1_000; now += 10) pacer.drain(now, () => sent++);
    // A second of Low is 30 kbps with parity and headroom, about 30 packets
    // of airtime; the 24-packet budget and the burst allowance cap it first.
    expect(sent).toBeLessThanOrEqual(BLE_PACKET_BUDGET + 6);
    expect(sent).toBeGreaterThan(10);
  });
});
