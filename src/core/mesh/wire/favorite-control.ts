// bitchat's favorite notice: a private message whose text is
//
//   [FAVORITED]:<npub>     or     [UNFAVORITED]:<npub>
//
// with the `:<npub>` part absent when the sender has no Nostr identity.
// bitchat extends the favorite form to the signed binding
// `[FAVORITED]:<npub>:<noise key>:<signing key>:<sig>`
// (nostr-route-exchange.ts), and sends it as DM text in an invite acceptance
// as well as inside Noise payload 0x22. bitchat swallows a notice on receipt.
// Airhop has no favorites to update, so it only has to keep the control text
// out of a thread and a notification. A 0x22 never reaches this check: it is
// its own payload type, never private-message text.
//
// Trimmed, then only the bare marker or the marker and a colon counts, the
// only forms bitchat sends. A person's own "[FAVORITED] nice" is a message.

const PREFIXES = ["[FAVORITED]", "[UNFAVORITED]"] as const;

export function isFavoriteControl(content: string): boolean {
  const trimmed = content.trim();
  return PREFIXES.some(
    (prefix) => trimmed === prefix || trimmed.startsWith(`${prefix}:`),
  );
}
