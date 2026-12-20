// Reactions and quoted replies as a thread sees them: which rows are reactions
// (never drawn as bubbles), the chips each message carries, which rows take a
// reaction, the message a quote points at, and the quote header a reply sends.
// Pure, so every rule is testable without a screen; the wire forms live in
// message-interaction.

import {
  aggregateReactions,
  encodeReply,
  isReactionTarget,
  isReactionToggleOff,
  makeReplySnippet,
  matchesQuotedSnippet,
  parseReaction,
  type AggregatedReaction,
  type ParsedReply,
  type ReactionSummary,
  type ReactionTimelineEntry,
} from "@core/mesh/wire/message-interaction";
import { mayContainToken } from "@core/payments/cashu";
import { stripIsolates } from "@i18n";
import type { ChatMessage } from "@store/chat-store";
import { messagePreviewText } from "./message-preview";
import { reactionTargetID } from "./message-reactions";
import { truncateToUtf8Bytes, utf8ByteLength } from "./utf8-budget";

type ThreadRow = Pick<
  ChatMessage,
  "id" | "text" | "senderID" | "isMine" | "isSystem" | "reactionID" | "status"
>;

// A reaction of this phone's that failed is taken to have reached nobody, so
// it stays hidden but does not count, in the thread or the chat list: the chip
// shows what peers were known to get, and the next tap adds the reaction
// rather than taking it back.
function isUnsentReaction(row: ThreadRow): boolean {
  return (
    row.isMine && row.status === "failed" && parseReaction(row.text) !== null
  );
}

// The visible thread, aggregated. A row Airhop wrote (systemKey) holds Airhop's
// words rather than the sender's, so it is a system line here too: it neither
// reacts nor takes reactions.
export function threadReactions(
  rows: readonly (ThreadRow & Pick<ChatMessage, "systemKey">)[],
): ReactionSummary {
  const unsent = rows.filter(isUnsentReaction);
  const counted =
    unsent.length === 0 ? rows : rows.filter((row) => !unsent.includes(row));
  const entries: ReactionTimelineEntry[] = counted.map((row) => {
    const target = reactionTargetID(row);
    return {
      id: row.id,
      content: row.text,
      actorKey: row.senderID,
      isMine: row.isMine,
      isSystem: row.isSystem === true || row.systemKey !== undefined,
      ...(target !== row.id ? { aliasIDs: [target] } : {}),
    };
  });
  const summary = aggregateReactions(entries);
  for (const row of unsent) summary.hiddenMessageIDs.add(row.id);
  return summary;
}

// For a memoized bubble: a new summary rebuilds every array, so identity says
// nothing about whether one message's chips changed.
export function sameReactions(
  a: readonly AggregatedReaction[] | undefined,
  b: readonly AggregatedReaction[] | undefined,
): boolean {
  if (a === b) return true;
  if (a === undefined || b === undefined || a.length !== b.length) {
    return false;
  }
  return a.every(
    (r, i) =>
      r.emoji === b[i].emoji &&
      r.count === b[i].count &&
      r.includesCurrentUser === b[i].includesCurrentUser,
  );
}

// Whether the reaction at `index` takes one back: the same sender's same
// emoji on the same message an even number of times up to and including it.
// Such a row is not news, so it neither notifies nor becomes a preview.
export function isRetractedReaction(
  rows: readonly ThreadRow[],
  index: number,
): boolean {
  return reactionOffAfter(rows, index, index);
}

// Whether the reaction at `index` is off once the rows up to `through` are
// counted.
function reactionOffAfter(
  rows: readonly ThreadRow[],
  index: number,
  through: number,
): boolean {
  const row = rows[index];
  if (row === undefined || row.isSystem === true) return false;
  if (parseReaction(row.text) === null) return false;
  const actorContents: string[] = [];
  for (let i = 0; i <= through; i++) {
    const other = rows[i];
    if (other.isSystem === true) continue;
    const sameActor = row.isMine
      ? other.isMine
      : !other.isMine && other.senderID === row.senderID;
    if (sameActor) actorContents.push(other.text);
  }
  return isReactionToggleOff(row.text, actorContents);
}

// The message a conversation row previews: the newest that is news. A
// reaction counts only while it stands: one added and taken back since leaves
// nothing to report.
export function previewRow<T extends ThreadRow>(
  thread: readonly T[],
): T | undefined {
  const rows = thread.some(isUnsentReaction)
    ? thread.filter((row) => !isUnsentReaction(row))
    : thread;
  const last = rows.length - 1;
  for (let i = last; i >= 0; i--) {
    if (!reactionOffAfter(rows, i, i) && !reactionOffAfter(rows, i, last)) {
      return rows[i];
    }
  }
  return undefined;
}

// A location peer is shown as "name#abcd", while the sender's own copy of
// their message carries the bare name, so a quote written on one side names
// the sender the other way round.
const NAME_SUFFIX = /#[0-9a-f]{4}$/i;

function nameKey(name: string): string {
  return name.normalize("NFC").toLowerCase();
}

function senderMatches(quoted: string, nickname: string): boolean {
  const a = nameKey(quoted);
  const b = nameKey(nickname);
  return (
    a === b ||
    a.replace(NAME_SUFFIX, "") === b ||
    a === b.replace(NAME_SUFFIX, "")
  );
}

// The message a quote points at: the nearest one before the reply from the
// quoted sender whose own snippet is the quoted one, else the nearest whose
// preview or body holds it (a snippet written in another language, or cut
// differently). Containment alone would take "ok" to a later "check the book".
// Null when nothing matches, which is common: the original may be older than
// the thread keeps.
// `wireName` is the name a row's author goes by on the wire, when this phone
// shows them under a label of its own.
export function findQuotedMessage<
  T extends Pick<ChatMessage, "text" | "senderNickname" | "isSystem">,
>(
  rows: readonly T[],
  replyIndex: number,
  reply: Pick<ParsedReply, "quotedSender" | "quotedSnippet">,
  previewText: (row: T) => string,
  wireName: (row: T) => string = (row) => row.senderNickname,
): T | null {
  const quoted = reply.quotedSnippet.toLowerCase();
  let nearest: T | null = null;
  for (let i = Math.min(replyIndex, rows.length) - 1; i >= 0; i--) {
    const row = rows[i];
    if (row.isSystem === true) continue;
    if (
      !senderMatches(reply.quotedSender, row.senderNickname) &&
      !senderMatches(reply.quotedSender, wireName(row))
    ) {
      continue;
    }
    const preview = previewText(row);
    if (makeReplySnippet(preview).toLowerCase() === quoted) return row;
    if (
      nearest === null &&
      matchesQuotedSnippet(reply.quotedSnippet, row.text, preview)
    ) {
      nearest = row;
    }
  }
  return nearest;
}

export interface ReplyQuote {
  // What goes to encodeReply, already cut to fit; empty when the quote does
  // not fit at all and the reply goes as plain text.
  snippet: string;
  // The header the body will follow, for the composer's length budget.
  prefix: string;
}

const BODY_PROBE = "x";
const ELLIPSIS = "…";

function headerOf(senderName: string, snippet: string): string {
  const full = encodeReply(senderName, snippet, BODY_PROBE);
  return full === BODY_PROBE ? "" : full.slice(0, -BODY_PROBE.length);
}

// The quote a reply carries. `maxBytes` bounds the header in UTF-8, for a DM
// whose whole message is a 255-byte field: the snippet gives way first, cut
// to a shorter one ending in an ellipsis (which matchesQuotedSnippet ignores),
// and only a name too long to leave room for any snippet drops the quote.
export function replyQuote(
  senderName: string,
  previewText: string,
  maxBytes = Number.POSITIVE_INFINITY,
): ReplyQuote {
  const snippet = makeReplySnippet(previewText);
  const prefix = headerOf(senderName, snippet);
  if (prefix === "") return { snippet: "", prefix: "" };
  if (utf8ByteLength(prefix) <= maxBytes) return { snippet, prefix };
  const over = utf8ByteLength(prefix) - maxBytes;
  const room = utf8ByteLength(snippet) - over - utf8ByteLength(ELLIPSIS);
  if (room <= 0) return { snippet: "", prefix: "" };
  const shorter = truncateToUtf8Bytes(snippet, room).trimEnd();
  if (shorter.length === 0) return { snippet: "", prefix: "" };
  const cut = shorter + ELLIPSIS;
  const cutPrefix = headerOf(senderName, cut);
  return utf8ByteLength(cutPrefix) <= maxBytes && cutPrefix !== ""
    ? { snippet: cut, prefix: cutPrefix }
    : { snippet: "", prefix: "" };
}

// What a quote of this row reads as: its one-line preview, a photo or a voice
// note by its label. It crosses the wire, so it leaves without isolates.
export function quotePreviewText(row: ChatMessage): string {
  return stripIsolates(messagePreviewText(row));
}

// Reactions go on somebody's words. Not on a row Airhop wrote, a live stream
// still in progress, or a payment, where a stray tap would read as an answer
// to money.
export function canReactTo(row: ChatMessage): boolean {
  return (
    row.isSystem !== true &&
    row.systemKey === undefined &&
    row.liveVideo === undefined &&
    // Peers never got it, so a reaction would point at nothing.
    row.status !== "failed" &&
    !mayContainToken(row.text) &&
    isReactionTarget(reactionTargetID(row))
  );
}
