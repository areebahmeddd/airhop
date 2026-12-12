// The chat store's persistence window, and the per-thread cap on what it keeps.
//
// Uses the in-memory MMKV mock: no native module required.

import {
  dropPendingChatPersistence,
  flushChatPersistence,
  MAX_PRIVATE_THREAD_MESSAGES,
  MAX_PUBLIC_THREAD_MESSAGES,
  subscribeRemovedMessages,
  useChatStore,
} from "../chat-store";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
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
