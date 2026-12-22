// Aggregate unread counting, muted-aware.
//
// The per-row unread badge always shows a conversation's own count, muted or
// not. Every *aggregate* badge (the Chats tab icon, the Channels/Direct
// segments, a section header) leaves muted conversations out, and all of them
// count through this one function.

export function sumUnread(
  unreadCounts: Record<string, number>,
  mutedChannels: string[],
  filter?: (channel: string) => boolean,
): number {
  const muted = new Set(mutedChannels);
  let total = 0;
  for (const [channel, count] of Object.entries(unreadCounts)) {
    if (muted.has(channel)) continue;
    if (filter && !filter(channel)) continue;
    total += count;
  }
  return total;
}
