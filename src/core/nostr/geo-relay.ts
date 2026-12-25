// Geographic relay directory: picks the nearest Nostr relays from the bundled
// directory. Nothing is fetched at runtime; see geo-relay-source.ts.
//
// Relay list source: assets/data/nostr_relays.csv, bundled at build time.
// Rows: Relay URL,Latitude,Longitude
//
// Nearest-relay selection uses the Haversine great-circle formula, measured
// from the center of a geohash cell.

import { isPublicHostname } from "@utils/public-hostname";

// Relays to publish to and subscribe on per geohash cell, both ways: the 5
// nearest, which are the ones bitchat uses, plus the next 5 as warm
// backups. The first 5 keep every bitchat client in reach. The backups carry
// traffic even while the primaries work, so two people on opposite sides of a
// partial outage still share a relay. NostrClient sizes its per-call ceiling
// from this, so it lives here and nowhere else.
export const GEO_RELAY_COUNT = 10;

// How many relays a user may add by hand. A ceiling rather than a preference:
// every custom relay is an extra socket held open alongside the cell's
// auto-discovered set, and NostrClient sizes its per-call relay ceiling around
// this number so a custom relay is never silently dropped.
export const MAX_CUSTOM_RELAYS = 5;

export interface RelayEntry {
  url: string; // wss://host[:port], as returned by validateRelayUrl
  lat: number; // decimal degrees
  lng: number; // decimal degrees
}

// Haversine distance in kilometers between two (lat, lng) points.
export function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

// Parse the CSV format: "Relay URL,Latitude,Longitude" with a header row.
// Invalid rows are silently skipped (attacker-controlled relay content).
export function parseRelaysCsv(csv: string): RelayEntry[] {
  const entries: RelayEntry[] = [];
  const lines = csv.split(/\r?\n/);
  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const parts = line.split(",");
    if (parts.length < 3) continue;

    const rawUrl = parts[0].trim();
    const lat = parseFloat(parts[1]);
    const lng = parseFloat(parts[2]);

    if (!isFinite(lat) || !isFinite(lng)) continue;
    if (lat < -90 || lat > 90 || lng < -180 || lng > 180) continue;

    const url = validateRelayUrl(rawUrl);
    if (!url) continue;

    entries.push({ url, lat, lng });
  }
  return entries;
}

// bitchat's four built-in relays, matched host for host: reachable over Tor
// (some large relays refuse exit nodes), and they hand back the NIP-59
// gift-wraps they accept (some hide them). One literal for the two roles below,
// so an edit cannot land on only one of them.
//
// Alphabetical, the order Settings lists them in: every client opens all four
// wherever it is, and nearestRelays re-sorts by the query point anyway.
const WELL_KNOWN_RELAYS: RelayEntry[] = [
  { url: "wss://nostr.bitcoiner.social", lat: 47.6743, lng: -117.112 },
  { url: "wss://nostr.data.haus", lat: 50.4754, lng: 12.3683 },
  { url: "wss://relay.ditto.pub", lat: 40.7357, lng: -74.1724 },
  { url: "wss://relay.primal.net", lat: 40.7128, lng: -74.006 },
];

// Geo role: used when the directory is empty. The only reader of the
// coordinates above.
const FALLBACK_RELAYS: RelayEntry[] = WELL_KNOWN_RELAYS;

// DM role: NostrClient's default pool for gift-wrapped DMs, private channels and
// wallet lookups. Deliberately NOT affected by the user's custom relays, which
// scope to location channels and the mesh bridge.
export const DEFAULT_DM_RELAYS: readonly string[] = WELL_KNOWN_RELAYS.map(
  (r) => r.url,
);

export class GeoRelayDirectory {
  private entries: RelayEntry[] = [];

  // For the CSV form of the directory, which only tests load: Metro does not
  // bundle .csv, so the app loads the generated TypeScript module
  // (src/data/relays.ts) through loadEntries instead.
  load(csv: string): void {
    this.loadEntries(parseRelaysCsv(csv));
  }

  // validateRelayUrl canonicalizes, so "host" and "host:443" collapse to one
  // relay. nearestRelays returns a fixed count, so a surviving duplicate would
  // take a slot and push out the relay bitchat picks last, splitting the cell.
  loadEntries(entries: readonly RelayEntry[]): void {
    const seen = new Set<string>();
    this.entries = [];
    for (const e of entries) {
      const url = validateRelayUrl(e.url);
      if (url === null || seen.has(url)) continue;
      seen.add(url);
      this.entries.push({ url, lat: e.lat, lng: e.lng });
    }
  }

  // The N nearest relays to (lat, lng), or the well-known set when the directory
  // is empty, so a cell is never left with nowhere to publish.
  nearestRelays(
    lat: number,
    lng: number,
    count: number = GEO_RELAY_COUNT,
  ): string[] {
    const pool = this.entries.length > 0 ? this.entries : FALLBACK_RELAYS;

    const sorted = pool
      .map((e) => ({ url: e.url, km: haversineKm(lat, lng, e.lat, e.lng) }))
      // Ties break on URL, not insertion order: publisher and subscriber must
      // independently arrive at the same relay set, or messages get published
      // to relays the other side never subscribed to and the channel silently
      // drops traffic. Many relays in the directory share identical
      // coordinates, so ties are common.
      .sort((a, b) => (a.km !== b.km ? a.km - b.km : a.url < b.url ? -1 : 1));

    return sorted.slice(0, count).map((e) => e.url);
  }

  // Relays nearest the CENTER of a geohash cell, not the user's own position.
  //
  // Every participant in a cell must converge on the same relay set. Selecting
  // by personal position would give two people in opposite corners of the same
  // city cell different relays, and they would never see each other's messages.
  closestRelaysToGeohash(
    geohash: string,
    decodeCenter: (hash: string) => { lat: number; lng: number },
    count: number = GEO_RELAY_COUNT,
  ): string[] {
    const center = decodeCenter(geohash);
    return this.nearestRelays(center.lat, center.lng, count);
  }

  get size(): number {
    return this.entries.length;
  }
}

// The relay set for a cell, per the Geo-relay discovery toggle. On keeps the
// `count` nearest intact, because converging on them is what makes location
// channels interoperate with bitchat, and appends the custom relays. Off uses
// the custom relays alone, trading interop for control.
//
// Off with none is unreachable while the store holds RELAY_SOURCE_INVARIANT; the
// branch stays as the last defense against a cell with no relays, which fails
// silently.
export function mergeGeoRelays(
  nearest: readonly string[],
  custom: readonly string[],
  discovery: boolean,
  count: number,
): string[] {
  const near = nearest.slice(0, count);
  if (!discovery) {
    return custom.length > 0 ? [...custom] : near;
  }
  return [...new Set([...near, ...custom])];
}

// Validate + normalize a user-entered relay to a `wss://host[:port]` URL, or
// return null if it is not a well-formed public relay. A custom relay a user
// pins is held to the same bar as the bundled directory: ASCII only, wss/https
// scheme, no credentials/query/fragment/path, and a public DNS hostname
// (isPublicHostname). A non-standard port is kept.
export function validateRelayUrl(raw: string): string | null {
  const value = raw.trim();
  // Printable ASCII only (no spaces, no control characters).
  if (value.length === 0 || !/^[!-~]+$/.test(value)) return null;

  let rest = value;
  const scheme = /^([a-z][a-z0-9+.-]*):\/\//i.exec(value);
  if (scheme !== null) {
    const s = scheme[1].toLowerCase();
    if (s !== "wss" && s !== "https") return null;
    rest = value.slice(scheme[0].length);
  }
  // No userinfo, query, or fragment.
  if (rest.includes("@") || rest.includes("?") || rest.includes("#")) {
    return null;
  }
  // Only an empty path or "/" is allowed.
  const slash = rest.indexOf("/");
  let authority = rest;
  if (slash !== -1) {
    if (rest.slice(slash) !== "/") return null;
    authority = rest.slice(0, slash);
  }

  let host = authority;
  let port: number | undefined;
  const colon = authority.lastIndexOf(":");
  if (colon !== -1) {
    const portStr = authority.slice(colon + 1);
    if (!/^[0-9]+$/.test(portStr)) return null;
    port = parseInt(portStr, 10);
    if (port < 1 || port > 65535) return null;
    host = authority.slice(0, colon);
  }

  host = host.toLowerCase();
  if (!isPublicHostname(host)) return null;

  const hostPort =
    port !== undefined && port !== 443 ? `${host}:${port}` : host;
  return `wss://${hostPort}`;
}

// The host to show a user for a relay URL. Every relay reaching the UI is
// wss:// (validateRelayUrl normalizes to it, and the directory is wss-only), so
// the scheme says nothing on a row. Display only: the full URL stays the
// identity everywhere else, including as the key for removal.
export function relayDisplayHost(url: string): string {
  return url.replace(/^wss:\/\//, "");
}

// The scheme to show in front of relayDisplayHost, for the one list that wants
// it (see the Message relays rows). Read off the URL rather than written as a
// literal, so the two halves of a row cannot disagree.
export function relayDisplayScheme(url: string): string {
  const scheme = /^[a-z][a-z0-9+.-]*:\/\//i.exec(url);
  return scheme === null ? "" : scheme[0];
}
