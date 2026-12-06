// Persistent storage for signed bulletin-board posts and their tombstones.
//
// Posts are signed public notices designed to outlive chat: they stay on disk
// until their author-chosen expiry (max 7 days). Tombstones are retained until
// the deleted post's original expiry so the delete keeps outrunning stale
// copies of the post.
//
// The caller MUST have verified the wire signature (`verifyBoardWire`) before
// calling ingest; this store owns the quota, expiry and de-duplication logic,
// which is the single chokepoint for radio, local echo, and disk restore.
//
// On-disk format is the raw signed wire bytes (re-encoded from the decoded
// post/tombstone, which is byte-identical), re-verified and re-ingested on
// launch. Wiped on panic (its MMKV id is in panic-wipe's MMKV_STORE_IDS).

import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import {
  BoardWireConstants,
  decodeBoardWire,
  encodeBoardWire,
  isUrgent,
  verifyBoardWire,
  type BoardPost,
  type BoardTombstone,
  type BoardWire,
} from "@core/mesh/wire/board-packet";
import { bytesToHex } from "@noble/hashes/utils.js";
import { create } from "zustand";
import { noticeAuthor, useLocationNotesStore } from "./location-notes-store";
import { getStorage } from "./mmkv";

export type BoardIngestResult = "accepted" | "duplicate" | "rejected";

const Limits = {
  MAX_POSTS: 200,
  MAX_POSTS_PER_AUTHOR: 5,
  // A tombstone whose post we never saw: we cannot know the original expiry,
  // so cap at the max post lifetime.
  ORPHAN_TOMBSTONE_LIFETIME_MS: BoardWireConstants.MAX_LIFETIME_MS,
  MAX_ORPHAN_TOMBSTONES: 100,
  MAX_ORPHAN_TOMBSTONES_PER_AUTHOR: 5,
  // Allowance for clock skew between peers when judging received timestamps.
  CLOCK_SKEW_MS: 60 * 60 * 1000,
} as const;

// Whether a post's own times still admit it, whatever the store holds: not yet
// expired, and not dated further ahead than clock skew explains. The decoder
// bounds only the created-to-expires span, so a forged future createdAt would
// sort ahead of honest posts and hold a slot without ever pruning. Pure, so a
// relay can refuse what ingest would reject.
export function isLivePost(post: BoardPost, now: number): boolean {
  return (
    post.expiresAt > now &&
    post.createdAt <= now + Limits.CLOCK_SKEW_MS &&
    post.expiresAt <=
      now + BoardWireConstants.MAX_LIFETIME_MS + Limits.CLOCK_SKEW_MS
  );
}

interface StoredTombstone {
  tombstone: BoardTombstone;
  retainUntil: number;
  // True when no matching post was known at ingest; only these count against
  // the orphan caps.
  isOrphan: boolean;
}

interface BoardState {
  // Live posts across all boards. UI selects a scope via postsForGeohash.
  posts: BoardPost[];
  tombstones: StoredTombstone[];

  ingest: (
    wire: BoardWire,
    now?: number,
    retainUntilOverride?: number,
  ) => BoardIngestResult;
  postsForGeohash: (geohash: string) => BoardPost[];
  isOwnPost: (post: BoardPost, mySigningKey: Uint8Array) => boolean;
  prune: (now?: number) => void;
  forgetAuthor: (signingKey: Uint8Array) => void;
  // The Nostr copy one of our own posts was bridged as, by post ID hex.
  noteBridgedEvent: (postIDHex: string, eventID: string) => void;
  // Move that event ID to the retractions owed, returning it for the delete
  // to try at once. Owed until a relay accepts it or the note expires at
  // `untilMs` on its own (NIP-40).
  queueBridgedDelete: (
    postIDHex: string,
    geohash: string,
    untilMs: number,
  ) => string | undefined;
  // Retractions still owed, the expired ones dropped.
  pendingBridgedDeletes: (now?: number) => PendingBridgedDelete[];
  // A relay accepted this retraction.
  settleBridgedDelete: (eventID: string) => void;
  clearAll: () => void;
}

const STORAGE_ID = "board-store";
const STORAGE_KEY = "entries";
// Kept beside the posts rather than in memory, so deleting a notice after a
// relaunch still retracts its Nostr copy (NIP-09) instead of leaving it up
// until expiry for everyone reading the cell over the internet.
const BRIDGED_KEY = "bridged";
// NIP-09 retractions of deleted posts that no relay has accepted yet, kept on
// disk for the same reason: one tried offline, or while Tor held the pool,
// would otherwise be lost and leave the note up until it expired.
const BRIDGED_DELETES_KEY = "bridgedDeletes";

export interface PendingBridgedDelete {
  eventID: string;
  geohash: string;
}

// eventID to the cell it was published in and when the note expires anyway.
type StoredDeletes = Record<string, { g: string; u: number }>;

const storage = getStorage(STORAGE_ID);

interface PersistedEntry {
  w: string; // base64 of encodeBoardWire
  r: number | null; // tombstone retainUntil, null for posts
}

function keyEq(a: Uint8Array, b: Uint8Array): boolean {
  return bytesToHex(a) === bytesToHex(b);
}

function idEq(a: Uint8Array, b: Uint8Array): boolean {
  return bytesToHex(a) === bytesToHex(b);
}

// A tombstone is one author's claim about one post ID. Anyone who saw the ID
// can sign a claim of their own, so both halves name it: keyed on the ID alone,
// a stranger's tombstone would shut out, or evict, the author's.
function tombstoneKey(t: BoardTombstone): string {
  return `${bytesToHex(t.postID)}:${bytesToHex(t.authorSigningKey)}`;
}

export const useBoardStore = create<BoardState>((set, get) => {
  function persist(): void {
    const { posts, tombstones } = get();
    const entries: PersistedEntry[] = [
      ...posts.map((post) => ({
        w: bytesToBase64(encodeBoardWire({ kind: "post", post })),
        r: null,
      })),
      ...tombstones.map((t) => ({
        w: bytesToBase64(
          encodeBoardWire({ kind: "tombstone", tombstone: t.tombstone }),
        ),
        r: t.retainUntil,
      })),
    ];
    if (entries.length === 0) storage.remove(STORAGE_KEY);
    else storage.set(STORAGE_KEY, JSON.stringify(entries));
  }

  // Returns possibly-new arrays; callers set() them. Never mutates in place.
  function pruneArrays(
    posts: BoardPost[],
    tombstones: StoredTombstone[],
    now: number,
  ): { posts: BoardPost[]; tombstones: StoredTombstone[]; changed: boolean } {
    const livePosts = posts.filter((p) => p.expiresAt > now);
    const liveTombstones = tombstones.filter((t) => t.retainUntil > now);
    const changed =
      livePosts.length !== posts.length ||
      liveTombstones.length !== tombstones.length;
    return { posts: livePosts, tombstones: liveTombstones, changed };
  }

  function ingestPost(
    post: BoardPost,
    posts: BoardPost[],
    tombstones: StoredTombstone[],
    now: number,
  ): { result: BoardIngestResult; posts: BoardPost[] } {
    if (!isLivePost(post, now)) return { result: "rejected", posts };
    if (
      tombstones.some(
        (t) =>
          idEq(t.tombstone.postID, post.postID) &&
          keyEq(t.tombstone.authorSigningKey, post.authorSigningKey),
      )
    ) {
      return { result: "rejected", posts };
    }
    if (posts.some((p) => idEq(p.postID, post.postID))) {
      return { result: "duplicate", posts };
    }

    let next = [...posts, post];

    // Per-author cap, then global cap; oldest posts (by createdAt) evicted first.
    const authorHex = bytesToHex(post.authorSigningKey);
    const authorPosts = next.filter(
      (p) => bytesToHex(p.authorSigningKey) === authorHex,
    );
    if (authorPosts.length > Limits.MAX_POSTS_PER_AUTHOR) {
      next = evictOldest(next, authorPosts, Limits.MAX_POSTS_PER_AUTHOR);
    }
    if (next.length > Limits.MAX_POSTS) {
      next = evictOldest(next, next, Limits.MAX_POSTS);
    }
    // Even if the new post itself was evicted locally it stays valid mesh-wide,
    // so peers with room should still receive it: report accepted.
    return { result: "accepted", posts: next };
  }

  function evictOldest(
    all: BoardPost[],
    candidates: BoardPost[],
    keep: number,
  ): BoardPost[] {
    const victims = [...candidates]
      .sort((a, b) => a.createdAt - b.createdAt)
      .slice(0, Math.max(0, candidates.length - keep));
    if (victims.length === 0) return all;
    const victimIDs = new Set(victims.map((p) => bytesToHex(p.postID)));
    return all.filter((p) => !victimIDs.has(bytesToHex(p.postID)));
  }

  function ingestTombstone(
    tombstone: BoardTombstone,
    posts: BoardPost[],
    tombstones: StoredTombstone[],
    now: number,
    retainUntilOverride?: number,
  ): {
    result: BoardIngestResult;
    posts: BoardPost[];
    tombstones: StoredTombstone[];
  } {
    const key = tombstoneKey(tombstone);
    if (tombstones.some((t) => tombstoneKey(t.tombstone) === key)) {
      return { result: "duplicate", posts, tombstones };
    }

    // Cap retention by both the claimed deletion time and the receive time, so
    // a doctored far-future deletedAt cannot pin the tombstone past any post
    // still able to arrive.
    const maxRetain = Math.min(
      tombstone.deletedAt + Limits.ORPHAN_TOMBSTONE_LIFETIME_MS,
      now + Limits.ORPHAN_TOMBSTONE_LIFETIME_MS + Limits.CLOCK_SKEW_MS,
    );

    let retainUntil: number;
    let isOrphan: boolean;
    let nextPosts = posts;
    let kept = tombstones;

    const target = posts.find((p) => idEq(p.postID, tombstone.postID));
    if (target !== undefined) {
      // Only the author's key can delete: the tombstone signature was already
      // verified against its embedded key, so requiring that key to match the
      // post's author key suffices.
      if (!keyEq(target.authorSigningKey, tombstone.authorSigningKey)) {
        return { result: "rejected", posts, tombstones };
      }
      retainUntil = target.expiresAt;
      isOrphan = false;
      nextPosts = posts.filter((p) => !idEq(p.postID, tombstone.postID));
      // The author has spoken for this ID, so other keys' claims on it are
      // void, and dropping them frees the orphan slots they held.
      kept = tombstones.filter(
        (t) =>
          !idEq(t.tombstone.postID, tombstone.postID) ||
          keyEq(t.tombstone.authorSigningKey, tombstone.authorSigningKey),
      );
      // A geohash post is also bridged to Nostr as a kind-1 note, and the
      // notices sheet hides that note only while this post exists. Removing the
      // post without saying so un-hides the copy. Mesh-board posts (empty
      // geohash) are never bridged and have none.
      if (target.geohash.length > 0) {
        useLocationNotesStore.getState().suppressBridged({
          geohash: target.geohash,
          content: target.content,
          nickname: noticeAuthor(target.authorNickname),
          createdAtMs: target.createdAt,
        });
      }
    } else if (retainUntilOverride !== undefined) {
      // Restored from disk: the deadline recorded when the tombstone was first
      // applied stands. Orphan status is not persisted, so a restored tombstone
      // no longer counts toward the orphan caps, which bound what one session
      // can take in.
      retainUntil = Math.min(retainUntilOverride, maxRetain);
      isOrphan = false;
    } else {
      // Post unknown (tombstone raced ahead); keep it so a late post is
      // suppressed if it arrives later.
      retainUntil = maxRetain;
      isOrphan = true;
    }

    if (retainUntil <= now) return { result: "rejected", posts, tombstones };

    let nextTombstones = [...kept, { tombstone, retainUntil, isOrphan }];
    if (isOrphan) {
      nextTombstones = enforceOrphanCaps(
        nextTombstones,
        tombstone.authorSigningKey,
      );
    }
    return { result: "accepted", posts: nextPosts, tombstones: nextTombstones };
  }

  // Orphan tombstones reference posts we never saw, so a peer can mint
  // unlimited valid ones for random IDs; bound per author and globally,
  // evicting the oldest received first (array order).
  function enforceOrphanCaps(
    tombstones: StoredTombstone[],
    author: Uint8Array,
  ): StoredTombstone[] {
    const authorHex = bytesToHex(author);
    let result = tombstones;
    const authorOrphans = result.filter(
      (t) =>
        t.isOrphan && bytesToHex(t.tombstone.authorSigningKey) === authorHex,
    );
    if (authorOrphans.length > Limits.MAX_ORPHAN_TOMBSTONES_PER_AUTHOR) {
      result = removeTombstones(
        result,
        authorOrphans.slice(
          0,
          authorOrphans.length - Limits.MAX_ORPHAN_TOMBSTONES_PER_AUTHOR,
        ),
      );
    }
    const orphans = result.filter((t) => t.isOrphan);
    if (orphans.length > Limits.MAX_ORPHAN_TOMBSTONES) {
      result = removeTombstones(
        result,
        orphans.slice(0, orphans.length - Limits.MAX_ORPHAN_TOMBSTONES),
      );
    }
    return result;
  }

  // Orphans only, so a flood of them under the same post ID cannot evict the
  // author's tombstone that already removed the post.
  function removeTombstones(
    tombstones: StoredTombstone[],
    victims: StoredTombstone[],
  ): StoredTombstone[] {
    if (victims.length === 0) return tombstones;
    const victimKeys = new Set(victims.map((t) => tombstoneKey(t.tombstone)));
    return tombstones.filter(
      (t) => !t.isOrphan || !victimKeys.has(tombstoneKey(t.tombstone)),
    );
  }

  return {
    posts: [],
    tombstones: [],

    ingest(
      wire: BoardWire,
      now: number = Date.now(),
      retainUntilOverride?: number,
    ): BoardIngestResult {
      const pruned = pruneArrays(get().posts, get().tombstones, now);
      let result: BoardIngestResult;
      let nextPosts = pruned.posts;
      let nextTombstones = pruned.tombstones;

      if (wire.kind === "post") {
        const r = ingestPost(wire.post, nextPosts, nextTombstones, now);
        result = r.result;
        nextPosts = r.posts;
      } else {
        const r = ingestTombstone(
          wire.tombstone,
          nextPosts,
          nextTombstones,
          now,
          retainUntilOverride,
        );
        result = r.result;
        nextPosts = r.posts;
        nextTombstones = r.tombstones;
      }

      if (result === "accepted" || pruned.changed) {
        set({ posts: nextPosts, tombstones: nextTombstones });
        persist();
      }
      return result;
    },

    postsForGeohash(geohash: string): BoardPost[] {
      const now = Date.now();
      const pruned = pruneArrays(get().posts, get().tombstones, now);
      if (pruned.changed) {
        set({ posts: pruned.posts, tombstones: pruned.tombstones });
        persist();
      }
      return pruned.posts
        .filter((p) => p.geohash === geohash)
        .sort((a, b) => {
          if (isUrgent(a) !== isUrgent(b)) return isUrgent(a) ? -1 : 1;
          return b.createdAt - a.createdAt;
        });
    },

    isOwnPost(post: BoardPost, mySigningKey: Uint8Array): boolean {
      return (
        mySigningKey.length > 0 && keyEq(post.authorSigningKey, mySigningKey)
      );
    },

    prune(now: number = Date.now()): void {
      const pruned = pruneArrays(get().posts, get().tombstones, now);
      if (pruned.changed) {
        set({ posts: pruned.posts, tombstones: pruned.tombstones });
        persist();
      }
    },

    // A blocked author's posts go with the block, as their messages do
    // (GossipSync.forgetMessagesFrom): kept, they stay on the board and are
    // offered to peers by sync until they expire.
    forgetAuthor(signingKey: Uint8Array): void {
      const { posts } = get();
      const kept = posts.filter((p) => !keyEq(p.authorSigningKey, signingKey));
      if (kept.length === posts.length) return;
      set({ posts: kept });
      persist();
    },

    noteBridgedEvent(postIDHex: string, eventID: string): void {
      // Only posts still held: an expired one has nothing left to delete, and
      // this keeps the map as small as our own live posts.
      const live = new Set(get().posts.map((p) => bytesToHex(p.postID)));
      const bridged = Object.fromEntries(
        Object.entries(readBridged()).filter(([id]) => live.has(id)),
      );
      bridged[postIDHex] = eventID;
      writeRecord(BRIDGED_KEY, bridged);
    },

    queueBridgedDelete(
      postIDHex: string,
      geohash: string,
      untilMs: number,
    ): string | undefined {
      const bridged = readBridged();
      const eventID = bridged[postIDHex];
      if (eventID === undefined) return undefined;
      delete bridged[postIDHex];
      writeRecord(BRIDGED_KEY, bridged);
      const deletes = readDeletes();
      deletes[eventID] = { g: geohash, u: untilMs };
      writeRecord(BRIDGED_DELETES_KEY, deletes);
      return eventID;
    },

    pendingBridgedDeletes(now: number = Date.now()): PendingBridgedDelete[] {
      const deletes = readDeletes();
      const live = Object.fromEntries(
        Object.entries(deletes).filter(([, d]) => d.u > now),
      );
      if (Object.keys(live).length !== Object.keys(deletes).length) {
        writeRecord(BRIDGED_DELETES_KEY, live);
      }
      return Object.entries(live).map(([eventID, d]) => ({
        eventID,
        geohash: d.g,
      }));
    },

    settleBridgedDelete(eventID: string): void {
      const deletes = readDeletes();
      if (deletes[eventID] === undefined) return;
      delete deletes[eventID];
      writeRecord(BRIDGED_DELETES_KEY, deletes);
    },

    clearAll(): void {
      set({ posts: [], tombstones: [] });
      storage.remove(STORAGE_KEY);
      storage.remove(BRIDGED_KEY);
      storage.remove(BRIDGED_DELETES_KEY);
    },
  };
});

function readBridged(): Record<string, string> {
  return readRecord(
    BRIDGED_KEY,
    (value): value is string => typeof value === "string",
  );
}

function readDeletes(): StoredDeletes {
  return readRecord(
    BRIDGED_DELETES_KEY,
    (value): value is StoredDeletes[string] => {
      const d = value as { g?: unknown; u?: unknown } | null;
      return (
        typeof d === "object" &&
        d !== null &&
        typeof d.g === "string" &&
        typeof d.u === "number"
      );
    },
  );
}

// A stored JSON object, keeping only the entries whose value passes `isValue`.
function readRecord<V>(
  key: string,
  isValue: (value: unknown) => value is V,
): Record<string, V> {
  const raw = storage.getString(key);
  if (raw === undefined) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, V] =>
        isValue(entry[1]),
      ),
    );
  } catch {
    return {};
  }
}

// An empty record is removed rather than stored.
function writeRecord(key: string, record: object): void {
  if (Object.keys(record).length === 0) storage.remove(key);
  else storage.set(key, JSON.stringify(record));
}

// Load, verify, and re-ingest persisted board entries on module init.
(function loadFromDisk(): void {
  const raw = storage.getString(STORAGE_KEY);
  if (raw === undefined) return;
  let entries: unknown;
  try {
    entries = JSON.parse(raw);
  } catch {
    return;
  }
  // Runs at import, so a value of the wrong shape must not throw.
  if (!Array.isArray(entries)) return;
  const now = Date.now();
  const store = useBoardStore.getState();
  for (const entry of entries as Partial<PersistedEntry>[]) {
    if (typeof entry?.w !== "string") continue;
    let wire: BoardWire | null;
    try {
      wire = decodeBoardWire(base64ToBytes(entry.w));
    } catch {
      continue;
    }
    if (wire === null || !verifyBoardWire(wire)) continue;
    store.ingest(wire, now, typeof entry.r === "number" ? entry.r : undefined);
  }
})();
