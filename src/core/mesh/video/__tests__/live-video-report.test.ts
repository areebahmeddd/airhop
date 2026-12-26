// What a viewer reports, and when.

import { LiveVideoReporter } from "../live-video-report";

// Twenty packets a second from `fromMs`, each `trip` later than it was sent.
function receive(
  reporter: LiveVideoReporter,
  fromMs: number,
  untilMs: number,
  trip = 1_000,
  lose: (sequence: number) => boolean = () => false,
): void {
  for (let sent = fromMs; sent < untilMs; sent += 50) {
    const sequence = sent / 50;
    if (!lose(sequence)) reporter.onPacket(sequence, sent, sent + trip);
  }
}

describe("LiveVideoReporter", () => {
  test("reports how many of the packets sent arrived", () => {
    const r = new LiveVideoReporter(true, 1_000);
    receive(r, 0, 1_000);
    expect(r.take(false, 1_999)).toBeNull();
    expect(r.take(false, 2_000)).toEqual({
      kind: "feedback",
      needsKeyframe: false,
      queueDelayMs: 0,
      received: 20,
      expected: 20,
    });
    receive(r, 1_000, 2_000, 1_000, (sequence) => sequence % 5 === 0);
    expect(r.take(false, 3_000)).toMatchObject({ received: 16, expected: 20 });
    // Nothing since: nothing to say.
    expect(r.take(true, 4_000)).toBeNull();
  });

  test("queue delay is how far behind the fastest packets the latest are", () => {
    const r = new LiveVideoReporter(true, 0);
    receive(r, 0, 1_000, 1_000);
    receive(r, 1_000, 2_000, 1_400);
    expect(r.take(false, 3_350)?.queueDelayMs).toBe(400);
  });

  test("a room stream going well is reported on half as often", () => {
    const r = new LiveVideoReporter(false, 1_000);
    receive(r, 0, 1_000);
    expect(r.take(false, 2_000)).toBeNull();
    expect(r.take(false, 3_000)).not.toBeNull();
    // Losing packets, it is not.
    receive(r, 1_000, 3_000, 1_000, (sequence) => sequence % 4 === 0);
    expect(r.take(false, 4_000)).not.toBeNull();
  });

  test("a picture newly stuck is said at once, then at the usual pace", () => {
    const r = new LiveVideoReporter(true, 0);
    receive(r, 0, 200, 0);
    expect(r.take(true, 199)).toBeNull();
    expect(r.take(true, 200)?.needsKeyframe).toBe(true);
    receive(r, 200, 1_000, 0);
    expect(r.take(true, 1_199)).toBeNull();
    expect(r.take(true, 1_200)?.needsKeyframe).toBe(true);
  });

  test("the count of packets sent survives the 16-bit wrap", () => {
    const r = new LiveVideoReporter(true, 0);
    r.onPacket(65_534, 0, 0);
    expect(r.take(false, 1_000)).toMatchObject({ received: 1, expected: 1 });
    r.onPacket(65_535, 1_000, 1_000);
    r.onPacket(1, 1_100, 1_100);
    expect(r.take(false, 2_000)).toMatchObject({ received: 2, expected: 3 });
  });
});
