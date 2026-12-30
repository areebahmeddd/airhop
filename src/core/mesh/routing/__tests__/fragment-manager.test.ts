// Splitting a packet across BLE frames and putting it back together.
//
// A radio frame is small and a message is not, so anything larger travels in
// pieces that can arrive late, twice, or not at all. Reassembly has to be
// bounded in both slots and time: a sender who starts many transfers and
// finishes none must not be able to hold memory open indefinitely.
import { ed25519 } from "@noble/curves/ed25519.js";
import { MAX_FRAMED_FILE_BYTES } from "../../wire/file-packet";
import {
  Flags,
  PacketType,
  decodePacket,
  encodePacket,
  signPacket,
  type Packet,
} from "../../wire/packet-codec";
import {
  FRAG_DATA_SIZE,
  FragmentManager,
  MAX_BLE_FRAME,
  MAX_FRAGMENTS,
  MIN_FRAGMENT_FRAME,
  canFragment,
  decodeFragmentPayload,
  fragmentDataSize,
  fragmentFloor,
  fragmentPacket,
  packetFloor,
  smallestFragmentFrame,
  type AssemblyInfo,
} from "../fragment-manager";

function makeIdentity() {
  const signingPrivKey = ed25519.utils.randomSecretKey();
  const signingPubKey = ed25519.getPublicKey(signingPrivKey);
  // Any 8-byte ID serves: nothing here checks how a peer ID was derived.
  const peerID = Array.from(signingPubKey.slice(0, 8))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return { signingPrivKey, signingPubKey, peerID };
}

function makeLargePacket(
  payloadSize: number,
  identity: ReturnType<typeof makeIdentity>,
): Packet {
  const senderIDBytes = new Uint8Array(8);
  for (let i = 0; i < 8; i++) {
    senderIDBytes[i] = parseInt(identity.peerID.slice(i * 2, i * 2 + 2), 16);
  }
  const packet: Packet = {
    type: PacketType.CHANNEL_MSG,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: senderIDBytes,
    recipientID: new Uint8Array(8),
    timestamp: 1000,
    signature: new Uint8Array(64),
    // High-entropy fill so the codec's raw-DEFLATE compression leaves it large:
    // an all-one-byte payload would compress below a single BLE frame and there
    // would be nothing to fragment.
    payload: (() => {
      const p = new Uint8Array(payloadSize);
      for (let i = 0; i < payloadSize; i++) p[i] = (i * 167 + 13) & 0xff;
      return p;
    })(),
  };
  packet.signature = signPacket(packet, identity.signingPrivKey);
  return packet;
}

describe("fragment budget", () => {
  test("the data per fragment is what the frame leaves after the envelope", () => {
    expect(fragmentDataSize(MAX_BLE_FRAME)).toBe(FRAG_DATA_SIZE);
    expect(fragmentDataSize(182)).toBe(182 - (MAX_BLE_FRAME - FRAG_DATA_SIZE));
    expect(fragmentDataSize(524)).toBe(FRAG_DATA_SIZE);
  });

  // Receivers refuse a non-final fragment under 64 data bytes, so a link
  // narrower than that plus the envelope carries no fragment at all.
  test("a frame below the smallest fragment cannot carry one", () => {
    expect(fragmentDataSize(MIN_FRAGMENT_FRAME)).toBe(64);
    expect(canFragment(1_000, MIN_FRAGMENT_FRAME)).toBe(true);
    expect(canFragment(1_000, MIN_FRAGMENT_FRAME - 1)).toBe(false);
    expect(canFragment(1_000, 20)).toBe(false);
  });

  test("the smallest frame for a fragment count is the narrowest that fits the packet in that many", () => {
    // 700 KB in 5,000 fragments needs 140 data bytes each.
    const frame = smallestFragmentFrame(700_000, 5_000);
    expect(fragmentDataSize(frame)).toBe(140);
    expect(Math.ceil(700_000 / fragmentDataSize(frame))).toBeLessThanOrEqual(
      5_000,
    );
    expect(Math.ceil(700_000 / fragmentDataSize(frame - 1))).toBeGreaterThan(
      5_000,
    );
    // Never below the smallest fragment, nor past the receiver's cap.
    expect(smallestFragmentFrame(1_000, 5_000)).toBe(MIN_FRAGMENT_FRAME);
    expect(smallestFragmentFrame(2_000_000, 50_000)).toBe(
      smallestFragmentFrame(2_000_000),
    );
  });

  // Receivers drop a stream claiming more, so it must never start.
  test("a packet needing more fragments than a receiver accepts cannot go", () => {
    const most = MAX_FRAGMENTS * fragmentDataSize(182);
    expect(canFragment(most, 182)).toBe(true);
    expect(canFragment(most + 1, 182)).toBe(false);
  });

  test("a packet reaches a link that takes it whole or holds its smallest fragment", () => {
    expect(packetFloor(40)).toBe(40);
    expect(packetFloor(MIN_FRAGMENT_FRAME)).toBe(MIN_FRAGMENT_FRAME);
    expect(packetFloor(5_000)).toBe(MIN_FRAGMENT_FRAME);
  });

  // A fragment is never cut again, so a short last one must not reach a link
  // too narrow for the rest of its stream.
  test("a fragment goes only to links it fits and that hold any fragment", () => {
    expect(fragmentFloor(40)).toBe(MIN_FRAGMENT_FRAME);
    expect(fragmentFloor(300)).toBe(300);
  });
});

describe("fragmentPacket", () => {
  const identity = makeIdentity();

  test("throws when packet fits in one frame", () => {
    const small: Packet = {
      type: PacketType.ANNOUNCE,
      ttl: 7,
      flags: Flags.SIGNED,
      senderID: new Uint8Array(8),
      recipientID: new Uint8Array(8),
      timestamp: 0,
      signature: new Uint8Array(64),
      payload: new Uint8Array(10),
    };
    expect(() => fragmentPacket(small, identity)).toThrow("fits in one frame");
  });

  test("fragments a large packet into the correct count", () => {
    // Payload big enough to require 3 fragments
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2 + 10, identity);
    const frags = fragmentPacket(packet, identity);
    expect(frags.length).toBe(3);
  });

  // The check that matters. A fragment's data can fit by its own measure while
  // the header, senderID and a 64-byte signature push the encoded frame past
  // what a BLE link can carry, so this measures what goes on the wire.
  test("every encoded fragment frame fits one BLE write", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    for (const f of frags) {
      expect(encodePacket(f).length).toBeLessThanOrEqual(MAX_BLE_FRAME);
    }
  });

  // A notification is held to the MTU the far central negotiated, so a send to
  // a narrow link cuts for it. Addressed, so the recipient's 8 bytes count.
  test.each([MIN_FRAGMENT_FRAME, 182, 244])(
    "fragments cut for a %d-byte link fit it and reassemble",
    (frame) => {
      const packet = makeLargePacket(2_000, identity);
      packet.recipientID = new Uint8Array(8).fill(0xab);
      const frags = fragmentPacket(packet, identity, undefined, frame);
      for (const f of frags) {
        expect(encodePacket(f).length).toBeLessThanOrEqual(frame);
      }

      let reassembled: Packet | null = null;
      const manager = new FragmentManager();
      for (const f of frags) {
        manager.receive(f.senderID, f.payload, (p) => {
          reassembled = p;
        });
      }
      expect(reassembled!.payload).toEqual(packet.payload);
    },
  );

  // The encoder compresses a fragment's payload when DEFLATE saves a single
  // byte, then spends four on the original size, so the frame can grow by
  // three. Nearly random data saves only a byte or two, which is exactly that
  // case. The envelope's 3-byte reserve keeps every frame within its link.
  test("a fragment that compresses by a byte or two still fits its link", () => {
    const packet = makeLargePacket(10, identity);
    packet.recipientID = new Uint8Array(8).fill(0xab);
    let grew = 0;
    for (let seed = 1; seed <= 40; seed++) {
      let s = seed;
      const data = new Uint8Array(2_000);
      for (let i = 0; i < data.length; i++) {
        s = (s * 1103515245 + 12345) & 0x7fffffff;
        data[i] = (s >> 8) & 0xff;
      }
      for (const f of fragmentPacket(packet, identity, data, 182)) {
        const bytes = encodePacket(f);
        expect(bytes.length).toBeLessThanOrEqual(182);
        const wire = decodePacket(bytes)?.wirePayload;
        if (
          wire?.compressed === true &&
          wire.bytes.length + 4 > f.payload.length
        ) {
          grew++;
        }
      }
    }
    // At least one fragment grew, so the bound above was exercised.
    expect(grew).toBeGreaterThan(0);
  });

  test("a link wider than MAX_BLE_FRAME still gets frames no wider than it", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    for (const f of fragmentPacket(packet, identity, undefined, 524)) {
      expect(encodePacket(f).length).toBeLessThanOrEqual(MAX_BLE_FRAME);
    }
  });

  test("a packet that fits the frame, or one past the budget, is refused", () => {
    const packet = makeLargePacket(300, identity);
    const raw = encodePacket(packet);
    expect(() => fragmentPacket(packet, identity, raw, raw.length)).toThrow(
      "fits in one frame",
    );
    expect(() =>
      fragmentPacket(packet, identity, raw, MIN_FRAGMENT_FRAME - 1),
    ).toThrow("too large for this frame budget");
  });

  // A DM's fragments must stay addressed, or bitchat treats sealed private media
  // as a public packet: it archives it for gossip sync and floods every hop.
  test("fragments carry the parent packet's recipient", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2, identity);
    packet.recipientID = new Uint8Array(8).fill(0xab);
    const frags = fragmentPacket(packet, identity);
    for (const f of frags) {
      expect(Array.from(f.recipientID)).toEqual(Array.from(packet.recipientID));
      expect(encodePacket(f).length).toBeLessThanOrEqual(MAX_BLE_FRAME);
    }
  });

  // Fragments are unsigned. The inner packet is signed and re-verified after
  // reassembly.
  test("fragments are unsigned", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2, identity);
    const frags = fragmentPacket(packet, identity);
    for (const f of frags) expect(f.flags & Flags.SIGNED).toBe(0);
  });

  // bitchat drops a reassembled sync reply unless every fragment
  // carried the flag, so it is copied from the parent and never invented.
  test("fragments carry the parent's sync-reply flag on the wire", () => {
    const reply = makeLargePacket(FRAG_DATA_SIZE * 2, identity);
    reply.ttl = 0;
    reply.isRSR = true;
    for (const f of fragmentPacket(reply, identity)) {
      expect(f.isRSR).toBe(true);
      expect(decodePacket(encodePacket(f))!.isRSR).toBe(true);
    }
    const plain = makeLargePacket(FRAG_DATA_SIZE * 2, identity);
    for (const f of fragmentPacket(plain, identity)) {
      expect(decodePacket(encodePacket(f))!.isRSR).toBeUndefined();
    }
  });

  test("all fragments are FRAGMENT packets sharing one stream ID", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2 + 1, identity);
    const frags = fragmentPacket(packet, identity);
    for (const f of frags) expect(f.type).toBe(PacketType.FRAGMENT);
    const headers = frags.map((f) => decodeFragmentPayload(f.payload)!);
    const streamIds = headers.map((h) => h.streamU64);
    expect(streamIds.every((s) => s === streamIds[0])).toBe(true);
  });

  test("index and total are set correctly", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2 + 1, identity);
    const frags = fragmentPacket(packet, identity);
    const headers = frags.map((f) => decodeFragmentPayload(f.payload)!);
    expect(headers.map((h) => h.index)).toEqual([0, 1, 2]);
    expect(headers.every((h) => h.total === 3)).toBe(true);
  });

  test("original packet type is encoded in each fragment header", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE + 1, identity);
    const frags = fragmentPacket(packet, identity);
    const headers = frags.map((f) => decodeFragmentPayload(f.payload)!);
    expect(
      headers.every((h) => h.originalType === PacketType.CHANNEL_MSG),
    ).toBe(true);
  });
});

describe("decodeFragmentPayload", () => {
  test("returns null for payload shorter than header", () => {
    expect(decodeFragmentPayload(new Uint8Array(5))).toBeNull();
  });

  test("returns null when index >= total", () => {
    const buf = new Uint8Array(13 + 4);
    const view = new DataView(buf.buffer);
    // stream (8), index=5, total=3 -> invalid
    view.setUint16(8, 5, false);
    view.setUint16(10, 3, false);
    expect(decodeFragmentPayload(buf)).toBeNull();
  });

  test("returns null when total=0", () => {
    const buf = new Uint8Array(13 + 4);
    // total=0
    expect(decodeFragmentPayload(buf)).toBeNull();
  });

  // No sender cuts a non-final fragment under 64 bytes (bitchat's
  // minimum), so tiny ones only pad out a slot's entry count.
  function header(index: number, total: number, dataBytes: number) {
    const buf = new Uint8Array(13 + dataBytes);
    const view = new DataView(buf.buffer);
    view.setUint16(8, index, false);
    view.setUint16(10, total, false);
    return buf;
  }

  test("refuses an empty fragment, final or not", () => {
    expect(decodeFragmentPayload(header(0, 3, 0))).toBeNull();
    expect(decodeFragmentPayload(header(2, 3, 0))).toBeNull();
  });

  test("refuses a non-final fragment under 64 bytes, not a final one", () => {
    expect(decodeFragmentPayload(header(0, 3, 10))).toBeNull();
    expect(decodeFragmentPayload(header(1, 3, 63))).toBeNull();
    expect(decodeFragmentPayload(header(1, 3, 64))).not.toBeNull();
    expect(decodeFragmentPayload(header(2, 3, 10))).not.toBeNull();
    expect(decodeFragmentPayload(header(0, 1, 1))).not.toBeNull();
  });

  test("a fragment whose original type is FRAGMENT is refused", () => {
    const identity = makeIdentity();
    const [first] = fragmentPacket(
      makeLargePacket(FRAG_DATA_SIZE * 2, identity),
      identity,
    );
    const nested = first.payload.slice();
    nested[12] = PacketType.FRAGMENT;
    expect(decodeFragmentPayload(nested)).toBeNull();
  });
});

describe("FragmentManager", () => {
  const identity = makeIdentity();

  test("reassembles in-order fragments", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 2 + 1, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;

    for (const f of frags) {
      manager.receive(senderID, f.payload, (p) => {
        reassembled = p;
      });
    }

    expect(reassembled).not.toBeNull();
    expect((reassembled! as Packet).type).toBe(PacketType.CHANNEL_MSG);
    expect((reassembled! as Packet).payload).toEqual(packet.payload);
  });

  test("reassembles out-of-order fragments", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;

    for (const f of [...frags].reverse()) {
      manager.receive(senderID, f.payload, (p) => {
        reassembled = p;
      });
    }

    expect(reassembled).not.toBeNull();
    expect((reassembled! as Packet).payload).toEqual(packet.payload);
  });

  test("duplicate fragments do not corrupt reassembly", () => {
    const packet = makeLargePacket(FRAG_DATA_SIZE + 1, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    const completed: Packet[] = [];
    const collect = (p: Packet): void => {
      completed.push(p);
    };

    manager.receive(senderID, frags[0].payload, collect);
    manager.receive(senderID, frags[0].payload, collect);
    manager.receive(senderID, frags[1].payload, collect);

    expect(completed).toHaveLength(1);
    expect(completed[0].payload).toEqual(packet.payload);
  });

  test("evictExpired removes stale assemblies", () => {
    jest.useFakeTimers();
    try {
      const manager = new FragmentManager();
      // Feed a partial assembly (one fragment of a two-fragment stream)
      const packet = makeLargePacket(FRAG_DATA_SIZE + 1, identity);
      const frags = fragmentPacket(packet, identity);
      manager.receive(frags[0].senderID, frags[0].payload, () => {});
      expect(manager.size).toBe(1);

      manager.evictExpired();
      expect(manager.size).toBe(1); // fresh, so kept

      // Idle past the 30-second timeout.
      jest.advanceTimersByTime(30_001);
      manager.evictExpired();
      expect(manager.size).toBe(0);
    } finally {
      jest.useRealTimers();
    }
  });

  test("reset clears all assemblies", () => {
    const manager = new FragmentManager();
    const packet = makeLargePacket(FRAG_DATA_SIZE + 1, identity);
    const frags = fragmentPacket(packet, identity);
    manager.receive(frags[0].senderID, frags[0].payload, () => {});
    expect(manager.size).toBe(1);
    manager.reset();
    expect(manager.size).toBe(0);
  });

  test("reports incremental progress as fragments arrive", () => {
    const identity2 = makeIdentity();
    // A FILE_TRANSFER packet large enough to span several fragments.
    const base = makeLargePacket(FRAG_DATA_SIZE * 4, identity2);
    const packet: Packet = { ...base, type: PacketType.FILE_TRANSFER };
    packet.signature = signPacket(packet, identity2.signingPrivKey);
    const frags = fragmentPacket(packet, identity2);
    expect(frags.length).toBeGreaterThan(1);

    const manager = new FragmentManager();
    const progress: {
      received: number;
      total: number;
      receivedBytes: number;
      originalType: number;
    }[] = [];
    for (const f of frags) {
      manager.receive(
        f.senderID,
        f.payload,
        () => {},
        (p) => progress.push(p),
      );
    }

    // One progress event per fragment, counts climbing to the full total.
    expect(progress).toHaveLength(frags.length);
    expect(progress[0].received).toBe(1);
    expect(progress[0].originalType).toBe(PacketType.FILE_TRANSFER);
    const last = progress[progress.length - 1];
    expect(last.received).toBe(last.total);
    expect(last.total).toBe(frags.length);
    // Bytes received only ever increase.
    for (let i = 1; i < progress.length; i++) {
      expect(progress[i].receivedBytes).toBeGreaterThan(
        progress[i - 1].receivedBytes,
      );
    }
  });

  // A stream cut for a narrow link carries far less per fragment than a full
  // frame, so an estimate from the full frame's 464 bytes runs several times
  // over: a sealed roster would read as a file. The first fragment states the
  // size the rest share.
  test("reports the chunk size the sender cut, whatever its link", () => {
    const sender = makeIdentity();
    const packet = makeLargePacket(4_000, sender);
    const raw = encodePacket(packet);
    const frags = fragmentPacket(packet, sender, raw, 182);
    const manager = new FragmentManager();
    const progress: { total: number; chunkBytes: number }[] = [];
    for (const f of frags) {
      manager.receive(
        f.senderID,
        f.payload,
        () => {},
        (p) => progress.push(p),
      );
    }
    expect(progress[0].chunkBytes).toBe(fragmentDataSize(182));
    const estimate = progress[0].total * progress[0].chunkBytes;
    expect(estimate).toBeGreaterThanOrEqual(raw.length);
    expect(estimate - raw.length).toBeLessThan(fragmentDataSize(182));
  });
});

describe("FragmentManager reassembly timeout", () => {
  const identity = makeIdentity();

  afterEach(() => {
    jest.useRealTimers();
  });

  test("survives a transfer that runs longer than the timeout", () => {
    // A photo-sized file over Bluetooth, paced 25 to 30 ms a fragment, runs past
    // 30 seconds. The timeout counts silence, not total duration: timing out on
    // duration would delete the half-built file mid-flight, and the remaining
    // fragments would start an assembly that can never complete, losing the
    // file with no error anywhere.
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const packet = makeLargePacket(FRAG_DATA_SIZE * 8, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;

    for (const f of frags) {
      // 10 seconds between fragments: slow, but never silent for 30.
      jest.advanceTimersByTime(10_000);
      manager.receive(senderID, f.payload, (p) => {
        reassembled = p;
      });
    }

    expect(reassembled).not.toBeNull();
  });

  test("drops a stream trickled out past 5 minutes", () => {
    // Never silent for 30 s, so only the cap on the whole ends it.
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const packet = makeLargePacket(FRAG_DATA_SIZE * 20, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;

    for (const f of frags) {
      jest.advanceTimersByTime(20_000);
      manager.receive(senderID, f.payload, (p) => {
        reassembled = p;
      });
    }

    expect(reassembled).toBeNull();
  });

  test("drops an assembly that goes silent", () => {
    // The case the timeout is actually for: the sender walked out of range
    // part way through, so the partial file must not sit in memory forever.
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const packet = makeLargePacket(FRAG_DATA_SIZE * 4, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;

    manager.receive(senderID, frags[0].payload, (p) => {
      reassembled = p;
    });
    jest.advanceTimersByTime(31_000);
    // The rest arrives after the gap: the stale half is gone, so this cannot
    // complete, and nothing is left holding its bytes.
    for (const f of frags.slice(1)) {
      manager.receive(senderID, f.payload, (p) => {
        reassembled = p;
      });
    }

    expect(reassembled).toBeNull();
  });

  test("continues() recognizes only a live stream, without starting one", () => {
    // The receive path admits a late fragment on this answer, so it must say
    // no to a stream it has never seen, and asking must not create one.
    jest.useFakeTimers();
    jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));

    const packet = makeLargePacket(FRAG_DATA_SIZE * 4, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;

    expect(manager.continues(senderID, frags[1].payload)).toBe(false);
    expect(manager.size).toBe(0);

    manager.receive(senderID, frags[0].payload, () => undefined);
    expect(manager.continues(senderID, frags[1].payload)).toBe(true);
    // Another sender claiming the same stream is not that stream.
    expect(manager.continues(new Uint8Array(8), frags[1].payload)).toBe(false);

    jest.advanceTimersByTime(31_000);
    expect(manager.continues(senderID, frags[1].payload)).toBe(false);
  });
});

// ---- Adversarial reassembly ----
//
// Fragments are unsigned and skip the deduplicator, so both halves of the
// assembly key (sender ID and stream ID) are attacker-choosable: anyone in
// radio range can emit a fragment addressed to a stream they do not own. What
// the buffer must guarantee is that doing so cannot corrupt or destroy an
// honest transfer in progress.
describe("a spoofed fragment cannot damage somebody else's transfer", () => {
  // Craft a fragment payload by hand rather than through fragmentPacket, so a
  // test can state header fields no honest sender would ever emit. Layout is
  // the 13-byte fragment header: stream 8, index 2, total 2, inner type 1.
  function spoofFragment(
    streamID: Uint8Array,
    index: number,
    total: number,
    originalType: number,
    data: Uint8Array,
  ): Uint8Array {
    const out = new Uint8Array(13 + data.length);
    out.set(streamID.slice(0, 8), 0);
    new DataView(out.buffer).setUint16(8, index, false);
    new DataView(out.buffer).setUint16(10, total, false);
    out[12] = originalType;
    out.set(data, 13);
    return out;
  }

  const streamIDOf = (payload: Uint8Array): Uint8Array => payload.slice(0, 8);

  test("a smaller declared total cannot truncate an in-flight assembly", () => {
    // The attack: a stream holding indices 0-2 of ten receives one injected
    // fragment claiming total = 3. If completion read the arriving header
    // instead of the pinned one, the buffer would declare the message complete
    // and hand a third of a file to the receive path as though it were whole.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 10, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    const stream = streamIDOf(frags[0].payload);

    let reassembled: Packet | null = null;
    const deliver = (payload: Uint8Array): void => {
      manager.receive(senderID, payload, (p) => {
        reassembled = p;
      });
    };

    for (const f of frags.slice(0, 3)) deliver(f.payload);
    deliver(
      spoofFragment(stream, 2, 3, PacketType.CHANNEL_MSG, new Uint8Array(8)),
    );

    // Nothing was handed up early.
    expect(reassembled).toBeNull();

    // And the honest transfer still finishes intact: the injected fragment did
    // not overwrite index 2 either, so the payload is the original one.
    for (const f of frags.slice(3)) deliver(f.payload);
    expect(reassembled).not.toBeNull();
    expect(reassembled!.payload).toEqual(packet.payload);
  });

  test("an oversized fragment does not destroy the assembly it targets", () => {
    // A fragment is capped at a frame on the wire, but the outer packet may
    // be compressed and the decoder inflates up to the sender-declared size, so
    // one small packet can present a huge `data`. Deleting the whole assembly
    // over it would be a remote kill switch for any transfer whose stream ID is
    // observable on the air, with no error at either end.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 4, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    const stream = streamIDOf(frags[0].payload);

    let reassembled: Packet | null = null;
    const deliver = (payload: Uint8Array): void => {
      manager.receive(senderID, payload, (p) => {
        reassembled = p;
      });
    };

    deliver(frags[0].payload);
    deliver(
      spoofFragment(
        stream,
        1,
        frags.length,
        PacketType.CHANNEL_MSG,
        new Uint8Array(MAX_FRAMED_FILE_BYTES + 1),
      ),
    );

    // The rest of the honest transfer arrives and still completes.
    for (const f of frags.slice(1)) deliver(f.payload);
    expect(reassembled).not.toBeNull();
    expect(reassembled!.payload).toEqual(packet.payload);
  });

  test("an oversized first fragment cannot evict a stream from a full table", () => {
    // Starting an assembly evicts the oldest slot to make room. A fragment that
    // can never be stored must therefore be refused before the table is
    // touched, or rejecting it is still one packet that costs a stranger their
    // transfer.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;

    // The victim's stream goes in first, so it is the oldest slot.
    let reassembled: Packet | null = null;
    const deliver = (from: Uint8Array, payload: Uint8Array): void => {
      manager.receive(from, payload, (p) => {
        reassembled = p;
      });
    };
    deliver(senderID, frags[0].payload);

    // Fill the rest of the table with other senders' streams.
    for (let i = 1; i < 128; i++) {
      const other = new Uint8Array(8);
      other[0] = i & 0xff;
      other[1] = (i >> 8) & 0xff;
      deliver(
        other,
        spoofFragment(other, 0, 4, PacketType.CHANNEL_MSG, new Uint8Array(64)),
      );
    }
    expect(manager.size).toBe(128);

    // Now the unstorable fragment, from a sender with no slot of its own.
    const attacker = new Uint8Array(8).fill(0xee);
    deliver(
      attacker,
      spoofFragment(
        attacker,
        0,
        2,
        PacketType.CHANNEL_MSG,
        new Uint8Array(MAX_FRAMED_FILE_BYTES + 1),
      ),
    );

    // Nothing was admitted, and the victim's stream still completes.
    expect(manager.size).toBe(128);
    for (const f of frags.slice(1)) deliver(senderID, f.payload);
    expect(reassembled).not.toBeNull();
    expect(reassembled!.payload).toEqual(packet.payload);
  });

  test("fresh junk streams evict each other, not a transfer still arriving", () => {
    // Anyone in range can open a slot with one tiny final fragment. Evicting
    // the slot started first would let 128 of them cancel every transfer in
    // progress. A live stream refreshes far faster than that, so evicting the
    // slot idle longest takes junk first.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;
    const deliver = (from: Uint8Array, payload: Uint8Array): void => {
      manager.receive(from, payload, (p) => {
        reassembled = p;
      });
    };
    const junk = (i: number): void => {
      const other = new Uint8Array(8);
      other[0] = i & 0xff;
      other[1] = (i >> 8) & 0xff;
      deliver(
        other,
        spoofFragment(other, 1, 2, PacketType.CHANNEL_MSG, new Uint8Array(1)),
      );
    };

    deliver(senderID, frags[0].payload);
    for (let i = 1; i < 128; i++) junk(i);
    expect(manager.size).toBe(128);
    deliver(senderID, frags[1].payload);
    junk(128);

    expect(manager.size).toBe(128);
    for (const f of frags.slice(2)) deliver(senderID, f.payload);
    expect(reassembled).not.toBeNull();
    expect(reassembled!.payload).toEqual(packet.payload);
  });

  test("past the overall byte budget new bytes are refused, nothing evicted", () => {
    // Each slot is capped by its type, but 128 of them topped up inside the
    // idle timeout would still hold over a hundred MiB. Reaching the budget
    // refuses, since freeing room by dropping a stream would be an eviction
    // primitive again.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    let reassembled: Packet | null = null;
    const progress = jest.fn();
    const deliver = (from: Uint8Array, payload: Uint8Array): void => {
      manager.receive(
        from,
        payload,
        (p) => {
          reassembled = p;
        },
        progress,
      );
    };
    const mebibyteStream = (i: number): void => {
      const other = new Uint8Array(8).fill(0x40 + i);
      deliver(
        other,
        spoofFragment(
          other,
          0,
          4,
          PacketType.FILE_TRANSFER,
          new Uint8Array(1024 * 1024),
        ),
      );
    };

    deliver(senderID, frags[0].payload);
    for (let i = 0; i < 7; i++) mebibyteStream(i);
    expect(manager.size).toBe(8);
    progress.mockClear();

    mebibyteStream(7);
    expect(progress).not.toHaveBeenCalled();
    expect(manager.size).toBe(8);

    // The room left is still there for the transfer already under way.
    for (const f of frags.slice(1)) deliver(senderID, f.payload);
    expect(reassembled).not.toBeNull();
    expect(reassembled!.payload).toEqual(packet.payload);
  });

  // A stream is sized by the type its fragments claim, so one labeled as an
  // announce cannot buffer a file's worth of memory.
  test("a stream cannot buffer past the frame its claimed type allows", () => {
    const manager = new FragmentManager();
    const progress = jest.fn();
    manager.receive(
      new Uint8Array(8),
      spoofFragment(
        new Uint8Array(8),
        0,
        2,
        PacketType.ANNOUNCE,
        new Uint8Array(8 * 1024),
      ),
      () => undefined,
      progress,
    );
    expect(progress).not.toHaveBeenCalled();
  });

  test.each([
    [PacketType.CHANNEL_MSG, true],
    [PacketType.FILE_TRANSFER, false],
  ])(
    "a reassembled packet must be the type it was claimed as (%i)",
    (claimed, delivered) => {
      const bytes = encodePacket(makeLargePacket(600, makeIdentity()));
      const half = Math.ceil(bytes.length / 2);
      const stream = new Uint8Array(8).fill(7);
      const manager = new FragmentManager();
      const onComplete = jest.fn();
      [bytes.slice(0, half), bytes.slice(half)].forEach((data, i) => {
        manager.receive(
          new Uint8Array(8),
          spoofFragment(stream, i, 2, claimed, data),
          onComplete,
        );
      });
      expect(onComplete).toHaveBeenCalledTimes(delivered ? 1 : 0);
    },
  );

  test("progress reports the pinned type, not a later fragment's claim", () => {
    // The progress callback drives the incoming-file card. Reading the type off
    // each arriving fragment would let an injected packet relabel a photo as a
    // voice note mid-transfer.
    const identity = makeIdentity();
    const packet = makeLargePacket(FRAG_DATA_SIZE * 3, identity);
    const frags = fragmentPacket(packet, identity);
    const manager = new FragmentManager();
    const senderID = frags[0].senderID;
    const stream = streamIDOf(frags[0].payload);
    const seen: number[] = [];
    const completed: Packet[] = [];

    const deliver = (payload: Uint8Array): void => {
      manager.receive(
        senderID,
        payload,
        (p) => completed.push(p),
        (info) => seen.push(info.originalType),
      );
    };

    deliver(frags[0].payload);
    // Long enough to pass the size floor, so only the type check can refuse it.
    deliver(
      spoofFragment(
        stream,
        1,
        frags.length,
        PacketType.VOICE_FRAME,
        new Uint8Array(FRAG_DATA_SIZE),
      ),
    );
    for (const frag of frags.slice(1)) deliver(frag.payload);

    // The mismatched fragment was refused outright, so only the honest ones
    // reported progress, all under the pinned type, and the message is whole.
    expect(seen).toEqual(frags.map(() => PacketType.CHANNEL_MSG));
    expect(completed).toHaveLength(1);
    expect(completed[0].payload).toEqual(packet.payload);
  });
});

// What a finished stream reports about how it arrived, which the receive path
// reads to judge a rebuilt packet's freshness and sync-reply status.
describe("FragmentManager completion info", () => {
  test("completion names the one link a stream came over, and when it began", () => {
    // The receive path decides whether an old packet inside fresh fragments
    // is a sync reply by asking about the link it arrived on, so a stream
    // stitched together from two links must name neither.
    jest.useFakeTimers();
    try {
      jest.setSystemTime(50_000);
      const identity = makeIdentity();
      const packet = makeLargePacket(FRAG_DATA_SIZE * 2, identity);

      const single = new FragmentManager();
      const infos: AssemblyInfo[] = [];
      fragmentPacket(packet, identity).forEach((f, i) => {
        jest.setSystemTime(50_000 + i * 1_000);
        single.receive(
          f.senderID,
          f.payload,
          (_p, info) => infos.push(info),
          undefined,
          "link:a",
        );
      });
      expect(infos).toEqual([
        { startedAt: 50_000, origin: "link:a", allRSR: false },
      ]);

      const mixed = new FragmentManager();
      const mixedInfos: { origin: string | null }[] = [];
      fragmentPacket(packet, identity).forEach((f, i) => {
        mixed.receive(
          f.senderID,
          f.payload,
          (_p, info) => mixedInfos.push(info),
          undefined,
          i === 0 ? "link:a" : "link:b",
        );
      });
      expect(mixedInfos).toHaveLength(1);
      expect(mixedInfos[0].origin).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });

  // bitchat holds a reassembled sync reply to IS_RSR on every
  // fragment, so one unflagged fragment is enough to say no.
  test("completion reports whether every fragment carried IS_RSR", () => {
    const identity = makeIdentity();
    const reply = makeLargePacket(FRAG_DATA_SIZE * 2, identity);
    reply.ttl = 0;
    reply.isRSR = true;
    const frags = fragmentPacket(reply, identity);

    const flagged: AssemblyInfo[] = [];
    const all = new FragmentManager();
    for (const f of frags) {
      all.receive(
        f.senderID,
        f.payload,
        (_p, i) => flagged.push(i),
        undefined,
        "l",
        true,
      );
    }
    expect(flagged.map((i) => i.allRSR)).toEqual([true]);

    const mixed: AssemblyInfo[] = [];
    const one = new FragmentManager();
    frags.forEach((f, i) => {
      one.receive(
        f.senderID,
        f.payload,
        (_p, info) => mixed.push(info),
        undefined,
        "l",
        i !== 1,
      );
    });
    expect(mixed.map((i) => i.allRSR)).toEqual([false]);
  });

  // Relays spend the fragments' TTL and never the inner packet's, so a packet
  // rebuilt from relayed fragments must not read as fresh from its author.
  test("completion carries the least TTL the fragments arrived with", () => {
    const identity = makeIdentity();
    const frags = fragmentPacket(
      makeLargePacket(FRAG_DATA_SIZE * 2, identity),
      identity,
    );
    const ttls = (arrived: (i: number) => number): number[] => {
      const out: number[] = [];
      const manager = new FragmentManager();
      frags.forEach((f, i) => {
        manager.receive(
          f.senderID,
          f.payload,
          (p) => out.push(p.ttl),
          undefined,
          "l",
          false,
          arrived(i),
        );
      });
      return out;
    };
    expect(ttls(() => 7)).toEqual([7]);
    expect(ttls((i) => (i === 1 ? 5 : 6))).toEqual([5]);
  });
});
