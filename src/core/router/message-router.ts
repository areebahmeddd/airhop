// Message router: the peer registry and the Noise-sealed DM send. The full DM
// ladder (Double Ratchet first, then this, then Nostr, a courier and the outbox)
// lives in MeshService.trySendDm; ARCHITECTURE.md section 6 describes it.
//
// The router does not own a network connection. Broadcast and unicast are
// injected at construction, so it stays testable without a live transport.
// Which link a direct packet takes is decided inside `unicast`, beside the link
// maps, so there is no Wi-Fi tier here to consult the transport a second time.

import { hexToBytes } from "@noble/hashes/utils.js";
import { type NoiseSession } from "../crypto/noise-xx";
import { ANNOUNCE_CONNECTED_MAX_MS } from "../mesh/discovery/announce-manager";
import { originTtl } from "../mesh/routing/origin-ttl";
import type { DmTimer } from "../mesh/wire/dm-timer";
import {
  decodeNoisePayload,
  encodeNoisePayload,
  encodeNoisePrivateMessage,
  encodeNoiseReceipt,
  NoisePayloadType,
  type NoisePayload,
} from "../mesh/wire/noise-payload";
import {
  Flags,
  PacketType,
  signPacket,
  type Packet,
} from "../mesh/wire/packet-codec";

// Timeout for a peer marked direct whose link is no longer held: a backstop for
// a binding that went without markIndirect. A peer on a held link needs no
// window at all (see `live`).
//
// Derived rather than a literal, because ANNOUNCE is the only thing that
// refreshes lastSeenMs: a window narrower than one announce interval expires
// peers that are still there. Close to bitchat's 45-60 s reachability
// retention (TransportConfig.bleReachabilityRetention*Seconds).
const DIRECT_PEER_TTL_MS = ANNOUNCE_CONNECTED_MAX_MS * 1.5;

// Timeout for mesh peers learned via relayed ANNOUNCEs (not directly connected).
// Longer because relayed packets can take several hops and arrive late.
// Matches bitchat's 60-second mesh reachability window.
export const PEER_REACHABLE_TTL_MS = 60_000;

// ---- Peer registry ----

export interface PeerEntry {
  peerID: string; // 16 hex chars
  noisePubKey: Uint8Array; // 32-byte X25519
  signingPubKey: Uint8Array; // 32-byte Ed25519
  nickname: string;
  lastSeenMs: number;
  // Whether this peer's announce arrived over a link we hold, until that link
  // drops. Never evicted for the cap. Reachability asks the link registry
  // itself (`holdsLink`), which this flag can trail.
  isDirect: boolean;
  // Nostr public key (secp256k1 hex) this peer named inside a Noise session
  // (NoisePayloadType.NOSTR_KEY) or that a contact card carried, if any.
  // Never from an announce.
  nostrPubkey?: string;
  // bitchat capability bits announced by this peer (ANNOUNCE TLV 0x05), if any.
  // 0/undefined means the peer advertised none.
  //
  // A hint. An announce is self-signed with a key carried in the same announce,
  // so anyone can claim any bits under any peer ID whose Noise key they read off
  // the air. Never gate a downgrade-sensitive decision on this; use
  // authenticatedCapabilities.
  capabilities?: number;
  // Capabilities proven inside a completed Noise session (payload 0x21).
  // Undefined until such a packet arrives. Unlike `capabilities`, holding a bit
  // here means the peer demonstrated possession of the Noise private key its
  // peer ID derives from.
  authenticatedCapabilities?: number;
  // Whether `signingPubKey` was learned from an authenticated 0x21 rather than
  // trusted on first use from an announce. Once true, no announce may change
  // the key, and an authenticated key MAY correct a TOFU pin, which is what
  // heals the case where an attacker announced before the real peer did.
  signingKeyAuthenticated?: boolean;
  // Rendezvous geohash cell a bridge peer advertises (ANNOUNCE TLV 0x06), so a
  // mesh-only peer knows which cell to deposit into. Undefined for non-bridges.
  bridgeGeohash?: string;
  // Active Noise XX session, set once handshake is complete.
  session?: NoiseSession;
}

// Capability bits (bitchat PeerCapabilities). Kept here so registry queries need
// not import announce-manager.
const CAPABILITY_GATEWAY = 1 << 2;
const CAPABILITY_BRIDGE = 1 << 7;

// Ceiling on how many peers the registry will remember.
//
// Entries here are created from ANNOUNCE packets, which are unauthenticated
// input: anyone in radio range can mint an unlimited number of internally
// consistent identities (real keypair, correctly derived peer ID, valid
// self-signature) and announce them. Nothing about any individual one is
// detectably wrong, which is what makes a Sybil flood a resource problem rather
// than a signature problem.
//
// Reads are TTL-bounded, so a flood never makes a fake peer look reachable,
// but without a cap the underlying map would grow for the life of the process
// and every reachablePeers() scan would walk all of it. 200 matches
// prekey-store.ts, which caps the same class of gossiped, attacker-supplied
// state the same way.
const MAX_TRACKED_PEERS = 200;

function sameKey(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

// Live map of recently seen peers (keyed by peerID hex string).
export class PeerRegistry {
  private readonly peers = new Map<string, PeerEntry>();

  // `holdsLink` answers whether a link bound to this peer is open now, on any
  // transport. A peer on one is reachable however long ago it announced, as a
  // connected peer is in bitchat-ios: a phone in the background announces far
  // less often than any window here.
  constructor(
    private readonly holdsLink: (peerID: string) => boolean = () => false,
  ) {}

  // `trusted` marks an out-of-band identity the user established in person (a
  // scanned QR contact card), which outranks anything learned over the air and
  // may therefore re-pin the keys below. Announces must never set it.
  update(
    entry: Omit<PeerEntry, "lastSeenMs" | "session" | "isDirect"> & {
      isDirect?: boolean;
      session?: NoiseSession;
      trusted?: boolean;
    },
  ): void {
    const existing = this.peers.get(entry.peerID);

    // TOFU key pinning. A valid packet signature only proves an announce is
    // self-consistent: it is checked against the Ed25519 key carried inside
    // that same announce. Since peerIDs derive from the Noise public key, and
    // that key is broadcast in the clear in every announce, an attacker can
    // replay a victim's peerID and Noise key while substituting their own
    // signing key, then sign with it. Both the derivation check and the
    // signature check in onAnnounce pass. Only refusing to *replace* a signing
    // key already bound to this peer stops it, so the first key we see for a
    // peer is the one that stands for as long as we remember them.
    //
    // Rejecting the whole update (rather than keeping the old key and taking
    // the rest) is deliberate: the nickname and capabilities in a conflicting
    // announce come from the same unverified source, so accepting any of it
    // would still let an attacker rewrite how that peer is presented.
    //
    // Mirrors bitchat BLEAnnounceTrustPolicy .signingKeyMismatch / .keyMismatch.
    if (existing !== undefined && entry.trusted !== true) {
      if (!sameKey(existing.signingPubKey, entry.signingPubKey)) return;
      if (!sameKey(existing.noisePubKey, entry.noisePubKey)) return;
    }

    // `trusted` is a caller-supplied hint about the source, not peer state, so
    // it is dropped rather than stored.
    const { trusted: _trusted, ...fields } = entry;
    this.peers.set(entry.peerID, {
      ...fields,
      isDirect: entry.isDirect ?? existing?.isDirect ?? false,
      lastSeenMs: Date.now(),
      // A Nostr key from a session or a card survives every announce, none of
      // which carries one.
      nostrPubkey: entry.nostrPubkey ?? existing?.nostrPubkey,
      capabilities: entry.capabilities ?? existing?.capabilities,
      // Session-authenticated state outranks anything an announce carries, and
      // `update()` is the announce path. Capabilities that arrived proven (0x21)
      // stay proven, and a signing key that arrived proven stays flagged as such.
      // Otherwise the next announce would quietly reduce a proof back to a claim,
      // the downgrade bitchat calls out: a public announce with the bit off must
      // not overwrite session-authenticated state.
      authenticatedCapabilities: existing?.authenticatedCapabilities,
      signingKeyAuthenticated: existing?.signingKeyAuthenticated,
      bridgeGeohash: entry.bridgeGeohash ?? existing?.bridgeGeohash,
      session: entry.session ?? existing?.session,
    });
    if (existing === undefined) this.enforceCap();
  }

  // Record what a peer PROVED inside a completed Noise session (payload 0x21).
  //
  // Returns false when the claim conflicts with a key this peer has already
  // proven, which is the only case a caller has to act on: two different
  // authenticated keys for one peer ID cannot both be real, and the first one
  // stands. Everything else (unknown peer, first proof, repeat of the same
  // proof) returns true.
  //
  // A proof MAY replace a trust-on-first-use pin. That is the point rather than
  // a loophole: TOFU binds whoever announced first, and an attacker can win
  // that race by announcing a victim's peer ID with their own signing key. A
  // session only completes when the remote static key hashes to the claimed
  // peer ID, so a proof means possession of the real Noise private key, which
  // no observer can fake. Proven beats assumed; the reverse never happens,
  // because `update()` above cannot clear these fields.
  setAuthenticatedState(
    peerID: string,
    signingPubKey: Uint8Array,
    capabilities: number,
  ): boolean {
    const e = this.peers.get(peerID);
    if (e === undefined) return true;
    if (
      e.signingKeyAuthenticated === true &&
      !sameKey(e.signingPubKey, signingPubKey)
    ) {
      return false;
    }
    e.signingPubKey = signingPubKey;
    e.signingKeyAuthenticated = true;
    e.authenticatedCapabilities = capabilities;
    e.lastSeenMs = Date.now();
    return true;
  }

  // Whether a peer has proven this capability inside a Noise session. Announced
  // bits deliberately do not count: they are a hint that a peer might support
  // something, never authority to change how we send to them.
  hasAuthenticatedCapability(peerID: string, bit: number): boolean {
    const e = this.get(peerID);
    if (e?.authenticatedCapabilities === undefined) return false;
    return (e.authenticatedCapabilities & bit) !== 0;
  }

  // The same, ignoring reachability: for a property of the peer's build rather
  // than of reaching them now, which a peer quiet for a minute still has.
  provedCapability(peerID: string, bit: number): boolean {
    const proven = this.provenCapabilities(peerID);
    return proven !== undefined && (proven & bit) !== 0;
  }

  // Every bit a session proved, ignoring reachability as above. Undefined
  // while no proof is held, which is not the same as one proving no bits.
  provenCapabilities(peerID: string): number | undefined {
    return this.peers.get(peerID)?.authenticatedCapabilities;
  }

  // Drop the least recently seen peers once the registry is over its ceiling.
  //
  // Direct peers are never evicted. A direct peer is one we hold an actual BLE
  // link to, which no amount of announcing can fake, so they are the entries
  // most worth keeping and the ones an attacker most wants pushed out. Anything
  // already past its TTL goes first, since it is dead weight either way.
  private enforceCap(): void {
    if (this.peers.size <= MAX_TRACKED_PEERS) return;
    const evictable = [...this.peers.values()]
      .filter((e) => !e.isDirect)
      .sort((a, b) => a.lastSeenMs - b.lastSeenMs);
    let over = this.peers.size - MAX_TRACKED_PEERS;
    for (const entry of evictable) {
      if (over <= 0) break;
      this.peers.delete(entry.peerID);
      over--;
    }
  }

  // Mark a peer as directly BLE-connected. Called when the BLE native module
  // fires a linkConnected event for this peerID.
  markDirect(peerID: string): void {
    const e = this.peers.get(peerID);
    if (e) {
      e.isDirect = true;
      e.lastSeenMs = Date.now();
    }
  }

  // Mark a peer as no longer directly connected (BLE link dropped).
  // The peer may still be reachable as a mesh peer until their ANNOUNCE expires.
  markIndirect(peerID: string): void {
    const e = this.peers.get(peerID);
    if (e) e.isDirect = false;
  }

  setSession(peerID: string, session: NoiseSession): void {
    const e = this.peers.get(peerID);
    if (e) e.session = session;
  }

  // Drop the Noise session while keeping the peer's pinned keys.
  //
  // For a peer who announced a deliberate departure: the next message to them
  // has to re-handshake rather than seal under a session the far side has
  // already torn down. The identity stays pinned, so a return is still held to
  // the same signing key it was the first time.
  clearSession(peerID: string): void {
    const e = this.peers.get(peerID);
    if (e) e.session = undefined;
  }

  // For the mesh stopping. A stop sends LEAVE, and every peer that hears it
  // drops its session with us, so one kept here would seal the next message
  // under keys the far side does not hold. Proven capabilities belong to the
  // session and go with it; pinned keys stay.
  clearAllSessions(): void {
    for (const e of this.peers.values()) {
      e.session = undefined;
      e.authenticatedCapabilities = undefined;
    }
  }

  setNostrPubkey(peerID: string, nostrPubkey: string): void {
    const e = this.peers.get(peerID);
    if (e) e.nostrPubkey = nostrPubkey;
  }

  // For a key learned alongside a signing key a proof has since contradicted
  // (a link card's). The session that proved it hands over the real one.
  forgetNostrPubkey(peerID: string): void {
    const e = this.peers.get(peerID);
    if (e) e.nostrPubkey = undefined;
  }

  get(peerID: string): PeerEntry | undefined {
    const e = this.peers.get(peerID);
    if (!e) return undefined;
    return this.live(e, Date.now()) ? e : undefined;
  }

  // Held on a link now, or heard within its window. The one rule every
  // reachability question here reads.
  private live(e: PeerEntry, now: number): boolean {
    if (this.holdsLink(e.peerID)) return true;
    const ttl = e.isDirect ? DIRECT_PEER_TTL_MS : PEER_REACHABLE_TTL_MS;
    return now - e.lastSeenMs <= ttl;
  }

  isReachable(peerID: string): boolean {
    return this.get(peerID) !== undefined;
  }

  // The signing key pinned to this peer, ignoring reachability. `get()` hides a
  // peer past its TTL, the right answer to "can I route to them" and the wrong
  // one to "do I know who they are". A pin has no expiry, so a message synced
  // long after its author's last ANNOUNCE, or a LEAVE, is still checkable.
  pinnedSigningKey(peerID: string): Uint8Array | undefined {
    return this.peers.get(peerID)?.signingPubKey;
  }

  // The Noise static key pinned to this peer, ignoring reachability. Courier
  // mail is sealed to it, and a courier exists for exactly the peer `get()` has
  // stopped showing.
  noiseKeyFor(peerID: string): Uint8Array | undefined {
    return this.peers.get(peerID)?.noisePubKey;
  }

  // The peer's Nostr key, from its session or a card, ignoring reachability.
  nostrPubkeyFor(peerID: string): string | undefined {
    return this.peers.get(peerID)?.nostrPubkey;
  }

  // The pinned key only when a 0x21 proved it, ignoring reachability.
  provenSigningKey(peerID: string): Uint8Array | undefined {
    const e = this.peers.get(peerID);
    return e?.signingKeyAuthenticated === true ? e.signingPubKey : undefined;
  }

  // The Noise session held with this peer, ignoring reachability.
  //
  // Same split as `pinnedSigningKey` above: a session exists on both sides or it
  // does not, and silence from a peer does not change whether their next packet
  // decrypts. Used for inbound decryption and the receipts that answer it.
  // Sending new traffic still goes through `get()`, where the TTL belongs.
  sessionFor(peerID: string): NoiseSession | undefined {
    return this.peers.get(peerID)?.session;
  }

  // Record liveness proven by something other than an ANNOUNCE.
  //
  // A packet that decrypts under the peer's Noise session cannot be replayed
  // (nonce counter) or forged, so it is stronger evidence than the announce it
  // stands in for. Remote proof only, unlike the locally-polled RSSI that
  // peer-store deliberately refuses to treat as liveness.
  noteHeard(peerID: string): void {
    const e = this.peers.get(peerID);
    if (e) e.lastSeenMs = Date.now();
  }

  reachablePeers(): PeerEntry[] {
    const now = Date.now();
    return [...this.peers.values()].filter((e) => this.live(e, now));
  }

  // A reachable peer advertising the gateway capability, if any. Used to pick an
  // uplink relay when the internet is unreachable directly. Prefers direct peers
  // (fewer hops), then most-recently-seen.
  firstReachableGateway(): PeerEntry | undefined {
    return this.reachablePeers()
      .filter((e) => ((e.capabilities ?? 0) & CAPABILITY_GATEWAY) !== 0)
      .sort(
        (a, b) =>
          Number(b.isDirect) - Number(a.isDirect) ||
          b.lastSeenMs - a.lastSeenMs,
      )[0];
  }

  hasReachableGateway(): boolean {
    return this.firstReachableGateway() !== undefined;
  }

  // A reachable peer advertising the bridge capability, if any. Used by a
  // mesh-only peer to pick a bridge gateway to deposit its public-channel
  // messages through. Prefers direct peers, then most-recently-seen.
  firstReachableBridge(): PeerEntry | undefined {
    return this.reachablePeers()
      .filter((e) => ((e.capabilities ?? 0) & CAPABILITY_BRIDGE) !== 0)
      .sort(
        (a, b) =>
          Number(b.isDirect) - Number(a.isDirect) ||
          b.lastSeenMs - a.lastSeenMs,
      )[0];
  }

  hasReachableBridge(): boolean {
    return this.firstReachableBridge() !== undefined;
  }

  evictStale(): void {
    const now = Date.now();
    for (const [id, e] of this.peers) {
      if (!this.live(e, now)) this.peers.delete(id);
    }
  }

  get size(): number {
    return this.peers.size;
  }
}

// ---- MessageRouter ----

export interface RouterIdentity {
  peerID: string; // 16 hex chars
  signingPrivKey: Uint8Array;
  noiseStaticPrivKey: Uint8Array;
}

export type BroadcastFn = (packet: Packet) => void;
export type UnicastFn = (recipientPeerID: string, packet: Packet) => void;

// bitchat's mesh has one public room, which its UI labels "bluetooth". Airhop
// names it as a channel so it lists beside the location cells. Source of truth
// for the name; utils/media-policy's BRIDGE_CHANNEL re-exports it.
export const MESH_PUBLIC_CHANNEL = "#bluetooth";

// Public messages take one of two packet types, and the type decides the
// payload. No marker byte, no heuristic: 0x02 is bare text, 0x51 is framed.
//
//   0x02  the mesh room. Payload is the message text as UTF-8 and nothing
//         else, matching bitchat (BLEService.sendMessage,
//         BLEPublicMessageHandler). bitchat renders the whole payload, so
//         anything wrapped around the text is displayed as part of it.
//   0x51  a named Airhop channel, i.e. a location cell. bitchat has the same
//         location channels but publishes them to Nostr, never over Bluetooth,
//         so its BLE mesh has one public room and a peer already receives the
//         Nostr copy. Under 0x02 this would land in that room as well,
//         addressed to an audience its author never chose. As an unknown type
//         both bitchat clients relay it without reading it.
//
// The mesh room carries no message ID because both implementations derive the
// same content-stable one from sender, timestamp and content (`bridgeStableID`
// here, `MeshMessageIdentity.stableID` there). Named channels carry one for two
// reasons: a location cell goes out over BLE and Nostr signed by different
// keys, so a shared ID is what collapses the copies; and packet dedup hashes
// the payload, so an ID is what distinguishes "ok" sent twice in one second.

// Which packet type carries a message to this channel.
export function channelPacketType(channel: string): PacketType {
  return channel === MESH_PUBLIC_CHANNEL
    ? PacketType.CHANNEL_MSG
    : PacketType.CHANNEL_MSG_AIRHOP;
}

export function encodeMeshPublicPayload(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

// Decoded strictly, the way bitchat-ios decodes it, so a malformed or non-text
// payload is dropped rather than rendered as a row of replacement characters.
export function decodeMeshPublicPayload(payload: Uint8Array): string | null {
  if (payload.length < 1) return null;
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(payload);
  } catch {
    return null;
  }
}

// [channel_len u8][channel][msg_id_len u8][msg_id][cell_len u8][cell][text],
// all UTF-8.
//
// `cell` is the geohash a location level (#block, #city) was written in, empty
// for any other channel and from a sender with no fix. A level names a
// different place to every phone, and gossip serves a public message for hours
// to whoever it meets, so without the cell a phone that moved would hand one
// block's history to the next. It is sent in the clear: the same message's
// Nostr copy carries the same ID and names the cell in its public "g" tag, and
// a hash of a geohash is reversed by enumerating a few billion cells, so hiding
// it here would hide nothing.
export function encodeAirhopChannelPayload(
  channel: string,
  text: string,
  msgId: string,
  cell = "",
): Uint8Array {
  const chBytes = new TextEncoder().encode(channel.slice(0, 64));
  const idBytes = new TextEncoder().encode(msgId.slice(0, 32));
  const cellBytes = new TextEncoder().encode(cell.slice(0, 12));
  const textBytes = new TextEncoder().encode(text);
  const buf = new Uint8Array(
    1 +
      chBytes.length +
      1 +
      idBytes.length +
      1 +
      cellBytes.length +
      textBytes.length,
  );
  let off = 0;
  buf[off++] = chBytes.length;
  buf.set(chBytes, off);
  off += chBytes.length;
  buf[off++] = idBytes.length;
  buf.set(idBytes, off);
  off += idBytes.length;
  buf[off++] = cellBytes.length;
  buf.set(cellBytes, off);
  off += cellBytes.length;
  buf.set(textBytes, off);
  return buf;
}

export function decodeAirhopChannelPayload(
  payload: Uint8Array,
): { channel: string; text: string; msgId: string; cell: string } | null {
  if (payload.length < 1) return null;
  const chLen = payload[0];
  if (1 + chLen + 1 > payload.length) return null;
  const channel = new TextDecoder().decode(payload.slice(1, 1 + chLen));

  let off = 1 + chLen;
  const idLen = payload[off++];
  if (off + idLen + 1 > payload.length) return null;
  const msgId = new TextDecoder().decode(payload.slice(off, off + idLen));
  off += idLen;

  const cellLen = payload[off++];
  if (off + cellLen > payload.length) return null;
  const cell = new TextDecoder().decode(payload.slice(off, off + cellLen));
  off += cellLen;

  const text = new TextDecoder().decode(payload.slice(off));
  return { channel, text, msgId, cell };
}

// 16 hex chars from 8 random bytes: short enough to stay cheap on the wire,
// wide enough that collisions are irrelevant at mesh scale.
export function newMessageId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  let hex = "";
  for (const b of bytes) hex += b.toString(16).padStart(2, "0");
  return hex;
}

// Encodes the DM payload for Noise-encrypted unicast, byte-compatible with
// bitchat: the plaintext is a NoisePayload ([0x01] + PrivateMessagePacket TLV),
// then Noise-encrypted. Returns null when the content is longer than one
// PrivateMessagePacket can carry (255 bytes), matching bitchat's cap.
export function encodeDmPayload(
  messageID: string,
  text: string,
  session: NoiseSession,
  timer?: DmTimer,
): Uint8Array | null {
  const inner = encodeNoisePrivateMessage(messageID, text, timer);
  if (inner === null) return null;
  return session.encrypt(inner);
}

export class MessageRouter {
  constructor(
    private readonly identity: RouterIdentity,
    private readonly registry: PeerRegistry,
    private readonly broadcast: BroadcastFn,
    private readonly unicast: UnicastFn,
    // Our neighbor count, which the TTL of what we author follows (see
    // origin-ttl.ts). 0 (sparse) when not given, for tests with no mesh.
    private readonly getDegree: () => number = () => 0,
  ) {}

  // Send a message to a public channel. Always broadcast over mesh.
  // `msgId` is generated by the caller so the same identifier can be reused on
  // every transport this message takes (BLE here, Nostr for geo channels).
  // `timestampMs` defaults to now; callers pass an explicit value when the same
  // timestamp must be reused elsewhere (the mesh bridge derives a content-stable
  // ID from sender+timestamp+content, and it must match on both transports).
  //
  // `cell` is the geohash a location level was written in (see
  // encodeAirhopChannelPayload); the mesh room ignores it.
  sendChannelMessage(
    channel: string,
    text: string,
    msgId: string,
    timestampMs: number = Date.now(),
    cell = "",
  ): void {
    const type = channelPacketType(channel);
    const payload =
      type === PacketType.CHANNEL_MSG
        ? encodeMeshPublicPayload(text)
        : encodeAirhopChannelPayload(channel, text, msgId, cell);
    const senderIDBytes = hexToBytes(this.identity.peerID);

    const packet: Packet = {
      type,
      ttl: originTtl(type, this.getDegree()),
      flags: Flags.SIGNED,
      senderID: senderIDBytes,
      recipientID: new Uint8Array(8), // broadcast
      timestamp: timestampMs,
      signature: new Uint8Array(64),
      payload,
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.broadcast(packet);
  }

  // Broadcast an already-sealed private-channel message (XChaCha20-Poly1305).
  // The payload is opaque here; only key-holders can open it. Signed at the
  // packet layer so the sender stays attributable.
  sendChannelEnc(sealedPayload: Uint8Array): void {
    const packet: Packet = {
      type: PacketType.CHANNEL_ENC,
      ttl: originTtl(PacketType.CHANNEL_ENC, this.getDegree()),
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(8), // broadcast
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: sealedPayload,
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.broadcast(packet);
  }

  // Send a direct message over the Noise session, which is transport-agnostic;
  // `unicast` picks the link. "needs-courier" means nothing went out, so the
  // caller tries its next tier.
  sendDm(
    recipientPeerID: string,
    text: string,
    messageID: string,
    timer?: DmTimer,
  ): "sent" | "needs-courier" {
    const peer = this.registry.get(recipientPeerID);

    // This is the path a bitchat peer's DM travels: NOISE_ENCRYPTED carrying a
    // bitchat NoisePayload private message.
    if (peer?.session !== undefined) {
      const payload = encodeDmPayload(messageID, text, peer.session, timer);
      // Content longer than one PrivateMessagePacket (255 bytes) falls through
      // rather than send something bitchat can't parse.
      if (payload !== null) {
        const packet = this.makeNoisePacket(recipientPeerID, payload);
        this.unicast(recipientPeerID, packet);
        return "sent";
      }
    }

    return "needs-courier";
  }

  // Send a delivery/read receipt over the Noise session, in bitchat's format
  // ([type] + utf8(messageID)). Used for peers reachable only over plain Noise
  // (bitchat, or an Airhop peer without a Double Ratchet). Returns false when no
  // session exists, so the caller knows the receipt did not go out.
  //
  // Session-resolved rather than reachability-gated, like decryptDm below: a
  // receipt answers a message that just arrived, so the peer has already proven
  // they are there.
  sendNoiseReceipt(
    recipientPeerID: string,
    type:
      typeof NoisePayloadType.DELIVERED | typeof NoisePayloadType.READ_RECEIPT,
    messageID: string,
  ): boolean {
    const session = this.registry.sessionFor(recipientPeerID);
    if (session === undefined) return false;
    const payload = session.encrypt(encodeNoiseReceipt(type, messageID));
    this.unicast(
      recipientPeerID,
      this.makeNoisePacket(recipientPeerID, payload),
    );
    return true;
  }

  // Send an arbitrary NoisePayload (type + body) over the Noise session, e.g. a
  // creator-signed group invite. Returns false when no session exists yet, so
  // the caller can retry once the handshake completes.
  //
  // `session` seals under one not yet sent under: a rekey proving itself
  // before it switches. Otherwise the session held.
  sendNoisePayload(
    recipientPeerID: string,
    type: number,
    body: Uint8Array,
    session?: NoiseSession,
  ): boolean {
    const packet = this.buildNoisePayloadPacket(
      recipientPeerID,
      type,
      body,
      session,
    );
    if (packet === null) return false;
    this.unicast(recipientPeerID, packet);
    return true;
  }

  // Same as sendNoisePayload, but hands the packet back instead of writing it.
  //
  // For a whole file: one Noise ciphertext of a few hundred kilobytes still has
  // to be split into single-write frames and paced onto the radio, and that
  // scheduler lives in file-transfer-service. Returning the packet lets the
  // sealing decision stay here (it needs the session) while fragmentation stays
  // there.
  //
  // Returns null when no session exists, so the caller can fall back or wait.
  // A session passed in is enough on its own: a reply to a peer past its
  // reachability window (a receipt for courier mail) is flooded rather than
  // dropped.
  buildNoisePayloadPacket(
    recipientPeerID: string,
    type: number,
    body: Uint8Array,
    session?: NoiseSession,
  ): Packet | null {
    const sealer = session ?? this.registry.get(recipientPeerID)?.session;
    if (sealer === undefined) return null;
    const payload = sealer.encrypt(encodeNoisePayload(type, body));
    return this.makeNoisePacket(recipientPeerID, payload);
  }

  // A NOISE_ENCRYPTED unicast packet around an already-encrypted payload.
  // Unsigned: the session's AEAD already proves the sender to the recipient,
  // and a signature would let anyone holding the packet and its message key
  // prove to a third party who wrote it.
  private makeNoisePacket(
    recipientPeerID: string,
    encryptedPayload: Uint8Array,
  ): Packet {
    return {
      type: PacketType.NOISE_ENCRYPTED,
      ttl: 7,
      flags: Flags.HAS_RECIPIENT,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: hexToBytes(recipientPeerID),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: encryptedPayload,
    };
  }

  // Decrypt an incoming NOISE_ENCRYPTED payload into its typed NoisePayload
  // (private message, delivery, or read receipt). Null on any failure.
  //
  // Resolved through `sessionFor`, never `get()`: the packet is already here, so
  // the peer's reachability window has no bearing on whether it can be read.
  // Gating it on the TTL would drop DMs from a direct peer whose announce has
  // aged out, while the sender's sendDm reports "sent" and the outbox never
  // queues a retry.
  /**
   * @public The router's own tests read one session through it; the mesh
   * passes every candidate session to `decryptDmUnder`.
   */
  decryptDm(packet: Packet, senderPeerID: string): NoisePayload | null {
    const session = this.registry.sessionFor(senderPeerID);
    if (session === undefined) return null;
    return (
      this.decryptDmUnder(packet, senderPeerID, [session])?.payload ?? null
    );
  }

  // The same, trying each session in turn, and saying which one opened it.
  // Around a rekey a peer's traffic arrives under the session sent under, the
  // one about to replace it, or the one it replaced; the caller lists them in
  // the order to try. A failed attempt leaves a session's replay window as it
  // was, so trying the next costs nothing but the attempt.
  decryptDmUnder(
    packet: Packet,
    senderPeerID: string,
    sessions: readonly NoiseSession[],
  ): { payload: NoisePayload; session: NoiseSession } | null {
    for (const session of sessions) {
      let plaintext: Uint8Array;
      try {
        plaintext = session.decrypt(packet.payload);
      } catch {
        continue;
      }
      const payload = decodeNoisePayload(plaintext);
      if (payload === null) return null;
      // On success only: a decrypted packet is proof the peer is here.
      this.registry.noteHeard(senderPeerID);
      return { payload, session };
    }
    return null;
  }
}
