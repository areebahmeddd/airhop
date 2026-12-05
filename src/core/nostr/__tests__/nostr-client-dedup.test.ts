// One hostile relay must not be able to hide an event that honest relays carry,
// and a reconnect must ask each relay again for everything it may have missed.
//
// A forged copy under a genuine ID must not suppress the real event from
// another relay, a rejected or far-future event must not move a relay's resume
// point, and a gift wrap stamped earlier than the newest one seen must still
// be asked for. These run the real SimplePool over a scripted socket, so the
// library's own dedup and reconnect, and the client's verification around
// them, are what is under test.

import type { Event } from "nostr-tools";
import { finalizeEvent, generateSecretKey, verifyEvent } from "nostr-tools";
import type { Filter } from "nostr-tools/filter";
import { useWebSocketImplementation } from "nostr-tools/pool";
import { DEFAULT_DM_RELAYS } from "../geo-relay";
import { NostrClient } from "../nostr-client";

// The real check, counted: it holds the Schnorr verify, which the client runs
// in its pump rather than on the socket callback.
jest.mock("nostr-tools", () => {
  const actual = jest.requireActual("nostr-tools") as {
    verifyEvent: (event: Event) => boolean;
  };
  return { ...actual, verifyEvent: jest.fn(actual.verifyEvent) };
});
const schnorrChecks = jest.mocked(verifyEvent);

const HOSTILE = "wss://hostile.example";
const HONEST = "wss://honest.example";
const SINCE = 1_700_000_000;

// A relay socket the test drives: it answers a REQ with whatever `stored`
// holds, then EOSE, and `push` sends a live event on every open subscription.
class ScriptedSocket {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSING = 2;
  static readonly CLOSED = 3;

  readyState = ScriptedSocket.CONNECTING;
  onopen: (() => void) | null = null;
  onmessage: ((ev: { data: string }) => void) | null = null;
  onerror: (() => void) | null = null;
  onclose: ((ev: { code: number }) => void) | null = null;
  readonly reqs: { id: string; filters: Filter[] }[] = [];
  readonly closedSubs: string[] = [];

  constructor(readonly url: string) {
    sockets.push(this);
    setTimeout(() => {
      this.readyState = ScriptedSocket.OPEN;
      this.onopen?.();
    }, 0);
  }

  send(raw: string): void {
    const [verb, id, ...filters] = JSON.parse(raw) as [string, string, Filter];
    if (verb === "CLOSE") this.closedSubs.push(id);
    if (verb !== "REQ") return;
    this.reqs.push({ id, filters });
    const stored = storedOn.get(relayOf(this.url)) ?? [];
    setTimeout(
      () => {
        for (const event of stored) this.frame(["EVENT", id, event]);
        this.frame(["EOSE", id]);
      },
      replyDelayMs.get(relayOf(this.url)) ?? 0,
    );
  }

  push(event: object): void {
    for (const { id } of this.reqs) this.frame(["EVENT", id, event]);
  }

  // The relay went away without a close frame.
  drop(): void {
    this.readyState = ScriptedSocket.CLOSED;
    this.onclose?.({ code: 1006 });
  }

  close(): void {
    this.readyState = ScriptedSocket.CLOSED;
  }

  private frame(message: unknown[]): void {
    if (this.readyState !== ScriptedSocket.OPEN) return;
    this.onmessage?.({ data: JSON.stringify(message) });
  }
}

let sockets: ScriptedSocket[] = [];
const storedOn = new Map<string, object[]>();
const replyDelayMs = new Map<string, number>();

// nostr-tools normalizes a relay URL with a trailing slash.
function relayOf(url: string): string {
  return url.replace(/\/$/, "");
}

function socketFor(relay: string): ScriptedSocket {
  const found = sockets.filter((s) => relayOf(s.url) === relay).at(-1);
  if (found === undefined) throw new Error(`no socket for ${relay}`);
  return found;
}

const author = generateSecretKey();

function signed(content: string, createdAt = SINCE + 60, kind = 1): Event {
  return finalizeEvent(
    { kind, created_at: createdAt, tags: [], content },
    author,
  );
}

// The genuine ID and body under a signature that does not verify. The ID is
// what nostr-tools reads from the raw frame before it parses anything.
function forgedCopyOf(event: Event): Event {
  return { ...event, sig: "0".repeat(128) };
}

// The pool's verifier, the ID check each relay runs on its socket callback,
// wrapped so a test can stand in for it. It is handed to each relay as the
// relay is created, so this runs before any subscribe.
function spyOnVerify(client: NostrClient): jest.Mock {
  const pool = (
    client as unknown as {
      pool: { verifyEvent: (event: Event) => boolean };
    }
  ).pool;
  const spy = jest.fn(pool.verifyEvent);
  pool.verifyEvent = spy;
  return spy;
}

async function settle(ms = 0): Promise<void> {
  await jest.advanceTimersByTimeAsync(ms);
}

beforeAll(() => {
  useWebSocketImplementation(ScriptedSocket);
});

beforeEach(() => {
  jest.useFakeTimers();
  sockets = [];
  storedOn.clear();
  replyDelayMs.clear();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("a subscription across several relays", () => {
  it("still delivers an event after a hostile relay sent a forged copy under its ID", async () => {
    const client = new NostrClient();
    const genuine = signed("hello");
    const seen: string[] = [];
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      (e) => seen.push(e.content),
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();

    socketFor(HOSTILE).push(forgedCopyOf(genuine));
    socketFor(HONEST).push(genuine);
    await settle();

    expect(seen).toEqual(["hello"]);
    client.close();
  });

  it("still delivers an event after a hostile relay sent a copy whose body does not match its ID", async () => {
    const client = new NostrClient();
    const genuine = signed("hello");
    const seen: string[] = [];
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      (e) => seen.push(e.content),
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();

    // The genuine ID and signature over another body, so it shares the
    // genuine copy's pump key and must be refused before it is queued.
    socketFor(HOSTILE).push({ ...genuine, content: "goodbye" });
    socketFor(HONEST).push(genuine);
    await settle();

    expect(seen).toEqual(["hello"]);
    client.close();
  });

  it("delivers an honest duplicate once and checks its signature once", async () => {
    const client = new NostrClient();
    const genuine = signed("hello");
    const seen: string[] = [];
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      (e) => seen.push(e.id),
      undefined,
      [HONEST, HOSTILE],
    );
    await settle();
    schnorrChecks.mockClear();

    socketFor(HONEST).push(genuine);
    socketFor(HOSTILE).push(genuine);
    await settle();

    expect(seen).toEqual([genuine.id]);
    expect(schnorrChecks).toHaveBeenCalledTimes(1);
    client.close();
  });

  // A backfill checked on the socket callback holds every tap queued behind
  // it, so the check waits in the pump with the handler.
  it("checks signatures in the pump, not on the socket callback", async () => {
    const client = new NostrClient();
    const genuine = signed("hello");
    const seen: string[] = [];
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      (e) => seen.push(e.content),
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();
    schnorrChecks.mockClear();

    socketFor(HOSTILE).push(forgedCopyOf(genuine));
    socketFor(HONEST).push(genuine);
    expect(schnorrChecks).not.toHaveBeenCalled();

    // Both copies reached the pump, and only the genuine one the handler.
    await settle();
    expect(schnorrChecks).toHaveBeenCalledTimes(2);
    expect(seen).toEqual(["hello"]);
    client.close();
  });

  it("does not let a rejected far-future event move another relay's since", async () => {
    const client = new NostrClient();
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      () => undefined,
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();

    // Rejected on signature, so it must not become the resume point.
    const farFuture = SINCE + 10 * 365 * 24 * 3600;
    socketFor(HOSTILE).push(forgedCopyOf(signed("later", farFuture)));
    socketFor(HOSTILE).drop();
    await settle(10_001);
    socketFor(HONEST).drop();
    await settle(10_001);

    const honestReqs = socketFor(HONEST).reqs;
    expect(honestReqs.length).toBeGreaterThan(0);
    for (const { filters } of honestReqs) {
      expect(filters[0].since).toBe(SINCE);
    }
    client.close();
  });

  it("keeps a relay's since in the present after it delivered a validly signed far-future event", async () => {
    const client = new NostrClient();
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      () => undefined,
      undefined,
      [HONEST],
    );
    await settle();

    const farFuture = Math.floor(Date.now() / 1000) + 10 * 365 * 24 * 3600;
    socketFor(HONEST).push(signed("later", farFuture));
    socketFor(HONEST).drop();
    await settle(10_001);

    const reqs = socketFor(HONEST).reqs;
    expect(reqs.length).toBeGreaterThan(0);
    const nowSeconds = Math.floor(Date.now() / 1000);
    for (const { filters } of reqs) {
      expect(filters[0].since).toBeGreaterThanOrEqual(SINCE);
      // Behind now, so what was sent while the relay was away is asked for.
      expect(filters[0].since).toBeLessThanOrEqual(nowSeconds - 15 * 60);
    }
    client.close();
  });

  it("delivers from another relay an event the full pump refused", async () => {
    const client = new NostrClient();
    // Filler that skips Schnorr, so a full queue costs no signing.
    const verify = spyOnVerify(client);
    const realVerify = verify.getMockImplementation() as (e: Event) => boolean;
    verify.mockImplementation((e: Event) =>
      e.content === "filler" ? true : realVerify(e),
    );
    const genuine = signed("hello");
    const seen: string[] = [];
    client.subscribe(
      [{ kinds: [1], since: SINCE }],
      (e) => {
        if (e.content !== "filler") seen.push(e.content);
      },
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();

    // 4,000 is the pump's ceiling (MAX_PENDING_EVENTS).
    const hostile = socketFor(HOSTILE);
    for (let i = 0; i < 4_000; i++) {
      hostile.push({
        ...genuine,
        id: i.toString(16).padStart(64, "0"),
        content: "filler",
      });
    }
    // Arrives with the queue full, so it is dropped rather than queued.
    hostile.push(genuine);
    await settle();
    expect(seen).toEqual([]);

    socketFor(HONEST).push(genuine);
    await settle();
    expect(seen).toEqual(["hello"]);
    client.close();
  });

  it("reports EOSE once, after every relay has finished its backfill", async () => {
    replyDelayMs.set(HONEST, 50);
    const client = new NostrClient();
    const eose = jest.fn();
    client.subscribe([{ kinds: [1], since: SINCE }], () => undefined, eose, [
      HOSTILE,
      HONEST,
    ]);

    await settle(10);
    expect(eose).not.toHaveBeenCalled();
    await settle(50);
    expect(eose).toHaveBeenCalledTimes(1);
    client.close();
  });

  it("closes every relay's subscription through the one closer, and close() drops every socket", async () => {
    const client = new NostrClient();
    const closer = client.subscribe(
      [{ kinds: [1], since: SINCE }],
      () => undefined,
      undefined,
      [HOSTILE, HONEST],
    );
    await settle();

    closer.close();
    await settle();
    for (const relay of [HOSTILE, HONEST]) {
      const socket = socketFor(relay);
      expect(socket.closedSubs).toEqual(socket.reqs.map((r) => r.id));
    }

    client.close();
    for (const socket of sockets) {
      expect(socket.readyState).toBe(ScriptedSocket.CLOSED);
    }
  });
});

describe("queryEvents", () => {
  // A query asks the default pool.
  const [FIRST_DM_RELAY, SECOND_DM_RELAY] = DEFAULT_DM_RELAYS;

  it("returns the genuine event despite a relay that answers with a forged copy first", async () => {
    const genuine = signed("zap");
    storedOn.set(FIRST_DM_RELAY, [forgedCopyOf(genuine)]);
    storedOn.set(SECOND_DM_RELAY, [genuine]);
    replyDelayMs.set(SECOND_DM_RELAY, 20);
    const client = new NostrClient();

    const result = client.queryEvents({ kinds: [1], since: SINCE });
    await settle(100);

    expect((await result).map((e) => e.id)).toEqual([genuine.id]);
    client.close();
  });

  it("merges copies from several relays by ID", async () => {
    const genuine = signed("zap");
    const other = signed("other");
    storedOn.set(FIRST_DM_RELAY, [genuine]);
    storedOn.set(SECOND_DM_RELAY, [genuine, other]);
    const client = new NostrClient();

    const result = client.queryEvents({ kinds: [1], since: SINCE });
    await settle(100);

    expect((await result).map((e) => e.id).sort()).toEqual(
      [genuine.id, other.id].sort(),
    );
    client.close();
  });
});

describe("a reconnect", () => {
  // 15 minutes behind it, for a sender whose clock runs slow.
  it("resumes a subscription a little behind the newest event its relay sent", async () => {
    const filter = { kinds: [1], since: SINCE };
    const client = new NostrClient();
    client.subscribe([filter], () => undefined, undefined, [HONEST]);
    await settle();

    socketFor(HONEST).push(signed("newest", SINCE + 3_600));
    socketFor(HONEST).drop();
    await settle(10_001);

    const [resumed] = socketFor(HONEST).reqs;
    expect(resumed.filters[0].since).toBe(SINCE + 3_600 - 15 * 60);
    // The caller's filter is its own: a later reopen starts where it asked.
    expect(filter.since).toBe(SINCE);
    client.close();
  });

  // Wrap stamps are blurred, so one sent after the newest seen can carry an
  // older stamp, and resuming from the newest would never ask for it.
  it("asks again for every gift wrap since the subscription opened", async () => {
    const seen: string[] = [];
    const client = new NostrClient();
    client.subscribe(
      [{ kinds: [1059], since: SINCE }],
      (e) => seen.push(e.content),
      undefined,
      [HONEST],
    );
    await settle();

    socketFor(HONEST).push(signed("newest", SINCE + 3_600, 1059));
    await settle();
    storedOn.set(HONEST, [
      signed("sent later, stamped earlier", SINCE + 600, 1059),
    ]);
    socketFor(HONEST).drop();
    await settle(10_001);
    await settle(100);

    const [resumed] = socketFor(HONEST).reqs;
    expect(resumed.filters[0].since).toBe(SINCE);
    expect(seen).toEqual(["newest", "sent later, stamped earlier"]);
    client.close();
  });
});
