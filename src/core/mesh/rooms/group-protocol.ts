// Private groups: wire formats and crypto.
//
// Byte-compatible with bitchat's group protocol. Two wire forms:
//
//   Group state (admin-signed roster + epoch key) travels over Noise as a
//   NoisePayload of type groupInvite (0x06) or groupKeyUpdate (0x07). Every
//   member verifies the signer's Ed25519 signature (TLV 0x07) before trusting
//   it. Which bytes it covers is decided by the state's own fields:
//     v1 "bitchat-group-v1" | groupID | epoch | SHA256(key) | SHA256(roster) |
//        SHA256(name), when the creator signs, is the only admin and Crew Mode
//        is off.
//     v2 "bitchat-group-v2" | the v1 fields | SHA256(sorted admins joined by
//        ",") | SHA256(signer hex) | crew byte, otherwise, with TLVs 0x09 to
//        0x0B carrying those fields.
//   TLV 0x0C is a supplementary v3 signature that also binds the creator and
//   the member routing map (TLV 0x08). It is checked whenever present, and a
//   state carrying 0x08 without it is refused.
//
//   Group messages broadcast as MessageType.groupMessage (0x25): a cleartext
//   groupID + epoch + nonce framing a ChaCha20-Poly1305 body. Only members
//   holding the epoch key can open it. The inner content is Ed25519-signed by
//   the author so a member cannot forge another member's messages. Both the v1
//   signature (0x06) and the v2 one (0x0D), which also covers the nickname, are
//   required.
//
// All TLVs use a 2-byte big-endian length and unknown types are skipped, so a
// field added later never breaks a signature here. ChaCha20-Poly1305
// is RFC 8439 (12-byte nonce, 16-byte tag) with AAD = groupID || epoch(4B BE),
// matching CryptoKit's ChaChaPoly so the two clients interoperate.

import { chacha20poly1305 } from "@noble/ciphers/chacha.js";
import { equalBytes } from "@noble/ciphers/utils.js";
import { ed25519 } from "@noble/curves/ed25519.js";
import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes, hexToBytes } from "@noble/hashes/utils.js";

export const GROUP_ID_LENGTH = 16;
export const GROUP_KEY_LENGTH = 32;
// The key a removal notice carries in place of the group's. No member may hold
// it, so a notice can never be taken for a rotation.
export const REMOVAL_NOTICE_KEY = new Uint8Array(GROUP_KEY_LENGTH).fill(0xff);
// bitchat's cap. It bounds the roster, the admin list and the routing map
// alike.
export const GROUP_MAX_MEMBERS = 64;
// bitchat's epoch bounds. The epoch is a u32 on the wire, so a rotation past
// the ceiling would wrap to 0, which every member drops as stale.
export const GROUP_MAX_EPOCH = 0xfffffffe;
export const GROUP_MAX_EPOCH_STEP = 1024;
// bitchat bounds a group's name to 40 characters and 160 UTF-8 bytes. The
// characters are grapheme clusters, which Hermes cannot count, so a received
// name is held to the bytes and the name field to 40 UTF-16 units, which is
// never more lenient.
export const GROUP_NAME_MAX_CHARACTERS = 40;
export const GROUP_NAME_MAX_BYTES = 160;
export const GROUP_FINGERPRINT_LENGTH = 32;
export const GROUP_SIGNATURE_LENGTH = 64;
const SIGNING_KEY_LENGTH = 32;
const NOSTR_PUBKEY_LENGTH = 32;
const MAX_NICKNAME_BYTES = 64;
const NONCE_LENGTH = 12;
const TAG_LENGTH = 16;

const enc = new TextEncoder();
// Strict: a field that is not valid UTF-8 is absent rather than repaired.
const strictDec = new TextDecoder("utf-8", { fatal: true });

const STATE_DOMAIN = enc.encode("bitchat-group-v1");
const STATE_DOMAIN_V2 = enc.encode("bitchat-group-v2");
const STATE_DOMAIN_V3 = enc.encode("bitchat-group-v3");
const MSG_DOMAIN = enc.encode("bitchat-group-msg-v1");
const MSG_DOMAIN_V2 = enc.encode("bitchat-group-msg-v2");
const NOSTR_BIND_DOMAIN = enc.encode("bitchat-group-nostr-bind-v1");

export interface GroupMember {
  fingerprint: string; // SHA-256 of the member's Noise static key (64 hex)
  signingKey: Uint8Array; // 32-byte Ed25519 public key
  nickname: string;
  // 64 lowercase hex x-only Nostr key, from the admin-signed routing map
  // (state TLV 0x08). Absent for a member with no Nostr route.
  nostrPubkeyHex?: string;
}

export interface BitchatGroup {
  groupID: Uint8Array; // 16 bytes
  name: string;
  epoch: number; // u32
  members: GroupMember[];
  creatorFingerprint: string;
  // Fingerprints allowed to sign state. Absent means the creator alone, which
  // is every group Airhop founds.
  adminFingerprints?: string[];
  crewModeEnabled?: boolean;
}

export interface GroupStatePayload extends BitchatGroup {
  key: Uint8Array; // 32-byte epoch key
  // 64-byte Ed25519 by the signer over the v1 or v2 content (TLV 0x07).
  signature: Uint8Array;
  // Who signed. Absent means the creator.
  signerFingerprint?: string;
  // TLV 0x0C, over the v3 content.
  signatureV3?: Uint8Array;
}

export interface GroupMessageEnvelope {
  groupID: Uint8Array;
  epoch: number;
  nonce: Uint8Array; // 12 bytes
  ciphertext: Uint8Array; // ChaChaPoly body || 16-byte tag
}

export interface GroupMessagePlaintext {
  messageID: string;
  senderSigningKey: Uint8Array;
  senderNickname: string;
  timestampMs: number;
  content: string;
  // The author's x-only Nostr key, present only when both directions of the
  // binding proof (inner TLVs 0x07 to 0x09) verified.
  senderNostrPubkeyHex?: string;
}

// Bidirectional proof that a member's Ed25519 group signing key and x-only
// Nostr key belong to the same person. The Ed25519 half stops another member
// injecting a route into a message. The Schnorr half stops a member claiming
// someone else's Nostr key.
export interface SignedNostrBinding {
  nostrPubkey: Uint8Array; // 32-byte x-only
  ed25519Signature: Uint8Array; // by senderSigningKey over the binding content
  schnorrSignature: Uint8Array; // BIP-340 by nostrPubkey over SHA256(content)
}

// ---- byte helpers, shared with group-key-sync ----

export function encodeGroupU32(value: number): Uint8Array {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, value >>> 0, false);
  return out;
}
export function decodeGroupU32(v: Uint8Array): number | null {
  if (v.length !== 4) return null;
  return new DataView(v.buffer, v.byteOffset, 4).getUint32(0, false);
}
export function encodeGroupU64(value: number): Uint8Array {
  const out = new Uint8Array(8);
  new DataView(out.buffer).setBigUint64(0, BigInt(value), false);
  return out;
}
export function decodeGroupU64(v: Uint8Array): number | null {
  if (v.length !== 8) return null;
  return Number(new DataView(v.buffer, v.byteOffset, 8).getBigUint64(0, false));
}

interface GroupTLVField {
  type: number;
  value: Uint8Array;
}

export function putGroupTLV(type: number, value: Uint8Array): Uint8Array {
  if (value.length > 0xffff) throw new Error("group TLV value too long");
  const out = new Uint8Array(3 + value.length);
  out[0] = type;
  new DataView(out.buffer).setUint16(1, value.length, false);
  out.set(value, 3);
  return out;
}

export function parseGroupTLV(data: Uint8Array): GroupTLVField[] | null {
  const fields: GroupTLVField[] = [];
  let off = 0;
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  while (off < data.length) {
    if (off + 3 > data.length) return null;
    const type = data[off];
    const length = view.getUint16(off + 1, false);
    const start = off + 3;
    if (start + length > data.length) return null;
    fields.push({ type, value: data.slice(start, start + length) });
    off = start + length;
  }
  return fields;
}

// Raw bytes of a hex fingerprint, or null unless it is exactly 32 bytes.
export function groupFingerprintBytes(hex: string): Uint8Array | null {
  const bytes = hexToBytesSafe(hex);
  return bytes !== null && bytes.length === GROUP_FINGERPRINT_LENGTH
    ? bytes
    : null;
}

function hexToBytesSafe(hex: string): Uint8Array | null {
  if (hex.length % 2 !== 0 || !/^[0-9a-fA-F]*$/.test(hex)) return null;
  try {
    return hexToBytes(hex);
  } catch {
    return null;
  }
}

function utf8(value: Uint8Array): string | undefined {
  try {
    return strictDec.decode(value);
  } catch {
    return undefined;
  }
}

function verifyEd25519(
  signature: Uint8Array,
  content: Uint8Array,
  publicKey: Uint8Array,
): boolean {
  try {
    return ed25519.verify(signature, content, publicKey);
  } catch {
    return false;
  }
}

export function groupFingerprint(noiseStaticPubKey: Uint8Array): string {
  return bytesToHex(sha256(noiseStaticPubKey));
}

// ---- roster ----

// By code point, so a cut never splits a surrogate pair.
function truncatedNickname(nickname: string): Uint8Array {
  const codePoints = [...nickname];
  let bytes = enc.encode(nickname);
  while (bytes.length > MAX_NICKNAME_BYTES) {
    codePoints.pop();
    bytes = enc.encode(codePoints.join(""));
  }
  return bytes;
}

// A post is attributed by its author's signing key, so two entries sharing one
// would put a member's words under another name.
function listsSomeoneTwice(members: readonly GroupMember[]): boolean {
  return (
    new Set(members.map((m) => m.fingerprint)).size < members.length ||
    new Set(members.map((m) => bytesToHex(m.signingKey))).size < members.length
  );
}

export function encodeRoster(members: GroupMember[]): Uint8Array | null {
  if (members.length > GROUP_MAX_MEMBERS || listsSomeoneTwice(members)) {
    return null;
  }
  const parts: Uint8Array[] = [new Uint8Array([members.length])];
  for (const m of members) {
    const fp = groupFingerprintBytes(m.fingerprint);
    if (fp === null) return null;
    if (m.signingKey.length !== SIGNING_KEY_LENGTH) return null;
    const nick = truncatedNickname(m.nickname);
    parts.push(fp, m.signingKey, new Uint8Array([nick.length]), nick);
  }
  return concatBytes(...parts);
}

export function decodeRoster(data: Uint8Array): GroupMember[] | null {
  if (data.length < 1) return null;
  const count = data[0];
  if (count > GROUP_MAX_MEMBERS) return null;
  const members: GroupMember[] = [];
  let off = 1;
  for (let i = 0; i < count; i++) {
    const fixed = GROUP_FINGERPRINT_LENGTH + SIGNING_KEY_LENGTH + 1;
    if (off + fixed > data.length) return null;
    const fingerprint = bytesToHex(
      data.slice(off, off + GROUP_FINGERPRINT_LENGTH),
    );
    const signingKey = data.slice(
      off + GROUP_FINGERPRINT_LENGTH,
      off + GROUP_FINGERPRINT_LENGTH + SIGNING_KEY_LENGTH,
    );
    const nickLen = data[off + GROUP_FINGERPRINT_LENGTH + SIGNING_KEY_LENGTH];
    const nickStart = off + fixed;
    if (nickStart + nickLen > data.length) return null;
    const nickname = utf8(data.slice(nickStart, nickStart + nickLen));
    if (nickname === undefined) return null;
    members.push({ fingerprint, signingKey, nickname });
    off = nickStart + nickLen;
  }
  if (off !== data.length || listsSomeoneTwice(members)) return null;
  return members;
}

// ---- admins and member routing ----

// The admin list a group signs with: the creator alone when unset or empty,
// duplicates dropped in order.
function normalizedAdmins(group: BitchatGroup): string[] {
  const admins =
    group.adminFingerprints === undefined ||
    group.adminFingerprints.length === 0
      ? [group.creatorFingerprint]
      : group.adminFingerprints;
  return [...new Set(admins)];
}

export function groupAdmins(
  group: Pick<BitchatGroup, "creatorFingerprint" | "adminFingerprints">,
): string[] {
  return group.adminFingerprints ?? [group.creatorFingerprint];
}

// The creator keeps admin authority whatever the list says.
export function isGroupAdmin(
  group: Pick<BitchatGroup, "creatorFingerprint" | "adminFingerprints">,
  fingerprint: string,
): boolean {
  return (
    fingerprint === group.creatorFingerprint ||
    groupAdmins(group).includes(fingerprint)
  );
}

// The creator stays in the roster and the admin list of every state: the
// creator pin reads the creator's key from the roster, and bitchat refuses a
// state that drops either.
function keepsCreator(
  state: Pick<
    GroupStatePayload,
    "creatorFingerprint" | "adminFingerprints" | "members"
  >,
): boolean {
  return (
    state.members.some((m) => m.fingerprint === state.creatorFingerprint) &&
    groupAdmins(state).includes(state.creatorFingerprint)
  );
}

export function groupStateSigner(
  state: Pick<GroupStatePayload, "creatorFingerprint" | "signerFingerprint">,
): string {
  return state.signerFingerprint ?? state.creatorFingerprint;
}

// The admin list is compared as an ordered list, not a set: [creator] alone
// keeps the v1 form, and any other list, even a reordered one, is v2.
function usesV2Signing(state: GroupStatePayload): boolean {
  const admins = groupAdmins(state);
  return (
    groupStateSigner(state) !== state.creatorFingerprint ||
    admins.length !== 1 ||
    admins[0] !== state.creatorFingerprint ||
    state.crewModeEnabled === true
  );
}

// [count:1][fingerprint:32]*, skipping malformed entries. Null when none is
// left, and then TLV 0x09 is omitted.
function encodeAdminFingerprints(fps: string[]): Uint8Array | null {
  const valid = fps
    .map(groupFingerprintBytes)
    .filter((b): b is Uint8Array => b !== null);
  if (valid.length === 0 || valid.length > GROUP_MAX_MEMBERS) return null;
  return concatBytes(new Uint8Array([valid.length]), ...valid);
}

function decodeAdminFingerprints(data: Uint8Array): string[] | undefined {
  if (data.length < 1) return undefined;
  const count = data[0];
  if (count === 0 || count > GROUP_MAX_MEMBERS) return undefined;
  if (data.length !== 1 + count * GROUP_FINGERPRINT_LENGTH) return undefined;
  const fps: string[] = [];
  for (let i = 0; i < count; i++) {
    const start = 1 + i * GROUP_FINGERPRINT_LENGTH;
    fps.push(bytesToHex(data.slice(start, start + GROUP_FINGERPRINT_LENGTH)));
  }
  return fps;
}

// [count:1][fingerprint:32 || x-only key:32]* in roster order, for members with
// a Nostr key. The order is canonical: a receiver re-encodes from the roster
// and refuses a map that differs, so it cannot carry a stranger or a
// duplicate.
function encodeMemberRouting(
  members: readonly GroupMember[],
): Uint8Array | null {
  const entries: Uint8Array[] = [];
  for (const m of members) {
    const hex = m.nostrPubkeyHex?.toLowerCase();
    if (hex === undefined || hex.length !== 64) continue;
    const fp = groupFingerprintBytes(m.fingerprint);
    const pub = hexToBytesSafe(hex);
    if (fp === null || pub === null || pub.length !== NOSTR_PUBKEY_LENGTH) {
      continue;
    }
    entries.push(fp, pub);
  }
  const count = entries.length / 2;
  if (count === 0 || count > GROUP_MAX_MEMBERS) return null;
  return concatBytes(new Uint8Array([count]), ...entries);
}

function decodeMemberRouting(data: Uint8Array): Map<string, string> | null {
  if (data.length < 1) return null;
  const count = data[0];
  if (count > GROUP_MAX_MEMBERS) return null;
  const entry = GROUP_FINGERPRINT_LENGTH + NOSTR_PUBKEY_LENGTH;
  if (data.length !== 1 + count * entry) return null;
  const map = new Map<string, string>();
  for (let i = 0; i < count; i++) {
    const start = 1 + i * entry;
    const fpEnd = start + GROUP_FINGERPRINT_LENGTH;
    map.set(
      bytesToHex(data.slice(start, fpEnd)),
      bytesToHex(data.slice(fpEnd, start + entry)),
    );
  }
  return map;
}

// ---- group state (invite / key update) ----

enum StateField {
  GROUP_ID = 0x01,
  NAME = 0x02,
  KEY = 0x03,
  EPOCH = 0x04,
  ROSTER = 0x05,
  CREATOR_FINGERPRINT = 0x06,
  SIGNATURE = 0x07,
  MEMBER_ROUTING = 0x08,
  ADMIN_FINGERPRINTS = 0x09,
  SIGNER_FINGERPRINT = 0x0a,
  CREW_MODE = 0x0b,
  SIGNATURE_V3 = 0x0c,
}

export function groupStateSigningContent(
  groupID: Uint8Array,
  epoch: number,
  key: Uint8Array,
  rosterBlob: Uint8Array,
  name: string,
): Uint8Array {
  return concatBytes(
    STATE_DOMAIN,
    groupID,
    encodeGroupU32(epoch),
    sha256(key),
    sha256(rosterBlob),
    sha256(enc.encode(name)),
  );
}

// The admin list hashes as the sorted hex strings joined by ",", and the
// signer as its hex string, not raw bytes.
function hashAdmins(adminFingerprints: readonly string[]): Uint8Array {
  return sha256(enc.encode([...adminFingerprints].sort().join(",")));
}

function groupStateSigningContentV2(
  groupID: Uint8Array,
  epoch: number,
  key: Uint8Array,
  rosterBlob: Uint8Array,
  name: string,
  adminFingerprints: readonly string[],
  signerFingerprint: string,
  crewModeEnabled: boolean,
): Uint8Array {
  return concatBytes(
    STATE_DOMAIN_V2,
    groupID,
    encodeGroupU32(epoch),
    sha256(key),
    sha256(rosterBlob),
    sha256(enc.encode(name)),
    hashAdmins(adminFingerprints),
    sha256(enc.encode(signerFingerprint)),
    new Uint8Array([crewModeEnabled ? 0x01 : 0x00]),
  );
}

// A state with no routing map hashes the empty string in its place.
function groupStateSigningContentV3(
  groupID: Uint8Array,
  epoch: number,
  key: Uint8Array,
  rosterBlob: Uint8Array,
  name: string,
  creatorFingerprint: string,
  adminFingerprints: readonly string[],
  signerFingerprint: string,
  crewModeEnabled: boolean,
  memberRoutingBlob: Uint8Array | null,
): Uint8Array {
  return concatBytes(
    STATE_DOMAIN_V3,
    groupID,
    encodeGroupU32(epoch),
    sha256(key),
    sha256(rosterBlob),
    sha256(enc.encode(name)),
    sha256(enc.encode(creatorFingerprint)),
    hashAdmins(adminFingerprints),
    sha256(enc.encode(signerFingerprint)),
    new Uint8Array([crewModeEnabled ? 0x01 : 0x00]),
    sha256(memberRoutingBlob ?? new Uint8Array(0)),
  );
}

function legacySigningContent(
  state: GroupStatePayload,
  rosterBlob: Uint8Array,
): Uint8Array {
  if (!usesV2Signing(state)) {
    return groupStateSigningContent(
      state.groupID,
      state.epoch,
      state.key,
      rosterBlob,
      state.name,
    );
  }
  return groupStateSigningContentV2(
    state.groupID,
    state.epoch,
    state.key,
    rosterBlob,
    state.name,
    groupAdmins(state),
    groupStateSigner(state),
    state.crewModeEnabled === true,
  );
}

function v3SigningContent(
  state: GroupStatePayload,
  rosterBlob: Uint8Array,
  routingBlob: Uint8Array | null,
): Uint8Array {
  return groupStateSigningContentV3(
    state.groupID,
    state.epoch,
    state.key,
    rosterBlob,
    state.name,
    state.creatorFingerprint,
    groupAdmins(state),
    groupStateSigner(state),
    state.crewModeEnabled === true,
    routingBlob,
  );
}

// Sign a state as `signerFingerprint` (the creator by default). TLV 0x07 takes
// the v1 or v2 form the header describes. The v3 signature (0x0C) goes
// on every state, over an empty routing map when no member has a Nostr key.
export function signGroupState(
  group: BitchatGroup,
  key: Uint8Array,
  signingPrivKey: Uint8Array,
  signerFingerprint: string = group.creatorFingerprint,
): GroupStatePayload | null {
  const rosterBlob = encodeRoster(group.members);
  if (rosterBlob === null) return null;
  const draft: GroupStatePayload = {
    ...group,
    adminFingerprints: normalizedAdmins(group),
    crewModeEnabled: group.crewModeEnabled === true,
    signerFingerprint,
    key,
    signature: new Uint8Array(0),
  };
  const signature = ed25519.sign(
    legacySigningContent(draft, rosterBlob),
    signingPrivKey,
  );
  const routingBlob = encodeMemberRouting(group.members);
  const signatureV3 = ed25519.sign(
    v3SigningContent(draft, rosterBlob, routingBlob),
    signingPrivKey,
  );
  return { ...draft, signature, signatureV3 };
}

export interface GroupStateVerifyOptions {
  // For a group already held: the admins it pins (creator included). The
  // signer must be one of them, whatever the incoming state lists.
  authorizedAdmins?: readonly string[];
  // For a group already held: the signer's signing key from the stored
  // roster, which the incoming roster must repeat.
  pinnedSignerSigningKey?: Uint8Array;
}

// The signature check alone: the signer is in the roster and an admin, 0x07
// verifies under the v1 or v2 content, and 0x0C verifies whenever it is
// present or the roster carries routing. Whether the Noise sender may send
// this is verifyGroupStateFromSender's question.
export function verifyGroupState(
  payload: GroupStatePayload,
  opts: GroupStateVerifyOptions = {},
): boolean {
  if (payload.members.length > GROUP_MAX_MEMBERS) return false;
  if (!keepsCreator(payload)) return false;
  const signerFingerprint = groupStateSigner(payload);
  const signer = payload.members.find(
    (m) => m.fingerprint === signerFingerprint,
  );
  if (signer === undefined) return false;
  const rosterBlob = encodeRoster(payload.members);
  if (rosterBlob === null) return false;
  if (opts.authorizedAdmins !== undefined) {
    if (!opts.authorizedAdmins.includes(signerFingerprint)) return false;
  } else if (!isGroupAdmin(payload, signerFingerprint)) {
    return false;
  }
  let verificationKey = signer.signingKey;
  if (opts.pinnedSignerSigningKey !== undefined) {
    if (!equalBytes(signer.signingKey, opts.pinnedSignerSigningKey)) {
      return false;
    }
    verificationKey = opts.pinnedSignerSigningKey;
  }
  if (
    !verifyEd25519(
      payload.signature,
      legacySigningContent(payload, rosterBlob),
      verificationKey,
    )
  ) {
    return false;
  }
  const routingBlob = encodeMemberRouting(payload.members);
  if (routingBlob === null && payload.signatureV3 === undefined) return true;
  if (payload.signatureV3?.length !== GROUP_SIGNATURE_LENGTH) return false;
  return verifyEd25519(
    payload.signatureV3,
    v3SigningContent(payload, rosterBlob, routingBlob),
    verificationKey,
  );
}

// What we already pin for a group: one we hold, or a pending invite.
export interface HeldGroupAuthority {
  creatorFingerprint: string;
  adminFingerprints?: readonly string[];
  members: readonly GroupMember[];
}

// Whether the Noise-authenticated sender may hand us this state, then whether
// its signature holds:
//   - The sender is the signer named in the state.
//   - For a group we hold, the signer is an admin we already pin (creator
//     included) and keeps the signing key our stored roster gives it, so a
//     state cannot promote its own signer.
//   - For a first contact, the signer is the creator or an admin the state
//     itself lists.
// The creator pin, the epoch and the removal branch follow in
// groupStateAction, which must still run after this.
export function verifyGroupStateFromSender(
  state: GroupStatePayload,
  senderFingerprint: string,
  held?: HeldGroupAuthority,
): boolean {
  const signerFingerprint = groupStateSigner(state);
  if (senderFingerprint !== signerFingerprint) return false;
  if (held === undefined) {
    return (
      isGroupAdmin(state, signerFingerprint) && verifyGroupState(state, {})
    );
  }
  const authorizedAdmins = [
    held.creatorFingerprint,
    ...(held.adminFingerprints ?? []),
  ];
  if (!authorizedAdmins.includes(signerFingerprint)) return false;
  const storedSigner = held.members.find(
    (m) => m.fingerprint === signerFingerprint,
  );
  if (storedSigner === undefined) return false;
  return verifyGroupState(state, {
    authorizedAdmins,
    pinnedSignerSigningKey: storedSigner.signingKey,
  });
}

// TLVs in bitchat's order: the v1 fields and 0x07, then 0x08 when a member
// has a Nostr key, then 0x09 to 0x0B for a v2 state, then 0x0C.
export function encodeGroupState(
  payload: GroupStatePayload,
): Uint8Array | null {
  const rosterBlob = encodeRoster(payload.members);
  const fp = groupFingerprintBytes(payload.creatorFingerprint);
  if (rosterBlob === null || fp === null) return null;
  try {
    const parts = [
      putGroupTLV(StateField.GROUP_ID, payload.groupID),
      putGroupTLV(StateField.NAME, enc.encode(payload.name)),
      putGroupTLV(StateField.KEY, payload.key),
      putGroupTLV(StateField.EPOCH, encodeGroupU32(payload.epoch)),
      putGroupTLV(StateField.ROSTER, rosterBlob),
      putGroupTLV(StateField.CREATOR_FINGERPRINT, fp),
      putGroupTLV(StateField.SIGNATURE, payload.signature),
    ];
    const routingBlob = encodeMemberRouting(payload.members);
    if (routingBlob !== null) {
      parts.push(putGroupTLV(StateField.MEMBER_ROUTING, routingBlob));
    }
    if (usesV2Signing(payload)) {
      const admins = encodeAdminFingerprints(groupAdmins(payload));
      if (admins !== null) {
        parts.push(putGroupTLV(StateField.ADMIN_FINGERPRINTS, admins));
      }
      const signer = groupFingerprintBytes(groupStateSigner(payload));
      if (signer !== null) {
        parts.push(putGroupTLV(StateField.SIGNER_FINGERPRINT, signer));
      }
      parts.push(
        putGroupTLV(
          StateField.CREW_MODE,
          new Uint8Array([payload.crewModeEnabled === true ? 0x01 : 0x00]),
        ),
      );
    }
    if (payload.signatureV3?.length === GROUP_SIGNATURE_LENGTH) {
      parts.push(putGroupTLV(StateField.SIGNATURE_V3, payload.signatureV3));
    }
    return concatBytes(...parts);
  } catch {
    return null;
  }
}

// Decodes every defined field. A decoded state always carries
// adminFingerprints, signerFingerprint and crewModeEnabled, defaulted to the
// creator-only v1 values when the wire leaves them out.
export function decodeGroupState(data: Uint8Array): GroupStatePayload | null {
  const fields = parseGroupTLV(data);
  if (fields === null) return null;
  let groupID: Uint8Array | undefined;
  let name: string | undefined;
  let key: Uint8Array | undefined;
  let epoch: number | null | undefined;
  let members: GroupMember[] | null | undefined;
  let creatorFingerprint: string | undefined;
  let signature: Uint8Array | undefined;
  let signatureV3: Uint8Array | undefined;
  let rawMemberRouting: Uint8Array | undefined;
  let routing = new Map<string, string>();
  let adminFingerprints: string[] | undefined;
  let signerFingerprint: string | undefined;
  let crewModeEnabled = false;

  for (const { type, value } of fields) {
    switch (type) {
      case StateField.GROUP_ID:
        if (value.length === GROUP_ID_LENGTH) groupID = value;
        break;
      case StateField.NAME:
        name = utf8(value);
        break;
      case StateField.KEY:
        if (value.length === GROUP_KEY_LENGTH) key = value;
        break;
      case StateField.EPOCH:
        epoch = decodeGroupU32(value);
        break;
      case StateField.ROSTER:
        members = decodeRoster(value);
        break;
      case StateField.CREATOR_FINGERPRINT:
        if (value.length === GROUP_FINGERPRINT_LENGTH) {
          creatorFingerprint = bytesToHex(value);
        }
        break;
      case StateField.SIGNATURE:
        if (value.length === GROUP_SIGNATURE_LENGTH) signature = value;
        break;
      case StateField.MEMBER_ROUTING: {
        if (rawMemberRouting !== undefined) return null;
        const decoded = decodeMemberRouting(value);
        if (decoded === null || decoded.size === 0) return null;
        rawMemberRouting = value;
        routing = decoded;
        break;
      }
      case StateField.ADMIN_FINGERPRINTS:
        adminFingerprints = decodeAdminFingerprints(value);
        break;
      case StateField.SIGNER_FINGERPRINT:
        if (value.length === GROUP_FINGERPRINT_LENGTH) {
          signerFingerprint = bytesToHex(value);
        }
        break;
      case StateField.CREW_MODE:
        if (value.length === 1) crewModeEnabled = value[0] === 0x01;
        break;
      case StateField.SIGNATURE_V3:
        if (
          value.length !== GROUP_SIGNATURE_LENGTH ||
          signatureV3 !== undefined
        ) {
          return null;
        }
        signatureV3 = value;
        break;
      default:
        break;
    }
  }
  if (
    groupID === undefined ||
    name === undefined ||
    key === undefined ||
    epoch === undefined ||
    epoch === null ||
    epoch < 1 ||
    epoch > GROUP_MAX_EPOCH ||
    members === undefined ||
    members === null ||
    members.length === 0 ||
    creatorFingerprint === undefined ||
    signature === undefined
  ) {
    return null;
  }
  if (rawMemberRouting !== undefined) {
    for (const m of members) {
      const pub = routing.get(m.fingerprint);
      if (pub !== undefined) m.nostrPubkeyHex = pub;
    }
    // Only a canonical map binds: one entry per roster member, in roster
    // order, and never without the v3 signature that covers it.
    const canonical = encodeMemberRouting(members);
    if (
      canonical === null ||
      !equalBytes(canonical, rawMemberRouting) ||
      signatureV3 === undefined
    ) {
      return null;
    }
  }
  const admins = adminFingerprints ?? [creatorFingerprint];
  if (
    !keepsCreator({ creatorFingerprint, adminFingerprints: admins, members })
  ) {
    return null;
  }
  return {
    groupID,
    name,
    key,
    epoch,
    members,
    creatorFingerprint,
    adminFingerprints: admins,
    signerFingerprint: signerFingerprint ?? creatorFingerprint,
    crewModeEnabled,
    signature,
    ...(signatureV3 === undefined ? {} : { signatureV3 }),
  };
}

// ---- group message envelope (0x25) ----

enum EnvField {
  GROUP_ID = 0x01,
  EPOCH = 0x02,
  NONCE = 0x03,
  CIPHERTEXT = 0x04,
}

export function encodeGroupEnvelope(env: GroupMessageEnvelope): Uint8Array {
  return concatBytes(
    putGroupTLV(EnvField.GROUP_ID, env.groupID),
    putGroupTLV(EnvField.EPOCH, encodeGroupU32(env.epoch)),
    putGroupTLV(EnvField.NONCE, env.nonce),
    putGroupTLV(EnvField.CIPHERTEXT, env.ciphertext),
  );
}

export function decodeGroupEnvelope(
  data: Uint8Array,
): GroupMessageEnvelope | null {
  const fields = parseGroupTLV(data);
  if (fields === null) return null;
  let groupID: Uint8Array | undefined;
  let epoch: number | null | undefined;
  let nonce: Uint8Array | undefined;
  let ciphertext: Uint8Array | undefined;
  for (const { type, value } of fields) {
    switch (type) {
      case EnvField.GROUP_ID:
        if (value.length === GROUP_ID_LENGTH) groupID = value;
        break;
      case EnvField.EPOCH:
        epoch = decodeGroupU32(value);
        break;
      case EnvField.NONCE:
        if (value.length === NONCE_LENGTH) nonce = value;
        break;
      case EnvField.CIPHERTEXT:
        if (value.length > 0) ciphertext = value;
        break;
      default:
        break;
    }
  }
  if (
    groupID === undefined ||
    epoch === undefined ||
    epoch === null ||
    nonce === undefined ||
    ciphertext === undefined
  ) {
    return null;
  }
  return { groupID, epoch, nonce, ciphertext };
}

// ---- member Nostr binding ----

function groupNostrBindingContent(
  senderSigningKey: Uint8Array,
  nostrPubkey: Uint8Array,
): Uint8Array {
  return concatBytes(NOSTR_BIND_DOMAIN, senderSigningKey, nostrPubkey);
}

// The proof a member attaches to its sealed messages so the group learns its
// Nostr route. Both private keys stay with the caller.
export function makeSignedNostrBinding(
  senderSigningKey: Uint8Array,
  senderSigningPrivKey: Uint8Array,
  nostrSecretKey: Uint8Array,
): SignedNostrBinding | null {
  if (senderSigningKey.length !== SIGNING_KEY_LENGTH) return null;
  let nostrPubkey: Uint8Array;
  try {
    nostrPubkey = schnorr.getPublicKey(nostrSecretKey);
  } catch {
    return null;
  }
  const content = groupNostrBindingContent(senderSigningKey, nostrPubkey);
  const ed25519Signature = ed25519.sign(content, senderSigningPrivKey);
  const schnorrSignature = schnorr.sign(
    sha256(content),
    nostrSecretKey,
    crypto.getRandomValues(new Uint8Array(32)),
  );
  return { nostrPubkey, ed25519Signature, schnorrSignature };
}

export function verifySignedNostrBinding(
  binding: SignedNostrBinding,
  senderSigningKey: Uint8Array,
): boolean {
  if (
    senderSigningKey.length !== SIGNING_KEY_LENGTH ||
    binding.nostrPubkey.length !== NOSTR_PUBKEY_LENGTH ||
    binding.ed25519Signature.length !== GROUP_SIGNATURE_LENGTH ||
    binding.schnorrSignature.length !== GROUP_SIGNATURE_LENGTH
  ) {
    return false;
  }
  const content = groupNostrBindingContent(
    senderSigningKey,
    binding.nostrPubkey,
  );
  if (!verifyEd25519(binding.ed25519Signature, content, senderSigningKey)) {
    return false;
  }
  try {
    return schnorr.verify(
      binding.schnorrSignature,
      sha256(content),
      binding.nostrPubkey,
    );
  } catch {
    return false;
  }
}

// ---- message crypto ----

// 0x0A to 0x0C are bitchat's Crew Radar telemetry, which Airhop skips.
enum InnerField {
  MESSAGE_ID = 0x01,
  SENDER_SIGNING_KEY = 0x02,
  SENDER_NICKNAME = 0x03,
  TIMESTAMP = 0x04,
  CONTENT = 0x05,
  SIGNATURE = 0x06,
  SENDER_NOSTR_PUBKEY = 0x07,
  SENDER_NOSTR_SIGNING_SIG = 0x08,
  SENDER_NOSTR_SCHNORR_SIG = 0x09,
  SIGNATURE_V2 = 0x0d,
}

export function groupMessageSigningContent(
  groupID: Uint8Array,
  epoch: number,
  messageID: string,
  timestampMs: number,
  content: string,
): Uint8Array {
  return concatBytes(
    MSG_DOMAIN,
    groupID,
    encodeGroupU32(epoch),
    enc.encode(messageID),
    encodeGroupU64(timestampMs),
    enc.encode(content),
  );
}

function lengthPrefixed(bytes: Uint8Array): Uint8Array {
  return concatBytes(encodeGroupU32(bytes.length), bytes);
}

// v2 binds the nickname and prefixes every variable field with a u32 length,
// so neither the name nor a field boundary can shift under one signature.
function groupMessageSigningContentV2(
  groupID: Uint8Array,
  epoch: number,
  messageID: string,
  senderNickname: string,
  timestampMs: number,
  content: string,
): Uint8Array {
  return concatBytes(
    MSG_DOMAIN_V2,
    groupID,
    encodeGroupU32(epoch),
    lengthPrefixed(enc.encode(messageID)),
    lengthPrefixed(enc.encode(senderNickname)),
    encodeGroupU64(timestampMs),
    lengthPrefixed(enc.encode(content)),
  );
}

// Seal a group message into a 0x25 payload, signed v1 (0x06) and v2 (0x0D),
// with the Nostr binding when one is given.
// Returns null on encode failure.
export function sealGroupMessage(args: {
  content: string;
  messageID: string;
  senderNickname: string;
  senderSigningKey: Uint8Array;
  senderSigningPrivKey: Uint8Array;
  senderNostrBinding?: SignedNostrBinding;
  timestampMs: number;
  groupID: Uint8Array;
  epoch: number;
  key: Uint8Array;
}): Uint8Array | null {
  const signature = ed25519.sign(
    groupMessageSigningContent(
      args.groupID,
      args.epoch,
      args.messageID,
      args.timestampMs,
      args.content,
    ),
    args.senderSigningPrivKey,
  );
  const signatureV2 = ed25519.sign(
    groupMessageSigningContentV2(
      args.groupID,
      args.epoch,
      args.messageID,
      args.senderNickname,
      args.timestampMs,
      args.content,
    ),
    args.senderSigningPrivKey,
  );
  let inner: Uint8Array;
  try {
    const parts = [
      putGroupTLV(InnerField.MESSAGE_ID, enc.encode(args.messageID)),
      putGroupTLV(InnerField.SENDER_SIGNING_KEY, args.senderSigningKey),
      putGroupTLV(InnerField.SENDER_NICKNAME, enc.encode(args.senderNickname)),
      putGroupTLV(InnerField.TIMESTAMP, encodeGroupU64(args.timestampMs)),
      putGroupTLV(InnerField.CONTENT, enc.encode(args.content)),
      putGroupTLV(InnerField.SIGNATURE, signature),
      putGroupTLV(InnerField.SIGNATURE_V2, signatureV2),
    ];
    const binding = args.senderNostrBinding;
    if (
      binding !== undefined &&
      binding.nostrPubkey.length === NOSTR_PUBKEY_LENGTH &&
      binding.ed25519Signature.length === GROUP_SIGNATURE_LENGTH &&
      binding.schnorrSignature.length === GROUP_SIGNATURE_LENGTH
    ) {
      parts.push(
        putGroupTLV(InnerField.SENDER_NOSTR_PUBKEY, binding.nostrPubkey),
        putGroupTLV(
          InnerField.SENDER_NOSTR_SIGNING_SIG,
          binding.ed25519Signature,
        ),
        putGroupTLV(
          InnerField.SENDER_NOSTR_SCHNORR_SIG,
          binding.schnorrSignature,
        ),
      );
    }
    inner = concatBytes(...parts);
  } catch {
    return null;
  }
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_LENGTH));
  const aad = concatBytes(args.groupID, encodeGroupU32(args.epoch));
  const ciphertext = chacha20poly1305(args.key, nonce, aad).encrypt(inner);
  return encodeGroupEnvelope({
    groupID: args.groupID,
    epoch: args.epoch,
    nonce,
    ciphertext,
  });
}

// Open + verify a group message envelope with the epoch key. Roster membership
// of the sender is the CALLER's check. This only proves the author holds
// senderSigningKey. Both the v1 and the v2 signature are required. Returns null
// on any failure.
export function openGroupMessage(
  env: GroupMessageEnvelope,
  key: Uint8Array,
): GroupMessagePlaintext | null {
  if (env.ciphertext.length <= TAG_LENGTH) return null;
  const aad = concatBytes(env.groupID, encodeGroupU32(env.epoch));
  let inner: Uint8Array;
  try {
    inner = chacha20poly1305(key, env.nonce, aad).decrypt(env.ciphertext);
  } catch {
    return null;
  }
  const fields = parseGroupTLV(inner);
  if (fields === null) return null;
  let messageID: string | undefined;
  let senderSigningKey: Uint8Array | undefined;
  let senderNickname: string | undefined;
  let timestampMs: number | null | undefined;
  let content: string | undefined;
  let signature: Uint8Array | undefined;
  let signatureV2: Uint8Array | undefined;
  let nostrPubkey: Uint8Array | undefined;
  let nostrSigningSig: Uint8Array | undefined;
  let nostrSchnorrSig: Uint8Array | undefined;
  for (const { type, value } of fields) {
    switch (type) {
      case InnerField.MESSAGE_ID:
        messageID = utf8(value);
        break;
      case InnerField.SENDER_SIGNING_KEY:
        if (value.length === SIGNING_KEY_LENGTH) senderSigningKey = value;
        break;
      case InnerField.SENDER_NICKNAME:
        senderNickname = utf8(value);
        break;
      case InnerField.TIMESTAMP:
        timestampMs = decodeGroupU64(value);
        break;
      case InnerField.CONTENT:
        content = utf8(value);
        break;
      case InnerField.SIGNATURE:
        if (value.length === GROUP_SIGNATURE_LENGTH) signature = value;
        break;
      case InnerField.SIGNATURE_V2:
        if (value.length === GROUP_SIGNATURE_LENGTH) signatureV2 = value;
        break;
      case InnerField.SENDER_NOSTR_PUBKEY:
        if (value.length === NOSTR_PUBKEY_LENGTH) nostrPubkey = value;
        break;
      case InnerField.SENDER_NOSTR_SIGNING_SIG:
        if (value.length === GROUP_SIGNATURE_LENGTH) nostrSigningSig = value;
        break;
      case InnerField.SENDER_NOSTR_SCHNORR_SIG:
        if (value.length === GROUP_SIGNATURE_LENGTH) nostrSchnorrSig = value;
        break;
      default:
        break;
    }
  }
  // An ID with a control character is refused.
  if (
    messageID === undefined ||
    messageID.length === 0 ||
    /[\u0000-\u001f\u007f]/u.test(messageID) ||
    senderSigningKey === undefined ||
    senderNickname === undefined ||
    timestampMs === undefined ||
    timestampMs === null ||
    content === undefined ||
    signature === undefined ||
    signatureV2 === undefined
  ) {
    return null;
  }
  const signingContent = groupMessageSigningContent(
    env.groupID,
    env.epoch,
    messageID,
    timestampMs,
    content,
  );
  if (!verifyEd25519(signature, signingContent, senderSigningKey)) return null;
  const signingContentV2 = groupMessageSigningContentV2(
    env.groupID,
    env.epoch,
    messageID,
    senderNickname,
    timestampMs,
    content,
  );
  if (!verifyEd25519(signatureV2, signingContentV2, senderSigningKey)) {
    return null;
  }
  // A binding that fails either half is dropped, not the message: the route
  // is simply not learned.
  let senderNostrPubkeyHex: string | undefined;
  if (
    nostrPubkey !== undefined &&
    nostrSigningSig !== undefined &&
    nostrSchnorrSig !== undefined &&
    verifySignedNostrBinding(
      {
        nostrPubkey,
        ed25519Signature: nostrSigningSig,
        schnorrSignature: nostrSchnorrSig,
      },
      senderSigningKey,
    )
  ) {
    senderNostrPubkeyHex = bytesToHex(nostrPubkey);
  }
  return {
    messageID,
    senderSigningKey,
    senderNickname,
    timestampMs,
    content,
    ...(senderNostrPubkeyHex === undefined ? {} : { senderNostrPubkeyHex }),
  };
}

export function newGroupID(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(GROUP_ID_LENGTH));
}

export function newGroupKey(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(GROUP_KEY_LENGTH));
}

// ---- Applying an inbound group state ----

// What to do with a group state that has already passed
// verifyGroupStateFromSender.
//
// Pure, so tests can pin the order of the checks.
export type GroupStateAction = "reject" | "remove" | "apply";

export interface GroupStateContext {
  // The creator fingerprint of the group we already hold under this ID, or
  // undefined when this is the first time we have seen it.
  heldCreatorFingerprint?: string;
  // The roster, whose signing keys are pinned, and the epoch we hold, for the
  // same group.
  heldMembers?: readonly GroupMember[];
  heldEpoch?: number;
  // The epoch key we hold, to settle two admins rotating to the same epoch.
  heldKey?: Uint8Array;
  // Our own group fingerprint and signing key, to find ourselves in the roster.
  myFingerprint: string;
  mySigningKey: Uint8Array;
}

// Byte-wise lexicographic order, as Swift's lexicographicallyPrecedes.
function precedes(a: Uint8Array, b: Uint8Array): boolean {
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) {
    if (a[i] !== b[i]) return a[i] < b[i];
  }
  return a.length < b.length;
}

// Decide what an inbound state means for us. The order is the security
// property:
//
//   1. Creator first, by fingerprint and by signing key. Everything the caller
//      checked is satisfied by an attacker who names themselves creator:
//      verifyGroupState looks the signing key up inside the roster it is
//      verifying, and the sender-is-signer test then passes because they are
//      the peer they named. Neither says anything about the group we hold.
//   2. Then the other members' signing keys. A co-admin could otherwise put a
//      key of its own under a member's name, and write as them. Only the
//      creator may correct one, or a phone invited with a false key would
//      refuse every later state from the creator.
//   3. Then staleness. An older epoch, even from the real creator, would
//      otherwise replay a past roster, including one that dropped us. Two
//      co-admins rotating to the same epoch make different keys. The smaller
//      key wins, so every member converges whatever the arrival order. A
//      removal notice carries no real key, so it takes no part in that.
//   4. Then removal. A roster that omits us is an admin dropping us.
//   5. Then apply, if it lists us under our own signing key. Under any other,
//      the members would refuse what we post.
//
// Running 4 before 1 gives a silent eviction primitive. A group ID rides in the
// clear on every group message so relays can carry group traffic, so anyone who
// has seen one could craft a state naming themselves creator with a roster that
// omits the victim, and the victim's client would destroy its own key and drop
// the room.
export function groupStateAction(
  state: Pick<GroupStatePayload, "creatorFingerprint" | "members" | "epoch"> &
    Partial<Pick<GroupStatePayload, "key" | "signerFingerprint">>,
  ctx: GroupStateContext,
): GroupStateAction {
  if (
    ctx.heldCreatorFingerprint !== undefined &&
    ctx.heldCreatorFingerprint !== state.creatorFingerprint
  ) {
    return "reject";
  }
  const fromCreator = groupStateSigner(state) === state.creatorFingerprint;
  for (const held of ctx.heldMembers ?? []) {
    const isCreator = held.fingerprint === state.creatorFingerprint;
    if (fromCreator && !isCreator) continue;
    const named = state.members.find((m) => m.fingerprint === held.fingerprint);
    if (named === undefined) {
      if (isCreator) return "reject";
      continue;
    }
    if (!equalBytes(named.signingKey, held.signingKey)) return "reject";
  }
  if (
    ctx.heldEpoch !== undefined &&
    (state.epoch < ctx.heldEpoch ||
      state.epoch - ctx.heldEpoch > GROUP_MAX_EPOCH_STEP)
  ) {
    return "reject";
  }
  const isNotice =
    state.key !== undefined && equalBytes(state.key, REMOVAL_NOTICE_KEY);
  if (
    !isNotice &&
    ctx.heldEpoch !== undefined &&
    state.epoch === ctx.heldEpoch &&
    ctx.heldKey !== undefined &&
    state.key !== undefined &&
    !equalBytes(state.key, ctx.heldKey) &&
    !precedes(state.key, ctx.heldKey)
  ) {
    return "reject";
  }
  const me = state.members.find((m) => m.fingerprint === ctx.myFingerprint);
  if (me === undefined) {
    // Only a group we hold can be removed. A roster that never included us is
    // not an eviction.
    return ctx.heldCreatorFingerprint === undefined ? "reject" : "remove";
  }
  if (isNotice || !equalBytes(me.signingKey, ctx.mySigningKey)) return "reject";
  return "apply";
}
