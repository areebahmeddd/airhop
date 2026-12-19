// The facts every clear-net side channel is gated on, read from the stores.
//
// Predicates rather than one verdict, because the sites compose them
// differently. The OS geocoder refuses a Tor claim on both platforms, since it
// runs in a system process no app proxy reaches. The update check and a Blossom
// request refuse it on iOS only, where nothing but the Nostr socket is proxied;
// on Android the request rides Tor. All refuse with the internet off.
//
// Stores only, no native module, so the panic wipe and the stores that import
// this stay loadable without a native host.

import { useMeshStateStore } from "@store/mesh-state-store";
import { useSettingsStore } from "@store/settings-store";
import { Platform } from "react-native";

// The user switched the internet half off ("Bluetooth only").
export function internetOff(): boolean {
  return !useSettingsStore.getState().internetEnabled;
}

// The user asked for Tor, or it is carrying traffic. Either counts: a request
// that slips out while Tor is still starting is the leak the user opted out of.
export function torClaimed(): boolean {
  return (
    useSettingsStore.getState().torEnabled ||
    useMeshStateStore.getState().torActive
  );
}

// An onion name resolves only inside Tor (RFC 7686); anywhere else it would
// reach the system resolver. Android requests ride Tor once it is claimed, and
// on iOS only the Nostr socket does.
export function onionReachable(): boolean {
  return Platform.OS === "android" && torClaimed() && !internetOff();
}

export type RemoteMediaBlock = "internet-off" | "tor";

// Why a Blossom server may not be reached now, for an upload or a fetch.
export function remoteMediaNetworkBlock(): RemoteMediaBlock | null {
  if (internetOff()) return "internet-off";
  if (Platform.OS === "ios" && torClaimed()) return "tor";
  return null;
}
