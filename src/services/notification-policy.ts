// The pure decisions behind message notifications: whether to raise one, and
// with what text. notification-service.ts owns the side effects (presenting,
// dismissing, badging).
//
// The translation runtime is a catalog lookup, not a platform call: the one
// native read behind it (the device's language list) is mocked in tests and
// falls back to English if it throws.

import {
  RingRefusalReason,
  type RingRefusalReasonValue,
} from "@core/mesh/wire/ring-payload";
import { t, tPlural } from "@i18n";
import type { ChatAttachment, ChatMessage } from "@store/chat-store";
import { RING_COOLDOWN_MS, RING_STALENESS_MS } from "@store/ring-store";
import {
  isDmChannel,
  isGroupChannel,
  isManualGeoChannel,
} from "@utils/channel-key";
import { messagePreviewText } from "@utils/message-preview";

// One-line summary of an attachment, in place of a body.
export function attachmentSummary(attachment: ChatAttachment): string {
  switch (attachment.type) {
    case "image":
      return t("notif.preview.photo");
    case "voice":
      return t("notif.preview.voice");
    case "video":
      return t("notif.preview.video");
    case "document":
      return attachment.name
        ? t("notif.preview.document_named", { name: attachment.name })
        : t("notif.preview.document");
  }
}

// What a message reduces to in a notification body: a media summary for an
// attachment, otherwise what a list row shows, so an ecash token reads as its
// amount rather than as the token.
export function messagePreview(msg: ChatMessage): string {
  if (msg.attachment) return attachmentSummary(msg.attachment);
  return messagePreviewText(msg);
}

// Title/body for a message notification. DMs read as "<sender>: <preview>";
// channels lead with the room name and name the sender inside the body, so a
// busy channel is still attributable at a glance. `channelLabel` is the resolved
// display name for the channel (group name, "#<geohash>", "#city"); the caller
// passes it because resolving it needs store access, and this file stays pure.
// It falls back to the raw channel key so the title is never blank.
//
// `hidePreviews` redacts both the sender and the body, saying only that
// something arrived. The system renders a notification on the lock screen
// without the phone being unlocked, so a full preview is readable by anyone who
// can see the screen. It is a caller-supplied argument rather than a store read
// so this file stays pure and each case is directly testable.
//
// Redaction never touches the routing data the caller attaches separately, so a
// hidden notification still opens the right thread when tapped.
export function notificationContentFor(
  msg: ChatMessage,
  channelLabel?: string,
  hidePreviews = false,
  mentionsMe = false,
): {
  title: string;
  body: string;
} {
  if (isDmChannel(msg.channel)) {
    if (hidePreviews) {
      return { title: t("notif.hidden.title"), body: t("notif.hidden.dm") };
    }
    return { title: msg.senderNickname, body: messagePreview(msg) };
  }
  // A mention is the one message in a busy room actually addressed to you, and
  // it is already the only thing allowed past a mute. Reading identically to
  // every other line would make the notification the user most needs to pick
  // out the hardest to find. Names the sender rather than the room, since who
  // is asking is the useful half.
  if (mentionsMe) {
    if (hidePreviews) {
      return {
        title: t("notif.hidden.title"),
        body: t("notif.hidden.mention"),
      };
    }
    return {
      title: t("notif.mention.title", { sender: msg.senderNickname }),
      body: messagePreview(msg),
    };
  }
  // A redacted channel notification keeps the room name. The channel a person
  // is in is not the secret the body is, and without it every notification
  // would be identical and none would be worth tapping.
  const title = channelLabel ?? msg.channel;
  if (hidePreviews) {
    return { title, body: t("notif.hidden.channel") };
  }
  return {
    title,
    // The sender's nickname is user content and stays exactly as they set it;
    // only the punctuation joining it to the preview is translated.
    body: t("notif.channel_message", {
      sender: msg.senderNickname,
      preview: messagePreview(msg),
    }),
  };
}

// A system-tray notification is raised only for an inbound message that arrives
// while the app is not in the foreground. In the foreground the live unread
// badges already tell the story, so a banner would just be noise. Local system
// notices (isSystem) are never externalized.
export function shouldSystemNotify(p: {
  isMine: boolean;
  isSystem?: boolean;
  appActive: boolean;
}): boolean {
  return !p.isMine && !p.isSystem && !p.appActive;
}

// Whether a message card offers Reply and Mark as read. Only where the audience
// is known and bounded (a DM, a private group, a private channel): a public room
// or a location cell reaches whoever is there, too much to post into from a
// lock screen. Never with previews hidden, which would be a reply to words not
// shown, or with the app lock on, which an action taken from the shade walks
// past.
export function offersQuickActions(p: {
  channel: string;
  hasChannelKey: boolean;
  hidePreviews: boolean;
  appLockEnabled: boolean;
}): boolean {
  if (p.hidePreviews || p.appLockEnabled) return false;
  return isDmChannel(p.channel) || isGroupChannel(p.channel) || p.hasChannelKey;
}

// Older public-room messages are replayed history (relay lookback, mesh sync),
// not news. The notice bell and board badges use the same window, so a
// subscription's replay or a gossip backfill rings none of them.
export const ROOM_REPLAY_WINDOW_MS = 5 * 60 * 1000;

// A mesh room or a location cell with no key: whoever is in range reads it.
export function isOpenRoom(channel: string, hasChannelKey: boolean): boolean {
  return (
    (channel.startsWith("#") || isManualGeoChannel(channel)) && !hasChannelKey
  );
}

// Public rooms only: a late DM, group or private channel message is still news.
export function isReplayedRoomMessage(p: {
  channel: string;
  timestampMs: number;
  hasChannelKey: boolean;
  nowMs: number;
}): boolean {
  return (
    isOpenRoom(p.channel, p.hasChannelKey) &&
    p.nowMs - p.timestampMs > ROOM_REPLAY_WINDOW_MS
  );
}

// A busy public room would otherwise ring for every line. Its card rings once
// in this window and is left as it stands until then; a mention, a DM, a group
// or a private channel rings every time.
export const ROOM_ALERT_COOLDOWN_MS = 2 * 60 * 1000;

export function isRoomAlertRepeat(p: {
  openRoom: boolean;
  mentionsMe: boolean;
  lastAlertAtMs: number | undefined;
  nowMs: number;
}): boolean {
  if (!p.openRoom || p.mentionsMe || p.lastAlertAtMs === undefined) {
    return false;
  }
  return p.nowMs - p.lastAlertAtMs < ROOM_ALERT_COOLDOWN_MS;
}

// A soft haptic replaces the banner while the app is open and the user is on a
// different conversation: enough of a nudge to notice, without stacking system
// notifications on top of an app you are already looking at.
export function shouldHapticPing(p: {
  isMine: boolean;
  isSystem?: boolean;
  appActive: boolean;
  channel: string;
  activeChannel: string;
}): boolean {
  return (
    !p.isMine && !p.isSystem && p.appActive && p.channel !== p.activeChannel
  );
}

// Title/body for a payment redeemed in the background. `amount` and `unit` come
// formatted (amountParts), so a fiat mint reads in major units. Hidden previews
// drop both and the payer: a lock screen should not announce money arriving.
export function paymentNotificationContent(
  amount: string,
  unit: string,
  from: string,
  hidePreviews: boolean,
): { title: string; body: string } {
  if (hidePreviews) {
    return { title: t("notif.hidden.title"), body: t("notif.hidden.channel") };
  }
  return {
    title: t("wallet.nutzap.received_title", { amount, unit }),
    body: t("wallet.nutzap.received_body", { from }),
  };
}

// The floor between two nearby notices. The mesh finding someone is worth
// knowing about; it is not worth knowing about every time a radio flaps or a
// peer walks in and out of a doorway, and a phone in a pocket in a room full of
// Airhop users would otherwise buzz all afternoon. An hour makes this an
// occasional "the mesh is alive around you", which is all it is meant to be.
export const NEARBY_COOLDOWN_MS = 60 * 60 * 1000;

// Whether the mesh coming alive nearby is worth a notification right now.
//
// Three rules, and all of them exist to keep this rare:
//
//   * Foreground is never notified. The Mesh tab is showing the same peers
//     live, so a banner would be telling the user what is already on screen.
//   * Only the rising edge from an empty mesh. Peers joining a mesh that
//     already had someone in it change nothing worth interrupting for: you have
//     been told the mesh is alive.
//   * A cooldown on top, because the edge itself can repeat.
export function shouldNotifyNearby(p: {
  appActive: boolean;
  peerCount: number;
  previousPeerCount: number;
  nowMs: number;
  lastNotifiedAtMs: number | null;
  cooldownMs: number;
}): boolean {
  if (p.appActive) return false;
  if (p.peerCount === 0 || p.previousPeerCount > 0) return false;
  if (
    p.lastNotifiedAtMs !== null &&
    p.nowMs - p.lastNotifiedAtMs < p.cooldownMs
  ) {
    return false;
  }
  return true;
}

// Deliberately says nothing about who. A lock screen is the most public surface
// the app has, peers are pseudonymous anyway, and the useful fact is only that
// there is a mesh around you.
export function nearbyNotificationContent(peerCount: number): {
  title: string;
  body: string;
} {
  return {
    title: tPlural("notif.nearby.title", peerCount),
    body: t("notif.nearby.body"),
  };
}

// Ring: a contacts-only, opt-in "come check your messages" alert (see
// PROTOCOLS.md section 3.3, NoisePayloadType.RING). It rings through mute,
// so every guard against abuse lives here, not in the mute logic.
//
// Blocked senders aren't a check here: mesh-service refuses every packet
// from a blocked peer before any handler runs, this one included.
//
// Each check below is a reason to refuse; the first match wins, and a refused
// ring never reaches chat-store or the tray. The verdict is what the receiver
// tells the sender (RING_REFUSED). "stale" is checked first and never sent
// back: a ring that old is treated as never having arrived, and answering it
// would let a replay probe whether its sender is still permitted.
export type RingVerdict = "allow" | "stale" | RingRefusalReasonValue;

export function ringVerdict(p: {
  // Settings > Security's master switch. Off refuses every ring at once,
  // regardless of what any contact was granted.
  globallyEnabled: boolean;
  // Whether the sender is a saved contact holding the allowRing grant.
  senderMayRing: boolean;
  isSnoozed: boolean;
  // Milliseconds since we last accepted a ring from this sender, or null
  // if never.
  msSinceLastReceived: number | null;
  // Age of the ring at decrypt time: now minus the send time sealed in it.
  ringAgeMs: number;
}): RingVerdict {
  if (p.ringAgeMs > RING_STALENESS_MS) return "stale";
  if (!p.globallyEnabled) return RingRefusalReason.NOT_ALLOWED;
  if (!p.senderMayRing) return RingRefusalReason.NOT_ALLOWED;
  if (p.isSnoozed) return RingRefusalReason.SNOOZED;
  if (
    p.msSinceLastReceived !== null &&
    p.msSinceLastReceived < RING_COOLDOWN_MS
  ) {
    return RingRefusalReason.COOLDOWN;
  }
  return "allow";
}

// Title/body for the Ring alert. Shared by the foreground overlay and the
// backgrounded notification so the two never disagree. Not routed through
// notificationContentFor: a ring is a signal, not a message with a preview.
export function ringNotificationContent(
  senderName: string,
  hidePreviews = false,
): { title: string; body: string } {
  if (hidePreviews) {
    return { title: t("notif.hidden.title"), body: t("notif.ring.hidden") };
  }
  return {
    title: t("notif.ring.title", { sender: senderName }),
    body: t("notif.ring.body"),
  };
}
