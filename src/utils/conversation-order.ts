// Conversation ordering shared by the DM list and the channel list.
//
// Chat apps order a conversation list two ways at once: pinned threads sit at
// the top, and within each group the most recently active thread comes first.
// Keeping this in one pure, tested function means both lists stay consistent and
// neither drifts its own subtly different rule.

import type { ChatMessage } from "@store/chat-store";
import { previewRow } from "./thread-interactions";

// Timestamp of the message a conversation previews, or 0 when it has none. A
// retracted reaction is not news, so it neither previews nor lifts the thread;
// the row and its time agree.
export function lastActivityMs(
  channel: string,
  messages: Record<string, ChatMessage[]>,
): number {
  const list = messages[channel];
  if (list === undefined) return 0;
  return previewRow(list)?.timestampMs ?? 0;
}

// Pinned first, then most-recent-activity first. Non-mutating; ties keep their
// incoming relative order (Array.sort is stable since ES2019), so an empty
// thread stays put rather than jittering around.
export function sortConversationsByActivity(
  channels: string[],
  messages: Record<string, ChatMessage[]>,
  pinnedChannels: string[],
): string[] {
  const pinned = new Set(pinnedChannels);
  const activity = new Map(
    channels.map((c) => [c, lastActivityMs(c, messages)]),
  );
  return [...channels].sort((a, b) => {
    const aPinned = pinned.has(a);
    const bPinned = pinned.has(b);
    if (aPinned !== bPinned) return aPinned ? -1 : 1;
    return (activity.get(b) ?? 0) - (activity.get(a) ?? 0);
  });
}
