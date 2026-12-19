// The DM relay list goes out once per change, and is recorded only once a
// relay accepts it for the client still in use.

import type { NostrClient } from "@core/nostr/nostr-client";
import { getStorage } from "@store/mmkv";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import {
  DM_RELAY_LIST_STORAGE_ID,
  publishDmRelayListIfChanged,
} from "../dm-relay-list-publisher";

const privKey = generateSecretKey();
const pubkey = getPublicKey(privKey);

function fakeClient(
  answer: () => Promise<unknown>,
  relays = ["wss://relay.damus.io"],
): { client: NostrClient; publish: jest.Mock } {
  const publish = jest.fn(answer);
  return {
    client: { activeRelays: relays, publish } as unknown as NostrClient,
    publish,
  };
}

const settle = (): Promise<void> => new Promise((r) => setTimeout(r, 0));

beforeEach(() => getStorage(DM_RELAY_LIST_STORAGE_ID).clearAll());

test("publishes once, then not again until the list changes", async () => {
  const { client, publish } = fakeClient(() => Promise.resolve({ ok: true }));
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  await settle();
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  expect(publish).toHaveBeenCalledTimes(1);

  const moved = fakeClient(
    () => Promise.resolve({ ok: true }),
    ["wss://relay.damus.io", "wss://nos.lol"],
  );
  publishDmRelayListIfChanged(moved.client, privKey, pubkey, () => true);
  expect(moved.publish).toHaveBeenCalledTimes(1);
});

test("a list no relay accepted is sent again on the next connect", async () => {
  const { client, publish } = fakeClient(() =>
    Promise.reject(new Error("Publish rejected by every relay")),
  );
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  await settle();
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  expect(publish).toHaveBeenCalledTimes(2);
});

test("a client built while the last one's list was in flight sends its own", async () => {
  const old = fakeClient(() => new Promise(() => undefined));
  const rebuilt = fakeClient(() => Promise.resolve({ ok: true }));
  publishDmRelayListIfChanged(old.client, privKey, pubkey, () => false);
  publishDmRelayListIfChanged(rebuilt.client, privKey, pubkey, () => true);
  expect(rebuilt.publish).toHaveBeenCalledTimes(1);
  await settle();
});

test("an answer for a client torn down meanwhile records nothing", async () => {
  const { client, publish } = fakeClient(() => Promise.resolve({ ok: true }));
  publishDmRelayListIfChanged(client, privKey, pubkey, () => false);
  await settle();
  publishDmRelayListIfChanged(client, privKey, pubkey, () => true);
  expect(publish).toHaveBeenCalledTimes(2);
});
