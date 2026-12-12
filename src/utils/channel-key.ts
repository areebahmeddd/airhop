// The channel-key format, as pure string handling.
//
// A channel is identified by a prefixed key: `dm:<peerID>`, `group:<id>`,
// `geohash:<gh>` for a teleported cell, or a bare `#name`. Recognizing and
// building those keys needs no service, no store and no network, so it lives
// here where every layer can import it. The keys are stored as they are, so
// none of these strings may change.

import { NOSTR_ID_PREFIX } from "./username";

const DM_PREFIX = "dm:";
const GROUP_PREFIX = "group:";

export function dmChannel(peerID: string): string {
  return `${DM_PREFIX}${peerID}`;
}

export function isDmChannel(channel: string): boolean {
  return channel.startsWith(DM_PREFIX);
}

// The peer behind a DM key. The caller has already checked the prefix, so a
// non-DM key comes back with its first three characters cut, as it always has.
export function peerIDOfDm(channel: string): string {
  return channel.slice(DM_PREFIX.length);
}

// A DM with a Nostr-only correspondent, keyed by their pubkey until a scan or
// a card exchange ties it to a mesh peer.
export function isNostrDmChannel(channel: string): boolean {
  return channel.startsWith(`${DM_PREFIX}${NOSTR_ID_PREFIX}`);
}

export function groupChannel(groupIDHex: string): string {
  return `${GROUP_PREFIX}${groupIDHex}`;
}

export function isGroupChannel(channel: string): boolean {
  return channel.startsWith(GROUP_PREFIX);
}

// The group behind a group key, under the same contract as peerIDOfDm.
export function groupIDOf(channel: string): string {
  return channel.slice(GROUP_PREFIX.length);
}

// Channel name -> geohash precision. Cell sizes are the standard geohash grid,
// chosen to match the coverage each channel advertises in the UI:
//   7 -> ~153 m      (city block)
//   6 -> ~1.2 km     (neighborhood)
//   5 -> ~4.9 km     (city)
//   4 -> ~39 km      (province / state)
//   2 -> ~1250 km    (region)
//
// #bluetooth is deliberately absent: it is the BLE-only channel and must never
// be bridged to the internet.
export const GEO_CHANNEL_PRECISION: Readonly<Record<string, number>> = {
  "#block": 7,
  "#neighborhood": 6,
  "#city": 5,
  "#province": 4,
  "#region": 2,
};

// A teleported location cell: one opened by its geohash rather than by being
// there, so it needs no location permission and never moves. The geohash after
// the prefix is the bare lowercase one that rides the Nostr `g` tag, and the
// key matches bitchat's for the same cell, so the two interoperate.
export const MANUAL_GEO_PREFIX = "geohash:";

export function isManualGeoChannel(channel: string): boolean {
  return channel.startsWith(MANUAL_GEO_PREFIX);
}

// The cell a teleported channel points at, or null when the key is not one.
export function manualGeohashOf(channel: string): string | null {
  return isManualGeoChannel(channel)
    ? channel.slice(MANUAL_GEO_PREFIX.length)
    : null;
}

export function geohashChannel(geohash: string): string {
  return `${MANUAL_GEO_PREFIX}${geohash}`;
}

export function isGeoChannel(channel: string): boolean {
  return channel in GEO_CHANNEL_PRECISION || isManualGeoChannel(channel);
}

// The standard geohash base32 alphabet (no a/i/l/o).
const GEOHASH_ALPHABET = "0123456789bcdefghjkmnpqrstuvwxyz";

// Canonicalize raw user input into a geohash: lowercase, drop a leading #,
// discard anything outside the alphabet, cap at 12 chars. The same rule as
// bitchat-ios, so both apps accept the same strings.
export function normalizeGeohash(raw: string): string {
  return [...raw.trim().toLowerCase().replace(/#/g, "")]
    .filter((c) => GEOHASH_ALPHABET.includes(c))
    .join("")
    .slice(0, 12);
}

// A geohash the user may teleport to: 1 to 12 alphabet chars, as bitchat-ios
// accepts. A 1-char cell is thousands of kilometers wide, but bitchat-ios users
// post there and link to it, so refusing it would strand those links.
export function isValidGeohash(gh: string): boolean {
  return (
    gh.length >= 1 &&
    gh.length <= 12 &&
    [...gh].every((c) => GEOHASH_ALPHABET.includes(c))
  );
}
