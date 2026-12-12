// The chat store: message ordering and dedupe, delivery status, channel
// membership and keys, merges, unread counts, the persistence window and the
// contact-card exchange. Uses the in-memory MMKV mock: no native module
// required.

import { useActivityStore } from "../activity-store";
import {
  dropPendingChatPersistence,
  flushChatPersistence,
  isLaterTimerChange,
  MAX_PRIVATE_THREAD_MESSAGES,
  MAX_PUBLIC_THREAD_MESSAGES,
  subscribeInboundMessages,
  subscribeRemovedMessages,
  useChatStore,
  type ChatMessage,
  type DmChatTimer,
} from "../chat-store";
import { loadDraft, saveDraft } from "../composer-drafts";

beforeEach(() => {
  useChatStore.getState().clearAll();
});

function state() {
  return useChatStore.getState();
}

function makeMessage(overrides: Partial<ChatMessage> = {}): ChatMessage {
  return {
    id: "aabbccdd00112233-1700000000-deadbeef",
    channel: "#test",
    senderID: "aabbccdd00112233",
    senderNickname: "alice",
    text: "hello",
    timestampMs: 1_700_000_000_000,
    isMine: false,
    ...overrides,
  };
}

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
  const now = Date.now();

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
      clearedAt: { "#test": Date.now() + 24 * 60 * 60_000 },
    });
    state().addMessage(makeMessage({ id: "new", timestampMs: Date.now() }));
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

describe("joinPrivateChannel", () => {
  it("adds the channel and stores its key and reach", () => {
    state().joinPrivateChannel("#secret", "key-abc", false);
    expect(state().channels).toContain("#secret");
    expect(state().channelKeys["#secret"]).toBe("key-abc");
    expect(state().channelReach["#secret"]).toBe("ble");
  });

  it("records ble+nostr reach when opted in", () => {
    state().joinPrivateChannel("#secret", "k", true);
    expect(state().channelReach["#secret"]).toBe("ble+nostr");
  });

  it("drops the key and reach when the channel is removed", () => {
    state().joinPrivateChannel("#secret", "k", true);
    state().removeChannel("#secret");
    expect(state().channelKeys["#secret"]).toBeUndefined();
    expect(state().channelReach["#secret"]).toBeUndefined();
  });

  it("clears all keys and reach on clearAll", () => {
    state().joinPrivateChannel("#secret", "k", true);
    state().clearAll();
    expect(state().channelKeys).toEqual({});
    expect(state().channelReach).toEqual({});
  });

  it("keeps the key when clearing messages (still a member)", () => {
    state().joinPrivateChannel("#secret", "k", true);
    state().addMessage(makeMessage({ id: "m", channel: "#secret" }));
    state().clearChannelMessages("#secret");
    expect(state().channelKeys["#secret"]).toBe("k");
    expect(state().messages["#secret"] ?? []).toHaveLength(0);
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

describe("togglePinChannel", () => {
  it("refuses a fourth pin in a list and keeps the other list's room", () => {
    for (const c of ["dm:a", "group:b", "dm:c"]) {
      expect(state().togglePinChannel(c)).toBe(true);
    }
    expect(state().togglePinChannel("dm:d")).toBe(false);
    expect(state().pinnedChannels).not.toContain("dm:d");
    expect(state().togglePinChannel("#hikers")).toBe(true);
  });

  it("always unpins, and the freed slot takes a new pin", () => {
    for (const c of ["dm:a", "dm:b", "dm:c"]) state().togglePinChannel(c);
    expect(state().togglePinChannel("dm:a")).toBe(true);
    expect(state().togglePinChannel("dm:d")).toBe(true);
    expect(state().pinnedChannels).toEqual(["dm:b", "dm:c", "dm:d"]);
  });
});

describe("toggleMuteChannel", () => {
  it("mutes and unmutes a conversation", () => {
    state().toggleMuteChannel("dm:aaa");
    expect(state().mutedChannels).toContain("dm:aaa");
    state().toggleMuteChannel("dm:aaa");
    expect(state().mutedChannels).not.toContain("dm:aaa");
  });

  it("drops the mute when the channel is removed", () => {
    state().addChannel("#temp");
    state().toggleMuteChannel("#temp");
    state().removeChannel("#temp");
    expect(state().mutedChannels).not.toContain("#temp");
  });

  it("restores the default mutes on clearAll", () => {
    // clearAll returns first-run state: user-added mutes are dropped and the
    // default location channels (#city, #province, #region) go back to muted.
    state().toggleMuteChannel("dm:aaa");
    state().clearAll();
    expect(state().mutedChannels).toEqual(["#city", "#province", "#region"]);
  });
});

describe("removeChannel", () => {
  it("clears activeChannel instead of reassigning it", () => {
    // Reassigning to an arbitrary surviving channel would silently suppress
    // that channel's unread badge, because addMessage skips the unread bump for
    // whatever activeChannel points at.
    state().addChannel("#a");
    state().setActiveChannel("#a");
    state().removeChannel("#a");
    expect(state().activeChannel).toBe("");
  });

  it("leaves an unrelated activeChannel alone", () => {
    state().addChannel("#a");
    state().addChannel("#b");
    state().setActiveChannel("#b");
    state().removeChannel("#a");
    expect(state().activeChannel).toBe("#b");
  });
});

describe("mergeChannel", () => {
  const T = 1_700_000_000_000;

  it("folds a Nostr-keyed thread into the real peer thread, in time order", () => {
    const from = "dm:nostr_abc";
    const to = "dm:aabbccdd00112233";
    state().addChannel(from);
    state().addMessage(
      makeMessage({ id: "n1", channel: from, timestampMs: T }),
    );
    state().addChannel(to);
    state().addMessage(
      makeMessage({ id: "b1", channel: to, timestampMs: T + 1000 }),
    );

    state().mergeChannel(from, to);

    expect(state().channels).not.toContain(from);
    expect(state().messages[from]).toBeUndefined();
    expect(state().messages[to].map((m) => m.id)).toEqual(["n1", "b1"]);
    // Moved messages must be re-keyed to their new channel.
    expect(state().messages[to].every((m) => m.channel === to)).toBe(true);
  });

  it("combines unread counts", () => {
    const from = "dm:nostr_abc";
    const to = "dm:aabbccdd00112233";
    state().setActiveChannel("");
    state().addMessage(makeMessage({ id: "n1", channel: from }));
    state().addMessage(makeMessage({ id: "b1", channel: to }));

    state().mergeChannel(from, to);

    expect(state().unreadCounts[to]).toBe(2);
    expect(state().unreadCounts[from]).toBeUndefined();
  });

  it("is a no-op when merging a channel into itself", () => {
    state().addMessage(makeMessage({ id: "m1", channel: "#test" }));
    state().mergeChannel("#test", "#test");
    expect(state().messages["#test"]).toHaveLength(1);
  });
});

// A private channel is identified by its KEY, never its name: the name is a
// local label that never touches the wire, so two unrelated rooms can both be
// called "#team". Overwriting the first one's key on a clash would silently
// orphan a room the user is still in. These pin the rule that a clash gets its
// own room and that re-joining one you already hold is idempotent.
describe("joinPrivateChannel key clashes", () => {
  const KEY_A = "a".repeat(43);
  const KEY_B = "b".repeat(43);

  it("keeps the asked-for name when it is free", () => {
    expect(state().joinPrivateChannel("#team", KEY_A, false)).toBe("#team");
    expect(state().channelKeys["#team"]).toBe(KEY_A);
  });

  it("is idempotent for the same name and key", () => {
    state().joinPrivateChannel("#team", KEY_A, false);
    expect(state().joinPrivateChannel("#team", KEY_A, true)).toBe("#team");
    expect(state().channels.filter((c) => c === "#team")).toHaveLength(1);
    // Reach still follows the newer invite.
    expect(state().channelReach["#team"]).toBe("ble+nostr");
  });

  it("gives a different key its own room instead of stealing the label", () => {
    state().joinPrivateChannel("#team", KEY_A, false);
    const landed = state().joinPrivateChannel("#team", KEY_B, false);

    expect(landed).toBe("#team-2");
    // The room already joined is untouched: same label, same key.
    expect(state().channelKeys["#team"]).toBe(KEY_A);
    expect(state().channelKeys["#team-2"]).toBe(KEY_B);
    expect(state().channels).toContain("#team");
    expect(state().channels).toContain("#team-2");
  });

  // Keying the public room would show its plaintext history under the lock.
  it("gives a public room of the same name its own label", () => {
    state().addChannel("#team");
    expect(state().joinPrivateChannel("#team", KEY_A, false)).toBe("#team-2");
    expect(state().channelKeys["#team"]).toBeUndefined();
  });

  it("returns the existing room when that key is already held elsewhere", () => {
    state().joinPrivateChannel("#team", KEY_A, false);
    state().joinPrivateChannel("#team", KEY_B, false); // lands in #team-2
    // The same invite again, under its original name: go back to #team-2
    // rather than minting #team-3 on every re-tap.
    expect(state().joinPrivateChannel("#team", KEY_B, false)).toBe("#team-2");
    expect(state().channels.filter((c) => c.startsWith("#team"))).toHaveLength(
      2,
    );
  });

  it("keeps a suffixed label short enough to survive an invite link", () => {
    // 30 chars is the parser's ceiling; a name at the limit must still fit
    // once "-2" is appended, or the room could never be shared onwards.
    const long = "#" + "x".repeat(30);
    state().joinPrivateChannel(long, KEY_A, false);
    const landed = state().joinPrivateChannel(long, KEY_B, false);
    expect(landed.length - 1).toBeLessThanOrEqual(30);
    expect(landed.endsWith("-2")).toBe(true);
  });
});

// Persistence: each thread under its own key, written once per window. The
// window holds a plaintext snapshot armed to be written, so flush and drop are
// part of the feature, not extras.
describe("chat persistence window", () => {
  beforeEach(() => {
    jest.useFakeTimers();
    // Switching timer implementations orphans any handle armed under the old
    // one, and an orphaned handle would make the throttle believe a write is
    // already scheduled and silently drop every later one. Dropping the window
    // first is the same primitive the panic wipe uses, and it is what makes
    // these tests independent of whatever ran before them.
    dropPendingChatPersistence();
    useChatStore.getState().clearAll();
    jest.runOnlyPendingTimers();
  });
  afterEach(() => {
    dropPendingChatPersistence();
    jest.useRealTimers();
  });

  function file() {
    const { createMMKV } = require("react-native-mmkv") as {
      createMMKV: (o: { id: string }) => {
        getAllKeys(): string[];
        getString(k: string): string | undefined;
        set(k: string, v: string): void;
        remove(k: string): void;
      };
    };
    return createMMKV({ id: "chat-store" });
  }

  function readFile(): string {
    return file().getString("messages:#bluetooth") ?? "";
  }

  function say(text: string): void {
    useChatStore.getState().addMessage({
      id: `m-${text}`,
      channel: "#bluetooth",
      senderID: "aabbccdd00112233",
      senderNickname: "alice",
      text,
      timestampMs: Date.now(),
      isMine: false,
    });
  }

  test("a burst of messages produces one write, not one per message", () => {
    for (let i = 0; i < 20; i++) say(`msg-${String(i)}`);
    // Nothing on disk yet: the window is still open.
    expect(readFile()).not.toContain("msg-19");
    jest.advanceTimersByTime(500);
    // And when it closes, the LAST state lands: not the first, and not each
    // of the twenty in turn.
    expect(readFile()).toContain("msg-19");
    expect(readFile()).toContain("msg-0");
  });

  // The encode is the expensive half, and zustand hands the store over on
  // every set(), so a throttle that only delays the disk write saves nothing.
  test("a burst encodes the store once, when the window closes", () => {
    const encode = jest.spyOn(JSON, "stringify");
    const storeEncodes = (): number =>
      encode.mock.calls.filter(
        ([value]) =>
          typeof value === "object" && value !== null && "state" in value,
      ).length;
    try {
      for (let i = 0; i < 20; i++) say(`msg-${String(i)}`);
      expect(storeEncodes()).toBe(0);
      jest.advanceTimersByTime(500);
      expect(storeEncodes()).toBe(1);
    } finally {
      encode.mockRestore();
    }
  });

  test("flush forces the window shut, for backgrounding", () => {
    say("about to background");
    expect(readFile()).not.toContain("about to background");
    flushChatPersistence();
    expect(readFile()).toContain("about to background");
  });

  // The panic-wipe primitive. Without it a wipe can complete while a write
  // holding the wiped plaintext is still armed.
  test("drop throws the window away without writing it", () => {
    say("the meeting is at four");
    dropPendingChatPersistence();
    jest.advanceTimersByTime(5_000);
    expect(readFile()).not.toContain("the meeting is at four");
  });

  test("dropping once does not stop later writes from persisting", () => {
    say("discarded");
    dropPendingChatPersistence();
    say("kept");
    jest.advanceTimersByTime(500);
    expect(readFile()).toContain("kept");
  });

  test("a message rewrites its own thread and leaves the others alone", () => {
    say("first");
    useChatStore
      .getState()
      .addMessage(makeMessage({ id: "dm-1", channel: "dm:aabbccdd00112233" }));
    jest.advanceTimersByTime(500);
    const set = jest.spyOn(file(), "set");
    try {
      say("second");
      jest.advanceTimersByTime(500);
      expect(set.mock.calls.map(([key]) => key).sort()).toEqual([
        "airhop-chat",
        "messages:#bluetooth",
      ]);
    } finally {
      set.mockRestore();
    }
  });

  test("the state blob carries no messages", () => {
    say("kept apart");
    jest.advanceTimersByTime(500);
    expect(file().getString("airhop-chat")).not.toContain("kept apart");
  });

  test("clearing a thread removes its key", () => {
    say("gone soon");
    jest.advanceTimersByTime(500);
    useChatStore.getState().removeChannel("#bluetooth");
    jest.advanceTimersByTime(500);
    expect(file().getString("messages:#bluetooth")).toBeUndefined();
  });

  test("threads come back on rehydrate", async () => {
    say("survives a relaunch");
    jest.advanceTimersByTime(500);
    useChatStore.setState({ messages: {} });
    dropPendingChatPersistence();
    await useChatStore.persist.rehydrate();
    expect(state().messages["#bluetooth"]?.[0]?.text).toBe(
      "survives a relaunch",
    );
  });

  test("an unreadable thread costs only that thread", async () => {
    say("intact");
    jest.advanceTimersByTime(500);
    file().set("messages:#broken", "{not json");
    file().set("messages:#object", "{}");
    dropPendingChatPersistence();
    await useChatStore.persist.rehydrate();
    expect(state().messages["#bluetooth"]?.[0]?.text).toBe("intact");
    expect(state().messages["#broken"]).toBeUndefined();
    expect(file().getString("messages:#broken")).toBeUndefined();
    expect(file().getString("messages:#object")).toBeUndefined();
  });

  test("threads with no state beside them are discarded", async () => {
    say("orphaned");
    jest.advanceTimersByTime(500);
    file().remove("airhop-chat");
    dropPendingChatPersistence();
    await useChatStore.persist.rehydrate();
    expect(file().getAllKeys()).toEqual([]);
  });
});

// The store's whole unread rule is `!isMine && channel !== activeChannel`, so
// `activeChannel` means "the conversation the user is reading" and nothing else.
// app.tsx owns that distinction and clears it when the app leaves the
// foreground: a thread still on screen behind a locked phone is not being read.
//
// Getting this wrong is invisible in the store and loud to a user. The OS
// notification is gated on foreground alone, so it fires; if the store still
// counted the thread as active it would file the message as already read, and
// the user would tap the notification to find no unread badge and no app icon
// count. These pin both halves of the rule.
describe("unread while the app is away", () => {
  it("counts a message that arrives with no conversation being read", () => {
    const s = useChatStore.getState();
    s.addChannel("#a");
    s.setActiveChannel(""); // what app.tsx does on background
    s.addMessage(makeMessage({ channel: "#a", isMine: false, id: "m-away" }));
    expect(useChatStore.getState().unreadCounts["#a"]).toBe(1);
  });

  it("does not count one that arrives in the conversation on screen", () => {
    const s = useChatStore.getState();
    s.addChannel("#a");
    s.setActiveChannel("#a");
    s.addMessage(
      makeMessage({ channel: "#a", isMine: false, id: "m-reading" }),
    );
    expect(useChatStore.getState().unreadCounts["#a"] ?? 0).toBe(0);
  });

  it("never counts the user's own message", () => {
    const s = useChatStore.getState();
    s.addChannel("#a");
    s.setActiveChannel("");
    s.addMessage(makeMessage({ channel: "#a", isMine: true, id: "m-mine" }));
    expect(useChatStore.getState().unreadCounts["#a"] ?? 0).toBe(0);
  });

  // A reaction draws as a chip on the message it names, never as a row.
  it("never counts a reaction", () => {
    const s = useChatStore.getState();
    s.addChannel("#a");
    s.setActiveChannel("");
    s.addMessage(makeMessage({ channel: "#a", id: "m-text" }));
    s.addMessage(
      makeMessage({ channel: "#a", id: "m-react", text: "[react:m-text:👍]" }),
    );
    expect(useChatStore.getState().unreadCounts["#a"]).toBe(1);
  });

  it("clears the backlog when the conversation is opened again", () => {
    const s = useChatStore.getState();
    s.addChannel("#a");
    s.setActiveChannel("");
    s.addMessage(makeMessage({ channel: "#a", isMine: false, id: "m-1" }));
    s.addMessage(makeMessage({ channel: "#a", isMine: false, id: "m-2" }));
    expect(useChatStore.getState().unreadCounts["#a"]).toBe(2);

    // Returning to the foreground on that thread is the same act as opening it.
    s.setActiveChannel("#a");
    s.markChannelRead("#a");
    expect(useChatStore.getState().unreadCounts["#a"]).toBe(0);
  });
});

// Merging two threads for the same person.
//
// A DM is reachable under two keys: `dm:nostr_<pubkey>` before the sender is
// identified, and `dm:<peerID>` after their announce. onAnnounce folds the
// first into the second, and it fires when they walk into Bluetooth range,
// which can be while the user is reading the thread being folded. So the merge
// moves the pointers with the messages: the open thread, activeChannel,
// lastThread and the bell rows all name the surviving channel.
describe("mergeChannel and what points at the thread", () => {
  const NOSTR = `dm:nostr_${"ab".repeat(32)}`;
  const MESH = "dm:aabbccdd00112233";

  function inbound(id: string, channel: string, at: number): ChatMessage {
    return {
      id,
      channel,
      senderID: "aabbccdd00112233",
      senderNickname: "sam",
      text: id,
      timestampMs: at,
      isMine: false,
    };
  }

  beforeEach(() => {
    useActivityStore.getState().clearAll();
  });

  it("moves the open thread with it", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel(NOSTR);
    s.setLastThread(NOSTR);
    s.mergeChannel(NOSTR, MESH);

    const st = useChatStore.getState();
    expect(st.activeChannel).toBe(MESH);
    expect(st.lastThread).toBe(MESH);
    expect(st.resolveChannel(NOSTR)).toBe(MESH);
  });

  // The open thread remounts under the new key, so the text must go with it.
  it("keeps what was being typed in the open thread", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.setActiveChannel(NOSTR);
    saveDraft(NOSTR, "see you at");
    s.mergeChannel(NOSTR, MESH);
    expect(loadDraft(MESH)).toBe("see you at");
    expect(loadDraft(NOSTR)).toBe("");
  });

  // The unread count must not climb in a conversation being read.
  it("does not make the thread you are reading unread", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel(NOSTR);
    s.markChannelRead(NOSTR);
    s.mergeChannel(NOSTR, MESH);
    // Their next message arrives over the mesh, under the peer-ID key.
    useChatStore.getState().addMessage(inbound("m1", MESH, 2));

    expect(useChatStore.getState().unreadCounts[MESH] ?? 0).toBe(0);
  });

  it("still counts unread when you are reading something else", () => {
    const s = useChatStore.getState();
    s.addChannel(NOSTR);
    s.addMessage(inbound("m0", NOSTR, 1));
    s.setActiveChannel("#bluetooth");
    s.mergeChannel(NOSTR, MESH);

    expect(useChatStore.getState().unreadCounts[MESH]).toBe(1);
  });

  it("re-points a bell row at the surviving thread", () => {
    useActivityStore.getState().record({
      id: "m0",
      channel: NOSTR,
      isDM: true,
      senderID: "x",
      senderNickname: "sam",
      preview: "hey",
      timestampMs: 1,
    });
    useChatStore.getState().mergeChannel(NOSTR, MESH);
    expect(useActivityStore.getState().entries[0].channel).toBe(MESH);
  });

  // Identity for anything never merged, so the same call is safe on every
  // ordinary DM.
  it("leaves an unmerged conversation exactly where it is", () => {
    expect(useChatStore.getState().resolveChannel(NOSTR)).toBe(NOSTR);
  });

  // Two merges in a row must not leave an alias pointing at another alias.
  it("collapses a chained merge to one hop", () => {
    const s = useChatStore.getState();
    s.mergeChannel(NOSTR, MESH);
    s.mergeChannel(MESH, "dm:1122334455667788");
    const st = useChatStore.getState();
    expect(st.resolveChannel(NOSTR)).toBe("dm:1122334455667788");
    expect(st.resolveChannel(MESH)).toBe("dm:1122334455667788");
  });
});

// Reading a conversation is seeing its notifications, so one fact does not
// carry two numbers that disagree.
describe("markChannelRead", () => {
  beforeEach(() => {
    useActivityStore.getState().clearAll();
  });

  it("clears the unread count and the bell rows together", () => {
    useActivityStore.getState().record({
      id: "m1",
      channel: "#bluetooth",
      isDM: false,
      senderID: "x",
      senderNickname: "sam",
      preview: "hey",
      timestampMs: 1,
    });
    useChatStore.getState().addMessage({
      id: "m1",
      channel: "#bluetooth",
      senderID: "x",
      senderNickname: "sam",
      text: "hey",
      timestampMs: 1,
      isMine: false,
    });
    expect(useChatStore.getState().unreadCounts["#bluetooth"]).toBe(1);
    expect(useActivityStore.getState().unseenCount()).toBe(1);

    useChatStore.getState().markChannelRead("#bluetooth");

    expect(useChatStore.getState().unreadCounts["#bluetooth"]).toBe(0);
    expect(useActivityStore.getState().unseenCount()).toBe(0);
  });

  it("leaves a read thread's state untouched", () => {
    useChatStore.getState().addChannel("#quiet");
    const before = useChatStore.getState();
    useChatStore.getState().markChannelRead("#quiet");
    expect(useChatStore.getState()).toBe(before);
  });

  it("leaves another conversation's rows alone", () => {
    useActivityStore.getState().record({
      id: "m2",
      channel: "#block",
      isDM: false,
      senderID: "x",
      senderNickname: "sam",
      preview: "hey",
      timestampMs: 1,
    });
    useChatStore.getState().markChannelRead("#bluetooth");
    expect(useActivityStore.getState().unseenCount()).toBe(1);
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

// The unread count must keep climbing in a full thread: only a trimmed message
// that was itself still unread may take one off.
describe("unread count at the per-thread cap", () => {
  function fill(count: number, from: number, isMine = false): void {
    for (let i = 0; i < count; i++) {
      state().addMessage(
        makeMessage({
          id: `m${String(from + i)}`,
          timestampMs: from + i,
          isMine,
        }),
      );
    }
  }

  it("counts a new message in a full thread that was read", () => {
    fill(MAX_PUBLIC_THREAD_MESSAGES, 0);
    state().markChannelRead("#test");
    fill(3, 1000);
    expect(state().messages["#test"]).toHaveLength(MAX_PUBLIC_THREAD_MESSAGES);
    expect(state().unreadCounts["#test"]).toBe(3);
  });

  it("keeps climbing rather than plateauing", () => {
    fill(MAX_PUBLIC_THREAD_MESSAGES, 0);
    state().markChannelRead("#test");
    fill(5, 1000);
    fill(5, 2000);
    expect(state().unreadCounts["#test"]).toBe(10);
  });

  it("stays at the cap when every message kept is unread", () => {
    fill(MAX_PUBLIC_THREAD_MESSAGES + 5, 0);
    expect(state().unreadCounts["#test"]).toBe(MAX_PUBLIC_THREAD_MESSAGES);
  });

  it("does not count trimmed messages of my own", () => {
    fill(MAX_PUBLIC_THREAD_MESSAGES, 0, true);
    fill(2, 1000);
    expect(state().unreadCounts["#test"]).toBe(2);
  });
});

describe("per-thread cap by kind of chat", () => {
  function fill(channel: string, count: number): void {
    for (let i = 0; i < count; i++) {
      state().addMessage(
        makeMessage({ id: `${channel}-${String(i)}`, channel, timestampMs: i }),
      );
    }
  }

  it.each([
    ["a public room", "#city", MAX_PUBLIC_THREAD_MESSAGES],
    ["a DM", "dm:aabbccdd00112233", MAX_PRIVATE_THREAD_MESSAGES],
    ["a group", "group:abc", MAX_PRIVATE_THREAD_MESSAGES],
  ])("%s keeps its newest %i", (_label, channel, cap) => {
    fill(channel, cap + 3);
    const kept = state().messages[channel];
    expect(kept).toHaveLength(cap);
    expect(kept[0].id).toBe(`${channel}-3`);
  });

  it("a channel sealed with a key keeps a private chat's history", () => {
    const room = state().joinPrivateChannel("#team", "a2V5", false);
    fill(room, MAX_PUBLIC_THREAD_MESSAGES + 1);
    expect(state().messages[room]).toHaveLength(MAX_PUBLIC_THREAD_MESSAGES + 1);
  });

  it("a merge trims the folded thread to the cap and says what left", () => {
    const from = "dm:nostr_ab";
    const to = "dm:aabbccdd00112233";
    fill(from, MAX_PRIVATE_THREAD_MESSAGES);
    fill(to, 2);
    const removed: string[] = [];
    const unsubscribe = subscribeRemovedMessages((rows) => {
      removed.push(...rows.map((m) => m.id));
    });
    try {
      state().mergeChannel(from, to);
    } finally {
      unsubscribe();
    }
    expect(state().messages[to]).toHaveLength(MAX_PRIVATE_THREAD_MESSAGES);
    expect(removed).toHaveLength(2);
    expect(state().unreadCounts[to]).toBe(MAX_PRIVATE_THREAD_MESSAGES);
  });
});

// Settings are choices about the person, not the transport, so folding their
// Nostr thread into the mesh one keeps them.
describe("mergeChannel carries per-thread settings", () => {
  const NOSTR = "dm:nostr_" + "ab".repeat(32);
  const MESH = "dm:aabbccdd00112233";

  it("keeps a mute and a pin from the absorbed thread", () => {
    state().addChannel(NOSTR);
    state().toggleMuteChannel(NOSTR);
    state().togglePinChannel(NOSTR);
    state().mergeChannel(NOSTR, MESH);
    expect(state().mutedChannels).toContain(MESH);
    expect(state().mutedChannels).not.toContain(NOSTR);
    expect(state().pinnedChannels).toEqual([MESH]);
  });

  it("does not duplicate a setting both threads had", () => {
    state().toggleMuteChannel(NOSTR);
    state().toggleMuteChannel(MESH);
    state().mergeChannel(NOSTR, MESH);
    expect(state().mutedChannels.filter((c) => c === MESH)).toHaveLength(1);
  });

  it("keeps the later clear, so the absorbed thread's replays stay gone", () => {
    useChatStore.setState({ clearedAt: { [NOSTR]: 2000, [MESH]: 1000 } });
    state().mergeChannel(NOSTR, MESH);
    expect(state().clearedAt[MESH]).toBe(2000);

    useChatStore.setState({ clearedAt: { [NOSTR]: 500, [MESH]: 1000 } });
    state().mergeChannel(NOSTR, MESH);
    expect(state().clearedAt[MESH]).toBe(1000);
  });
});

// The exchange only counts when both cards have crossed.
//
// Merging is what moves replies off the pseudonymous per-cell rail onto the
// durable one, and the durable inbox files a message by the Nostr key it came
// from. Until the other side holds our card they cannot know that key is us, so
// crossing over early lands our messages in a second, unattributed thread on
// their side: the exact split this feature exists to heal.
//
// Both halves are recorded here, and the merge decision reads them from here.
describe("the contact-card exchange state", () => {
  const PEER_CELL_KEY = "dd".repeat(32);
  const THEIR_PEER_ID = "1122334455667788";

  it("records each half independently", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
    });

    chat.noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    // Merged, not replaced: recording one half must never forget the other,
    // whichever order they arrive in.
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
      theirPeerID: THEIR_PEER_ID,
    });
  });

  it("records the halves the other way round just as well", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    expect(useChatStore.getState().geoCardExchange[PEER_CELL_KEY]).toEqual({
      sentMine: true,
      theirPeerID: THEIR_PEER_ID,
    });
  });

  // Completing the exchange takes the bookkeeping AND the cell with it: once the
  // conversation is durable, where we happened to meet is a location breadcrumb
  // with nothing left to do.
  it("drops the cell binding along with the bookkeeping when it completes", () => {
    const chat = useChatStore.getState();
    chat.setGeoDmCell(PEER_CELL_KEY, "u4pruy");
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });

    chat.clearGeoCardExchange(PEER_CELL_KEY);

    const after = useChatStore.getState();
    expect(after.geoCardExchange[PEER_CELL_KEY]).toBeUndefined();
    expect(after.geoDmCells[PEER_CELL_KEY]).toBeUndefined();
  });

  // A half-finished exchange is exactly the state that must not survive a
  // delete, since the conversation it belongs to is gone.
  it("is dropped when the conversation is deleted", () => {
    const chat = useChatStore.getState();
    chat.noteGeoCardExchange(PEER_CELL_KEY, { sentMine: true });
    chat.removeChannel(`dm:nostr_${PEER_CELL_KEY}`);
    expect(
      useChatStore.getState().geoCardExchange[PEER_CELL_KEY],
    ).toBeUndefined();
  });

  it("is destroyed with everything else on a wipe", () => {
    useChatStore
      .getState()
      .noteGeoCardExchange(PEER_CELL_KEY, { theirPeerID: THEIR_PEER_ID });
    useChatStore.getState().clearAll();
    expect(
      useChatStore.getState().geoCardExchange[PEER_CELL_KEY],
    ).toBeUndefined();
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

// Leaving or clearing removes a conversation's history from this phone, and
// the bell's previews are a copy of it.
describe("activity entries of a cleared or left conversation", () => {
  beforeEach(() => useActivityStore.getState().clearAll());

  function log(id: string, channel: string): void {
    useActivityStore.getState().record({
      id,
      channel,
      isDM: false,
      senderID: "aabbccdd00112233",
      senderNickname: "alice",
      preview: "words",
      timestampMs: 1,
    });
  }

  it.each(["removeChannel", "clearChannelMessages"] as const)(
    "go with %s, and other conversations' stay",
    (action) => {
      log("a", "#test");
      log("b", "#other");
      state()[action]("#test");
      expect(useActivityStore.getState().entries.map((e) => e.id)).toEqual([
        "b",
      ]);
    },
  );
});

describe("removeExpired", () => {
  const NOW = 1_800_000_000_000;
  const DAY = 24 * 60 * 60 * 1000;

  it("removes rows past the window, everywhere, and returns them", () => {
    state().addMessage(makeMessage({ id: "old", receivedAtMs: NOW - 2 * DAY }));
    state().addMessage(
      makeMessage({ id: "new", receivedAtMs: NOW - 1000, timestampMs: 2 }),
    );
    state().addMessage(
      // A private message goes by its own timer, from when it was read.
      makeMessage({
        id: "dm",
        channel: "dm:x",
        receivedAtMs: NOW - 3 * DAY,
        disappearAfterMs: DAY,
        seenAtMs: NOW - 2 * DAY,
      }),
    );
    const gone = state().removeExpired(NOW, DAY);
    expect(gone.map((m) => m.id).sort()).toEqual(["dm", "old"]);
    expect(state().messages["#test"].map((m) => m.id)).toEqual(["new"]);
    expect(state().messages["dm:x"]).toEqual([]);
  });

  it("brings the unread count down to what is left", () => {
    for (const [id, at] of [
      ["a", NOW - 3 * DAY],
      ["b", NOW - 2 * DAY],
      ["c", NOW],
    ] as const) {
      state().addMessage(
        makeMessage({ id, receivedAtMs: at, timestampMs: at }),
      );
    }
    expect(state().unreadCounts["#test"]).toBe(3);
    state().removeExpired(NOW, DAY);
    expect(state().unreadCounts["#test"]).toBe(1);
  });

  it("changes nothing with the setting off", () => {
    state().addMessage(makeMessage({ receivedAtMs: 0 }));
    const before = state().messages;
    expect(state().removeExpired(NOW, 0)).toEqual([]);
    expect(state().messages).toBe(before);
  });

  // A sender whose DELIVERED was lost resends the same ID for the outbox week.
  // Dedup by "still in the thread" would take it as new.
  it("refuses a resend of a DM it removed, without telling anyone", () => {
    const heard: string[] = [];
    const unsubscribe = subscribeInboundMessages((m) => heard.push(m.id));
    try {
      const dm = makeMessage({
        id: "dm-gone",
        channel: "dm:x",
        receivedAtMs: NOW - 2 * DAY,
        disappearAfterMs: DAY,
        seenAtMs: NOW - 2 * DAY,
      });
      state().addMessage(dm);
      heard.length = 0;
      state().removeExpired(NOW, DAY);

      expect(state().addMessage({ ...dm, receivedAtMs: undefined })).toBe(
        false,
      );
      expect(state().messages["dm:x"]).toEqual([]);
      expect(state().unreadCounts["dm:x"] ?? 0).toBe(0);
      expect(heard).toEqual([]);
    } finally {
      unsubscribe();
    }
  });

  it("keeps no record of a channel message, which no outbox resends", () => {
    const room = makeMessage({ id: "room-gone", receivedAtMs: NOW - 2 * DAY });
    state().addMessage(room);
    state().removeExpired(NOW, DAY);
    expect(state().addMessage({ ...room, receivedAtMs: undefined })).toBe(true);
  });
});

describe("a private chat's disappearing timer", () => {
  const DAY = 24 * 60 * 60 * 1000;

  it("stamps each message with the chat's timer, and keeps one it carried", () => {
    state().setDmTimer("dm:x", { ms: DAY, setAtMs: 5, setBy: "aa" });
    state().addMessage(makeMessage({ id: "a", channel: "dm:x" }));
    state().addMessage(
      makeMessage({ id: "b", channel: "dm:x", disappearAfterMs: 7 * DAY }),
    );
    const rows = state().messages["dm:x"];
    expect(rows.map((m) => m.disappearAfterMs)).toEqual([DAY, 7 * DAY]);
  });

  // A pin or a payment row must not outlive the words around it.
  it("gives a row written into the chat its timer, and settles nothing on it", () => {
    state().setDmTimer("dm:s", { ms: DAY, setAtMs: 5, setBy: "aa" });
    state().addMessage(
      makeMessage({
        id: "pin",
        channel: "dm:s",
        systemKey: "chat.location.received_summary",
        senderID: "ffffffffffffffff",
      }),
    );
    expect(state().messages["dm:s"][0].disappearAfterMs).toBe(DAY);
    expect(state().dmTimers["dm:s"]).toEqual({
      ms: DAY,
      setAtMs: 5,
      setBy: "aa",
    });
  });

  // Signal keeps it too: a chat started again picks up the timer both phones
  // agreed on, rather than one phone falling back to its default.
  it("keeps the timer when the chat is deleted", () => {
    state().setDmTimer("dm:r", { ms: 7 * DAY, setAtMs: 5, setBy: "bb" });
    state().addMessage(makeMessage({ id: "a", channel: "dm:r" }));
    state().removeChannel("dm:r");
    expect(state().dmTimers["dm:r"]?.ms).toBe(7 * DAY);
  });

  it("starts a chat on the default, as its first row's sender's", () => {
    state().addMessage(makeMessage({ id: "a", channel: "dm:y" }));
    expect(state().dmTimers["dm:y"]).toEqual({
      ms: 0,
      setAtMs: 0,
      setBy: "aabbccdd00112233",
    });
  });

  // Two phones that started on different defaults: each one's first message
  // carries its own, and both keep the higher peer ID's.
  it("settles two defaults on the higher peer ID's", () => {
    const mine = { isMine: true, senderID: "11aa000000000000" };
    state().addMessage(
      makeMessage({ id: "a", channel: "dm:v", disappearAfterMs: DAY, ...mine }),
    );
    state().addMessage(
      makeMessage({
        id: "b",
        channel: "dm:v",
        disappearAfterMs: 7 * DAY,
        senderID: "ffbb000000000000",
      }),
    );
    expect(state().dmTimers["dm:v"]?.ms).toBe(7 * DAY);
    state().addMessage(
      makeMessage({
        id: "c",
        channel: "dm:v",
        disappearAfterMs: DAY,
        senderID: "0000000000000001",
      }),
    );
    expect(state().dmTimers["dm:v"]?.ms).toBe(7 * DAY);
  });

  it("never lets a message outrank a timer someone set", () => {
    state().setDmTimer("dm:u", { ms: DAY, setAtMs: 5, setBy: "00" });
    state().addMessage(
      makeMessage({
        id: "a",
        channel: "dm:u",
        disappearAfterMs: 30 * DAY,
        senderID: "ffffffffffffff00",
      }),
    );
    expect(state().dmTimers["dm:u"]?.ms).toBe(DAY);
  });

  // A location chat has no picker: it follows the default, like a room.
  it("keeps no timer for a Nostr-only chat", () => {
    state().addMessage(
      makeMessage({ id: "a", channel: "dm:nostr_abcd", disappearAfterMs: DAY }),
    );
    expect(state().dmTimers["dm:nostr_abcd"]).toBeUndefined();
  });

  // So the two phones' headers agree when an Airhop peer starts the chat.
  it("starts a chat on the timer its first message came with", () => {
    state().addMessage(
      makeMessage({ id: "a", channel: "dm:w", disappearAfterMs: 7 * DAY }),
    );
    state().addMessage(makeMessage({ id: "b", channel: "dm:w" }));
    expect(state().dmTimers["dm:w"]?.ms).toBe(7 * DAY);
    expect(state().messages["dm:w"].map((m) => m.disappearAfterMs)).toEqual([
      7 * DAY,
      7 * DAY,
    ]);
  });

  it("starts a received message's countdown only once it is on screen", () => {
    state().addMessage(makeMessage({ id: "a", channel: "dm:z" }));
    state().addMessage(
      makeMessage({ id: "b", channel: "dm:z", isMine: true, timestampMs: 2 }),
    );
    state().markSeen("dm:z", 1234);
    const seenAt = (id: string): number | undefined =>
      state().messages["dm:z"].find((m) => m.id === id)?.seenAtMs;
    expect([seenAt("a"), seenAt("b")]).toEqual([1234, undefined]);
    state().markSeen("dm:z", 9999);
    expect(seenAt("a")).toBe(1234);
  });

  it("takes the later change, and between two at once the higher peer ID", () => {
    const at = (setAtMs: number, setBy: string): DmChatTimer => ({
      ms: DAY,
      setAtMs,
      setBy,
    });
    expect(isLaterTimerChange(at(2, "aa"), at(1, "bb"))).toBe(true);
    expect(isLaterTimerChange(at(1, "bb"), at(2, "aa"))).toBe(false);
    expect(isLaterTimerChange(at(1, "bb"), at(1, "aa"))).toBe(true);
    expect(isLaterTimerChange(at(1, "aa"), at(1, "bb"))).toBe(false);
  });
});
