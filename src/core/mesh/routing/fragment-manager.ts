// Fragment manager: split a packet too large for one BLE frame into frames that
// fit, and reassemble them on the far side.
//
// Wire-compatible with bitchat-ios fragmentation.
//
// Fragment payload layout (inside a FRAGMENT / 0x20 packet):
//   [8 bytes: fragment stream ID (u64 BE, random per original packet)]
//   [2 bytes: fragment index (u16 BE, 0-based)]
//   [2 bytes: total fragment count (u16 BE)]
//   [1 byte:  original packet type]
//   [rest:    fragment data (up to FRAG_DATA_SIZE bytes)]
//
// The "original packet" carried in fragment data is the full 96+ byte wire
// encoding of the original packet (as returned by encodePacket).

import { hexToBytes } from "@noble/hashes/utils.js";
import {
  PacketType,
  SENDER_ID_SIZE,
  V2_HEADER_SIZE,
  decodePacket,
  encodePacket,
  type Packet,
} from "../wire/packet-codec";
import { maxPayloadBytes } from "../wire/payload-limits";

// The Bluetooth ceiling on a single ATT attribute value, and therefore on every
// frame we hand the radio.
//
// This has to be a FRAME budget, not a payload budget. Spent as the latter, 469
// payload bytes plus a 16-byte header, an 8-byte senderID and a 64-byte
// signature encode to 557 bytes, 45 over the limit. Android writes without
// response, so the stack truncates to MTU-3 and the far side's decoder fails
// reading a signature whose last bytes never arrive; iOS falls back to a long
// write, which cannot exceed 512 either. Every fragment of every attachment
// would be discarded before any handler saw it, with no error on either side.
// Live voice would not show it, since a burst is 210 bytes and never fragments.
export const MAX_BLE_FRAME = 512;

// Bytes consumed by the fragment header inside the payload.
const FRAG_HEADER_LEN = 13; // 8 + 2 + 2 + 1

// What the envelope costs around the fragment data, worst case:
//   16  v2 packet header
//    8  senderID
//    8  recipientID, present on a DM fragment (a public one omits it)
//   13  the fragment header above
// Fragments are deliberately unsigned, so no 64-byte signature: authenticity is
// carried by the inner packet, checked after reassembly (verified when signed,
// authenticated by its Noise session when a DM). bitchat does the same, and
// neither side's fragment path inspects one.
const FRAME_OVERHEAD = 16 + 8 + 8 + FRAG_HEADER_LEN; // 45

// Maximum data bytes per fragment, derived so the encoded frame lands exactly on
// the budget. bitchat computes 469 from the same budget with a smaller header
// (bitchat-ios cuts a larger link's limit less 43 instead); being a couple of
// bytes under it costs nothing, because the chunk size is a sender-side choice
// that the receiver never has to agree with.
export const FRAG_DATA_SIZE = MAX_BLE_FRAME - FRAME_OVERHEAD; // 467 bytes

// Max simultaneous reassembly slots. Matches bitchat.
const MAX_CONCURRENT = 128;

// Bytes every assembly together may hold. Each slot is capped by its type's
// frame, so without this 128 slots topped up just inside the idle timeout hold
// over a hundred MiB. Room for seven full 1 MiB files at once, more than a
// Bluetooth room ever carries, since one takes most of a minute at the
// sender's pacing. Reaching it refuses new bytes rather than evicting: freeing
// room by dropping an in-flight stream would hand the sender of junk a way to
// cancel genuine transfers.
const MAX_TOTAL_BYTES = 8 * 1024 * 1024;

// The least data a fragment other than the last may carry. No sender cuts one
// smaller: bitchat-ios never goes under 64 bytes, and Airhop's are
// FRAG_DATA_SIZE. Refusing smaller
// bounds a slot's entries by its byte budget over 64, where empty or tiny
// fragments would pack up to 10,000 map entries into almost no bytes, across
// every slot.
const MIN_NONFINAL_FRAGMENT_BYTES = 64;

// How long a partial assembly may sit SILENT before it is dropped. Measured
// from the last fragment that arrived, not from the first.
//
// That distinction is the whole point. A 512 KiB photo is about 1,120
// fragments, and the sender paces them 25 ms apart to one peer and 30 ms to
// the room, so it cannot arrive in under ~28 seconds; a 1 MiB file takes about
// 56 seconds at the shorter spacing. A timeout on total duration
// would delete the half-built file mid-transfer, and the fragments still coming
// in would start a fresh assembly that could never reach its total, losing the
// file silently. Idle time is the thing that actually means the sender is
// gone.
const TIMEOUT_MS = 30_000;
// And a cap on the whole, far past the slowest real transfer (the 1 MiB file's
// minute), so a sender trickling one fragment every half-minute cannot hold a
// slot and its bytes for good.
const MAX_LIFETIME_MS = 5 * 60_000;

// Everything a frame carries besides its payload: the v2 header, sender and
// recipient, the widest route (255 hops), the compressed-size field, the
// signature and the most padding.
const MAX_FRAME_OVERHEAD_BYTES =
  V2_HEADER_SIZE + 2 * SENDER_ID_SIZE + 1 + 255 * SENDER_ID_SIZE + 4 + 64 + 255;

// An assembly holds no more than the frame its claimed type could decode to,
// so a stream labeled as a public message cannot buffer a file's worth of
// memory. bitchat-ios caps an assembly the same way.
function maxAssemblyBytes(originalType: number): number {
  return maxPayloadBytes(originalType as PacketType) + MAX_FRAME_OVERHEAD_BYTES;
}

const OUTER_TYPE = PacketType.FRAGMENT;

// What the assembly knows about how its packet arrived, which the packet
// itself cannot say. A fragment's freshness says nothing about the packet
// inside it, so the inner packet's own timestamp is what a replay hides behind.
export interface AssemblyInfo {
  // When the first fragment landed. An honest inner packet is stamped before
  // its first fragment leaves, so it dates from no earlier than this less the
  // clock skew, however long the transfer then takes.
  startedAt: number;
  // The one origin every fragment arrived from, or null when they came from
  // more than one (or the caller named none). Only a stream carried by a
  // single link can be attributed to the peer on that link.
  origin: string | null;
  // Whether every fragment carried IS_RSR. A reassembled sync reply passes
  // only when this holds, as bitchat-ios requires, so a fresh stream of
  // unflagged fragments cannot smuggle an old packet in as a solicited reply.
  allRSR: boolean;
}

export type FragmentCallback = (packet: Packet, info: AssemblyInfo) => void;

// Reports reassembly progress as fragments of a stream arrive, so the UI can
// show an incoming-file card before the whole file is here.
export interface FragmentProgress {
  key: string; // assembly key (senderHex_streamHex), stable per stream
  originalType: PacketType; // type of the packet being reassembled
  received: number; // fragments received so far
  total: number; // fragments expected
  receivedBytes: number; // data bytes received so far
}
export type FragmentProgressCallback = (info: FragmentProgress) => void;

// Only the peer ID: fragments are unsigned, so there is no key to hold.
export interface FragmentIdentity {
  peerID: string; // 16 hex chars = 8 bytes
}

// Split `packet` (must be too large to fit in one BLE frame) into fragment
// packets ready to hand to the FloodRouter. `data` is the packet's encoding,
// passed by a caller that already has it so a large file is not compressed
// twice.
export function fragmentPacket(
  packet: Packet,
  identity: FragmentIdentity,
  data: Uint8Array = encodePacket(packet),
): Packet[] {
  if (data.length <= MAX_BLE_FRAME) {
    throw new Error("fragmentPacket called on packet that fits in one frame");
  }

  const total = Math.ceil(data.length / FRAG_DATA_SIZE);
  if (total > 0xffff) throw new Error("Fragment: packet too large to fragment");

  const streamID = crypto.getRandomValues(new Uint8Array(8));
  const senderIDBytes = hexToBytes(identity.peerID);
  const fragments: Packet[] = [];

  for (let i = 0; i < total; i++) {
    // A view: buildFragmentPayload copies it.
    const chunk = data.subarray(i * FRAG_DATA_SIZE, (i + 1) * FRAG_DATA_SIZE);
    const payload = buildFragmentPayload(
      streamID,
      i,
      total,
      packet.type,
      chunk,
    );

    fragments.push({
      type: OUTER_TYPE,
      // Inherited: a public file's fragments must not give away the author
      // its packet hides.
      ttl: packet.ttl,
      flags: 0,
      // bitchat-ios drops a reassembled sync reply unless every fragment
      // carried the flag too. Replies are TTL 0, so it cannot spread.
      isRSR: packet.isRSR,
      senderID: senderIDBytes,
      // Carry the parent's recipient. A DM's fragments addressed to nobody are
      // classified by bitchat as public: it archives sealed private media in its
      // gossip store and re-offers it to third parties, and relays each fragment
      // to every neighbor instead of down the directed path.
      recipientID: packet.recipientID ?? new Uint8Array(8),
      timestamp: Date.now(),
      // Zeros, not a signature: the SIGNED flag is clear, so the encoder omits
      // the 64 bytes entirely.
      signature: new Uint8Array(64),
      payload,
    });
  }

  return fragments;
}

function buildFragmentPayload(
  streamID: Uint8Array,
  index: number,
  total: number,
  originalType: PacketType,
  data: Uint8Array,
): Uint8Array {
  const buf = new Uint8Array(FRAG_HEADER_LEN + data.length);
  const view = new DataView(buf.buffer);
  buf.set(streamID, 0);
  view.setUint16(8, index, false); // BE
  view.setUint16(10, total, false); // BE
  buf[12] = originalType;
  buf.set(data, FRAG_HEADER_LEN);
  return buf;
}

export interface FragmentHeader {
  streamU64: bigint; // 8-byte stream ID as bigint
  index: number;
  total: number;
  originalType: PacketType;
  data: Uint8Array;
}

export function decodeFragmentPayload(
  payload: Uint8Array,
): FragmentHeader | null {
  if (payload.length < FRAG_HEADER_LEN) return null;
  const view = new DataView(
    payload.buffer,
    payload.byteOffset,
    payload.byteLength,
  );

  const hi = view.getUint32(0, false);
  const lo = view.getUint32(4, false);
  const streamU64 = (BigInt(hi) << 32n) | BigInt(lo);

  const index = view.getUint16(8, false);
  const total = view.getUint16(10, false);

  if (total === 0 || total > 10_000 || index >= total) return null;
  // A fragment of a fragment is refused, as bitchat-ios refuses it: no
  // conformant sender cuts one again, and nesting is how a stream would hide
  // its real type from the per-type checks above it.
  if (payload[12] === PacketType.FRAGMENT) return null;
  const dataLength = payload.length - FRAG_HEADER_LEN;
  if (dataLength === 0) return null;
  if (index < total - 1 && dataLength < MIN_NONFINAL_FRAGMENT_BYTES) {
    return null;
  }

  return {
    streamU64,
    index,
    total,
    originalType: payload[12] as PacketType,
    data: payload.slice(FRAG_HEADER_LEN),
  };
}

type AssemblyKey = string; // `${senderHex}_${streamHex}`

interface Assembly {
  // Pinned from the first fragment accepted for this stream, never re-read from
  // a later header. Fragments are unsigned and skip the deduplicator, so both
  // halves of the assembly key are attacker-choosable: anyone in range can emit
  // a fragment claiming any stream. Trusting each arriving header would let one
  // injected packet declare `total = 3` on a ten-fragment stream and hand the
  // receive path a truncated payload as the whole message.
  //
  // A conformant sender restates the same values on every fragment, so holding
  // later headers to these refuses nothing legitimate.
  total: number;
  originalType: PacketType;
  fragments: Map<number, Uint8Array>;
  // When the last fragment landed. Drives the idle timeout; see TIMEOUT_MS.
  updatedAt: number;
  startedAt: number;
  origin: string | null;
  allRSR: boolean;
  byteCount: number;
}

export class FragmentManager {
  // Least recently updated first: an assembly moves to the end on every
  // fragment it takes, so the first entry is the one a new stream evicts.
  private readonly assemblies = new Map<AssemblyKey, Assembly>();
  // The sum of every assembly's byteCount, held to MAX_TOTAL_BYTES.
  private totalBytes = 0;

  // Process a received fragment packet. Calls `onComplete` with the
  // reassembled inner Packet when the last fragment arrives.
  // `fromSenderID` is the 8-byte senderID from the outer fragment packet, and
  // `origin` is an opaque name for where this fragment came from (a link).
  receive(
    fromSenderID: Uint8Array,
    payload: Uint8Array,
    onComplete: FragmentCallback,
    onProgress?: FragmentProgressCallback,
    origin?: string,
    isRSR = false,
  ): void {
    const header = decodeFragmentPayload(payload);
    if (header === null) return;

    const key = buildKey(fromSenderID, header.streamU64);
    this.evictExpired();

    // Refuse a fragment too large to ever be stored before touching the table.
    // Starting an assembly evicts the stalest in-flight stream, so without this
    // a fragment that is about to be rejected anyway is still a one-packet
    // eviction primitive against a full table.
    //
    // One fragment reaches this size despite the 512-byte frame budget because
    // the outer packet may be DEFLATE-compressed and the decoder inflates up to
    // the sender-declared size: ~25 bytes on the wire, megabytes after.
    if (header.data.length > maxAssemblyBytes(header.originalType)) return;
    if (this.totalBytes + header.data.length > MAX_TOTAL_BYTES) return;

    let asm = this.assemblies.get(key);
    if (asm === undefined) {
      if (this.assemblies.size >= MAX_CONCURRENT) {
        // The slot idle longest, not the one started first: a genuine stream
        // refreshes every few tens of milliseconds, so a burst of fresh junk
        // streams evicts each other before it reaches a live transfer.
        const stalest = this.assemblies.keys().next().value;
        if (stalest !== undefined) this.drop(stalest);
      }
      const now = Date.now();
      asm = {
        total: header.total,
        originalType: header.originalType,
        fragments: new Map(),
        updatedAt: now,
        startedAt: now,
        origin: origin ?? null,
        allRSR: true,
        byteCount: 0,
      };
      this.assemblies.set(key, asm);
    } else if (
      header.total !== asm.total ||
      header.originalType !== asm.originalType
    ) {
      // Disagrees with the stream it claims to belong to. Drop the fragment and
      // leave the assembly untouched: the honest sender is still transmitting,
      // and the reply to a forgery is to ignore it, not to destroy what the
      // forgery was aimed at.
      return;
    }

    if (asm.fragments.has(header.index)) return; // duplicate

    if (
      asm.byteCount + header.data.length >
      maxAssemblyBytes(asm.originalType)
    ) {
      // Refuse the fragment, keep the assembly. Deleting the stream here would
      // make one cheap packet a remote kill switch for somebody else's transfer:
      // inflate past the ceiling, aim it at any (sender, streamID) observable
      // on the air, and a 90%-complete photo is gone with no error at either
      // end. A genuinely oversized stream still cannot complete and ages out on
      // the idle timeout like any stalled one.
      return;
    }

    asm.fragments.set(header.index, header.data);
    asm.byteCount += header.data.length;
    this.totalBytes += header.data.length;
    if (asm.origin !== origin) asm.origin = null;
    if (!isRSR) asm.allRSR = false;
    // Progress keeps the assembly alive: a transfer that is still arriving is
    // not a stale one, however long it has been running.
    asm.updatedAt = Date.now();
    this.assemblies.delete(key);
    this.assemblies.set(key, asm);

    onProgress?.({
      key,
      // The pinned type, not this fragment's claim, so an injected packet
      // cannot relabel a transfer mid-flight in the UI.
      originalType: asm.originalType,
      received: asm.fragments.size,
      total: asm.total,
      receivedBytes: asm.byteCount,
    });

    if (asm.fragments.size === asm.total) {
      this.drop(key);
      const parts: Uint8Array[] = [];
      for (let i = 0; i < asm.total; i++) {
        const frag = asm.fragments.get(i);
        if (frag === undefined) return;
        parts.push(frag);
      }
      const raw = concatParts(parts);
      const packet = decodePacket(raw);
      // The type every fragment claimed is what sized the assembly, so a packet
      // that turns out to be something else is refused.
      if (packet !== null && packet.type === asm.originalType) {
        onComplete(packet, {
          startedAt: asm.startedAt,
          origin: asm.origin,
          allRSR: asm.allRSR,
        });
      }
    }
  }

  // Whether this fragment belongs to a stream already being assembled and not
  // yet idle past TIMEOUT_MS. Reads only: the receive path uses it to admit a
  // late fragment of a live transfer, and must not start an assembly doing so.
  continues(fromSenderID: Uint8Array, payload: Uint8Array): boolean {
    const header = decodeFragmentPayload(payload);
    if (header === null) return false;
    const asm = this.assemblies.get(buildKey(fromSenderID, header.streamU64));
    return asm !== undefined && asm.updatedAt >= Date.now() - TIMEOUT_MS;
  }

  // Whether a stream from this sender is still being assembled and not idle
  // past TIMEOUT_MS. The mesh keeps a replaced Noise session decrypting while
  // one is, since a file sealed under it before a rekey can take longer than
  // the session's grace to arrive.
  assemblingFrom(senderID: Uint8Array): boolean {
    const prefix = buildKey(senderID, 0n).split("_")[0] + "_";
    const cutoff = Date.now() - TIMEOUT_MS;
    for (const [key, asm] of this.assemblies) {
      if (key.startsWith(prefix) && asm.updatedAt >= cutoff) return true;
    }
    return false;
  }

  // Purge assemblies that have received nothing for TIMEOUT_MS.
  evictExpired(): void {
    const now = Date.now();
    for (const [key, asm] of this.assemblies) {
      if (
        asm.updatedAt < now - TIMEOUT_MS ||
        asm.startedAt < now - MAX_LIFETIME_MS
      ) {
        this.drop(key);
      }
    }
  }

  private drop(key: AssemblyKey): void {
    const asm = this.assemblies.get(key);
    if (asm === undefined) return;
    this.assemblies.delete(key);
    this.totalBytes -= asm.byteCount;
  }

  get size(): number {
    return this.assemblies.size;
  }

  reset(): void {
    this.assemblies.clear();
    this.totalBytes = 0;
  }
}

function buildKey(senderID: Uint8Array, streamU64: bigint): AssemblyKey {
  let hex = "";
  for (let i = 0; i < 8; i++)
    hex += (senderID[i] ?? 0).toString(16).padStart(2, "0");
  return `${hex}_${streamU64.toString(16).padStart(16, "0")}`;
}

function concatParts(parts: Uint8Array[]): Uint8Array {
  const len = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(len);
  let off = 0;
  for (const p of parts) {
    out.set(p, off);
    off += p.length;
  }
  return out;
}
