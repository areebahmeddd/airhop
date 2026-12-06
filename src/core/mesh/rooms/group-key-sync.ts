// Group key-sync request: a member that sees a post from an epoch it holds no
// key for asks an admin to resend the current group state.
//
// Byte-compatible with bitchat-ios's request. It rides the same Noise
// payload as a key update (groupKeyUpdate, 0x07), told apart by its magic
// prefix, which no state can start with: read as a state TLV it is type 0x42
// with a length of 0x434B, longer than any request.
//
//   "BCKS1\0" | 0x01 groupID(16) | 0x02 currentEpoch(u32) | 0x03 observedEpoch(u32)
//             | 0x04 requester fingerprint(32) | 0x05 timestampMs(u64)
//             | 0x06 signature(64)
//
// TLVs as in group-protocol (2-byte big-endian length, unknown types skipped).
// The requester signs, with its roster Ed25519 key,
//   "bitchat-group-keysync-v1" | groupID | currentEpoch | observedEpoch |
//   fingerprint(32 raw bytes) | timestampMs(u64).
// The timestamp is signed but nothing checks its age, so the answer is rate
// limited instead.

import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, concatBytes } from "@noble/hashes/utils.js";
import {
  decodeGroupU32,
  decodeGroupU64,
  encodeGroupU32,
  encodeGroupU64,
  GROUP_FINGERPRINT_LENGTH,
  GROUP_ID_LENGTH,
  GROUP_SIGNATURE_LENGTH,
  groupFingerprintBytes,
  parseGroupTLV,
  putGroupTLV,
} from "./group-protocol";

export const GROUP_KEY_SYNC_MAGIC = new TextEncoder().encode("BCKS1\0");
const SIGNING_DOMAIN = new TextEncoder().encode("bitchat-group-keysync-v1");

// bitchat-ios sends at most one request per group and admin in this window.
export const GROUP_KEY_SYNC_COOLDOWN_MS = 10_000;

export interface GroupKeySyncRequest {
  groupID: Uint8Array; // 16 bytes
  currentEpoch: number; // u32, the epoch the requester holds
  observedEpoch: number; // u32, the epoch of the post it could not open
  requesterFingerprint: string; // 64 lowercase hex
  timestampMs: number;
  signature: Uint8Array; // 64-byte Ed25519
}

enum Field {
  GROUP_ID = 0x01,
  CURRENT_EPOCH = 0x02,
  OBSERVED_EPOCH = 0x03,
  REQUESTER_FINGERPRINT = 0x04,
  TIMESTAMP = 0x05,
  SIGNATURE = 0x06,
}

// Cheap enough to run on every Noise 0x07 body before decoding it as a state.
export function isGroupKeySyncRequest(bytes: Uint8Array): boolean {
  if (bytes.length < GROUP_KEY_SYNC_MAGIC.length) return false;
  for (let i = 0; i < GROUP_KEY_SYNC_MAGIC.length; i++) {
    if (bytes[i] !== GROUP_KEY_SYNC_MAGIC[i]) return false;
  }
  return true;
}

function groupKeySyncSigningContent(
  groupID: Uint8Array,
  currentEpoch: number,
  observedEpoch: number,
  requesterFingerprint: Uint8Array,
  timestampMs: number,
): Uint8Array {
  return concatBytes(
    SIGNING_DOMAIN,
    groupID,
    encodeGroupU32(currentEpoch),
    encodeGroupU32(observedEpoch),
    requesterFingerprint,
    encodeGroupU64(timestampMs),
  );
}

export function signGroupKeySyncRequest(
  args: Omit<GroupKeySyncRequest, "signature">,
  signingPrivKey: Uint8Array,
): GroupKeySyncRequest | null {
  const fp = groupFingerprintBytes(args.requesterFingerprint);
  if (args.groupID.length !== GROUP_ID_LENGTH || fp === null) return null;
  const signature = ed25519.sign(
    groupKeySyncSigningContent(
      args.groupID,
      args.currentEpoch,
      args.observedEpoch,
      fp,
      args.timestampMs,
    ),
    signingPrivKey,
  );
  return {
    ...args,
    requesterFingerprint: args.requesterFingerprint.toLowerCase(),
    signature,
  };
}

export function encodeGroupKeySyncRequest(
  req: GroupKeySyncRequest,
): Uint8Array | null {
  const fp = groupFingerprintBytes(req.requesterFingerprint);
  if (
    req.groupID.length !== GROUP_ID_LENGTH ||
    fp === null ||
    req.signature.length !== GROUP_SIGNATURE_LENGTH
  ) {
    return null;
  }
  return concatBytes(
    GROUP_KEY_SYNC_MAGIC,
    putGroupTLV(Field.GROUP_ID, req.groupID),
    putGroupTLV(Field.CURRENT_EPOCH, encodeGroupU32(req.currentEpoch)),
    putGroupTLV(Field.OBSERVED_EPOCH, encodeGroupU32(req.observedEpoch)),
    putGroupTLV(Field.REQUESTER_FINGERPRINT, fp),
    putGroupTLV(Field.TIMESTAMP, encodeGroupU64(req.timestampMs)),
    putGroupTLV(Field.SIGNATURE, req.signature),
  );
}

export function decodeGroupKeySyncRequest(
  bytes: Uint8Array,
): GroupKeySyncRequest | null {
  if (!isGroupKeySyncRequest(bytes)) return null;
  const fields = parseGroupTLV(bytes.subarray(GROUP_KEY_SYNC_MAGIC.length));
  if (fields === null) return null;
  let groupID: Uint8Array | undefined;
  let currentEpoch: number | null | undefined;
  let observedEpoch: number | null | undefined;
  let requesterFingerprint: string | undefined;
  let timestampMs: number | null | undefined;
  let signature: Uint8Array | undefined;
  for (const { type, value } of fields) {
    switch (type) {
      case Field.GROUP_ID:
        if (value.length === GROUP_ID_LENGTH) groupID = value;
        break;
      case Field.CURRENT_EPOCH:
        currentEpoch = decodeGroupU32(value);
        break;
      case Field.OBSERVED_EPOCH:
        observedEpoch = decodeGroupU32(value);
        break;
      case Field.REQUESTER_FINGERPRINT:
        if (value.length === GROUP_FINGERPRINT_LENGTH) {
          requesterFingerprint = bytesToHex(value);
        }
        break;
      case Field.TIMESTAMP:
        timestampMs = decodeGroupU64(value);
        break;
      case Field.SIGNATURE:
        if (value.length === GROUP_SIGNATURE_LENGTH) signature = value;
        break;
      default:
        break;
    }
  }
  if (
    groupID === undefined ||
    currentEpoch === undefined ||
    currentEpoch === null ||
    observedEpoch === undefined ||
    observedEpoch === null ||
    requesterFingerprint === undefined ||
    timestampMs === undefined ||
    timestampMs === null ||
    signature === undefined
  ) {
    return null;
  }
  return {
    groupID,
    currentEpoch,
    observedEpoch,
    requesterFingerprint,
    timestampMs,
    signature,
  };
}

// `publicKey` is the requester's signing key from the roster we hold, never one
// the request could name.
export function verifyGroupKeySyncRequest(
  req: GroupKeySyncRequest,
  publicKey: Uint8Array,
): boolean {
  const fp = groupFingerprintBytes(req.requesterFingerprint);
  if (fp === null) return false;
  try {
    return ed25519.verify(
      req.signature,
      groupKeySyncSigningContent(
        req.groupID,
        req.currentEpoch,
        req.observedEpoch,
        fp,
        req.timestampMs,
      ),
      publicKey,
    );
  } catch {
    return false;
  }
}
