// The push-to-talk capture side: the VOICE_FRAME burst codec, which matches
// bitchat-ios's bytes, and the session that turns a held button into
// START, DATA, END or CANCELED. The byte-for-byte vectors for each burst kind
// are in packet-payload-vectors.test.ts.

import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { MAX_BLE_FRAME } from "../../routing/fragment-manager";
import { encodePacket, type Packet } from "../../wire/packet-codec";
import {
  decodeBurstPacket,
  encodeBurstCanceled,
  encodeBurstData,
  encodeBurstEnd,
  encodeBurstStart,
  framesToAdtsFile,
  MAX_FRAME_BYTES,
  MIN_BURST_KEEP_MS,
  VoiceCaptureSession,
  VoiceCodec,
  type VoiceCaptureConfig,
} from "../voice-capture";

function makeBurstID(seed: number): Uint8Array {
  return new Uint8Array(8).fill(seed);
}

// Realistic frames: AAC-LC 16 kHz mono at 16 kbps is about 130 bytes, and each
// one is 64 ms of audio.
const frame = (fill = 9) => new Uint8Array(130).fill(fill);

// Enough of them to be a message rather than a mis-tap. Below MIN_BURST_KEEP_MS
// a release retracts the burst instead of ending it, so any test asserting an
// END has to hold the button for at least this long.
const KEEPABLE_FRAMES = Math.ceil(MIN_BURST_KEEP_MS / 64) + 4;

function hold(feed: (f: Uint8Array) => void, frames = KEEPABLE_FRAMES): void {
  for (let i = 0; i < frames; i++) feed(frame(i + 1));
}

// A session over a scripted microphone: `feed` hands it a frame the way the
// encoder would, and `packets` collects what it broadcasts. `config` overrides
// the outbound side and `stopCapture` the native stop.
function makeSession(
  config: Partial<VoiceCaptureConfig> = {},
  stopCapture: () => Promise<void> = () => Promise.resolve(),
): {
  packets: Packet[];
  session: VoiceCaptureSession;
  feed: (f: Uint8Array) => void;
} {
  const packets: Packet[] = [];
  let onFrame: ((f: Uint8Array) => void) | null = null;
  const session = new VoiceCaptureSession(
    {
      senderPeerID: "aabbccdd00112233",
      signingPrivKey: ed25519.utils.randomSecretKey(),
      onPacket: (p) => packets.push(p),
      ...config,
    },
    {
      startCapture: (cb) => {
        onFrame = cb;
        return Promise.resolve();
      },
      stopCapture,
    },
  );
  return { packets, session, feed: (f) => onFrame?.(f) };
}

describe("encodeBurstStart / decodeBurstPacket (START)", () => {
  const id = makeBurstID(0xaa);

  it("round-trips burstID and codec", () => {
    const payload = encodeBurstStart(id, VoiceCodec.AAC_LC_16KHZ_MONO);
    const result = decodeBurstPacket(payload);
    if (!result) {
      expect(result).not.toBeNull();
      return;
    }
    expect(result.kind).toBe("start");
    if (result.kind !== "start") return;
    expect(bytesToHex(result.burstID)).toBe(bytesToHex(id));
    expect(result.codec).toBe(VoiceCodec.AAC_LC_16KHZ_MONO);
  });
});

describe("encodeBurstData / decodeBurstPacket (DATA)", () => {
  const id = makeBurstID(0xbb);
  const frame1 = new Uint8Array([0x11, 0x22, 0x33]);
  const frame2 = new Uint8Array([0x44, 0x55]);

  it("round-trips single frame", () => {
    const payload = encodeBurstData(id, 1, [frame1]);
    const result = decodeBurstPacket(payload);
    if (!result || result.kind !== "data") {
      expect(result?.kind).toBe("data");
      return;
    }
    expect(result.seq).toBe(1);
    expect(result.frames).toHaveLength(1);
    expect(Array.from(result.frames[0])).toEqual(Array.from(frame1));
  });

  it("round-trips multiple frames in one DATA packet", () => {
    const payload = encodeBurstData(id, 2, [frame1, frame2]);
    const result = decodeBurstPacket(payload);
    if (!result || result.kind !== "data") {
      expect(result?.kind).toBe("data");
      return;
    }
    expect(result.frames).toHaveLength(2);
    expect(Array.from(result.frames[0])).toEqual(Array.from(frame1));
    expect(Array.from(result.frames[1])).toEqual(Array.from(frame2));
  });

  it("seq u16 BE is encoded correctly", () => {
    const payload = encodeBurstData(id, 0x0102, [frame1]);
    const view = new DataView(payload.buffer);
    expect(view.getUint16(8, false)).toBe(0x0102);
  });
});

describe("encodeBurstEnd / decodeBurstPacket (END)", () => {
  const id = makeBurstID(0xcc);

  it("round-trips totalDataPackets and durationMs", () => {
    const payload = encodeBurstEnd(id, 0, 5, 2500);
    const result = decodeBurstPacket(payload);
    if (!result || result.kind !== "end") {
      expect(result?.kind).toBe("end");
      return;
    }
    expect(result.totalDataPackets).toBe(5);
    expect(result.durationMs).toBe(2500);
    expect(bytesToHex(result.burstID)).toBe(bytesToHex(id));
  });
});

describe("encodeBurstCanceled / decodeBurstPacket (CANCELED)", () => {
  const id = makeBurstID(0xdd);

  it("round-trips canceled burst", () => {
    const payload = encodeBurstCanceled(id, 0);
    const result = decodeBurstPacket(payload);
    expect(result!.kind).toBe("canceled");
    expect(bytesToHex(result!.burstID)).toBe(bytesToHex(id));
  });
});

describe("decodeBurstPacket error handling", () => {
  it("returns null for too-short payload (< 11 bytes)", () => {
    expect(decodeBurstPacket(new Uint8Array(10))).toBeNull();
  });

  it("returns null for zero-length input", () => {
    expect(decodeBurstPacket(new Uint8Array(0))).toBeNull();
  });

  it("returns null for unknown flags byte", () => {
    // Valid structure but flags byte 0x08 is unknown
    const buf = new Uint8Array(12);
    buf[10] = 0x08; // unknown flag
    expect(decodeBurstPacket(buf)).toBeNull();
  });
});

// bitchat-ios and bitchat-android refuse each of these whole, so a packet
// either client would drop must not play here.
describe("decodeBurstPacket strict DATA", () => {
  const id = makeBurstID(0xee);
  const frame1 = new Uint8Array([0x11, 0x22, 0x33]);

  it("refuses a zero-length frame", () => {
    const payload = encodeBurstData(id, 1, [frame1, new Uint8Array(0)]);
    expect(decodeBurstPacket(payload)).toBeNull();
  });

  it("refuses a byte left over after the last frame", () => {
    const good = encodeBurstData(id, 1, [frame1]);
    const trailing = new Uint8Array(good.length + 1);
    trailing.set(good);
    trailing[good.length] = 0x00;
    expect(decodeBurstPacket(good)?.kind).toBe("data");
    expect(decodeBurstPacket(trailing)).toBeNull();
  });

  it("refuses more frames than one packet may carry", () => {
    const eight = Array.from({ length: 8 }, () => frame1);
    expect(decodeBurstPacket(encodeBurstData(id, 1, eight))?.kind).toBe("data");
    const nine = Array.from({ length: 9 }, () => frame1);
    expect(decodeBurstPacket(encodeBurstData(id, 1, nine))).toBeNull();
  });
});

describe("packetizer budget", () => {
  // The 210-byte content budget exists so a voice packet never enters the
  // fragment scheduler, which caps concurrent transfers and would starve file
  // sends while someone talks.
  it("never emits a payload that would need fragmentation", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    for (const packet of packets) {
      expect(packet.payload.length).toBeLessThanOrEqual(210);
    }
  });

  // The budget only helps if it survives encoding, so this is the assertion
  // that protects live voice.
  //
  // The 210-byte budget bounds the payload, but the radio carries the encoded
  // frame: 16 header + 8 senderID + payload + 64 signature. Padding that
  // ~309-byte frame rounds it up to the next block, which costs airtime on
  // every packet of a call and, once a burst batches more frames, pushes it
  // into the fragment scheduler. bitchat leaves voice frames unpadded for the
  // same reason.
  //
  // The padding check compares against the frame's own unpadded encoding rather
  // than against a size limit. A limit is a moving target: a padded voice frame
  // can land exactly on MAX_BLE_FRAME, where a "fits in one frame" assertion
  // passes with the padding back. Comparing a frame to itself cannot drift.
  it("never emits a FRAME that would need fragmentation", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    expect(packets.length).toBeGreaterThan(2); // START + data + END
    for (const packet of packets) {
      const framed = encodePacket(packet);
      expect(framed.length).toBe(encodePacket(packet, false).length);
      expect(framed.length).toBeLessThanOrEqual(MAX_BLE_FRAME);
    }
  });

  it("drops a frame too large to ever fit its own packet", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed);
    feed(new Uint8Array(400).fill(9));
    hold(feed);
    await session.stopPtt();
    // Every ordinary frame went out and the oversize one in none of them,
    // rather than in a packet that would have been fragmented.
    const sent = packets.flatMap((p) => {
      const burst = decodeBurstPacket(p.payload);
      return burst?.kind === "data" ? burst.frames : [];
    });
    expect(sent).toHaveLength(KEEPABLE_FRAMES * 2);
    expect(sent.every((f) => f.length === frame().length)).toBe(true);
  });
});

describe("DM burst scoping", () => {
  it("never broadcasts a DM burst", async () => {
    const sealed: Uint8Array[] = [];
    const {
      packets: broadcast,
      session,
      feed,
    } = makeSession({ onDmPayload: (p) => sealed.push(p) });

    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    expect(broadcast).toHaveLength(0);
    // START, the DATA and END all went through the sealed path.
    expect(sealed.length).toBeGreaterThanOrEqual(3);
  });

  it("sends the same burst bytes a public burst would", async () => {
    const sealed: Uint8Array[] = [];
    const { session, feed } = makeSession({
      onDmPayload: (p) => sealed.push(p),
    });

    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    // One wire format, two envelopes: every payload decodes with the same
    // parser a public VOICE_FRAME packet uses.
    const kinds = sealed.map((p) => decodeBurstPacket(p)?.kind);
    expect(kinds[0]).toBe("start");
    expect(kinds).toContain("data");
    expect(kinds[kinds.length - 1]).toBe("end");
  });

  // A peer walking off stops the frames, not the burst. The finger is still on
  // the button, so the microphone stays open (the words keep going into the
  // note), and whatever the finger does next still has to reach the far side: a
  // peer who dropped out for a moment and came back must be told the burst was
  // retracted, or they keep and play audio the talker took back.
  it("still retracts after the session went away mid-talk", async () => {
    let alive = true;
    const sealed: Uint8Array[] = [];
    const { session, feed } = makeSession({
      onDmPayload: (p) => {
        if (alive) sealed.push(p);
      },
    });

    await session.startPtt();
    alive = false;
    hold(feed);
    expect(session.isActive).toBe(true);

    // The peer is back by the time the user slides to cancel.
    alive = true;
    sealed.length = 0;
    await session.cancelPtt();

    expect(sealed.length).toBeGreaterThan(0);
    expect(decodeBurstPacket(sealed[0])?.kind).toBe("canceled");
  });
});

// Closing a burst is the one decision that belongs to the person holding the
// button, and it has to survive everything that can stop the microphone without
// them: a Noise session dropping, the last peer in range walking off.
describe("burst close is the talker's decision", () => {
  const kinds = (packets: Packet[]) =>
    packets.map((p) => decodeBurstPacket(p.payload)?.kind);

  it("keeps recording through a burst whose frames cannot be sent", async () => {
    const packets: Uint8Array[] = [];
    let reachable = true;
    const { session, feed } = makeSession({
      onDmPayload: (payload) => {
        if (reachable) packets.push(payload);
      },
    });

    await session.startPtt();
    hold(feed);
    const sentWhileReachable = packets.length;
    reachable = false; // peer walks off mid-sentence
    hold(feed);
    reachable = true; // and back again
    hold(feed);
    await session.stopPtt();

    // The mic never closed, so all three stretches are in the note.
    expect(session.isActive).toBe(false);
    const recording = session.finalizedRecording();
    expect(recording).not.toBeNull();
    expect(session.recordedDurationMs).toBe(KEEPABLE_FRAMES * 3 * 64);
    // And the burst still ends properly for whoever came back in range.
    expect(packets.length).toBeGreaterThan(sentWhileReachable);
    expect(packets.map((p) => decodeBurstPacket(p)?.kind).at(-1)).toBe("end");
  });

  it("closes a burst exactly once", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed);
    await session.stopPtt();
    await session.stopPtt();
    await session.cancelPtt();

    expect(kinds(packets).filter((k) => k === "end")).toHaveLength(1);
    expect(kinds(packets)).not.toContain("canceled");
  });

  it("does not retract a burst that was never started", async () => {
    const { packets, session } = makeSession();
    await session.cancelPtt();
    expect(packets).toHaveLength(0);
  });

  // A tap on the mic instead of a hold. See MIN_BURST_KEEP_MS.
  it("retracts a hold too short to be a message", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed, 2); // 128 ms
    await session.stopPtt();

    expect(kinds(packets)).toContain("canceled");
    expect(kinds(packets)).not.toContain("end");
    // And nothing is left to send as a note, so the thread stays empty on both
    // sides rather than only on one.
    expect(session.finalizedRecording()).toBeNull();
  });

  // An encoder emits the last ~200 ms of a hold only on end of stream, which
  // native delivers while the stop is in flight.
  describe("the encoder's tail", () => {
    const TAIL_FRAMES = 3;

    // Native's stop: emits what the encoder still held, then resolves.
    function flushingSession(): ReturnType<typeof makeSession> & {
      releaseStop: () => void;
    } {
      let releaseStop = (): void => undefined;
      const made = makeSession(
        {},
        () =>
          new Promise<void>((resolve) => {
            releaseStop = () => {
              hold(made.feed, TAIL_FRAMES);
              resolve();
            };
          }),
      );
      return { ...made, releaseStop: () => releaseStop() };
    }

    it("is kept by a release, ahead of END", async () => {
      const { packets, session, feed, releaseStop } = flushingSession();
      await session.startPtt();
      hold(feed);
      const stopping = session.stopPtt();
      releaseStop();
      await stopping;

      expect(session.recordedDurationMs).toBe(
        (KEEPABLE_FRAMES + TAIL_FRAMES) * 64,
      );
      expect(kinds(packets).at(-1)).toBe("end");
    });

    it("is dropped by a cancel", async () => {
      const { packets, session, feed, releaseStop } = flushingSession();
      await session.startPtt();
      hold(feed);
      const canceling = session.cancelPtt();
      releaseStop();
      await canceling;

      expect(session.finalizedRecording()).toBeNull();
      expect(kinds(packets)).not.toContain("end");
    });

    it("stays in its own burst when the next press lands mid-flush", async () => {
      const { session, feed, releaseStop } = flushingSession();
      await session.startPtt();
      hold(feed);
      const first = session.burstIDHex;
      const stopping = session.stopPtt();
      const pressing = session.startPtt();
      releaseStop();
      await stopping;
      await pressing;

      expect(session.burstIDHex).not.toBe(first);
      expect(session.recordedDurationMs).toBe(0);
    });
  });

  it("keeps a hold that just clears the minimum", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed, Math.ceil(MIN_BURST_KEEP_MS / 64));
    await session.stopPtt();

    expect(kinds(packets)).toContain("end");
    expect(kinds(packets)).not.toContain("canceled");
    expect(session.finalizedRecording()).not.toBeNull();
  });
});

describe("CANCELED is repeated", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("sends the same retraction three times inside half a second", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    // Enough audio for the burst to have been announced. A retraction only
    // exists for a burst somebody was told about; see the empty-burst case.
    hold(feed);
    await session.cancelPtt();

    const canceled = () =>
      packets.filter((p) => decodeBurstPacket(p.payload)?.kind === "canceled");
    expect(canceled()).toHaveLength(1);

    jest.advanceTimersByTime(500);
    expect(canceled()).toHaveLength(3);

    // Every copy names the same burst, or the repeats retract nothing.
    const ids = new Set(
      canceled().map((p) => {
        const burst = decodeBurstPacket(p.payload);
        return burst ? bytesToHex(burst.burstID) : "";
      }),
    );
    expect(ids).toEqual(new Set([session.burstIDHex]));
  });

  it("gives each copy its own timestamp, so none is a stale replay", async () => {
    const { packets, session, feed } = makeSession();
    const now = jest.spyOn(Date, "now");
    try {
      now.mockReturnValue(5_000_000);
      await session.startPtt();
      hold(feed);
      await session.cancelPtt();
      now.mockReturnValue(5_000_400);
      jest.advanceTimersByTime(500);
    } finally {
      now.mockRestore();
    }

    const canceled = packets.filter(
      (p) => decodeBurstPacket(p.payload)?.kind === "canceled",
    );
    // A receiver drops a voice frame older than 30s and deduplicates by packet
    // ID: identical copies would be thrown away as replays of the first.
    expect(new Set(canceled.map((p) => p.timestamp)).size).toBeGreaterThan(1);
  });

  // A burst nobody was told about is a burst nobody has to be told about. See
  // sendStartIfNeeded.
  it("says nothing at all for a hold that captured no audio", async () => {
    const { packets, session } = makeSession();
    await session.startPtt();
    await session.stopPtt();
    jest.advanceTimersByTime(500);
    expect(packets).toHaveLength(0);
  });

  it("says nothing at all for a cancel that captured no audio", async () => {
    const { packets, session } = makeSession();
    await session.startPtt();
    await session.cancelPtt();
    jest.advanceTimersByTime(500);
    expect(packets).toHaveLength(0);
  });

  // The corollary: audio is never sent ahead of the burst it belongs to. A DATA
  // packet arriving first is recoverable on both clients, but only by guessing
  // the codec, and the guess is only right because 0x01 is the only value the
  // format defines.
  it("announces the burst before any audio in it", async () => {
    const { packets, session, feed } = makeSession();
    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    const kinds = packets.map((p) => decodeBurstPacket(p.payload)?.kind);
    expect(kinds[0]).toBe("start");
    expect(kinds.filter((k) => k === "start")).toHaveLength(1);
    expect(kinds.at(-1)).toBe("end");
  });
});

describe("burstIDHex", () => {
  it("is the 16 lowercase hex characters bitchat matches a voice note on", async () => {
    const { session } = makeSession();
    await session.startPtt();
    // `voice_<burstIDHex>.aac` is the name the finalized note travels under, and
    // both bitchat clients take the 16 characters after `voice_` and require
    // every one of them to be a hex digit.
    expect(session.burstIDHex).toMatch(/^[0-9a-f]{16}$/);
  });
});

describe("framesToAdtsFile", () => {
  it("prefixes every frame with a valid ADTS header", () => {
    const frames = [new Uint8Array(120).fill(1), new Uint8Array(96).fill(2)];
    const file = framesToAdtsFile(frames);

    expect(file.length).toBe(7 + 120 + 7 + 96);

    // Sync word, MPEG-4, layer 0, no CRC.
    expect(file[0]).toBe(0xff);
    expect(file[1]).toBe(0xf1);
    // AAC-LC (profile 1), 16 kHz (index 8), mono (1).
    expect((file[2] >> 6) & 0x03).toBe(1);
    expect((file[2] >> 2) & 0x0f).toBe(8);
    expect(((file[2] & 0x01) << 2) | ((file[3] >> 6) & 0x03)).toBe(1);

    // Frame length field covers header + payload, so a player can walk the file.
    const first = ((file[3] & 0x03) << 11) | (file[4] << 3) | (file[5] >> 5);
    expect(first).toBe(7 + 120);

    // The second frame starts exactly where the first said it would end.
    expect(file[first]).toBe(0xff);
    const second =
      ((file[first + 3] & 0x03) << 11) |
      (file[first + 4] << 3) |
      (file[first + 5] >> 5);
    expect(second).toBe(7 + 96);
  });

  it("returns an empty file for no frames", () => {
    expect(framesToAdtsFile([]).length).toBe(0);
  });
});

describe("burst duration ceiling", () => {
  it("stops emitting once the burst passes two minutes", async () => {
    const now = jest.spyOn(performance, "now");
    try {
      now.mockReturnValue(1_000_000);
      const { packets, session, feed } = makeSession();
      await session.startPtt();

      // Well inside the ceiling: these are carried.
      hold(feed);
      const during = packets.length;
      expect(during).toBeGreaterThan(1); // START plus at least one DATA

      // Two minutes and a second later, the mic is still held.
      now.mockReturnValue(1_000_000 + 121_000);
      hold(feed);

      expect(packets.length).toBe(during);
    } finally {
      now.mockRestore();
    }
  });

  it("still ends the burst properly when the user finally releases", async () => {
    const now = jest.spyOn(performance, "now");
    try {
      now.mockReturnValue(2_000_000);
      const { packets, session, feed } = makeSession();
      await session.startPtt();
      hold(feed);

      now.mockReturnValue(2_000_000 + 121_000);
      hold(feed);
      await session.stopPtt();

      // The END is what tells every listener the burst is over; suppressing
      // frames must never suppress that, or the far side waits for a timeout.
      const last = decodeBurstPacket(packets[packets.length - 1].payload);
      expect(last?.kind).toBe("end");
      // And the audio captured before the ceiling is still a playable note.
      expect(session.finalizedRecording()).not.toBeNull();
    } finally {
      now.mockRestore();
    }
  });
});

// Group push-to-talk: bitchat-ios sets 0x80 on the flags byte and writes the
// 16-byte group ID between the flags and the payload. These bytes are built by
// hand from that layout rather than by the encoder under test.
describe("group-scoped bursts (flag 0x80)", () => {
  const burstID = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
  const groupID = Uint8Array.from({ length: 16 }, (_, i) => 0xa0 + i);
  const groupHex = "a0a1a2a3a4a5a6a7a8a9aaabacadaeaf";
  const fromHex = (h: string) =>
    Uint8Array.from(h.match(/../g) ?? [], (b) => parseInt(b, 16));

  const startHex = "0102030405060708" + "0000" + "81" + groupHex + "01";
  const dataHex =
    "0102030405060708" + "0001" + "80" + groupHex + "0002" + "aabb";
  const endHex =
    "0102030405060708" + "0009" + "82" + groupHex + "0003" + "000005dc";
  const canceledHex = "0102030405060708" + "0004" + "84" + groupHex;

  it("encodes byte-identical to bitchat-ios", () => {
    expect(
      bytesToHex(
        encodeBurstStart(burstID, VoiceCodec.AAC_LC_16KHZ_MONO, groupID),
      ),
    ).toBe(startHex);
    expect(
      bytesToHex(
        encodeBurstData(burstID, 1, [new Uint8Array([0xaa, 0xbb])], groupID),
      ),
    ).toBe(dataHex);
    expect(bytesToHex(encodeBurstEnd(burstID, 9, 3, 1500, groupID))).toBe(
      endHex,
    );
    expect(bytesToHex(encodeBurstCanceled(burstID, 4, groupID))).toBe(
      canceledHex,
    );
  });

  it("decodes a bitchat-ios group START", () => {
    const b = decodeBurstPacket(fromHex(startHex));
    expect(b?.kind).toBe("start");
    if (b?.kind !== "start") return;
    expect(b.codec).toBe(VoiceCodec.AAC_LC_16KHZ_MONO);
    expect(b.seq).toBe(0);
    expect(bytesToHex(b.burstID)).toBe("0102030405060708");
    expect(bytesToHex(b.groupID!)).toBe(groupHex);
  });

  it("decodes a bitchat-ios group audio packet", () => {
    const b = decodeBurstPacket(fromHex(dataHex));
    expect(b?.kind).toBe("data");
    if (b?.kind !== "data") return;
    expect(b.seq).toBe(1);
    expect(b.frames.map((f) => bytesToHex(f))).toEqual(["aabb"]);
    expect(bytesToHex(b.groupID!)).toBe(groupHex);
  });

  it("decodes a bitchat-ios group END and CANCELED", () => {
    const end = decodeBurstPacket(fromHex(endHex));
    expect(end?.kind).toBe("end");
    if (end?.kind !== "end") return;
    expect(end.totalDataPackets).toBe(3);
    expect(end.durationMs).toBe(1500);
    expect(bytesToHex(end.groupID!)).toBe(groupHex);

    const canceled = decodeBurstPacket(fromHex(canceledHex));
    expect(canceled?.kind).toBe("canceled");
    expect(bytesToHex(canceled!.groupID!)).toBe(groupHex);
  });

  it("leaves the one-to-one and public form unchanged, with no group ID", () => {
    const start = encodeBurstStart(burstID, VoiceCodec.AAC_LC_16KHZ_MONO);
    expect(bytesToHex(start)).toBe("0102030405060708" + "0000" + "01" + "01");
    const decoded = decodeBurstPacket(start);
    expect(decoded?.kind).toBe("start");
    expect(decoded?.groupID).toBeUndefined();
    expect(
      decodeBurstPacket(encodeBurstData(burstID, 1, [new Uint8Array([1])]))
        ?.groupID,
    ).toBeUndefined();
  });

  it("refuses a group flag whose group ID is cut short", () => {
    expect(decodeBurstPacket(fromHex(canceledHex).slice(0, 26))).toBeNull();
    // The header alone, flag set and nothing after it.
    expect(
      decodeBurstPacket(fromHex("0102030405060708" + "0004" + "84")),
    ).toBeNull();
  });

  it("refuses an unknown kind under the group flag", () => {
    for (const flags of ["83", "88", "c0"]) {
      expect(
        decodeBurstPacket(
          fromHex("0102030405060708" + "0004" + flags + groupHex),
        ),
      ).toBeNull();
    }
  });

  it("refuses a group ID that is not 16 bytes on encode", () => {
    expect(() => encodeBurstCanceled(burstID, 0, new Uint8Array(15))).toThrow(
      RangeError,
    );
  });
});

// bitchat-ios holds the control packets exact: one byte for START, six for END,
// none for CANCELED. A byte short or a byte over is refused, in both scopes.
describe("exact control packet lengths", () => {
  const burstID = makeBurstID(0x10);
  const groupID = new Uint8Array(16).fill(0xa0);
  const plusOne = (b: Uint8Array) => {
    const out = new Uint8Array(b.length + 1);
    out.set(b);
    return out;
  };

  for (const scope of [undefined, groupID]) {
    const label = scope === undefined ? "one-to-one" : "group";

    it(`START takes exactly one codec byte (${label})`, () => {
      const start = encodeBurstStart(
        burstID,
        VoiceCodec.AAC_LC_16KHZ_MONO,
        scope,
      );
      expect(decodeBurstPacket(start)?.kind).toBe("start");
      expect(decodeBurstPacket(start.slice(0, -1))).toBeNull();
      expect(decodeBurstPacket(plusOne(start))).toBeNull();
    });

    it(`END takes exactly six bytes (${label})`, () => {
      const end = encodeBurstEnd(burstID, 9, 8, 512, scope);
      expect(decodeBurstPacket(end)?.kind).toBe("end");
      expect(decodeBurstPacket(end.slice(0, -1))).toBeNull();
      expect(decodeBurstPacket(plusOne(end))).toBeNull();
    });

    it(`CANCELED takes nothing (${label})`, () => {
      const canceled = encodeBurstCanceled(burstID, 4, scope);
      expect(decodeBurstPacket(canceled)?.kind).toBe("canceled");
      expect(decodeBurstPacket(plusOne(canceled))).toBeNull();
    });

    it(`a frame may be 8,184 bytes and no more (${label})`, () => {
      expect(MAX_FRAME_BYTES).toBe(8184);
      const max = encodeBurstData(
        burstID,
        1,
        [new Uint8Array(MAX_FRAME_BYTES).fill(0x44)],
        scope,
      );
      const decoded = decodeBurstPacket(max);
      expect(decoded?.kind).toBe("data");
      if (decoded?.kind === "data") {
        expect(decoded.frames[0].length).toBe(MAX_FRAME_BYTES);
      }
      const over = encodeBurstData(
        burstID,
        1,
        [new Uint8Array(MAX_FRAME_BYTES + 1).fill(0x44)],
        scope,
      );
      expect(decodeBurstPacket(over)).toBeNull();
    });
  }
});

describe("group burst session", () => {
  const groupID = Uint8Array.from({ length: 16 }, (_, i) => i + 1);

  it("scopes every packet to the group and never broadcasts", async () => {
    const sealed: Uint8Array[] = [];
    const { packets, session, feed } = makeSession({
      groupID,
      onDmPayload: (p) => sealed.push(p),
    });
    await session.startPtt();
    hold(feed);
    await session.stopPtt();

    expect(packets).toHaveLength(0);
    const decoded = sealed.map((p) => decodeBurstPacket(p));
    expect(decoded[0]?.kind).toBe("start");
    expect(decoded.at(-1)?.kind).toBe("end");
    for (const [i, b] of decoded.entries()) {
      expect(sealed[i][10] & 0x80).toBe(0x80);
      expect(bytesToHex(b!.groupID!)).toBe(bytesToHex(groupID));
    }
    // The 16 extra header bytes still fit the 210-byte budget.
    for (const p of sealed) expect(p.length).toBeLessThanOrEqual(210);
  });

  it("retracts a short hold with group-scoped CANCELED packets", async () => {
    const sealed: Uint8Array[] = [];
    const { session, feed } = makeSession({
      groupID,
      onDmPayload: (p) => sealed.push(p),
    });
    await session.startPtt();
    hold(feed, 1);
    await session.stopPtt();
    const last = decodeBurstPacket(sealed.at(-1)!);
    expect(last?.kind).toBe("canceled");
    expect(bytesToHex(last!.groupID!)).toBe(bytesToHex(groupID));
  });

  it("refuses a group burst with nowhere sealed to send it", () => {
    expect(() => makeSession({ groupID })).toThrow();
  });

  it("refuses a group ID that is not 16 bytes", () => {
    expect(() =>
      makeSession({ groupID: new Uint8Array(8), onDmPayload: () => undefined }),
    ).toThrow(RangeError);
  });
});
