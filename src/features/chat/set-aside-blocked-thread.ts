// A DM thread kept through a block, for an unblock to bring back. The DM list,
// search and forwarding hide it meanwhile, so it must leave no notification,
// unread badge or pin slot behind.

import { dismissNotificationsFor } from "@services/notification-service";
import { useBlockedStore } from "@store/blocked-store";
import { useChatStore } from "@store/chat-store";
import { dmChannel, isDmChannel, peerIDOfDm } from "@utils/channel-key";

// Whether a thread is set aside: a DM with someone blocked.
export function isBlockedThread(
  channel: string,
  isBlocked: (peerID: string) => boolean,
): boolean {
  return isDmChannel(channel) && isBlocked(peerIDOfDm(channel));
}

// The block also hides the person's Nostr alias threads, so those go too.
export function setAsideBlockedThread(channel: string): void {
  const peerID = peerIDOfDm(channel);
  const chat = useChatStore.getState();
  const aliasThreads = Object.entries(useBlockedStore.getState().blockedAliases)
    .filter(([, owner]) => owner === peerID)
    .map(([alias]) => dmChannel(alias))
    .filter((thread) => chat.messages[thread] !== undefined);
  for (const thread of [channel, ...aliasThreads]) {
    void dismissNotificationsFor(thread);
    chat.markChannelRead(thread);
    if (useChatStore.getState().pinnedChannels.includes(thread)) {
      chat.togglePinChannel(thread);
    }
  }
}
