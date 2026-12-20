// Chat state: channels, their messages and per-conversation settings, persisted
// to MMKV with each thread under a key of its own (see throttledChatStorage).

import {
  hasRemoteMediaMarkerPrefix,
  parseReaction,
} from "@core/mesh/wire/message-interaction";
import { mayContainToken } from "@core/payments/cashu";
import type { CatalogKey, TranslationVars } from "@i18n";
import { isDmChannel, isNostrDmChannel } from "@utils/channel-key";
import { chatListOf, hasPinRoom } from "@utils/chat-list";
import { MAX_CHANNEL_NAME } from "@utils/deep-link";
import {
  isMessageExpired,
  messageRetentionWindowMs,
  type WalletClaims,
} from "@utils/message-expiry";
import { create } from "zustand";
import {
  persist,
  type PersistStorage,
  type StorageValue,
} from "zustand/middleware";
import { useActivityStore } from "./activity-store";
import { useChannelMembersStore } from "./channel-members-store";
import { moveDraft } from "./composer-drafts";
import {
  forgetExpiredMessages,
  rememberExpiredMessages,
  wasExpiredMessage,
} from "./expired-messages";
import { getStorage } from "./mmkv";
import { OUTBOX_TTL_MS, useOutboxStore } from "./outbox-store";
import { useSettingsStore } from "./settings-store";

export type AttachmentType = "image" | "voice" | "document" | "video";

// Delivery lifecycle of an outgoing message (isMine only). "sent" means it left
// the device; "delivered" and "read" are the recipient's receipts, over
// whichever transport carried them.
export type MessageStatus =
  | "sending"
  | "sent"
  // Handed to a store-and-forward courier, or to a gateway to publish.
  | "carried"
  // Held locally, retried over the mesh or the internet when a route returns.
  | "queued"
  | "delivered"
  | "read"
  | "failed"
  // The sender pulled an ecash payment back into their wallet before it landed.
  // Set only on a token message, and only by the wallet's reclaim.
  | "reclaimed";

// Progression rank, so a status only ever moves forward (a late "delivered"
// never downgrades a message that is already "read").
//
// "reclaimed" outranks everything deliberately. It is terminal, and it describes
// the money rather than the packet: once the proofs are back in the sender's
// balance, a late receipt must not relabel the bubble "delivered" and imply the
// recipient was paid.
const STATUS_RANK: Record<MessageStatus, number> = {
  sending: 0,
  failed: 1,
  sent: 2,
  carried: 2,
  queued: 2,
  delivered: 3,
  read: 4,
  reclaimed: 5,
};

// A file attached to a chat message. `uri` is always local: the picked file on
// the sender's phone, the received bytes saved to the cache on the recipient's.
export interface ChatAttachment {
  type: AttachmentType;
  uri: string;
  name?: string; // original filename (documents / video)
  mimeType?: string;
  durationMs?: number; // voice notes and video
  sizeBytes?: number;
}

// A mesh chat's disappearing timer, and the change that set it. Until someone
// sets one it is a default, with `setAtMs` 0, so any real change wins: the
// timer the chat's first row came with, ours or theirs, and between two
// phones that started on different defaults, the one from the higher peer ID
// (isLaterTimerChange), which both phones' first messages carry.
export interface DmChatTimer {
  ms: number;
  setAtMs: number;
  // Whose it is: a peer ID, ours or theirs.
  setBy: string;
  // Set by us and not yet acknowledged by the peer: sent again whenever they
  // prove they run Airhop and none is on its way, so a change whose message
  // expired unsent still reaches them.
  unshared?: true;
}

// Whether a chat keeps a timer of its own: a mesh DM. A location or other
// Nostr-only chat follows the default on this phone, like a room.
export function hasOwnTimer(channel: string): boolean {
  return isDmChannel(channel) && !isNostrDmChannel(channel);
}

// Whether `change` replaces `current`: the later one, ties to the higher
// peer ID, so two phones that cross changes settle on the same one.
export function isLaterTimerChange(
  change: DmChatTimer,
  current: DmChatTimer,
): boolean {
  return (
    change.setAtMs > current.setAtMs ||
    (change.setAtMs === current.setAtMs && change.setBy > current.setBy)
  );
}

// The timer a private chat starts with: the default for new chats.
export function defaultDmTimerMs(): number {
  return messageRetentionWindowMs(
    useSettingsStore.getState().messageRetentionDays,
  );
}

export interface ChatMessage {
  id: string;
  channel: string;
  senderID: string; // 16-hex peer ID
  senderNickname: string;
  text: string;
  timestampMs: number;
  // When the row reached this phone, by this phone's clock: stamped by
  // addMessage, so a received message carries its arrival and our own its
  // send. Disappearing messages count from it rather than from `timestampMs`,
  // which is the sender's clock: a courier or Nostr message days late would
  // otherwise vanish on arrival, and a sender whose clock runs fast would keep
  // theirs longer. Never sent. addMessage sets it; a row built outside it
  // falls back to timestampMs.
  receivedAtMs?: number;
  isMine: boolean;
  attachment?: ChatAttachment;
  // Local-only notice rendered as centered muted text instead of a bubble
  // (e.g. "you took a screenshot"). Never sent over the mesh, and never inferred
  // from text: matching on user text lets any peer forge a system row.
  isSystem?: boolean;
  // A mesh DM row's disappearing timer, kept with the row (a later change to
  // the chat's timer never moves it): ours counts from sending, theirs from
  // `seenAtMs`. 0 is never. Absent outside a mesh DM, whose rows follow the
  // default on this phone (utils/message-expiry).
  disappearAfterMs?: number;
  // When a received DM was first read (on screen in its open thread, or marked
  // read from its notification), so a copy nobody has read yet does not
  // disappear.
  seenAtMs?: number;
  // The catalog key `text` was rendered from, for rows the app writes itself:
  // a location card's summary, a group membership notice, a payment receipt.
  // These are the only rows whose words belong to Airhop rather than to a
  // person, and so the only ones that may be re-translated.
  //
  // `text` is still written and holds the rendering from the moment the row was
  // created, and is what the wire paths read. Read both through `messageText()`
  // in `@utils/message-text`; never read `text` directly to put words on screen.
  systemKey?: CatalogKey;
  systemVars?: TranslationVars;
  // Set only on the sender's own outgoing copy of a forwarded message.
  forwarded?: boolean;
  // True when this public message arrived from another mesh island across the
  // mesh bridge (rendered with a network glyph), rather than over Bluetooth.
  viaBridge?: boolean;
  // On a received location DM: the cell whose identity it was sent to. Its
  // read receipt comes from that cell, since one from another of our
  // identities would link the two. Never sent.
  viaGeohash?: string;
  // On a bridged row: the key its radio copy's row has, read from the event's
  // unsigned hint. The signed radio copy replaces every row that names it.
  radioRowID?: string;
  // Set on our own public message the user kept off the mesh bridge, so a
  // retry keeps it radio-only too.
  nearbyOnly?: true;
  // The ID bitchat knows this message by, which reactions name it by,
  // when the row is keyed by something else: a location message's Nostr event
  // ID, or the content-stable ID of our own mesh-room message. Read it
  // through reactionTargetID in utils/message-reactions.
  reactionID?: string;
  // A place somebody sent, rendered as a card instead of a bubble.
  //
  // On the message rather than in a store of its own because a pin is a
  // message: one point, one moment, no updates, so it lives and dies with the
  // row it arrived in and the panic wipe takes it with everything else. See
  // core/mesh/wire/location-pin.ts.
  //
  // `takenAtMs` is separate from the message timestamp: a pin that waited in a
  // composer is older than the message carrying it, and the card reports the
  // age of the fix rather than of the delivery.
  locationPin?: {
    lat: number;
    lng: number;
    accuracyM?: number;
    takenAtMs: number;
  };
  // A live stream someone is sending, rendered as a live picture until it
  // ends. Then the field goes and `attachment` holds the recording: this
  // phone's own reconstruction, replaced by the sender's file if one arrives.
  // Only ever on a received row; a row still carrying it after a restart is
  // stale and is dropped (see live-video-receiver.ts).
  liveVideo?: {
    // The stream ID, 16 lowercase hex.
    streamID: string;
    state: "live" | "reconnecting";
    startedAtMs: number;
    width: number;
    height: number;
    // Whether START said the stream carries sound; a silent one offers no
    // sound control.
    hasAudio: boolean;
  };
  // A Ring alert, tagged with a bell in message-bubble.tsx. `status` covers
  // its full lifecycle: "sent" until acknowledged, "read" once it is.
  ring?: true;
  // Delivery status (own outgoing messages only). Undefined on received
  // messages and system rows. See MessageStatus.
  status?: MessageStatus;
  // When the recipient confirmed delivery / read, for the Message info sheet.
  deliveredAtMs?: number;
  readAtMs?: number;
}

interface ChatState {
  channels: string[];
  // Map of channel name to messages (chronological, oldest first)
  messages: Record<string, ChatMessage[]>;
  activeChannel: string;
  // Last open thread channel, persisted so the UI can restore on re-launch after
  // the OS kills the process. Empty string means the user was at the list view.
  lastThread: string;
  // Unread count per channel, cleared when the thread is opened
  unreadCounts: Record<string, number>;
  // No per-channel transport or visibility setting: one the send path does not
  // enforce, and one implying encryption at that, is worse than none. A channel
  // is private only by holding a key (channelKeys below).
  // Conversations pinned to the top of their list, capped per list.
  pinnedChannels: string[];
  // Conversations (channels or DMs) the user has muted.
  mutedChannels: string[];
  // Per-channel end-to-end encryption keys (base64url), one per private
  // (custom) channel. A channel with a key here is private and encrypted; a
  // channel without one (the built-in location channels) is public plaintext.
  channelKeys: Record<string, string>;
  // Reach of each private channel: "ble" (local mesh only, most private) or
  // "ble+nostr" (also bridged over Nostr for internet reach, at the cost of a
  // stable channel tag visible to relays). Chosen at creation, carried in the
  // invite so every member subscribes the same way.
  channelReach: Record<string, "ble" | "ble+nostr">;
  // Threads folded into another one, `from` to `to`. A DM is keyed
  // `dm:nostr_<pubkey>` until an in-person scan or a mutual card exchange ties
  // the key to a peer, then `dm:<peerID>`; mergeChannel folds the first into
  // the second. Anything still holding the old name resolves through here: the
  // open thread, the last-thread restore, a tapped notification, a bell row.
  channelRedirects: Record<string, string>;
  // The geohash cell a `dm:nostr_<pubkey>` conversation belongs to.
  //
  // A location-channel DM is written from our per-cell identity, which is
  // derived from (seed, geohash), so replying to one needs to know WHICH cell
  // it happened in. Without it a reply after a relaunch would go out from the
  // main Nostr identity: a key the recipient has never seen, opening a second
  // thread and handing someone met pseudonymously our permanent identity, the
  // exact link per-cell identities exist to prevent.
  //
  // Persisted here rather than in a store of its own so it is written, cleared
  // and wiped with the conversation it describes. Absence means the thread is
  // NOT a geohash DM: it is someone who reached our durable identity and whose
  // peer ID we do not know yet, and replying to them from that identity is
  // correct.
  geoDmCells: Record<string, string>;
  // Each mesh chat's disappearing timer, by channel (DmChatTimer).
  dmTimers: Record<string, DmChatTimer>;
  // The name a location-channel peer goes by, keyed by their per-cell pubkey.
  //
  // A geohash nickname rides the `n` tag on their CHANNEL messages, so it is
  // known where they are talking and nowhere else: a geo DM carries no nickname
  // at all. Without this the same person reads as "NeverDie#0c08" in the
  // channel and "anon#0c08" everywhere their conversation appears (the DM list,
  // the thread header, the contact sheet), because those all resolve from the
  // pubkey alone and the pubkey does not know it.
  //
  // Recorded when a conversation with them opens either way, and kept current
  // as they post in the cell: the conversation is the only reason to keep it.
  // Bounded by conversations rather than by everyone ever seen in a cell.
  geoDmNames: Record<string, string>;
  // How far a contact-card exchange has got in a location DM, keyed by their
  // per-cell pubkey.
  //
  // Both halves are needed before the two threads may be folded into one, and
  // the reason is attribution rather than tidiness. Merging is what switches our
  // replies from the pseudonymous per-cell rail onto the durable one, and the
  // durable inbox recognizes a sender only by a Nostr key it already knows.
  // (It cannot do otherwise: the envelope carries a sender peer ID, but that
  // field is unauthenticated, so trusting it would let anyone file a message
  // into anyone's thread.)
  //
  // So switching rails before they hold OUR card lands our messages in a second,
  // unattributed thread on their side, the exact split this feature exists to
  // heal. Waiting until both have been exchanged means both people cross over at
  // the same moment, and neither ever sees the conversation fork.
  geoCardExchange: Record<string, { theirPeerID?: string; sentMine?: boolean }>;
  // When each conversation was last cleared or deleted, in ms. Relays and sync
  // replay history on every reconnect, so a message older than this is a replay
  // of something the user removed, not news.
  clearedAt: Record<string, number>;

  addChannel: (channel: string) => void;
  // Follow a merged-away channel to the thread it now lives in. Identity for
  // anything never merged, so it is safe to call on any channel.
  resolveChannel: (channel: string) => string;
  // Join (or create) a private channel with its E2E key and reach. Used when
  // you create a channel, when you tap someone's invite link, and when you
  // paste one into the app.
  //
  // Returns the channel it actually landed in, which is not always the name
  // asked for: a private channel is identified by its KEY, never its name (the
  // name never touches the wire), so two unrelated rooms can both be called
  // "#team". Joining the second under the same label would overwrite the first
  // one's key and orphan it, so a clash lands in a suffixed room of its own.
  // Callers open whatever comes back rather than the name they passed in.
  joinPrivateChannel: (
    channel: string,
    keyBase64: string,
    overNostr: boolean,
  ) => string;
  removeChannel: (channel: string) => void;
  // False when pinning is refused: that list already holds its pins.
  togglePinChannel: (channel: string) => boolean;
  // Muting a conversation stops it raising notifications and keeps its unread
  // out of the aggregate badges (tab, segments, sections). The per-row unread
  // count still shows, so a muted chat is quiet, not invisible.
  toggleMuteChannel: (channel: string) => void;
  clearChannelMessages: (channel: string) => void;
  // Fold one channel's messages into another and delete the source. Used when a
  // Nostr-only correspondent is later identified over BLE, so the two threads
  // for the same person become one.
  mergeChannel: (from: string, to: string) => void;
  // Remember which cell a geohash DM belongs to. A no-op when unchanged, so the
  // inbound path can call it per message without rewriting the store.
  // `displayName` is the already-formatted `nick#last4`, exactly as the channel
  // renders it, so the two surfaces can never disagree about spelling.
  setGeoDmCell: (pubkey: string, geohash: string, displayName?: string) => void;
  // Record a half of the card exchange. `theirPeerID` is who they turned out to
  // be; `sentMine` is that we have told them who we are.
  noteGeoCardExchange: (
    pubkey: string,
    half: { theirPeerID?: string; sentMine?: boolean },
  ) => void;
  // Both halves are done and the threads have been folded together, so the
  // bookkeeping (and the record of which cell we met in) has no one left to
  // serve.
  clearGeoCardExchange: (pubkey: string) => void;
  // True when the thread holds the row afterwards, new or already there. False
  // when it is refused as older than the thread's last clear, or trimmed on
  // arrival, so an inbound path knows not to recreate the conversation.
  addMessage: (msg: ChatMessage) => boolean;
  // Advance an outgoing message's delivery status (never downgrades). `atMs`
  // stamps the delivered/read time for the Message info sheet.
  setMessageStatus: (
    channel: string,
    id: string,
    status: MessageStatus,
    atMs?: number,
  ) => void;
  // The one way out of "reclaimed": the mint says the recipient redeemed the
  // token before the sender took it back, so the payment did arrive.
  markReclaimedPaid: (channel: string, id: string) => void;
  setReactionID: (channel: string, id: string, reactionID: string) => void;
  // Remove a single message. Used by Undo Send to pull an outgoing message back
  // during its brief hold window, before it is ever transmitted.
  removeMessage: (channel: string, id: string) => void;
  // Remove every message the disappearing-messages window has retired (see
  // utils/message-expiry), in every channel, and return them. A removed DM's
  // ID is remembered, so a resend of it is refused (see addMessage).
  removeExpired: (
    nowMs: number,
    windowMs: number,
    claims?: WalletClaims,
    awaitingReceipt?: ReadonlySet<string>,
  ) => ChatMessage[];
  // Move a live stream's row on: a new state, or its recording in place of
  // the picture (`liveVideo` undefined and `attachment` set). Touches only a
  // row that is, or was, a live stream.
  setLiveVideoRow: (
    channel: string,
    id: string,
    row: Pick<ChatMessage, "liveVideo" | "attachment">,
  ) => void;
  // Give a remote media row the file its marker points at, once fetched and
  // opened. Touches only a row that is still the marker with nothing attached,
  // and says whether one was.
  setRemoteMediaFile: (
    channel: string,
    id: string,
    attachment: ChatAttachment,
  ) => boolean;
  // Rewrite a row the app itself wrote once its outcome is known (a refused
  // ring reads "Rang, snoozed"). Only rows carrying a systemKey qualify: those
  // are the only words that belong to Airhop rather than to a person.
  setSystemRow: (
    channel: string,
    id: string,
    row: Pick<ChatMessage, "text" | "systemKey" | "systemVars">,
  ) => void;
  // Give up on messages left mid-flight by a process that died, so a retry can
  // be offered instead of an hourglass that never resolves.
  //
  // Two in-flight statuses have no owner across a restart. A message is
  // "sending" during Undo Send's hold window (held in a ref, flushed on unmount)
  // or between transmit and the transport answering, and a kill in either window
  // strands it. A channel or group message is "queued" while only the in-memory
  // gossip store holds it, and that store dies with the process, so such a row
  // is stranded however recent it is. A DM's queued and sent are the outbox's
  // to resume, and carried the courier's.
  //
  // Marked failed rather than re-sent: the persisted state cannot say whether
  // the bytes reached the radio, so re-sending could duplicate. "failed" is also
  // what makes the bubble tappable, since handleRetryMessage refuses any other
  // status.
  failStaleSending: (olderThanMs: number, now?: number) => void;
  setActiveChannel: (channel: string) => void;
  markChannelRead: (channel: string) => void;
  // The thread is open and on screen: received rows start their countdown.
  markSeen: (channel: string, nowMs: number) => void;
  setDmTimer: (channel: string, timer: DmChatTimer) => void;
  setLastThread: (channel: string) => void;
  clearAll: () => void;
}

// Inbound-message observers. A side channel so features like notifications can
// react to a new message from someone else without the store importing them
// (which would couple this pure state container to UI/native concerns). Fired
// once per genuinely-new, not-mine message; suppression decisions belong to the
// observer, not here.
type InboundListener = (msg: ChatMessage) => void;
const inboundListeners = new Set<InboundListener>();

// What an unread count counts: someone else's message, but not a reaction,
// which shows as a chip on the message it names rather than as news of its own.
function countsAsUnread(m: ChatMessage): boolean {
  return !m.isMine && parseReaction(m.text) === null;
}

export function subscribeInboundMessages(fn: InboundListener): () => void {
  inboundListeners.add(fn);
  return () => {
    inboundListeners.delete(fn);
  };
}

// Rows that left the store: a removed message, a cleared or left
// conversation, the oldest rows a full thread trims, and expired ones. Fired
// after the state no longer holds them, so an observer counting what still
// references a file sees the store as it now is. A side channel for the same
// reason as the inbound one: file deletion (services/attachment-cache)
// stays out of this store.
//
// Not fired by clearAll: the panic wipe empties the cache directory itself.
type RemovedListener = (removed: readonly ChatMessage[]) => void;
const removedListeners = new Set<RemovedListener>();

export function subscribeRemovedMessages(fn: RemovedListener): () => void {
  removedListeners.add(fn);
  return () => {
    removedListeners.delete(fn);
  };
}

// Unsent messages go with their conversation: they would otherwise go out
// unseen, and each queued entry holds the plaintext. A token stays, since the
// wallet's Pending tracks it and Reclaim there cancels it.
function discardQueued(removed: readonly ChatMessage[]): void {
  const ids = new Set(
    removed.filter((m) => !mayContainToken(m.text)).map((m) => m.id),
  );
  if (ids.size > 0) useOutboxStore.getState().discard(ids);
}

function notifyRemoved(removed: readonly ChatMessage[]): void {
  if (removed.length === 0) return;
  for (const fn of removedListeners) fn(removed);
}

// The newest messages a thread keeps. A private chat (a DM, a group, or a
// channel sealed with a key) is history people scroll back through and quote;
// a public room is mostly passing traffic.
export const MAX_PUBLIC_THREAD_MESSAGES = 200;
export const MAX_PRIVATE_THREAD_MESSAGES = 500;

function maxThreadMessages(
  channel: string,
  channelKeys: Record<string, string>,
): number {
  return chatListOf(channel) === "dms" || channelKeys[channel] !== undefined
    ? MAX_PRIVATE_THREAD_MESSAGES
    : MAX_PUBLIC_THREAD_MESSAGES;
}

// A message stamped this far before a conversation was cleared is still let
// through: the clock skew the mesh tolerates on a packet (PACKET_MAX_SKEW_MS),
// so a peer whose clock runs behind is not dropped for writing just after.
const CLEARED_CLOCK_SKEW_MS = 2 * 60 * 1000;

// Record a clear, dropping markers older than the longest replay (the DM
// inbox's lookback, which is the outbox lifetime), since those guard nothing.
function markCleared(
  clearedAt: Record<string, number>,
  channel: string,
): Record<string, number> {
  const now = Date.now();
  const kept = Object.fromEntries(
    Object.entries(clearedAt).filter(([, at]) => now - at < OUTBOX_TTL_MS),
  );
  return { ...kept, [channel]: now };
}

// The channels a first launch shows: #bluetooth, then the location levels from
// the smallest cell to the widest.
export const DEFAULT_CHANNELS = [
  "#bluetooth",
  "#block",
  "#neighborhood",
  "#city",
  "#province",
  "#region",
];

// The widest location channels are the noisiest, so they start muted on a fresh
// install: the user opts into them by unmuting, rather than being flooded out
// of the box. Their per-row unread still shows; muted only keeps them from
// badging the app or raising notifications.
const DEFAULT_MUTED_CHANNELS = ["#city", "#province", "#region"];

// Where a private channel with this key belongs, given the rooms already
// joined. Normally the name asked for. When that name is already taken by a
// DIFFERENT key, or by a public room, it is a genuine second room that happens
// to share a label (nothing stops two people naming a channel "#team"), so it
// gets its own suffixed one. Keying a public room instead would show its
// plaintext history under the encryption lock. Re-joining a room already held,
// under any label, is a no-op that returns where it already lives, so tapping
// the same invite twice never duplicates it.
//
// The suffix is `-2`, `-3`, ... and never whitespace: this label is what an
// onward invite link carries, and the link parser rejects names with spaces or
// past MAX_CHANNEL_NAME. The base is trimmed so the suffixed name still fits.
function freeChannelLabel(
  channels: readonly string[],
  channelKeys: Record<string, string>,
  channel: string,
  keyBase64: string,
): string {
  if (channelKeys[channel] === keyBase64) return channel;
  // Already joined under some other label: go back to that room.
  for (const [name, key] of Object.entries(channelKeys)) {
    if (key === keyBase64) return name;
  }
  const taken = (name: string): boolean =>
    channelKeys[name] !== undefined || channels.includes(name);
  if (!taken(channel)) return channel;
  for (let n = 2; n < 100; n++) {
    const suffix = `-${String(n)}`;
    const base = channel.slice(0, 1 + MAX_CHANNEL_NAME - suffix.length);
    const candidate = `${base}${suffix}`;
    if (!taken(candidate)) return candidate;
  }
  // 98 rooms sharing one name is not a real scenario; fall back to the name as
  // given rather than looping and letting the last one win.
  return channel;
}

const storage = getStorage("chat-store");

// How long a burst of writes is allowed to collapse into one. See below.
const PERSIST_THROTTLE_MS = 400;

// Each thread is persisted under a key of its own and everything else under the
// store's name, so a write encodes the threads that changed, not all history.
const THREAD_KEY_PREFIX = "messages:";

export function isThreadStorageKey(key: string): boolean {
  return key.startsWith(THREAD_KEY_PREFIX);
}

type Threads = Record<string, ChatMessage[]>;
type PersistedChat = { messages?: Threads } & Record<string, unknown>;

function parseThread(raw: string | undefined): ChatMessage[] | null {
  if (raw === undefined) return null;
  try {
    const rows: unknown = JSON.parse(raw);
    return Array.isArray(rows) ? (rows as ChatMessage[]) : null;
  } catch {
    return null;
  }
}

// At most one write per window, the last value winning: a phone catching up on
// a busy mesh would otherwise re-encode a thread once per message in it. The
// value is held unencoded, which is safe because the store replaces state
// rather than mutating it, and each snapshot is complete rather than a delta.
let writeTimer: ReturnType<typeof setTimeout> | null = null;
let pendingWrite: {
  name: string;
  value: StorageValue<PersistedChat>;
} | null = null;
// The thread arrays on disk, by reference: the store replaces a thread's array
// whenever it changes, so an unchanged reference has nothing to write.
let writtenThreads: Threads = {};

function writePending(): void {
  const write = pendingWrite;
  pendingWrite = null;
  if (write === null) return;
  const { messages: threads = {}, ...rest } = write.value.state;
  // State first: threads found without it are discarded on load.
  storage.set(write.name, JSON.stringify({ ...write.value, state: rest }));
  for (const [channel, rows] of Object.entries(threads)) {
    if (writtenThreads[channel] !== rows) {
      storage.set(THREAD_KEY_PREFIX + channel, JSON.stringify(rows));
    }
  }
  for (const channel of Object.keys(writtenThreads)) {
    if (threads[channel] === undefined) {
      storage.remove(THREAD_KEY_PREFIX + channel);
    }
  }
  writtenThreads = threads;
}

function removeThreadKeys(): void {
  for (const key of storage.getAllKeys()) {
    if (isThreadStorageKey(key)) storage.remove(key);
  }
}

function throttledChatStorage(): PersistStorage<PersistedChat> {
  return {
    getItem: (name) => {
      const raw = storage.getString(name);
      // Threads with no state beside them belong to nothing.
      if (raw === undefined) {
        removeThreadKeys();
        return null;
      }
      const value = JSON.parse(raw) as StorageValue<PersistedChat>;
      const threads: Threads = {};
      for (const key of storage.getAllKeys()) {
        if (!isThreadStorageKey(key)) continue;
        const rows = parseThread(storage.getString(key));
        // One unreadable thread costs that thread, not the whole store.
        if (rows === null) storage.remove(key);
        else threads[key.slice(THREAD_KEY_PREFIX.length)] = rows;
      }
      writtenThreads = threads;
      return { ...value, state: { ...value.state, messages: threads } };
    },
    setItem: (name, value) => {
      pendingWrite = { name, value };
      if (writeTimer !== null) return;
      writeTimer = setTimeout(() => {
        writeTimer = null;
        writePending();
      }, PERSIST_THROTTLE_MS);
    },
    removeItem: (name) => {
      dropPendingChatPersistence();
      storage.remove(name);
      removeThreadKeys();
    },
  };
}

// Force anything still in the window to disk. Called when the app is about to
// stop being able to write (backgrounding, or a deliberate shutdown), because
// a throttle that loses the last 400ms of a conversation on the way out is a
// worse bug than the one it fixes.
export function flushChatPersistence(): void {
  if (writeTimer !== null) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  writePending();
}

// Discard anything still in the window without writing it, and every reference
// to history held here. For the panic wipe and a move, which clear the
// partition themselves: an armed write would put the wiped plaintext back, and
// the written-thread references would keep it in memory.
export function dropPendingChatPersistence(): void {
  if (writeTimer !== null) {
    clearTimeout(writeTimer);
    writeTimer = null;
  }
  pendingWrite = null;
  writtenThreads = {};
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      channels: DEFAULT_CHANNELS,
      messages: {},
      // Empty string: user at list, not inside any thread, so new messages to
      // #bluetooth count as unread until the user explicitly opens that channel.
      activeChannel: "",
      lastThread: "",
      unreadCounts: {},
      pinnedChannels: [],
      mutedChannels: DEFAULT_MUTED_CHANNELS,
      channelKeys: {},
      channelReach: {},
      channelRedirects: {},
      geoDmCells: {},
      dmTimers: {},
      geoDmNames: {},
      geoCardExchange: {},
      clearedAt: {},

      addChannel(channel: string) {
        set((state) => {
          if (state.channels.includes(channel)) return state;
          return { channels: [...state.channels, channel] };
        });
      },

      resolveChannel(channel: string) {
        return get().channelRedirects[channel] ?? channel;
      },

      joinPrivateChannel(
        channel: string,
        keyBase64: string,
        overNostr: boolean,
      ) {
        const { channels, channelKeys } = get();
        const target = freeChannelLabel(
          channels,
          channelKeys,
          channel,
          keyBase64,
        );
        set((state) => ({
          channels: state.channels.includes(target)
            ? state.channels
            : [...state.channels, target],
          channelKeys: { ...state.channelKeys, [target]: keyBase64 },
          channelReach: {
            ...state.channelReach,
            [target]: overNostr ? "ble+nostr" : "ble",
          },
        }));
        return target;
      },

      addMessage(msg: ChatMessage) {
        // Capped at now: a clock set back after a clear would otherwise hold a
        // marker in the future and drop every new message in the thread.
        //
        // Callers still acknowledge a message dropped here. It reached this
        // device and the user chose to clear that history; withholding the
        // receipt would only make the sender retry, and be refused, until its
        // outbox gives up.
        const clearedAt = get().clearedAt[msg.channel];
        if (
          clearedAt !== undefined &&
          msg.timestampMs <
            Math.min(clearedAt, Date.now()) - CLEARED_CLOCK_SKEW_MS
        ) {
          return false;
        }
        // The same for a DM the disappearing-messages setting already removed,
        // resent because its DELIVERED never reached the sender.
        if (isDmChannel(msg.channel) && wasExpiredMessage(msg.id)) {
          return false;
        }
        // Decide this before the set() runs: was it already present? Observers
        // must fire exactly once for a new message and never for a duplicate
        // (mesh flooding delivers the same message by several paths).
        const priorMessages = get().messages[msg.channel] ?? [];
        const isDuplicate = priorMessages.some((m) => m.id === msg.id);
        // Radio wins. Already counted and notified as the bridged row it
        // replaces.
        const replacing =
          !isDuplicate &&
          msg.viaBridge !== true &&
          priorMessages.some((m) => m.radioRowID === msg.id);
        // Whether the message survives the trim. One older than everything the
        // thread keeps is gone on arrival, so nobody is notified about it.
        let stored = isDuplicate;
        let trimmed: ChatMessage[] = [];

        set((state) => {
          const existing = state.messages[msg.channel] ?? [];
          if (isDuplicate) return state;
          const prior = replacing
            ? existing.find((m) => m.radioRowID === msg.id)
            : undefined;
          const base = replacing
            ? existing.filter((m) => m.radioRowID !== msg.id)
            : existing;
          // The radio copy of a bridged row arrived when the row did.
          const arrived: ChatMessage = {
            ...msg,
            receivedAtMs: msg.receivedAtMs ?? prior?.receivedAtMs ?? Date.now(),
          };
          // A private message keeps the timer its chat had when it was sent
          // or arrived, unless it carried its sender's (DmChatTimer for how a
          // chat's own timer starts and settles). A row this phone writes into
          // the chat (a pin, a payment, a ring) takes the chat's timer and
          // settles nothing.
          let dmTimers = state.dmTimers;
          if (hasOwnTimer(msg.channel) && msg.systemKey !== undefined) {
            arrived.disappearAfterMs ??=
              dmTimers[msg.channel]?.ms ?? defaultDmTimerMs();
          } else if (hasOwnTimer(msg.channel)) {
            const current = dmTimers[msg.channel];
            const carried = {
              ms: msg.disappearAfterMs ?? defaultDmTimerMs(),
              setAtMs: 0,
              setBy: msg.senderID,
            };
            const settles =
              current === undefined ||
              (!msg.isMine &&
                msg.disappearAfterMs !== undefined &&
                current.setAtMs === 0 &&
                isLaterTimerChange(carried, current));
            const chatTimer = settles ? carried : current;
            if (settles) dmTimers = { ...dmTimers, [msg.channel]: carried };
            arrived.disappearAfterMs ??= chatTimer.ms;
          }
          // Insert by timestamp instead of appending. Mesh messages can arrive
          // out of order (a multi-hop relay is slower than a direct link but
          // still carries the ORIGINAL sender timestamp), which otherwise
          // renders bubbles out of sequence and makes the date-separator check
          // (which only compares adjacent items) emit a stray "Yesterday" in
          // the middle of today's conversation.
          // Linear scan from the end: the common case is a genuinely newest
          // message, which lands on the first comparison.
          let insertAt = base.length;
          while (
            insertAt > 0 &&
            base[insertAt - 1].timestampMs > msg.timestampMs
          ) {
            insertAt--;
          }
          const next = [
            ...base.slice(0, insertAt),
            arrived,
            ...base.slice(insertAt),
          ];
          // Trim to cap, then keep the unread count consistent with what is left.
          const overflow =
            next.length - maxThreadMessages(msg.channel, state.channelKeys);
          const dropped = overflow > 0 ? next.slice(0, overflow) : [];
          const kept = overflow > 0 ? next.slice(overflow) : next;
          const keptNew = !dropped.includes(arrived);
          stored = keptNew;
          trimmed = dropped;
          // The unread messages are the newest `prevUnread` from others, so the
          // oldest `othersBefore - prevUnread` of theirs were read long ago. Only
          // a trimmed message past that read prefix was still unread; counting
          // every trimmed one would pin the count at the cap's churn rate.
          const prevUnread = state.unreadCounts[msg.channel] ?? 0;
          const othersBefore = existing.filter(countsAsUnread);
          // The bridged rows the radio copy replaces leave the count, and the
          // radio copy takes their place in it if any of them was unread.
          const unreadBefore = new Set(
            othersBefore.slice(Math.max(0, othersBefore.length - prevUnread)),
          );
          const replacedUnread = replacing
            ? existing.filter(
                (m) => m.radioRowID === msg.id && unreadBefore.has(m),
              ).length
            : 0;
          const unreadLeft = prevUnread - replacedUnread;
          const readOthers = Math.max(
            0,
            base.filter(countsAsUnread).length - unreadLeft,
          );
          const droppedOthers = dropped.filter(
            (m) => m !== arrived && countsAsUnread(m),
          ).length;
          const droppedUnread = Math.max(0, droppedOthers - readOthers);
          const isUnread =
            (!replacing || replacedUnread > 0) &&
            keptNew &&
            countsAsUnread(msg) &&
            msg.channel !== state.activeChannel;
          const newUnread =
            Math.max(0, unreadLeft - droppedUnread) + (isUnread ? 1 : 0);
          return {
            messages: { ...state.messages, [msg.channel]: kept },
            unreadCounts: { ...state.unreadCounts, [msg.channel]: newUnread },
            dmTimers,
          };
        });
        notifyRemoved(trimmed);

        // Ring is excluded: mesh-service.onRing already decided whether to
        // alert (notification-policy.ringVerdict) and raises it through
        // its own path (ring-store.notifyInboundRing). Reaching these
        // listeners too would ring twice, and let mute suppress the one
        // thing Ring is meant to get past.
        if (stored && !isDuplicate && !replacing && !msg.isMine && !msg.ring) {
          for (const fn of inboundListeners) fn(msg);
        }
        return stored;
      },

      setMessageStatus(channel, id, status, atMs) {
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          let changed = false;
          const next = existing.map((m) => {
            if (m.id !== id) return m;
            // Never move backwards: a stray "delivered" after "read" is ignored.
            // The one exception is an explicit reset to "sending": that is only
            // ever set locally by a retry (never by a late receipt), and it must
            // be allowed to pull a "failed" bubble back so the retry shows its
            // in-progress state instead of staying red. "reclaimed" is exempt
            // from that too: the proofs are back in the sender's wallet, so
            // there is nothing left to retry.
            if (m.status === "reclaimed") return m;
            // "failed" is a local give-up, not a late receipt, so it is exempt
            // from the rank rule in the same way "sending" is, but only over
            // the statuses a give-up can legitimately correct.
            //
            // It ranks BELOW sent/carried/queued, which are exactly the states
            // an undeliverable message sits in, so the rank rule alone would
            // leave an hourglass forever over a message the outbox has already
            // dropped. It must still never overwrite delivered or read: those
            // are proof the message arrived, and a lost receipt is not a lost
            // message.
            const isLocalGiveUp =
              status === "failed" &&
              (m.status === undefined ||
                STATUS_RANK[m.status] <= STATUS_RANK.queued);
            if (
              m.status !== undefined &&
              status !== "sending" &&
              !isLocalGiveUp &&
              STATUS_RANK[status] < STATUS_RANK[m.status]
            ) {
              return m;
            }
            changed = true;
            return {
              ...m,
              status,
              ...(status === "delivered" && atMs !== undefined
                ? { deliveredAtMs: atMs }
                : {}),
              ...(status === "read" && atMs !== undefined
                ? { readAtMs: atMs }
                : {}),
            };
          });
          if (!changed) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
      },

      setReactionID(channel, id, reactionID) {
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          let changed = false;
          const next = existing.map((m) => {
            if (m.id !== id || m.reactionID === reactionID) return m;
            changed = true;
            return { ...m, reactionID };
          });
          if (!changed) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
      },

      markReclaimedPaid(channel, id) {
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          let changed = false;
          const next = existing.map((m) => {
            if (m.id !== id || m.status !== "reclaimed") return m;
            changed = true;
            return { ...m, status: "delivered" as const };
          });
          if (!changed) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
      },

      removeMessage(channel, id) {
        let removed: ChatMessage[] = [];
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          const next = existing.filter((m) => m.id !== id);
          if (next.length === existing.length) return state;
          removed = existing.filter((m) => m.id === id);
          return { messages: { ...state.messages, [channel]: next } };
        });
        notifyRemoved(removed);
      },

      removeExpired(nowMs, windowMs, claims, awaitingReceipt) {
        const removed: ChatMessage[] = [];
        set((state) => {
          let messages: Record<string, ChatMessage[]> | null = null;
          let unreadCounts: Record<string, number> | null = null;
          for (const [channel, list] of Object.entries(state.messages)) {
            const kept: ChatMessage[] = [];
            for (const m of list) {
              (isMessageExpired(m, nowMs, windowMs, claims, awaitingReceipt)
                ? removed
                : kept
              ).push(m);
            }
            if (kept.length === list.length) continue;
            messages ??= { ...state.messages };
            messages[channel] = kept;
            // The unread messages are the newest from others, so the count
            // becomes how many of those the sweep left. Counting what is left
            // from others instead would let an old row kept past the window
            // (a token not yet claimed) hold up a badge for nothing unread.
            const unread = state.unreadCounts[channel] ?? 0;
            if (unread > 0) {
              const stays = new Set(kept);
              let left = 0;
              let seen = 0;
              for (let i = list.length - 1; i >= 0 && seen < unread; i--) {
                if (!countsAsUnread(list[i])) continue;
                seen++;
                if (stays.has(list[i])) left++;
              }
              if (left < unread) {
                unreadCounts ??= { ...state.unreadCounts };
                unreadCounts[channel] = left;
              }
            }
          }
          if (messages === null) return state;
          return unreadCounts === null
            ? { messages }
            : { messages, unreadCounts };
        });
        rememberExpiredMessages(
          removed.filter((m) => isDmChannel(m.channel)).map((m) => m.id),
        );
        notifyRemoved(removed);
        return removed;
      },

      setRemoteMediaFile(channel, id, attachment) {
        let stored = false;
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          const next = existing.map((m) => {
            if (
              m.id !== id ||
              m.attachment !== undefined ||
              !hasRemoteMediaMarkerPrefix(m.text)
            ) {
              return m;
            }
            stored = true;
            return { ...m, attachment };
          });
          if (!stored) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
        return stored;
      },

      setLiveVideoRow(channel, id, row) {
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          let changed = false;
          const next = existing.map((m) => {
            if (m.id !== id || m.isMine) return m;
            if (m.liveVideo === undefined && m.attachment?.type !== "video") {
              return m;
            }
            changed = true;
            return { ...m, ...row };
          });
          if (!changed) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
      },

      setSystemRow(channel, id, row) {
        set((state) => {
          const existing = state.messages[channel];
          if (existing === undefined) return state;
          let changed = false;
          const next = existing.map((m) => {
            if (m.id !== id || m.systemKey === undefined) return m;
            changed = true;
            return { ...m, ...row };
          });
          if (!changed) return state;
          return { messages: { ...state.messages, [channel]: next } };
        });
      },

      failStaleSending(olderThanMs, now = Date.now()) {
        set((state) => {
          const messages: Record<string, ChatMessage[]> = {};
          let changed = false;
          for (const [channel, list] of Object.entries(state.messages)) {
            let touched = false;
            const heldByGossip = !isDmChannel(channel);
            const next = list.map((m) => {
              const stranded =
                m.status === "sending"
                  ? now - m.timestampMs >= olderThanMs
                  : m.status === "queued" && heldByGossip;
              if (!stranded) return m;
              touched = true;
              return { ...m, status: "failed" as const };
            });
            messages[channel] = touched ? next : list;
            if (touched) changed = true;
          }
          return changed ? { messages } : state;
        });
      },

      setActiveChannel(channel: string) {
        set({ activeChannel: channel });
      },

      removeChannel(channel: string) {
        // dmTimers is kept: a private chat's timer outlives its history, as
        // both phones agreed on it, so a chat started again picks up where it
        // was.
        //
        // Leaving takes the key, so who else held it is no longer ours to
        // keep. Rejoining rebuilds the roster from live traffic.
        useChannelMembersStore.getState().clearChannel(channel);
        // Its history leaves this device, and the bell's previews are a copy
        // of that history.
        useActivityStore.getState().removeChannel(channel);
        const removed = get().messages[channel] ?? [];
        discardQueued(removed);
        set((state) => {
          const channels = state.channels.filter((c) => c !== channel);
          const messages = { ...state.messages };
          delete messages[channel];
          const unreadCounts = { ...state.unreadCounts };
          delete unreadCounts[channel];
          const pinnedChannels = state.pinnedChannels.filter(
            (c) => c !== channel,
          );
          const mutedChannels = state.mutedChannels.filter(
            (c) => c !== channel,
          );
          const channelKeys = { ...state.channelKeys };
          delete channelKeys[channel];
          const channelReach = { ...state.channelReach };
          delete channelReach[channel];
          // A deleted geohash DM must not leave its cell behind. The binding is
          // a record of where we were when we spoke to someone, and outliving
          // the conversation it belongs to is exactly the kind of location
          // breadcrumb the per-cell identities exist to avoid.
          const geoDmCells = { ...state.geoDmCells };
          const geoDmNames = { ...state.geoDmNames };
          const geoCardExchange = { ...state.geoCardExchange };
          const geoKey = channel.replace(/^dm:nostr_/, "");
          delete geoDmCells[geoKey];
          delete geoDmNames[geoKey];
          delete geoCardExchange[geoKey];
          // Clear activeChannel rather than reassigning it to some arbitrary
          // surviving channel. addMessage suppresses the unread bump for the
          // active channel, so one picked while the user sits on the LIST view
          // would silently stop showing unread badges.
          const activeChannel =
            state.activeChannel === channel ? "" : state.activeChannel;
          return {
            channels,
            messages,
            unreadCounts,
            pinnedChannels,
            mutedChannels,
            channelKeys,
            channelReach,
            geoDmCells,
            geoDmNames,
            geoCardExchange,
            activeChannel,
            clearedAt: markCleared(state.clearedAt, channel),
          };
        });
        notifyRemoved(removed);
      },

      togglePinChannel(channel: string) {
        const { pinnedChannels } = get();
        if (pinnedChannels.includes(channel)) {
          set({ pinnedChannels: pinnedChannels.filter((c) => c !== channel) });
          return true;
        }
        if (!hasPinRoom(channel, pinnedChannels)) return false;
        set({ pinnedChannels: [...pinnedChannels, channel] });
        return true;
      },

      toggleMuteChannel(channel: string) {
        set((state) => ({
          mutedChannels: state.mutedChannels.includes(channel)
            ? state.mutedChannels.filter((c) => c !== channel)
            : [...state.mutedChannels, channel],
        }));
      },

      // Wipes a channel's messages and unread count but keeps the channel
      // itself (and its key, pin and mute) intact, distinct from removeChannel,
      // which deletes the channel entirely.
      clearChannelMessages(channel: string) {
        useActivityStore.getState().removeChannel(channel);
        const removed = get().messages[channel] ?? [];
        discardQueued(removed);
        set((state) => {
          const messages = { ...state.messages };
          delete messages[channel];
          return {
            messages,
            unreadCounts: { ...state.unreadCounts, [channel]: 0 },
            clearedAt: markCleared(state.clearedAt, channel),
          };
        });
        notifyRemoved(removed);
      },

      noteGeoCardExchange(
        pubkey: string,
        half: { theirPeerID?: string; sentMine?: boolean },
      ) {
        set((state) => ({
          geoCardExchange: {
            ...state.geoCardExchange,
            [pubkey]: { ...state.geoCardExchange[pubkey], ...half },
          },
        }));
      },

      clearGeoCardExchange(pubkey: string) {
        set((state) => {
          const geoCardExchange = { ...state.geoCardExchange };
          delete geoCardExchange[pubkey];
          // The cell and the pseudonym's name go with it: once the conversation
          // is durable it resolves through their contact, so both are just a
          // record of where we met and what they called themselves there.
          const geoDmCells = { ...state.geoDmCells };
          const geoDmNames = { ...state.geoDmNames };
          delete geoDmCells[pubkey];
          delete geoDmNames[pubkey];
          return { geoCardExchange, geoDmCells, geoDmNames };
        });
      },

      setGeoDmCell(pubkey: string, geohash: string, displayName?: string) {
        // Guarded, because the inbound geo-DM path calls this on every message
        // and the store's writes reach disk. Only a genuinely new binding, or a
        // name we did not have, is worth one.
        const state = get();
        const cellUnchanged = state.geoDmCells[pubkey] === geohash;
        const named = displayName !== undefined && displayName.length > 0;
        const nameUnchanged =
          !named || state.geoDmNames[pubkey] === displayName;
        if (cellUnchanged && nameUnchanged) return;
        set((s) => ({
          geoDmCells: { ...s.geoDmCells, [pubkey]: geohash },
          geoDmNames: named
            ? { ...s.geoDmNames, [pubkey]: displayName }
            : s.geoDmNames,
        }));
      },

      // Fold one thread into another once two channel keys are known to be
      // the same person (an in-person scan, or a mutual geohash card exchange).
      //
      // `from` may be the thread the user has open: a conversation carried over
      // Nostr is merged the moment the scan lands. So the pointers move with
      // the messages, or the open thread renders a channel that no longer
      // exists.
      mergeChannel(from: string, to: string) {
        if (from === to) return;
        // Reading either name means reading the merged conversation, so nothing
        // folded in is unread. Same rule addMessage applies per message.
        const readingTarget =
          get().activeChannel === from || get().activeChannel === to;
        moveDraft(from, to, get().activeChannel === from);
        // Chained merges collapse, so a thread merged twice resolves in one hop
        // rather than pointing at another alias.
        function redirectsAfterMerge(
          existing: Record<string, string>,
        ): Record<string, string> {
          const next: Record<string, string> = {};
          for (const [alias, target] of Object.entries(existing)) {
            if (alias === to) continue; // `to` is live again; it is not an alias
            next[alias] = target === from ? to : target;
          }
          next[from] = to;
          return next;
        }
        useActivityStore.getState().repointChannel(from, to);
        // A setting on either thread is a choice about the person, so the
        // merged one keeps it: muting the Nostr thread must not come undone
        // because they were later met in person.
        function carryFlag(list: string[]): string[] {
          if (!list.includes(from)) return list;
          const rest = list.filter((c) => c !== from);
          return rest.includes(to) ? rest : [...rest, to];
        }
        let trimmed: ChatMessage[] = [];
        set((state) => {
          const clearedFrom = state.clearedAt[from];
          const clearedTo = state.clearedAt[to];
          // The later clear wins: history either thread's clear removed is a
          // replay to the merged one too.
          const clearedAt =
            clearedFrom !== undefined &&
            (clearedTo === undefined || clearedFrom > clearedTo)
              ? { ...state.clearedAt, [to]: clearedFrom }
              : state.clearedAt;
          const followed = {
            channelRedirects: redirectsAfterMerge(state.channelRedirects),
            activeChannel:
              state.activeChannel === from ? to : state.activeChannel,
            lastThread: state.lastThread === from ? to : state.lastThread,
            mutedChannels: carryFlag(state.mutedChannels),
            pinnedChannels: carryFlag(state.pinnedChannels),
            clearedAt,
          };
          const source = state.messages[from];
          if (source === undefined || source.length === 0) {
            // Nothing to move, but still drop the empty source channel.
            if (!(from in state.messages) && !state.channels.includes(from)) {
              return followed;
            }
            const messages = { ...state.messages };
            delete messages[from];
            const unreadCounts = { ...state.unreadCounts };
            delete unreadCounts[from];
            return {
              ...followed,
              messages,
              unreadCounts,
              channels: state.channels.filter((c) => c !== from),
            };
          }

          const target = state.messages[to] ?? [];
          const seen = new Set(target.map((m) => m.id));
          const merged = [
            ...target,
            ...source
              .filter((m) => !seen.has(m.id))
              .map((m) => ({ ...m, channel: to })),
          ].sort((a, b) => a.timestampMs - b.timestampMs);
          const overflow =
            merged.length - maxThreadMessages(to, state.channelKeys);
          trimmed = overflow > 0 ? merged.slice(0, overflow) : [];
          const kept = overflow > 0 ? merged.slice(overflow) : merged;

          const messages = { ...state.messages, [to]: kept };
          delete messages[from];

          // A trim can leave fewer rows than the two counts add up to.
          const unreadCounts = { ...state.unreadCounts };
          unreadCounts[to] = readingTarget
            ? 0
            : Math.min(
                (unreadCounts[to] ?? 0) + (unreadCounts[from] ?? 0),
                kept.filter(countsAsUnread).length,
              );
          delete unreadCounts[from];

          const channels = state.channels.filter((c) => c !== from);
          return {
            ...followed,
            messages,
            unreadCounts,
            channels: channels.includes(to) ? channels : [...channels, to],
          };
        });
        notifyRemoved(trimmed);
      },

      markSeen(channel: string, nowMs: number) {
        const list = get().messages[channel];
        if (list?.some((m) => !m.isMine && m.seenAtMs === undefined) !== true) {
          return;
        }
        set((state) => ({
          messages: {
            ...state.messages,
            [channel]: (state.messages[channel] ?? []).map((m) =>
              m.isMine || m.seenAtMs !== undefined
                ? m
                : { ...m, seenAtMs: nowMs },
            ),
          },
        }));
      },

      setDmTimer(channel: string, timer: DmChatTimer) {
        set((state) => ({ dmTimers: { ...state.dmTimers, [channel]: timer } }));
      },

      // Opening a conversation clears both records of it: the unread count on
      // its row and its rows in the bell. The OS notification for the channel
      // is dismissed at the same moment (dismissNotificationsFor).
      markChannelRead(channel: string) {
        useActivityStore.getState().markChannelSeen(channel);
        // Opening a read thread, and every return to the foreground, lands
        // here: unchanged state keeps every subscriber quiet.
        set((state) =>
          (state.unreadCounts[channel] ?? 0) === 0
            ? state
            : { unreadCounts: { ...state.unreadCounts, [channel]: 0 } },
        );
      },

      setLastThread(channel: string) {
        set({ lastThread: channel });
      },

      clearAll() {
        set({
          channels: DEFAULT_CHANNELS,
          messages: {},
          activeChannel: "",
          lastThread: "",
          unreadCounts: {},
          pinnedChannels: [],
          mutedChannels: DEFAULT_MUTED_CHANNELS,
          channelKeys: {},
          channelReach: {},
          channelRedirects: {},
          geoDmCells: {},
          dmTimers: {},
          geoDmNames: {},
          geoCardExchange: {},
          clearedAt: {},
        });
        forgetExpiredMessages();
      },
    }),
    {
      name: "airhop-chat",
      storage: throttledChatStorage(),
      // Only what is worth surviving a restart. `activeChannel` is deliberately
      // excluded: it is where the user is looking right now, not history, and
      // persisting it means every thread switch rewrites the entire store.
      partialize: (state) => ({
        channels: state.channels,
        messages: state.messages,
        lastThread: state.lastThread,
        unreadCounts: state.unreadCounts,
        pinnedChannels: state.pinnedChannels,
        mutedChannels: state.mutedChannels,
        channelKeys: state.channelKeys,
        channelReach: state.channelReach,
        // Persisted: a notification in the shade, the last-thread restore and
        // an old bell row all outlive the session holding a stale name.
        channelRedirects: state.channelRedirects,
        // Persisted for the reason given on the field: without it, a relaunch
        // turns a reply to a location-channel DM into a message from our
        // durable identity.
        geoDmCells: state.geoDmCells,
        dmTimers: state.dmTimers,
        geoDmNames: state.geoDmNames,
        // Persisted alongside it: a half-finished exchange has to survive a
        // relaunch, or tapping Keep and reopening the app would offer it again
        // and merge nothing.
        geoCardExchange: state.geoCardExchange,
        clearedAt: state.clearedAt,
      }),
    },
  ),
);

// Settle the sends a dead process left behind, once per JS runtime, by
// whichever comes first: the app's first mount, or a boot start running the
// mesh headless. Module scope, not component state: an Android Activity
// recreated under a live runtime remounts the app while its sends are still
// running, and settling then would fail rows this runtime is carrying.
let staleSendsSettled = false;

export function settleStaleSendsOnce(): void {
  if (staleSendsSettled) return;
  staleSendsSettled = true;
  useChatStore.getState().failStaleSending(0);
}

// A location-channel message arrives over BLE and Nostr; only the first counts.
export function hasStoredMessage(channel: string, id: string): boolean {
  return (
    useChatStore.getState().messages[channel]?.some((m) => m.id === id) ?? false
  );
}
