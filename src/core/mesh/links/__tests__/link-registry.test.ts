// The one table of links the mesh holds.
//
// Ordering is asserted rather than assumed: couriers are chosen by taking the
// first few `directPeers()`, so a reshuffle silently changes who carries the
// mail.
import { MAX_BLE_FRAME } from "../../routing/fragment-manager";
import {
  CROWDED_BLE_QUEUE,
  LinkRegistry,
  TRANSPORT_KINDS,
  type LinkWriteFn,
  type TransportKind,
} from "../link-registry";
import { LIVE_WRITE_TTL_MS } from "../write-deadline";

interface Recorder {
  readonly writes: { linkID: string; data: string }[];
  // The ttlMs each write in `writes` carried, in the same order.
  readonly ttls: number[];
  readonly writers: Record<TransportKind, LinkWriteFn>;
  fail(linkID: string): void;
  // The queue depth a link's writes resolve to; 0 unless set.
  queue(linkID: string, depth: number): void;
}

function recorder(): Recorder {
  const writes: { linkID: string; data: string }[] = [];
  const ttls: number[] = [];
  const failing = new Set<string>();
  const depths = new Map<string, number>();
  const write = (): LinkWriteFn => (linkID, data, ttlMs) => {
    if (failing.has(linkID)) return Promise.reject(new Error("refused"));
    writes.push({ linkID, data });
    ttls.push(ttlMs);
    return Promise.resolve(depths.get(linkID) ?? 0);
  };
  return {
    writes,
    ttls,
    writers: { ble: write(), wifi: write(), lan: write() },
    fail: (linkID) => failing.add(linkID),
    queue: (linkID, depth) => depths.set(linkID, depth),
  };
}

describe("LinkRegistry", () => {
  let rec: Recorder;
  let links: LinkRegistry;

  beforeEach(() => {
    rec = recorder();
    links = new LinkRegistry(rec.writers);
  });

  describe("lifecycle", () => {
    it("counts open links per radio and in total", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:2");
      links.open("wifi", "wifi-1");

      expect(links.size()).toBe(3);
      expect(links.size("ble")).toBe(2);
      expect(links.size("wifi")).toBe(1);
    });

    it("kindOf() names a held link's radio and nothing for any other", () => {
      links.open("ble", "c:1");
      links.open("lan", "lan-in-1");

      expect(links.kindOf("c:1")).toBe("ble");
      expect(links.kindOf("lan-in-1")).toBe("lan");
      links.close("c:1");
      expect(links.kindOf("c:1")).toBeUndefined();
    });

    it("open() is idempotent and keeps an existing binding", () => {
      links.open("ble", "c:1");
      links.bind("c:1", "peer-a");
      links.open("ble", "c:1");

      expect(links.size()).toBe(1);
      expect(links.peerOf("c:1")).toBe("peer-a");
    });

    it("close() returns the bound peer and forgets it", () => {
      links.open("ble", "c:1");
      links.bind("c:1", "peer-a");

      expect(links.close("c:1")).toBe("peer-a");
      expect(links.hasPeer("peer-a")).toBe(false);
      expect(links.peerOf("c:1")).toBeUndefined();
      expect(links.size()).toBe(0);
    });

    it("close() returns undefined for a link nobody announced on", () => {
      links.open("ble", "c:1");
      expect(links.close("c:1")).toBeUndefined();
    });

    it("close() on one radio leaves the peer reachable on the other", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      links.close("c:1");

      expect(links.hasPeer("peer-a")).toBe(true);
      expect(links.linkFor("peer-a")).toEqual({ id: "wifi-1", kind: "wifi" });
    });

    it("closeAll() drops one radio and leaves the other untouched", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("wifi-1", "peer-a");

      links.closeAll("wifi");

      expect(links.size()).toBe(1);
      expect(links.size("ble")).toBe(1);
      expect(links.hasPeer("peer-a")).toBe(false);
    });

    it("bind() on a link we do not hold is ignored", () => {
      links.bind("c:missing", "peer-a");
      expect(links.hasPeer("peer-a")).toBe(false);
    });
  });

  describe("bindings", () => {
    it("unbind() forgets a peer on every radio but keeps the links open", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      links.unbind("peer-a");

      expect(links.hasPeer("peer-a")).toBe(false);
      expect(links.size()).toBe(2);
    });

    it("unbind() with a kind clears every link on that radio", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("p:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      links.unbind("peer-a", "ble");

      expect(links.hasPeer("peer-a")).toBe(true);
      expect(links.linkFor("peer-a", "ble")).toBeUndefined();
      expect(links.linkFor("peer-a", "wifi")).toEqual({
        id: "wifi-1",
        kind: "wifi",
      });
    });

    it("a peer bound on a second link of the same radio keeps both", () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.bind("c:1", "peer-a");
      links.bind("c:2", "peer-a");

      // Most recently bound first, so the newest is what a send picks.
      expect(links.linksFor("peer-a")).toEqual([
        { id: "c:2", kind: "ble" },
        { id: "c:1", kind: "ble" },
      ]);
    });

    // The ordinary dual-role case: two phones that meet each dial the other, so
    // one peer is held as both `c:<id>` and `p:<id>`. Closing either must leave
    // the peer reachable on the survivor.
    it("closing one of a peer's two links on the same radio keeps the other", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1");
      links.bind("c:1", "peer-a");
      links.bind("p:1", "peer-a");

      links.close("c:1");

      expect(links.hasPeer("peer-a")).toBe(true);
      expect(links.linkFor("peer-a")).toEqual({ id: "p:1", kind: "ble" });
      expect(links.size("ble")).toBe(1);
    });

    it("rebinding a link to a different peer moves it rather than sharing it", () => {
      links.open("ble", "c:1");
      links.bind("c:1", "peer-a");
      links.bind("c:1", "peer-b");

      expect(links.hasPeer("peer-a")).toBe(false);
      expect(links.peerOf("c:1")).toBe("peer-b");
      expect(links.linkFor("peer-b")).toEqual({ id: "c:1", kind: "ble" });
    });
  });

  describe("proof", () => {
    it("takes a handshake's proof only on a link bound to that peer", () => {
      links.open("ble", "c:1");
      links.prove("c:1", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();

      links.open("ble", "c:2");
      links.bind("c:2", "bob");
      links.prove("c:2", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();

      links.bind("c:1", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();
      links.prove("c:1", "alice");
      expect(links.provenLinkFor("alice")).toEqual({ id: "c:1", kind: "ble" });
    });

    it("names a proven link even when the preferred one is not", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1", 182);
      links.bind("p:1", "alice");
      links.prove("p:1", "alice");
      // Roomier, so preferred, but no handshake ran over it.
      links.bind("c:1", "alice");

      expect(links.linkFor("alice")?.id).toBe("c:1");
      expect(links.provenLinkFor("alice")?.id).toBe("p:1");
    });

    // Anyone in range can replay a peer's announce onto a link of their own,
    // which binds it as the most recent. Sends must stay on the proven one.
    it("ranks a proven link ahead of one bound after it at equal room", () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.bind("c:1", "alice");
      links.prove("c:1", "alice");
      links.bind("c:2", "alice");

      expect(links.linkFor("alice")?.id).toBe("c:1");
      expect(links.fastestLinks().map((link) => link.id)).toEqual(["c:1"]);
    });

    // An iOS link with an MTU of 517 reports a little past 512, which no
    // write ever uses.
    it("counts room only up to the largest frame a write uses", () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2", 514);
      links.bind("c:1", "alice");
      links.prove("c:1", "alice");
      links.bind("c:2", "alice");

      expect(links.linkFor("alice")?.id).toBe("c:1");
    });

    it("ranks proof on links with no frame limit too", () => {
      links.open("lan", "lan-in-1");
      links.open("lan", "lan-out-1");
      links.bind("lan-in-1", "alice");
      links.prove("lan-in-1", "alice");
      links.bind("lan-out-1", "alice");

      expect(links.linkFor("alice")?.id).toBe("lan-in-1");
    });

    it("lasts only as long as the binding", () => {
      const proven = (linkID: string): void => {
        links.open("ble", linkID);
        links.bind(linkID, "alice");
        links.prove(linkID, "alice");
      };

      proven("c:1");
      links.close("c:1");
      links.open("ble", "c:1");
      links.bind("c:1", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();

      proven("c:2");
      links.unbind("alice");
      links.bind("c:2", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();

      proven("c:3");
      links.bind("c:3", "mallory");
      links.bind("c:3", "alice");
      expect(links.provenLinkFor("alice")).toBeUndefined();
    });
  });

  // A link closing and a peer leaving are different events. Only the second
  // owes the caller anything, so `close` reports the peer only when it was its
  // last link.
  describe("departure", () => {
    it("reports nothing while the peer still holds another link on the same radio", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1");
      links.bind("c:1", "peer-a");
      links.bind("p:1", "peer-a");

      expect(links.close("c:1")).toBeUndefined();
      expect(links.close("p:1")).toBe("peer-a");
    });

    it("reports nothing while the peer is still held on another radio", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      expect(links.close("c:1")).toBeUndefined();
      expect(links.hasPeer("peer-a")).toBe(true);
    });
  });

  describe("selection", () => {
    it("prefers Wi-Fi when a peer is held on both radios", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      expect(links.linkFor("peer-a")).toEqual({ id: "wifi-1", kind: "wifi" });
      expect(links.linksFor("peer-a")).toEqual([
        { id: "wifi-1", kind: "wifi" },
        { id: "c:1", kind: "ble" },
      ]);
    });

    it("linkFor() with a kind pins the radio", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      expect(links.linkFor("peer-a", "ble")).toEqual({
        id: "c:1",
        kind: "ble",
      });
    });

    it("fastestLinks() keeps one link per peer, its fastest", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1");
      links.open("lan", "lan-in-1");
      links.open("ble", "c:2");
      links.bind("c:1", "peer-a");
      links.bind("p:1", "peer-a");
      links.bind("lan-in-1", "peer-a");
      links.bind("c:2", "peer-b");

      expect(links.fastestLinks()).toEqual([
        { id: "lan-in-1", kind: "lan" },
        { id: "c:2", kind: "ble" },
      ]);
    });

    it("fastestLinks() keeps every link no peer has announced on", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:9");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-a");

      expect(links.fastestLinks()).toEqual([
        { id: "wifi-1", kind: "wifi" },
        { id: "p:9", kind: "ble" },
      ]);
    });

    it("reports nothing for an unknown peer", () => {
      expect(links.linkFor("peer-a")).toBeUndefined();
      expect(links.linksFor("peer-a")).toEqual([]);
      expect(links.hasPeer("peer-a")).toBe(false);
    });
  });

  describe("enumeration order", () => {
    it("lists links by radio in TRANSPORT_KINDS order, then by when they came up", () => {
      links.open("wifi", "wifi-1");
      links.open("ble", "c:1");
      links.open("wifi", "wifi-2");
      links.open("ble", "c:2");

      expect(TRANSPORT_KINDS).toEqual(["ble", "wifi", "lan"]);
      expect(links.linkIDs()).toEqual(["c:1", "c:2", "wifi-1", "wifi-2"]);
    });

    it("lists direct peers in link order, deduplicating one peer on two radios", () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("c:2", "peer-b");
      links.bind("wifi-1", "peer-a");

      expect(links.directPeers()).toEqual(["peer-a", "peer-b"]);
    });

    it("directPeers() with a kind lists only peers reachable on it", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-b");

      expect(links.directPeers("ble")).toEqual(["peer-a"]);
      expect(links.directPeers("wifi")).toEqual(["peer-b"]);
      expect(links.directPeers()).toEqual(["peer-a", "peer-b"]);
    });

    it("omits links nobody has announced on from direct peers", () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.bind("c:2", "peer-b");

      expect(links.directPeers()).toEqual(["peer-b"]);
    });
  });

  // Matches bitchat's `peerRegistry.connectedCount`: how crowded the Bluetooth
  // room is, which is what relay jitter and the time-critical TTL cap scale by.
  describe("degree", () => {
    it("counts a dual-role peer once, not once per link", () => {
      links.open("ble", "c:1");
      links.open("ble", "p:1");
      links.bind("c:1", "peer-a");
      links.bind("p:1", "peer-a");

      expect(links.size("ble")).toBe(2);
      expect(links.degree()).toBe(1);
    });

    it("ignores transports that do not share the Bluetooth radio", () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("wifi-1", "peer-b");

      expect(links.size()).toBe(2);
      expect(links.degree()).toBe(1);
    });

    it("ignores a link nobody has announced on yet", () => {
      links.open("ble", "c:1");

      expect(links.size("ble")).toBe(1);
      expect(links.degree()).toBe(0);
    });

    it("is zero with no links at all", () => {
      expect(links.degree()).toBe(0);
    });
  });

  describe("writes", () => {
    it("send() routes to the radio that owns the link", async () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");

      await links.send("c:1", "AAAA");
      await links.send("wifi-1", "BBBB");

      expect(rec.writes).toEqual([
        { linkID: "c:1", data: "AAAA" },
        { linkID: "wifi-1", data: "BBBB" },
      ]);
    });

    it("send() to a link we do not hold resolves without writing", async () => {
      await expect(links.send("c:gone", "AAAA")).resolves.toBe(0);
      expect(rec.writes).toHaveLength(0);
    });

    it("send() hands the radio the deadline, never expiring by default, and resolves its queue depth", async () => {
      links.open("ble", "c:1");
      rec.queue("c:1", 4);

      await expect(links.send("c:1", "AAAA")).resolves.toBe(4);
      await expect(links.send("c:1", "BBBB", 1_500)).resolves.toBe(4);
      expect(rec.ttls).toEqual([0, 1_500]);
    });

    it("send() propagates a refusal so callers keep their own handling", async () => {
      links.open("ble", "c:1");
      rec.fail("c:1");

      await expect(links.send("c:1", "AAAA")).rejects.toThrow("refused");
    });

    it("counts bytes for every write that reached a radio", async () => {
      links.open("ble", "c:1");

      await links.send("c:1", "AAAA");
      await links.send("c:gone", "AAAA");

      expect(links.bytesSent).toBe(3);
    });

    it("broadcast() writes to every open link and reports success", async () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");

      await expect(links.broadcast("AAAA")).resolves.toBe(true);
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:1", "wifi-1"]);
    });

    it("broadcast() reports true while any one link took the bytes", async () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");
      rec.fail("c:1");

      await expect(links.broadcast("AAAA")).resolves.toBe(true);
      expect(rec.writes.map((w) => w.linkID)).toEqual(["wifi-1"]);
    });

    it("broadcast() reports false when every link refused", async () => {
      links.open("ble", "c:1");
      rec.fail("c:1");

      await expect(links.broadcast("AAAA")).resolves.toBe(false);
    });

    it("broadcast() reports false when there are no links at all", async () => {
      await expect(links.broadcast("AAAA")).resolves.toBe(false);
    });

    it("broadcastFastest() writes each peer's fastest link and counts refusals", async () => {
      links.open("ble", "c:1");
      links.open("lan", "lan-out-1");
      links.open("ble", "c:2");
      links.bind("c:1", "peer-a");
      links.bind("lan-out-1", "peer-a");
      links.bind("c:2", "peer-b");
      rec.fail("c:2");

      await expect(
        links.broadcastFastest("AAAA", { ttlMs: 1_500 }),
      ).resolves.toEqual({ sent: 1, refused: 1, skipped: 0, queued: 0 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["lan-out-1"]);
      expect(rec.ttls).toEqual([1_500]);
    });

    // One stalled neighbor (a link whose peer walked away) must not set the
    // pace for the room, so the depth reported is the takers' lower median.
    it("broadcastFastest() reports the takers' typical queue depth, not the deepest", async () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.open("ble", "c:3");
      links.open("ble", "c:4");
      links.bind("c:1", "peer-a");
      links.bind("c:2", "peer-b");
      links.bind("c:3", "peer-c");
      links.bind("c:4", "peer-d");
      rec.queue("c:1", 2);
      rec.queue("c:2", 90);
      rec.queue("c:3", 3);
      rec.fail("c:4");

      await expect(
        links.broadcastFastest("AAAA", { ttlMs: 1_500 }),
      ).resolves.toEqual({ sent: 3, refused: 1, skipped: 0, queued: 3 });
    });

    it("broadcastFastest() as a relay skips every link of the peer the bytes came from", async () => {
      links.open("ble", "c:a");
      links.open("ble", "p:a");
      links.open("lan", "lan-in-a");
      links.open("ble", "c:b");
      links.open("ble", "p:9");
      links.bind("c:a", "peer-a");
      links.bind("p:a", "peer-a");
      links.bind("lan-in-a", "peer-a");
      links.bind("c:b", "peer-b");

      expect(links.fastestLinks("p:a")).toEqual([
        { id: "c:b", kind: "ble" },
        { id: "p:9", kind: "ble" },
      ]);
      await links.broadcastFastest("AAAA", { ttlMs: 1_500, exclude: "p:a" });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:b", "p:9"]);
    });

    // A stream relayed off Wi-Fi at Wi-Fi's pace would otherwise fill the
    // Bluetooth neighbor's queue and lock chat, announces and handshakes out.
    it("broadcastFastest() passes a crowded Bluetooth link by until it drains", async () => {
      links = new LinkRegistry(rec.writers, () => 0);
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.open("wifi", "wifi-1");
      links.bind("c:1", "peer-a");
      links.bind("c:2", "peer-b");
      links.bind("wifi-1", "peer-c");
      rec.queue("c:1", CROWDED_BLE_QUEUE);
      rec.queue("wifi-1", CROWDED_BLE_QUEUE * 4);

      await links.broadcastFastest("AAAA", { ttlMs: 1_500 });
      expect(links.queueDepth("c:1")).toBe(CROWDED_BLE_QUEUE);
      rec.writes.length = 0;

      // Skipped, its depth still in the median the stream steers by. Wi-Fi
      // has no such queue to protect.
      await expect(
        links.broadcastFastest("AAAA", { ttlMs: 1_500 }),
      ).resolves.toMatchObject({ sent: 2, refused: 0, skipped: 1 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:2", "wifi-1"]);

      // Chat still goes, and its write reports the drained queue.
      rec.queue("c:1", 3);
      await links.broadcast("BBBB", { kind: "ble" });
      expect(links.queueDepth("c:1")).toBe(3);
      rec.writes.length = 0;

      await links.broadcastFastest("AAAA", { ttlMs: 1_500 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:1", "c:2", "wifi-1"]);
    });

    it("a crowded reading lapses with the live write deadline", async () => {
      let nowMs = 0;
      links = new LinkRegistry(rec.writers, () => nowMs);
      links.open("ble", "c:1");
      rec.queue("c:1", CROWDED_BLE_QUEUE + 10);
      await links.broadcastFastest("AAAA", { ttlMs: 1_500 });
      rec.writes.length = 0;

      await links.broadcastFastest("AAAA", { ttlMs: 1_500 });
      expect(rec.writes).toHaveLength(0);

      nowMs = LIVE_WRITE_TTL_MS;
      expect(links.queueDepth("c:1")).toBe(0);
      await links.broadcastFastest("AAAA", { ttlMs: 1_500 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:1"]);
    });

    it("forgets a closed link's queue depth", async () => {
      links.open("ble", "c:1");
      rec.queue("c:1", CROWDED_BLE_QUEUE);
      await links.send("c:1", "AAAA");
      links.close("c:1");
      links.open("ble", "c:1");

      expect(links.queueDepth("c:1")).toBe(0);
    });

    it("broadcastFastest() excluding an unbound link skips that link alone", async () => {
      links.open("ble", "p:8");
      links.open("ble", "p:9");
      links.open("ble", "c:b");
      links.bind("c:b", "peer-b");

      await links.broadcastFastest("AAAA", { ttlMs: 0, exclude: "p:8" });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:9", "c:b"]);
    });

    it("a refused write never closes the link", async () => {
      links.open("ble", "c:1");
      rec.fail("c:1");

      await links.broadcast("AAAA");

      expect(links.size()).toBe(1);
    });

    it("broadcast() with a kind stays on that radio", async () => {
      links.open("ble", "c:1");
      links.open("wifi", "wifi-1");

      await links.broadcast("AAAA", { kind: "ble" });

      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:1"]);
    });

    it("a relay writes to every link except the one the bytes arrived on", async () => {
      links.open("ble", "c:1");
      links.open("ble", "c:2");
      links.open("wifi", "wifi-1");

      await links.broadcast("AAAA", { exclude: "c:1" });

      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:2", "wifi-1"]);
    });

    it("a relay over a single link writes nothing, so a two-node mesh cannot spin", async () => {
      links.open("ble", "c:1");

      await links.broadcast("AAAA", { exclude: "c:1" });

      expect(rec.writes).toHaveLength(0);
    });
  });

  // Two phones that meet each dial the other, so a Bluetooth neighbor is
  // usually two links. Writing both doubles the airtime of everything flooded,
  // and relaying down the second one echoes a packet back to its sender.
  describe("dual-role fanout", () => {
    beforeEach(() => {
      links.open("ble", "c:a");
      links.open("ble", "p:a");
      links.open("ble", "c:b");
      links.open("ble", "p:b");
      links.bind("c:a", "peer-a");
      links.bind("p:a", "peer-a");
      links.bind("c:b", "peer-b");
      links.bind("p:b", "peer-b");
    });

    it("broadcast() writes once per peer, on its most recently bound link", async () => {
      links.open("ble", "c:new");

      await links.broadcast("AAAA");

      // And still every link nobody has announced on.
      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:a", "p:b", "c:new"]);
    });

    it("a relay sends nothing back to the peer it came from, on either link", async () => {
      await links.broadcast("AAAA", { exclude: "c:a" });

      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:b"]);
    });

    it("a refused write falls back to the peer's other link", async () => {
      rec.fail("p:a");

      await expect(links.broadcast("AAAA", { kind: "ble" })).resolves.toBe(
        true,
      );

      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:b", "c:a"]);
    });

    it("everyLink writes every link, so a second link still hears an announce", async () => {
      await links.broadcast("AAAA", { everyLink: true });

      expect(rec.writes.map((w) => w.linkID)).toEqual([
        "c:a",
        "p:a",
        "c:b",
        "p:b",
      ]);
    });

    it("keeps one copy per transport for a peer held on two", async () => {
      links.open("lan", "lan-out-1");
      links.bind("lan-out-1", "peer-a");

      await links.broadcast("AAAA");

      expect(rec.writes.map((w) => w.linkID)).toEqual([
        "p:a",
        "p:b",
        "lan-out-1",
      ]);
    });

    it("excludes the ingress peer on every transport", async () => {
      links.open("lan", "lan-out-1");
      links.bind("lan-out-1", "peer-a");

      await links.broadcast("AAAA", { kind: "lan", exclude: "c:a" });

      expect(rec.writes).toHaveLength(0);
    });

    it("fanoutLinks() names the first link of every write", () => {
      expect(links.fanoutLinks({ kind: "ble", exclude: "p:b" })).toEqual([
        "p:a",
      ]);
      links.unbind("peer-a");
      expect(links.fanoutLinks({ kind: "ble", exclude: "p:b" })).toEqual([
        "c:a",
        "p:a",
      ]);
    });
  });

  // A notification is held to the MTU the far central negotiated, so a
  // Bluetooth link can carry far less than MAX_BLE_FRAME, and a frame past it
  // arrives truncated, which the far decoder drops.
  describe("frame limits", () => {
    // Exactly `length` bytes once decoded.
    const frame = (length: number): string => btoa("\0".repeat(length));

    it("takes a Bluetooth link at MAX_BLE_FRAME until it reports a limit", () => {
      links.open("ble", "p:1");
      links.open("wifi", "wifi-1");

      expect(links.maxFrame("p:1")).toBe(MAX_BLE_FRAME);
      expect(links.maxFrame("wifi-1")).toBe(Number.POSITIVE_INFINITY);
      expect(links.maxFrame("gone")).toBe(0);

      // A frame can open the link before its connect event says how wide it is.
      links.open("ble", "p:1", 182);
      expect(links.maxFrame("p:1")).toBe(182);
      links.setMaxFrame("p:1", 244);
      expect(links.maxFrame("p:1")).toBe(244);
    });

    it("ignores a limit for a link it does not hold, or one that is not a length", () => {
      links.setMaxFrame("p:1", 182);
      links.open("ble", "p:1");
      expect(links.maxFrame("p:1")).toBe(MAX_BLE_FRAME);

      for (const bad of [0, -1, 1.5, Number.NaN]) links.setMaxFrame("p:1", bad);
      expect(links.maxFrame("p:1")).toBe(MAX_BLE_FRAME);
    });

    it("forgets a closed link's limit", () => {
      links.open("ble", "p:1", 182);
      links.close("p:1");
      links.open("ble", "p:1");

      expect(links.maxFrame("p:1")).toBe(MAX_BLE_FRAME);
    });

    it("refuses to write a frame longer than the link delivers whole", async () => {
      links.open("ble", "p:1", 182);

      await expect(links.send("p:1", frame(183))).rejects.toThrow(
        "FRAME_TOO_LARGE",
      );
      expect(rec.writes).toHaveLength(0);
      expect(links.bytesSent).toBe(0);

      await links.send("p:1", frame(182));
      expect(rec.writes).toHaveLength(1);
    });

    it("prefers a peer's roomier link, and keeps recency between equals", () => {
      links.open("ble", "c:a");
      links.open("ble", "p:a", 182);
      links.bind("c:a", "peer-a");
      links.bind("p:a", "peer-a");

      expect(links.linkFor("peer-a")?.id).toBe("c:a");

      links.setMaxFrame("p:a", MAX_BLE_FRAME);
      expect(links.linkFor("peer-a")?.id).toBe("p:a");
    });

    it("broadcast() passes a narrow link by, for the peer's link that fits", async () => {
      links.open("ble", "c:a");
      links.open("ble", "p:a", 182);
      links.bind("c:a", "peer-a");
      links.bind("p:a", "peer-a");
      links.open("ble", "p:b", 182);
      links.bind("p:b", "peer-b");
      links.open("ble", "p:new", 20);

      await expect(links.broadcast(frame(300))).resolves.toBe(true);
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:a"]);
      rec.writes.length = 0;

      await links.broadcast(frame(150));
      expect(rec.writes.map((w) => w.linkID)).toEqual(["c:a", "p:b"]);
    });

    // A short last fragment fits a link the rest of its stream never could.
    it("broadcast() keeps a short frame off links below the floor it is given", async () => {
      links.open("ble", "p:wide", 182);
      links.open("ble", "p:narrow", 64);

      await links.broadcast(frame(40), { frame: 112 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:wide"]);
    });

    it("broadcast() resolves false when no link fits the frame", async () => {
      links.open("ble", "p:1", 182);

      await expect(links.broadcast(frame(300))).resolves.toBe(false);
      expect(rec.writes).toHaveLength(0);
    });

    it("bluetoothBudget() is the narrowest write, each peer at its roomiest link", () => {
      links.open("ble", "p:a", 182);
      links.open("ble", "p:b", 244);
      links.open("ble", "c:c");
      links.open("ble", "p:c", 100);
      links.bind("p:a", "peer-a");
      links.bind("p:b", "peer-b");
      links.bind("c:c", "peer-c");
      links.bind("p:c", "peer-c");

      expect(links.bluetoothBudget()).toBe(182);
      links.close("p:a");
      expect(links.bluetoothBudget()).toBe(244);
      // Every link, for our own announce, so peer-c's narrow one counts.
      expect(links.bluetoothBudget({ everyLink: true })).toBe(100);
    });

    it("bluetoothBudget() stops at the largest frame a write uses, and counts Bluetooth only", () => {
      links.open("ble", "c:1", 514);
      links.open("lan", "lan-in-1");

      expect(links.bluetoothBudget()).toBe(MAX_BLE_FRAME);
      links.close("c:1");
      expect(links.bluetoothBudget()).toBeUndefined();
    });

    it("cutFrame() is what a link takes whole, up to the largest frame a write uses", () => {
      links.open("ble", "p:1", 182);
      links.open("ble", "c:1", 514);
      links.open("lan", "lan-in-1");

      expect(links.cutFrame("p:1")).toBe(182);
      expect(links.cutFrame("c:1")).toBe(MAX_BLE_FRAME);
      expect(links.cutFrame("lan-in-1")).toBe(MAX_BLE_FRAME);
      expect(links.cutFrame("gone")).toBe(0);
    });

    it("bluetoothBudget() leaves out a link too narrow for the floor it is given", () => {
      links.open("ble", "p:a", 182);
      links.open("ble", "p:tiny", 20);

      expect(links.bluetoothBudget()).toBe(20);
      expect(links.bluetoothBudget({ frame: 112 })).toBe(182);
      expect(
        links.bluetoothBudget({ frame: 112, exclude: "p:a" }),
      ).toBeUndefined();
    });

    it("fanoutLinks() with a frame names only the writes that carry it", () => {
      links.open("ble", "p:a", 182);
      links.open("ble", "p:b");

      expect(links.fanoutLinks({ kind: "ble", frame: 200 })).toEqual(["p:b"]);
    });

    it("broadcastFastest() leaves a narrow link out rather than counting it refused", async () => {
      links.open("ble", "p:a", 100);
      links.open("ble", "p:b");

      await expect(
        links.broadcastFastest(frame(150), { ttlMs: LIVE_WRITE_TTL_MS }),
      ).resolves.toMatchObject({ sent: 1, refused: 0, skipped: 0 });
      expect(rec.writes.map((w) => w.linkID)).toEqual(["p:b"]);
    });
  });
});
