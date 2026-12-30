// How many Noise handshakes this node starts, and how many inbound messages it
// spends work on, per minute.
//
// Handshake messages are unauthenticated and name any sender they like, so an
// inbound one is charged to where it arrived and never to the peer it claims.
// Charged to the peer, anyone in range could spend a contact's budget and keep
// the two of us from opening a session.
import { SlidingWindowLimiter } from "./sliding-window-limiter";

const WINDOW_MS = 60_000;
const MAX_STARTS_PER_PEER = 10;
const MAX_PER_SOURCE = 10;
// Over every source, since a link can be dropped and opened again for a fresh
// budget, and each msg1 answered costs two DH operations and a flooded reply.
const MAX_INITIATIONS = 30;
const ALL_SOURCES = "";

// Where an inbound handshake message arrived. A link's own peer is counted
// apart from what it relays, so a forger further away cannot use up the budget
// of the neighbor whose link it came through.
export function handshakeSource(
  linkID: string,
  linkPeer: string | undefined,
  claimedPeerID: string,
): string {
  return `${linkPeer === claimedPeerID ? "peer" : "relayed"}:${linkID}`;
}

export class HandshakeRateLimiter {
  private readonly starts = new SlidingWindowLimiter(
    MAX_STARTS_PER_PEER,
    WINDOW_MS,
  );
  private readonly inbound = new SlidingWindowLimiter(
    MAX_PER_SOURCE,
    WINDOW_MS,
  );
  private readonly initiations = new SlidingWindowLimiter(
    MAX_INITIATIONS,
    WINDOW_MS,
  );

  // Our own msg1. Nothing inbound is charged here.
  allowStart(peerID: string, now: number): boolean {
    return this.starts.tryAcquire(peerID, now);
  }

  // An inbound msg1. Checks both budgets before recording either, so a
  // refusal by one never spends the other.
  allowInitiation(source: string, now: number): boolean {
    if (!this.initiations.allows(ALL_SOURCES, now)) return false;
    if (!this.inbound.tryAcquire(source, now)) return false;
    this.initiations.record(ALL_SOURCES, now);
    return true;
  }

  // Whether to read an inbound msg2 or msg3. Only one that turns out not to
  // belong to the handshake is charged (noteFailedReply), so genuine traffic
  // costs its link nothing.
  allowReply(source: string, now: number): boolean {
    return this.inbound.allows(source, now);
  }

  noteFailedReply(source: string, now: number): void {
    this.inbound.record(source, now);
  }
}
