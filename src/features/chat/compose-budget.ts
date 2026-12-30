// Length budgets for text the thread sends, and the checks that apply them.
//
// A DM and a caption are wire fields measured in UTF-8 bytes, which
// `TextInput`'s `maxLength` cannot count (see `@utils/utf8-budget`). A public
// room's limit is the spam filter's: receivers hide any public message over its
// per-minute character budget, so a longer one is never seen.

import { MAX_CAPTION_BYTES } from "@core/mesh/wire/file-packet";
import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import { CHARACTER_BUCKET } from "@core/spam/spam-filter-config";
import { isDmChannel, isGroupChannel } from "@utils/channel-key";
import { truncateToUtf8Bytes, utf8ByteLength } from "@utils/utf8-budget";

// Applied on every keystroke, the way the DM composer clamps its draft. The
// encoder drops a longer caption without a word rather than cutting it, so the
// photo would arrive bare.
//
// In a DM it is held to a DM's own budget: a bitchat recipient gets the caption
// as a private message of its own, which carries no more, and whether the peer
// runs bitchat may not be known yet while it is typed.
export function clampCaption(text: string, channel: string): string {
  return truncateToUtf8Bytes(
    text,
    isDmChannel(channel)
      ? PRIVATE_MESSAGE_MAX_CONTENT_BYTES
      : MAX_CAPTION_BYTES,
  );
}

// Characters, counted as code points the way the spam filter counts them.
export const PUBLIC_MESSAGE_MAX_CHARS = CHARACTER_BUCKET.capacity;

export function clampPublicText(text: string): string {
  const chars = Array.from(text);
  return chars.length <= PUBLIC_MESSAGE_MAX_CHARS
    ? text
    : chars.slice(0, PUBLIC_MESSAGE_MAX_CHARS).join("");
}

export function publicCharsLeft(text: string): number {
  return PUBLIC_MESSAGE_MAX_CHARS - Array.from(text).length;
}

// A group or a private channel is sealed to its members, so only a public room
// is held to the spam filter's limit.
export function isPublicRoom(channel: string, sealed: boolean): boolean {
  return !sealed && !isDmChannel(channel) && !isGroupChannel(channel);
}

// Whether a text message can be forwarded into `targetChannel` whole. A
// forward that does not fit is refused rather than cut, because the words are
// somebody else's and a silent trim changes what they said under their name.
export function forwardTextFits(
  targetChannel: string,
  text: string,
  sealed: boolean,
): boolean {
  if (isDmChannel(targetChannel)) {
    return utf8ByteLength(text) <= PRIVATE_MESSAGE_MAX_CONTENT_BYTES;
  }
  return !isPublicRoom(targetChannel, sealed) || publicCharsLeft(text) >= 0;
}
