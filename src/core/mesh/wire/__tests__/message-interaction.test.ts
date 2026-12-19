// bitchat's text conventions. A reaction or reply this side reads
// differently from bitchat shows there as raw text, and a stable ID off by
// one byte never matches, so the bounds and vectors here are the contract.

import { bytesToBase64, bytesToBase64Url } from "../../../encoding/base64";

import {
  aggregateReactions,
  encodeReaction,
  encodeRemoteMediaMarker,
  encodeReply,
  graphemes,
  hasRemoteMediaMarkerPrefix,
  isReactionEnvelope,
  isReactionToggleOff,
  makeReplySnippet,
  matchesQuotedSnippet,
  meshMessageStableID,
  parseBoundedReply,
  parseReaction,
  parseRemoteMediaDescriptor,
  parseRemoteMediaMarker,
  parseReply,
  previewOf,
  reactionTargetKeys,
  REMOTE_MEDIA_MAX_BYTES,
  replyAwareContentKey,
  type ReactionTimelineEntry,
} from "../message-interaction";

const HEX64 = "ab".repeat(32);

function previewText(content: string): string {
  const preview = previewOf(content);
  return preview.kind === "text" ? preview.text : preview.kind;
}

function entry(
  id: string,
  content: string,
  actorKey: string,
  extra: Partial<ReactionTimelineEntry> = {},
): ReactionTimelineEntry {
  return { id, content, actorKey, isMine: false, ...extra };
}

function descriptor(overrides: Record<string, unknown> = {}) {
  return {
    h: HEX64,
    k: bytesToBase64Url(new Uint8Array(32).fill(7)),
    m: "image/jpeg",
    n: "photo.jpg",
    p: HEX64,
    s: 1234,
    u: "https://blossom.primal.net/abc",
    v: 1,
    ...overrides,
  };
}

function marker(json: unknown): string {
  const bytes = new TextEncoder().encode(JSON.stringify(json));
  return `[bitchat-media:v1:${bytesToBase64Url(bytes)}]`;
}

describe("graphemes", () => {
  it("counts what Swift counts as one Character", () => {
    expect(graphemes("e\u0301")).toHaveLength(1);
    expect(graphemes("\r\n")).toHaveLength(1);
    expect(graphemes("👨\u200D👩\u200D👧\u200D👦")).toHaveLength(1);
    expect(graphemes("👍🏽")).toHaveLength(1);
    expect(graphemes("🇺🇸🇬🇧")).toHaveLength(2);
    expect(graphemes("🇺🇸🇬")).toHaveLength(2);
    expect(graphemes("1\uFE0F\u20E3")).toHaveLength(1);
    expect(graphemes("\u1100\u1161\u11A8")).toHaveLength(1);
    expect(graphemes("🏴󠁧󠁢󠁳󠁣󠁴󠁿")).toHaveLength(1);
    expect(graphemes("a\u0000b")).toHaveLength(3);
  });
});

describe("parseReaction", () => {
  it("reads bitchat's own examples", () => {
    expect(parseReaction("[react:7831339C:❤️]")).toEqual({
      targetShortID: "7831339C",
      emoji: "❤️",
    });
    expect(parseReaction("[react:12345678:🔥]")).toEqual({
      targetShortID: "12345678",
      emoji: "🔥",
    });
    // The target is not checked for hex.
    expect(parseReaction("[react:grp-dela:❤️]")?.targetShortID).toBe(
      "grp-dela",
    );
  });

  it("allows whitespace around the token but nothing else", () => {
    expect(parseReaction("  \n[react:abcd1234:👍]\r\n ")?.emoji).toBe("👍");
    expect(parseReaction("\u00A0[react:abcd1234:👍]")?.emoji).toBe("👍");
    expect(parseReaction("hey [react:abcd1234:👍]")).toBeNull();
    expect(parseReaction("[react:abcd1234:👍] hey")).toBeNull();
    expect(parseReaction("[REACT:abcd1234:👍]")).toBeNull();
  });

  it("refuses a leading vertical tab or form feed, as bitchat's fast path does", () => {
    expect(parseReaction("\u000B[react:abcd1234:👍]")).toBeNull();
    expect(parseReaction("\u000C[react:abcd1234:👍]")).toBeNull();
  });

  it("takes a target of up to 16 ID characters", () => {
    expect(parseReaction(`[react:${"a".repeat(16)}:👍]`)).not.toBeNull();
    expect(parseReaction(`[react:${"a".repeat(17)}:👍]`)).toBeNull();
    expect(parseReaction("[react:A_b-9:👍]")).not.toBeNull();
    for (const target of ["@alice", "ab cd", " ab ", "t.me", "ab\u0301"]) {
      expect(parseReaction(`[react:${target}:👍]`)).toBeNull();
    }
  });

  it("takes one emoji, however it is built", () => {
    for (const emoji of [
      "👍🏽",
      "👨\u200D👩\u200D👧\u200D👦",
      "🇺🇸",
      "🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}",
      "1\uFE0F\u20E3",
      "#\u20E3",
      "©",
    ]) {
      expect(parseReaction(`[react:a:${emoji}]`)?.emoji).toBe(emoji);
    }
  });

  it("refuses text, several emoji, and an emoji padded with marks", () => {
    for (const emoji of [
      "FREE",
      "t.me",
      "hi",
      "x",
      "1",
      "@me",
      "👍 x",
      "👍👍",
      "🇺🇸🇬🇧",
      "b:c",
      `👍${"\u0301".repeat(3)}`,
      `👍${"\uFE0F".repeat(16)}`,
    ]) {
      expect(parseReaction(`[react:a:${emoji}]`)).toBeNull();
    }
    expect(parseReaction(`[react:a:👍${"\u0301".repeat(900)}]`)).toBeNull();
  });

  it("refuses a reaction split over lines", () => {
    expect(parseReaction("[react:a:\n👍]")).toBeNull();
    expect(parseReaction("[react:a\r:👍]")).toBeNull();
  });

  it("needs a target and an emoji", () => {
    expect(parseReaction("[react::x]")).toBeNull();
    expect(parseReaction("[react:a:]")).toBeNull();
    expect(parseReaction("[react:ax]")).toBeNull();
    expect(parseReaction("[react:]")).toBeNull();
    expect(parseReaction("")).toBeNull();
    expect(parseReaction("   ")).toBeNull();
  });
});

describe("isReactionEnvelope", () => {
  it("covers every reaction", () => {
    expect(isReactionEnvelope(encodeReaction("👍", "abcd1234-full-id"))).toBe(
      true,
    );
    expect(isReactionEnvelope(" [react:7831339C:❤️]\n")).toBe(true);
  });

  it("covers a one-line reaction that does not parse", () => {
    for (const forged of [
      "[react:@me:👍]",
      "[react:7831339C:@me]",
      "[react:hugs you:🫂]",
    ]) {
      expect(parseReaction(forged)).toBeNull();
      expect(isReactionEnvelope(forged)).toBe(true);
    }
  });

  it("leaves text around or after a reaction to be read", () => {
    expect(isReactionEnvelope("[react:7831339C:👍] hello @me [1]")).toBe(false);
    expect(isReactionEnvelope("hello @me [react:a:👍]")).toBe(false);
    expect(isReactionEnvelope("[react:a:👍]\n@me")).toBe(false);
    expect(isReactionEnvelope("[react:no-colon]")).toBe(false);
    expect(isReactionEnvelope("plain text")).toBe(false);
  });

  it("reads a long inner run of spaces in one pass", () => {
    // A trim that backtracks takes seconds over this, on every message.
    const hostile = `[react:${" ".repeat(200_000)}x`;
    const started = Date.now();
    expect(isReactionEnvelope(hostile)).toBe(false);
    expect(parseReaction(hostile)).toBeNull();
    expect(Date.now() - started).toBeLessThan(1_000);
  });
});

describe("encodeReaction", () => {
  it("carries the first eight characters of the ID and the trimmed emoji", () => {
    expect(encodeReaction("👍", "abcd1234-full-id")).toBe(
      "[react:abcd1234:👍]",
    );
    expect(encodeReaction(" 🔥\n", "7831339C-1111-2222")).toBe(
      "[react:7831339C:🔥]",
    );
    expect(parseReaction(encodeReaction("❤️", "short"))?.targetShortID).toBe(
      "short",
    );
  });
});

describe("meshMessageStableID", () => {
  it("matches bitchat's pinned vector", () => {
    expect(
      meshMessageStableID("0011223344556677", 1_750_000_000_123, "hello mesh"),
    ).toBe("b83f94d81dcdd1b0c0048f6645995dd4");
  });

  it("ignores the sender ID's case and the text's surrounding whitespace", () => {
    expect(meshMessageStableID("AABBCCDD00112233", 1, "x")).toBe(
      meshMessageStableID("aabbccdd00112233", 1, "x"),
    );
    expect(meshMessageStableID("aabbccdd00112233", 1, "  hello mesh \n")).toBe(
      meshMessageStableID("aabbccdd00112233", 1, "hello mesh"),
    );
  });

  it("changes with every coordinate", () => {
    const base = meshMessageStableID("aabbccdd00112233", 5, "x");
    expect(meshMessageStableID("aabbccdd00112234", 5, "x")).not.toBe(base);
    expect(meshMessageStableID("aabbccdd00112233", 6, "x")).not.toBe(base);
    expect(meshMessageStableID("aabbccdd00112233", 5, "y")).not.toBe(base);
    expect(base).toMatch(/^[0-9a-f]{32}$/);
  });
});

describe("reactionTargetKeys", () => {
  it("lowercases and dedupes the short IDs", () => {
    expect(
      reactionTargetKeys("ABCD1234-x", ["abcd1234ff", "99887766"]),
    ).toEqual(["abcd1234", "99887766"]);
  });
});

describe("aggregateReactions", () => {
  it("toggles per sender and emoji and hides orphans (bitchat's example)", () => {
    const summary = aggregateReactions([
      entry("abcd1234-full-id", "Dinner at 7?", "1111111111111111"),
      entry("r1", encodeReaction("👍", "abcd1234-full-id"), "2222222222222222"),
      entry("r2", encodeReaction("👍", "abcd1234-full-id"), "x", {
        isMine: true,
      }),
      entry("r3", encodeReaction("❤️", "abcd1234-full-id"), "x", {
        isMine: true,
      }),
      entry("r4", encodeReaction("❤️", "abcd1234-full-id"), "x", {
        isMine: true,
      }),
      entry("r5", "[react:deadbeef:🔥]", "2222222222222222"),
    ]);
    expect(summary.hiddenMessageIDs).toEqual(
      new Set(["r1", "r2", "r3", "r4", "r5"]),
    );
    expect(summary.reactionsByMessageID.get("abcd1234-full-id")).toEqual([
      { emoji: "👍", count: 2, includesCurrentUser: true },
    ]);
  });

  it("resolves a public reaction by the stable ID both phones derive", () => {
    const sender = "0102030405060708";
    const stableID = meshMessageStableID(
      sender,
      1_730_000_000_250,
      "hello mesh",
    );
    const summary = aggregateReactions([
      entry("local-row-7", "hello mesh", sender, { aliasIDs: [stableID] }),
      entry("r1", encodeReaction("🔥", stableID), "a1b2c3d4e5f60718"),
    ]);
    expect(summary.hiddenMessageIDs.has("r1")).toBe(true);
    expect(summary.reactionsByMessageID.get("local-row-7")).toEqual([
      { emoji: "🔥", count: 1, includesCurrentUser: false },
    ]);
  });

  it("matches the short ID case-insensitively", () => {
    const summary = aggregateReactions([
      entry("7831339C-1111-2222", "See you soon", "alice"),
      entry("r1", "[react:7831339c:❤️]", "bob"),
    ]);
    expect(summary.reactionsByMessageID.get("7831339C-1111-2222")).toHaveLength(
      1,
    );
  });

  it("keeps several emoji from one sender, in first-added order", () => {
    const summary = aggregateReactions([
      entry("m1", "hi", "alice"),
      entry("r1", "[react:m1:😂]", "bob"),
      entry("r2", "[react:m1:👍]", "bob"),
      entry("r3", "[react:m1:😂]", "carol"),
    ]);
    expect(summary.reactionsByMessageID.get("m1")).toEqual([
      { emoji: "😂", count: 2, includesCurrentUser: false },
      { emoji: "👍", count: 1, includesCurrentUser: false },
    ]);
  });

  it("drops a target whose every reaction was taken back", () => {
    const summary = aggregateReactions([
      entry("m1", "hi", "alice"),
      entry("r1", "[react:m1:👍]", "bob"),
      entry("r2", "[react:m1:👍]", "bob"),
    ]);
    expect(summary.reactionsByMessageID.has("m1")).toBe(false);
    expect(summary.hiddenMessageIDs).toEqual(new Set(["r1", "r2"]));
  });

  it("skips system lines on both sides", () => {
    const summary = aggregateReactions([
      entry("m1", "alice joined", "system", { isSystem: true }),
      entry("r1", "[react:m1:👍]", "bob"),
      entry("r2", "[react:m1:👍]", "system", { isSystem: true }),
    ]);
    expect(summary.reactionsByMessageID.size).toBe(0);
    expect(summary.hiddenMessageIDs).toEqual(new Set(["r1"]));
  });
});

describe("isReactionToggleOff", () => {
  it("is true only when the sender's count for that emoji is even", () => {
    const token = "[react:7831339C:❤️]";
    expect(isReactionToggleOff(token, [token])).toBe(false);
    expect(isReactionToggleOff(token, [token, "[react:7831339c:❤️]"])).toBe(
      true,
    );
    expect(isReactionToggleOff(token, [token, token, token])).toBe(false);
    expect(isReactionToggleOff(token, [token, "[react:7831339C:👍]"])).toBe(
      false,
    );
    expect(isReactionToggleOff("hello", ["hello", "hello"])).toBe(false);
  });
});

describe("replies", () => {
  it("round-trips bitchat's example and quotes a reply by its body", () => {
    const original = "Meet at the north gate at 5pm\nBring jackets";
    const encoded = encodeReply(
      "alice",
      makeReplySnippet(previewText(original)),
      "On my way!",
    );
    expect(encoded).toBe(
      "> @alice: Meet at the north gate at 5pm Bring jackets\nOn my way!",
    );
    expect(parseReply(encoded)).toEqual({
      quotedSender: "alice",
      quotedSnippet: "Meet at the north gate at 5pm Bring jackets",
      body: "On my way!",
    });
    expect(makeReplySnippet(previewText(encoded))).toBe("On my way!");
  });

  it("strips colons and quote markers from the quoted name", () => {
    const encoded = encodeReply(
      "> alice: admin",
      "Original body: with colon",
      "Got it!",
    );
    expect(parseReply(encoded)).toEqual({
      quotedSender: "alice admin",
      quotedSnippet: "Original body: with colon",
      body: "Got it!",
    });
    expect(encodeReply("a:: b\n", "x", "y")).toBe("> @a b: x\ny");
  });

  it("sends the body alone when there is no name or snippet", () => {
    expect(encodeReply("  ", "snippet", " body ")).toBe("body");
    expect(encodeReply("alice", "\n", "body")).toBe("body");
  });

  it("bounds the snippet at 80 characters, ellipsis included", () => {
    expect(makeReplySnippet("a".repeat(80))).toBe("a".repeat(80));
    expect(makeReplySnippet("a".repeat(81))).toBe(`${"a".repeat(79)}…`);
    const emoji = "👍🏽".repeat(81);
    expect(graphemes(makeReplySnippet(emoji))).toHaveLength(80);
    expect(makeReplySnippet(emoji).endsWith("👍🏽…")).toBe(true);
    expect(makeReplySnippet(" a\r\nb\rc\nd ")).toBe("a b c d");
  });

  it("needs a name, a snippet, a body and a line feed of its own", () => {
    expect(parseReply("> @alice: hi")).toBeNull();
    expect(parseReply("> @alice: hi\n  ")).toBeNull();
    expect(parseReply("> @: hi\nbody")).toBeNull();
    expect(parseReply("> @alice:  \nbody")).toBeNull();
    expect(parseReply("> @alice:hi\nbody")).toBeNull();
    expect(parseReply(">@alice: hi\nbody")).toBeNull();
    expect(parseReply(" > @alice: hi\nbody")).toBeNull();
    // CR LF is one Swift character, so it does not end the header.
    expect(parseReply("> @alice: hi\r\nbody")).toBeNull();
    expect(parseReply("> @alice: hi\r\nmore\nbody")).toEqual({
      quotedSender: "alice",
      quotedSnippet: "hi\r\nmore",
      body: "body",
    });
    expect(parseReply("> @alice: a: b\n\n body \n")).toEqual({
      quotedSender: "alice",
      quotedSnippet: "a: b",
      body: "body",
    });
  });

  it("finds the quoted message by snippet, ellipsis or not", () => {
    const long = `${"x".repeat(100)} tail`;
    const snippet = makeReplySnippet(long);
    expect(matchesQuotedSnippet(snippet, long, long)).toBe(true);
    expect(matchesQuotedSnippet("SEE YOU", "see you at noon", "")).toBe(true);
    expect(matchesQuotedSnippet("Photo", "[image] x.jpg", "Photo")).toBe(true);
    expect(matchesQuotedSnippet("unrelated", "hello", "hello")).toBe(false);
    expect(matchesQuotedSnippet("…", "hello", "hello")).toBe(false);
  });
});

describe("previewOf", () => {
  it("classifies as bitchat's formattedPreview does", () => {
    expect(previewOf("[react:7831339C:❤️]")).toEqual({
      kind: "reaction",
      emoji: "❤️",
    });
    expect(previewOf("[voice] 0D84B302-F93A-45D5-986A-CE9196C.m4a")).toEqual({
      kind: "voice",
    });
    expect(previewOf("[image] 12345678-ABCD.jpg")).toEqual({ kind: "photo" });
    expect(previewOf("[file] document.pdf")).toEqual({ kind: "file" });
    expect(previewOf("> @alice: hi\nOn my way")).toEqual({
      kind: "text",
      text: "On my way",
    });
    expect(previewOf(`pay me cashuB${"a".repeat(12)}`)).toEqual({
      kind: "cashu",
    });
    expect(previewOf(`cashuB${"a".repeat(11)}`).kind).toBe("text");
    expect(previewOf(marker(descriptor())).kind).toBe("remote-media");
    expect(previewOf(marker(descriptor({ v: 2 })))).toEqual({ kind: "file" });
  });
});

describe("parseRemoteMediaMarker", () => {
  it("returns the kind, size and name and nothing secret", () => {
    const info = parseRemoteMediaMarker(`  ${marker(descriptor())}\n`);
    expect(info).toEqual({
      kind: "image",
      mimeType: "image/jpeg",
      sizeBytes: 1234,
      fileName: "photo.jpg",
    });
    expect(
      parseRemoteMediaMarker(marker(descriptor({ m: "AUDIO/mp4" })))?.kind,
    ).toBe("audio");
    expect(
      parseRemoteMediaMarker(marker(descriptor({ m: "application/pdf" })))
        ?.kind,
    ).toBe("file");
  });

  it("bounds the size at 2 MiB", () => {
    const s = REMOTE_MEDIA_MAX_BYTES;
    expect(parseRemoteMediaMarker(marker(descriptor({ s })))).not.toBeNull();
    expect(parseRemoteMediaMarker(marker(descriptor({ s: s + 1 })))).toBeNull();
    expect(parseRemoteMediaMarker(marker(descriptor({ s: 0 })))).toBeNull();
    expect(parseRemoteMediaMarker(marker(descriptor({ s: 1.5 })))).toBeNull();
  });

  it("refuses what bitchat refuses", () => {
    const bad = [
      { v: 2 },
      { u: "http://blossom.primal.net/abc" },
      { u: "https://user@blossom.primal.net/abc" },
      { u: "https:///abc" },
      { u: "https://host.example/a b" },
      { u: "https://localhost/abc" },
      { u: "https://nas.local/abc" },
      { u: "https://router.home.arpa/abc" },
      { u: "https://intranet/abc" },
      { u: "https://192.168.1.10/abc" },
      { u: "https://0x7f.1/abc" },
      { u: "https://[::1]/abc" },
      { k: bytesToBase64Url(new Uint8Array(31)) },
      { h: "zz".repeat(32) },
      { h: "ＡＢ".repeat(32) },
      { p: "ab".repeat(31) },
      { m: 5 },
      { n: undefined },
      { s: "1234" },
    ];
    for (const overrides of bad) {
      expect(parseRemoteMediaMarker(marker(descriptor(overrides)))).toBeNull();
    }
    expect(parseRemoteMediaMarker("[bitchat-media:v1:]")).toBeNull();
    expect(parseRemoteMediaMarker("[bitchat-media:v1:!!!]")).toBeNull();
    expect(parseRemoteMediaMarker(`x ${marker(descriptor())}`)).toBeNull();
    expect(parseRemoteMediaMarker(`${marker(descriptor())} x`)).toBeNull();
  });

  it("carries what a fetch needs in the full descriptor", () => {
    const media = parseRemoteMediaDescriptor(
      marker(
        descriptor({
          h: HEX64.toUpperCase(),
          u: "https://Cdn.Example.com:8443/x",
        }),
      ),
    );
    expect(media).toMatchObject({
      url: "https://Cdn.Example.com:8443/x",
      cipherSha256: HEX64.toLowerCase(),
      plainSha256: HEX64.toLowerCase(),
    });
    expect(media?.key).toEqual(new Uint8Array(32).fill(7));
  });

  it("encodes a descriptor with sorted keys and unpadded base64url", () => {
    // bitchat also escapes "/" in the URL as "\/"; both parse the same.
    const sent = marker(descriptor());
    const media = parseRemoteMediaDescriptor(sent)!;
    expect(encodeRemoteMediaMarker(media)).toBe(sent);
  });

  it("decodes either base64 alphabet with optional padding, and no whitespace", () => {
    const json = new TextEncoder().encode(JSON.stringify(descriptor()));
    const standard = bytesToBase64(json);
    expect(
      parseRemoteMediaMarker(`[bitchat-media:v1:${standard}]`),
    ).not.toBeNull();
    const url = bytesToBase64Url(json);
    const spaced = `${url.slice(0, 8)} ${url.slice(8)}`;
    expect(parseRemoteMediaMarker(`[bitchat-media:v1:${spaced}]`)).toBeNull();
  });

  it("flags a marker prefix for copy suppression even when malformed", () => {
    const malformed = "[bitchat-media:v1:eyJrIjoic2VjcmV0In0]";
    expect(parseRemoteMediaMarker(malformed)).toBeNull();
    expect(hasRemoteMediaMarkerPrefix(malformed)).toBe(true);
    expect(hasRemoteMediaMarkerPrefix(`> @a: Photo\n${malformed}`)).toBe(true);
    expect(hasRemoteMediaMarkerPrefix("hello")).toBe(false);
  });
});

describe("parseBoundedReply", () => {
  it("accepts a reply as encodeReply writes it", () => {
    expect(parseBoundedReply(encodeReply("alice", "hi", "yo"))).toEqual({
      quotedSender: "alice",
      quotedSnippet: "hi",
      body: "yo",
    });
  });

  it("caps the name at 260 UTF-8 bytes and the snippet at 80 characters", () => {
    expect(parseBoundedReply(`> @${"n".repeat(260)}: hi\nyo`)).not.toBeNull();
    expect(parseBoundedReply(`> @${"n".repeat(261)}: hi\nyo`)).toBeNull();
    expect(parseBoundedReply(`> @a: ${"s".repeat(80)}\nyo`)).not.toBeNull();
    expect(parseBoundedReply(`> @a: ${"s".repeat(81)}\nyo`)).toBeNull();
  });

  it("allows two characters of padding in the header and no more", () => {
    expect(parseBoundedReply("> @alice:   hi\nyo")).not.toBeNull();
    expect(parseBoundedReply("> @alice:    hi\nyo")).toBeNull();
    // Zero-width spaces trim away like spaces, so they count as padding.
    expect(parseReply("> @alice: \u200B\u200B\u200Bhi\nyo")).not.toBeNull();
    expect(parseBoundedReply("> @alice: \u200B\u200B\u200Bhi\nyo")).toBeNull();
  });
});

describe("replyAwareContentKey", () => {
  // publicContentKey's normalization, as the integrator would pass it.
  const normalize = (text: string) =>
    [...text.toLowerCase().trim().replace(/\s+/g, " ")].slice(0, 256).join("");

  it("keeps replies behind a long name apart where a plain key collides", () => {
    const nick = "n".repeat(200);
    const snippet = "s".repeat(80);
    const a = `> @${nick}: ${snippet}\nyes`;
    const b = `> @${nick}: ${snippet}\nno`;
    expect(normalize(a)).toBe(normalize(b));
    expect(replyAwareContentKey(a, normalize)).not.toBe(
      replyAwareContentKey(b, normalize),
    );
    expect(replyAwareContentKey(a, normalize).startsWith("r:")).toBe(true);
  });

  it("keys the same reply alike and plain text under its own prefix", () => {
    const reply = "> @alice: lunch?\nyes";
    expect(replyAwareContentKey(reply, normalize)).toBe(
      replyAwareContentKey("> @ALICE: Lunch?\n  YES ", normalize),
    );
    expect(replyAwareContentKey("hello", normalize)).toBe("h:hello");
    expect(
      replyAwareContentKey(`> @${"n".repeat(300)}: x\nyes`, normalize),
    ).toMatch(/^h:/);
  });
});
