// Board store: quota, expiry, tombstones, persistence.
import {
  newPostID,
  signBoardPost,
  signBoardTombstone,
  type BoardPost,
  type BoardWire,
} from "@core/mesh/wire/board-packet";
import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { createMMKV } from "react-native-mmkv";
import type * as BoardStoreModule from "../board-store";
import { isLivePost, useBoardStore } from "../board-store";

function author(): { priv: Uint8Array; pub: Uint8Array } {
  const priv = ed25519.utils.randomSecretKey();
  return { priv, pub: ed25519.getPublicKey(priv) };
}

const DAY = 24 * 60 * 60 * 1000;

// Reads prune against Date.now(), so the clock is pinned for every case.
const NOW = 1_800_000_000_000;

beforeEach(() => {
  jest.useFakeTimers({ now: NOW });
});

afterEach(() => {
  jest.useRealTimers();
});

function makePost(
  a: { priv: Uint8Array; pub: Uint8Array },
  opts: {
    createdAt: number;
    lifetimeMs?: number;
    geohash?: string;
    postID?: Uint8Array;
  } = {
    createdAt: 0,
  },
): BoardPost {
  const createdAt = opts.createdAt;
  return signBoardPost(
    {
      postID: opts.postID ?? newPostID(),
      geohash: opts.geohash ?? "u4pruy",
      content: `notice @ ${createdAt}`,
      authorSigningKey: a.pub,
      authorNickname: "n",
      createdAt,
      expiresAt: createdAt + (opts.lifetimeMs ?? DAY),
      flags: 0,
    },
    a.priv,
  );
}

function post(p: BoardPost): BoardWire {
  return { kind: "post", post: p };
}

describe("board store", () => {
  const now = NOW;

  beforeEach(() => {
    useBoardStore.setState({ posts: [], tombstones: [] });
    createMMKV({ id: "board-store" }).clearAll();
  });

  it("accepts a valid post and scopes reads by geohash", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 1000 });
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("accepted");
    expect(useBoardStore.getState().postsForGeohash("u4pruy")).toHaveLength(1);
    expect(useBoardStore.getState().postsForGeohash("other")).toHaveLength(0);
  });

  it("reports a duplicate on re-ingest", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 1000 });
    useBoardStore.getState().ingest(post(p), now);
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("duplicate");
    expect(useBoardStore.getState().posts).toHaveLength(1);
  });

  it("rejects an already-expired post", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 2 * DAY, lifetimeMs: DAY });
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("rejected");
  });

  it("rejects a post created implausibly far in the future", () => {
    const a = author();
    const p = makePost(a, { createdAt: now + 2 * DAY });
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("rejected");
  });

  it("enforces the per-author cap, evicting oldest", () => {
    const a = author();
    // 6 posts, increasing createdAt. The oldest is evicted (cap 5).
    for (let i = 0; i < 6; i++) {
      useBoardStore
        .getState()
        .ingest(post(makePost(a, { createdAt: now - (10 - i) * 1000 })), now);
    }
    const kept = useBoardStore.getState().posts;
    expect(kept).toHaveLength(5);
    // Six posts at now-10s..now-5s. The single oldest (now-10s) is evicted, so
    // the oldest survivor is now-9s.
    const oldestKept = Math.min(...kept.map((p) => p.createdAt));
    expect(oldestKept).toBe(now - 9 * 1000);
  });

  it("removes a post when its author's tombstone arrives", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 1000 });
    useBoardStore.getState().ingest(post(p), now);
    const tombstone = signBoardTombstone(p.postID, a.pub, now, a.priv);
    expect(
      useBoardStore.getState().ingest({ kind: "tombstone", tombstone }, now),
    ).toBe("accepted");
    expect(useBoardStore.getState().posts).toHaveLength(0);
  });

  it("suppresses a post that arrives after its tombstone (orphan race)", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 1000 });
    const tombstone = signBoardTombstone(p.postID, a.pub, now, a.priv);
    expect(
      useBoardStore.getState().ingest({ kind: "tombstone", tombstone }, now),
    ).toBe("accepted");
    // The post now shows up late and must be rejected.
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("rejected");
    expect(useBoardStore.getState().posts).toHaveLength(0);
  });

  // Anyone who saw a post ID can sign a tombstone for it under their own key.
  it("lets the author's tombstone win over a stranger's for the same post", () => {
    const a = author();
    const stranger = author();
    const p = makePost(a, { createdAt: now - 1000 });
    const forged = signBoardTombstone(
      p.postID,
      stranger.pub,
      now,
      stranger.priv,
    );
    expect(
      useBoardStore
        .getState()
        .ingest({ kind: "tombstone", tombstone: forged }, now),
    ).toBe("accepted");
    // The stranger's claim hides nothing.
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("accepted");
    expect(useBoardStore.getState().posts).toHaveLength(1);

    const genuine = signBoardTombstone(p.postID, a.pub, now, a.priv);
    expect(
      useBoardStore
        .getState()
        .ingest({ kind: "tombstone", tombstone: genuine }, now),
    ).toBe("accepted");
    expect(useBoardStore.getState().posts).toHaveLength(0);
    expect(
      useBoardStore
        .getState()
        .ingest({ kind: "tombstone", tombstone: genuine }, now),
    ).toBe("duplicate");
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("rejected");
  });

  // A post ID is public, so a stranger can reuse it under their own key.
  it("keeps two authors' posts under one ID apart", () => {
    const a = author();
    const stranger = author();
    const p = makePost(a, { createdAt: now - 1000 });
    const copy = makePost(stranger, { createdAt: now, postID: p.postID });
    const store = useBoardStore.getState();
    // The stranger's arrives first and does not shut the author's out.
    expect(store.ingest(post(copy), now)).toBe("accepted");
    expect(store.ingest(post(p), now)).toBe("accepted");

    const remove = (who: typeof a): BoardWire => ({
      kind: "tombstone",
      tombstone: signBoardTombstone(p.postID, who.pub, now, who.priv),
    });
    expect(store.ingest(remove(a), now)).toBe("accepted");
    expect(useBoardStore.getState().posts).toEqual([copy]);
    // Nor does the stranger deleting theirs bring the author's back.
    expect(store.ingest(remove(stranger), now)).toBe("accepted");
    expect(store.ingest(post(p), now)).toBe("rejected");
    expect(useBoardStore.getState().posts).toEqual([]);
  });

  it("keeps the author's tombstone through a flood of orphans for its post", () => {
    const a = author();
    const p = makePost(a, { createdAt: now - 1000 });
    useBoardStore.getState().ingest(post(p), now);
    const genuine = signBoardTombstone(p.postID, a.pub, now, a.priv);
    useBoardStore
      .getState()
      .ingest({ kind: "tombstone", tombstone: genuine }, now);
    // More than the global orphan cap, all naming the deleted post's ID.
    for (let i = 0; i < 101; i++) {
      const s = author();
      useBoardStore.getState().ingest(
        {
          kind: "tombstone",
          tombstone: signBoardTombstone(p.postID, s.pub, now, s.priv),
        },
        now,
      );
    }
    expect(
      useBoardStore
        .getState()
        .tombstones.some(
          (t) => bytesToHex(t.tombstone.authorSigningKey) === bytesToHex(a.pub),
        ),
    ).toBe(true);
    expect(useBoardStore.getState().ingest(post(p), now)).toBe("rejected");
  });

  it("persists accepted posts to storage and clears them on wipe", () => {
    const a = author();
    useBoardStore
      .getState()
      .ingest(post(makePost(a, { createdAt: now - 1000 })), now);
    expect(
      createMMKV({ id: "board-store" }).getString("entries"),
    ).toBeDefined();
    useBoardStore.getState().clearAll();
    expect(useBoardStore.getState().posts).toHaveLength(0);
    expect(
      createMMKV({ id: "board-store" }).getString("entries"),
    ).toBeUndefined();
  });

  it("restores a tombstone under the deadline recorded when it was applied", () => {
    const a = author();
    const at = NOW;
    const p = makePost(a, { createdAt: at - 1000, lifetimeMs: DAY });
    useBoardStore.getState().ingest(post(p), at);
    const tombstone = signBoardTombstone(p.postID, a.pub, at, a.priv);
    useBoardStore.getState().ingest({ kind: "tombstone", tombstone }, at);

    const entries = createMMKV({ id: "board-store" }).getString("entries");

    jest.isolateModules(() => {
      // Modules start fresh here, the storage mock included, so a relaunch has
      // to be handed what the last run wrote.
      const fresh = require("react-native-mmkv") as {
        createMMKV: typeof createMMKV;
      };
      fresh.createMMKV({ id: "board-store" }).set("entries", entries ?? "");
      const restored = (require("../board-store") as typeof BoardStoreModule)
        .useBoardStore;
      const [held] = restored.getState().tombstones;
      expect(held.retainUntil).toBe(p.expiresAt);
      expect(held.isOrphan).toBe(false);
    });
  });
});

describe("board store restore", () => {
  it("skips stored entries of the wrong shape instead of throwing", () => {
    const odd = JSON.stringify([null, 7, { w: 3 }, { w: "!!", r: "x" }]);
    for (const stored of ["{}", odd, "nope"]) {
      jest.isolateModules(() => {
        const fresh = require("react-native-mmkv") as {
          createMMKV: typeof createMMKV;
        };
        fresh.createMMKV({ id: "board-store" }).set("entries", stored);
        const restored = (require("../board-store") as typeof BoardStoreModule)
          .useBoardStore;
        expect(restored.getState().posts).toEqual([]);
        expect(restored.getState().tombstones).toEqual([]);
      });
    }
  });
});

// The time rules ingest applies, without a store: what a relay consults before
// forwarding a post, so it never carries one every board would refuse.
describe("isLivePost", () => {
  const now = NOW;
  const a = author();

  it("admits a post inside its lifetime", () => {
    expect(isLivePost(makePost(a, { createdAt: now - 1000 }), now)).toBe(true);
  });

  it("refuses a post at or past its expiry", () => {
    const p = makePost(a, { createdAt: now - 2 * DAY, lifetimeMs: DAY });
    expect(isLivePost(p, now)).toBe(false);
    expect(isLivePost(p, p.expiresAt)).toBe(false);
    expect(isLivePost(p, p.expiresAt - 1)).toBe(true);
  });

  it("refuses a post dated further ahead than clock skew explains", () => {
    const early = makePost(a, { createdAt: now + 2 * 60 * 60 * 1000 });
    const skewed = makePost(a, { createdAt: now + 60_000 });
    expect(isLivePost(early, now)).toBe(false);
    expect(isLivePost(skewed, now)).toBe(true);
  });

  it("agrees with ingest", () => {
    useBoardStore.setState({ posts: [], tombstones: [] });
    const stale = makePost(a, { createdAt: now - 2 * DAY, lifetimeMs: DAY });
    const live = makePost(a, { createdAt: now - 1000 });
    expect(isLivePost(stale, now)).toBe(false);
    expect(useBoardStore.getState().ingest(post(stale), now)).toBe("rejected");
    expect(isLivePost(live, now)).toBe(true);
    expect(useBoardStore.getState().ingest(post(live), now)).toBe("accepted");
  });
});

// A bridged notice's NIP-09 retraction stays owed until a relay accepts it, so
// a delete made offline still reaches the relays later, across a relaunch.
describe("bridged retractions", () => {
  const now = NOW;

  beforeEach(() => {
    useBoardStore.getState().clearAll();
  });

  function bridged(): BoardPost {
    const p = makePost(author(), { createdAt: now - 1000 });
    useBoardStore.getState().ingest(post(p), now);
    useBoardStore.getState().noteBridgedEvent(bytesToHex(p.postID), "event-1");
    return p;
  }

  it("is owed from the delete until a relay settles it", () => {
    const p = bridged();
    const id = bytesToHex(p.postID);
    expect(
      useBoardStore.getState().queueBridgedDelete(id, p.geohash, p.expiresAt),
    ).toBe("event-1");
    // The bridged mapping is gone, but the retraction is not.
    expect(
      useBoardStore.getState().queueBridgedDelete(id, p.geohash, p.expiresAt),
    ).toBeUndefined();
    expect(useBoardStore.getState().pendingBridgedDeletes(now)).toEqual([
      { eventID: "event-1", geohash: p.geohash },
    ]);
    useBoardStore.getState().settleBridgedDelete("event-1");
    expect(useBoardStore.getState().pendingBridgedDeletes(now)).toEqual([]);
  });

  it("is dropped once the note would have expired on its own", () => {
    const p = bridged();
    const id = bytesToHex(p.postID);
    useBoardStore.getState().queueBridgedDelete(id, p.geohash, p.expiresAt);
    expect(
      useBoardStore.getState().pendingBridgedDeletes(p.expiresAt + 1),
    ).toEqual([]);
  });

  it("goes with a panic wipe", () => {
    const p = bridged();
    const id = bytesToHex(p.postID);
    useBoardStore.getState().queueBridgedDelete(id, p.geohash, p.expiresAt);
    useBoardStore.getState().clearAll();
    expect(useBoardStore.getState().pendingBridgedDeletes(now)).toEqual([]);
  });
});
