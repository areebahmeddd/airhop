// Local system notifications: inbound messages, nearby peers, Ring and
// payments redeemed in the background.
//
// There is no push server and no FCM: the running app process raises each
// notification the moment a message lands over any transport (BLE, Wi-Fi,
// courier, Nostr). On Android the foreground service keeps that process alive
// with the app off screen; on iOS it fires whenever the OS has the app awake (a
// BLE wake, or in the foreground).
//
// The pure decisions (whether to notify, and the text) live in
// notification-policy.ts. This module owns the platform side effects and the
// small amount of module-level state the policy needs: whether the app is
// foregrounded, and which conversation is currently open.

import { getLanguage, t } from "@i18n";
import { arrived } from "@platform/haptics";
import { stopRingAlert } from "@platform/ring-alert";
import type { ChatMessage } from "@store/chat-store";
import {
  clearHeldQuickActions,
  holdQuickAction,
  loadHeldQuickActions,
  type QuickAction,
} from "@store/held-quick-actions";
import { useIncomingRingStore } from "@store/incoming-ring-store";
import { RING_ALERT_DURATION_MS } from "@store/ring-store";
import { useSettingsStore } from "@store/settings-store";
import { dmChannel, isDmChannel, peerIDOfDm } from "@utils/channel-key";
import { channelLabel } from "@utils/conversation-display-name";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import {
  isRoomAlertRepeat,
  NEARBY_COOLDOWN_MS,
  nearbyNotificationContent,
  notificationContentFor,
  paymentNotificationContent,
  ringNotificationContent,
  shouldHapticPing,
  shouldNotifyNearby,
  shouldSystemNotify,
} from "./notification-policy";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

// Android notification channel for messages. Separate from the silent "mesh
// running" foreground-service channel, and high importance so a message
// arrives as a heads-up card.
const MESSAGES_CHANNEL_ID = "messages";

// Nearby peers get their own Android channel, at low importance: the notice
// lands in the shade with no sound or heads-up card, and the user can silence
// this one category in system settings without losing message notifications.
const NEARBY_CHANNEL_ID = "nearby";
// One id, so a later notice replaces the last rather than stacking.
const NEARBY_NOTIFICATION_ID = "nearby_peers";

// The tabs a notice that is not about a conversation can open.
type NoticeTab = "mesh" | "wallet";

// Reply and Mark as read on a message card. Neither brings the app forward:
// that is the point of answering from the shade. Both ask for the device
// passcode on iOS, so a locked phone answers nobody; Android has no such switch
// for an inline reply, and its lock screen hides the actions only where the
// user has set it to hide sensitive content.
const MESSAGE_CATEGORY_ID = "message";
const REPLY_ACTION_ID = "reply";
const MARK_READ_ACTION_ID = "mark_read";

// Responses already acted on. A cold start can hand the same response to the
// listener and to the last-response read, and a reply must not go out twice.
const MAX_SEEN_RESPONSES = 32;

const PAYMENT_ID_PREFIX = "payment_";

// The floor between two arrival haptics. A busy room while another thread is
// open would otherwise buzz on every message; one pulse per burst still says
// something came in.
const ARRIVED_COOLDOWN_MS = 3_000;

// Own channel, same reason nearby has one: per-category system control, so
// silencing messages doesn't silence Ring or vice versa. MAX importance for
// the heads-up card; the ringing itself is the native loop (PROTOCOLS.md
// section 3.3), so one card is enough. Re-posting would only get quieter
// under Android 15's notification cooldown.
//
// PUBLIC on the lock screen: the card says "X is ringing you" and nothing
// else, and hide-previews already blanks the name.
const RING_CHANNEL_ID = "ring_alert";

// iOS cannot loop a sound outside a call, so a ring there is a chain of local
// notifications with the default sound, canceled together when the ring is
// answered. Three: enough to be a ring rather than a ping, few enough that a
// phone left on a desk is not still buzzing a minute later.
const IOS_RING_PULSE_SECONDS = [0, 15, 30];

// Live view state the policy consults. Kept module-local (not in a store)
// because only this service reads it and it must be readable synchronously from
// the inbound handler.
let appActive = true;
let activeChannel = "";
let navigate: ((channel: string) => void) | null = null;
let openTab: ((tab: NoticeTab) => void) | null = null;
// A tap that arrived with no screen to route it to: the mesh (and this module)
// can outlive the UI on Android, and a boot start runs with none at all. Held
// until a navigator registers, which is the Activity the tap launched.
let pendingChannel: string | null = null;
let pendingTab: NoticeTab | null = null;
let quickActionHandler: ((action: QuickAction) => void) | null = null;
const seenResponses: string[] = [];
// The language the message category's buttons were last registered in, so a
// language change re-registers them before the next card.
let categoryLanguage: string | null = null;
let categoryRegistration: Promise<void> = Promise.resolve();
let configured = false;
let responseSub: Notifications.EventSubscription | null = null;
// When the last nearby notice went out, for the cooldown. Not persisted: a
// relaunch is rare, and a fresh run may start with a clean cooldown.
let lastNearbyNotifiedAtMs: number | null = null;
let lastArrivedAtMs = 0;
// When each open room's card last rang, for `isRoomAlertRepeat`. Cleared as
// the card is, so the next line after a read rings again.
const lastRoomAlertAtMs = new Map<string, number>();
// One notice per payment, never replacing another: the counter separates two
// redeemed in the same millisecond (a backlog drained on reconnect), and the
// time keeps a relaunch's first id off one still in the tray.
let paymentSeq = 0;

// Stable per-conversation notification id, so repeated messages from the same
// chat collapse into (and update) one notification rather than stacking, and so
// opening the chat can dismiss exactly that one. Notification ids must be
// simple strings, hence the sanitizing.
function channelToId(channel: string): string {
  return `msg_${channel.replace(/[^a-zA-Z0-9]/g, "_")}`;
}

// Separate from the conversation's message id, so a ring never coalesces
// with an unread-message banner for the same thread. One id per pulse, since
// a scheduled notification replaces any pending one with the same id.
function ringIdFor(channel: string, pulse = 0): string {
  const base = `ring_${channel.replace(/[^a-zA-Z0-9]/g, "_")}`;
  return pulse === 0 ? base : `${base}_${String(pulse)}`;
}

function isRingNotification(n: Notifications.Notification): boolean {
  return n.request.identifier.startsWith("ring_");
}

export function setNotificationsAppActive(active: boolean): void {
  appActive = active;
}

// For a caller outside this module that needs the same foreground check:
// notification-pipeline's ring wiring, choosing between the live overlay and
// raiseRingNotification below.
export function isAppActive(): boolean {
  return appActive;
}

export function setNotificationsActiveChannel(channel: string): void {
  activeChannel = channel;
}

// Whether the user is looking at this conversation right now: app in front,
// thread open.
export function isReadingChannel(channel: string): boolean {
  return appActive && activeChannel === channel;
}

// Null when the screen that registered it goes away, so a later tap waits for
// the next one rather than calling into an unmounted tree.
export function setNotificationNavigator(
  fn: ((channel: string) => void) | null,
): void {
  navigate = fn;
  if (fn !== null && pendingChannel !== null) {
    const channel = pendingChannel;
    pendingChannel = null;
    fn(channel);
  }
}

// Opens a conversation from somewhere other than a tapped notification, e.g.
// ring-alert-sheet's "Open" action. Same registered navigator as a tapped
// notification. A no-op before it's registered (app still booting).
export function openConversation(channel: string): void {
  navigate?.(channel);
}

// Where a notice that is not about a conversation goes when tapped: the Mesh
// tab for a nearby notice, the Wallet for a payment. Separate from the
// conversation navigator above because it lands on a tab, not in a chat.
export function setTabNavigator(fn: ((tab: NoticeTab) => void) | null): void {
  openTab = fn;
  if (fn !== null && pendingTab !== null) {
    const tab = pendingTab;
    pendingTab = null;
    fn(tab);
  }
}

// What acts on a Reply or Mark as read. Set with the mesh, which a reply needs
// and this module must not import; held answers run the moment it is set.
export function setQuickActionHandler(
  fn: ((action: QuickAction) => void) | null,
): void {
  quickActionHandler = fn;
  if (fn === null) return;
  const held = loadHeldQuickActions(Date.now());
  if (held.length === 0) return;
  // Cleared first, so an answer that throws is not run again on every start.
  clearHeldQuickActions();
  for (const action of held) {
    // Its "Waiting to send" card is answered now, whatever the outcome.
    if (action.kind === "reply") void dismissHeldCard(action.channel);
    runQuickAction(fn, action);
  }
}

// Never throws: this runs inside a mesh start and a tray callback, and a send
// that failed must cost the reply, not the app.
function runQuickAction(
  fn: (action: QuickAction) => void,
  action: QuickAction,
): void {
  try {
    fn(action);
  } catch {
    // The row, if one was written, is left failed for Retry by the launch sweep.
  }
}

// Ask for notification permission. Separate from configureNotifications so the
// prompt is sequenced with the Bluetooth and location prompts in one place
// (startMeshDependents in mesh-launch) rather than racing them, which on a
// fresh install swallows this prompt and can crash. Denied, there are no system
// notifications, but in-app badges and the foreground haptic still work.
//
// Never throws: a permission-layer failure must not take down mesh startup.
export async function requestNotificationPermission(): Promise<void> {
  try {
    const current = await Notifications.getPermissionsAsync();
    if (!current.granted && current.canAskAgain) {
      await Notifications.requestPermissionsAsync();
    }
  } catch {
    // Notifications stay off; the app works without them.
  }
}

// One-time setup: notification handler, Android channel, and tap routing (both
// while running and from a cold start via a tapped notification). Does NOT ask
// for permission, see requestNotificationPermission. Safe to call more than once.
export async function configureNotifications(): Promise<void> {
  if (configured) return;
  configured = true;

  Notifications.setNotificationHandler({
    handleNotification: (notification) =>
      Promise.resolve({
        // Presented only while backgrounded. One delivered in the foreground
        // stays quiet, since the in-app badges cover it; the badge and the
        // list still update.
        //
        // A ring is the exception for sound alone: on iOS the overlay can only
        // buzz, and these pulses are what make a foreground ring audible. No
        // banner, since the overlay is the banner.
        shouldShowBanner: !appActive,
        shouldShowList: true,
        shouldPlaySound: !appActive || isRingNotification(notification),
        shouldSetBadge: true,
      }),
  });

  // Channel creation is best-effort, and its failure must not take the tap
  // routing below with it.
  //
  // These three awaits must stay wrapped. Unwrapped inside a function called as
  // `void configureNotifications()`, a rejection from any of them does two things
  // at once: it escapes as an unhandled rejection, which the global handler turns
  // into the full-screen error fallback, and it skips the response listener, so
  // notification taps stop routing for the whole session. The `configured` latch
  // is set before the first await, so nothing ever retries. A channel that could
  // not be created costs a default-styled notification; it should never cost the
  // app its UI.
  if (Platform.OS === "android") {
    try {
      await Notifications.setNotificationChannelAsync(MESSAGES_CHANNEL_ID, {
        name: t("notif.channel.messages"),
        importance: Notifications.AndroidImportance.HIGH,
        vibrationPattern: [0, 200],
        lockscreenVisibility:
          Notifications.AndroidNotificationVisibility.PRIVATE,
      });
      await Notifications.setNotificationChannelAsync(NEARBY_CHANNEL_ID, {
        name: t("notif.channel.nearby"),
        description: t("notif.channel.nearby_desc"),
        // LOW: no sound, no heads-up card. It waits in the shade to be found.
        importance: Notifications.AndroidImportance.LOW,
        vibrationPattern: null,
        lockscreenVisibility:
          Notifications.AndroidNotificationVisibility.PRIVATE,
      });
      await Notifications.setNotificationChannelAsync(RING_CHANNEL_ID, {
        name: t("notif.channel.ring"),
        description: t("notif.channel.ring_desc"),
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 400, 200, 400, 200, 400],
        lockscreenVisibility:
          Notifications.AndroidNotificationVisibility.PUBLIC,
        bypassDnd: false,
      });
    } catch {
      // Android will deliver on the default channel instead.
    }
  }

  responseSub?.remove();
  responseSub = Notifications.addNotificationResponseReceivedListener(
    (response) => {
      routeFromResponse(response);
    },
  );

  // Launched by tapping a notification while the app was killed.
  //
  // The synchronous reader, not the deprecated `getLastNotificationResponseAsync`:
  // the response is already in memory by the time the module loads, and awaiting
  // it would open a window in which the tapped conversation could be overtaken by
  // whatever tab the app was going to open anyway.
  //
  // Guarded for the same reason as the channels above: routing the tap is a
  // nicety, and losing the listener to it would be a bad trade.
  try {
    const last = Notifications.getLastNotificationResponse();
    if (last) routeFromResponse(last);
  } catch {
    // The app opens on its usual tab instead of the tapped conversation.
  }
}

function routeFromResponse(response: Notifications.NotificationResponse): void {
  const data = response.notification.request.content.data;
  const channel = data?.channel;
  const action = response.actionIdentifier;
  if (action === REPLY_ACTION_ID || action === MARK_READ_ACTION_ID) {
    if (typeof channel === "string") void takeQuickAction(response, channel);
    return;
  }
  if (typeof channel === "string") {
    if (navigate !== null) navigate(channel);
    else pendingChannel = channel;
    void dismissNotificationsFor(channel);
    return;
  }
  const screen = data?.screen;
  if (screen === "mesh" || screen === "wallet") {
    if (openTab !== null) openTab(screen);
    else pendingTab = screen;
    if (screen === "mesh") void dismissNearbyNotification();
  }
}

async function takeQuickAction(
  response: Notifications.NotificationResponse,
  channel: string,
): Promise<void> {
  const { identifier } = response.notification.request;
  const key = `${identifier}:${String(response.notification.date)}:${response.actionIdentifier}`;
  if (seenResponses.includes(key)) return;
  seenResponses.push(key);
  if (seenResponses.length > MAX_SEEN_RESPONSES) seenResponses.shift();
  // Spent, so a later read of the last response cannot act on it again.
  try {
    Notifications.clearLastNotificationResponse();
  } catch {
    // The seen list above still stops a repeat in this process.
  }
  const generation = currentWipeGeneration();
  // Taken down either way: Android keeps a replied card spinning until the app
  // updates it, and an answered card has nothing left to say. A ring from the
  // same DM ends too, as opening the thread ends it. Awaited, so it cannot land
  // after, and take down, a card posted under the same id.
  await dismissNotificationsFor(channel);
  // A wipe meanwhile destroyed the conversation this answers.
  if (!isCurrentWipeGeneration(generation)) return;
  const atMs = Date.now();
  const action: QuickAction =
    response.actionIdentifier === REPLY_ACTION_ID
      ? { kind: "reply", channel, text: response.userText ?? "", atMs }
      : { kind: "read", channel, atMs };
  // Nothing can send yet (an iOS background launch before the mesh is up), so
  // it waits on disk for the next mesh start rather than in this process.
  if (quickActionHandler !== null) runQuickAction(quickActionHandler, action);
  else if (!holdQuickAction(action, atMs)) {
    if (action.kind === "reply") void notifyReply(channel, "failed");
  } else if (action.kind === "reply") {
    // The card it was typed into is gone, so this one says it has not sent.
    void notifyReply(channel, "held");
  }
}

// The message category's buttons, registered in the current language before a
// card that uses them. Best effort: a card whose category failed to register
// shows no buttons, and a tap still opens the chat. One registration at a time,
// shared: two cards awaiting separate ones could post out of order, the older
// text replacing the newer.
function ensureMessageCategory(): Promise<void> {
  const language = getLanguage();
  if (categoryLanguage !== language) {
    categoryLanguage = language;
    categoryRegistration = registerMessageCategory(language);
  }
  return categoryRegistration;
}

async function registerMessageCategory(language: string): Promise<void> {
  try {
    await Notifications.setNotificationCategoryAsync(MESSAGE_CATEGORY_ID, [
      {
        identifier: REPLY_ACTION_ID,
        buttonTitle: t("notif.action.reply"),
        textInput: {
          submitButtonTitle: t("notif.action.send"),
          placeholder: t("chat.thread.message_placeholder"),
        },
        options: {
          opensAppToForeground: false,
          isAuthenticationRequired: true,
        },
      },
      {
        identifier: MARK_READ_ACTION_ID,
        buttonTitle: t("notif.action.mark_read"),
        options: {
          opensAppToForeground: false,
          isAuthenticationRequired: true,
        },
      },
    ]);
  } catch {
    // Retried before the next card, unless the language moved on meanwhile.
    if (categoryLanguage === language) categoryLanguage = null;
  }
}

// Called for every genuinely-new inbound message (see chat-store's inbound
// observer). Decides between a system notification (backgrounded), a soft
// haptic (foreground, different chat), or nothing (your own message, or the
// chat you are looking at).
export async function handleInboundMessage(
  msg: ChatMessage,
  totalUnread: number,
  // Decided by the caller, which holds the chat and settings state and knows
  // this phone's nickname.
  opts: {
    // The message names the local user.
    mentionsMe?: boolean;
    // The card carries Reply and Mark as read (offersQuickActions).
    quickActions?: boolean;
    // A keyless mesh room or location cell (isOpenRoom).
    openRoom?: boolean;
  } = {},
): Promise<void> {
  const mentionsMe = opts.mentionsMe === true;
  const quickActions = opts.quickActions === true;
  const nowMs = Date.now();
  if (
    shouldHapticPing({
      isMine: msg.isMine,
      isSystem: msg.isSystem,
      appActive,
      channel: msg.channel,
      activeChannel,
    })
  ) {
    if (nowMs - lastArrivedAtMs >= ARRIVED_COOLDOWN_MS) {
      lastArrivedAtMs = nowMs;
      arrived();
    }
  }

  if (
    !shouldSystemNotify({
      isMine: msg.isMine,
      isSystem: msg.isSystem,
      appActive,
    })
  ) {
    return;
  }
  if (
    isRoomAlertRepeat({
      openRoom: opts.openRoom === true,
      mentionsMe,
      lastAlertAtMs: lastRoomAlertAtMs.get(msg.channel),
      nowMs,
    })
  ) {
    return;
  }
  // A mention starts the window too, so the next plain line does not replace
  // its card at once.
  if (opts.openRoom === true) lastRoomAlertAtMs.set(msg.channel, nowMs);

  const { title, body } = notificationContentFor(
    msg,
    channelLabel(msg.channel),
    useSettingsStore.getState().hideNotificationPreviews,
    mentionsMe,
  );
  if (quickActions) await ensureMessageCategory();
  try {
    await Notifications.scheduleNotificationAsync({
      identifier: channelToId(msg.channel),
      content: {
        title,
        body,
        data: { channel: msg.channel },
        sound: "default",
        badge: totalUnread,
        ...(quickActions ? { categoryIdentifier: MESSAGE_CATEGORY_ID } : {}),
      },
      // A channel-only trigger delivers immediately on the given Android
      // channel; iOS ignores channelId and delivers immediately too.
      trigger:
        Platform.OS === "android" ? { channelId: MESSAGES_CHANNEL_ID } : null,
    });
  } catch {
    // Permission denied or the platform refused it: fall back to the in-app
    // badges, which are always accurate regardless.
  }
}

// Called whenever the set of nearby peers changes (see notification-pipeline),
// with the reachable count before and after. Almost every call is a no-op:
// shouldNotifyNearby only lets through an empty mesh coming alive while the app
// is in the background, and then only once per cooldown.
//
// The one background event that is not a message and still worth surfacing.
// On Android the foreground service keeps the mesh scanning with the app off
// screen, so peers really are found while nobody is looking.
export async function handleNearbyPeers(
  peerCount: number,
  previousPeerCount: number,
): Promise<void> {
  const nowMs = Date.now();
  if (
    !shouldNotifyNearby({
      appActive,
      peerCount,
      previousPeerCount,
      nowMs,
      lastNotifiedAtMs: lastNearbyNotifiedAtMs,
      cooldownMs: NEARBY_COOLDOWN_MS,
    })
  ) {
    return;
  }
  // Stamped before the await, so two peers arriving in the same instant cannot
  // both pass the cooldown and post twice.
  lastNearbyNotifiedAtMs = nowMs;

  const { title, body } = nearbyNotificationContent(peerCount);
  try {
    await Notifications.scheduleNotificationAsync({
      identifier: NEARBY_NOTIFICATION_ID,
      content: {
        title,
        body,
        data: { screen: "mesh" },
        // No sound and no badge on purpose: the badge counts unread messages,
        // and nobody is waiting on a reply here.
      },
      trigger:
        Platform.OS === "android" ? { channelId: NEARBY_CHANNEL_ID } : null,
    });
  } catch {
    // Permission denied or the platform refused it. The Mesh tab shows the same
    // peers the moment the app is opened, so nothing is actually lost.
  }
}

// A payment redeemed while the app was in the background. On the messages
// channel rather than one of its own: money arriving is read like a message,
// and a separate channel would be one more switch to find in system settings.
export async function notifyPaymentReceived(
  amount: string,
  unit: string,
  from: string,
): Promise<void> {
  const { title, body } = paymentNotificationContent(
    amount,
    unit,
    from,
    useSettingsStore.getState().hideNotificationPreviews,
  );
  try {
    await Notifications.scheduleNotificationAsync({
      identifier: `${PAYMENT_ID_PREFIX}${String(Date.now())}_${String(++paymentSeq)}`,
      content: { title, body, data: { screen: "wallet" }, sound: "default" },
      trigger:
        Platform.OS === "android" ? { channelId: MESSAGES_CHANNEL_ID } : null,
    });
  } catch {
    // Permission denied or the platform refused it. The wallet shows the
    // payment in Activity the moment the app is opened.
  }
}

// Clear payment notices once the Wallet is on screen, as a conversation's are
// once it is opened: the payments are in Activity now.
export async function dismissPaymentNotifications(): Promise<void> {
  try {
    const shown = await Notifications.getPresentedNotificationsAsync();
    await Promise.all(
      shown
        .map((n) => n.request.identifier)
        .filter((id) => id.startsWith(PAYMENT_ID_PREFIX))
        .map((id) => Notifications.dismissNotificationAsync(id)),
    );
  } catch {
    // Nothing delivered, or the platform has no tray: ignore.
  }
}

// Drop the nearby notice once the user is in the app: they can see the mesh for
// themselves now, and a stale "someone nearby" from ten minutes ago is worse
// than none. Also called when the notice itself is tapped.
export async function dismissNearbyNotification(): Promise<void> {
  try {
    await Notifications.dismissNotificationAsync(NEARBY_NOTIFICATION_ID);
  } catch {
    // Nothing delivered, or the platform has no tray: ignore.
  }
}

// Clear a conversation's notification once the user opens it. Opening the
// thread also answers a ring, so the ring ends here too.
export async function dismissNotificationsFor(channel: string): Promise<void> {
  await dismissMessageNotificationFor(channel);
  await endRingAlertFor(channel);
}

// What became of a reply typed into a card, when it did not go out whole.
// Nobody is looking at the thread, so a card says it instead, and a tap opens
// the thread: a failed row there offers Retry.
//   failed: it did not go out, or was not allowed to any more
//   held: nothing can send it yet; it goes at the next mesh start
//   cut: longer than a card reply may run, so its end was not sent
export type ReplyOutcome = "failed" | "held" | "cut";

const REPLY_OUTCOME_KEYS = {
  failed: {
    title: "notif.reply.failed_title",
    body: "notif.reply.failed_body",
  },
  held: { title: "notif.reply.held_title", body: "notif.reply.held_body" },
  cut: { title: "notif.reply.cut_title", body: "notif.reply.cut_body" },
} as const;

export async function notifyReply(
  channel: string,
  outcome: ReplyOutcome,
): Promise<void> {
  const keys = REPLY_OUTCOME_KEYS[outcome];
  // Hidden previews never name a chat, here or anywhere.
  const chat = useSettingsStore.getState().hideNotificationPreviews
    ? t("notif.someone")
    : channelLabel(channel);
  try {
    await Notifications.scheduleNotificationAsync({
      // A held reply's card has an id of its own, so a message arriving in the
      // chat meanwhile does not replace it before it has sent.
      identifier:
        outcome === "held" ? heldCardId(channel) : channelToId(channel),
      content: {
        title: t(keys.title),
        body: t(keys.body, { chat }),
        data: { channel },
        sound: "default",
      },
      trigger:
        Platform.OS === "android" ? { channelId: MESSAGES_CHANNEL_ID } : null,
    });
  } catch {
    // Permission gone or refused: the row in the thread still says what happened.
  }
}

function heldCardId(channel: string): string {
  return `held_${channel.replace(/[^a-zA-Z0-9]/g, "_")}`;
}

async function dismissHeldCard(channel: string): Promise<void> {
  try {
    await Notifications.dismissNotificationAsync(heldCardId(channel));
  } catch {
    // Already gone.
  }
}

// Take every message card out of the shade, for the moment the app lock is
// switched on: their Reply and Mark as read would act past it.
export async function dismissMessageNotifications(): Promise<void> {
  lastRoomAlertAtMs.clear();
  let presented: Notifications.Notification[];
  try {
    presented = await Notifications.getPresentedNotificationsAsync();
  } catch {
    // No tray on this platform.
    return;
  }
  for (const n of presented) {
    const id = n.request.identifier;
    if (!id.startsWith("msg_")) continue;
    try {
      await Notifications.dismissNotificationAsync(id);
    } catch {
      // Already gone.
    }
  }
}

// Clear a conversation's message card and nothing else, for disappearing
// messages: the card shows text the sweep just removed. A ring is left alone,
// since a sweep is no answer to it.
export async function dismissMessageNotificationFor(
  channel: string,
): Promise<void> {
  lastRoomAlertAtMs.delete(channel);
  try {
    await Notifications.dismissNotificationAsync(channelToId(channel));
  } catch {
    // Nothing delivered for this channel, or the platform has no tray: ignore.
  }
}

// Stop a ring for this conversation wherever it is sounding: the overlay
// (whose teardown stops the native loop it started), the delivered card, and
// on iOS every pulse still scheduled. Safe when nothing is ringing. The store
// update happens before the first await, so a caller may rely on the overlay
// having moved on.
//
// The loop is stopped directly only when no overlay owns it: after a JS
// reload mid-ring, or for this ring sounding with no overlay mounted, which
// notification-pipeline started. Somebody else's ring keeps sounding:
// opening one conversation must not silence a ring from another.
export async function endRingAlertFor(channel: string): Promise<void> {
  const overlay = useIncomingRingStore.getState();
  if (overlay.current === null) {
    await stopRingAlert();
  } else if (isDmChannel(channel)) {
    const peerID = peerIDOfDm(channel);
    const unowned = overlay.overlays === 0 && overlay.current.peerID === peerID;
    overlay.removeFor(peerID);
    if (unowned) await stopRingAlert();
  }
  for (let pulse = 0; pulse < IOS_RING_PULSE_SECONDS.length; pulse++) {
    const id = ringIdFor(channel, pulse);
    try {
      await Notifications.cancelScheduledNotificationAsync(id);
    } catch {
      // Not scheduled, or already fired.
    }
    try {
      await Notifications.dismissNotificationAsync(id);
    } catch {
      // Nothing delivered, or no tray.
    }
  }
}

// The system-tray half of a ring that already passed every check in
// mesh-service.onRing. The overlay owns the ringing; this is what answers it
// from outside the app. Raised on arrival, or when the app is backgrounded
// mid-ring, with `remainingMs` trimming the iOS pulses to the window left.
//
// Android: one heads-up card, only when the app is not in front. iOS: the
// pulse chain, in the foreground too, since it is the only sound an iOS ring
// has. Pulses are time-sensitive so they land through a Focus the user has
// let the app through; the silent switch still wins.
export async function raiseRingNotification(
  peerID: string,
  senderName: string,
  remainingMs = RING_ALERT_DURATION_MS,
): Promise<void> {
  const channel = dmChannel(peerID);
  const { title, body } = ringNotificationContent(
    senderName,
    useSettingsStore.getState().hideNotificationPreviews,
  );
  const content: Notifications.NotificationContentInput = {
    title,
    body,
    data: { channel },
    sound: "default",
    interruptionLevel: "timeSensitive",
    // No badge field: notification-pipeline keeps the badge at total unread.
  };
  if (Platform.OS === "android") {
    try {
      await Notifications.scheduleNotificationAsync({
        identifier: ringIdFor(channel),
        content,
        trigger: { channelId: RING_CHANNEL_ID },
      });
    } catch {
      // The overlay's loop still rings, and the bell row waits in the thread.
    }
    return;
  }
  for (let pulse = 0; pulse < IOS_RING_PULSE_SECONDS.length; pulse++) {
    const seconds = IOS_RING_PULSE_SECONDS[pulse];
    if (seconds * 1000 >= remainingMs) break;
    try {
      await Notifications.scheduleNotificationAsync({
        identifier: ringIdFor(channel, pulse),
        content,
        trigger:
          seconds === 0
            ? null
            : {
                type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds,
              },
      });
    } catch {
      // A pulse that could not be scheduled is one fewer; the others stand.
    }
  }
}

// Take the delivered message, ring and payment cards out of the shade, for the
// moment "Hide previews" is switched on. They were rendered with the sender and
// the text or amount, and the lock screen keeps showing them whatever the
// setting now says. Not the nearby notice, which names nobody.
//
// The iOS ring pulses still to come go too: each was scheduled with the
// sender's name already in it. That ring ends early, which is the price of not
// naming anyone after being told not to.
export async function dismissPreviewNotifications(): Promise<void> {
  await cancelScheduledRings();
  let presented: Notifications.Notification[];
  try {
    presented = await Notifications.getPresentedNotificationsAsync();
  } catch {
    // No tray on this platform.
    return;
  }
  for (const n of presented) {
    const id = n.request.identifier;
    if (
      !id.startsWith("msg_") &&
      !id.startsWith("held_") &&
      !id.startsWith(PAYMENT_ID_PREFIX) &&
      !isRingNotification(n)
    ) {
      continue;
    }
    try {
      await Notifications.dismissNotificationAsync(id);
    } catch {
      // Already gone.
    }
  }
}

// For turning Ring alerts off: the overlay and native loop are stopped by the
// mesh, but on iOS a ring is a series of pulses already scheduled with the OS,
// which would keep sounding after the user said no more rings.
export async function endAllRingAlerts(): Promise<void> {
  await cancelScheduledRings();
  let presented: Notifications.Notification[] = [];
  try {
    presented = await Notifications.getPresentedNotificationsAsync();
  } catch {
    // No tray on this platform.
  }
  for (const n of presented) {
    if (!isRingNotification(n)) continue;
    try {
      await Notifications.dismissNotificationAsync(n.request.identifier);
    } catch {
      // Already gone.
    }
  }
}

// The iOS ring pulses scheduled and not yet fired.
async function cancelScheduledRings(): Promise<void> {
  let scheduled: Notifications.NotificationRequest[];
  try {
    scheduled = await Notifications.getAllScheduledNotificationsAsync();
  } catch {
    // No scheduler on this platform.
    return;
  }
  for (const request of scheduled) {
    if (!request.identifier.startsWith("ring_")) continue;
    try {
      await Notifications.cancelScheduledNotificationAsync(request.identifier);
    } catch {
      // Already fired.
    }
  }
}

// Take every delivered notification out of the shade, and clear the badge.
//
// For the panic wipe. A delivered notification carries a sender nickname and a
// message preview and lives in the system tray, not in any store the wipe
// clears, so it survives the process and keeps rendering on the lock screen of a
// phone whose database has just been destroyed. Nothing else should call this:
// clearing someone's whole tray is the wipe's business and nobody else's.
export async function dismissAllNotifications(): Promise<void> {
  // A held tap or answer names a conversation the wipe has just destroyed.
  pendingChannel = null;
  pendingTab = null;
  lastRoomAlertAtMs.clear();
  clearHeldQuickActions();
  try {
    await Notifications.dismissAllNotificationsAsync();
  } catch {
    // No tray on this platform, or nothing delivered.
  }
  // Pending as well as delivered: a ring pulse still scheduled would name its
  // sender on the lock screen after the wipe.
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
  } catch {
    // Nothing scheduled, or unsupported here.
  }
  try {
    await Notifications.setBadgeCountAsync(0);
  } catch {
    // Badges are unsupported here.
  }
}

// Keep the app icon badge in step with total unread (iOS shows the number;
// Android surfaces a launcher dot where supported).
export async function setAppBadgeCount(count: number): Promise<void> {
  try {
    await Notifications.setBadgeCountAsync(count);
  } catch {
    // Unsupported launcher or denied: ignore.
  }
}
