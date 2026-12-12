// Action lines (/hug, /slap and the screenshot notice) this app or bitchat
// could have produced, recognized on receipt.
//
// An action renders centered and italic with no sender name, one shade off a
// system row. Matching on "starts and ends with *" would let any peer put any
// words in that styling. So only the exact templates the composer emits
// qualify, the actor must be the wire sender, and both must be names that show
// every character they hold and carry no link. Anything else is a normal bubble
// under the sender's real name.
//
// The text on the wire is bitchat's fixed English, which it matches by
// substring, so none of it is ever translated. Both sides are NFC-normalized
// before comparing: a nickname stored normalized never equals the decomposed
// spelling another keyboard put in the message.

import type { ChatMessage } from "@store/chat-store";
import { systemRow } from "./message-text";

const TEMPLATES = [
  { emoji: "🫂", verb: "hugs", suffix: "" },
  { emoji: "🐟", verb: "slaps", suffix: " around a bit with a large trout" },
] as const;
// Counted in code points where bitchat-ios counts graphemes (Hermes has no
// `Intl.Segmenter`), so a name heavy in combining marks or emoji sequences
// can fail here and pass there, never the reverse.
const NAME_MAX_CHARS = 32;
const ACTOR_MAX_CHARS = 50;

// A name must show every character it holds, so a target cannot hide words,
// reverse them or pass as blank. The rule is bitchat-ios's: no separator,
// control, format, private-use, unassigned or default-ignorable code point,
// nor one of the few that draw as nothing (braille blank, the object and
// replacement characters, a null notehead). That rules out the joiners and
// variation selectors emoji sequences use, as it does there.
const BLANK =
  /[\p{Zs}\p{Zl}\p{Zp}\p{Cc}\p{Cf}\p{Cs}\p{Co}\p{Cn}\p{Default_Ignorable_Code_Point}\u2800\uFFFC\uFFFD\u{1D159}]/u;
// Except ZWNJ, which Persian spelling needs, at most twice and only inside a
// word.
const ZWNJ = "\u200C";
const MAX_ZWNJ = 2;
const LETTER_LIKE = /^[\p{Lu}\p{Ll}\p{Lt}\p{Lm}\p{Lo}\p{Mn}\p{Mc}]$/u;

function isNameToken(s: string, maxChars: number = NAME_MAX_CHARS): boolean {
  if (s === "you") return true;
  const chars = Array.from(s);
  if (chars.length === 0 || chars.length > maxChars) return false;
  let joiners = 0;
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === ZWNJ) {
      joiners++;
      const inWord =
        i > 0 &&
        i < chars.length - 1 &&
        LETTER_LIKE.test(chars[i - 1]) &&
        LETTER_LIKE.test(chars[i + 1]);
      if (joiners > MAX_ZWNJ || !inWord) return false;
    } else if (BLANK.test(chars[i])) {
      return false;
    }
  }
  // A link in the styling of an action would read as Airhop vouching for it.
  const lower = s.toLowerCase();
  return (
    !lower.includes("://") && !lower.includes("www.") && !lower.includes("http")
  );
}

// A geohash sender is stored as `nick#abcd`; an action embeds the bare nick.
function actorName(senderNickname: string): string {
  return senderNickname.replace(/#[0-9a-f]{4}$/, "").normalize("NFC");
}

// The longest text that can still be an action line: both names at their cap,
// every code point at its widest canonical decomposition (4 code points of 2
// UTF-16 units), and the longest template, with room to spare.
const ACTION_MAX_UNITS = 1024;

// The text NFC-normalized, or null when it cannot be an action line. NFC
// reorders a run of combining marks in quadratic time and a public message can
// carry 64 KiB of them, so the cheap checks come first. They answer as they
// would on the normalized text: "*" and space never compose with a neighbor.
function actionCandidate(text: string): string | null {
  if (
    text.length > ACTION_MAX_UNITS ||
    !text.startsWith("* ") ||
    !text.endsWith(" *")
  ) {
    return null;
  }
  return text.normalize("NFC");
}

export function emoteLine(text: string, senderNickname: string): string | null {
  const normalized = actionCandidate(text);
  if (normalized === null) return null;
  const inner = normalized.slice(2, -2);
  const actor = actorName(senderNickname);
  if (!isNameToken(actor, ACTOR_MAX_CHARS)) return null;
  for (const { emoji, verb, suffix } of TEMPLATES) {
    const head = `${emoji} ${actor} ${verb} `;
    if (!inner.startsWith(head) || !inner.endsWith(suffix)) continue;
    const target = inner.slice(head.length, inner.length - suffix.length);
    if (isNameToken(target)) return inner;
  }
  return null;
}

export type EmoteResult =
  | { kind: "plain" }
  | { kind: "emote"; text: string }
  // A channel emote with no @name to aim at.
  | { kind: "needs-target"; command: string };

// The line a typed /hug or /slap sends. In a DM the target is always "you",
// bitchat's second person on its private-chat branch, since a DM has one
// recipient and the nickname would read as a line about them in their own DM.
// In a channel it is a trailing @name, held to the rule a received line is: one
// that would arrive as a plain bubble on every phone is sent as nothing.
export function expandEmote(
  text: string,
  nickname: string,
  isDM: boolean,
): EmoteResult {
  const emote = /^\/(hug|slap)(?:\s+(.*))?$/i.exec(text);
  if (!emote) return { kind: "plain" };
  const command = emote[1].toLowerCase();
  const target = isDM ? "you" : (emote[2] ?? "").trim().replace(/^@/, "");
  if (!isNameToken(target)) return { kind: "needs-target", command };
  const { emoji, verb, suffix } = TEMPLATES[command === "hug" ? 0 : 1];
  return {
    kind: "emote",
    text: `* ${emoji} ${nickname} ${verb} ${target}${suffix} *`,
  };
}

// What this node sends when its user takes a screenshot, byte for byte what
// bitchat-ios sends. The local row saying so is keyed separately.
export function screenshotNotice(nickname: string): string {
  return `* ${nickname} took a screenshot *`;
}

// A peer's message as it is stored. A screenshot notice from the sender becomes
// Airhop's own line, keyed, so each reader sees it in their language rather
// than in bitchat's English. Everything else, a sentence that only mentions a
// screenshot included, is the sender's words, verbatim.
//
// `senderNickname` is the name the sender goes by on the wire, which the notice
// must name. `shownName` is the one this phone shows for them, which the row
// names.
export function inboundText(
  text: string,
  senderNickname: string,
  shownName: string = senderNickname,
): Pick<ChatMessage, "text" | "systemKey" | "systemVars" | "isSystem"> {
  const actor = actorName(senderNickname);
  if (
    !isNameToken(actor, ACTOR_MAX_CHARS) ||
    actionCandidate(text) !== screenshotNotice(actor)
  ) {
    return { text };
  }
  return {
    ...systemRow("chat.screenshot.peer_took", { name: shownName }),
    isSystem: true,
  };
}
