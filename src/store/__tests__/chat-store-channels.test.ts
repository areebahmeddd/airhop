// The chat store's channel membership: joining a private channel and its key
// clashes, pinning, muting, and leaving.
//
// Uses the in-memory MMKV mock: no native module required.

import { useActivityStore } from "../activity-store";
import { useChatStore } from "../chat-store";
import { useOutboxStore } from "../outbox-store";
import { makeMessage, state } from "./chat-store-test-helpers";

beforeEach(() => {
  useChatStore.getState().clearAll();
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

describe("unsent messages", () => {
  function queue(id: string, channel: string, text = "hello"): void {
    useOutboxStore.getState().enqueue({
      id,
      recipientPeerID: "aabbccdd00112233",
      channel,
      text,
      createdAtMs: 1_700_000_000_000,
    });
    state().addMessage(makeMessage({ id, channel, text, isMine: true }));
  }

  beforeEach(() => {
    useOutboxStore.getState().clearAll();
  });

  it.each([
    ["clearing", (c: string) => state().clearChannelMessages(c)],
    ["leaving", (c: string) => state().removeChannel(c)],
  ])("go with the conversation on %s it", (_, end) => {
    queue("gone", "dm:aabbccdd00112233");
    // Money the wallet's Pending still tracks, reclaimed only from there.
    queue("token", "dm:aabbccdd00112233", `cashuB${"a".repeat(60)}`);
    queue("kept", "dm:1122334455667788");
    end("dm:aabbccdd00112233");
    expect(useOutboxStore.getState().pending.map((p) => p.id)).toEqual([
      "token",
      "kept",
    ]);
  });
});
