// Which npubs write from a standard Nostr app decides the form every reply to
// them takes, so the flag must follow their latest DM and leave with their
// thread.

import { useNostrKeysStore } from "../nostr-keys-store";

const npub = "a".repeat(64);
const other = "b".repeat(64);
const thread = (key: string) => `dm:nostr_${key}`;

beforeEach(() => {
  useNostrKeysStore.getState().clearAll();
});

function plain(): string[] {
  return Object.keys(useNostrKeysStore.getState().plainSenders);
}

describe("plainSenders", () => {
  it("follows what the npub last wrote", () => {
    const store = useNostrKeysStore.getState();
    store.notePlainSender(npub, true);
    store.notePlainSender(other, true);
    expect(plain()).toEqual([npub, other]);
    store.notePlainSender(npub, false);
    expect(plain()).toEqual([other]);
  });

  it("keeps the same state when nothing changed", () => {
    const store = useNostrKeysStore.getState();
    store.notePlainSender(npub, true);
    const before = useNostrKeysStore.getState().plainSenders;
    store.notePlainSender(npub, true);
    store.notePlainSender(other, false);
    expect(useNostrKeysStore.getState().plainSenders).toBe(before);
  });

  it("lasts as long as the thread", () => {
    const store = useNostrKeysStore.getState();
    store.notePlainSender(npub, true);
    store.notePlainSender(other, true);
    store.retainThreads([thread(npub)]);
    expect(plain()).toEqual([npub]);
  });

  it("goes when the npub is blocked or deleted", () => {
    const store = useNostrKeysStore.getState();
    store.notePlainSender(npub, true);
    store.forgetPeer(`nostr_${npub}`);
    expect(plain()).toEqual([]);
  });
});
