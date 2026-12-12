// Replays bitchat-ios's golden wire vectors
// (fixtures/wire-format-test-vectors.json) against Airhop's own codecs. This is
// the conformance fixture.
//
// The file is bitchat-ios's published wire vectors, copied byte for byte, which
// bitchat-ios replays against its own codecs. Never edit or regenerate it here:
// refresh it from upstream, then fix whatever stops passing.
//
// Every vector Airhop's API can express is asserted as bitchat-ios wrote it.
// Two are narrower by design: fragmentation is checked from the receiving side,
// since chunk size and fragment ID are a sender's choice Airhop's planner makes
// for itself, and the announce carrying direct neighbors (TLV 0x04) is
// decode-only, since Airhop never sends the list.
//
// bitchat-wire-vectors.test.ts replays an older bitchat-ios dump for the edge
// cases this file does not hold (decoder rejects, TLV corner cases,
// compression).

import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import type { Identity } from "../../../crypto/identity";
import { peerIDFromNoiseKey } from "../../../crypto/peer-id";
import {
  decodeAnnouncePayload,
  decodeCapabilities,
  encodeAnnouncePayload,
  encodeCapabilities,
} from "../../discovery/announce-manager";
import {
  decodeFragmentPayload,
  FragmentManager,
} from "../../routing/fragment-manager";
import { decodeFilePacket, encodeFilePacket } from "../file-packet";
import { optimalBlockSize, pad, signingBlockSize } from "../message-padding";
import {
  decodeNoisePayload,
  decodePrivateMessagePacket,
  encodeNoisePayload,
  encodePrivateMessagePacket,
  NoisePayloadType,
} from "../noise-payload";
import {
  decodePacket,
  encodePacket,
  Flags,
  signPacket,
  verifyPacket,
  type Packet,
} from "../packet-codec";
import {
  decodePeerStatePacket,
  encodePeerStatePacket,
} from "../peer-state-packet";
import vectors from "./fixtures/wire-format-test-vectors.json";

const hex = (b: Uint8Array | null | undefined): string | null =>
  b == null ? null : bytesToHex(b);
const utf8 = new TextEncoder();

const { inputs } = vectors;
const SIGNING_PUB = hexToBytes(inputs.signingPublicKey);

interface FrameFields {
  version: number;
  type: number;
  ttl: number;
  timestampMillis: number;
  senderID: string;
  recipientID?: string;
  route?: string[];
  signatureHex?: string;
  isRSR?: boolean;
}

function packetOf(f: FrameFields, payload: Uint8Array): Packet {
  return {
    version: f.version,
    type: f.type,
    ttl: f.ttl,
    timestamp: f.timestampMillis,
    flags: f.signatureHex === undefined ? 0 : Flags.SIGNED,
    senderID: hexToBytes(f.senderID),
    recipientID:
      f.recipientID === undefined
        ? new Uint8Array(8)
        : hexToBytes(f.recipientID),
    route: f.route?.map(hexToBytes),
    payload,
    signature:
      f.signatureHex === undefined
        ? new Uint8Array(64)
        : hexToBytes(f.signatureHex),
    isRSR: f.isRSR,
  };
}

describe("the vector file", () => {
  // A section this suite does not know would otherwise pass by running nothing.
  test("every section it holds is replayed below", () => {
    expect(vectors.schemaVersion).toBe(1);
    expect(Object.keys(vectors).sort()).toEqual(
      [
        "_comment",
        "announcementPacket",
        "authenticatedPeerStatePacket",
        "binaryProtocol",
        "filePacket",
        "fragmentation",
        "inputs",
        "noisePayload",
        "padding",
        "peerCapabilities",
        "peerID",
        "privateMessagePacket",
        "schemaVersion",
        "wirePayloadInterop",
      ].sort(),
    );
  });

  test("the signing seed derives the signing key the vectors carry", () => {
    expect(hex(ed25519.getPublicKey(hexToBytes(inputs.signingSeed)))).toBe(
      inputs.signingPublicKey,
    );
  });
});

describe("padding", () => {
  test.each(vectors.padding.pkcs7Samples)(
    "pads $inputHex to $targetLength",
    ({ inputHex, targetLength, paddedHex }) => {
      expect(hex(pad(hexToBytes(inputHex), targetLength))).toBe(paddedHex);
    },
  );

  describe("wireBlockSizes", () => {
    test.each(vectors.padding.wireBlockSizes)(
      "$inputLength -> $targetLength",
      ({ inputLength, targetLength }) => {
        expect(optimalBlockSize(inputLength)).toBe(targetLength);
      },
    );
  });

  describe("signingBlockSizes", () => {
    test.each(vectors.padding.signingBlockSizes)(
      "$inputLength -> $targetLength",
      ({ inputLength, targetLength }) => {
        expect(signingBlockSize(inputLength)).toBe(targetLength);
      },
    );
  });
});

describe("binaryProtocol", () => {
  test.each(vectors.binaryProtocol.frames)("$name", (f) => {
    const p = packetOf(f, hexToBytes(f.payloadHex));
    expect(hex(encodePacket(p, false))).toBe(f.unpaddedHex);
    expect(hex(encodePacket(p, true))).toBe(f.paddedHex);
    // bitchat-ios pads only Noise frames on the air, and so does Airhop's
    // default; the vectors pad every frame to pin the codec alone.
    const noise = f.type === 0x11;
    expect(hex(encodePacket(p))).toBe(noise ? f.paddedHex : f.unpaddedHex);

    for (const frame of [f.paddedHex, f.unpaddedHex]) {
      const d = decodePacket(hexToBytes(frame))!;
      expect(d).not.toBeNull();
      expect(d.version).toBe(f.version);
      expect(d.type).toBe(f.type);
      expect(d.ttl).toBe(f.ttl);
      expect(d.timestamp).toBe(f.timestampMillis);
      expect(hex(d.senderID)).toBe(f.senderID);
      expect(hex(d.recipientID)).toBe(
        "recipientID" in f ? f.recipientID : "0000000000000000",
      );
      expect(d.route?.map(bytesToHex)).toEqual(
        "route" in f ? f.route : undefined,
      );
      expect(d.isRSR === true).toBe(f.isRSR);
      expect(hex(d.payload)).toBe(f.payloadHex);
      expect((d.flags & Flags.SIGNED) !== 0).toBe("signatureHex" in f);
      if ("signatureHex" in f) expect(hex(d.signature)).toBe(f.signatureHex);
    }
  });
});

describe("wirePayloadInterop", () => {
  const seed = hexToBytes(inputs.signingSeed);

  test.each(vectors.wirePayloadInterop.cases)("$name", (c) => {
    const d = decodePacket(hexToBytes(c.wireFrameHex))!;
    expect(d).not.toBeNull();
    expect(d.version).toBe(c.version);
    expect(d.ttl).toBe(c.ttl);
    expect(hex(d.payload)).toBe(hex(utf8.encode(c.payloadUTF8)));
    expect(d.wirePayload!.compressed).toBe(c.isCompressedOnWire);
    expect(hex(d.signature)).toBe(c.signatureHex);

    // The preimage is private to the codec, and bitchat-ios signs with
    // randomized Ed25519, so its signature cannot be reproduced. Instead a
    // signature over Airhop's rebuilt preimage must verify over bitchat's,
    // which holds only if the two are the same bytes, signing-rule padding
    // included.
    const preimage = hexToBytes(c.signingPreimageHex);
    expect(ed25519.verify(d.signature, preimage, SIGNING_PUB)).toBe(true);
    expect(ed25519.verify(signPacket(d, seed), preimage, SIGNING_PUB)).toBe(
      true,
    );
    expect(verifyPacket(d, SIGNING_PUB)).toBe(true);

    // A relay keeps the originator's payload bytes, compressed or not.
    const relayed = encodePacket({
      ...d,
      ttl: c.relayTTL,
      isRSR: c.relayIsRSR,
    });
    expect(hex(relayed)).toBe(c.relayedWireFrameHex);
    expect(verifyPacket(decodePacket(relayed)!, SIGNING_PUB)).toBe(true);
  });
});

describe("fragmentation", () => {
  const f = vectors.fragmentation;

  test("the inner frame encodes as bitchat-ios's", () => {
    const inner = packetOf(
      {
        version: 1,
        type: f.originalType,
        ttl: f.ttl,
        timestampMillis: f.timestampMillis,
        senderID: f.senderID,
      },
      hexToBytes(f.innerPayloadHex),
    );
    expect(hex(encodePacket(inner))).toBe(f.innerFrameHex);
  });

  test("each fragment header reads back, and the stream reassembles", () => {
    const parts = f.fragmentPayloadsHex.map((h) =>
      decodeFragmentPayload(hexToBytes(h)),
    );
    parts.forEach((part, index) => {
      expect(part).not.toBeNull();
      expect(part!.streamU64).toBe(BigInt(`0x${f.fragmentIDHex}`));
      expect(part!.index).toBe(index);
      expect(part!.total).toBe(parts.length);
      expect(part!.originalType).toBe(f.originalType);
      if (index < parts.length - 1)
        expect(part!.data).toHaveLength(f.chunkSize);
    });
    expect(parts.map((p) => hex(p!.data)).join("")).toBe(f.innerFrameHex);

    const done: Packet[] = [];
    const manager = new FragmentManager();
    for (const h of f.fragmentPayloadsHex) {
      manager.receive(hexToBytes(f.senderID), hexToBytes(h), (p) =>
        done.push(p),
      );
    }
    expect(done).toHaveLength(1);
    expect(hex(done[0].payload)).toBe(f.innerPayloadHex);
    expect(done[0].type).toBe(f.originalType);
  });
});

// The neighbors TLV (0x04) is the one part of a bitchat-ios announce Airhop
// never writes: the list hands any listener the adjacency graph.
const TLV_NEIGHBORS = 0x04;

function withoutTlv(payload: Uint8Array, type: number): Uint8Array {
  const out: number[] = [];
  for (let o = 0; o + 2 <= payload.length;) {
    const len = payload[o + 1];
    if (payload[o] !== type) out.push(...payload.subarray(o, o + 2 + len));
    o += 2 + len;
  }
  return new Uint8Array(out);
}

describe("announcementPacket", () => {
  const identityOf = (noise: string, signing: string): Identity => ({
    noiseStaticPrivKey: new Uint8Array(32),
    noiseStaticPubKey: hexToBytes(noise),
    signingPrivKey: new Uint8Array(32),
    signingPubKey: hexToBytes(signing),
    peerID: "",
  });

  test.each(vectors.announcementPacket.cases)("decodes $name", (c) => {
    const a = decodeAnnouncePayload(
      hexToBytes(c.encodedHex),
      new Uint8Array(8),
    );
    expect(a).not.toBeNull();
    expect(a!.nickname).toBe(c.nickname);
    expect(hex(a!.noisePubKey)).toBe(c.noisePublicKey);
    expect(hex(a!.signingPubKey)).toBe(c.signingPublicKey);
    expect(a!.capabilities).toBe(
      "capabilitiesRawValue" in c ? c.capabilitiesRawValue : 0,
    );
    expect(a!.bridgeGeohash).toBe(
      "bridgeGeohash" in c ? c.bridgeGeohash : undefined,
    );
  });

  test.each(vectors.announcementPacket.cases)("encodes $name", (c) => {
    const ours = encodeAnnouncePayload(
      identityOf(c.noisePublicKey, c.signingPublicKey),
      c.nickname,
      "capabilitiesRawValue" in c ? c.capabilitiesRawValue : 0,
      "bridgeGeohash" in c ? c.bridgeGeohash : undefined,
    );
    const theirs = hexToBytes(c.encodedHex);
    if ("directNeighbors" in c) {
      // Decode-only: everything but the neighbor list is byte-identical.
      expect(hex(ours)).not.toBe(c.encodedHex);
      expect(hex(ours)).toBe(hex(withoutTlv(theirs, TLV_NEIGHBORS)));
    } else {
      expect(hex(ours)).toBe(c.encodedHex);
    }
  });
});

describe("authenticatedPeerStatePacket", () => {
  const v = vectors.authenticatedPeerStatePacket;

  test("encodes to the vector bytes", () => {
    const ours = encodePeerStatePacket({
      capabilities: v.capabilitiesRawValue,
      signingPubKey: hexToBytes(v.signingPublicKey),
    });
    expect(hex(ours)).toBe(v.encodedHex);
  });

  test("decodes the vector capabilities and signing key", () => {
    const d = decodePeerStatePacket(hexToBytes(v.encodedHex));
    expect(d?.capabilities).toBe(v.capabilitiesRawValue);
    expect(hex(d?.signingPubKey)).toBe(v.signingPublicKey);
  });
});

describe("filePacket", () => {
  const v = vectors.filePacket;

  test("encodes to the vector bytes", () => {
    const ours = encodeFilePacket({
      fileName: v.fileName,
      mimeType: v.mimeType,
      content: hexToBytes(v.contentHex),
    });
    expect(hex(ours)).toBe(v.encodedHex);
  });

  test("decodes the vector name, type and content", () => {
    const d = decodeFilePacket(hexToBytes(v.encodedHex));
    expect(d?.fileName).toBe(v.fileName);
    expect(d?.mimeType).toBe(v.mimeType);
    expect(hex(d?.content)).toBe(v.contentHex);
    expect(d?.content).toHaveLength(v.fileSize);
  });
});

describe("noisePayload", () => {
  test.each(vectors.noisePayload.cases)("$name", (c) => {
    const ours = encodeNoisePayload(c.typeByte, hexToBytes(c.bodyHex));
    expect(hex(ours)).toBe(c.encodedHex);
    const d = decodeNoisePayload(hexToBytes(c.encodedHex));
    expect(d?.type).toBe(c.typeByte);
    expect(hex(d?.body)).toBe(c.bodyHex);
  });

  // bitchat-ios accepts 0x09 from its own prerelease builds and folds it into
  // the private file; Airhop recognizes it at dispatch the same way.
  test("the legacy private-file alias decodes", () => {
    const d = decodeNoisePayload(
      hexToBytes(vectors.noisePayload.legacyPrivateFileAliasHex),
    );
    expect(d?.type).toBe(NoisePayloadType.PRIVATE_FILE_LEGACY_ALIAS);
    expect(hex(d?.body)).toBe("deadbeef");
  });
});

describe("peerCapabilities", () => {
  test.each(vectors.peerCapabilities.cases)("$name", (c) => {
    expect(hex(encodeCapabilities(c.rawValue))).toBe(c.encodedHex);
    expect(decodeCapabilities(hexToBytes(c.encodedHex))).toBe(c.rawValue);
  });
});

describe("peerID", () => {
  const v = vectors.peerID;

  // The fingerprint is bitchat's SHA-256 of the Noise key; Airhop's own
  // fingerprint covers both keys, so only the peer ID cut from it is shared.
  test("is the first 8 bytes of the Noise key's SHA-256", () => {
    expect(peerIDFromNoiseKey(hexToBytes(v.publicKeyHex))).toBe(v.shortPeerID);
    expect(v.fingerprintHex.slice(0, 16)).toBe(v.shortPeerID);
    expect(v.routingDataHex).toBe(v.shortPeerID);
    expect(v.publicKeyHex).toBe(inputs.noisePublicKey);
  });
});

describe("privateMessagePacket", () => {
  const v = vectors.privateMessagePacket;

  test("encodes to the vector bytes", () => {
    expect(hex(encodePrivateMessagePacket(v.messageID, v.content))).toBe(
      v.encodedHex,
    );
  });

  test("decodes the vector message ID and content", () => {
    expect(decodePrivateMessagePacket(hexToBytes(v.encodedHex))).toEqual({
      messageID: v.messageID,
      content: v.content,
    });
  });
});
