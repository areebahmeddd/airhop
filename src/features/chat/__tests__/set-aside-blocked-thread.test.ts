// A thread kept through a block leaves the DM list, so nothing of it may hold
// up a badge, a pin slot or a notification the person can no longer clear.

const mockDismiss = jest.fn((_channel: string) => Promise.resolve());
jest.mock("@services/notification-service", () => ({
  // Through a closure: the factory runs before this file's consts do.
  dismissNotificationsFor: (channel: string) => mockDismiss(channel),
}));

import { useChatStore } from "@store/chat-store";
import { setAsideBlockedThread } from "../set-aside-blocked-thread";

const THREAD = "dm:aabbccdd00112233";
const OTHER = "dm:0011223344556677";

beforeEach(() => {
  mockDismiss.mockClear();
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
