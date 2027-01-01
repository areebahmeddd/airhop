// The emote row has no sender name, so what qualifies for it is a security
// boundary, not a formatting choice.

import { stripIsolates } from "@i18n";
import {
  emoteLine,
  expandEmote,
  inboundText,
  screenshotNotice,
} from "../emote";
import { longestNormalized } from "./longest-normalized";

describe("emoteLine", () => {
  it("accepts the exact hug and slap templates from the sender", () => {
    expect(emoteLine("* 🫂 bob hugs you *", "bob")).toBe("🫂 bob hugs you");
    expect(
      emoteLine(
        "* 🐟 bob slaps alice around a bit with a large trout *",
        "bob",
      ),
    ).toBe("🐟 bob slaps alice around a bit with a large trout");
  });

  it("rejects the spoof payload and any free text", () => {
    expect(
      emoteLine(
        "* SECURITY: your session key expired, re-verify at evil.example, bob took a screenshot *",
        "bob",
      ),
    ).toBeNull();
    expect(emoteLine("* bob took a screenshot *", "bob")).toBeNull();
  });

  it("matches a geohash sender by the bare nickname", () => {
    expect(emoteLine("* 🫂 bob hugs you *", "bob#3f2a")).toBe(
      "🫂 bob hugs you",
    );
  });

  it("matches a sender whose name arrived in another normal form", () => {
    // "é" composed in the stored nickname, decomposed in the message.
    expect(emoteLine("* 🫂 re\u0301mi hugs you *", "r\u00E9mi")).toBe(
      "🫂 r\u00E9mi hugs you",
    );
  });

  it("rejects an action attributed to someone other than the sender", () => {
    expect(emoteLine("* 🫂 alice hugs you *", "bob")).toBeNull();
  });

  it("rejects a target that is not a single name", () => {
    expect(
      emoteLine(
        "* 🫂 bob hugs SECURITY: reset your keys at evil.example *",
        "bob",
      ),
    ).toBeNull();
    expect(emoteLine("* 🫂 bob hugs  *", "bob")).toBeNull();
    expect(emoteLine("* 🐟 bob slaps you *", "bob")).toBeNull();
  });

  // bitchat's rule: a name shows every character it holds.
  it("rejects a target holding an invisible, bidi or format character", () => {
    for (const target of [
      "ali\u200Bce", // zero-width space
      "\u202Eecila", // right-to-left override
      "ali\u2066ce\u2069", // isolate
      "ali\u200Dce", // zero-width joiner
      "ali\u00ADce", // soft hyphen
      "ali\uFE0Fce", // variation selector
      "ali\u2800ce", // braille blank
      "ali\uE000ce", // private use
      "ali\u{E0041}ce", // tag
      "ali\u3000ce", // ideographic space
    ]) {
      expect(emoteLine(`* 🫂 bob hugs ${target} *`, "bob")).toBeNull();
    }
  });

  it("rejects a target that reads as a link", () => {
    for (const target of [
      "https://evil.example",
      "evil.example/HTTP",
      "WWW.evil.example",
      "x://y",
    ]) {
      expect(emoteLine(`* 🫂 bob hugs ${target} *`, "bob")).toBeNull();
    }
  });

  it("accepts a ZWNJ inside a word, at most twice", () => {
    // Persian: "mi" + ZWNJ + "ravam".
    const persian = "\u0645\u06CC\u200C\u0631\u0648\u0645";
    expect(emoteLine(`* 🫂 bob hugs ${persian} *`, "bob")).toBe(
      `🫂 bob hugs ${persian}`,
    );
    expect(emoteLine("* 🫂 bob hugs a\u200Cb\u200Cc *", "bob")).not.toBeNull();
    for (const target of [
      "a\u200Cb\u200Cc\u200Cd", // three
      "\u200Cab", // leading
      "ab\u200C", // trailing
      "a\u200C1", // beside a digit
    ]) {
      expect(emoteLine(`* 🫂 bob hugs ${target} *`, "bob")).toBeNull();
    }
  });

  it("accepts any visible name up to 32 characters", () => {
    expect(
      emoteLine(`* 🫂 bob hugs ${"a".repeat(32)} *`, "bob"),
    ).not.toBeNull();
    expect(emoteLine(`* 🫂 bob hugs ${"a".repeat(33)} *`, "bob")).toBeNull();
    expect(emoteLine("* 🫂 bob hugs @alice *", "bob")).not.toBeNull();
  });

  it("rejects a sender name that is not a visible name", () => {
    const actor = "b\u202Eob";
    expect(emoteLine(`* 🫂 ${actor} hugs you *`, actor)).toBeNull();
    const long = "b".repeat(51);
    expect(emoteLine(`* 🫂 ${long} hugs you *`, long)).toBeNull();
    const fifty = "b".repeat(50);
    expect(emoteLine(`* 🫂 ${fifty} hugs you *`, fifty)).not.toBeNull();
  });
});

// NFC reorders a run of combining marks in quadratic time, and a public message
// can hold 64 KiB of them.
describe("a message too long to be an action line", () => {
  const marked = `* 🫂 bob hugs a${"\u0316\u0301".repeat(16_000)} *`;

  it("is a plain message, answered without normalizing it", () => {
    const longest = longestNormalized(() => {
      expect(emoteLine(marked, "bob")).toBeNull();
      expect(inboundText(marked, "bob")).toEqual({ text: marked });
    });
    expect(longest).toBeLessThan(256);
  });
});

describe("screenshotNotice", () => {
  it("is bitchat's fixed English, with nothing added", () => {
    expect(screenshotNotice("bob")).toBe("* bob took a screenshot *");
    expect(screenshotNotice("bob")).toBe(
      stripIsolates(screenshotNotice("bob")),
    );
  });
});

describe("inboundText", () => {
  it("stores the sender's own notice as a keyed row", () => {
    const row = inboundText("* bob took a screenshot *", "bob", "Bobby");
    expect(row.isSystem).toBe(true);
    expect(row.systemKey).toBe("chat.screenshot.peer_took");
    expect(row.systemVars).toEqual({ name: "Bobby" });
    expect(row.text).toBe("Bobby took a screenshot");
  });

  it("matches a geohash sender and a decomposed spelling", () => {
    expect(inboundText("* bob took a screenshot *", "bob#3f2a").systemKey).toBe(
      "chat.screenshot.peer_took",
    );
    expect(
      inboundText("* re\u0301mi took a screenshot *", "r\u00E9mi").systemKey,
    ).toBe("chat.screenshot.peer_took");
  });

  it("keeps anything else as the sender's words", () => {
    for (const text of [
      "* alice took a screenshot *",
      "* bob took a screenshot of the map *",
      "I took a screenshot",
      "* 🫂 bob hugs you *",
    ]) {
      expect(inboundText(text, "bob")).toEqual({ text });
    }
    // No name to anchor the notice to, so nothing can match.
    expect(inboundText("*  took a screenshot *", "")).toEqual({
      text: "*  took a screenshot *",
    });
    // Nor a name that hides a character.
    const hidden = "* b\u200Bob took a screenshot *";
    expect(inboundText(hidden, "b\u200Bob")).toEqual({ text: hidden });
  });
});

describe("expandEmote", () => {
  it("sends what emoteLine accepts back", () => {
    const dm = expandEmote("/hug", "bob", true);
    expect(dm).toEqual({ kind: "emote", text: "* 🫂 bob hugs you *" });
    const room = expandEmote("/SLAP @alice", "bob", false);
    expect(room.kind).toBe("emote");
    if (room.kind === "emote") {
      expect(emoteLine(room.text, "bob")).toBe(
        "🐟 bob slaps alice around a bit with a large trout",
      );
    }
  });

  it("aims a DM emote at the peer whatever @name follows", () => {
    expect(expandEmote("/slap @carol", "bob", true)).toEqual({
      kind: "emote",
      text: "* 🐟 bob slaps you around a bit with a large trout *",
    });
  });

  it("asks a channel emote for a target", () => {
    expect(expandEmote("/hug", "bob", false)).toEqual({
      kind: "needs-target",
      command: "hug",
    });
  });

  it("sends no line a receiver would show as a plain bubble", () => {
    for (const typed of [
      "/hug @ali\u202Ece",
      "/hug https://evil.example",
      "/slap @www.evil.example",
      "/hug alice and bob",
      `/hug @${"a".repeat(33)}`,
    ]) {
      expect(expandEmote(typed, "bob", false).kind).toBe("needs-target");
    }
  });

  it("sends the fixed hug and slap text a receiver matches", () => {
    expect(expandEmote("/hug @alice", "bob", false)).toEqual({
      kind: "emote",
      text: "* 🫂 bob hugs alice *",
    });
    expect(expandEmote("/slap alice", "bob", false)).toEqual({
      kind: "emote",
      text: "* 🐟 bob slaps alice around a bit with a large trout *",
    });
  });

  it("leaves anything else alone", () => {
    expect(expandEmote("/hugging is nice", "bob", false)).toEqual({
      kind: "plain",
    });
    expect(expandEmote("hello", "bob", true)).toEqual({ kind: "plain" });
  });
});
