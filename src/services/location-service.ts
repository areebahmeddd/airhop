// Location for geohash channels and for location pins.
//
// Channels use it to decide which geohash cell the user is in and to pick
// Nostr relays near them; only the truncated geohash is ever published. The
// one time coordinates leave the device is a pin the user confirms, sealed to
// one person.
//
// Balanced accuracy, never High or Highest: a geohash cell is 150 m across at
// its finest here, so GPS-grade precision would buy nothing and cost battery
// and privacy.
//
// Every failure path returns null rather than throwing. Location is optional:
// the app must stay fully usable over BLE with location denied, so a refusal
// degrades geohash channels rather than breaking the app.

import { MAX_USEFUL_ACCURACY_M } from "@core/mesh/wire/location-pin";
import { decodeGeohash } from "@core/nostr/geohash-presence";
import {
  claimPlaceLookup,
  placeNameKey,
  settlePlaceLookup,
} from "@store/place-names-store";
import { withTimeout } from "@utils/with-timeout";
import * as Location from "expo-location";
import { internetOff, torClaimed } from "./network-gate";

export interface Coords {
  lat: number;
  lng: number;
}

// Re-check position at most this often. Geohash cells are large, so polling
// harder would just drain battery for no behavioral change.
const REFRESH_MS = 5 * 60 * 1000;

// A live fix that never comes would stall every geohash channel.
const COARSE_FIX_TIMEOUT_MS = 15_000;

let cached: { coords: Coords; atMs: number } | null = null;

// Ask for foreground location. Safe to call repeatedly: the OS only shows the
// prompt once. Returns false if the user declined.
export async function requestLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    return status === Location.PermissionStatus.GRANTED;
  } catch {
    return false;
  }
}

export async function hasLocationPermission(): Promise<boolean> {
  try {
    const { status } = await Location.getForegroundPermissionsAsync();
    return status === Location.PermissionStatus.GRANTED;
  } catch {
    return false;
  }
}

// The same reading, keeping the distinction a boolean throws away: whether the
// OS will still show its prompt.
//
// The Permissions screen needs this: a permanently denied location must not
// render as an ordinary "Allow" whose tap is a silent no-op, the one state where
// the only useful action is a trip to Settings. Everything that just wants a
// yes/no keeps using hasLocationPermission.
export async function locationPermissionState(): Promise<{
  granted: boolean;
  canAskAgain: boolean;
}> {
  try {
    const { status, canAskAgain } =
      await Location.getForegroundPermissionsAsync();
    return {
      granted: status === Location.PermissionStatus.GRANTED,
      canAskAgain,
    };
  } catch {
    // Unreadable. "Can ask again" is the recoverable guess: it offers the
    // prompt, which is harmless if it turns out to be a no-op, where guessing
    // blocked would send someone to Settings for a permission they could have
    // granted in place.
    return { granted: false, canAskAgain: true };
  }
}

// A live fix. Only one the user asked for may raise Android's "turn on
// location accuracy" dialog: with location off, any other would cover the
// screen at every launch and every refresh.
function liveFix(asked: boolean): Promise<Location.LocationObject> {
  return Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
    mayShowUserSettingsDialog: asked,
  });
}

// Current coarse position, or null if unavailable or denied. Served from a
// short cache so several callers on one screen do not each trigger a fix.
//
// The permission is checked before the cache, and a denial drops it: a fix
// taken while allowed is still a position, and serving it after the grant was
// revoked would keep the location channels and the bridge on that cell for up
// to REFRESH_MS. iOS keeps the process alive across a revoke, so this is
// reachable there.
//
// Short of that, a failed fix serves the last one: Android gives a backgrounded
// app without background location no fix at all, so otherwise a bridge or
// gateway with the screen off would drop its cell within REFRESH_MS. Location
// switched off for the whole phone is a revocation in all but name (iOS reports
// it as one), so it drops the fix too.
export async function getCoarseLocation(
  forceRefresh = false,
): Promise<Coords | null> {
  if (!(await hasLocationPermission())) {
    cached = null;
    return null;
  }

  if (
    !forceRefresh &&
    cached !== null &&
    Date.now() - cached.atMs < REFRESH_MS
  ) {
    return cached.coords;
  }

  try {
    const position = await Location.getLastKnownPositionAsync();
    // A last-known fix is instant and plenty accurate for a geohash cell;
    // only pay for a live fix when there's nothing cached on the device.
    const resolved =
      position ??
      (await withTimeout<Location.LocationObject | null>(
        liveFix(false),
        COARSE_FIX_TIMEOUT_MS,
        null,
      ));
    if (resolved) {
      const coords: Coords = {
        lat: resolved.coords.latitude,
        lng: resolved.coords.longitude,
      };
      cached = { coords, atMs: Date.now() };
      return coords;
    }
  } catch {
    // No fix available, or location off for the whole phone.
  }
  if (cached === null) return null;
  const enabled = await Location.hasServicesEnabledAsync().catch(() => false);
  if (!enabled) cached = null;
  return cached?.coords ?? null;
}

// A pin says where someone is now, so an old fix is not good enough.
const PIN_MAX_AGE_MS = 60_000;
// A fix that never comes is a sheet that spins forever.
const PIN_FIX_TIMEOUT_MS = 15_000;

export interface PinFix extends Coords {
  // Horizontal accuracy in meters, when the OS gives one.
  accuracyM?: number;
  // When the fix was taken, which is what the pin reports, not when it is sent.
  takenAtMs: number;
}

// Whether a fix is precise enough to pin. An unknown accuracy passes: the card
// says so, where a coarse one would draw an arrow at the wrong place.
function pinnable(position: Location.LocationObject | null): boolean {
  const accuracy = position?.coords.accuracy;
  return (
    position !== null &&
    (accuracy === null ||
      accuracy === undefined ||
      accuracy <= MAX_USEFUL_ACCURACY_M)
  );
}

// A recent fix for a location pin, or null if denied, off, too slow, or too
// coarse to point at anything. `asked` is whether the user asked for it.
export async function getPinLocation(asked = true): Promise<PinFix | null> {
  if (!(await hasLocationPermission())) return null;
  try {
    const lastKnown = await Location.getLastKnownPositionAsync({
      maxAge: PIN_MAX_AGE_MS,
    });
    // A coarse cached fix (a cell tower's) is worth one live attempt.
    const position = pinnable(lastKnown)
      ? lastKnown
      : await withTimeout<Location.LocationObject | null>(
          liveFix(asked),
          PIN_FIX_TIMEOUT_MS,
          null,
        );
    if (position === null || !pinnable(position)) return null;
    return {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      accuracyM: position.coords.accuracy ?? undefined,
      takenAtMs: position.timestamp,
    };
  } catch {
    return null;
  }
}

let hereCache: PinFix | null = null;
let hereInFlight: Promise<PinFix | null> | null = null;
let hereGeneration = 0;

// Where the reader is now, for measuring the distance to a received pin. Held
// to the bounds a sent pin is: a distance drawn from an hour-old or
// cell-tower fix would point confidently at the wrong place, where null lets
// the card say it has no fix. Shared while the fix is younger than a pin may
// be, and in flight once, so a thread of cards costs one fix.
export async function getFreshLocation(): Promise<Coords | null> {
  if (!(await hasLocationPermission())) {
    hereCache = null;
    return null;
  }
  if (hereCache !== null && Date.now() - hereCache.takenAtMs < PIN_MAX_AGE_MS) {
    return hereCache;
  }
  const generation = hereGeneration;
  hereInFlight ??= getPinLocation(false).finally(() => {
    hereInFlight = null;
  });
  const fix = await hereInFlight;
  // A wipe while the fix was coming must not have it land in the new cache.
  if (generation !== hereGeneration) return null;
  hereCache = fix;
  return fix;
}

// Drop the cached fixes. Called on panic wipe so a stale position can't
// outlive the identity that observed it.
export function clearLocationCache(): void {
  cached = null;
  hereCache = null;
  hereGeneration += 1;
}

// Pick the address component that matches the cell's coverage. A 2-char cell is
// a whole region, a 5-char cell a city, a 7-char cell a block, so the useful
// label differs by length.
function pickName(
  geohash: string,
  a: Location.LocationGeocodedAddress,
): string | null {
  const n = geohash.length;
  let name: string | null;
  if (n <= 2) name = a.region ?? a.country;
  else if (n <= 4) name = a.region ?? a.subregion ?? a.city;
  else if (n === 5) name = a.city ?? a.subregion ?? a.region;
  else if (n === 6) name = a.district ?? a.city ?? a.subregion;
  else name = a.district ?? a.name ?? a.street ?? a.city;
  const trimmed = name?.trim();
  return trimmed && trimmed.length > 0 ? trimmed : null;
}

// Kick off a best-effort name lookup for a geohash cell, into the place-names
// store, if none is cached or on its way.
export function resolvePlaceName(geohash: string): void {
  if (geohash.length === 0) return;
  // The geocoder is a system service (Play services, Apple's daemons), so
  // neither the internet switch nor the Tor proxy reaches it: the cell's
  // center would go out from this device's own address. Nothing is claimed,
  // so a later call looks the cell up once allowed.
  if (internetOff() || torClaimed()) return;
  const key = placeNameKey(geohash);
  const claimed = claimPlaceLookup(key);
  if (claimed === null) return;
  void (async () => {
    let name: string | null = null;
    try {
      const { lat, lng } = decodeGeohash(geohash);
      const results = await Location.reverseGeocodeAsync({
        latitude: lat,
        longitude: lng,
      });
      const first = results[0];
      name = first ? pickName(geohash, first) : null;
    } catch {
      // Geocoder or network unavailable: leave it unresolved so a later call
      // can try again. The UI just omits the name meanwhile.
    } finally {
      settlePlaceLookup(key, name, claimed);
    }
  })();
}
