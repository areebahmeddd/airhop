// The links in a message's text, found exactly as the bubble draws them, so a
// screen reader is offered the same links a sighted reader can tap.

import { tokenizeFormatting } from "@utils/message-format";

// An @mention (with a location channel's "#abcd" suffix) or a URL. One pattern
// for both, because a mention consumes characters a URL search alone would
// start inside ("@www.x" is a mention, not a link). The scheme and "www." match
// in any case, as a keyboard capitalizes them at the start of a sentence.
// Fresh per call: a global regex carries its position between uses.
export function inlineTokenPattern(): RegExp {
  return /(^|\s)(@[\p{L}\p{M}\p{N}_-]+)(#[0-9a-fA-F]{4}(?![\p{L}\p{N}_]))?|(https?:\/\/\S+|www\.\S+)/giu;
}

// Trailing punctuation is almost always the sentence's, not the URL's ("see
// https://x.com/a." or "(https://x.com/a)").
export function trimLink(url: string): string {
  return url.replace(/[.,!?;:)\]}'"]+$/, "");
}

// The scheme lowercased: Android matches an intent's scheme case-sensitively,
// so "HTTPS://" would open nothing.
export function linkHref(link: string): string {
  if (/^www\./i.test(link)) return `https://${link}`;
  return link.replace(/^https?:/i, (scheme) => scheme.toLowerCase());
}

// Every link outside a code span, in order and without repeats, up to `limit`.
export function findMessageLinks(text: string, limit: number): string[] {
  const links: string[] = [];
  for (const token of tokenizeFormatting(text)) {
    if (token.kind === "code") continue;
    for (const match of token.value.matchAll(inlineTokenPattern())) {
      const url = match[4];
      if (url === undefined) continue;
      const link = trimLink(url);
      if (!links.includes(link)) links.push(link);
      if (links.length >= limit) return links;
    }
  }
  return links;
}
