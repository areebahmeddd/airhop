// Wire-format tests for the bitchat-compatible binary codec. These lock in
// byte-level behavior that must match bitchat-ios and bitchat-android: v1 + v2
// headers, PKCS#7 padding, raw-DEFLATE compression, and signing over the padded
// encoding.
import { ed25519 } from "@noble/curves/ed25519.js";
import { deflateRaw } from "pako";
import { optimalBlockSize, pad, signingBlockSize } from "../message-padding";
import {
  BROADCAST_ID,
  computePacketId,
  decodePacket,
  encodePacket,
  Flags,
  isBroadcast,
  isForMe,
  PacketType,
  padsBLEFrame,
  signPacket,
  verifyPacket,
  type Packet,
} from "../packet-codec";
import { compress } from "../packet-compression";

function makePacket(overrides: Partial<Packet> = {}): Packet {
  return {
    type: PacketType.ANNOUNCE,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: new Uint8Array([0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88]),
    recipientID: new Uint8Array(8),
    timestamp: 1_700_000_000_000, // milliseconds, per bitchat
    signature: new Uint8Array(64),
    payload: new TextEncoder().encode("hello"),
    ...overrides,
  };
}

describe("packet-codec", () => {
  describe("encode/decode round-trip", () => {
    it("round-trips a broadcast packet, preserving every field", () => {
      const p = makePacket();
      const decoded = decodePacket(encodePacket(p));
      expect(decoded).not.toBeNull();
      expect(decoded!.type).toBe(PacketType.ANNOUNCE);
      expect(decoded!.ttl).toBe(7);
      expect(Array.from(decoded!.senderID)).toEqual(Array.from(p.senderID));
      expect(Array.from(decoded!.recipientID)).toEqual(
        Array.from(BROADCAST_ID),
      );
      expect(decoded!.timestamp).toBe(1_700_000_000_000);
      expect(new TextDecoder().decode(decoded!.payload)).toBe("hello");
    });

    it("round-trips a unicast packet with a recipient", () => {
      const p = makePacket({
        flags: Flags.SIGNED | Flags.HAS_RECIPIENT,
        recipientID: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]),
      });
      const decoded = decodePacket(encodePacket(p));
      expect(Array.from(decoded!.recipientID)).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8,
      ]);
      expect(isBroadcast(decoded!)).toBe(false);
    });

    it("round-trips a v1 packet (bitchat's broadcast header)", () => {
      const p = makePacket({ version: 1 });
      const encoded = encodePacket(p);
      expect(encoded[0]).toBe(1);
      const decoded = decodePacket(encoded);
      expect(decoded!.version).toBe(1);
      expect(new TextDecoder().decode(decoded!.payload)).toBe("hello");
    });

    it("pads a Noise frame to a PKCS#7 block size", () => {
      // Noise ciphertext length is the message length, so it is padded on the
      // wire. A tiny frame (16+8+4 = 28 bytes) goes up to the 256 block.
      const encoded = encodePacket(
        makePacket({
          type: PacketType.NOISE_ENCRYPTED,
          payload: new Uint8Array([0xde, 0xad, 0xbe, 0xef]),
          flags: 0,
        }),
      );
      expect(encoded.length).toBe(256);
      // Payload still sits right after header(16) + senderID(8).
      expect(Array.from(encoded.slice(24, 28))).toEqual([
        0xde, 0xad, 0xbe, 0xef,
      ]);
      expect(Array.from(decodePacket(encoded)!.payload)).toEqual([
        0xde, 0xad, 0xbe, 0xef,
      ]);
    });

    it("does not pad a public frame", () => {
      // A public message's length reveals nothing its content does not, so
      // padding it would buy nothing and cost 228 bytes of airtime.
      const encoded = encodePacket(
        makePacket({
          type: PacketType.CHANNEL_MSG,
          payload: new Uint8Array([0xde, 0xad, 0xbe, 0xef]),
          flags: 0,
        }),
      );
      expect(encoded.length).toBe(28);
      expect(Array.from(decodePacket(encoded)!.payload)).toEqual([
        0xde, 0xad, 0xbe, 0xef,
      ]);
    });

    it("a large u64 (ms) timestamp survives the round-trip", () => {
      const ts = 4_102_444_800_000; // year 2100 in ms, > 2^32
      expect(
        decodePacket(encodePacket(makePacket({ timestamp: ts })))!.timestamp,
      ).toBe(ts);
    });

    it("returns null for a too-short buffer", () => {
      expect(decodePacket(new Uint8Array(15))).toBeNull();
    });

    it("returns null for an unsupported version", () => {
      const buf = new Uint8Array(96);
      buf[0] = 3;
      expect(decodePacket(buf)).toBeNull();
    });
  });

  describe("compression (raw DEFLATE, bitchat-compatible)", () => {
    it("compresses a large low-entropy payload and restores it exactly", () => {
      // 500 bytes of repetitive text: >100 threshold, low unique-byte ratio.
      const original = new TextEncoder().encode("ab".repeat(250));
      const p = makePacket({ payload: original, flags: Flags.SIGNED });
      const encoded = encodePacket(p);
      // COMPRESSED flag is derived by the encoder and set on the wire.
      expect((encoded[11] & Flags.COMPRESSED) !== 0).toBe(true);
      const decoded = decodePacket(encoded);
      expect(Array.from(decoded!.payload)).toEqual(Array.from(original));
    });

    it("does NOT compress a small payload", () => {
      const encoded = encodePacket(
        makePacket({ payload: new Uint8Array([1, 2, 3]), flags: 0 }),
      );
      expect((encoded[11] & Flags.COMPRESSED) !== 0).toBe(false);
    });

    it("does NOT compress high-entropy data", () => {
      // Coprime step covers all 256 byte values -> unique ratio ~1.0.
      const big = new Uint8Array(300);
      for (let i = 0; i < big.length; i++) big[i] = (i * 167 + 13) & 0xff;
      const encoded = encodePacket(makePacket({ payload: big, flags: 0 }));
      expect((encoded[11] & Flags.COMPRESSED) !== 0).toBe(false);
    });

    // bitchat-ios refuses a file or Noise frame expanding past 32:1, so a
    // repetitive file compressed further would never arrive there.
    it("leaves a file uncompressed past 32:1, and compresses it below", () => {
      const flat = new Uint8Array(8 * 1024);
      const isCompressed = (type: PacketType, payload: Uint8Array): boolean =>
        (encodePacket(makePacket({ type, payload, flags: 0 }))[11] &
          Flags.COMPRESSED) !==
        0;
      expect(isCompressed(PacketType.CHANNEL_MSG, flat)).toBe(true);
      expect(isCompressed(PacketType.FILE_TRANSFER, flat)).toBe(false);
      expect(isCompressed(PacketType.NOISE_ENCRYPTED, flat)).toBe(false);

      const text = new TextEncoder().encode(
        "the mesh is up near the north gate, relay running all evening. ".repeat(
          4,
        ),
      );
      expect(isCompressed(PacketType.FILE_TRANSFER, text)).toBe(true);
      const decoded = decodePacket(
        encodePacket(
          makePacket({ type: PacketType.FILE_TRANSFER, payload: flat }),
        ),
      );
      expect(decoded!.payload).toEqual(flat);
    });

    it("refuses a file frame that declares more than 32:1", () => {
      const encoded = encodePacket(
        makePacket({
          type: PacketType.CHANNEL_MSG,
          payload: new Uint8Array(8 * 1024),
          flags: 0,
        }),
      );
      expect((encoded[11] & Flags.COMPRESSED) !== 0).toBe(true);
      expect(decodePacket(encoded)).not.toBeNull();
      // Byte 1 is the type, outside the compressed payload.
      const asFile = encoded.slice();
      asFile[1] = PacketType.FILE_TRANSFER;
      expect(decodePacket(asFile)).toBeNull();
    });
  });

  describe("signing and verification", () => {
    it("sign + verify round-trip succeeds (uncompressed)", () => {
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const p = makePacket();
      p.signature = signPacket(p, priv);
      expect(verifyPacket(p, pub)).toBe(true);
    });

    it("sign + verify round-trip succeeds through a compressed payload", () => {
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const p = makePacket({
        payload: new TextEncoder().encode("xy".repeat(200)),
      });
      p.signature = signPacket(p, priv);
      // Re-decode the wire packet and verify, mirroring the receive path.
      const decoded = decodePacket(encodePacket(p))!;
      decoded.signature = p.signature;
      expect(verifyPacket(decoded, pub)).toBe(true);
    });

    it("fails after modifying the payload", () => {
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const p = makePacket();
      p.signature = signPacket(p, priv);
      const tampered = { ...p, payload: new TextEncoder().encode("hellp") };
      expect(verifyPacket(tampered, pub)).toBe(false);
    });

    it("stays valid after being tagged as a solicited sync response (isRSR)", () => {
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const p = makePacket();
      p.signature = signPacket(p, priv);
      expect(verifyPacket({ ...p, isRSR: true }, pub)).toBe(true);
    });

    it("fails for the wrong public key", () => {
      const priv = ed25519.utils.randomSecretKey();
      const wrong = ed25519.getPublicKey(ed25519.utils.randomSecretKey());
      const p = makePacket();
      p.signature = signPacket(p, priv);
      expect(verifyPacket(p, wrong)).toBe(false);
    });

    it("fails when the SIGNED flag is not set", () => {
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const p = makePacket({ flags: 0 });
      p.signature = signPacket(p, priv);
      expect(verifyPacket(p, pub)).toBe(false);
    });
  });

  // The wire pads to the next multiple of 256, as bitchat-ios does; the signing
  // preimage keeps the power-of-two blocks with 16 bytes of headroom. The two
  // disagree at exactly the sizes below, which is where swapping them would
  // show.
  describe("wire padding versus the signing preimage", () => {
    const RECIPIENT = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    // v2 header 16, sender 8, recipient 8.
    const OVERHEAD = 32;

    // An unsigned directed Noise frame of exactly `size` bytes unpadded. The
    // coprime step keeps every byte value distinct, so nothing compresses.
    function noiseFrame(size: number, type = PacketType.NOISE_ENCRYPTED) {
      const payload = new Uint8Array(size - OVERHEAD);
      for (let i = 0; i < payload.length; i++) {
        payload[i] = (i * 167 + 13) & 0xff;
      }
      return makePacket({ type, payload, flags: 0, recipientID: RECIPIENT });
    }

    it.each([
      // [unpadded, on the wire]
      [100, 256],
      [240, 256],
      [241, 256],
      [255, 256],
      [256, 256],
      [257, 512],
      [497, 512],
      [512, 512],
      [513, 768],
      [767, 768],
      [800, 1024],
      [1009, 1024],
      [1100, 1280],
      [1300, 1536],
      [1600, 1792],
      [1800, 2048],
      [2040, 2048],
      [2048, 2048],
      [2100, 2100],
    ])("pads a %i-byte Noise frame to %i on the wire", (size, wire) => {
      const p = noiseFrame(size);
      expect(encodePacket(p, false)).toHaveLength(size);
      const encoded = encodePacket(p);
      expect(encoded).toHaveLength(wire);
      expect(Array.from(decodePacket(encoded)!.payload)).toEqual(
        Array.from(p.payload),
      );
    });

    it("pads exactly the Noise and private-channel types on the wire", () => {
      const padded = new Set<number>([
        PacketType.NOISE_HANDSHAKE,
        PacketType.NOISE_ENCRYPTED,
        PacketType.CHANNEL_ENC,
      ]);
      for (let type = 0; type <= 0xff; type++) {
        expect(padsBLEFrame(type as PacketType)).toBe(padded.has(type));
      }
      expect(
        encodePacket(noiseFrame(300, PacketType.NOISE_HANDSHAKE)),
      ).toHaveLength(512);
      expect(
        encodePacket(noiseFrame(300, PacketType.CHANNEL_MSG)),
      ).toHaveLength(300);
    });

    // Each size is unsigned-encoding length: 241 to 255, 497 to 767, 1009 to
    // 1791 and 2033 to 2047 are where the wire block and the signing block
    // differ.
    it.each([100, 241, 255, 300, 497, 600, 800, 1009, 1100, 1800, 2040])(
      "signs a %i-byte unsigned encoding over the signing-rule preimage",
      (size) => {
        const priv = ed25519.utils.randomSecretKey();
        const pub = ed25519.getPublicKey(priv);
        const p = { ...noiseFrame(size), flags: Flags.SIGNED };
        const unsigned = encodePacket({ ...p, flags: 0, ttl: 0 }, false);
        expect(unsigned).toHaveLength(size);
        const preimage = pad(unsigned, signingBlockSize(size));

        p.signature = signPacket(p, priv);
        expect(ed25519.verify(p.signature, preimage, pub)).toBe(true);
        expect(verifyPacket(p, pub)).toBe(true);

        // Two bitchat-ios releases signed the wire-padded encoding instead,
        // which Airhop does not accept (no workaround for that upstream bug).
        const wirePadded = pad(unsigned, optimalBlockSize(size));
        if (wirePadded.length !== preimage.length) {
          const other = ed25519.sign(wirePadded, priv);
          expect(verifyPacket({ ...p, signature: other }, pub)).toBe(false);
        }
      },
    );

    it("decodes a frame padded by either block rule, or by any PKCS#7 tail", () => {
      const p = noiseFrame(300);
      const bare = encodePacket(p, false);
      for (const target of [
        optimalBlockSize(300),
        signingBlockSize(300),
        301,
        555,
      ]) {
        const decoded = decodePacket(pad(bare, target));
        expect(Array.from(decoded!.payload)).toEqual(Array.from(p.payload));
      }
    });
  });

  // bitchat signs and verifies over the RE-ENCODED packet, so a re-encode has
  // to reproduce the originator's exact bytes. DEFLATE output is not canonical
  // and the three implementations use three different encoders (Apple's
  // compression_encode_buffer on iOS, zlib on Android, pako here), so a
  // re-encode must reuse the payload as received rather than compressing again.
  //
  // These tests stand in for a foreign encoder using pako's pre-2.2 hash: it
  // emits a VALID but different DEFLATE stream for the same input, which is
  // exactly the shape of the cross-implementation difference.
  describe("foreign-encoder compatibility", () => {
    const LEGACY_ENCODER: NonNullable<Parameters<typeof deflateRaw>[1]> = {
      level: 6,
      legacyHash: true,
    };

    // Verified to encode differently under the two hashes.
    const TEXT =
      "the mesh is up near the north gate. relay running all evening if anyone needs a bridge out to the wider network tonight. ".repeat(
        3,
      );

    const SENDER = new Uint8Array([
      0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88,
    ]);
    const TIMESTAMP = 1_700_000_000_000;

    // Assemble the v2 frame by hand (broadcast, compressed, no route) instead of
    // going through encodePacket. Building the fixture with our own encoder
    // would be circular: it would re-compress and the frame would stop being
    // foreign, so the tests would pass even without the wire-form reuse.
    // `blockSize` separates the two senses of padding that the protocol keeps
    // apart. The SIGNING PREIMAGE is padded for every type on every
    // implementation, by the signing rule, so a preimage is always built with
    // signingBlockSize. The wire frame follows the per-type policy, and
    // ANNOUNCE, which this fixture builds, is one of the types bitchat does not
    // pad. Getting these the same way round is the whole point of the fixture.
    function buildFrame(
      ttl: number,
      compressedPayload: Uint8Array,
      originalSize: number,
      signature: Uint8Array | null,
      blockSize?: (size: number) => number,
    ): Uint8Array {
      const isSigned = signature !== null;
      const payloadDataSize = compressedPayload.length + 4; // + originalSize field
      const size = 16 + 8 + payloadDataSize + (isSigned ? 64 : 0); // header + senderID
      const buf = new Uint8Array(size);
      const view = new DataView(buf.buffer);
      let off = 0;
      buf[off++] = 2; // version
      buf[off++] = PacketType.ANNOUNCE;
      buf[off++] = ttl;
      view.setUint32(off, Math.floor(TIMESTAMP / 0x100000000), false);
      view.setUint32(off + 4, TIMESTAMP >>> 0, false);
      off += 8;
      buf[off++] = Flags.COMPRESSED | (isSigned ? Flags.SIGNED : 0);
      view.setUint32(off, payloadDataSize, false);
      off += 4;
      buf.set(SENDER, off);
      off += 8;
      view.setUint32(off, originalSize, false);
      off += 4;
      buf.set(compressedPayload, off);
      off += compressedPayload.length;
      if (signature !== null) buf.set(signature, off);
      return blockSize ? pad(buf, blockSize(buf.length)) : buf;
    }

    // A frame exactly as another implementation would have put it on the wire:
    // signed over its own encoding, compressed by an encoder that is not ours.
    function foreignFrame(ttl = 7) {
      const payload = new TextEncoder().encode(TEXT);
      const foreignBytes = deflateRaw(payload, LEGACY_ENCODER);
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      // Signing preimage: same frame with ttl=0 and no signature (bitchat
      // toBinaryDataForSigning), always padded whatever the wire form is.
      const preimage = buildFrame(
        0,
        foreignBytes,
        payload.length,
        null,
        signingBlockSize,
      );
      const signature = ed25519.sign(preimage, priv);
      const frame = buildFrame(ttl, foreignBytes, payload.length, signature);
      return { frame, payload, foreignBytes, pub };
    }

    it("the fixture really differs from our own encoder", () => {
      const { payload, foreignBytes } = foreignFrame();
      const ours = compress(payload);
      expect(ours).not.toBeNull();
      // Both are valid DEFLATE for the same input, but not the same bytes.
      expect(Array.from(foreignBytes)).not.toEqual(Array.from(ours!));
    });

    it("decodes a foreign frame, preserving its wire payload", () => {
      const { frame, payload, foreignBytes } = foreignFrame();
      const decoded = decodePacket(frame)!;
      expect(decoded).not.toBeNull();
      expect(Array.from(decoded.payload)).toEqual(Array.from(payload));
      expect(decoded.wirePayload!.compressed).toBe(true);
      expect(Array.from(decoded.wirePayload!.bytes)).toEqual(
        Array.from(foreignBytes),
      );
    });

    it("verifies a signed packet compressed by another implementation", () => {
      const { frame, pub } = foreignFrame();
      const decoded = decodePacket(frame)!;
      // Verifies because the signing blob was rebuilt from the originator's
      // bytes rather than re-compressed with our encoder.
      expect(verifyPacket(decoded, pub)).toBe(true);
    });

    it("re-encoding a decoded foreign frame is byte-identical", () => {
      const { frame } = foreignFrame();
      const decoded = decodePacket(frame)!;
      expect(Array.from(encodePacket(decoded))).toEqual(Array.from(frame));
    });

    // Decoder tolerance is not optional. bitchat's own padding notes leave
    // "does the other platform's decoder tolerate trailing bytes" as an open
    // question, and an implementation that pads a type we do not must still be
    // readable here, or a peer upgrading its padding policy silently becomes
    // unreachable rather than noisily incompatible.
    it("decodes and verifies a foreign frame that WAS padded", () => {
      const payload = new TextEncoder().encode(TEXT);
      const foreignBytes = deflateRaw(payload, LEGACY_ENCODER);
      const priv = ed25519.utils.randomSecretKey();
      const pub = ed25519.getPublicKey(priv);
      const preimage = buildFrame(
        0,
        foreignBytes,
        payload.length,
        null,
        signingBlockSize,
      );
      const signature = ed25519.sign(preimage, priv);
      const padded = buildFrame(
        7,
        foreignBytes,
        payload.length,
        signature,
        optimalBlockSize,
      );

      const decoded = decodePacket(padded)!;
      expect(decoded).not.toBeNull();
      expect(Array.from(decoded.payload)).toEqual(Array.from(payload));
      expect(verifyPacket(decoded, pub)).toBe(true);
      // We relay it on in OUR wire form (unpadded for this type) and it still
      // verifies for every node downstream, because the signature covers the
      // padded preimage rather than the frame as transmitted.
      const relayed = decodePacket(encodePacket({ ...decoded, ttl: 6 }))!;
      expect(verifyPacket(relayed, pub)).toBe(true);
    });

    it("relaying preserves the originator's compressed bytes and signature", () => {
      const { frame, foreignBytes, pub } = foreignFrame(7);

      // Relay exactly as flood-router does: decrement TTL and re-encode. The
      // originator's payload bytes must survive the hop, or every node
      // downstream would reject a legitimate packet.
      const received = decodePacket(frame)!;
      const relayed = decodePacket(
        encodePacket({ ...received, ttl: received.ttl - 1 }),
      )!;

      expect(relayed.ttl).toBe(6);
      expect(Array.from(relayed.wirePayload!.bytes)).toEqual(
        Array.from(foreignBytes),
      );
      expect(verifyPacket(relayed, pub)).toBe(true);
    });

    it("rejects a same-length payload swap on a compressed packet", () => {
      const { frame, pub } = foreignFrame();
      const decoded = decodePacket(frame)!;

      // Same length, so a length-based staleness check would let the wire form
      // through and sign the pre-swap bytes. The payload binding must catch it.
      const swapped = Uint8Array.from(decoded.payload);
      swapped[0] ^= 0xff;
      expect(swapped.length).toBe(decoded.payload.length);
      expect(verifyPacket({ ...decoded, payload: swapped }, pub)).toBe(false);
    });

    it("still compresses with our own encoder for locally built packets", () => {
      const payload = new TextEncoder().encode(TEXT);
      const wire = encodePacket(makePacket({ payload }));
      const decoded = decodePacket(wire)!;
      expect(decoded.wirePayload!.compressed).toBe(true);
      expect(Array.from(decoded.wirePayload!.bytes)).toEqual(
        Array.from(compress(payload)!),
      );
    });
  });

  describe("broadcast and unicast helpers", () => {
    it("isBroadcast is true for an all-zero recipient", () => {
      expect(isBroadcast(makePacket())).toBe(true);
    });

    // The two broadcast sentinels in use on the wire. bitchat-ios omits the
    // recipient field; bitchat-android writes eight 0xFF bytes with
    // HAS_RECIPIENT set. Both mean "everyone", and both must survive a decode.
    it("isBroadcast accepts a decoded packet with the field omitted", () => {
      const decoded = decodePacket(encodePacket(makePacket()));
      expect(decoded).not.toBeNull();
      expect(decoded!.flags & Flags.HAS_RECIPIENT).toBe(0);
      expect(isBroadcast(decoded!)).toBe(true);
    });

    it("isBroadcast accepts the all-0xFF recipient sentinel", () => {
      const packet = makePacket({ recipientID: new Uint8Array(8).fill(0xff) });
      const decoded = decodePacket(encodePacket(packet));
      expect(decoded).not.toBeNull();
      expect(decoded!.flags & Flags.HAS_RECIPIENT).toBe(Flags.HAS_RECIPIENT);
      expect(decoded!.recipientID).toEqual(new Uint8Array(8).fill(0xff));
      expect(isBroadcast(decoded!)).toBe(true);
    });

    // A partial run of 0xFF is a peer id, not the sentinel. Accepting it would
    // hand every packet addressed to 0xFF..00 to every listener on the mesh.
    it("isBroadcast is false for a recipient that is only partly 0xFF", () => {
      const nearly = new Uint8Array(8).fill(0xff);
      nearly[7] = 0x00;
      const decoded = decodePacket(
        encodePacket(makePacket({ recipientID: nearly })),
      );
      expect(decoded).not.toBeNull();
      expect(isBroadcast(decoded!)).toBe(false);
    });

    it("isForMe matches a recipient id", () => {
      const myID = new Uint8Array([
        0xde, 0xad, 0xbe, 0xef, 0xca, 0xfe, 0xba, 0xbe,
      ]);
      expect(isForMe(makePacket({ recipientID: myID }), myID)).toBe(true);
      expect(
        isForMe(makePacket({ recipientID: new Uint8Array(8).fill(1) }), myID),
      ).toBe(false);
    });
  });

  describe("packet type constants (match bitchat MessageType)", () => {
    it("core types", () => {
      expect(PacketType.ANNOUNCE).toBe(0x01);
      expect(PacketType.CHANNEL_MSG).toBe(0x02);
      expect(PacketType.LEAVE).toBe(0x03);
      expect(PacketType.NOISE_HANDSHAKE).toBe(0x10);
      expect(PacketType.NOISE_ENCRYPTED).toBe(0x11);
      expect(PacketType.FRAGMENT).toBe(0x20);
      expect(PacketType.FILE_TRANSFER).toBe(0x22);
    });
  });

  describe("computePacketId", () => {
    it("is 16 bytes and deterministic", () => {
      const p = makePacket({ payload: new Uint8Array([1, 2, 3]) });
      expect(computePacketId(p)).toHaveLength(16);
      expect(computePacketId(p)).toEqual(computePacketId(p));
    });

    it("differs across type or payload", () => {
      const a = makePacket({
        type: PacketType.ANNOUNCE,
        payload: new Uint8Array([1]),
      });
      const b = makePacket({
        type: PacketType.CHANNEL_MSG,
        payload: new Uint8Array([1]),
      });
      expect(computePacketId(a)).not.toEqual(computePacketId(b));
      expect(computePacketId(a)).not.toEqual(
        computePacketId({ ...a, payload: new Uint8Array([2]) }),
      );
    });
  });

  describe("malformed frames decode to null rather than throwing", () => {
    // decodePacket is fed arbitrary bytes off the radio. mesh-service's ingress
    // guard catches a throw, but only to count it as a fault: the frame is lost
    // either way and a malformed packet reads as a bug in Airhop. Returning null
    // is the contract.
    it("a COMPRESSED frame whose length field runs off the end returns null", () => {
      // 24 bytes exactly: v2 header (16, payloadLength being a 4-byte BE field
      // at offset 12) + senderID (8), with COMPRESSED set and HAS_RECIPIENT
      // clear. That leaves the read offset sitting precisely at the end of the
      // buffer, and DataView.getUint32 throws RangeError past the end instead of
      // reading garbage. payloadLength must be >= 4 to reach the read, and small
      // enough to clear the payload cap, so it goes in the LOW byte.
      const raw = new Uint8Array(24);
      raw[0] = 2; // version
      raw[1] = PacketType.CHANNEL_MSG;
      raw[2] = 7; // ttl
      raw[11] = Flags.COMPRESSED; // flags
      raw[15] = 4; // payloadLength = 4, big-endian across 12..15
      // bytes 16..23 are the 8-byte senderID (zeros), ending the buffer.

      expect(() => decodePacket(raw)).not.toThrow();
      expect(decodePacket(raw)).toBeNull();
    });

    it("truncating a valid frame at every length never throws", () => {
      // The general form of the same contract, since one hand-built frame only
      // proves the one offset. Every prefix of a real packet is a frame the
      // radio could plausibly hand us after a dropped fragment.
      const full = encodePacket(
        makePacket({ payload: new Uint8Array([1, 2, 3, 4, 5]) }),
      );
      for (let n = 0; n < full.length; n++) {
        expect(() => decodePacket(full.slice(0, n))).not.toThrow();
      }
    });
  });
});

// Every accepted packet is held at its decoded size, so each type is capped at
// what its encoders can produce, compressed or not. See payload-limits.ts.
describe("per-type payload caps", () => {
  // Incompressible, so the encoder sends it as-is.
  function noise(size: number): Uint8Array {
    const out = new Uint8Array(size);
    for (let i = 0; i < size; i++) out[i] = (i * 167 + 13) & 0xff;
    return out;
  }

  it("refuses a message payload past its cap, compressed or not", () => {
    const tooBig = 128 * 1024 + 1;
    for (const payload of [noise(tooBig), new Uint8Array(tooBig)]) {
      const raw = encodePacket(
        makePacket({ type: PacketType.CHANNEL_MSG, payload }),
      );
      expect(decodePacket(raw)).toBeNull();
    }
  });

  it("still takes a message at its cap", () => {
    const raw = encodePacket(
      makePacket({ type: PacketType.CHANNEL_MSG, payload: noise(128 * 1024) }),
    );
    expect(decodePacket(raw)?.payload.length).toBe(128 * 1024);
  });

  it("still takes a whole file", () => {
    const raw = encodePacket(
      makePacket({
        type: PacketType.FILE_TRANSFER,
        payload: noise(1024 * 1024),
      }),
    );
    expect(decodePacket(raw)?.payload.length).toBe(1024 * 1024);
  });
});
