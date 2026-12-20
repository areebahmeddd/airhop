// The module-level listeners that raise notifications with or without a
// screen. Every path that brings a mesh up starts them, so a second start must
// not double every banner, and the panic wipe must be able to silence them.

import type { ChatMessage } from "@store/chat-store";

type Listener<T> = (value: T) => void;

const mockHandleInbound = jest.fn();
const mockHandleNearby = jest.fn();
const mockRaiseRing = jest.fn();
const mockSetBadge = jest.fn();
const mockSetAppActive = jest.fn();
const mockConfigure = jest.fn();
const mockEndAllRings = jest.fn();
const mockDismissPreviews = jest.fn();
const mockDismissMessages = jest.fn();
const mockSetQuickAction = jest.fn();

const mockMessageListeners = new Set<Listener<ChatMessage>>();
const mockRingListeners = new Set<Listener<unknown>>();
const mockChatSubs = new Set<() => void>();
const mockPeerSubs = new Set<(s: unknown, p: unknown) => void>();
const mockAppStateSubs = new Set<Listener<string>>();
let mockChat = {
  mutedChannels: [] as string[],
  unreadCounts: {} as Record<string, number>,
  activeChannel: "",
  channelKeys: {} as Record<string, string>,
  messages: {} as Record<string, ChatMessage[]>,
};
const mockRecord = jest.fn();
const mockShowRing = jest.fn();
const mockStartRing = jest.fn();
// What the overlay store holds once `show` has run.
let mockOverlay: { overlays: number; current: { ringID: string } | null } = {
  overlays: 1,
  current: null,
};

jest.mock("react-native", () => ({
  Platform: { OS: "android" },
  AppState: {
    currentState: "background",
    addEventListener: (_: string, fn: Listener<string>) => {
      mockAppStateSubs.add(fn);
      return { remove: () => mockAppStateSubs.delete(fn) };
    },
  },
}));
jest.mock("@platform/haptics", () => ({ ringPulse: jest.fn() }));
jest.mock("@store/activity-store", () => ({
  useActivityStore: { getState: () => ({ record: mockRecord }) },
}));
jest.mock("@store/chat-store", () => ({
  subscribeInboundMessages: (fn: Listener<ChatMessage>) => {
    mockMessageListeners.add(fn);
    return () => mockMessageListeners.delete(fn);
  },
  useChatStore: {
    getState: () => mockChat,
    subscribe: (fn: () => void) => {
      mockChatSubs.add(fn);
      return () => mockChatSubs.delete(fn);
    },
  },
}));
jest.mock("@store/incoming-ring-store", () => ({
  useIncomingRingStore: {
    getState: () => ({ show: mockShowRing, ...mockOverlay }),
  },
}));
jest.mock("@platform/ring-alert", () => ({
  startRingAlert: (ms: number) => mockStartRing(ms),
}));
jest.mock("@store/peer-store", () => ({
  countReachablePeers: (peers: Record<string, unknown>) =>
    Object.keys(peers).length,
  usePeerStore: {
    subscribe: (fn: (s: unknown, p: unknown) => void) => {
      mockPeerSubs.add(fn);
      return () => mockPeerSubs.delete(fn);
    },
  },
}));
jest.mock("@store/ring-store", () => ({
  RING_ALERT_DURATION_MS: 45_000,
  subscribeInboundRings: (fn: Listener<unknown>) => {
    mockRingListeners.add(fn);
    return () => mockRingListeners.delete(fn);
  },
}));
jest.mock("@utils/message-preview", () => ({
  messagePreviewEntry: () => ({ previewText: "hi" }),
}));
jest.mock("@utils/message-text", () => ({
  systemPreview: () => ({ previewKey: "chat.ring.received_summary" }),
}));
jest.mock("../notification-service", () => ({
  configureNotifications: () => mockConfigure(),
  dismissMessageNotifications: () => mockDismissMessages(),
  dismissPreviewNotifications: () => mockDismissPreviews(),
  endAllRingAlerts: () => mockEndAllRings(),
  handleInboundMessage: (...args: unknown[]) => mockHandleInbound(...args),
  handleNearbyPeers: (...args: unknown[]) => mockHandleNearby(...args),
  isAppActive: () => false,
  isReadingChannel: () => false,
  raiseRingNotification: (...args: unknown[]) => mockRaiseRing(...args),
  setAppBadgeCount: (n: number) => mockSetBadge(n),
  setNotificationsAppActive: (a: boolean) => mockSetAppActive(a),
  setQuickActionHandler: (fn: unknown) => mockSetQuickAction(fn),
}));

import { useAppLockStore } from "@store/app-lock-store";
import { useSettingsStore } from "@store/settings-store";
import {
  startNotificationPipeline,
  stopNotificationPipeline,
} from "../notification-pipeline";

function message(over: Partial<ChatMessage> = {}): ChatMessage {
  return {
    id: "m1",
    channel: "#mesh",
    senderID: "b0b0b0b0b0b0b0b0",
    senderNickname: "bob",
    text: "hello",
    timestampMs: Date.now(),
    isMine: false,
    isSystem: false,
    ...over,
  } as ChatMessage;
}

function arrive(msg: ChatMessage): void {
  for (const fn of mockMessageListeners) fn(msg);
}

beforeEach(() => {
  stopNotificationPipeline();
  jest.clearAllMocks();
  mockChat = {
    mutedChannels: [],
    unreadCounts: {},
    activeChannel: "",
    channelKeys: {},
    messages: {},
  };
  mockOverlay = { overlays: 1, current: null };
  useSettingsStore.setState({
    ringAlertsEnabled: true,
    hideNotificationPreviews: false,
    appLockEnabled: false,
  });
});

describe("startNotificationPipeline", () => {
  test("a second start does not stack listeners", () => {
    startNotificationPipeline(() => "alice");
    startNotificationPipeline(() => "alice");

    arrive(message());

    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
    expect(mockRecord).toHaveBeenCalledTimes(1);
    expect(mockMessageListeners.size).toBe(1);
    expect(mockRingListeners.size).toBe(1);
    expect(mockPeerSubs.size).toBe(1);
    expect(mockAppStateSubs.size).toBe(1);
  });

  // A boot start has no screen to say the app is in front, and the service
  // assumes it is: left alone, no background banner would ever be raised.
  test("tracks whether the app is in front by itself", () => {
    startNotificationPipeline(() => "alice");
    expect(mockSetAppActive).toHaveBeenLastCalledWith(false);

    for (const fn of mockAppStateSubs) fn("active");
    expect(mockSetAppActive).toHaveBeenLastCalledWith(true);
  });

  // A thread under the lock screen is read by nobody: the message gets its
  // banner, and is not filed as seen.
  test("counts the app as away while the app lock is up", () => {
    startNotificationPipeline(() => "alice");
    for (const fn of mockAppStateSubs) fn("active");
    useAppLockStore.setState({ phase: "locked" });
    expect(mockSetAppActive).toHaveBeenLastCalledWith(false);
    useAppLockStore.setState({ phase: "open" });
    expect(mockSetAppActive).toHaveBeenLastCalledWith(true);
  });

  test("a muted conversation stays silent unless it names the user", () => {
    mockChat.mutedChannels = ["#mesh"];
    startNotificationPipeline(() => "alice");

    arrive(message({ text: "anyone around?" }));
    expect(mockHandleInbound).not.toHaveBeenCalled();

    arrive(message({ id: "m2", text: "@alice are you there" }));
    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
    expect(mockHandleInbound.mock.calls[0][2]).toMatchObject({
      mentionsMe: true,
    });
  });

  test("replayed room history is not news, even when it names the user", () => {
    startNotificationPipeline(() => "alice");
    const hourAgo = Date.now() - 60 * 60 * 1000;

    arrive(message({ text: "@alice hi", timestampMs: hourAgo }));
    expect(mockHandleInbound).not.toHaveBeenCalled();
    expect(mockRecord).not.toHaveBeenCalled();

    // Late private mail still is.
    arrive(message({ id: "m2", channel: "dm:x", timestampMs: hourAgo }));
    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
  });

  test("reads the open thread when a message arrives", () => {
    startNotificationPipeline(() => "alice");
    mockChat = { ...mockChat, activeChannel: "#mesh" };

    arrive(message());

    // Raised (the service decides between banner and haptic), but not logged
    // in the bell for the thread being read.
    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
    expect(mockRecord).not.toHaveBeenCalled();
  });

  test("the latest start's nickname is the one a mention is matched against", () => {
    mockChat.mutedChannels = ["#mesh"];
    startNotificationPipeline(() => "alice");
    startNotificationPipeline(() => "carol");

    arrive(message({ text: "@alice hi" }));
    arrive(message({ id: "m2", text: "@carol hi" }));

    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
  });

  // The store holds the reaction before listeners hear of it, so the pipeline
  // reads the sender's history from there.
  test("stays quiet for a reaction taken back, not for one added", () => {
    startNotificationPipeline(() => "alice");
    const on = message({ id: "r1", text: "[react:m0:👍]" });
    const off = message({ id: "r2", text: "[react:m0:👍]" });

    mockChat.messages = { "#mesh": [on] };
    arrive(on);
    mockChat.messages = { "#mesh": [on, off] };
    arrive(off);

    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
    expect(mockHandleInbound.mock.calls[0][0]).toMatchObject({ id: "r1" });
  });

  // Its fields are whatever the sender typed, so its "@alice" must not ping
  // past the mute.
  test("does not take a line framed as a reaction for a mention in a muted channel", () => {
    mockChat.mutedChannels = ["#mesh"];
    startNotificationPipeline(() => "alice");

    arrive(message({ text: "[react: @alice:👍]" }));

    expect(mockHandleInbound).not.toHaveBeenCalled();
  });

  test("lets a muted channel's mention through only with our suffix", () => {
    mockChat.mutedChannels = ["#mesh"];
    startNotificationPipeline(
      () => "alice",
      (channel) => (channel === "#mesh" ? "d2c4" : null),
    );

    arrive(message({ text: "@alice#9c02 hi" }));
    arrive(message({ id: "m2", text: "@alice#d2c4 hi" }));

    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
    expect(mockHandleInbound.mock.calls[0][0]).toMatchObject({ id: "m2" });
  });

  test("keeps the icon badge at total unread, writing only on a change", () => {
    startNotificationPipeline(() => "alice");
    expect(mockSetBadge).toHaveBeenLastCalledWith(0);
    mockSetBadge.mockClear();

    mockChat = { ...mockChat, unreadCounts: { "#mesh": 2, "dm:x": 1 } };
    for (const fn of mockChatSubs) fn();
    for (const fn of mockChatSubs) fn();

    expect(mockSetBadge).toHaveBeenCalledTimes(1);
    expect(mockSetBadge).toHaveBeenCalledWith(3);
  });

  test("hands a change in nearby peers to the service, counted both sides", () => {
    startNotificationPipeline(() => "alice");

    for (const fn of mockPeerSubs) {
      fn({ peers: { a: {}, b: {} } }, { peers: { a: {} } });
    }

    expect(mockHandleNearby).toHaveBeenCalledTimes(1);
    expect(mockHandleNearby).toHaveBeenCalledWith(2, 1);
  });

  test("a ring with the app in the background reaches the tray", () => {
    startNotificationPipeline(() => "alice");
    const ring = {
      peerID: "b0b0b0b0b0b0b0b0",
      senderName: "bob",
      ringID: "r1",
      receivedAtMs: 1,
    };

    for (const fn of mockRingListeners) fn(ring);

    expect(mockShowRing).toHaveBeenCalledWith(ring);
    expect(mockRaiseRing).toHaveBeenCalledWith(ring.peerID, "bob");
  });

  // The app swiped from recents leaves the mesh running with no overlay, and
  // the ring must still ring rather than post one card.
  test("a ring with no overlay mounted starts the loop for its window", () => {
    startNotificationPipeline(() => "alice");
    const ring = {
      peerID: "b0b0b0b0b0b0b0b0",
      senderName: "bob",
      ringID: "r1",
      receivedAtMs: Date.now(),
    };
    mockOverlay = { overlays: 0, current: { ringID: "r1" } };

    for (const fn of mockRingListeners) fn(ring);

    expect(mockStartRing).toHaveBeenCalledTimes(1);
    const ms = mockStartRing.mock.calls[0][0] as number;
    expect(ms).toBeGreaterThan(44_000);
    expect(ms).toBeLessThanOrEqual(45_000);
  });

  test("the overlay rings when it is mounted, and a queued ring waits", () => {
    startNotificationPipeline(() => "alice");
    const ring = {
      peerID: "b0b0b0b0b0b0b0b0",
      senderName: "bob",
      ringID: "r2",
      receivedAtMs: Date.now(),
    };

    mockOverlay = { overlays: 1, current: { ringID: "r2" } };
    for (const fn of mockRingListeners) fn(ring);
    mockOverlay = { overlays: 0, current: { ringID: "r1" } };
    for (const fn of mockRingListeners) fn(ring);

    expect(mockStartRing).not.toHaveBeenCalled();
  });

  // On iOS a ring is pulses already handed to the OS, which the mesh's own
  // teardown of the overlay cannot reach.
  test("switching ring alerts off ends the rings already with the OS", () => {
    startNotificationPipeline(() => "alice");

    useSettingsStore.setState({ ringAlertsEnabled: true });
    expect(mockEndAllRings).not.toHaveBeenCalled();
    useSettingsStore.setState({ ringAlertsEnabled: false });
    expect(mockEndAllRings).toHaveBeenCalledTimes(1);
    useSettingsStore.setState({ ringAlertsEnabled: false });
    expect(mockEndAllRings).toHaveBeenCalledTimes(1);
  });

  // Reset settings hides previews again without the switch, and the tray
  // still holds cards rendered with the sender and the text.
  test("hiding previews by any writer clears the delivered ones", () => {
    useSettingsStore.setState({ hideNotificationPreviews: false });
    startNotificationPipeline(() => "alice");

    useSettingsStore.getState().reset();
    expect(mockDismissPreviews).toHaveBeenCalledTimes(1);
    useSettingsStore.setState({ hideNotificationPreviews: true });
    useSettingsStore.setState({ hideNotificationPreviews: false });
    expect(mockDismissPreviews).toHaveBeenCalledTimes(1);
  });

  test("offers Reply on a DM card, and not on a room's, behind the lock or with previews hidden", () => {
    startNotificationPipeline(() => "alice");

    arrive(message({ channel: "dm:x" }));
    arrive(message({ id: "m2" }));
    useSettingsStore.setState({ appLockEnabled: true });
    arrive(message({ id: "m3", channel: "dm:x" }));
    useSettingsStore.setState({
      appLockEnabled: false,
      hideNotificationPreviews: true,
    });
    arrive(message({ id: "m4", channel: "dm:x" }));

    const opts = mockHandleInbound.mock.calls.map(
      (c) => c[2] as { quickActions: boolean; openRoom: boolean },
    );
    expect(opts.map((o) => o.quickActions)).toEqual([
      true,
      false,
      false,
      false,
    ]);
    // Only the room's card is held to the room's alert window.
    expect(opts.map((o) => o.openRoom)).toEqual([false, true, false, false]);
  });

  // Cards already in the shade carry buttons that would answer past it.
  test("switching the app lock on takes the message cards down", () => {
    startNotificationPipeline(() => "alice");

    useSettingsStore.setState({ appLockEnabled: true });
    useSettingsStore.setState({ appLockEnabled: true });

    expect(mockDismissMessages).toHaveBeenCalledTimes(1);
  });

  test("hands the quick action handler over, and the wipe takes it back", () => {
    const handler = jest.fn();
    startNotificationPipeline(() => "alice", undefined, handler);
    expect(mockSetQuickAction).toHaveBeenLastCalledWith(handler);

    stopNotificationPipeline();
    expect(mockSetQuickAction).toHaveBeenLastCalledWith(null);
  });

  test("configures channels and the handler, for a start with no screen", () => {
    startNotificationPipeline(() => "alice");
    expect(mockConfigure).toHaveBeenCalled();
  });
});

describe("stopNotificationPipeline", () => {
  test("removes every listener, and a later start brings them back once", () => {
    startNotificationPipeline(() => "alice");
    stopNotificationPipeline();

    expect(mockMessageListeners.size).toBe(0);
    expect(mockRingListeners.size).toBe(0);
    expect(mockPeerSubs.size).toBe(0);
    expect(mockChatSubs.size).toBe(0);
    expect(mockAppStateSubs.size).toBe(0);
    arrive(message());
    expect(mockHandleInbound).not.toHaveBeenCalled();

    startNotificationPipeline(() => "alice");
    arrive(message());
    expect(mockHandleInbound).toHaveBeenCalledTimes(1);
  });

  test("is safe when nothing is running", () => {
    expect(() => stopNotificationPipeline()).not.toThrow();
  });
});
