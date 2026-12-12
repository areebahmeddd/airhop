// A DM thread kept through a block, for an unblock to bring back. The DM list,
// search and forwarding hide it meanwhile, so it must leave no notification,
// unread badge or pin slot behind.

import { dismissNotificationsFor } from "@services/notification-service";
import { useChatStore } from "@store/chat-store";
import { isDmChannel, peerIDOfDm } from "@utils/channel-key";

// Whether a thread is set aside: a DM with someone blocked.
export function isBlockedThread(
  channel: string,
  isBlocked: (peerID: string) => boolean,
): boolean {
  return isDmChannel(channel) && isBlocked(peerIDOfDm(channel));
}

export function setAsideBlockedThread(channel: string): void {
  void dismissNotificationsFor(channel);
  const chat = useChatStore.getState();
  chat.markChannelRead(channel);
  if (chat.pinnedChannels.includes(channel)) chat.togglePinChannel(channel);
}
