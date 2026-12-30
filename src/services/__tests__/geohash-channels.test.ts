// Geohash channels: which channels are location channels and at what
// precision, what a typed geohash is accepted as, where the presence heartbeat
// goes and when, how a flood in a cell is limited, and which location notes
// are shown.
//
// The cell math and relay selection underneath live in core and are pinned by
// geohash-presence.test.ts and geo-relay.test.ts.

import {
  deriveGeohashIdentity,
  deriveGeohashSeed,
} from "@core/nostr/geohash-identity";
import { KIND_PRESENCE } from "@core/nostr/geohash-presence";
import type { NostrClient } from "@core/nostr/nostr-client";
import { ed25519 } from "@noble/curves/ed25519.js";
import { useActivityStore } from "@store/activity-store";
import { useChatStore } from "@store/chat-store";
import { useLocationNotesStore } from "@store/location-notes-store";
import { useSettingsStore } from "@store/settings-store";
import {
  GEO_CHANNEL_PRECISION,
  isGeoChannel,
  isValidGeohash,
  normalizeGeohash,
} from "@utils/channel-key";
import type { Event } from "nostr-tools";
import {
  GeohashChannelService,
  geohashLevelName,
} from "../geohash-channel-service";

// Fixed, so the heartbeat tests resolve #city to one known cell. The "mock"
// prefix lets the hoisted factory below close over it.
const mockCoords = { lat: 51.5074, lng: -0.1278 };

jest.mock("../location-service", () => ({
  getCoarseLocation: () => Promise.resolve(mockCoords),
}));

describe("which channels are geo channels", () => {
  it("never bridges #bluetooth", () => {
    // #bluetooth is the offline-only channel, so bridging it to the internet
    // would break the one guarantee it makes.
    expect(isGeoChannel("#bluetooth")).toBe(false);
  });

  it("treats unknown channels as non-geo", () => {
    expect(isGeoChannel("#my-custom-room")).toBe(false);
    expect(isGeoChannel("dm:aabbccdd00112233")).toBe(false);
  });

  it("treats a teleported cell as a geo channel", () => {
    expect(isGeoChannel("geohash:tdr1k")).toBe(true);
  });

  // Character counts read off a real bitchat handset's five channels. A
  // mismatch puts the two apps in different cells and they silently never meet.
  it("maps each channel to the precision bitchat uses", () => {
    expect(GEO_CHANNEL_PRECISION["#block"]).toBe(7);
    expect(GEO_CHANNEL_PRECISION["#neighborhood"]).toBe(6);
    expect(GEO_CHANNEL_PRECISION["#city"]).toBe(5);
    expect(GEO_CHANNEL_PRECISION["#province"]).toBe(4);
    expect(GEO_CHANNEL_PRECISION["#region"]).toBe(2);
  });
});

describe("teleport: typed geohashes", () => {
  it("normalizes user input the way bitchat does", () => {
    // Lowercase, drop a leading #, discard out-of-alphabet chars, cap at 12.
    expect(normalizeGeohash("#TDR1K")).toBe("tdr1k");
    expect(normalizeGeohash("  u4pruy  ")).toBe("u4pruy");
    // a, i, l, o are not in the geohash alphabet and are stripped.
    expect(normalizeGeohash("taile")).toBe("te");
    expect(normalizeGeohash("bcdefghjkmnpqrstuvwxyz")).toHaveLength(12);
  });

  it("accepts geohashes of 1 to 12 valid chars, as bitchat does", () => {
    expect(isValidGeohash("u")).toBe(true);
    expect(isValidGeohash("td")).toBe(true);
    expect(isValidGeohash("tdr1k")).toBe(true);
    expect(isValidGeohash("u4pruydqqvj8")).toBe(true); // 12
  });

  it("rejects empty, too long, or out-of-alphabet geohashes", () => {
    expect(isValidGeohash("u4pruydqqvj8x")).toBe(false); // 13 chars
    expect(isValidGeohash("a")).toBe(false); // a is not in the alphabet
    expect(isValidGeohash("tail")).toBe(false); // a, i, l not allowed
    expect(isValidGeohash("")).toBe(false);
  });

  it("maps geohash length to the same coverage level as bitchat", () => {
    // bitchat's buckets: 0-2 region, 3-4 province, 5 city, 6
    // neighborhood, 7 block, 8+ building. The length-7 label reads "City
    // block" to match the #block default channel's wording.
    expect(geohashLevelName("t")).toBe("Region");
    expect(geohashLevelName("td")).toBe("Region");
    expect(geohashLevelName("tdr")).toBe("Province");
    expect(geohashLevelName("tdr1")).toBe("Province");
    expect(geohashLevelName("tdr1v")).toBe("City");
    expect(geohashLevelName("tdr1v9")).toBe("Neighborhood");
    expect(geohashLevelName("tdr1v9q")).toBe("City block");
    expect(geohashLevelName("tdr1v9qt")).toBe("Building");
  });
});

// Presence is read from the cell's relays by everyone in the cell, bitchat
// included. A heartbeat on the default DM relays is never counted, and tells
// those relays which cell this cell's key is in.
describe("presence heartbeat relays", () => {
  // Past the longest jittered gap before the first round.
  const HEARTBEAT_ROUND_MS = 80_000;

  interface Published {
    kind: number;
    tags: string[][];
    relays: string[] | undefined;
  }

  function newService(published: Published[]): GeohashChannelService {
    const client = {
      subscribe: () => ({ close: () => undefined }),
      publish: async (event: Event, relays?: string[]) => {
        published.push({ kind: event.kind, tags: event.tags, relays });
        return { relay: "", ok: true };
      },
    } as unknown as NostrClient;
    return new GeohashChannelService(
      client,
      ed25519.utils.randomSecretKey(),
      "alice",
    );
  }

  beforeEach(() => {
    jest.useFakeTimers();
    useSettingsStore.getState().setGeoRelayDiscovery(true);
    useChatStore.setState({ channels: ["#city"] });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("sends each round's heartbeat to the cell's relays", async () => {
    const published: Published[] = [];
    const service = newService(published);
    await service.refresh();
    await jest.advanceTimersByTimeAsync(HEARTBEAT_ROUND_MS);

    const cell = service.geohashFor("#city");
    expect(cell).not.toBeNull();
    const heartbeats = published.filter((p) => p.kind === KIND_PRESENCE);
    expect(heartbeats).toHaveLength(1);
    expect(heartbeats[0].tags).toEqual([["g", cell]]);
    expect(heartbeats[0].relays).toEqual(
      service.relaysForGeohash(cell as string),
    );
    expect(heartbeats[0].relays?.length).toBeGreaterThan(0);
    service.stop();
  });

  it("skips the heartbeat for a cell with no relays", async () => {
    const published: Published[] = [];
    const service = newService(published);
    jest.spyOn(service, "relaysForGeohash").mockReturnValue([]);
    await service.refresh();
    await jest.advanceTimersByTimeAsync(HEARTBEAT_ROUND_MS);

    expect(published.filter((p) => p.kind === KIND_PRESENCE)).toEqual([]);
    service.stop();
  });

  it("goes quiet in the background and resumes on return", async () => {
    const published: Published[] = [];
    const service = newService(published);
    await service.refresh();
    service.setForeground(false);
    await jest.advanceTimersByTimeAsync(HEARTBEAT_ROUND_MS * 3);
    expect(published.filter((p) => p.kind === KIND_PRESENCE)).toEqual([]);

    service.setForeground(true);
    await jest.advanceTimersByTimeAsync(HEARTBEAT_ROUND_MS);
    expect(published.filter((p) => p.kind === KIND_PRESENCE)).toHaveLength(1);
    service.stop();
  });

  it("does not start in the background", async () => {
    const published: Published[] = [];
    const service = newService(published);
    service.setForeground(false);
    await service.refresh();
    await jest.advanceTimersByTimeAsync(HEARTBEAT_ROUND_MS * 3);
    expect(published.filter((p) => p.kind === KIND_PRESENCE)).toEqual([]);
    service.stop();
  });
});

describe("location channel flood limit", () => {
  interface Subscription {
    onEvent: (event: Event) => void;
    onEose?: () => void;
    kinds: number[];
  }

  function newService(subs: Subscription[]): GeohashChannelService {
    const client = {
      subscribe: (
        filters: { kinds: number[] }[],
        onEvent: (event: Event) => void,
        onEose?: () => void,
      ) => {
        subs.push({ onEvent, onEose, kinds: filters[0].kinds });
        return { close: () => undefined };
      },
      publish: async () => ({ relay: "", ok: true }),
    } as unknown as NostrClient;
    return new GeohashChannelService(
      client,
      ed25519.utils.randomSecretKey(),
      "alice",
    );
  }

  // Unrelated text per message, so only the rate limits are in play and not the
  // spam filter's near-copy check.
  function distinctText(n: number): string {
    let seed = n + 1;
    let out = "";
    for (let i = 0; i < 24; i++) {
      seed = (seed * 1_103_515_245 + 12_345) % 2_147_483_648;
      out += String.fromCharCode(97 + (seed % 26));
      if (i % 6 === 5) out += " ";
    }
    return out.trim();
  }

  // `ageSeconds` dates a history event in the past. A real replay is a
  // conversation spread over time, and the spam filter judges each message at
  // the time it was sent.
  function chat(n: number, pubkey = "b".repeat(64), ageSeconds = 0): Event {
    return {
      id: n.toString(16).padStart(64, "0"),
      pubkey,
      created_at: Math.floor(Date.now() / 1000) - ageSeconds,
      kind: 20000,
      tags: [],
      content: distinctText(n),
      sig: "",
    };
  }

  beforeEach(() => {
    useSettingsStore.getState().setGeoRelayDiscovery(true);
    useChatStore.setState({ channels: ["#city"], messages: {} });
  });

  it("keeps the whole history replay, then limits a live flood", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    await service.refresh();
    const room = subs.find((s) => s.kinds.includes(20000));
    expect(room).toBeDefined();

    for (let i = 0; i < 20; i++) {
      room!.onEvent(chat(i, undefined, (20 - i) * 60));
    }
    expect(useChatStore.getState().messages["#city"]).toHaveLength(20);

    room!.onEose?.();
    for (let i = 20; i < 40; i++) room!.onEvent(chat(i));
    // bitchat's burst of five.
    expect(useChatStore.getState().messages["#city"]).toHaveLength(25);
    service.stop();
  });

  it("keeps a history replay that lands after a slow connect", async () => {
    jest.useFakeTimers();
    try {
      const subs: Subscription[] = [];
      const service = newService(subs);
      await service.refresh();
      const room = subs.find((s) => s.kinds.includes(20000));
      // Relays still connecting over Tor, well past the grace.
      jest.setSystemTime(Date.now() + 30_000);

      for (let i = 0; i < 20; i++) {
        room!.onEvent(chat(i, undefined, (20 - i) * 60));
      }
      expect(useChatStore.getState().messages["#city"]).toHaveLength(20);
      service.stop();
    } finally {
      jest.useRealTimers();
    }
  });

  // bitchat hides a public message over its spam filter's 1200 characters a
  // minute, so Airhop does too, and the same text from a third identity.
  it("hides spam the way bitchat's filter does", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    await service.refresh();
    const room = subs.find((s) => s.kinds.includes(20000))!;
    room.onEose?.();

    room.onEvent({ ...chat(1), content: distinctText(1).repeat(60) });
    const copy = "free sats for everyone at the corner shop";
    for (const [i, pubkey] of ["c", "d", "e", "f"].entries()) {
      room.onEvent({ ...chat(10 + i, pubkey.repeat(64)), content: copy });
    }
    const shown = useChatStore.getState().messages["#city"] ?? [];
    expect(shown.map((m) => m.text)).toEqual([copy, copy, copy]);
    service.stop();
  });

  it("limits a flood ferried by a gateway carrier", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    await service.refresh();
    const geohash = service.geohashFor("#city");
    expect(geohash).not.toBeNull();

    for (let i = 0; i < 20; i++) {
      service.ingestCarriedEvent({ ...chat(i), tags: [["g", geohash!]] });
    }
    expect(useChatStore.getState().messages["#city"]).toHaveLength(5);
    service.stop();
  });

  // NIP-13 work buys a flooder nothing. The IDs below lead
  // with far more than 8 zero bits.
  it("limits a sender whatever proof of work it carries", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    await service.refresh();
    const room = subs.find((s) => s.kinds.includes(20000))!;
    room.onEose?.();

    for (let i = 0; i < 20; i++) {
      room.onEvent({ ...chat(i), tags: [["nonce", String(i), "8"]] });
    }
    expect(useChatStore.getState().messages["#city"]).toHaveLength(5);
    service.stop();
  });
});

// Location notes (kind 1): what reaches the notices sheet and the bell, and
// how a note is retracted.
describe("location notes", () => {
  interface Subscription {
    onEvent: (event: Event) => void;
    kinds: number[];
    since?: number;
    authors?: string[];
  }

  function newService(
    subs: Subscription[],
    published: Event[] = [],
  ): GeohashChannelService {
    const client = {
      subscribe: (
        filters: { kinds: number[]; since?: number; authors?: string[] }[],
        onEvent: (event: Event) => void,
      ) => {
        subs.push({
          onEvent,
          kinds: filters[0].kinds,
          since: filters[0].since,
          authors: filters[0].authors,
        });
        return { close: () => undefined };
      },
      publish: async (event: Event) => {
        published.push(event);
        return { relay: "", ok: true };
      },
    } as unknown as NostrClient;
    return new GeohashChannelService(
      client,
      ed25519.utils.randomSecretKey(),
      "alice",
    );
  }

  let serial = 0;
  function note(geohash: string, content: string, tags: string[][]): Event {
    serial += 1;
    return {
      id: serial.toString(16).padStart(64, "0"),
      pubkey: "b".repeat(64),
      created_at: Math.floor(Date.now() / 1000),
      kind: 1,
      tags: [["g", geohash], ...tags],
      content,
      sig: "",
    };
  }

  async function openCell(
    subs: Subscription[],
    service: GeohashChannelService,
  ) {
    await service.refresh();
    const geohash = service.geohashFor("#city")!;
    const feed = subs.find((s) => s.kinds.includes(1))!;
    return { geohash, deliver: (event: Event) => feed.onEvent(event) };
  }

  function shown(geohash: string): string[] {
    return (useLocationNotesStore.getState().notesByGeohash[geohash] ?? []).map(
      (n) => n.content,
    );
  }

  beforeEach(() => {
    useSettingsStore.getState().setGeoRelayDiscovery(true);
    useChatStore.setState({ channels: ["#city"], messages: {} });
    useLocationNotesStore.getState().clearAll();
    useActivityStore.getState().clearAll();
  });

  // Any key can write the tag, so urgency comes only from a signed board post.
  it("never marks a received note urgent", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);

    deliver(note(geohash, "road closed", [["t", "urgent"]]));
    const notes = useLocationNotesStore.getState().notesByGeohash[geohash];
    expect(notes.map((n) => n.isUrgent)).toEqual([false]);
    const entries = useActivityStore.getState().entries;
    expect(entries.map((e) => e.previewKey)).toEqual(["notif.notice"]);
    service.stop();
  });

  it("keeps an expiry within ten years and treats a later one as none", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);
    const nowS = Math.floor(Date.now() / 1000);
    const inDays = (days: number) => String(nowS + days * 86_400);

    deliver(note(geohash, "a day", [["expiration", inDays(1)]]));
    deliver(note(geohash, "centuries", [["expiration", inDays(365 * 500)]]));
    const expiries = Object.fromEntries(
      useLocationNotesStore
        .getState()
        .notesByGeohash[geohash].map((n) => [n.content, n.expiresAtMs]),
    );
    expect(expiries["a day"]).toBe((nowS + 86_400) * 1000);
    expect(expiries.centuries).toBeUndefined();
    service.stop();
  });

  it("hides Place Feed replies, photo notes and empty notes, and does not notify", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);
    const parent = "c".repeat(64);

    deliver(note(geohash, "marked reply", [["e", parent, "", "root"]]));
    deliver(note(geohash, "positional reply", [["e", parent]]));
    deliver(
      note(geohash, "look at this", [
        ["imeta", "url https://example.com/a.jpg", "x " + "d".repeat(64)],
      ]),
    );
    deliver(note(geohash, "  ", []));
    expect(shown(geohash)).toEqual([]);
    expect(useActivityStore.getState().entries).toEqual([]);
    service.stop();
  });

  it("keeps a teleported note and one that only mentions another", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);

    deliver(note(geohash, "from afar", [["t", "teleport"]]));
    deliver(note(geohash, "as noted", [["e", "c".repeat(64), "", "mention"]]));
    deliver(note(geohash, "not an id", [["e", "not hex"]]));
    expect(shown(geohash).sort()).toEqual([
      "as noted",
      "from afar",
      "not an id",
    ]);
    service.stop();
  });

  // A permanent note has no expiry, so no age may hide it, nor its deletion.
  it("shows a permanent note of any age and still honors its deletion", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);
    const old = {
      ...note(geohash, "mind the step", []),
      created_at: Math.floor(Date.now() / 1000) - 90 * 86_400,
    };

    jest.useFakeTimers();
    deliver(old);
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    expect(subs.find((s) => s.kinds.includes(1))?.since).toBeUndefined();
    expect(shown(geohash)).toEqual(["mind the step"]);
    expect(useActivityStore.getState().entries).toEqual([]);

    const deletions = subs.find((s) => s.kinds.includes(5))!;
    expect(deletions.since).toBeUndefined();
    deletions.onEvent({
      ...old,
      kind: 5,
      id: "f".repeat(64),
      tags: [["e", old.id]],
    });
    expect(shown(geohash)).toEqual([]);
    service.stop();
  });

  // The notices show each note's age, and formatting a time that is no date
  // throws, so one such note would take the whole sheet down.
  it("drops a note dated before 1970", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);

    for (const created_at of [-1e18, -1, 0]) {
      deliver({ ...note(geohash, "from nowhere", []), created_at });
    }
    expect(shown(geohash)).toEqual([]);
    service.stop();
  });

  it("asks for deletions by the authors of the newest notes in a crowded cell", async () => {
    const subs: Subscription[] = [];
    const service = newService(subs);
    const { geohash, deliver } = await openCell(subs, service);
    const nowS = Math.floor(Date.now() / 1000);
    const author = (i: number) => (i + 1).toString(16).padStart(64, "0");

    jest.useFakeTimers();
    // Newest first, the order a relay backfills in.
    for (let i = 0; i < 200; i++) {
      deliver({
        ...note(geohash, `note ${i}`, []),
        pubkey: author(i),
        created_at: nowS - i * 3600,
      });
    }
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    expect(subs.filter((s) => s.kinds.includes(5))).toHaveLength(1);
    expect(subs.find((s) => s.kinds.includes(5))?.authors).toEqual(
      Array.from({ length: 128 }, (_, i) => author(i)),
    );
    service.stop();
  });

  // The store is not persisted, so a restart leaves only what relays send back.
  it("brings back our own permanent note after a restart, but not a bridged copy", async () => {
    const subs: Subscription[] = [];
    const published: Event[] = [];
    const service = newService(subs, published);
    const { geohash, deliver } = await openCell(subs, service);
    await service.publishBoardNote(geohash, "for good", "alice", null, false);
    await service.publishBoardNote(
      geohash,
      "for a day",
      "alice",
      Date.now() + 86_400_000,
      false,
    );
    expect(shown(geohash)).toEqual(["for good"]);

    const notes = published.filter((e) => e.kind === 1);
    expect(notes).toHaveLength(2);
    notes.forEach(deliver);
    expect(shown(geohash)).toEqual(["for good"]);

    useLocationNotesStore.getState().clearAll();
    notes.forEach(deliver);
    expect(shown(geohash)).toEqual(["for good"]);
    expect(useActivityStore.getState().entries).toEqual([]);
    service.stop();
  });

  // bitchat asks for deletions by cell, so one without `g` never reaches
  // it.
  it("tags a deletion with the note's cell", async () => {
    const subs: Subscription[] = [];
    const published: Event[] = [];
    const service = newService(subs, published);
    const { geohash } = await openCell(subs, service);

    const target = "e".repeat(64);
    expect(await service.deleteBoardNote(geohash, target)).toBe(true);
    const deletion = published.find((e) => e.kind === 5);
    expect(deletion?.tags).toEqual([
      ["e", target],
      ["g", geohash],
    ]);
    service.stop();
  });

  // Hidden notes key on an `e` tag, so Airhop's own must never carry one.
  it("writes a note bitchat reads as a top-level post", async () => {
    const subs: Subscription[] = [];
    const published: Event[] = [];
    const service = newService(subs, published);
    const { geohash } = await openCell(subs, service);

    await service.publishBoardNote(geohash, "hello", "alice", null, true);
    const sent = published.find((e) => e.kind === 1);
    expect(sent?.tags.map(([name]) => name)).toEqual(["g", "n", "t"]);
    expect(sent?.tags).toContainEqual(["t", "urgent"]);
    service.stop();
  });
});

// Relay sign-in (NIP-42): a cell's own traffic proves the cell's key, never
// the main one, and a gift wrap proves a throwaway, never its sender.
describe("relay sign-in keys", () => {
  beforeEach(() => {
    useSettingsStore.getState().setGeoRelayDiscovery(true);
    useChatStore.setState({ channels: ["#city"], messages: {} });
  });

  it("signs a cell's reads and posts in with the cell's key, and its wraps with a throwaway", async () => {
    const reads: { kinds: number[]; auth: unknown }[] = [];
    const posts: { kind: number; auth: unknown }[] = [];
    const client = {
      isConnected: true,
      isDMConnected: true,
      subscribe: (
        filters: { kinds: number[] }[],
        _onEvent: unknown,
        _onEose: unknown,
        _relays: unknown,
        auth: unknown,
      ) => {
        reads.push({ kinds: filters[0].kinds, auth });
        return { close: () => undefined };
      },
      publish: async (event: Event, _relays: unknown, auth: unknown) => {
        posts.push({ kind: event.kind, auth });
        return { relay: "", ok: true };
      },
    } as unknown as NostrClient;
    const signing = ed25519.utils.randomSecretKey();
    const service = new GeohashChannelService(client, signing, "alice");
    await service.refresh();
    const cell = service.geohashFor("#city");
    expect(cell).not.toBeNull();
    const cellKey = deriveGeohashIdentity(
      deriveGeohashSeed(signing),
      cell!,
    ).privKey;

    expect(reads.map((r) => r.kinds[0]).sort()).toEqual([1, 1059, 20000]);
    for (const read of reads) expect(read.auth).toEqual(cellKey);

    await service.publish("#city", "hello", "m1");
    expect(posts.find((p) => p.kind === 20000)?.auth).toEqual(cellKey);

    service.sendGeoDm(cell!, "aa".repeat(32), "dm1", "hi");
    expect(posts.find((p) => p.kind === 1059)?.auth).toBe("throwaway");
    service.stop();
  });
});
