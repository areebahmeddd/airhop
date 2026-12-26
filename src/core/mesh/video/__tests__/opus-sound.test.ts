// Opus units split into packets, and the AAC frames they become stamped.

import { hexToBytes } from "@noble/hashes/utils.js";
import { opusPackets, OpusSoundTimeline } from "../opus-sound";

const hex = (s: string): Uint8Array => hexToBytes(s.replace(/ /g, ""));

describe("opusPackets", () => {
  test("splits the spec's vector", () => {
    expect(opusPackets(hex("03 0A 0B 0C 02 0D 0E"))).toEqual([
      hex("0A0B0C"),
      hex("0D0E"),
    ]);
  });

  test.each([
    ["nothing", ""],
    ["an empty packet", "01 0A 00"],
    ["a packet cut short", "03 0A 0B"],
    ["seven packets", "01 0A 01 0A 01 0A 01 0A 01 0A 01 0A 01 0A"],
  ])("refuses %s", (_, wire) => {
    expect(opusPackets(hex(wire))).toBeNull();
  });
});

describe("OpusSoundTimeline", () => {
  const frames = (t: OpusSoundTimeline, n: number): number[] =>
    Array.from({ length: n }, () => t.next());

  test("unbroken sound comes out 64 ms apart from its first moment", () => {
    const t = new OpusSoundTimeline();
    // Stamps a few ms off are rounding.
    t.feed(500, 6);
    t.feed(621, 6);
    t.feed(739, 6);
    expect(frames(t, 5)).toEqual([500, 564, 628, 692, 756]);
  });

  test("sound after a silence the sender left out is stamped where it was said", () => {
    const t = new OpusSoundTimeline();
    t.feed(0, 6);
    t.feed(5_000, 6);
    // 120 ms of sound, then more from 5 s on: the second frame's middle still
    // falls in the first run, the third's in the second.
    expect(frames(t, 3)).toEqual([0, 64, 5_008]);
  });
});
