// Wires the native transports (BLE, Wi-Fi Aware, LAN) and Nostr to the core
// TypeScript engine: raw bytes come in and reach their handlers and stores, and
// the feature layer's sends leave on whichever transport reaches the peer. One
// instance at a time, created once an identity exists (initMeshService).

import AirhopBLE from "@bridge/NativeAirhopBLE";
import NativeAirhopLAN from "@bridge/NativeAirhopLAN";
import NativeAirhopWiFi from "@bridge/NativeAirhopWiFi";
import {
  decodeContactCard,
  encodeContactCard,
  encodeQRContent,
  type ContactCard,
} from "@core/crypto/contact-exchange";
import {
  canEncrypt,
  initReceiver,
  initSender,
  ratchetDecrypt,
  ratchetEncrypt,
  type RatchetState,
} from "@core/crypto/double-ratchet";
import type { Identity } from "@core/crypto/identity";
import { noiseXOpen, noiseXSeal } from "@core/crypto/noise-x";
import { NoiseHandshake, type NoiseSession } from "@core/crypto/noise-xx";
import {
  peerIDFromFingerprint,
  peerIDFromNoiseKey,
} from "@core/crypto/peer-id";
import {
  FIRST_PROOF_TIMEOUT_MS,
  HELD_SESSION_GRACE_MS,
  REKEY_CHECK_INTERVAL_MS,
  REKEY_SWITCH_TIMEOUT_MS,
  rekeyDue,
} from "@core/crypto/session-rekey";
import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import {
  candidateTags,
  computeRecipientTag,
  COURIER_INITIAL_COPIES,
  CourierStore,
  decodeEnvelopePayload,
  encodeEnvelopePayload,
  ENVELOPE_TTL_MS,
  sealPrologue,
  type SealedEnvelope,
} from "@core/mesh/courier/courier-store";
import {
  LocalPrekeyStore,
  PeerPrekeyStore,
} from "@core/mesh/courier/prekey-store";
import {
  ANNOUNCE_TTL,
  AnnounceManager,
  Capability,
  decodeAnnouncePayload,
  isAnnounceFresh,
  type AnnounceInfo,
} from "@core/mesh/discovery/announce-manager";
import {
  LinkRegistry,
  TRANSPORT_KINDS,
  type Link,
  type TransportKind,
} from "@core/mesh/links/link-registry";
import {
  isLiveMedia,
  LIVE_WRITE_TTL_MS,
  writeTtlMs,
} from "@core/mesh/links/write-deadline";
import {
  channelRowID,
  openChannelMessage,
  sealChannelMessage,
} from "@core/mesh/rooms/channel-crypto";
import {
  decodeGroupKeySyncRequest,
  encodeGroupKeySyncRequest,
  GROUP_KEY_SYNC_COOLDOWN_MS,
  isGroupKeySyncRequest,
  signGroupKeySyncRequest,
  verifyGroupKeySyncRequest,
} from "@core/mesh/rooms/group-key-sync";
import {
  decodeGroupEnvelope,
  decodeGroupState,
  encodeGroupState,
  GROUP_KEY_LENGTH,
  GROUP_MAX_MEMBERS,
  GROUP_NAME_MAX_BYTES,
  groupAdmins,
  groupFingerprint,
  groupStateAction,
  isGroupAdmin,
  makeSignedNostrBinding,
  newGroupID,
  newGroupKey,
  openGroupMessage,
  sealGroupMessage,
  signGroupState,
  verifyGroupStateFromSender,
  type BitchatGroup,
  type GroupMember,
  type SignedNostrBinding,
} from "@core/mesh/rooms/group-protocol";
import { FloodRouter } from "@core/mesh/routing/flood-router";
import {
  FRAG_DATA_SIZE,
  FragmentManager,
  fragmentPacket,
  MAX_BLE_FRAME,
  type AssemblyInfo,
  type FragmentProgress,
} from "@core/mesh/routing/fragment-manager";
import { HandshakeRateLimiter } from "@core/mesh/routing/handshake-rate-limiter";
import { originTtl } from "@core/mesh/routing/origin-ttl";
import { SlidingWindowLimiter } from "@core/mesh/routing/sliding-window-limiter";
import { nextHopFor } from "@core/mesh/routing/source-route";
import { GossipSync, isSyncReplyInWindow } from "@core/mesh/sync/gossip-sync";
import { RequestSyncManager } from "@core/mesh/sync/request-sync-manager";
import {
  BLE_PACKET_BUDGET,
  LIVE_VIDEO_QUALITIES,
  WIFI_PACKET_BUDGET,
  type LiveVideoQuality,
} from "@core/mesh/video/live-video-quality";
import { decodeVideoBurstPacket } from "@core/mesh/video/video-burst-packet";
import {
  decodeBurstPacket,
  VoiceCaptureSession,
  VoiceCodec,
} from "@core/mesh/voice/voice-capture";
import { VoicePlayer } from "@core/mesh/voice/voice-player";
import {
  BoardWireConstants,
  decodeBoardWire,
  encodeBoardWire,
  isUrgent,
  newPostID,
  signBoardPost,
  signBoardTombstone,
  URGENT,
  verifyBoardWire,
  type BoardPost,
  type BoardWire,
} from "@core/mesh/wire/board-packet";
import {
  decodeDmPayload,
  DmPayloadType,
  encodeDmMessage,
  encodeDmReceipt,
} from "@core/mesh/wire/dm-payload";
import { isTimerMs, type DmTimer } from "@core/mesh/wire/dm-timer";
import { isFavoriteControl } from "@core/mesh/wire/favorite-control";
import {
  decodeLanEndpoint,
  encodeLanEndpoint,
  MAX_LAN_ENDPOINT_HOSTS,
} from "@core/mesh/wire/lan-endpoint-payload";
import {
  decodeLocationPin,
  encodeLocationPin,
  type LocationPin,
} from "@core/mesh/wire/location-pin";
import {
  decodeMeshPing,
  encodeMeshPing,
  newPingNonce,
  pingHopCount,
} from "@core/mesh/wire/mesh-ping";
import {
  decodeNoisePayload,
  decodePrivateMessagePacket,
  encodeNoisePrivateMessage,
  NoisePayloadType,
  PRIVATE_MESSAGE_MAX_CONTENT_BYTES,
  type NoisePayloadTypeValue,
} from "@core/mesh/wire/noise-payload";
import {
  CarrierDirection,
  decodeNostrCarrier,
  encodeNostrCarrier,
  isValidCarrierGeohash,
} from "@core/mesh/wire/nostr-carrier";
import {
  decodeNostrKey,
  encodeNostrKey,
} from "@core/mesh/wire/nostr-key-payload";
import {
  buildNostrRouteExchange,
  parseNostrRouteExchange,
  verifyNostrRouteExchange,
} from "@core/mesh/wire/nostr-route-exchange";
import {
  BROADCAST_ID,
  decodePacket,
  encodePacket,
  Flags,
  isBroadcast,
  isForMe,
  PacketType,
  signPacket,
  verifyPacket,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import { MAX_DELIVERED_PUBLIC_BYTES } from "@core/mesh/wire/payload-limits";
import {
  decodePeerStatePacket,
  encodePeerStatePacket,
} from "@core/mesh/wire/peer-state-packet";
import {
  decodePrekeyBundle,
  encodePrekeyBundle,
  verifyPrekeyBundle,
} from "@core/mesh/wire/prekey-bundle";
import {
  decodeRing,
  decodeRingAck,
  decodeRingRefused,
  encodeRing,
  encodeRingAck,
  encodeRingRefused,
  RingRefusalReason,
} from "@core/mesh/wire/ring-payload";
import {
  BITCHAT_ENVELOPE_PREFIX,
  decodeBitchatEnvelope,
  decodeBitchatGroupMessageEnvelope,
  encodeBitchatAckEnvelope,
  encodeBitchatDmEnvelope,
  encodeBitchatGroupMessageEnvelope,
  encodeBitchatGroupStateEnvelope,
  encodeBitchatPrekeysEnvelope,
} from "@core/nostr/bitchat-envelope";
import { bridgeStableID } from "@core/nostr/bridge-event";
import {
  publishCourierDrop,
  // Aliased: the class has a method of the same name that wraps it, and a bare
  // identifier resolving to one while `this.` resolves to the other is exactly
  // the sort of thing that reads correct and is not.
  subscribeCourierDrops as subscribeCourierDropEvents,
} from "@core/nostr/courier-relay";
import {
  LocalDmPrekeyStore,
  PeerDmPrekeyStore,
} from "@core/nostr/dm-prekey-store";
import {
  decodeDmPrekeyBatch,
  encodeDmPrekeyBatch,
  openSealedDm,
  parseSealedDm,
  sealDmToPrekey,
} from "@core/nostr/dm-prekeys";
import {
  geoCardOf,
  geoCardProven,
  sealGeoCard,
} from "@core/nostr/geo-card-proof";
import {
  deriveNostrPrivKey,
  giftWrapSince,
  unwrapDm,
  wrapDm,
  type DecryptedDm,
} from "@core/nostr/gift-wrap";
import { NostrClient } from "@core/nostr/nostr-client";
import {
  flushProcessedEvents,
  ProcessedEvents,
} from "@core/nostr/processed-events";
import { sharedRowID } from "@core/nostr/shared-row-id";
import {
  decodeAirhopChannelPayload,
  decodeMeshPublicPayload,
  MessageRouter,
  newMessageId,
  PeerRegistry,
  type RouterIdentity,
} from "@core/router/message-router";
import {
  publicContentKey,
  PublicMessageLimiter,
} from "@core/router/public-message-limiter";
import { SpamFilter, type SpamVerdict } from "@core/spam/spam-filter";
import { t } from "@i18n";
import { x25519 } from "@noble/curves/ed25519.js";
import { equalBytes } from "@noble/curves/utils.js";
import { hkdf } from "@noble/hashes/hkdf.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { stopRingAlert } from "@platform/ring-alert";
import { useActivityStore } from "@store/activity-store";
import { useBlockedStore } from "@store/blocked-store";
import {
  isLivePost,
  useBoardStore,
  type PendingBridgedDelete,
} from "@store/board-store";
import { useChannelMembersStore } from "@store/channel-members-store";
import {
  defaultDmTimerMs,
  hasOwnTimer,
  hasStoredMessage,
  isLaterTimerChange,
  useChatStore,
  type DmChatTimer,
} from "@store/chat-store";
import { hasKeys, isVerified, useContactsStore } from "@store/contacts-store";
import {
  evictExpiredOwedGroupStates,
  holdGroupRelayCopy,
  queueOwedGroupState,
  takeGroupRelayCopies,
  takeOwedGroupStates,
} from "@store/group-invite-outbox-store";
import { useGroupStore } from "@store/group-store";
import { useIncomingRingStore } from "@store/incoming-ring-store";
import { useMeshStateStore } from "@store/mesh-state-store";
import { useNostrKeysStore } from "@store/nostr-keys-store";
import {
  nostrResendDue,
  OUTBOX_TTL_MS,
  useOutboxStore,
  type PendingMessage,
} from "@store/outbox-store";
import { usePeerStore } from "@store/peer-store";
import { notifyInboundRing, useRingStore } from "@store/ring-store";
import { useSettingsStore } from "@store/settings-store";
import { useTransferStore } from "@store/transfer-store";
import { BoundedIdSet } from "@utils/bounded-id-set";
import {
  geohashChannel,
  groupChannel,
  isGeoChannel,
  isManualGeoChannel,
} from "@utils/channel-key";
import { timerChangeKey } from "@utils/disappearing-timer";
import { inboundText } from "@utils/emote";
import { BRIDGE_CHANNEL, canSendMedia } from "@utils/media-policy";
import { systemPreview, systemRow } from "@utils/message-text";
import {
  channelSenderName,
  resolveDisplayName,
  resolvePeerOwnName,
} from "@utils/peer-display-name";
import { isNostrId } from "@utils/username";
import { utf8ByteLength } from "@utils/utf8-budget";
import {
  getPublicKey,
  verifyEvent,
  type Event as NostrEvent,
} from "nostr-tools";
import { Platform, type EventSubscription } from "react-native";
import { setAudioForPlayback, setAudioForRecording } from "./audio-session";
import { noteUrgentNotice, retractUrgentNotices } from "./board-alerts";
import { BridgeService } from "./bridge-service";
import { publishDmRelayListIfChanged } from "./dm-relay-list-publisher";
import {
  FileTransferService,
  FRAGMENT_SPACING_MS,
  type AttachmentMeta,
  type SendOutcome,
} from "./file-transfer-service";
import {
  GeohashChannelService,
  type GeoParticipant,
} from "./geohash-channel-service";
import { LANController, newInstanceName } from "./lan-controller";
import { isPrivateIPv4 } from "./lan-dial-policy";
import { LanDirectDial } from "./lan-direct-dial";
import { LiveVideoReceiver } from "./live-video-receiver";
import {
  LiveVideoSendSession,
  type FinishedLiveVideo,
  type LiveVideoSendSummary,
} from "./live-video-sender";
import { trackLiveVideoWork } from "./live-video-work";
import { localSubnets } from "./move-link";
import { nativeEvents } from "./native-events";
import { ringVerdict, ROOM_REPLAY_WINDOW_MS } from "./notification-policy";
import { rebindNutzapWatcher } from "./nutzap-watcher-handle";
import { PrivateChannelService } from "./private-channel-service";
import { RadioController } from "./radio-controller";
import { MAX_READ_ACKS_PER_CHAT, ReadAckQueue } from "./read-ack-queue";
import {
  isLiveVoiceAvailable,
  NativeAudioCapture,
  NativeAudioPlayback,
} from "./voice-audio-backend";
import { WiFiController, type WiFiDropReason } from "./wifi-controller";
import { WiFiPairingWatcher } from "./wifi-pairing-service";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

// ---- Constants ----

// HKDF info string used to derive the Double Ratchet root key from the Noise XX
// handshake's exporter secret. Airhop-to-Airhop only: bitchat nodes never
// receive a ratchet message.
const DR_SEED_INFO = new TextEncoder().encode("airhop-dr-seed-v1");

// How far ahead of this phone's clock a peer's disappearing-timer change is
// believed. Generous, since a change clamped below the date its sender keeps
// loses to theirs on their phone, and the two would disagree.
const TIMER_SET_AT_MAX_AHEAD_MS = 365 * 24 * 60 * 60 * 1000;

// The least time between two batches of internet DM prekeys handed to one
// peer over the internet: a peer whose every message fails to open gets one,
// not one per message.
const DM_PREKEYS_TOP_UP_MS = 10 * 60 * 1000;

// The outbox sweep: expire what aged out, retry what is due over relays. A
// safety net behind the event-driven flush; nostrResendDue paces each message.
const OUTBOX_SWEEP_INTERVAL_MS = 45_000;

// Floor between event-driven outbox retries, however many events ask for one.
// Events arrive in bursts: a foreground round trip alone raises several.
const OUTBOX_RETRY_MIN_INTERVAL_MS = 10_000;

// The wait before the first sync request to a new direct peer, bitchat-ios's.
const INITIAL_SYNC_DELAY_MS = 1_000;

// Where a channel message actually went. `meshLinks === 0 && !nostr` means it
// reached nobody. The UI must say so rather than render a normal sent bubble.
export interface ChannelSendResult {
  msgId: string;
  meshLinks: number;
  // A relay was live when the publish went out. Not the channel's capability to
  // reach Nostr, which holds whether or not the phone has internet: a region
  // message carried by Bluetooth alone would report "sent" having reached nobody.
  nostr: boolean;
  // No relay was live, but a nearby peer advertises the internet-gateway
  // capability and took the signed event to publish on our behalf. Not delivered,
  // but on its way, which is worth telling the user apart from "nobody got this".
  gateway: boolean;
  // The same result once the relays have answered, present whenever a relay
  // publish went out. A live socket is not an acceptance: every relay may refuse
  // or never ACK, and then `nostr` here is false (and `gateway` says whether a
  // gateway peer took the event instead).
  settled?: Promise<ChannelSendResult>;
}

// What a group send actually achieved. Groups have no delivery receipts on
// either client, so this is the only honest signal the UI ever gets.
export interface GroupSendResult {
  // We held the group and its key, and the packet was built and handed to the
  // radio.
  sealed: boolean;
  // How many mesh links it went out on.
  meshLinks: number;
  // How many members it went to over a live relay: those we hold no link to
  // with a route there. Zero with no links too means it reached nobody yet.
  relayMembers: number;
  // How many of those copies a relay accepted, once every relay has answered.
  settled?: Promise<number>;
}

// What addVerifiedContact made of a contact card. The two refusals need
// different words: "unbound" is a card whose peer ID is not the fingerprint of
// its own Noise key, and so was tampered with; "conflict" is a consistent card
// naming a different signing key from the one already held for that peer, which
// only an in-person scan may replace.
export type ContactCardResult = "added" | "unbound" | "conflict";

// Round-trip result of a mesh ping: latency and the number of links crossed.
export interface MeshPingResult {
  rttMs: number;
  hops: number | null;
}

// How loud the live voice moving through this device is, 0 to 1.
//
// `outbound` is the microphone while a burst of yours is open; `inbound` is
// whoever currently holds the speaker. Both are raw RMS, deliberately not
// shaped for display: speech sits low on a linear scale, and the curve that
// makes a meter read well belongs beside the bars it draws.
export interface VoiceLevel {
  outbound: number;
  inbound: number;
}

// The last frame that threw at the ingress, for the diagnostics export.
// `packetType` is null when the frame never decoded as far as a type.
export interface IngressFault {
  error: string;
  packetType: number | null;
}

// TTL a ping launches with (also the hop-count reference for the pong).
const MESH_PING_TTL = 7;
// How long to wait for a pong before resolving the probe as unreachable.
const MESH_PING_TIMEOUT_MS = 10_000;

// How far back the DM inbox asks relays for mail. bitchat asks for 24 h, but an
// Airhop sender keeps unacknowledged mail for OUTBOX_TTL_MS and republishes it
// only on a delivery opportunity, not on a timer, so a phone away for longer
// than a day would never see a message published once while it was gone.
// Anything older than this has expired at the sender anyway.
const INBOX_LOOKBACK_SECONDS = OUTBOX_TTL_MS / 1000;

// Minimum spacing between pong replies on one ingress link (anti-amplification).
const MESH_PONG_MIN_INTERVAL_MS = 100;

// A Noise handshake with no reply within this window is treated as dead and
// dropped lazily on the next send, so a lost msg2/msg3 (or a peer that went away
// mid-handshake) never wedges future mesh DMs to that peer. bitchat gets the same
// recovery from event-driven session clears (decrypt failure, stale-link
// announce); an age check is the equivalent safety net here. Generous enough to
// cover a multi-hop round trip.
const HANDSHAKE_TIMEOUT_MS = 30_000;

// A 32-byte key as stored hex.
const HEX_32 = /^[0-9a-f]{64}$/;

// Cap on each per-session record of ids seen or sent, dropping the oldest.
const MAX_REMEMBERED_IDS = 2000;

// Owners whose prekey bundle is held awaiting their proof, bitchat-ios's cap.
const PENDING_PREKEY_BUNDLE_CAP = 64;

// How stale a live-voice frame may be before it is treated as a straggler or a
// replay rather than something anyone should start hearing. bitchat-ios's
// bound.
export const PTT_FRAME_MAX_AGE_MS = 30_000;

const KEY_REFUSED_ROW_PREFIX = "key-refused-";

// How far a packet's timestamp may sit from our clock before we refuse to carry
// or act on it, bitchat-ios's window.
//
// This is the general replay bound. The deduplicator cannot be it: its window is
// five minutes and its state is per device, so it says nothing about a phone
// that never heard the original. Freshness is the part that travels.
//
// Two minutes is generous. Phones are NTP-synced and an offline RTC drifts by
// seconds a day, not minutes, so the failure is rare and visible (a peer whose
// clock is out cannot talk to anyone) rather than silent.
//
// Not applied to solicited sync responses, which are old by definition.
const PACKET_MAX_SKEW_MS = 2 * 60 * 1000;

// How long after a Bluetooth link's disconnect a frame on it counts as late
// rather than as proof the link is up. Android delivers GATT callbacks on
// binder threads, so a frame and the disconnect after it can reach JS in either
// order. The race is milliseconds wide; five seconds covers it and keeps the
// record of closed links short.
const LATE_FRAME_MS = 5_000;

// How many different peers must look out of time before we blame our own clock.
// Two separates "that peer is replaying" from "everyone disagrees with us", and
// is low enough to catch it in a room with only a couple of neighbors.
const CLOCK_SKEW_PEER_THRESHOLD = 2;

// The other phone announces every 4 to 30 seconds and not every one reaches us,
// so the warning waits out several missed announces before coming down.
const IDENTITY_ELSEWHERE_QUIET_MS = 5 * 60 * 1000;

// How long a sealed stream must be before its progress gets a file card. The
// largest non-file Noise payload is a group state at its 64-member cap, under
// 16 KiB sealed; a shorter file completes before a card could be read.
const SEALED_FILE_CARD_MIN_BYTES = 16 * 1024;

// Incoming-file cards shown at once. A card costs its forger one unsigned
// fragment and holds for about 50 s, so without a cap a stream of them fills
// a thread. Three is as many senders as scenario M02 has sending together.
const MAX_INBOUND_CARDS = 3;

// Group posts held, across every group, for a key not here yet. A post can
// be twice a frame, about 128 KiB, so this bounds the hold near 8 MiB. Anyone
// can name a group and an epoch in the clear, so past the bound the post
// furthest ahead goes first: the next epoch is the one a key is coming for.
const MAX_POSTS_AHEAD_OF_EPOCH = 64;

interface BoundRatchet {
  session: NoiseSession;
  // Our side of the handshake that made `session`. Only the responder may seed
  // a ratchet lazily, since only its ratchet is the receiving one.
  role: "initiator" | "responder";
  ratchet: RatchetState | null;
}

// When a courier envelope was sealed: its expiry minus the envelope lifetime.
// Never the hand-over, by a carrier or a relay, which can come hours later: a
// message parked yesterday sits where it was written, and one the user has
// since cleared stays cleared (the chat store drops rows older than the clear).
// Clamped to now, since the expiry is sender-supplied and a future stamp would
// pin the row to the bottom of the thread.
function courierSentAtMs(expiryMs: number): number {
  return Math.min(expiryMs - ENVELOPE_TTL_MS, Date.now());
}

interface PendingHandshake {
  handshake: NoiseHandshake;
  role: "initiator" | "responder";
  // When this handshake attempt began (ms epoch), for the staleness check above.
  startedAt: number;
  // A timed rekey of a session still held. Its result waits for the peer's
  // proof before anything is sent under it (see stageSwitch).
  rekey?: boolean;
}

// A session this node completed as a rekey's initiator, not yet sent under.
interface PendingSwitch {
  session: NoiseSession;
  timer: ReturnType<typeof setTimeout>;
  // Builds our msg3 again, sent once more before switching on the timeout.
  msg3: () => Packet;
}

// A session a newer one replaced, with the ratchet bound to it, kept for
// decrypting stragglers until `expiresAt` (HELD_SESSION_GRACE_MS).
interface HeldSession {
  session: NoiseSession;
  bound: BoundRatchet | undefined;
  expiresAt: number;
}

// Gateway limits, bitchat-ios's. Events older than the
// freshness window are dropped (receivers drop them too), and no more than N
// ferries ride the mesh in any rolling minute (BLE airtime is scarce).
const GEOHASH_CHANNEL_KIND = 20000;
const GEOHASH_PRESENCE_KIND = 20001;
const LOCATION_NOTE_KIND = 1;
const REACTION_KIND = 7;
// What a gateway carries either way, as bitchat-ios does: geohash chat,
// and the kind 1 notes and kind 7 reactions an offline bitchat-ios phone
// posts to a place. Nothing else (DMs, profiles, courier drops) crosses.
const GATEWAY_CARRIED_KINDS: ReadonlySet<number> = new Set([
  GEOHASH_CHANNEL_KIND,
  LOCATION_NOTE_KIND,
  REACTION_KIND,
]);
// What a bridge broadcasts onto the mesh: geohash chat and presence.
const BRIDGE_DOWNLINK_KINDS: ReadonlySet<number> = new Set([
  GEOHASH_CHANNEL_KIND,
  GEOHASH_PRESENCE_KIND,
]);
// Schnorr checks spent per minute deciding whether to relay a broadcast
// carrier, bitchat-ios's budget, so junk cannot keep the JS thread verifying.
const CARRIER_VERIFICATIONS_PER_MINUTE = 720;
export const CARRIER_MAX_EVENT_AGE_SECONDS = 15 * 60;
export const DOWNLINK_EVENTS_PER_MINUTE = 30;
// Relay events held past the downlink budget, drop-oldest, as bitchat-ios holds
// them, so a burst in a busy cell reaches mesh-only peers late, not never.
export const MAX_PENDING_DOWNLINKS = 30;
// Uplink deposits accepted per depositor per rolling minute, as bitchat-ios
// takes them. Bounds how much a single mesh peer can make our gateway publish
// to relays on its behalf.
export const UPLINK_EVENTS_PER_MINUTE_PER_DEPOSITOR = 10;
// Deposits held while relays are unreachable, on bitchat-ios's bounds.
// Bounded twice: in total, so a busy island cannot make
// the gateway hold unbounded memory, and per depositor, so one peer cannot fill
// the bag and crowd everyone else out.
export const MAX_QUEUED_UPLINKS = 20;
export const MAX_QUEUED_UPLINKS_PER_DEPOSITOR = 5;
// Our own room posts held for a relay (holdRelayPost), on the same bounds as
// a gateway's bag: no more than it holds, and no older than a carried event
// receivers would still take, past which the conversation has moved on.
const MAX_HELD_RELAY_POSTS = MAX_QUEUED_UPLINKS;
const HELD_RELAY_POST_MAX_AGE_MS = CARRIER_MAX_EVENT_AGE_SECONDS * 1000;
// Group envelopes held for a relay, one per member a post or state goes to:
// room for a few posts to a full group before the oldest goes.
const MAX_HELD_GROUP_ENVELOPES = 4 * GROUP_MAX_MEMBERS;
// Event IDs each gateway loop-prevention set remembers, bitchat-ios's cap.
// The sets only have to outlast the
// 15-minute freshness window at the downlink budget (450 events), and relay
// and radio ingress both fill them, so unbounded they are memory anyone can
// spend.
export const GATEWAY_ID_SET_CAP = 512;

// The 0x21 proof budget per session, bitchat-ios's: up to three more
// echoes and three re-sends of our own, at least a second apart. bitchat-ios
// re-sends when a send is waiting on the proof; Airhop re-sends every 1.8 s
// (its probe delay) while the peer's proof has not arrived.
const PEER_STATE_EXTRA_SENDS = 3;
const PEER_STATE_MIN_GAP_MS = 1_000;
const PEER_STATE_PROBE_DELAY_MS = 1_800;
// How long a mesh DM waits for DELIVERED before a copy also goes to relays:
// bitchat-ios's mesh-first window.
const DM_NOSTR_FAILOVER_MS = 4_000;
// The longest plain NIP-17 DM shown, bitchat-ios's bound for one.
const PLAIN_DM_MAX_BYTES = 16 * 1024;

// Trim a nickname to the board's 64-byte wire cap, by
// UTF-8 length rather than character count so multibyte names cannot overflow.
function clampNickname(nickname: string): string {
  let n = nickname;
  while (new TextEncoder().encode(n).length > 64) n = n.slice(0, -1);
  return n;
}

// Re-read for the fault record. Guarded, because the decode may be what threw.
function packetTypeOf(dataBase64: string): number | null {
  try {
    return decodePacket(base64ToBytes(dataBase64))?.type ?? null;
  } catch {
    return null;
  }
}

// ---- MeshService ----

export class MeshService {
  private readonly identity: Identity;
  // secp256k1 key pair for Nostr DMs, derived deterministically from the
  // Ed25519 signing key.
  private readonly nostrPrivKey: Uint8Array;
  private readonly nostrPubKeyHex: string;
  // A remote peer's Nostr pubkey hex to their peerID (bindNostrPubkey).
  private readonly nostrPubkeyToPeerID = new Map<string, string>();

  // Relay jitter and TTL adapt to how crowded the Bluetooth mesh is. See
  // LinkRegistry.degree for why that is peers rather than links, and
  // Bluetooth rather than every transport.
  private readonly floodRouter: FloodRouter;
  // A peer we hold a link to stays reachable between its announces.
  private readonly registry = new PeerRegistry((peerID) =>
    this.links.hasPeer(peerID),
  );
  private readonly announceManager = new AnnounceManager();
  private readonly router: MessageRouter;
  private nostrClient: NostrClient | null = null;
  // Location-scoped channels bridged over Nostr. Null until the Nostr client
  // exists; inert when location permission is unavailable.
  private geoChannels: GeohashChannelService | null = null;
  private privateChannels: PrivateChannelService | null = null;
  // Mesh bridge: stitches public #bluetooth chat across mesh islands over Nostr.
  // One for the life of the service, whatever the transport does: receiving a
  // bridged message over the radio needs no internet, and its loop caches must
  // outlive a relay-pool rebuild. buildNostrTransport hands it each new pool.
  private readonly bridgeService: BridgeService;
  // Broadcast a packet over every connected BLE link. Captured from the
  // constructor's broadcastFn so board posts reach the mesh like any broadcast.
  private broadcastPacket!: (packet: Packet) => void;
  // Outstanding mesh pings by nonce hex, awaiting a pong (RTT/hops probe).
  private readonly pendingPings = new Map<
    string,
    {
      peerID: string;
      sentAtMs: number;
      resolve: (result: MeshPingResult | null) => void;
      timer: ReturnType<typeof setTimeout>;
    }
  >();
  // Last time we answered a ping on a given ingress link, for anti-amplification
  // rate limiting keyed on the physical link (pings are unsigned, so the claimed
  // sender is untrusted).
  private readonly lastPongAtByLink = new Map<string, number>();
  // Group posts under an epoch newer than the key held, by group: a member
  // back from away can hear one through sync before the key update, and sync
  // never serves a packet twice. Replayed when that epoch's roster lands.
  private readonly postsAheadOfEpoch = new Map<
    string,
    { packet: Packet; ahead: number; fromRelay: boolean }[]
  >();
  // Last key-sync request per "group:admin fingerprint", held to
  // GROUP_KEY_SYNC_COOLDOWN_MS, and last answer per "group:requester
  // fingerprint". bitchat-ios limits only the asking side; an answer re-signs
  // a whole roster, so it is limited here too, to half the asking window: one
  // request reaching us by both mesh and Nostr is answered once, and an
  // honest re-ask a cooldown later, however its delivery jittered, is not
  // refused.
  private readonly keySyncAskedAt = new Map<string, number>();
  private readonly keySyncAnsweredAt = new Map<string, number>();
  // Nostr event ids seen via gateway carriers, to break rebroadcast loops and
  // drop duplicate ferries.
  private readonly seenCarrierEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  // Gateway loop prevention. publishedEventIDs: events we (as a gateway)
  // published to relays on a mesh peer's behalf; never rebroadcast their relay
  // echo. rebroadcastEventIDs: relay events we already ferried to the mesh;
  // ferry once.
  private readonly publishedEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  // Deposits accepted while the relays were down, waiting for a connection.
  // Without this a mesh-only peer that hands its message to a gateway during a
  // momentary outage loses it silently: the deposit is directed, so no other
  // peer ever saw it, and the sender has no way to know it went nowhere.
  private queuedUplinks: {
    depositor: string;
    geohash: string;
    event: NostrEvent;
  }[] = [];
  // Bumped each time the bag is dropped (dropQueuedUplinks).
  private uplinkConsent = 0;
  // Our own room posts owed a relay copy. Here rather than in the room
  // services, which a pool rebuild (a network change, a Tor toggle) replaces.
  private heldRelayPosts: {
    heldAtMs: number;
    publish: () => Promise<boolean>;
  }[] = [];
  // Group posts and key-sync requests owed a relay, apart from room posts so
  // one post to a large group cannot push those out. Keyed per member and
  // post or group. Insertion order is age order. States are held on disk
  // instead (holdGroupRelayCopy).
  private readonly heldGroupEnvelopes = new Map<
    string,
    { heldAtMs: number; publish: () => Promise<boolean> }
  >();
  // Gift wraps for group envelopes, made one at a time. One post or roster
  // change wraps once per member out of range, up to 63, and each wrap costs
  // several curve operations on the JS thread, so they take a turn each.
  private groupWrapTurn: Promise<unknown> = Promise.resolve();
  // NIP-09 retractions awaiting a relay's answer, by the event they retract.
  private readonly bridgedDeletesInFlight = new Set<string>();
  private readonly rebroadcastEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  // Sliding 60s window of downlink-rebroadcast timestamps, bounding BLE airtime.
  private downlinkSendTimes: number[] = [];
  private pendingDownlinks: { event: NostrEvent; geohash: string }[] = [];
  private downlinkTimer: ReturnType<typeof setTimeout> | null = null;
  // Per-depositor sliding 60s windows of uplink deposits, so one mesh peer
  // cannot make our gateway spam relays.
  private readonly uplinkDeposits = new SlidingWindowLimiter(
    UPLINK_EVENTS_PER_MINUTE_PER_DEPOSITOR,
    60_000,
  );
  // Pending relay copies of multi-hop DMs, by message id (scheduleDmFailover).
  private readonly dmFailovers = new Map<
    string,
    ReturnType<typeof setTimeout>
  >();
  private readonly carrierVerifications = new SlidingWindowLimiter(
    CARRIER_VERIFICATIONS_PER_MINUTE,
    60_000,
  );
  // Unsubscribe for the chat-store listener that re-syncs private Nostr channels.
  private chatUnsub: (() => void) | null = null;
  // Unsubscribe for the settings listener that re-announces on a gateway toggle.
  private gatewayUnsub: (() => void) | null = null;
  // Unsubscribe for the settings listener that toggles the bridge on/off.
  private bridgeUnsub: (() => void) | null = null;
  // Unsubscribe for the settings listener that re-proves ring grants when the
  // master switch flips.
  private ringUnsub: (() => void) | null = null;
  private internetUnsub: (() => void) | null = null;
  private relayPrefsUnsub: (() => void) | null = null;
  // Unsubscribe for the settings listener that tears live voice down when the
  // user switches it off mid-burst.
  private liveVoiceUnsub: (() => void) | null = null;
  private spamFilterUnsub: (() => void) | null = null;
  private backgroundPrefUnsub: (() => void) | null = null;
  // Unsubscribe for the contacts-store listener that binds a peer's durable
  // Nostr pubkey from the registry when a contact is created.
  private contactsUnsub: (() => void) | null = null;
  private blockedUnsub: (() => void) | null = null;
  // Null when the service is stopped.
  private outboxSweepTimer: ReturnType<typeof setInterval> | null = null;
  private lastOutboxRetryMs = 0;
  private outboxRetryTimer: ReturnType<typeof setTimeout> | null = null;
  // A sync request owed to a neighbor just met, by peer.
  private readonly initialSyncTimers = new Map<
    string,
    ReturnType<typeof setTimeout>
  >();

  // Every link this device holds, over every radio, and the one place that
  // writes bytes to one.
  private readonly links = new LinkRegistry({
    ble: (linkID, dataBase64, ttlMs) =>
      AirhopBLE.writeToLink(linkID, dataBase64, ttlMs),
    // A build with no WiFi module holds no WiFi links, so this is never
    // reached; it resolves rather than throwing so that stays true if one ever
    // is opened before the module is checked. Same for LAN.
    //
    // Both write to a socket stream with no radio queue to expire or report,
    // so the deadline is not passed on and the depth is always 0.
    wifi: (linkID, dataBase64) =>
      (
        NativeAirhopWiFi?.writeToWiFiLink(linkID, dataBase64) ??
        Promise.resolve()
      ).then(() => 0),
    lan: (linkID, dataBase64) =>
      (
        NativeAirhopLAN?.writeToLANLink(linkID, dataBase64) ?? Promise.resolve()
      ).then(() => 0),
  });
  // Bluetooth links whose disconnect was just handled, and when. See
  // LATE_FRAME_MS.
  private readonly bleClosedAt = new Map<string, number>();
  // In-progress Noise XX handshakes keyed by remote peerID.
  private readonly pendingHandshakes = new Map<string, PendingHandshake>();
  private readonly handshakeLimiter = new HandshakeRateLimiter();
  // Shared with the geohash channels.
  private readonly publicLimiter = new PublicMessageLimiter();
  // One filter for every public intake, so a sender's budget and a text's
  // copies count once across the mesh, the bridge and location channels.
  private readonly spamFilter = new SpamFilter();

  // Double Ratchet states keyed by peerID, each bound to the Noise session it
  // was seeded from and ignored under any other (see ratchetFor). The ratchet
  // is null until the peer proves Capability.doubleRatchet inside that
  // session: bitchat peers keep the plain NOISE_ENCRYPTED transport.
  private readonly drStates = new Map<string, BoundRatchet>();

  // Session renewal (see core/crypto/session-rekey.ts). When each session was
  // adopted, the session a rekey of ours completed but has not yet switched
  // to, and the sessions a newer one replaced, still decrypting for a minute.
  private readonly sessionBornAt = new WeakMap<NoiseSession, number>();
  private readonly pendingSwitches = new Map<string, PendingSwitch>();
  private readonly heldSessions = new Map<string, HeldSession[]>();
  private rekeyTimer: ReturnType<typeof setInterval> | null = null;
  // A first session we completed as initiator whose queue waits for the
  // peer's proof, so a long DM goes on the ratchet that proof seeds rather
  // than to the relays a round trip early. Released by the proof or, from a
  // peer that never sends one, by the timer (FIRST_PROOF_TIMEOUT_MS).
  private readonly awaitingProof = new Map<
    string,
    { session: NoiseSession; timer: ReturnType<typeof setTimeout> }
  >();

  // Sessions whose peer's 0x21 we accepted, and a peer's Nostr key that
  // arrived ahead of its proof. A key is applied only after the proof, which
  // may drop a contact's planted one; read first, a genuine key would be
  // dropped with it.
  private readonly provenSessions = new WeakSet<NoiseSession>();
  // Sessions our own Nostr key has gone out under (sendNostrKey).
  private readonly nostrKeySentUnder = new WeakSet<NoiseSession>();
  private readonly earlyNostrKeys = new Map<
    string,
    { session: NoiseSession; key: Uint8Array }
  >();
  // A 0x22 from a bitchat peer that outran its session's proof, held for the
  // same reason, and the sessions ours has gone out under.
  private readonly earlyRouteExchanges = new Map<
    string,
    { session: NoiseSession; body: Uint8Array }
  >();
  private readonly routeExchangeSentUnder = new WeakSet<NoiseSession>();
  // The npub each peer's proven session named this process (applyNostrKey).
  // Unlike the registry's, never one a card supplied, so it can vouch.
  private readonly npubNamedInSession = new Map<string, string>();
  // Callers of waitForDmProof, by peer, settled once a long DM can go to them.
  private readonly proofWaiters = new Map<string, Set<() => void>>();

  // Creator-signed group states owed to a member we could not reach yet live in
  // group-invite-outbox, keyed by peerID. A group invite travels inside a Noise
  // session, but you can pick a member from their announce alone, long before
  // any handshake has happened; without the queue the creator would see a
  // working group and the member never learn it existed. Persisted, so an app
  // restart keeps every invite and rotation a member has not collected yet.
  // Flushed when the session comes up.

  // Wire message ids received from a peer over the mesh that still owe a read
  // receipt, sent when the user opens that conversation. In memory, and
  // rebuilt from the unread rows at launch (oweReadReceiptsForUnread).
  private readonly pendingReadAcks = new ReadAckQueue(MAX_READ_ACKS_PER_CHAT);
  // Read receipts owed over Nostr, keyed by the sender's Nostr pubkey hex.
  // Flushed when the user opens that conversation.
  private readonly pendingNostrReadAcks = new ReadAckQueue(
    MAX_READ_ACKS_PER_CHAT,
  );
  // Receipts for messages already read that had no route to go by, keyed by
  // peer ID. See sendUnroutedReadReceipts.
  private readonly unroutedReadAcks = new ReadAckQueue(MAX_READ_ACKS_PER_CHAT);

  private readonly fragmentManager = new FragmentManager();

  // Store-and-forward courier. Holds sealed envelopes addressed to OTHER peers
  // and hands them on when we meet someone new, the mesh equivalent of
  // carrying a letter. Complements the outbox: the outbox retries when the
  // recipient comes back to us, the courier lets a third party carry it to them.
  private readonly courier = new CourierStore();
  // One-time prekeys: ours (published in a signed bundle, opened + consumed on
  // receipt) and peers' (assigned when we courier-seal to them). Forward secrecy
  // for asynchronous first contact.
  private readonly localPrekeys = new LocalPrekeyStore();
  private readonly peerPrekeys = new PeerPrekeyStore();
  // Keys for forward-secret internet DMs (core/nostr/dm-prekeys.ts): ours,
  // handed to each contact privately, and the ones contacts handed us.
  private readonly localDmPrekeys = new LocalDmPrekeyStore();
  private readonly peerDmPrekeys = new PeerDmPrekeyStore();
  // When each peer was last handed a batch over the internet, for the rate,
  // and whether it asked them to resend.
  private readonly dmPrekeysSentAt = new Map<
    string,
    { atMs: number; resend: boolean }
  >();
  // Bundles whose owner has proven no signing key yet, latest per owner, held
  // until their proof lands (onPrekeyBundle). Bundles are never synced, so one
  // dropped here may not come again.
  private readonly pendingPrekeyBundles = new Map<string, Packet>();

  // Gossip reconciliation. Peers periodically broadcast a compact GCS filter of
  // the packet IDs they've seen; anyone holding something absent from that
  // filter replays it. This is how a peer that was out of range catches up on
  // channel traffic it missed, instead of that history being lost forever.
  private readonly gossip = new GossipSync();

  // The sync requests we currently have outstanding, by peer. This is the only
  // thing that makes the freshness window below survivable: gossip sync exists
  // to replay old packets, so without a way to attribute a replay to a request
  // we actually made, "old" and "replayed by an attacker" are the same packet.
  private readonly requestSync = new RequestSyncManager();

  // File transfer pipeline: chunk encoding/reassembly and cache writing.
  // Initialized in the constructor so it can share broadcastFn / unicastFn.
  private readonly fileXfer!: FileTransferService;

  // Live push-to-talk. Both sides are built on first use rather than at
  // startup: a mesh that never carries a voice burst should never have opened
  // the microphone or the speaker, and a device without the native audio
  // module should not pay for machinery it cannot drive.
  private pttCapture: VoiceCaptureSession | null = null;
  // A release or cancel still flushing its encoder's tail. Bursts share one
  // native frame stream, so the next waits for it or takes those frames.
  private pttClosing: Promise<void> | null = null;
  private pttPlayer: VoicePlayer | null = null;
  private pttPlayback: NativeAudioPlayback | null = null;
  // Called when a burst starts or ends, so the UI can show who is talking.
  private onPttActivity: ((talkers: string[]) => void) | null = null;
  // Called about fifteen times a second while voice is moving, so the meter in
  // the recording bar and the one in the incoming banner show the actual voice
  // rather than a decorative animation.
  //
  // Both directions in one report because a listener needs both and they can
  // overlap: somebody can key up while another burst is still playing. Each is
  // 0 whenever that pipeline is not running, so a UI reading only one of them
  // never has to know about the other.
  private onPttLevel: ((level: VoiceLevel) => void) | null = null;
  private pttLevel: VoiceLevel = { outbound: 0, inbound: 0 };
  // The conversation the user is looking at right now, with the app in front of
  // them, or null. A burst is only played when it belongs to THIS channel. See
  // setLiveVoiceAudible.
  private audibleChannel: string | null = null;
  // Whether the user is recording a voice or video note. See setNoteRecording.
  private noteRecording = false;
  // Incoming bursts the user silenced by playing something else, kept quiet
  // until they end. See silenceLiveVoice.
  private readonly silencedBursts = new Set<string>();
  // Live video. The receiver runs whenever the mesh does (a device without the
  // native video module never builds one); a send session exists only while
  // this user is live, and holds the microphone while it does.
  private liveVideo: LiveVideoReceiver | null = null;
  private liveVideoSend: LiveVideoSendSession | null = null;
  // What the Bluetooth radio was last told by setLiveMediaActive. See
  // syncLiveMedia.
  private liveMediaActive = false;

  // Stored closure so a packet built here can be unicast without duplicating
  // the radio preference logic.
  private unicastFn!: (recipientPeerID: string, packet: Packet) => void;

  private subs: EventSubscription[] = [];
  private nickname = "";
  // Whether start() has run without a matching stop(). Guards the recovery
  // paths (see retryRadios) so a late event (a permission granted in Settings,
  // Bluetooth switched back on) can never bring the radios up behind a user
  // who deliberately went Away.
  private running = false;
  // As setAppForeground last reported it.
  private appForeground = true;
  // Owns the BLE radios: what they should be doing, what is stopping them, and
  // the retries in between. See radio-controller.ts.
  private readonly radio: RadioController;
  // The same job for the same-platform WiFi fast path. Separate from `radio`
  // because the two answer to different facts and different stakes: a blocked
  // BLE radio is a broken mesh and gets a red banner, a blocked WiFi Aware
  // attach is a slower attachment and gets a retry plus, at most, a neutral
  // note. See wifi-controller.ts.
  private readonly wifi = new WiFiController((state) =>
    useMeshStateStore.getState().setWifiFastPath(state),
  );

  // Owns the LAN transport: whether it should be publishing, who to dial out of
  // everyone mDNS found, and what the Mesh tab says about it.
  //
  // A fresh instance name per session, never the peer ID. See newInstanceName.
  private readonly lan = new LANController(
    newInstanceName,
    (state) => useMeshStateStore.getState().setLanState(state),
    (port) => {
      this.lanDirect.setListening(port !== null);
      if (port !== null) this.sendLanEndpointToAll();
    },
  );
  // Dials a session peer at the LAN address it handed over, where mDNS is
  // filtered (lan-direct-dial.ts).
  private readonly lanDirect = new LanDirectDial({
    selfPeerID: () => this.identity.peerID,
    isLinked: (peerID) => this.links.linkFor(peerID, "lan") !== undefined,
    linkCount: () => this.links.size("lan"),
    localSubnets,
    connect: (host, port, linkID) =>
      NativeAirhopLAN?.connectToAddress(host, port, linkID) ??
      Promise.reject(new Error()),
    close: (linkID) => {
      void NativeAirhopLAN?.closeLANLink(linkID).catch(() => {});
    },
  });
  // The endpoint each session was last told, so a repeated proof does not
  // send it again.
  private readonly lanEndpointSent = new WeakMap<NoiseSession, string>();
  private lanPrefUnsub: (() => void) | null = null;
  private wifiPrefUnsub: (() => void) | null = null;

  // Which devices the WiFi fast path is allowed to reach, iOS only.
  //
  // Apple's WiFi Aware has no unpaired mode, so a paired count of zero means the
  // transport has nobody to talk to and must not attach. Feeding the controller
  // from here rather than letting it ask keeps one reconciler driving both
  // platforms: on Android nothing ever calls setPairedCount, so the gate is
  // never armed.
  private readonly wifiPairing = new WiFiPairingWatcher((count) =>
    this.wifi.setPairedCount(count),
  );

  // Cumulative bytes received over every mesh link this session, for the
  // Storage & Data screen's Mesh traffic row. Resets when the app restarts.
  // The sent half is counted by the link registry, which owns every write.
  private bytesReceived = 0;

  getByteCounters(): { sent: number; received: number } {
    return { sent: this.links.bytesSent, received: this.bytesReceived };
  }

  // Frames that threw between decode and dispatch, as opposed to being refused.
  // Anything above zero is a bug in a decoder or a handler. The last fault keeps
  // only an error name and a packet type: a message can quote the bytes, and
  // the diagnostics report is shared.
  private ingressFaults = 0;
  private lastIngressFault: IngressFault | null = null;

  getIngressFaults(): { count: number; last: IngressFault | null } {
    return { count: this.ingressFaults, last: this.lastIngressFault };
  }

  // Live radio links, split by transport, for the Diagnostics screen.
  //
  // A link is a socket we hold, which is a different question from how many
  // peers we can reach: one link can carry a dozen relayed peers, and a peer we
  // announce to may be several hops away with no link of ours anywhere near it.
  // Reporting them separately is what makes "nobody is nearby" and "the radio is
  // not connecting" distinguishable in a bug report.
  getLinkCounts(): Record<TransportKind, number> {
    return Object.fromEntries(
      TRANSPORT_KINDS.map((kind) => [kind, this.links.size(kind)]),
    ) as Record<TransportKind, number>;
  }

  // Live video now, for the diagnostics report.
  getLiveVideoState(): {
    sending: LiveVideoSendSummary | null;
    receiving: number;
  } {
    return {
      sending: this.liveVideoSend?.summary() ?? null,
      receiving: this.liveVideo?.streamCount ?? 0,
    };
  }

  constructor(identity: Identity) {
    this.identity = identity;
    this.floodRouter = new FloodRouter(hexToBytes(identity.peerID), () =>
      this.links.degree(),
    );
    this.nostrPrivKey = deriveNostrPrivKey(identity.signingPrivKey);
    this.nostrPubKeyHex = getPublicKey(this.nostrPrivKey);
    this.radio = new RadioController(identity.peerID);

    const routerIdentity: RouterIdentity = {
      peerID: identity.peerID,
      signingPrivKey: identity.signingPrivKey,
      noiseStaticPrivKey: identity.noiseStaticPrivKey,
    };

    // Resolves to whether at least one link took the packet. Callers that do not
    // care (most of them) can ignore it; the fragment pacer cannot, because a
    // refused write it does not retry is a file the far side can never finish.
    const broadcastFn = async (packet: Packet): Promise<boolean> => {
      this.floodRouter.originate(packet);
      // Our own broadcasts are gossipable too: a peer who arrives later should
      // be able to catch up on messages we originated, not just relayed ones.
      this.gossip.track(packet);
      const raw = encodePacket(packet);
      // Every neighbor, every radio.
      if (raw.length <= MAX_BLE_FRAME) {
        return this.links.broadcast(bytesToBase64(raw));
      }
      const b64 = bytesToBase64(raw);
      const [wifi, lan, ble] = await Promise.all([
        this.links.broadcast(b64, { kind: "wifi" }),
        this.links.broadcast(b64, { kind: "lan" }),
        this.writeFragments(packet, raw),
      ]);
      return wifi || lan || ble;
    };
    this.broadcastPacket = broadcastFn;

    const unicastFn = async (
      recipientPeerID: string,
      packet: Packet,
    ): Promise<boolean> => {
      // Straight down the link we hold, preferring WiFi for its throughput on
      // large attachments. Two things differ by radio:
      //
      //   * Only the BLE send originates into the flood router. A WiFi link is
      //     point to point, so the packet is not entering the flood.
      //   * Only a refused WiFi write closes the link, through onLinkGone so
      //     the peer is demoted with it. A refused BLE write usually means a
      //     full queue on a healthy link.
      const link = this.links.linkFor(recipientPeerID);
      if (link !== undefined) {
        if (link.kind === "ble") this.floodRouter.originate(packet);
        const raw = encodePacket(packet);
        if (link.kind === "ble" && raw.length > MAX_BLE_FRAME) {
          return this.writeFragments(packet, raw, link.id);
        }
        return this.links
          .send(link.id, bytesToBase64(raw), writeTtlMs(packet.type))
          .then(
            () => true,
            () => {
              if (link.kind === "wifi") this.onLinkGone(link.id);
              return false;
            },
          );
      }
      // No direct link: flood the recipient-addressed, TTL-bounded packet over
      // the mesh so an intermediate node relays it to the recipient. This is
      // bitchat's multi-hop delivery for directed packets: the recipientID and
      // TTL are already on the packet, every node relays it (handleFrame), and
      // only the addressee's handler claims it. File transfers are excluded:
      // they are far too large to flood and stay a direct-link feature. No-op
      // when we have no neighbor to relay through.
      //
      // Any neighbor, on any transport, not Bluetooth alone: a phone may hold
      // LAN links and no Bluetooth at all, and past the LAN cap not everyone
      // is a direct neighbor, so a DM to someone a hop away still has a relay.
      if (
        this.links.size() > 0 &&
        packet.type !== PacketType.FILE_TRANSFER &&
        packet.type !== PacketType.FRAGMENT
      ) {
        return broadcastFn(packet);
      }
      // Nothing carried it. For a fragment this is the signal to hold on to it
      // and try again rather than counting it as gone.
      return false;
    };

    this.unicastFn = unicastFn;

    this.fileXfer = new FileTransferService(
      { peerID: identity.peerID, signingPrivKey: identity.signingPrivKey },
      broadcastFn,
      unicastFn,
      resolveDisplayName,
      (recipientPeerID, fileTlv) =>
        this.sealFileForPeer(recipientPeerID, fileTlv),
      // Whether this transfer has to be paced for the Bluetooth radio.
      //
      // A DM rides one link, so the answer is that link's transport. A channel
      // fragment goes down every link at once, so it is Bluetooth the moment we
      // hold one Bluetooth link. Unknown recipient answers Bluetooth: a
      // transfer paced slower than it needed to be is a nuisance, one paced
      // faster than the radio can take never completes.
      (recipientPeerID, isDM) => {
        if (!isDM) return this.links.size("ble") > 0;
        const link = this.links.linkFor(recipientPeerID);
        return link === undefined || link.kind === "ble";
      },
      // A DM rides only a link held to its recipient (it is never flooded), so
      // without one a refused fragment has nowhere to go.
      (recipientPeerID) => this.links.linkFor(recipientPeerID) !== undefined,
      () => this.links.degree(),
      // A file arrived in their thread, which may be the DM that lets them
      // learn our Nostr key (sendNostrKey).
      (senderPeerID, messageID) => {
        this.onDmPassed(senderPeerID);
        this.sendReceipt(senderPeerID, DmPayloadType.DELIVERED, messageID);
      },
      // The Bluetooth queues a fragment just joined: a DM's one link, or the
      // first link of each neighbor a channel file fans out to.
      (recipientPeerID, isDM) => {
        const ids = isDM
          ? [this.links.linkFor(recipientPeerID)].flatMap((l) =>
              l?.kind === "ble" ? [l.id] : [],
            )
          : this.links.fanoutLinks({ kind: "ble" });
        return ids.map((linkID) => ({
          linkID,
          depth: this.links.queueDepth(linkID),
        }));
      },
      () => this.links.fanoutLinks().length > 0,
    );

    this.router = new MessageRouter(
      routerIdentity,
      this.registry,
      broadcastFn,
      unicastFn,
      () => this.links.degree(),
    );

    this.bridgeService = this.createBridgeService();
  }

  // The identity this instance was built for. Lets a caller tell "the mesh
  // this app already has" from "a wipe re-onboarded as someone else".
  get peerID(): string {
    return this.identity.peerID;
  }

  // Start BLE advertising, scanning, and the periodic ANNOUNCE timer.
  start(nickname: string): void {
    this.nickname = nickname;
    this.running = true;
    // A stop inside the last 150 ms left a teardown scheduled. Coming back
    // online cancels it: the user tapping Away and then Online again must not
    // have their radios taken down a moment later by the previous decision.
    this.clearRadioStopGrace();

    // Hand the radios to the reconciler rather than firing scan and advertise
    // and discarding their errors. On a fresh install both race the permission
    // grant becoming effective in the Bluetooth stack, and swallowed failures
    // leave dead radios behind a UI that has no idea. The controller reads the
    // device first, publishes the one reason it cannot run, and retries with
    // backoff until it can.
    this.radio.start();

    // Periodic ANNOUNCE so nearby peers learn our identity.
    const sendFn = (packet: Packet): void => {
      // Every link, on every transport. A peer a hop or more away that hears
      // from us less often than REACHABLE_TTL_MS drops us (a neighbor holding
      // our link does not), and the repeat is also what makes the link
      // binding certain: the announce sent at link-up can be suppressed by a
      // relayed copy arriving first.
      //
      // So this is the one broadcast that goes on every link rather than once
      // per neighbor (see everyLink). Two links to one peer means two copies
      // and the deduplicator drops one.
      //
      // A refused write is NOT a disconnect. The link's queue may simply be
      // full, or the GATT server mid-setup, and the link is fine a moment
      // later. Teardown belongs to the disconnect event.
      void this.links.broadcast(bytesToBase64(encodePacket(packet)), {
        everyLink: true,
      });
    };
    this.announceManager.start(
      this.identity,
      nickname,
      sendFn,
      () => this.links.size(),
      // Advertise the gateway capability while the user has it enabled, so
      // offline peers can find us as an uplink, and the bridge capability while
      // we are actively bridging a rendezvous cell (online with a known cell), so
      // mesh-only peers can deposit through us. Read per-tick so a toggle rides
      // the next announce (announceNow below also pushes it out immediately).
      () => this.localCapabilities(),
      // The rendezvous cell we serve (ANNOUNCE TLV 0x06), only while bridging.
      () => this.bridgeService.advertisedBridgeGeohash(),
    );
    // Re-announce immediately whenever the gateway toggle flips, so nearby
    // peers learn the capability change without waiting a full cycle.
    this.gatewayUnsub?.();
    this.gatewayUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.gatewayEnabled === prev.gatewayEnabled) return;
      // Turning the gateway off drops whatever is parked for it. These are
      // other people's messages, accepted on the promise of putting them on
      // the internet, and a queue that outlived the toggle would publish them
      // minutes after the user withdrew consent. flushQueuedUplinks re-checks
      // the toggle, but only its value at flush time.
      if (!state.gatewayEnabled) {
        this.dropQueuedUplinks();
        this.dropPendingDownlinks();
      }
      this.announceManager.announceNow();
    });
    this.bridgeUnsub?.();
    // The bridge re-announces itself whenever its cell comes or goes, which is
    // what a toggle changes about the announce.
    this.bridgeUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.bridgeEnabled !== prev.bridgeEnabled) {
        this.bridgeService.setEnabled(state.bridgeEnabled);
      }
    });
    // The per-contact grant is watched in the contacts subscription below.
    this.ringUnsub?.();
    this.ringUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.ringAlertsEnabled !== prev.ringAlertsEnabled) {
        this.reproveRingGrants();
        // Off means silent now, not after the ring already sounding runs out
        // its window: the overlay and anything queued behind it go, and the
        // native loop is stopped directly in case no overlay owns it.
        if (!state.ringAlertsEnabled) {
          useIncomingRingStore.getState().clearAll();
          void stopRingAlert();
        }
      }
    });

    // The internet master switch, watched here rather than trusted to whoever
    // writes it, as gatewayEnabled and bridgeEnabled are above. Every writer
    // (the Network screen, the "reset settings" path, a panic wipe restoring
    // defaults) must move the transport, or the app reports one state and
    // behaves as the other. applyInternetEnabled is idempotent, so the Network
    // screen's own call and this subscription both firing is a no-op the
    // second time.
    this.internetUnsub?.();
    this.internetUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.internetEnabled !== prev.internetEnabled) {
        this.applyInternetEnabled(state.internetEnabled);
      }
    });

    // The relay preferences. The publish path re-reads them per event, a
    // subscription only as it opens, so without this the two drift: after adding
    // a relay you publish to it and never hear it. customRelays compares by
    // reference, which the store guarantees by never mutating it in place.
    this.relayPrefsUnsub?.();
    this.relayPrefsUnsub = useSettingsStore.subscribe((state, prev) => {
      if (
        state.customRelays === prev.customRelays &&
        state.geoRelayDiscovery === prev.geoRelayDiscovery
      ) {
        return;
      }
      this.geoChannels?.applyRelayChange();
      this.bridgeService.applyRelayChange();
    });

    // Turning live voice off has to take effect now, not at the end of whatever
    // is currently being said. The per-burst checks elsewhere stop the NEXT
    // burst in either direction; this stops the one in progress: the microphone
    // closes with a proper END so the far side hears a finish rather than a
    // timeout, and any incoming burst goes quiet immediately instead of
    // draining the jitter buffer first.
    //
    // Only the off edge does anything. Turning it back on needs no work: the
    // next hold opens a fresh burst and the next inbound START opens a fresh
    // session, so flipping the switch repeatedly settles wherever it lands.
    this.liveVoiceUnsub?.();
    this.liveVoiceUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.liveVoiceEnabled !== prev.liveVoiceEnabled) {
        if (!state.liveVoiceEnabled) this.closeVoice();
      }
      if (state.liveVideoEnabled !== prev.liveVideoEnabled) {
        if (!state.liveVideoEnabled) this.closeVideo();
      }
    });
    this.openVideo();

    // A public attachment is one message on its sender's text budget.
    this.fileXfer.hidesAsSpam = (sender, id, timestampMs) =>
      this.spamFilter.check(`mesh:${sender}`, id, "", timestampMs, false) !==
      "allowed";

    // Either way the switch flips, every sender starts from a full budget.
    this.spamFilter.enabled = useSettingsStore.getState().spamFilterEnabled;
    this.spamFilterUnsub?.();
    this.spamFilterUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.spamFilterEnabled === prev.spamFilterEnabled) return;
      this.spamFilter.enabled = state.spamFilterEnabled;
      this.spamFilter.reset();
    });

    // Periodic gossip filter, so peers can tell us what they're missing.
    //
    // Unicast per connected peer rather than broadcast. That is what lets the
    // receive path tell a solicited replay apart from a stranger replaying
    // recorded traffic: every request is registered against the peer it went
    // to, and only that peer's IS_RSR packets skip the freshness window.
    this.gossip.start(
      {
        peerID: this.identity.peerID,
        signingPrivKey: this.identity.signingPrivKey,
      },
      {
        sendToPeer: (peerID, packet) => {
          this.unicastFn(peerID, packet);
        },
        // Direct neighbors only. A peer reachable across three hops cannot
        // answer a link-local (ttl 0) request, so asking it wastes a write and
        // registers a pending request that can never be satisfied.
        getPeers: () => [...this.links.directPeers()],
        onRequest: (peerID) => {
          this.requestSync.registerRequest(peerID);
        },
        onTick: (now) => {
          this.requestSync.prune(now);
        },
      },
    );

    // Connect to Nostr relays and stand up the channel services that ride them,
    // unless the user turned internet connectivity off (pure Bluetooth mode).
    // Everything downstream is null-guarded, so leaving the transport unbuilt is
    // safe; the Internet fallback toggle builds it later via applyInternetEnabled.
    if (this.internetTransportAllowed()) {
      this.buildNostrTransport();
    }
    this.chatUnsub = useChatStore.subscribe((state, prev) => {
      if (state.channels !== prev.channels) {
        this.dropReadAcksOfClosedThreads(state.channels);
        useNostrKeysStore.getState().retainThreads(state.channels);
      }
      if (
        state.channels !== prev.channels ||
        state.channelReach !== prev.channelReach
      ) {
        this.privateChannels?.refresh();
        // Same trigger keeps geohash subscriptions in step: teleporting into a
        // cell subscribes it, and leaving one drops its subscription instead of
        // quietly receiving a cell the user left.
        void this.geoChannels?.refresh();
      }
    });

    // Rebuild the inbound routing map from durable contacts so a Nostr DM from
    // someone we know lands in their existing dm:<peerID> thread even before we
    // hear their ANNOUNCE this session. Presence is NOT seeded from contacts:
    // being a saved contact is not evidence of being nearby.
    this.hydrateContactNostrKeys();
    this.oweReadReceiptsForUnread();
    // A block from any screen drops their queued mail.
    //
    // forgetPeer drops the npub mapping with the session, and a block from a
    // room keeps the contact. Lifting the block gives the contact's npub back,
    // or their internet DMs and receipts would land in a stranger's thread.
    this.blockedUnsub = useBlockedStore.subscribe((state, prev) => {
      for (const alias of Object.keys(state.blockedAliases)) {
        if (prev.blockedAliases[alias] === undefined) this.dropQueuedFor(alias);
      }
      if (state.blockedPeerIDs === prev.blockedPeerIDs) return;
      for (const peerID of state.blockedPeerIDs) {
        if (!prev.blockedPeerIDs.includes(peerID)) this.dropQueuedFor(peerID);
      }
      for (const peerID of prev.blockedPeerIDs) {
        if (state.blockedPeerIDs.includes(peerID)) continue;
        const npub = useContactsStore
          .getState()
          .getContact(peerID)?.nostrPubkeyHex;
        // As launch binds a contact's key: theirs, whoever claimed it since.
        if (npub !== undefined && npub.length > 0) {
          this.nostrPubkeyToPeerID.set(npub, peerID);
        }
      }
    });
    // When a contact is created (typically the moment you first DM a nearby
    // peer), bind their npub from the registry if their session already
    // delivered it. That may have happened before the contact existed, and
    // without this the npub is never persisted and they leave range
    // unreachable over Nostr.
    this.contactsUnsub = useContactsStore.subscribe((state, prev) => {
      if (state.contacts === prev.contacts) return;
      for (const peerID of Object.keys(state.contacts)) {
        const c = state.contacts[peerID];
        if (c.nostrPubkeyHex === undefined || c.nostrPubkeyHex.length === 0) {
          // Only beside a signing key a session or the contact vouches for.
          // A key from a session (0x54) always is; one a link card put in the
          // registry is only while that card's signing key stands. Read past
          // the reachability window: a contact is often saved by replying after
          // the peer walked off, and the key their session sent still holds.
          const nostrPubkey = this.registry.nostrPubkeyFor(peerID);
          const pinned = this.registry.pinnedSigningKey(peerID);
          const vouched = this.vouchedSigningKey(peerID);
          if (
            nostrPubkey !== undefined &&
            pinned !== undefined &&
            vouched !== undefined &&
            equalBytes(vouched, pinned)
          ) {
            useContactsStore.getState().setNostrPubkey(peerID, nostrPubkey);
          }
        } else {
          this.bindNostrPubkey(c.nostrPubkeyHex, peerID, false);
        }
        // Saved during a proven session: they may have our key now, not only
        // at the next proof or DM. Once per session, like any other send.
        if (prev.contacts[peerID] === undefined) {
          this.sendNostrKey(peerID, false);
        }
        // The same race, for the mesh keys a safety code is built from. A
        // peer that proved itself before the contact existed would otherwise
        // hold its proof only in the registry, which does not survive the
        // process, and the contact would sit keyless until the next handshake.
        //
        // signingKeyAuthenticated is the load-bearing part: an announce carries
        // a signing key too, trusted on first use and forgeable by anyone who
        // read the Noise key off the air. Only a 0x21 proof reaches storage.
        if (c.signingPubKeyHex.length === 0) {
          const proven = this.registry.provenSigningKey(peerID);
          const noiseKey = this.registry.noiseKeyFor(peerID);
          if (proven !== undefined && noiseKey !== undefined) {
            useContactsStore
              .getState()
              .setProvenKeys(peerID, bytesToHex(noiseKey), bytesToHex(proven));
          }
        }
        // And for which app they run (peerRunsAirhop).
        if (c.provenAirhop === undefined) {
          const capabilities = this.registry.provenCapabilities(peerID);
          if (capabilities !== undefined) {
            useContactsStore
              .getState()
              .setProvenAirhop(
                peerID,
                (capabilities & Capability.doubleRatchet) !== 0,
              );
          }
        }
      }
      // A grant flipped, or a contact holding one was removed.
      this.reproveRingGrants();
    });
    // No event says a relay refused a DM or that a peer left Bluetooth range,
    // so without this timer both would wait for an unrelated foreground.
    this.outboxSweepTimer = setInterval(() => {
      this.expireQueuedMail();
      evictExpiredOwedGroupStates();
      this.retryDueOverRelays();
      // The connect edge fires on the first relay up, which may be a location
      // relay with no DM relay yet, or come before a rebuilt location service
      // has its cell again. These retry until their relay answers.
      this.sendUnroutedReadReceiptsOverNostr();
      this.flushHeldRelayPosts();
      this.flushQueuedUplinks();
      this.bridgeService.flushQueuedUplinks();
      this.retryBridgedDeletes();
      this.refreshCourierDropsIfDayChanged();
      // The only reaper that runs without a new handshake to store, which a
      // pair stranded by a lost msg3 never has.
      this.reapExpiredHandshakes(Date.now());
      this.localDmPrekeys.sweep();
    }, OUTBOX_SWEEP_INTERVAL_MS);
    // Sessions otherwise last as long as the process. bitchat-ios polls its own
    // on the same minute.
    this.rekeyTimer = setInterval(() => {
      this.rekeyAgedSessions(Date.now());
    }, REKEY_CHECK_INTERVAL_MS);

    // Subscribe to gift-wrap events addressed to our Nostr pubkey, and to
    // courier mail parked for us on relays.
    this.subscribeNostrInbox();
    this.subscribeCourierDrops();
    // And re-attach the nutzap watcher to the client just built. Coming back
    // from Away builds a fresh transport, and a watcher left on the destroyed
    // one silently stops redeeming incoming payments for the session.
    rebindNutzapWatcher();

    // Native event listeners, each through the module that raises it, or iOS
    // never sends them (see native-events.ts). Removed in stop(), which lets
    // iOS stop sending too.
    const bleEvents = nativeEvents(AirhopBLE);
    const wifiEvents = nativeEvents(NativeAirhopWiFi);
    const lanEvents = nativeEvents(NativeAirhopLAN);
    this.subs = [
      bleEvents.addListener(
        "AirhopBLE.linkConnected",
        ({ linkID }: { linkID: string; role: string; rssi: number }) => {
          this.bleClosedAt.delete(linkID);
          this.links.open("ble", linkID);
          // Immediately send our ANNOUNCE to the newly connected peer,
          // throttling how often a NEW one is minted, as bitchat-ios does
          // (0.15 s, gating even forced announces). The packet ID covers the
          // timestamp, so every freshly minted announce is a distinct packet
          // every relay floods at TTL 7, and a room of phones meeting at once
          // would saturate the air.
          //
          // The packet is still sent on the new link every time, so a new
          // neighbor always learns us immediately; only the re-origination is
          // throttled. Inside the window the SAME bytes go out, so every relay's
          // deduplicator suppresses the flood instead of amplifying it.
          this.links
            .send(
              linkID,
              bytesToBase64(encodePacket(this.currentAnnouncePacket())),
            )
            .catch(() => {});
          // Publish our prekey bundle to the new peer so they can seal
          // forward-secret courier mail to us while we are offline.
          //
          // To the NEW LINK only, and reusing the current bundle packet rather
          // than minting a fresh one. A full-mesh broadcast of a freshly
          // timestamped packet on every link-up is quadratic in a crowded room
          // and, because each copy carries a distinct packet ID, no deduplicator
          // can suppress it: every emission flood-fills the mesh at TTL 7. With
          // twelve phones meeting at once that is 90% of all airtime before
          // anyone has said a word. The bundle still reaches the wider mesh,
          // because the new peer relays it (gossip sync never carries one);
          // what stops is re-originating it N times per peer.
          const bundle = this.currentPrekeyBundlePacket();
          if (bundle !== null) {
            this.links
              .send(linkID, bytesToBase64(encodePacket(bundle)))
              .catch(() => {});
          }
        },
      ),

      bleEvents.addListener(
        "AirhopBLE.linkDisconnected",
        ({ linkID }: { linkID: string }) => {
          const now = Date.now();
          for (const [id, at] of this.bleClosedAt) {
            if (now - at > LATE_FRAME_MS) this.bleClosedAt.delete(id);
          }
          this.bleClosedAt.set(linkID, now);
          this.onLinkGone(linkID);
        },
      ),

      bleEvents.addListener(
        "AirhopBLE.packetReceived",
        ({ linkID, dataBase64 }: { linkID: string; dataBase64: string }) => {
          // A frame proves the link is up. Its connect event can go unheard:
          // one raised while the mesh was stopped had no listener, and stop()
          // forgets every Bluetooth link for the same reason. Idempotent for a
          // link already held.
          //
          // Except a frame that lost the race with its own disconnect (see
          // LATE_FRAME_MS). Its bytes are still handled, but reopening the link
          // would bind the departed peer to it and show them as direct, with
          // sends to them going down a dead link.
          const closedAt = this.bleClosedAt.get(linkID);
          if (closedAt === undefined || Date.now() - closedAt > LATE_FRAME_MS) {
            this.links.open("ble", linkID);
          }
          this.handleRaw(linkID, dataBase64);
        },
      ),

      // OS Bluetooth toggle. Handed straight to the reconciler, which owns both
      // the banner text and the decision about what to do next. Restarting the
      // radios from here loops on iOS: a restart builds a new CBManager, which
      // reports its state right back into this handler.
      bleEvents.addListener(
        "AirhopBLE.adapterStateChanged",
        ({ enabled }: { enabled: boolean }) => {
          this.radio.onAdapterChanged(enabled);
        },
      ),

      // Signal strength for the Mesh tab. Native emits this per link, so it has
      // to be mapped back to a peerID, which is only known once that peer's
      // ANNOUNCE has arrived, hence the silent drop for unmapped links.
      bleEvents.addListener(
        "AirhopBLE.rssiUpdated",
        ({ linkID, rssi }: { linkID: string; rssi: number }) => {
          const peerID = this.links.peerOf(linkID);
          if (peerID === undefined) return;
          usePeerStore.getState().updateRssi(peerID, rssi);
        },
      ),
    ];

    // Android only. iOS's supportedEvents does not list them, and
    // RCTEventEmitter's addListener raises a red box in a debug build for an
    // event the module does not declare.
    if (Platform.OS === "android") {
      this.subs.push(
        // Battery moved enough to possibly change how hard the radios should
        // run. Deliberately infrequent: native filters out the per-percent
        // noise before it reaches the bridge.
        bleEvents.addListener("AirhopBLE.powerStateChanged", () => {
          this.radio.onPowerStateChanged();
        }),

        // The platform refused a scan, or advertising, after accepting the
        // request. Handed to the reconciler, which owns both the belief and
        // the retry that corrects it.
        bleEvents.addListener(
          "AirhopBLE.scanFailed",
          ({ errorCode }: { errorCode: number }) => {
            this.radio.onScanFailed(errorCode);
          },
        ),
        bleEvents.addListener(
          "AirhopBLE.advertiseFailed",
          ({ errorCode }: { errorCode: number }) => {
            this.radio.onAdvertiseFailed(errorCode);
          },
        ),
      );
    }

    this.subs.push(
      // The fast path became unusable, or usable again.
      //
      // Android reports both edges, off the framework's WiFi Aware state
      // broadcast, so turning WiFi back on recovers immediately. iOS reports
      // only the falling edge, and the controller's retry ladder recovers it.
      wifiEvents.addListener(
        "AirhopWiFi.availabilityChanged",
        ({
          available,
          reason,
        }: {
          available: boolean;
          reason?: WiFiDropReason;
        }) => {
          this.wifi.onAvailabilityChanged(available, reason);
          if (!available) {
            // The sockets are gone with the radio. Forget them here rather than
            // discovering it one failed write at a time: the native disconnect
            // events cover an orderly close, not a radio pulled out from under
            // the transport.
            this.closeLinksOf("wifi");
          }
        },
      ),
      wifiEvents.addListener(
        "AirhopWiFi.linkConnected",
        ({ linkID }: { linkID: string }) => {
          this.links.open("wifi", linkID);
          // Immediately announce ourselves over the new WiFi link.
          //
          // A FRESH packet, deliberately, unlike the BLE link-up beside it which
          // reuses the held greeting. The two links reach the same peer, and the
          // deduplicator keys on the packet ID, so sending the same bytes down
          // both means whichever arrives second is dropped, and it is that
          // second announce that tells onAnnounce which link to map the peer to.
          // Reusing the held packet would leave the peer unbound to its WiFi
          // link, and attachments would fall back to fragmenting over BLE.
          //
          // Capabilities and the bridge cell are passed for the reason described
          // in currentAnnouncePacket: omitting them is a withdrawal, not a
          // smaller packet.
          const pkt = this.announceManager.buildPacket(
            this.identity,
            this.nickname,
            this.localCapabilities(),
            this.bridgeService.advertisedBridgeGeohash(),
          );
          this.links
            .send(linkID, bytesToBase64(encodePacket(pkt)))
            .catch(() => {});
        },
      ),
      wifiEvents.addListener(
        "AirhopWiFi.linkDisconnected",
        ({ linkID }: { linkID: string }) => {
          this.onLinkGone(linkID);
        },
      ),
      wifiEvents.addListener(
        "AirhopWiFi.packetReceived",
        ({ linkID, dataBase64 }: { linkID: string; dataBase64: string }) => {
          this.handleRaw(linkID, dataBase64);
        },
      ),
    );

    this.subs.push(
      lanEvents.addListener(
        "AirhopLAN.availabilityChanged",
        ({ available }: { available: boolean }) => {
          this.lan.onAvailabilityChanged(available);
          if (!available) {
            // The sockets went with the network. Forget them here rather than
            // finding out one failed write at a time: the disconnect events
            // cover an orderly close, not an interface disappearing.
            this.closeLinksOf("lan");
            this.lan.setLinkCount(0);
          }
        },
      ),
      lanEvents.addListener(
        "AirhopLAN.peerDiscovered",
        ({ serviceName }: { serviceName: string }) => {
          this.lan.onPeerDiscovered(serviceName);
        },
      ),
      lanEvents.addListener(
        "AirhopLAN.peerLost",
        ({ serviceName }: { serviceName: string }) => {
          this.lan.onPeerLost(serviceName);
        },
      ),
      lanEvents.addListener(
        "AirhopLAN.linkConnected",
        ({ linkID }: { linkID: string }) => {
          // A link dialed at a peer's address joins the registry, and so can be
          // written to, only once the peer has announced on it (onAnnounce).
          // One whose dial was abandoned (the transport stopped meanwhile) is
          // closed unwritten.
          const held = this.lanDirect.onConnected(linkID);
          if (held === "hold") return;
          // Not capped here: the dialer holds MAX_LAN_LINKS, and native caps
          // what one phone accepts at twice that. A cap on this side too
          // would leave a phone that arrives at a full room with no link at
          // all, since no phone ever drops a link to make room.
          if (held === "close") {
            void NativeAirhopLAN?.closeLANLink(linkID).catch(() => {});
            return;
          }
          this.links.open("lan", linkID);
          this.lan.setLinkCount(this.links.size("lan"));
          this.greetLanLink(linkID);
        },
      ),
      lanEvents.addListener(
        "AirhopLAN.linkDisconnected",
        ({ linkID }: { linkID: string }) => {
          this.lanDirect.linkGone(linkID);
          this.onLinkGone(linkID);
          this.lan.setLinkCount(this.links.size("lan"));
        },
      ),
      lanEvents.addListener(
        "AirhopLAN.packetReceived",
        ({ linkID, dataBase64 }: { linkID: string; dataBase64: string }) => {
          this.handleRaw(linkID, dataBase64);
        },
      ),
    );

    // Start WiFi Aware (Android only) through its reconciler, for the same
    // reasons the radios go through theirs: one attempt with its error
    // discarded cannot survive WiFi being off at launch, a permission landing a
    // moment late, or the adapter being toggled. See wifi-controller.ts.
    //
    // After the listeners, not before, so an availability report that lands
    // while the attach is in flight is heard rather than dropped into a gap.
    //
    // Pairing starts before the transport: the controller will not attach
    // until it has a paired count on a platform that gates on one, and this is
    // what delivers the first.
    this.wifiPairing.start();
    this.applyLocalTransportPrefs();
    this.wifi.start();
    this.wifiPrefUnsub?.();
    this.wifiPrefUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.wifiAwareEnabled === prev.wifiAwareEnabled) return;
      this.applyLocalTransportPrefs();
    });

    // The LAN transport runs only when the user has asked for it, so its
    // switch is read here and watched below. Unlike the radios, a mesh that is
    // running is not on its own a reason to publish anything.
    this.lan.start();
    this.lanPrefUnsub?.();
    this.lanPrefUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.lanTransportEnabled === prev.lanTransportEnabled) return;
      this.applyLocalTransportPrefs();
    });

    // The radio controller reads the background preference during reconcile, so
    // the switch has to ask for one. Without this the foreground service would
    // keep running until something else happened to trigger a pass, which on a
    // phone left alone can be a long time.
    this.backgroundPrefUnsub?.();
    this.backgroundPrefUnsub = useSettingsStore.subscribe((state, prev) => {
      if (state.backgroundMeshEnabled === prev.backgroundMeshEnabled) return;
      this.radio.refresh();
      this.applyLocalTransportPrefs();
    });
  }

  // Wi-Fi Aware and LAN follow their switches and, with background running off,
  // the screen: the radio controller's rule for Bluetooth.
  private applyLocalTransportPrefs(): void {
    const settings = useSettingsStore.getState();
    const allowed = this.appForeground || settings.backgroundMeshEnabled;
    this.wifi.setEnabled(settings.wifiAwareEnabled);
    this.wifi.setOffScreen(!allowed);
    this.lan.setEnabled(settings.lanTransportEnabled && allowed);
  }

  // Peers whose packets we have rejected as stale since the last one we
  // accepted. Its size is the signal, not its contents.
  private readonly staleFromPeers = new Set<string>();

  // Announces under our peer ID stamped earlier may be a previous run's echoes.
  private readonly startedAtMs = Date.now();
  private identityElsewhereTimer: ReturnType<typeof setTimeout> | null = null;

  // An announce under our peer ID, signed with our key, that this run never
  // sent: the signature proves it is this identity running on another phone,
  // as after "Keep using this phone" once the new one had committed.
  private noteOwnAnnounce(packet: Packet): void {
    if (packet.timestamp < this.startedAtMs) return;
    if (this.announceManager.sentHere(packet.timestamp)) return;
    if (!verifyPacket(packet, this.identity.signingPubKey)) return;
    useMeshStateStore.getState().setIdentityElsewhere(true);
    if (this.identityElsewhereTimer !== null) {
      clearTimeout(this.identityElsewhereTimer);
    }
    this.identityElsewhereTimer = setTimeout(() => {
      this.identityElsewhereTimer = null;
      useMeshStateStore.getState().setIdentityElsewhere(false);
    }, IDENTITY_ELSEWHERE_QUIET_MS);
  }

  // Whether our own clock is the thing out of step, reported to the Mesh tab.
  //
  // The freshness window has one failure mode that is invisible from inside the
  // app: if our clock is wrong we reject everything we hear and everyone
  // rejects everything we send. Radio healthy, links up, room empty, which
  // reads as "nobody is here".
  //
  // The inference stays conservative. One peer sending stale packets is that
  // peer replaying or that peer's clock, and blaming ourselves would be wrong.
  // Several different peers disagreeing at once points at what they have in
  // common. Any accepted packet clears it, so a burst of stale traffic cannot
  // leave the banner stuck on.
  private noteStale(fromPeerID: string | undefined): void {
    if (fromPeerID === undefined) return;
    this.staleFromPeers.add(fromPeerID);
    if (this.staleFromPeers.size >= CLOCK_SKEW_PEER_THRESHOLD) {
      useMeshStateStore.getState().setClockSkewed(true);
    }
  }

  private noteFresh(): void {
    if (this.staleFromPeers.size === 0) return;
    this.staleFromPeers.clear();
    if (useMeshStateStore.getState().clockSkewed) {
      useMeshStateStore.getState().setClockSkewed(false);
    }
  }

  // The replay bound, applied at ingress so a stale packet is neither relayed
  // nor acted on. Relaying one costs everyone downstream airtime and re-seeds
  // an attacker's recording into a mesh that had already forgotten it.
  //
  // IS_RSR is judged on its own, fresh or not, as bitchat-ios does: a sync
  // reply stays on the link it was asked on (ttl 0), comes from the peer on the
  // far end of that link while our request to it is open, and is a type we
  // asked for within the age we would serve it for. The flag alone is a claim
  // anyone can make. Everything else is held to the window, ttl 0 or not.
  private isFreshOrSolicited(packet: Packet, linkID: string): boolean {
    const now = Date.now();
    // Sync replays history, so a reply may be old but never dated ahead of the
    // skew: it would sort after every real message and stay there.
    if (packet.timestamp > now + PACKET_MAX_SKEW_MS) {
      this.noteStale(this.links.peerOf(linkID));
      return false;
    }
    if (packet.isRSR === true) {
      // The link's bound peer, not the plaintext senderID: a reply to our
      // question can only come from whoever we asked it of.
      const linkPeer = this.links.peerOf(linkID);
      return (
        packet.ttl === 0 &&
        linkPeer !== undefined &&
        isSyncReplyInWindow(packet, now) &&
        this.requestSync.isValidResponse(linkPeer, true, now)
      );
    }
    if (now - packet.timestamp <= PACKET_MAX_SKEW_MS) {
      this.noteFresh();
      return true;
    }
    this.noteStale(this.links.peerOf(linkID));
    return false;
  }

  // A late fragment of a transfer already under way. bitchat-ios and
  // bitchat-android stamp every fragment with the time of the packet inside,
  // so a transfer that outlasts the window (a large file at their pacing, a
  // retransmit, a relay, a sender clock running slow) would lose every fragment
  // after that point. A stream whose first fragment passed the ingress checks
  // is live traffic, not a replay. An unknown stream still has to pass them, so
  // nothing old starts an assembly or gets relayed, and onReassembled still
  // dates the packet inside against the transfer's start.
  //
  // Checked before isFreshOrSolicited so these fragments do not count toward
  // the clock-skew warning.
  private continuesTransfer(packet: Packet): boolean {
    if (packet.type !== PacketType.FRAGMENT) return false;
    if (packet.timestamp > Date.now() + PACKET_MAX_SKEW_MS) return false;
    return this.fragmentManager.continues(packet.senderID, packet.payload);
  }

  // Relay one packet onward, following a source route when the sender planned
  // one through us and flooding when they did not.
  //
  // Nothing is written back to the peer the packet came from, on any of its
  // links: it does not need it, and doing so is how a two-node mesh spins.
  //
  // Returns nothing; a refused write is not a dead link (the stack says the
  // same thing when its queue is simply full), so teardown stays with the
  // disconnect event.
  private relayPacket(relay: Packet, ingressLinkID: string): void {
    // Someone upstream computed a path that names us. Honor it: one unicast
    // write instead of a write to every neighbor. We never plan routes
    // ourselves (see core/mesh/routing/source-route.ts for why), but a bitchat
    // peer that has is owed the hop it asked for.
    const nextHop = nextHopFor(relay, this.identity.peerID);
    if (nextHop !== null) {
      // Skipping the ingress link continues the search rather than ending it:
      // a peer held on both radios is still reachable on the other one when the
      // packet arrived over the first.
      for (const link of this.links.linksFor(nextHop)) {
        if (link.id === ingressLinkID) continue;
        void this.sendPacketOnLink(link.id, relay);
        return;
      }
      // Next hop is not reachable from here. Fall through to flooding rather
      // than dropping: a routed unicast rides one path and loses the packet
      // where a flood would heal around the break. This is the fallback both
      // other implementations specify.
    }

    const raw = encodePacket(relay);
    if (raw.length <= MAX_BLE_FRAME && isLiveMedia(relay.type)) {
      // Live media goes once per neighbor, on its fastest link, as it leaves
      // its origin. Every other type keeps one copy per transport, a
      // redundancy chat can afford and a stream cannot: a stream started at
      // Wi-Fi's budget would be copied onto every Bluetooth link at many times
      // what Bluetooth carries. A Bluetooth neighbor whose queue is already
      // crowded is passed by (CROWDED_BLE_QUEUE), so its chat still gets out.
      void this.links.broadcastFastest(bytesToBase64(raw), {
        ttlMs: LIVE_WRITE_TTL_MS,
        exclude: ingressLinkID,
      });
      return;
    }
    // A fragment is never cut again, whatever its size: bitchat-ios drops
    // a fragment of a fragment, and a peer whose link negotiated a larger MTU
    // sends fragments over 512 bytes. It goes whole down every link, as
    // bitchat-ios sends it; a link too small for it refuses or truncates the
    // write, and the far side's decoder drops what arrives short.
    if (raw.length <= MAX_BLE_FRAME || relay.type === PacketType.FRAGMENT) {
      this.links.relay(bytesToBase64(raw), ingressLinkID);
      return;
    }
    // Arrived whole over Wi-Fi or LAN and too long for a Bluetooth frame: whole
    // onward where it fits, cut up where it does not, or every Bluetooth
    // neighbor refuses it and the mesh splits along the radio boundary.
    const b64 = bytesToBase64(raw);
    void this.links.broadcast(b64, { kind: "wifi", exclude: ingressLinkID });
    void this.links.broadcast(b64, { kind: "lan", exclude: ingressLinkID });
    void this.writeFragments(relay, raw, undefined, ingressLinkID);
  }

  // One packet down one link, cut into fragments when it would overflow a
  // Bluetooth frame. Resolves true only when the whole packet went: every
  // fragment written, or the single write accepted. A link we no longer hold
  // resolves false, since nothing was handed to anybody.
  private sendPacketOnLink(linkID: string, packet: Packet): Promise<boolean> {
    const kind = this.links.kindOf(linkID);
    if (kind === undefined) return Promise.resolve(false);
    const raw = encodePacket(packet);
    if (
      kind === "ble" &&
      raw.length > MAX_BLE_FRAME &&
      packet.type !== PacketType.FRAGMENT
    ) {
      return this.writeFragments(packet, raw, linkID);
    }
    return this.links
      .send(linkID, bytesToBase64(raw), writeTtlMs(packet.type))
      .then(
        () => true,
        () => false,
      );
  }

  // A link closed on any transport. A peer whose last link this was is no
  // longer a direct neighbor, whichever radio carried it, and everything
  // scoped to the link session goes with it. A peer we still hold another
  // link to has not left.
  private onLinkGone(linkID: string): void {
    // Pongs are limited per link, so the entry goes with it; otherwise one
    // stays for every link ever pinged over.
    this.lastPongAtByLink.delete(linkID);
    const peerID = this.links.close(linkID);
    // After the close, so a room file asks about the links left without it.
    this.fileXfer.onLinkGone(linkID);
    if (peerID === undefined) return;
    this.registry.markIndirect(peerID);
    usePeerStore.getState().setDirect(peerID, false);
    // Sync state is per link session: a device reconnecting under this ID must
    // not inherit the old freshness exemption or be throttled by a budget the
    // old traffic spent.
    this.requestSync.forget(peerID);
    this.gossip.forgetPeer(peerID);
    // The proof budget is per session too, and a peer away long enough to
    // restart comes back with a fresh one.
    this.forgetPeerStateSends(peerID);
  }

  // A packet longer than one Bluetooth frame, written as fragments: the radio
  // truncates or refuses a longer write, so it would never arrive. bitchat's BLE
  // service splits every packet the same way. To one link, or to every
  // Bluetooth neighbor when none is given, less `excludeLinkID`. Spaced as file
  // fragments are, since they share the radio's write queue. Wi-Fi and LAN
  // carry the packet whole.
  //
  // Fragments name the packet's author, not us, as bitchat's do: the far side
  // keys the assembly and its progress card by that sender, and a relayed or
  // replayed packet is still somebody else's.
  //
  // To one link, the first refused write ends it: the stream can no longer
  // complete, so the rest would be airtime for nothing.
  private async writeFragments(
    packet: Packet,
    raw: Uint8Array,
    linkID?: string,
    excludeLinkID?: string,
  ): Promise<boolean> {
    if (linkID !== undefined && this.links.kindOf(linkID) === undefined) {
      return false;
    }
    // The same fanout the broadcast below makes, so a relay whose only other
    // Bluetooth link is the ingress peer's second one paces nothing.
    const anyBluetooth = (): boolean =>
      this.links.fanoutLinks({ kind: "ble", exclude: excludeLinkID }).length >
      0;
    if (linkID === undefined && !anyBluetooth()) return false;
    let delivered = true;
    const fragments = fragmentPacket(
      packet,
      { peerID: bytesToHex(packet.senderID) },
      raw,
    );
    for (let i = 0; i < fragments.length; i++) {
      if (i > 0) {
        await new Promise((resolve) =>
          setTimeout(resolve, FRAGMENT_SPACING_MS),
        );
      }
      this.floodRouter.originate(fragments[i]);
      const b64 = bytesToBase64(encodePacket(fragments[i]));
      if (linkID === undefined) {
        // Every Bluetooth link gone mid-stream, as on a stop: nobody is left
        // to finish it.
        if (!anyBluetooth()) return false;
        const sent = await this.links.broadcast(b64, {
          kind: "ble",
          exclude: excludeLinkID,
        });
        delivered &&= sent;
        continue;
      }
      // Re-checked per fragment: the registry resolves a write to a link that
      // closed mid-stream, which would count a stream cut short as sent.
      if (this.links.kindOf(linkID) === undefined) return false;
      const sent = await this.links.send(linkID, b64).then(
        () => true,
        () => false,
      );
      if (!sent) return false;
    }
    return delivered;
  }

  // Every link on one transport, when the OS withdraws the radio or the
  // network and the per-link disconnect events stop arriving.
  private closeLinksOf(kind: TransportKind): void {
    for (const linkID of this.links.linkIDs(kind)) this.onLinkGone(linkID);
  }

  // The trust boundary: bytes from anyone in radio range, before any signature
  // check. A throw escaping this listener reaches the global handler, which in
  // a release build swaps the whole app for the error screen, so it costs only
  // this frame instead. It wraps dispatch as well as decode because most
  // handlers have no catch of their own; decoder-fuzz.test.ts covers decoders.
  //
  // Logged in development only, since in release anyone in range could fill
  // the log.
  private handleRaw(linkID: string, dataBase64: string): void {
    try {
      this.handleFrame(linkID, dataBase64);
    } catch (error) {
      this.ingressFaults += 1;
      this.lastIngressFault = {
        error: error instanceof Error ? error.name : typeof error,
        packetType: packetTypeOf(dataBase64),
      };
      if (__DEV__) console.error("Airhop.Ingress", error);
    }
  }

  private handleFrame(linkID: string, dataBase64: string): void {
    let bytes: Uint8Array;
    try {
      bytes = base64ToBytes(dataBase64);
    } catch {
      return;
    }
    this.bytesReceived += bytes.length;

    const packet = decodePacket(bytes);
    if (!packet) return;

    if (
      !this.continuesTransfer(packet) &&
      !this.isFreshOrSolicited(packet, linkID)
    ) {
      return;
    }

    // FRAGMENT packets are flood-routed (so multi-hop file transfers work),
    // then fed into the assembler. When all fragments arrive the reassembled
    // inner packet is routed through routePacket without another flood cycle.
    if (packet.type === PacketType.FRAGMENT) {
      // Fragments carry the parent packet's TTL and recipient, never its
      // route, so one addressed to us stops here (relayDecision) rather than
      // being echoed back out over every other link.
      //
      // A duplicate stops here too. It is either our own fragment echoed back
      // (writeFragments originates each), which would rebuild and decode our own
      // packet, or a late copy after completion, which would open an orphan
      // assembly and hold a reassembly slot until it expires.
      const isNew = this.floodRouter.receive(packet, (relay) => {
        this.relayPacket(relay, linkID);
      });
      if (!isNew) return;
      this.fragmentManager.receive(
        packet.senderID,
        packet.payload,
        (inner, info) => this.onReassembled(inner, info, linkID),
        (progress) => this.onFragmentProgress(progress, packet),
        linkID,
        packet.isRSR === true,
      );
      return;
    }

    // Before the duplicate filter, which a stray copy would otherwise poison:
    // a sender asks each neighbor in the same millisecond with the same
    // filter, so its requests share one packet ID whoever they are for.
    if (this.isRequestSyncForAnother(packet)) return;

    // Peek, check, then record. A copy already seen is dropped before its
    // signature is checked: with several relaying neighbors every live frame
    // arrives once from each, and an Ed25519 verify in JavaScript is the
    // costliest thing done per packet. The ID is recorded only by receive,
    // after mayRelay passed, so a forged first copy still cannot take it.
    if (this.floodRouter.seen(packet)) {
      this.bindSecondLink(packet, linkID);
      return;
    }

    if (!this.mayRelay(packet)) return;

    // Returns false if already seen: drop silently to prevent loops.
    const isNew = this.floodRouter.receive(packet, (relay) => {
      this.relayPacket(relay, linkID);
    });
    if (!isNew) {
      this.bindSecondLink(packet, linkID);
      return;
    }

    // A sync reply is advertised as held whatever the handler makes of it, so
    // the peer does not offer one we refuse again every round.
    if (packet.isRSR === true) this.gossip.noteReply(packet);
    this.routePacket(packet, linkID);
  }

  // The checks a packet must pass before it is relayed, and so before its ID
  // is recorded: ingress peeks at the duplicate set, checks here, then records.
  //
  // Relaying first and checking in the handler is the default: a relay carries
  // traffic for peers whose keys it has never seen, and demanding one before
  // forwarding would break multi-hop delivery for exactly the strangers the
  // mesh exists to reach. bitchat-ios makes exceptions, handling these before
  // it schedules a relay and relaying only what its handler accepted: an
  // announce, a public message, a file, a board post, a voice frame and a
  // LEAVE. Each costs nothing to forge under any sender ID in earshot, and a
  // forged one relayed spends the room's airtime carrying it to nodes that may
  // check less; a whole file arriving over Wi-Fi or LAN would be cut into
  // thousands of Bluetooth fragments. It also gates a prekey bundle and the
  // fragment completing a reassembly it refuses. Airhop does not: a bundle is
  // relayed while it is held for its owner's proof, which gating would stop,
  // and a fragment is relayed as it arrives. Checking before the ID is recorded
  // also stops a forged copy arriving first from taking the packet ID, which
  // leaves the signature out, and shadowing the genuine one. A copy whose ID is
  // already recorded never gets here, so a packet that passed is never checked
  // again.
  //
  // A packet failing here is dropped whole, since each check is also a
  // precondition of its handler. The cost is a genuine one whose author's
  // announce never reached us: it stops here, as at a bitchat-ios relay.
  // Announces flood at ttl 7 every 15-30 s, so that author is rarely unknown
  // for long. An announce is held only to what it proves on its own, never to
  // a key pinned before it, or whoever announced first could silence the peer.
  private mayRelay(packet: Packet): boolean {
    switch (packet.type) {
      // A sync reply of either kind is never relayed, and must reach noteReply
      // whatever it holds, or the peer offers it again every round. Its
      // handler checks it in full.
      case PacketType.ANNOUNCE:
        return packet.isRSR === true || this.authenticAnnounce(packet) !== null;
      case PacketType.CHANNEL_MSG:
      case PacketType.CHANNEL_MSG_AIRHOP:
        return (
          packet.isRSR === true ||
          this.senderIsAuthentic(packet, bytesToHex(packet.senderID))
        );
      case PacketType.LEAVE:
        return this.leaveIsAuthentic(packet);
      case PacketType.FILE_TRANSFER:
        return this.senderIsAuthentic(packet, bytesToHex(packet.senderID));
      case PacketType.VOICE_FRAME:
        return this.liveFrameIsAuthentic(packet);
      case PacketType.VIDEO_FRAME:
        return (
          decodeVideoBurstPacket(packet.payload) !== null &&
          this.liveFrameIsAuthentic(packet)
        );
      case PacketType.BOARD_POST:
        return this.validBoardWire(packet) !== null;
      case PacketType.NOSTR_CARRIER:
        return this.carrierMayRelay(packet);
      default:
        return true;
    }
  }

  // A broadcast carrier is unsigned and goes to every neighbor, so only a
  // fresh downlink whose event belongs in its cell and verifies is relayed or
  // handled, as at a bitchat-ios relay. A directed
  // carrier rides the ordinary relay path; the one addressed to us is held to
  // its packet signature by its handler.
  private carrierMayRelay(packet: Packet): boolean {
    if (!isBroadcast(packet)) return true;
    const carrier = decodeNostrCarrier(packet.payload);
    if (carrier === null || !isValidCarrierGeohash(carrier.geohash)) {
      return false;
    }
    let cellTag: string;
    let kinds: ReadonlySet<number>;
    if (carrier.direction === CarrierDirection.FROM_GATEWAY) {
      cellTag = "g";
      kinds = GATEWAY_CARRIED_KINDS;
    } else if (carrier.direction === CarrierDirection.FROM_BRIDGE) {
      cellTag = "r";
      kinds = BRIDGE_DOWNLINK_KINDS;
    } else {
      return false;
    }
    let event: NostrEvent;
    try {
      event = JSON.parse(
        new TextDecoder().decode(carrier.eventJSON),
      ) as NostrEvent;
    } catch {
      return false;
    }
    if (
      typeof event.kind !== "number" ||
      !kinds.has(event.kind) ||
      !Array.isArray(event.tags) ||
      !event.tags.some(
        (t) => t.length >= 2 && t[0] === cellTag && t[1] === carrier.geohash,
      ) ||
      !this.isFreshCarrierEvent(event)
    ) {
      return false;
    }
    if (!this.carrierVerifications.tryAcquire("", Date.now())) return false;
    return verifyEvent(event);
  }

  // ---- Disappearing timer per private chat ----

  // The timer a DM to this chat goes with: its row's, else the chat's.
  private rowTimerMs(channel: string, msgID: string): number {
    const chat = useChatStore.getState();
    return (
      chat.messages[channel]?.find((m) => m.id === msgID)?.disappearAfterMs ??
      chat.dmTimers[channel]?.ms ??
      defaultDmTimerMs()
    );
  }

  // The timer a DM to this peer carries on the wire, read off its outbox
  // entry, so every retry on every route carries the same one. Only to an
  // Airhop peer: bitchat refuses a PrivateMessagePacket with a TLV it does not
  // know, so to bitchat the timer stays on this phone.
  private wireTimerFor(peerID: string, msgID: string): DmTimer | undefined {
    if (!this.peerRunsAirhop(peerID)) return undefined;
    const entry = useOutboxStore.getState().pending.find((m) => m.id === msgID);
    if (entry?.timerMs === undefined) return undefined;
    return entry.timerSetAtMs === undefined
      ? { ms: entry.timerMs }
      : { ms: entry.timerMs, setAtMs: entry.timerSetAtMs };
  }

  // A queued timer change to a peer this phone cannot now tell runs Airhop (a
  // stranger the registry has since forgotten): without its timer it would
  // arrive as an empty message, so it waits for the proof a session brings.
  private timerChangeHeld(peerID: string, msgID: string): boolean {
    const entry = useOutboxStore.getState().pending.find((m) => m.id === msgID);
    return entry?.timerSetAtMs !== undefined && !this.peerRunsAirhop(peerID);
  }

  // Set a mesh chat's disappearing timer. It applies to messages sent from now
  // on; each keeps the timer it was sent with. To an Airhop peer the change
  // goes as a message without words, through the outbox like any DM, so both
  // phones apply it; to a peer not yet proven to run Airhop it waits for that
  // proof, and to bitchat it stays on this phone.
  //
  // Picking the timer a chat merely started on makes it a choice and shares
  // it, which is how two phones that show different timers are brought back
  // together.
  setDisappearingTimer(peerID: string, ms: number): void {
    const channel = `dm:${peerID}`;
    if (!isTimerMs(ms) || !hasOwnTimer(channel)) return;
    const current = useChatStore.getState().dmTimers[channel];
    if (current !== undefined && current.setAtMs > 0 && current.ms === ms) {
      return;
    }
    // Dated after the change it replaces, whatever this phone's clock says,
    // so a clock behind the peer's cannot make a deliberate change lose.
    const setAtMs = Math.max(Date.now(), (current?.setAtMs ?? 0) + 1);
    this.applyTimerChange(peerID, {
      ms,
      setAtMs,
      setBy: this.identity.peerID,
      unshared: true,
    });
    if (this.peerRunsAirhop(peerID)) this.shareTimerChange(peerID, ms, setAtMs);
  }

  // Our timer change, on its way to the peer. One still queued from before is
  // superseded by it, so it goes rather than resending for a week.
  private shareTimerChange(peerID: string, ms: number, setAtMs: number): void {
    for (const queued of useOutboxStore.getState().forPeer(peerID)) {
      if (queued.timerSetAtMs !== undefined) this.dropQueued(queued.id);
    }
    const id = newMessageId();
    this.enqueueOutbox({
      id,
      recipientPeerID: peerID,
      channel: `dm:${peerID}`,
      text: "",
      createdAtMs: Date.now(),
      timerMs: ms,
      timerSetAtMs: setAtMs,
    });
    if (this.trySendDm(peerID, "", id) === "needs-courier") {
      this.sendViaCourier(peerID, "", id);
    }
  }

  // An Airhop peer proved itself or came back in reach: our timer change they
  // have not acknowledged goes now, unless it is already on its way. One they
  // already hold is acknowledged again and changes nothing there.
  private shareUnsharedTimer(peerID: string): void {
    const timer = useChatStore.getState().dmTimers[`dm:${peerID}`];
    if (
      timer?.unshared !== true ||
      timer.setBy !== this.identity.peerID ||
      !this.peerRunsAirhop(peerID)
    ) {
      return;
    }
    const queued = useOutboxStore
      .getState()
      .forPeer(peerID)
      .some((m) => m.timerSetAtMs === timer.setAtMs);
    if (!queued) this.shareTimerChange(peerID, timer.ms, timer.setAtMs);
  }

  // The peer acknowledged the message carrying our latest timer change.
  private timerChangeAcknowledged(messageID: string): void {
    const entry = useOutboxStore
      .getState()
      .pending.find((m) => m.id === messageID);
    if (entry?.timerSetAtMs === undefined) return;
    const chat = useChatStore.getState();
    const timer = chat.dmTimers[entry.channel];
    if (timer?.unshared !== true || timer.setAtMs !== entry.timerSetAtMs) {
      return;
    }
    chat.setDmTimer(entry.channel, {
      ms: timer.ms,
      setAtMs: timer.setAtMs,
      setBy: timer.setBy,
    });
  }

  // A DM that changes the chat's timer rather than carrying words. Applied
  // when it is the later change, and reported either way, so the caller files
  // no row for it and still acknowledges it. Only from a mesh identity: a
  // location pseudonym's chat keeps its timer on this phone.
  private receiveTimerChange(senderKey: string, timer?: DmTimer): boolean {
    if (timer?.setAtMs === undefined) return false;
    if (!isNostrId(senderKey)) {
      this.applyTimerChange(senderKey, {
        ms: timer.ms,
        // A clock far ahead is believed up to a year: past that, our next
        // change, dated after it, could reach a number no phone reads.
        setAtMs: Math.min(
          timer.setAtMs,
          Date.now() + TIMER_SET_AT_MAX_AHEAD_MS,
        ),
        setBy: senderKey,
      });
    }
    return true;
  }

  // Applies the later change (isLaterTimerChange), so both phones settle on one
  // whatever order changes cross in. One that changes how long messages last
  // leaves a row in the thread; one that only makes the chat's timer a choice
  // (Off picked in a chat that never had one) does not.
  private applyTimerChange(peerID: string, change: DmChatTimer): void {
    const channel = `dm:${peerID}`;
    const chat = useChatStore.getState();
    const current = chat.dmTimers[channel];
    if (current !== undefined && !isLaterTimerChange(change, current)) return;
    chat.setDmTimer(channel, change);
    if (change.ms === (current?.ms ?? defaultDmTimerMs())) return;
    const mine = change.setBy === this.identity.peerID;
    const setBy = !mine
      ? "peer"
      : this.timerSharing(peerID) === "unsupported"
        ? "me-only"
        : "me";
    chat.addMessage({
      id: `timer-${change.setBy}-${String(change.setAtMs)}`,
      channel,
      senderID: "",
      senderNickname: "",
      ...systemRow(
        timerChangeKey(change.ms, setBy),
        mine ? undefined : { name: resolveDisplayName(peerID) },
      ),
      timestampMs: Date.now(),
      isMine: mine,
      isSystem: true,
    });
  }

  // A fresh announce down one LAN link, for the reason the WiFi link-up
  // gives: the held greeting would be deduplicated as a copy of the one that
  // went out over another transport, and it is the second announce that binds
  // the peer to THIS link.
  private greetLanLink(linkID: string): void {
    const pkt = this.announceManager.buildPacket(
      this.identity,
      this.nickname,
      this.localCapabilities(),
      this.bridgeService.advertisedBridgeGeohash(),
    );
    this.links.send(linkID, bytesToBase64(encodePacket(pkt))).catch(() => {});
  }

  // Tell an Airhop peer where this phone's LAN transport listens, so it can
  // dial us where the network filters mDNS (lan-direct-dial.ts). Private
  // addresses only, since a peer dials nothing else, and once per session
  // and endpoint, so a repeated proof sends nothing.
  private sendLanEndpoint(peerID: string, session: NoiseSession): void {
    const port = this.lan.port;
    if (port === null) return;
    void localSubnets().then((subnets) => {
      const hosts = [
        ...new Set(subnets.map((s) => s.address).filter(isPrivateIPv4)),
      ].slice(0, MAX_LAN_ENDPOINT_HOSTS);
      const body = encodeLanEndpoint({ port, hosts });
      if (body === null || this.lan.port !== port) return;
      const sent = bytesToHex(body);
      if (this.lanEndpointSent.get(session) === sent) return;
      if (this.registry.sessionFor(peerID) !== session) return;
      if (
        this.router.sendNoisePayload(
          peerID,
          NoisePayloadType.LAN_ENDPOINT,
          body,
          session,
        )
      ) {
        this.lanEndpointSent.set(session, sent);
      }
    });
  }

  // The LAN transport came up, on a new network or a new port: every Airhop
  // peer in a proven session hears where it listens now.
  private sendLanEndpointToAll(): void {
    for (const peer of this.registry.reachablePeers()) {
      const session = peer.session;
      if (
        session !== undefined &&
        this.tradesLanEndpoints(peer.peerID, session)
      ) {
        this.sendLanEndpoint(peer.peerID, session);
      }
    }
  }

  // Addresses on the local network go only to a peer whose session proved it
  // runs Airhop, and are taken only from one.
  private tradesLanEndpoints(peerID: string, session: NoiseSession): boolean {
    return (
      this.provenSessions.has(session) &&
      this.registry.hasAuthenticatedCapability(peerID, Capability.doubleRatchet)
    );
  }

  // A neighbor's announce reaches both links of a dual-linked pair as the
  // same bytes, and the copy on the second link is a duplicate, dropped before
  // onAnnounce could bind it. That link would stay unbound until the next
  // announce happened to arrive on it first. So a duplicate direct announce on
  // an unbound held link binds it, but only to a peer already direct over
  // another link, and only once it verifies against that peer's held key:
  // anything less is a claim onAnnounce has not vetted. Unbound links are
  // rare, so the signature check costs little.
  private bindSecondLink(packet: Packet, linkID: string): void {
    if (packet.type !== PacketType.ANNOUNCE || packet.ttl !== ANNOUNCE_TTL) {
      return;
    }
    if (
      this.links.kindOf(linkID) === undefined ||
      this.links.peerOf(linkID) !== undefined
    ) {
      return;
    }
    const peerID = bytesToHex(packet.senderID);
    if (!this.links.directPeers().includes(peerID)) return;
    const key = this.knownSigningKey(peerID);
    if (key === undefined || !verifyPacket(packet, key)) return;
    this.links.bind(linkID, peerID);
  }

  // A packet rebuilt from fragments, held to the rules handleFrame applies to
  // a whole one. Its fragments were already relayed, so it is not relayed
  // again.
  //
  // Only the fragments were checked for freshness (or, late ones, for belonging
  // to a live stream), and a fragment's stamp says nothing about the packet
  // inside (ours are stamped when cut). That packet may predate the window in
  // two honest ways. A slow transfer completes minutes after its inner
  // timestamp, but that timestamp is no older than the stream's first
  // fragment. A sync reply is as old as the history it replays, and passes
  // only as a whole one would: carrying IS_RSR on every fragment as well as
  // inside, from the peer on the one link every fragment arrived over, which
  // we asked. An old signed packet wrapped in fresh fragments by anyone else is
  // neither.
  //
  // `linkID` is the link the last fragment came over, which is what dispatch
  // attributes the packet to.
  private onReassembled(
    inner: Packet,
    info: AssemblyInfo,
    linkID: string,
  ): void {
    if (inner.timestamp > Date.now() + PACKET_MAX_SKEW_MS) return;
    if (inner.isRSR === true && !info.allRSR) return;
    const withinTransfer =
      inner.timestamp >= info.startedAt - PACKET_MAX_SKEW_MS;
    if (
      !withinTransfer &&
      (info.origin === null || !this.isFreshOrSolicited(inner, info.origin))
    ) {
      return;
    }
    // Not relayed, but held to the same gate: each check in it is also a
    // precondition of its handler, and onVoiceFrame relies on that.
    if (!this.mayRelay(inner)) return;
    // The same packet may also arrive whole over another radio, or as a second
    // fragment stream from another relay.
    if (!this.floodRouter.admit(inner)) return;
    if (inner.isRSR === true) this.gossip.noteReply(inner);
    this.routePacket(inner, linkID);
  }

  // Dispatch a decoded (and flood-deduped) packet to the correct handler.
  // Also called for reassembled inner packets from the fragment pipeline.
  private routePacket(packet: Packet, linkID: string): void {
    // Single chokepoint for blocking. Enforced per-handler it is easy to miss
    // CHANNEL_MSG, NOISE_ENCRYPTED, FILE_TRANSFER or Nostr, and a blocked peer
    // that can still post in channels, DM, send files and resurrect a deleted
    // conversation is not blocked. Everything carrying peer content drops here.
    //
    // ANNOUNCE is deliberately exempt: it is still needed to maintain relay
    // topology so blocking someone doesn't degrade the mesh for everyone
    // routing through us. onAnnounce keeps them out of the peer store itself.
    // Relaying already happened in handleFrame before this point, so a blocked
    // peer's traffic still forwards for third parties. We never surface it,
    // and since handlers keep for sync only what they accept, never carry it
    // for gossip either.
    if (packet.type !== PacketType.ANNOUNCE) {
      const senderID = bytesToHex(packet.senderID);
      if (useBlockedStore.getState().isBlocked(senderID)) return;
    }

    switch (packet.type) {
      case PacketType.ANNOUNCE:
        this.onAnnounce(packet, linkID);
        break;
      case PacketType.CHANNEL_MSG:
        this.onChannelMsg(packet);
        break;
      case PacketType.CHANNEL_MSG_AIRHOP:
        this.onAirhopChannelMsg(packet);
        break;
      case PacketType.CHANNEL_ENC:
        this.onChannelEnc(packet);
        break;
      case PacketType.NOISE_HANDSHAKE:
        this.onNoiseHandshake(packet, linkID);
        break;
      case PacketType.NOISE_ENCRYPTED:
        this.onNoiseEncrypted(packet);
        break;
      case PacketType.LEAVE:
        this.onLeave(packet);
        break;
      case PacketType.COURIER_ENV:
        this.onCourierEnvelope(packet);
        break;
      case PacketType.REQUEST_SYNC:
        this.onRequestSync(packet, linkID);
        break;
      case PacketType.FILE_TRANSFER:
        // An attachment is authenticated exactly like a public message, and for
        // the same reason: handleIncoming attributes the file to packet.senderID
        // and renders it in that peer's thread. Without the signature rule
        // onChannelMsg enforces for text, anyone in range could drop a photo
        // into a DM thread the UI badges as verified and end-to-end encrypted,
        // attributed to that contact.
        //
        // Safe for interop in both directions: we always set SIGNED and sign on
        // the send path, and bitchat-ios already refuses the unsigned case.
        // Fragmented files are covered too:
        // fragmentPacket carries the whole signed inner packet as its data, so a
        // reassembled packet arrives back here still carrying its signature.
        if (!this.senderIsAuthentic(packet, bytesToHex(packet.senderID)))
          return;
        this.fileXfer.onFileTransfer(packet);
        break;
      case PacketType.BOARD_POST:
        this.onBoardPost(packet);
        break;
      case PacketType.PREKEY_BUNDLE:
        this.onPrekeyBundle(packet);
        break;
      case PacketType.GROUP_MESSAGE:
        this.onGroupMessage(packet);
        break;
      case PacketType.NOSTR_CARRIER:
        this.onNostrCarrier(packet);
        break;
      case PacketType.PING:
        this.onPing(packet, linkID);
        break;
      case PacketType.PONG:
        this.onPong(packet);
        break;
      case PacketType.VOICE_FRAME:
        this.onVoiceFrame(packet);
        break;
      case PacketType.VIDEO_FRAME:
        this.onVideoFrame(packet);
        break;
      default:
        break;
    }
  }

  // ---- Live push-to-talk ----

  // A burst packet from a nearby talker. Authenticated and dated before it
  // got here (mayRelay, on both the whole and the reassembled path), so only
  // this user's own gates remain. Those must not decide the relay: carrying a
  // burst for others does not depend on what this user is looking at.
  //
  // Blocked senders never reach here (filtered in the dispatch above), and a
  // device with no audio module simply never builds a player.
  private onVoiceFrame(packet: Packet): void {
    // Off means off in both directions: no live sending, and nothing plays
    // unprompted either. Someone who turned live voice off should not have a
    // stranger's audio come out of their phone.
    if (!useSettingsStore.getState().liveVoiceEnabled) return;

    // A public burst belongs to the Bluetooth room. Ignore it unless that is
    // what the user is looking at, so it neither plays nor claims the floor in
    // some other thread. Whoever spoke also sends the same audio as a voice
    // note, which is what carries it to anyone who was not watching.
    if (this.audibleChannel !== BRIDGE_CHANNEL) return;

    const player = this.ensurePttPlayer();
    if (player === null) return;
    player.handlePacket(packet, bytesToHex(packet.senderID));
    this.reportPttActivity();
  }

  // Whether a burst packet is live and really from the talker it names. Signed
  // like any public message, so an unsigned or forged frame never reaches a
  // decoder: the audio path is the last place to be lenient about who sent
  // something.
  //
  // Live means live. A signature proves who spoke, never when: the signing
  // preimage normalizes ttl and isRSR, so a burst captured off the air replays
  // byte-for-byte and verifies perfectly. The deduplicator is no defense: its
  // window is five minutes and its state is per device, so it does nothing for
  // a phone that never heard the original. Without this, someone could record
  // Alice in one room and play her voice out of strangers' phones days later,
  // attributed to her and presented as live.
  //
  // Live voice and video share bitchat-ios's admission: broadcast, not our own,
  // no more than 30 s old, then the signature. 30 s is generous next to the
  // couple of seconds a frame needs to cross the mesh, and tight enough that a
  // stream cannot outlive the moment it was sent.
  //
  // Only the past is bounded here, as bitchat-ios bounds it. A frame dated
  // ahead is left to the two-minute guard every packet and every reassembled
  // one already passed (PACKET_MAX_SKEW_MS), so a talker whose clock runs fast
  // is heard and relayed here as at a bitchat-ios hop rather than cut off.
  private liveFrameIsAuthentic(packet: Packet): boolean {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return false;
    if (!isBroadcast(packet)) return false;
    if (Date.now() - packet.timestamp > PTT_FRAME_MAX_AGE_MS) return false;
    return this.senderIsAuthentic(packet, senderID);
  }

  private ensurePttPlayer(): VoicePlayer | null {
    if (this.pttPlayer !== null) return this.pttPlayer;
    if (!isLiveVoiceAvailable()) return null;
    // The gate is read per batch of frames, not captured once: someone can
    // background the app or leave the thread in the middle of a burst, and the
    // audio should stop there rather than play on to the end. Our own live
    // video with sound holds it shut as a note recording does, since its
    // microphone would carry the speaker into the stream.
    this.pttPlayback = new NativeAudioPlayback(
      () =>
        this.audibleChannel !== null &&
        !this.noteRecording &&
        this.liveVideoSend?.soundOn !== true &&
        !this.liveVoiceSilenced(),
      (level) => this.reportPttLevel({ inbound: level }),
      () => {
        // The speaker is quiet, so hand the audio session back: the same
        // ending a released microphone gets, for the listener who never
        // pressed anything. Without it a burst heard once leaves the session
        // recording-capable and ducking for the rest of the run.
        //
        // Only when the microphone is genuinely free. Playback ending under a
        // live hold is ordinary: the other talker simply finished first.
        // Restoring there would reconfigure the session beneath our own
        // capture engine, which reads that as the microphone being taken away
        // and ends the burst the user is still holding. This guard is the
        // reason the call lives here rather than beside the native release
        // that prompts it. A release still flushing holds the microphone too,
        // and so does a live video stream with sound, and a note recording.
        if (
          this.pttCapture !== null ||
          this.pttClosing !== null ||
          this.liveVideoSend !== null ||
          this.noteRecording
        ) {
          return;
        }
        // A burst arriving in this same instant can land after this and pay for
        // one engine rebuild. The player recovers from that on its own, and
        // sequencing it exactly would cost a state machine out of all
        // proportion to a category being set twice.
        void setAudioForPlayback();
      },
    );
    // The player tells us when a burst ends on its own clock rather than on a
    // packet, which is the only way the floor can be given up without us being
    // handed something to notice it by.
    this.pttPlayer = new VoicePlayer(this.pttPlayback, () => {
      this.reportPttActivity();
    });
    return this.pttPlayer;
  }

  private reportPttActivity(): void {
    if (this.onPttActivity === null) return;
    const talkers = (this.pttPlayer?.activeSessions ?? []).map(
      (s) => s.senderPeerID,
    );
    this.onPttActivity(talkers);
  }

  // Subscribe to "who is talking right now", for the floor-courtesy hint on the
  // mic button. Returns an unsubscribe.
  setPttActivityListener(fn: (talkers: string[]) => void): () => void {
    this.onPttActivity = fn;
    return () => {
      this.onPttActivity = null;
    };
  }

  // How loud the voice moving through this device is, in either direction.
  // Reported only when it changes something, which for a meter is every frame
  // while audio flows and then once more at zero. Returns an unsubscribe.
  setPttLevelListener(fn: (level: VoiceLevel) => void): () => void {
    this.onPttLevel = fn;
    return () => {
      this.onPttLevel = null;
    };
  }

  private reportPttLevel(next: Partial<VoiceLevel>): void {
    const level = { ...this.pttLevel, ...next };
    if (
      level.outbound === this.pttLevel.outbound &&
      level.inbound === this.pttLevel.inbound
    ) {
      return;
    }
    this.pttLevel = level;
    this.onPttLevel?.(level);
  }

  // Whether live voice can be offered at all: the native audio module has to
  // exist, and somebody has to be holding a link, on any transport. Without one
  // a burst would be shouted into an empty room, and the voice note the same
  // gesture produces is the better answer.
  //
  // `channel` decides the scope: a "dm:<peerID>" channel streams to that one
  // peer inside their Noise session, a "group:<id>" one to each member in
  // range inside theirs, and anything else broadcasts to the room.
  canSendLiveVoice(channel: string): boolean {
    if (!isLiveVoiceAvailable()) return false;
    // A live video stream holds the microphone.
    if (this.liveVideoSend !== null) return false;
    if (!useSettingsStore.getState().liveVoiceEnabled) return false;
    // Sealed to each member, never broadcast, so a group's privacy holds.
    if (channel.startsWith("group:")) {
      return this.groupVoiceTargets(channel.slice("group:".length)).length > 0;
    }
    // Live voice is media, and it goes where media goes. In particular it must
    // never reach a private channel or group: a public burst is broadcast
    // signed but unencrypted, so streaming one into a room whose text is
    // encrypted would quietly undo the thing that makes it private. The mic
    // button is already hidden there; this is the guard that means it stays
    // true even if something else calls this.
    if (!canSendMedia(channel)) return false;

    if (channel.startsWith("dm:")) {
      // A DM burst needs an established session: live audio cannot queue
      // behind a handshake, because by the time the handshake finishes the
      // words are already stale. Same rule bitchat applies.
      const peerID = channel.slice(3);
      return (
        this.registry.get(peerID)?.session !== undefined &&
        this.links.hasPeer(peerID)
      );
    }
    // Public: somebody has to be linked, or the burst is shouted at nobody.
    return this.links.size() > 0;
  }

  // The members a group burst goes to: each one we hold a link to and a
  // session with, under the key the roster names. Live audio cannot wait for
  // a handshake, so a member without both is not sent to; the burst is no
  // note in a group, so they miss it, as on bitchat-ios.
  private groupVoiceTargets(groupIDHex: string): string[] {
    const group = useGroupStore.getState().get(groupIDHex);
    if (group === undefined) return [];
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    const blocked = useBlockedStore.getState();
    const targets: string[] = [];
    for (const m of group.members) {
      if (m.fingerprint === myFingerprint) continue;
      const peerID = peerIDFromFingerprint(m.fingerprint);
      if (blocked.isBlocked(peerID) || !this.links.hasPeer(peerID)) continue;
      const session = this.registry.get(peerID)?.session;
      if (session === undefined) continue;
      if (groupFingerprint(session.remoteStaticPubKey) !== m.fingerprint) {
        continue;
      }
      targets.push(peerID);
    }
    return targets;
  }

  // One sealed burst packet to one peer, down our link with the live
  // deadline, so a frame stuck behind a file's fragments is dropped rather
  // than played seconds late. A frame that finds no session is gone, and the
  // burst keeps recording either way (VoiceCaptureSession.emit).
  private sendLiveVoiceFrame(peerID: string, payload: Uint8Array): void {
    const packet = this.router.buildNoisePayloadPacket(
      peerID,
      NoisePayloadType.VOICE_FRAME,
      payload,
    );
    if (packet === null) return;
    const link = this.links.linkFor(peerID);
    // Beyond a direct link it floods like any directed packet.
    if (link === undefined) {
      this.unicastFn(peerID, packet);
      return;
    }
    // A burst packet always fits one frame.
    if (link.kind === "ble") this.floodRouter.originate(packet);
    void this.links
      .send(link.id, bytesToBase64(encodePacket(packet)), LIVE_WRITE_TTL_MS)
      .catch(() => {
        if (link.kind === "wifi") this.onLinkGone(link.id);
      });
  }

  // The thread a sealed burst belongs to: the DM, or for a group burst (as
  // bitchat-ios sends one, to each member over Noise) that group, provided
  // the session's Noise key is on its roster. Null for one that is neither.
  private voiceBurstChannel(
    body: Uint8Array,
    session: NoiseSession,
    dmChannel: string,
  ): string | null {
    const burst = decodeBurstPacket(body);
    if (burst === null) return null;
    if (burst.groupID === undefined) return dmChannel;
    const group = useGroupStore.getState().getByID(burst.groupID);
    if (group === undefined) return null;
    const fingerprint = groupFingerprint(session.remoteStaticPubKey);
    if (!group.members.some((m) => m.fingerprint === fingerprint)) return null;
    return groupChannel(bytesToHex(burst.groupID));
  }

  // Which conversation the user is watching, or null when none is (the app is
  // backgrounded, or they are on a list rather than in a thread).
  //
  // Set by the open thread. A burst only makes sound when it belongs to this
  // exact channel, so live audio can never arrive from a room the user is not
  // looking at: reading a DM should not play whatever somebody keyed up in the
  // public room, and vice versa. Defaults to null, so a burst can never surprise
  // someone whose UI has not told us they are watching.
  setLiveVoiceAudible(channel: string | null): void {
    this.audibleChannel = channel;
  }

  // Set by the open thread while a voice or video note records. Its microphone
  // would pick up whatever the speaker plays, so live voice is held meanwhile:
  // tracked, so the talking banner still shows, but silent. Nothing is lost,
  // since every live burst also arrives as a voice note. A stream's sound is
  // switched off when the recording starts (the thread's silencePlayback), and
  // shares this gate, so it stays silent if turned back on mid-recording. Our
  // own live talk is not a note and keeps hearing the room, as a
  // walkie-talkie does.
  setNoteRecording(recording: boolean): void {
    this.noteRecording = recording;
  }

  // Silence the live voice playing now, for a note or a video the user just
  // started: one sound at a time, and the user chose the newer one. Queued
  // audio goes too. The bursts heard at this moment stay quiet to their end
  // (they still show as talking, and each still arrives as a voice note); a
  // burst that starts later is heard as usual. A no-op with nothing playing.
  silenceLiveVoice(): void {
    const sessions = this.pttPlayer?.activeSessions ?? [];
    for (const { burstIDHex } of sessions) {
      this.silencedBursts.add(burstIDHex);
      this.pttPlayback?.stopSession(burstIDHex);
    }
  }

  // Whether a burst silenced by silenceLiveVoice is still going. Forgets them
  // once none is, so the next burst is heard.
  private liveVoiceSilenced(): boolean {
    if (this.silencedBursts.size === 0) return false;
    const sessions = this.pttPlayer?.activeSessions ?? [];
    if (sessions.some((s) => this.silencedBursts.has(s.burstIDHex))) {
      return true;
    }
    this.silencedBursts.clear();
    return false;
  }

  // Open the mic and start streaming a burst to everyone in range. Returns
  // false when live voice is not available right now, in which case the caller
  // falls back to recording a voice note, and "busy" when something else holds
  // the mic, where a note would record silence too.
  //
  // `onFailure` gets the burst as a finished recording, the same value a
  // release gets from stopVoiceBurst, because a call taking the mic ends a
  // burst that was already heard and it still needs its note.
  async startVoiceBurst(
    channel: string,
    onFailure: (
      finished: Awaited<ReturnType<MeshService["stopVoiceBurst"]>>,
    ) => void,
  ): Promise<boolean | "busy"> {
    if (!this.canSendLiveVoice(channel)) return false;
    // Tens of milliseconds at most; see pttClosing.
    if (this.pttClosing !== null) await this.pttClosing;
    // Any existing capture, not just an active one: a session that is still
    // opening its microphone counts as the burst in progress.
    //
    // The press that lands here is told it is live, because it is: on the
    // burst that is already open, not on one of its own. There is one
    // microphone, so there is one burst, and the caller that adopts it also
    // owns its ending: whoever started it must not close it afterwards. See
    // handleTalkStart.
    if (this.pttCapture !== null) return true;

    const groupIDHex = channel.startsWith("group:")
      ? channel.slice("group:".length)
      : null;
    const group =
      groupIDHex === null
        ? undefined
        : useGroupStore.getState().get(groupIDHex);
    if (groupIDHex !== null && group === undefined) return false;
    const capture = new VoiceCaptureSession(
      {
        senderPeerID: this.identity.peerID,
        signingPrivKey: this.identity.signingPrivKey,
        getDegree: () => this.links.degree(),
        onPacket: (packet) => {
          // Originated here, so our own burst is never relayed back to us, and
          // deliberately not gossiped: live audio is worthless once it is
          // late. Once per neighbor on its fastest link, as a relay forwards
          // it, with the live deadline, so a frame stuck behind a full radio
          // queue is dropped rather than played late. One packet always fits
          // a Bluetooth frame (the 210-byte burst budget).
          this.floodRouter.originate(packet);
          void this.links.broadcastFastest(
            bytesToBase64(encodePacket(packet)),
            { ttlMs: LIVE_WRITE_TTL_MS },
          );
        },
        // A DM burst is sealed to the one peer instead, and a group burst to
        // each member in range, re-reckoned per packet so one who walks up
        // mid-burst hears the rest. Same burst bytes, so the scopes share
        // every line of the wire format above this.
        onDmPayload: channel.startsWith("dm:")
          ? (payload) => this.sendLiveVoiceFrame(channel.slice(3), payload)
          : groupIDHex !== null
            ? (payload) => {
                for (const peer of this.groupVoiceTargets(groupIDHex)) {
                  this.sendLiveVoiceFrame(peer, payload);
                }
              }
            : undefined,
        groupID: group?.groupID,
      },
      new NativeAudioCapture(
        () => {
          // Capture died on its own: a call took the mic, or the encoder gave
          // up. End the burst so the far side gets an END rather than silence.
          //
          // Only while it is still the open burst: once released or canceled,
          // that path owns the recording, and ending it again here would stop
          // whichever burst holds the slot now.
          if (this.pttCapture !== capture) return;
          void this.stopVoiceBurst().then(onFailure, () => onFailure(null));
        },
        (level) => this.reportPttLevel({ outbound: level }),
      ),
    );
    // Claimed before opening the mic, not after. Two presses landing together
    // would otherwise both pass the guard above, and the second would overwrite
    // the first, leaving a capture session running that nothing could stop.
    this.pttCapture = capture;
    try {
      await capture.startPtt();
    } catch (err) {
      // The microphone never opened. Close the session rather than drop it:
      // START is only sent with the first frame, so this normally puts nothing
      // on the wire at all, but a burst that managed one frame before failing
      // has been announced and has to be taken back.
      await capture.cancelPtt().catch(() => undefined);
      // Only give up the slot if it is still ours: a release during startPtt
      // has already cleared it, and clobbering that would resurrect a burst
      // the user let go of.
      if (this.pttCapture === capture) this.pttCapture = null;
      // Held by a call, or an input route with nothing behind it: a voice note
      // would record the same silence, so the caller must not fall back to one.
      return (err as { code?: unknown } | undefined)?.code === "MIC_BUSY"
        ? "busy"
        : false;
    }
    return true;
  }

  // Close the burst: flush the tail, send END, and hand back the same audio as
  // a finished file.
  //
  // Everyone in range already heard this as it was spoken. The file is for
  // everyone else: a peer who was out of range, one who arrived late, and the
  // chat itself, which would otherwise have no record that anything was said.
  // Returns null when nothing was captured or the burst was canceled.
  async stopVoiceBurst(): Promise<{
    bytes: Uint8Array;
    durationMs: number;
    // Which burst this recording is of. The note is named after it, which is
    // what lets a listener's live bubble and this file be recognized as the
    // same thing rather than shown twice. See sendLiveBurstAsNote.
    burstIDHex: string;
  } | null> {
    const capture = this.pttCapture;
    this.pttCapture = null;
    if (!capture) return null;
    await this.trackPttClosing(capture.stopPtt());
    const bytes = capture.finalizedRecording();
    if (bytes === null) return null;
    return {
      bytes,
      durationMs: capture.recordedDurationMs,
      burstIDHex: capture.burstIDHex,
    };
  }

  // Abandon the burst: send CANCELED so receivers drop what they buffered.
  // Whatever already played on the far side cannot be unheard, which is why
  // the UI has to make "you are live" unmistakable.
  async cancelVoiceBurst(): Promise<void> {
    const capture = this.pttCapture;
    this.pttCapture = null;
    if (capture) await this.trackPttClosing(capture.cancelPtt());
  }

  private trackPttClosing(closing: Promise<void>): Promise<void> {
    const settled = closing.catch(() => undefined);
    this.pttClosing = settled;
    void settled.then(() => {
      if (this.pttClosing === settled) this.pttClosing = null;
    });
    return settled;
  }

  // Drop every live-voice resource. Called when the mesh stops, so a burst
  // cannot outlive the radios that were carrying it.
  private closeVoice(): void {
    // END, not CANCELED. The words already spoken were real and have already
    // been heard on the other side; CANCELED would tell receivers to throw away
    // audio they have played, which is both wrong and pointless. END closes the
    // burst cleanly so the far side hears a finish rather than waiting out a
    // timeout.
    void this.stopVoiceBurst();
    this.pttPlayer?.close();
    this.pttPlayback?.close();
    this.pttPlayer = null;
    this.pttPlayback = null;
    this.silencedBursts.clear();
    // Tell the UI the floor is free. Without this the mic button would keep
    // saying somebody is talking after the sessions that said so are gone,
    // because the activity report is normally driven by inbound frames and
    // those have just stopped arriving.
    this.reportPttActivity();
  }

  // ---- Live video ----

  private openVideo(): void {
    if (this.liveVideo !== null || !LiveVideoReceiver.available) return;
    const receiver = new LiveVideoReceiver({
      resolveNickname: resolveDisplayName,
      watchedChannel: () => this.audibleChannel,
      playAudio: (streamKey, frames) => {
        // Live voice has the floor while anyone is talking: a stream's sound
        // waits rather than taking the speaker from under a burst.
        if ((this.pttPlayer?.activeSessions.length ?? 0) > 0) return;
        if (this.ensurePttPlayer() === null) return;
        void this.pttPlayback?.playFrames(
          streamKey,
          VoiceCodec.AAC_LC_16KHZ_MONO,
          frames,
        );
      },
      stopAudio: (streamKey) => this.pttPlayback?.finishSession(streamKey),
      onStreamsChanged: () => this.syncLiveMedia(),
    });
    receiver.dropStaleRows();
    this.fileXfer.absorbLiveVideo = (sender, channel, streamID, attachment) =>
      receiver.absorbFinalFile(sender, channel, streamID, attachment);
    this.liveVideo = receiver;
  }

  // Ends our own stream with an END and closes every stream being received,
  // keeping what each recorded so far.
  private closeVideo(): void {
    void this.stopLiveVideo(false);
    this.liveVideo?.stop();
  }

  // A public stream packet, authenticated before it got here (mayRelay).
  // Shown only in the Bluetooth room, and only to someone still in it, as a
  // public file is.
  private onVideoFrame(packet: Packet): void {
    if (!useChatStore.getState().channels.includes(BRIDGE_CHANNEL)) return;
    this.liveVideo?.onPacket(
      bytesToHex(packet.senderID),
      BRIDGE_CHANNEL,
      packet.payload,
    );
  }

  get liveVideoReceiver(): LiveVideoReceiver | null {
    return this.liveVideo;
  }

  // Whether this user can go live in `channel` now. Live voice's scope rules:
  // media rooms only, a session for a DM, a link for the room.
  canSendLiveVideo(channel: string): boolean {
    if (!LiveVideoReceiver.available) return false;
    if (!useSettingsStore.getState().liveVideoEnabled) return false;
    if (!canSendMedia(channel)) return false;
    if (this.pttCapture !== null) return false;
    if (channel.startsWith("dm:")) {
      const peerID = channel.slice(3);
      return (
        this.registry.get(peerID)?.session !== undefined &&
        this.links.hasPeer(peerID)
      );
    }
    return channel === BRIDGE_CHANNEL && this.links.size() > 0;
  }

  // Go live in `channel` on the camera the caller opened. Null when that is
  // not possible right now; `onFailure` hears a stream the camera ended.
  async startLiveVideo(
    channel: string,
    quality: LiveVideoQuality,
    withAudio: boolean,
    onFailure: () => void,
  ): Promise<LiveVideoSendSession | null> {
    if (this.liveVideoSend !== null || !this.canSendLiveVideo(channel)) {
      return null;
    }
    const dmPeer = channel.startsWith("dm:") ? channel.slice(3) : null;
    const ttl = originTtl(PacketType.VIDEO_FRAME, this.links.degree());
    // Decided at start. A neighbor arriving later on Bluetooth alone does not
    // slow a room stream: broadcastFastest passes its link by once its queue
    // is crowded, and the Wi-Fi viewers keep their pace. Only once nothing
    // faster is left does the stream narrow to Bluetooth (routeBudget).
    const overBluetooth = this.liveVideoOverBluetooth(channel);
    // The studio offers only Low over Bluetooth, but a Wi-Fi link can drop
    // between its check and this one, and High paced to Bluetooth's budget
    // would queue nearly all of its packets out of sight.
    const preset = overBluetooth ? LIVE_VIDEO_QUALITIES.low : quality;
    const senderID = hexToBytes(this.identity.peerID);
    const session = new LiveVideoSendSession(preset, {
      send: (payload) => {
        if (dmPeer !== null) {
          // Only down the direct link canSendLiveVideo asked for: without one,
          // unicastFn would flood every packet across the mesh. A packet that
          // finds no session is gone, as a voice frame is. One sealed packet
          // pads to 512 bytes, a single write on any link.
          const link = this.links.linkFor(dmPeer);
          const packet =
            link === undefined
              ? null
              : this.router.buildNoisePayloadPacket(
                  dmPeer,
                  NoisePayloadType.VIDEO_FRAME,
                  payload,
                );
          if (link === undefined || packet === null) return;
          if (link.kind === "ble") this.floodRouter.originate(packet);
          // The live deadline although the packet is NOISE_ENCRYPTED on the
          // wire: it carries a live frame, as stale behind a full queue as a
          // room's. A refusal is a full radio queue, as in the room. On Wi-Fi
          // Aware it is a link gone, as unicastFn reads it, so the next packet
          // takes the peer's next link, and once that is Bluetooth the stream
          // narrows to its budget (routeBudget).
          void this.links
            .send(
              link.id,
              bytesToBase64(encodePacket(packet)),
              LIVE_WRITE_TTL_MS,
            )
            .then(
              (queued) =>
                session.noteWrites({ sent: 1, refused: 0, skipped: 0, queued }),
              () => {
                session.noteWrites({
                  sent: 0,
                  refused: 1,
                  skipped: 0,
                  queued: 0,
                });
                if (link.kind === "wifi") this.onLinkGone(link.id);
              },
            );
          return;
        }
        const packet: Packet = {
          type: PacketType.VIDEO_FRAME,
          ttl,
          flags: Flags.SIGNED,
          senderID,
          recipientID: new Uint8Array(8),
          timestamp: Date.now(),
          signature: new Uint8Array(64),
          payload,
        };
        packet.signature = signPacket(packet, this.identity.signingPrivKey);
        // Never gossiped, as a voice burst is not: late, it is worthless. One
        // packet always fits a Bluetooth frame, so every link takes it whole.
        this.floodRouter.originate(packet);
        void this.links
          .broadcastFastest(bytesToBase64(encodePacket(packet)), {
            ttlMs: LIVE_WRITE_TTL_MS,
          })
          .then((result) => session.noteWrites(result));
      },
      // A microphone lost mid-stream (a call, another app, a dead encoder)
      // leaves the picture going on silent, as one that never opened does.
      audio:
        withAudio && isLiveVoiceAvailable()
          ? new NativeAudioCapture(() => session.dropSound())
          : null,
      onFailure,
      packetBudget: overBluetooth ? BLE_PACKET_BUDGET : WIFI_PACKET_BUDGET,
      routeBudget: () =>
        this.liveVideoOnlyBluetooth(channel)
          ? BLE_PACKET_BUDGET
          : WIFI_PACKET_BUDGET,
    });
    this.liveVideoSend = session;
    this.syncLiveMedia();
    // A stream we were listening to would play into our own microphone, and
    // so would a push-to-talk burst playing now. Later bursts stay quiet while
    // the stream has sound (the playback gate).
    this.liveVideo?.setAudible(null);
    if (withAudio) this.silenceLiveVoice();
    try {
      if (withAudio) await setAudioForRecording();
      await session.start();
    } catch {
      // A stop during the start may already have cleared it for a newer one.
      if (this.liveVideoSend === session) this.liveVideoSend = null;
      this.syncLiveMedia();
      void setAudioForPlayback();
      return null;
    }
    // Stopped while starting (the studio closed, the mesh stopped), by a
    // caller that has already cleaned up.
    return session.isRunning ? session : null;
  }

  // Polled by a DM's studio: opens a session with a linked peer that has none
  // yet (only contacts get one before the first message), so Go live is ready
  // by the time the camera is. A session or a handshake in flight makes it a
  // no-op, and the handshake limiter paces the rest.
  prepareLiveVideo(channel: string): void {
    if (!channel.startsWith("dm:")) return;
    this.prepareDmSession(channel.slice(3));
  }

  // Called as a mesh DM thread opens, and again before a video is prepared:
  // opens a session with a linked peer that has none, since nothing else does
  // before the first message. Its proof is what tells Airhop from bitchat
  // (peerRunsAirhop), which sets how far a video is shrunk, and it is what a
  // sealed file needs to go at all. A no-op without a link, or with a session
  // or a handshake already running; the handshake limiter paces the rest.
  prepareDmSession(peerID: string): void {
    if (this.links.hasPeer(peerID)) this.ensureNoiseSession(peerID);
  }

  // End our stream with END, or CANCELED when `canceled`, and hand back the
  // recording. `held` is the stream the caller holds, so a studio still gets
  // its recording when the mesh stopping ended the stream first; a caller whose
  // stream is still starting holds none and ends the current one.
  async stopLiveVideo(
    canceled: boolean,
    held?: LiveVideoSendSession | null,
  ): Promise<FinishedLiveVideo | null> {
    const session = held ?? this.liveVideoSend;
    if (session === null) return null;
    const finished = await trackLiveVideoWork(session.stop(canceled));
    if (this.liveVideoSend === session) this.liveVideoSend = null;
    this.syncLiveMedia();
    if (this.pttCapture === null) void setAudioForPlayback();
    return finished;
  }

  // Whether a stream in `channel` would go over Bluetooth, which sets its
  // packet budget, and which the studio asks before going live so it can
  // offer only the presets Bluetooth carries. Wi-Fi Aware and LAN carry far
  // more. A DM stream rides its peer's fastest link; a room stream goes to
  // each neighbor on its fastest link, so it is held to Bluetooth's pace while
  // any neighbor has nothing faster. Only the first hop is known here. With
  // no channel, the room.
  liveVideoOverBluetooth(channel: string = BRIDGE_CHANNEL): boolean {
    if (channel.startsWith("dm:")) {
      return (this.links.linkFor(channel.slice(3))?.kind ?? "ble") === "ble";
    }
    return this.links.fastestLinks().some((link) => link.kind === "ble");
  }

  // Whether a stream in `channel` that started faster has only Bluetooth left:
  // a DM's peer is on it alone, or a room's every neighbor is. Stricter than
  // liveVideoOverBluetooth for a room, so one Bluetooth newcomer never slows
  // the stream for the viewers on Wi-Fi.
  private liveVideoOnlyBluetooth(channel: string): boolean {
    if (channel.startsWith("dm:")) {
      return this.links.linkFor(channel.slice(3))?.kind === "ble";
    }
    const links = this.links.fastestLinks();
    return links.length > 0 && links.every((link) => link.kind === "ble");
  }

  // Raises the Bluetooth connection priority while live video is sent or
  // received here, and lowers it once neither is: a stream needs the short
  // connection interval that chat does not. Received counts whether or not the
  // chat is open, since a stream being received is also being relayed. A hint:
  // a radio that refuses it changes nothing else.
  private syncLiveMedia(): void {
    const active =
      this.liveVideoSend !== null || (this.liveVideo?.streamCount ?? 0) > 0;
    if (active === this.liveMediaActive) return;
    this.liveMediaActive = active;
    // Through a promise, so a module that throws rather than rejecting cannot
    // break the stream's start or stop.
    void Promise.resolve()
      .then(() => AirhopBLE.setLiveMediaActive(active))
      .catch(() => undefined);
  }

  // ---- Noise XX handshake handlers ----

  // The in-flight handshake for a peer, or undefined if none OR if it has gone
  // stale (older than HANDSHAKE_TIMEOUT_MS). A stale entry is dropped here so the
  // caller re-initiates cleanly instead of appending to a dead handshake. Used on
  // the SEND path only; incoming msg2/msg3 use the raw map so a slow multi-hop
  // reply can still complete.
  private activeHandshake(peerID: string): PendingHandshake | undefined {
    const p = this.pendingHandshakes.get(peerID);
    if (p === undefined) return undefined;
    if (Date.now() - p.startedAt > HANDSHAKE_TIMEOUT_MS) {
      this.pendingHandshakes.delete(peerID);
      return undefined;
    }
    return p;
  }

  // File a handshake attempt, then drop every other attempt past its timeout.
  // Responder entries are never looked up on the send path, so without this a
  // msg1 whose sender never answers would stay here for good. With the
  // inbound-msg1 budget it bounds the map to about a timeout's worth, plus at
  // most one owed attempt per session held.
  private storePendingHandshake(peerID: string, entry: PendingHandshake): void {
    this.pendingHandshakes.set(peerID, entry);
    this.reapExpiredHandshakes(entry.startedAt);
  }

  // Drop every handshake attempt past its timeout.
  //
  // A responder attempt that dies while we still hold a session with its peer
  // is the one that cannot heal by itself. The initiator completed on msg2 and
  // seals under the new keys; its msg3 never reached us, so we seal under the
  // old ones, and each side's traffic fails at the other. recoverSession sees
  // a session on both sides and does nothing. As bitchat-ios does on the same
  // rollback, the old session stays and we make one initiator attempt of our
  // own, whose session replaces it only on completion.
  //
  // A msg3 is most often lost to a link dropping, so the peer may be out of
  // reach when the attempt falls due. It stays filed until they are heard
  // again rather than being spent on a msg1 nobody receives.
  private reapExpiredHandshakes(now: number): void {
    const stranded: string[] = [];
    for (const [id, p] of this.pendingHandshakes) {
      if (now - p.startedAt <= HANDSHAKE_TIMEOUT_MS) continue;
      if (
        p.role === "responder" &&
        this.registry.sessionFor(id) !== undefined
      ) {
        if (this.registry.get(id) === undefined || this.links.size() === 0) {
          continue;
        }
        stranded.push(id);
      }
      this.pendingHandshakes.delete(id);
    }
    for (const id of stranded) this.initiateHandshake(id);
  }

  // Whether a completed Noise session's authenticated remote static key derives
  // to the peerID it claims to be. An attacker cannot forge a key that hashes to
  // a victim's peerID, so this binds the session to a real identity.
  private sessionBindsTo(
    session: NoiseSession,
    claimedPeerID: string,
  ): boolean {
    return peerIDFromNoiseKey(session.remoteStaticPubKey) === claimedPeerID;
  }

  // Dispatch an incoming NOISE_HANDSHAKE packet through the correct leg of the
  // three-message Noise XX exchange, and release whatever waited on the session
  // once it completes.
  private onNoiseHandshake(packet: Packet, linkID: string): void {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return;

    // Only the intended recipient should process this. Relay nodes see these
    // packets too (via flood routing) but must not act on them.
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;

    // A 32-byte payload is a fresh msg1 (the remote ephemeral key). Answer it
    // as responder REGARDLESS of any handshake already in flight with this
    // peer. As in bitchat-ios, a new initiation while we are mid-handshake (a
    // simultaneous mutual initiation, or the peer restarted) tears down our
    // stale attempt and restarts as responder, so a first-contact DM can never
    // wedge behind a half-open handshake. Any DMs we had queued as the
    // initiator are carried across the flip so they still go out once the (now
    // responder) session completes.
    if (packet.payload.length === 32) {
      const prior = this.pendingHandshakes.get(senderID);
      // Crossed-initiation tiebreak, matching bitchat (lower peerID stays
      // initiator). If we already hold a LIVE initiator handshake to this peer and
      // our peerID sorts lower, keep our initiator role and ignore this msg1: the
      // peer will yield and answer our msg1, so exactly one session forms instead
      // of both sides flipping to responder and deadlocking. Otherwise fall
      // through and (re)start as responder (peer restart, a stale attempt of ours,
      // or we are the higher-sorting ID and must yield).
      //
      // The claimed sender is unauthenticated, so a forged msg1 under a peer's
      // ID replaces a live responder attempt, or our initiator attempt when we
      // sort higher, and that peer's genuine reply then finds a handshake it
      // does not belong to. bitchat-ios yields the same way. The rate limit
      // bounds it, and the next attempt, or the outbox, recovers.
      if (
        prior?.role === "initiator" &&
        Date.now() - prior.startedAt <= HANDSHAKE_TIMEOUT_MS &&
        this.identity.peerID < senderID
      ) {
        return;
      }
      // Before any key work: every msg1 costs two DH operations, a stored
      // attempt and a reply flooded at TTL 7.
      if (!this.handshakeLimiter.allowInboundInitiation(senderID, Date.now())) {
        return;
      }
      try {
        const hs = NoiseHandshake.createResponder(
          this.identity.noiseStaticPrivKey,
        );
        hs.readMsg1(packet.payload);
        const msg2 = hs.writeMsg2(); // 96 bytes
        this.storePendingHandshake(senderID, {
          handshake: hs,
          role: "responder",
          startedAt: Date.now(),
        });
        // Flood the reply back the same way bitchat does: a recipient-addressed
        // TTL-7 packet through unicastFn (direct link if we have one, else flood)
        // so it routes back even to a peer we only reach multi-hop.
        const reply = this.makeHandshakePacket(packet.senderID.slice(), msg2);
        this.unicastFn(senderID, reply);
      } catch {
        this.pendingHandshakes.delete(senderID);
      }
      return;
    }

    // A 96/64-byte payload is a msg2/msg3 continuation; it is only meaningful
    // against a handshake we already have in flight. (No staleness check here:
    // a late-but-valid reply over several hops should still complete.)
    //
    // Each one is read on a clone. Anyone who saw our msg1 can answer it with a
    // valid msg2 under their own static key, and a garbled one fails only after
    // the transcript was mixed, so reading into the pending handshake would let
    // either kill it before the genuine reply lands. A failure keeps the
    // original for that reply; only a bound session replaces it.
    const pending = this.pendingHandshakes.get(senderID);
    if (!pending) return;
    const expected = pending.role === "initiator" ? 96 : 64;
    if (packet.payload.length !== expected) return;
    if (!this.handshakeLimiter.allow(senderID, Date.now())) return;
    const hs = pending.handshake.clone();

    if (pending.role === "initiator") {
      // Initiator path: this is msg2 (96 bytes) from the responder.
      let msg3: Uint8Array;
      let session: NoiseSession;
      try {
        hs.readMsg2(packet.payload);
        msg3 = hs.writeMsg3(); // 64 bytes
        session = hs.split();
      } catch {
        return;
      }
      // Identity binding: the completed session's static key MUST derive to the
      // claimed senderID. Otherwise a peer that answered under someone else's
      // ID could bind a session to an identity it does not own. Abort without
      // sending msg3 or touching state.
      if (!this.sessionBindsTo(session, senderID)) return;
      this.pendingHandshakes.delete(senderID);
      // A timed rekey of a session both sides still hold: keep sending under
      // that one until the peer shows it holds this one (stageSwitch). Only
      // toward a proven Airhop peer, which keeps the old session receiving
      // until then. bitchat-ios resets the old session the moment msg3
      // completes the new one and bitchat-android destroys it on msg1, so
      // toward bitchat the new session is adopted here, as a first one is.
      const rekey =
        pending.rekey === true &&
        this.registry.sessionFor(senderID) !== undefined &&
        this.registry.provedCapability(senderID, Capability.doubleRatchet);
      if (!rekey) this.adoptSession(senderID, session, "initiator");

      // msg3 FIRST. Nothing encrypted under this session may go out before
      // it, because until msg3 lands the far side has no session to decrypt
      // with and will silently drop whatever arrives.
      //
      // We complete on msg2, one message earlier than the responder does, so
      // there is a window where we believe the session is live and they do
      // not. Anything sent into that window, including the outbox and the
      // group invites released below, is lost without a trace: no error, no
      // receipt, nothing to retry against. A rekey closes the window by
      // switching only on the peer's answer; a first session has nothing older
      // to keep sending under.
      const msg3Pkt = this.makeHandshakePacket(packet.senderID.slice(), msg3);
      this.unicastFn(senderID, msg3Pkt);
      this.noteLinkProven(senderID, linkID);

      // Now that the far side can decrypt, prove who we are before anything
      // else rides the session. Order matters: the proof is what binds our
      // signing key to this peer ID for the far side, so sending content
      // first would have it arrive attributed only by trust-on-first-use.
      if (rekey) {
        const recipient = packet.senderID.slice();
        this.stageSwitch(senderID, session, () =>
          this.makeHandshakePacket(recipient, msg3),
        );
        this.sendPeerState(senderID, session);
        return;
      }
      this.sendPeerState(senderID);
      this.scheduleProofProbe(senderID, session);

      // Then release everything that was waiting, once the peer's proof has
      // seeded the ratchet (onAuthenticatedPeerState): released now, a DM past
      // plain Noise's 255 bytes would go to the relays instead. A peer whose
      // proof never comes gets the queue over plain Noise after the timeout.
      this.releaseAfterProof(senderID, session);
      return;
    }

    // Responder path: this is msg3 (64 bytes) from the initiator.
    let session: NoiseSession;
    try {
      hs.readMsg3(packet.payload);
      session = hs.split();
    } catch {
      return;
    }
    // Identity binding, as on the initiator path: a forged msg1 claiming a
    // victim's peerID cannot complete with the attacker's own key and evict
    // the victim's real session.
    if (!this.sessionBindsTo(session, senderID)) return;
    this.pendingHandshakes.delete(senderID);
    // msg3 proves the initiator holds this session, so it is sent under at
    // once; any session it replaces keeps decrypting for a minute.
    this.adoptSession(senderID, session, "responder");
    // Prove our identity first, for the same reason as the initiator path.
    // This proof is also what tells a rekeying initiator its msg3 landed.
    this.sendPeerState(senderID);
    this.scheduleProofProbe(senderID, session);
    this.releaseToSession(senderID);
    this.noteLinkProven(senderID, linkID);
  }

  // A handshake that completed over a link bound to its peer proves who holds
  // that link, which is what a handover waits for. The mail goes at once rather
  // than at the peer's next announce.
  private noteLinkProven(peerID: string, linkID: string): void {
    if (this.links.peerOf(linkID) !== peerID) return;
    const first = this.links.provenLinkFor(peerID) === undefined;
    this.links.prove(linkID, peerID);
    if (first && this.courier.size > 0) this.sprayCourierTo(peerID, true);
  }

  // File a completed, bound session as the one sent under, with an unseeded
  // ratchet bound to it. A session needs a registry entry, and a contact whose
  // announces onAnnounce refuses (their key contradicts the stored one) has
  // none. The session itself proves the Noise key, so the entry is seeded from
  // the contact and the handshake still settles which key is theirs: the 0x21
  // that follows replaces the seeded one if it is wrong. Anyone else without
  // an entry has never announced, and the session is not filed.
  //
  // The session this replaces is held for stragglers rather than dropped. The
  // ratchet is reseeded, never carried over: a rekey and a peer that restarted
  // look identical on the wire, and a ratchet carried to a peer that seeded
  // afresh would fail every message without a word.
  private adoptSession(
    peerID: string,
    session: NoiseSession,
    role: "initiator" | "responder",
  ): void {
    const previous = this.registry.sessionFor(peerID);
    const contact = useContactsStore.getState().getContact(peerID);
    const contactKey = this.contactSigningKey(peerID);
    if (
      this.registry.pinnedSigningKey(peerID) === undefined &&
      contact !== undefined &&
      contactKey !== undefined
    ) {
      this.registry.update({
        peerID,
        noisePubKey: session.remoteStaticPubKey,
        signingPubKey: contactKey,
        nickname: contact.nickname,
      });
    }
    this.registry.setSession(peerID, session);
    // No entry, so nothing is filed and nothing will be sent under it.
    if (this.registry.sessionFor(peerID) !== session) return;
    const staged = this.pendingSwitches.get(peerID);
    if (staged !== undefined) {
      clearTimeout(staged.timer);
      this.pendingSwitches.delete(peerID);
      if (staged.session !== session) this.holdSession(peerID, staged.session);
    }
    if (previous !== undefined && previous !== session) {
      this.holdSession(peerID, previous);
    }
    this.sessionBornAt.set(session, Date.now());
    this.drStates.set(peerID, { session, role, ratchet: null });
    // A new session gets its own proof budget, so one lost 0x21 after a rekey
    // cannot leave it without a proof, and so without a ratchet.
    this.forgetPeerStateSends(peerID);
  }

  // Keep a replaced session, and the ratchet bound to it, decrypting for
  // HELD_SESSION_GRACE_MS. The far side may still be sealing under it: it has
  // not read our msg3 yet, or bitchat-ios rekeyed toward us mid-conversation.
  // Nothing new is ever sealed under a held session.
  private holdSession(peerID: string, session: NoiseSession): void {
    const now = Date.now();
    const bound = this.drStates.get(peerID);
    this.pruneHeldSessions(peerID);
    const held = (this.heldSessions.get(peerID) ?? []).filter(
      (h) => h.session !== session,
    );
    held.push({
      session,
      bound: bound?.session === session ? bound : undefined,
      expiresAt: now + HELD_SESSION_GRACE_MS,
    });
    this.heldSessions.set(peerID, held);
  }

  // The held sessions, newest first. Only the rekey tick lets one go
  // (pruneHeldSessions): pruning on receipt would drop the session the moment
  // a file sealed under it completes, since the last fragment ends its
  // assembly before the reassembled packet is opened.
  private heldSessionsOf(peerID: string): HeldSession[] {
    return [...(this.heldSessions.get(peerID) ?? [])].reverse();
  }

  // Let go of the held sessions past their grace, so none outlives its minute
  // by more than one tick. Past its grace a held session stays while a
  // fragmented packet from this peer is still arriving: a 1 MiB file sealed
  // just before a rekey takes about a minute on Bluetooth, longer behind
  // another transfer, and the whole of it is opened only once the last
  // fragment lands.
  private pruneHeldSessions(peerID: string): void {
    const held = this.heldSessions.get(peerID);
    if (held === undefined) return;
    const now = Date.now();
    const assembling = this.fragmentManager.assemblingFrom(hexToBytes(peerID));
    const live = held.filter((h) => assembling || h.expiresAt > now);
    if (live.length === 0) this.heldSessions.delete(peerID);
    else if (live.length !== held.length) this.heldSessions.set(peerID, live);
  }

  // Every session a packet from this peer may be sealed under, in the order to
  // try them: the one we send under, a rekey waiting on its proof, then the
  // ones held for stragglers.
  private receiveSessions(peerID: string): NoiseSession[] {
    const sessions: NoiseSession[] = [];
    const current = this.registry.sessionFor(peerID);
    if (current !== undefined) sessions.push(current);
    const staged = this.pendingSwitches.get(peerID)?.session;
    if (staged !== undefined) sessions.push(staged);
    for (const held of this.heldSessionsOf(peerID)) {
      sessions.push(held.session);
    }
    return sessions;
  }

  // A rekey of ours completed on msg2. Until the peer's answer arrives under
  // the new session, proof its msg3 landed, everything keeps going under the
  // old one, which the peer still decrypts. Its 0x21 is that answer, and
  // bitchat sends one on completion too; if it is lost, switch anyway after
  // REKEY_SWITCH_TIMEOUT_MS.
  //
  // A timeout usually means msg3 and the proof were lost together, so both go
  // once more before the switch: otherwise we would send under a session the
  // peer never formed until its stranded attempt is reaped, up to a minute
  // later. A repeated msg3 is ignored by a peer that already completed, and
  // the resend is built afresh: an identical packet would be dropped as a
  // duplicate by every relay that carried the first.
  private stageSwitch(
    peerID: string,
    session: NoiseSession,
    msg3: () => Packet,
  ): void {
    const prior = this.pendingSwitches.get(peerID);
    if (prior !== undefined) clearTimeout(prior.timer);
    const timer = setTimeout(() => {
      const staged = this.pendingSwitches.get(peerID);
      if (staged?.session !== session) return;
      this.unicastFn(peerID, staged.msg3());
      this.sendPeerState(peerID, session);
      this.switchToStaged(peerID, true);
    }, REKEY_SWITCH_TIMEOUT_MS);
    this.pendingSwitches.set(peerID, { session, timer, msg3 });
  }

  // Start sending under the staged session. The queue goes now unless the
  // switch came with the peer's proof, whose handler seeds the ratchet first
  // and then releases it, so a long DM rides the ratchet rather than the relays.
  private switchToStaged(peerID: string, release: boolean): void {
    const staged = this.pendingSwitches.get(peerID);
    if (staged === undefined) return;
    clearTimeout(staged.timer);
    this.pendingSwitches.delete(peerID);
    this.adoptSession(peerID, staged.session, "initiator");
    if (release) this.releaseToSession(peerID);
  }

  // A session is ready to send under. Anything queued for this peer goes now
  // rather than at their next ANNOUNCE, up to 30 s away.
  private releaseToSession(peerID: string): void {
    this.flushOutbox(peerID);
    this.flushPendingGroupInvites(peerID);
  }

  private releaseAfterProof(peerID: string, session: NoiseSession): void {
    this.cancelAwaitingProof(peerID);
    const timer = setTimeout(() => {
      if (this.awaitingProof.get(peerID)?.session !== session) return;
      this.awaitingProof.delete(peerID);
      this.releaseToSession(peerID);
    }, FIRST_PROOF_TIMEOUT_MS);
    this.awaitingProof.set(peerID, { session, timer });
  }

  private cancelAwaitingProof(peerID: string): void {
    const awaiting = this.awaitingProof.get(peerID);
    if (awaiting === undefined) return;
    clearTimeout(awaiting.timer);
    this.awaitingProof.delete(peerID);
  }

  // Forget every session with this peer: the one sent under, a staged rekey,
  // the held ones and every ratchet bound to them.
  private dropSessionsOf(peerID: string): void {
    this.lanDirect.forget(peerID);
    this.registry.clearSession(peerID);
    this.drStates.delete(peerID);
    const staged = this.pendingSwitches.get(peerID);
    if (staged !== undefined) clearTimeout(staged.timer);
    this.pendingSwitches.delete(peerID);
    this.heldSessions.delete(peerID);
    this.earlyNostrKeys.delete(peerID);
    this.earlyRouteExchanges.delete(peerID);
    this.cancelAwaitingProof(peerID);
  }

  // The minute tick: renew every session old enough (session-rekey.ts) with a
  // peer we can reach, and let held sessions past their grace go.
  private rekeyAgedSessions(now: number): void {
    for (const peerID of [...this.heldSessions.keys()]) {
      this.pruneHeldSessions(peerID);
    }
    for (const peer of this.registry.reachablePeers()) {
      const session = peer.session;
      if (session === undefined) continue;
      if (this.pendingSwitches.has(peer.peerID)) continue;
      const born = this.sessionBornAt.get(session);
      if (born === undefined) continue;
      if (!rekeyDue(now - born, this.identity.peerID, peer.peerID)) continue;
      this.initiateHandshake(peer.peerID, true);
    }
  }

  // Sealed traffic arrived from a peer we hold no session with. They still
  // hold theirs: a crash or a dead battery is a link drop with no LEAVE, and
  // the other side keeps its session on purpose. Nobody would initiate (they
  // have a session, we are not sending), so the sender's retries stay
  // undecryptable. Open the handshake from here, as bitchat does on the same
  // packet. Only for a peer that has announced, so a spray of forged sender
  // IDs cannot fan out into flooded handshakes; and only when there is no
  // session, so a replay or a forged ciphertext never evicts working keys.
  private recoverSession(senderID: string): void {
    const peer = this.registry.get(senderID);
    if (peer === undefined || peer.session !== undefined) return;
    this.ensureNoiseSession(senderID);
  }

  // Start a Noise XX handshake with a peer we can reach over the mesh but have
  // no session for. No-op when a session or an in-flight handshake already
  // exists, so it is safe to call speculatively.
  private ensureNoiseSession(peerID: string): void {
    if (this.registry.get(peerID)?.session !== undefined) return;
    this.initiateHandshake(peerID);
  }

  // Send msg1, whatever session we hold. No-op while an attempt is in flight.
  // `rekey` marks a timed renewal, whose result waits for the peer's answer
  // before anything is sent under it (stageSwitch).
  private initiateHandshake(peerID: string, rekey = false): void {
    if (this.activeHandshake(peerID) !== undefined) return;
    // Any link, on any transport: the callers that need a session before they
    // can send at all (a location pin, an owed group state) have no other way
    // to open one.
    if (this.links.size() === 0) return;
    if (!this.handshakeLimiter.allow(peerID, Date.now())) return;
    try {
      const hs = NoiseHandshake.createInitiator(
        this.identity.noiseStaticPrivKey,
      );
      const msg1 = hs.writeMsg1();
      this.storePendingHandshake(peerID, {
        handshake: hs,
        role: "initiator",
        startedAt: Date.now(),
        ...(rekey ? { rekey } : {}),
      });
      const pkt = this.makeHandshakePacket(hexToBytes(peerID), msg1);
      // Direct when we hold a link, flooded when the peer is a hop away, which
      // is how trySendDm carries its own msg1.
      this.unicastFn(peerID, pkt);
    } catch {
      this.pendingHandshakes.delete(peerID);
    }
  }

  // Deliver any group states owed to a peer now that a session exists, or that
  // they are back in range of the one they kept, each under the type it was
  // queued with. A send that fails re-queues through the normal path, so
  // nothing is lost by taking them out of the store first.
  private flushPendingGroupInvites(peerID: string): void {
    for (const { type, stateBytes } of takeOwedGroupStates(peerID)) {
      this.sendGroupStateQueued(
        peerID,
        type as NoisePayloadTypeValue,
        stateBytes,
        false,
        false,
      );
    }
    // The pull side: an admin of a group we hold posts ahead of is back, so
    // ask them for the key now rather than at the next post.
    for (const [groupIDHex, posts] of this.postsAheadOfEpoch) {
      const group = useGroupStore.getState().get(groupIDHex);
      if (group === undefined || posts.length === 0) continue;
      const admin = groupAdmins(group).find(
        (fp) => peerIDFromFingerprint(fp) === peerID,
      );
      if (
        admin === undefined &&
        peerIDFromFingerprint(group.creatorFingerprint) !== peerID
      ) {
        continue;
      }
      const observed = Math.max(...posts.map((p) => p.ahead)) + group.epoch;
      this.askForGroupKey(group, observed, admin ?? group.creatorFingerprint);
    }
  }

  // Seed the ratchet bound to `session` once the peer proves, inside it, that
  // it runs one (Capability.doubleRatchet in its 0x21). bitchat never sets the
  // bit and keeps the plain Noise transport.
  //
  // At most once per session: the proof arrives more than once (the echo, a
  // ring grant re-proven), and reseeding a live ratchet would desync it, after
  // which every DM fails without a word. Only under the session sent under,
  // never a held or replaced one.
  //
  // The initiator seeds on the responder's proof, which the responder sends
  // only after reading msg3, so the first ratchet message can never fall into
  // the msg2 window. The responder seeds a receiving chain here or on the
  // first ratchet message (onRatchetMessage), and so never sends one first.
  //
  // Returns whether a sending chain now exists, so the caller releases the
  // queue once: what plain Noise could not carry (a DM past its 255 bytes)
  // then goes on the ratchet. The responder's chain cannot send until it
  // receives.
  private seedRatchetOnProof(peerID: string, session: NoiseSession): boolean {
    const bound = this.drStates.get(peerID);
    if (bound === undefined || bound.session !== session) return false;
    if (bound.ratchet !== null) return false;
    if (this.registry.sessionFor(peerID) !== session) return false;
    bound.ratchet = this.seedRatchet(bound.role, session);
    return bound.role === "initiator";
  }

  private seedRatchet(
    role: "initiator" | "responder",
    session: NoiseSession,
  ): RatchetState {
    // The root key comes from the handshake's EXPORTER SECRET: a value that
    // descends from the Noise chaining key `ck`, so it depends on the secret
    // ephemeral DH outputs and no observer can reconstruct it.
    //
    // Never the transcript hash `h`, although Noise XX mixes both parties'
    // ephemeral keys into it: those are the PUBLIC keys (mixHash), while the
    // DH outputs go into `ck` (mixKey). Every input to `h` crossed the air in
    // the clear, and the handshake floods at TTL 7, so anyone in the room could
    // recompute a root key taken from it, derive the receiving chain, and read
    // or forge DR messages.
    //
    // Nor a static-static seed, which long-term keys alone would recover
    // forever. The ephemeral private keys that shaped `ck` are destroyed when
    // the handshake splits.
    const rootKey = hkdf(
      sha256,
      session.exporterSecret,
      undefined,
      DR_SEED_INFO,
      32,
    );
    return role === "initiator"
      ? initSender(rootKey, session.remoteStaticPubKey)
      : initReceiver(rootKey, this.identity.noiseStaticPrivKey);
  }

  // The ratchet for a peer, only while the session it was seeded from is the
  // one we hold. A ratchet from an earlier session would seal to a chain the
  // peer no longer has, so it counts as none.
  private ratchetFor(peerID: string): RatchetState | undefined {
    const bound = this.drStates.get(peerID);
    if (bound?.ratchet == null) return undefined;
    return bound.session === this.registry.sessionFor(peerID)
      ? bound.ratchet
      : undefined;
  }

  // The capability bits we currently support, read fresh so a toggle takes
  // effect on the next announce and the next session proof alike.
  //
  // One function for both consumers: the ANNOUNCE TLV (a public hint anyone can
  // forge) and the authenticated 0x21 proof must never disagree about what this
  // device does. Two copies would drift, and the drift would read as a
  // downgrade attack.
  //
  // `forPeer` is the one exception: a 0x21 goes to one peer inside their
  // session, so it can carry a bit that is only true about them. The announce
  // goes to everyone and never carries it.
  private localCapabilities(forPeer?: string): number {
    const settings = useSettingsStore.getState();
    // Only advertise gateway when we can actually serve: internet on, the
    // toggle enabled, and a relay connected. A gateway exists to put someone
    // else's message on the internet, so a phone whose every relay is down is
    // not one, however its toggles are set; advertising anyway would draw
    // offline peers' deposits into its queue while a gateway that could
    // publish sits one hop further away, unchosen. Withdrawal is not left to
    // the next 15-30s tick: buildNostrTransport re-announces on the falling
    // edge.
    //
    // The bridge self-gates the same way (advertisedBridgeGeohash is undefined
    // unless online with a cell, and null once torn down).
    const gateway =
      settings.internetEnabled &&
      settings.gatewayEnabled &&
      this.relaysConnected
        ? Capability.gateway
        : 0;
    const bridge =
      this.bridgeService.advertisedBridgeGeohash() !== undefined
        ? Capability.bridge
        : 0;
    // "I accept a ring from you", true of exactly the contacts holding the
    // grant. A broadcast bit could only mean "from somebody", which offers
    // the action to people who would then be refused.
    const ring =
      forPeer !== undefined && this.ringGrantFor(forPeer) ? Capability.ring : 0;
    // Proof only: in a public announce the bit would mark this radio as an
    // Airhop phone to everyone in range, and a forged one would steer a peer
    // onto a ratchet it cannot open.
    const ratchet = forPeer !== undefined ? Capability.doubleRatchet : 0;
    // Proof only too, for the same first reason: bitchat never sets it, so in
    // an announce it would mark the phone as Airhop. Its one reader trusts the
    // proven bit alone.
    const pin = forPeer !== undefined ? Capability.locationPin : 0;
    // Unconditional: we always accept and always send encrypted private media
    // to a peer that has proven the same. It is a property of the build, not a
    // user setting.
    return gateway | bridge | Capability.privateMedia | pin | ring | ratchet;
  }

  // The permission half of ringVerdict, the part that can be told in advance.
  private ringGrantFor(peerID: string): boolean {
    return (
      useSettingsStore.getState().ringAlertsEnabled &&
      useContactsStore.getState().getContact(peerID)?.allowRing === true
    );
  }

  // What each live session was last told about the ring grant, recorded only
  // when the packet left. Cleared with the session.
  private readonly ringGrantProven = new Map<string, boolean>();

  // Re-send our 0x21 to a peer in session whose ring answer moved since they
  // were last told. Safe to repeat: onAuthenticatedPeerState overwrites, and
  // echoes within a small per-session budget on both Airhop and bitchat. Called
  // from the announce handler too, which is what catches a peer who was past
  // the reachability window when the grant flipped.
  private reproveRingGrant(peerID: string): void {
    if (this.registry.sessionFor(peerID) === undefined) {
      this.ringGrantProven.delete(peerID);
      return;
    }
    if (this.ringGrantFor(peerID) !== this.ringGrantProven.get(peerID)) {
      this.sendPeerState(peerID);
    }
  }

  private reproveRingGrants(): void {
    for (const peerID of [...this.ringGrantProven.keys()]) {
      this.reproveRingGrant(peerID);
    }
  }

  // Our own 0x21 sends this session, per peer, on bitchat-ios's budget:
  // the first echo of their proof goes at once, then up to
  // PEER_STATE_EXTRA_SENDS more, each at least PEER_STATE_MIN_GAP_MS after our
  // last proof, so a peer recovering from a lost proof converges and two
  // clients cannot bounce proofs off each other forever. Our own proof is
  // re-sent the same way, PEER_STATE_PROBE_DELAY_MS after it, while theirs has
  // not arrived. Cleared when a session is adopted.
  private readonly peerStateSends = new Map<
    string,
    {
      echoes: number;
      probes: number;
      lastAt: number;
      probe: ReturnType<typeof setTimeout> | null;
    }
  >();

  private peerStateProgress(peerID: string) {
    let progress = this.peerStateSends.get(peerID);
    if (progress === undefined) {
      progress = { echoes: 0, probes: 0, lastAt: 0, probe: null };
      this.peerStateSends.set(peerID, progress);
    }
    return progress;
  }

  private forgetPeerStateSends(peerID: string): void {
    const progress = this.peerStateSends.get(peerID);
    if (progress !== undefined && progress.probe !== null) {
      clearTimeout(progress.probe);
    }
    this.peerStateSends.delete(peerID);
  }

  // Whether their proof gets an echo: the first always, a later one within
  // the budget above.
  private takePeerStateEcho(peerID: string): boolean {
    const progress = this.peerStateProgress(peerID);
    if (progress.echoes > 0) {
      if (progress.echoes > PEER_STATE_EXTRA_SENDS) return false;
      if (Date.now() - progress.lastAt < PEER_STATE_MIN_GAP_MS) return false;
    }
    progress.echoes += 1;
    return true;
  }

  // Our proof for a session just completed, again each time theirs has still
  // not come by the time ours could have been lost on a crowded link, up to
  // the budget. A round in which an echo already carried ours sends nothing.
  private scheduleProofProbe(peerID: string, session: NoiseSession): void {
    const progress = this.peerStateProgress(peerID);
    if (progress.probe !== null) clearTimeout(progress.probe);
    progress.probe = setTimeout(() => {
      progress.probe = null;
      if (this.peerStateSends.get(peerID) !== progress) return;
      if (this.registry.sessionFor(peerID) !== session) return;
      if (this.provenSessions.has(session)) return;
      if (progress.probes >= PEER_STATE_EXTRA_SENDS) return;
      if (Date.now() - progress.lastAt >= PEER_STATE_MIN_GAP_MS) {
        progress.probes += 1;
        this.sendPeerState(peerID);
      }
      this.scheduleProofProbe(peerID, session);
    }, PEER_STATE_PROBE_DELAY_MS);
  }

  // Whether an attachment to this peer can be sealed, the precondition
  // sealFileForPeer gates on below. A DM attachment goes no other way.
  //
  // The proof arrives in the peer's 0x21 state after the handshake, so this
  // stays false for a short window at the start of a conversation even though
  // the peer does support sealing.
  canSealPrivateMedia(recipientPeerID: string): boolean {
    return this.registry.hasAuthenticatedCapability(
      recipientPeerID,
      Capability.privateMedia,
    );
  }

  // Why a DM attachment was refused, for the thread to say. "far" with no link
  // to them; "securing" while the session or its proof is on the way, which
  // the announced bit predicts; "unsupported" for a peer whose app does not
  // read sealed files at all. The announce is forgeable, which is why it only
  // chooses the words here and never the gate (canSealPrivateMedia).
  mediaRefusal(recipientPeerID: string): "far" | "securing" | "unsupported" {
    if (!this.links.hasPeer(recipientPeerID)) return "far";
    const peer = this.registry.get(recipientPeerID);
    if (peer?.session === undefined) return "securing";
    return ((peer.capabilities ?? 0) & Capability.privateMedia) !== 0
      ? "securing"
      : "unsupported";
  }

  // Whether this peer has proven, inside their own 0x21 state, that they
  // currently accept a ring from us. The contact sheet subscribes to the same
  // fact through NearbyPeer.acceptsRing; this is for callers outside React.
  peerAcceptsRing(recipientPeerID: string): boolean {
    return this.registry.hasAuthenticatedCapability(
      recipientPeerID,
      Capability.ring,
    );
  }

  peerAcceptsLocationPin(recipientPeerID: string): boolean {
    return this.registry.hasAuthenticatedCapability(
      recipientPeerID,
      Capability.locationPin,
    );
  }

  // Seal a whole file inside a peer's Noise session as payload 0x20.
  //
  // Returns null, meaning it cannot go, unless a live session exists and the
  // peer has proven capability bit 8 inside it. Announced bits do not qualify:
  // an announce is self-signed with the key it carries, so anyone in range
  // could set or clear them for a peer.
  //
  // Returns the packet rather than sending it, so fragmentation and pacing stay
  // with the file-transfer service: a 512 KiB photo is one Noise ciphertext
  // that still has to be split into 467-byte fragments.
  private sealFileForPeer(
    recipientPeerID: string,
    fileTlv: Uint8Array,
  ): Packet | null {
    if (
      !this.registry.hasAuthenticatedCapability(
        recipientPeerID,
        Capability.privateMedia,
      )
    ) {
      return null;
    }
    const packet = this.router.buildNoisePayloadPacket(
      recipientPeerID,
      NoisePayloadType.PRIVATE_FILE,
      fileTlv,
    );
    // A file sent into their thread may be the DM that lets them learn our
    // Nostr key.
    if (packet !== null) this.onDmPassed(recipientPeerID);
    return packet;
  }

  // Hand one place to one person, once. Returns the message id, or null when no
  // session can carry it.
  //
  // Narrower than `sendDm`, which falls back to Nostr, a courier and the outbox.
  // A position is worth something only while it is current, and one delivered
  // six hours later by a passing carrier points at where somebody used to be:
  // the reasoning the spec gives for never gossiping voice frames. A pin that
  // cannot go now does not go at all, and the sheet says so.
  sendLocationPin(peerID: string, pin: LocationPin): string | null {
    let body: Uint8Array;
    try {
      body = encodeLocationPin(pin);
    } catch {
      // A coordinate outside the world, or a fix too coarse to point with.
      // location-service yields neither, so this guards the caller rather than
      // an expected path.
      return null;
    }
    // A dropped link keeps its session, and the router counts the peer as
    // reachable for a minute after they go, so it alone would call a pin sent
    // that no link carried.
    if (this.links.size() === 0) return null;
    const sent = this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.LOCATION_PIN,
      body,
    );
    if (!sent) {
      // Still not queued, for the reason above, but the handshake starts so a
      // retry a few seconds later succeeds. Without it, a pin as the first act
      // in a fresh conversation fails until the user sends a text, which does
      // start one, and nothing on screen explains the difference.
      this.ensureNoiseSession(peerID);
      return null;
    }

    const id = newMessageId();
    const channel = `dm:${peerID}`;
    useChatStore.getState().addChannel(channel);
    useChatStore.getState().addMessage({
      id,
      channel,
      senderID: this.identity.peerID,
      senderNickname: this.nickname,
      // The card carries the place. The text is what a notification and a
      // conversation row show, where there is no room for one.
      ...systemRow("chat.location.sent_summary"),
      timestampMs: Date.now(),
      isMine: true,
      locationPin: pin,
      status: "sent",
    });
    return id;
  }

  // A place arrived from a peer we have a session with.
  private onLocationPin(
    senderID: string,
    channel: string,
    body: Uint8Array,
  ): void {
    const pin = decodeLocationPin(body);
    // Malformed, wrong version, or a coordinate that is not on Earth. Rendering
    // nothing beats an arrow pointing at a place that cannot exist.
    if (pin === null) return;

    const nickname = resolveDisplayName(senderID);
    useChatStore.getState().addChannel(channel);
    useChatStore.getState().addMessage({
      // Derived from the sender and the fix rather than random, so a pin that
      // arrives over two links collapses to one card instead of stacking.
      id: `pin-${senderID}-${pin.takenAtMs}`,
      channel,
      senderID,
      senderNickname: nickname,
      ...systemRow("chat.location.received_summary"),
      timestampMs: Date.now(),
      isMine: false,
      locationPin: pin,
    });
  }

  // Ring: a contacts-only, opt-in "come check your messages" alert, over the
  // same Noise session every DM uses. Refusing an inbound one is
  // onRing/shouldAllowRing's job, not this method's.
  //
  // Returns the ring id, or null when no session exists to carry it.
  sendRing(peerID: string): string | null {
    // Same reason as the pin: a kept session is not a link.
    if (this.links.size() === 0) return null;
    const ringID = newMessageId();
    const sent = this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.RING,
      encodeRing(ringID, Date.now()),
    );
    if (!sent) {
      // Start the handshake so a retry a few seconds later succeeds.
      this.ensureNoiseSession(peerID);
      return null;
    }

    useRingStore.getState().recordSent(peerID, Date.now());
    const channel = `dm:${peerID}`;
    useChatStore.getState().addChannel(channel);
    useChatStore.getState().addMessage({
      id: ringID,
      channel,
      senderID: this.identity.peerID,
      senderNickname: this.nickname,
      ...systemRow("chat.ring.sent_summary"),
      timestampMs: Date.now(),
      isMine: true,
      ring: true,
      status: "sent",
    });
    return ringID;
  }

  // A ring arrived from a peer we hold a session with. ringVerdict owns every
  // reason to refuse one.
  private onRing(senderID: string, channel: string, body: Uint8Array): void {
    const ring = decodeRing(body);
    if (ring === null) return;
    const { ringID } = ring;

    const nowMs = Date.now();
    // Its age is the time sealed inside it, never the packet's, which a relay
    // can rewrite. One dated past the freshness window ahead is as stale as
    // one behind it, so a fast clock cannot stretch the window either.
    const ageMs = nowMs - ring.sentAtMs;
    const contact = useContactsStore.getState().getContact(senderID);
    const ringStore = useRingStore.getState();
    const verdict = ringVerdict({
      globallyEnabled: useSettingsStore.getState().ringAlertsEnabled,
      senderMayRing: contact?.allowRing === true,
      isSnoozed: ringStore.isSnoozed(senderID, nowMs),
      msSinceLastReceived: ringStore.msSinceLastReceived(senderID, nowMs),
      ringAgeMs: ageMs < -PACKET_MAX_SKEW_MS ? Infinity : Math.max(0, ageMs),
    });
    if (verdict === "stale") return;
    if (verdict !== "allow") {
      this.router.sendNoisePayload(
        senderID,
        NoisePayloadType.RING_REFUSED,
        encodeRingRefused(ringID, verdict),
      );
      return;
    }

    ringStore.recordReceived(senderID, nowMs);

    const nickname = resolveDisplayName(senderID);
    useChatStore.getState().addChannel(channel);
    useChatStore.getState().addMessage({
      id: ringID,
      channel,
      senderID,
      senderNickname: nickname,
      ...systemRow("chat.ring.received_summary"),
      timestampMs: nowMs,
      isMine: false,
      ring: true,
    });

    // services/notification-pipeline decides foreground overlay vs backgrounded
    // notification.
    notifyInboundRing({
      peerID: senderID,
      ringID,
      senderName: nickname,
      receivedAtMs: nowMs,
    });
  }

  // Sent once the alert is dismissed or the thread opens, never
  // automatically. Most callers want acknowledgeRingsIn below.
  private acknowledgeRing(peerID: string, ringID: string): void {
    this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.RING_ACK,
      encodeRingAck(ringID),
    );
  }

  // Acknowledges every unread ring from this peer in this conversation.
  // Called wherever sendReadReceipts is, and from the Ring alert sheet's own
  // buttons. shouldAllowRing's cooldown keeps this to one or two rows.
  acknowledgeRingsIn(channel: string, peerID: string): void {
    const messages = useChatStore.getState().messages[channel] ?? [];
    for (const m of messages) {
      if (m.ring === true && !m.isMine && m.status !== "read") {
        this.acknowledgeRing(peerID, m.id);
        useChatStore
          .getState()
          .setMessageStatus(channel, m.id, "read", Date.now());
      }
    }
  }

  // The other side acknowledged a ring we sent: "sent" becomes "read", and
  // ring-store.isSending clears.
  private onRingAck(senderID: string, body: Uint8Array): void {
    const ringID = decodeRingAck(body);
    if (ringID === null) return;
    const nowMs = Date.now();
    useRingStore.getState().recordAcked(senderID, nowMs);
    useChatStore
      .getState()
      .setMessageStatus(`dm:${senderID}`, ringID, "read", nowMs);
  }

  // The other side refused a ring we sent, and said why. The row is marked
  // delivered rather than failed: the ring reached the phone, and a failed
  // row would offer a retry.
  private onRingRefused(senderID: string, body: Uint8Array): void {
    const decoded = decodeRingRefused(body);
    if (decoded === null) return;
    const nowMs = Date.now();
    const channel = `dm:${senderID}`;
    useRingStore.getState().recordRefused(senderID, decoded.reason, nowMs);
    const chat = useChatStore.getState();
    chat.setMessageStatus(channel, decoded.ringID, "delivered", nowMs);
    chat.setSystemRow(
      channel,
      decoded.ringID,
      systemRow(
        decoded.reason === RingRefusalReason.SNOOZED
          ? "chat.ring.sent_snoozed"
          : decoded.reason === RingRefusalReason.COOLDOWN
            ? "chat.ring.sent_too_soon"
            : "chat.ring.sent_not_allowed",
      ),
    );
  }

  // Someone announced another signing key under a peer whose key is settled
  // (proven in a session, or verified in person) and was refused. The chat
  // already held with them says so, so an impersonation attempt is not
  // invisible. One notice per refused key, none while the newest message
  // already is one (keys cost nothing to mint), and no chat is opened for it.
  // An unsettled key gets no notice: a session decides which is right.
  private warnOfRefusedSigningKey(peerID: string, refused: Uint8Array): void {
    const channel = `dm:${peerID}`;
    const chat = useChatStore.getState();
    const thread = chat.messages[channel];
    if (thread === undefined || thread.length === 0) return;
    if (thread[thread.length - 1].id.startsWith(KEY_REFUSED_ROW_PREFIX)) return;
    const name = resolveDisplayName(peerID);
    chat.addMessage({
      id: KEY_REFUSED_ROW_PREFIX + bytesToHex(refused),
      channel,
      senderID: peerID,
      senderNickname: name,
      ...systemRow("chat.dm.signing_key_refused", { name }),
      timestampMs: Date.now(),
      isMine: false,
      isSystem: true,
    });
  }

  // Send our capabilities and signing key inside an established session.
  //
  // Emitted after every completed handshake by both roles. The initiator
  // completes on msg2 and the responder on msg3, so whichever is ready first
  // sends first and the other answers. The echo below covers msg3 and the proof
  // racing each other across different mesh links.
  //
  // `session` is a rekey's new session, proven before it is sent under (see
  // stageSwitch); otherwise the one held.
  private sendPeerState(peerID: string, session?: NoiseSession): void {
    const ringGrant = this.ringGrantFor(peerID);
    const body = encodePeerStatePacket({
      capabilities: this.localCapabilities(peerID),
      signingPubKey: this.identity.signingPubKey,
    });
    // Plain Noise, never the ratchet. A peer's first proof has to be readable
    // by anything that completed the handshake, including bitchat, which has no
    // Double Ratchet at all.
    const sent = this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.AUTHENTICATED_PEER_STATE,
      body,
      session,
    );
    // The router refuses a peer past the reachability window even with a
    // session held, and they must not be recorded as told.
    if (sent) {
      this.ringGrantProven.set(peerID, ringGrant);
      this.peerStateProgress(peerID).lastAt = Date.now();
    }
  }

  // A peer proved its signing key and capabilities inside the session.
  //
  // Getting here means the packet decrypted under `session`, whose remote
  // static key hashes to this peer ID (sessionBindsTo). That proves possession
  // of the Noise private key, which is stronger than the self-signed announce
  // that TOFU pins from.
  private onAuthenticatedPeerState(
    peerID: string,
    body: Uint8Array,
    session: NoiseSession,
  ): void {
    const state = decodePeerStatePacket(body);
    // Malformed, non-canonical, duplicated or unknown-version: change nothing.
    // A half-understood identity proof is worth less than none.
    if (state === null) return;

    // A key a human verified is re-pinned only by another in-person scan, not
    // by a session, however well it proves possession of the Noise key.
    const contactKey = this.contactSigningKey(peerID);
    if (
      contactKey !== undefined &&
      !equalBytes(contactKey, state.signingPubKey) &&
      isVerified(useContactsStore.getState().getContact(peerID))
    ) {
      return;
    }

    const pinned = this.registry.pinnedSigningKey(peerID);
    const accepted = this.registry.setAuthenticatedState(
      peerID,
      state.signingPubKey,
      state.capabilities,
    );
    // Two different proven keys for one peer ID cannot both be real. The first
    // stands; this session is talking to something that is not who it was.
    if (!accepted) return;
    this.provenSessions.add(session);

    // A courier bundle held under any other key was not theirs to sign, and
    // would seal our mail to whoever did. Then one that outran this proof can
    // be checked against it.
    this.peerPrekeys.forgetUnlessSignedBy(
      session.remoteStaticPubKey,
      state.signingPubKey,
    );
    const pendingBundle = this.pendingPrekeyBundles.get(peerID);
    if (pendingBundle !== undefined) {
      this.pendingPrekeyBundles.delete(peerID);
      this.onPrekeyBundle(pendingBundle);
    }
    // The key we were checking this peer against was not theirs, so DM
    // prekeys accepted under it may be someone else's.
    const wrong = (k: Uint8Array | undefined): boolean =>
      k !== undefined && !equalBytes(k, state.signingPubKey);
    if (wrong(pinned) || wrong(contactKey)) this.peerDmPrekeys.forget(peerID);
    // So may a Nostr key that came on the card carrying the wrong key: our
    // internet DMs to them would go there, and its messages would land in
    // their thread. The registry's goes before the contact is written below,
    // whose subscription would otherwise copy it back; setProvenKeys drops the
    // contact's. A key from a session cannot be among them: it is applied only
    // after that session's proof (onNostrKey), and the key they hand over in
    // this one replaces what went.
    const planted: (string | undefined)[] = [];
    if (wrong(pinned)) {
      planted.push(this.registry.nostrPubkeyFor(peerID));
      this.registry.forgetNostrPubkey(peerID);
    }
    if (wrong(contactKey)) {
      planted.push(
        useContactsStore.getState().getContact(peerID)?.nostrPubkeyHex,
      );
    }
    for (const npub of planted) {
      if (npub !== undefined && this.nostrPubkeyToPeerID.get(npub) === peerID) {
        this.nostrPubkeyToPeerID.delete(npub);
      }
    }

    // Mirrored so the contact sheet re-renders the moment the proof lands.
    usePeerStore
      .getState()
      .setAcceptsRing(peerID, (state.capabilities & Capability.ring) !== 0);

    // Persist what was just proven onto the contact: one saved without it, or
    // one whose unverified keys this proof contradicts.
    //
    // The registry copy dies with the process, and a contact saved by messaging
    // carries no signing key, so the safety code stays uncomputable for
    // everyone met that way. "Compare a code" exists for exactly those people.
    //
    // The Noise key travels with it because a contact saved while the peer was
    // unheard holds neither and a safety code needs both. One fact proves the
    // pair: this packet arrived inside a session bound to the peer ID.
    useContactsStore
      .getState()
      .setProvenKeys(
        peerID,
        bytesToHex(session.remoteStaticPubKey),
        bytesToHex(state.signingPubKey),
      );
    // Which app they run, for peerRunsAirhop once this session is gone.
    useContactsStore
      .getState()
      .setProvenAirhop(
        peerID,
        (state.capabilities & Capability.doubleRatchet) !== 0,
      );

    // Answer, so a peer whose own proof crossed ours on a different link, or
    // whose copy of ours was lost, still ends up holding it. Bounded per
    // session (takePeerStateEcho): two clients that both echo on receipt
    // would otherwise trade proofs indefinitely.
    if (this.takePeerStateEcho(peerID)) this.sendPeerState(peerID);

    // An Airhop peer: hand over our Nostr key (to a peer it may go to) and
    // seed the ratchet once per session. The key goes with every proof
    // accepted, its echo included, so one lost 0x54 is made good by the next.
    // A bitchat peer never sets the bit, so it never receives a payload type
    // it does not know.
    let release = false;
    let seeded = false;
    if ((state.capabilities & Capability.doubleRatchet) !== 0) {
      this.sendNostrKey(peerID, true);
      this.sendLanEndpoint(peerID, session);
      seeded = this.seedRatchetOnProof(peerID, session);
      release = seeded;
    }
    // The queue a first session held for this proof.
    if (this.awaitingProof.get(peerID)?.session === session) {
      this.cancelAwaitingProof(peerID);
      release = true;
    }
    if (release) this.releaseToSession(peerID);
    // The responder's ratchet cannot send until it hears one ratchet message,
    // and the side that answered the handshake (the higher peer ID after every
    // rekey) may be the one with something to send: a payment past plain
    // Noise's 255 bytes would sit queued beside its recipient. A receipt for
    // no message gives it its sending chain; the far side files it nowhere.
    if (seeded) {
      const ratchet = this.ratchetFor(peerID);
      if (ratchet !== undefined && canEncrypt(ratchet)) {
        this.sendDRMessage(
          peerID,
          encodeDmReceipt(DmPayloadType.DELIVERED, newMessageId()),
          ratchet,
        );
      }
    }
    if ((state.capabilities & Capability.doubleRatchet) !== 0) {
      this.shareUnsharedTimer(peerID);
    }
    // Their key, if it outran this proof.
    const early = this.earlyNostrKeys.get(peerID);
    if (early?.session === session) {
      this.earlyNostrKeys.delete(peerID);
      this.applyNostrKey(peerID, early.key);
    }
    const earlyRoute = this.earlyRouteExchanges.get(peerID);
    if (earlyRoute?.session === session) {
      this.earlyRouteExchanges.delete(peerID);
      this.onNostrRouteExchange(peerID, earlyRoute.body, session);
    }
    // A bitchat contact learns where to reach us once the session is proven.
    this.sendNostrRouteExchange(peerID);
    this.settleProofWaiters(peerID);
  }

  // Whether a long DM can go to this peer now: the session we send under is
  // proven, and toward an Airhop peer the ratchet has its sending chain, which
  // the side that answered the handshake gets only from the first ratchet
  // message it hears (the receipt sent on seeding).
  private dmSessionReady(peerID: string): boolean {
    const session = this.registry.sessionFor(peerID);
    if (session === undefined || !this.provenSessions.has(session)) {
      return false;
    }
    const caps = this.registry.provenCapabilities(peerID) ?? 0;
    return (caps & Capability.doubleRatchet) === 0 || this.canSealTo(peerID);
  }

  private canSealTo(peerID: string): boolean {
    const ratchet = this.ratchetFor(peerID);
    return ratchet !== undefined && canEncrypt(ratchet);
  }

  private settleProofWaiters(peerID: string): void {
    if (!this.dmSessionReady(peerID)) return;
    for (const settle of [...(this.proofWaiters.get(peerID) ?? [])]) settle();
  }

  // Resolves once a long DM can go to this peer (dmSessionReady), or after
  // `timeoutMs`: at once when it already can, or with no link for a session to
  // come over. For a send that turns on it, a token past plain Noise's 255
  // bytes or a choice by which app they run (peerRunsAirhop), made just after
  // prepareDmSession started the handshake that brings the proof.
  waitForDmProof(peerID: string, timeoutMs: number): Promise<void> {
    if (!this.links.hasPeer(peerID) || this.dmSessionReady(peerID)) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      let waiters = this.proofWaiters.get(peerID);
      if (waiters === undefined) {
        waiters = new Set();
        this.proofWaiters.set(peerID, waiters);
      }
      const held = waiters;
      const settle = (): void => {
        clearTimeout(timer);
        held.delete(settle);
        if (held.size === 0 && this.proofWaiters.get(peerID) === held) {
          this.proofWaiters.delete(peerID);
        }
        resolve();
      };
      const timer = setTimeout(settle, timeoutMs);
      held.add(settle);
    });
  }

  // A DM passed with this peer, either way: they may now learn our Nostr key,
  // and theirs is worth keeping past this launch.
  private onDmPassed(peerID: string): void {
    this.sendNostrKey(peerID, false);
    this.sendNostrRouteExchange(peerID);
    this.rememberNostrKey(peerID);
  }

  // Our Nostr key to a bitchat peer, in the form bitchat-ios reads
  // (0x22): bound by our Nostr key's signature to our mesh keys, so it can
  // carry the conversation over relays when we are apart. Once per proven
  // session, and by bitchat-ios's rule for it: a saved contact, or a
  // conversation that went both ways, so one message from a stranger does not
  // earn our npub. An Airhop peer gets 0x54 instead.
  private sendNostrRouteExchange(peerID: string): void {
    const session = this.registry.sessionFor(peerID);
    if (session === undefined || !this.provenSessions.has(session)) return;
    if (this.routeExchangeSentUnder.has(session)) return;
    if (this.registry.provedCapability(peerID, Capability.doubleRatchet)) {
      return;
    }
    if (!this.conversedWith(peerID)) return;
    this.routeExchangeSentUnder.add(session);
    this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.NOSTR_ROUTE_EXCHANGE,
      buildNostrRouteExchange(
        this.nostrPrivKey,
        this.identity.noiseStaticPubKey,
        this.identity.signingPubKey,
      ),
    );
  }

  // A bitchat peer's Nostr key, signed over its mesh keys (0x22). Unlike a
  // bare 0x54 this names a key its holder chose: the npub signed the binding
  // and the session proves the Noise key, so it vouches both ways at once
  // (vouchNostrKey), whoever claimed the npub before. Checked against the
  // signing key the session's proof carried, so it waits for that proof.
  private onNostrRouteExchange(
    peerID: string,
    body: Uint8Array,
    session: NoiseSession,
  ): void {
    if (!this.provenSessions.has(session)) {
      this.earlyRouteExchanges.set(peerID, { session, body });
      return;
    }
    const exchange = parseNostrRouteExchange(body);
    const signingKey = this.registry.get(peerID)?.signingPubKey;
    if (
      exchange === null ||
      signingKey === undefined ||
      !verifyNostrRouteExchange(
        exchange,
        session.remoteStaticPubKey,
        signingKey,
      )
    ) {
      return;
    }
    this.applyNostrKey(peerID, exchange.nostrPubKey);
    this.vouchNostrKey(bytesToHex(exchange.nostrPubKey), peerID);
    // In kind, as bitchat-ios answers one.
    this.sendNostrRouteExchange(peerID);
  }

  // Our Nostr key, inside the session rather than in the public announce, so a
  // listener in range cannot tie the radio identity to our internet inbox.
  // Anyone in range can complete a handshake, though, so a session alone is
  // not enough: the key goes only to a saved contact or to a peer a DM has
  // passed with, either way. Only to a peer that proved Airhop under the
  // session we send under.
  //
  // `onProof` for each proof accepted, which sends it again, bounded by the
  // proofs (each side's echoes are capped per session). Otherwise this is a
  // DM over the mesh that may have just made the peer eligible, which sends
  // it once per session.
  private sendNostrKey(peerID: string, onProof: boolean): void {
    const session = this.registry.sessionFor(peerID);
    if (session === undefined || !this.provenSessions.has(session)) return;
    if (!this.registry.provedCapability(peerID, Capability.doubleRatchet)) {
      return;
    }
    if (!onProof && this.nostrKeySentUnder.has(session)) return;
    if (!this.isCorrespondent(peerID)) return;
    this.nostrKeySentUnder.add(session);
    this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.NOSTR_KEY,
      encodeNostrKey(hexToBytes(this.nostrPubKeyHex)),
    );
    // Whoever may write to that key gets keys to seal to, so DMs that go over
    // the internet later are forward-secret from the first.
    this.topUpDmPrekeys(peerID, "session", "low");
  }

  // A saved contact, or a peer a DM has passed with either way: who may learn
  // our Nostr key, and hold keys to seal to.
  private isCorrespondent(peerID: string): boolean {
    if (useContactsStore.getState().contacts[peerID] !== undefined) return true;
    const rows = useChatStore.getState().messages[`dm:${peerID}`] ?? [];
    return rows.some((m) => m.isSystem !== true);
  }

  // A saved contact, or a peer a DM has gone both ways with.
  private conversedWith(peerID: string): boolean {
    if (useContactsStore.getState().contacts[peerID] !== undefined) return true;
    let sent = false;
    let received = false;
    for (const m of useChatStore.getState().messages[`dm:${peerID}`] ?? []) {
      if (m.isSystem === true) continue;
      if (m.isMine) sent = true;
      else received = true;
      if (sent && received) return true;
    }
    return false;
  }

  // Hand a peer a fresh batch of internet DM prekeys:
  //
  //   low       when fewer of theirs are left unused than a reply needs
  //   unsealed  at once, since they sent under our long-term key and so hold
  //             no key of ours (first contact, a long silence, a new phone)
  //   failed    at once, since they sealed to a key this phone no longer
  //             holds; the batch asks them to send their queued mail again
  //
  // Over the internet at most every DM_PREKEYS_TOP_UP_MS, so a stream of
  // messages cannot make this a flood; a failure still gets the one batch
  // asking for a resend when the batch just sent did not, or the message that
  // failed would wait out the sender's day-long republish.
  private topUpDmPrekeys(
    peerID: string,
    via: "session" | "nostr",
    reason: "low" | "unsealed" | "failed",
  ): void {
    if (reason === "low" && !this.localDmPrekeys.needsTopUp(peerID)) return;
    if (via === "session") {
      // Free in a session, so a contact met in person gets the current
      // last-resort key even when the pool has no one-time key to spare.
      const batch = this.issueDmPrekeys(peerID, false);
      if (batch !== null) {
        this.router.sendNoisePayload(
          peerID,
          NoisePayloadType.DM_PREKEYS,
          batch,
        );
      }
      return;
    }
    // A seal that failed to open is itself the proof: only Airhop seals, and
    // the npub it came from maps to this peer. Without it a phone that lost
    // its keys (a device transfer, say) could never ask a stranger it had
    // written to for the message again.
    if (
      reason !== "failed" &&
      (!this.isCorrespondent(peerID) || !this.peerRunsAirhop(peerID))
    ) {
      return;
    }
    // Over the internet a batch with no one-time key only repeats the
    // last-resort key, which an unsealed message asks for and a low one does
    // not need.
    if (reason === "low" && !this.localDmPrekeys.hasRoom()) return;
    const now = Date.now();
    const resend = reason === "failed";
    const last = this.dmPrekeysSentAt.get(peerID);
    if (
      last !== undefined &&
      now - last.atMs < DM_PREKEYS_TOP_UP_MS &&
      (!resend || last.resend)
    ) {
      return;
    }
    const npub = this.nostrAddressFor(peerID);
    if (npub === undefined || this.nostrClient === null) return;
    if (!this.dmRelaysConnected) return;
    const batch = this.issueDmPrekeys(peerID, resend);
    if (batch === null) return;
    this.dmPrekeysSentAt.set(peerID, { atMs: now, resend });
    const envelope = encodeBitchatPrekeysEnvelope(this.identity.peerID, batch);
    const { event } = wrapDm(envelope, this.nostrPrivKey, npub);
    void this.nostrClient
      .publish(event, undefined, "throwaway")
      .catch(() => {});
  }

  // Null while the keychain cannot be read or written.
  private issueDmPrekeys(peerID: string, resend: boolean): Uint8Array | null {
    const batch = this.localDmPrekeys.issue(peerID, resend);
    if (batch === null) return null;
    return encodeDmPrekeyBatch(batch, peerID, this.identity.signingPrivKey);
  }

  // A peer's batch, checked against being meant for us and against their
  // signing key: the one held for them now, else the one their earlier
  // batches were checked against, which outlives a relaunch. One asking for
  // it sends their queued mail again, under the new keys.
  private onDmPrekeys(peerID: string, body: Uint8Array): void {
    const key =
      this.knownSigningKey(peerID) ?? this.peerDmPrekeys.signingKey(peerID);
    if (key === undefined) return;
    const batch = decodeDmPrekeyBatch(body, this.identity.peerID, key);
    if (batch === null || !this.peerDmPrekeys.store(peerID, batch, key)) {
      return;
    }
    // A batch is proof they run Airhop, as a session's is.
    this.shareUnsharedTimer(peerID);
    if (batch.resend) {
      useOutboxStore.getState().markDueForPeer(peerID);
      this.retryQueuedOverInternet();
    }
  }

  // The rumor's bitchat1 envelope: as it came, or opened from the seal one of
  // our internet DM prekeys was used for, with the peer that sealed it (its
  // Noise static key, proven by the seal). Null when sealed to a key this
  // phone no longer holds, which gets a known sender a fresh batch so its
  // outbox seals the message again; null too when sealed by anyone but the
  // peer a one-time key was handed to. A sealer other than the peer the npub
  // maps to is not refused: the caller moves the npub to it, since that
  // mapping may be a claim someone else planted. A key is spent only once its
  // seal has opened from that peer, so naming key ids spends nothing.
  private openInternetDm(
    content: string,
    peerID: string | undefined,
  ): { envelope: string; sealedBy?: string } | null {
    const sealed = parseSealedDm(content);
    if (sealed === null) return { envelope: content };
    const priv = this.localDmPrekeys.find(sealed.kind, sealed.id);
    const opened = priv === null ? null : openSealedDm(sealed.sealed, priv);
    if (opened === null) {
      if (peerID !== undefined) this.topUpDmPrekeys(peerID, "nostr", "failed");
      return null;
    }
    const sender = peerIDFromNoiseKey(opened.senderNoisePubKey);
    if (!this.localDmPrekeys.spend(sealed.kind, sealed.id, sender)) return null;
    return { envelope: opened.envelope, sealedBy: sender };
  }

  // A peer named its Nostr key inside a session (0x54). Applied only once that
  // session's 0x21 has been accepted: the proof may drop a Nostr key planted on
  // the contact, and a genuine key read before it would go with it.
  private onNostrKey(
    peerID: string,
    body: Uint8Array,
    session: NoiseSession,
  ): void {
    const key = decodeNostrKey(body);
    if (key === null) return;
    if (!this.provenSessions.has(session)) {
      this.earlyNostrKeys.set(peerID, { session, key });
      return;
    }
    this.applyNostrKey(peerID, key);
  }

  // The session vouches for who sent the key, so it may go onto their contact,
  // which keeps the first key it is given. It does not vouch for whose key it
  // is: anyone can name someone else's npub for themselves, so on its own it
  // maps inbound Nostr DMs first come, first served, and never folds a thread
  // or moves mail (bindNostrPubkey). Unless that npub's own DMs named this
  // peer back (vouchNostrKey).
  private applyNostrKey(peerID: string, key: Uint8Array): void {
    const npub = bytesToHex(key);
    this.registry.setNostrPubkey(peerID, npub);
    useContactsStore.getState().setNostrPubkey(peerID, npub);
    this.npubNamedInSession.set(peerID, npub);
    this.bindNostrPubkey(npub, peerID, false);
    this.rememberNostrKey(peerID);
    if (useNostrKeysStore.getState().claimedBy[npub] === peerID) {
      this.vouchNostrKey(npub, peerID);
    }
  }

  // Keep the npub a proven session named past this launch, for a peer a DM has
  // passed with: the registry forgets it, and setNostrPubkey keeps it only on
  // a contact, so a peer whose message went unanswered would otherwise be
  // unreachable over the internet after a relaunch, and their next Nostr DM a
  // stranger's thread. Not a contact: nobody chose to save them.
  private rememberNostrKey(peerID: string): void {
    const npub = this.npubNamedInSession.get(peerID);
    if (npub === undefined) return;
    const rows = useChatStore.getState().messages[`dm:${peerID}`] ?? [];
    if (!rows.some((m) => m.isSystem !== true)) return;
    useNostrKeysStore.getState().learn(peerID, npub);
  }

  // The peer ID a Nostr DM's sealed envelope names as its sender. The seal
  // proves the npub wrote it; it does not prove the npub owns that peer ID.
  // Kept until the other half arrives, a proven session from that peer naming
  // this npub, and folded the moment both are held.
  private noteNostrClaim(npub: string, claimed: string): void {
    if (
      !/^[0-9a-f]{16}$/.test(claimed) ||
      claimed === "0000000000000000" ||
      claimed === "ffffffffffffffff" ||
      claimed === this.identity.peerID ||
      useBlockedStore.getState().isBlocked(claimed)
    ) {
      return;
    }
    const named =
      this.npubNamedInSession.get(claimed) ??
      useNostrKeysStore.getState().learned[claimed];
    if (named === npub) {
      this.vouchNostrKey(npub, claimed);
      return;
    }
    if (this.nostrPubkeyToPeerID.get(npub) === claimed) return;
    useNostrKeysStore.getState().noteClaim(npub, claimed);
  }

  // Both halves are in: a session that proves `peerID` named `npub`, and
  // `npub`'s own sealed DMs named `peerID`. Neither can be planted by a third
  // party, so this is the same person and earns what an in-person scan does:
  // the map moves to them, overriding a stranger's earlier claim, the
  // `dm:nostr_` thread folds into theirs, and mail queued for the npub goes to
  // the peer, over the mesh when it reaches them.
  private vouchNostrKey(npub: string, peerID: string): void {
    const thread = `dm:nostr_${npub}`;
    const chat = useChatStore.getState();
    const split =
      chat.messages[thread] !== undefined || chat.channels.includes(thread);
    const queued =
      useOutboxStore.getState().forPeer(`nostr_${npub}`).length > 0;
    if (this.nostrPubkeyToPeerID.get(npub) === peerID && !split && !queued) {
      return;
    }
    this.bindNostrPubkey(npub, peerID, true);
    useNostrKeysStore.getState().forgetClaim(npub);
    this.flushOutbox(peerID);
  }

  // Decrypt an incoming NOISE_ENCRYPTED DM. This is the path a bitchat peer's
  // messages and receipts arrive on: a bitchat NoisePayload (typed) rather than
  // raw text. Dispatches private messages to the chat store and delivery/read
  // receipts to message status, mirroring the Double Ratchet path.
  private onNoiseEncrypted(packet: Packet): void {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return;

    // Drop packets not addressed to us (relay nodes see everything in the mesh).
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;
    if (useBlockedStore.getState().isBlocked(senderID)) return;

    const opened = this.router.decryptDmUnder(
      packet,
      senderID,
      this.receiveSessions(senderID),
    );
    if (opened === null) {
      this.recoverSession(senderID);
      return;
    }
    const { payload, session } = opened;
    // Anything under the session a rekey of ours staged proves the peer read
    // msg3, so it is safe to send under now.
    if (this.pendingSwitches.get(senderID)?.session === session) {
      this.switchToStaged(
        senderID,
        payload.type !== NoisePayloadType.AUTHENTICATED_PEER_STATE,
      );
    }
    const channel = `dm:${senderID}`;

    // Identity proof. Handled before anything else in this method, because
    // every other branch below is content and this one decides who the content
    // is FROM. See core/mesh/wire/peer-state-packet.ts.
    if (payload.type === NoisePayloadType.AUTHENTICATED_PEER_STATE) {
      this.onAuthenticatedPeerState(senderID, payload.body, session);
      return;
    }
    if (payload.type === NoisePayloadType.NOSTR_KEY) {
      this.onNostrKey(senderID, payload.body, session);
      return;
    }
    if (payload.type === NoisePayloadType.NOSTR_ROUTE_EXCHANGE) {
      this.onNostrRouteExchange(senderID, payload.body, session);
      return;
    }
    if (payload.type === NoisePayloadType.DM_PREKEYS) {
      this.onDmPrekeys(senderID, payload.body);
      return;
    }
    if (payload.type === NoisePayloadType.LAN_ENDPOINT) {
      if (!this.tradesLanEndpoints(senderID, session)) return;
      const endpoint = decodeLanEndpoint(payload.body);
      // A new endpoint is a peer on a new listener, which may well have
      // forgotten ours: it gets ours again (deduplicated per endpoint, so the
      // two never trade them back and forth).
      if (endpoint !== null && this.lanDirect.offer(senderID, endpoint)) {
        this.lanEndpointSent.delete(session);
        this.sendLanEndpoint(senderID, session);
      }
      return;
    }
    if (payload.type === NoisePayloadType.RATCHET_MESSAGE) {
      this.onRatchetMessage(senderID, payload.body, session, packet.timestamp);
      return;
    }

    // A whole file, sealed to us. The two accepted values are canonicalized
    // here: 0x20 is what every current client sends and what we emit, and 0x09
    // is the value prerelease bitchat-ios builds shipped. Accepting the alias
    // costs nothing and those builds exist; emitting it is what we never do.
    if (
      payload.type === NoisePayloadType.PRIVATE_FILE ||
      payload.type === NoisePayloadType.PRIVATE_FILE_LEGACY_ALIAS
    ) {
      this.fileXfer.onSealedFile(senderID, payload.body);
      return;
    }

    // A live burst from this peer. Confidentiality and authenticity both come
    // from the Noise session it arrived in, so unlike a public burst there is
    // no separate signature to check: getting here at all proves the sender.
    if (payload.type === NoisePayloadType.VIDEO_FRAME) {
      this.liveVideo?.onPacket(senderID, channel, payload.body);
      return;
    }
    if (payload.type === NoisePayloadType.VOICE_FRAME) {
      if (!useSettingsStore.getState().liveVoiceEnabled) return;
      const burstChannel = this.voiceBurstChannel(
        payload.body,
        session,
        channel,
      );
      // Same rule as a public burst: only audible in the thread it belongs to.
      if (burstChannel === null || this.audibleChannel !== burstChannel) return;
      const player = this.ensurePttPlayer();
      if (player === null) return;
      player.handleBurstPayload(payload.body, senderID);
      this.reportPttActivity();
      return;
    }
    if (payload.type === NoisePayloadType.DELIVERED) {
      const messageId = new TextDecoder().decode(payload.body);
      if (messageId) {
        useChatStore
          .getState()
          .setMessageStatus(channel, messageId, "delivered", Date.now());
        this.resolveAcknowledged(messageId);
      }
      return;
    }
    if (payload.type === NoisePayloadType.READ_RECEIPT) {
      const messageId = new TextDecoder().decode(payload.body);
      if (messageId) {
        useChatStore
          .getState()
          .setMessageStatus(channel, messageId, "read", Date.now());
        this.resolveAcknowledged(messageId);
      }
      return;
    }
    if (
      payload.type === NoisePayloadType.GROUP_INVITE ||
      payload.type === NoisePayloadType.GROUP_KEY_UPDATE
    ) {
      // A key-sync request rides the key-update type, told apart by its
      // magic; never the invite type.
      if (
        payload.type === NoisePayloadType.GROUP_KEY_UPDATE &&
        isGroupKeySyncRequest(payload.body)
      ) {
        this.onGroupKeySyncRequest(
          payload.body,
          senderID,
          groupFingerprint(session.remoteStaticPubKey),
        );
        return;
      }
      this.onGroupState(
        payload.body,
        payload.type,
        groupFingerprint(session.remoteStaticPubKey),
      );
      return;
    }
    if (payload.type === NoisePayloadType.LOCATION_PIN) {
      this.onLocationPin(senderID, channel, payload.body);
      return;
    }
    if (payload.type === NoisePayloadType.RING) {
      this.onRing(senderID, channel, payload.body);
      return;
    }
    if (payload.type === NoisePayloadType.RING_REFUSED) {
      this.onRingRefused(senderID, payload.body);
      return;
    }
    if (payload.type === NoisePayloadType.RING_ACK) {
      this.onRingAck(senderID, payload.body);
      return;
    }
    if (payload.type !== NoisePayloadType.PRIVATE_MESSAGE) return;

    const pm = decodePrivateMessagePacket(payload.body);
    if (pm === null) return;

    // bitchat's favorite notice is control text, not a message. Acknowledged,
    // as bitchat acknowledges it, so the sender stops retrying; never shown.
    if (isFavoriteControl(pm.content)) {
      this.sendReceipt(senderID, DmPayloadType.DELIVERED, pm.messageID);
      return;
    }

    const nickname = resolveDisplayName(senderID);
    // A timer change carries no words: applied, then acknowledged below.
    const held =
      !this.receiveTimerChange(senderID, pm.timer) &&
      useChatStore.getState().addMessage({
        // Use the sender's message id so a delivery/read receipt we send back,
        // and any duplicate copy, resolves to this exact bubble on both sides.
        id: pm.messageID,
        channel,
        senderID,
        senderNickname: nickname,
        ...inboundText(pm.content, resolvePeerOwnName(senderID), nickname),
        timestampMs: packet.timestamp,
        isMine: false,
        disappearAfterMs: pm.timer?.ms,
      });

    // Ahead of the receipt, so a sender who walks off once it reads
    // "delivered" already holds the key its read receipt will come from.
    this.onDmPassed(senderID);
    // Acknowledge delivery now, even for a message the store refused (a
    // cleared thread, an expired resend), so the sender stops retrying. A read
    // receipt is owed only for a row the user can open, and only that row may
    // bring the thread back. Both ride back over the same Noise session.
    this.sendReceipt(senderID, DmPayloadType.DELIVERED, pm.messageID);
    if (!held) return;
    useChatStore.getState().addChannel(channel);
    this.pendingReadAcks.add(senderID, pm.messageID);
  }

  // A Double Ratchet message from an Airhop peer, already opened by the Noise
  // session it came in: that AEAD proved the sender and hid the ratchet header,
  // so a forgery never reaches the ratchet. It opens only under the ratchet
  // bound to that session, the one sent under or one held for stragglers, so a
  // message the peer sealed just before a rekey still opens under its own.
  private onRatchetMessage(
    senderID: string,
    body: Uint8Array,
    session: NoiseSession,
    timestampMs: number,
  ): void {
    const bound =
      this.drStates.get(senderID)?.session === session
        ? this.drStates.get(senderID)
        : this.heldSessionsOf(senderID).find((h) => h.session === session)
            ?.bound;
    if (bound === undefined) return;
    // A ratchet message under a session we seeded no ratchet for: the peer
    // proved it was Airhop before its proof reached us. A receiver ratchet
    // cannot send first, so the sender is this session's initiator, and only
    // as its responder can we seed the matching receiving side.
    if (
      bound.ratchet === null &&
      bound.role === "responder" &&
      this.registry.sessionFor(senderID) === session
    ) {
      bound.ratchet = this.seedRatchet("responder", session);
    }
    if (bound.ratchet === null) return;

    // A failure is discarded, as the Double Ratchet spec says, and the session
    // kept: the peer's own garbage, or a message key already spent. Two
    // sessions out of step heal through reapExpiredHandshakes instead.
    const couldSeal = this.canSealTo(senderID);
    let plaintext: Uint8Array;
    try {
      plaintext = ratchetDecrypt(bound.ratchet, body);
    } catch {
      return;
    }
    // The first ratchet message gave this side its sending chain: what waited
    // for it (a long DM, a token) goes now rather than at the next announce.
    if (!couldSeal && this.canSealTo(senderID)) {
      this.releaseToSession(senderID);
      this.settleProofWaiters(senderID);
    }

    const channel = `dm:${senderID}`;

    // The decrypted payload is either a message or a receipt (see dm-payload).
    const payload = decodeDmPayload(plaintext);
    if (payload === null) return;

    if (payload.type === DmPayloadType.DELIVERED) {
      useChatStore
        .getState()
        .setMessageStatus(channel, payload.messageId, "delivered", Date.now());
      this.resolveAcknowledged(payload.messageId);
      return;
    }
    if (payload.type === DmPayloadType.READ_RECEIPT) {
      useChatStore
        .getState()
        .setMessageStatus(channel, payload.messageId, "read", Date.now());
      this.resolveAcknowledged(payload.messageId);
      return;
    }

    // The packet's time is unsigned; the one under the ratchet is the
    // sender's. Held to the packet's, which the ingress checks already held to
    // this phone's clock, so a relay that delays a message and restamps the
    // packet cannot pass it off as new: dropped unacknowledged, it is resent.
    const sentAtMs = payload.sentAtMs ?? 0;
    if (Math.abs(sentAtMs - timestampMs) > PACKET_MAX_SKEW_MS) return;

    const nickname = resolveDisplayName(senderID);
    const held =
      !this.receiveTimerChange(senderID, payload.timer) &&
      useChatStore.getState().addMessage({
        // The sender's id, so a retry of an unacknowledged message lands on
        // the bubble it already has.
        id: payload.messageId,
        channel,
        senderID,
        senderNickname: nickname,
        ...inboundText(payload.text, resolvePeerOwnName(senderID), nickname),
        timestampMs: sentAtMs,
        isMine: false,
        disappearAfterMs: payload.timer?.ms,
      });

    // The key ahead of the receipt, as on the Noise path.
    this.onDmPassed(senderID);
    // Tell the sender it arrived, refused or not, as the Noise path does, and
    // owe a read receipt only for a row the user can open. Both are best-effort
    // over the same DR link.
    this.sendReceipt(senderID, DmPayloadType.DELIVERED, payload.messageId);
    if (!held) return;
    useChatStore.getState().addChannel(channel);
    this.pendingReadAcks.add(senderID, payload.messageId);
  }

  // Send a delivery/read receipt back to a message's sender over the Double
  // Ratchet link. Returns false, having sent nothing, without a session or a
  // message id, so it is safe to call optimistically.
  private sendReceipt(
    peerID: string,
    type: typeof DmPayloadType.DELIVERED | typeof DmPayloadType.READ_RECEIPT,
    messageId: string,
  ): boolean {
    if (!messageId) return false;
    // Airhop-to-Airhop: the Double Ratchet link carries receipts with forward
    // secrecy. bitchat (and any Noise-only peer) has no ratchet, so fall back to
    // a receipt over the plain Noise session in bitchat's format. The type-byte
    // values are shared (0x02 read, 0x03 delivered), so no remapping is needed.
    const state = this.ratchetFor(peerID);
    // canEncrypt, not merely "a ratchet exists". The side that ANSWERED the
    // Noise handshake is initialized as a receiver and has no sending chain
    // until the initiator's first ratchet message arrives, so encrypting would
    // throw. Read receipts are sent the moment a thread is opened, so opening a
    // DM you were invited into, before replying, is the likeliest way to get
    // here.
    if (state !== undefined && canEncrypt(state)) {
      this.sendDRMessage(peerID, encodeDmReceipt(type, messageId), state);
      return true;
    }
    return this.router.sendNoiseReceipt(peerID, type, messageId);
  }

  // Flush queued read receipts for a conversation, called when the user opens
  // it. Covers both the BLE (Double Ratchet / Noise) queue and the Nostr queue,
  // so a DM that arrived over the internet is acknowledged over the internet. A
  // receipt with no route at all waits for the peer's next one.
  sendReadReceipts(peerID: string): void {
    // Read now, on screen or from a notification, so the messages' timers
    // start (utils/message-expiry).
    useChatStore.getState().markSeen(`dm:${peerID}`, Date.now());
    const nostrPubkey = this.receiptNostrPubkey(peerID);

    // A message read after its sender left range has no mesh route for its
    // receipt, so it goes over Nostr. Only with a DM relay live: a client with
    // none publishes into a dead pool and the receipt is gone, where queued it
    // goes the moment either route returns.
    const overMesh = this.registry.isReachable(peerID);
    for (const messageId of this.pendingReadAcks.take(peerID)) {
      if (
        overMesh &&
        this.sendReceipt(peerID, DmPayloadType.READ_RECEIPT, messageId)
      ) {
        continue;
      }
      if (
        nostrPubkey !== undefined &&
        nostrPubkey.length > 0 &&
        this.dmRelaysConnected
      ) {
        this.publishNostrAck(
          nostrPubkey,
          NoisePayloadType.READ_RECEIPT,
          messageId,
        );
      } else {
        this.unroutedReadAcks.add(peerID, messageId);
      }
    }
    // In range with no session (a relaunch drops them): open one, whose
    // completion flushes what waits for it.
    if (overMesh && this.unroutedReadAcks.has(peerID)) {
      this.ensureNoiseSession(peerID);
    }

    if (nostrPubkey !== undefined) {
      // Geohash DMs ack from the per-cell identity; everything else from the
      // main Nostr identity. The two ack queues are disjoint, so flushing both
      // is safe. With no DM relay live they stay owed, for the next opening.
      this.geoChannels?.sendGeoReadReceipts(nostrPubkey);
      if (!this.dmRelaysConnected) return;
      for (const messageId of this.pendingNostrReadAcks.take(nostrPubkey)) {
        this.publishNostrAck(
          nostrPubkey,
          NoisePayloadType.READ_RECEIPT,
          messageId,
        );
      }
    }
  }

  // A deleted or blocked thread owes no receipts. Kept, its IDs would go out
  // for bubbles that no longer exist the moment a new thread opened under the
  // same peer. A Nostr sender's thread is keyed by their mapped peer ID, or by
  // `nostr_` and their pubkey (see the gift-wrap inbox).
  private dropReadAcksOfClosedThreads(channels: readonly string[]): void {
    const open = new Set(channels);
    this.pendingReadAcks.retain((peerID) => open.has(`dm:${peerID}`));
    this.unroutedReadAcks.retain((peerID) => open.has(`dm:${peerID}`));
    this.pendingNostrReadAcks.retain((pubkey) => {
      const peerID = this.nostrPubkeyToPeerID.get(pubkey);
      return (
        open.has(`dm:nostr_${pubkey}`) ||
        (peerID !== undefined && open.has(`dm:${peerID}`))
      );
    });
    // A geo DM may have been folded into its sender's durable thread.
    const chat = useChatStore.getState();
    this.geoChannels?.retainGeoReadReceipts((pubkey) =>
      open.has(chat.resolveChannel(`dm:nostr_${pubkey}`)),
    );
  }

  // Messages disappearing messages removed owe no receipt: nobody will read
  // them here. See services/message-retention.
  forgetReadAcks(messageIDs: ReadonlySet<string>): void {
    if (messageIDs.size === 0) return;
    this.pendingReadAcks.forget(messageIDs);
    this.pendingNostrReadAcks.forget(messageIDs);
    this.unroutedReadAcks.forget(messageIDs);
    this.geoChannels?.forgetGeoReadReceipts(messageIDs);
  }

  // Receipts that found no route when their thread was read, sent the moment
  // this peer has one again. bitchat-ios likewise holds a receipt until the
  // handshake completes.
  private sendUnroutedReadReceipts(peerID: string): void {
    if (!this.unroutedReadAcks.has(peerID)) return;
    if (!this.registry.isReachable(peerID)) return;
    for (const messageId of this.unroutedReadAcks.take(peerID)) {
      if (!this.sendReceipt(peerID, DmPayloadType.READ_RECEIPT, messageId)) {
        this.unroutedReadAcks.add(peerID, messageId);
      }
    }
    if (this.unroutedReadAcks.has(peerID)) this.ensureNoiseSession(peerID);
  }

  // Where a read receipt for this thread goes over Nostr: the thread is keyed
  // either by the sender's Nostr pubkey (nostr_... thread) or by a real peerID
  // whose contact, or session, gave us an npub.
  private receiptNostrPubkey(peerID: string): string | undefined {
    return peerID.startsWith("nostr_")
      ? peerID.slice("nostr_".length)
      : this.nostrAddressFor(peerID);
  }

  // The same receipts, over Nostr once a DM relay is live, for a sender still
  // out of radio range. One in range is left to sendUnroutedReadReceipts,
  // whose session is already on its way.
  private sendUnroutedReadReceiptsOverNostr(): void {
    if (!this.dmRelaysConnected) return;
    for (const peerID of this.unroutedReadAcks.keys()) {
      if (this.registry.isReachable(peerID)) continue;
      const nostrPubkey = this.receiptNostrPubkey(peerID);
      if (nostrPubkey === undefined || nostrPubkey.length === 0) continue;
      for (const messageId of this.unroutedReadAcks.take(peerID)) {
        this.publishNostrAck(
          nostrPubkey,
          NoisePayloadType.READ_RECEIPT,
          messageId,
        );
      }
    }
  }

  // Receipts owed for what arrived before this launch (or before the location
  // service was rebuilt), derived from the rows still unread rather than kept
  // as state of their own: an unread message from someone else is exactly a
  // read receipt not yet sent. Adding one already owed changes nothing.
  private oweReadReceiptsForUnread(): void {
    const { messages, unreadCounts } = useChatStore.getState();
    const blocked = useBlockedStore.getState();
    for (const [channel, count] of Object.entries(unreadCounts)) {
      if (count <= 0 || !channel.startsWith("dm:")) continue;
      const key = channel.slice("dm:".length);
      if (blocked.isBlocked(key)) continue;
      // The count covers the newest rows not ours, system lines included.
      const unread = (messages[channel] ?? [])
        .filter((m) => !m.isMine)
        .slice(-count)
        .filter((m) => m.isSystem !== true && m.ring !== true);
      for (const m of unread) {
        if (!key.startsWith("nostr_")) {
          this.pendingReadAcks.add(key, m.id);
          continue;
        }
        // The inbox it arrived on decides, not the thread: one sender may
        // write to our main identity and a cell's in the same thread.
        const pubkey = key.slice("nostr_".length);
        if (m.viaGeohash !== undefined) {
          this.geoChannels?.oweGeoReadReceipt(pubkey, m.id);
        } else {
          this.pendingNostrReadAcks.add(pubkey, m.id);
        }
      }
    }
  }

  // Build a NOISE_HANDSHAKE unicast packet from our identity.
  //
  // Unsigned at the packet layer, byte-for-byte with bitchat. The Noise XX
  // handshake authenticates each side by its static key inside msg2/msg3, so an
  // outer Ed25519 signature is redundant. It is also actively unhelpful at
  // first contact: the recipient may not have processed our ANNOUNCE yet, so it
  // may lack our signing key. Keeping these unsigned matches bitchat and avoids
  // a peer dropping a SIGNED packet whose signer it cannot verify.
  private makeHandshakePacket(
    recipientID: Uint8Array,
    payload: Uint8Array,
  ): Packet {
    return {
      type: PacketType.NOISE_HANDSHAKE,
      ttl: 7,
      flags: Flags.HAS_RECIPIENT, // directed, unsigned (matches bitchat)
      senderID: hexToBytes(this.identity.peerID),
      recipientID,
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
  }

  // An announce that stands on its own: it decodes, is fresh, names the peer
  // its Noise key derives to, and is signed by the key it carries. Nothing
  // held about the peer is consulted, so mayRelay can gate on it without
  // letting whoever announced first silence the real peer's announces.
  private authenticAnnounce(packet: Packet): AnnounceInfo | null {
    const info = decodeAnnouncePayload(packet.payload, packet.senderID);
    if (!info) return null;

    // A correctly signed, correctly key-bound announce is still replayable
    // forever if nothing bounds its age: capture one and rebroadcast it, and a
    // peer who left keeps reappearing. Both upstreams bound it (see
    // ANNOUNCE_MAX_SKEW_MS). Cheapest check here, so it goes first.
    if (!isAnnounceFresh(packet.timestamp, Date.now())) return null;

    // The claimed senderID must be the one this announce's Noise key derives
    // to, as sessionBindsTo requires of a completed Noise session. Without
    // this, senderID is just an unchecked header field: anyone could announce
    // under a victim's peerID and have the registry file their own keys under
    // it. Preimage resistance is what makes the check meaningful: an attacker
    // cannot produce a Noise key hashing to someone else's ID. bitchat rejects
    // the same case.
    if (peerIDFromNoiseKey(info.noisePubKey) !== bytesToHex(packet.senderID)) {
      return null;
    }

    // ANNOUNCE packets are self-authenticating: the signing pubkey is in the
    // TLV payload (0x03), so decode first, then verify against it.
    //
    // The signature is MANDATORY. Verifying only when the sender set the
    // SIGNED flag would let the sender opt out of being checked, and an
    // unsigned announce would write its keys into the registry. verifyPacket
    // already returns false when SIGNED is clear, so one unconditional call
    // covers both "no signature" and "bad signature", which bitchat refuses
    // too.
    return verifyPacket(packet, info.signingPubKey) ? info : null;
  }

  private onAnnounce(packet: Packet, linkID: string): void {
    const info = this.authenticAnnounce(packet);
    if (info === null) return;
    const peerID = bytesToHex(packet.senderID);

    // Ours: an echo, or this identity running on another phone.
    if (peerID === this.identity.peerID) {
      this.noteOwnAnnounce(packet);
      return;
    }

    // A blocked peer's announces still resolve transport-level routing
    // (below) so a Block doesn't itself break the mesh for other peers
    // relaying through us, but they're kept out of the peer store entirely
    // so the Mesh tab never learns they're nearby.
    const isBlocked = useBlockedStore.getState().isBlocked(peerID);

    // ANNOUNCE is flood-broadcast with TTL 7, so `linkID` is the link the packet
    // ARRIVED on, which is the relay's link, not the originator's, for anything
    // more than one hop away. Only a packet still carrying the full TTL came
    // straight from its sender.
    //
    // A link binds to one peer, so binding it to a relayed announce would
    // overwrite its real owner (breaking disconnect cleanup and mis-attributing
    // RSSI), and the reverse binding would send a handshake for a peer who is
    // not on that link down it, where it never completes. bitchat applies the
    // same max-TTL rule before binding an address to a peer.
    //
    // TTL is a plaintext header field an attacker sets to whatever it likes,
    // though. Taken at face value, one hostile peer over one real link could
    // announce unlimited identities that all look directly connected, each
    // overwriting the link's binding, and each immune to the eviction that
    // spares direct peers, so a flood of invented peers would outlast the caps
    // meant to bound it.
    //
    // So a link binds to the first peer that announces directly on it, and a
    // later claim from a different peer ID on that same link is treated as
    // relayed rather than direct. bitchat rejects this case outright.
    // Downgrading rather than dropping is the gentler equivalent: the announce
    // is still useful topology, it simply does not earn direct standing.
    //
    // And only over a link still held: an announce that arrives after its link
    // closed says nothing about who is in range now.
    const boundPeer = this.links.peerOf(linkID);
    const isDirectAnnounce =
      packet.ttl === ANNOUNCE_TTL &&
      this.links.kindOf(linkID) !== undefined &&
      (boundPeer === undefined || boundPeer === peerID);

    // The pin is decided here, before anything is written: an announce whose
    // signing key contradicts the one we already hold for this peer is refused
    // whole, nickname and Nostr key included. Consulting the saved contact is
    // what makes a restart safe: the registry starts empty, and without it
    // whoever announced a contact's ID first would be pinned as them.
    //
    // What cannot be settled from here is which of two keys is right when
    // nobody has proven or verified the one we hold: an announce pinned first,
    // or a contact's key from a link card, may be the forgery. A session
    // settles it, so a direct announce opens one: only the holder of the Noise
    // private key completes it, and its 0x21 proof then replaces the wrong key
    // (onAuthenticatedPeerState).
    const held = this.knownSigningKey(peerID);
    if (held !== undefined && !equalBytes(held, info.signingPubKey)) {
      const settled =
        this.registry.provenSigningKey(peerID) !== undefined ||
        isVerified(useContactsStore.getState().getContact(peerID));
      if (settled) {
        this.warnOfRefusedSigningKey(peerID, info.signingPubKey);
      } else if (isDirectAnnounce) {
        this.ensureNoiseSession(peerID);
      }
      return;
    }
    this.gossip.track(packet);
    // An older announce relayed in after a newer one (a slower path, a sync
    // reply) still says the peer is about, but its name and capabilities are
    // out of date: the newest one the gossip store holds speaks for them.
    const newest = this.gossip.newestAnnounce(peerID);
    const shown =
      newest !== undefined && newest.timestamp > packet.timestamp
        ? (decodeAnnouncePayload(newest.payload, newest.senderID) ?? info)
        : info;

    // A link dialed at a peer's address is that peer's or nobody's. Proven, it
    // joins the registry here; one whose announce names anyone else is being
    // closed, and gives them no standing.
    const verdict =
      packet.ttl === ANNOUNCE_TTL
        ? this.lanDirect.judge(linkID, peerID)
        : "other";
    if (verdict === "proven") {
      this.links.open("lan", linkID);
      this.lan.setLinkCount(this.links.size("lan"));
    }
    const direct =
      (isDirectAnnounce || verdict === "proven") && verdict !== "refused";
    if (direct) {
      const newNeighbor = !this.links.directPeers().includes(peerID);
      // The binding is what lets a send prefer the higher-throughput radio for
      // attachments and ratchet messages.
      this.links.bind(linkID, peerID);
      if (verdict === "proven") this.greetLanLink(linkID);
      else if (this.links.kindOf(linkID) === "lan") {
        this.lanDirect.onLanLinkBound(peerID, linkID);
      }
      if (newNeighbor) this.scheduleInitialSync(peerID);
      // Direct standing follows the LINK, not the announce that revealed it.
      // Inferred from packet.ttl alone it would depend on which announce
      // happened to arrive first, so a genuine neighbor could be recorded as
      // indirect and then trimmed out of the radar by a flood of invented
      // peers. A held link is physical and cannot be claimed by anybody else.
      usePeerStore.getState().setDirect(peerID, true);
    }

    // Update the core registry (used by MessageRouter for transport selection).
    // No Nostr key: an announce never carries one, and a peer's arrives inside
    // its session (onNostrKey).
    const firstPin = this.registry.pinnedSigningKey(peerID) === undefined;
    this.registry.update({
      peerID,
      noisePubKey: info.noisePubKey,
      signingPubKey: info.signingPubKey,
      nickname: shown.nickname,
      capabilities: shown.capabilities,
      bridgeGeohash: shown.bridgeGeohash,
      // undefined preserves whatever the registry already knows. A relayed
      // announce must never *demote* a genuinely direct peer. Only an actual
      // link drop does that, via markIndirect on linkDisconnected. (The flood
      // router delivers whichever copy arrives first, so a relayed copy can
      // easily precede the direct one.)
      isDirect: direct ? true : undefined,
    });
    if (direct) this.registry.markDirect(peerID);
    // Sync replies refused for want of this key sit in the declined list, whose
    // IDs go into our filters, so no peer would offer that history again for
    // the 6 h window, not even its author. Dropping them lets the next round
    // backfill it, under the same packet IDs, so the flood router must forget
    // them too.
    if (firstPin) {
      this.floodRouter.forget(this.gossip.forgetDeclinedFrom(peerID));
    }

    // Update the Zustand peer store (drives the Mesh tab UI), skipped for a
    // blocked peer so they never appear in the list/radar view.
    if (!isBlocked) {
      usePeerStore.getState().upsertPeer({
        peerID,
        nickname: shown.nickname,
        lastSeenMs: Date.now(),
        noisePubKeyHex: bytesToHex(info.noisePubKey),
        // Carried through so the radar can protect real neighbors when it has
        // to trim, and shows one present between its announces: an announce
        // relayed across the mesh is cheap to fake in bulk, a link we hold is
        // not. The link, not this announce: a relayed copy that beat the direct
        // one says nothing about a link still held.
        isDirect: this.links.hasPeer(peerID),
        // Relay nodes announce like anyone else, so without this they sit in
        // the Mesh tab as a person who never replies. Both written on every
        // announce, absent ones included, so a node that stops claiming the
        // role is a person again on its next one.
        isRelay: shown.isRelay,
        firmwareVersion: shown.firmwareVersion,
        // On every announce, not only when a proof lands: this store evicts a
        // peer quiet for a minute, and the session and its proof outlive that.
        acceptsRing: this.registry.hasAuthenticatedCapability(
          peerID,
          Capability.ring,
        ),
      });
      // This peer is reachable again: deliver anything we owe them. Covers the
      // ordinary case of someone walking back into range.
      this.flushOutbox(peerID);
      // A kept session never completes a handshake again, which is the other
      // thing that releases what they are owed.
      this.flushPendingGroupInvites(peerID);
      // And hand them any envelopes we're carrying for third parties.
      this.sprayCourierTo(peerID, direct);
      // A new neighbor is also a new carrier for mail we owe people nobody here
      // reaches.
      if (direct) this.courierQueuedMail();
      // A saved contact on a link we hold gets a session now rather than on
      // the first message, so everything a session proves (signing key, ring
      // grant, private media) holds before either side types. bitchat opens
      // one on the same edge for a peer whose announce hints at private
      // media; a contact is the better gate, since an announce is free to
      // mint. Direct only: a flooded msg1 to every contact on the mesh would
      // cost a room what the announce throttle saves it.
      if (direct && hasKeys(useContactsStore.getState().getContact(peerID))) {
        this.ensureNoiseSession(peerID);
      }
      this.reproveRingGrant(peerID);
    }
  }

  // A peer published the set of packet IDs it already has. Replay anything we
  // hold that's missing from their filter, so a peer returning from out of
  // range catches up instead of silently missing that history.
  //
  // Replies go ONLY down the link the request arrived on: the requester is the
  // one catching up, and broadcasting replays to everyone would turn one
  // rejoining peer into a mesh-wide storm. The flood router's dedupe drops any
  // replay the requester turns out to already hold (GCS filters allow false
  // positives, never false negatives, so we may over-send slightly, never
  // under-send).
  //
  // The answer can replay the whole store, so only a request that is plainly
  // the link peer's own is answered, as bitchat-ios answers: link-local (ttl 0;
  // one with headroom was crafted or relayed), from the peer this link is bound
  // to, and signed by it. The budget is then that peer's alone. Neither
  // implementation sends a request before verifying the far side's announce,
  // which is what binds the link, so this refuses nothing either sends.
  private onRequestSync(packet: Packet, linkID: string): void {
    if (packet.ttl !== 0 || this.isRequestSyncForAnother(packet)) return;
    const senderID = bytesToHex(packet.senderID);
    const linkPeer = this.links.peerOf(linkID);
    if (linkPeer !== senderID) return;
    if (!this.senderIsAuthentic(packet, senderID)) return;

    // Packets come back ttl 0 and IS_RSR-tagged (set by handleFilter), so they
    // stop at the requester instead of being re-flooded mesh-wide, and so the
    // requester can tell they are the answer to its own question.
    const missing = this.gossip.handleFilter(packet, senderID);
    if (missing.length === 0) return;

    // A replayed board post or group message can outgrow a Bluetooth frame,
    // and the requester reassembles it under the same solicitation (see
    // onReassembled).
    for (const pkt of missing) void this.sendPacketOnLink(linkID, pkt);
  }

  // A sync request addressed to another phone. bitchat-ios sends one down
  // every link when it holds none to its addressee, and answering it would
  // replay a whole store to a peer that asked someone else. A request for
  // everyone stays everyone's.
  private isRequestSyncForAnother(packet: Packet): boolean {
    return (
      packet.type === PacketType.REQUEST_SYNC &&
      !isBroadcast(packet) &&
      !isForMe(packet, hexToBytes(this.identity.peerID))
    );
  }

  // ---- Courier: store-and-forward for peers we can't reach directly ----

  // How many couriers one message is deposited with. Distinct from the spray
  // budget stamped on the envelope (COURIER_INITIAL_COPIES), despite both being
  // four: this bounds how many neighbors are asked to carry, that bounds how
  // far each copy travels.
  private static readonly MAX_COURIERS_PER_MESSAGE = 4;

  // Message IDs parked as a kind-1401 drop, with that drop's expiry, so the
  // outbox sweep republishes only once the parked copy has lapsed: the outbox
  // outlives a drop by six days. Cleared on a failed publish so the next pass
  // retries. A duplicate after a relaunch collapses on message id like any
  // courier copy.
  private readonly droppedToRelay = new Map<string, number>();

  // The kind-1401 subscription and the UTC day its tag set was built for.
  private courierDropSub: { close: () => void } | null = null;
  private courierDropDay = -1;

  // Message IDs already opened out of a courier envelope, so the redundant
  // copies spray-and-wait exists to create collapse into one message. Kept
  // across launches for an envelope's lifetime: the relay drop subscription
  // replays the last day on every open, and each replay would otherwise be
  // filed and acknowledged again.
  private readonly openedCourierIDs = new ProcessedEvents(
    "courier",
    ENVELOPE_TTL_MS / 1000,
  );

  // Couriers each outgoing message was given to, and when that round began,
  // keyed by message id. Sealing is randomized and CourierStore.deposit merges
  // only identical bytes, so without this the retry sweep would hand a fresh
  // envelope to the same carriers every pass, exhausting their per-depositor
  // quota (2 for a non-contact), after which every later deposit from this
  // device is refused for every recipient. A round lasts one envelope lifetime
  // and takes at most MAX_COURIERS_PER_MESSAGE carriers; mail still queued after
  // that starts a fresh round, since every copy of the last one has expired.
  private readonly courieredTo = new Map<
    string,
    { startedAtMs: number; couriers: Set<string> }
  >();

  // Seal a DM to a peer we can't currently reach and hand it to the mesh.
  // Returns false when nothing actually took a copy, so the caller can fall back
  // to the local outbox and the composer does not claim a carrier it never had.
  private sendViaCourier(
    recipientPeerID: string,
    text: string,
    messageID: string,
  ): boolean {
    // Sealing is to their static Noise key; without it there is no envelope to
    // build.
    const noisePub = this.courierSealKey(recipientPeerID);
    if (noisePub === undefined) return false;
    if (this.timerChangeHeld(recipientPeerID, messageID)) return false;

    // Refuse when nobody can carry it, rather than reporting success.
    //
    // An envelope is held by peers; with no courier to address it to there is
    // nothing to hold it, and nothing re-originates it later, so true here
    // would show "carried by a friend" for a message no friend received.
    // bitchat filters couriers to connected peers and refuses the same way.
    const now = Date.now();
    const prior = this.courieredTo.get(messageID);
    const round =
      prior !== undefined && now - prior.startedAtMs < ENVELOPE_TTL_MS
        ? prior
        : { startedAtMs: now, couriers: new Set<string>() };
    const already = round.couriers;
    const couriers = this.courierCandidates()
      .filter((p) => !already.has(p))
      .slice(0, MeshService.MAX_COURIERS_PER_MESSAGE - already.size);
    // A relay drop needs no courier, and matters most when nobody is in range,
    // so it is decided independently of `couriers`. Captured rather than
    // re-read at the publish below, so the two cannot disagree if anything is
    // ever awaited between them.
    const relayClient =
      this.dmRelaysConnected && (this.droppedToRelay.get(messageID) ?? 0) <= now
        ? this.nostrClient
        : null;
    if (couriers.length === 0 && relayClient === null) return false;

    // The envelope carries a typed private message, not raw text: bitchat
    // refuses a courier envelope whose plaintext is any other Noise payload.
    //
    // It also carries the message ID, which is what makes the rest work: the
    // recipient can dedupe the redundant copies spray-and-wait exists to create,
    // and the outbox entry can be resolved by an ordinary receipt.
    const inner = encodeNoisePrivateMessage(
      messageID,
      text,
      this.wireTimerFor(recipientPeerID, messageID),
    );
    // A PrivateMessagePacket caps content at 255 bytes, and bitchat's does too,
    // so an oversized message has no courier representation on either side.
    // Refusing leaves it queued, which is honest, rather than sealing something
    // no recipient can read.
    if (inner === null) return false;

    try {
      // Prefer a forward-secret v2 seal when we hold a prekey bundle for them:
      // target a one-time prekey instead of their long-lived static key. Falls
      // back to a v1 static seal when we have no bundle.
      const prekey = this.peerPrekeys.assign(noisePub, messageID) ?? undefined;
      const ciphertext = noiseXSeal(
        this.identity.noiseStaticPrivKey,
        prekey?.publicKey ?? noisePub,
        inner,
        sealPrologue(prekey?.id),
      );
      const envelope: SealedEnvelope = {
        // Tag is derived from the recipient's STATIC key + today's epoch day, so
        // carriers can match deliveries without learning who it is for (v1 and
        // v2 share the same routing tag).
        recipientTag: computeRecipientTag(noisePub),
        // The envelope's expiry is on the wire, and every carrier applies its
        // own policy to it. bitchat rejects anything past 24h + 1h slack, so a
        // longer stamp is not a longer life, it is an envelope no bitchat device
        // will carry at all. The outbox keeps retrying for 7 days regardless;
        // this only bounds how long a third party holds a copy for us.
        expiryMs: Date.now() + ENVELOPE_TTL_MS,
        // The FULL budget to every courier, as bitchat hands it. Splitting it
        // across couriers instead looks
        // conservative and is not: three couriers would get one copy each, a
        // budget below two cannot be sprayed, and the busier the room the less
        // the mail travels.
        //
        // Safe because CourierStore.deposit collapses identical ciphertext and
        // raises a budget only before the first spray, so copies merge downward
        // wherever carriers meet rather than multiplying. The two belong
        // together; neither is correct alone.
        copies: COURIER_INITIAL_COPIES,
        ciphertext,
        prekeyID: prekey?.id,
      };
      const payload = encodeEnvelopePayload(envelope);
      // One directed copy per courier, remembered so a later sweep reaches
      // somebody new rather than the same carriers. Reserved on offer, so a
      // sweep landing while writes are in flight cannot pick past the cap, and
      // released on refusal: a peer whose write failed would otherwise be
      // skipped for the whole round and the copy placed with nobody.
      this.courieredTo.set(messageID, round);
      for (const courier of couriers) {
        already.add(courier);
        void this.sendCourierPayloadTo(payload, courier).then((ok) => {
          if (!ok) already.delete(courier);
        });
      }

      // And park a copy on the relays, so delivery stops requiring a carrier to
      // bump into the recipient. bitchat parks and polls these too, so this is
      // also what makes mail parked FOR an Airhop user collectable.
      //
      // copies: 1. A relay copy is carry-only (it goes to the recipient, not
      // to another carrier), so it must never arrive with a spray budget and
      // start a second branch. Same routing tag as the mesh copy, and the
      // recipient collapses both on the sender's message id.
      if (relayClient !== null) {
        // Capped like every other session set here: nothing else removes an
        // entry, and a phone often out of range of its contacts keeps adding.
        // Deleted first so a renewed drop moves to the newest end, and the cap
        // evicts the oldest drop rather than the one just refreshed.
        this.droppedToRelay.delete(messageID);
        this.droppedToRelay.set(messageID, envelope.expiryMs);
        if (this.droppedToRelay.size > MAX_REMEMBERED_IDS) {
          const oldest = this.droppedToRelay.keys().next().value;
          if (oldest !== undefined) this.droppedToRelay.delete(oldest);
        }
        void publishCourierDrop({ ...envelope, copies: 1 }, relayClient).catch(
          () => {
            // No relay accepted it. Forget the record so the next sweep retries
            // rather than treating an unsent drop as sent.
            this.droppedToRelay.delete(messageID);
          },
        );
      }

      // TRUE means a courier took it, nothing else. The caller renders this as
      // "Carried by a friend", which a parked drop has not earned: nobody
      // carried that copy and it never touched the mesh. With no courier in
      // range the queued notice is the accurate answer, since the drop stays
      // best-effort and unacknowledged until a receipt returns.
      return couriers.length > 0;
    } catch {
      return false;
    }
  }

  // The static key to seal a peer's courier mail to, whether or not they are
  // reachable: the key an announce pinned, else a saved contact's, as
  // bitchat-ios reads its favorites. A contact's
  // key must derive to the ID, as for contactSigningKey.
  private courierSealKey(peerID: string): Uint8Array | undefined {
    const pinned = this.registry.noiseKeyFor(peerID);
    if (pinned !== undefined) return pinned;
    const noise = useContactsStore
      .getState()
      .getContact(peerID)?.noisePubKeyHex;
    if (noise === undefined || !HEX_32.test(noise)) return undefined;
    const key = hexToBytes(noise);
    return peerIDFromNoiseKey(key) === peerID ? key : undefined;
  }

  // Hand one envelope to ONE named peer.
  //
  // Directed, not broadcast, for three reasons: bitchat refuses any envelope not
  // addressed to it, the deposit quota is per depositor so a broadcast charges
  // one deposit against every peer in range, and a broadcast reveals to everyone
  // in earshot that this device is couriering.
  //
  // Flood-originated as well as written down the direct link, because a courier
  // may be several hops away. The recipient field stops relays depositing it.
  // Resolves TRUE only when the envelope went out over a link held to that
  // exact peer and the transport accepted it. A speculative flood toward a peer
  // several hops away resolves FALSE, which is not a failure but the signal to
  // keep carrying: a multi-hop send has nothing to acknowledge it, as bitchat
  // also treats it.
  // `via` names the link, for a write that must go down a proven one.
  private async sendCourierPayloadTo(
    payload: Uint8Array,
    peerID: string,
    via: Link | undefined = this.links.linkFor(peerID),
  ): Promise<boolean> {
    const packet: Packet = {
      type: PacketType.COURIER_ENV,
      ttl: 7,
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: hexToBytes(peerID),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.floodRouter.originate(packet);

    // Straight down the link when we hold one, so the common case is one write
    // rather than a flood. A full envelope passes a Bluetooth frame, and one
    // written whole there is refused by the far side, so the mail would be
    // deleted as handed over when nobody holds it.
    if (via !== undefined) return this.sendPacketOnLink(via.id, packet);
    // No direct link: let the flood carry it to them. Speculative, so it is
    // never reported as a handover however many links took the bytes.
    this.broadcastPacket(packet);
    return false;
  }

  // Peers that could carry mail for someone else right now: directly linked,
  // announced, and with a Noise key we can charge a deposit against.
  // Never a blocked peer: an announce binds their link again after the block
  // unbinds it, and handing them our mail is the opposite of what was asked.
  private courierCandidates(): string[] {
    const blocked = useBlockedStore.getState();
    return this.links
      .directPeers()
      .filter(
        (p) =>
          this.registry.get(p)?.noisePubKey !== undefined &&
          !blocked.isBlocked(p),
      );
  }

  // An envelope arrived. Either it's addressed to us (open and deliver), or we
  // carry it onward for whoever it belongs to.
  private onCourierEnvelope(packet: Packet): void {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return;

    // Addressed to us, or it is not ours to open OR to carry.
    //
    // Envelopes are directed (see sendCourierPayloadTo), and relays see them
    // in passing because they are flooded. Without this check every peer along
    // the path would deposit a copy: the same deposit charged against the
    // depositor once per listener, the pool filled with mail nobody chose to
    // carry, and the sender's metadata handed to everyone in earshot rather
    // than to the couriers it picked. bitchat gates identically, at the top of
    // its own handler.
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;

    // Is it ours? Any of the three days' tags, or mail sealed across a UTC day
    // boundary is carried around instead of opened.
    const tags = candidateTags(
      x25519.getPublicKey(this.identity.noiseStaticPrivKey),
    );
    const env = decodeEnvelopePayload(packet.payload);
    if (env === null) return;

    const isForUs = tags.some((tag) =>
      tag.every((b, i) => b === env.recipientTag[i]),
    );

    if (isForUs) {
      this.openCourierEnvelopeForUs(env, courierSentAtMs(env.expiryMs));
      return;
    }

    // Not ours: carry it, but only for a depositor who has proven who they are.
    //
    // The quota is charged to `packet.senderID`, an unauthenticated header
    // field. Unverified, any peer in range could put a known peer's ID on an
    // envelope and spend that peer's storage allowance, or, at the favorite
    // tier, a contact's larger one.
    //
    // bitchat gates the same way, before its store is touched.
    if (!this.senderIsAuthentic(packet, senderID)) return;

    // Contacts get the larger quota; everyone else the smaller one, so an
    // unknown peer can't fill our storage.
    const depositorPub = this.registry.get(senderID)?.noisePubKey;
    if (!depositorPub) return; // unknown depositor: no quota to charge
    const isContact =
      useContactsStore.getState().getContact(senderID) !== undefined;
    this.courier.deposit(
      packet.payload,
      depositorPub,
      isContact ? "favorite" : "verified",
    );
  }

  // Open an envelope addressed to us and render it, whichever way it arrived.
  // Shared by the mesh path (a directed COURIER_ENV) and the relay path (a
  // kind-1401 drop), because everything after "this one is ours" is identical:
  // dedupe on the SENDER's message id, the block check against the key the
  // envelope authenticates, the receipt over both transports, and the one-time
  // prekey burn.
  //
  // `sentAtMs` only places the bubble in the thread.
  private openCourierEnvelopeForUs(
    env: SealedEnvelope,
    sentAtMs: number,
  ): void {
    // v2 envelopes seal to one of our one-time prekeys; v1 to our static key.
    const openKey =
      env.prekeyID !== undefined
        ? this.localPrekeys.privForId(env.prekeyID)
        : this.identity.noiseStaticPrivKey;
    if (openKey === null) return; // prekey unknown/expired: cannot open
    try {
      const { plaintext, senderStaticPubKey } = noiseXOpen(
        openKey,
        env.ciphertext,
        sealPrologue(env.prekeyID),
      );
      // Burn the one-time prekey the moment it has opened anything, before a
      // block, type or dedupe check can return: a later copy of a message
      // already read would otherwise leave its key live, able to open that
      // ciphertext for as long as the phone keeps it. bitchat-ios marks it
      // consumed inside the open for the same reason. A copy opened under a
      // key already spent changes no bundle, so it floods none.
      if (
        env.prekeyID !== undefined &&
        this.localPrekeys.consume(env.prekeyID)
      ) {
        // The held bundle now advertises a spent key, so this is the one path
        // that must mint a new packet rather than re-send the current one.
        this.emitPrekeyBundle(true);
      }
      // Identify the sender from the key the envelope authenticates, not from
      // the packet header, which names whoever relayed it to us.
      const fromPeerID = peerIDFromNoiseKey(senderStaticPubKey);
      if (useBlockedStore.getState().isBlocked(fromPeerID)) return;

      // The plaintext is a typed Noise payload, exactly as bitchat seals it, and
      // anything but a private message has nothing useful to render.
      const typed = decodeNoisePayload(plaintext);
      if (typed === null || typed.type !== NoisePayloadType.PRIVATE_MESSAGE) {
        return;
      }
      const pm = decodePrivateMessagePacket(typed.body);
      if (pm === null) return;

      // Dedupe on the message ID the SENDER chose, not on anything about this
      // envelope.
      //
      // Spray-and-wait deliberately puts several copies on the mesh, each
      // resealed by its carrier with a fresh timestamp, so no envelope-derived
      // identity can collapse them. Building the id from the relaying
      // carrier's clock gives four carriers four identical bubbles for one
      // message, and never collapses a courier copy against the direct copy,
      // which arrives under the sender's id. Both are one comparison here.
      if (this.openedCourierIDs.has(pm.messageID)) return;
      this.openedCourierIDs.add(pm.messageID);

      const channel = `dm:${fromPeerID}`;
      // Only a row the user can open may bring a deleted thread back.
      const held =
        !this.receiveTimerChange(fromPeerID, pm.timer) &&
        useChatStore.getState().addMessage({
          id: pm.messageID,
          channel,
          senderID: fromPeerID,
          disappearAfterMs: pm.timer?.ms,
          senderNickname: resolveDisplayName(fromPeerID),
          ...inboundText(
            pm.content,
            resolvePeerOwnName(fromPeerID),
            resolveDisplayName(fromPeerID),
          ),
          timestampMs: sentAtMs,
          isMine: false,
        });
      if (held) {
        useChatStore.getState().addChannel(channel);
        this.pendingReadAcks.add(fromPeerID, pm.messageID);
      }
      // Acknowledge it, or the sender's outbox re-sends a message that did
      // arrive on every sweep for as long as the entry lives. Both routes are
      // tried because neither is reliable here: the mesh receipt needs a
      // session with someone who is by definition out of range, and the Nostr
      // one needs their npub and a relay. Whichever lands clears the sender's
      // hourglass.
      this.sendReceipt(fromPeerID, DmPayloadType.DELIVERED, pm.messageID);
      const senderNpub = this.nostrAddressFor(fromPeerID);
      if (senderNpub !== undefined) {
        this.publishNostrAck(
          senderNpub,
          NoisePayloadType.DELIVERED,
          pm.messageID,
        );
      }
    } catch {
      // Not actually decryptable by us: a tag collision. Drop it.
    }
  }

  // Hand carried envelopes to a peer whose announce we just heard, or whose
  // link a handshake just proved.
  //
  // A peer on a link a handshake proved gets two distinct operations, never
  // merged, both written down that link:
  //
  //   1. HANDOVER  mail addressed to this peer. They are the destination, so
  //      the copy carries no spray budget and the envelope is retired once it
  //      lands. Budget-independent: an envelope down to its last copy is
  //      exactly the one a carrier standing next to the recipient must still
  //      hand over.
  //   2. SPRAY     mail for somebody else, offered to them as another carrier.
  //      Half the remaining budget, once per peer.
  //
  // Both commit only after the transport confirms, which is why neither loop
  // mutates the store directly.
  //
  // Anyone else, heard through relays or on a link no handshake has proved (a
  // direct announce can be replayed onto someone else's link), gets their own
  // mail flooded toward them, at most once per envelope per cooldown, and it
  // stays carried, since nothing acknowledges a flood. Never a spray: no budget
  // would ever be spent, and every peer within seven hops would end up carrying
  // a copy. A direct peer owed anything is then asked for the handshake that
  // proves its link (noteLinkProven).
  private sprayCourierTo(peerID: string, isDirectAnnounce: boolean): void {
    const peer = this.registry.get(peerID);
    if (!peer?.noisePubKey) return;
    const peerPub = peer.noisePubKey;
    const tags = candidateTags(peerPub);
    const proven = isDirectAnnounce
      ? this.links.provenLinkFor(peerID)
      : undefined;

    if (proven === undefined) {
      for (const env of this.courier.offerRemoteHandover(tags)) {
        void this.sendCourierPayloadTo(encodeEnvelopePayload(env), peerID);
      }
      const owed =
        isDirectAnnounce &&
        (this.courier.offerHandover(tags).length > 0 ||
          this.courier.offerSpray(peerPub).length > 0);
      if (owed) {
        // A session can outlive the link it was made on, so one already held
        // is run again, as a rekey, rather than trusted for this link.
        this.initiateHandshake(
          peerID,
          this.registry.sessionFor(peerID) !== undefined,
        );
      }
      return;
    }

    for (const env of this.courier.offerHandover(tags)) {
      const payload = encodeEnvelopePayload(env);
      void this.sendCourierPayloadTo(payload, peerID, proven).then(
        (delivered) => {
          // Only a write accepted onto THIS peer's link retires the envelope. A
          // refusal leaves it carried for the next encounter. Accepted means
          // queued: a link lost before that queue drains loses this copy, and
          // the sender's outbox, which keeps the message until a receipt, is
          // what covers it.
          if (delivered) this.courier.commitHandover(env.ciphertext);
        },
      );
    }

    for (const env of this.courier.offerSpray(peerPub)) {
      const payload = encodeEnvelopePayload(env);
      void this.sendCourierPayloadTo(payload, peerID, proven).then(
        (delivered) => {
          // Same rule for the budget: spent only if the copy left the device,
          // so a full GATT queue costs this branch nothing and the peer stays
          // eligible for the next encounter.
          if (delivered) {
            this.courier.commitSpray(peerPub, env.ciphertext, env.copies);
          }
        },
      );
    }
  }

  // Whether a LEAVE came from the peer it names. Unverified, anyone could forge
  // one with a victim's senderID and drop them from every Mesh tab; bitchat
  // requires a signature too.
  private leaveIsAuthentic(packet: Packet): boolean {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return false;
    return this.senderIsAuthentic(packet, senderID);
  }

  // A peer is leaving (app closed, panic wipe, radio off): drop it now rather
  // than after the 60s reachability TTL.
  private onLeave(packet: Packet): void {
    // Checked here as well as before the relay in handleFrame. The two guards
    // answer different questions ("may this be forwarded" and "may this evict
    // someone") and a signature check on a packet sent once per departure is
    // free, so neither has to trust the other's discipline to stay correct.
    if (!this.leaveIsAuthentic(packet)) return;
    const senderID = bytesToHex(packet.senderID);

    // BLE only: a WiFi or LAN binding is cleared by that socket's own
    // disconnect, which is what actually ends it.
    this.links.unbind(senderID, "ble");
    this.registry.markIndirect(senderID);
    usePeerStore.getState().removePeer(senderID);

    // Retire the Noise session too.
    //
    // A LEAVE is a deliberate shutdown, not a link that dropped. The peer tears
    // its own session down on the way out, so keeping ours means the next DM is
    // sealed under a session that no longer exists on the other side: it is
    // encrypted, transmitted, silently discarded on arrival, and reported as
    // sent. Clearing it makes the next message re-handshake, or fall through to
    // the courier if they are really gone.
    //
    // Only on an explicit LEAVE. An ordinary disconnect keeps the session on
    // purpose, because resuming one is far cheaper than a fresh handshake and
    // radios drop links constantly.
    //
    // And the ratchet seeded from it: DMs use the ratchet before any session
    // lookup, so a stale one would seal the next message to state that side no
    // longer has, after a restart or a transfer alike. Sessions held for
    // stragglers go too: nothing more is coming under them.
    this.dropSessionsOf(senderID);
    this.ringGrantProven.delete(senderID);
  }

  // Tell nearby peers we're going away, so we disappear from their Mesh tab at
  // once rather than lingering until our announce expires.
  private sendLeave(): void {
    const packet: Packet = {
      type: PacketType.LEAVE,
      ttl: 3, // presence news is local; no need to flood the whole mesh
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(8), // broadcast
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: new Uint8Array(0),
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);

    void this.links.broadcast(bytesToBase64(encodePacket(packet)));
  }

  // A second after a peer's first link binds: long enough for our announce-back
  // to bind us on their side, which a request needs before it is answered.
  private scheduleInitialSync(peerID: string): void {
    if (this.initialSyncTimers.has(peerID)) return;
    const timer = setTimeout(() => {
      this.initialSyncTimers.delete(peerID);
      if (this.links.directPeers().includes(peerID)) {
        this.gossip.requestNow(peerID);
      }
    }, INITIAL_SYNC_DELAY_MS);
    this.initialSyncTimers.set(peerID, timer);
  }

  // Whether a broadcast really came from the peer it names. `senderID` is a
  // plaintext header anyone in range can set, so only an Ed25519 signature
  // against the key knownSigningKey holds for that peer counts. No signature or
  // no known key fails, as in bitchat-ios; relaying is separate, since a node
  // forwards bytes it cannot yet check.
  private senderIsAuthentic(packet: Packet, senderID: string): boolean {
    if ((packet.flags & Flags.SIGNED) === 0) return false;
    const key = this.knownSigningKey(senderID);
    return key !== undefined && verifyPacket(packet, key);
  }

  // Whether anything this peer signs could pass senderIsAuthentic, for a
  // decision taken before there is a signature to check.
  private hasSigningKeyFor(peerID: string): boolean {
    return this.knownSigningKey(peerID) !== undefined;
  }

  // Which signing key speaks for a peer, strongest source first: one it proved
  // inside a Noise session, then a saved contact's (whether or not a human
  // verified it), then whatever the first announce pinned. Never TTL-bound:
  // reachability says nothing about identity, and gossip replays a message
  // for 6 h after its author's last announce.
  //
  // A contact's key outranks the announce pin because onAnnounce never pins
  // one that contradicts it, which is what keeps someone announcing first
  // after a restart from speaking for a contact. A proof outranks a contact's
  // key because an unverified one may have come from a forged link card; a
  // proof contradicting a verified one is refused before it gets here
  // (onAuthenticatedPeerState).
  //
  // Strangers get no durable tier: a record of everyone met is what the
  // design avoids, so their pins go with a restart or an eviction.
  private knownSigningKey(peerID: string): Uint8Array | undefined {
    return (
      this.vouchedSigningKey(peerID) ?? this.registry.pinnedSigningKey(peerID)
    );
  }

  // The same, less the announce pin: a key something other than an announce
  // stands behind.
  private vouchedSigningKey(peerID: string): Uint8Array | undefined {
    return (
      this.registry.provenSigningKey(peerID) ?? this.contactSigningKey(peerID)
    );
  }

  // A saved contact's signing key, when the record is whole enough to trust:
  // 64 hex characters, and a Noise key (if stored) that derives to the ID.
  private contactSigningKey(peerID: string): Uint8Array | undefined {
    const contact = useContactsStore.getState().getContact(peerID);
    if (contact === undefined) return undefined;
    const noise = contact.noisePubKeyHex;
    if (
      noise.length > 0 &&
      (!HEX_32.test(noise) || peerIDFromNoiseKey(hexToBytes(noise)) !== peerID)
    ) {
      return undefined;
    }
    const signing = contact.signingPubKeyHex;
    return HEX_32.test(signing) ? hexToBytes(signing) : undefined;
  }

  // A message in the public mesh room (0x02). The payload is the text; the room
  // is not on the wire because there is only one.
  private onChannelMsg(packet: Packet): void {
    const text = decodeMeshPublicPayload(packet.payload);
    if (text === null) return;
    // Key the row on the content-stable ID (the one bitchat derives from the
    // same fields) so a radio copy and a bridged copy
    // collapse to one bubble in either arrival order, and tell the bridge the
    // message is already on the radio so it never re-bridges it (loop rule 3).
    this.acceptPublicMessage(packet, BRIDGE_CHANNEL, text, (senderID) => {
      this.bridgeService.noteRadioMessage(senderID, packet.timestamp, text);
      return `mesh-${bridgeStableID(senderID, packet.timestamp, text)}`;
    });
  }

  // A message in a named Airhop channel (0x51), i.e. a location cell.
  private onAirhopChannelMsg(packet: Packet): void {
    const decoded = decodeAirhopChannelPayload(packet.payload);
    if (decoded === null) return;
    const { channel, text, msgId, cell } = decoded;
    // The mesh room never travels under this type. Accepting it would give a
    // peer two ways into the same room, only one of which bitchat can see.
    if (channel === BRIDGE_CHANNEL) return;
    this.acceptPublicMessage(
      packet,
      channel,
      text,
      (senderID) =>
        msgId.length > 0
          ? sharedRowID(msgId, text)
          : `${senderID}-${String(packet.timestamp)}-${channel}`,
      () => this.inChannelCell(channel, cell),
    );
  }

  // Whether a 0x51 message belongs in this phone's copy of its channel. A
  // location level (#block) is a different cell for every phone, so the
  // message names the cell it was written in, and a phone that knows a
  // different one drops it. Only both cells known and different is a mismatch:
  // a phone without a location grant still uses the levels over Bluetooth
  // alone, so a message with no cell, or a receiver with no fix, is shown. A
  // teleported channel names its cell already, and any other channel has none.
  private inChannelCell(channel: string, cell: string): boolean {
    if (!isGeoChannel(channel) || isManualGeoChannel(channel)) return true;
    const own = this.geoChannels?.geohashFor(channel) ?? null;
    return own === null || cell.length === 0 || own === cell;
  }

  // Shared tail of both public-message paths: authenticate, check the room is
  // joined, file it. `inRoom` is checked after the message is carried for
  // sync, so a phone outside its room still serves it to those inside.
  private acceptPublicMessage(
    packet: Packet,
    channel: string,
    text: string,
    rowID: (senderID: string) => string,
    inRoom: () => boolean = () => true,
  ): void {
    const senderID = bytesToHex(packet.senderID);

    // Our own message, never a second row. A sync reply is carried again, so a
    // phone that relaunched can still serve what it wrote.
    if (senderID === this.identity.peerID) {
      if (
        packet.isRSR === true &&
        (packet.flags & Flags.SIGNED) !== 0 &&
        verifyPacket(packet, this.identity.signingPubKey)
      ) {
        this.gossip.track(packet);
      }
      return;
    }
    if (!this.senderIsAuthentic(packet, senderID)) return;
    // Carried for sync once verified, and before the joined-room check, so a
    // room this user never joined still backfills for those who did, as at a
    // bitchat-ios node.
    this.gossip.track(packet);
    if (packet.payload.length > MAX_DELIVERED_PUBLIC_BYTES) return;

    // Only accept traffic for channels the user has actually joined.
    //
    // Never addChannel() unconditionally: that lets any peer in radio range
    // inject arbitrary channels into someone's list by broadcasting one message
    // to a name of their choosing. Joining is an explicit act, as it is in
    // bitchat, so a message for an unknown channel is dropped.
    if (!useChatStore.getState().channels.includes(channel)) return;
    // Groups and DMs are joined rooms too, and never travel as plaintext
    // channel messages, so a public message naming one is a forgery aimed at a
    // thread the UI shows as encrypted. Dropped by name, whatever else holds.
    if (channel.startsWith("group:") || channel.startsWith("dm:")) return;
    // A private channel only takes sealed messages. A plaintext one under its
    // name would show beneath the encryption lock, from anyone in range.
    if (useChatStore.getState().channelKeys[channel] !== undefined) return;
    if (!inRoom()) return;

    // Public channels are open to anyone in range, so a nickname there is
    // self-asserted and two peers can claim the same one. Suffixing with the
    // peer ID makes impersonation visible, and matches how names are rendered
    // in geohash channels so one person looks the same on both transports.
    const nickname = channelSenderName(
      senderID,
      this.registry.get(senderID)?.nickname,
    );

    // A sync reply is history we asked for, not a flood, so only the spam
    // filter, which runs on message time, judges it.
    const id = rowID(senderID);
    const judge = (): SpamVerdict =>
      this.spamFilter.check(`mesh:${senderID}`, id, text, packet.timestamp);
    if (hasStoredMessage(channel, id)) {
      // Never hidden, but still judged; see SpamFilter.check.
      judge();
    } else if (
      (packet.isRSR !== true &&
        !this.publicLimiter.allow(
          `mesh:${senderID}`,
          publicContentKey(text),
          Date.now(),
        )) ||
      judge() !== "allowed"
    ) {
      return;
    }

    useChatStore.getState().addMessage({
      // Shared across BLE and Nostr, so two copies of one message arriving over
      // different transports collapse to a single bubble via the chat store's
      // id dedupe.
      id,
      channel,
      senderID,
      senderNickname: nickname,
      text,
      timestampMs: packet.timestamp,
      isMine: false,
    });
  }

  // Incoming private-channel message: trial-decrypt against every channel key
  // we hold. The key that opens it identifies the channel; membership and the
  // "was I invited" check are one and the same (no key, no read). Non-members'
  // decrypt fails silently, so nothing is injected and nothing leaks.
  private onChannelEnc(packet: Packet): void {
    const senderID = bytesToHex(packet.senderID);
    if (senderID === this.identity.peerID) return;

    // Same authenticity rule as the plaintext channel path. The sealed body
    // proves the sender holds the CHANNEL key, which every member does, so it
    // says nothing about WHICH member sent it; only the signature does.
    if (!this.senderIsAuthentic(packet, senderID)) return;
    const peer = this.registry.get(senderID);

    const channelKeys = useChatStore.getState().channelKeys;
    for (const [channel, keyB64] of Object.entries(channelKeys)) {
      const opened = openChannelMessage(keyB64, packet.payload);
      if (opened === null) continue;
      // The signature names the author on Bluetooth; the sealed sender is
      // only what a member wrote inside. One claiming someone else is a
      // member speaking in another's name, and is dropped.
      if (opened.senderID !== senderID) return;
      const nickname = channelSenderName(senderID, peer?.nickname);
      // The decrypt succeeding IS the membership proof, and this is the only
      // place it exists: a private channel has no roster on the wire, so who is
      // in the room can only be learned from who can open its messages.
      useChannelMembersStore.getState().noteMember(channel, senderID, nickname);
      useChatStore.getState().addMessage({
        id:
          opened.msgId.length > 0
            ? channelRowID(senderID, opened.msgId)
            : `${senderID}-${String(packet.timestamp)}-${channel}`,
        channel,
        senderID,
        senderNickname: nickname,
        ...inboundText(opened.text, opened.senderNickname, nickname),
        timestampMs: packet.timestamp,
        isMine: false,
      });
      return;
    }
  }

  // ---- Public API ----

  // Broadcast to a channel over every transport that channel spans.
  //
  // BLE always carries it (that's the offline guarantee). Location-scoped
  // channels ALSO publish to their geohash cell over Nostr, so someone in the
  // same city but out of Bluetooth range receives it. #bluetooth has no cell,
  // and leaves the radio only through the mesh bridge.
  //
  // Returns where the message actually went, so the UI can tell the user when
  // it reached nobody rather than showing a bubble that looks sent.
  //
  // `nearbyOnly` keeps a public #bluetooth message radio-only: it is broadcast
  // over Bluetooth but never bridged to the internet, even while bridging is on.
  //
  // `msgId` is shared by the BLE packet and the Nostr event, so a receiver on
  // both transports sees one message rather than two. The composer passes its
  // row's id, so a retry is the same message again rather than a new one.
  sendChannelMessage(
    channel: string,
    text: string,
    msgId: string = newMessageId(),
    nearbyOnly = false,
  ): ChannelSendResult {
    const meshLinks = this.links.size();

    // Private (custom) channel: seal with its key and broadcast encrypted over
    // BLE. There is no plaintext CHANNEL_MSG path, so the content never leaves
    // the mesh in clear. If the channel's reach is "ble+nostr", the SAME sealed
    // blob is also published to Nostr so out-of-range members receive it.
    const chatState = useChatStore.getState();
    const channelKey = chatState.channelKeys[channel];
    if (channelKey !== undefined) {
      const blob = sealChannelMessage(channelKey, {
        msgId,
        senderID: this.identity.peerID,
        senderNickname: this.nickname,
        text,
      });
      this.router.sendChannelEnc(blob);
      const overNostr = chatState.channelReach[channel] === "ble+nostr";
      const published = overNostr
        ? this.privateChannels?.publish(channelKey, blob, msgId)
        : undefined;
      // The radio took it, so the composer shows it sent: the relay copy
      // members out of range need is owed, not optional. Owed too while Tor
      // holds the pool down and there is no room service to try.
      if (meshLinks > 0 && overNostr) {
        const republish = (): Promise<boolean> =>
          this.privateChannels?.publish(channelKey, blob, msgId) ??
          Promise.resolve(false);
        if (published !== undefined) {
          void published.then((ok) => {
            if (!ok) this.holdRelayPost(republish);
          });
        } else if (this.torHoldsRelays()) {
          this.holdRelayPost(republish);
        }
      }
      // `overNostr` is the channel's configured reach. Whether a relay is up is
      // a separate question.
      const sent = {
        msgId,
        meshLinks,
        nostr: overNostr && this.relaysConnected,
        gateway: false,
      };
      return {
        ...sent,
        settled: published?.then((nostr) => ({ ...sent, nostr })),
      };
    }

    // Public channel: plaintext CHANNEL_MSG over BLE, and its geohash cell over
    // Nostr for the built-in location channels.
    //
    // A teleported cell (geohash:<gh>) is a REMOTE place: nobody in Bluetooth
    // range is in it, so a BLE broadcast would only leak the cell to neighbors
    // for no reach. It goes over Nostr only, matching bitchat's Nostr-only
    // location channels.
    const teleported = isManualGeoChannel(channel);
    // A location level's radio copy names the cell it was written in, so a
    // phone standing in another one drops it (inChannelCell). With no fix it
    // names none and every level stays Bluetooth-only.
    const cell =
      isGeoChannel(channel) && !teleported
        ? (this.geoChannels?.geohashFor(channel) ?? "")
        : "";
    // Share one timestamp with the radio packet so the bridge can derive the
    // same content-stable ID on both transports (radio-copy dedup).
    const timestampMs = Date.now();
    if (!teleported) {
      this.router.sendChannelMessage(channel, text, msgId, timestampMs, cell);
    }
    // The mesh room carries no ID: every phone, bitchat-ios included, names
    // the message by the one its signed fields derive, reactions too.
    if (channel === BRIDGE_CHANNEL) {
      useChatStore
        .getState()
        .setReactionID(
          channel,
          msgId,
          bridgeStableID(this.identity.peerID, timestampMs, text),
        );
    }
    const viaGeo =
      this.geoChannels !== null &&
      isGeoChannel(channel) &&
      this.geoChannels.geohashFor(channel) !== null;
    // Held for a relay only when the radio took it, as for a private room.
    const holdUndelivered =
      !teleported && meshLinks > 0
        ? (event: NostrEvent, geohash: string) =>
            this.holdRelayPost(
              () =>
                this.geoChannels?.republishOwnEvent(event, geohash) ??
                Promise.resolve(false),
            )
        : undefined;
    const geoPublish = viaGeo
      ? this.geoChannels
          ?.publish(channel, text, msgId, holdUndelivered)
          .catch(() => false)
      : undefined;
    // Tor holding the pool down leaves no location service to sign with, so
    // the post is held whole and published with the service rebuilt behind it.
    if (
      holdUndelivered !== undefined &&
      this.geoChannels === null &&
      isGeoChannel(channel) &&
      this.torHoldsRelays()
    ) {
      this.holdRelayPost(
        () =>
          this.geoChannels?.publish(channel, text, msgId).catch(() => false) ??
          Promise.resolve(false),
      );
    }
    // `viaGeo` only says the channel resolves to a cell. Reaching the internet
    // also needs a relay up; with none, `publish` hands the signed event to a
    // gateway peer instead, and that hand-off is what to report. It does the
    // same once live relays have all refused, so `settled` asks again.
    const relaysLive = viaGeo && this.relaysConnected;
    const viaGateway = (): boolean =>
      viaGeo && this.registry.firstReachableGateway() !== undefined;

    // Bridge the public mesh channel across islands (its own signed rendezvous
    // copy), unless the user marked this message nearby-only. A copy on a live
    // relay reaches the other islands, so it is reach like any other publish.
    const bridged =
      channel === BRIDGE_CHANNEL
        ? this.bridgeService.bridgeOutgoing(
            text,
            this.identity.peerID,
            timestampMs,
            nearbyOnly,
          )
        : undefined;

    const sent = {
      msgId,
      meshLinks: teleported ? 0 : meshLinks,
      nostr: relaysLive || bridged !== undefined,
      gateway: !relaysLive && viaGateway(),
    };
    const published = relaysLive ? geoPublish : bridged;
    return {
      ...sent,
      settled: published?.then((nostr) => ({
        ...sent,
        nostr,
        gateway: !nostr && viaGateway(),
      })),
    };
  }

  // Whether this peer is running Airhop rather than bitchat.
  //
  // The signal is Capability.doubleRatchet, proven inside a session (0x21),
  // which bitchat never sets; an announce says nothing either way. The proof
  // held now decides; without one, what the contact's last proof said
  // (provenAirhop), which outlives the session and the process; else a signed
  // batch of internet DM prekeys they handed over, which only Airhop sends and
  // which a stranger's DMs keep beyond the registry. A Nostr key on the
  // contact is no evidence: a bitchat QR card carries one too.
  //
  // Used to warn before sending media bitchat cannot make use of, to size a
  // video, and to word a payment. Deliberately conservative in the useful
  // direction: a peer never proven reads as bitchat, so the warning appears,
  // and a video is cut to bitchat's budget, rather than either being silently
  // skipped. prepareDmSession is what gets the proof in before a video is cut.
  peerRunsAirhop(peerID: string): boolean {
    return this.timerSharing(peerID) === "shared";
  }

  // Whether a chat's disappearing timer reaches the other phone: "shared"
  // once it is proven to run Airhop, "unsupported" once a session proved it
  // does not (bitchat), "unknown" until either.
  timerSharing(peerID: string): "shared" | "unsupported" | "unknown" {
    const verdict = (airhop: boolean): "shared" | "unsupported" =>
      airhop ? "shared" : "unsupported";
    const proven = this.registry.provenCapabilities(peerID);
    if (proven !== undefined) {
      return verdict((proven & Capability.doubleRatchet) !== 0);
    }
    const contact = useContactsStore.getState().contacts[peerID];
    if (contact?.provenAirhop !== undefined) {
      return verdict(contact.provenAirhop);
    }
    return this.peerDmPrekeys.has(peerID) ? "shared" : "unknown";
  }

  // Whether any Nostr relay is live. The channels that need the internet (region
  // and the other location cells) check this before claiming reach.
  get relaysConnected(): boolean {
    return this.nostrClient?.isConnected ?? false;
  }

  // Whether a default DM relay is live, the only kind a DM, a location DM or a
  // courier drop goes to. A live location or custom relay is no route for
  // them, as in bitchat-ios.
  private get dmRelaysConnected(): boolean {
    return this.nostrClient?.isDMConnected ?? false;
  }

  // Teleport into a geohash cell the user chose, wherever they physically are.
  // Adds it as a joined channel (persisted, and it shows under Your Rooms), then
  // refreshes so its Nostr subscription comes up immediately. Returns the
  // channel key so the caller can open the thread. The geohash is assumed
  // already validated/normalized by the caller.
  joinGeohash(geohash: string): string {
    const channel = geohashChannel(geohash);
    useChatStore.getState().addChannel(channel);
    void this.geoChannels?.refresh();
    return channel;
  }

  // If `geohash` is the cell one of the user's own location channels currently
  // resolves to, return that named channel (#city etc.). The teleport flow uses
  // this to open the existing room instead of duplicating it. Null otherwise.
  localGeoChannelFor(geohash: string): string | null {
    return this.geoChannels?.namedChannelForGeohash(geohash) ?? null;
  }

  // Our own card, ready to hand to someone we met under a location pseudonym.
  // Returns false when there is no cell bound to them (so nothing to send it
  // over), the same condition the UI uses to offer the action at all.
  shareContactCardOverGeoDm(pubkey: string): boolean {
    const geohash = this.geoChannels?.geohashForGeoDmPeer(pubkey);
    if (geohash === undefined || this.geoChannels === null) return false;
    this.geoChannels.sendContactCard(
      geohash,
      pubkey,
      sealGeoCard(
        encodeContactCard(this.getContactCard()),
        this.geoChannels.cellPubkeyFor(geohash),
        pubkey,
        this.identity.signingPrivKey,
      ),
      // No relay took it, so nothing was shared and the action is offered
      // again. Unless the exchange already completed and folded the thread.
      () => {
        const chat = useChatStore.getState();
        if (chat.geoCardExchange[pubkey] === undefined) return;
        chat.noteGeoCardExchange(pubkey, { sentMine: false });
      },
    );
    useChatStore.getState().noteGeoCardExchange(pubkey, { sentMine: true });
    this.mergeGeoThreadIfMutual(pubkey);
    return true;
  }

  // Fold a location DM into the durable conversation, but only once BOTH cards
  // have crossed.
  //
  // Merging is what moves our replies off the pseudonymous per-cell rail and
  // onto the durable one, and the durable inbox files a message by the Nostr key
  // it came from. Until they hold our card they have no way to know that key is
  // us, so crossing over early puts our messages in a second, unattributed
  // thread on their side, the very split this exists to heal. Both halves means
  // both people cross at the same moment and neither sees a fork.
  private mergeGeoThreadIfMutual(pubkey: string): void {
    const chat = useChatStore.getState();
    const exchange = chat.geoCardExchange[pubkey];
    const peerID = exchange?.theirPeerID;
    if (peerID === undefined || exchange?.sentMine !== true) return;

    const to = `dm:${peerID}`;
    chat.addChannel(to);
    // Carries the history over rather than stranding it in a thread that has
    // stopped working.
    chat.mergeChannel(`dm:nostr_${pubkey}`, to);
    // Not the thread their durable key may have opened: the card names that
    // key, it does not prove it. See bindNostrPubkey.
    chat.addMessage({
      id: `card-done-${pubkey}`,
      channel: to,
      senderID: peerID,
      senderNickname: resolveDisplayName(peerID),
      ...systemRow("chat.geo.exchange_complete"),
      timestampMs: Date.now(),
      isMine: false,
      isSystem: true,
    });
    // The bookkeeping and the cell we met in have nobody left to serve.
    chat.clearGeoCardExchange(pubkey);
    // Anything queued against the pseudonym now has a durable route. Moved
    // onto it, not left for a retry: with the cell gone, a retry to the cell
    // key would go out from our main identity and tie it to the pseudonym.
    this.readdressQueuedMail(pubkey, peerID);
    this.flushOutbox(peerID);
  }

  // A contact card that arrived inside a location-channel DM.
  //
  // Routed through addVerifiedContact so it faces exactly the checks a scanned
  // one does, above all that the peer ID equals SHA-256 of the Noise key it
  // ships with. That binding is the only reason a peer ID means anything, and a
  // card is entirely attacker-shaped input: whoever we are talking to chose
  // every byte of it.
  //
  // `inPerson: false`, and the distinction matters here more than anywhere. We
  // are not looking at the other phone; we are trusting a pseudonym in a public
  // channel. So this may introduce someone new, and may never RE-PIN keys
  // already bound to a peer ID; otherwise anyone who could open a geohash DM
  // could overwrite a contact the user verified in person.
  //
  // And the card must carry a proof, by the signing key it names, over this
  // pair of cell keys (geo-card-proof.ts): every field of a card is public, so
  // a stranger could forward a friend's and have their pseudonym folded into
  // the friend's thread. A card naming a key other than the one we hold for
  // that peer proves nothing even when its proof checks out, and
  // addVerifiedContact refuses it. Nothing is written for a card that fails.
  private acceptGeoContactCard(
    body: Uint8Array,
    senderPubkey: string,
    recipientPubkey: string,
  ): string | null {
    const card = geoCardOf(body);
    if (card === null) return null;
    let decoded;
    try {
      decoded = decodeContactCard(card);
    } catch {
      return null;
    }
    if (
      !geoCardProven(body, senderPubkey, recipientPubkey, decoded.signingPubKey)
    ) {
      return null;
    }
    if (this.addVerifiedContact(decoded, { inPerson: false }) !== "added") {
      return null;
    }

    // A geo card is always one of ours, so this is present; the guard follows
    // the type rather than the path.
    const nostrPubkeyHex =
      decoded.nostrPubKey !== undefined
        ? bytesToHex(decoded.nostrPubKey)
        : undefined;
    const chat = useChatStore.getState();
    // Durable record, so they survive this session and are reachable over the
    // internet from anywhere.
    useContactsStore.getState().addContact({
      peerID: decoded.peerID,
      noisePubKeyHex: bytesToHex(decoded.noisePubKey),
      signingPubKeyHex: bytesToHex(decoded.signingPubKey),
      nickname: decoded.nickname,
      addedAtMs: Date.now(),
      // "link", not a source of its own: the trust is identical. The keys are
      // real and self-consistent, and nothing proves the sender owns them, since
      // a card forwards as easily as a URL.
      //
      // Safe to state flatly for someone already verified: addContact merges
      // and refuses to lower a source.
      source: "link",
      nostrPubkeyHex,
    });
    if (nostrPubkeyHex !== undefined) {
      this.bindNostrPubkey(nostrPubkeyHex, decoded.peerID, false);
    }
    chat.noteGeoCardExchange(senderPubkey, { theirPeerID: decoded.peerID });

    // Said in the pseudonymous thread, which is still where this conversation
    // lives until we answer in kind. It names the next step rather than
    // announcing a success, because half an exchange is not one: they can reach
    // us now, and we still cannot be reached back.
    chat.addMessage({
      id: `card-${senderPubkey}`,
      // Resolved for the same reason handleGeoDm resolves: this thread may
      // already have been folded away by an exchange that completed first.
      channel: chat.resolveChannel(`dm:nostr_${senderPubkey}`),
      senderID: `nostr_${senderPubkey}`,
      senderNickname: decoded.nickname,
      // Resolved once: the line records who sent the card at the time, so a
      // later nickname change must not rewrite history.
      ...systemRow("chat.geo.card_received", {
        name: resolveDisplayName(decoded.peerID),
      }),
      timestampMs: Date.now(),
      isMine: false,
      isSystem: true,
    });
    // A no-op unless we had already sent ours, in which case this completes it.
    this.mergeGeoThreadIfMutual(senderPubkey);
    return decoded.peerID;
  }

  // Nearby geohash channel participants, for the channel info sheet.
  getGeoParticipants(channel: string): GeoParticipant[] {
    return this.geoChannels?.participantsFor(channel) ?? [];
  }

  // The `#abcd` bitchat adds to a mention of us in a location channel: the end
  // of our cell key. Null where the channel has no cell.
  mentionSuffixFor(channel: string): string | null {
    const geohash = this.geoChannels?.geohashFor(channel) ?? null;
    if (geohash === null || this.geoChannels === null) return null;
    return this.geoChannels.cellPubkeyFor(geohash).slice(-4);
  }

  // Start (or resume) an encrypted geohash DM with a channel participant. Binds
  // their per-cell pubkey to this channel's geohash so a reply is sent from our
  // matching per-cell identity. The caller then opens dm:nostr_<pubkey>.
  // `displayName` is the `nick#last4` the channel renders, which is the only
  // place that name exists: a geo DM carries no nickname of its own, so without
  // carrying it over the conversation would read as "anon#last4" everywhere.
  openGeoDm(channel: string, pubkey: string, displayName?: string): void {
    const geohash = this.geoChannels?.geohashFor(channel);
    if (geohash) {
      this.geoChannels?.registerGeoDmPeer(pubkey, geohash, displayName);
    }
  }

  // The geohash a location channel currently resolves to, or null when
  // location is unavailable and the channel is therefore BLE-only.
  getChannelGeohash(channel: string): string | null {
    return this.geoChannels?.geohashFor(channel) ?? null;
  }

  // The relays carrying a cell, for the channel info sheet. Empty when the
  // Nostr transport is down (internet off), which is the honest answer: nothing
  // is carrying the cell over the internet at that point.
  getGeohashRelays(geohash: string): string[] {
    return this.geoChannels?.relaysForGeohash(geohash) ?? [];
  }

  // ---- Bulletin board ----

  // Our Ed25519 signing public key: the author key stamped on board posts, so
  // the UI can tell which notices are ours (and therefore deletable).
  get boardAuthorKey(): Uint8Array {
    return this.identity.signingPubKey;
  }

  // Ingest an incoming board post or tombstone. The store owns quota, expiry
  // and de-duplication.
  private onBoardPost(packet: Packet): void {
    const wire = this.validBoardWire(packet);
    if (wire === null) return;
    const result = useBoardStore.getState().ingest(wire);
    // What the board still holds, or already held, is worth offering; what it
    // refused is not (a tombstoned post, a delete by someone else).
    if (result !== "rejected") this.gossip.track(packet);
    // Surface a genuinely new post from someone else on the notification bell
    // (and, via the bell, the room's board-icon badge). "accepted" means it was
    // not a duplicate or a rejected/expired post, so this fires once per notice.
    if (wire.kind === "post" && result === "accepted") {
      this.recordNoticeActivity(wire.post);
    }
    if (wire.kind === "tombstone" && result === "accepted") {
      retractUrgentNotices([bytesToHex(wire.tombstone.postID)]);
    }
  }

  // A board payload worth carrying: it decodes, its embedded author signature
  // verifies (the real author check, since a post outlives its author's
  // announces), and a post is still live. bitchat-ios relays nothing its board
  // store rejects.
  private validBoardWire(packet: Packet): BoardWire | null {
    const wire = decodeBoardWire(packet.payload);
    if (wire === null || !verifyBoardWire(wire)) return null;
    if (wire.kind === "post" && !isLivePost(wire.post, Date.now())) return null;
    return wire;
  }

  // The channel a notice belongs to, for a tap on its bell row. The mesh board
  // (empty geohash) lives on #bluetooth; a cell maps to its named channel if the
  // user has one, else the teleport channel form.
  private channelForNoticeGeohash(geohash: string): string {
    if (geohash.length === 0) return BRIDGE_CHANNEL;
    return (
      this.geoChannels?.namedChannelForGeohash(geohash) ??
      geohashChannel(geohash)
    );
  }

  // Log a board notice on the activity feed (the bell), unless it is our own or
  // stale. The recency window keeps a fresh subscription's history replay (or a
  // gossip backfill of old posts) from flooding the bell: only notices created
  // in the last few minutes count as "new", matching how the mesh delivers a
  // live post the instant it is broadcast.
  private recordNoticeActivity(post: BoardPost): void {
    if (
      bytesToHex(post.authorSigningKey) ===
      bytesToHex(this.identity.signingPubKey)
    ) {
      return;
    }
    // A board notice is "new" for the bell only within the replay window.
    if (Date.now() - post.createdAt > ROOM_REPLAY_WINDOW_MS) return;
    const channel = this.channelForNoticeGeohash(post.geohash);
    if (isUrgent(post)) {
      noteUrgentNotice({
        postID: bytesToHex(post.postID),
        channel,
        authorNickname: post.authorNickname,
        content: post.content,
      });
    }
    useActivityStore.getState().record({
      id: bytesToHex(post.postID),
      channel,
      isDM: false,
      senderID: bytesToHex(post.authorSigningKey),
      // Stored empty rather than resolved: a bell entry outlives the language
      // it was written in, so the stand-in belongs to the renderer.
      senderNickname: post.authorNickname,
      // The notice body is the author's own words and is stored as written.
      // Only the sentence around it is Airhop's.
      ...systemPreview(
        isUrgent(post) ? "notif.notice_urgent" : "notif.notice",
        {
          content: post.content,
        },
      ),
      timestampMs: post.createdAt,
      kind: "notice",
      geohash: post.geohash,
    });
  }

  // Post a permanent, standalone Nostr note (bitchat's geo "∞" option): a
  // location note with NO NIP-40 expiry and NO mesh board copy. It reaches
  // online readers of the cell only (there is no mesh board post to flood), and
  // is added optimistically to the local notices so the author sees it. Returns
  // false when the content is empty/oversized or no relay carried it.
  async createPermanentNote(
    content: string,
    geohash: string,
  ): Promise<boolean> {
    const trimmed = content.trim();
    if (trimmed.length === 0 || geohash.length === 0) return false;
    if (new TextEncoder().encode(trimmed).length > 512) return false;
    if (this.geoChannels === null) return false;
    const id = await this.geoChannels.publishBoardNote(
      geohash,
      trimmed,
      clampNickname(this.nickname),
      null,
      false,
    );
    return id !== null;
  }

  // Create, sign, and broadcast a board post. Returns false when the content is
  // empty or oversized. A geohash post also bridges to Nostr as a kind-1 note so
  // users who are online but out of BLE range see it.
  createBoardPost(
    content: string,
    geohash: string,
    urgent: boolean,
    lifetimeMs: number,
  ): boolean {
    const trimmed = content.trim();
    if (trimmed.length === 0) return false;
    if (
      new TextEncoder().encode(trimmed).length >
      BoardWireConstants.CONTENT_MAX_BYTES
    ) {
      return false;
    }

    const nickname = clampNickname(this.nickname);
    const createdAt = Date.now();
    const lifetime = Math.min(
      Math.max(lifetimeMs, BoardWireConstants.MIN_LIFETIME_MS),
      BoardWireConstants.MAX_LIFETIME_MS,
    );
    const post = signBoardPost(
      {
        postID: newPostID(),
        geohash,
        content: trimmed,
        authorSigningKey: this.identity.signingPubKey,
        authorNickname: nickname,
        createdAt,
        expiresAt: createdAt + lifetime,
        flags: urgent ? URGENT : 0,
      },
      this.identity.signingPrivKey,
    );

    this.broadcastBoardWire({ kind: "post", post });
    useBoardStore.getState().ingest({ kind: "post", post });

    if (geohash.length > 0 && this.geoChannels !== null) {
      void this.geoChannels
        .publishBoardNote(geohash, trimmed, nickname, post.expiresAt, urgent)
        .then((eventID) => {
          if (eventID !== null) {
            useBoardStore
              .getState()
              .noteBridgedEvent(bytesToHex(post.postID), eventID);
          }
        });
    }
    return true;
  }

  // Sign and broadcast a tombstone for one of our own posts, and retract the
  // bridged Nostr copy when we still know its event id.
  deleteBoardPost(post: BoardPost): boolean {
    if (
      !useBoardStore.getState().isOwnPost(post, this.identity.signingPubKey)
    ) {
      return false;
    }
    const deletedAt = Date.now();
    const tombstone = signBoardTombstone(
      post.postID,
      post.authorSigningKey,
      deletedAt,
      this.identity.signingPrivKey,
    );
    this.broadcastBoardWire({ kind: "tombstone", tombstone });
    useBoardStore.getState().ingest({ kind: "tombstone", tombstone });

    if (post.geohash.length > 0) {
      const eventID = useBoardStore
        .getState()
        .queueBridgedDelete(
          bytesToHex(post.postID),
          post.geohash,
          post.expiresAt,
        );
      if (eventID !== undefined) {
        this.sendBridgedDelete({ eventID, geohash: post.geohash });
      }
    }
    return true;
  }

  // Retractions owed since a delete found no relay, tried again as relays
  // connect and on the outbox sweep.
  private retryBridgedDeletes(): void {
    if (this.geoChannels === null || !this.relaysConnected) return;
    for (const pending of useBoardStore.getState().pendingBridgedDeletes()) {
      this.sendBridgedDelete(pending);
    }
  }

  // Settled only once a relay accepts it. One already in flight is not sent
  // twice, since the connect edge and the sweep can land together.
  private sendBridgedDelete({ eventID, geohash }: PendingBridgedDelete): void {
    const geo = this.geoChannels;
    if (geo === null || this.bridgedDeletesInFlight.has(eventID)) return;
    this.bridgedDeletesInFlight.add(eventID);
    void geo.deleteBoardNote(geohash, eventID).then((accepted) => {
      this.bridgedDeletesInFlight.delete(eventID);
      if (accepted) useBoardStore.getState().settleBridgedDelete(eventID);
    });
  }

  private broadcastBoardWire(wire: BoardWire): void {
    const packet: Packet = {
      type: PacketType.BOARD_POST,
      ttl: originTtl(
        PacketType.BOARD_POST,
        this.links.degree(),
        wire.kind === "post" && isUrgent(wire.post),
      ),
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(BROADCAST_ID),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: encodeBoardWire(wire),
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.broadcastPacket(packet);
  }

  // ---- One-time prekeys (0x24) ----

  // The greeting ANNOUNCE we are currently handing to new links, and when it
  // was minted. See the linkConnected handler for why it is held rather than
  // rebuilt.
  private greetingAnnounce: { packet: Packet; builtAtMs: number } | null = null;

  // The floor on how often a forced announce may be re-originated,
  // bitchat-ios's.
  private static readonly FORCE_ANNOUNCE_MIN_INTERVAL_MS = 150;

  private currentAnnouncePacket(): Packet {
    const held = this.greetingAnnounce;
    const now = Date.now();
    if (
      held !== null &&
      now - held.builtAtMs < MeshService.FORCE_ANNOUNCE_MIN_INTERVAL_MS
    ) {
      return held.packet;
    }
    const packet = this.announceManager.buildPacket(
      this.identity,
      this.nickname,
      // Capabilities and the bridge cell, exactly as the periodic announce
      // carries them.
      //
      // Omitting them is not a smaller announce but a capability WITHDRAWAL.
      // An absent TLV 0x05 decodes as capabilities = 0, and the registry's
      // `entry.capabilities ?? existing` keeps 0 rather than falling back, so
      // every receiver would zero this device's gateway and bridge bits. This
      // packet goes out on every link-up at TTL 7, so one link flap anywhere
      // in the room would erase those bits mesh-wide until the next periodic
      // announce, 15 to 30 seconds later.
      //
      // Inside that window firstReachableGateway and firstReachableBridge find
      // nobody, and the cost is silent: a geohash post gives up with no retry,
      // and a bridge crossing has already stamped its dedup sets before it
      // discovers there is no bridge, so it can never cross afterwards.
      this.localCapabilities(),
      this.bridgeService.advertisedBridgeGeohash(),
    );
    this.greetingAnnounce = { packet, builtAtMs: now };
    return packet;
  }

  // The prekey bundle packet we are currently advertising.
  //
  // Held rather than rebuilt per send, and this is the whole point: a packet ID
  // is SHA-256 over (type | senderID | timestamp | payload), so re-minting the
  // same bundle with a fresh timestamp produces a packet that every relay in
  // the mesh treats as new and floods again. Reusing one packet makes repeated
  // emission idempotent: the second copy to reach any node is dropped by its
  // deduplicator, exactly as a re-broadcast should be.
  private prekeyBundlePacket: { packet: Packet; builtAtMs: number } | null =
    null;

  // How long one bundle packet stays current. Long enough that a room forming
  // shares a single packet ID, short enough that the dedup window (5 minutes)
  // never expires underneath it and lets an old copy re-flood.
  private static readonly PREKEY_BUNDLE_TTL_MS = 60_000;

  private currentPrekeyBundlePacket(): Packet | null {
    const held = this.prekeyBundlePacket;
    const now = Date.now();
    if (
      held !== null &&
      now - held.builtAtMs < MeshService.PREKEY_BUNDLE_TTL_MS
    ) {
      return held.packet;
    }
    const bundle = this.localPrekeys.buildBundle(
      this.identity.noiseStaticPubKey,
      this.identity.signingPrivKey,
    );
    if (bundle === null) return null;
    const payload = encodePrekeyBundle(bundle);
    if (payload === null) return null;
    const packet: Packet = {
      type: PacketType.PREKEY_BUNDLE,
      ttl: 7,
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(BROADCAST_ID),
      timestamp: now,
      signature: new Uint8Array(64),
      payload,
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.prekeyBundlePacket = { packet, builtAtMs: now };
    return packet;
  }

  // Publish our signed prekey bundle so senders can seal forward-secret courier
  // mail to a one-time key. Broadcast only: gossip sync never carries one.
  //
  // Callers that have INVALIDATED the current bundle (a one-time key was spent
  // and senders must stop using it) pass `refresh`, which is the only case
  // that needs a new packet ID on the wire.
  private emitPrekeyBundle(refresh = false): void {
    if (refresh) this.prekeyBundlePacket = null;
    const packet = this.currentPrekeyBundlePacket();
    if (packet === null) return;
    this.broadcastPacket(packet);
  }

  // Store a peer's prekey bundle once it is plainly the owner's, as
  // bitchat-ios requires: the packet names the
  // owner as its sender, and both the packet and the bundle verify against
  // bundleSigningKey. A bundle is what our courier mail to them is sealed to,
  // so accepting one signed by anyone else hands them that mail. Unverifiable
  // bundles are ignored here and still relayed for others.
  //
  // One whose owner has proven no key yet is held instead, and retried when
  // their proof lands (onAuthenticatedPeerState). Evicting the oldest owner,
  // rather than refusing new ones at the cap, keeps a burst of invented owners
  // from closing the stash for good.
  private onPrekeyBundle(packet: Packet): void {
    const bundle = decodePrekeyBundle(packet.payload);
    if (bundle === null) return;
    const ownerPeerID = peerIDFromNoiseKey(bundle.noiseStaticPublicKey);
    if (ownerPeerID === this.identity.peerID) return;
    if (bytesToHex(packet.senderID) !== ownerPeerID) return;
    const signingPub = this.bundleSigningKey(ownerPeerID);
    if (signingPub === undefined) {
      const held = this.pendingPrekeyBundles.get(ownerPeerID);
      if (held !== undefined && held.timestamp > packet.timestamp) return;
      this.pendingPrekeyBundles.delete(ownerPeerID);
      if (this.pendingPrekeyBundles.size >= PENDING_PREKEY_BUNDLE_CAP) {
        const oldest = this.pendingPrekeyBundles.keys().next().value;
        if (oldest !== undefined) this.pendingPrekeyBundles.delete(oldest);
      }
      this.pendingPrekeyBundles.set(ownerPeerID, packet);
      return;
    }
    if (
      !verifyPacket(packet, signingPub) ||
      !verifyPrekeyBundle(bundle, signingPub)
    ) {
      return;
    }
    this.peerPrekeys.ingest(bundle, signingPub);
  }

  // The key a prekey bundle must verify under: one the owner proved inside a
  // Noise session, or a contact's a human verified. Never the announce pin or
  // an unverified card, both of which anyone in range can supply for a stranger
  // who has not been heard from yet, as bitchat-ios refuses them too.
  private bundleSigningKey(peerID: string): Uint8Array | undefined {
    const proven = this.registry.provenSigningKey(peerID);
    if (proven !== undefined) return proven;
    return isVerified(useContactsStore.getState().getContact(peerID))
      ? this.contactSigningKey(peerID)
      : undefined;
  }

  // ---- Private groups (0x25) ----

  // The GroupMember for a peer we can build a roster entry from (needs their
  // Noise + signing keys, learned from an announce or a scanned card).
  private memberFor(peerID: string): GroupMember | null {
    if (peerID === this.identity.peerID) {
      return {
        fingerprint: groupFingerprint(this.identity.noiseStaticPubKey),
        signingKey: this.identity.signingPubKey,
        nickname: this.nickname,
      };
    }
    const peer = this.registry.get(peerID);
    if (peer?.noisePubKey === undefined || peer.signingPubKey === undefined) {
      return null;
    }
    return {
      fingerprint: groupFingerprint(peer.noisePubKey),
      signingKey: peer.signingPubKey,
      nickname: peer.nickname ?? peerID.slice(0, 8),
    };
  }

  // Create a private group with the given members, store it, and send each
  // member a creator-signed invite over their Noise session. Returns the group
  // ID hex, or null when a member's keys are unknown (no session/announce yet).
  createGroup(name: string, memberPeerIDs: string[]): string | null {
    const trimmed = name.trim();
    if (trimmed.length === 0) return null;
    const self = this.memberFor(this.identity.peerID);
    if (self === null) return null;

    const members: GroupMember[] = [self];
    for (const peerID of memberPeerIDs) {
      if (peerID === this.identity.peerID) continue;
      const m = this.memberFor(peerID);
      if (m === null) return null; // cannot roster a peer we lack keys for
      members.push(m);
    }
    if (members.length > GROUP_MAX_MEMBERS) return null;

    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: trimmed,
      // Epoch starts at 1, as bitchat's does (0 is never used on the wire), so
      // a rotation always lands on a strictly higher epoch.
      epoch: 1,
      members: this.withNostrRoutes(members),
      creatorFingerprint: self.fingerprint,
    };
    const key = newGroupKey();
    const state = signGroupState(group, key, this.identity.signingPrivKey);
    if (state === null) return null;
    const stateBytes = encodeGroupState(state);
    if (stateBytes === null) return null;

    const groupIDHex = bytesToHex(group.groupID);
    useGroupStore.getState().upsertLocal(group, key);
    useChatStore.getState().addChannel(groupChannel(groupIDHex));

    // Distribute the invite to every other member over Noise. Picking a member
    // only needs their announce keys, so there may be no session yet: queue the
    // invite and start a handshake rather than dropping it, and the flush on
    // session establishment delivers it.
    for (const peerID of memberPeerIDs) {
      if (peerID === this.identity.peerID) continue;
      this.sendGroupStateQueued(
        peerID,
        NoisePayloadType.GROUP_INVITE,
        stateBytes,
      );
    }
    return groupIDHex;
  }

  // Route a group-state blob to a roster member by fingerprint (its first 16 hex
  // ARE the peer ID). Sends over their Noise session; if none is up yet, or no
  // link is held to carry it, queues it so it lands once they reconnect. The
  // session outlives a dropped link, so it alone does not mean the state left.
  //
  // Nor does a flood: a member who walked off moments ago still looks
  // reachable, and a key update lost then leaves them on the old epoch. So a
  // key update to a member with no link of their own is also held for their
  // next announce; it applies once, and the flush keeps no copy
  // (`holdUnlessLinked` false). Not an invite: a repeat after a decline would
  // bring the group back.
  //
  // The Nostr copy goes once, with the first attempt (`relayCopy`): a flush
  // re-sending over the mesh would otherwise wrap it again at every announce.
  // Its route is the state's roster entry for the member, else `npubHint`,
  // else a contact's.
  private sendGroupStateQueued(
    peerID: string,
    type: NoisePayloadTypeValue,
    stateBytes: Uint8Array,
    holdUnlessLinked = true,
    relayCopy = true,
    npubHint?: string,
  ): void {
    const sent =
      this.links.size() > 0 &&
      this.router.sendNoisePayload(peerID, type, stateBytes);
    // A member we hold no link to also gets it over Nostr, when a route there
    // is known.
    if (
      relayCopy &&
      !this.links.hasPeer(peerID) &&
      this.internetTransportAllowed()
    ) {
      const state = decodeGroupState(stateBytes);
      const npub =
        state?.members.find(
          (m) => peerIDFromFingerprint(m.fingerprint) === peerID,
        )?.nostrPubkeyHex ??
        npubHint ??
        this.nostrAddressFor(peerID);
      if (
        state !== null &&
        npub !== undefined &&
        (type === NoisePayloadType.GROUP_INVITE ||
          type === NoisePayloadType.GROUP_KEY_UPDATE)
      ) {
        void this.publishGroupEnvelope(
          npub,
          encodeBitchatGroupStateEnvelope(
            this.identity.peerID,
            peerID,
            type,
            stateBytes,
          ),
          `state:${npub}:${bytesToHex(state.groupID)}`,
        );
      }
    }
    const holdRepeat =
      holdUnlessLinked &&
      type === NoisePayloadType.GROUP_KEY_UPDATE &&
      !this.links.hasPeer(peerID);
    if (sent && !holdRepeat) return;
    this.queueGroupState(peerID, type, stateBytes);
  }

  // Hold a group state for a peer we cannot reach yet and start a handshake, so
  // the flush above has a session to send it on.
  private queueGroupState(
    peerID: string,
    type: NoisePayloadTypeValue,
    stateBytes: Uint8Array,
  ): void {
    queueOwedGroupState(peerID, type, stateBytes);
    this.ensureNoiseSession(peerID);
  }

  // Creator-side: add members to a group. Rotates the key (epoch + 1) on every
  // roster change, invites the new members (0x06) and key-updates the existing
  // ones (0x07), as bitchat does. Returns false when we are not the creator, no
  // valid new member remains, or the roster would pass the member cap.
  addGroupMembers(groupIDHex: string, memberPeerIDs: string[]): boolean {
    const group = useGroupStore.getState().get(groupIDHex);
    if (group === undefined) return false;
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    if (group.creatorFingerprint !== myFingerprint) return false; // creator only

    const existing = new Set(group.members.map((m) => m.fingerprint));
    const additions: GroupMember[] = [];
    for (const peerID of memberPeerIDs) {
      const m = this.memberFor(peerID);
      if (m === null) continue; // keys unknown
      if (existing.has(m.fingerprint)) continue; // already a member
      if (additions.some((x) => x.fingerprint === m.fingerprint)) continue;
      additions.push(m);
    }
    if (additions.length === 0) return false;
    if (group.members.length + additions.length > GROUP_MAX_MEMBERS) {
      return false;
    }

    const members = this.withNostrRoutes([...group.members, ...additions]);
    const updated: BitchatGroup = {
      groupID: group.groupID,
      name: group.name,
      epoch: group.epoch + 1,
      members,
      creatorFingerprint: group.creatorFingerprint,
    };
    const key = newGroupKey();
    const state = signGroupState(updated, key, this.identity.signingPrivKey);
    if (state === null) return false;
    const stateBytes = encodeGroupState(state);
    if (stateBytes === null) return false;

    useGroupStore.getState().upsertLocal(updated, key);

    const added = new Set(additions.map((m) => m.fingerprint));
    for (const m of members) {
      if (m.fingerprint === myFingerprint) continue;
      this.sendGroupStateQueued(
        peerIDFromFingerprint(m.fingerprint),
        added.has(m.fingerprint)
          ? NoisePayloadType.GROUP_INVITE
          : NoisePayloadType.GROUP_KEY_UPDATE,
        stateBytes,
      );
    }
    return true;
  }

  // Creator-side: remove a member by fingerprint. Rotates the key so the removed
  // member can no longer decrypt, key-updates every remaining member (0x07), and
  // sends the removee a creator-signed state (roster without them) carrying an
  // all-zero throwaway key so their client deactivates the group, as bitchat
  // does.
  removeGroupMember(groupIDHex: string, fingerprint: string): boolean {
    const group = useGroupStore.getState().get(groupIDHex);
    if (group === undefined) return false;
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    if (group.creatorFingerprint !== myFingerprint) return false; // creator only
    if (fingerprint === group.creatorFingerprint) return false; // never the creator
    if (!group.members.some((m) => m.fingerprint === fingerprint)) return false;

    const remaining = this.withNostrRoutes(
      group.members.filter((m) => m.fingerprint !== fingerprint),
    );
    const rotated: BitchatGroup = {
      groupID: group.groupID,
      name: group.name,
      epoch: group.epoch + 1,
      members: remaining,
      creatorFingerprint: group.creatorFingerprint,
    };
    const key = newGroupKey();
    const state = signGroupState(rotated, key, this.identity.signingPrivKey);
    if (state === null) return false;
    const stateBytes = encodeGroupState(state);
    if (stateBytes === null) return false;

    useGroupStore.getState().upsertLocal(rotated, key);

    for (const m of remaining) {
      if (m.fingerprint === myFingerprint) continue;
      this.sendGroupStateQueued(
        peerIDFromFingerprint(m.fingerprint),
        NoisePayloadType.GROUP_KEY_UPDATE,
        stateBytes,
      );
    }

    // Removal notice, throwaway zero key. Queued like any other state, so a
    // member who is away learns it on return instead of sending into a group
    // that no longer reads them.
    const zeroState = signGroupState(
      rotated,
      new Uint8Array(GROUP_KEY_LENGTH),
      this.identity.signingPrivKey,
    );
    const zeroBytes = zeroState === null ? null : encodeGroupState(zeroState);
    if (zeroBytes !== null) {
      // The notice's roster no longer names them, so their route comes from
      // the roster they were on.
      this.sendGroupStateQueued(
        peerIDFromFingerprint(fingerprint),
        NoisePayloadType.GROUP_KEY_UPDATE,
        zeroBytes,
        true,
        true,
        group.members.find((m) => m.fingerprint === fingerprint)
          ?.nostrPubkeyHex,
      );
    }
    return true;
  }

  // Whether we created (and can therefore administer) the given group.
  isGroupCreator(groupIDHex: string): boolean {
    const group = useGroupStore.getState().get(groupIDHex);
    if (group === undefined) return false;
    return (
      group.creatorFingerprint ===
      groupFingerprint(this.identity.noiseStaticPubKey)
    );
  }

  // An admin-signed group invite or key update arrived over Noise, or over
  // Nostr from a sender resolved to a member (groupStateSenderOverNostr).
  // Verify that the sender signed it and may (an admin we pin, or for a first
  // contact the creator or an admin the state lists), then update the group,
  // or hold a new one as an invite for the user to answer.
  private onGroupState(
    body: Uint8Array,
    type: number,
    senderFingerprint: string,
  ): void {
    const state = decodeGroupState(body);
    if (state === null) return;
    const senderPeerID = peerIDFromFingerprint(senderFingerprint);
    // The mesh drops a blocked peer's Noise traffic before this; a state that
    // came over Nostr is checked here.
    if (useBlockedStore.getState().isBlocked(senderPeerID)) return;
    // A group we left stays left through the creator's rotations; only an
    // invite, an admin adding us afresh, brings it back. A re-add rotates the
    // key, so a copy of the invite we declined (its other route delivering it
    // late) is no newer than the epoch we left at.
    const leftGroups = useGroupStore.getState();
    if (
      leftGroups.hasLeft(bytesToHex(state.groupID)) &&
      (type === NoisePayloadType.GROUP_KEY_UPDATE ||
        leftGroups.leftAtOrAfter(bytesToHex(state.groupID), state.epoch))
    ) {
      return;
    }

    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    const groupIDHex = bytesToHex(state.groupID);
    const channel = groupChannel(groupIDHex);
    const groups = useGroupStore.getState();
    const held = groups.get(groupIDHex);
    const invited = held === undefined ? groups.invite(groupIDHex) : undefined;
    const known = held ?? invited;

    // The sender must be the signer: bind the state to the peer we have an
    // authenticated Noise session with, so a member cannot rebroadcast a
    // roster under an admin signature they merely relayed. For a group we
    // hold (or an invite we pin) the signer must be an admin we already pin,
    // under the signing key our roster gives it.
    if (!verifyGroupStateFromSender(state, senderFingerprint, known)) {
      return;
    }
    const name = state.name.trim();
    if (
      name.length === 0 ||
      new TextEncoder().encode(state.name).length > GROUP_NAME_MAX_BYTES
    ) {
      return;
    }
    state.name = name;

    // What this state means for us, and in which order the questions are
    // asked. See groupStateAction: the creator pin has to come before the
    // removal branch, or anyone who has seen a group ID can evict its members.
    // A pending invite is pinned the same way as a group we hold.
    const action = groupStateAction(state, {
      heldCreatorFingerprint: known?.creatorFingerprint,
      heldCreatorSigningKey: known?.members.find(
        (m) => m.fingerprint === known.creatorFingerprint,
      )?.signingKey,
      heldEpoch: known?.epoch,
      heldKey: known?.key,
      myFingerprint,
    });
    if (action === "reject") return;
    // A state that changes our key answers any key-sync request out for this
    // group. One that changes nothing, such as an admin's reply with the key we
    // hold, keeps the cooldown, or each post we cannot open would ask again.
    if (
      held === undefined ||
      state.epoch > held.epoch ||
      !equalBytes(state.key, held.key)
    ) {
      this.forgetKeySync(groupIDHex);
    }

    // Not a member yet: the state is an invite, and joins nothing until the
    // user does. A removal is the creator taking it back before we answered.
    if (held === undefined) {
      if (action === "remove") {
        groups.leave(groupIDHex);
        useChatStore.getState().removeChannel(channel);
        return;
      }
      // Attributed to the peer that sent it, whose key the session or the
      // Nostr route proved. The roster's creator is only what the state says.
      const dropped = groups.addInvite(state, {
        invitedBy: senderPeerID,
        fromContact:
          useContactsStore.getState().getContact(senderPeerID) !== undefined,
      });
      if (dropped === null) return;
      for (const id of dropped) {
        useChatStore.getState().removeChannel(groupChannel(id));
      }
      if (invited !== undefined) return;
      // Rows keyed by epoch: a thread kept after a removal says so again when
      // the group invites us back.
      const nowMs = Date.now();
      useChatStore.getState().addChannel(channel);
      useChatStore.getState().addMessage({
        id: `sys-group-invite-${groupIDHex}-${state.epoch}`,
        channel,
        senderID: "",
        senderNickname: "",
        ...systemRow("chat.group.invited", { name: state.name }),
        timestampMs: nowMs,
        isMine: false,
        isSystem: true,
      });
      const inviter = state.members.find(
        (m) => m.fingerprint === senderFingerprint,
      );
      useActivityStore.getState().record({
        id: `group-invite-${groupIDHex}-${state.epoch}`,
        channel,
        isDM: false,
        senderID: senderPeerID,
        senderNickname: inviter?.nickname ?? state.name,
        ...systemPreview("chat.group.invited_you", { name: state.name }),
        timestampMs: nowMs,
      });
      return;
    }

    // A creator-signed roster that no longer lists us is a removal: drop the
    // group's key so nothing further can be read. (The notice carries a throwaway
    // zero key, so there is nothing to keep anyway.)
    //
    // The thread stays, read-only by virtue of having no key, with a system
    // line saying what happened. `removeChannel` would take the whole message
    // history with it, and a conversation and every message in it would vanish
    // with no explanation. The user can delete the thread themselves.
    //
    // Recorded as left through the removal's epoch, as bitchat-ios records it:
    // an older key update arriving late over its other route would otherwise
    // read as a fresh invite to a group that has moved on.
    if (action === "remove") {
      const name = held?.name ?? state.name;
      this.postsAheadOfEpoch.delete(groupIDHex);
      useGroupStore.getState().markRemoved(groupIDHex, state.epoch);
      const nowMs = Date.now();
      useChatStore.getState().addMessage({
        id: `sys-group-removed-${groupIDHex}-${state.epoch}`,
        channel,
        senderID: "",
        senderNickname: "",
        ...systemRow("chat.group.you_were_removed", { name }),
        timestampMs: nowMs,
        isMine: false,
        isSystem: true,
      });
      useActivityStore.getState().record({
        id: `group-removed-${groupIDHex}`,
        channel,
        isDM: false,
        senderID: peerIDFromFingerprint(state.creatorFingerprint),
        senderNickname: name,
        ...systemPreview("chat.group.removed_you", { name }),
        timestampMs: nowMs,
      });
      return;
    }

    useGroupStore.getState().upsertFromState(state);
    useChatStore.getState().addChannel(channel);
    // Posts that were waiting for this key. Any still ahead are held again.
    const waiting = this.postsAheadOfEpoch.get(groupIDHex);
    if (waiting !== undefined) {
      this.postsAheadOfEpoch.delete(groupIDHex);
      for (const { packet, fromRelay } of waiting) {
        this.onGroupMessage(packet, fromRelay);
      }
    }
  }

  // Seal a message under the group's current epoch key and broadcast it as a
  // 0x25 packet. The caller supplies the messageID (shared with the optimistic
  // UI echo) and renders the local copy itself, so this does not echo.
  //
  // `sealed` is false only when we cannot build the packet at all: we do not hold
  // the group, or its key is gone because the creator removed us. `meshLinks`
  // is how many links it actually went out on, which is the difference between
  // "sent" and "nobody was there".
  sendGroupMessage(
    groupIDHex: string,
    text: string,
    messageID: string,
  ): GroupSendResult {
    const group = useGroupStore.getState().get(groupIDHex);
    if (group === undefined) {
      return { sealed: false, meshLinks: 0, relayMembers: 0 };
    }
    const payload = sealGroupMessage({
      content: text,
      messageID,
      senderNickname: this.nickname,
      senderSigningKey: this.identity.signingPubKey,
      senderSigningPrivKey: this.identity.signingPrivKey,
      // Only where Nostr is a route at all: the binding ties this mesh
      // identity to our npub for everyone who reads the post.
      senderNostrBinding: this.internetTransportAllowed()
        ? (this.groupNostrBinding() ?? undefined)
        : undefined,
      timestampMs: Date.now(),
      groupID: group.groupID,
      epoch: group.epoch,
      key: group.key,
    });
    if (payload === null) {
      return { sealed: false, meshLinks: 0, relayMembers: 0 };
    }

    const packet: Packet = {
      type: PacketType.GROUP_MESSAGE,
      ttl: originTtl(PacketType.GROUP_MESSAGE, this.links.degree()),
      flags: Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(BROADCAST_ID),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
    packet.signature = signPacket(packet, this.identity.signingPrivKey);
    this.broadcastPacket(packet);
    // Every member we hold no link to also gets it over Nostr, as bitchat-ios
    // sends one, when a route there is known. A member in range gets both and
    // keeps one: the message ID is shared.
    let relayMembers = 0;
    const accepted: Promise<boolean>[] = [];
    if (this.internetTransportAllowed()) {
      const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
      for (const m of group.members) {
        if (m.fingerprint === myFingerprint) continue;
        const peerID = peerIDFromFingerprint(m.fingerprint);
        if (this.links.hasPeer(peerID)) continue;
        if (useBlockedStore.getState().isBlocked(peerID)) continue;
        const npub = m.nostrPubkeyHex ?? this.nostrAddressFor(peerID);
        if (npub === undefined) continue;
        const envelope = encodeBitchatGroupMessageEnvelope(
          this.identity.peerID,
          peerID,
          payload,
        );
        const published = this.publishGroupEnvelope(
          npub,
          envelope,
          `post:${npub}:${messageID}`,
        );
        // Counted only when a relay is up to take it; otherwise it is held.
        if (this.dmRelaysConnected) {
          relayMembers++;
          accepted.push(published);
        }
      }
    }
    // Report reach, not just that we sealed it. There are no group receipts on
    // either client (bitchat shows no delivery state for groups at all), so
    // this tick is the only thing the user ever sees.
    return {
      sealed: true,
      meshLinks: this.links.size(),
      relayMembers,
      settled: Promise.all(accepted).then(
        (results) => results.filter(Boolean).length,
      ),
    };
  }

  // One gift-wrapped group envelope to one member's npub. Held for the relays
  // under `holdKey` when none takes it: a state on disk, since an invite may
  // have no other way to its member, anything else in memory. Resolves to
  // whether the first attempt was accepted.
  private publishGroupEnvelope(
    npub: string,
    envelope: string,
    holdKey: string,
  ): Promise<boolean> {
    const heldAtMs = Date.now();
    const publish = (): Promise<boolean> =>
      this.publishGroupEnvelopeNow(npub, envelope);
    const generation = currentWipeGeneration();
    return publish().then((ok) => {
      if (ok) return true;
      // A state is held on disk, which a wipe meanwhile has just cleared.
      if (!isCurrentWipeGeneration(generation)) return false;
      if (holdKey.startsWith("state:")) {
        holdGroupRelayCopy(holdKey, { npub, envelope, heldAtMs });
      } else {
        this.holdGroupEnvelope(holdKey, publish, heldAtMs);
      }
      return false;
    });
  }

  private publishGroupEnvelopeNow(
    npub: string,
    envelope: string,
  ): Promise<boolean> {
    const wrapped = this.groupWrapTurn
      .then(() => new Promise((resolve) => setTimeout(resolve, 0)))
      .then(() => {
        const client = this.nostrClient;
        if (client === null || !this.dmRelaysConnected) return false;
        try {
          return { client, ...wrapDm(envelope, this.nostrPrivKey, npub) };
        } catch {
          // A route that is no curve point reaches nobody, now or later, so
          // there is nothing to hold.
          return true;
        }
      });
    // The next wrap waits for this one, not for a relay's answer.
    this.groupWrapTurn = wrapped.catch(() => undefined);
    return wrapped.then((result) =>
      typeof result === "boolean"
        ? result
        : result.client.publish(result.event, undefined, "throwaway").then(
            () => true,
            () => false,
          ),
    );
  }

  private holdGroupEnvelope(
    holdKey: string,
    publish: () => Promise<boolean>,
    heldAtMs = Date.now(),
  ): void {
    if (heldAtMs < Date.now() - HELD_RELAY_POST_MAX_AGE_MS) return;
    this.heldGroupEnvelopes.delete(holdKey);
    this.heldGroupEnvelopes.set(holdKey, { heldAtMs, publish });
    for (const oldest of this.heldGroupEnvelopes.keys()) {
      if (this.heldGroupEnvelopes.size <= MAX_HELD_GROUP_ENVELOPES) break;
      this.heldGroupEnvelopes.delete(oldest);
    }
  }

  // The proof our group posts carry that our Nostr key is ours, so members
  // learn the route. Signed once per launch: it names only fixed keys.
  private cachedGroupNostrBinding: SignedNostrBinding | null | undefined;
  private groupNostrBinding(): SignedNostrBinding | null {
    if (this.cachedGroupNostrBinding === undefined) {
      this.cachedGroupNostrBinding = makeSignedNostrBinding(
        this.identity.signingPubKey,
        this.identity.signingPrivKey,
        this.nostrPrivKey,
      );
    }
    return this.cachedGroupNostrBinding;
  }

  // A roster with our own Nostr route filled in, when Nostr is a route at
  // all. A member keeps the one the roster already carries, which they
  // published themselves (a signed binding on their own post, or an admin's
  // map); one we learned privately, from a contact or their session, is
  // theirs to share and goes to them alone. The routes ride the signed map
  // (state TLV 0x08), so members reach each other over Nostr.
  private withNostrRoutes(members: GroupMember[]): GroupMember[] {
    if (!this.internetTransportAllowed()) return members;
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    return members.map((m) =>
      m.fingerprint === myFingerprint
        ? { ...m, nostrPubkeyHex: this.nostrPubKeyHex }
        : m,
    );
  }

  // Group roster size, for the group chat header, a pending invite's included.
  groupMemberCount(groupIDHex: string): number {
    const groups = useGroupStore.getState();
    return (
      (groups.get(groupIDHex) ?? groups.invite(groupIDHex))?.members.length ?? 0
    );
  }

  // Decrypt and render an incoming group message, if we hold the group and the
  // author is in its roster.
  private onGroupMessage(packet: Packet, fromRelay = false): void {
    // Carried whether or not we are a member, and so before any decrypt, as
    // bitchat-ios does: sealed under the group's key, it is
    // opaque to a relay and cannot be checked, so it gets a store of its own
    // that it cannot overflow into public history. Not one off a relay, whose
    // outer packet nobody signed.
    if (packet.payload.length > 0 && !fromRelay) this.gossip.track(packet);
    const env = decodeGroupEnvelope(packet.payload);
    if (env === null) return;
    const group = useGroupStore.getState().getByID(env.groupID);
    if (group === undefined) return;
    if (env.epoch > group.epoch) {
      this.holdPostAheadOfEpoch(
        bytesToHex(env.groupID),
        packet,
        env.epoch - group.epoch,
        fromRelay,
      );
      // Ask every admin for the state we missed, as bitchat-ios does.
      for (const admin of new Set([
        group.creatorFingerprint,
        ...groupAdmins(group),
      ])) {
        this.askForGroupKey(group, env.epoch, admin);
      }
      return;
    }
    // An older epoch opens with the key it replaced, within a day of the
    // change: a copy sealed just before a roster change (queued offline, a
    // relay copy, a member who missed the update) is not lost. The roster
    // check below is against the current roster all the same.
    const key =
      env.epoch === group.epoch
        ? group.key
        : useGroupStore
            .getState()
            .retiredKey(bytesToHex(env.groupID), env.epoch);
    if (key === undefined) return;

    const plain = openGroupMessage(env, key);
    if (plain === null) return;
    // A Crew Radar pin from bitchat-ios: empty text with telemetry Airhop does
    // not show. bitchat-ios hides it the same way.
    if (plain.content.length === 0) return;

    // The author must be a roster member (openGroupMessage only proved they
    // hold the signing key, not that they belong to this group).
    const senderKeyHex = bytesToHex(plain.senderSigningKey);
    const member = group.members.find(
      (m) => bytesToHex(m.signingKey) === senderKeyHex,
    );
    if (member === undefined) return;

    // Both checks key off the AUTHENTICATED identity, never the outer packet's
    // senderID. The outer signature cannot be relied on: bitchat sends a
    // GROUP_MESSAGE unsigned and authenticates inside the ciphertext, so the
    // header is attacker-controlled, and keying off it would let a blocked
    // member back in by forging it and make the self-echo guard spoofable. The
    // roster fingerprint and the inner signing key are what the crypto proved.
    if (
      bytesToHex(plain.senderSigningKey) ===
      bytesToHex(this.identity.signingPubKey)
    ) {
      return; // our own echo
    }
    if (
      useBlockedStore
        .getState()
        .isBlocked(peerIDFromFingerprint(member.fingerprint))
    ) {
      return;
    }

    // A route the author proved both ways, kept for a member with none, unless
    // a contact of ours already holds that key.
    if (
      plain.senderNostrPubkeyHex !== undefined &&
      member.nostrPubkeyHex === undefined
    ) {
      const holder = this.nostrPubkeyToPeerID.get(plain.senderNostrPubkeyHex);
      if (
        holder === undefined ||
        holder === peerIDFromFingerprint(member.fingerprint)
      ) {
        useGroupStore
          .getState()
          .setMemberNostrKey(
            bytesToHex(env.groupID),
            member.fingerprint,
            plain.senderNostrPubkeyHex,
          );
      }
    }
    // A nickname the v2 signature did not cover could be any member's
    // re-seal under another name, so the roster's name stands in.
    const nickname =
      plain.nicknameVerified && plain.senderNickname.length > 0
        ? plain.senderNickname
        : member.nickname;
    const channel = groupChannel(bytesToHex(env.groupID));
    useChatStore.getState().addChannel(channel);
    useChatStore.getState().addMessage({
      id: plain.messageID,
      channel,
      senderID: peerIDFromFingerprint(member.fingerprint),
      senderNickname: nickname,
      ...inboundText(plain.content, nickname),
      timestampMs: Math.min(plain.timestampMs, Date.now()),
      isMine: false,
    });
  }

  // Ask an admin to resend a group's state: we hold posts sealed under an
  // epoch we have no key for. Once per group and admin per cooldown; a held
  // session or link is not required, since the send queues behind a handshake.
  private askForGroupKey(
    group: { groupID: Uint8Array; epoch: number; members: GroupMember[] },
    observedEpoch: number,
    adminFingerprint: string,
  ): void {
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    if (adminFingerprint === myFingerprint) return;
    const adminPeerID = peerIDFromFingerprint(adminFingerprint);
    if (useBlockedStore.getState().isBlocked(adminPeerID)) return;
    const key = `${bytesToHex(group.groupID)}:${adminFingerprint}`;
    const now = Date.now();
    const last = this.keySyncAskedAt.get(key);
    if (last !== undefined && now - last < GROUP_KEY_SYNC_COOLDOWN_MS) return;
    const request = signGroupKeySyncRequest(
      {
        groupID: group.groupID,
        currentEpoch: group.epoch,
        observedEpoch,
        requesterFingerprint: myFingerprint,
        timestampMs: now,
      },
      this.identity.signingPrivKey,
    );
    const bytes = request === null ? null : encodeGroupKeySyncRequest(request);
    if (bytes === null) return;
    this.keySyncAskedAt.set(key, now);
    // Not through sendGroupStateQueued: a request is worth nothing once the
    // post that prompted it is gone, so nothing is queued for a session. An
    // admin we hold no link to is asked over Nostr too, by the route the
    // roster gives.
    if (!this.links.hasPeer(adminPeerID) && this.internetTransportAllowed()) {
      const npub =
        group.members.find((m) => m.fingerprint === adminFingerprint)
          ?.nostrPubkeyHex ?? this.nostrAddressFor(adminPeerID);
      if (npub !== undefined) {
        void this.publishGroupEnvelope(
          npub,
          encodeBitchatGroupStateEnvelope(
            this.identity.peerID,
            adminPeerID,
            NoisePayloadType.GROUP_KEY_UPDATE,
            bytes,
          ),
          `ask:${npub}:${bytesToHex(group.groupID)}`,
        );
      }
    }
    if (this.links.size() === 0) return;
    if (
      !this.router.sendNoisePayload(
        adminPeerID,
        NoisePayloadType.GROUP_KEY_UPDATE,
        bytes,
      )
    ) {
      this.ensureNoiseSession(adminPeerID);
    }
  }

  // A member asks us, as an admin, to resend a group's state. Answered only to
  // the member the request names, over the session that member holds, with a
  // signature its roster key makes, and only when we are not behind it.
  private onGroupKeySyncRequest(
    body: Uint8Array,
    senderPeerID: string,
    senderFingerprint: string,
  ): void {
    const request = decodeGroupKeySyncRequest(body);
    if (request === null) return;
    const group = useGroupStore.getState().getByID(request.groupID);
    if (group === undefined) return;
    const myFingerprint = groupFingerprint(this.identity.noiseStaticPubKey);
    if (!isGroupAdmin(group, myFingerprint)) return;
    if (senderFingerprint !== request.requesterFingerprint) return;
    const member = group.members.find(
      (m) => m.fingerprint === senderFingerprint,
    );
    if (member === undefined) return;
    if (useBlockedStore.getState().isBlocked(senderPeerID)) return;
    if (!verifyGroupKeySyncRequest(request, member.signingKey)) return;
    if (group.epoch < request.currentEpoch) return;
    const key = `${bytesToHex(group.groupID)}:${senderFingerprint}`;
    const now = Date.now();
    const last = this.keySyncAnsweredAt.get(key);
    if (last !== undefined && now - last < GROUP_KEY_SYNC_COOLDOWN_MS / 2) {
      return;
    }
    const state = signGroupState(
      group,
      group.key,
      this.identity.signingPrivKey,
      myFingerprint,
    );
    const stateBytes = state === null ? null : encodeGroupState(state);
    if (stateBytes === null) return;
    this.keySyncAnsweredAt.set(key, now);
    this.sendGroupStateQueued(
      senderPeerID,
      NoisePayloadType.GROUP_KEY_UPDATE,
      stateBytes,
      false,
    );
  }

  // A group state or key-sync request that came over Nostr. The gift wrap
  // proves only the npub, so the sender is the member that npub routes to:
  // for a group we hold, an admin whose signed route it is (any member, for a
  // request). For a first invite it is the peer we already know that npub as,
  // never one the state's own routing map names: every key in that map is
  // the sender's to choose, so it would let anyone invite as anyone. As
  // bitchat-ios resolves it.
  private onGroupStateOverNostr(
    body: Uint8Array,
    type: number,
    npub: string,
    mappedPeerID: string | undefined,
  ): void {
    if (
      type === NoisePayloadType.GROUP_KEY_UPDATE &&
      isGroupKeySyncRequest(body)
    ) {
      const request = decodeGroupKeySyncRequest(body);
      if (request === null) return;
      const group = useGroupStore.getState().getByID(request.groupID);
      const member = group?.members.find((m) => m.nostrPubkeyHex === npub);
      if (member === undefined) return;
      this.onGroupKeySyncRequest(
        body,
        peerIDFromFingerprint(member.fingerprint),
        member.fingerprint,
      );
      return;
    }
    const state = decodeGroupState(body);
    if (state === null) return;
    const groups = useGroupStore.getState();
    const groupIDHex = bytesToHex(state.groupID);
    const known = groups.get(groupIDHex) ?? groups.invite(groupIDHex);
    // The roster's route names an admin; failing that, a known peer's Noise key
    // does (a roster written with the internet off carries no route), and
    // onGroupState still holds a held group's state to its pinned admins.
    let sender = known?.members.find(
      (m) => m.nostrPubkeyHex === npub && isGroupAdmin(known, m.fingerprint),
    )?.fingerprint;
    if (sender === undefined && mappedPeerID !== undefined) {
      const noise =
        this.registry.get(mappedPeerID)?.noisePubKey ??
        this.contactNoiseKey(mappedPeerID);
      sender = noise === undefined ? undefined : groupFingerprint(noise);
    }
    if (sender === undefined) return;
    this.onGroupState(body, type, sender);
  }

  private contactNoiseKey(peerID: string): Uint8Array | undefined {
    const hex = useContactsStore.getState().getContact(peerID)?.noisePubKeyHex;
    return hex !== undefined && HEX_32.test(hex) ? hexToBytes(hex) : undefined;
  }

  private forgetKeySync(groupIDHex: string): void {
    const prefix = `${groupIDHex}:`;
    for (const key of [...this.keySyncAskedAt.keys()]) {
      if (key.startsWith(prefix)) this.keySyncAskedAt.delete(key);
    }
  }

  private holdPostAheadOfEpoch(
    groupIDHex: string,
    packet: Packet,
    ahead: number,
    fromRelay: boolean,
  ): void {
    // A group left since its posts were held has no epoch coming to open
    // them, so they give up their places first.
    const groups = useGroupStore.getState();
    for (const id of [...this.postsAheadOfEpoch.keys()]) {
      if (groups.get(id) === undefined) this.postsAheadOfEpoch.delete(id);
    }
    const held = this.postsAheadOfEpoch.get(groupIDHex) ?? [];
    held.push({ packet, ahead, fromRelay });
    this.postsAheadOfEpoch.set(groupIDHex, held);
    let total = 0;
    for (const posts of this.postsAheadOfEpoch.values()) total += posts.length;
    if (total <= MAX_POSTS_AHEAD_OF_EPOCH) return;
    // The furthest ahead anywhere, the latest held of those.
    let worstGroup = groupIDHex;
    let worstIndex = held.length - 1;
    let worstAhead = ahead;
    for (const [group, posts] of this.postsAheadOfEpoch) {
      for (let i = 0; i < posts.length; i++) {
        if (posts[i].ahead >= worstAhead) {
          worstGroup = group;
          worstIndex = i;
          worstAhead = posts[i].ahead;
        }
      }
    }
    const posts = this.postsAheadOfEpoch.get(worstGroup) ?? [];
    posts.splice(worstIndex, 1);
    if (posts.length === 0) this.postsAheadOfEpoch.delete(worstGroup);
  }

  // Surface an incoming file as a receive card while its fragments reassemble,
  // so a slow transfer shows exact progress instead of appearing out of
  // nowhere. The reported total is fragment-estimated and snaps to exact on
  // finish.
  //
  // Only a file this device will show gets a card. A stream addressed to
  // somebody else is one we only relay, and a card for it would tell a
  // bystander a file was coming to them. A directed one goes in the sender's
  // thread; a public one in the mesh room, where an untagged public file lands
  // (the Airhop channel tag is inside the file, unread until it completes). A
  // sealed DM file rides NOISE_ENCRYPTED, which also carries rosters and other
  // small payloads, so it gets a card only once it is too long to be one.
  //
  // Fragments carry no signature, so a card is a claim nobody has checked yet.
  // It is kept to what a genuine file could become: a sender whose file could
  // pass senderIsAuthentic, at most MAX_INBOUND_CARDS at once (a stream past
  // that still lands when whole, with no card), and in the mesh room no name,
  // since nothing proves who is sending until the file verifies. A DM card is
  // in the sender's own thread, which names them anyway.
  //
  // `fragment` is the one that made this progress. Its recipient is the
  // parent's, which is how a stream is told apart before it is whole.
  private onFragmentProgress(p: FragmentProgress, fragment: Packet): void {
    const id = `rx-${p.key}`;
    const store = useTransferStore.getState();
    if (store.transfers[id] === undefined) {
      if (p.received !== 1) return;
      if (store.activeCount("receive") >= MAX_INBOUND_CARDS) return;
      const channel = this.incomingFileChannel(p, fragment);
      if (channel === null) return;
      const senderHex = p.key.split("_")[0];
      store.begin({
        id,
        direction: "receive",
        channel,
        peerLabel: channel.startsWith("dm:")
          ? resolveDisplayName(senderHex)
          : "",
        // Real type/name are unknown until the file's TLV decodes on completion.
        type: "document",
        name: t("notif.incoming_file"),
        totalBytes: p.total * FRAG_DATA_SIZE,
        startedAtMs: Date.now(),
      });
    }
    if (p.received >= p.total) store.finish(id);
    else store.advance(id, p.receivedBytes);
  }

  // Where an incoming stream's card belongs, or null for one that gets none.
  private incomingFileChannel(
    p: FragmentProgress,
    fragment: Packet,
  ): string | null {
    const senderHex = bytesToHex(fragment.senderID);
    if (senderHex === this.identity.peerID) return null;
    if (useBlockedStore.getState().isBlocked(senderHex)) return null;
    if (!this.hasSigningKeyFor(senderHex)) return null;
    const broadcast = isBroadcast(fragment);
    const toUs =
      !broadcast && isForMe(fragment, hexToBytes(this.identity.peerID));
    if (p.originalType === PacketType.FILE_TRANSFER) {
      if (toUs) return `dm:${senderHex}`;
      if (!broadcast) return null;
      const joined = useChatStore.getState().channels.includes(BRIDGE_CHANNEL);
      return joined ? BRIDGE_CHANNEL : null;
    }
    // Sealed in a session: without one, it can never be opened.
    if (
      p.originalType === PacketType.NOISE_ENCRYPTED &&
      toUs &&
      p.total * FRAG_DATA_SIZE > SEALED_FILE_CARD_MIN_BYTES &&
      this.registry.sessionFor(senderHex) !== undefined
    ) {
      return `dm:${senderHex}`;
    }
    return null;
  }

  // ---- Gateway carrier (0x28) ----

  // A Nostr event ferried over the mesh by a gateway. Two flows:
  //   fromGateway (broadcast): a gateway with internet rebroadcast a geohash
  //     event; surface it so mesh-only users see the channel.
  //   toGateway (directed to us): a mesh-only peer asks us to publish its event
  //     to Nostr. Only honored when this device is a gateway.
  // Either way the event is verified against its own Schnorr signature before
  // it is acted on, so a relay or gateway cannot forge or alter it. The BRIDGE
  // variants go to BridgeService, the mesh-island bridge.
  private onNostrCarrier(packet: Packet): void {
    const carrier = decodeNostrCarrier(packet.payload);
    if (carrier === null) return;
    // A cell that is not a geohash names nowhere anything could be published
    // or rendered, in either direction, so it goes before any parse or
    // signature check, as in bitchat-ios.
    if (!isValidCarrierGeohash(carrier.geohash)) return;
    // Bridge carriers belong to the BridgeService, which does its own event
    // verification, dedup and per-depositor rate limiting. A deposit asks this
    // phone to publish from its own connection and is budgeted by who made
    // it, so it has to be addressed to us and signed by the peer it names, as
    // bitchat-ios requires of every directed carrier; otherwise a rotating
    // forged sender ID gets a fresh budget each time. That packet check is
    // skipped when the bridge would refuse the deposit anyway. fromBridge
    // broadcasts are unsigned by design and stay accepted as they are, with
    // the bridge on or off.
    if (carrier.direction === CarrierDirection.TO_BRIDGE) {
      const senderID = bytesToHex(packet.senderID);
      if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;
      if (!this.bridgeService.acceptsDeposits()) return;
      if (!this.senderIsAuthentic(packet, senderID)) return;
      this.bridgeService.handleMeshCarrier(carrier, senderID, true);
      return;
    }
    if (carrier.direction === CarrierDirection.FROM_BRIDGE) {
      // Any directed one is refused, not only one addressed to us: one
      // addressed elsewhere skipped the relay gate on its way here.
      this.bridgeService.handleMeshCarrier(
        carrier,
        bytesToHex(packet.senderID),
        !isBroadcast(packet),
      );
      return;
    }
    // The remainder handles only the gateway directions.
    if (
      carrier.direction !== CarrierDirection.TO_GATEWAY &&
      carrier.direction !== CarrierDirection.FROM_GATEWAY
    ) {
      return;
    }
    // A downlink rides a broadcast. A directed one skips the relay gate and
    // its verification budget, and bitchat-ios never sends or handles one.
    if (
      carrier.direction === CarrierDirection.FROM_GATEWAY &&
      !isBroadcast(packet)
    ) {
      return;
    }

    let event: NostrEvent;
    try {
      event = JSON.parse(
        new TextDecoder().decode(carrier.eventJSON),
      ) as NostrEvent;
    } catch {
      return;
    }
    // The tag gates below run before any signature check, so on whatever
    // shape the JSON happens to have.
    if (
      typeof event !== "object" ||
      event === null ||
      typeof event.id !== "string" ||
      !Array.isArray(event.tags)
    ) {
      return;
    }

    // Loop / duplicate break: a carried event is only acted on once. Recorded
    // only once verified, below, so a forged copy cannot poison the set.
    //
    // The Schnorr check is the expensive part, so each direction runs its cheap
    // gates first, in bitchat-ios's order, as BridgeService does for its
    // carriers.
    if (this.seenCarrierEventIDs.has(event.id)) return;

    if (carrier.direction === CarrierDirection.FROM_GATEWAY) {
      // Downlink: render the ferried geohash chat into its channel.
      //
      // The same three structural gates the uplink applies below, for the same
      // reason. A downlink carrier is unsigned at the packet layer by design
      // (it is a broadcast), so the only thing vouching for the payload is the
      // inner event's own Nostr signature, and that proves who wrote it, not
      // that it belongs in this room, this cell, or this moment. Without these,
      // anyone in BLE range could take any correctly signed event off a public
      // relay and have it rendered as live chat here: a months-old message
      // replayed as current, or a kind-1 note the author never posted as chat.
      // BridgeService.handleDownlink already gates its own path this way.
      if (!GATEWAY_CARRIED_KINDS.has(event.kind)) return;
      if (!this.isFreshCarrierEvent(event)) return;
      const inCell = event.tags.some(
        (t) => t.length >= 2 && t[0] === "g" && t[1] === carrier.geohash,
      );
      if (!inCell) return;
      if (!verifyEvent(event)) return;
      this.seenCarrierEventIDs.add(event.id);
      // A reaction is carried for the bitchat-ios phones behind us; Airhop
      // shows none on a note, so it stops here.
      if (event.kind === GEOHASH_CHANNEL_KIND) {
        this.geoChannels?.ingestCarriedEvent(event);
      } else if (event.kind === LOCATION_NOTE_KIND) {
        this.geoChannels?.ingestCarriedNote(event, carrier.geohash);
      }
      return;
    }

    // Uplink: publish on the sender's behalf, but only if we are a gateway and
    // the carrier is directed at us. The same two switches the capability bit
    // reads: with the internet off a deposit has no connection to go out on,
    // and holding it would publish it whenever the user next turned it on.
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;
    if (!this.gatewayAcceptsDeposits()) return;

    // Structural gate, as in bitchat: only ever publish a fresh event of a
    // carried kind whose own #g tag matches the carrier's cell. Without this
    // the gateway is an open proxy that would relay any kind, any content, to
    // any cell on a mesh peer's say-so.
    const depositor = bytesToHex(packet.senderID);
    if (!GATEWAY_CARRIED_KINDS.has(event.kind)) return;
    if (!this.isFreshCarrierEvent(event)) return;
    const taggedCell = event.tags.some(
      (t) => t.length >= 2 && t[0] === "g" && t[1] === carrier.geohash,
    );
    if (!taggedCell) return;

    // Authenticate the depositor: the carrier packet is signed by the mesh peer
    // that deposited it (bitchat requires this too), so the rate limit below
    // keys to a real identity rather than a spoofable ID. Drop if we cannot
    // verify (no signing key held for them, or bad signature).
    if (!this.senderIsAuthentic(packet, depositor)) return;

    // Absorb a repeat of something already handled, before the rate limit
    // spends a token on it. bitchat guards the same cases: already published by
    // us, or already waiting in the bag.
    if (
      this.publishedEventIDs.has(event.id) ||
      this.queuedUplinks.some((q) => q.event.id === event.id)
    ) {
      return;
    }

    // Per-depositor rate limit so one peer cannot make us flood relays.
    if (!this.allowUplinkDeposit(depositor)) return;

    if (!verifyEvent(event)) return;
    this.seenCarrierEventIDs.add(event.id);

    // No connection right now: hold it rather than dropping it. The deposit was
    // directed at us, so nobody else is carrying a copy.
    if (!this.relaysConnected) {
      this.enqueueUplink(depositor, carrier.geohash, event);
      return;
    }

    this.publishDeposit(depositor, carrier.geohash, event);
  }

  // Recorded as ours before publishing: when our own relay subscription echoes
  // it back, the downlink rebroadcaster must not push it onto the mesh again
  // (the originating peer and its neighbors already hold the BLE copy).
  //
  // A deposit no relay took goes back in the bag for the next flush, as
  // bitchat-ios's relay manager queues a send for a relay that is not
  // connected, including across a relay-pool rebuild. Not once the bag was
  // dropped since: that is the user withdrawing it.
  private publishDeposit(
    depositor: string,
    geohash: string,
    event: NostrEvent,
  ): void {
    const channels = this.geoChannels;
    if (channels === null) return;
    const consent = this.uplinkConsent;
    this.publishedEventIDs.add(event.id);
    void channels.publishCarriedEvent(event, geohash).then((ok) => {
      if (ok || this.uplinkConsent !== consent) return;
      this.publishedEventIDs.delete(event.id);
      this.enqueueUplink(depositor, geohash, event);
    });
  }

  // The toggle, the internet switch or a stop withdrew the gateway: other
  // people's messages, accepted on the promise of putting them on the
  // internet, must not go out when it returns.
  private dropQueuedUplinks(): void {
    this.queuedUplinks.length = 0;
    this.uplinkConsent++;
  }

  // Hold a deposit for a gateway whose relays are down, within both bounds,
  // as bitchat-ios holds them: a depositor at its share is refused, and a full
  // bag drops its oldest.
  private enqueueUplink(
    depositor: string,
    geohash: string,
    event: NostrEvent,
  ): void {
    const mine = this.queuedUplinks.filter((q) => q.depositor === depositor);
    if (mine.length >= MAX_QUEUED_UPLINKS_PER_DEPOSITOR) return;
    if (this.queuedUplinks.length >= MAX_QUEUED_UPLINKS) {
      this.queuedUplinks.shift();
    }
    this.queuedUplinks.push({ depositor, geohash, event });
  }

  // Publish everything held while the relays were unreachable or refused it.
  // Called when the pool reports a connection, the trigger bitchat flushes on
  // too, and on the outbox sweep for a deposit whose cell's relays failed while
  // another stayed up. Events that went out by another route in the meantime
  // are skipped rather than published twice.
  //
  // An entry that went stale in the bag is dropped, not published: receivers
  // refuse a carried event past the freshness window, so it would reach nobody.
  private flushQueuedUplinks(): void {
    if (!this.gatewayAcceptsDeposits()) return;
    if (!this.relaysConnected || this.queuedUplinks.length === 0) return;
    const queued = this.queuedUplinks;
    this.queuedUplinks = [];
    for (const item of queued) {
      if (this.publishedEventIDs.has(item.event.id)) continue;
      if (!this.isFreshCarrierEvent(item.event)) continue;
      this.publishDeposit(item.depositor, item.geohash, item.event);
    }
  }

  // Hold one of our own room posts whose relay copy did not go out while its
  // radio copy did. The composer shows such a post sent, and nothing else would
  // put it on the internet, so members out of range would never get it.
  // Republished as the same message when a relay connects; receivers collapse a
  // second copy by row.
  private holdRelayPost(
    publish: () => Promise<boolean>,
    heldAtMs = Date.now(),
  ): void {
    if (heldAtMs < Date.now() - HELD_RELAY_POST_MAX_AGE_MS) return;
    if (this.heldRelayPosts.length >= MAX_HELD_RELAY_POSTS) {
      this.heldRelayPosts.shift();
    }
    this.heldRelayPosts.push({ heldAtMs, publish });
  }

  // Called when the pool reports a connection and on the outbox sweep. One
  // that fails again waits for the next, inside the same age bound.
  private flushHeldRelayPosts(): void {
    if (!this.relaysConnected) return;
    const held = this.heldRelayPosts;
    this.heldRelayPosts = [];
    for (const { heldAtMs, publish } of held) {
      if (heldAtMs < Date.now() - HELD_RELAY_POST_MAX_AGE_MS) continue;
      void publish().then((ok) => {
        if (!ok) this.holdRelayPost(publish, heldAtMs);
      });
    }
    const envelopes = [...this.heldGroupEnvelopes];
    this.heldGroupEnvelopes.clear();
    for (const [holdKey, { heldAtMs, publish }] of envelopes) {
      void publish().then((ok) => {
        if (!ok) this.holdGroupEnvelope(holdKey, publish, heldAtMs);
      });
    }
    if (!this.dmRelaysConnected) return;
    const generation = currentWipeGeneration();
    for (const [holdKey, copy] of takeGroupRelayCopies()) {
      void this.publishGroupEnvelopeNow(copy.npub, copy.envelope).then((ok) => {
        if (!ok && isCurrentWipeGeneration(generation)) {
          holdGroupRelayCopy(holdKey, copy);
        }
      });
    }
  }

  // Whether this phone carries deposits for its neighbors: the gateway
  // toggle, and the internet switch the toggle depends on.
  private gatewayAcceptsDeposits(): boolean {
    const { gatewayEnabled, internetEnabled } = useSettingsStore.getState();
    return gatewayEnabled && internetEnabled;
  }

  // Consume a per-depositor token from a 60s sliding window. Returns false when
  // the depositor is over quota.
  private allowUplinkDeposit(depositor: string): boolean {
    return this.uplinkDeposits.tryAcquire(depositor, Date.now());
  }

  // ---- Gateway origination (0x28) ----

  // Uplink: relays were unreachable for one of our own geohash posts. If a
  // nearby peer advertises the gateway capability, ferry the signed event to it
  // in a directed, signed toGateway carrier so it can publish on our behalf. The
  // carrier floods toward the gateway (it may be several hops away), as
  // bitchat's does.
  private uplinkGeohashEvent(event: NostrEvent, geohash: string): void {
    const gateway = this.registry.firstReachableGateway();
    if (gateway === undefined) return;
    // Never re-uplink an event we learned over the mesh: only our own fresh
    // posts should be ferried. (Our posts are not in seenCarrierEventIDs.)
    if (this.seenCarrierEventIDs.has(event.id)) return;
    const payload = encodeNostrCarrier({
      direction: CarrierDirection.TO_GATEWAY,
      geohash,
      eventJSON: new TextEncoder().encode(JSON.stringify(event)),
    });
    if (payload === null) return;
    // Directed + signed: the gateway keys its uplink quotas to an authenticated
    // depositor, so bitchat gateways require the packet signature to verify. The
    // inner event carries its own Schnorr signature.
    this.sendDirectedCarrier(payload, gateway.peerID);
  }

  // Downlink: every event our own geohash-channel relay subscription delivers
  // is offered here. When this device is a gateway we wrap fresh, genuinely
  // inbound relay events in a fromGateway broadcast carrier so mesh-only peers
  // see the channel, under bitchat's loop rules, within a per-minute airtime
  // budget.
  private rebroadcastRelayEvent(event: NostrEvent, geohash: string): void {
    if (!useSettingsStore.getState().gatewayEnabled) return;
    if (!GATEWAY_CARRIED_KINDS.has(event.kind)) return;
    // Freshness + geohash gate before spending any budget: a (re)subscribe
    // backfills up to an hour, but receivers drop anything older than the same
    // window, so ferrying backfill would burn airtime on events no one accepts.
    if (!this.isFreshCarrierEvent(event)) return;
    const tagged = event.tags.some(
      (t) => t.length >= 2 && t[0] === "g" && t[1] === geohash,
    );
    if (!tagged) return;
    // Loop rules: never ferry a mesh-carried event (seenCarrierEventIDs), an
    // event we ourselves uplinked (publishedEventIDs), or one already ferried
    // (rebroadcastEventIDs).
    if (
      this.seenCarrierEventIDs.has(event.id) ||
      this.publishedEventIDs.has(event.id) ||
      this.rebroadcastEventIDs.has(event.id) ||
      this.pendingDownlinks.some((p) => p.event.id === event.id)
    ) {
      return;
    }
    if (!verifyEvent(event)) return;

    this.pendingDownlinks.push({ event, geohash });
    if (this.pendingDownlinks.length > MAX_PENDING_DOWNLINKS) {
      this.pendingDownlinks.shift();
    }
    this.drainDownlinks();
  }

  // Ferry what the budget allows now, and wait for the window to free for the
  // rest: a quiet cell brings no next event to drive it.
  private drainDownlinks(): void {
    if (!useSettingsStore.getState().gatewayEnabled) {
      this.dropPendingDownlinks();
      return;
    }
    const now = Date.now();
    this.downlinkSendTimes = this.downlinkSendTimes.filter(
      (t) => now - t < 60_000,
    );
    while (
      this.pendingDownlinks.length > 0 &&
      this.downlinkSendTimes.length < DOWNLINK_EVENTS_PER_MINUTE
    ) {
      const item = this.pendingDownlinks.shift();
      if (item === undefined) break;
      const { event, geohash } = item;
      // Rechecked at send time: another gateway may have put it on the radio
      // while it waited, or it may have gone past what receivers take.
      if (
        !this.isFreshCarrierEvent(event) ||
        this.seenCarrierEventIDs.has(event.id)
      ) {
        continue;
      }
      const payload = encodeNostrCarrier({
        direction: CarrierDirection.FROM_GATEWAY,
        geohash,
        eventJSON: new TextEncoder().encode(JSON.stringify(event)),
      });
      if (payload === null) continue;
      this.broadcastCarrier(payload);
      // Marked after the send, so an event dropped from a full queue stays
      // retryable on a relay redelivery.
      this.rebroadcastEventIDs.add(event.id);
      this.downlinkSendTimes.push(now);
    }
    if (this.pendingDownlinks.length === 0 || this.downlinkTimer !== null) {
      return;
    }
    const oldest = Math.min(...this.downlinkSendTimes);
    this.downlinkTimer = setTimeout(
      () => {
        this.downlinkTimer = null;
        this.drainDownlinks();
      },
      Math.max(50, 60_000 - (now - oldest)),
    );
  }

  private dropPendingDownlinks(): void {
    if (this.downlinkTimer !== null) clearTimeout(this.downlinkTimer);
    this.downlinkTimer = null;
    this.pendingDownlinks = [];
  }

  private isFreshCarrierEvent(event: NostrEvent): boolean {
    return (
      Math.abs(Date.now() / 1000 - event.created_at) <=
      CARRIER_MAX_EVENT_AGE_SECONDS
    );
  }

  // ---- Mesh diagnostics (ping / pong) ----

  // Send a directed echo request to a peer and resolve with its round-trip
  // latency and hop count, or null if no pong arrives within the timeout. The
  // ping floods toward the target (it may be several hops away); only the named
  // recipient answers.
  sendMeshPing(peerID: string): Promise<MeshPingResult | null> {
    return new Promise((resolve) => {
      const nonce = newPingNonce();
      const nonceHex = bytesToHex(nonce);
      const packet: Packet = {
        type: PacketType.PING,
        ttl: MESH_PING_TTL,
        flags: Flags.HAS_RECIPIENT, // unsigned, directed
        senderID: hexToBytes(this.identity.peerID),
        recipientID: hexToBytes(peerID),
        timestamp: Date.now(),
        signature: new Uint8Array(64),
        payload: encodeMeshPing({ nonce, originTTL: MESH_PING_TTL }),
      };
      const timer = setTimeout(() => {
        const pending = this.pendingPings.get(nonceHex);
        if (pending !== undefined) {
          this.pendingPings.delete(nonceHex);
          pending.resolve(null);
        }
      }, MESH_PING_TIMEOUT_MS);
      this.pendingPings.set(nonceHex, {
        peerID,
        sentAtMs: Date.now(),
        resolve,
        timer,
      });
      this.broadcastPacket(packet);
    });
  }

  // Answer a ping addressed to us with a pong echoing its nonce. Pings addressed
  // elsewhere are already flood-relayed toward their target in handleFrame.
  private onPing(packet: Packet, linkID: string): void {
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;
    const ping = decodeMeshPing(packet.payload);
    if (ping === null) return;

    // Anti-amplification: cap the pong rate per physical link. Pings are
    // unsigned, so keying on the claimed sender would let one link forge sender
    // IDs to emit unbounded pongs; the ingress link is the real identity.
    const now = Date.now();
    const last = this.lastPongAtByLink.get(linkID) ?? 0;
    if (now - last < MESH_PONG_MIN_INTERVAL_MS) return;
    this.lastPongAtByLink.set(linkID, now);

    const pong: Packet = {
      type: PacketType.PONG,
      ttl: MESH_PING_TTL,
      flags: Flags.HAS_RECIPIENT,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: packet.senderID.slice(),
      timestamp: now,
      signature: new Uint8Array(64),
      payload: encodeMeshPing({ nonce: ping.nonce, originTTL: MESH_PING_TTL }),
    };
    this.broadcastPacket(pong);
  }

  // Resolve a pong against its outstanding probe. The unguessable echoed nonce
  // plus the sender check bind the reply to the peer we probed; hops come from
  // the pong's TTL decrements on the return path.
  private onPong(packet: Packet): void {
    if (bytesToHex(packet.recipientID) !== this.identity.peerID) return;
    const pong = decodeMeshPing(packet.payload);
    if (pong === null) return;
    const nonceHex = bytesToHex(pong.nonce);
    const pending = this.pendingPings.get(nonceHex);
    if (pending === undefined) return;
    if (pending.peerID !== bytesToHex(packet.senderID)) return;
    this.pendingPings.delete(nonceHex);
    clearTimeout(pending.timer);
    pending.resolve({
      rttMs: Math.max(0, Date.now() - pending.sentAtMs),
      hops: pingHopCount(pong.originTTL, packet.ttl),
    });
  }

  // Re-resolve position and re-subscribe geo channels and the bridge's
  // rendezvous cell. Called on pull-to-refresh, after the user joins a new
  // location channel, and after a location grant.
  refreshGeoChannels(): void {
    void this.geoChannels?.refresh();
    void this.bridgeService.refresh();
  }

  // Cancel an in-flight attachment transfer (sending or receiving) by its id.
  cancelTransfer(transferId: string): void {
    this.fileXfer.cancel(transferId);
  }

  // Send a DM, queueing it for later delivery if no route exists right now.
  //
  // `messageID` ties the queued copy back to the ChatMessage the UI already
  // rendered, so a later flush can mark that exact bubble delivered. Omit it for
  // internal resends (flushOutbox passes the original id back in).
  sendDm(
    recipientPeerID: string,
    text: string,
    messageID?: string,
  ): "sent" | "sent-nostr" | "needs-courier" | "queued" {
    // A stable id for this message, reused across the mesh envelope, the outbox,
    // and any retry, so a delivery receipt can always be matched to it.
    const msgID = messageID ?? newMessageId();

    // A Nostr key whose thread was folded into a peer's is that peer now. A
    // send still naming it (one held for undo across a card exchange, say)
    // goes to them: the cell that let it leave pseudonymously is gone, and
    // our main identity must never write to a cell key.
    if (recipientPeerID.startsWith("nostr_")) {
      const folded = useChatStore
        .getState()
        .resolveChannel(`dm:${recipientPeerID}`);
      if (folded !== `dm:${recipientPeerID}`) {
        return this.sendDm(folded.slice("dm:".length), text, msgID);
      }
    }

    // Queued before anything goes out, so a fast receipt cannot beat its entry,
    // and kept until a receipt: "sent" only means it left the device. A flood
    // has no ack, a session can be stale, and a relay may hold it for days. A
    // retry reuses the message id, and the recipient collapses the duplicate.
    this.enqueueOutbox({
      id: msgID,
      recipientPeerID,
      channel: `dm:${recipientPeerID}`,
      text,
      createdAtMs: Date.now(),
      timerMs: this.rowTimerMs(`dm:${recipientPeerID}`, msgID),
    });

    // A Nostr-only correspondent (we've never heard their ANNOUNCE, so we have
    // no peerID for them). There is no mesh route to look up, so reply over the
    // same transport their message arrived on. With no relay live it waits in
    // the outbox; a Nostr-only peer has no mesh key, so nothing can courier
    // it: it is queued, not carried.
    if (recipientPeerID.startsWith("nostr_")) {
      return this.sendToNostrPeer(recipientPeerID, msgID, text)
        ? "sent-nostr"
        : "queued";
    }

    const result = this.trySendDm(recipientPeerID, text, msgID);
    if (result === "handshaking") return "queued";

    if (result === "needs-courier") {
      // No route now. Hand a sealed copy to the mesh so any peer that meets the
      // recipient can deliver it, beside our own queued copy in case they
      // simply walk back to us. The recipient dedupes by message id if both
      // arrive. "carried" only when a courier actually took a sealed copy (we
      // hold the recipient's Noise key); otherwise it is merely queued.
      return this.sendViaCourier(recipientPeerID, text, msgID)
        ? "needs-courier"
        : "queued";
    }
    return result;
  }

  // A DM to a Nostr-only correspondent, over the transport their messages
  // arrive on: a geohash-DM peer from our per-cell identity over the cell's
  // relays, everyone else from our main Nostr identity. Returns whether it
  // went out.
  //
  // The cell is read from the store, not through geoChannels, so a geohash-DM
  // peer waits for that service rather than falling to the main identity,
  // which would tie our npub and peer ID to the per-cell pseudonym.
  private sendToNostrPeer(
    recipientPeerID: string,
    msgID: string,
    text: string,
  ): boolean {
    const pubkey = recipientPeerID.slice("nostr_".length);
    const geohash = useChatStore.getState().geoDmCells[pubkey];
    if (geohash === undefined) return this.publishNostrDm(pubkey, msgID, text);
    const sent =
      this.geoChannels?.sendGeoDm(geohash, pubkey, msgID, text, (accepted) =>
        this.onRelayAnswer(msgID, accepted),
      ) ?? false;
    if (sent) useOutboxStore.getState().markNostrSent(msgID);
    return sent;
  }

  // Attempt delivery over the best available transport, without queueing.
  // Never for a `nostr_` recipient: those go through sendToNostrPeer.
  //
  // `allowNostr` false skips the relay tier: a flush passes it for a message
  // whose relay copy is not yet due again (nostrResendDue).
  private trySendDm(
    recipientPeerID: string,
    text: string,
    msgID: string,
    allowNostr = true,
  ): "sent" | "sent-nostr" | "needs-courier" | "handshaking" {
    // Held as a handshake is: nothing left the device, and the entry stays
    // queued without being charged an attempt.
    if (this.timerChangeHeld(recipientPeerID, msgID)) return "handshaking";
    // The Double Ratchet first (Airhop-to-Airhop only), for its per-message
    // forward secrecy on top of the Noise transport. Every path carries the
    // message id and supports receipts: the ratchet via its own envelope, Noise
    // via the bitchat PrivateMessagePacket, and Nostr via the bitchat1
    // envelope.
    const drState = this.ratchetFor(recipientPeerID);
    const hasDirectLink = this.links.hasPeer(recipientPeerID);
    // A directed encrypted packet reaches the peer over the mesh either by a
    // direct link (unicast) or, lacking one, by flooding through a neighbor who
    // relays it on (multi-hop, bitchat-style). With no direct link AND no
    // neighbor to relay through, the mesh cannot help, so we fall to Nostr.
    // Every radio, not Bluetooth alone: a neighbor reachable only on the WiFi
    // fast path is still a neighbor to hand the packet to, and counting it out
    // spends the internet on a hop this node can make itself.
    const canReachMesh = hasDirectLink || this.links.size() > 0;
    // Every mesh tier needs the peer reachable, as bitchat-ios does before it
    // sends over the mesh: held on a link, or heard within the registry TTL. A
    // flood to a peer who has left is a send nobody receives, and it would keep
    // the message from ever reaching Nostr or a courier below.
    const peer = this.registry.get(recipientPeerID);
    // Same gate as the receipt path: a ratchet that has not yet been given a
    // sending chain cannot encrypt, and the Noise transport below is a fully
    // valid route in the meantime. Falling through costs this one message its
    // per-message forward secrecy; throwing would cost the user their message
    // and surface as an exception inside the composer.
    if (
      peer !== undefined &&
      drState !== undefined &&
      canEncrypt(drState) &&
      canReachMesh
    ) {
      this.sendDRMessage(
        recipientPeerID,
        encodeDmMessage(
          msgID,
          text,
          Date.now(),
          this.wireTimerFor(recipientPeerID, msgID),
        ),
        drState,
      );
      this.onDmPassed(recipientPeerID);
      this.scheduleDmFailover(recipientPeerID, msgID);
      return "sent";
    }

    // Priority 2: Noise XX handshake when we can reach the peer over the mesh
    // but have no session yet. Gated on canReachMesh (not a direct link), so a
    // peer reachable only multi-hop still gets a handshake: msg1 is a
    // recipient-addressed, TTL-7 packet FLOODED via unicastFn, exactly as
    // bitchat does. Every
    // relay forwards it and only the addressee acts on it; the msg2/msg3 replies
    // flood back the same way (see onNoiseHandshake).
    if (peer !== undefined && peer.session === undefined && canReachMesh) {
      if (
        this.activeHandshake(recipientPeerID) === undefined &&
        this.handshakeLimiter.allow(recipientPeerID, Date.now())
      ) {
        const hs = NoiseHandshake.createInitiator(
          this.identity.noiseStaticPrivKey,
        );
        const msg1 = hs.writeMsg1();
        this.storePendingHandshake(recipientPeerID, {
          handshake: hs,
          role: "initiator",
          startedAt: Date.now(),
        });
        const pkt = this.makeHandshakePacket(hexToBytes(recipientPeerID), msg1);
        this.unicastFn(recipientPeerID, pkt);
      }
      // NOT "sent". Nothing carrying the user's words has left the device: a
      // handshake is running, or the budget refused one.
      //
      // The caller enqueues on this, and the outbox is the only copy: a
      // completed handshake flushes it (releaseToSession), a stuck one leaves
      // it for the next flush. One copy is what lets a reclaimed payment or a
      // deleted message stay unsent once the session forms.
      //
      // A handshake that never answers (a lost reply, a route that carries
      // announces one way only) would hold the DM for as long as the peer is
      // heard, so a relay copy follows once the handshake's own timeout and
      // the usual mesh-first window have both run out.
      this.scheduleDmFailover(
        recipientPeerID,
        msgID,
        HANDSHAKE_TIMEOUT_MS + DM_NOSTR_FAILOVER_MS,
      );
      return "handshaking";
    }

    // Priority 3: an established Noise session over the mesh. Comes BEFORE the
    // internet on purpose: when a radio already reaches this peer (directly, or
    // multi-hop through a neighbor), using a relay instead would spend data and
    // hand a third party the metadata for a hop we can make ourselves. The
    // messageID rides inside the bitchat PrivateMessagePacket so receipts resolve
    // to the right bubble.
    //
    // Gated on `canReachMesh` like Priority 1: the packet is recipient-addressed
    // and TTL-bounded, so with no direct link the unicast floods it for a relay
    // to carry (multi-hop). With no direct link AND no neighbor, the mesh can't
    // help, so this is skipped and Nostr takes over.
    if (peer?.session !== undefined && canReachMesh) {
      // Only "sent" means it actually went out. A payload too long for one
      // PrivateMessagePacket falls through to the options below.
      const timer = this.wireTimerFor(recipientPeerID, msgID);
      if (this.router.sendDm(recipientPeerID, text, msgID, timer) === "sent") {
        this.onDmPassed(recipientPeerID);
        this.scheduleDmFailover(recipientPeerID, msgID);
        return "sent";
      }
    }

    // Priority 4: Nostr gift-wrap DM over the internet, for a peer no radio
    // reaches. The address can come from a saved contact (nostrAddressFor),
    // which outlives the router's registry, so a first send and an outbox flush
    // both reach a peer the registry has forgotten.
    const nostrPubkey = allowNostr
      ? this.nostrAddressFor(recipientPeerID)
      : undefined;
    if (
      nostrPubkey !== undefined &&
      this.publishNostrDm(
        nostrPubkey,
        msgID,
        text,
        this.wireTimerFor(recipientPeerID, msgID),
        recipientPeerID,
      )
    ) {
      return "sent-nostr";
    }

    // Priority 5: nothing reached them now, so hand it to the courier layer.
    return "needs-courier";
  }

  // A DM that left over the mesh also goes to relays if no DELIVERED came
  // back within DM_NOSTR_FAILOVER_MS, as bitchat-ios does: a link or a
  // hop that silently stalls (a peer walking off mid-write) would otherwise
  // hold it until the next outbox flush, minutes away. The receiver collapses
  // the second copy by message id. A send that left over the mesh restarts
  // the window; one still waiting on a handshake keeps the earlier deadline.
  private scheduleDmFailover(
    peerID: string,
    msgID: string,
    delayMs = DM_NOSTR_FAILOVER_MS,
  ): void {
    const prior = this.dmFailovers.get(msgID);
    if (prior !== undefined) {
      if (delayMs !== DM_NOSTR_FAILOVER_MS) return;
      clearTimeout(prior);
    }
    const timer = setTimeout(() => {
      this.dmFailovers.delete(msgID);
      const entry = useOutboxStore
        .getState()
        .pending.find((m) => m.id === msgID);
      if (entry === undefined || entry.timerSetAtMs !== undefined) return;
      if (!nostrResendDue(entry, Date.now())) return;
      const npub = this.nostrAddressFor(peerID);
      if (npub === undefined) return;
      const published = this.publishNostrDm(
        npub,
        msgID,
        entry.text,
        this.wireTimerFor(peerID, msgID),
        peerID,
      );
      // A row still waiting on a handshake reads queued until now.
      if (published) {
        useChatStore.getState().setMessageStatus(entry.channel, msgID, "sent");
      }
    }, delayMs);
    this.dmFailovers.set(msgID, timer);
  }

  // The npub a DM to `peerID` is gift-wrapped to. The contact's first: it was
  // vouched for, and it reaches someone the registry has already forgotten.
  // Last, one a session named in an earlier launch (rememberNostrKey).
  private nostrAddressFor(peerID: string): string | undefined {
    const contactNpub = useContactsStore
      .getState()
      .getContact(peerID)?.nostrPubkeyHex;
    const npub =
      contactNpub !== undefined && contactNpub.length > 0
        ? contactNpub
        : (this.registry.nostrPubkeyFor(peerID) ??
          useNostrKeysStore.getState().learned[peerID]);
    return npub !== undefined && npub.length > 0 ? npub : undefined;
  }

  // Publish a gift-wrapped DM to relays, wrapped in bitchat's `bitchat1:`
  // envelope so a bitchat client can parse it (and we can parse theirs). Returns
  // false when no relay is live or the content does not fit a
  // PrivateMessagePacket, so callers fall back to courier and the outbox. The
  // single place the service seals a DM for Nostr, so the nostr_ reply path and
  // trySendDm stay identical.
  //
  // A pool with no live relay is not a route: there is no signal, or Tor is
  // still building circuits. Claiming "sent" there skips the courier copy and
  // leaves the bubble ticked for a message still on this phone. The outbox
  // publishes it when a relay connects.
  //
  // True is optimistic: no relay has answered yet. The answer lands on the
  // outbox entry the caller queued (onRelayAnswer).
  private publishNostrDm(
    recipientPubkeyHex: string,
    messageID: string,
    text: string,
    timer?: DmTimer,
    recipientPeerID?: string,
  ): boolean {
    if (this.nostrClient === null || !this.dmRelaysConnected) return false;
    // No embedded recipient peer ID: we only know the Nostr pubkey, not the
    // peer's mesh ID, exactly as bitchat's geohash DMs do.
    const envelope = encodeBitchatDmEnvelope(
      this.identity.peerID,
      null,
      messageID,
      text,
      timer,
    );
    if (envelope === null) return false;
    const { event } = wrapDm(
      this.sealInternetDm(envelope, recipientPeerID),
      this.nostrPrivKey,
      recipientPubkeyHex,
    );
    useOutboxStore.getState().markNostrSent(messageID);
    // Never signs a relay in with the main key, which would tie the wrap to
    // its sender. A connection the inbox already signed in carries it as it
    // is: that relay knew whose inbox the connection reads before any proof.
    void this.nostrClient.publish(event, undefined, "throwaway").then(
      () => this.onRelayAnswer(messageID, true),
      () => this.onRelayAnswer(messageID, false),
    );
    return true;
  }

  // An internet DM to an Airhop peer goes sealed to a key they handed over:
  // one of their one-time keys while any is left, else their last-resort key
  // while fresh. With neither (first contact, or a peer long silent) it goes
  // as bitchat sends it, under their long-term key, and they answer with a
  // batch. Each send, a retry included, spends a key of its own.
  private sealInternetDm(envelope: string, peerID?: string): string {
    if (peerID === undefined || !this.peerRunsAirhop(peerID)) return envelope;
    const chosen = this.peerDmPrekeys.take(peerID);
    if (chosen === null) return envelope;
    return (
      sealDmToPrekey(
        envelope,
        chosen.kind,
        chosen.key,
        this.identity.noiseStaticPrivKey,
      ) ?? envelope
    );
  }

  // Accepted: the entry waits for its receipt, spared the attempt cap and the
  // failed state, since the recipient can fetch it later. Refused by every
  // relay: back to the hourglass, unless an earlier copy is still on a relay.
  private onRelayAnswer(messageID: string, accepted: boolean): void {
    const outbox = useOutboxStore.getState();
    if (accepted) {
      outbox.markRelayAccepted(messageID);
      return;
    }
    const msg = outbox.pending.find((m) => m.id === messageID);
    if (msg === undefined || msg.relayAccepted === true) return;
    useChatStore.getState().setMessageStatus(msg.channel, msg.id, "queued");
  }

  // Publish a delivery/read receipt for a Nostr DM back to the sender's pubkey,
  // in bitchat's envelope format.
  private publishNostrAck(
    recipientPubkeyHex: string,
    type:
      typeof NoisePayloadType.DELIVERED | typeof NoisePayloadType.READ_RECEIPT,
    messageID: string,
  ): void {
    if (this.nostrClient === null) return;
    const envelope = encodeBitchatAckEnvelope(
      this.identity.peerID,
      null,
      type,
      messageID,
    );
    const { event } = wrapDm(envelope, this.nostrPrivKey, recipientPubkeyHex);
    void this.nostrClient
      .publish(event, undefined, "throwaway")
      .catch(() => {});
  }

  // Encrypt a Double Ratchet message and send it inside the Noise session the
  // ratchet is bound to, which goes down the direct link when there is one and
  // is otherwise flooded, recipient-addressed, for a relay to carry it on.
  private sendDRMessage(
    peerID: string,
    payload: Uint8Array,
    state: RatchetState,
  ): void {
    const session = this.drStates.get(peerID)?.session;
    if (session === undefined) return;
    this.router.sendNoisePayload(
      peerID,
      NoisePayloadType.RATCHET_MESSAGE,
      ratchetEncrypt(state, payload),
      session,
    );
  }

  // Send a file attachment over the mesh. One FILE_TRANSFER packet per file,
  // which the fragment layer splits into 467-byte fragments, routed via unicast
  // (DM) or broadcast (channel). The receiver reassembles, saves to cache, and
  // adds a ChatMessage.
  //
  // Media rides the mesh only (never Nostr), so returns whether a route exists
  // right now: for a DM, a direct link to that peer; for a channel, any live
  // link. The reach is checked BEFORE starting the transfer, so an unreachable
  // send never spins up a progress card that would falsely reach 100%. False
  // means it went nowhere, so the caller surfaces that instead of a confident
  // "sent" (the text path reports reach the same way); the user can retry when a
  // link returns.
  //
  // A DM also needs a session and the peer's proof, inside it, that it reads a
  // sealed file (capability bit 8). A DM attachment is never sent in the
  // clear: bitchat classes that form as a legacy fallback it is removing. With
  // no session, as for a pin or a ring, the handshake starts and the send is
  // refused; a retry a moment later finds the session and the 0x21 proof that
  // follows it on both sides.
  sendAttachment(
    channel: string,
    bytes: Uint8Array,
    meta: AttachmentMeta,
    onOutcome?: SendOutcome,
  ): boolean {
    if (channel.startsWith("dm:")) {
      const peerID = channel.slice(3);
      if (!this.links.hasPeer(peerID)) return false;
      if (this.registry.get(peerID)?.session === undefined) {
        this.ensureNoiseSession(peerID);
        return false;
      }
      if (!this.canSealPrivateMedia(peerID)) return false;
    } else if (this.links.size() === 0) {
      return false;
    }
    this.fileXfer.sendBytes(bytes, meta, channel, onOutcome);
    return true;
  }

  // Whether a photo or voice note for `channel` goes through a Blossom server
  // (remote-media-send.ts) instead of sendAttachment, by bitchat-ios's rule: in
  // a DM when no link reaches the peer and a relay route does, in a group for a
  // voice note whenever relays are a route. Never in a location DM.
  sendsMediaRemotely(channel: string, type: AttachmentMeta["type"]): boolean {
    if (!this.internetTransportAllowed()) return false;
    if (channel.startsWith("group:")) {
      return (
        type === "voice" &&
        useGroupStore.getState().get(channel.slice("group:".length)) !==
          undefined
      );
    }
    if (!channel.startsWith("dm:") || channel.startsWith("dm:nostr_")) {
      return false;
    }
    if (type !== "image" && type !== "voice") return false;
    const peerID = channel.slice(3);
    return (
      !this.links.hasPeer(peerID) && this.nostrAddressFor(peerID) !== undefined
    );
  }

  // ---- Payment helpers (used by wallet feature layer) ----

  getPeerID(): string {
    return this.identity.peerID;
  }

  // Expose the active Nostr client so the wallet can publish nutzap events
  // and query recipient wallet info without duplicating the client.
  getNostrClient(): NostrClient | null {
    return this.nostrClient;
  }

  // The secp256k1 private key used to sign Nostr events (DMs, nutzaps).
  getNostrPrivKey(): Uint8Array {
    return this.nostrPrivKey;
  }

  // Our Nostr public key hex (secp256k1), handed to Airhop peers inside the
  // session (0x54) and never announced.
  getNostrPubKeyHex(): string {
    return this.nostrPubKeyHex;
  }

  // The Nostr pubkey to reach this peer at, the same one a DM to them would be
  // wrapped to (nostrAddressFor): a contact's, one their session named, or one
  // remembered from an earlier launch, whether or not they are in range now.
  // Undefined when none of those names one: a bitchat peer met only over the
  // radio, or anyone we have exchanged no DM with.
  getPeerNostrPubkey(peerID: string): string | undefined {
    return this.nostrAddressFor(peerID);
  }

  // Whether a radio link to this peer exists right now.
  //
  // Deliberately the strict test (a link we actually hold), not the looser
  // `canReachMesh` that `trySendDm` uses to decide whether flooding is worth
  // attempting. A flood is a hope; a direct link is a route. The payment layer
  // uses this to decide whether the person is near enough that the radio is
  // plainly the right rail, so guessing in either direction is worse than the
  // narrow answer: a false positive would route money at a peer we cannot
  // actually reach, and a false negative only costs a mint round trip.
  hasDirectLink(peerID: string): boolean {
    return this.links.hasPeer(peerID);
  }

  // The local identity as a shareable contact card, for QR exchange.
  // Includes the public keys so a scanner can verify the peerID binding and
  // start an encrypted session without first hearing our ANNOUNCE.
  getContactCard(): ContactCard {
    return {
      peerID: this.identity.peerID,
      noisePubKey: this.identity.noiseStaticPubKey,
      signingPubKey: this.identity.signingPubKey,
      nickname: this.nickname,
      // Every card carries our Nostr pubkey so a scanner can reach us over the
      // internet without ever having met us on Bluetooth.
      nostrPubKey: hexToBytes(this.nostrPubKeyHex),
    };
  }

  // The same card as the signed `airhop:v1/` string a QR shows. Signed here,
  // where the identity already lives, so no screen has to read the signing
  // key out of the keychain to draw a code.
  getContactQR(): string {
    return encodeQRContent(this.getContactCard(), this.identity.signingPrivKey);
  }

  // Register an identity learned out-of-band (QR) so a DM route can be
  // set up without waiting to hear the peer's ANNOUNCE.
  //
  // Refuses ("unbound") a card that is self-inconsistent. The peerID MUST equal
  // SHA-256(noisePubKey)[0:8]. That binding is the whole reason a peer ID is
  // trustworthy, and bitchat-ios rejects announces on exactly this check.
  // Without it a forged QR could claim someone else's peer
  // ID while supplying attacker-controlled keys, and every DM the user then
  // "sent to that contact" would be encrypted to the attacker instead.
  //
  // `inPerson` says the card came off a camera, i.e. the user was physically
  // looking at the other phone. Only that earns the right to re-pin keys, so it
  // defaults to false: a card that arrived some other way (an airhop:// link
  // tapped in a browser or a message) proves nothing about who sent it, and
  // must not be able to overwrite a key already bound to that peer
  // ("conflict").
  //
  // Without the distinction the TOFU pin in PeerRegistry.update would be
  // bypassable by anyone who could get a link in front of the user. A peer ID
  // is SHA-256(noise pubkey), and that key is public, so an attacker can build
  // a card carrying a victim's real peer ID and noise key (passing the binding
  // check below) while substituting their own SIGNING key. Announce-level
  // pinning refuses exactly that, and so must a link.
  addVerifiedContact(
    card: {
      peerID: string;
      noisePubKey: Uint8Array;
      signingPubKey: Uint8Array;
      nickname: string;
      nostrPubKey?: Uint8Array;
    },
    opts: { inPerson?: boolean } = {},
  ): ContactCardResult {
    const derived = peerIDFromNoiseKey(card.noisePubKey);
    if (derived !== card.peerID.toLowerCase()) return "unbound";
    // A card that did not come off the other phone may not contradict the key
    // we already hold for them ("conflict"). Accepted, it would pin a registry
    // that starts empty after a restart, and the real peer's next announce
    // would be refused against it.
    if (opts.inPerson !== true) {
      const held = this.knownSigningKey(card.peerID);
      if (held !== undefined && !equalBytes(held, card.signingPubKey)) {
        return "conflict";
      }
    }

    const nostrPubkeyHex = card.nostrPubKey
      ? bytesToHex(card.nostrPubKey)
      : undefined;

    // A scan replaces the contact's Nostr key along with its mesh keys
    // (addContact), so the one it replaces stops routing to them as well.
    const heldNpub = useContactsStore
      .getState()
      .getContact(card.peerID)?.nostrPubkeyHex;
    if (
      opts.inPerson === true &&
      nostrPubkeyHex !== undefined &&
      heldNpub !== undefined &&
      heldNpub !== nostrPubkeyHex &&
      this.nostrPubkeyToPeerID.get(heldNpub) === card.peerID
    ) {
      this.nostrPubkeyToPeerID.delete(heldNpub);
    }

    // Seed the routing registry so sendDm can pick a transport immediately.
    // This does NOT touch peer-store: being a contact is not evidence of being
    // nearby, and the Mesh tab must keep meaning "in range right now".
    this.registry.update({
      peerID: card.peerID,
      noisePubKey: card.noisePubKey,
      signingPubKey: card.signingPubKey,
      nickname: card.nickname,
      nostrPubkey: nostrPubkeyHex,
      // A SCANNED contact card is an in-person, out-of-band exchange, so it
      // outranks the TOFU pin an over-the-air announce established and is
      // allowed to re-pin. Otherwise a peer whose keys were first learned from
      // a spoofed announce could never be corrected by meeting them. A
      // card that arrived any other way gets no such standing.
      trusted: opts.inPerson === true,
    });

    // A v2 card carries the peer's Nostr pubkey. Map it for inbound replies now,
    // so a gift-wrapped answer folds into this thread even before any ANNOUNCE.
    // (The contact record itself is written by the QR flow with the same key.)
    if (nostrPubkeyHex) {
      this.bindNostrPubkey(nostrPubkeyHex, card.peerID, opts.inPerson === true);
    }

    // They may already be in range, and if so anything queued goes now.
    this.flushOutbox(card.peerID);
    return "added";
  }

  // Tie a Nostr pubkey to a peer ID.
  //
  // Every source of this binding is the peer saying "reach me at this key":
  // a key named inside a session (0x54), a card in a link or a geohash DM, a
  // saved contact. The key's owner never signs any of it, so anyone can name
  // someone else's npub as their own. Such a claim may add a forwarding
  // address for THAT peer, and nothing more: the first claim for a key stands,
  // and a later one cannot move it. Only a card scanned off the other phone,
  // the same act that earns a key re-pin, may override the map, fold the
  // thread already keyed by the npub into the peer's, and re-address mail
  // queued for it. So may a claim the npub makes back (vouchNostrKey), which
  // its owner does sign. A claim that could do those alone would hand a
  // conversation, and the mail sealed for it, to whoever claimed first.
  private bindNostrPubkey(
    nostrPubkeyHex: string,
    peerID: string,
    inPerson: boolean,
  ): void {
    if (!inPerson) {
      if (!this.nostrPubkeyToPeerID.has(nostrPubkeyHex)) {
        this.nostrPubkeyToPeerID.set(nostrPubkeyHex, peerID);
      }
      return;
    }
    this.nostrPubkeyToPeerID.set(nostrPubkeyHex, peerID);
    useChatStore
      .getState()
      .mergeChannel(`dm:nostr_${nostrPubkeyHex}`, `dm:${peerID}`);
    this.readdressQueuedMail(nostrPubkeyHex, peerID);
  }

  // Move mail queued for a Nostr key onto the peer that key turned out to be,
  // in the thread it was folded into.
  private readdressQueuedMail(nostrPubkeyHex: string, peerID: string): void {
    const outbox = useOutboxStore.getState();
    for (const msg of outbox.forPeer(`nostr_${nostrPubkeyHex}`)) {
      outbox.resolve(msg.id);
      this.enqueueOutbox({
        ...msg,
        recipientPeerID: peerID,
        channel: `dm:${peerID}`,
      });
    }
  }

  // Queue a DM, and fail the bubble of anything the per-recipient cap evicts.
  private enqueueOutbox(msg: Omit<PendingMessage, "attempts">): void {
    this.reportDroppedMail(useOutboxStore.getState().enqueue(msg));
  }

  // Tell the composer about mail the queue has given up on.
  //
  // Eviction is never silent. An entry vanishing past its TTL while its bubble
  // keeps the "waiting to send" hourglass forever is exactly the silent-loss
  // shape the outbox exists to prevent. A message that is never going out has
  // to say so, the same way a refused send does, so the user can decide to try
  // another way.
  //
  // Except a message a relay accepted. It did go out, the recipient may have
  // fetched it with only the receipt lost (bitchat drops a duplicate it has
  // already acknowledged without acknowledging again), so it keeps its tick.
  private reportDroppedMail(dropped: PendingMessage[]): void {
    // Anything leaving the queue takes its courier record with it, so the map
    // cannot grow for the life of the process.
    for (const msg of dropped) this.courieredTo.delete(msg.id);
    if (dropped.length === 0) return;
    const chat = useChatStore.getState();
    for (const msg of dropped) {
      if (msg.relayAccepted === true) continue;
      chat.setMessageStatus(msg.channel, msg.id, "failed");
    }
  }

  // A delivery or read receipt, over any transport, settles the entry. A read
  // counts too, as in bitchat-ios, since a lost DELIVERED leaves it the only
  // proof.
  private resolveAcknowledged(messageID: string): void {
    this.timerChangeAcknowledged(messageID);
    this.dropQueued(messageID);
  }

  // Blocking someone must not leave messages that go out the moment they come
  // back. Shown as failed, so no bubble waits on a delivery this phone gave up.
  private dropQueuedFor(peerID: string): void {
    const outbox = useOutboxStore.getState();
    const dropped = outbox.forPeer(peerID);
    for (const msg of dropped) outbox.resolve(msg.id);
    this.reportDroppedMail(dropped);
  }

  private dropQueued(messageID: string): void {
    useOutboxStore.getState().resolve(messageID);
    this.courieredTo.delete(messageID);
  }

  // Offer every queued DM for a recipient out of reach to whatever carriers
  // are in range now. Cheap when it cannot help: sendViaCourier skips carriers
  // a message already went to, and a relay drop is renewed only once it lapses.
  private courierQueuedMail(): void {
    for (const msg of useOutboxStore.getState().pending) {
      const peerID = msg.recipientPeerID;
      if (peerID.startsWith("nostr_") || this.registry.isReachable(peerID)) {
        continue;
      }
      this.sendViaCourier(peerID, msg.text, msg.id);
    }
  }

  // Retry everything queued for a peer that just became reachable.
  //
  // Called from onAnnounce (they're back in radio range or newly known) and
  // after a Noise/Double-Ratchet session is established (an encrypted route
  // now exists where there wasn't one). Each message is dequeued optimistically
  // and re-queued only if delivery still fails, so a flush can never duplicate
  // a message that did go out.
  private flushOutbox(peerID: string): void {
    this.sendUnroutedReadReceipts(peerID);
    const outbox = useOutboxStore.getState();
    this.reportDroppedMail(outbox.evictExpired());
    // After the eviction, so a change whose message just expired goes again.
    this.shareUnsharedTimer(peerID);
    const queued = outbox.forPeer(peerID);
    if (queued.length === 0) return;

    const now = Date.now();
    for (const msg of queued) {
      // Reuse the queued id so the retried send keeps the same message id, and
      // a delivery receipt still lands on the original bubble.
      //
      // A relay copy is paced (nostrResendDue): one a relay holds stays
      // fetchable, so republishing it on every announce or sweep would only
      // spam relays. The mesh tiers are not paced, so a recipient who walks
      // into range still gets it over the radio.
      const nostrDue = nostrResendDue(msg, now);
      // Longer than a plain PrivateMessagePacket (a token with its proofs, or
      // a media marker): it has no Noise or courier form, and only the ratchet
      // between two Airhop phones carries it, or a relay for a marker. Failing
      // to send it says nothing about the route, so the messages behind it
      // still get theirs.
      const overPacket =
        utf8ByteLength(msg.text) > PRIVATE_MESSAGE_MAX_CONTENT_BYTES;
      if (peerID.startsWith("nostr_")) {
        // Relays are the only route to a Nostr-only peer. Not an attempt
        // either way: a relay is not a route that acknowledges, and when none
        // is live the rest of the batch fares the same.
        if (!nostrDue || overPacket) continue;
        if (!this.sendToNostrPeer(peerID, msg.id, msg.text)) break;
        useChatStore.getState().setMessageStatus(msg.channel, msg.id, "sent");
        continue;
      }
      const hadDirectLink = this.links.hasPeer(peerID);
      const result = this.trySendDm(peerID, msg.text, msg.id, nostrDue);
      // Keep it queued whenever the retry did not establish delivery:
      //
      //   handshaking  the session still does not exist, and the handshake
      //                may never answer
      //   sent + no direct link  it was flooded at TTL 7 with nothing to
      //                          acknowledge it
      //
      // Resolving on either would let the sweep flood into an empty room,
      // clear the entry, and lose the message before the recipient came back.
      // A delivery receipt is what clears it.
      //
      // Only the flood is charged as an attempt. Under a handshake the words
      // never left the device, so charging it would fail a message to a peer
      // in range whose handshake is slow to answer within minutes, where
      // bitchat-ios keeps it. The outbox's week (OUTBOX_TTL_MS) still bounds
      // it, and the handshake limiter paces the handshakes it asks for.
      if (result === "handshaking") continue;
      if (result === "sent" && !hadDirectLink) {
        outbox.markAttempted(msg.id);
        continue;
      }
      if (result === "needs-courier" && overPacket) continue;
      if (result === "needs-courier" && !nostrDue) {
        // The mesh does not reach them and a relay copy is out, so there is
        // nothing to do until it is due again. No courier copy either, as a
        // first send that reached a relay takes none: it would only park a
        // second copy on the relays.
        continue;
      }
      if (result === "needs-courier") {
        // No route, so nothing left the device. Deliberately NOT counted as an
        // attempt: an attempt means "this went on a wire and nobody
        // acknowledged it", not "the sweep ran". Counting the 45-second timer
        // would shrink the seven-day retry window to minutes, and the counter
        // persists across relaunches.
        //
        // Try to courier it again before giving up on this pass: a carrier may
        // have walked in since compose time, and neither the direct nor the
        // Nostr retry reaches a recipient out of range of both. The sweep runs
        // on the events that matter (a peer appearing, a resume, a reconnect),
        // as in bitchat. Cheap when it cannot help:
        // it returns false immediately with no couriers, and the recipient
        // dedupes redundant copies by message id.
        this.sendViaCourier(peerID, msg.text, msg.id);
        // A peer with no route now will not have one for the rest of this batch
        // either, so stop walking it.
        break;
      }
      // The bubble has been showing the queued hourglass since the original
      // send. It has now genuinely left the device, so say so here rather than
      // leaving the correction to a delivery receipt: a receipt that never
      // arrives (older peer, dropped ack, a slow relay round trip) would leave
      // "waiting to send" on a message that went out an hour ago. "sent" and
      // "queued" share a rank, so this advances the bubble without ever
      // overwriting a delivered or read ack that raced ahead of it.
      useChatStore.getState().setMessageStatus(msg.channel, msg.id, "sent");
      // The bubble advances, but the message STAYS QUEUED until the recipient
      // acknowledges it.
      //
      // Handing a packet to the radio is not proof of receipt, and on a
      // multi-hop path it is not even proof of ordering: relays re-broadcast
      // with 10-220ms of jitter, so a message sent immediately after the
      // handshake's msg3 can overtake it, reach a peer whose session is not
      // ready yet, and be dropped with nothing to say so. Resolving here would
      // make that loss permanent.
      //
      // A receipt clears the entry (see resolveAcknowledged), and every retry
      // reuses the same message id, so a redundant resend collapses on the
      // recipient rather than showing twice. Anything never acknowledged ages
      // out of the queue after OUTBOX_TTL_MS.
      //
      // A relay copy is not charged: see MAX_SEND_ATTEMPTS.
      if (result === "sent") outbox.markAttempted(msg.id);
    }
  }

  // Seed the inbound Nostr routing map from durable contacts on startup, so a
  // gift-wrapped reply from a known contact folds into their dm:<peerID> thread
  // even before we hear their ANNOUNCE this session. Deliberately does NOT touch
  // the registry: a saved contact is not proof of being nearby, and the Mesh tab
  // must keep meaning "in range right now".
  //
  // Then the keys sessions named for peers a DM passed with (rememberNostrKey),
  // as the forwarding addresses they were, so a contact's key outranks them.
  private hydrateContactNostrKeys(): void {
    for (const c of useContactsStore.getState().all()) {
      if (c.nostrPubkeyHex !== undefined && c.nostrPubkeyHex.length > 0) {
        this.nostrPubkeyToPeerID.set(c.nostrPubkeyHex, c.peerID);
      }
    }
    const learned = useNostrKeysStore.getState().learned;
    for (const [peerID, npub] of Object.entries(learned)) {
      this.bindNostrPubkey(npub, peerID, false);
    }
  }

  // Drop anything past its TTL and tell the sender. Cleanup only: no sends.
  //
  // bitchat separates these too, and the separation is what makes an attempt
  // mean something. A timer that re-sends over the radio manufactures
  // "attempts" out of elapsed time, shrinking a seven-day queue to minutes and
  // re-flooding an unreachable peer without end.
  private expireQueuedMail(): void {
    const outbox = useOutboxStore.getState();
    const dropped = outbox.evictExpired();
    for (const d of dropped) this.courieredTo.delete(d.id);
    this.reportDroppedMail(dropped);
  }

  // The timer half of the internet retry: mail whose relay copy is due again
  // (nostrResendDue), for peers the mesh does not reach. Nothing else fires
  // when every relay refused a DM, or when the peer a mesh copy went to has
  // left range, so without it that mail waits for an unrelated foreground or
  // reconnect. bitchat-ios runs the same kind of sweep for its relay deposits.
  //
  // Relay sends only. A peer the mesh reaches is flushed by its own announces,
  // and leaving it out keeps the timer from charging a radio attempt
  // (MAX_SEND_ATTEMPTS). A peer with no npub has no relay route, so a sweep
  // with nothing due touches nothing.
  private retryDueOverRelays(): void {
    if (!this.dmRelaysConnected) return;
    const now = Date.now();
    const due = new Set<string>();
    for (const msg of useOutboxStore.getState().pending) {
      const peerID = msg.recipientPeerID;
      if (due.has(peerID) || !nostrResendDue(msg, now)) continue;
      if (this.registry.isReachable(peerID)) continue;
      if (
        !peerID.startsWith("nostr_") &&
        this.nostrAddressFor(peerID) === undefined
      ) {
        continue;
      }
      due.add(peerID);
    }
    for (const peerID of due) this.flushOutbox(peerID);
  }

  // Retry everything owed, over whatever route now exists. trySendDm's Nostr
  // tier consults the durable contact npub, so mail for someone out of BLE
  // range goes out without waiting for them to reappear.
  //
  // Called on real delivery opportunities (a peer key or card arriving, the
  // app coming forward, the network changing, relays reconnecting), the
  // triggers bitchat flushes on. The bare timer is retryDueOverRelays.
  private retryQueuedOverInternet(): void {
    // One retry per window, however many events land.
    //
    // iOS raises "inactive" for the app switcher, Control Center and every
    // permission dialog, and emits it on both edges of a background round trip,
    // so without this a single pull-down of Control Center re-publishes the
    // whole pending outbox to relays three times. Relay reconnects flap similarly.
    //
    // Trailing, not dropped: the opportunity that lands inside the window can
    // be the one that matters (relays connecting seconds after a foreground
    // spent the window with no client), so it runs when the window ends.
    const now = Date.now();
    const wait = this.lastOutboxRetryMs + OUTBOX_RETRY_MIN_INTERVAL_MS - now;
    if (wait > 0) {
      this.outboxRetryTimer ??= setTimeout(() => {
        this.outboxRetryTimer = null;
        this.retryQueuedOverInternet();
      }, wait);
      return;
    }
    this.lastOutboxRetryMs = now;

    const outbox = useOutboxStore.getState();
    this.reportDroppedMail(outbox.evictExpired());
    const peerIDs = new Set(outbox.pending.map((m) => m.recipientPeerID));
    for (const peerID of peerIDs) {
      // Retry for EVERY peer with mail owed, including directly linked ones.
      // Skipping those would be right only if the queue were cleared
      // optimistically on send; an entry survives until the recipient
      // acknowledges it, so one still sitting here against a connected peer is
      // precisely the case worth retrying: it went out and was never
      // acknowledged, as when it overtakes the handshake's msg3 and is dropped
      // by a session that is not ready.
      //
      // Anything genuinely delivered has already been resolved by its receipt,
      // so this re-sends only what is actually outstanding, and the recipient
      // collapses a duplicate by message id either way.
      this.flushOutbox(peerID);
    }
  }

  // Drop all cached session state for a peer. Called when the user blocks or
  // deletes them: without this the Noise session, Double Ratchet state and
  // link mappings survive, so unblocking (or a stale handshake) could resume
  // an encrypted session the user believes they destroyed.
  //
  // The radio link itself is left alone, as it may still relay traffic for
  // other peers, but nothing addressed to us from this peer stays decryptable.
  forgetPeer(peerID: string): void {
    // The session goes with the ratchet. Kept, it has no ratchet bound to it,
    // and onRatchetMessage drops their next one without renegotiating. Held
    // and staged sessions too, or their traffic would still open for a minute.
    this.dropSessionsOf(peerID);
    this.pendingHandshakes.delete(peerID);
    this.links.unbind(peerID);
    const nostrPubs = new Set<string>();
    const contactPub = useContactsStore
      .getState()
      .getContact(peerID)?.nostrPubkeyHex;
    if (contactPub !== undefined && contactPub.length > 0) {
      nostrPubs.add(contactPub);
    }
    for (const [nostrPub, mapped] of this.nostrPubkeyToPeerID) {
      if (mapped !== peerID) continue;
      nostrPubs.add(nostrPub);
      this.nostrPubkeyToPeerID.delete(nostrPub);
    }
    this.npubNamedInSession.delete(peerID);
    useNostrKeysStore.getState().forgetPeer(peerID);
    // Nor is anything sealed to them under keys they handed over before.
    this.peerDmPrekeys.forget(peerID);
    // A block follows them onto Nostr. The inbox resolved their npub through
    // the mapping just dropped, so without this their gift wraps could open as
    // a stranger's thread. Recorded as aliases of this peer under the `nostr_`
    // key a Nostr-only thread is blocked under, which the inbox checks, so
    // unblocking them lifts it too. Only the keys that already routed to them,
    // so it blocks nobody the inbox did not already attribute to this peer.
    const blocked = useBlockedStore.getState();
    if (blocked.isBlocked(peerID)) {
      // So does the pseudonym a location DM knew them by, once a card exchange
      // folded that thread into theirs: the cell key routes to no mapping, and
      // their location DMs and posts would otherwise still get through.
      for (const [from, to] of Object.entries(
        useChatStore.getState().channelRedirects,
      )) {
        if (to === `dm:${peerID}` && from.startsWith("dm:nostr_")) {
          nostrPubs.add(from.slice("dm:nostr_".length));
        }
      }
      for (const nostrPub of nostrPubs) {
        blocked.blockAlias(`nostr_${nostrPub}`, peerID);
      }
      this.gossip.forgetMessagesFrom(peerID);
      // The registry forgets a peer out of range, and a block is often made
      // from an old thread, so a saved contact's key stands in.
      const contactKeyHex = useContactsStore
        .getState()
        .getContact(peerID)?.signingPubKeyHex;
      const signingKey =
        this.registry.get(peerID)?.signingPubKey ??
        (contactKeyHex !== undefined && contactKeyHex.length > 0
          ? hexToBytes(contactKeyHex)
          : undefined);
      if (signingKey !== undefined) {
        const keyHex = bytesToHex(signingKey);
        retractUrgentNotices(
          useBoardStore
            .getState()
            .posts.filter((p) => bytesToHex(p.authorSigningKey) === keyHex)
            .map((p) => bytesToHex(p.postID)),
        );
        useBoardStore.getState().forgetAuthor(signingKey);
      }
    }
    this.fileXfer.cancelTransfersTo(peerID);
    usePeerStore.getState().removePeer(peerID);
  }

  // Toggle BLE advertising only, leaving scanning untouched. Used for
  // "Invisible" status: peers can still be discovered, but we no longer
  // broadcast our own presence, and, importantly, we keep relaying and keep
  // the background service, which a direct call to stopAdvertising() silently
  // gives up.
  setDiscoverable(enabled: boolean): void {
    this.radio.setDiscoverable(enabled);
  }

  // Re-check the device and close any gap between what we want and what the
  // radios are doing.
  //
  // Safe to call from anywhere that suspects the world moved (a resume, a
  // permission grant, a banner tap) because the controller is a reconciler: it
  // reads the device, computes the one blocker, and issues only the calls that
  // are actually needed. Callers do not have to know whether it is necessary.
  retryRadios(): void {
    if (!this.running) return;
    this.radio.refresh();
    // Every reason to re-read the Bluetooth stack is a reason to re-try the
    // WiFi attach: both are refused by a permission that has just been granted,
    // and both are refused by a radio the user has just switched on. If the two
    // diverge here, turning WiFi on and returning to the app fixes Bluetooth and
    // leaves the fast path dead until a relaunch.
    this.wifi.refresh();
    this.lan.refresh();
    void this.wifiPairing.refresh();
  }

  // The app moved between foreground and background. Passed straight through to
  // the radio controller, which is where it decides how hard to scan: off
  // screen there is nobody waiting on discovery latency, and that is where a
  // phone spends nearly all of its day.
  setAppForeground(foreground: boolean): void {
    this.radio.setAppForeground(foreground);
    if (this.appForeground !== foreground) {
      this.appForeground = foreground;
      if (this.running) this.applyLocalTransportPrefs();
      this.geoChannels?.setForeground(foreground);
      this.bridgeService.setForeground(foreground);
    }
    if (!foreground) {
      // Off screen the OS may stop giving us cycles before the write timer runs.
      flushProcessedEvents();
      return;
    }
    // Coming back to the app is the strongest signal we get that the world may
    // have moved, because the usual reason someone left was to change it:
    // Settings is where Bluetooth, WiFi, mobile data and airplane mode live.
    //
    // The radios have their own reconciler for that. Queued mail otherwise
    // waits on a peer's ANNOUNCE or the 45-second sweep, so "send a DM, watch
    // it queue, go and turn the internet on, come back" would leave the
    // message sitting there with everything it needs in place.
    //
    // Cheap and idempotent: it walks only the peers with mail actually
    // outstanding, an entry survives until the recipient acknowledges it, and a
    // redundant resend is collapsed by message id at the far end.
    this.retryQueuedOverInternet();
  }

  // A network came back, changed, or validated (services/reachability).
  //
  // `networkReplaced` means the relay sockets were opened on a network that has
  // gone, so the pool is rebuilt even if some still read as live: nothing pings
  // the relays, and a socket on a dead interface can look open for minutes.
  // Otherwise it is rebuilt only when no relay is live, since a pool with one
  // up heals its own drops.
  //
  // Mail is retried only when the pool survives. A rebuilt pool retries on its
  // own connect, and retrying now would find no relay yet spend the throttle.
  onNetworkChanged(networkReplaced: boolean): void {
    if (!this.running) return;
    if (networkReplaced) this.lan.renew();
    else this.lan.refresh();
    const client = this.nostrClient;
    if (client !== null && (networkReplaced || !client.isConnected)) {
      this.restartNostr();
      return;
    }
    this.retryQueuedOverInternet();
  }

  // Pull-to-refresh hook: drop stale peers, re-check the radios, and re-resolve
  // the geohash channels and the bridge cell (picks up a moved location cell
  // and re-subscribes). Safe to call repeatedly: the radio controller only
  // issues calls that change something, the Nostr relay pool auto-reconnects,
  // and both refreshes only re-subscribe cells that actually changed.
  refresh(): void {
    usePeerStore.getState().evictStale();
    this.radio.refresh();
    this.wifi.refresh();
    this.lan.refresh();
    // Pull-to-refresh is also the recovery path for a pairing removed in the
    // Settings app while Airhop was suspended, where the change event had no
    // running listener to reach.
    void this.wifiPairing.refresh();
    this.refreshGeoChannels();
  }

  // Build (or rebuild) the Nostr transport: the relay pool plus the geohash and
  // private-channel services that ride it. Extracted so the Tor toggle can tear
  // the pool down and stand it back up on the newly selected WebSocket transport
  // (Tor or direct) without disturbing BLE or the durable store subscriptions.
  private buildNostrTransport(): void {
    this.nostrClient = new NostrClient({
      // Reflect real relay connectivity in the mesh banner: with no BLE peers
      // but a live relay, the Mesh tab can say it is relaying over the internet
      // instead of implying nothing is reachable.
      onConnectionChange: (connected) => {
        useMeshStateStore.getState().setNostrConnected(connected);
        if (!connected) {
          // Withdraw the gateway claim now rather than at the next tick. The
          // capability is gated on live relays, and an offline gateway would
          // otherwise go on being chosen by its neighbors for up to thirty
          // seconds. The connect path below re-announces for the other edge.
          this.announceManager.announceNow();
          // And the bridge banner, whose "active" depends on live relays.
          this.bridgeService.onRelayConnectivityChanged();
          return;
        }
        // Anything a mesh-only peer handed us while we were offline goes out
        // now, on the same trigger bitchat uses.
        this.flushQueuedUplinks();
        // And our own room posts the radio carried while the relays were down.
        this.flushHeldRelayPosts();
        // Receipts read while offline, and notice retractions that found no
        // relay.
        this.sendUnroutedReadReceiptsOverNostr();
        this.retryBridgedDeletes();
        // And our own mail. Relays coming up IS a new route appearing, and it
        // is the exact trigger bitchat flushes on; without it a queued DM
        // waits for a peer's ANNOUNCE or the 45-second sweep with the relay it
        // needs already live. Safe to call often: an entry survives until the
        // recipient acknowledges it, and the recipient collapses a duplicate by
        // message id.
        this.retryQueuedOverInternet();
        // Relays coming up while bridging turns us into a serving bridge (we can
        // now publish + advertise a cell): publish the deposits held through the
        // outage, refresh presence/subscription and push a fresh announce so
        // mesh-only peers discover us.
        this.bridgeService.flushQueuedUplinks();
        void this.bridgeService.refresh();
        this.announceManager.announceNow();
        const client = this.nostrClient;
        if (client !== null) {
          publishDmRelayListIfChanged(
            client,
            this.nostrPrivKey,
            this.nostrPubKeyHex,
            () => this.nostrClient === client,
          );
        }
      },
    });

    // Location-scoped channels. Constructed unconditionally: it resolves its
    // own position and stays inert if permission was never granted, so the
    // service needs no grant to exist; the shell asks for location at launch
    // (app.tsx startMeshDependents).
    // Signed with per-geohash derived keys, NOT our main Nostr identity. See
    // geohash-identity.ts. Passing the Ed25519 signing key lets the service
    // derive its own seed without a second stored secret.
    this.geoChannels = new GeohashChannelService(
      this.nostrClient,
      this.identity.signingPrivKey,
      this.nickname,
      {
        uplink: (event, geohash) => this.uplinkGeohashEvent(event, geohash),
        onRelayEvent: (event, geohash) =>
          this.rebroadcastRelayEvent(event, geohash),
        onContactCard: (body, senderPubkey, recipientPubkey) =>
          this.acceptGeoContactCard(body, senderPubkey, recipientPubkey),
      },
      this.publicLimiter,
      this.spamFilter,
    );
    this.geoChannels.setForeground(this.appForeground);
    void this.geoChannels.refresh();
    // A new service starts with no geo-DM receipts owed.
    this.oweReadReceiptsForUnread();

    // Private channels bridged over Nostr (the "Bluetooth + Internet" reach).
    // Subscribes to every joined ble+nostr private channel and re-syncs whenever
    // the channel set changes (a create, join, leave, or reach change).
    this.privateChannels = new PrivateChannelService(
      this.nostrClient,
      this.identity.peerID,
    );
    this.privateChannels.refresh();

    // The mesh bridge rides this pool too. Handing it over rather than building
    // a new one keeps its loop caches, participants and parked deposits across
    // the rebuild. Inert until the user enables it.
    this.bridgeService.attachClient(this.nostrClient);
    this.bridgeService.setEnabled(useSettingsStore.getState().bridgeEnabled);
  }

  // The mesh bridge: stitches public #bluetooth chat across mesh islands over a
  // geohash-cell rendezvous, with carriers on the same 0x28 packet as the
  // gateway. Built once, in the constructor; see the field.
  private createBridgeService(): BridgeService {
    return new BridgeService(this.identity.signingPrivKey, {
      // Held to the radio copy's rules, as in bitchat-ios: only into a room
      // the user has joined, blocked, and flood-limited under the sender key
      // the location rooms use.
      injectMessage: (msg) => {
        if (!useChatStore.getState().channels.includes(BRIDGE_CHANNEL)) {
          return;
        }
        if (useBlockedStore.getState().isBlocked(msg.senderKey)) return;
        // The radio copy is already here. The bridge's own record of it does
        // not outlive a restart, and a relay backfill does.
        if (
          msg.radioRowID !== undefined &&
          hasStoredMessage(BRIDGE_CHANNEL, msg.radioRowID)
        ) {
          return;
        }
        const senderKey = msg.senderKey.replace(/^nostr_/, "nostr:");
        const judge = (): SpamVerdict =>
          this.spamFilter.check(senderKey, msg.id, msg.text, msg.timestampMs);
        if (hasStoredMessage(BRIDGE_CHANNEL, msg.id)) {
          // Never hidden, but still judged; see SpamFilter.check.
          judge();
        } else if (
          !this.publicLimiter.allow(
            senderKey,
            publicContentKey(msg.text),
            Date.now(),
          ) ||
          judge() !== "allowed"
        ) {
          return;
        }
        useChatStore.getState().addMessage({
          id: msg.id,
          channel: BRIDGE_CHANNEL,
          senderID: msg.senderKey,
          senderNickname: msg.nickname,
          text: msg.text,
          timestampMs: msg.timestampMs,
          isMine: false,
          viaBridge: true,
          reactionID: msg.reactionID,
          radioRowID: msg.radioRowID,
        });
      },
      firstReachableBridge: () => this.registry.firstReachableBridge(),
      advertisedBridgeCell: () =>
        this.registry.firstReachableBridge()?.bridgeGeohash,
      sendCarrierToBridge: (payload, peerID) =>
        this.sendDirectedCarrier(payload, peerID),
      broadcastCarrierFromBridge: (payload) => this.broadcastCarrier(payload),
      relaysConnected: () => this.nostrClient?.isConnected ?? false,
      nickname: () => this.nickname,
      onStatus: (status) =>
        useMeshStateStore
          .getState()
          .setBridgeState(status.active, status.peopleAcross),
      // Mesh-only neighbors compose for the cell they last heard, so a new one
      // goes out now.
      onActiveCellChanged: () => this.announceManager.announceNow(),
    });
  }

  // Wrap an encoded carrier payload in a directed, signed NOSTR_CARRIER packet
  // and flood it toward the recipient (direct link if any, else broadcast) like
  // a DM. Shared by the gateway uplink and the bridge deposit.
  private sendDirectedCarrier(payload: Uint8Array, peerID: string): void {
    const pkt: Packet = {
      type: PacketType.NOSTR_CARRIER,
      ttl: 7,
      flags: Flags.HAS_RECIPIENT | Flags.SIGNED,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: hexToBytes(peerID),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
    pkt.signature = signPacket(pkt, this.identity.signingPrivKey);
    this.unicastFn(peerID, pkt);
  }

  // Wrap an encoded carrier payload in a broadcast NOSTR_CARRIER packet (unsigned
  // at the packet layer; receivers verify the carried event's own Schnorr
  // signature). Shared by the gateway downlink and the bridge rebroadcast.
  private broadcastCarrier(payload: Uint8Array): void {
    const pkt: Packet = {
      type: PacketType.NOSTR_CARRIER,
      ttl: 7,
      flags: 0,
      senderID: hexToBytes(this.identity.peerID),
      recipientID: new Uint8Array(8),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
    this.broadcastPacket(pkt);
  }

  // Wraps already opened, this launch or an earlier one: the subscription
  // replays the whole lookback every time it opens.
  private readonly openedGiftWraps = new ProcessedEvents(
    "dm",
    INBOX_LOOKBACK_SECONDS,
  );

  // Subscribe to gift-wrap DMs (kind 1059) addressed to our Nostr pubkey. Split
  // out so it can be re-run after the pool is rebuilt for a Tor toggle: the old
  // subscription dies with the old pool, so a fresh one must be opened.

  private subscribeNostrInbox(): void {
    if (this.nostrClient === null) return;
    this.nostrClient.subscribe(
      [
        {
          kinds: [1059],
          "#p": [this.nostrPubKeyHex],
          since: giftWrapSince(INBOX_LOOKBACK_SECONDS),
        },
      ],
      (event) => {
        if (this.openedGiftWraps.has(event.id)) return;
        try {
          const dm = unwrapDm(event, this.nostrPrivKey, INBOX_LOOKBACK_SECONDS);
          // Sealed while our keys cannot be read (a relaunch before first
          // unlock): left unmarked, so the subscription's next replay opens it.
          if (
            parseSealedDm(dm.content) !== null &&
            !this.localDmPrekeys.readable()
          ) {
            return;
          }
          this.openedGiftWraps.add(event.id);
          // Map sender Nostr pubkey back to their peerID if we know them.
          let peerID = this.nostrPubkeyToPeerID.get(dm.senderPubkey);
          // When we don't know this sender's peerID yet, key the thread by
          // their FULL Nostr pubkey, never a 16-char slice: a slice looks like
          // a peerID, and sendDm could never resolve a route for it. `nostr_`
          // keeps it unambiguous and routable, and an in-person scan folds the
          // thread into theirs (bindNostrPubkey).
          const nostrKey = `nostr_${dm.senderPubkey}`;
          // Blocking has to be honored on the internet path too, otherwise a
          // blocked peer simply switches to Nostr and keeps reaching you (and
          // re-creates the conversation you deleted). Both forms, because the
          // peerID mapping does not outlive the block (forgetPeer drops it),
          // and a Nostr-only thread is blocked under its `nostr_` key. Before
          // any receipt is read or acknowledged, so a blocked sender cannot
          // even learn the message arrived.
          const blocked = useBlockedStore.getState();
          if (
            (peerID !== undefined && blocked.isBlocked(peerID)) ||
            blocked.isBlocked(nostrKey)
          ) {
            return;
          }

          // Plain NIP-17 text, from a Nostr client outside bitchat: no
          // envelope, so no message ID, receipts or timer of its own.
          if (
            !dm.content.startsWith(BITCHAT_ENVELOPE_PREFIX) &&
            parseSealedDm(dm.content) === null
          ) {
            this.onPlainNostrDm(dm, peerID ?? nostrKey);
            return;
          }

          // The rumor content is a bitchat `bitchat1:` envelope: a private
          // message or a delivery/read receipt. Decode and dispatch.
          const opened = this.openInternetDm(dm.content, peerID);
          if (opened === null) return;
          // A group post: its seal proves the author and the roster their
          // membership, whoever wrapped it.
          const groupPost = decodeBitchatGroupMessageEnvelope(opened.envelope);
          if (groupPost !== null) {
            this.onGroupMessage(groupPost, true);
            return;
          }
          const env = decodeBitchatEnvelope(opened.envelope);
          if (env === null) return;
          // A seal proves its sender's mesh identity, and the gift wrap's seal
          // proves the npub: one person holds both, which earns the npub what
          // an in-person scan does, over a mapping another peer only claimed.
          // Otherwise the mesh identity the envelope names may complete a
          // mutual claim. Either moves the npub to that peer before this is
          // filed.
          const sealedBy = opened.sealedBy;
          if (sealedBy !== undefined && sealedBy !== peerID) {
            if (
              sealedBy === this.identity.peerID ||
              useBlockedStore.getState().isBlocked(sealedBy)
            ) {
              return;
            }
            this.vouchNostrKey(dm.senderPubkey, sealedBy);
          } else {
            this.noteNostrClaim(dm.senderPubkey, env.senderPeerID);
          }
          peerID = this.nostrPubkeyToPeerID.get(dm.senderPubkey);
          const senderKey = peerID ?? nostrKey;
          const channel = `dm:${senderKey}`;

          if (env.type === NoisePayloadType.DELIVERED) {
            useChatStore
              .getState()
              .setMessageStatus(
                channel,
                env.messageID,
                "delivered",
                Date.now(),
              );
            this.resolveAcknowledged(env.messageID);
            return;
          }
          if (env.type === NoisePayloadType.READ_RECEIPT) {
            useChatStore
              .getState()
              .setMessageStatus(channel, env.messageID, "read", Date.now());
            this.resolveAcknowledged(env.messageID);
            return;
          }
          if (env.type === NoisePayloadType.DM_PREKEYS) {
            if (peerID !== undefined && env.body !== undefined) {
              this.onDmPrekeys(peerID, env.body);
            }
            return;
          }
          if (
            env.type === NoisePayloadType.GROUP_INVITE ||
            env.type === NoisePayloadType.GROUP_KEY_UPDATE
          ) {
            if (env.body !== undefined) {
              this.onGroupStateOverNostr(
                env.body,
                env.type,
                dm.senderPubkey,
                peerID,
              );
            }
            return;
          }
          if (env.type !== NoisePayloadType.PRIVATE_MESSAGE) return;

          // Control text, never shown and, unlike on the mesh, never
          // acknowledged: bitchat sends it outside the outbox that waits on a
          // receipt, and each gift wrap can wake the sender's phone.
          if (isFavoriteControl(env.content)) return;

          const held =
            !this.receiveTimerChange(senderKey, env.timer) &&
            useChatStore.getState().addMessage({
              id: env.messageID,
              channel,
              senderID: senderKey,
              disappearAfterMs: isNostrId(senderKey)
                ? undefined
                : env.timer?.ms,
              senderNickname: resolveDisplayName(senderKey),
              ...inboundText(
                env.content,
                resolvePeerOwnName(senderKey),
                resolveDisplayName(senderKey),
              ),
              // Clamped, as the location-channel inbox is: the rumor may run up
              // to the tolerated skew ahead of our clock.
              timestampMs:
                Math.min(dm.timestamp, Math.floor(Date.now() / 1000)) * 1000,
              isMine: false,
            });

          // Acknowledge delivery over Nostr, even for a message the user's
          // clear refused (see addMessage), since this wrap is a send the
          // sender is waiting on. A read receipt is owed only for a row the
          // user can open, and only that row may bring the thread back.
          this.publishNostrAck(
            dm.senderPubkey,
            NoisePayloadType.DELIVERED,
            env.messageID,
          );
          // After the ack, so the sender's outbox has settled this message
          // before any batch reaches it. A sealed message spent one of the
          // keys the peer holds for us; an unsealed one says they hold none.
          if (peerID !== undefined && this.peerRunsAirhop(peerID)) {
            this.topUpDmPrekeys(
              peerID,
              "nostr",
              sealedBy === undefined ? "unsealed" : "low",
            );
          }
          if (!held) return;
          useChatStore.getState().addChannel(channel);
          this.pendingNostrReadAcks.add(dm.senderPubkey, env.messageID);
          // A DM has now passed with them, so the key their session named
          // outlives this launch, as one passed over the mesh does.
          if (peerID !== undefined) this.rememberNostrKey(peerID);
        } catch {
          // Invalid or misdirected gift wrap: drop silently.
        }
      },
      undefined,
      undefined,
      this.nostrPrivKey,
    );
  }

  // A plain NIP-17 DM, filed as bitchat-ios files one: under the rumor's id,
  // as text, with no receipt, since the sender's client reads none. Dropped
  // when empty, over 16 KiB, a "verify:" probe, or our own copy of a send
  // (Airhop links no second device, so a self-copy has nothing to file).
  private onPlainNostrDm(dm: DecryptedDm, senderKey: string): void {
    if (dm.senderPubkey === this.nostrPubKeyHex) return;
    if (dm.content.startsWith("verify:")) return;
    if (dm.content.trim().length === 0) return;
    if (new TextEncoder().encode(dm.content).length > PLAIN_DM_MAX_BYTES) {
      return;
    }
    const channel = `dm:${senderKey}`;
    const filed = useChatStore.getState().addMessage({
      id: dm.rumorId,
      channel,
      senderID: senderKey,
      senderNickname: resolveDisplayName(senderKey),
      ...inboundText(
        dm.content,
        resolvePeerOwnName(senderKey),
        resolveDisplayName(senderKey),
      ),
      timestampMs: Math.min(dm.timestamp, Math.floor(Date.now() / 1000)) * 1000,
      isMine: false,
    });
    if (filed) useChatStore.getState().addChannel(channel);
  }

  // Whether the Nostr transport is allowed to exist right now.
  //
  // Two gates, both of which must be open. `internetEnabled` is the user asking
  // for the internet at all; `nostrBlockedByTor` is Tor being wanted while no
  // circuit can carry it, so retrying a relay pool through a dead proxy is
  // futile (see the field in mesh-state-store).
  //
  // A function rather than a cached flag, consulted at every build site, because
  // both move while the mesh is up and all three sites must agree. A flag set at
  // start() is how Tor on, then Away, then Online lands back on the clear net.
  private internetTransportAllowed(): boolean {
    if (!useSettingsStore.getState().internetEnabled) return false;
    return !useMeshStateStore.getState().nostrBlockedByTor;
  }

  // The user wants the internet and only Tor is keeping it down: starting, or
  // held after a failed start. A relay copy owed now goes out once Tor carries.
  private torHoldsRelays(): boolean {
    return (
      useSettingsStore.getState().internetEnabled &&
      useMeshStateStore.getState().nostrBlockedByTor
    );
  }

  // Collect courier mail parked for us on relays (kind 1401). bitchat clients
  // park these and subscribe for their own tags, so this is what makes mail a
  // bitchat peer addressed to an Airhop user collectable at all.
  //
  // Three tags, the window the mesh path and bitchat both use:
  // the tag rotates on the UTC epoch day and an envelope lives 24h, so anything
  // sealed near midnight bears yesterday's and a fast clock seals tomorrow's.
  //
  // No new privacy surface: the DM inbox beside this subscribes on our npub,
  // a stronger identifier than a tag only someone who heard our announce can
  // compute.
  private subscribeCourierDrops(): void {
    const client = this.nostrClient;
    if (client === null) return;
    this.courierDropSub?.close();
    this.courierDropSub = null;

    const now = Date.now();
    this.courierDropDay = Math.floor(now / 86_400_000);
    const tags = candidateTags(
      x25519.getPublicKey(this.identity.noiseStaticPrivKey),
      now,
    );

    const close = subscribeCourierDropEvents(tags, client, (env) => {
      // A tag can collide, so this takes the same open path as a mesh envelope,
      // which fails closed on a ciphertext it cannot decrypt.
      this.openCourierEnvelopeForUs(env, courierSentAtMs(env.expiryMs));
    });
    this.courierDropSub = { close };
  }

  // Re-subscribe when the UTC day rolls over under a long-lived session, so the
  // tag set never goes stale. Driven by the outbox sweep, which already runs on
  // a slow cadence, rather than a timer of its own.
  private refreshCourierDropsIfDayChanged(): void {
    if (this.nostrClient === null || this.courierDropSub === null) return;
    if (Math.floor(Date.now() / 86_400_000) === this.courierDropDay) return;
    this.subscribeCourierDrops();
  }

  // Rebuild the Nostr transport on whatever WebSocket implementation nostr-tools
  // currently has installed. Called when Tor routing is toggled at runtime: the
  // old relay pool is closed and a fresh one opened, so every relay connection
  // re-establishes over the selected path (Tor or direct). BLE links and the
  // durable store subscriptions are deliberately left untouched, because Tor is
  // an internet-only concern and must not disturb nearby Bluetooth chat.
  restartNostr(): void {
    // Before the first start(), there is nothing to rebuild: start() (or
    // applyInternetEnabled) will build the transport once the gates are open.
    if (!this.running) return;
    this.teardownNostr();
    // The gateway capability needs a live relay, and a closed pool reports no
    // falling edge, so neighbors would keep choosing this phone until the next
    // periodic announce.
    this.announceManager.announceNow();
    if (!this.internetTransportAllowed()) return;
    // Fresh pool + channel services on the current socket factory, then re-open
    // the DM inbox. The chat/contacts store subscriptions and the outbox sweep
    // keep working: they reach the new instances through `this.` fields.
    this.buildNostrTransport();
    this.subscribeNostrInbox();
    this.subscribeCourierDrops();
    // The nutzap watcher captured the client we just replaced, so it is now
    // subscribed to a closed pool. See nutzap-watcher-handle.
    rebindNutzapWatcher();
  }

  // Stop and null every Nostr transport + channel service, leaving all the
  // `this.nostrClient?.` / `this.geoChannels?.` call sites as safe no-ops. BLE
  // links and durable store subscriptions are untouched, so nearby Bluetooth
  // chat keeps working.
  private teardownNostr(): void {
    // Closed with the pool it was opened on: a surviving drop subscription
    // holds a filter naming this device's recipient tags against a relay the
    // rest of the app has stopped using, and on the Tor path one still on the
    // clear net.
    this.courierDropSub?.close();
    this.courierDropSub = null;
    this.geoChannels?.stop();
    this.geoChannels = null;
    this.privateChannels?.stop();
    this.privateChannels = null;
    // Detached, not stopped: the bridge keeps its caches and parked deposits
    // for the pool that replaces this one.
    this.bridgeService.attachClient(null);
    this.nostrClient?.close();
    this.nostrClient = null;
    useMeshStateStore.getState().setNostrConnected(false);
  }

  // Master internet switch (the Internet fallback toggle). Build the Nostr
  // transport when enabled if it is not already up; tear it down when disabled,
  // dropping every relay connection so the device is pure Bluetooth.
  applyInternetEnabled(enabled: boolean): void {
    if (!this.running) return;
    if (enabled) {
      // `enabled` is the user's half; the Tor gate is the other half and it
      // outranks this one, so switching the internet on while the Tor gate holds
      // it down must not open sockets that will only fail. The Tor path reopens
      // them through restartNostr once a circuit exists.
      //
      // Checked here rather than in the branch condition so this stays a no-op:
      // nothing was switched off, and the teardown below drops parked uplinks
      // belonging to a gateway the user has not withdrawn.
      if (this.internetTransportAllowed() && this.nostrClient === null) {
        this.buildNostrTransport();
        this.subscribeNostrInbox();
        this.subscribeCourierDrops();
        rebindNutzapWatcher();
      }
    } else {
      this.teardownNostr();
      // No client to watch on. Drop the subscription rather than leaving it
      // against a pool that has just been destroyed.
      rebindNutzapWatcher();
      // Same reasoning as the gateway toggle: parked uplinks are other people's
      // messages held against an internet connection the user has just switched
      // off, and they must not be published when it comes back.
      this.dropQueuedUplinks();
      this.bridgeService.dropQueuedUplinks();
    }
    // The gateway capability we advertise depends on internet being on, so push
    // a fresh announce now rather than waiting for the next cycle.
    this.announceManager.announceNow();
  }

  stop(): void {
    this.running = false;
    // The inboxes are closing, so nothing they recorded should wait on a timer.
    flushProcessedEvents();

    // Say goodbye first, then take the radios down, with a short grace between
    // the two so the farewell actually leaves.
    //
    // Order matters here. `radio.stop()` is not just a flag: it reconciles on
    // the same tick and reaches the native "stop scanning, stop advertising"
    // call before it returns, so a LEAVE or voice END sent after it goes to a
    // transport already told to shut. The peer would then vanish from everyone
    // else's list only by 60-second timeout, and an open voice burst would end
    // in a stall rather than a finish.
    //
    // `suspend()` records the decision without touching the radios, so nothing
    // can restart them behind a user who just chose to go offline.
    this.radio.suspend();
    try {
      this.sendLeave();
    } catch {
      // Never let a courtesy broadcast block shutdown.
    }
    // Close live voice while the links are still up, for the same reason the
    // LEAVE goes first: closeVoice() ends an open burst with an END packet so
    // the far side hears a finish rather than waiting out a timeout, and that
    // packet needs a radio to leave on. Left open, the microphone and every
    // inbound VoiceSession's timers would outlive the mesh, and going Away or
    // panic wiping would leave a stranger's audio coming out of the speaker.
    // Live video too: its END needs the same radio.
    this.closeVoice();
    this.closeVideo();

    // Apply the teardown once the farewells have had time to reach the wire.
    // A GATT write clears within a connection interval, so this is a handful
    // of milliseconds of radio, invisible to the user and worth far more than
    // it costs: it is the difference between disappearing from a room at once
    // and lingering in it as a ghost for a minute.
    //
    // Best-effort by design. If the timer never fires because the service is
    // disposed first, dispose() applies the teardown immediately instead.
    this.clearRadioStopGrace();
    this.radioStopTimer = setTimeout(() => {
      this.radioStopTimer = null;
      // Re-check rather than trust the schedule. Anything that brings the mesh
      // back inside the window (Away then Online, a relaunch) means the radios
      // are wanted again and this teardown is a stale decision. start() also
      // cancels the timer; this covers every other way running could flip.
      if (this.running) return;
      this.radio.stop();
      this.closeBluetoothLinks();
    }, MeshService.LEAVE_GRACE_MS);

    this.announceManager.stop();
    this.gossip.stop();
    for (const timer of this.initialSyncTimers.values()) clearTimeout(timer);
    this.initialSyncTimers.clear();
    if (this.outboxRetryTimer !== null) {
      clearTimeout(this.outboxRetryTimer);
      this.outboxRetryTimer = null;
    }
    // Outstanding sync requests do not survive the mesh stopping. Whatever the
    // reason (Away, panic wipe, radio off), a response arriving after this
    // would be answering a question from a session that no longer exists, and
    // must be held to the ordinary freshness window like anything else.
    this.requestSync.reset();
    // Every session dies with the mesh on both sides: the LEAVE above makes
    // each peer drop theirs, and one kept here would seal the next message
    // under keys nobody else holds. The echo budget and the ring proofs are
    // per session and go with them, and so does any handshake half done, which
    // the peer dropped on the same LEAVE.
    this.registry.clearAllSessions();
    this.pendingHandshakes.clear();
    for (const peerID of [...this.peerStateSends.keys()]) {
      this.forgetPeerStateSends(peerID);
    }
    for (const timer of this.dmFailovers.values()) clearTimeout(timer);
    this.dmFailovers.clear();
    this.ringGrantProven.clear();
    // With them every ratchet, every session held for stragglers and every
    // rekey waiting on its proof, so a panic wipe mid-rekey leaves no key
    // material reachable from here.
    this.drStates.clear();
    for (const pending of this.pendingSwitches.values()) {
      clearTimeout(pending.timer);
    }
    this.pendingSwitches.clear();
    this.heldSessions.clear();
    this.earlyNostrKeys.clear();
    this.earlyRouteExchanges.clear();
    this.keySyncAskedAt.clear();
    this.keySyncAnsweredAt.clear();
    this.postsAheadOfEpoch.clear();
    this.heldGroupEnvelopes.clear();
    for (const awaiting of this.awaitingProof.values()) {
      clearTimeout(awaiting.timer);
    }
    this.awaitingProof.clear();
    // A clock-skew claim is evidence about a mesh we are no longer part of.
    // Leaving the banner up after the radios come down would blame the clock
    // for an empty room that is empty because we stopped listening.
    this.staleFromPeers.clear();
    useMeshStateStore.getState().setClockSkewed(false);
    // Evidence only while we are listening.
    if (this.identityElsewhereTimer !== null) {
      clearTimeout(this.identityElsewhereTimer);
      this.identityElsewhereTimer = null;
    }
    useMeshStateStore.getState().setIdentityElsewhere(false);
    this.floodRouter.flush();
    for (const sub of this.subs) sub.remove();
    this.subs = [];
    this.chatUnsub?.();
    this.chatUnsub = null;
    this.gatewayUnsub?.();
    this.gatewayUnsub = null;
    this.liveVoiceUnsub?.();
    this.liveVoiceUnsub = null;
    this.spamFilterUnsub?.();
    this.spamFilterUnsub = null;
    this.backgroundPrefUnsub?.();
    this.backgroundPrefUnsub = null;
    this.bridgeUnsub?.();
    this.bridgeUnsub = null;
    this.ringUnsub?.();
    this.ringUnsub = null;
    this.internetUnsub?.();
    this.internetUnsub = null;
    this.relayPrefsUnsub?.();
    this.relayPrefsUnsub = null;
    this.contactsUnsub?.();
    this.contactsUnsub = null;
    this.blockedUnsub?.();
    this.blockedUnsub = null;
    if (this.outboxSweepTimer !== null) {
      clearInterval(this.outboxSweepTimer);
      this.outboxSweepTimer = null;
    }
    if (this.rekeyTimer !== null) {
      clearInterval(this.rekeyTimer);
      this.rekeyTimer = null;
    }
    this.privateChannels?.stop();
    this.privateChannels = null;
    this.geoChannels?.stop();
    // Nulled, like every other Nostr-riding service beside it. The service
    // holds its OWN handle on the client, and pool.destroy() empties the relay
    // map without latching anything, so the pool lazily REBUILDS a relay on the
    // next call. Kept, one pull-to-refresh (or a foreground resume, or a
    // location grant) would re-subscribe every geohash cell and restart the
    // presence heartbeat, announcing this device's cell over a mesh the user
    // switched off.
    this.geoChannels = null;
    this.bridgeService.stop();
    // Resolve any outstanding pings as unreachable and drop their timers.
    for (const [nonce, pending] of this.pendingPings) {
      clearTimeout(pending.timer);
      pending.resolve(null);
      this.pendingPings.delete(nonce);
    }
    // Closed before the pool it rides on, as teardownNostr does: a live filter
    // naming this device's recipient tags must not outlive its transport.
    this.courierDropSub?.close();
    this.courierDropSub = null;
    this.nostrClient?.close();
    this.nostrClient = null;
    // The watcher captured the client that just died. Drop it here rather than
    // leaving it subscribed to a destroyed pool while holding this identity's
    // Nostr key; start() rebinds it against the fresh client.
    rebindNutzapWatcher();
    // Other people's messages, parked for a gateway that is now off. The
    // settings subscription that normally clears these is unsubscribed a few
    // lines below, and presence sets gatewayEnabled false AFTER calling stop(),
    // so nothing else would ever reach them and they would be published on the
    // next return to Online.
    this.dropQueuedUplinks();
    this.dropPendingDownlinks();
    // The relay pool is gone, so the internet bridge is down. Reset explicitly
    // rather than relying on close() to fire per-relay failure callbacks.
    useMeshStateStore.getState().setNostrConnected(false);
    // The BLE radios come down through this.radio (suspended above, stopped
    // after the grace), the one path that also cancels retries and releases
    // the background service. Calling the native stops here would race that.
    this.wifi.stop();
    this.wifiPairing.stop();
    this.lan.stop();
    this.lanPrefUnsub?.();
    this.lanPrefUnsub = null;
    this.wifiPrefUnsub?.();
    this.wifiPrefUnsub = null;
    // Forget the LAN and WiFi links just closed. Each is a socket the
    // transport's stop destroys, and link IDs are never reissued. The native
    // disconnect events cannot clean up: the subscriptions were removed above,
    // and without one iOS does not even send them. Left populated, a peer
    // would be routed down a dead socket after Away and back, and DMs would
    // fail silently until their next ANNOUNCE re-mapped it.
    this.links.closeAll("lan");
    this.links.closeAll("wifi");
    // Bluetooth links close with the radios, after the grace (see
    // closeBluetoothLinks), so the voice END that closeVoice sends once the
    // mic has stopped still has a link to leave on.
    //
    // A burst cannot outlive the radios carrying it: close the mic and the
    // speaker before the links go, so nothing is left recording into a mesh
    // that is no longer there.
    this.closeVoice();
    // The radios are down, so anyone in the peer list is now stale. Clear it so
    // a stopped mesh (Away, or a wipe) shows an empty radar instead of lingering
    // peers that imply a live mesh. Peers repopulate from ANNOUNCE on restart.
    usePeerStore.getState().clearAll();
  }

  // How long the radios stay up after a stop, so the LEAVE and any voice END
  // reach the wire before the transport goes. A GATT write flushes within one
  // connection interval (7.5-50 ms on the profiles both platforms negotiate),
  // so this is generous without being noticeable.
  private static readonly LEAVE_GRACE_MS = 150;
  private radioStopTimer: ReturnType<typeof setTimeout> | null = null;

  private clearRadioStopGrace(): void {
    if (this.radioStopTimer !== null) {
      clearTimeout(this.radioStopTimer);
      this.radioStopTimer = null;
    }
  }

  // Once the radios are down. Stopping the advertiser closes the GATT server
  // and every peripheral link with it, and stopping the scan disconnects every
  // central link, but their disconnect events find no listener while we are
  // stopped, so a link kept here would be written to long after it is gone.
  private closeBluetoothLinks(): void {
    const linkIDs = this.links.linkIDs("ble");
    this.links.closeAll("ble");
    // A file still draining through a closed link's queue never left, so its
    // bubble must not settle as sent.
    for (const linkID of linkIDs) this.fileXfer.onLinkGone(linkID);
    // So a link whose connect event went unheard still reopens on its first
    // frame after a restart (the packet listener).
    this.bleClosedAt.clear();
  }

  // Permanent teardown, for a wipe or a re-onboard. stop() is reversible (Away
  // is a stop, and the user can come back from it), so it deliberately leaves
  // the controller able to run again. This does not: nothing this instance owns
  // may fire afterwards, because the identity it holds is about to stop existing
  // and a retry landing after a wipe would rebuild the radios under the old keys.
  dispose(): void {
    this.stop();
    // The grace is a courtesy to peers, and a disposed service has no business
    // holding radios open for one. Whatever stop() scheduled is dropped and the
    // teardown applied now, so a panic wipe is never waiting on a timer.
    this.clearRadioStopGrace();
    this.radio.stop();
    this.closeBluetoothLinks();
    this.radio.dispose();
    // stop() above already asked the WiFi transport to come down; this is what
    // stops its retry ladder, so a pending attach cannot land after a panic wipe
    // and reopen a socket under an identity that no longer exists.
    this.wifi.dispose();
    this.wifiPairing.stop();
    // Same reason, and the stakes are higher here: a pending start that landed
    // after a panic wipe would publish an mDNS record on the network under an
    // identity that no longer exists.
    this.lan.dispose();
    this.lanDirect.dispose();
  }
}

// ---- Singleton access ----

let _instance: MeshService | null = null;

export function getMeshService(): MeshService | null {
  return _instance;
}

// Create (or replace) the singleton MeshService with the given identity.
// Called from app.tsx, and from boot-start.ts on an Android boot start, once an
// identity is ready.
export function initMeshService(
  identity: Identity,
  nickname: string,
): MeshService {
  // dispose(), not stop(): the outgoing instance is being replaced wholesale
  // (a re-onboard, or a wipe followed by a fresh identity), so nothing it owns
  // may fire against the new one.
  _instance?.dispose();
  _instance = new MeshService(identity);
  _instance.start(nickname);
  return _instance;
}

// Stop the mesh and drop the singleton. For the panic wipe: stop() alone takes
// the radios down but leaves this module holding a MeshService that still has
// the wiped identity's private keys on its `identity` field, which would keep
// them reachable in memory for the rest of the process. JS gives no way to zero
// the bytes, so releasing the last reference to them is the strongest thing
// available, and it also guarantees the next launch builds a mesh from the new
// identity rather than finding a stale one.
export function destroyMeshService(): void {
  _instance?.dispose();
  _instance = null;
}
