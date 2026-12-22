// How long a conversation has gone without any proof of delivery.
//
// A DM that was published but never delivered looks exactly like one sent a
// minute ago: a single tick. Over weeks that is too quiet to notice, and it is
// all a permanent disappearance leaves: a peer who uninstalled, lost their
// phone, or panic-wiped and came back as a new, unlinkable identity.
//
// It is INFORMATIONAL, never a status. Marking these failed would be wrong:
// gift wraps sit on relays and the inbox asks for them with no lower time
// bound, so a peer who returns after three weeks still receives everything.
//
// It keys on DELIVERY, never on replies. Someone reading and choosing not to
// answer is a normal conversation.

import type { ChatMessage } from "@store/chat-store";

// How long without any confirmation before it is worth saying.
//
// Matched to the outbox's own TTL, when the app stops chasing a message.
// Shorter would fire on an ordinary holiday; much longer and the answer arrives
// too late to act on.
export const DELIVERY_SILENCE_MS = 7 * 24 * 60 * 60 * 1000;

// Whether this message is itself proof the other side received something.
function isConfirmed(msg: ChatMessage): boolean {
  return (
    msg.deliveredAtMs !== undefined ||
    msg.readAtMs !== undefined ||
    msg.status === "delivered" ||
    msg.status === "read"
  );
}

// The point after which nothing sent has been confirmed, or null when there
// is nothing worth saying: a healthy conversation, one with no outgoing messages
// at all, or one whose silence is still inside the window.
//
// Returns the OLDEST unconfirmed send, which answers "since when has nothing
// got through" rather than "when did you last try".
export function unconfirmedSince(
  messages: readonly ChatMessage[],
  nowMs: number,
): number | null {
  // The most recent evidence they are reachable at all. An inbound message
  // counts as much as a receipt: they cannot answer without having received.
  let lastConfirmed = 0;
  for (const msg of messages) {
    if (msg.isSystem === true) continue;
    if (!msg.isMine) {
      lastConfirmed = Math.max(lastConfirmed, msg.timestampMs);
      continue;
    }
    if (isConfirmed(msg)) {
      lastConfirmed = Math.max(
        lastConfirmed,
        msg.readAtMs ?? msg.deliveredAtMs ?? msg.timestampMs,
      );
    }
  }

  let oldest: number | null = null;
  for (const msg of messages) {
    if (!msg.isMine || msg.isSystem === true) continue;
    // Already surfaced in the bubble itself, so counting it here would say the
    // same thing twice, and a reclaimed payment was withdrawn on purpose.
    if (msg.status === "failed" || msg.status === "reclaimed") continue;
    if (isConfirmed(msg)) continue;
    if (msg.timestampMs <= lastConfirmed) continue;
    if (oldest === null || msg.timestampMs < oldest) oldest = msg.timestampMs;
  }

  if (oldest === null) return null;
  return nowMs - oldest >= DELIVERY_SILENCE_MS ? oldest : null;
}
