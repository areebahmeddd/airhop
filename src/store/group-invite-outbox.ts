// Creator-signed group states owed to a member we could not reach yet.
//
// You can pick a member for a group from their announce alone, long before any
// Noise handshake has happened, so an invite frequently has nowhere to go at the
// moment it is created. MeshService holds it here and flushes it when the session
// comes up.
//
// Persisted, for the same reason the DM outbox is: "they will get this when they
// are next in range" has to survive an app restart to mean anything. In memory
// only, closing the app would lose every owed invite and rotation, leaving the
// creator a working group the member never learns exists. bitchat-ios keeps
// its owed invites and key updates across a restart too.
//
// The stored payload is a group state, which carries the epoch key. That is the
// same key group-store already holds for the same group on the same device, so
// this adds no exposure that was not already there, and panic wipe clears both.
//
// One storage key per peer and per relay copy. A roster change to a full
// group owes the same state to 63 members, and a flush runs on every announce,
// so one blob for everyone would be rewritten and reparsed whole each time.

import { decodeGroupState } from "@core/mesh/rooms/group-protocol";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { getStorage } from "./mmkv";

export interface OwedGroupState {
  // NoisePayloadType: GROUP_INVITE (0x06) or GROUP_KEY_UPDATE (0x07). Carried
  // with the bytes rather than assumed. A flush that hardcodes invite mislabels
  // a rotation delivered to a reconnecting member.
  type: number;
  stateHex: string;
  queuedAtMs: number;
}

// Give up after this long. A week-old invite is to a roster that has almost
// certainly rotated since, and a state at a stale epoch is unusable anyway.
export const OWED_STATE_TTL_MS = 7 * 24 * 60 * 60 * 1000;

// Per-peer cap. A creator repeatedly re-keying a group a member never joins
// would otherwise grow this without bound; only the newest states can still be
// at a live epoch, so the oldest are the ones to drop.
const MAX_PER_PEER = 8;

const STORAGE_ID = "group-invite-outbox";
const OWED_PREFIX = "owed:";
const RELAY_PREFIX = "relay:";
const storage = getStorage(STORAGE_ID);

function parse<T>(raw: string | undefined): T | undefined {
  if (raw === undefined) return undefined;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return undefined;
  }
}

function keysWith(prefix: string): string[] {
  return storage.getAllKeys().filter((k) => k.startsWith(prefix));
}

function load(peerID: string): OwedGroupState[] {
  return parse<OwedGroupState[]>(storage.getString(OWED_PREFIX + peerID)) ?? [];
}

function save(peerID: string, entries: OwedGroupState[]): void {
  if (entries.length === 0) storage.remove(OWED_PREFIX + peerID);
  else storage.set(OWED_PREFIX + peerID, JSON.stringify(entries));
}

function epochOf(
  stateBytes: Uint8Array,
): { groupHex: string; epoch: number } | null {
  const state = decodeGroupState(stateBytes);
  return state === null
    ? null
    : { groupHex: bytesToHex(state.groupID), epoch: state.epoch };
}

// Hold a state for a peer. Same (type, bytes) twice is one entry: a retry must
// not make the member receive the invite twice when they finally connect.
//
// Only the newest epoch of a group is owed. An older one is unusable once the
// newer lands, and sent together over several hops, the two can arrive out of
// order: a key update landing after the removal that replaced it would put a
// removed member back into a group nobody else is in.
export function queueOwedGroupState(
  peerID: string,
  type: number,
  stateBytes: Uint8Array,
  nowMs: number = Date.now(),
): void {
  const stateHex = bytesToHex(stateBytes);
  const held = load(peerID);
  if (held.some((e) => e.type === type && e.stateHex === stateHex)) return;
  const incoming = epochOf(stateBytes);
  // The epoch of an entry for the same group, or null for any other entry.
  const rival = (e: OwedGroupState): number | null => {
    if (incoming === null) return null;
    const other = epochOf(hexToBytes(e.stateHex));
    return other?.groupHex === incoming.groupHex ? other.epoch : null;
  };
  if (
    incoming !== null &&
    held.some((e) => (rival(e) ?? -1) > incoming.epoch)
  ) {
    return;
  }
  const kept = held.filter((e) => {
    const epoch = rival(e);
    return epoch === null || incoming === null || epoch >= incoming.epoch;
  });
  const next = [...kept, { type, stateHex, queuedAtMs: nowMs }];
  save(peerID, next.length > MAX_PER_PEER ? next.slice(-MAX_PER_PEER) : next);
}

// Everything still owed to a peer, oldest first, expired entries dropped. Takes
// them out of the store: the caller is about to send them, and a state that fails
// to send is re-queued by the normal send path rather than retried from here.
export function takeOwedGroupStates(
  peerID: string,
  nowMs: number = Date.now(),
): { type: number; stateBytes: Uint8Array }[] {
  const entries = load(peerID);
  if (entries.length === 0) return [];
  save(peerID, []);
  return entries
    .filter((e) => nowMs - e.queuedAtMs < OWED_STATE_TTL_MS)
    .map((e) => ({ type: e.type, stateBytes: hexToBytes(e.stateHex) }));
}

// Drop anything past the TTL across every peer, so states owed to someone
// never seen again do not outlive the week on disk.
export function evictExpiredOwedGroupStates(nowMs: number = Date.now()): void {
  for (const key of keysWith(OWED_PREFIX)) {
    const peerID = key.slice(OWED_PREFIX.length);
    const entries = load(peerID);
    const live = entries.filter(
      (e) => nowMs - e.queuedAtMs < OWED_STATE_TTL_MS,
    );
    if (live.length !== entries.length) save(peerID, live);
  }
}

// The Nostr copy of a state, for a member with a route there, until a relay
// takes it. Kept beside the states under the same TTL and wipe: an invite to
// someone reachable only over the internet would otherwise live in memory
// alone, and a restart before a relay came up would lose it.
export interface HeldGroupRelayCopy {
  npub: string;
  envelope: string;
  heldAtMs: number;
}

// One per member of a full group, for a few groups at once.
const MAX_RELAY_COPIES = 256;

// Keyed per member and group, so a newer state replaces the one it
// supersedes, and an older copy put back after a failed publish never
// replaces a newer one held meanwhile. Past the cap the oldest go.
export function holdGroupRelayCopy(
  holdKey: string,
  copy: HeldGroupRelayCopy,
): void {
  const key = RELAY_PREFIX + holdKey;
  const held = parse<HeldGroupRelayCopy>(storage.getString(key));
  if (held !== undefined && held.heldAtMs > copy.heldAtMs) return;
  storage.set(key, JSON.stringify(copy));
  const keys = keysWith(RELAY_PREFIX);
  if (keys.length <= MAX_RELAY_COPIES) return;
  const byAge = keys
    .map((k) => ({
      k,
      at: parse<HeldGroupRelayCopy>(storage.getString(k))?.heldAtMs ?? 0,
    }))
    .sort((a, b) => a.at - b.at);
  for (const { k } of byAge.slice(0, keys.length - MAX_RELAY_COPIES)) {
    storage.remove(k);
  }
}

// Everything held, past the TTL dropped, taken out of the store for the
// caller to publish and put back on failure.
export function takeGroupRelayCopies(
  nowMs: number = Date.now(),
): [string, HeldGroupRelayCopy][] {
  const taken: [string, HeldGroupRelayCopy][] = [];
  for (const key of keysWith(RELAY_PREFIX)) {
    const copy = parse<HeldGroupRelayCopy>(storage.getString(key));
    storage.remove(key);
    if (copy !== undefined && nowMs - copy.heldAtMs < OWED_STATE_TTL_MS) {
      taken.push([key.slice(RELAY_PREFIX.length), copy]);
    }
  }
  return taken.sort(([, a], [, b]) => a.heldAtMs - b.heldAtMs);
}

export function clearOwedGroupStates(): void {
  storage.clearAll();
}
