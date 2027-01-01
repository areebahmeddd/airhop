// The thread's own rules for reactions and quoted replies. Their wire forms are
// message-interaction's.

import {
  encodeReaction,
  encodeReply,
  parseReply,
  QUICK_REACTION_PALETTE,
} from "@core/mesh/wire/message-interaction";
import type { ChatMessage } from "@store/chat-store";
import {
  canReactTo,
  doubleTapReactions,
  findQuotedMessage,
  isRetractedReaction,
  previewRow,
  quotePreviewText,
  replyQuote,
  sameReactions,
  threadReactions,
} from "../thread-interactions";
import { utf8ByteLength } from "../utf8-budget";

const ALICE = "aaaaaaaaaaaaaaaa";
const BOB = "bbbbbbbbbbbbbbbb";

let seq = 0;
function row(over: Partial<ChatMessage> = {}): ChatMessage {
  seq++;
  return {
    id: `m${String(seq).padStart(8, "0")}`,
    channel: "dm:aaaaaaaaaaaaaaaa",
    senderID: ALICE,
    senderNickname: "alice",
    text: "hello",
    timestampMs: 1_700_000_000_000 + seq,
    isMine: false,
    ...over,
  };
}

const react = (target: ChatMessage, emoji: string, over = {}): ChatMessage =>
  row({ text: encodeReaction(emoji, target.id), ...over });

describe("threadReactions", () => {
  it("hides every reaction row and puts chips on the target", () => {
    const target = row();
    const thumbs = react(target, "👍", { senderID: BOB });
    const mine = react(target, "👍", { isMine: true, senderID: "me" });
    const summary = threadReactions([target, thumbs, mine]);
    expect([...summary.hiddenMessageIDs]).toEqual([thumbs.id, mine.id]);
    expect(summary.reactionsByMessageID.get(target.id)).toEqual([
      { emoji: "👍", count: 2, includesCurrentUser: true },
    ]);
  });

  it("hides a reaction of this phone's that failed, and does not count it", () => {
    const target = row();
    const failed = react(target, "👍", {
      isMine: true,
      senderID: "me",
      status: "failed",
    });
    const summary = threadReactions([target, failed]);
    expect([...summary.hiddenMessageIDs]).toEqual([failed.id]);
    expect(summary.reactionsByMessageID.has(target.id)).toBe(false);
    // The next tap is an add, for this phone as for everyone who receives it.
    const again = react(target, "👍", { isMine: true, senderID: "me" });
    expect(
      threadReactions([target, failed, again]).reactionsByMessageID.get(
        target.id,
      ),
    ).toEqual([{ emoji: "👍", count: 1, includesCurrentUser: true }]);
  });

  it("toggles a sender's second identical reaction off", () => {
    const target = row();
    const on = react(target, "🔥", { senderID: BOB });
    const off = react(target, "🔥", { senderID: BOB });
    const summary = threadReactions([target, on, off]);
    expect(summary.reactionsByMessageID.has(target.id)).toBe(false);
    expect(summary.hiddenMessageIDs.size).toBe(2);
  });

  // A mesh-room row is keyed "mesh-<stable id>", and bitchat names it by the
  // stable ID alone.
  it("finds a target by the ID bitchat knows it by", () => {
    const target = row({ id: "mesh-0123456789abcdef0123456789abcdef" });
    const reaction = row({
      senderID: BOB,
      text: encodeReaction("😂", "0123456789abcdef0123456789abcdef"),
    });
    const summary = threadReactions([target, reaction]);
    expect(summary.reactionsByMessageID.get(target.id)?.[0]?.emoji).toBe("😂");
  });

  it("never lets a system row take a reaction", () => {
    const notice = row({ isSystem: true });
    const keyed = row({ systemKey: "chat.thread.empty" });
    const summary = threadReactions([
      notice,
      keyed,
      react(notice, "👍", { senderID: BOB }),
      react(keyed, "👍", { senderID: BOB }),
    ]);
    expect(summary.reactionsByMessageID.size).toBe(0);
  });
});

describe("sameReactions", () => {
  it("compares by value, not identity", () => {
    const a = [{ emoji: "👍", count: 1, includesCurrentUser: false }];
    expect(sameReactions(a, [{ ...a[0] }])).toBe(true);
    expect(sameReactions(a, [{ ...a[0], count: 2 }])).toBe(false);
    expect(sameReactions(undefined, undefined)).toBe(true);
    expect(sameReactions(a, undefined)).toBe(false);
  });
});

describe("isRetractedReaction and previewRow", () => {
  it("passes over a reaction taken back, and the one it took back", () => {
    const target = row({ text: "lunch?" });
    const on = react(target, "👍", { senderID: BOB });
    const off = react(target, "👍", { senderID: BOB });
    const rows = [target, on, off];
    expect(isRetractedReaction(rows, 1)).toBe(false);
    expect(isRetractedReaction(rows, 2)).toBe(true);
    expect(previewRow(rows)).toBe(target);
    expect(previewRow([target, on])).toBe(on);
  });

  it("counts each sender apart", () => {
    const target = row();
    const rows = [
      target,
      react(target, "👍", { senderID: BOB }),
      react(target, "👍", { senderID: ALICE }),
    ];
    expect(isRetractedReaction(rows, 2)).toBe(false);
  });

  it("passes over a reaction of this phone's that failed", () => {
    const target = row({ text: "lunch?" });
    const failed = react(target, "👍", {
      isMine: true,
      senderID: "me",
      status: "failed",
    });
    expect(previewRow([target, failed])).toBe(target);
    // Tapped again and delivered, it stands, as the thread's chip says.
    const again = react(target, "👍", { isMine: true, senderID: "me" });
    expect(previewRow([target, failed, again])).toBe(again);
  });

  it("is not fooled by plain text or an empty thread", () => {
    expect(isRetractedReaction([row()], 0)).toBe(false);
    expect(previewRow([])).toBeUndefined();
  });
});

describe("canReactTo", () => {
  it("takes a reaction on somebody's words", () => {
    expect(canReactTo(row())).toBe(true);
  });

  it("refuses rows a reaction would misread or point nowhere", () => {
    expect(canReactTo(row({ isSystem: true }))).toBe(false);
    expect(canReactTo(row({ systemKey: "chat.timer.you_set_1" }))).toBe(false);
    expect(canReactTo(row({ status: "failed" }))).toBe(false);
    expect(canReactTo(row({ text: "cashuBo2FteCJodHRwczovL21pbnQ" }))).toBe(
      false,
    );
    // An ID from another client whose prefix the reaction grammar refuses.
    expect(canReactTo(row({ id: "a.b:c-1234" }))).toBe(false);
  });
});

describe("quotePreviewText", () => {
  it("quotes the preview without directional isolates", () => {
    expect(quotePreviewText(row({ text: "see you at noon" }))).toBe(
      "see you at noon",
    );
  });
});

describe("findQuotedMessage", () => {
  const preview = (m: ChatMessage): string => m.text;

  it("finds the nearest earlier match by sender and snippet", () => {
    const older = row({ text: "Meet at the north gate, by the stalls" });
    const newer = row({ text: "meet at the north gate, not the south" });
    const other = row({ senderNickname: "bob", text: "meet at the north" });
    const reply = parseReply(
      encodeReply("ALICE", "meet at the north gate", "ok"),
    )!;
    const rows = [older, newer, other, row({ text: "ignored, after" })];
    expect(findQuotedMessage(rows, 3, reply, preview)).toBe(newer);
    expect(findQuotedMessage(rows, 1, reply, preview)).toBe(older);
  });

  it("prefers the message the snippet was cut from over a later one holding it", () => {
    const ok = row({ text: "ok" });
    const later = row({ text: "check the book" });
    const reply = parseReply(encodeReply("alice", "ok", "great"))!;
    expect(findQuotedMessage([ok, later], 2, reply, preview)).toBe(ok);
  });

  it("matches a contact shown under a local label by their own name", () => {
    const theirs = row({ senderNickname: "Mom", text: "dinner at eight" });
    const reply = { quotedSender: "alice", quotedSnippet: "dinner at eight" };
    expect(findQuotedMessage([theirs], 1, reply, preview)).toBeNull();
    expect(findQuotedMessage([theirs], 1, reply, preview, () => "alice")).toBe(
      theirs,
    );
  });

  it("ignores a truncated snippet's ellipsis", () => {
    const long = row({ text: "x".repeat(120) });
    const reply = parseReply(encodeReply("alice", long.text, "ok"))!;
    expect(reply.quotedSnippet.endsWith("…")).toBe(true);
    expect(findQuotedMessage([long], 1, reply, preview)).toBe(long);
  });

  it("matches a location name with or without its suffix", () => {
    const theirs = row({ senderNickname: "alice#0c08", text: "hi there" });
    const reply = { quotedSender: "alice", quotedSnippet: "hi there" };
    expect(findQuotedMessage([theirs], 1, reply, preview)).toBe(theirs);
  });

  it("returns null when nothing matches", () => {
    const reply = { quotedSender: "carol", quotedSnippet: "hello" };
    expect(findQuotedMessage([row()], 1, reply, preview)).toBeNull();
  });
});

describe("doubleTapReactions", () => {
  function doubleTap(thread: ChatMessage[], target: ChatMessage) {
    const chips = threadReactions(thread).reactionsByMessageID.get(target.id);
    const own = new Set(
      (chips ?? []).filter((c) => c.includesCurrentUser).map((c) => c.emoji),
    );
    for (const emoji of doubleTapReactions(own)) {
      thread.push(
        row({ isMine: true, text: encodeReaction(emoji, target.id) }),
      );
    }
    return threadReactions(thread).reactionsByMessageID.get(target.id);
  }

  it("adds the palette's heart, then takes it back", () => {
    const target = row();
    const thread = [target];
    const [heart] = doubleTapReactions(undefined);
    expect(QUICK_REACTION_PALETTE).toContain(heart);
    expect(doubleTap(thread, target)).toEqual([
      { emoji: heart, count: 1, includesCurrentUser: true },
    ]);
    expect(doubleTap(thread, target)).toBeUndefined();
  });

  it("takes back every reaction of yours and leaves other people's", () => {
    const target = row();
    const thread = [
      target,
      row({ senderID: BOB, text: encodeReaction("👍", target.id) }),
      row({ isMine: true, text: encodeReaction("👍", target.id) }),
      row({ isMine: true, text: encodeReaction("🔥", target.id) }),
    ];
    expect(doubleTap(thread, target)).toEqual([
      { emoji: "👍", count: 1, includesCurrentUser: false },
    ]);
  });
});

describe("replyQuote", () => {
  it("is the header encodeReply writes", () => {
    const quote = replyQuote("alice", "see you\nsoon");
    expect(quote.snippet).toBe("see you soon");
    expect(quote.prefix + "ok").toBe(encodeReply("alice", quote.snippet, "ok"));
  });

  it("shortens the snippet to fit a byte bound", () => {
    const quote = replyQuote("alice", "é".repeat(80), 64);
    expect(utf8ByteLength(quote.prefix)).toBeLessThanOrEqual(64);
    expect(quote.snippet.endsWith("…")).toBe(true);
    expect(parseReply(quote.prefix + "ok")?.quotedSnippet).toBe(quote.snippet);
  });

  it("drops the quote when not even the name fits", () => {
    expect(replyQuote("n".repeat(100), "hello", 64)).toEqual({
      snippet: "",
      prefix: "",
    });
  });

  it("has nothing to quote for an empty preview", () => {
    expect(replyQuote("alice", "  ")).toEqual({ snippet: "", prefix: "" });
  });
});
