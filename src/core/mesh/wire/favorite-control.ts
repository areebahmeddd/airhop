// bitchat's favorite notice: a private message whose text is
//
//   [FAVORITED]:<npub>     or     [UNFAVORITED]:<npub>
//
// with the `:<npub>` part absent when the sender has no Nostr identity.
// bitchat-ios extends the favorite form to the signed binding
// `[FAVORITED]:<npub>:<noise key>:<signing key>:<sig>`
// (nostr-route-exchange.ts), and sends it as DM text in an invite acceptance
// as well as inside Noise payload 0x22. Both bitchat apps swallow a notice on
// receipt. Airhop has no favorites to update, so it only has to keep the
// control text out of a thread and a notification. A 0x22 never reaches this
// check: it is its own payload type, never private-message text.
//
// Matched after trimming, as bitchat-android does. bitchat-ios matches the raw
// prefix, so this accepts everything either would.

const PREFIXES = ["[FAVORITED]", "[UNFAVORITED]"] as const;

export function isFavoriteControl(content: string): boolean {
  const trimmed = content.trim();
  return PREFIXES.some((prefix) => trimmed.startsWith(prefix));
}
