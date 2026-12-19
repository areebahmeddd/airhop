// Nostr keys and mesh peer IDs that name each other, learned outside a contact.
//
// Two directions, each a claim one side alone can make:
//   claimedBy  npub -> the peer ID that npub's sealed DMs name as their sender.
//              The seal proves the npub wrote it, not that it owns the peer ID.
//   learned    peer ID -> the npub its proven session handed over (0x54), kept
//              only for a peer a DM has passed with, so a relaunch can still
//              reach them over the internet without making them a contact.
//
// And one fact about an npub alone: `plainSenders`, the Nostr-only
// correspondents whose last DM came from a standard Nostr app (plain NIP-17),
// so a reply goes in the form that app reads. Kept while their thread is.
//
// A peer whose session names N and whose N names it back is the same person
// (mesh-service vouchNostrKey). Persisted so the halves can arrive launches
// apart. Like the chat history it serves, a panic wipe clears it and a device
// transfer moves it, and a `learned` entry goes when its thread is removed.

import { dmChannel } from "@utils/channel-key";
import { nostrId } from "@utils/username";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandStorage } from "./mmkv";

// Each map is bounded: any npub can drop a DM in the inbox, and every one of
// them would otherwise leave an entry on disk for good. Far above the threads
// one person keeps open with people outside their contacts.
const MAX_ENTRIES = 256;

interface NostrKeysState {
  claimedBy: Record<string, string>;
  learned: Record<string, string>;
  // A set: the value means nothing.
  plainSenders: Record<string, true>;
  noteClaim: (npub: string, peerID: string) => void;
  learn: (peerID: string, npub: string) => void;
  forgetClaim: (npub: string) => void;
  // What the npub's latest DM was written in, a standard Nostr app or not.
  notePlainSender: (npub: string, plain: boolean) => void;
  // Everything held for this peer, on a block or a delete.
  forgetPeer: (peerID: string) => void;
  // Drop what no open thread needs: a claim lives while the `dm:nostr_` thread
  // a fold would move is open, a learned key while the peer's thread is.
  retainThreads: (channels: readonly string[]) => void;
  clearAll: () => void;
}

// Re-set as the newest key, then the oldest dropped past the cap. Insertion
// order is the age: neither key kind is an integer-like string, so object
// order holds.
function withNewest<V>(
  map: Record<string, V>,
  key: string,
  value: V,
): Record<string, V> {
  const next = { ...map };
  delete next[key];
  next[key] = value;
  const keys = Object.keys(next);
  for (let i = 0; i < keys.length - MAX_ENTRIES; i++) delete next[keys[i]];
  return next;
}

function filtered<V>(
  map: Record<string, V>,
  keep: (key: string, value: V) => boolean,
): Record<string, V> {
  const next: Record<string, V> = {};
  for (const [k, v] of Object.entries(map)) if (keep(k, v)) next[k] = v;
  return next;
}

type Maps = Pick<NostrKeysState, "claimedBy" | "learned" | "plainSenders">;

// Filtering only ever removes, so equal sizes mean nothing went.
function unchanged(s: Maps, next: Maps): boolean {
  return (
    Object.keys(next.claimedBy).length === Object.keys(s.claimedBy).length &&
    Object.keys(next.learned).length === Object.keys(s.learned).length &&
    Object.keys(next.plainSenders).length === Object.keys(s.plainSenders).length
  );
}

export const useNostrKeysStore = create<NostrKeysState>()(
  persist(
    (set, get) => ({
      claimedBy: {},
      learned: {},
      plainSenders: {},

      noteClaim(npub, peerID) {
        if (get().claimedBy[npub] === peerID) return;
        set((s) => ({ claimedBy: withNewest(s.claimedBy, npub, peerID) }));
      },

      learn(peerID, npub) {
        if (get().learned[peerID] === npub) return;
        set((s) => ({ learned: withNewest(s.learned, peerID, npub) }));
      },

      forgetClaim(npub) {
        if (get().claimedBy[npub] === undefined) return;
        set((s) => ({ claimedBy: filtered(s.claimedBy, (k) => k !== npub) }));
      },

      notePlainSender(npub, plain) {
        if ((get().plainSenders[npub] === true) === plain) return;
        set((s) => ({
          plainSenders: plain
            ? withNewest(s.plainSenders, npub, true as const)
            : filtered(s.plainSenders, (k) => k !== npub),
        }));
      },

      forgetPeer(peerID) {
        const s = get();
        const next = {
          claimedBy: filtered(s.claimedBy, (_, p) => p !== peerID),
          learned: filtered(s.learned, (p) => p !== peerID),
          plainSenders: filtered(
            s.plainSenders,
            (npub) => nostrId(npub) !== peerID,
          ),
        };
        if (unchanged(s, next)) return;
        set(next);
      },

      retainThreads(channels) {
        const open = new Set(channels);
        const s = get();
        const claimedBy = filtered(s.claimedBy, (npub) =>
          open.has(dmChannel(nostrId(npub))),
        );
        const learned = filtered(s.learned, (peerID) =>
          open.has(dmChannel(peerID)),
        );
        const plainSenders = filtered(s.plainSenders, (npub) =>
          open.has(dmChannel(nostrId(npub))),
        );
        const next = { claimedBy, learned, plainSenders };
        if (unchanged(s, next)) return;
        set(next);
      },

      clearAll() {
        set({ claimedBy: {}, learned: {}, plainSenders: {} });
      },
    }),
    {
      name: "nostr-keys-store",
      storage: createJSONStorage(() => zustandStorage("nostr-keys-store")),
      partialize: (s) => ({
        claimedBy: s.claimedBy,
        learned: s.learned,
        plainSenders: s.plainSenders,
      }),
    },
  ),
);
