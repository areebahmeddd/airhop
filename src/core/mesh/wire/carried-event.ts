// What a Nostr carrier (0x28) may hold: which event kinds cross in each
// direction, how old an event may be, and which cell it must name. bitchat-ios
// applies the same rules, so a carried event one app takes the other takes too.
//
// Structural only. These run before the Schnorr check and never replace it: a
// signature proves who wrote an event, and these prove it belongs in this
// room, this cell and this moment.

import type { Event as NostrEvent } from "nostr-tools";

export const GEOHASH_CHANNEL_KIND = 20000;
const GEOHASH_PRESENCE_KIND = 20001;
export const LOCATION_NOTE_KIND = 1;
const REACTION_KIND = 7;

// What a gateway carries either way, as bitchat-ios does: geohash chat,
// and the kind 1 notes and kind 7 reactions an offline bitchat-ios phone
// posts to a place. Nothing else (DMs, profiles, courier drops) crosses.
export const GATEWAY_CARRIED_KINDS: ReadonlySet<number> = new Set([
  GEOHASH_CHANNEL_KIND,
  LOCATION_NOTE_KIND,
  REACTION_KIND,
]);

// What a bridge broadcasts onto the mesh: geohash chat and presence.
export const BRIDGE_DOWNLINK_KINDS: ReadonlySet<number> = new Set([
  GEOHASH_CHANNEL_KIND,
  GEOHASH_PRESENCE_KIND,
]);

// Older than this either way and receivers drop it, so nobody carries it.
export const CARRIER_MAX_EVENT_AGE_SECONDS = 15 * 60;

// The carried JSON as an event, or null when it does not parse. Its shape is
// whatever the sender wrote, so every field is still unchecked.
export function parseCarriedEvent(eventJSON: Uint8Array): NostrEvent | null {
  try {
    return JSON.parse(new TextDecoder().decode(eventJSON)) as NostrEvent;
  } catch {
    return null;
  }
}

export function isFreshCarriedEvent(event: NostrEvent, nowMs: number): boolean {
  return (
    Math.abs(nowMs / 1000 - event.created_at) <= CARRIER_MAX_EVENT_AGE_SECONDS
  );
}

// A fresh event of a kind the direction carries, whose own signed tag names
// the carrier's cell: `g` for geohash chat, `r` for a bridge's rendezvous.
export function carriedEventFits(
  event: NostrEvent,
  kinds: ReadonlySet<number>,
  cellTag: "g" | "r",
  geohash: string,
  nowMs: number,
): boolean {
  return (
    typeof event.kind === "number" &&
    kinds.has(event.kind) &&
    Array.isArray(event.tags) &&
    event.tags.some(
      (t) => t.length >= 2 && t[0] === cellTag && t[1] === geohash,
    ) &&
    isFreshCarriedEvent(event, nowMs)
  );
}
