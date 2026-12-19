// bitchat's in-text conventions for reactions, quoted replies, public
// message IDs and Blossom media markers.
//
// None of these is a packet type. Each is ordinary message text that
// bitchat gives meaning to, sent wherever a text message goes: mesh
// broadcast, location channel, DM and group. So the bounds below are the
// receiver's, byte for byte: a reaction this side accepts and bitchat
// refuses shows there as raw text. Reactions are held tighter than that: one
// emoji on an ID-token target, so words pinned onto a message as a reaction
// show as the message they are.
//
// Swift counts in grapheme clusters (`String.count`) and trims with Foundation
// character sets, neither of which JavaScript has. `graphemes` and the two trim
// sets below stand in for them; Hermes has no `Intl.Segmenter`.

import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { isPublicHostname } from "@utils/public-hostname";

import { bytesToBase64Url, tryBase64UrlToBytes } from "../../encoding/base64";

// ---- Constants ----

// The context menu's reaction choices, in bitchat's order.
export const QUICK_REACTION_PALETTE: readonly string[] = [
  "👍",
  "❤️",
  "😂",
  "😮",
  "😢",
  "🔥",
];

// A quoted snippet's bound, in grapheme clusters, ellipsis included.
export const MAX_REPLY_SNIPPET_LENGTH = 80;

// A reaction names its target by this many leading characters of the ID.
export const REACTION_TARGET_PREFIX_LENGTH = 8;

const REACT_PREFIX = "[react:";
// A message ID's leading characters: every client draws its IDs from these
// (UUIDs, hex digests, group keys). Room for a 16-hex peer-ID-length key.
const REACTION_TARGET = /^[0-9A-Za-z_-]{1,16}$/;
// Ample for a ZWJ family or a tagged subdivision flag.
const MAX_REACTION_EMOJI_CODE_POINTS = 16;
// The whole message, counted before any grapheme work, so one padded out with
// combining marks costs nothing to refuse.
const MAX_REACTION_CODE_POINTS = 80;
// The digits and symbols a keycap emoji is built on.
const KEYCAP_BASE = /^[0-9#*]/;

const REPLY_PREFIX = "> @";
const ELLIPSIS = "…";

const MEDIA_MARKER_PREFIX = "[bitchat-media:v1:";
const MEDIA_MARKER_SUFFIX = "]";
// bitchat refuses to seal or open anything larger.
export const REMOTE_MEDIA_MAX_BYTES = 2 * 1024 * 1024;
const MEDIA_DESCRIPTOR_VERSION = 1;
const MAX_MEDIA_URL_LENGTH = 1024;
const MEDIA_KEY_BYTES = 32;
const SHA256_HEX = /^[0-9a-fA-F]{64}$/;

// bitchat's text media lines, written by its BLE file receiver.
const VOICE_PREFIX = "[voice] ";
const IMAGE_PREFIX = "[image] ";
const FILE_PREFIX = "[file] ";
const CASHU_TOKEN = /cashu[AB][A-Za-z0-9\-_+/=]{12}/;

const STABLE_ID_HEX_LENGTH = 32;

// ---- Whitespace, as Foundation defines it ----

// CharacterSet.whitespaces on Apple platforms: Zs, tab, and U+200B, which
// Foundation still counts as a space. All are single UTF-16 units.
const WS = new Set<number>([
  0x09, 0x20, 0xa0, 0x1680, 0x2000, 0x2001, 0x2002, 0x2003, 0x2004, 0x2005,
  0x2006, 0x2007, 0x2008, 0x2009, 0x200a, 0x200b, 0x202f, 0x205f, 0x3000,
]);
// .whitespacesAndNewlines adds U+000A to U+000D, NEL and the two separators.
// Not String.trim(), which also strips U+FEFF and keeps NEL.
const WSNL = new Set<number>([
  ...WS,
  0x0a,
  0x0b,
  0x0c,
  0x0d,
  0x85,
  0x2028,
  0x2029,
]);

// Index scans rather than an anchored `[...]+$` regex, which backtracks
// quadratically over a long inner run of spaces on every message it meets.
function trimSet(text: string, set: ReadonlySet<number>): string {
  let start = 0;
  let end = text.length;
  while (start < end && set.has(text.charCodeAt(start))) start++;
  while (end > start && set.has(text.charCodeAt(end - 1))) end--;
  return start === 0 && end === text.length ? text : text.slice(start, end);
}

function trimWhitespace(text: string): string {
  return trimSet(text, WS);
}

function trimWhitespaceAndNewlines(text: string): string {
  return trimSet(text, WSNL);
}

// ---- Grapheme clusters ----

// UAX #29 extended grapheme clusters, close enough for the bounds here: CR LF,
// controls, Hangul syllables, marks, emoji modifiers and tags, ZWJ emoji
// sequences and flag pairs. Indic conjuncts (GB9c) and Prepend letters are not
// modeled; both only merge what is already in one word.
type Gcb =
  | "cr"
  | "lf"
  | "control"
  | "extend"
  | "zwj"
  | "prepend"
  | "ri"
  | "l"
  | "v"
  | "t"
  | "lv"
  | "lvt"
  | "pict"
  | "other";

const MARK = /\p{M}/u;
const CONTROL = /[\p{Cc}\p{Zl}\p{Zp}\p{Cf}]/u;
const PREPEND = new Set([
  0x0600, 0x0601, 0x0602, 0x0603, 0x0604, 0x0605, 0x06dd, 0x070f, 0x0890,
  0x0891, 0x08e2, 0x110bd, 0x110cd,
]);
// Extended_Pictographic as ranges rather than `\p{Extended_Pictographic}`,
// which not every Hermes build parses. Slightly wider than the property; it
// only decides whether a ZWJ joins, and nothing joins to unassigned points.
const PICTOGRAPHIC: readonly (readonly [number, number])[] = [
  [0x00a9, 0x00a9],
  [0x00ae, 0x00ae],
  [0x203c, 0x203c],
  [0x2049, 0x2049],
  [0x2122, 0x2122],
  [0x2139, 0x2139],
  [0x2194, 0x21aa],
  [0x231a, 0x23ff],
  [0x24c2, 0x24c2],
  [0x25aa, 0x27bf],
  [0x2934, 0x2935],
  [0x2b05, 0x2b55],
  [0x3030, 0x3030],
  [0x303d, 0x303d],
  [0x3297, 0x3297],
  [0x3299, 0x3299],
  [0x1f000, 0x1faff],
  [0x1fc00, 0x1fffd],
];

function isPictographic(cp: number): boolean {
  for (const [lo, hi] of PICTOGRAPHIC) {
    if (cp < lo) return false;
    if (cp <= hi) return true;
  }
  return false;
}

function gcb(cp: number): Gcb {
  if (cp === 0x0d) return "cr";
  if (cp === 0x0a) return "lf";
  if (cp === 0x200d) return "zwj";
  // Cf, but Extend: they must be caught before the control test.
  if (
    cp === 0x200c ||
    (cp >= 0xe0020 && cp <= 0xe007f) ||
    (cp >= 0x1f3fb && cp <= 0x1f3ff) ||
    cp === 0xff9e ||
    cp === 0xff9f
  ) {
    return "extend";
  }
  if (PREPEND.has(cp)) return "prepend";
  if (cp >= 0x1f1e6 && cp <= 0x1f1ff) return "ri";
  if ((cp >= 0x1100 && cp <= 0x115f) || (cp >= 0xa960 && cp <= 0xa97c)) {
    return "l";
  }
  if ((cp >= 0x1160 && cp <= 0x11a7) || (cp >= 0xd7b0 && cp <= 0xd7c6)) {
    return "v";
  }
  if ((cp >= 0x11a8 && cp <= 0x11ff) || (cp >= 0xd7cb && cp <= 0xd7fb)) {
    return "t";
  }
  if (cp >= 0xac00 && cp <= 0xd7a3) {
    return (cp - 0xac00) % 28 === 0 ? "lv" : "lvt";
  }
  const ch = String.fromCodePoint(cp);
  if (MARK.test(ch)) return "extend";
  if (CONTROL.test(ch)) return "control";
  if (isPictographic(cp)) return "pict";
  return "other";
}

function isBreakControl(c: Gcb): boolean {
  return c === "cr" || c === "lf" || c === "control";
}

// Whether a code point attaches to the cluster before it whatever that is,
// so a literal match that it follows is not a match of whole characters.
function extendsPrevious(text: string, index: number): boolean {
  const cp = text.codePointAt(index);
  if (cp === undefined) return false;
  const c = gcb(cp);
  return c === "extend" || c === "zwj";
}

const PRINTABLE_ASCII = /^[\x20-\x7e]*$/;

// Splits `text` into the clusters Swift's `Character` iterates.
export function graphemes(text: string): string[] {
  if (PRINTABLE_ASCII.test(text)) return text.split("");
  const out: string[] = [];
  let current = "";
  let prev: Gcb | null = null;
  let regionalRun = 0;
  // Inside `ExtPict Extend*` or `ExtPict Extend* ZWJ`, where GB11 joins.
  let emojiChain = false;
  for (const ch of text) {
    const next = gcb(ch.codePointAt(0) ?? 0);
    if (prev !== null && !joins(prev, next, regionalRun, emojiChain)) {
      out.push(current);
      current = "";
      regionalRun = 0;
      emojiChain = false;
    }
    current += ch;
    regionalRun = next === "ri" ? regionalRun + 1 : 0;
    if (next === "pict") emojiChain = true;
    else if (next !== "extend" && next !== "zwj") emojiChain = false;
    prev = next;
  }
  if (current.length > 0) out.push(current);
  return out;
}

function joins(
  prev: Gcb,
  next: Gcb,
  regionalRun: number,
  emojiChain: boolean,
): boolean {
  if (prev === "cr" && next === "lf") return true;
  if (isBreakControl(prev) || isBreakControl(next)) return false;
  if (prev === "l") {
    if (next === "l" || next === "v" || next === "lv" || next === "lvt") {
      return true;
    }
  }
  if ((prev === "lv" || prev === "v") && (next === "v" || next === "t")) {
    return true;
  }
  if ((prev === "lvt" || prev === "t") && next === "t") return true;
  if (next === "extend" || next === "zwj") return true;
  if (prev === "prepend") return true;
  if (prev === "zwj" && next === "pict" && emojiChain) return true;
  return prev === "ri" && next === "ri" && regionalRun % 2 === 1;
}

function characterCount(text: string): number {
  return graphemes(text).length;
}

function characterPrefix(text: string, count: number): string {
  return graphemes(text).slice(0, count).join("");
}

// Swift's `hasPrefix`, which compares whole characters: "> @" does not prefix
// "> @́", whose third character is an accented at sign.
function hasCharacterPrefix(text: string, prefix: string): boolean {
  return text.startsWith(prefix) && !extendsPrevious(text, prefix.length);
}

// The first `needle` in `text` that is whole characters, or -1.
function indexOfCharacters(text: string, needle: string): number {
  let at = text.indexOf(needle);
  while (at !== -1 && extendsPrevious(text, at + needle.length)) {
    at = text.indexOf(needle, at + 1);
  }
  return at;
}

// A line feed that is a character of its own. CR LF is one character in Swift,
// so `firstIndex(of: "\n")` passes over it.
function firstBareNewline(text: string): number {
  let at = text.indexOf("\n");
  while (at > 0 && text.charCodeAt(at - 1) === 0x0d) {
    at = text.indexOf("\n", at + 1);
  }
  return at;
}

// Swift's `unicodeScalars.count`.
function codePointCount(text: string): number {
  return [...text].length;
}

const utf8 = new TextEncoder();
const strictUtf8 = new TextDecoder("utf-8", { fatal: true });

// ---- Reactions ----

export interface ParsedReaction {
  // As sent, not case-folded: bitchat matches it case-insensitively.
  targetShortID: string;
  emoji: string;
}

// The prefix of a message ID that a reaction carries.
export function reactionShortID(messageID: string): string {
  return characterPrefix(messageID, REACTION_TARGET_PREFIX_LENGTH);
}

// Whether a reaction to this message would parse: an ID from the wire may hold
// characters the target grammar refuses, and the reaction would then show as
// its raw line.
export function isReactionTarget(messageID: string): boolean {
  return REACTION_TARGET.test(reactionShortID(messageID));
}

// `[react:<id8>:<emoji>]`. There is no removal form: the same token again from
// the same sender takes the reaction back (see aggregateReactions).
export function encodeReaction(emoji: string, targetMessageID: string): string {
  const cleanEmoji = trimWhitespaceAndNewlines(emoji);
  return `${REACT_PREFIX}${reactionShortID(targetMessageID)}:${cleanEmoji}]`;
}

// A message that is a reaction and nothing else, surrounding whitespace aside.
export function parseReaction(content: string): ParsedReaction | null {
  // bitchat's fast path skips only ASCII space, tab, LF and CR before
  // deciding, so a leading vertical tab or form feed rejects the message even
  // though the trim below would remove it. Non-ASCII whitespace falls through
  // to the trim.
  let start = 0;
  while (start < content.length) {
    const c = content.charCodeAt(start);
    if (c !== 0x20 && c !== 0x09 && c !== 0x0a && c !== 0x0d) break;
    start++;
  }
  if (start >= content.length) return null;
  const first = content.charCodeAt(start);
  if (first < 0x80 && first !== 0x5b) return null;
  if (first === 0x5b && !content.startsWith(REACT_PREFIX, start)) return null;
  // Two UTF-16 units per code point at most, so a long text skips the count.
  if (content.length > MAX_REACTION_CODE_POINTS * 2) return null;
  if (!content.includes(REACT_PREFIX)) return null;
  if (codePointCount(content) > MAX_REACTION_CODE_POINTS) return null;

  const inner = reactionEnvelopeInner(content);
  if (inner === null) return null;
  const sep = inner.indexOf(":");
  if (sep === -1) return null;
  const targetShortID = inner.slice(0, sep);
  const emoji = inner.slice(sep + 1);
  if (!REACTION_TARGET.test(targetShortID) || !isReactionEmoji(emoji)) {
    return null;
  }
  return { targetShortID, emoji };
}

// A line framed as a reaction, well formed or not. A mention inside one is
// never taken at its word, since its fields are whatever the sender typed:
// `[react:@me:👍]` is refused as a reaction yet must not ping anyone.
export function isReactionEnvelope(content: string): boolean {
  if (!content.includes(REACT_PREFIX)) return false;
  const inner = reactionEnvelopeInner(content);
  return inner !== null && inner.includes(":") && !inner.includes("]");
}

// What sits between `[react:` and the closing bracket of a one-line message.
function reactionEnvelopeInner(content: string): string | null {
  const trimmed = trimWhitespaceAndNewlines(content);
  if (
    !trimmed.startsWith(REACT_PREFIX) ||
    !trimmed.endsWith("]") ||
    /[\n\r]/.test(trimmed)
  ) {
    return null;
  }
  return trimmed.slice(REACT_PREFIX.length, -1);
}

// One emoji, as a chip shows it: a single grapheme of pictographs (regional
// indicators and skin tones among them) and the components that join them,
// holding a pictograph or a keycap. "FREE" and "t.me" are text, whatever they
// are sent as.
function isReactionEmoji(emoji: string): boolean {
  const points = Array.from(emoji, (ch) => ch.codePointAt(0) ?? 0);
  if (points.length === 0 || points.length > MAX_REACTION_EMOJI_CODE_POINTS) {
    return false;
  }
  const keycap = KEYCAP_BASE.test(emoji) && points.includes(0x20e3);
  let pictograph = false;
  for (let i = 0; i < points.length; i++) {
    const cp = points[i];
    if (isPictographic(cp)) pictograph = true;
    else if (!isEmojiComponent(cp) && !(i === 0 && keycap)) return false;
  }
  return (pictograph || keycap) && graphemes(emoji).length === 1;
}

// What an emoji sequence joins its pictographs with: variation selector 16,
// ZWJ, the keycap mark and tag characters.
function isEmojiComponent(cp: number): boolean {
  return (
    cp === 0xfe0f ||
    cp === 0x200d ||
    cp === 0x20e3 ||
    (cp >= 0xe0020 && cp <= 0xe007f)
  );
}

// ---- Public message IDs ----

// bitchat's ID for a public mesh message, which carries none on the wire:
// every phone derives it from the signed fields. The sender's 16-hex peer ID,
// the packet timestamp in milliseconds, and the text with surrounding
// whitespace trimmed (the radio copy is untrimmed, the bridged copy trimmed).
export function meshMessageStableID(
  senderIDHex: string,
  timestampMs: number,
  content: string,
): string {
  const input = `${senderIDHex.toLowerCase()}|${Math.trunc(timestampMs)}|${trimWhitespaceAndNewlines(content)}`;
  return bytesToHex(sha256(utf8.encode(input))).slice(0, STABLE_ID_HEX_LENGTH);
}

// Every lowercased short ID a reaction to this message may carry: its own ID's,
// plus each alias's (a public mesh message's stable ID, when the row is keyed
// by something else).
export function reactionTargetKeys(
  messageID: string,
  aliasIDs: readonly string[] = [],
): string[] {
  const keys = [reactionShortID(messageID).toLowerCase()];
  for (const alias of aliasIDs) {
    const key = reactionShortID(alias).toLowerCase();
    if (!keys.includes(key)) keys.push(key);
  }
  return keys;
}

// ---- Reaction aggregation ----

export interface ReactionTimelineEntry {
  id: string;
  content: string;
  // The sender, stable within the conversation: a peer ID, or the nickname
  // when there is none. Ignored when `isMine`.
  actorKey: string;
  isMine: boolean;
  // System lines neither react nor take reactions.
  isSystem?: boolean;
  // Other full IDs a reaction may name this message by (reactionTargetKeys).
  aliasIDs?: readonly string[];
}

export interface AggregatedReaction {
  emoji: string;
  count: number;
  includesCurrentUser: boolean;
}

export interface ReactionSummary {
  reactionsByMessageID: Map<string, AggregatedReaction[]>;
  // Reaction messages to keep out of the timeline: every one, including those
  // whose target is not loaded, so the raw token never shows.
  hiddenMessageIDs: Set<string>;
}

// All of this user's identities count as one reactor.
const ME = "me";

function actorOf(entry: ReactionTimelineEntry): string {
  return entry.isMine ? ME : `peer:${entry.actorKey}`;
}

// Emoji compare as Swift strings do, by canonical equivalence.
function emojiKey(emoji: string): string {
  return emoji.normalize("NFC");
}

// Each (sender, emoji) toggles: the first token adds the reaction, the next
// removes it, and so on. One sender may hold several different emoji on one
// message; they do not replace each other. Chips keep the order their emoji
// were first added, and a later message wins a short-ID collision.
export function aggregateReactions(
  entries: readonly ReactionTimelineEntry[],
): ReactionSummary {
  const targetByKey = new Map<string, string>();
  const parsed = new Map<ReactionTimelineEntry, ParsedReaction | null>();
  for (const entry of entries) {
    if (entry.isSystem === true) continue;
    const reaction = parseReaction(entry.content);
    parsed.set(entry, reaction);
    if (reaction !== null) continue;
    for (const key of reactionTargetKeys(entry.id, entry.aliasIDs)) {
      targetByKey.set(key, entry.id);
    }
  }

  const actorsByTarget = new Map<string, Map<string, Set<string>>>();
  const orderByTarget = new Map<string, string[]>();
  const hiddenMessageIDs = new Set<string>();

  for (const entry of entries) {
    const reaction = parsed.get(entry);
    if (reaction === undefined || reaction === null) continue;
    hiddenMessageIDs.add(entry.id);
    const target = targetByKey.get(reaction.targetShortID.toLowerCase());
    if (target === undefined) continue;

    const emoji = emojiKey(reaction.emoji);
    const actor = actorOf(entry);
    let byEmoji = actorsByTarget.get(target);
    if (byEmoji === undefined) {
      byEmoji = new Map();
      actorsByTarget.set(target, byEmoji);
    }
    const actors = byEmoji.get(emoji) ?? new Set<string>();
    if (actors.has(actor)) {
      actors.delete(actor);
    } else {
      actors.add(actor);
      const order = orderByTarget.get(target) ?? [];
      if (!order.includes(emoji)) order.push(emoji);
      orderByTarget.set(target, order);
    }
    if (actors.size === 0) byEmoji.delete(emoji);
    else byEmoji.set(emoji, actors);
  }

  const reactionsByMessageID = new Map<string, AggregatedReaction[]>();
  for (const [target, byEmoji] of actorsByTarget) {
    const items: AggregatedReaction[] = [];
    for (const emoji of orderByTarget.get(target) ?? []) {
      const actors = byEmoji.get(emoji);
      if (actors === undefined || actors.size === 0) continue;
      items.push({
        emoji,
        count: actors.size,
        includesCurrentUser: actors.has(ME),
      });
    }
    if (items.length > 0) reactionsByMessageID.set(target, items);
  }
  return { reactionsByMessageID, hiddenMessageIDs };
}

// Whether a reaction that just arrived took one back, so it should neither
// notify nor become the conversation's preview. `actorContents` is the text of
// every message the same sender has in the conversation, the new one included.
export function isReactionToggleOff(
  content: string,
  actorContents: Iterable<string>,
): boolean {
  const reaction = parseReaction(content);
  if (reaction === null) return false;
  const target = reaction.targetShortID.toLowerCase();
  const emoji = emojiKey(reaction.emoji);
  let count = 0;
  for (const text of actorContents) {
    const candidate = parseReaction(text);
    if (
      candidate !== null &&
      candidate.targetShortID.toLowerCase() === target &&
      emojiKey(candidate.emoji) === emoji
    ) {
      count++;
    }
  }
  return count > 0 && count % 2 === 0;
}

// ---- Quoted replies ----

export interface ParsedReply {
  quotedSender: string;
  quotedSnippet: string;
  body: string;
}

// `> @sender: snippet` up to the first line feed, then the body. All three
// parts must be non-empty, or the message is plain text.
export function parseReply(content: string): ParsedReply | null {
  if (!hasCharacterPrefix(content, REPLY_PREFIX)) return null;
  const newline = firstBareNewline(content);
  if (newline === -1) return null;
  const header = content.slice(REPLY_PREFIX.length, newline);
  const colon = indexOfCharacters(header, ": ");
  if (colon === -1) return null;
  const quotedSender = trimWhitespace(header.slice(0, colon));
  // Trimmed of spaces only, so a CR before a CR LF stays in the snippet,
  // exactly as bitchat leaves it.
  const quotedSnippet = trimWhitespace(header.slice(colon + 2));
  const body = trimWhitespaceAndNewlines(content.slice(newline + 1));
  if (quotedSender.length === 0 || quotedSnippet.length === 0) return null;
  if (body.length === 0) return null;
  return { quotedSender, quotedSnippet, body };
}

// One line for the quote: line breaks become spaces, the ends are trimmed, and
// anything past 80 characters is cut to 79 and an ellipsis. Pass the preview
// text (previewOf), not the raw message, so a photo quotes as its label.
export function makeReplySnippet(previewText: string): string {
  const collapsed = collapseLineBreaks(previewText);
  const chars = graphemes(collapsed);
  if (chars.length <= MAX_REPLY_SNIPPET_LENGTH) return collapsed;
  return chars.slice(0, MAX_REPLY_SNIPPET_LENGTH - 1).join("") + ELLIPSIS;
}

// The text of a reply. The quoted name loses its line breaks, every ": " (so
// the header still splits at the right colon) and any leading "> "; with no
// name or no snippet left, the body goes alone.
export function encodeReply(
  quotedSender: string,
  snippet: string,
  body: string,
): string {
  let sender = trimWhitespaceAndNewlines(
    quotedSender.replace(/\r\n|\n|\r/g, ""),
  );
  while (sender.includes(": ")) sender = sender.split(": ").join(" ");
  while (hasCharacterPrefix(sender, "> ")) {
    sender = trimWhitespace(sender.slice(2));
  }
  sender = trimWhitespaceAndNewlines(sender);
  const cleanSnippet = makeReplySnippet(snippet);
  const cleanBody = trimWhitespaceAndNewlines(body);
  if (sender.length === 0 || cleanSnippet.length === 0) return cleanBody;
  return `${REPLY_PREFIX}${sender}: ${cleanSnippet}\n${cleanBody}`;
}

// Whether `content` is the message a quote points at: the snippet, less any
// trailing ellipsis, appears in its preview text or its raw body, ignoring
// case. Pair it with a case-insensitive sender match and search backward from
// the reply.
export function matchesQuotedSnippet(
  snippet: string,
  content: string,
  previewText: string,
): boolean {
  const needle = (
    snippet.endsWith(ELLIPSIS) ? snippet.slice(0, -ELLIPSIS.length) : snippet
  ).toLowerCase();
  if (needle.length === 0) return false;
  if (previewText.toLowerCase().includes(needle)) return true;
  const body = parseReply(content)?.body ?? content;
  return body.toLowerCase().includes(needle);
}

function collapseLineBreaks(text: string): string {
  return trimWhitespaceAndNewlines(text.replace(/\r\n|\n|\r/g, " "));
}

// ---- Previews ----

// What a message reads as in a preview or a quote. The caller turns the
// non-text kinds into localized labels; bitchat sends its labels in the
// user's language, except "Cashu ecash", which it never translates.
export type MessagePreview =
  | { kind: "reaction"; emoji: string }
  | { kind: "remote-media"; media: RemoteMediaInfo }
  | { kind: "voice" }
  | { kind: "photo" }
  | { kind: "file" }
  | { kind: "cashu" }
  | { kind: "text"; text: string };

// A reply previews as its body, so quoting a reply never nests.
export function previewOf(content: string): MessagePreview {
  const reaction = parseReaction(content);
  if (reaction !== null) return { kind: "reaction", emoji: reaction.emoji };
  const body = parseReply(content)?.body ?? content;
  const media = parseRemoteMediaMarker(body);
  if (media !== null) return { kind: "remote-media", media };
  // A marker this side cannot read still carries a key, so it is never shown
  // as text.
  if (hasRemoteMediaMarkerPrefix(body)) return { kind: "file" };
  if (hasCharacterPrefix(body, VOICE_PREFIX)) return { kind: "voice" };
  if (hasCharacterPrefix(body, IMAGE_PREFIX)) return { kind: "photo" };
  if (hasCharacterPrefix(body, FILE_PREFIX)) return { kind: "file" };
  if (CASHU_TOKEN.test(body)) return { kind: "cashu" };
  return { kind: "text", text: collapseLineBreaks(body) };
}

// ---- Remote media marker ----

export type RemoteMediaKind = "image" | "audio" | "file";

// What a placeholder may show. The URL and key stay out of it: the marker is
// a capability to the plaintext.
export interface RemoteMediaInfo {
  kind: RemoteMediaKind;
  mimeType: string;
  sizeBytes: number;
  fileName: string;
}

// Everything the marker carries: where the ciphertext is, the key that opens
// it, and the digests that prove both halves.
export interface RemoteMediaDescriptor extends RemoteMediaInfo {
  url: string;
  key: Uint8Array;
  cipherSha256: string;
  plainSha256: string;
}

// A message that is only `[bitchat-media:v1:<base64url JSON>]`, validated as
// bitchat validates it before it renders one: version 1, an HTTPS URL on a
// public host, a 32-byte key, two SHA-256 digests, and a size in (0, 2 MiB].
export function parseRemoteMediaDescriptor(
  content: string,
): RemoteMediaDescriptor | null {
  const trimmed = trimWhitespaceAndNewlines(content);
  if (
    !hasCharacterPrefix(trimmed, MEDIA_MARKER_PREFIX) ||
    !trimmed.endsWith(MEDIA_MARKER_SUFFIX)
  ) {
    return null;
  }
  const payload = trimmed.slice(
    MEDIA_MARKER_PREFIX.length,
    -MEDIA_MARKER_SUFFIX.length,
  );
  const bytes = decodeLenientBase64Url(payload);
  if (bytes === null || bytes.length === 0) return null;

  let json: unknown;
  try {
    json = JSON.parse(strictUtf8.decode(bytes));
  } catch {
    return null;
  }
  if (typeof json !== "object" || json === null) return null;
  const d = json as Record<string, unknown>;
  const { v, u, k, h, p, m, n, s } = d;
  if (v !== MEDIA_DESCRIPTOR_VERSION) return null;
  if (typeof u !== "string" || !isRemoteHttpsURL(u)) return null;
  if (typeof k !== "string") return null;
  const key = decodeLenientBase64Url(k);
  if (key === null || key.length !== MEDIA_KEY_BYTES) return null;
  if (typeof h !== "string" || !SHA256_HEX.test(h)) return null;
  if (typeof p !== "string" || !SHA256_HEX.test(p)) return null;
  if (typeof m !== "string" || typeof n !== "string") return null;
  if (typeof s !== "number" || !Number.isInteger(s)) return null;
  if (s <= 0 || s > REMOTE_MEDIA_MAX_BYTES) return null;

  const mime = m.toLowerCase();
  const kind: RemoteMediaKind = mime.startsWith("image/")
    ? "image"
    : mime.startsWith("audio/")
      ? "audio"
      : "file";
  return {
    kind,
    mimeType: m,
    sizeBytes: s,
    fileName: n,
    url: u,
    key,
    cipherSha256: h.toLowerCase(),
    plainSha256: p.toLowerCase(),
  };
}

// The marker for a file this node shared, keys sorted as bitchat's encoder
// sorts them. The caller has the descriptor from its own upload, so it is not
// validated again here; the parser is what guards what arrives.
export function encodeRemoteMediaMarker(media: RemoteMediaDescriptor): string {
  const json = JSON.stringify({
    h: media.cipherSha256,
    k: bytesToBase64Url(media.key),
    m: media.mimeType,
    n: media.fileName,
    p: media.plainSha256,
    s: media.sizeBytes,
    u: media.url,
    v: MEDIA_DESCRIPTOR_VERSION,
  });
  return `${MEDIA_MARKER_PREFIX}${bytesToBase64Url(utf8.encode(json))}${MEDIA_MARKER_SUFFIX}`;
}

export function parseRemoteMediaMarker(
  content: string,
): RemoteMediaInfo | null {
  const media = parseRemoteMediaDescriptor(content);
  if (media === null) return null;
  media.key.fill(0);
  const { kind, mimeType, sizeBytes, fileName } = media;
  return { kind, mimeType, sizeBytes, fileName };
}

// bitchat never copies a message that even starts like a marker, valid or
// not, so the key cannot reach the clipboard. The same test suits Airhop's
// copy and share actions.
export function hasRemoteMediaMarkerPrefix(content: string): boolean {
  const body = parseReply(content)?.body ?? content;
  return trimWhitespaceAndNewlines(body).startsWith(MEDIA_MARKER_PREFIX);
}

// bitchat's base64url decoder: either alphabet, trailing padding optional,
// nothing else. atob alone would also skip whitespace.
const BASE64_ANY = /^[A-Za-z0-9+/\-_]*=*$/;

function decodeLenientBase64Url(text: string): Uint8Array | null {
  if (!BASE64_ANY.test(text)) return null;
  const unpadded = text.replace(/=+$/, "");
  if (unpadded.length % 4 === 1) return null;
  return tryBase64UrlToBytes(unpadded);
}

// The host of a `URL(string:)` with an https scheme, no user or password, and
// a public host, or null. Lowercased first, as bitchat reads `url.host` before
// its host rule.
export function remoteHttpsHost(raw: string): string | null {
  if (characterCount(raw) > MAX_MEDIA_URL_LENGTH) return null;
  // URL(string:) refuses spaces and controls outright.
  if (/[\s\p{Cc}]/u.test(raw)) return null;
  const match = /^https:\/\/([^/?#]*)/i.exec(raw);
  if (match === null) return null;
  const authority = match[1];
  if (authority.includes("@")) return null;
  const host = authority.replace(/:\d*$/, "").toLowerCase();
  return isPublicHostname(host) ? host : null;
}

export function isRemoteHttpsURL(raw: string): boolean {
  return remoteHttpsHost(raw) !== null;
}

// ---- Reply-aware content keys ----

// bitchat's nickname cap plus a "#abcd" suffix, the longest name a quote
// header honestly carries.
const MAX_QUOTED_SENDER_UTF8_BYTES = 255 + 5;
// Eight code points per snippet character leaves room for any real emoji.
const MAX_QUOTED_SNIPPET_CODE_POINTS = MAX_REPLY_SNIPPET_LENGTH * 8;
const MAX_REPLY_HEADER_CODE_POINTS =
  REPLY_PREFIX.length +
  MAX_QUOTED_SENDER_UTF8_BYTES +
  2 +
  MAX_QUOTED_SNIPPET_CODE_POINTS +
  2;

// A reply whose header is no longer than a real one could be: the name fits a
// nickname, the snippet fits makeReplySnippet, and the header holds at most
// two characters of padding beyond them. Anything else is judged as plain
// text, so a forged header cannot carry a payload past a content check.
export function parseBoundedReply(content: string): ParsedReply | null {
  if (!content.startsWith(REPLY_PREFIX)) return null;
  const parsed = parseReply(content);
  if (parsed === null) return null;
  const header = content.slice(0, firstBareNewline(content));
  const headerCodePoints = codePointCount(header);
  if (headerCodePoints > MAX_REPLY_HEADER_CODE_POINTS) return null;
  if (utf8.encode(header).length >= MAX_REPLY_HEADER_CODE_POINTS * 4) {
    return null;
  }
  if (
    utf8.encode(parsed.quotedSender).length > MAX_QUOTED_SENDER_UTF8_BYTES ||
    characterCount(parsed.quotedSnippet) > MAX_REPLY_SNIPPET_LENGTH ||
    codePointCount(parsed.quotedSnippet) > MAX_QUOTED_SNIPPET_CODE_POINTS
  ) {
    return null;
  }
  const expected =
    REPLY_PREFIX.length +
    codePointCount(parsed.quotedSender) +
    2 +
    codePointCount(parsed.quotedSnippet);
  if (headerCodePoints > expected + 2) return null;
  return parsed;
}

// A flood-limit content key that sees a bounded reply as its three parts, so
// a long quoted name cannot fill the normalizer's prefix and make different
// replies to one message share a bucket. `normalize` is the plain-text key
// (publicContentKey's normalization). The "r:" and "h:" prefixes keep the two
// shapes from ever colliding.
export function replyAwareContentKey(
  text: string,
  normalize: (text: string) => string,
): string {
  const reply = parseBoundedReply(text);
  if (reply === null) return `h:${normalize(text)}`;
  return `r:${JSON.stringify([
    normalize(reply.quotedSender),
    normalize(reply.quotedSnippet),
    normalize(reply.body),
  ])}`;
}
