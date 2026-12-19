// Publishes our DM relay list (core/nostr/dm-relay-list) once per change.
//
// The digest of what a relay last accepted is kept across launches, so relays
// see the event again only when the account or its relays change: a list
// re-signed at every launch would date each one, in public. A send no relay
// accepts records nothing, so the next connect tries again.
//
// In MMKV_STORE_IDS: the digest names the account, and a panic wipe clears it.

import { buildDmRelayList, dmRelayListDigest } from "@core/nostr/dm-relay-list";
import type { NostrClient } from "@core/nostr/nostr-client";
import { getStorage } from "@store/mmkv";

export const DM_RELAY_LIST_STORAGE_ID = "dm-relay-list";
const DIGEST_KEY = "digest";

// The list being sent and the client sending it, so connects landing close
// together send it once, while a client built meanwhile (Tor toggled) still
// sends its own.
let inFlight: { digest: string; client: NostrClient } | null = null;

// `isCurrent` runs when the relays answer: a client torn down meanwhile (Tor
// toggled, the mesh stopped, a panic wipe) records nothing.
export function publishDmRelayListIfChanged(
  client: NostrClient,
  privKey: Uint8Array,
  pubkeyHex: string,
  isCurrent: () => boolean,
): void {
  const relays = client.activeRelays;
  const digest = dmRelayListDigest(pubkeyHex, relays);
  const storage = getStorage(DM_RELAY_LIST_STORAGE_ID);
  if (inFlight?.digest === digest && inFlight.client === client) return;
  if (digest === storage.getString(DIGEST_KEY)) return;
  const event = buildDmRelayList(relays, privKey);
  if (event === null) return;
  const sending = { digest, client };
  inFlight = sending;
  // Signed in as the account if a relay asks: the list names it anyway.
  client
    .publish(event, undefined, privKey)
    .then(() => {
      if (isCurrent()) storage.set(DIGEST_KEY, digest);
    })
    .catch(() => undefined)
    .finally(() => {
      if (inFlight === sending) inFlight = null;
    });
}
