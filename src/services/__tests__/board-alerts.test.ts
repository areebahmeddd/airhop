// The urgent line is the one place a board post reaches the chat itself, so
// what gets written, how many times, and for which post is pinned here.

import { useChatStore } from "@store/chat-store";
import { noteUrgentNotice, resetBoardAlerts } from "../board-alerts";

beforeEach(() => {
  jest.useFakeTimers();
  useChatStore.getState().clearAll();
  useChatStore.getState().addChannel("#geo:u4pr");
  resetBoardAlerts();
});

afterEach(() => {
  jest.useRealTimers();
});

function notice(noticeKey: string, channel = "#bluetooth") {
  return {
    noticeKey,
    channel,
    authorNickname: "alice",
    content: "water at gate 3",
  };
}

function lines(channel: string) {
  return useChatStore.getState().messages[channel] ?? [];
}

describe("noteUrgentNotice", () => {
  it("writes one system line per notice after the collapse delay", () => {
    noteUrgentNotice(notice("p1"));
    expect(lines("#bluetooth")).toHaveLength(0);
    jest.runAllTimers();
    const [row] = lines("#bluetooth");
    expect(row.isSystem).toBe(true);
    expect(row.isMine).toBe(false);
    expect(row.systemKey).toBe("chat.board.urgent_one");
    expect(row.systemVars).toEqual({
      author: "alice",
      content: "water at gate 3",
    });
  });

  it("collapses a burst into a single counted line per channel", () => {
    noteUrgentNotice(notice("p1"));
    noteUrgentNotice(notice("p2"));
    noteUrgentNotice(notice("p3", "#geo:u4pr"));
    jest.runAllTimers();
    expect(lines("#bluetooth")).toHaveLength(1);
    expect(lines("#bluetooth")[0].systemKey).toBe("chat.board.urgent_many");
    expect(lines("#bluetooth")[0].systemVars).toEqual({ count: 2 });
    expect(lines("#geo:u4pr")).toHaveLength(1);
    expect(lines("#geo:u4pr")[0].systemKey).toBe("chat.board.urgent_one");
  });

  // A relay resubscribe replays recent notes, still inside the recency gate.
  it("ignores a post it has already seen, in the same burst or a later one", () => {
    noteUrgentNotice(notice("p1"));
    noteUrgentNotice(notice("p1"));
    jest.runAllTimers();
    expect(lines("#bluetooth")).toHaveLength(1);
    expect(lines("#bluetooth")[0].systemKey).toBe("chat.board.urgent_one");

    // Beside a new post, so a replay that got through would make it two.
    noteUrgentNotice(notice("p1"));
    noteUrgentNotice(notice("p2"));
    jest.runAllTimers();
    expect(lines("#bluetooth").map((l) => l.systemKey)).toEqual([
      "chat.board.urgent_one",
      "chat.board.urgent_one",
    ]);
  });

  // The seen set holds relay and mesh data, so it is bounded rather than
  // growing until restart under a flood of valid urgent posts.
  it("forgets the oldest post past 2,000 and still dedups the newest", () => {
    for (let i = 0; i <= 2_000; i++) noteUrgentNotice(notice(`p${i}`));
    jest.runAllTimers();
    expect(lines("#bluetooth")).toHaveLength(1);

    noteUrgentNotice(notice("p2000"));
    jest.runAllTimers();
    expect(lines("#bluetooth")).toHaveLength(1);

    noteUrgentNotice(notice("p0"));
    jest.runAllTimers();
    expect(lines("#bluetooth")).toHaveLength(2);
  });

  it("writes nothing for a channel that is not joined", () => {
    noteUrgentNotice(notice("p1", "#geo:zzzz"));
    jest.runAllTimers();
    expect(lines("#geo:zzzz")).toHaveLength(0);
  });

  it("clips a long body and flattens its whitespace", () => {
    noteUrgentNotice({
      ...notice("p1"),
      content: "line one\n\n" + "x".repeat(200),
    });
    jest.runAllTimers();
    const text = lines("#bluetooth")[0].systemVars?.content as string;
    expect(text.startsWith("line one x")).toBe(true);
    expect(text.endsWith("…")).toBe(true);
    expect(Array.from(text)).toHaveLength(121);
  });

  // Clipping at a raw index splits a conjunct or an emoji sequence, and the
  // ellipsis then sits on a dotted circle or half a family.
  it("clips between characters, never inside one", () => {
    const conjunct = "\u0915\u094D\u0937"; // क्ष
    noteUrgentNotice({
      ...notice("p1"),
      content: "x".repeat(118) + conjunct + "y",
    });
    jest.runAllTimers();
    const text = lines("#bluetooth")[0].systemVars?.content as string;
    // The 120th code point is the virama, so the cut ends on it. With nothing
    // after it to join, it is backed off and the bare consonant stays.
    expect(text).toBe("x".repeat(118) + "\u0915…");
  });

  // "Someone" stored in the row would stay in the language of the day it
  // arrived, so the author-less notice has its own sentence instead.
  it("uses the author-less sentence when the author has no nickname", () => {
    noteUrgentNotice({ ...notice("p1"), authorNickname: "" });
    jest.runAllTimers();
    const [row] = lines("#bluetooth");
    expect(row.systemKey).toBe("chat.board.urgent_one_anon");
    expect(row.systemVars).toEqual({ content: "water at gate 3" });
  });
});
