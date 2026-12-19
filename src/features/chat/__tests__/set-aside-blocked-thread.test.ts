// A thread kept through a block leaves the DM list, so nothing of it may hold
// up a badge, a pin slot or a notification the person can no longer clear.

const mockDismiss = jest.fn((_channel: string) => Promise.resolve());
jest.mock("@services/notification-service", () => ({
  // Through a closure: the factory runs before this file's consts do.
  dismissNotificationsFor: (channel: string) => mockDismiss(channel),
}));

import { useBlockedStore } from "@store/blocked-store";
import { useChatStore } from "@store/chat-store";
import { peerIDOfDm } from "@utils/channel-key";
import { setAsideBlockedThread } from "../set-aside-blocked-thread";

const THREAD = "dm:aabbccdd00112233";
const OTHER = "dm:0011223344556677";

beforeEach(() => {
  mockDismiss.mockClear();
  useBlockedStore.setState({ blockedAliases: {} });
  useChatStore.setState({
    unreadCounts: { [THREAD]: 3, [OTHER]: 1 },
    pinnedChannels: [THREAD, OTHER],
  });
});

it("clears the thread's notification, unread count and pin", () => {
  setAsideBlockedThread(THREAD);
  const { unreadCounts, pinnedChannels } = useChatStore.getState();
  expect(mockDismiss).toHaveBeenCalledWith(THREAD);
  expect(unreadCounts[THREAD]).toBe(0);
  expect(pinnedChannels).toEqual([OTHER]);
});

it("leaves every other conversation as it was", () => {
  setAsideBlockedThread(THREAD);
  const { unreadCounts, pinnedChannels } = useChatStore.getState();
  expect(unreadCounts[OTHER]).toBe(1);
  expect(pinnedChannels).toContain(OTHER);
});

it("does not pin a thread that was not pinned", () => {
  useChatStore.setState({ pinnedChannels: [OTHER] });
  setAsideBlockedThread(THREAD);
  expect(useChatStore.getState().pinnedChannels).toEqual([OTHER]);
});

// Their Nostr alias's thread is hidden by the same block, so it may not keep a
// badge or pin either. Someone else's alias is left alone.
it("sets aside the threads under the blocked person's aliases", () => {
  const ALIAS = "dm:nostr_aa";
  const STRANGER = "dm:nostr_bb";
  useBlockedStore.setState({
    blockedAliases: {
      nostr_aa: peerIDOfDm(THREAD),
      nostr_bb: peerIDOfDm(OTHER),
    },
  });
  useChatStore.setState({
    messages: { [ALIAS]: [], [STRANGER]: [] },
    unreadCounts: { [THREAD]: 3, [ALIAS]: 2, [STRANGER]: 4 },
    pinnedChannels: [ALIAS, STRANGER],
  });

  setAsideBlockedThread(THREAD);

  const { unreadCounts, pinnedChannels } = useChatStore.getState();
  expect(mockDismiss).toHaveBeenCalledWith(ALIAS);
  expect(unreadCounts[ALIAS]).toBe(0);
  expect(unreadCounts[STRANGER]).toBe(4);
  expect(pinnedChannels).toEqual([STRANGER]);
});
