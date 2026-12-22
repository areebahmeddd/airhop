// How much of a private group a message could actually have got to.
//
// Groups have no read receipts: a receipt is a directed message to the author,
// so it needs a pairwise Noise session with them, and a group deliberately has
// none. Its epoch key is symmetric so that members can read each other without
// a session per pair.
//
// What can be answered is whether a message got out. The roster is known, and
// so is who is currently reachable, so the two are compared locally with no
// packet, no session and nothing reported by anyone else.
//
// Two counting rules, both so the number agrees with the member list beside it:
//
//   - You are excluded from both halves. "4 of 7" where the 7 includes you
//     reads as though your own device were in question.
//   - Blocked members are excluded from both halves, matching what the geohash
//     participant list does. Counting someone the roster no longer shows would
//     make the two disagree.

import { peerIDFromFingerprint } from "@core/crypto/peer-id";

export interface GroupReach {
  // Members other than you, minus anyone blocked.
  total: number;
  // How many of those are currently reachable.
  reachable: number;
}

// `reachablePeerIDs` and `blockedPeerIDs` are passed in rather than read from
// their stores, so this stays a pure function the tests can drive directly.
//
// A member is identified on the roster by fingerprint and on the radio by peer
// ID, which is the first 16 hex of the fingerprint, since peerID =
// SHA-256(noiseStaticPub)[0:8].
export function groupReach(
  memberFingerprints: readonly string[],
  localPeerID: string,
  reachablePeerIDs: ReadonlySet<string>,
  blockedPeerIDs: ReadonlySet<string>,
): GroupReach {
  let total = 0;
  let reachable = 0;
  for (const fingerprint of memberFingerprints) {
    const peerID = peerIDFromFingerprint(fingerprint);
    if (peerID === localPeerID) continue;
    if (blockedPeerIDs.has(peerID)) continue;
    total++;
    if (reachablePeerIDs.has(peerID)) reachable++;
  }
  return { total, reachable };
}
