// bitchat's live video packet against the golden vectors in its
// LIVE_VIDEO_V1 spec, which bitchat tests byte for byte.

import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import {
  decodeEntries,
  decodeVideoBurstPacket,
  encodeEntries,
  encodeVideoBurstPacket,
  MAX_VIDEO_PACKET_BYTES,
  type VideoBurstPacket,
} from "../video-burst-packet";

const streamID = hexToBytes("0102030405060708");
const hex = (s: string): Uint8Array => hexToBytes(s.replace(/ /g, ""));

const GOLDEN: [string, VideoBurstPacket][] = [
  [
    "01 02 03 04 05 06 07 08 00 00 01 01 01 00 90 00 C0 08 00 18 02 03 20",
    {
      streamID,
      sequence: 0,
      kind: "start",
      config: {
        videoCodec: "h264",
        width: 144,
        height: 192,
        fps: 8,
        bitrateKbps: 24,
        audioCodec: "opus",
        repairWindowMs: 800,
      },
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 00 01 01 02 01 E0 02 80 1E 01 68 01 01 E0",
    {
      streamID,
      sequence: 0,
      kind: "start",
      config: {
        videoCodec: "hevc",
        width: 480,
        height: 640,
        fps: 30,
        bitrateKbps: 360,
        audioCodec: "aac",
        repairWindowMs: 480,
      },
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 05 00 00 02 00 04 00 01 00 00 00 40 00 01 00 03 DE AD BE",
    {
      streamID,
      sequence: 5,
      kind: "data",
      block: 2,
      index: 0,
      region: encodeEntries([
        {
          track: "video",
          keyframe: true,
          discardable: false,
          referenceBack: 0,
          unitSequence: 1,
          ptsMs: 64,
          fragmentIndex: 0,
          fragmentCount: 1,
          bytes: hex("DEADBE"),
        },
      ]),
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 07 00 00 02 01 10 00 02 00 00 00 7D 00 01 00 02 CA FE",
    {
      streamID,
      sequence: 7,
      kind: "data",
      block: 2,
      index: 1,
      region: encodeEntries([
        {
          track: "video",
          keyframe: false,
          discardable: false,
          referenceBack: 1,
          unitSequence: 2,
          ptsMs: 125,
          fragmentIndex: 0,
          fragmentCount: 1,
          bytes: hex("CAFE"),
        },
      ]),
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 08 00 00 02 02 28 00 03 00 00 00 FA 00 01 00 01 7F",
    {
      streamID,
      sequence: 8,
      kind: "data",
      block: 2,
      index: 2,
      region: encodeEntries([
        {
          track: "video",
          keyframe: false,
          discardable: true,
          referenceBack: 2,
          unitSequence: 3,
          ptsMs: 250,
          fragmentIndex: 0,
          fragmentCount: 1,
          bytes: hex("7F"),
        },
      ]),
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 06 03 00 02 00 01 01 00 03 AA BB CC",
    {
      streamID,
      sequence: 6,
      kind: "parity",
      block: 2,
      parityIndex: 0,
      sourceCount: 1,
      parityCount: 1,
      symbol: hex("AABBCC"),
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 2A 02 00 00 0A 80 00 10 00 29 00 2A",
    {
      streamID,
      sequence: 42,
      kind: "end",
      durationMs: 2688,
      videoUnits: 16,
      audioUnits: 41,
      packets: 42,
    },
  ],
  [
    "01 02 03 04 05 06 07 08 00 03 04",
    { streamID, sequence: 3, kind: "canceled" },
  ],
  [
    "01 02 03 04 05 06 07 08 00 04 05 01 01 A4 00 25 00 28",
    {
      streamID,
      sequence: 4,
      kind: "feedback",
      needsKeyframe: true,
      queueDelayMs: 420,
      received: 37,
      expected: 40,
    },
  ],
];

describe("VideoBurstPacket", () => {
  test.each(GOLDEN)("encodes and decodes %s", (wire, packet) => {
    const bytes = hex(wire);
    expect(bytesToHex(encodeVideoBurstPacket(packet)!)).toBe(bytesToHex(bytes));
    expect(decodeVideoBurstPacket(bytes)).toEqual(packet);
  });

  test("the DATA vector carries one keyframe entry", () => {
    const decoded = decodeVideoBurstPacket(hex(GOLDEN[2][0]));
    expect(decoded?.kind).toBe("data");
    if (decoded?.kind !== "data") return;
    expect(decodeEntries(decoded.region)).toEqual([
      {
        track: "video",
        keyframe: true,
        discardable: false,
        referenceBack: 0,
        unitSequence: 1,
        ptsMs: 64,
        fragmentIndex: 0,
        fragmentCount: 1,
        bytes: hex("DEADBE"),
      },
    ]);
  });

  test("refuses what bitchat refuses", () => {
    const start = hex(GOLDEN[0][0]);
    const withByte = (i: number, v: number): Uint8Array => {
      const copy = start.slice();
      copy[i] = v;
      return copy;
    };
    for (const bad of [
      start.slice(0, 10), // shorter than a header
      new Uint8Array(MAX_VIDEO_PACKET_BYTES + 1), // past the ceiling
      withByte(10, 0x06), // unknown kind
      withByte(11, 0x02), // unknown version
      withByte(12, 0x03), // unknown codec
      withByte(20, 0x03), // unknown audio codec
      withByte(21, 0x14), // repair window past 5 s
      withByte(14, 0x91), // odd width
      withByte(17, 0), // zero fps
      hex("0102030405060708 0003 04 00"), // CANCELED with a body
      hex(
        "0102030405060708 0005 00 0002 00 84 0001 00000040 00 01 0003 DEADBE",
      ), // reserved flag bit
      hex(
        "0102030405060708 0005 00 0002 00 14 0001 00000040 00 01 0003 DEADBE",
      ), // a keyframe naming a reference
      hex(
        "0102030405060708 0005 00 0002 00 00 0001 00000040 00 01 0003 DEADBE",
      ), // a picture naming none
      hex("0102030405060708 0004 05 00 0000 0029 0028"), // more received than sent
      hex(
        "0102030405060708 0005 00 0002 00 04 0001 00000040 01 01 0003 DEADBE",
      ), // fragment index past count
      hex("0102030405060708 0006 03 0002 00 01 01 0004 AABBCC"), // parity length mismatch
    ]) {
      expect(decodeVideoBurstPacket(bad)).toBeNull();
    }
  });
});
