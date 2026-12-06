// BCKS1 key-sync requests, against bytes built as bitchat-ios builds them.
import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, concatBytes } from "@noble/hashes/utils.js";
import {
  decodeGroupKeySyncRequest,
  encodeGroupKeySyncRequest,
  GROUP_KEY_SYNC_MAGIC,
  isGroupKeySyncRequest,
  signGroupKeySyncRequest,
  verifyGroupKeySyncRequest,
} from "../group-key-sync";

const te = new TextEncoder();

function tlv(type: number, value: Uint8Array): Uint8Array {
  return concatBytes(
    new Uint8Array([type, value.length >> 8, value.length & 0xff]),
    value,
  );
}
function u32(n: number): Uint8Array {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, n, false);
  return out;
}
function u64(n: number): Uint8Array {
  const out = new Uint8Array(8);
  new DataView(out.buffer).setBigUint64(0, BigInt(n), false);
  return out;
}

const GROUP_ID = Uint8Array.from({ length: 16 }, (_, i) => i);
const PRIV = new Uint8Array(32).fill(0xa2);
const PUB = ed25519.getPublicKey(PRIV);
const FP_BYTES = new Uint8Array(32).fill(0xa2);
const FP = bytesToHex(FP_BYTES);
const TS = 1_765_000_000_123;

// A signed, encoded request, built field by field.
function swiftRequest(trailing: Uint8Array[] = []): Uint8Array {
  const signature = ed25519.sign(
    concatBytes(
      te.encode("bitchat-group-keysync-v1"),
      GROUP_ID,
      u32(4),
      u32(5),
      FP_BYTES,
      u64(TS),
    ),
    PRIV,
  );
  return concatBytes(
    te.encode("BCKS1\0"),
    tlv(0x01, GROUP_ID),
    tlv(0x02, u32(4)),
    tlv(0x03, u32(5)),
    tlv(0x04, FP_BYTES),
    tlv(0x05, u64(TS)),
    tlv(0x06, signature),
    ...trailing,
  );
}

const fields = {
  groupID: GROUP_ID,
  currentEpoch: 4,
  observedEpoch: 5,
  requesterFingerprint: FP,
  timestampMs: TS,
};

describe("group key-sync request (BCKS1)", () => {
  test("the magic is the six bytes BCKS1 and a NUL", () => {
    expect([...GROUP_KEY_SYNC_MAGIC]).toEqual([
      0x42, 0x43, 0x4b, 0x53, 0x31, 0x00,
    ]);
  });

  test("Airhop encodes the bytes bitchat-ios sends", () => {
    const req = signGroupKeySyncRequest(fields, PRIV)!;
    expect(bytesToHex(encodeGroupKeySyncRequest(req)!)).toBe(
      bytesToHex(swiftRequest()),
    );
  });

  test("a bitchat-ios request decodes and verifies", () => {
    const bytes = swiftRequest();
    expect(isGroupKeySyncRequest(bytes)).toBe(true);
    const req = decodeGroupKeySyncRequest(bytes)!;
    expect(req.currentEpoch).toBe(4);
    expect(req.observedEpoch).toBe(5);
    expect(req.requesterFingerprint).toBe(FP);
    expect(req.timestampMs).toBe(TS);
    expect(verifyGroupKeySyncRequest(req, PUB)).toBe(true);
    expect(
      verifyGroupKeySyncRequest(
        req,
        ed25519.getPublicKey(new Uint8Array(32).fill(1)),
      ),
    ).toBe(false);
  });

  test("every signed field is covered", () => {
    const req = decodeGroupKeySyncRequest(swiftRequest())!;
    expect(verifyGroupKeySyncRequest({ ...req, observedEpoch: 6 }, PUB)).toBe(
      false,
    );
    expect(verifyGroupKeySyncRequest({ ...req, currentEpoch: 3 }, PUB)).toBe(
      false,
    );
    expect(
      verifyGroupKeySyncRequest({ ...req, timestampMs: TS + 1 }, PUB),
    ).toBe(false);
    expect(
      verifyGroupKeySyncRequest(
        { ...req, requesterFingerprint: "b2".repeat(32) },
        PUB,
      ),
    ).toBe(false);
  });

  test("an unknown TLV is skipped", () => {
    const req = decodeGroupKeySyncRequest(
      swiftRequest([tlv(0x07, new Uint8Array([1, 2]))]),
    )!;
    expect(verifyGroupKeySyncRequest(req, PUB)).toBe(true);
  });

  test("an uppercase fingerprint is signed over its bytes and sent lowercase", () => {
    const req = signGroupKeySyncRequest(
      { ...fields, requesterFingerprint: FP.toUpperCase() },
      PRIV,
    )!;
    expect(req.requesterFingerprint).toBe(FP);
    expect(bytesToHex(encodeGroupKeySyncRequest(req)!)).toBe(
      bytesToHex(swiftRequest()),
    );
  });

  test("malformed requests decode to null", () => {
    const bytes = swiftRequest();
    expect(
      decodeGroupKeySyncRequest(bytes.slice(0, bytes.length - 1)),
    ).toBeNull();
    expect(decodeGroupKeySyncRequest(bytes.slice(1))).toBeNull();
    // A missing signature, and an epoch of the wrong width.
    expect(
      decodeGroupKeySyncRequest(bytes.slice(0, bytes.length - 67)),
    ).toBeNull();
    const shortEpoch = concatBytes(
      bytes.slice(0, 6 + 19),
      tlv(0x02, new Uint8Array([4])),
      bytes.slice(6 + 19 + 7),
    );
    expect(decodeGroupKeySyncRequest(shortEpoch)).toBeNull();
  });

  test("a group state body is not mistaken for a request", () => {
    // Every state opens with TLV 0x01 (the group ID).
    expect(isGroupKeySyncRequest(tlv(0x01, GROUP_ID))).toBe(false);
    expect(isGroupKeySyncRequest(te.encode("BCKS"))).toBe(false);
  });

  test("signing refuses a bad group ID or fingerprint", () => {
    expect(
      signGroupKeySyncRequest({ ...fields, groupID: new Uint8Array(15) }, PRIV),
    ).toBeNull();
    expect(
      signGroupKeySyncRequest({ ...fields, requesterFingerprint: "abc" }, PRIV),
    ).toBeNull();
  });
});
