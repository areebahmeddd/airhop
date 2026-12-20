// Nearby peers, learned from their announces on any transport. Not persisted:
// the list is rebuilt from live announces after every launch.

import { PEER_REACHABLE_TTL_MS } from "@core/router/message-router";
import { create } from "zustand";

export interface NearbyPeer {
  peerID: string; // 16-hex chars
  nickname: string;
  lastSeenMs: number;
  noisePubKeyHex: string; // hex of 32-byte X25519 pub
  rssi?: number; // dBm
  // Whether we hold a link to this peer (Bluetooth, Wi-Fi Aware or LAN),
  // rather than hearing them relayed through the mesh. A direct peer cannot be
  // invented: it takes an actual connection. That makes it the one thing worth
  // protecting when the list has to be trimmed.
  isDirect?: boolean;
  // A relay node rather than a person, per the relay role TLV. Changes how the
  // peer is drawn, takes away the actions that make no sense against a box on
  // a pole, and keeps it out of every count of people (see isPerson).
  // Self-declared and therefore forgeable, which is why it decides nothing
  // beyond presentation. See announce-manager.
  isRelay?: boolean;
  // The relay's firmware version as announced (TLV 0xB0), packed
  // `major << 16 | minor << 8 | patch`. Shown on a relay's sheet only.
  firmwareVersion?: number;
  // Whether this peer has proven, inside the Noise session we hold with them,
  // that they currently accept a Ring from us. A projection of the registry's
  // authenticated capability, so the contact sheet can subscribe to it; the
  // registry decides for sending (mesh-service.sendRing). Refreshed on every
  // announce and the moment a proof lands, and gone with the entry when the
  // peer ages out, which is what "Ring works only nearby" means.
  acceptsRing?: boolean;
}

interface PeerState {
  peers: Map<string, NearbyPeer>;
  // Who was reachable when the user last looked at the Mesh screen. Not
  // persisted, like the peers themselves: a relaunch opens on Mesh, so
  // everyone in range is marked seen a moment later anyway.
  seenPeerIDs: Set<string>;

  upsertPeer: (peer: NearbyPeer) => void;
  // Record a fresh RSSI reading for an already-known peer. No-op for unknown
  // peers: a signal reading alone doesn't tell us their identity.
  updateRssi: (peerID: string, rssi: number) => void;
  // Bind or release a peer's direct-neighbor standing from the LINK lifecycle
  // rather than from announce contents. A link is physical: it cannot be
  // claimed, only held.
  setDirect: (peerID: string, isDirect: boolean) => void;
  // No-op for a peer the map does not hold: a proof is per session, and a
  // session exists only with someone who announced.
  setAcceptsRing: (peerID: string, acceptsRing: boolean) => void;
  removePeer: (peerID: string) => void;
  evictStale: (ttlMs?: number) => void;
  getPeer: (peerID: string) => NearbyPeer | undefined;
  reachablePeers: () => NearbyPeer[];
  // Replaces the set rather than adding to it, so it stays bounded and drops
  // peers who have since left.
  markPeersSeen: () => void;
  clearAll: () => void;
}

// How long a peer with no link we hold stays reachable after its last
// announce: the router's mesh window (PEER_REACHABLE_TTL_MS). 60 s is one
// missed ANNOUNCE of slack against the 15 to 30 s jitter in announce-manager,
// and it is the eviction cutoff below, so anything shorter grays out peers the
// store still holds.
/** @public Tests age a peer past it. */
export const REACHABLE_TTL_MS = PEER_REACHABLE_TTL_MS;

// Whether a peer is reachable, which is also what the UI's green dot means.
// Every screen that renders presence reads this rather than its own test, so
// the radar and the peer list cannot disagree about the same peer.
//
// A peer on a link we hold counts however long ago it announced, as the router
// counts it (PeerRegistry): a phone in the background announces far less often
// than the window, and is still right there.
export function isPresent(peer: NearbyPeer, nowMs: number): boolean {
  return peer.isDirect === true || nowMs - peer.lastSeenMs <= REACHABLE_TTL_MS;
}

// Ceiling on how many peers the radar will hold.
//
// Peers arrive here from ANNOUNCE packets, which anyone in range can mint in
// unlimited numbers with correctly derived IDs and valid self-signatures. The
// stale sweep runs on a timer, so between sweeps a flood could put thousands of
// invented devices into the list this screen renders. Matches the ceiling in
// PeerRegistry (message-router.ts), which bounds the same input for the same
// reason.
const MAX_TRACKED_PEERS = 200;

// Whether a peer is somebody rather than a relay node: the one test every count
// of people and every list of recipients uses, so no two of them disagree about
// the same box. Where the question is reach rather than people, a relay still
// counts: the radar draws it, a route runs through it, and the "no local peers"
// banner stays down for it.
export function isPerson(peer: NearbyPeer): boolean {
  return peer.isRelay !== true;
}

// How many people in a peer map are still reachable: the "someone nearby" the
// notification and the widget report. Exported because the map outlives
// reachability: a peer who walks out of range without a LEAVE (or a BLE
// disconnect) sits in the map until something evicts it, so counting entries
// would report a mesh that is no longer there. Takes the map rather than
// reading the store so a caller can measure a previous state too.
export function countReachablePeers(
  peers: Map<string, NearbyPeer>,
  nowMs: number = Date.now(),
): number {
  let count = 0;
  for (const peer of peers.values()) {
    if (isPresent(peer, nowMs) && isPerson(peer)) count++;
  }
  return count;
}

// The same reachable set, as IDs, for a caller that has to intersect it with a
// roster rather than just size it. Takes the map for the same reason as above,
// so a component can derive it from the value it already subscribes to instead
// of reaching back into the store and losing its reactivity.
export function reachablePeerIDs(
  peers: Map<string, NearbyPeer>,
  nowMs: number = Date.now(),
): Set<string> {
  const ids = new Set<string>();
  for (const peer of peers.values()) {
    if (isPresent(peer, nowMs)) ids.add(peer.peerID);
  }
  return ids;
}

export const usePeerStore = create<PeerState>()((set, get) => ({
  peers: new Map(),
  seenPeerIDs: new Set(),

  upsertPeer(peer: NearbyPeer) {
    set((state) => {
      const next = new Map(state.peers);
      const existing = state.peers.get(peer.peerID);
      // Merge over the existing entry rather than replacing it. ANNOUNCE-derived
      // updates carry no `rssi`, so a plain replace would wipe the signal reading
      // on every announce and flicker between a real value and undefined.
      next.set(peer.peerID, { ...existing, ...peer, lastSeenMs: Date.now() });
      // Bound the list on insert.
      //
      // Directly connected peers are never trimmed: holding a link to someone
      // is proof they exist, and they are exactly who an attacker would
      // want pushed off the radar. Everything else goes oldest-seen first.
      if (existing === undefined && next.size > MAX_TRACKED_PEERS) {
        const evictable = [...next.values()]
          .filter((p) => p.isDirect !== true)
          .sort((a, b) => a.lastSeenMs - b.lastSeenMs);
        let over = next.size - MAX_TRACKED_PEERS;
        for (const stale of evictable) {
          if (over <= 0) break;
          next.delete(stale.peerID);
          over--;
        }
      }
      return { peers: next };
    });
  },

  updateRssi(peerID: string, rssi: number) {
    set((state) => {
      const existing = state.peers.get(peerID);
      // The same state back when nothing moved. RSSI is polled every few
      // seconds per link, and a fresh Map re-renders every peer subscriber for
      // a reading identical to the last.
      if (existing === undefined || existing.rssi === rssi) return state;
      const next = new Map(state.peers);
      // Deliberately does NOT refresh lastSeenMs. RSSI is polled every few
      // seconds off the GATT link, so treating it as liveness would pin a peer
      // as "just seen" forever, even once its link is no longer bound to it, a
      // ghost peer that evictStale could never remove. Reachability stays
      // driven by ANNOUNCEs and the link's own lifecycle (setDirect).
      next.set(peerID, { ...existing, rssi });
      return { peers: next };
    });
  },

  setDirect(peerID: string, isDirect: boolean) {
    set((state) => {
      const existing = state.peers.get(peerID);
      if (existing === undefined || existing.isDirect === isDirect)
        return state;
      const next = new Map(state.peers);
      next.set(peerID, { ...existing, isDirect });
      return { peers: next };
    });
  },

  setAcceptsRing(peerID: string, acceptsRing: boolean) {
    set((state) => {
      const existing = state.peers.get(peerID);
      if (existing === undefined || existing.acceptsRing === acceptsRing)
        return state;
      const next = new Map(state.peers);
      next.set(peerID, { ...existing, acceptsRing });
      return { peers: next };
    });
  },

  removePeer(peerID: string) {
    set((state) => {
      if (!state.peers.has(peerID)) return state;
      const next = new Map(state.peers);
      next.delete(peerID);
      return { peers: next };
    });
  },

  evictStale(ttlMs = REACHABLE_TTL_MS) {
    const cutoff = Date.now() - ttlMs;
    set((state) => {
      // Runs on a timer, and most sweeps find nobody to drop. Copy only when
      // one does, so an idle sweep does not re-render the radar.
      let next: Map<string, NearbyPeer> | null = null;
      for (const [id, peer] of state.peers) {
        // A held link is presence; its drop clears isDirect (setDirect).
        if (peer.isDirect === true || peer.lastSeenMs >= cutoff) continue;
        next ??= new Map(state.peers);
        next.delete(id);
      }
      return next === null ? state : { peers: next };
    });
  },

  getPeer(peerID: string) {
    return get().peers.get(peerID);
  },

  reachablePeers() {
    const now = Date.now();
    return [...get().peers.values()].filter((p) => isPresent(p, now));
  },

  markPeersSeen() {
    set((state) => {
      const seen = reachablePeerIDs(state.peers);
      const unchanged =
        seen.size === state.seenPeerIDs.size &&
        [...seen].every((id) => state.seenPeerIDs.has(id));
      return unchanged ? state : { seenPeerIDs: seen };
    });
  },

  clearAll() {
    set({ peers: new Map(), seenPeerIDs: new Set() });
  },
}));

// Whether anyone reachable has arrived since the user last looked at the Mesh
// screen. A relay node coming into range is no one arriving.
//
// By peer ID, not by count: a count cannot tell a newcomer from a swap, so one
// person leaving as another arrives would report nothing changed.
export function hasUnseenPeers(state: PeerState, nowMs = Date.now()): boolean {
  for (const peer of state.peers.values()) {
    if (
      isPresent(peer, nowMs) &&
      isPerson(peer) &&
      !state.seenPeerIDs.has(peer.peerID)
    ) {
      return true;
    }
  }
  return false;
}
