// @-mentions: detecting them in message text, and driving the composer's inline
// suggestion pickers, the "@" one and the "/" one for slash commands.
//
// Mentions are by nickname (the display name), the only stable human-readable
// identifier the mesh exposes. Matching is case-insensitive and token-bounded,
// so "@ana" does not match a message addressed to "@anabelle".
//
// Both sides are normalized before comparison. Announced nicknames are already
// canonical (announce-manager normalizes at decode), but message text is not:
// it is whatever the sender's keyboard produced, and an iOS keyboard and an
// Android one can emit the same accented name in different encodings. Comparing
// raw strings means a cross-platform mention silently never fires.

import { normalizeNickname } from "@core/mesh/discovery/nickname";
import type { TranslationKey } from "@i18n";

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// The mention being typed at the caret: an "@" that starts a word and runs up
// to it. Returns the partial nickname (without the "@"), or null when the caret
// is not in one, or sits inside a name that carries on past it.
export function activeMentionQuery(
  draft: string,
  caret: number = draft.length,
): string | null {
  if (continuesName(draft.slice(caret))) return null;
  const m = /(?:^|\s)@([^\s@]*)$/.exec(draft.slice(0, caret));
  return m ? m[1] : null;
}

// Slash commands offered by the "/" quick-picker. Only the ones the thread's
// send actually acts on appear here, so the list never advertises a command that does
// nothing. Both are IRC-style emotes: in a DM they target the peer, in a channel
// they take a trailing @name.
// Keys, not text: the component translates on render.
//
// `cmd` is NOT a key and is never translated: it is the token the parser
// matches, and the text these emotes transmit is recognized as an English
// substring by bitchat on receipt. Only the hint describing it is localized.
export const SLASH_COMMANDS: {
  cmd: string;
  emoji: string;
  hintKey: TranslationKey;
}[] = [
  { cmd: "hug", emoji: "🫂", hintKey: "chat.cmd.hug_hint" },
  { cmd: "slap", emoji: "🐟", hintKey: "chat.cmd.slap_hint" },
];

// The partial command while typing "/..." at the very start of the draft, before
// any space ("/hu" -> "hu", "/hug foo" -> null, "not /hug" -> null). Null when
// the draft is not a command being composed. Mirrors activeMentionQuery for "@".
export function activeSlashQuery(draft: string): string | null {
  const m = /^\/(\w*)$/.exec(draft);
  return m ? m[1]!.toLowerCase() : null;
}

// Replace the mention ending at the caret with "@<nickname>", keeping the text
// after it, and say where the caret goes. A space follows only at the end of
// the draft; mid-draft, whatever came next (a space, a comma) stays as it was.
export function applyMention(
  draft: string,
  nickname: string,
  caret: number = draft.length,
): { text: string; caret: number } {
  const head = draft
    .slice(0, caret)
    .replace(/(^|\s)@[^\s@]*$/, (_full, lead: string) => `${lead}@${nickname}`);
  const tail = draft.slice(caret);
  const done = tail.length === 0 ? `${head} ` : head;
  return { text: done + tail, caret: done.length };
}

// Whether the text after the caret is the rest of a name, so the caret sits
// inside one. Hyphens and underscores join words in generated nicknames.
function continuesName(after: string): boolean {
  return /^[\p{L}\p{M}\p{N}_-]/u.test(after);
}

// Whether `text` mentions `nickname` as a whole @token, case-insensitively.
// A mention is the one message that gets past a muted conversation.
//
// It must start a word, so "ali@example.com" is no mention, and it ends at any
// script's punctuation ("。", "،", "।"), so "@ana" never matches "@anabelle".
//
// In a location channel bitchat writes "@name#abcd", the end of that person's
// cell key, since names there repeat. With `ownSuffix`, a different suffix is
// a namesake; with none on either side, the name decides.
export function mentionsNickname(
  text: string,
  nickname: string,
  ownSuffix: string | null = null,
): boolean {
  const target = normalizeNickname(nickname);
  if (target.length === 0 || !text.includes("@")) return false;
  const re = new RegExp(
    `^@${escapeRegExp(target)}(?:#([0-9a-f]{4}))?(?=$|[^\\p{L}\\p{N}_])`,
    "iu",
  );
  // NFC reorders a run of combining marks in quadratic time, and a public
  // message can carry 64 KiB of them, so only the head of each @token is
  // normalized. A code point decomposes to at most 4 of 2 UTF-16 units each,
  // so this head normalizes to more than "@name#abcd" plus the character after
  // it. Only a run of marks long enough to cross the cut could read otherwise.
  // Splitting at whitespace changes nothing: no whitespace character composes
  // with a neighbor.
  const head = 8 * (target.length + 8);
  for (const token of text.split(/\s/u)) {
    if (!token.startsWith("@")) continue;
    const match = re.exec(token.slice(0, head).normalize("NFC"));
    if (match === null) continue;
    const suffix = match[1]?.toLowerCase();
    if (suffix === undefined || ownSuffix === null) return true;
    if (suffix === ownSuffix.toLowerCase()) return true;
  }
  return false;
}
