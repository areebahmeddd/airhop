// Global chat search: what text a message is searched by (attachment names
// included, so a sent file is findable by its exact name), board notices, the
// media and link filters, and snippets that stay readable across Unicode
// normalization, case folding and surrogate pairs.

import type { ChatMessage } from "@store/chat-store";
import {
  messageMatchesFilter,
  searchableMessageText,
  searchMessages,
  searchNotices,
  type SearchableNotice,
} from "../chat-search";

function msg(overrides: Partial<ChatMessage>): ChatMessage {
  return {
    id: "m1",
    channel: "#city",
    senderID: "aabbccdd00112233",
    senderNickname: "alice",
    text: "",
    timestampMs: 1000,
    isMine: false,
    ...overrides,
  };
}

describe("searchableMessageText", () => {
  it("includes an image filename so it is searchable", () => {
    const text = searchableMessageText(
      msg({ attachment: { type: "image", uri: "x", name: "example.png" } }),
    );
    expect(text.toLowerCase()).toContain("example.png");
  });

  it("includes a document filename", () => {
    const text = searchableMessageText(
      msg({ attachment: { type: "document", uri: "x", name: "report.pdf" } }),
    );
    expect(text.toLowerCase()).toContain("report.pdf");
  });

  it("keeps both the caption and the filename", () => {
    const text = searchableMessageText(
      msg({
        text: "beach trip",
        attachment: { type: "image", uri: "x", name: "IMG_1234.png" },
      }),
    ).toLowerCase();
    expect(text).toContain("beach trip");
    expect(text).toContain("img_1234.png");
  });

  it("falls back to a kind word when there is no name", () => {
    expect(
      searchableMessageText(msg({ attachment: { type: "video", uri: "x" } })),
    ).toContain("Video");
  });
});

describe("searchMessages finds attachments by name", () => {
  const messages: Record<string, ChatMessage[]> = {
    "#city": [
      msg({
        id: "a",
        channel: "#city",
        attachment: { type: "image", uri: "x", name: "example.png" },
      }),
    ],
    "dm:aaa": [
      msg({
        id: "b",
        channel: "dm:aaa",
        text: "here you go",
        attachment: { type: "document", uri: "y", name: "invoice-2026.pdf" },
      }),
    ],
  };

  it("matches an exact image name in a channel", () => {
    const hits = searchMessages("example.png", messages);
    expect(hits.map((h) => h.messageId)).toContain("a");
  });

  it("matches a document name in a DM", () => {
    const hits = searchMessages("invoice-2026.pdf", messages);
    expect(hits.map((h) => h.messageId)).toContain("b");
  });

  it("does not match an unrelated query", () => {
    expect(searchMessages("nonsense.zip", messages)).toHaveLength(0);
  });
});

describe("searchNotices", () => {
  const notices: SearchableNotice[] = [
    {
      id: "n1",
      channel: "#bluetooth",
      content: "Lost dog near the park, please help",
      author: "sam",
      timestampMs: 2000,
      isUrgent: true,
    },
    {
      id: "n2",
      channel: "geohash:9q8yy",
      content: "Farmers market this Saturday",
      author: "dana",
      timestampMs: 1000,
      isUrgent: false,
    },
  ];

  it("matches notice content and points at its room", () => {
    const hits = searchNotices("dog", notices, 0);
    expect(hits).toHaveLength(1);
    expect(hits[0].id).toBe("n1");
    expect(hits[0].channel).toBe("#bluetooth");
    expect(hits[0].isUrgent).toBe(true);
  });

  it("falls back to matching the author's name", () => {
    const hits = searchNotices("dana", notices, 0);
    expect(hits.map((h) => h.id)).toEqual(["n2"]);
  });

  it("returns nothing for an unrelated query", () => {
    expect(searchNotices("spaceship", notices, 0)).toHaveLength(0);
  });

  // The store drops an expired location note only when it next touches that
  // cell, so search is where one held past its expiry would surface.
  it("leaves out a notice whose expiry has come, by content or by author", () => {
    const expiring: SearchableNotice = {
      id: "n3",
      channel: "geohash:9q8yy",
      content: "Free coffee at the corner",
      author: "kim",
      timestampMs: 1000,
      isUrgent: false,
      expiresAtMs: 5000,
    };
    expect(searchNotices("coffee", [expiring], 4999)).toHaveLength(1);
    expect(searchNotices("coffee", [expiring], 5000)).toHaveLength(0);
    expect(searchNotices("kim", [expiring], 5000)).toHaveLength(0);
  });
});

// The media/content filters above search. Each answers one question about a
// message, and the answer must not depend on anything else about it.
describe("messageMatchesFilter", () => {
  const kinds = [
    ["photos", "image"],
    ["videos", "video"],
    ["audio", "voice"],
    ["documents", "document"],
  ] as const;

  for (const [filter, type] of kinds) {
    it(`${filter} matches only its own attachment kind`, () => {
      expect(
        messageMatchesFilter(
          msg({ attachment: { type, uri: "file:///a" } }),
          filter,
        ),
      ).toBe(true);
      for (const [, other] of kinds) {
        if (other === type) continue;
        expect(
          messageMatchesFilter(
            msg({ attachment: { type: other, uri: "file:///a" } }),
            filter,
          ),
        ).toBe(false);
      }
    });
  }

  // A caption lives on the message text, so a photo with a link in its caption
  // is genuinely both.
  it("finds a link in a photo's caption", () => {
    const photo = msg({
      text: "see https://example.com/gallery",
      attachment: { type: "image", uri: "file:///a" },
    });
    expect(messageMatchesFilter(photo, "photos")).toBe(true);
    expect(messageMatchesFilter(photo, "links")).toBe(true);
  });

  describe("links", () => {
    for (const text of [
      "https://example.com",
      "http://example.com/x?y=1",
      "www.example.com",
      "read example.com/posts/1 later",
    ]) {
      it(`matches ${text}`, () => {
        expect(messageMatchesFilter(msg({ text }), "links")).toBe(true);
      });
    }

    // A bare host is indistinguishable from a filename, and matching it would
    // fill the filter with attachments.
    for (const text of ["photo.jpg", "voice_a1.m4a", "just some words"]) {
      it(`does not match ${text}`, () => {
        expect(messageMatchesFilter(msg({ text }), "links")).toBe(false);
      });
    }
  });

  it("matches a message carrying an ecash token", () => {
    expect(
      messageMatchesFilter(
        msg({ text: "here you go cashuAeyJ0b2tlbiI" }),
        "ecash",
      ),
    ).toBe(true);
    expect(messageMatchesFilter(msg({ text: "no money here" }), "ecash")).toBe(
      false,
    );
  });
});

// A snippet is shown to the reader, so it is cut from the text as written.
// Matching folds case and normalizes encoding, but showing must not. Cutting
// from the folded string renders every result lowercase, which a test that only
// checks the hit was found cannot see.
describe("snippets read as written", () => {
  it("keeps the capitals of the message it came from", () => {
    const hits = searchMessages("north", {
      "#city": [msg({ id: "a", text: "Meet at the North Gate at 8" })],
    });
    expect(hits).toHaveLength(1);
    expect(hits[0].snippet).toContain("North Gate");
    expect(hits[0].snippet).not.toContain("north gate");
  });

  it("highlights the characters it says it does", () => {
    const text = "Meet at the North Gate at 8";
    const hits = searchMessages("north", { "#city": [msg({ id: "a", text })] });
    const { snippet, matchStart, matchEnd } = hits[0];
    // The offsets are into the snippet and must land on the match.
    expect(snippet.slice(matchStart, matchEnd).toLowerCase()).toBe("north");
  });

  it("finds a decomposed message from a composed query", () => {
    // Vietnamese and Korean have two encodings for nearly every syllable, and
    // which arrives depends on the sender's keyboard.
    const composed = "caf\u00e9 at noon";
    const decomposed = "cafe\u0301 at noon";
    const hits = searchMessages(composed.slice(0, 4), {
      "#city": [msg({ id: "a", text: decomposed })],
    });
    expect(hits).toHaveLength(1);
  });

  it("still highlights correctly when folding changes the length", () => {
    // Turkish "İ" folds to two code points, so the folded string is longer and
    // an offset into one is wrong in the other. The snippet is cut from
    // whichever form the match ran in.
    //
    // Not claimed: that "istanbul" finds "İSTANBUL". Unicode default case
    // folding says otherwise, and `toLocaleLowerCase` would make two devices
    // disagree about whether a message matched.
    const hits = searchMessages("stanbul", {
      "#city": [msg({ id: "a", text: "İSTANBUL plan" })],
    });
    expect(hits).toHaveLength(1);
    const { snippet, matchStart, matchEnd } = hits[0];
    expect(snippet.slice(matchStart, matchEnd)).toBe("stanbul");
  });

  it("matches with or without the zero-width non-joiner", () => {
    // Telugu "in the phone", as Android spells it and as most people type it.
    const joined = "\u0c2b\u0c4b\u0c28\u0c4d\u0c32\u0c4b";
    const spelled = "\u0c2b\u0c4b\u0c28\u0c4d\u200c\u0c32\u0c4b";
    for (const [query, text] of [
      [joined, spelled],
      [spelled, joined],
    ]) {
      const hits = searchMessages(query, {
        "#city": [msg({ id: "a", text: `Tor ${text} ok` })],
      });
      expect(hits).toHaveLength(1);
      const { snippet, matchStart, matchEnd } = hits[0];
      expect(snippet.slice(matchStart, matchEnd)).toBe(text);
    }
  });

  it("leaves a non-joiner after the match out of the highlight", () => {
    const phone = "\u0c2b\u0c4b\u0c28\u0c4d";
    const [hit] = searchMessages(phone, {
      "#city": [msg({ id: "a", text: `${phone}\u200c\u0c32\u0c4b` })],
    });
    expect(hit.snippet.slice(hit.matchStart, hit.matchEnd)).toBe(phone);
  });
});

// A snippet is a window cut out of the middle of a message, at an index counted
// in UTF-16 units. Cut there as is, an emoji at either edge splits into a lone
// surrogate, which renders as a replacement box.
describe("snippet edges", () => {
  const SMILE = String.fromCodePoint(0x1f600);
  const loneSurrogate = (text: string): boolean =>
    [...text].some((ch) => {
      const unit = ch.charCodeAt(0);
      return ch.length === 1 && unit >= 0xd800 && unit <= 0xdfff;
    });

  it("never opens or closes on half an emoji", () => {
    // Both edges land mid-pair: 30 units either side of the match is 15 emoji
    // and a half.
    for (const pad of ["a", "ab"]) {
      const text = `${pad}${SMILE.repeat(20)} north ${SMILE.repeat(20)}`;
      const hits = searchMessages("north", {
        "#city": [msg({ id: "a", text })],
      });
      const { snippet, matchStart, matchEnd } = hits[0];
      expect(loneSurrogate(snippet)).toBe(false);
      expect(snippet.slice(matchStart, matchEnd)).toBe("north");
    }
  });

  it("cuts a notice shown for its author on a character boundary", () => {
    const hits = searchNotices(
      "sam",
      [
        {
          id: "n1",
          channel: "#bluetooth",
          content: `a${SMILE.repeat(80)}`,
          author: "sam",
          timestampMs: 1,
          isUrgent: false,
        },
      ],
      0,
    );
    expect(loneSurrogate(hits[0].snippet)).toBe(false);
    expect(hits[0].snippet.endsWith("…")).toBe(true);
  });
});
