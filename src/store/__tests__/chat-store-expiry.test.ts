// The chat store's disappearing messages: removing expired rows, and a private
// chat's timer.
//
// Uses the in-memory MMKV mock: no native module required.

import {
  isLaterTimerChange,
  subscribeInboundMessages,
  useChatStore,
  type DmChatTimer,
} from "../chat-store";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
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
