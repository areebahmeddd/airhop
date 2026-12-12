// Which of the two Chats lists a conversation sits in, and how many of each
// list's rows can be pinned. Pure, so the lists, the sub-tab a thread returns
// to, the segment badges and the store's pin rule all read one answer.
//
// Direct holds conversations with people picked by name: one to one, or a
// private group's fixed roster, as bitchat-ios keeps its groups in the inbox
// beside DMs. Channels holds rooms joined by name, link or place.

import { isDmChannel, isGroupChannel } from "./channel-key";

export type ChatList = "channels" | "dms";

export function chatListOf(channel: string): ChatList {
  return isDmChannel(channel) || isGroupChannel(channel) ? "dms" : "channels";
}

// Per list, since the two are never on screen together.
export const MAX_PINNED_PER_LIST = 3;

// Whether one more row of this conversation's list can be pinned.
export function hasPinRoom(
  channel: string,
  pinned: readonly string[],
): boolean {
  const list = chatListOf(channel);
  return (
    pinned.filter((c) => chatListOf(c) === list).length < MAX_PINNED_PER_LIST
  );
}
