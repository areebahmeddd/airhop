// Binary encode/decode for the packet wire format.
//
// Each side decodes the other's packets and verifies their signatures
// (PROTOCOLS.md section 2.2 covers the compressed case). Two header versions
// coexist:
//
//   v1 header (14 bytes):  version type ttl timestamp(8) flags payloadLen(u16)
//   v2 header (16 bytes):  version type ttl timestamp(8) flags payloadLen(u32)
//
// bitchat emits its core broadcasts (ANNOUNCE, message, leave) as v1 and uses v2
// for file transfer and source-routed packets. We decode both and emit only v2,
// which bitchat decodes for every type.
//
// Variable sections (in order after the fixed header):
//   senderID     (8 bytes, always present)
//   recipientID  (8 bytes, only when hasRecipient = 1, omitted for broadcast)
//   route        (v2 only, hasRoute = 1: [count u8][hopx8]...)
//                NOT counted in payloadLength
//   originalSize (lengthField bytes, only when isCompressed = 1)
//   payload      (compressed bytes when isCompressed, else raw)
//   signature    (64 bytes, only when hasSignature = 1)
// A frame of a padded type is then PKCS#7-padded to the next wire block
// (message-padding.ts).
//
//   timestamp is MILLISECONDS since the Unix epoch.
//   payloadLength = payload bytes + (isCompressed ? originalSize field : 0).
//                   It does NOT include the route block.
//
// Signing: encode the packet with ttl=0, isRSR cleared and no signature, pad it
// by the SIGNING block rule, then Ed25519-sign. Receivers re-encode identically
// to verify. Clearing TTL lets relays decrement it, and clearing isRSR lets a
// packet be re-tagged as a solicited sync response, without invalidating the
// signature.
import { ed25519 } from "@noble/curves/ed25519.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { concatBytes } from "@noble/hashes/utils.js";
import {
  optimalBlockSize,
  pad,
  signingBlockSize,
  unpad,
} from "./message-padding";
import { compress, decompress, shouldCompress } from "./packet-compression";
import { PacketType } from "./packet-type";
import { maxDeflateRatio, maxPayloadBytes } from "./payload-limits";

// Re-exported so the codec stays the one import for everything about a frame.
export { PacketType };

// Flag bit values: must match bitchat's exactly.
export const Flags = {
  HAS_RECIPIENT: 0x01, // bit 0: recipientID field is present (unicast)
  SIGNED: 0x02, // bit 1: 64-byte Ed25519 signature is appended
  COMPRESSED: 0x04, // bit 2: raw-DEFLATE payload, preceded by originalSize
  HAS_ROUTE: 0x08, // bit 3: source-route hop list is present
  IS_RSR: 0x10, // bit 4: packet is a solicited sync response
} as const;

// Broadcast sentinel: all-zeros recipientID.
// The encoder omits the recipientID field (and clears HAS_RECIPIENT) when it
// detects an all-zeros recipient. Decoders set recipientID to BROADCAST_ID when
// HAS_RECIPIENT is not set, preserving the isBroadcast() helper contract. Other
// implementations use an all-0xFF sentinel instead (see isBroadcast()).
export const BROADCAST_ID = new Uint8Array(8);

export const V1_HEADER_SIZE = 14; // 2-byte payload length
export const V2_HEADER_SIZE = 16; // 4-byte payload length (+ optional route)
export const SENDER_ID_SIZE = 8;
const RECIPIENT_ID_SIZE = 8;
const SIGNATURE_SIZE = 64;
// Shortest decodable frame: the smaller (v1) header plus a senderID.
const MIN_DECODE_SIZE = V1_HEADER_SIZE + SENDER_ID_SIZE; // 22 bytes

// Fixed-header field positions (identical up to flags for v1 and v2).
const TTL_OFFSET = 2; // u8
const FLAGS_OFFSET = 11; // u8

// The payload exactly as it arrived, recorded by decodePacket.
//
// DEFLATE output is not canonical. bitchat compresses with Apple's
// compression_encode_buffer and Airhop with pako. Each inflates the other's
// streams, but neither reproduces the other's bytes, and the size check in
// compress() can even make them disagree on whether to compress at all. Since
// signatures cover the re-encoded packet, a re-encode must reproduce the
// originator's exact bytes. Keeping the wire form does that without
// recompressing, which is what makes both foreign-packet verification and
// relaying work: a relay re-encodes, and recompressing would substitute its own
// bytes and break verification for every node downstream.
export interface WirePayload {
  bytes: Uint8Array; // as transmitted (compressed iff `compressed`)
  compressed: boolean; // whether the originator compressed it
  // The exact `payload` array these bytes decode to. The encoder reuses the wire
  // form only when this is reference-identical to the packet's `payload`, so a
  // rewritten payload falls back to compressing. Without that binding, a
  // same-length payload swap would be signed against the pre-swap bytes and
  // verify anyway.
  forPayload: Uint8Array;
}

export interface Packet {
  type: PacketType;
  ttl: number;
  // Flags byte. Use Flags.* constants. HAS_RECIPIENT / HAS_ROUTE / IS_RSR /
  // COMPRESSED are all derived by the encoder from the struct fields. Only
  // SIGNED is honored as an input (set it before signPacket).
  flags: number;
  senderID: Uint8Array; // 8 bytes
  recipientID: Uint8Array; // 8 bytes (all-zeros = broadcast)
  timestamp: number; // MILLISECONDS since epoch (u64 on wire, safe up to 2^53)
  signature: Uint8Array; // 64 bytes (zeros when unsigned)
  payload: Uint8Array; // decoded (decompressed) payload
  // Wire header version. The decoder reports what it read, and the encoder
  // defaults to 2.
  version?: number;
  // Optional fields: encoder derives HAS_ROUTE and IS_RSR flags from these.
  isRSR?: boolean;
  route?: readonly Uint8Array[]; // intermediate hop peerIDs, each 8 bytes
  // Set by decodePacket only. When present the encoder reuses these bytes
  // verbatim instead of compressing `payload` again. Never set it by hand on a
  // packet you built: it is keyed to `payload` and the encoder discards it if
  // the two disagree.
  wirePayload?: WirePayload;
}

// Hand a packet to the transport, fire and forget.
//
// Returns void deliberately: these are floods with no per-packet outcome. A
// transport that can refuse a write needs a type that says so, which is
// file-transfer-service's Paced* pair.
export type SendFn = (packet: Packet) => void;

// Timestamps are u64 on the wire but JS numbers, so these two are exact only up
// to Number.MAX_SAFE_INTEGER (2^53-1), which is centuries of milliseconds.
function writeU64BE(view: DataView, offset: number, n: number): void {
  const hi = Math.floor(n / 0x100000000) >>> 0;
  const lo = n >>> 0;
  view.setUint32(offset, hi, false);
  view.setUint32(offset + 4, lo, false);
}

function readU64BE(view: DataView, offset: number): number {
  const hi = view.getUint32(offset, false);
  const lo = view.getUint32(offset + 4, false);
  return hi * 0x100000000 + lo;
}

function headerSizeFor(version: number): number | null {
  if (version === 1) return V1_HEADER_SIZE;
  if (version === 2) return V2_HEADER_SIZE;
  return null;
}

// Whether a packet of this type is padded to a fixed block on the wire.
//
// Two different things are called padding here. The signing preimage is always
// padded, for every type and by its own block rule. signingBytes() does that
// and this function has no part in it. The outbound frame is padded only where
// its length would leak something, which is what this decides.
//
// Padding hides plaintext length behind ciphertext length. On a type whose size
// is already public it buys nothing and costs airtime on a ~18 KiB/s radio: a
// 41-byte PING becomes 256 bytes, and a 298-byte voice burst becomes 512, the
// whole fragment frame budget and past most negotiated MTUs. For voice that
// would push bursts into the fragment scheduler, which the 210-byte burst
// budget exists to avoid.
export function padsBLEFrame(type: PacketType): boolean {
  switch (type) {
    // Noise transport and handshake frames: ciphertext length is message
    // length. These are the two bitchat pads, and the set has to match.
    case PacketType.NOISE_ENCRYPTED:
    case PacketType.NOISE_HANDSHAKE:
    // Airhop's private channel, in the same class. bitchat drops it as
    // unknown, so padding it costs no compatibility.
    case PacketType.CHANNEL_ENC:
      return true;
    default:
      // Everything else is public, already length-bounded, or time-critical.
      return false;
  }
}

// The payload bytes a packet travels as: compressed when that pays, with the
// original size beside them so the receiver can restore it.
//
// A decoded packet carries its wire form, reused so that re-encoding
// reproduces the originator's bytes exactly (see WirePayload). It is trusted
// only while it still describes `payload`, so a caller that swapped the payload
// out falls back to compressing rather than emitting a mismatched frame.
function wireForm(p: Packet): { bytes: Uint8Array; compressed: boolean } {
  const plain = { bytes: p.payload, compressed: false };
  // The originalSize field is version-sized, so a size this version cannot
  // express goes uncompressed rather than truncated. Reachable with a wire form
  // only if a caller re-encodes a v2 frame as v1, which nothing does.
  const fits =
    p.payload.length <= ((p.version ?? 2) === 2 ? 0xffffffff : 0xffff);
  const wire = p.wirePayload;
  if (wire !== undefined && wire.forPayload === p.payload) {
    // Not compressed on the wire: do NOT consult shouldCompress. The
    // originator decided not to compress, and re-deriving that decision with a
    // different encoder can disagree at the size check.
    if (!wire.compressed) return plain;
    if (fits) return { bytes: wire.bytes, compressed: true };
  }
  if (!fits || !shouldCompress(p.payload)) return plain;
  const c = compress(p.payload);
  if (c === null || p.payload.length > c.length * maxDeflateRatio(p.type)) {
    return plain;
  }
  return { bytes: c, compressed: true };
}

// Encode a packet to the binary wire format.
//
// `padding` defaults to the per-type wire policy above and, when on, pads to
// the wire block. signingBytes() encodes unpadded and applies the signing block
// itself.
export function encodePacket(
  p: Packet,
  padding = padsBLEFrame(p.type),
): Uint8Array {
  const version = p.version ?? 2;
  const lengthFieldBytes = version === 2 ? 4 : 2;
  const headerSize = version === 2 ? V2_HEADER_SIZE : V1_HEADER_SIZE;

  const { bytes: payload, compressed: isCompressed } = wireForm(p);
  const originalSize = p.payload.length;

  const isBcast = p.recipientID.every((b) => b === 0);
  const hasRecipient = !isBcast;
  const isSigned = (p.flags & Flags.SIGNED) !== 0;
  // Route is v2-only.
  const route = version >= 2 ? (p.route ?? []) : [];
  const hasRoute = route.length > 0;
  const isRSR = p.isRSR === true;

  let wireFlags = 0;
  if (hasRecipient) wireFlags |= Flags.HAS_RECIPIENT;
  if (isSigned) wireFlags |= Flags.SIGNED;
  if (isCompressed) wireFlags |= Flags.COMPRESSED;
  if (hasRoute) wireFlags |= Flags.HAS_ROUTE;
  if (isRSR) wireFlags |= Flags.IS_RSR;

  const routeBytes = hasRoute ? 1 + route.length * SENDER_ID_SIZE : 0;
  const originalSizeFieldBytes = isCompressed ? lengthFieldBytes : 0;
  // payloadLength counts the payload and the compression preamble, NOT the route.
  const payloadDataSize = payload.length + originalSizeFieldBytes;

  let size = headerSize + SENDER_ID_SIZE;
  if (hasRecipient) size += RECIPIENT_ID_SIZE;
  size += routeBytes;
  size += payloadDataSize;
  if (isSigned) size += SIGNATURE_SIZE;

  const buf = new Uint8Array(size);
  const view = new DataView(buf.buffer);
  let off = 0;

  buf[off++] = version;
  buf[off++] = p.type;
  buf[off++] = p.ttl;
  writeU64BE(view, off, p.timestamp);
  off += 8;
  buf[off++] = wireFlags;
  if (version === 2) {
    view.setUint32(off, payloadDataSize, false);
    off += 4;
  } else {
    view.setUint16(off, payloadDataSize, false);
    off += 2;
  }

  buf.set(p.senderID.slice(0, 8), off);
  off += 8;
  if (hasRecipient) {
    buf.set(p.recipientID.slice(0, 8), off);
    off += 8;
  }
  if (hasRoute) {
    buf[off++] = route.length;
    for (const hop of route) {
      buf.set(hop.slice(0, 8), off);
      off += 8;
    }
  }
  if (isCompressed) {
    if (version === 2) {
      view.setUint32(off, originalSize, false);
      off += 4;
    } else {
      view.setUint16(off, originalSize, false);
      off += 2;
    }
  }
  buf.set(payload, off);
  off += payload.length;
  if (isSigned) {
    buf.set(p.signature.slice(0, 64), off);
  }

  if (padding) {
    return pad(buf, optimalBlockSize(buf.length));
  }
  return buf;
}

export function decodePacket(raw: Uint8Array): Packet | null {
  // Decode as-is first, for an unpadded frame, then retry after stripping
  // PKCS#7 padding.
  const direct = decodeCore(raw);
  if (direct !== null) return direct;
  const unpadded = unpad(raw);
  if (unpadded.length === raw.length) return null;
  return decodeCore(unpadded);
}

function decodeCore(raw: Uint8Array): Packet | null {
  if (raw.length < MIN_DECODE_SIZE) return null;
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);

  const version = raw[0];
  const headerSize = headerSizeFor(version);
  if (headerSize === null) return null;
  const lengthFieldBytes = version === 2 ? 4 : 2;
  if (raw.length < headerSize + SENDER_ID_SIZE) return null;

  const type = raw[1] as PacketType;
  const ttl = raw[TTL_OFFSET];
  const timestamp = readU64BE(view, 3);
  const flags = raw[FLAGS_OFFSET];
  const payloadLen =
    version === 2 ? view.getUint32(12, false) : view.getUint16(12, false);
  // Checked before anything is allocated, for compressed and plain payloads
  // alike. See payload-limits.ts.
  const maxPayload = maxPayloadBytes(type);
  if (payloadLen > maxPayload + lengthFieldBytes) return null;

  const hasRecipient = (flags & Flags.HAS_RECIPIENT) !== 0;
  const hasSig = (flags & Flags.SIGNED) !== 0;
  const isCompressed = (flags & Flags.COMPRESSED) !== 0;
  const hasRoute = version >= 2 && (flags & Flags.HAS_ROUTE) !== 0;
  const isRSR = (flags & Flags.IS_RSR) !== 0;

  let off = headerSize;

  if (off + SENDER_ID_SIZE > raw.length) return null;
  const senderID = raw.slice(off, off + SENDER_ID_SIZE);
  off += SENDER_ID_SIZE;

  let recipientID = BROADCAST_ID;
  if (hasRecipient) {
    if (off + RECIPIENT_ID_SIZE > raw.length) return null;
    recipientID = raw.slice(off, off + RECIPIENT_ID_SIZE);
    off += RECIPIENT_ID_SIZE;
  }

  const route: Uint8Array[] = [];
  if (hasRoute) {
    if (off >= raw.length) return null;
    const count = raw[off++];
    for (let i = 0; i < count; i++) {
      if (off + SENDER_ID_SIZE > raw.length) return null;
      route.push(raw.slice(off, off + SENDER_ID_SIZE));
      off += SENDER_ID_SIZE;
    }
  }

  // Payload: payloadLen covers the payload plus the compression preamble.
  let payload: Uint8Array;
  let wirePayload: WirePayload;
  if (isCompressed) {
    if (payloadLen < lengthFieldBytes) return null;
    // payloadLen is a claim made by the sender. This bounds the read against
    // what actually arrived. DataView throws on an out-of-range read, and a
    // malformed frame must decode to null, never throw: a 24-byte frame
    // declaring COMPRESSED with payloadLength 4 leaves `off` exactly at the end
    // of the buffer.
    if (off + lengthFieldBytes > raw.length) return null;
    const origSize =
      version === 2 ? view.getUint32(off, false) : view.getUint16(off, false);
    off += lengthFieldBytes;
    if (origSize > maxPayload) return null;
    const compressedSize = payloadLen - lengthFieldBytes;
    if (compressedSize <= 0 || off + compressedSize > raw.length) return null;
    if (origSize > compressedSize * maxDeflateRatio(type)) return null;
    const compressed = raw.slice(off, off + compressedSize);
    off += compressedSize;
    const decompressed = decompress(compressed, origSize);
    if (decompressed === null) return null;
    payload = decompressed;
    wirePayload = { bytes: compressed, compressed: true, forPayload: payload };
  } else {
    if (payloadLen > maxPayload || off + payloadLen > raw.length) return null;
    payload = raw.slice(off, off + payloadLen);
    off += payloadLen;
    wirePayload = { bytes: payload, compressed: false, forPayload: payload };
  }

  let signature = new Uint8Array(SIGNATURE_SIZE);
  if (hasSig) {
    if (off + SIGNATURE_SIZE > raw.length) return null;
    signature = raw.slice(off, off + SIGNATURE_SIZE);
  }

  return {
    type,
    ttl,
    flags,
    senderID,
    recipientID,
    timestamp,
    signature,
    payload,
    wirePayload,
    version,
    isRSR: isRSR || undefined,
    route: route.length > 0 ? route : undefined,
  };
}

// The byte string Ed25519 signs and verifies. See the signing note at the top
// of this file.
function signingBytes(p: Packet): Uint8Array {
  const unsigned = encodePacket(
    {
      ...p,
      ttl: 0,
      isRSR: false,
      // Clear SIGNED so the signature field is excluded from the signed bytes.
      flags: p.flags & ~Flags.SIGNED,
      signature: new Uint8Array(SIGNATURE_SIZE),
    },
    false,
  );
  // Padded for every type, whatever the wire policy, and by the signing rule
  // rather than the wire one, which is what the signature covers. Where the two
  // rules part (unsigned encodings of 241 to 255, 497 to 511, 513 to 767, 1009
  // to 1023, 1025 to 1791 off the 256 grid, and 2033 to 2047 bytes), the wire
  // rule would sign a preimage a verifier refuses.
  return pad(unsigned, signingBlockSize(unsigned.length));
}

// Sign a packet. flags must include Flags.SIGNED before calling.
// Returns the 64-byte Ed25519 signature to store in packet.signature.
export function signPacket(p: Packet, signingPrivKey: Uint8Array): Uint8Array {
  return ed25519.sign(signingBytes(p), signingPrivKey);
}

// Verify a packet's Ed25519 signature against the sender's declared public key.
// Returns false if the packet should be dropped silently.
export function verifyPacket(p: Packet, signingPubKey: Uint8Array): boolean {
  if (!(p.flags & Flags.SIGNED)) return false;
  try {
    return ed25519.verify(p.signature, signingBytes(p), signingPubKey);
  } catch {
    return false;
  }
}

// Compute the 16-byte packet ID used for GCS gossip sync.
// Gossip sync exchanges it, so every client computes it the same way:
//   SHA-256(type[1] | senderID[8] | timestamp_u64_BE[8] | payload)[0:16]
export function computePacketId(p: Packet): Uint8Array {
  const tsBuf = new Uint8Array(8);
  writeU64BE(new DataView(tsBuf.buffer), 0, p.timestamp);
  return sha256(
    concatBytes(
      new Uint8Array([p.type]),
      p.senderID.slice(0, 8),
      tsBuf,
      p.payload,
    ),
  ).slice(0, 16);
}

// The 16-byte key the flood router deduplicates on. Local, never on the wire:
//   SHA-256(version[1] | type[1] | senderID[8] | timestamp_u64_BE[8] |
//           recipientID[8] | hopCount[1] | route | signature[64] |
//           compressed[1] | payload)[0:16]
//
// Everything a relay leaves unchanged, because the duplicate set runs before
// any check, and nothing at all checks a sealed packet passing through. Keyed
// on less, a copy with another recipient, a stripped signature or another
// encoding would take the genuine packet's place, and the genuine one would be
// dropped here instead of relayed. TTL and IS_RSR stay out, since relays change
// them.
//
// A signature covers the payload as it travels, so a signed packet hashes that
// form, the same one for our own packet as for its echo. Nothing vouches for
// the encoding of an unsigned one, so it hashes the decoded payload and two
// encodings of it stay one packet.
export function computeSeenKey(p: Packet): Uint8Array {
  const tsBuf = new Uint8Array(8);
  writeU64BE(new DataView(tsBuf.buffer), 0, p.timestamp);
  const route = p.route ?? [];
  const { bytes, compressed } =
    (p.flags & Flags.SIGNED) !== 0
      ? wireForm(p)
      : { bytes: p.payload, compressed: false };
  return sha256(
    concatBytes(
      new Uint8Array([p.version ?? 2, p.type]),
      p.senderID.slice(0, 8),
      tsBuf,
      p.recipientID.slice(0, 8),
      new Uint8Array([route.length]),
      ...route,
      p.signature,
      new Uint8Array([compressed ? 1 : 0]),
      bytes,
    ),
  ).slice(0, 16);
}

export function isForMe(p: Packet, myPeerIDBytes: Uint8Array): boolean {
  for (let i = 0; i < 8; i++) {
    if (p.recipientID[i] !== myPeerIDBytes[i]) return false;
  }
  return true;
}

// Check whether the packet is addressed to everyone rather than to one peer.
//
// Three encodings mean the same thing on the wire, and all three are accepted:
//   - HAS_RECIPIENT clear, recipientID field absent. What this node emits,
//     and what BROADCAST_ID stands in for after decoding.
//   - recipientID all-zeros, the decoded form of the case above.
//   - recipientID all-0xFF with HAS_RECIPIENT set, the broadcast sentinel.
//     Dropping these would silently lose a sender's live voice and public file
//     transfers.
export function isBroadcast(p: Packet): boolean {
  if (!(p.flags & Flags.HAS_RECIPIENT)) return true;
  return (
    p.recipientID.every((b) => b === 0) ||
    p.recipientID.every((b) => b === 0xff)
  );
}
