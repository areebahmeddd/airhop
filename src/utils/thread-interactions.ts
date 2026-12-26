// Reactions and quoted replies as a thread sees them. Pure, so every rule is
// testable without a screen. The wire forms live in message-interaction.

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

// The palette's heart, byte for byte, so both land on one chip.
const HEART = "❤️";

type ThreadRow = Pick<
  ChatMessage,
  "id" | "text" | "senderID" | "isMine" | "isSystem" | "reactionID" | "status"
>;

// A failed reaction is taken to have reached nobody. It stays hidden and does not
// count, so the next tap adds it rather than taking it back.
function isUnsentReaction(row: ThreadRow): boolean {
  return (
    row.isMine && row.status === "failed" && parseReaction(row.text) !== null
  );
}

// A row Airhop wrote (systemKey) holds Airhop's words rather than the sender's,
// so it neither reacts nor takes reactions.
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

// For a memoized bubble. Every summary rebuilds its arrays, so identity cannot
// tell whether one message's chips changed.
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

// Whether the reaction at `index` takes an earlier one back. That is not news,
// so it neither notifies nor becomes a preview.
export function isRetractedReaction(
  rows: readonly ThreadRow[],
  index: number,
): boolean {
  return reactionOffAfter(rows, index, index);
}

// A reaction is off after an even number of the same emoji from one sender on
// one message, here counted up to `through`.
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

// The newest row that is news. A reaction taken back since is not.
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

// A location peer shows as "name#abcd" here and under the bare name on their own
// phone, so a quote may carry either.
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

// The nearest earlier message from the quoted sender whose snippet is the quoted
// one. Failing that, the nearest that contains it, for a snippet cut differently
// or written in another language. An exact match wins because containment alone
// would take "ok" to a later "check the book".
//
// Null is common: the original may be older than the thread keeps. `wireName` is
// the author's name on the wire, where this phone shows a label of its own.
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
  // Cut to fit. Empty when the reply goes as plain text.
  snippet: string;
  // Counts against the composer's length budget.
  prefix: string;
}

const BODY_PROBE = "x";
const ELLIPSIS = "…";

function headerOf(senderName: string, snippet: string): string {
  const full = encodeReply(senderName, snippet, BODY_PROBE);
  return full === BODY_PROBE ? "" : full.slice(0, -BODY_PROBE.length);
}

// `maxBytes` bounds the header in UTF-8, since a whole DM is one 255-byte field.
// The snippet is cut first, and only a name too long to leave room for one drops
// the quote. matchesQuotedSnippet ignores the ellipsis.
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

// A quote crosses the wire, so it leaves without isolates.
export function quotePreviewText(row: ChatMessage): string {
  return stripIsolates(messagePreviewText(row));
}

// Sending your own reactions again takes them back.
export function doubleTapReactions(
  own: ReadonlySet<string> | undefined,
): readonly string[] {
  return own === undefined || own.size === 0 ? [HEART] : [...own];
}

// A payment takes no reaction: a stray tap would read as an answer to money.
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
