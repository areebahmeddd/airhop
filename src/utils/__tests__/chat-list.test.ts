// Every conversation belongs to one Chats list, and each list pins its own
// three.

import { chatListOf, hasPinRoom } from "../chat-list";

describe("chatListOf", () => {
  it("lists people and groups under Direct", () => {
    expect(chatListOf("dm:aabbccdd00112233")).toBe("dms");
    expect(chatListOf("dm:nostr_" + "ab".repeat(32))).toBe("dms");
    expect(chatListOf("group:00ff")).toBe("dms");
  });

  it("lists rooms under Channels", () => {
    expect(chatListOf("#bluetooth")).toBe("channels");
    expect(chatListOf("#hikers")).toBe("channels");
    expect(chatListOf("geohash:u4pruyd")).toBe("channels");
  });
});

describe("hasPinRoom", () => {
  it("allows three pins in a list", () => {
    expect(hasPinRoom("dm:c", ["dm:a", "group:b"])).toBe(true);
    expect(hasPinRoom("dm:d", ["dm:a", "group:b", "dm:c"])).toBe(false);
  });

  it("counts each list on its own", () => {
    const direct = ["dm:a", "group:b", "dm:c"];
    expect(hasPinRoom("#hikers", direct)).toBe(true);
    expect(hasPinRoom("group:d", ["#a", "#b", "#c"])).toBe(true);
  });
});
