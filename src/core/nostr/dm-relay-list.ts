// Our NIP-17 DM relay list (kind 10050): the relays our inbox reads.
//
// NIP-17 has a sender skip anyone without one, so a standard client never
// writes to an account that has not published it. bitchat-ios publishes the
// same event: signed by the account key, empty content, a `relay` tag for
// each wss:// relay, at most 8. Location identities publish none; only
// bitchat writes to them, and it needs no list.

import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { finalizeEvent, type Event } from "nostr-tools";

export const KIND_DM_RELAY_LIST = 10050;

// bitchat-ios's cap.
const MAX_LISTED_RELAYS = 8;

export function listedDmRelays(relays: readonly string[]): string[] {
  return relays
    .map((url) => url.trim())
    .filter((url) => url.startsWith("wss://"))
    .slice(0, MAX_LISTED_RELAYS);
}

// Names what a list says for this account, so it is published again only
// when the account or its relays change, never at each launch.
export function dmRelayListDigest(
  pubkeyHex: string,
  relays: readonly string[],
): string {
  const listed = `${pubkeyHex}|${listedDmRelays(relays).join(",")}`;
  return bytesToHex(sha256(new TextEncoder().encode(listed)));
}

// Null when no relay qualifies: an empty list would tell senders we take no
// DMs at all.
export function buildDmRelayList(
  relays: readonly string[],
  privKey: Uint8Array,
): Event | null {
  const listed = listedDmRelays(relays);
  if (listed.length === 0) return null;
  return finalizeEvent(
    {
      kind: KIND_DM_RELAY_LIST,
      created_at: Math.floor(Date.now() / 1000),
      tags: listed.map((url) => ["relay", url]),
      content: "",
    },
    privKey,
  );
}
