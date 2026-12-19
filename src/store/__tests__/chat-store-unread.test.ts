// The chat store's unread counts: what counts as being read, marking a thread
// read, and a full thread.
//
// Uses the in-memory MMKV mock: no native module required.

import { useActivityStore } from "../activity-store";
import { MAX_PUBLIC_THREAD_MESSAGES, useChatStore } from "../chat-store";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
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
    useChatStore.getState().addMessage(
      makeMessage({
        id: "m1",
        channel: "#bluetooth",
        senderID: "x",
        senderNickname: "sam",
        text: "hey",
        timestampMs: 1,
      }),
    );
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
