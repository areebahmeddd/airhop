// Human-readable names for geohash cells, e.g. "Old Town".
//
// A location channel is scoped by a geohash, which is precise but unreadable.
// The cell's center is reverse-geocoded once (best-effort, device-side) and the
// result cached, so the UI can show "~Old Town" beside the coverage tag,
// matching how bitchat labels its location channels.
//
// Geocoding is best-effort: it needs a network round-trip and a platform
// geocoder, and either can be unavailable. Every failure resolves to no name and
// the UI simply omits it. A successful lookup is cached (a geohash cell maps to
// the same place forever), so no cell is geocoded twice. Raw coordinates never
// leave the device: only the cell's center is geocoded, and it is derived from
// the geohash the app already knows. Even that is not asked for while the
// internet is off or Tor is on. The lookup itself is resolvePlaceName in
// location-service; this store holds the cache and the in-flight guard.

import { getLocales } from "expo-localization";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandStorage } from "./mmkv";

// Cache keys fold in the language the name was resolved in, so changing the
// phone's language re-resolves a cell and keeps both spellings.
//
// Reverse geocoding is done by the OS in the DEVICE's first language, not the
// app's (iOS CLGeocoder and Android Geocoder both take a locale, but
// `expo-location` exposes neither). So this is the one surface that does not
// follow the in-app picker, and keying on the language is what stops a stale
// spelling outliving the setting that produced it.
export function placeNameKey(geohash: string): string {
  return `${getLocales()[0]?.languageTag ?? "en"}|${geohash}`;
}

interface PlaceNamesState {
  // geohash -> resolved place name.
  names: Record<string, string>;
  clearAll: () => void;
}

// Cells whose lookup is in flight this session, so concurrent renders of the
// same channel do not each fire a geocode. Not persisted: it is purely a
// de-dupe guard for the current process.
const inFlight = new Set<string>();

// Bumped by clearAll, so a geocode still in flight across a panic wipe drops
// its answer instead of writing a visited place back to disk.
let generation = 0;

// Claim a lookup for a cache key: null when the name is cached or already on
// its way, otherwise the generation to hand back to settlePlaceLookup.
export function claimPlaceLookup(key: string): number | null {
  if (usePlaceNamesStore.getState().names[key] !== undefined) return null;
  if (inFlight.has(key)) return null;
  inFlight.add(key);
  return generation;
}

// Release a claim, caching the name it found. A wipe since the claim drops
// the answer and leaves the guard alone, since clearAll emptied it already.
export function settlePlaceLookup(
  key: string,
  name: string | null,
  claimed: number,
): void {
  if (claimed !== generation) return;
  inFlight.delete(key);
  if (name !== null) {
    usePlaceNamesStore.setState((state) => ({
      names: { ...state.names, [key]: name },
    }));
  }
}

export const usePlaceNamesStore = create<PlaceNamesState>()(
  persist(
    (set) => ({
      names: {},

      clearAll() {
        generation++;
        inFlight.clear();
        set({ names: {} });
      },
    }),
    {
      name: "place-names-store",
      storage: createJSONStorage(() => zustandStorage("place-names-store")),
    },
  ),
);
