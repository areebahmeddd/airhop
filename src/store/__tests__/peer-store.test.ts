// Peer store: two writers (ANNOUNCE-driven upsertPeer, RSSI-poll-driven
// updateRssi) touch the same entry from different sources at different
// cadences, and reachability, relay nodes and the unseen-peer dot all read it.

import {
  countReachablePeers,
  hasUnseenPeers,
  isPerson,
  REACHABLE_TTL_MS,
  usePeerStore,
  type NearbyPeer,
} from "../peer-store";

beforeEach(() => {
  usePeerStore.getState().clearAll();
});

function state() {
  return usePeerStore.getState();
}

function makePeer(overrides: Partial<NearbyPeer> = {}): NearbyPeer {
  return {
    peerID: "aabbccdd00112233",
    nickname: "swift-otter-42",
    lastSeenMs: Date.now(),
    noisePubKeyHex: "11".repeat(32),
    ...overrides,
  };
}

describe("upsertPeer", () => {
  it("preserves an existing rssi when an ANNOUNCE update arrives", () => {
    // ANNOUNCE payloads carry no signal reading, so a naive replace would wipe
    // the value the RSSI poller just wrote.
    state().upsertPeer(makePeer());
    state().updateRssi("aabbccdd00112233", -57);

    state().upsertPeer(makePeer({ nickname: "renamed" }));

    const peer = state().getPeer("aabbccdd00112233");
    expect(peer?.rssi).toBe(-57);
    expect(peer?.nickname).toBe("renamed");
  });

  it("lets an explicit rssi in the update win", () => {
    state().upsertPeer(makePeer());
    state().updateRssi("aabbccdd00112233", -57);
    state().upsertPeer(makePeer({ rssi: -80 }));
    expect(state().getPeer("aabbccdd00112233")?.rssi).toBe(-80);
  });
});

describe("updateRssi", () => {
  it("is a no-op for an unknown peer", () => {
    // A signal reading alone does not tell us who the peer is.
    state().updateRssi("ffffffffffffffff", -60);
    expect(state().getPeer("ffffffffffffffff")).toBeUndefined();
  });

  it("leaves a peer evictable once its announces stop, despite RSSI polls", () => {
    // The ghost-peer scenario: RSSI keeps polling, but the peer stops
    // announcing and holds no direct standing. If a reading counted as
    // liveness, evictStale could never remove it.
    jest.useFakeTimers();
    try {
      jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));
      state().upsertPeer(makePeer());

      // 90s later, past the 60s reachable TTL, with only RSSI polls between.
      jest.setSystemTime(new Date("2026-01-01T00:01:30Z"));
      state().updateRssi("aabbccdd00112233", -60);
      expect(state().getPeer("aabbccdd00112233")?.rssi).toBe(-60);
      state().evictStale();

      expect(state().getPeer("aabbccdd00112233")).toBeUndefined();
    } finally {
      jest.useRealTimers();
    }
  });
});

describe("a peer on a link we hold", () => {
  // A phone in the background announces once a minute or less; its link
  // dropping, not its silence, is what ends its presence.
  it("keeps a peer on a held link through a sweep until the link drops", () => {
    jest.useFakeTimers();
    try {
      jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));
      state().upsertPeer(makePeer({ isDirect: true }));
      jest.setSystemTime(new Date("2026-01-01T00:05:00Z"));
      state().evictStale();
      expect(state().getPeer("aabbccdd00112233")).toBeDefined();
      expect(state().reachablePeers()).toHaveLength(1);

      state().setDirect("aabbccdd00112233", false);
      state().evictStale();
      expect(state().getPeer("aabbccdd00112233")).toBeUndefined();
    } finally {
      jest.useRealTimers();
    }
  });
});

describe("no-op writes keep the same state", () => {
  // Every subscriber compares the peers Map by reference, so a write that
  // changes nothing but still allocates re-renders the radar for nothing.
  it("returns the same peers map for an unchanged rssi", () => {
    state().upsertPeer(makePeer());
    state().updateRssi("aabbccdd00112233", -57);
    const before = state().peers;
    state().updateRssi("aabbccdd00112233", -57);
    expect(state().peers).toBe(before);
    state().updateRssi("aabbccdd00112233", -58);
    expect(state().peers).not.toBe(before);
  });

  it("returns the same peers map when a sweep evicts nobody", () => {
    state().upsertPeer(makePeer());
    const before = state().peers;
    state().evictStale();
    expect(state().peers).toBe(before);
  });

  it("copies the map when a sweep does evict", () => {
    jest.useFakeTimers();
    try {
      jest.setSystemTime(new Date("2026-01-01T00:00:00Z"));
      state().upsertPeer(makePeer());
      state().upsertPeer(makePeer({ peerID: "0011223344556677" }));
      jest.setSystemTime(new Date("2026-01-01T00:00:30Z"));
      state().upsertPeer(makePeer({ peerID: "0011223344556677" }));
      const before = state().peers;
      jest.setSystemTime(new Date("2026-01-01T00:01:10Z"));
      state().evictStale();
      expect(state().peers).not.toBe(before);
      expect(before.size).toBe(2);
      expect([...state().peers.keys()]).toEqual(["0011223344556677"]);
    } finally {
      jest.useRealTimers();
    }
  });

  it("returns the same peers map when removing an unknown peer", () => {
    state().upsertPeer(makePeer());
    const before = state().peers;
    state().removePeer("ffffffffffffffff");
    expect(state().peers).toBe(before);
  });
});

describe("countReachablePeers", () => {
  it("counts only peers seen inside the reachable window", () => {
    const now = 1_000_000;
    const peers = new Map<string, NearbyPeer>([
      ["a", makePeer({ peerID: "a", lastSeenMs: now - 1_000 })],
      ["b", makePeer({ peerID: "b", lastSeenMs: now - 59_000 })],
      // Walked off without a LEAVE: still in the map, no longer reachable.
      ["c", makePeer({ peerID: "c", lastSeenMs: now - 120_000 })],
    ]);
    expect(countReachablePeers(peers, now)).toBe(2);
  });

  // A phone in the background announces once a minute or less, and the link to
  // it says it is still there.
  it("counts a peer on a link we hold however long ago it announced", () => {
    const now = 1_000_000;
    const peers = new Map<string, NearbyPeer>([
      [
        "d",
        makePeer({ peerID: "d", lastSeenMs: now - 300_000, isDirect: true }),
      ],
    ]);
    expect(countReachablePeers(peers, now)).toBe(1);
  });

  it("counts an empty map as an empty mesh", () => {
    expect(countReachablePeers(new Map(), 1_000_000)).toBe(0);
  });

  it("does not count a relay node as someone nearby", () => {
    const now = 1_000_000;
    const peers = new Map<string, NearbyPeer>([
      ["a", makePeer({ peerID: "a", lastSeenMs: now - 1_000 })],
      [
        "r",
        makePeer({
          peerID: "r",
          lastSeenMs: now - 1_000,
          isRelay: true,
        }),
      ],
    ]);
    expect(countReachablePeers(peers, now)).toBe(1);
  });
});

describe("relay nodes", () => {
  it("are not people, and everyone without the flag is", () => {
    expect(isPerson(makePeer())).toBe(true);
    expect(isPerson(makePeer({ isRelay: false }))).toBe(true);
    expect(isPerson(makePeer({ isRelay: true }))).toBe(false);
  });

  // The flag and the version follow the latest announce. mesh-service writes
  // both on every one, so a node that stops claiming the role, or a phone that
  // stops forging it, is a person again on its next announce.
  it("follow the latest announce, not the first", () => {
    state().upsertPeer(makePeer({ isRelay: true, firmwareVersion: 0x010000 }));
    state().upsertPeer(
      makePeer({ isRelay: false, firmwareVersion: undefined }),
    );
    const peer = state().getPeer("aabbccdd00112233")!;
    expect(isPerson(peer)).toBe(true);
    expect(peer.firmwareVersion).toBeUndefined();
  });
});

describe("unseen peers", () => {
  it("reports a peer nobody has looked at yet", () => {
    state().upsertPeer(makePeer());
    expect(hasUnseenPeers(state())).toBe(true);
  });

  it("goes quiet once the Mesh screen has been looked at", () => {
    state().upsertPeer(makePeer());
    state().markPeersSeen();
    expect(hasUnseenPeers(state())).toBe(false);
  });

  it("reports a newcomer arriving after that", () => {
    state().upsertPeer(makePeer());
    state().markPeersSeen();
    state().upsertPeer(makePeer({ peerID: "ffeeddcc99887766" }));
    expect(hasUnseenPeers(state())).toBe(true);
  });

  it("reports a swap that leaves the count unchanged", () => {
    const first = makePeer();
    state().upsertPeer(first);
    state().markPeersSeen();
    state().removePeer(first.peerID);
    state().upsertPeer(makePeer({ peerID: "ffeeddcc99887766" }));
    expect(hasUnseenPeers(state())).toBe(true);
  });

  it("is not raised by a relay node coming into range", () => {
    state().upsertPeer(makePeer({ isRelay: true }));
    expect(hasUnseenPeers(state())).toBe(false);
  });

  it("ignores a peer who has gone stale", () => {
    state().upsertPeer(makePeer());
    state().markPeersSeen();
    state().upsertPeer(
      makePeer({ peerID: "ffeeddcc99887766", lastSeenMs: Date.now() }),
    );
    expect(hasUnseenPeers(state(), Date.now() + REACHABLE_TTL_MS + 1)).toBe(
      false,
    );
  });

  it("forgets peers who are no longer here", () => {
    const first = makePeer();
    state().upsertPeer(first);
    state().markPeersSeen();
    state().removePeer(first.peerID);
    state().markPeersSeen();
    expect(state().seenPeerIDs.has(first.peerID)).toBe(false);
  });
});
