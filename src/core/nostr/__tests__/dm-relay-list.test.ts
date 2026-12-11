// Our NIP-17 kind 10050, held to the shape bitchat-ios publishes.

import { generateSecretKey, getPublicKey, verifyEvent } from "nostr-tools";
import { buildDmRelayList, dmRelayListDigest } from "../dm-relay-list";

const privKey = generateSecretKey();
const pubkey = getPublicKey(privKey);

test("lists each wss:// relay, signed by the account key, with empty content", () => {
  const event = buildDmRelayList(
    [" wss://relay.damus.io ", "ws://plain.example", "wss://nos.lol"],
    privKey,
  )!;
  expect(event.kind).toBe(10050);
  expect(event.pubkey).toBe(pubkey);
  expect(event.content).toBe("");
  expect(event.tags).toEqual([
    ["relay", "wss://relay.damus.io"],
    ["relay", "wss://nos.lol"],
  ]);
  expect(verifyEvent(event)).toBe(true);
});

test("lists at most 8 relays", () => {
  const relays = Array.from({ length: 10 }, (_, i) => `wss://r${i}.example`);
  expect(buildDmRelayList(relays, privKey)!.tags).toHaveLength(8);
});

test("publishes no list without a wss:// relay", () => {
  expect(buildDmRelayList([], privKey)).toBeNull();
  expect(buildDmRelayList(["ws://plain.example"], privKey)).toBeNull();
});

test("the digest changes with the account or the listed relays only", () => {
  const relays = ["wss://relay.damus.io", "wss://nos.lol"];
  const digest = dmRelayListDigest(pubkey, relays);
  expect(dmRelayListDigest(pubkey, [...relays])).toBe(digest);
  expect(dmRelayListDigest(pubkey, [...relays, "ws://ignored.example"])).toBe(
    digest,
  );
  expect(dmRelayListDigest(pubkey, [...relays, "wss://more.example"])).not.toBe(
    digest,
  );
  expect(dmRelayListDigest(getPublicKey(generateSecretKey()), relays)).not.toBe(
    digest,
  );
});
