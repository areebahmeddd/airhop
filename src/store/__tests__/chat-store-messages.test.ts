// The chat store's message rows: ordering and dedupe, a cleared conversation's
// replays, delivery status, removal, and the observers that hear a row arrive or
// leave.
//
// Uses the in-memory MMKV mock: no native module required.

import {
  MAX_PUBLIC_THREAD_MESSAGES,
  subscribeInboundMessages,
  subscribeRemovedMessages,
  useChatStore,
  type ChatMessage,
} from "../chat-store";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
});

// Mesh messages do not arrive in send order: a multi-hop relay is slower than a
// direct link but still carries the ORIGINAL sender timestamp. The store is the
// only place that can put them back in order.
describe("addMessage ordering", () => {
  const T = 1_700_000_000_000;

  function at(ms: number, id: string): ChatMessage {
    return makeMessage({ id, timestampMs: ms });
  }

  it("orders a late-arriving relayed message by its timestamp, not arrival", () => {
    state().addMessage(at(T, "first"));
    state().addMessage(at(T + 2000, "third"));
    // Arrives last, but was sent between the other two.
    state().addMessage(at(T + 1000, "second"));

    expect(state().messages["#test"].map((m) => m.id)).toEqual([
      "first",
      "second",
      "third",
    ]);
  });

  it("keeps messages sorted regardless of insertion order", () => {
    const order = [5, 1, 4, 2, 3];
    for (const n of order)
      state().addMessage(at(T + n * 1000, `m${String(n)}`));

    const times = state().messages["#test"].map((m) => m.timestampMs);
    expect(times).toEqual([...times].sort((a, b) => a - b));
  });

  it("appends a genuinely newest message to the end", () => {
    state().addMessage(at(T, "a"));
    state().addMessage(at(T + 1000, "b"));
    expect(state().messages["#test"].at(-1)?.id).toBe("b");
  });

  it("still dedupes by id", () => {
    state().addMessage(at(T, "dup"));
    state().addMessage(at(T + 5000, "dup"));
    expect(state().messages["#test"]).toHaveLength(1);
  });

  it("preserves relative order for identical timestamps", () => {
    state().addMessage(at(T, "x"));
    state().addMessage(at(T, "y"));
    expect(state().messages["#test"].map((m) => m.id)).toEqual(["x", "y"]);
  });
});

// A bridged row is keyed by its signed event and names its radio copy only
// through the unsigned hint, so the signed radio copy wins, and a copied hint
// takes nobody's row.
describe("radio wins over a bridged row", () => {
  const T = 1_700_000_000_000;
  const bridged = makeMessage({
    id: "bridge-e1",
    senderID: "nostr_ffff",
    senderNickname: "alice#ffff",
    timestampMs: T,
    viaBridge: true,
    radioRowID: "mesh-abc",
  });
  const copied = {
    ...bridged,
    id: "bridge-e2",
    senderID: "nostr_eeee",
    senderNickname: "mallory#eeee",
  };
  const radio = makeMessage({ id: "mesh-abc", timestampMs: T + 400 });

  // Stored with the time it reached this phone, which is not part of either
  // copy as sent.
  const stored = (m: ChatMessage): ChatMessage => ({
    ...m,
    receivedAtMs: expect.any(Number) as number,
  });

  it("replaces the bridged row with the radio copy that arrives after it", () => {
    state().addMessage(bridged);
    state().addMessage(radio);
    expect(state().messages["#test"]).toEqual([stored(radio)]);
  });

  it("neither notifies nor counts it unread a second time", () => {
    const seen: string[] = [];
    const unsubscribe = subscribeInboundMessages((m) => seen.push(m.id));
    state().addMessage(bridged);
    state().addMessage(radio);
    unsubscribe();
    expect(seen).toEqual(["bridge-e1"]);
    expect(state().unreadCounts["#test"]).toBe(1);
  });

  it("does not let a copied hint take another signer's row", () => {
    state().addMessage(copied);
    state().addMessage(bridged);
    expect(state().messages["#test"].map((m) => m.id)).toEqual([
      "bridge-e2",
      "bridge-e1",
    ]);
  });

  it("replaces every bridged row that names the radio copy", () => {
    state().addMessage(bridged);
    state().addMessage(copied);
    state().addMessage(radio);
    expect(state().messages["#test"]).toEqual([stored(radio)]);
    expect(state().unreadCounts["#test"]).toBe(1);
  });
});

// Relays and sync replay history on every reconnect. What the user cleared or
// deleted must stay gone, without dropping a peer whose clock runs behind.
describe("a cleared conversation", () => {
  const now = 1_800_000_000_000;
  beforeEach(() => {
    jest.useFakeTimers({ now });
  });
  afterEach(() => jest.useRealTimers());

  it.each(["removeChannel", "clearChannelMessages"] as const)(
    "does not refill from a replay after %s",
    (clear) => {
      state().addMessage(makeMessage({ id: "old", timestampMs: now - 60_000 }));
      state()[clear]("#test");

      state().addMessage(
        makeMessage({ id: "replayed", timestampMs: now - 10 * 60_000 }),
      );
      expect(state().messages["#test"] ?? []).toEqual([]);
    },
  );

  // A marker ahead of the clock is what a clock set back after a clear leaves.
  it("keeps working after the clock is set back", () => {
    useChatStore.setState({
      clearedAt: { "#test": now + 24 * 60 * 60_000 },
    });
    state().addMessage(makeMessage({ id: "new", timestampMs: now }));
    expect(state().messages["#test"].map((m) => m.id)).toEqual(["new"]);
  });

  it("still takes a new message from a peer whose clock is behind", () => {
    state().clearChannelMessages("#test");
    state().addMessage(
      makeMessage({ id: "skewed", timestampMs: now - 30_000 }),
    );
    expect(state().messages["#test"].map((m) => m.id)).toEqual(["skewed"]);
  });
});

// The inbound observer is how notifications learn a message arrived without the
// store depending on them. It must fire once per genuinely-new message from
// someone else, and never for my own messages or mesh-flood duplicates.
describe("subscribeInboundMessages", () => {
  it("fires once for a new message from someone else", () => {
    const seen: string[] = [];
    const unsub = subscribeInboundMessages((m) => seen.push(m.id));
    state().addMessage(makeMessage({ id: "in1", isMine: false }));
    unsub();
    expect(seen).toEqual(["in1"]);
  });

  it("does not fire for my own message", () => {
    const seen: string[] = [];
    const unsub = subscribeInboundMessages((m) => seen.push(m.id));
    state().addMessage(makeMessage({ id: "mine", isMine: true }));
    unsub();
    expect(seen).toEqual([]);
  });

  it("does not fire again for a duplicate id", () => {
    const seen: string[] = [];
    const unsub = subscribeInboundMessages((m) => seen.push(m.id));
    state().addMessage(makeMessage({ id: "dup", text: "first" }));
    state().addMessage(makeMessage({ id: "dup", text: "flooded copy" }));
    unsub();
    expect(seen).toEqual(["dup"]);
  });

  it("stops firing after unsubscribe", () => {
    const seen: string[] = [];
    const unsub = subscribeInboundMessages((m) => seen.push(m.id));
    unsub();
    state().addMessage(makeMessage({ id: "after", isMine: false }));
    expect(seen).toEqual([]);
  });
});

describe("setMessageStatus", () => {
  it("advances the delivery lifecycle and stamps times", () => {
    state().addMessage(makeMessage({ id: "m1", isMine: true, status: "sent" }));
    state().setMessageStatus("#test", "m1", "delivered", 1000);
    state().setMessageStatus("#test", "m1", "read", 2000);
    const m = state().messages["#test"][0];
    expect(m.status).toBe("read");
    expect(m.deliveredAtMs).toBe(1000);
    expect(m.readAtMs).toBe(2000);
  });

  it("never downgrades (a late delivered cannot undo read)", () => {
    state().addMessage(makeMessage({ id: "m1", isMine: true, status: "read" }));
    state().setMessageStatus("#test", "m1", "delivered", 9999);
    expect(state().messages["#test"][0].status).toBe("read");
  });

  it("is a no-op for an unknown message", () => {
    state().addMessage(makeMessage({ id: "m1", status: "sent" }));
    state().setMessageStatus("#test", "does-not-exist", "read");
    expect(state().messages["#test"][0].status).toBe("sent");
  });

  // An ecash send that never found a route sits at "sending"/"queued" until the
  // user takes the money back, which is the one thing the sender can still do
  // about it. That has to be reachable from the low ranks.
  it("reclaimed can be set on a send that never left the device", () => {
    state().addMessage(
      makeMessage({ id: "m1", isMine: true, status: "sending" }),
    );
    state().setMessageStatus("#test", "m1", "reclaimed");
    expect(state().messages["#test"][0].status).toBe("reclaimed");
  });

  // The outbox drops a message it has given up on and asks for the bubble to
  // say so. "failed" ranks below the three states an undeliverable message
  // actually sits in, so the rank rule alone would discard the request and
  // leave an hourglass over something already gone.
  it.each(["queued", "sent", "carried", "sending"] as const)(
    "a give-up corrects a bubble stuck at %s",
    (stuck) => {
      state().addMessage(
        makeMessage({ id: "m1", isMine: true, status: stuck }),
      );
      state().setMessageStatus("#test", "m1", "failed");
      expect(state().messages["#test"][0].status).toBe("failed");
    },
  );

  // The other half of the same rule. A receipt is proof the message arrived, and
  // a sender-side give-up is only ever proof that WE stopped trying, usually
  // because the ack was lost, not the message.
  it.each(["delivered", "read"] as const)(
    "but never contradicts a %s receipt",
    (acked) => {
      state().addMessage(
        makeMessage({ id: "m1", isMine: true, status: acked }),
      );
      state().setMessageStatus("#test", "m1", "failed");
      expect(state().messages["#test"][0].status).toBe(acked);
    },
  );

  // Terminal on purpose: the proofs are back in the sender's wallet, so a
  // receipt that wanders in afterwards must not relabel the bubble "delivered"
  // and imply the recipient was paid.
  it("reclaimed is terminal: a later receipt cannot override it", () => {
    state().addMessage(
      makeMessage({ id: "m1", isMine: true, status: "reclaimed" }),
    );
    state().setMessageStatus("#test", "m1", "delivered", 9999);
    state().setMessageStatus("#test", "m1", "read", 9999);
    state().setMessageStatus("#test", "m1", "sent");
    expect(state().messages["#test"][0].status).toBe("reclaimed");
  });

  // Unless the mint says the recipient redeemed it first: then it was paid.
  it("a reclaim the recipient beat reads delivered", () => {
    state().addMessage(
      makeMessage({ id: "m1", isMine: true, status: "reclaimed" }),
    );
    state().markReclaimedPaid("#test", "m1");
    expect(state().messages["#test"][0].status).toBe("delivered");
  });

  it("leaves any other status alone", () => {
    state().addMessage(makeMessage({ id: "m1", isMine: true, status: "read" }));
    state().markReclaimedPaid("#test", "m1");
    expect(state().messages["#test"][0].status).toBe("read");
  });
});

describe("removeMessage", () => {
  it("removes a single message (Undo Send)", () => {
    state().addMessage(makeMessage({ id: "a", timestampMs: 1000 }));
    state().addMessage(makeMessage({ id: "b", timestampMs: 2000 }));
    state().removeMessage("#test", "a");
    expect(state().messages["#test"].map((m) => m.id)).toEqual(["b"]);
  });

  it("is a no-op for an unknown id or channel", () => {
    state().addMessage(makeMessage({ id: "a" }));
    state().removeMessage("#test", "nope");
    state().removeMessage("#missing", "a");
    expect(state().messages["#test"]).toHaveLength(1);
  });
});

// A launch settles whatever the last process left mid-send: "sending", and a
// channel or group "queued" that only the dead process's gossip store held.
describe("failStaleSending", () => {
  const NOW = 1_700_000_000_000;
  const MINUTE = 60_000;

  function held(overrides: Partial<ChatMessage> = {}): ChatMessage {
    return makeMessage({
      id: `held-${overrides.timestampMs ?? NOW}`,
      isMine: true,
      status: "sending",
      timestampMs: NOW - 5 * MINUTE,
      ...overrides,
    });
  }

  it("fails a message the last process left sending", () => {
    state().addMessage(held());
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages["#test"]?.[0]?.status).toBe("failed");
  });

  it("leaves a send that is still in its hold window alone", () => {
    state().addMessage(held({ timestampMs: NOW - 2_000 }));
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages["#test"]?.[0]?.status).toBe("sending");
  });

  it("never touches a message that actually went out", () => {
    for (const status of ["sent", "delivered", "read", "carried"] as const) {
      state().clearAll();
      state().addMessage(held({ status }));
      state().failStaleSending(MINUTE, NOW);
      expect(state().messages["#test"]?.[0]?.status).toBe(status);
    }
  });

  it("fails a channel or group message left queued, however recent", () => {
    for (const channel of ["#bluetooth", "group:abc"]) {
      state().addMessage(
        held({ channel, status: "queued", timestampMs: NOW - 2_000 }),
      );
    }
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages["#bluetooth"]?.[0]?.status).toBe("failed");
    expect(state().messages["group:abc"]?.[0]?.status).toBe("failed");
  });

  it("leaves a queued DM to the outbox", () => {
    state().addMessage(
      held({ channel: "dm:aabbccdd00112233", status: "queued" }),
    );
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages["dm:aabbccdd00112233"]?.[0]?.status).toBe("queued");
  });

  it("sweeps every channel, not just the active one", () => {
    state().addMessage(held({ channel: "#one" }));
    state().addMessage(held({ channel: "#two" }));
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages["#one"]?.[0]?.status).toBe("failed");
    expect(state().messages["#two"]?.[0]?.status).toBe("failed");
  });

  it("is a no-op when nothing is stranded", () => {
    state().addMessage(makeMessage({ status: "sent" }));
    const before = state().messages;
    state().failStaleSending(MINUTE, NOW);
    expect(state().messages).toBe(before);
  });
});

// Disappearing messages count from when a row reached this phone, so the store
// stamps it on the way in; the sender's clock is not a substitute.
describe("receivedAtMs", () => {
  afterEach(() => jest.useRealTimers());

  it("is this phone's clock at arrival, whatever the sender's said", () => {
    jest.useFakeTimers({ now: 1_800_000_000_000 });
    state().addMessage(makeMessage({ timestampMs: 1_000 }));
    expect(state().messages["#test"][0].receivedAtMs).toBe(1_800_000_000_000);
  });

  it("is kept when a row already carries one", () => {
    state().addMessage(makeMessage({ receivedAtMs: 42 }));
    expect(state().messages["#test"][0].receivedAtMs).toBe(42);
  });
});

// The side channel file cleanup listens on: every way a row leaves, and only
// once the store no longer holds it.
describe("subscribeRemovedMessages", () => {
  let removed: ChatMessage[][] = [];
  let heldDuringCall: number[] = [];
  let unsubscribe: () => void = () => {};

  beforeEach(() => {
    removed = [];
    heldDuringCall = [];
    unsubscribe = subscribeRemovedMessages((rows) => {
      removed.push([...rows]);
      heldDuringCall.push(
        Object.values(state().messages).reduce((n, l) => n + l.length, 0),
      );
    });
  });
  afterEach(() => unsubscribe());

  it("reports a removed message", () => {
    state().addMessage(makeMessage({ id: "a" }));
    state().removeMessage("#test", "a");
    expect(removed.map((r) => r.map((m) => m.id))).toEqual([["a"]]);
    expect(heldDuringCall).toEqual([0]);
  });

  it.each(["removeChannel", "clearChannelMessages"] as const)(
    "reports every row %s takes",
    (action) => {
      state().addMessage(makeMessage({ id: "a", timestampMs: 1 }));
      state().addMessage(makeMessage({ id: "b", timestampMs: 2 }));
      state()[action]("#test");
      expect(removed.map((r) => r.map((m) => m.id))).toEqual([["a", "b"]]);
      expect(heldDuringCall).toEqual([0]);
    },
  );

  it("reports the oldest row a full thread trims", () => {
    for (let i = 0; i <= MAX_PUBLIC_THREAD_MESSAGES; i++) {
      state().addMessage(makeMessage({ id: `m${String(i)}`, timestampMs: i }));
    }
    expect(removed.map((r) => r.map((m) => m.id))).toEqual([["m0"]]);
  });

  it("says nothing when nothing went", () => {
    state().removeMessage("#test", "missing");
    state().clearChannelMessages("#empty");
    expect(removed).toEqual([]);
  });
});
