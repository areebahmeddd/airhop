// The listeners that turn arriving messages, rings and peers into system
// notifications, bell entries and the app icon badge.
//
// Module level rather than in a component, because the mesh outlives the UI.
// Swiping the app from recents on Android destroys the Activity and unmounts
// React while the foreground service keeps the mesh running, and a boot start
// never mounts it at all. Started with the mesh (startMeshDependents in
// mesh-launch, and boot-start), stopped by the panic wipe.
//
// Everything a handler consults is read when the event arrives, so a mute, a
// setting or the open thread changed while it runs is honored. What needs
// React stays in app.tsx: the navigators a tapped notification routes through,
// and which thread is on screen.
//
// Kept free of mesh-service: panic-wipe imports this, and must stay loadable
// without the native BLE module that mesh-service pulls in.

import { isReactionEnvelope } from "@core/mesh/wire/message-interaction";
import { ringPulse } from "@platform/haptics";
import { startRingAlert } from "@platform/ring-alert";
import { useActivityStore } from "@store/activity-store";
import { selectLockOpen, useAppLockStore } from "@store/app-lock-store";
import { subscribeInboundMessages, useChatStore } from "@store/chat-store";
import type { QuickAction } from "@store/held-quick-actions";
import { useIncomingRingStore } from "@store/incoming-ring-store";
import { countReachablePeers, usePeerStore } from "@store/peer-store";
import {
  RING_ALERT_DURATION_MS,
  subscribeInboundRings,
} from "@store/ring-store";
import { useSettingsStore } from "@store/settings-store";
import { dmChannel, isDmChannel } from "@utils/channel-key";
import { mentionsNickname } from "@utils/mentions";
import { messagePreviewEntry } from "@utils/message-preview";
import { systemPreview } from "@utils/message-text";
import { isRetractedReaction } from "@utils/thread-interactions";
import { sumUnread } from "@utils/unread";
import { AppState, Platform } from "react-native";
import {
  isOpenRoom,
  isReplayedRoomMessage,
  offersQuickActions,
} from "./notification-policy";
import {
  configureNotifications,
  dismissMessageNotifications,
  dismissPreviewNotifications,
  endAllRingAlerts,
  handleInboundMessage,
  handleNearbyPeers,
  isAppActive,
  isReadingChannel,
  raiseRingNotification,
  setAppBadgeCount,
  setNotificationsAppActive,
  setQuickActionHandler,
} from "./notification-service";

let stops: (() => void)[] | null = null;
// Our nickname and per-channel mention suffix, from whoever started the
// pipeline, since this module cannot reach the mesh.
let ownNickname: () => string = () => "";
let ownMentionSuffix: (channel: string) => string | null = () => null;

// Idempotent: a second call only refreshes the getters, so every path that
// brings a mesh up may call it without stacking listeners.
//
// `quickAction` answers a card's Reply and Mark as read, passed in by whoever
// started the mesh, since sending needs the mesh this module must not load.
export function startNotificationPipeline(
  nickname: () => string,
  mentionSuffix: (channel: string) => string | null = () => null,
  quickAction: ((action: QuickAction) => void) | null = null,
): void {
  ownNickname = nickname;
  ownMentionSuffix = mentionSuffix;
  setQuickActionHandler(quickAction);
  if (stops !== null) return;

  // Whether a banner is owed depends on the app being in front, and nothing
  // else is guaranteed to be listening to say so: a boot start has no UI, and
  // the service's own default is "in front". Behind the app lock counts as away.
  let foreground = AppState.currentState === "active";
  const syncPresence = (): void => {
    setNotificationsAppActive(
      foreground && selectLockOpen(useAppLockStore.getState()),
    );
  };
  syncPresence();
  const appState = AppState.addEventListener("change", (next) => {
    foreground = next === "active";
    syncPresence();
  });
  const stopLock = useAppLockStore.subscribe(syncPresence);

  const stopMessages = subscribeInboundMessages((msg) => {
    const chat = useChatStore.getState();
    // Replayed room history is not news, not even a mention.
    if (
      isReplayedRoomMessage({
        channel: msg.channel,
        timestampMs: msg.timestampMs,
        hasChannelKey: chat.channelKeys[msg.channel] !== undefined,
        nowMs: Date.now(),
      })
    ) {
      return;
    }
    // Taking a reaction back tells nobody anything: no banner, no bell entry.
    const thread = chat.messages[msg.channel] ?? [];
    const at = thread.findIndex((m) => m.id === msg.id);
    if (at !== -1 && isRetractedReaction(thread, at)) return;
    const isMuted = chat.mutedChannels.includes(msg.channel);
    // Being @-mentioned overrides mute: a muted channel still pings and logs a
    // bell entry when it addresses you by name. Not a line framed as a
    // reaction, well formed or not: anyone can fill its fields with "@name".
    const mentionsMe =
      !msg.isSystem &&
      !isReactionEnvelope(msg.text) &&
      mentionsNickname(msg.text, ownNickname(), ownMentionSuffix(msg.channel));
    // A muted conversation otherwise stays silent: no system notification, no
    // haptic, and no bell entry. Its unread still shows on its own row.
    if (isMuted && !mentionsMe) return;
    const settings = useSettingsStore.getState();
    const hasChannelKey = chat.channelKeys[msg.channel] !== undefined;
    void handleInboundMessage(
      msg,
      sumUnread(chat.unreadCounts, chat.mutedChannels),
      {
        mentionsMe,
        quickActions: offersQuickActions({
          channel: msg.channel,
          hasChannelKey,
          hidePreviews: settings.hideNotificationPreviews,
          appLockEnabled: settings.appLockEnabled,
        }),
        openRoom: isOpenRoom(msg.channel, hasChannelKey),
      },
    );
    // Bell history logs real notifications only: skip the conversation being
    // read (that is not a notification), the same activeChannel rule the
    // unread count uses.
    if (!msg.isSystem && msg.channel !== chat.activeChannel) {
      useActivityStore.getState().record({
        id: msg.id,
        channel: msg.channel,
        isDM: isDmChannel(msg.channel),
        senderID: msg.senderID,
        senderNickname: msg.senderNickname,
        // Spread, so an attachment with no caption logs its key too and the
        // bell reads in the current language rather than the arrival one.
        ...messagePreviewEntry(msg),
        timestampMs: msg.timestampMs,
      });
    }
  });

  // Nearby peers, while nobody is looking. Counted by the store's own
  // reachability rule rather than by map size, because a peer who left without
  // a LEAVE lingers in the map: both sides of the change are measured with one
  // clock so the comparison is honest. When it is worth a notification is
  // shouldNotifyNearby's call.
  const stopPeers = usePeerStore.subscribe((state, prev) => {
    const nowMs = Date.now();
    void handleNearbyPeers(
      countReachablePeers(state.peers, nowMs),
      countReachablePeers(prev.peers, nowMs),
    );
  });

  // mesh-service.onRing already decided this ring should alert. Only where it
  // alerts is decided here. Looking at the sender's own thread gets one pulse:
  // the bell row has just landed in front of them and the thread's read-receipt
  // effect acknowledges it. Otherwise the overlay goes up, foreground or not,
  // the way a call screen does. The tray is told as well when the overlay
  // cannot be seen, and always on iOS, where the tray's pulses are the only
  // sound a ring has.
  const stopRings = subscribeInboundRings((ring) => {
    const channel = dmChannel(ring.peerID);
    if (isReadingChannel(channel)) {
      ringPulse();
      return;
    }
    // Logged like any other notification, so a ring missed while the phone was
    // in a bag is found under the bell.
    useActivityStore.getState().record({
      id: ring.ringID,
      channel,
      isDM: true,
      senderID: ring.peerID,
      senderNickname: ring.senderName,
      ...systemPreview("chat.ring.received_summary"),
      timestampMs: ring.receivedAtMs,
    });
    useIncomingRingStore.getState().show(ring);
    if (!isAppActive() || Platform.OS === "ios") {
      void raiseRingNotification(ring.peerID, ring.senderName);
    }
    // No overlay is mounted to ring it, so the loop starts here. Only for the
    // ring now sounding: one behind another waits, as it would on screen.
    const overlay = useIncomingRingStore.getState();
    if (overlay.overlays === 0 && overlay.current?.ringID === ring.ringID) {
      void startRingAlert(
        ring.receivedAtMs + RING_ALERT_DURATION_MS - Date.now(),
      );
    }
  });

  // The icon badge is total unread, muted conversations excluded. Here rather
  // than in a render, so it keeps counting while no screen exists.
  const unreadNow = (): number => {
    const chat = useChatStore.getState();
    return sumUnread(chat.unreadCounts, chat.mutedChannels);
  };
  let badge = unreadNow();
  void setAppBadgeCount(badge);
  const stopBadge = useChatStore.subscribe(() => {
    const next = unreadNow();
    if (next === badge) return;
    badge = next;
    void setAppBadgeCount(next);
  });

  // Watched rather than left to the switch, so every writer moves the tray:
  // Reset settings hides previews again too.
  const stopNotificationSettings = useSettingsStore.subscribe((state, prev) => {
    if (prev.ringAlertsEnabled && !state.ringAlertsEnabled) {
      void endAllRingAlerts();
    }
    if (!prev.hideNotificationPreviews && state.hideNotificationPreviews) {
      void dismissPreviewNotifications();
    }
    if (!prev.appLockEnabled && state.appLockEnabled) {
      void dismissMessageNotifications();
    }
  });

  // Channels and the notification handler, which a boot start needs before its
  // first notification. Latched inside, so the UI calling it too is free.
  void configureNotifications();

  stops = [
    () => appState.remove(),
    stopLock,
    stopMessages,
    stopPeers,
    stopRings,
    stopBadge,
    stopNotificationSettings,
  ];
}

// For the panic wipe: nothing arriving while it runs may reach the bell, the
// tray or the badge. The next mesh starts it again.
export function stopNotificationPipeline(): void {
  const current = stops;
  stops = null;
  ownNickname = () => "";
  ownMentionSuffix = () => null;
  setQuickActionHandler(null);
  current?.forEach((stop) => stop());
}
