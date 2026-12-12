// Message thread screen for one conversation: a channel, a group or a DM. Draws
// the messages and owns the composer, the send path and everything a message
// can carry: attachments, voice, live video and ecash.

import { peerIDFromFingerprint } from "@core/crypto/peer-id";
import { nicknameKey, normalizeNickname } from "@core/mesh/discovery/nickname";
import type { TranscodeRange } from "@core/mesh/video/transcode-plan";
import {
  MAX_BURST_MS,
  MIN_BURST_KEEP_MS,
} from "@core/mesh/voice/voice-capture";
import {
  isVideoNoteName,
  liveVideoStreamOf,
  MAX_BITCHAT_TRANSFER_BYTES,
  MAX_VIDEO_SECONDS,
  maxBytesForType,
  videoClipName,
  videoNoteName,
  wireMediaName,
} from "@core/mesh/wire/file-packet";
import {
  encodeReaction,
  encodeReply,
  parseRemoteMediaDescriptor,
  parseReply,
} from "@core/mesh/wire/message-interaction";
import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { privateVideoStableID } from "@core/mesh/wire/private-video-id";
import {
  findChatTokens,
  mayContainToken,
  type ChatToken,
} from "@core/payments/cashu";
import { newMessageId } from "@core/router/message-router";
import {
  stripIsolates,
  t,
  tPlural,
  useT,
  useTPlural,
  type TranslationKey,
} from "@i18n";
import { chevronBack, isRTLLayout, textAlignEnd } from "@i18n/layout";
import { copySecret } from "@platform/clipboard";
import {
  acknowledged,
  armed,
  held,
  released,
  succeeded,
} from "@platform/haptics";
import { ensurePermission } from "@platform/permissions";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons/static";
import {
  adoptIntoAttachmentCache,
  CACHE_FILE_PREFIX,
  discardPickerCopy,
  holdAttachmentFile,
} from "@services/attachment-cache";
import {
  setAudioForPlayback,
  setAudioForRecording,
} from "@services/audio-session";
import {
  AttachmentTooLargeError,
  sizeLabel,
  type AttachmentMeta,
} from "@services/file-transfer-service";
import { type GeoParticipant } from "@services/geohash-channel-service";
import { prepareImageForSend } from "@services/image-compression";
import { keepAsContact } from "@services/keep-as-contact";
import { LiveVideoReceiver } from "@services/live-video-receiver";
import type { FinishedLiveVideo } from "@services/live-video-sender";
import { hasLocationPermission } from "@services/location-service";
import { getMeshService } from "@services/mesh-service";
import { transmitMessage } from "@services/message-send";
import { remoteMediaNetworkBlock } from "@services/network-gate";
import {
  receiveTrustingMint,
  reportWalletError,
} from "@services/payment-router";
import { loadRemoteMedia } from "@services/remote-media-fetch";
import {
  sendRemoteMedia,
  sendsMediaRemotely,
} from "@services/remote-media-send";
import { turnOnLocation } from "@services/turn-on-location";
import {
  cancelVideoPreparation,
  canTranscodeVideo,
  prepareVideoForSend,
  type VideoOrigin,
  type VideoPrepFailure,
} from "@services/video-prepare";
import {
  fetchKeysetsForTokenText,
  hostOf,
  tokenLockedToOthers,
} from "@services/wallet-service";
import { useActivityStore } from "@store/activity-store";
import { showAlert } from "@store/alert-store";
import { selectLockOpen, useAppLockStore } from "@store/app-lock-store";
import { useBlockedStore } from "@store/blocked-store";
import { useChannelMembersStore } from "@store/channel-members-store";
import {
  useChatStore,
  type ChatAttachment,
  type ChatMessage,
} from "@store/chat-store";
import { loadDraft, saveDraft } from "@store/composer-drafts";
import { isVerified, useContactsStore } from "@store/contacts-store";
import { useGroupStore } from "@store/group-store";
import { locationOffBanner, useMeshStateStore } from "@store/mesh-state-store";
import { isPerson, isPresent, usePeerStore } from "@store/peer-store";
import { placeNameKey, usePlaceNamesStore } from "@store/place-names-store";
import { UPLOAD_QUALITY_VALUES, useSettingsStore } from "@store/settings-store";
import {
  transferEtaSec,
  transferSpeedBps,
  useTransferStore,
} from "@store/transfer-store";
import { useVideoPrepStore, type VideoPrep } from "@store/video-prep-store";
import { keysetRefsOf, useWalletStore } from "@store/wallet-store";
import AppModal from "@ui/components/app-modal";
import Avatar from "@ui/components/avatar";
import BottomSheet from "@ui/components/bottom-sheet";
import CopyGlyph from "@ui/components/copy-glyph";
import MeshStatusBar from "@ui/components/mesh-status-bar";
import PrimaryButton from "@ui/components/primary-button";
import RelayGlyph from "@ui/components/relay-glyph";
import SelectCheck, { SELECT_CHECK_SIZE } from "@ui/components/select-check";
import Toast from "@ui/components/toast";
import UnreadBadge from "@ui/components/unread-badge";
import UpperText from "@ui/components/upper-text";
import { useAnnounce } from "@ui/hooks/use-announce";
import { useCopy } from "@ui/hooks/use-copy";
import { useKeyboardInset } from "@ui/hooks/use-keyboard";
import { useReducedMotion } from "@ui/hooks/use-reduced-motion";
import {
  DISABLED_OPACITY,
  Duration,
  FontFamily,
  FontSize,
  FontWeight,
  HIT_SLOP,
  hitSlopFor,
  LineHeight,
  LONG_PRESS_MS,
  MaxFontScale,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Shadow,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import {
  groupChannel,
  isGeoChannel,
  isManualGeoChannel,
  manualGeohashOf,
} from "@utils/channel-key";
import { channelInviteLink } from "@utils/deep-link";
import { unconfirmedSince } from "@utils/delivery-silence";
import { emoteLine, expandEmote, screenshotNotice } from "@utils/emote";
import {
  amountParts,
  formatBytes,
  formatClockTime,
  formatDateSeparator,
  formatDuration,
  formatLongDate,
  formatPercent,
  formatUnitAmount,
} from "@utils/format";
import {
  BRIDGE_CHANNEL,
  canSendMedia,
  mediaBlockedReason,
  notifiesOnScreenshot,
} from "@utils/media-policy";
import { activeMentionQuery, applyMention } from "@utils/mentions";
import {
  messageRetentionWindowMs,
  withoutExpired,
} from "@utils/message-expiry";
import { messagePreviewText } from "@utils/message-preview";
import { reactionTargetID } from "@utils/message-reactions";
import { messageBody, messageText, systemRow } from "@utils/message-text";
import { quotedSenderName, resolveDisplayName } from "@utils/peer-display-name";
import {
  findQuotedMessage,
  replyQuote,
  threadReactions,
} from "@utils/thread-interactions";
import {
  firstUnreadIndex,
  resolveLandingSettle,
  resolveThreadScroll,
} from "@utils/thread-scroll";
import { isNostrId, NOSTR_ID_PREFIX, peerIDToUsername } from "@utils/username";
import { truncateToUtf8Bytes, utf8ByteLength } from "@utils/utf8-budget";
import {
  AudioModule,
  RecordingPresets,
  useAudioPlayer,
  useAudioPlayerStatus,
  useAudioRecorder,
  useAudioRecorderState,
} from "expo-audio";
import { Camera } from "expo-camera";
import * as Clipboard from "expo-clipboard";
import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import * as ScreenCapture from "expo-screen-capture";
import * as Sharing from "expo-sharing";
import { useVideoPlayer, VideoView, type VideoTrack } from "expo-video";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  AppState,
  BackHandler,
  FlatList,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TextInput,
  View,
  type GestureResponderEvent,
  type ListViewToken,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type StyleProp,
  type TextInputInstance,
  type ViewStyle,
} from "react-native";
import {
  GestureDetector,
  usePanGesture,
  type PanGestureConfig,
} from "react-native-gesture-handler";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { scheduleOnRN } from "react-native-worklets";
import SendEcashSheet from "../wallet/send-ecash-sheet";
import ChannelInfoSheet from "./channel-info-sheet";
import {
  clampCaption,
  clampPublicText,
  forwardTextFits,
  isPublicRoom,
  publicCharsLeft,
} from "./compose-budget";
import ContactInfoSheet from "./contact-info-sheet";
import DisappearingTimerSheet, {
  useDmTimerDays,
} from "./disappearing-timer-sheet";
import { dmReachesOverInternet } from "./dm-reaches-over-internet";
import {
  carriesEcash,
  forwardRefusal,
  PUBLIC_FORWARD_BURST,
} from "./forward-rules";
import ForwardSheet from "./forward-sheet";
import GroupInviteBar, { GroupRemovedBar } from "./group-invite-bar";
import {
  CANCEL_SLIDE_DISARM,
  CANCEL_SLIDE_DISTANCE,
  LOCK_SLIDE_DISTANCE,
} from "./hold-gesture";
import LiveBadge from "./live-badge";
import LiveVideoStudio from "./live-video-studio";
import LiveVideoViewer from "./live-video-viewer";
import type { LiveVideoViewerTarget } from "./live-video-viewer-state";
import MessageActionSheet from "./message-action-sheet";
import MessageBubble, { type BubbleAction } from "./message-bubble";
import MessageInfoSheet from "./message-info-sheet";
import { NoticesSheet } from "./notices-sheet";
import ReactionChips from "./reaction-chips";
import ReplyBanner from "./reply-banner";
import { activateOnly } from "./screen-reader-actions";
import SendLocationSheet from "./send-location-sheet";
import { setAsideBlockedThread } from "./set-aside-blocked-thread";
import { useAwaitingReceipt } from "./use-awaiting-receipt";
import { useExclusivePlayback } from "./use-exclusive-playback";
import { videoNoteIds, videoNotePlayback } from "./video-note-playback";
import {
  useVideoNoteRecorder,
  type RecordedVideoNote,
} from "./video-note-recorder";
import { initialTrim, MIN_TRIM_MS } from "./video-trim";
import VideoTrimmer from "./video-trimmer";

type AttachAction =
  | "camera"
  | "video"
  | "library"
  | "document"
  | "voice"
  | "live"
  | "location"
  | "ecash";

// A picked attachment staged for the caption composer before it is sent.
interface PendingAttachment {
  type: ChatAttachment["type"];
  uri: string;
  name?: string;
  mimeType?: string;
  sizeBytes?: number;
  durationMs?: number;
  // The part of a video to send, once the trimmer has moved.
  trim?: TranscodeRange;
}

const ATTACH_OPTIONS: {
  action: AttachAction;
  icon: FeatherIconName;
  labelKey: TranslationKey;
  descKey: TranslationKey;
  // Only offered inside a DM. Ecash to a broadcast channel is not a
  // peer-to-peer payment, and a location posted to one puts your position in
  // front of everybody in range.
  dmOnly?: boolean;
  // Narrower again: needs a durable mesh identity, not a per-cell geohash
  // pseudonym. A pin travels inside a Noise session, and a pseudonym has none,
  // so offering it there is a control that can only ever fail. Ecash does not
  // need this, since `payPerson` can reach a Nostr key by nutzap.
  meshOnly?: boolean;
  // Live video: the Bluetooth room or a mesh DM, never a location channel,
  // which has no radio under it.
  liveOnly?: boolean;
  // iOS records from the camera row itself; see handleCameraAttach.
  androidOnly?: boolean;
}[] = [
  {
    action: "camera",
    icon: "camera",
    labelKey: "chat.attach.camera",
    // Android's camera app shoots a photo or a video per launch, never a
    // choice of both; see handleCameraAttach.
    descKey:
      Platform.OS === "ios"
        ? "chat.attach.camera_desc"
        : "chat.attach.camera_desc_photo",
  },
  {
    action: "video",
    icon: "film",
    labelKey: "chat.attach.video",
    descKey: "chat.attach.video_desc",
    androidOnly: true,
  },
  {
    action: "library",
    icon: "image",
    labelKey: "chat.attach.library",
    descKey: "chat.attach.library_desc",
  },
  {
    action: "document",
    icon: "file-text",
    labelKey: "chat.attach.document",
    descKey: "chat.attach.document_desc",
  },
  {
    action: "voice",
    icon: "mic",
    labelKey: "chat.attach.voice",
    descKey: "chat.attach.voice_desc",
  },
  {
    action: "live",
    icon: "video",
    labelKey: "chat.attach.live",
    descKey: "chat.attach.live_desc",
    liveOnly: true,
  },
  {
    action: "location",
    icon: "map-pin",
    labelKey: "chat.attach.location",
    descKey: "chat.attach.location_desc",
    // Addressed to a person, never broadcast: a pin in a public channel puts
    // your position in front of everybody in range.
    dmOnly: true,
    meshOnly: true,
  },
  {
    action: "ecash",
    icon: "zap",
    labelKey: "chat.attach.ecash",
    descKey: "chat.attach.ecash_desc",
    dmOnly: true,
  },
];

interface Props {
  channel: string;
  localNickname: string;
  localPeerID: string;
  onBack: () => void;
  // Set together (id + an incrementing counter) when opening this thread
  // from a search result, so the thread scrolls to and flashes that one
  // message. The counter, not just the id, is what actually triggers the
  // effect, so re-tapping the same search result while already here still
  // re-scrolls (an id-only dependency wouldn't re-fire on an unchanged id).
  targetMessageId?: string;
  targetMessageTrigger?: number;
  // Ask the parent to switch the active chat to this channel, used both
  // right after forwarding a message (land where it went, not silently stay
  // put) and when picking "Message" on a channel sender's profile sheet
  // (jump straight into the DM with them).
  onNavigateToChannel: (channel: string) => void;
  // Unread waiting on the list this thread was opened from, so the back button
  // can say what is behind it. Scoped by the parent to the matching side:
  // Direct while in a DM, Rooms while in a channel or group. The thread you
  // are reading is the active channel, so it never counts toward its own badge.
  backUnreadCount?: number;
}

// How close to the end of the thread still counts as "at the bottom", in points.
// Roughly one bubble: near enough that following a new message reads as the list
// staying put, far enough that a deliberate scroll up is never mistaken for it.
const AT_BOTTOM_TOLERANCE = 80;

// How far off the end still counts as having landed, in points. Sub-pixel, so
// only a real gap fails it: see resolveLandingSettle for why placing the reader
// is held to a far tighter standard than noticing they moved.
const LANDED_TOLERANCE = 2;

// How long the content must hold still before the landing is treated as over.
// FlatList reports its size once per rendered batch, so this needs to outlast the
// gap between two batches (updateCellsBatchingPeriod, 50ms) or the landing would
// declare itself finished part way down a thread still rendering itself.
const LANDING_SETTLE_MS = 150;

// Long enough for a bottom sheet to finish sliding out before the next one
// slides in. Matches BottomSheet's own close duration with a little slack.
const SHEET_HANDOFF_MS = 250;

// The attachment-review sheet darkens the screen further than the standard
// scrim: the point of that sheet is to look at one photo, and the thread behind
// it competing for attention defeats that.
const COMPOSER_SCRIM = "rgba(0,0,0,0.85)";

// A voice note is speech on a ~18 KiB/s radio, so it is recorded as speech:
// mono, 16 kHz (the band a voice actually occupies), 16 kbps, as bitchat-ios
// records it. A two-minute note is then about 235 KiB, some 15 s of airtime in
// a room, inside bitchat-ios's 30 s reassembly window. The stock HIGH_QUALITY
// preset is 44.1 kHz stereo at 128 kbps, eight times the bytes for nothing
// anyone can hear on a phone speaker, which would put a one-minute note over
// the 512 KiB wire cap and spend a minute of Bluetooth getting there. Still AAC
// in an .m4a container, so bitchat and any ordinary player read it unchanged.
const VOICE_RECORDING = {
  ...RecordingPresets.HIGH_QUALITY,
  sampleRate: 16000,
  numberOfChannels: 1,
  bitRate: 16000,
  // Puts a loudness reading on the recorder's status, which is what draws the
  // meter for a plain voice note. The live path gets the same number from its
  // own frames; this is the only way to get it for this one.
  isMeteringEnabled: true,
};

// How often the voice-note meter reads the recorder. The live path reports
// about fifteen times a second on its own clock; this is deliberately slower,
// because every read is a call across the bridge and ten a second is already
// past what the eye resolves in a twelve-bar meter.
const VOICE_METER_POLL_MS = 100;

// Attachments leave one at a time on one paced queue, so at most this many
// transfer cards can be telling the user anything; the rest are at 0% and get
// counted on a single line instead.
const TRANSFER_CARD_LIMIT = 2;

// How long a video waits for a linked peer's proof before its budget is set.
// A handshake and the proof behind it take a few hundred milliseconds over
// Bluetooth; past this the peer is taken for bitchat, the safe direction.
const VIDEO_PROOF_WAIT_MS = 3000;

// How often to re-check whether the mic button would go live. Slow on purpose:
// this only changes when peers arrive or leave, and the answer drives an icon,
// not a decision.
const LIVE_AVAILABILITY_POLL_MS = 3000;

// The speaker claim for a stream's replay in the full-screen viewer. Apart from
// the row's own id, which the inline player answers to.
function viewerReplayKey(rowID: string): string {
  return `viewer:${rowID}`;
}

// The live-burst ceiling in seconds, for the HUD. Derived from the value the
// capture layer actually enforces, so the badge cannot claim a burst is still
// going out after the encoder has stopped feeding it.
const BURST_MAX_SECS = Math.floor(MAX_BURST_MS / 1000);

// Photo and video bubbles are all one width, so a run of them lines up down the
// thread instead of each bubble taking the width of whatever caption happens to
// sit under it. The height follows the photo's own shape, clamped: unclamped, a
// phone screenshot (about 0.45 wide-to-tall) would be a column half the screen
// high, and a panorama would be a letterbox slit. Beyond the clamp the photo is
// center-cropped to fit, which is what every messenger does, and tapping still
// opens the untouched original full screen.
const MEDIA_BUBBLE_WIDTH = 220;
const VIDEO_NOTE_SIZE = 200;
const MEDIA_MIN_ASPECT = 0.75; // portrait floor: 220 x 293
const MEDIA_MAX_ASPECT = 1.9; // landscape ceiling: 220 x 116
// Until the real dimensions are read, 4:3 keeps the row from jumping far.
const MEDIA_DEFAULT_ASPECT = 4 / 3;
// Every live video quality is 3:4, so a stream's recording is too.
const LIVE_VIDEO_ASPECT = 3 / 4;

function mediaHeightForAspect(aspect: number | null): number {
  const ratio = Math.min(
    MEDIA_MAX_ASPECT,
    Math.max(MEDIA_MIN_ASPECT, aspect ?? MEDIA_DEFAULT_ASPECT),
  );
  return Math.round(MEDIA_BUBBLE_WIDTH / ratio);
}

function systemRowIcon(
  key: string | undefined,
): "camera" | "alert-circle" | "watch" | "info" {
  if (
    key?.startsWith("chat.board.urgent") === true ||
    key === "chat.dm.signing_key_refused"
  ) {
    return "alert-circle";
  }
  if (key?.startsWith("chat.screenshot") === true) return "camera";
  // The icon the timer's own controls carry.
  if (key?.startsWith("chat.timer.") === true) return "watch";
  return "info";
}

// Drawn sizes for the compose row's three controls and the jump-to-latest pill.
// All four sit below the 44pt floor on purpose, because the compose bar has to
// stay slim and the pill has to stay out of the way of the messages under it;
// each one carries hitSlopFor() to make the target up. Named so the size and the
// slop cannot fall out of step, which is exactly how a 40pt button ends up with
// a 36pt button's padding.
const COMPOSE_ATTACH_SIZE = 36;
const COMPOSE_BUTTON_SIZE = 40;
const JUMP_BUTTON_SIZE = 36;
// A transfer card's X glyph and a voice note's play circle, both kept small so
// the card and the bubble stay compact. Their neighbors (the percentage, the
// waveform) sit further away than the slop reaches.
const TRANSFER_CLOSE_SIZE = 16;
const VOICE_PLAY_SIZE = 32;
// Header action circles. Same 32pt as the app header's pills, so a circular
// icon button is one size everywhere it appears in chrome.
const HEADER_ICON_SIZE = 32;
// A payment card's Claim pill, kept small inside the bubble; nothing else in
// the card is tappable, so its slop overlaps nothing.
const PAYMENT_CLAIM_HEIGHT = 28;

// Slash commands offered by the "/" quick-picker. Only the ones handleSend
// actually acts on appear here, so the list never advertises a command that does
// nothing. Both are IRC-style emotes: in a DM they target the peer, in a channel
// they take a trailing @name.
// Keys, not text: the component translates on render.
//
// `cmd` is NOT a key and is never translated: it is the token the parser
// matches, and the text these emotes transmit is recognized as an English
// substring by bitchat on receipt. Only the hint describing it is localized.
const SLASH_COMMANDS: {
  cmd: string;
  emoji: string;
  hintKey: TranslationKey;
}[] = [
  { cmd: "hug", emoji: "🫂", hintKey: "chat.cmd.hug_hint" },
  { cmd: "slap", emoji: "🐟", hintKey: "chat.cmd.slap_hint" },
];

// The partial command while typing "/..." at the very start of the draft, before
// any space ("/hu" -> "hu", "/hug foo" -> null, "not /hug" -> null). Null when
// the draft is not a command being composed. Mirrors activeMentionQuery for "@".
function activeSlashQuery(draft: string): string | null {
  const m = /^\/(\w*)$/.exec(draft);
  return m ? m[1]!.toLowerCase() : null;
}

// How far a screen reader's back and forward actions move through a voice
// note. The copy says the number ("Back 5 seconds"), so change both together.
const VOICE_SEEK_STEP_SECS = 5;

// Fixed bar heights for the voice-note waveform. A constant, not a literal in
// the render, so the playhead math below has one length to divide by.
const VOICE_WAVE_BARS = [6, 12, 8, 16, 10, 14, 8, 6, 12, 10, 8, 14];

// What to call the attachment inside a resend request. Its own map rather than
// the transfer labels, which are capitalized for a progress card; this is a
// word mid-sentence.
const RESEND_KIND_KEY: Record<ChatAttachment["type"], TranslationKey> = {
  image: "chat.media.kind_photo",
  video: "chat.media.kind_video",
  voice: "chat.media.kind_voice",
  document: "chat.media.kind_file",
};

interface VoiceNoteBubbleProps {
  uri: string;
  durationMs: number;
  isPlaying: boolean;
  isMine: boolean;
  onToggle: () => void;
  onFinished: () => void;
  onAskResend?: () => void;
  // Hands the thread this note's seek while it is mounted (null on unmount),
  // for the bubble's screen-reader actions: the waveform sits inside the
  // bubble's one accessible element, where nobody can tap along it.
  registerSeek: (seek: ((bySecs: number) => void) | null) => void;
}

// Inline video player for a received (or sent) video attachment, sized by its
// own shape as a photo is, so a portrait clip is not a strip in a landscape
// box. A finished live stream keeps the shape its live bubble had, so the row
// does not jump when the stream ends.
function VideoAttachment({
  uri,
  liveRecording = false,
  playing,
  onPlay,
  onStop,
  onAskResend,
}: {
  uri: string;
  liveRecording?: boolean;
  playing: boolean;
  onPlay: () => void;
  onStop: () => void;
  onAskResend?: () => void;
}): React.JSX.Element {
  const Colors = useThemeColors();
  const present = useAttachmentPresent(uri);
  const player = useVideoPlayer(uri, (p) => {
    // Don't autoplay: a thread can hold several videos and they would all
    // start at once when the list renders.
    p.loop = false;
  });
  // The thread can also hand it the speaker, which is how a screen reader
  // plays it: inside the bubble's one element on iOS, the native controls are
  // out of reach. The hook plays it on that change.
  useExclusivePlayback(player, playing, onPlay, onStop);
  const [aspect, setAspect] = useState<number | null>(() =>
    liveRecording ? LIVE_VIDEO_ASPECT : videoTrackAspect(player.videoTrack),
  );
  useEffect(() => {
    if (liveRecording) return;
    const sub = player.addListener("sourceLoad", ({ availableVideoTracks }) => {
      const next = videoTrackAspect(availableVideoTracks[0] ?? null);
      if (next !== null) setAspect(next);
    });
    return () => sub.remove();
  }, [player, liveRecording]);

  if (!present) {
    return <AttachmentUnavailable kind="video" onAskResend={onAskResend} />;
  }

  return (
    <VideoView
      style={[
        videoAttachmentStyles.video,
        {
          height: mediaHeightForAspect(aspect),
          backgroundColor: Colors.mediaBackdrop,
        },
      ]}
      player={player}
      contentFit="contain"
      fullscreenOptions={{ enable: true }}
      nativeControls
    />
  );
}

// Width over height of a decoded track, or null while it is unknown.
function videoTrackAspect(track: VideoTrack | null): number | null {
  if (track === null) return null;
  const { width, height } = track.size;
  return width > 0 && height > 0 ? width / height : null;
}

// A round video note: a silent loop in the thread, with sound on tap. Muted
// autoplay is what makes it read as a face rather than a file, and it stops for
// anyone who asked the OS for less motion, who gets a still frame and a tap.
// Sound is the thread's to give, one clip at a time as for voice notes, and a
// live voice burst turns it off as it pauses a voice note. `looping` is the
// thread's too: only the newest notes on screen move (video-note-playback.ts).
function VideoNoteAttachment({
  uri,
  withSound,
  looping,
  onToggleSound,
  onFinished,
  onAskResend,
}: {
  uri: string;
  withSound: boolean;
  looping: boolean;
  onToggleSound: () => void;
  onFinished: () => void;
  onAskResend?: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const present = useAttachmentPresent(uri);
  const reduceMotion = useReducedMotion();
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
    p.muted = true;
  });
  // Read off the file once it loads: a received note carries no duration.
  const [seconds, setSeconds] = useState<number | null>(() =>
    player.duration > 0 ? player.duration : null,
  );
  useEffect(() => {
    const sub = player.addListener("sourceLoad", ({ duration }) => {
      if (duration > 0) setSeconds(duration);
    });
    return () => sub.remove();
  }, [player]);

  // The player is a native handle whose properties are its API; there is no
  // setter method to call instead.
  /* eslint-disable react-hooks/immutability */
  useEffect(() => {
    player.muted = !withSound;
    // With sound a note plays once, from its first word, then goes back to
    // its silent loop, rather than repeating someone's words until tapped.
    player.loop = !withSound;
    if (withSound) player.replay();
  }, [player, withSound]);
  useEffect(() => {
    if (withSound) return;
    if (reduceMotion || !looping) player.pause();
    else player.play();
  }, [player, reduceMotion, withSound, looping]);
  const onFinishedRef = useRef(onFinished);
  const withSoundRef = useRef(withSound);
  useEffect(() => {
    onFinishedRef.current = onFinished;
    withSoundRef.current = withSound;
  });
  // Unmounted while heard (scrolled out of the list's window): let go of the
  // slot, or the remount would replay it aloud from the start.
  useEffect(
    () => () => {
      if (withSoundRef.current) onFinishedRef.current();
    },
    [],
  );
  useEffect(() => {
    if (!withSound) return;
    const sub = player.addListener("playToEnd", () => {
      // Back to the start, so the silent loop (or the still frame) picks up
      // from the first frame rather than the last.
      player.currentTime = 0;
      onFinishedRef.current();
    });
    return () => sub.remove();
  }, [player, withSound]);
  /* eslint-enable react-hooks/immutability */

  if (!present) {
    return <AttachmentUnavailable kind="video" onAskResend={onAskResend} />;
  }

  return (
    <Pressable
      onPress={onToggleSound}
      accessibilityRole="button"
      accessibilityLabel={T("chat.video_note.a11y")}
      accessibilityState={{ checked: withSound }}
    >
      <VideoView
        style={[
          videoAttachmentStyles.note,
          { backgroundColor: Colors.mediaBackdrop },
        ]}
        player={player}
        contentFit="cover"
        nativeControls={false}
      />
      {/* The live bubble's sound badge, so both say the same thing: silent
          until tapped. */}
      <View
        style={[
          videoAttachmentStyles.noteBadge,
          { backgroundColor: Colors.mediaScrim },
        ]}
        pointerEvents="none"
      >
        <Feather
          name={withSound ? "volume-2" : "volume-x"}
          size={12}
          color={Colors.onStatus}
        />
        {seconds !== null && (
          <Text
            style={[
              videoAttachmentStyles.noteBadgeText,
              { color: Colors.onStatus },
            ]}
          >
            {formatDuration(seconds)}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

// A video note off screen: the same circle with no player behind it, so the
// list's window can hold any number of notes while only those in view take a
// decoder. Still a button, so a screen reader can play it from here.
function VideoNotePlaceholder({
  onToggleSound,
}: {
  onToggleSound: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  return (
    <Pressable
      onPress={onToggleSound}
      accessibilityRole="button"
      accessibilityLabel={T("chat.video_note.a11y")}
      accessibilityState={{ checked: false }}
      style={[
        videoAttachmentStyles.note,
        { backgroundColor: Colors.mediaBackdrop },
      ]}
    />
  );
}

const videoAttachmentStyles = StyleSheet.create({
  video: {
    width: MEDIA_BUBBLE_WIDTH,
    borderRadius: Radius.md,
    marginBottom: Spacing.xs,
  },
  note: {
    width: VIDEO_NOTE_SIZE,
    height: VIDEO_NOTE_SIZE,
    borderRadius: Radius.full,
  },
  noteBadge: {
    position: "absolute",
    bottom: Spacing.md,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing["2xs"],
    borderRadius: Radius.full,
  },
  noteBadgeText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semibold,
    fontVariant: ["tabular-nums"],
  },
});

// Undo Send pill: shown just above the compose bar while a message is held in
// its brief send window. A thin line drains left-to-right over the window as a
// countdown; tapping Undo pulls the message back into the input.
function UndoSendPill({
  onUndo,
  Colors,
  durationMs,
}: {
  onUndo: () => void;
  Colors: ReturnType<typeof useThemeColors>;
  durationMs: number;
}): React.JSX.Element {
  const T = useT();
  const styles = useMemo(() => createUndoStyles(Colors), [Colors]);
  const progress = useSharedValue(1);
  useEffect(() => {
    progress.value = 1;
    progress.value = withTiming(0, {
      duration: durationMs,
      easing: Easing.linear,
      // Progress, not decoration: under reduce motion the system default
      // completes at once, which empties the only countdown for the whole hold.
      reduceMotion: ReduceMotion.Never,
    });
  }, [progress, durationMs]);
  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <View style={styles.pill}>
      <Feather name="clock" size={14} color={Colors.textSecondary} />
      <Text style={styles.label}>{T("chat.status.sending")}</Text>
      <Pressable
        onPress={onUndo}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={T("chat.status.undo_send")}
      >
        <Text style={styles.undo}>{T("chat.status.undo")}</Text>
      </Pressable>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
    </View>
  );
}

function createUndoStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    pill: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      marginHorizontal: Spacing.base,
      marginBottom: Spacing.sm,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      overflow: "hidden",
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: Colors.border,
    },
    label: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
    },
    undo: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.accent,
    },
    track: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 2,
    },
    fill: {
      height: 2,
      backgroundColor: Colors.accent,
    },
  });
}

// One video being shrunk, pass by pass: one that comes out over budget is
// followed by a second, labeled as such, whose bar starts again from 0% rather
// than reading as the first one's bar falling back.
function VideoPrepCard({
  prep,
  styles,
}: {
  prep: VideoPrep;
  styles: ReturnType<typeof createTransferStyles>;
}): React.JSX.Element {
  const Colors = useThemeColors();
  const T = useT();
  const pct = Math.round(prep.fraction * 100);
  return (
    <View style={styles.card}>
      <Feather name="film" size={18} color={Colors.textSecondary} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {prep.status !== "active"
              ? T("chat.video_prep.waiting")
              : prep.pass > 1
                ? T("chat.video_prep.retrying")
                : T("chat.video_prep.preparing")}
          </Text>
          <View style={styles.transferRight}>
            {prep.status === "active" && (
              <Text style={styles.pct}>{formatPercent(pct / 100)}</Text>
            )}
            <Pressable
              onPress={() => cancelVideoPreparation(prep.id)}
              style={({ pressed }) => pressed && styles.closePressed}
              hitSlop={hitSlopFor(TRANSFER_CLOSE_SIZE)}
              accessibilityRole="button"
              accessibilityLabel={T("chat.video_prep.cancel")}
            >
              <Feather name="x" size={16} color={Colors.textMuted} />
            </Pressable>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              { width: `${pct}%`, backgroundColor: Colors.accent },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

// Progress cards for the attachments currently moving through this thread.
// Files crawl over Bluetooth (~18 KiB/s), so one at the 1 MiB cap takes about a
// minute; showing live percent, speed and ETA is the difference between
// "working" and "frozen" from the user's side.
//
// A video still being shrunk shows here too, ahead of the transfers, since it
// is the step before one: its bubble appears only once it is ready to send.
function TransferProgressList({
  channel,
}: {
  channel: string;
}): React.JSX.Element | null {
  const Colors = useThemeColors();
  const T = useT();
  const styles = useMemo(() => createTransferStyles(Colors), [Colors]);
  // Subscribe to the whole map, then filter, so any advance() re-renders us.
  const transfers = useTransferStore((s) => s.transfers);
  const mine = Object.values(transfers)
    .filter((t) => t.channel === channel)
    .sort((a, b) => a.startedAtMs - b.startedAtMs);
  const preps = useVideoPrepStore((s) => s.preps);
  const preparing = Object.values(preps).filter((p) => p.channel === channel);

  if (mine.length === 0 && preparing.length === 0) return null;

  // Only the front of the queue gets a card. Attachments go out one at a time
  // over one paced radio queue, so everything behind the first is sitting at 0%
  // by definition: five voice notes fired off in a row produced five near
  // identical cards, four of them reporting nothing, shoving the thread and the
  // compose bar up the screen. One card for what is moving, one line for what
  // is waiting.
  const shown = mine.slice(0, TRANSFER_CARD_LIMIT);
  const queued = mine.length - shown.length;

  return (
    <View style={styles.wrap}>
      {preparing.map((p) => (
        <VideoPrepCard key={p.id} prep={p} styles={styles} />
      ))}
      {shown.map((t) => {
        const pct =
          t.totalBytes > 0
            ? Math.min(
                100,
                Math.round((t.transferredBytes / t.totalBytes) * 100),
              )
            : 0;
        const speed = transferSpeedBps(t);
        const eta = transferEtaSec(t);

        // `t` here is the Transfer, which shadows the module translator, so
        // this reads through the component's `T` instead.
        const verb =
          t.status === "done"
            ? t.direction === "send"
              ? T("chat.status.sent")
              : T("chat.status.received")
            : t.status === "failed"
              ? T("chat.status.failed")
              : t.status === "canceled"
                ? T("chat.status.canceled")
                : t.status === "stalled"
                  ? T("chat.status.waiting")
                  : t.direction === "send"
                    ? T("chat.status.sending_short")
                    : T("chat.status.receiving");

        const detail =
          t.status === "active"
            ? [
                T("chat.transfer.progress", {
                  done: formatBytes(t.transferredBytes),
                  total: formatBytes(t.totalBytes),
                }),
                speed > 0
                  ? T("chat.transfer.speed", { size: formatBytes(speed) })
                  : null,
                eta !== null && eta > 0
                  ? T("chat.transfer.left", { time: formatDuration(eta) })
                  : null,
              ]
                .filter(Boolean)
                .join(" · ")
            : t.status === "stalled"
              ? T("chat.thread.waiting_for", {
                  name: t.peerLabel || T("chat.thread.peer"),
                  percent: formatPercent(pct / 100),
                })
              : formatBytes(t.totalBytes);

        // A receive has no name until the file is whole, so its title is the
        // status and, in a DM, who it is from.
        const title =
          t.direction === "send"
            ? t.peerLabel
              ? T("chat.transfer.title_peer", {
                  status: verb,
                  name: t.name,
                  peer: t.peerLabel,
                })
              : T("chat.transfer.title", { status: verb, name: t.name })
            : t.peerLabel
              ? T("chat.transfer.title_from", {
                  status: verb,
                  peer: t.peerLabel,
                })
              : verb;

        return (
          <View key={t.id} style={styles.card}>
            <Feather
              name={
                t.status === "failed"
                  ? "alert-circle"
                  : t.status === "done"
                    ? "check-circle"
                    : t.status === "stalled"
                      ? "clock"
                      : t.direction === "send"
                        ? "arrow-up-circle"
                        : "arrow-down-circle"
              }
              size={18}
              color={
                t.status === "failed"
                  ? Colors.danger
                  : t.status === "stalled"
                    ? Colors.syncing
                    : Colors.textSecondary
              }
            />
            <View style={styles.body}>
              <View style={styles.topRow}>
                <Text style={styles.name} numberOfLines={1}>
                  {title}
                </Text>
                {t.status === "active" || t.status === "stalled" ? (
                  <View style={styles.transferRight}>
                    <Text style={styles.pct}>{formatPercent(pct / 100)}</Text>
                    {/* A receive cannot be stopped (the sender keeps sending),
                        so X only hides its card and the file still lands. Only
                        a stream's first fragment opens a card, so it stays
                        hidden. */}
                    <Pressable
                      onPress={() =>
                        t.direction === "send"
                          ? getMeshService()?.cancelTransfer(t.id)
                          : useTransferStore.getState().dismiss(t.id)
                      }
                      style={({ pressed }) => pressed && styles.closePressed}
                      hitSlop={hitSlopFor(TRANSFER_CLOSE_SIZE)}
                      accessibilityRole="button"
                      accessibilityLabel={
                        t.direction === "send"
                          ? T("chat.thread.cancel_transfer", { name: t.name })
                          : T("chat.thread.hide_transfer")
                      }
                      accessibilityHint={
                        t.direction === "send"
                          ? undefined
                          : T("chat.thread.hide_transfer_hint")
                      }
                    >
                      <Feather name="x" size={16} color={Colors.textMuted} />
                    </Pressable>
                  </View>
                ) : null}
              </View>
              <Text style={styles.detail} numberOfLines={1}>
                {detail}
              </Text>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${t.status === "active" || t.status === "stalled" ? pct : 100}%`,
                      backgroundColor:
                        t.status === "failed"
                          ? Colors.danger
                          : t.status === "stalled"
                            ? Colors.syncing
                            : Colors.accent,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        );
      })}
      {queued > 0 && (
        <Text style={styles.queued}>
          {tPlural("chat.thread.queued_more", queued)}
        </Text>
      )}
    </View>
  );
}

// Document subtitle in the WhatsApp style, e.g. "PDF · 2.3 MiB". Returns null
// when neither an extension nor a size is known.
function docSubtitle(attachment: ChatAttachment): string | null {
  const parts: string[] = [];
  const ext = fileExtension(attachment.name, attachment.mimeType);
  if (ext !== null) parts.push(ext);
  if (attachment.sizeBytes !== undefined && attachment.sizeBytes > 0) {
    parts.push(formatBytes(attachment.sizeBytes));
  }
  return parts.length > 0 ? parts.join(" · ") : null;
}

// Uppercase file-type tag from the filename extension, falling back to the MIME
// subtype (e.g. "report.pdf" or "application/pdf" -> "PDF").
function fileExtension(name?: string, mimeType?: string): string | null {
  if (name !== undefined) {
    const dot = name.lastIndexOf(".");
    if (dot > 0 && dot < name.length - 1) {
      return name
        .slice(dot + 1)
        .toUpperCase()
        .slice(0, 5);
    }
  }
  if (mimeType !== undefined) {
    const sub = mimeType.split("/")[1];
    if (sub) return sub.toUpperCase().slice(0, 5);
  }
  return null;
}

function createTransferStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    wrap: {
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing.xs,
      gap: Spacing.xs,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    queued: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      paddingHorizontal: Spacing.md,
    },
    body: { flex: 1, gap: 3 },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: Spacing.sm,
    },
    name: {
      flex: 1,
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    transferRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    pct: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.textSecondary,
      fontVariant: ["tabular-nums"],
    },
    detail: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontVariant: ["tabular-nums"],
    },
    track: {
      height: 3,
      borderRadius: Radius.xs,
      backgroundColor: Colors.border,
      overflow: "hidden",
      marginTop: Spacing["2xs"],
    },
    fill: { height: 3, borderRadius: Radius.xs },
    closePressed: { opacity: PRESSED_OPACITY },
  });
}

// Whether an attachment's bytes are still on this device.
//
// They go for ordinary reasons: the retention window, the received-media
// quota, or Clear. The message row survives each, and nothing on the
// wire brings the file back, since neither Airhop nor bitchat has a resend
// request. So the bubble says so and offers to ask the sender in words.
//
// Answered during render rather than in an effect: `exists` is a synchronous
// stat, and an effect would render one frame of a working bubble first. Only
// the bubbles on screen are mounted, and the answer is memoized per file.
function useAttachmentPresent(uri: string): boolean {
  return useMemo(() => attachmentPresent(uri), [uri]);
}

// The same question outside a render, for the actions that need an answer at
// the moment they are taken rather than at the moment a bubble was drawn.
function attachmentPresent(uri: string): boolean {
  try {
    return new FileSystem.File(uri).exists;
  } catch {
    // An unreadable path is a missing file to anyone looking at it.
    return false;
  }
}

// The one way the app says a file is no longer here. Shared by every kind, so a
// lost photo, voice note, video and document all read the same.
function AttachmentUnavailable({
  kind,
  onAskResend,
}: {
  kind: ChatAttachment["type"];
  onAskResend?: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const label =
    kind === "image"
      ? T("chat.media.gone_photo")
      : kind === "video"
        ? T("chat.media.gone_video")
        : kind === "voice"
          ? T("chat.media.gone_voice")
          : T("chat.media.gone_file");
  return (
    <View style={styles.attachGone}>
      <Feather name="clock" size={18} color={Colors.textMuted} />
      <View style={styles.attachGoneBody}>
        <Text style={styles.attachGoneTitle}>{label}</Text>
        <Text style={styles.attachGoneNote}>{T("chat.media.gone_note")}</Text>
      </View>
      {onAskResend && (
        <Pressable
          style={styles.attachGoneAction}
          onPress={onAskResend}
          hitSlop={HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel={T("chat.media.ask_resend")}
        >
          <Text style={styles.attachGoneActionText}>
            {T("chat.media.ask_resend")}
          </Text>
        </Pressable>
      )}
    </View>
  );
}

// A document row. Tapping opens the OS share/open sheet. The presence check is
// what keeps a missing file from opening an OS error sheet naming a path.
function DocumentAttachment({
  attachment,
  isMine,
  onOpen,
  onAskResend,
}: {
  attachment: ChatAttachment;
  isMine: boolean;
  onOpen: () => void;
  onAskResend?: () => void;
}): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const present = useAttachmentPresent(attachment.uri);
  const subtitle = docSubtitle(attachment);

  if (!present) {
    return <AttachmentUnavailable kind="document" onAskResend={onAskResend} />;
  }

  return (
    <Pressable
      // No fill of its own on the bubble, so it dims.
      style={({ pressed }) => [styles.attachDoc, pressed && styles.pressed]}
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={t("chat.media.open_document", {
        name: attachment.name ?? t("chat.media.document"),
      })}
    >
      <View style={styles.attachDocIcon}>
        <Feather name="file-text" size={20} color={Colors.textSecondary} />
      </View>
      <View style={styles.attachDocInfo}>
        <Text
          style={[
            styles.attachDocName,
            isMine ? styles.textOnMyBubble : styles.textOnTheirBubble,
          ]}
          numberOfLines={2}
        >
          {attachment.name ?? t("chat.attach.document")}
        </Text>
        {subtitle !== null && (
          <Text
            style={[
              styles.attachDocMeta,
              isMine ? styles.textOnMyBubble : styles.textOnTheirBubble,
            ]}
            numberOfLines={1}
          >
            {subtitle}
          </Text>
        )}
      </View>
      <Feather name="external-link" size={14} color={Colors.textMuted} />
    </Pressable>
  );
}

// The collapsed state of a received photo or video, before it is tapped open.
// Checks the file is still there rather than waiting to be tapped: "tap to
// load" on something that cannot load reads as a failed download.
function CollapsedMediaPlaceholder({
  uri,
  kind,
  onReveal,
  onAskResend,
}: {
  uri: string;
  kind: "image" | "video";
  onReveal: () => void;
  onAskResend?: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const present = useAttachmentPresent(uri);

  if (!present) {
    return <AttachmentUnavailable kind={kind} onAskResend={onAskResend} />;
  }
  if (kind === "video") {
    return (
      <Pressable
        style={styles.attachVideoPoster}
        onPress={onReveal}
        accessibilityRole="button"
        accessibilityLabel={T("chat.media.tap_load_video")}
      >
        <View style={styles.attachVideoPlayBadge}>
          <Feather name="play" size={20} color={Colors.textPrimary} />
        </View>
        <Text style={styles.attachImagePlaceholderText}>
          {T("chat.media.tap_load_video")}
        </Text>
      </Pressable>
    );
  }
  return (
    <Pressable
      style={styles.attachImagePlaceholder}
      onPress={onReveal}
      accessibilityRole="button"
      accessibilityLabel={T("chat.media.tap_load_photo")}
    >
      <Feather name="image" size={28} color={Colors.textMuted} />
      <Text style={styles.attachImagePlaceholderText}>
        {T("chat.media.tap_load_photo")}
      </Text>
    </Pressable>
  );
}

// A photo in a bubble, sized to its own shape.
//
// The dimensions are read off the file rather than carried in the attachment:
// a photo that arrived from a peer has no metadata beyond its bytes, so this is
// the one path that works for both what we sent and what we received.
function ImageAttachment({
  uri,
  onPress,
  onAskResend,
}: {
  uri: string;
  onPress: () => void;
  onAskResend?: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const [aspect, setAspect] = useState<number | null>(null);
  // The uri that failed to load, rather than a boolean. A new uri makes the
  // stored one stale on its own, so nothing has to reset state in the effect
  // body and trigger a second render on every image.
  const [failedUri, setFailedUri] = useState<string | null>(null);
  const gone = failedUri === uri;

  useEffect(() => {
    let alive = true;
    Image.getSize(
      uri,
      (w, h) => {
        if (alive && h > 0) setAspect(w / h);
      },
      () => {
        // The file is not readable. Overwhelmingly this means retention, the
        // received-media quota or Clear removed it, so every thread eventually
        // scrolls back into this state. Rendering the frame anyway would leave
        // a blank gray box with nothing to explain it, which reads as the app
        // being broken rather than as the photo having expired.
        if (alive) setFailedUri(uri);
      },
    );
    return () => {
      alive = false;
    };
  }, [uri]);

  if (gone) {
    return <AttachmentUnavailable kind="image" onAskResend={onAskResend} />;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="imagebutton"
      accessibilityLabel={T("chat.media.view_full")}
    >
      <Image
        source={{ uri }}
        style={[styles.attachImage, { height: mediaHeightForAspect(aspect) }]}
        resizeMode="cover"
      />
    </Pressable>
  );
}

function VoiceNoteBubble({
  uri,
  durationMs,
  isPlaying,
  isMine,
  onToggle,
  onFinished,
  onAskResend,
  registerSeek,
}: VoiceNoteBubbleProps): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const present = useAttachmentPresent(uri);
  const player = useAudioPlayer(uri);
  const status = useAudioPlayerStatus(player);

  const registerSeekRef = useRef(registerSeek);
  useEffect(() => {
    registerSeekRef.current = registerSeek;
  });
  useEffect(() => {
    const register = registerSeekRef.current;
    register((bySecs) => {
      if (player.duration <= 0) return;
      const to = Math.min(
        player.duration,
        Math.max(0, player.currentTime + bySecs),
      );
      void player.seekTo(to).catch(() => {});
    });
    return () => register(null);
  }, [player]);

  useEffect(() => {
    // A file that is gone cannot play; asking anyway just toggles the button.
    if (isPlaying && present) {
      player.play();
      return;
    }

    player.pause();
  }, [isPlaying, present, player]);

  useEffect(() => {
    if (status.didJustFinish && isPlaying) {
      player.pause();
      void player.seekTo(0).catch(() => {});
      onFinished();
    }
  }, [isPlaying, onFinished, player, status.didJustFinish]);

  // A row scrolled far enough to unmount takes its player, and the sound,
  // with it. Letting go of the slot then keeps the remount from starting the
  // note again from the top, and the screen reader from offering to pause
  // something silent. onFinished compares and clears, so this never takes a
  // newer claim.
  const releaseRef = useRef({ isPlaying, onFinished });
  useEffect(() => {
    releaseRef.current = { isPlaying, onFinished };
  });
  useEffect(
    () => () => {
      if (releaseRef.current.isPlaying) releaseRef.current.onFinished();
    },
    [],
  );

  // How long the clip runs. The sender's own figure is authoritative when it is
  // there, but a voice note from bitchat has none: bitchat's file packet has no
  // duration field. The player knows the real answer once the file is loaded,
  // which covers every source.
  const totalSecs =
    durationMs > 0
      ? Math.round(durationMs / 1000)
      : Math.round(status.duration);
  // Paused partway through still counts as "in the middle of this clip", so the
  // readout and the fill both stay where the audio actually is. Only a clip
  // sitting at its start reads as the whole duration, the way every messenger
  // does it.
  const partWayIn = status.currentTime > 0 && status.currentTime < totalSecs;
  const shownSecs =
    isPlaying || partWayIn ? Math.floor(status.currentTime) : totalSecs;
  // How far through, for the waveform fill. Guarded against a duration of 0,
  // which is what an unloaded or unreadable file reports.
  const progress =
    status.duration > 0 ? Math.min(1, status.currentTime / status.duration) : 0;

  // Tap anywhere on the bars to jump there, the gesture people expect from a
  // voice note. Deliberately a tap and not a
  // drag: these bubbles live inside a scrolling list, and a scrubber that
  // swallows vertical movement would make the thread feel stuck. The row is
  // held left to right, as the trimmer's strip is, because `locationX` is
  // measured from the physical left on both platforms; the bars take no
  // touches, or a tap landing on one would report its position inside that
  // 3pt bar.
  const [waveWidth, setWaveWidth] = useState(0);
  function handleSeek(e: GestureResponderEvent): void {
    if (waveWidth <= 0 || status.duration <= 0) return;
    const fraction = Math.min(
      1,
      Math.max(0, e.nativeEvent.locationX / waveWidth),
    );
    void player.seekTo(fraction * status.duration).catch(() => {});
  }

  // The play button sits on a neutral surface circle (same pattern as every
  // other icon-in-a-circle in this app), so its icon is always readable
  // regardless of theme. The waveform bars and duration text sit directly
  // on the bubble itself, so those still need to track isMine like the
  // message text next to them does.
  const barColor = isMine ? styles.barOnMyBubble : styles.barOnTheirBubble;
  const textColor = isMine ? styles.textOnMyBubble : styles.textOnTheirBubble;

  if (!present) {
    return <AttachmentUnavailable kind="voice" onAskResend={onAskResend} />;
  }

  return (
    <View style={styles.attachVoice}>
      <Pressable
        style={styles.attachVoicePlay}
        onPress={onToggle}
        hitSlop={hitSlopFor(VOICE_PLAY_SIZE)}
        accessibilityRole="button"
        accessibilityLabel={
          isPlaying ? T("chat.media.pause_voice") : T("chat.media.play_voice")
        }
      >
        <Feather
          name={isPlaying ? "pause" : "play"}
          size={16}
          color={Colors.textPrimary}
        />
      </Pressable>
      {/* Decorative bars, not a real waveform: the file is never analyzed.
          They carry position only. */}
      <Pressable
        style={styles.attachVoiceWave}
        onPress={handleSeek}
        onLayout={(e) => setWaveWidth(e.nativeEvent.layout.width)}
      >
        {VOICE_WAVE_BARS.map((h, i) => {
          const played = i / VOICE_WAVE_BARS.length < progress;
          return (
            <View
              key={i}
              pointerEvents="none"
              style={[
                styles.attachVoiceBar,
                barColor,
                { height: h, opacity: played ? 1 : 0.4 },
              ]}
            />
          );
        })}
      </Pressable>
      <Text style={[styles.attachVoiceDuration, textColor]}>
        {formatDuration(shownSecs)}
      </Text>
    </View>
  );
}

// The live voice meter: the last WAVE_BARS loudness readings, oldest first, so
// the newest sample enters at the end and the shape scrolls left as somebody
// speaks.
//
// One reading arrives roughly fifteen times a second from whichever pipeline is
// running, which is fast enough to read as speech and far too fast to put
// through React. The whole history therefore lives in one shared value and the
// bars animate on the UI thread, the same reason the slide-to-cancel travel
// does: a thread of hundreds of bubbles must not re-render for a meter.
const WAVE_BARS = 12;

// The floor. A bar never disappears, so an idle meter reads as a quiet line
// rather than a gap where a control should be.
const WAVE_MIN_HEIGHT = 3;

// The ceilings, one per row. The sending bar is its own strip and can afford
// the taller meter the static bars use. The incoming banner is a single thin
// line above the composer, so its meter is sized to sit inside that without
// pushing the row taller when somebody shouts.
const WAVE_MAX_HEIGHT = 16;
const WAVE_INCOMING_MAX_HEIGHT = 11;

// Speech RMS lands around 0.05 to 0.25 of full scale, so a bar drawn straight
// from it would barely leave the floor. The square root opens up the quiet end
// where speech actually lives, and the gain puts an ordinary talking voice near
// the top of the track without pinning it there.
const WAVE_GAIN = 1.8;

// Long enough to smooth the step between samples, short enough that the meter
// still lands on the syllable that caused it.
const WAVE_SETTLE_MS = 90;

function WaveBar({
  levels,
  index,
  maxHeight,
  color,
}: {
  levels: SharedValue<number[]>;
  index: number;
  maxHeight: number;
  color: string;
}): React.ReactElement {
  const style = useAnimatedStyle(() => {
    const raw = levels.value[index] ?? 0;
    const shaped = Math.min(1, Math.sqrt(raw) * WAVE_GAIN);
    return {
      height: withTiming(
        WAVE_MIN_HEIGHT + (maxHeight - WAVE_MIN_HEIGHT) * shaped,
        { duration: WAVE_SETTLE_MS },
      ),
    };
  });
  return (
    <Animated.View
      style={[
        { width: 3, borderRadius: Radius.xs, backgroundColor: color },
        style,
      ]}
    />
  );
}

// Carries no text, but every height is a measurement of the voice being sent
// or heard. Hidden from screen readers, which are told who is talking in words
// by the row this sits in.
function VoiceWave({
  levels,
  maxHeight,
  color,
  style,
}: {
  levels: SharedValue<number[]>;
  maxHeight: number;
  color: string;
  style: StyleProp<ViewStyle>;
}): React.ReactElement {
  return (
    <View
      style={style}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {Array.from({ length: WAVE_BARS }, (_, i) => (
        <WaveBar
          key={i}
          levels={levels}
          index={i}
          maxHeight={maxHeight}
          color={color}
        />
      ))}
    </View>
  );
}

// A DM quote may spend at most half the message, so a reply always has room
// to say something.
const DM_QUOTE_MAX_BYTES = Math.floor(PRIVATE_MESSAGE_MAX_CONTENT_BYTES / 2);

// What a quote of this row reads as: its one-line preview, a photo or a voice
// note by its label. It crosses the wire, so it leaves without isolates.
function quotePreviewText(row: ChatMessage): string {
  return stripIsolates(messagePreviewText(row));
}

// Reactions go on somebody's words. Not on a row Airhop wrote, a live stream
// still in progress, or a payment, where a stray tap would read as an answer
// to money.
function canReactTo(row: ChatMessage): boolean {
  return (
    row.isSystem !== true &&
    row.systemKey === undefined &&
    row.liveVideo === undefined &&
    // Peers never got it, so a reaction would point at nothing.
    row.status !== "failed" &&
    !mayContainToken(row.text)
  );
}

export default function MessageThread({
  channel,
  localNickname,
  localPeerID,
  onBack,
  targetMessageId,
  targetMessageTrigger,
  onNavigateToChannel,
  backUnreadCount = 0,
}: Props): React.JSX.Element {
  const T = useT();
  const TP = useTPlural();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  // The photo viewer is a Modal, outside the thread's own safe area.
  const insets = useSafeAreaInsets();
  // How far the compose bar has to lift to clear the on-screen keyboard.
  const keyboardInset = useKeyboardInset();
  const { messages, addMessage, addChannel } = useChatStore();
  // Subscribe to the stable peer map and derive the reachable list locally.
  const peers = usePeerStore((s) => s.peers);
  const [peerClock, setPeerClock] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setPeerClock(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, []);
  const onlinePeers = useMemo(() => {
    return [...peers.values()].filter((peer) => isPresent(peer, peerClock));
  }, [peerClock, peers]);
  // People: a relay node carries the room but is nobody in it.
  const peerCount = onlinePeers.filter(isPerson).length;
  // A DM with a relay node in range, opened from an old thread or a pasted
  // peer ID. Read live rather than kept on the contact: the flag lives only as
  // long as the node's announces, and out of range nothing here can send to it
  // anyway.
  const dmWithRelay = usePeerStore(
    (s) =>
      channel.startsWith("dm:") &&
      s.peers.get(channel.slice("dm:".length))?.isRelay === true,
  );

  // Geohash channels live over Nostr, keyed by the user's location cell. The
  // location prompt itself happens once at mesh startup (alongside the Bluetooth
  // permissions); here we just re-resolve the cell when the channel opens, in
  // case the user has moved. No-op without permission.
  const isGeo = isGeoChannel(channel);
  // Media is offered only where it can deliver: the Bluetooth mesh channel and
  // mesh DMs, where a photo or voice note for a peer out of range goes through
  // a Blossom server. Off in location/teleported cells (Nostr-scoped) and
  // private channels/groups, whose posts carry no file (a group's voice note
  // is the mic's, below). Matches bitchat.
  // Never toward a relay node, which opens nothing it is sent: every
  // attachment (ecash, location and live video included) and voice go with it.
  const mediaAllowed = canSendMedia(channel) && !dmWithRelay;
  // Non-null exactly when media is off here. The attach and mic buttons stay on
  // screen but grayed, and say this when tapped: a control that vanishes leaves
  // people wondering whether the app is broken or they are in the wrong place.
  const mediaBlocked = dmWithRelay
    ? t("chat.thread.relay_no_media")
    : mediaBlockedReason(channel);
  function explainMediaBlocked(): void {
    if (mediaBlocked !== null)
      showAlert(t("chat.thread.not_available"), mediaBlocked);
  }
  // Teleported cells are keyed `geohash:<gh>`; the header shows them as `#<gh>`,
  // matching bitchat's location-channel badge, not the raw internal key.
  const isManualGeo = isManualGeoChannel(channel);
  const channelLabel = isManualGeo ? `#${manualGeohashOf(channel)}` : channel;
  // Private group channels (`group:<id>`): messages are ChaCha20-Poly1305
  // sealed under the group's epoch key and broadcast as 0x25, not plaintext.
  const isGroup = channel.startsWith("group:");
  const groupName = useGroupStore((s) => s.nameForChannel(channel));
  const invitePending = useGroupStore(
    (s) =>
      isGroup && s.invites.some((i) => groupChannel(i.groupID) === channel),
  );
  // Neither held nor offered: the creator removed us, and the thread stays as
  // a record with nothing to send under.
  const groupRemoved = useGroupStore(
    (s) =>
      isGroup &&
      !invitePending &&
      !s.groups.some((g) => groupChannel(g.groupID) === channel),
  );
  // Nothing can be typed into a group until it is joined, or after a removal.
  const composerHidden = invitePending || groupRemoved;
  // The creator withdrew the invite while it was open: its chat is gone, so
  // there is nothing left here to show.
  const inviteWithdrawn = useChatStore(
    (s) =>
      isGroup &&
      !s.channels.includes(channel) &&
      !invitePending &&
      useGroupStore.getState().get(channel.slice("group:".length)) ===
        undefined,
  );
  useEffect(() => {
    if (inviteWithdrawn) onBack();
  }, [inviteWithdrawn, onBack]);
  // A private channel is exactly one that holds an encryption key: the same test
  // the info sheet makes as `isPrivate`, so the header and the sheet you reach
  // by tapping it cannot disagree about the room. One predicate, two uses.
  //
  // It also decides who is worth inviting. The public mesh channel and the
  // location channels are already on everyone's list, so a link to one hands
  // over nothing they do not have; a teleported cell is keyed `geohash:<gh>`,
  // which the invite format cannot carry at all.
  const isPrivate = useChatStore((s) => s.channelKeys[channel] !== undefined);
  useEffect(() => {
    if (!isGeo) return;
    let canceled = false;
    void (async () => {
      if (!canceled && (await hasLocationPermission())) {
        getMeshService()?.refreshGeoChannels();
      }
    })();
    return () => {
      canceled = true;
    };
  }, [isGeo, channel]);

  // Live participant list for a geohash channel, from Nostr presence + recent
  // posts in the cell. Polled since it updates off a network subscription, not a
  // store. Drives the member count and the @-mention candidates.
  const [geoMembers, setGeoMembers] = useState<GeoParticipant[]>([]);
  useEffect(() => {
    // Only polled for geo channels; geoMembers is never read otherwise, so a
    // stale value on a non-geo channel is harmless and needs no reset.
    if (!isGeo) return;
    function sample(): void {
      const list = getMeshService()?.getGeoParticipants(channel) ?? [];
      setGeoMembers((prev) =>
        prev.length === list.length &&
        prev.every((p, i) => p.pubkey === list[i]?.pubkey)
          ? prev
          : list,
      );
    }
    sample();
    const timer = setInterval(sample, 5000);
    return () => clearInterval(timer);
  }, [isGeo, channel]);

  // Membership means something different per room: a geohash channel counts
  // people active in its cell, a private channel counts proven key-holders, and
  // `#bluetooth` counts nearby peers, since radio range is what that room is.
  // Must stay in step with the roster in channel-info-sheet.
  const privateMemberCount = useChannelMembersStore(
    (s) => (s.byChannel[channel] ?? []).length,
  );
  // A roster counts you, a presence count does not. A group's roster already
  // lists you, and a private channel's members are its key-holders plus you,
  // as the info sheet shows them. "Nearby" and "active" are others only, the
  // same number the chat-list row shows, relay nodes left out of both.
  const memberCount = isGroup
    ? (getMeshService()?.groupMemberCount(channel.slice("group:".length)) ?? 0)
    : isGeo
      ? geoMembers.length
      : isPrivate
        ? privateMemberCount + 1
        : peerCount;

  // Reverse-geocoded name for a location channel's cell, shown in the header
  // subtitle as "~Old Town". Present once the cell has a geohash
  // (teleported always; named only with location on) and geocoding succeeds.
  const channelGeohash = isGeo
    ? (manualGeohashOf(channel) ??
      getMeshService()?.getChannelGeohash(channel) ??
      null)
    : null;
  const geoPlaceName = usePlaceNamesStore((s) =>
    channelGeohash !== null ? s.names[placeNameKey(channelGeohash)] : undefined,
  );

  // Unseen board notices for this room, driving a dot on the header's notices
  // icon. A non-geo public channel (#bluetooth) uses the mesh board (""); a geo
  // channel uses its own cell. Opening the sheet clears both, since it shows the
  // "Here" and "Mesh" tabs together.
  const noticeGeohash = channelGeohash ?? "";
  const unseenNotices = useActivityStore((s) =>
    s.entries.reduce(
      (n, e) =>
        e.kind === "notice" && (e.geohash ?? "") === noticeGeohash && !e.seen
          ? n + 1
          : n,
      0,
    ),
  );
  function openNotices(): void {
    setShowNotices(true);
    useActivityStore.getState().markNoticesSeen(noticeGeohash);
    if (noticeGeohash !== "") useActivityStore.getState().markNoticesSeen("");
  }
  // The lookup is refused while the internet is off or Tor is claimed
  // (network-gate), so a thread opened then asks again once the gate opens.
  const geocodeAllowed = useSettingsStore(
    (s) => s.internetEnabled && !s.torEnabled,
  );
  const torActive = useMeshStateStore((s) => s.torActive);
  useEffect(() => {
    if (channelGeohash !== null) {
      usePlaceNamesStore.getState().resolve(channelGeohash);
    }
  }, [channelGeohash, geocodeAllowed, torActive]);

  const bridgeActive = useMeshStateStore((s) => s.bridgeActive);
  const bridgePeopleAcross = useMeshStateStore((s) => s.bridgePeopleAcross);
  const nostrConnected = useMeshStateStore((s) => s.nostrConnected);
  // A location channel is a Nostr cell, so with no relay up it reaches only the
  // people in Bluetooth range. A teleported cell is a place nobody nearby is in
  // and never goes out over Bluetooth, so it reaches nobody at all. Both are
  // worth saying before the user types, not after a message goes quiet.
  //
  // A DM with a location-channel pseudonym is the third case: that
  // conversation has no Bluetooth half to fall back on (their per-cell key is
  // the only address we hold), so with no relay it reaches nobody while the
  // thread looks perfectly ordinary.
  const needsInternet =
    (isGeo || channel.startsWith("dm:nostr_")) && !nostrConnected;

  // Without location a named location channel has no cell, so it runs over
  // Bluetooth only and reaches nobody beyond it. A teleported cell carries its
  // geohash in its key and never needs a position, so it is never limited this
  // way. Read from the store, which the resume refreshes, so the banner goes
  // the moment a grant made in Settings lands.
  const locationGranted = useMeshStateStore((s) => s.locationGranted);
  const showLocationOff = isGeo && !isManualGeo && !locationGranted;

  // Header subtitle for a channel (not a group/DM): what kind of room this is,
  // then its place name and/or live count.
  const channelSubtitleParts: string[] = [];
  // Kind first, and only the encrypted kind is named. A private channel must
  // never fall through to the "Public channel" default when nobody is nearby: it
  // would claim the opposite of the truth while sitting next to its own invite
  // button, and of everything on this line that is the one thing that must not
  // mislead, since it is a claim about who can read the room. Public stays
  // unmarked because it is the default the rest of the app already assumes, and
  // leading with the kind means a narrow screen ellipsizes the live count
  // rather than the label that carries the privacy.
  if (isPrivate) {
    channelSubtitleParts.push(T("chat.thread.private_channel"));
  }
  if (isGeo && geoPlaceName !== undefined) {
    channelSubtitleParts.push(`~${geoPlaceName}`);
  }
  if (isPrivate) {
    channelSubtitleParts.push(TP("chat.presence.members", memberCount));
  } else if (!isGeo || channelGeohash !== null) {
    // A location cell that has not resolved yet reports nothing, so the
    // fallback below still names it a location channel.
    channelSubtitleParts.push(
      memberCount === 0
        ? T(isGeo ? "chat.presence.active_none" : "chat.presence.nearby_none")
        : TP(
            isGeo ? "chat.presence.active" : "chat.presence.nearby",
            memberCount,
          ),
    );
  }
  // On the public mesh channel, show that it is bridged (and how many are
  // reachable across the bridge) so people in the thread know their messages
  // are reaching beyond Bluetooth, not just the Mesh-tab banner.
  if (channel === BRIDGE_CHANNEL && bridgeActive) {
    channelSubtitleParts.push(
      bridgePeopleAcross > 0
        ? tPlural("chat.thread.across_bridge", bridgePeopleAcross)
        : t("chat.thread.bridged"),
    );
  }
  // Nothing live to report: name the kind rather than guess. A location channel
  // whose cell has not resolved yet is still a location channel, not the plain
  // public room a single fallback would call it.
  const channelSubtitle =
    channelSubtitleParts.length > 0
      ? channelSubtitleParts.join("  ·  ")
      : isGeo
        ? T("chat.thread.location_channel")
        : T("chat.thread.public_channel");

  const audioRecorder = useAudioRecorder(VOICE_RECORDING);
  const recorderState = useAudioRecorderState(audioRecorder);
  const dmPeerID = channel.startsWith("dm:") ? channel.slice(3) : null;
  const isDMPeerOnline =
    dmPeerID !== null && onlinePeers.some((p) => p.peerID === dmPeerID);
  // Whether this DM can still be delivered when the peer is not nearby: either
  // they are a Nostr-only correspondent, or we hold their durable Nostr pubkey
  // (from a v2 QR card or a past mesh session), and a relay is live.
  // Drives honest banner copy: an offline peer we can still reach over the
  // internet must not be shown the same "we'll deliver when they're nearby"
  // line as an unreachable one, nor the reverse.
  const dmContactNostr = useContactsStore((s) =>
    dmPeerID !== null ? s.contacts[dmPeerID]?.nostrPubkeyHex : undefined,
  );
  const dmInternetReachable =
    dmPeerID !== null &&
    dmReachesOverInternet(dmPeerID, dmContactNostr, nostrConnected);
  // A contact we hold NO keys for: added from a bare peer ID (typed, pasted, or
  // an airhop://peer link) and never met.
  //
  // A peer ID is SHA-256 of their Noise key, so it identifies them and encrypts
  // nothing. With no Noise key there is no session and no courier envelope
  // (both are sealed TO that key), and with no Nostr pubkey there is no
  // gift-wrap either, so nothing can carry a message until we are physically
  // near them or they hand us a card.
  //
  // Worth its own line because the composer's ordinary "we'll deliver when a
  // route appears" is, for this one case, a promise that waiting cannot keep:
  // it queues hopefully for a week and then fails. See the notice below.
  const dmContactNoise = useContactsStore((s) =>
    dmPeerID !== null ? s.contacts[dmPeerID]?.noisePubKeyHex : undefined,
  );
  // Whose remote media loads on sight, as bitchat-ios decides it: a verified
  // contact's, and a group's.
  const remoteMediaTrusted = useContactsStore(
    (s) => isGroup || (dmPeerID !== null && isVerified(s.contacts[dmPeerID])),
  );
  // Heard their announce this session, so the registry holds their keys even if
  // no contact record does.
  const dmPeerHasKeys = usePeerStore((s) =>
    dmPeerID !== null
      ? (s.peers.get(dmPeerID)?.noisePubKeyHex ?? "").length > 0
      : false,
  );
  const dmKeyless =
    dmPeerID !== null &&
    !dmPeerID.startsWith("nostr_") &&
    !dmPeerHasKeys &&
    (dmContactNoise ?? "").length === 0 &&
    (dmContactNostr ?? "").length === 0;

  // A conversation with someone met in a location channel, after we have moved
  // out of the cell it happened in.
  //
  // We can still write to them (the per-cell key is derived from the cell, not
  // from where we are standing), but our inbox for that cell is no longer
  // subscribed, so nothing they send comes back. A thread that half works, with
  // nothing on screen to say which half, reads as the app being broken.
  //
  // Both halves are store-derived, so this is plain render-time state rather
  // than a poll: the cell a conversation belongs to is persisted beside the
  // conversation, and the cells we are listening in are republished whenever
  // the mesh re-resolves them.
  //
  // `liveGeoCells === null` means we cannot tell (no position fix, or the mesh
  // is stopped) and must read exactly like "fine": telling someone a
  // conversation has been left behind because a location fix has not landed
  // would be the same kind of lie as saying nothing at all.
  const geoDmPubkey =
    dmPeerID !== null && dmPeerID.startsWith("nostr_")
      ? dmPeerID.slice("nostr_".length)
      : null;
  const geoDmCell = useChatStore((s) =>
    geoDmPubkey !== null ? s.geoDmCells[geoDmPubkey] : undefined,
  );
  const liveGeoCells = useMeshStateStore((s) => s.liveGeoCells);
  const leftGeoCell =
    geoDmCell !== undefined &&
    liveGeoCells !== null &&
    !liveGeoCells.includes(geoDmCell);
  // The thread remounts per conversation, so the text is kept outside it.
  const [draft, setDraft] = useState(() => loadDraft(channel));
  useEffect(() => {
    saveDraft(channel, draft);
  }, [channel, draft]);
  // Focused when something else drafts into the composer, so the text is not
  // left behind a closed keyboard.
  const composerRef = useRef<TextInputInstance>(null);
  // Where the caret is, so a mention can be picked mid-draft: "range" while
  // text is selected, null for the end of the draft. Tracked only while the
  // draft holds an "@", so other typing does not render the thread twice a key.
  const [caret, setCaret] = useState<number | "range" | null>(null);
  // The message the next send answers. Kept with its channel so a target from
  // another conversation can never leak into this one.
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  const replyTarget =
    replyTo !== null && replyTo.channel === channel ? replyTo : null;

  // @-mention suggestions. Who can be tagged depends on the thread: a group's
  // roster, a location cell's active participants, or a channel's nearby peers.
  // A DM has only one other person, so mentions there add nothing. Nearby peers
  // and participants already exclude blocked people; a roster does not. Relay
  // nodes are left out: nobody reads a mention of one.
  const mentionCandidates = useMemo<{ id: string; nickname: string }[]>(() => {
    if (channel.startsWith("dm:")) return [];
    if (channel.startsWith("group:")) {
      const members =
        useGroupStore.getState().get(channel.slice("group:".length))?.members ??
        [];
      const blocked = useBlockedStore.getState();
      return members
        .filter((m) => !blocked.isBlocked(peerIDFromFingerprint(m.fingerprint)))
        .map((m) => ({ id: m.fingerprint, nickname: m.nickname }));
    }
    if (isGeo) {
      return geoMembers.map((m) => ({ id: m.pubkey, nickname: m.nickname }));
    }
    return [...peers.values()].filter(isPerson).map((p) => ({
      id: p.peerID,
      nickname: p.nickname || peerIDToUsername(p.peerID),
    }));
  }, [isGeo, channel, geoMembers, peers]);

  // The candidates matching what the user is typing after "@", minus yourself.
  const mentionCaret =
    typeof caret === "number" ? Math.min(caret, draft.length) : draft.length;
  const mentionQuery =
    caret === "range" ? null : activeMentionQuery(draft, mentionCaret);
  const mentionMatches = useMemo(() => {
    if (mentionQuery === null) return [];
    // Matching, de-duplication and the self-check all run on the normalized
    // key. A group roster and a geohash participant list carry nicknames that
    // never passed through the announce decoder, so they can still arrive in
    // either Unicode encoding; comparing raw strings showed one person twice.
    const q = nicknameKey(mentionQuery);
    const self = nicknameKey(localNickname);
    const seen = new Set<string>();
    const out: { id: string; nickname: string }[] = [];
    for (const c of mentionCandidates) {
      const nick = normalizeNickname(c.nickname);
      const key = nicknameKey(nick);
      if (nick.length === 0 || key === self) continue;
      if (!key.includes(q)) continue;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ id: c.id, nickname: nick });
      if (out.length >= 6) break;
    }
    return out;
  }, [mentionQuery, mentionCandidates, localNickname]);

  // Slash commands matching what is typed after "/". Independent of mentions, so
  // it also shows in DMs (where there is no one to @-mention but you can still
  // /hug the peer). The two pickers never show at once: one needs "@...", the
  // other a leading "/...".
  const slashQuery = activeSlashQuery(draft);
  const slashMatches = useMemo(
    () =>
      slashQuery === null
        ? []
        : SLASH_COMMANDS.filter((c) => c.cmd.startsWith(slashQuery)),
    [slashQuery],
  );

  const [isPTTActive, setIsPTTActive] = useState(false);
  // Whether this hold is streaming live or recording a note to send on
  // release. Decided per press, not per app: see handleTalkStart.
  const [isTalkingLive, setIsTalkingLive] = useState(false);
  // Display names of whoever is talking right now, newest floor first. Drives
  // the receiving pill and the ring on the mic button.
  const [liveTalkers, setLiveTalkers] = useState<string[]>([]);
  const liveTalker = liveTalkers[0] ?? null;
  // Whether anyone held the floor at the last report, so the view follows the
  // start of a burst rather than every packet in it.
  const liveTalkingRef = useRef(false);
  // Which press of the mic button we are on, and whether that press went live.
  // Refs rather than state because the gesture handlers are async and read
  // these after awaits, where a render-old closure would lie to them.
  const holdSeqRef = useRef(0);
  const liveHoldRef = useRef(false);
  // How a press ended, for the window where it ended before the microphone had
  // finished opening.
  //
  // Nothing else knows. Opening the mic takes long enough for a whole hold to
  // come and go inside it, and until it resolves the press that started it is
  // the only thing holding the burst. The release handlers cannot close a
  // burst that does not exist yet, and calling into the service mid-open would
  // leave a live microphone behind whatever they did. So they record the verdict
  // and the start applies it. Keyed by press, so a second press landing in the
  // same window cannot inherit the first one's ending. It is never cleared:
  // press numbers only ever go up, so a stale verdict matches nothing.
  const holdOutcomeRef = useRef<{ hold: number; canceled: boolean } | null>(
    null,
  );
  // The voice meter's history, and the plain array behind it.
  //
  // The ref is the one that gets shifted; the shared value is handed a copy, so
  // the UI thread always reads a settled array rather than one being mutated
  // underneath it. See WaveBar.
  const waveLevels = useSharedValue<number[]>(
    new Array<number>(WAVE_BARS).fill(0),
  );
  const waveHistory = useRef<number[]>(new Array<number>(WAVE_BARS).fill(0));
  const pushWaveLevel = useCallback(
    (level: number): void => {
      waveHistory.current.shift();
      waveHistory.current.push(level);
      waveLevels.value = [...waveHistory.current];
    },
    [waveLevels],
  );
  // Flatten it. The meter is shared by the sending bar and the receiving
  // banner, and whichever appears next must not open showing the tail of the
  // last thing that was said.
  const resetWave = useCallback((): void => {
    waveHistory.current.fill(0);
    waveLevels.value = [...waveHistory.current];
  }, [waveLevels]);
  // How far the finger has slid back from the mic, 0 to CANCEL_SLIDE_DISTANCE.
  // A shared value, not state: it moves every frame of the drag and must not
  // re-render a thread of hundreds of bubbles.
  const cancelSlide = useSharedValue(0);
  // Whether letting go now cancels. Decided on the UI thread beside the travel
  // it derives from; the React copy is for the hint's text, glyph and color and
  // flips at most twice per hold.
  const cancelArmedShared = useSharedValue(false);
  // Whether THIS hold can be locked, and whether it already was.
  //
  // Read from the gesture worklet, so both are shared values rather than the
  // refs the rest of the hold uses. Locking is offered only once the press has
  // settled on the recording path: a live burst is a floor, and leaving one open
  // with no finger on the button would broadcast the room a microphone nobody
  // is holding.
  const lockAvailableShared = useSharedValue(false);
  const lockedShared = useSharedValue(false);
  const [cancelArmed, setCancelArmed] = useState(false);
  // Whether the recording was started by tap ("Voice note" in the attach sheet,
  // or the accessibility toggle) rather than by holding the mic.
  //
  // Decides what the recording bar offers. On a hold, a finger is on the mic and
  // nothing in the bar is reachable: lifting to reach a button IS the release,
  // which sends. Started by tap there is no held finger, so the bar's own
  // controls are the way out.
  const [handsFreeRecording, setHandsFreeRecording] = useState(false);
  const liveVoiceEnabled = useSettingsStore((s) => s.liveVoiceEnabled);
  // Whether a note recording is open right now, for the unmount cleanup. That
  // cleanup is created once, so it cannot read `isRecording` from a render.
  const recordingRef = useRef(false);
  const isRecording = recorderState.isRecording;
  recordingRef.current = isRecording;
  const [recordingSecs, setRecordingSecs] = useState(0);
  const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Seconds elapsed, counted beside the state rather than from it. The tick
  // needs to compare against the ceiling in the same pass that increments, and
  // a state updater is the wrong place to decide anything.
  const elapsedRef = useRef(0);
  // When the recorder opened, for the note's length. The tick above counts
  // whole seconds, which puts every note under one second at zero.
  const recordStartedAtRef = useRef(0);
  // The recording ceiling, which applies to both paths for different reasons.
  // Derived from the elapsed count the HUD already shows rather than a second
  // timer, so the two can never disagree.
  //
  // Live: the capture layer already stops adding frames past MAX_BURST_MS, so
  // this is the UI catching up with a burst that has already ended, while the
  // button is still held.
  // Note: nothing else stops it. At 16 kbps a recording would cross the
  // 512 KiB voice cap at about 260 s, and `rejectIfTooLarge` deliberately
  // skips voice, so an over-long note would be refused by the transport at
  // send with the audio already gone.
  const atRecordingLimit = recordingSecs >= BURST_MAX_SECS;
  const burstEnded = isTalkingLive && atRecordingLimit;
  // VoiceOver's half of the live voice rows, which TalkBack hears through
  // their alert role and live region: who started talking and when it ended,
  // and on this side, running out. Silent while this side holds the mic, when
  // the row is hidden too, so VoiceOver speaks nothing into a recording; the
  // incoming audio is held back for the same reason. Going live is said by
  // haptics alone, since speech then would be sent as part of the burst. The
  // limit may speak: capture has already stopped by then.
  const liveTalkerRowHidden = isPTTActive || isRecording || isTalkingLive;
  useAnnounce(
    liveTalkerRowHidden
      ? null
      : liveTalker === null
        ? T("chat.voice.live_stopped")
        : liveTalkers.length > 1
          ? TP("chat.voice.live_speaking_count", liveTalkers.length)
          : T("chat.voice.live_speaking", { name: liveTalker }),
    { trigger: liveTalker },
  );
  useAnnounce(burstEnded ? T("chat.voice.limit_reached") : null);
  // Read from inside the level listener, which is subscribed once and would
  // otherwise keep driving the meter after the burst it belongs to has ended.
  const atLimitRef = useRef(false);
  atLimitRef.current = atRecordingLimit;
  // Which voice note is playing, by message id. One at a time: starting a
  // second pauses the first, since two clips over one speaker is noise.
  const [playingMessageId, setPlayingMessageId] = useState<string | null>(null);
  // Lets go of the speaker only while `id` still holds it, since a release can
  // land after another player has claimed.
  const releasePlaying = useCallback((id: string): void => {
    setPlayingMessageId((current) => (current === id ? null : current));
  }, []);
  // Video notes on screen, oldest first, which decide who holds a player
  // (video-note-playback.ts).
  const [visibleNoteIds, setVisibleNoteIds] = useState<readonly string[]>([]);
  // Stable across renders, as FlatList requires of both.
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ListViewToken[] }): void => {
      const ids = videoNoteIds(
        viewableItems.map((token) => token.item as ChatMessage),
      );
      setVisibleNoteIds((prev) =>
        prev.length === ids.length && prev.every((id, i) => id === ids[i])
          ? prev
          : ids,
      );
    },
  ).current;
  // A note only flung past never gets a player.
  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 10,
    minimumViewTime: 150,
  }).current;
  // Each mounted voice note's seek, by message id, so the bubble's
  // screen-reader actions can move through a note the way a tap on its bars
  // does.
  const voiceSeekers = useRef(new Map<string, (bySecs: number) => void>());
  // A live stream's sound is the same speaker: a note given sound silences the
  // stream, and a stream unmuted stops the note. Whatever the user starts (a
  // note, a video, the trimmer's preview, a stream's sound) also silences a
  // live voice burst; the burst still shows as talking and still arrives as a
  // voice note.
  const liveVideoReceiver = getMeshService()?.liveVideoReceiver ?? null;
  useEffect(() => {
    if (playingMessageId === null) return;
    liveVideoReceiver?.setAudible(null);
    getMeshService()?.silenceLiveVoice();
  }, [liveVideoReceiver, playingMessageId]);
  useEffect(() => {
    if (liveVideoReceiver === null) return;
    // On a stream gaining sound only, not on a repeat of the same report: a
    // burst that starts while the stream plays is the user's to hear.
    let audible = liveVideoReceiver.audible;
    return liveVideoReceiver.subscribe(() => {
      const now = liveVideoReceiver.audible;
      if (now !== null) setPlayingMessageId(null);
      if (now !== null && now !== audible) getMeshService()?.silenceLiveVoice();
      audible = now;
    });
  }, [liveVideoReceiver]);
  // An open microphone would pick up whatever the speaker is playing, so every
  // press that opens one quiets any note or stream with sound first.
  function silencePlayback(): void {
    setPlayingMessageId(null);
    getMeshService()?.liveVideoReceiver?.setAudible(null);
  }
  const [revealedAttachments, setRevealedAttachments] = useState<Set<string>>(
    new Set(),
  );
  // URI of the photo currently shown in the full-screen viewer, or null.
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  // A row's file goes with the row (a trim, an expiry), and the viewer can
  // outlive its row, so Save and Share would find nothing. Held while shown.
  useEffect(() => {
    if (fullscreenImage === null) return;
    return holdAttachmentFile(fullscreenImage);
  }, [fullscreenImage]);
  const autoDownloadMedia = useSettingsStore((s) => s.autoDownloadMedia);
  const bridgeEnabled = useSettingsStore((s) => s.bridgeEnabled);
  const undoSendSeconds = useSettingsStore((s) => s.undoSendSeconds);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showSendLocation, setShowSendLocation] = useState(false);
  const [showSendEcash, setShowSendEcash] = useState(false);
  // Raw string of the token currently being claimed, so its button can show
  // progress and a double tap cannot start two swaps for the same proofs.
  const [claimingToken, setClaimingToken] = useState<string | null>(null);
  // Tokens already taken into the wallet, so their cards read "Claimed".
  const claimedTokens = useWalletStore((s) => s.claimedTokens);
  // The sender's side of the same: a send the wallet has settled as redeemed.
  const walletHistory = useWalletStore((s) => s.history);
  // A V4 token names its keyset by a short id, and the v2 form cannot be
  // decoded without the full id to map it back to. Memoized on `mints` because
  // the list is rebuilt each call and every message render reads it.
  const mints = useWalletStore((s) => s.mints);
  const keysetRefs = useMemo(() => keysetRefsOf(mints), [mints]);
  const [showChannelInfo, setShowChannelInfo] = useState(false);
  const [showDMInfo, setShowDMInfo] = useState(false);
  const [pickingTimer, setPickingTimer] = useState(false);
  // Channel-message sender profile sheet: tap a message's avatar/name to
  // see who they are and message them, same as tapping a peer on the Mesh
  // tab. Not used in a DM thread (only one other participant there,
  // already reachable via the header).
  const [senderInfoTarget, setSenderInfoTarget] = useState<{
    peerID: string;
    nickname: string;
  } | null>(null);
  // Copy affordance for the sender profile sheet's Nostr key, same tap-to-copy
  // behavior as the contact-info sheet.
  const { copied: senderKeyCopied, copy: copySenderKey } = useCopy();
  function handleCopySenderKey(peerID: string): void {
    copySenderKey(peerID.slice(NOSTR_ID_PREFIX.length));
  }
  // Notices (bulletin board) sheet for this channel.
  const [showNotices, setShowNotices] = useState(false);
  // A picked attachment held for review before sending, so the user can add a
  // caption (WhatsApp-style) instead of it firing off the instant it is chosen.
  const [pendingAttachment, setPendingAttachment] =
    useState<PendingAttachment | null>(null);
  // What the caption sheet draws. It slides out after the attachment is
  // cleared, so it keeps the last one rather than collapsing to the document
  // placeholder mid-slide.
  const [sheetAttachment, setSheetAttachment] =
    useState<PendingAttachment | null>(null);
  if (pendingAttachment !== null && pendingAttachment !== sheetAttachment) {
    setSheetAttachment(pendingAttachment);
  }
  // A video the caption sheet can trim: one this build can cut, with room for
  // more than the shortest part a trim allows.
  const trimmable =
    sheetAttachment?.type === "video" &&
    canTranscodeVideo() &&
    (sheetAttachment.durationMs ?? 0) > MIN_TRIM_MS;
  const [captionDraft, setCaptionDraft] = useState("");
  // Brief hint above the compose bar on why a send has not arrived; see
  // showStatus.
  const [dmStatus, setDmStatus] = useState<
    | "queued"
    | "no-reach"
    | "gateway"
    | "no-group-key"
    | "group-queued"
    | "media-far"
    | "media-securing"
    | "media-unsupported"
    | "media-tor"
    | null
  >(null);
  // Brief confirmation pill. Separate from dmStatus: that strip explains why a
  // message has not arrived and belongs above the compose bar; this confirms
  // something the user just did and has to show up wherever they did it,
  // including over the full-screen photo viewer.
  //
  // The glyph travels with the line. The pill defaults to a tick, which would
  // put "Not saved" and "Can't open file" under a checkmark.
  const [toast, setToast] = useState<{
    message: string;
    icon: FeatherIconName;
  } | null>(null);
  const dmStatusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listRef = useRef<FlatList<ChatMessage>>(null);
  // Long-press action sheet target.
  const [actionSheet, setActionSheet] = useState<ChatMessage | null>(null);
  // Id of the message whose delivery-info sheet is open (null when closed).
  // Kept as an id, not a snapshot, so the sheet updates live as delivered/read
  // receipts arrive while it is on screen.
  const [infoMessageId, setInfoMessageId] = useState<string | null>(null);
  // Undo Send: a just-sent message is held briefly before it actually
  // transmits, so it can be recalled. The ref holds the live pending record
  // (and its timer) for commit/flush; the state drives the Undo pill.
  const pendingSendRef = useRef<{
    msg: ChatMessage;
    timer: ReturnType<typeof setTimeout>;
  } | null>(null);
  const [heldMessage, setHeldMessage] = useState<ChatMessage | null>(null);
  // "Nearby only": keep the next public #bluetooth message off the internet
  // bridge (radio-only), even while bridging is on. Reset after each send.
  const [nearbyOnly, setNearbyOnly] = useState(false);
  const [forwardSource, setForwardSource] = useState<ChatMessage | null>(null);
  // Selection mode: the ids picked for a bulk forward, entered from the
  // long-press menu. Empty set means not selecting, so there is one source of
  // truth rather than a flag that can disagree with the set.
  const [pickedIds, setPickedIds] = useState<Set<string>>(new Set());
  const [showBulkForward, setShowBulkForward] = useState(false);
  // Set right after scrolling to a search result, cleared after a brief flash.
  // Purely a transient UI cue: nothing about it is persisted.
  const [highlightedMessageId, setHighlightedMessageId] = useState<
    string | null
  >(null);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The message a scroll is headed for, with the retries left once the list
  // has to render its way there: a search result, a pin or a quoted message.
  const scrollTargetRef = useRef<{ id: string; retries: number } | null>(null);
  const prevScrollTrigger = useRef(targetMessageTrigger ?? 0);

  useEffect(() => {
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      if (dmStatusTimerRef.current) clearTimeout(dmStatusTimerRef.current);

      void audioRecorder.stop().catch(() => {});
    };
  }, [audioRecorder]);

  // A blocked sender's earlier messages leave the room with them, and come back
  // if they are unblocked.
  const blockedPeerIDs = useBlockedStore((s) => s.blockedPeerIDs);
  const blockedAliases = useBlockedStore((s) => s.blockedAliases);
  // Disappearing messages leave the screen when they expire, whenever the
  // sweep gets to them. Checked on the peer clock, in a private chat always,
  // since its messages carry their own timers, and elsewhere only while the
  // default is on, so a room with it off never recomputes for the clock.
  const messageRetentionDays = useSettingsStore((s) => s.messageRetentionDays);
  const retentionWindowMs = messageRetentionWindowMs(messageRetentionDays);
  const expiryClock =
    retentionWindowMs > 0 || channel.startsWith("dm:") ? peerClock : 0;
  const awaitingReceipt = useAwaitingReceipt();
  // Every row the thread may show, reaction rows included.
  const threadMsgs = useMemo(() => {
    const all = withoutExpired(
      messages[channel] ?? [],
      expiryClock,
      retentionWindowMs,
      awaitingReceipt,
    );
    if (blockedPeerIDs.length === 0) return all;
    return all.filter(
      (m) =>
        m.isMine ||
        (!blockedPeerIDs.includes(m.senderID) &&
          blockedAliases[m.senderID] === undefined),
    );
  }, [
    messages,
    channel,
    blockedPeerIDs,
    blockedAliases,
    expiryClock,
    retentionWindowMs,
    awaitingReceipt,
  ]);
  // Reactions draw as chips under the message they name, never as rows of
  // their own, so the list is the thread less every reaction.
  const reactionSummary = useMemo(
    () => threadReactions(threadMsgs),
    [threadMsgs],
  );
  const msgs = useMemo(
    () =>
      reactionSummary.hiddenMessageIDs.size === 0
        ? threadMsgs
        : threadMsgs.filter((m) => !reactionSummary.hiddenMessageIDs.has(m.id)),
    [threadMsgs, reactionSummary],
  );
  // The message each reply quotes, where the thread still holds it. A quote
  // whose original has aged out or was never here is drawn but not tappable,
  // so a tap never lands on nothing.
  const quotedTargets = useMemo(() => {
    const targets = new Map<string, string>();
    msgs.forEach((m, index) => {
      if (m.systemKey !== undefined) return;
      const parsed = parseReply(m.text);
      if (parsed === null) return;
      const target = findQuotedMessage(
        msgs,
        index,
        parsed,
        quotePreviewText,
        quotedSenderName,
      );
      if (target !== null) targets.set(m.id, target.id);
    });
    return targets;
  }, [msgs]);
  // A token under an uncached keyset reads from its metadata until the fetch
  // updates `mints` and it decodes in full.
  useEffect(() => {
    for (const m of msgs) {
      if (mayContainToken(m.text)) void fetchKeysetsForTokenText(m.text);
    }
  }, [msgs]);
  const isDM = channel.startsWith("dm:");
  // A DM with a durable mesh identity rather than a per-cell geohash
  // pseudonym. Gates the attach options that need a Noise session to exist.
  const isMeshDM = isDM && dmPeerID !== null && !isNostrId(dmPeerID);
  // A location pseudonym's chat follows the default, as a room does.
  const dmTimerDays = useDmTimerDays(isMeshDM ? channel : null);
  // Read at render, which the attach menu does each time it opens. Only a
  // peer that has proven it reads pins is offered one.
  const acceptsLocationPin =
    isMeshDM && getMeshService()?.peerAcceptsLocationPin(dmPeerID) === true;
  // Start the Noise handshake while the thread is being read, so the first
  // message or file goes out on a session that is already up, and an Airhop
  // peer is known as one before a video is shrunk for it. Again when they come
  // into range, since without a link there is nothing to start it over.
  const dmPeerDirect = usePeerStore(
    (s) => dmPeerID !== null && s.peers.get(dmPeerID)?.isDirect === true,
  );
  useEffect(() => {
    if (isMeshDM && dmPeerID !== null) {
      getMeshService()?.prepareDmSession(dmPeerID);
    }
  }, [isMeshDM, dmPeerID, dmPeerDirect]);

  // How long this conversation has been going out with nothing coming back.
  //
  // Stated, never scored: the messages are unconfirmed, not failed, and a peer
  // who returns weeks later really does receive them. It is also the only
  // visible trace of someone who wiped and came back as a new identity, which
  // is unlinkable on purpose, so this says what is true of the transport and
  // guesses nothing about the person. See utils/delivery-silence.
  //
  // Recomputed on the peer clock so it appears without needing the thread
  // reopened; the value changes once a week at most, so the cost is a compare.
  const unconfirmedFrom = useMemo(
    () => (isDM ? unconfirmedSince(threadMsgs, peerClock) : null),
    [isDM, threadMsgs, peerClock],
  );

  // The live selection, narrowed to messages actually in this thread. Derived
  // rather than reset on navigation: this component is reused across
  // conversations, so picks from the previous chat would otherwise keep the
  // selection bar up over messages that are no longer on screen. An empty set
  // means not selecting, so there is no separate flag to disagree with it.
  const selectedIds = useMemo(
    () => new Set(msgs.filter((m) => pickedIds.has(m.id)).map((m) => m.id)),
    [msgs, pickedIds],
  );
  const selecting = selectedIds.size > 0;
  // Back ends a selection before it leaves the thread, as the header's arrow
  // does. Added after the shell's handler, so it is asked first.
  useEffect(() => {
    if (!selecting) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => {
      setPickedIds(new Set());
      setShowBulkForward(false);
      return true;
    });
    return () => sub.remove();
  }, [selecting]);
  // One attachment anywhere in the selection blocks every room that refuses
  // media. Blocking the whole target rather than dropping the odd message is
  // the point: a partial forward is worse than none, because the recipient gets
  // a conversation with a hole in it and nobody is told.
  const selectedCarriesMedia = useMemo(
    () => msgs.some((m) => selectedIds.has(m.id) && m.attachment !== undefined),
    [msgs, selectedIds],
  );
  // Same rule for length: a DM target that cannot hold one of the picked
  // messages whole is grayed rather than taking a trimmed or partial forward.
  // Measured without the quote header, which a forward leaves behind.
  const selectedTexts = useMemo(
    () =>
      msgs
        .filter((m) => selectedIds.has(m.id) && m.attachment === undefined)
        .map((m) => messageBody(m)),
    [msgs, selectedIds],
  );
  // And for ecash, captions included: one token anywhere refuses the forward.
  const selectedCarriesEcash = useMemo(
    () =>
      carriesEcash(
        msgs.filter((m) => selectedIds.has(m.id)).map((m) => m.text),
      ),
    [msgs, selectedIds],
  );

  // Read receipts for this DM. Best-effort, and a no-op for channels (there is
  // no per-recipient receipt for a broadcast).
  //
  // Gated on the app actually being in the foreground. The thread stays mounted
  // when you switch away, so without this a message arriving while the app is in
  // your pocket would be reported back as "read", telling the other person you
  // saw something you have not seen. A read receipt is a claim about a human,
  // not about a process, and it is the one piece of presence people notice being
  // wrong. Re-runs when we come back, so opening the app does send the receipts
  // that were correctly withheld.
  const [appActive, setAppActive] = useState(
    () => AppState.currentState === "active",
  );
  // Read by the listener below, which is subscribed once.
  const playingVideoRef = useRef(false);
  playingVideoRef.current = msgs.some(
    (m) => m.id === playingMessageId && m.attachment?.type === "video",
  );
  useEffect(() => {
    const sub = AppState.addEventListener("change", (next) => {
      setAppActive(next === "active");
      // The OS pauses video players in the background, a call included, so a
      // video given sound gives up the speaker rather than come back paused
      // with its sound badge still on. Not on "inactive": a glance at Control
      // Center must not stop it.
      if (next === "background" && playingVideoRef.current) {
        setPlayingMessageId(null);
      }
    });
    return () => sub.remove();
  }, []);
  // Nobody reads behind the app lock, so receipts and live audio wait for it.
  const lockOpen = useAppLockStore(selectLockOpen);
  const present = appActive && lockOpen;
  useEffect(() => {
    if (isDM && present) {
      const peerID = channel.slice(3);
      getMeshService()?.sendReadReceipts(peerID);
      // Opening the thread also acknowledges any ring waiting in it.
      getMeshService()?.acknowledgeRingsIn(channel, peerID);
    }
  }, [isDM, channel, threadMsgs, present]);

  // Where the reader is in the thread. Refs, not state: these are read inside
  // scroll handlers on every frame and must never themselves cause a render.
  const atBottomRef = useRef(true);
  // True until the reader takes hold of the list, by dragging it or by being
  // sent to a specific message. Until then we are still placing them at the
  // newest message (or the first unread, below), and every layout measurement
  // the list reports is another chance to do that: opening a thread is not one
  // event, it is one per batch FlatList renders. Treating those as the reader's
  // own position would scroll a reopened thread down two or three times over.
  const landingRef = useRef(true);
  // The oldest unread message in a DM or group opened with several waiting,
  // where the landing places the reader instead of the end. Read once, at
  // mount, before opening the thread clears the count. A public room lands at
  // the end: a busy one would open deep in old talk. Cleared by a send, which
  // is the request to be at the end.
  const unreadLandingRef = useRef<string | null | undefined>(undefined);
  if (unreadLandingRef.current === undefined) {
    const unread = useChatStore.getState().unreadCounts[channel] ?? 0;
    const index = isDM || isGroup ? firstUnreadIndex(msgs, unread) : null;
    unreadLandingRef.current = index === null ? null : msgs[index].id;
  }
  // Message count the list has already been scrolled for, seeded with what is
  // on screen at mount so the first measurement counts as landing, not as new
  // content. This is what separates "a message arrived" from "the list is still
  // measuring itself".
  const msgCountRef = useRef(msgs.length);
  // How far the last scroll event put us from the end. The settle pass below
  // reads it to tell an arrival from a near miss, so it is the evidence that
  // the landing worked rather than an assumption that it did.
  const distanceFromBottomRef = useRef<number | null>(null);
  // Pending confirmation that the landing arrived, armed by each content-size
  // change and therefore only reached once the list holds still.
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Set when the reader sends into the thread they are looking at, and consumed
  // by the content-size change their message causes. See followOwnMessage.
  const ownSendRef = useRef(false);
  // The one piece of it the UI needs, so the jump-to-latest pill can appear.
  const [showJumpToLatest, setShowJumpToLatest] = useState(false);
  // The newest message when the reader last left the end, so the pill can say
  // how many have arrived while they were reading back. An ID, not a count: a
  // full thread trims one row for each that arrives, so its length stays put.
  // Null while they are at the end, where nothing is waiting by definition.
  const [awayAfterID, setAwayAfterID] = useState<string | null>(null);

  function handleListScroll(e: NativeSyntheticEvent<NativeScrollEvent>): void {
    const { contentOffset, contentSize, layoutMeasurement } = e.nativeEvent;
    const distanceFromBottom =
      contentSize.height - (contentOffset.y + layoutMeasurement.height);
    distanceFromBottomRef.current = distanceFromBottom;
    // A tolerance rather than an exact match: momentum, a keyboard resize or a
    // half-pixel layout rounding all leave you a few points short of the true
    // end, and none of them mean the reader has scrolled away.
    const atBottom = distanceFromBottom <= AT_BOTTOM_TOLERANCE;
    atBottomRef.current = atBottom;
    // While still landing, a scroll event is our own placement caught mid-way
    // through the list settling, not the reader moving. Offering to jump to
    // the latest message at that point flashes a pill they never earned.
    if (landingRef.current) return;
    setShowJumpToLatest((shown) => (shown === !atBottom ? shown : !atBottom));
    // Mark where they left, once, and forget it the moment they are back. Only
    // the first step away counts: re-marking on every scroll event while they
    // read would keep resetting the tally to zero.
    setAwayAfterID((at) => {
      if (atBottom) return null;
      return at ?? msgs[msgs.length - 1]?.id ?? "";
    });
  }

  // How many messages have arrived since the reader left the end: everything
  // after the marker, or the whole list once the marker has been trimmed out.
  const awayIndex =
    awayAfterID === null ? -1 : msgs.findIndex((m) => m.id === awayAfterID);
  const newWhileAway =
    awayAfterID === null
      ? 0
      : awayIndex === -1
        ? msgs.length
        : msgs.length - 1 - awayIndex;

  // Take the reader to their own message.
  //
  // The one case that overrides "leave someone who scrolled up where they are",
  // because they asked for it by sending: the message went to the end of the
  // thread, and leaving them in history with it off screen reads as a send that
  // did not work. Only for sends into the thread on screen; forwarding into
  // another conversation must not move this one.
  function followOwnMessage(): void {
    ownSendRef.current = true;
    // We are deliberately putting them at the end, so that is the truth from
    // here. Without it, a photo settling its real height a moment later would
    // read the stale "scrolled away" position and decline to follow it down.
    atBottomRef.current = true;
    setShowJumpToLatest(false);
    setAwayAfterID(null);
  }

  // Confirm the landing once the list stops resizing under it, then give the
  // list back to the reader.
  //
  // Re-armed by every content-size change, so it fires once, after the last
  // batch, rather than part way down a thread still rendering itself. The landing
  // has to end here: the jump-to-latest pill is suppressed for its whole duration,
  // and a landing that ends only on a drag leaves a thread resting short of the
  // end with nothing to escape with. From here the ordinary at-bottom rule takes
  // over, which re-pins on layout shifts just the same, so nothing that relied on
  // landing loses it.
  function scheduleLandingSettle(): void {
    if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      settleTimerRef.current = null;
      // The reader took hold while we were waiting. Their position is theirs.
      if (!landingRef.current) return;
      const unreadIndex = landOnFirstUnread();
      if (unreadIndex !== -1) {
        landingRef.current = false;
        // Everything from the first unread down is news, so the pill counts
        // it, and shows now rather than on the reader's first scroll.
        if (!atBottomRef.current) {
          setAwayAfterID(msgs[unreadIndex - 1]?.id ?? "");
          setShowJumpToLatest(true);
        }
        return;
      }
      const settle = resolveLandingSettle({
        distanceFromBottom: distanceFromBottomRef.current,
        tolerance: LANDED_TOLERANCE,
      });
      if (settle === "correct") {
        listRef.current?.scrollToEnd({ animated: false });
      }
      landingRef.current = false;
    }, LANDING_SETTLE_MS);
  }

  useEffect(
    () => () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    },
    [],
  );

  // Put the first unread message at the top of the screen, returning its
  // index, or -1 when there is no such landing and the end is the place.
  function landOnFirstUnread(): number {
    const id = unreadLandingRef.current;
    if (id == null) return -1;
    const index = msgs.findIndex((m) => m.id === id);
    if (index === -1) {
      unreadLandingRef.current = null;
      return -1;
    }
    listRef.current?.scrollToIndex({ index, viewPosition: 0, animated: false });
    return index;
  }

  // Take the reader to the end and treat them as being there from now on.
  //
  // Three callers, and they are the whole of the rule: the jump-to-latest pill
  // (they asked), keying up (see handleTalkStart), and someone else taking the
  // floor (see the PTT activity listener). Only refs and setters, so its
  // identity is stable and the listener below subscribes once.
  const jumpToLatest = useCallback((): void => {
    atBottomRef.current = true;
    setShowJumpToLatest(false);
    setAwayAfterID(null);
    listRef.current?.scrollToEnd({ animated: true });
  }, []);

  // Open a second bottom sheet once the first has finished sliding out. One
  // pending handoff at a time, and canceled when the thread goes away: two of
  // these racing would open the wrong sheet, or open one over a thread the user
  // has already left. The action sheet's own close is what this is waiting on,
  // so the delay tracks that animation.
  const handoffTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (handoffTimer.current) clearTimeout(handoffTimer.current);
    },
    [],
  );
  function scheduleSheetHandoff(open: () => void): void {
    if (handoffTimer.current) clearTimeout(handoffTimer.current);
    handoffTimer.current = setTimeout(() => {
      handoffTimer.current = null;
      open();
    }, SHEET_HANDOFF_MS);
  }

  // Opening the keyboard shortens the list without changing its content, so no
  // content-size event fires and the newest messages end up hidden behind the
  // compose bar. Follow the keyboard down to the latest message: you almost
  // always start typing in reply to what you were just reading.
  //
  // Keyed on the keyboard alone. Adding the message count would re-run this for
  // every message that arrives while the keyboard is open, racing the animated
  // scroll against the instant one onContentSizeChange already does for new
  // content, and two scrollers fighting over the same list read as a stutter.
  //
  // Only for a reader already at the bottom, which is the case this exists for:
  // the list got shorter under them and took the newest messages with it. Someone
  // reading further up tapped the composer on purpose and expects to keep looking
  // at what they were looking at.
  useEffect(() => {
    if (keyboardInset <= 0 || !atBottomRef.current) return;
    const id = setTimeout(
      () => listRef.current?.scrollToEnd({ animated: true }),
      50,
    );
    return () => clearTimeout(id);
  }, [keyboardInset]);

  // Scroll to a message and briefly flash it. Shared by search-result jumps
  // and the pinned-messages sheet so both behave identically.
  const scrollToMessage = useCallback(
    (id: string) => {
      const index = msgs.findIndex((m) => m.id === id);
      if (index === -1) return;
      // Being sent to a message ends the landing: the reader is looking at a
      // specific point in the thread now, so nothing may pull them off it.
      landingRef.current = false;
      scrollTargetRef.current = { id, retries: 3 };
      listRef.current?.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.3,
      });
      setHighlightedMessageId(id);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(
        () => setHighlightedMessageId(null),
        1500,
      );
    },
    [msgs],
  );

  // Scroll to a message opened from a search result. Guarded by the same
  // fire-once-per-increment counter as StartNewSheet's `trigger`, so remounts and
  // re-renders don't re-fire it, but re-tapping the same search result does.
  useEffect(() => {
    if (
      targetMessageTrigger === undefined ||
      targetMessageTrigger <= prevScrollTrigger.current ||
      !targetMessageId
    ) {
      return;
    }
    prevScrollTrigger.current = targetMessageTrigger;
    scrollToMessage(targetMessageId);
  }, [targetMessageTrigger, targetMessageId, scrollToMessage]);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
    };
  }, []);

  // Claim an ecash token found inside a received message.
  //
  // This goes through the wallet service rather than writing proofs straight
  // into the store, which is the difference between "the card said 500 sats so
  // we added 500 sats" and actually checking. The service verifies the mint's
  // DLEQ signature offline and refuses a forgery outright, swaps at the mint
  // when there is internet (the only thing that proves the token has not
  // already been spent elsewhere), and otherwise stores it as unconfirmed so
  // the balance stays honest about what it does and does not know.
  async function claimToken(embedded: ChatToken): Promise<void> {
    if (claimingToken !== null) return;
    setClaimingToken(embedded.raw);
    try {
      const result = await receiveTrustingMint(embedded.raw, {
        counterparty: dmPeerID ?? channel,
      });
      // Declined adding the mint: nothing was taken, the card stays.
      if (result === null) return;
      // Our own unsettled send, posted back to us: Activity reclaims it.
      if (result.outcome === "own-pending") {
        showAlert(
          t("wallet.receive.own_payment"),
          t("wallet.receive.own_payment_body"),
        );
        return;
      }
      if (result.outcome === "duplicate") {
        showAlert(
          t("chat.ecash.already_claimed"),
          t("chat.ecash.already_claimed_body"),
        );
        return;
      }
      if (result.outcome === "claiming") {
        showAlert(
          t("wallet.receive.claiming"),
          t("wallet.receive.claiming_body"),
        );
        return;
      }
      // Only a mint-confirmed claim buzzes; one stored offline is not settled.
      if (result.outcome === "swapped") succeeded();
      showAlert(
        `+${formatUnitAmount(result.amount, result.unit)}`,
        result.outcome === "swapped"
          ? t("wallet.receive.redeemed_at", { mint: hostOf(result.mintUrl) })
          : t("wallet.receive.pending_unconfirmed", {
              mint: hostOf(result.mintUrl),
            }),
      );
    } catch (err) {
      reportWalletError(err);
    } finally {
      setClaimingToken(null);
    }
  }

  // Show a brief status hint, then auto-clear after 4 seconds.
  function showStatus(
    kind:
      | "queued"
      | "no-reach"
      | "gateway"
      | "no-group-key"
      | "group-queued"
      | "media-far"
      | "media-securing"
      | "media-unsupported"
      | "media-tor",
  ): void {
    if (dmStatusTimerRef.current) clearTimeout(dmStatusTimerRef.current);
    setDmStatus(kind);
    dmStatusTimerRef.current = setTimeout(() => {
      setDmStatus(null);
    }, 4000);
  }

  // ---- Composer length budget ----
  //
  // A DM rides a TLV with a one-byte length field, so its budget is 255 UTF-8
  // bytes and belongs to the wire. A public room's is the spam filter's 1200
  // characters, past which bitchat, and Airhop, hide the message. Groups and
  // private channels are sealed to members and keep the 2000-character
  // composer. The budget is per-conversation, not global.
  //
  // Enforced while typing rather than on send. A send-time refusal is the wrong
  // shape for a hard protocol limit: the text is already written, and the only
  // thing left to say is "delete some of that". This is what `maxLength` would
  // do if it could count bytes.
  //
  // A reply's quote rides in the same message, so it spends from the same
  // budget. In a DM it may take at most half, cutting its snippet first, so a
  // reply always has room to say something.
  //
  // Worked out per render rather than memoized: the snippet is the preview in
  // the language being read, as bitchat sends it, so it follows a switch.
  const quote =
    replyTarget === null
      ? null
      : replyQuote(
          quotedSenderName(replyTarget),
          quotePreviewText(replyTarget),
          isDM ? DM_QUOTE_MAX_BYTES : undefined,
        );
  const quotePrefix = quote?.prefix ?? "";
  const draftBudget = isDM
    ? PRIVATE_MESSAGE_MAX_CONTENT_BYTES - utf8ByteLength(quotePrefix)
    : null;
  const publicRoom = isPublicRoom(channel, isPrivate);
  const draftLeft =
    draftBudget !== null
      ? draftBudget - utf8ByteLength(draft)
      : publicRoom
        ? publicCharsLeft(quotePrefix + draft)
        : null;

  // Only near the end. An always-on counter turns a one-line reply into a
  // metered exercise; this explains the stop before it happens, then leaves.
  const DRAFT_COUNTER_FROM = 40;
  const showDraftCounter =
    draftLeft !== null && draftLeft <= DRAFT_COUNTER_FROM;

  function clampDraft(text: string): string {
    if (draftBudget !== null) return truncateToUtf8Bytes(text, draftBudget);
    // Clamped with the quote in front, then the quote comes back off: the
    // limit is the whole message's.
    return publicRoom
      ? clampPublicText(quotePrefix + text).slice(quotePrefix.length)
      : text;
  }

  function handleDraftChange(next: string): void {
    setDraft(clampDraft(next));
  }

  // A public room's sender is a mesh peer ID or a `nostr_` key (a location
  // channel or the bridge); the block store takes either, and every intake
  // already drops what it lists. A mesh peer's session goes too, as from the
  // DM list.
  function confirmBlockSender(message: ChatMessage): void {
    showAlert(
      t("chat.dm.block"),
      t("chat.dm.block_body", { name: message.senderNickname }),
      [
        { text: T("common.cancel"), style: "cancel" },
        {
          text: t("chat.dm.block_confirm"),
          style: "destructive",
          onPress: () => {
            useBlockedStore.getState().blockPeer(message.senderID);
            if (!message.senderID.startsWith("nostr_")) {
              getMeshService()?.forgetPeer(message.senderID);
            }
            setAsideBlockedThread(`dm:${message.senderID}`);
          },
        },
      ],
    );
  }

  // A channel broadcast that reached no transport at all.
  function showNoReachStatus(): void {
    showStatus("no-reach");
  }

  // An attachment refused before it started. A DM one needs a direct link and
  // a session to seal it under, which the refusal has just started to open, or
  // a peer whose app reads sealed files at all. A photo or voice note that
  // would have gone through a Blossom server but for Tor says that instead.
  function showMediaRefusedStatus(
    targetChannel: string,
    type?: AttachmentMeta["type"],
  ): void {
    if (!targetChannel.startsWith("dm:")) {
      showNoReachStatus();
      return;
    }
    if (
      type !== undefined &&
      remoteMediaNetworkBlock() === "tor" &&
      getMeshService()?.sendsMediaRemotely(targetChannel, type) === true
    ) {
      showStatus("media-tor");
      return;
    }
    const reason =
      getMeshService()?.mediaRefusal(targetChannel.slice(3)) ?? "far";
    showStatus(`media-${reason}`);
  }

  // Screenshot detection. Who gets told, and why, lives in `media-policy` beside
  // the other per-channel capability rules; the short version is that a notice
  // goes out only where it is encrypted to a bounded set, never onto a public
  // room or a location cell that would publish it to relays.
  const tellsPeersOnScreenshot = notifiesOnScreenshot(channel, isPrivate);
  useEffect(() => {
    const subscription = ScreenCapture.addScreenshotListener(() => {
      // bitchat's fixed English, never the sender's language: a bitchat
      // reader recognizes the notice by that wording, and an Airhop reader
      // turns it into a line in their own (`inboundText`).
      const text = screenshotNotice(localNickname);
      const service = getMeshService();
      // A group with no key (an invite not yet joined, or one we were removed
      // from) seals nothing, so nobody was told.
      let told = tellsPeersOnScreenshot;
      if (service && tellsPeersOnScreenshot) {
        if (isDM) {
          service.sendDm(channel.slice(3), text);
        } else if (isGroup) {
          told = service.sendGroupMessage(
            channel.slice("group:".length),
            text,
            newMessageId(),
          ).sealed;
        } else {
          // Private channel: sealed under the channel key, so this reaches
          // holders of the invite link and nobody else in radio range.
          service.sendChannelMessage(channel, text);
        }
      }
      // Say which of the two happened. Claiming the room was told when it was
      // not is the same class of mistake as the broadcast itself.
      const screenshotKey = told
        ? "chat.screenshot.you_took"
        : "chat.screenshot.you_took_private";
      addMessage({
        id: newMessageId(),
        channel,
        senderID: localPeerID,
        senderNickname: localNickname,
        // Airhop's words, so the row re-reads them in whatever language the
        // thread is opened in later.
        ...systemRow(screenshotKey),
        timestampMs: Date.now(),
        isMine: true,
        isSystem: true,
      });
      // A toast, not a dialog: the screenshot already happened and the row
      // above records it, so there is nothing to answer. A dialog would also
      // take the touch from a held mic or video note, which then sends, and
      // replace any confirmation already on screen.
      setToast({
        message: isDM
          ? t("chat.screenshot.notified_dm", {
              name: resolveDisplayName(channel.slice(3)),
            })
          : told
            ? t("chat.screenshot.notified")
            : t("chat.screenshot.not_notified"),
        icon: "camera",
      });
    });
    return () => subscription.remove();
  }, [
    channel,
    isDM,
    isGroup,
    tellsPeersOnScreenshot,
    localNickname,
    localPeerID,
    addMessage,
  ]);

  // The real transmission, run when the hold window elapses or is committed.
  // Safe from a stale closure (a fired timer, or the unmount flush).
  function transmit(msg: ChatMessage): void {
    transmitMessage(msg, { notice: showStatus });
  }

  // Latest transmit, so the unmount flush uses current closures without
  // re-running its effect on every render.
  const transmitRef = useRef(transmit);
  useEffect(() => {
    transmitRef.current = transmit;
  });

  // Commit the held message now: its timer elapsed, a new send started, or the
  // thread is closing.
  function commitHeld(): void {
    const pending = pendingSendRef.current;
    if (!pending) return;
    clearTimeout(pending.timer);
    pendingSendRef.current = null;
    setHeldMessage(null);
    transmit(pending.msg);
  }

  // Resend a failed message: flip it back to sending and run the send path,
  // which resets the status on the outcome. Reached by tapping the red failed
  // mark on the bubble. An attachment re-reads its file and re-sends the bytes;
  // a text message runs the same transmit path.
  function handleRetryMessage(item: ChatMessage): void {
    if (item.status !== "failed") return;
    const setStatus = useChatStore.getState().setMessageStatus;
    setStatus(item.channel, item.id, "sending");
    if (item.attachment) {
      const service = getMeshService();
      const att = item.attachment;
      if (!service) {
        setStatus(item.channel, item.id, "failed");
        return;
      }
      void (async () => {
        try {
          const bytes = await new FileSystem.File(att.uri).bytes();
          await deliverAttachment(item.channel, item.id, bytes, {
            type: att.type,
            name: att.name ?? "",
            mimeType: att.mimeType ?? "",
            durationMs: att.durationMs ?? 0,
            // The caption lives on the message text. Without it a retried
            // photo would arrive stripped of the words that went with it.
            caption: item.text || undefined,
          });
        } catch {
          setStatus(item.channel, item.id, "failed");
        }
      })();
      return;
    }
    transmit(item);
  }

  function handleSend(): void {
    let text = draft.trim();
    if (!text) return;
    const emote = expandEmote(text, localNickname, isDM);
    // A channel emote needs a @name. The draft stays so it can be finished,
    // and the toast says what is missing rather than the send going quiet.
    if (emote.kind === "needs-target") {
      setToast({
        message: t("chat.cmd.emote_needs_target", { command: emote.command }),
        icon: "at-sign",
      });
      return;
    }
    if (emote.kind === "emote") {
      // An emote expands a short command into a whole sentence, so it is the
      // one way text can pass the composer budget and still overrun it. Clamp
      // again rather than refuse: the emote is decoration, and a trimmed trout
      // beats a message that encodes to null and vanishes.
      text = clampDraft(emote.text);
    } else if (replyTarget !== null) {
      // An emote is matched by its exact shape on arrival, so only plain text
      // carries a quote. Clamped again: the target may have been picked after
      // the draft was written to a budget that had no quote in it. A name too
      // long to quote in a DM leaves the reply as plain text.
      if (quote !== null && quote.snippet.length > 0) {
        text = encodeReply(
          quotedSenderName(replyTarget),
          quote.snippet,
          clampDraft(text),
        );
      }
      setReplyTo(null);
    }
    // At most one message is ever held: commit the previous one first.
    commitHeld();

    // Capture nearby-only at send time (only meaningful on the bridged public
    // channel), then reset the composer flag for the next message. It rides on
    // the row, so a retry keeps it.
    const nearby = nearbyOnly && channel === BRIDGE_CHANNEL;
    if (nearbyOnly) setNearbyOnly(false);

    const msg: ChatMessage = {
      id: newMessageId(),
      channel,
      senderID: localPeerID,
      senderNickname: localNickname,
      text,
      timestampMs: Date.now(),
      isMine: true,
      status: "sending",
      ...(nearby ? { nearbyOnly: true } : {}),
    };
    // Sending is what creates the conversation. Inbound messages already call
    // addChannel before addMessage; without the same call here, a thread you
    // started yourself (tapping a member in a channel, say) would hold its
    // messages but never appear in the DM list, which renders from `channels`.
    // Idempotent, so re-sending in an existing thread is a no-op.
    useChatStore.getState().addChannel(channel);
    followOwnMessage();
    addMessage(msg);
    setDraft("");

    // Undo send is a preference (General settings). When it is off, there is no
    // hold window: transmit right away with no pill. Otherwise hold the message
    // for the chosen number of seconds behind the undo pill.
    if (undoSendSeconds <= 0) {
      transmit(msg);
      return;
    }
    const timer = setTimeout(commitHeld, undoSendSeconds * 1000);
    pendingSendRef.current = { msg, timer };
    setHeldMessage(msg);
  }

  // Pull the held message back before it transmits, returning its text to the
  // input so it can be edited or discarded.
  function undoSend(): void {
    const pending = pendingSendRef.current;
    if (!pending) return;
    clearTimeout(pending.timer);
    pendingSendRef.current = null;
    setHeldMessage(null);
    useChatStore.getState().removeMessage(pending.msg.channel, pending.msg.id);
    // Only pull the recalled text back into the input when it is empty, so an
    // undo never clobbers a new message the user has started typing since. A
    // reply comes back as its body, with its target picked again when the
    // thread still holds it.
    if (draft.trim().length === 0) {
      const reply = parseReply(pending.msg.text);
      setDraft(reply?.body ?? pending.msg.text);
      if (reply !== null) {
        // Searched from the recalled row, which this render still lists, so
        // it can never be taken for its own quote.
        const at = msgs.findIndex((m) => m.id === pending.msg.id);
        setReplyTo(
          findQuotedMessage(
            msgs,
            at === -1 ? msgs.length : at,
            reply,
            quotePreviewText,
            quotedSenderName,
          ),
        );
      }
    }
  }

  // Flush a held message when the thread unmounts, so leaving a chat still sends
  // what you typed and never leaves an orphaned timer.
  useEffect(() => {
    return () => {
      const pending = pendingSendRef.current;
      if (pending) {
        clearTimeout(pending.timer);
        pendingSendRef.current = null;
        transmitRef.current(pending.msg);
      }
    };
  }, []);

  function handleAttach(): void {
    setShowAttachMenu(true);
  }

  function handleAttachAction(action: AttachAction): void {
    setShowAttachMenu(false);
    switch (action) {
      case "camera":
        void handleCameraAttach(false);
        break;
      case "video":
        void handleCameraAttach(true);
        break;
      case "library":
        void handleLibraryAttach();
        break;
      case "document":
        void handleDocumentAttach();
        break;
      case "voice":
        // Started by tap, so the recording bar keeps its own cancel and send
        // buttons: there is no held finger for slide-to-cancel to work with.
        silencePlayback();
        void startRecording().then((started) => {
          if (started) setHandsFreeRecording(true);
        });
        break;
      case "live":
        void openLiveStudio();
        break;
      case "location":
        setShowSendLocation(true);
        break;
      case "ecash":
        setShowSendEcash(true);
        break;
    }
  }

  // Build a local attachment message immediately (instant feedback), then read
  // the file bytes and transmit them over the mesh asynchronously. Defaults to
  // the open thread; forwardMessage() below passes a different target.
  function sendAttachmentMessage(
    type: ChatAttachment["type"],
    uri: string,
    name?: string,
    mimeType?: string,
    durationMs?: number,
    options?: {
      targetChannel?: string;
      forwarded?: boolean;
      sizeBytes?: number;
      caption?: string;
      // A group burst's recording, already heard by the members in range.
      heardLive?: boolean;
    },
  ): void {
    const targetChannel = options?.targetChannel ?? channel;
    // Media only travels where canSendMedia allows, and the receiver enforces
    // that too (file-transfer-service drops a packet tagged for a room that
    // refuses media). Sending anyway would leave a bubble here that reaches
    // nobody, so refuse at the source. The composer disables its attach button
    // and the forward sheet grays the target, both with the reason; this is the
    // backstop that keeps any future caller from reopening the hole.
    if (
      !canSendMedia(targetChannel) &&
      !sendsMediaRemotely(targetChannel, type)
    ) {
      return;
    }
    // Media carries no quote, so a reply banner left up would attach itself to
    // the next text instead.
    if (options?.targetChannel === undefined) setReplyTo(null);
    const caption = options?.caption?.trim() ?? "";
    // A private photo or voice note is keyed by bitchat's stable ID, and a
    // video note or clip by Airhop's, which is what the receiver's DELIVERED
    // names. Forwarding one into a thread that already holds it would reuse
    // the ID, so the copy gets a fresh name of the same kind.
    const dmPeer = targetChannel.startsWith("dm:")
      ? targetChannel.slice(3)
      : null;
    const stableIDFor = (fileName: string | undefined): string | null =>
      dmPeer === null
        ? null
        : (privateMediaStableID(localPeerID, dmPeer, fileName) ??
          privateVideoStableID(localPeerID, dmPeer, fileName));
    let wireName = name;
    let stableID = stableIDFor(name);
    if (
      stableID !== null &&
      (useChatStore.getState().messages[targetChannel] ?? []).some(
        (m) => m.id === stableID,
      )
    ) {
      wireName = name?.startsWith("voice_")
        ? wireMediaName("voice", "m4a")
        : name?.startsWith("note_")
          ? videoNoteName()
          : name?.startsWith("clip_")
            ? videoClipName()
            : wireMediaName("image", "jpg");
      stableID = stableIDFor(wireName);
    }
    const msg: ChatMessage = {
      id: stableID ?? newMessageId(),
      channel: targetChannel,
      senderID: localPeerID,
      senderNickname: localNickname,
      // The caption is the message text, so the bubble shows media + caption
      // together and search indexes it, exactly as a received one does.
      text: caption,
      timestampMs: Date.now(),
      isMine: true,
      attachment: {
        type,
        uri,
        name: wireName,
        mimeType,
        durationMs,
        sizeBytes: options?.sizeBytes,
      },
      forwarded: options?.forwarded,
      // An attachment carries a status of its own, so a photo does not sit
      // unmarked beside a text message with ticks. It starts as "sending"
      // (reading the file and pacing it over the radio is not instant) and
      // settles below once the transfer either leaves or finds no route.
      status: "sending",
    };
    // Same follow as a text send, and it also covers this path's own quirk: a
    // photo's height is not known when its bubble mounts, because
    // ImageAttachment reads the file with Image.getSize and grows the row once
    // it answers. The scroll for the new message therefore lands on a bubble
    // that is still short. followOwnMessage marks the reader as being at the
    // end, so the growth afterwards (a content-size change with no new message
    // in it) re-pins under the ordinary at-bottom rule instead of being
    // declined. Only for the thread on screen: forwarding sends into another
    // one, and that must not move the list the user is looking at.
    if (targetChannel === channel) followOwnMessage();
    // Held until its bytes are read: a clear or a trim that takes the row
    // meanwhile must not delete the file out from under the read.
    const releaseFile = holdAttachmentFile(uri);
    addMessage(msg);

    const service = getMeshService();
    if (!service) {
      releaseFile();
      // Nothing will ever settle it otherwise; failed offers the retry.
      useChatStore.getState().setMessageStatus(targetChannel, msg.id, "failed");
      return;
    }

    // Read the file bytes and push them through the file-transfer pipeline.
    void (async () => {
      try {
        // Raw bytes through the File API: a base64 read would cost ~2.4x peak
        // memory per attachment.
        let bytes: Uint8Array;
        try {
          bytes = await new FileSystem.File(uri).bytes();
        } finally {
          releaseFile();
        }
        await deliverAttachment(
          targetChannel,
          msg.id,
          bytes,
          {
            type,
            name: wireName ?? "",
            mimeType: mimeType ?? "",
            durationMs: durationMs ?? 0,
            caption: caption || undefined,
          },
          options?.heardLive === true,
        );
      } catch (err) {
        // The bubble is already on screen, so mark it failed the way an
        // unreachable send is: the thread should not show a message as sent
        // when nothing left the device.
        useChatStore
          .getState()
          .setMessageStatus(targetChannel, msg.id, "failed");
        // Only our own size messages are fit to show: anything else is a
        // runtime error, and "Maximum call stack size exceeded" tells the
        // sender nothing they can act on.
        showAlert(
          t("chat.attach.not_sent"),
          err instanceof AttachmentTooLargeError
            ? err.message
            : t("chat.attach.read_failed"),
        );
      }
    })();
  }

  // Send the file behind a row already on screen, and settle the row. A photo
  // or voice note no radio can carry goes through a Blossom server; anything
  // else rides the mesh.
  async function deliverAttachment(
    targetChannel: string,
    id: string,
    bytes: Uint8Array,
    meta: AttachmentMeta,
    heardLive = false,
  ): Promise<void> {
    const setStatus = useChatStore.getState().setMessageStatus;
    const service = getMeshService();
    if (!service) {
      setStatus(targetChannel, id, "failed");
      return;
    }
    const caption = meta.caption ?? "";
    if (sendsMediaRemotely(targetChannel, meta.type)) {
      const result = await sendRemoteMedia(
        targetChannel,
        id,
        bytes,
        meta,
        caption,
        showStatus,
      );
      if (result !== "failed") return;
      // Nothing left. A DM peer who came into range meanwhile still gets it
      // over the mesh, as on bitchat-ios. A burst the group heard live stays
      // sent, as there; anything else waits for a retry.
      if (
        !targetChannel.startsWith("dm:") ||
        !service.hasDirectLink(targetChannel.slice(3))
      ) {
        setStatus(targetChannel, id, heardLive ? "sent" : "failed");
        return;
      }
    } else if (!canSendMedia(targetChannel)) {
      // A group whose relays went away since the row was added: its posts
      // carry no attachment, so the mesh is no fallback.
      setStatus(targetChannel, id, "failed");
      return;
    }
    const reached = service.sendAttachment(
      targetChannel,
      bytes,
      meta,
      // Settled once every fragment has actually been taken by the radio, or
      // once the transfer has given up or been canceled. The bubble stays on
      // its clock face until then: a photo is thousands of paced writes, not
      // one, and calling it sent the moment it is queued would let a transfer
      // the radio never carried look delivered.
      (delivered) => {
        setStatus(targetChannel, id, delivered ? "sent" : "failed");
        // After the file, not before: the caption should land under the photo
        // it belongs to, and a transfer that never left should not leave a
        // stray line of commentary about a photo that never came.
        if (delivered) sendCaptionForBitchat(targetChannel, caption);
      },
    );
    // No route right now: mark it failed so the bubble shows the same red,
    // tap-to-retry mark a text message would, rather than a confident card.
    if (!reached) {
      setStatus(targetChannel, id, "failed");
      showMediaRefusedStatus(targetChannel, meta.type);
    }
  }

  // A video goes out at the size its recipient can take: shrunk first where
  // video-prepare says so, with its progress on a card above the composer, and
  // its bubble only once it is ready, the way a photo waits for its resize.
  // The source stays the caller's, apart from a picker's or recorder's copy,
  // which has served its purpose once the video is sent or given up on. A
  // failed prep keeps it, with its trim and caption, for "Try again".
  async function sendVideoAttachment(
    video: {
      uri: string;
      name?: string;
      mimeType?: string;
      sizeBytes?: number;
      durationMs?: number;
      trim?: TranscodeRange;
    },
    origin: VideoOrigin,
    options: {
      targetChannel?: string;
      forwarded?: boolean;
      caption?: string;
      onSent?: () => void;
    } = {},
  ): Promise<void> {
    const targetChannel = options.targetChannel ?? channel;
    const ownsSource = origin !== "forward";
    const dropSource = (): void => {
      if (ownsSource) discardPickerCopy(video.uri);
    };
    if (!canSendMedia(targetChannel)) {
      dropSource();
      return;
    }
    // A thread opened before the peer was in range has no session yet, and
    // without one an Airhop peer reads as bitchat and gets bitchat's shrink.
    // The handshake and the proof after it are round trips, so the budget waits
    // briefly for them; a peer that never proves anything costs that wait.
    if (targetChannel.startsWith("dm:")) {
      const peerID = targetChannel.slice(3);
      const service = getMeshService();
      if (!isNostrId(peerID) && service !== null) {
        service.prepareDmSession(peerID);
        await service.waitForDmProof(peerID, VIDEO_PROOF_WAIT_MS);
      }
    }
    // A peer that can never take media is said before a transcode that can
    // run a minute, not after it. One merely out of range is not refused here:
    // the send still lands as a failed bubble to retry, as a voice note does.
    if (mediaUnsupported(targetChannel)) {
      dropSource();
      showMediaRefusedStatus(targetChannel);
      return;
    }
    // A forward's source is another row's file. Held until the new row
    // references it, so a clear or a trim of the old row while this prepares
    // cannot delete what is being read.
    const releaseSource = ownsSource
      ? undefined
      : holdAttachmentFile(video.uri);
    try {
      const ready = await prepareVideoForSend({
        ...video,
        channel: targetChannel,
        origin,
        toAirhop: recipientRunsAirhop(targetChannel),
      });
      if (!ready.ok) {
        reportVideoPrepFailure(ready.reason, {
          retry: () => void sendVideoAttachment(video, origin, options),
          drop: dropSource,
        });
        return;
      }
      if (ready.uri !== video.uri) dropSource();
      sendAttachmentMessage(
        "video",
        ready.uri,
        ready.name,
        ready.mimeType,
        ready.durationMs ?? video.durationMs,
        {
          targetChannel,
          forwarded: options.forwarded,
          sizeBytes: ready.sizeBytes,
          caption: options.caption,
        },
      );
    } finally {
      releaseSource?.();
    }
    options.onSent?.();
  }

  // Only a DM to a peer known to run Airhop. A room has listeners of both
  // kinds, and an unidentified peer may be on bitchat.
  function recipientRunsAirhop(targetChannel: string): boolean {
    if (!targetChannel.startsWith("dm:")) return false;
    return getMeshService()?.peerRunsAirhop(targetChannel.slice(3)) === true;
  }

  // Whether a DM peer we hold a link to runs an app that cannot take sealed
  // files, the one refusal no retry fixes. A session still opening is not
  // refused: prepareDmSession started it when the thread opened. A peer out of
  // range, and a room's reach, are left to the send.
  function mediaUnsupported(targetChannel: string): boolean {
    if (!targetChannel.startsWith("dm:")) return false;
    const service = getMeshService();
    if (service === null) return false;
    const peerID = targetChannel.slice(3);
    return (
      service.hasDirectLink(peerID) &&
      service.mediaRefusal(peerID) === "unsupported"
    );
  }

  // Canceled from its card says nothing: the user is the one who stopped it.
  // A file nothing could open, or one that cannot be made small enough, is
  // given up on. Anything else keeps the source, trim and caption, and offers
  // to run the same send again.
  function reportVideoPrepFailure(
    reason: VideoPrepFailure,
    handlers: { retry: () => void; drop: () => void },
  ): void {
    if (reason === "canceled") {
      handlers.drop();
      return;
    }
    // Both passes already missed the budget for too_large, so running them
    // again on the same clip and trim cannot do better.
    if (reason === "unreadable" || reason === "too_large") {
      handlers.drop();
      showAlert(
        t("chat.attach.not_sent"),
        t(
          reason === "unreadable"
            ? "chat.video_prep.unreadable"
            : "chat.video_prep.too_large",
        ),
      );
      return;
    }
    const body: Record<
      Exclude<VideoPrepFailure, "canceled" | "unreadable" | "too_large">,
      string
    > = {
      interrupted: t("chat.video_prep.interrupted"),
      failed: t("chat.video_prep.failed"),
    };
    showAlert(t("chat.attach.not_sent"), body[reason], [
      { text: t("common.cancel"), style: "cancel", onPress: handlers.drop },
      { text: t("common.try_again"), onPress: handlers.retry },
    ]);
  }

  // The forward rules that do not depend on one message's shape (see
  // forward-rules.ts), said in the forward sheet's words when they refuse.
  function forwardAllowed(
    targetChannel: string,
    messages: readonly ChatMessage[],
  ): boolean {
    const refusal = forwardRefusal(
      targetChannel,
      useChatStore.getState().channelKeys[targetChannel] !== undefined,
      {
        ecash: carriesEcash(messages.map((m) => m.text)),
        count: messages.length,
      },
    );
    if (refusal === null) return true;
    showAlert(
      t("chat.forward.cant_send_here"),
      refusal === "ecash"
        ? t("chat.forward.has_ecash")
        : tPlural("chat.forward.too_many_public", PUBLIC_FORWARD_BURST),
    );
    return false;
  }

  // Returns false when there was nothing to forward, so the caller can leave
  // the reader where they are instead of walking them into a thread to look at
  // a message that never arrived.
  function forwardMessage(source: ChatMessage, targetChannel: string): boolean {
    // The forward sheet grays every room for ecash; this is the backstop for
    // any other caller (see forward-rules.ts).
    if (!forwardAllowed(targetChannel, [source])) return false;
    // A place is addressed to one person, so it does not travel on. Forwarding
    // would send the summary text with no pin attached, and would become a real
    // leak the day somebody extends this to carry one. Passing on where a
    // friend is standing is not a long-press away.
    if (source.locationPin) {
      showAlert(
        t("chat.location.no_forward"),
        t("chat.location.no_forward_body"),
      );
      return false;
    }
    // A row Airhop wrote (a ring, a notice) is not something anyone said, and
    // its text is frozen in the language it was saved in, so sending it on would
    // put the app's words in the forwarder's mouth in that language.
    if (source.systemKey !== undefined) {
      showAlert(t("chat.forward.app_row"), t("chat.forward.app_row_body"));
      return false;
    }
    // A stream still running has nothing to send yet; its recording, once it
    // ends, forwards like any video.
    if (source.liveVideo !== undefined) return false;
    // A forward is a message of its own, not a reply in a thread that may not
    // hold the original, so the quote header stays behind.
    const body = messageBody(source);
    if (source.attachment) {
      // Attachments live in a cache that retention, the received-media quota
      // and Clear all empty. The bubble already says the file is gone; say the
      // same thing here rather than starting a send whose only outcome is a
      // red mark in a room the reader was not in a moment ago.
      if (!attachmentPresent(source.attachment.uri)) {
        // The same sentence the bubble is already showing, so the answer to
        // "why not" is one the reader has seen before.
        showAlert(t("chat.attach.not_sent"), t("chat.media.gone_note"));
        return false;
      }
      if (source.attachment.type === "video") {
        void sendVideoAttachment(source.attachment, "forward", {
          targetChannel,
          forwarded: true,
          caption: body || undefined,
        });
        return true;
      }
      sendAttachmentMessage(
        source.attachment.type,
        source.attachment.uri,
        source.attachment.name,
        source.attachment.mimeType,
        source.attachment.durationMs,
        // Carry the caption (it lives on the message text) so a forwarded photo
        // keeps its caption, the way it arrived. The size comes along too, or
        // the copy loses the "PDF · 412 KiB" line the original had for no reason
        // the reader can see.
        {
          targetChannel,
          forwarded: true,
          caption: body || undefined,
          sizeBytes: source.attachment.sizeBytes,
        },
      );
      return true;
    }
    // The forward sheet grays a DM that cannot hold the text; this is the
    // backstop for any other caller. Refused rather than cut: see
    // forwardTextFits.
    const sealed =
      useChatStore.getState().channelKeys[targetChannel] !== undefined;
    if (!forwardTextFits(targetChannel, body, sealed)) {
      showAlert(
        t("chat.forward.cant_send_here"),
        t(
          targetChannel.startsWith("dm:")
            ? "chat.forward.too_long_for_dm"
            : "chat.forward.too_long_for_public",
        ),
      );
      return false;
    }
    const msg: ChatMessage = {
      id: newMessageId(),
      channel: targetChannel,
      senderID: localPeerID,
      senderNickname: localNickname,
      text: body,
      timestampMs: Date.now(),
      isMine: true,
      forwarded: true,
      status: "sending",
    };
    // Forwarding into the thread on screen is a send like any other; forwarding
    // out of it must leave this list exactly where the reader had it.
    if (targetChannel === channel) followOwnMessage();
    addMessage(msg);
    // The typed-send path, so a group forward is sealed under the group key, a
    // DM carries its message ID for receipts, and the bubble settles on a tick
    // that says what actually happened.
    transmit(msg);
    return true;
  }

  // Bulk forward. Sent oldest-first so the target thread reads in the same order
  // the reader saw them here, and one at a time through the same single-message
  // path, so an attachment forwards exactly as it does on its own.
  //
  // True when any of them went, which is what decides whether the reader is
  // taken to the target thread. A selection where every attachment has aged out
  // of the cache moves nobody anywhere.
  function forwardSelected(targetChannel: string): boolean {
    const picked = msgs
      .filter((m) => selectedIds.has(m.id))
      .sort((a, b) => a.timestampMs - b.timestampMs);
    // Checked over the whole selection first: one token, or a burst a public
    // room would cut short, refuses all of it rather than leaving a hole.
    if (!forwardAllowed(targetChannel, picked)) return false;
    let sent = false;
    for (const m of picked) sent = forwardMessage(m, targetChannel) || sent;
    // Nothing went, so nothing has changed: the sheet stays open on the target
    // list and the selection stays made, ready for a room that can take it.
    if (!sent) return false;
    // Only the picks: the sheet closes itself after its confirmation tick, and
    // pulling it out from under that would drop the one bit of feedback the
    // forward gives.
    setPickedIds(new Set());
    return true;
  }

  function clearSelection(): void {
    setPickedIds(new Set());
    setShowBulkForward(false);
  }

  function toggleSelected(item: ChatMessage): void {
    setPickedIds((prev) => {
      const next = new Set(prev);
      if (next.has(item.id)) next.delete(item.id);
      else next.add(item.id);
      return next;
    });
  }

  function handleLongPressMessage(item: ChatMessage): void {
    setActionSheet(item);
  }

  // A reaction is an ordinary message in the same conversation, sent at once:
  // an undo window would hold a row nobody can see. Sending the same one again
  // is how it is taken back.
  function sendReaction(target: ChatMessage, emoji: string): void {
    // Reacting to a message still in its undo window keeps it: the reaction
    // must not reach peers ahead of the message it points at.
    if (pendingSendRef.current?.msg.id === target.id) commitHeld();
    const msg: ChatMessage = {
      id: newMessageId(),
      channel: target.channel,
      senderID: localPeerID,
      senderNickname: localNickname,
      text: encodeReaction(emoji, reactionTargetID(target)),
      timestampMs: Date.now(),
      isMine: true,
      status: "sending",
    };
    useChatStore.getState().addChannel(target.channel);
    addMessage(msg);
    transmit(msg);
  }

  // Focus waits for the action sheet to leave: a modal still on screen holds
  // the window's focus, and the keyboard would not come up under it.
  function startReply(target: ChatMessage): void {
    setReplyTo(target);
    scheduleSheetHandoff(() => composerRef.current?.focus());
  }

  // Back from the reply to what it quotes.
  function jumpToQuoted(reply: ChatMessage): void {
    const targetID = quotedTargets.get(reply.id);
    if (targetID !== undefined) scrollToMessage(targetID);
  }

  // The emoji this user already has on a message, which the palette shows as
  // chosen.
  function ownReactionsOn(
    row: ChatMessage | null,
  ): ReadonlySet<string> | undefined {
    if (row === null) return undefined;
    const chips = reactionSummary.reactionsByMessageID.get(row.id);
    if (chips === undefined) return undefined;
    return new Set(
      chips.filter((c) => c.includesCurrentUser).map((c) => c.emoji),
    );
  }

  // A memoized bubble keeps the callbacks of the render it last drew, so these
  // go through a ref to the latest rather than capture a stale thread.
  const interactionRef = useRef({ sendReaction, jumpToQuoted });
  useEffect(() => {
    interactionRef.current = { sendReaction, jumpToQuoted };
  });
  const handleReact = useCallback(
    (item: ChatMessage, emoji: string) =>
      interactionRef.current.sendReaction(item, emoji),
    [],
  );
  const handlePressQuote = useCallback(
    (item: ChatMessage) => interactionRef.current.jumpToQuoted(item),
    [],
  );

  function handlePressSender(item: ChatMessage): void {
    setSenderInfoTarget({
      peerID: item.senderID,
      nickname: item.senderNickname,
    });
  }

  // A DM has one other person in it, so the avatar opens the same card the
  // header does. The per-message sender sheet would state that one identity in
  // a second shape.
  function handlePressDMSender(): void {
    setShowDMInfo(true);
  }

  // How the sender sheet names whoever it was opened for.
  //
  // The sheet is opened FROM a message, so it has to say what the label above
  // that bubble says. For a location peer that carried name is the only source
  // there is: their nickname rides the `n` tag on channel messages, and nothing
  // records it until a conversation with them opens, so resolving from the
  // pubkey alone would print "anon#last4" beneath a bubble labeled
  // "NeverDie#0c08".
  //
  // A mesh peer still resolves normally, because there a local nickname the user
  // chose outranks whatever name was stored with an old message.
  const senderDisplayName =
    senderInfoTarget === null
      ? ""
      : isNostrId(senderInfoTarget.peerID) &&
          senderInfoTarget.nickname.length > 0
        ? senderInfoTarget.nickname
        : resolveDisplayName(senderInfoTarget.peerID);

  function handleMessageSender(): void {
    if (!senderInfoTarget) return;
    const { peerID, nickname } = senderInfoTarget;
    // Bind the cell before opening the thread, exactly as the info sheet's members
    // list does.
    //
    // The binding is what tells the send path to write from our PER-CELL
    // identity. Without it a reply falls through to our durable Nostr key, so a
    // person we met under a pseudonym is handed our permanent identity (the
    // very leak the per-cell scheme exists to prevent), and "Keep this person"
    // never appears, because there is no cell for the card to travel over.
    if (isNostrId(peerID)) {
      // `nickname` is the `nick#last4` this very message list rendered, so the
      // conversation carries the name the channel showed rather than falling
      // back to "anon#last4" the moment it leaves the channel.
      getMeshService()?.openGeoDm(
        channel,
        peerID.slice(NOSTR_ID_PREFIX.length),
        nickname,
      );
    }
    // Messaging someone from a channel saves them as a contact, the same as
    // messaging a peer from the Mesh tab. Unverified until a QR card confirms.
    keepAsContact(peerID, nickname);
    const dmChannel = `dm:${peerID}`;
    addChannel(dmChannel);
    setSenderInfoTarget(null);
    onNavigateToChannel(dmChannel);
  }

  // Refuse an attachment the mesh cannot carry, at the moment it is picked.
  //
  // Only documents, and videos on a build that cannot shrink them: those go out
  // as they are, so the cap is final here. A photo and a video do not, because
  // `prepareImageForSend` and `prepareVideoForSend` fit them under the budget,
  // and a 6 MB camera shot is the ordinary case rather than an error.
  //
  // Otherwise the file is accepted, a caption sheet opens, a bubble appears,
  // and only then does reading the bytes throw, leaving a failed message for
  // something that was never sendable. `fileSize` is absent on some
  // platforms, in which case this waves it through and the read-time check in
  // `sendBytes` still catches it.
  function rejectIfTooLarge(
    type: ChatAttachment["type"],
    sizeBytes: number | undefined,
  ): boolean {
    if (sizeBytes === undefined) return false;
    if (type !== "video" && type !== "document") return false;
    if (type === "video" && canTranscodeVideo()) return false;
    const cap = maxBytesForType(type);
    if (sizeBytes <= cap) return false;
    showAlert(
      t("chat.attach.not_sent"),
      t("transfer.too_large", {
        kind: sizeLabel(type),
        size: formatBytes(sizeBytes, true),
        cap: formatBytes(cap),
      }),
    );
    return true;
  }

  // Refuse a file with nothing in it, at the moment it is picked. Every type,
  // a photo included: there is nothing to resize, the transfer would carry no
  // bytes, and the far side would get a bubble that opens nothing. Same
  // absent-size rule as rejectIfTooLarge.
  function rejectIfEmpty(sizeBytes: number | undefined): boolean {
    if (sizeBytes !== 0) return false;
    showAlert(t("chat.attach.not_sent"), t("chat.attach.empty_file"));
    return true;
  }

  // Shared by the camera and library pickers, which differ only in how the
  // asset is obtained.
  function acceptPickedMedia(result: ImagePicker.ImagePickerResult): void {
    if (result.canceled || !result.assets[0]) return;
    const asset = result.assets[0];
    const type: ChatAttachment["type"] =
      asset.type === "video" ? "video" : "image";
    if (rejectIfEmpty(asset.fileSize)) return;
    if (rejectIfTooLarge(type, asset.fileSize)) return;
    setCaptionDraft("");
    setPendingAttachment({
      type,
      uri: asset.uri,
      sizeBytes: asset.fileSize,
      // An image goes out under bitchat's stable-ID name so the far side can
      // dedup it and acknowledge it. A video is renamed when it is shrunk; the
      // picker's name only shows in the caption sheet.
      name:
        type === "video"
          ? (asset.fileName ?? "video.mp4")
          : wireMediaName("image", "jpg"),
      mimeType: asset.mimeType,
      durationMs: asset.duration ?? undefined,
    });
  }

  // iOS's camera offers a photo or a video in one screen. Android hands capture
  // to the installed camera app, which shoots one or the other per launch, so
  // there the two are separate rows.
  async function handleCameraAttach(videoOnly: boolean): Promise<void> {
    const granted = await ensurePermission(
      () => ImagePicker.getCameraPermissionsAsync(),
      () => ImagePicker.requestCameraPermissionsAsync(),
      {
        label: t("chat.perm.camera_label"),
        purpose: t("chat.perm.camera_purpose"),
      },
    );
    if (!granted) return;
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: videoOnly
        ? ["videos"]
        : Platform.OS === "ios"
          ? ["images", "videos"]
          : ["images"],
      videoMaxDuration: MAX_VIDEO_SECONDS,
      // A recording is shrunk before it is sent, so it only has to be a good
      // source: 640x480 is above every size the shrink makes, and far less to
      // decode than the camera's own. Android's camera app takes no quality
      // and records at its own.
      videoQuality: ImagePicker.UIImagePickerControllerQualityType.VGA640x480,
      // Stills only; see videoQuality for a recording.
      quality: UPLOAD_QUALITY_VALUES[useSettingsStore.getState().uploadQuality],
      allowsEditing: false,
    });
    acceptPickedMedia(result);
  }

  async function handleLibraryAttach(): Promise<void> {
    const granted = await ensurePermission(
      () => ImagePicker.getMediaLibraryPermissionsAsync(),
      () => ImagePicker.requestMediaLibraryPermissionsAsync(),
      {
        label: t("chat.perm.photo_label"),
        purpose: t("chat.perm.photo_purpose"),
      },
    );
    if (!granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      quality: UPLOAD_QUALITY_VALUES[useSettingsStore.getState().uploadQuality],
      allowsEditing: false,
    });
    acceptPickedMedia(result);
  }

  async function handleDocumentAttach(): Promise<void> {
    const result = await DocumentPicker.getDocumentAsync({
      type: "*/*",
      copyToCacheDirectory: true,
    });
    if (result.canceled || !result.assets?.[0]) return;
    const asset = result.assets[0];
    if (rejectIfEmpty(asset.size ?? undefined)) return;
    if (rejectIfTooLarge("document", asset.size ?? undefined)) return;
    setCaptionDraft("");
    setPendingAttachment({
      type: "document",
      uri: asset.uri,
      name: asset.name,
      mimeType: asset.mimeType,
      sizeBytes: asset.size ?? undefined,
    });
  }

  // What to warn about before sending this to the peer in this DM, or null when
  // there is nothing to say.
  //
  // Two separate problems, both only with a bitchat recipient:
  //
  //   size  bitchat expires a half-built file 30 seconds after the FIRST piece
  //         arrives, not the last, so anything past that window is dropped on
  //         arrival however well the transfer went.
  //   kind  bitchat stores a document but shows it as a "[file] name.ext" line
  //         it cannot open.
  //
  // A video that will be shrunk is judged on what goes out, not what was
  // picked: fitted to bitchat's 100 KiB, it is never too big. bitchat plays
  // video, so the kind is no warning for one.
  //
  // Channels and groups are skipped: they have many recipients of unknown kinds,
  // so a warning there would fire almost always and mean almost nothing.
  function bitchatMediaCaution(
    type: ChatAttachment["type"],
    sizeBytes: number | undefined,
  ): { title: string; body: string } | null {
    if (!isDM) return null;
    if (getMeshService()?.peerRunsAirhop(channel.slice(3)) !== false)
      return null;
    const shrunk = type === "video" && canTranscodeVideo();
    if (
      !shrunk &&
      sizeBytes !== undefined &&
      sizeBytes > MAX_BITCHAT_TRANSFER_BYTES
    ) {
      return {
        title: t("chat.attach.bitchat_too_big"),
        body: t("chat.attach.bitchat_too_big_body", {
          name: resolveDisplayName(channel.slice(3)),
        }),
      };
    }
    if (type === "document") {
      return {
        title: t("chat.attach.bitchat_unopenable"),
        body: t("chat.attach.bitchat_unopenable_body", {
          name: resolveDisplayName(channel.slice(3)),
        }),
      };
    }
    return null;
  }

  // A caption rides the file packet as an Airhop TLV (0x07) that bitchat skips
  // as an unknown tag, so a bitchat recipient gets the photo and none of the
  // words. Rather than warn about it, send the caption after the file as an
  // ordinary DM: bitchat renders that natively, so the intent survives even
  // though the representation cannot.
  //
  // No local echo. The caption is already on the attachment bubble, and a
  // second bubble would show the sender their own words twice for a difference
  // that is not theirs to care about.
  //
  // DMs only, and only to a peer we KNOW is bitchat. `peerRunsAirhop` returns
  // undefined for a peer we have not identified, and a channel has recipients
  // of both kinds: sending there would double the caption for every Airhop
  // reader to fix it for some bitchat ones.
  //
  // A caption the composer did not clamp (a forwarded one, written for a room)
  // goes only if it fits a DM whole. It is someone's words, so it is not cut,
  // and a DM over the budget would sit in the outbox until its retries ran out.
  function sendCaptionForBitchat(targetChannel: string, caption: string): void {
    if (caption.length === 0) return;
    if (!targetChannel.startsWith("dm:")) return;
    if (utf8ByteLength(caption) > PRIVATE_MESSAGE_MAX_CONTENT_BYTES) return;
    const service = getMeshService();
    const peerID = targetChannel.slice(3);
    if (service?.peerRunsAirhop(peerID) !== false) return;
    service.sendDm(peerID, caption);
  }

  // Send the staged attachment with its optional caption, then clear the
  // composer.
  //
  // A photo is resized first. A camera file is measured in megabytes and a sent
  // photo is fitted to 256 KiB, so without this step the common case (open
  // camera, take a picture, send it) could not work at all. The sheet closes
  // straight away and the bubble appears when the resize lands, which is the
  // ordering every messenger uses. A photo the encoder cannot open is refused
  // before any bubble, rather than sent with its metadata.
  function confirmPendingAttachment(): void {
    const p = pendingAttachment;
    if (p === null) return;
    const caption = captionDraft;
    setPendingAttachment(null);
    setCaptionDraft("");

    if (p.type !== "image") {
      // Out of the picker's folder and under the attachment prefix before it
      // is read, so retention, Storage and Clear all see what was sent. Before
      // the caution too: a sheet dismissed without an answer then leaves a
      // file those can reach, not one in the picker's folder.
      void adoptIntoAttachmentCache(p.uri, p.name ?? p.type).then((uri) => {
        const send = (): void => {
          if (p.type === "video") {
            void sendVideoAttachment({ ...p, uri }, "picked", { caption });
            return;
          }
          sendAttachmentMessage(p.type, uri, p.name, p.mimeType, undefined, {
            sizeBytes: p.sizeBytes,
            caption,
          });
        };
        // A bitchat recipient handles a large file or a document very
        // differently from an Airhop one, and neither difference is visible
        // from this screen, so say it before the send rather than leaving the
        // user with a sent tick and a confused friend. Images never get here:
        // they are always resized under the send budget, and bitchat renders
        // them.
        const caution = bitchatMediaCaution(p.type, p.sizeBytes);
        if (caution !== null) {
          showAlert(caution.title, caution.body, [
            {
              text: T("common.cancel"),
              style: "cancel",
              onPress: () => discardPickerCopy(uri),
            },
            { text: T("chat.attach.send_anyway"), onPress: send },
          ]);
          return;
        }
        send();
      });
      return;
    }
    void (async () => {
      const ready = await prepareImageForSend(
        p.uri,
        p.name,
        p.mimeType,
        UPLOAD_QUALITY_VALUES[useSettingsStore.getState().uploadQuality],
      );
      if (ready === null) {
        showAlert(t("chat.attach.not_sent"), t("chat.attach.read_failed"));
        return;
      }
      sendAttachmentMessage(
        "image",
        ready.uri,
        ready.name,
        ready.mimeType,
        undefined,
        { sizeBytes: ready.sizeBytes, caption },
      );
    })();
  }

  // The picker's copy goes with the sheet: nothing else will ever read it.
  function cancelPendingAttachment(): void {
    if (pendingAttachment !== null) discardPickerCopy(pendingAttachment.uri);
    setPendingAttachment(null);
    setCaptionDraft("");
  }

  // Write the finished burst to the attachment cache and send it the way any
  // voice note is sent. Best-effort throughout: the live audio already went
  // out, so a failure here costs the record of the message, not the message.
  async function sendLiveBurstAsNote(
    bytes: Uint8Array,
    durationMs: number,
    burstIDHex: string,
  ): Promise<void> {
    // A group post carries no attachment, so a group burst is kept only where
    // its recording can go through a Blossom server for the members out of
    // range, as bitchat-ios sends it; otherwise those in range heard it live.
    if (isGroup && !sendsMediaRemotely(channel, "voice")) return;
    try {
      // Named after the burst it is a recording of, in bitchat's
      // `voice_<16 hex>` shape.
      //
      // That name is the only thing tying this file to the live bubble a
      // listener already has on screen. bitchat matches the two by burst ID and
      // swaps the finished audio into the existing row; a name it cannot parse
      // matches nothing, and the same few seconds of speech arrive twice: once
      // as the burst they heard, once as a note repeating it. Both bitchat
      // clients take the 16 characters after `voice_` and require every one of
      // them to be hex.
      //
      // The extension stays `.aac`, because that is what the bytes are: a live
      // burst finalizes as ADTS AAC, not an MP4 container. bitchat-android reads
      // only the stem; bitchat-ios also wants `.m4a`, which this file cannot
      // honestly claim, so there the note arrives beside the burst.
      const wireName = `voice_${burstIDHex}.aac`;
      // Written straight into the attachment cache, under the prefix a recorded
      // note is adopted into, so both are swept and cleared alike.
      const file = new FileSystem.File(
        FileSystem.Paths.cache,
        `${CACHE_FILE_PREFIX}${String(Date.now())}_${wireName}`,
      );
      file.create({ overwrite: true, intermediates: true });
      await file.write(bytes);
      sendAttachmentMessage(
        "voice",
        file.uri,
        wireName,
        "audio/aac",
        durationMs,
        { heardLive: isGroup },
      );
    } catch {
      // Cache full or unwritable. Nothing to tell the user: they were heard.
    }
  }

  // The recording bar's elapsed-seconds ticker, restarted rather than stacked.
  // Two mic paths share this ref, so assigning the interval straight into it
  // orphans the first one for the life of the screen when a hold starts during a
  // hands-free recording, and the counter runs at double speed.
  function startRecordingTimer(): void {
    if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    setRecordingSecs(0);
    elapsedRef.current = 0;
    recordingTimerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      setRecordingSecs(elapsedRef.current);
      if (elapsedRef.current < BURST_MAX_SECS) return;

      // The ceiling, and it lands here so both paths reach it through one
      // clock. Stopping the timer is what freezes the display, and the meter
      // goes flat beside it: a bar still counting over audio nobody is
      // recording is the app lying about what it is doing.
      clearInterval(recordingTimerRef.current ?? undefined);
      recordingTimerRef.current = null;
      resetWave();

      // The ref, not the state: this fires from a timer that can be a render
      // ahead of it, and being wrong here either sends a live burst as a note
      // or leaves a note recording past its own size cap.
      if (liveHoldRef.current) return;

      // A note is ended rather than parked, because nothing else bounds the
      // file: at 16 kbps it would go on to cross the 512 KiB voice limit at
      // about 260 s, and `rejectIfTooLarge` skips voice, so the transport would
      // refuse it at send with the audio already gone.
      //
      // Sent rather than left under a Send button, which over a recorder that
      // has already stopped would read as though more could still be said. The
      // toast is what stops the send looking spontaneous.
      setToast({ message: t("chat.voice.limit_sent"), icon: "mic-off" });
      void stopRecording();
    }, 1000);
  }

  function stopRecordingTimer(): void {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    setRecordingSecs(0);
    // Every path that closes the sending bar comes through here, so this is
    // where the meter goes flat.
    resetWave();
  }

  // Return the audio session to playback. Every path that closes the microphone
  // must end here.
  //
  // Live voice opens the mic through the native module, not expo-audio, so on
  // iOS the session sits in `.playAndRecord` and expo-audio does not know. Left
  // there, every later playback routes to the earpiece and reads as a broken
  // play button, surfacing later on an unrelated message. That includes the
  // unwatched exits: backgrounding mid-burst, leaving the thread mid-burst,
  // and capture dying.
  async function releaseAudioSession(): Promise<void> {
    await setAudioForPlayback().catch(() => {});
  }

  // A hold-and-slide cannot be performed with a screen reader on, so the mic is
  // a start/stop toggle there.
  function toggleTalkFromScreenReader(): void {
    if (isPTTActive) {
      void talkRef.current.end();
      return;
    }
    // The button is inert under a video note by pointerEvents, which a screen
    // reader's activation may not honor.
    if (videoNote.active) return;
    // Nothing is held, so the bar's buttons are the way out and the slide hint
    // would be unusable advice. Set after start(), which clears the flag for
    // the held case, only once the mic opened (the flag takes touch off the
    // button), and only for a note: a live burst has no buttons to offer.
    void talkRef.current.start().then((started) => {
      if (started && !liveHoldRef.current) setHandsFreeRecording(true);
    });
  }

  // Hold the mic. One gesture, and the app picks the delivery that the mesh can
  // actually manage right now:
  //
  //   live burst   when the native audio module exists, somebody is in
  //                Bluetooth range to hear it, and live voice is switched on
  //   voice note   otherwise
  //
  // The choice is made per press rather than once at startup, because the thing
  // it depends on (is anyone in range) changes as people walk around.
  //
  // Returns whether the microphone opened and is still this press's, the
  // contract `startRecording` keeps.
  async function handleTalkStart(): Promise<boolean> {
    silencePlayback();
    setHandsFreeRecording(false);
    // Opening the mic is not instant: a permission prompt can sit on screen for
    // seconds, and the audio session itself takes a moment. A finger can be
    // long gone by the time either finishes, so every press takes a number and
    // anything that resolves against an older one is discarded. Without this, a
    // quick tap would leave the microphone open and streaming with nothing held
    // down.
    const hold = holdSeqRef.current + 1;
    holdSeqRef.current = hold;
    setIsPTTActive(true);

    const service = getMeshService();
    const canGoLive = service?.canSendLiveVoice(channel) === true;
    // A group takes a note only through a Blossom server, so with no member in
    // range and no relay route say why nothing went out. The mic is offered on
    // a poll, and either can go between two.
    if (!canGoLive && isGroup && !sendsMediaRemotely(channel, "voice")) {
      setIsPTTActive(false);
      explainMicBlocked();
      return false;
    }
    if (!canGoLive) {
      // A microphone that never opened leaves the button armed and red with
      // nothing behind it until the finger lifts. The permission itself is
      // already explained by ensurePermission; this is only the button telling
      // the truth about what it is doing, which is nothing.
      const started = await startRecording(hold);
      if (!started) setIsPTTActive(false);
      return started;
    }
    const granted = await ensurePermission(
      () => AudioModule.getRecordingPermissionsAsync(),
      () => AudioModule.requestRecordingPermissionsAsync(),
      {
        label: t("chat.perm.mic_label"),
        purpose: t("chat.perm.mic_live_purpose"),
      },
    );
    if (hold !== holdSeqRef.current) return false; // let go while prompted
    if (!granted) {
      setIsPTTActive(false);
      return false;
    }
    lockAvailableShared.value = false;
    const outcome = await service.startVoiceBurst(channel, (finished) => {
      // Capture died under us (a call took the mic). Drop the live state so the
      // HUD does not claim to still be transmitting, and stop the clock, or its
      // ceiling fires a "sent at limit" toast for a burst long gone.
      liveHoldRef.current = false;
      setIsTalkingLive(false);
      setIsPTTActive(false);
      stopRecordingTimer();
      // Not awaited, unlike every other path that closes the microphone: this
      // arrives on a native event listener and returns void. A press landing
      // inside the round trip fails the same way, with the same toast.
      void releaseAudioSession();
      setToast({ message: t("chat.perm.recording_stopped"), icon: "mic-off" });
      // What was said before the mic went was heard live, so it gets its note
      // exactly as a release would give it.
      if (finished) {
        void sendLiveBurstAsNote(
          finished.bytes,
          finished.durationMs,
          finished.burstIDHex,
        );
      }
    });
    const live = outcome === true;
    if (hold !== holdSeqRef.current) {
      // The hold ended while the mic was opening. Close the burst the way the
      // user closed it, rather than merely closing it: a swipe has to retract,
      // or the far side keeps playing audio the talker took back, and a release
      // has to deliver its note, or the words are heard live by everyone in
      // range and exist nowhere afterwards. Same two endings the held path has;
      // this is only the case where the finger got there first.
      //
      // Unless a newer press is already holding this burst. `startVoiceBurst`
      // hands the press that arrives mid-open the burst that is already open
      // rather than a second one, so there is exactly one microphone and one
      // ending, and the ending belongs to whoever has the button now. Closing
      // it here would take the burst out from under a finger that is still
      // down.
      if (live && !liveHoldRef.current) {
        if (
          holdOutcomeRef.current?.hold === hold &&
          holdOutcomeRef.current.canceled
        ) {
          await service.cancelVoiceBurst();
        } else {
          const finalized = await service.stopVoiceBurst();
          if (finalized) {
            await sendLiveBurstAsNote(
              finalized.bytes,
              finalized.durationMs,
              finalized.burstIDHex,
            );
          }
        }
        await releaseAudioSession();
      } else if (!live && holdSeqRef.current === hold + 1) {
        // The mic never opened, and no newer press is opening it. A failed
        // start still left iOS in record mode.
        await releaseAudioSession();
      }
      return false;
    }
    if (live) {
      liveHoldRef.current = true;
      setIsTalkingLive(true);
      // Live is not composing: the words are leaving the phone as they are
      // spoken, so the view goes to the end now rather than when the burst
      // finalizes into a voice note. A recorded note is composing and follows
      // the same rule as text, moving the view only on send.
      jumpToLatest();
      startRecordingTimer();
      return true;
    }
    // A call or a dead input route holds the microphone, so a voice note would
    // record nothing either. The failed start still left iOS in record mode.
    if (outcome === "busy") {
      await releaseAudioSession();
      setIsPTTActive(false);
      setToast({ message: t("chat.perm.recording_stopped"), icon: "mic-off" });
      return false;
    }
    // Live was offered and could not start. Fall back rather than dropping the
    // press: the user held the button and expects to have said something.
    // Except in a group, which takes no note.
    if (isGroup) {
      await releaseAudioSession();
      setIsPTTActive(false);
      if (holdSeqRef.current === hold) explainMicBlocked();
      return false;
    }
    const started = await startRecording(hold);
    if (!started) setIsPTTActive(false);
    return started;
  }

  async function handleTalkEnd(): Promise<void> {
    // Invalidate any start still in flight, so a burst that opens after this
    // point closes itself instead of running on, and leave it the verdict to
    // close with. See holdOutcomeRef.
    holdOutcomeRef.current = { hold: holdSeqRef.current, canceled: false };
    holdSeqRef.current += 1;
    setIsPTTActive(false);
    // The ref, not the state: this handler can be a render behind, and being
    // wrong here means either a stuck microphone or a voice note that never
    // sends.
    if (!liveHoldRef.current) {
      await stopRecording();
      return;
    }
    liveHoldRef.current = false;
    setIsTalkingLive(false);
    stopRecordingTimer();
    const finalized = await getMeshService()?.stopVoiceBurst();
    await releaseAudioSession();
    // The same audio, now as an ordinary voice note. People in range heard it
    // live; this is what reaches anyone who was not, and what stays in the
    // thread afterwards. It rides the existing attachment path, so it is a
    // normal message row with a normal bubble and needs no special handling on
    // either end.
    //
    // Null for a hold too short to be a message: that decision belongs beside
    // the frame count that makes it, and the burst was retracted rather than
    // ended so nobody is left holding it either. See MIN_BURST_KEEP_MS.
    if (finalized) {
      await sendLiveBurstAsNote(
        finalized.bytes,
        finalized.durationMs,
        finalized.burstIDHex,
      );
    }
  }

  // Released past the slide threshold: discard the hold instead of sending it.
  //
  // A recorded note never left the device, so the discard is complete. A live
  // burst already played in range: CANCELED drops what receivers buffered and
  // removes the bubble, and the note for out-of-range peers is never written.
  // The bar states which case is running before the finger lifts.
  async function handleTalkCancel(): Promise<void> {
    // Same invalidation as handleTalkEnd, so a burst still opening its mic
    // closes itself instead of running on unheld, and the same verdict, which
    // here is what stops a swipe caught inside that window from being delivered
    // as an ordinary release. See holdOutcomeRef.
    holdOutcomeRef.current = { hold: holdSeqRef.current, canceled: true };
    holdSeqRef.current += 1;
    setIsPTTActive(false);
    if (!liveHoldRef.current) {
      await cancelRecording();
      return;
    }
    liveHoldRef.current = false;
    setIsTalkingLive(false);
    stopRecordingTimer();
    await getMeshService()?.cancelVoiceBurst();
    await releaseAudioSession();
  }

  // The handlers are re-declared every render (they close over the channel and
  // the send path). The gesture config is built once, so the recording timer's
  // renders never reconfigure the native handler under a finger holding it, and
  // it reaches them through this.
  const talkRef = useRef({
    start: handleTalkStart,
    end: handleTalkEnd,
    cancel: handleTalkCancel,
  });
  useEffect(() => {
    talkRef.current = {
      start: handleTalkStart,
      end: handleTalkEnd,
      cancel: handleTalkCancel,
    };
  });

  // The three moments the gesture hands back to React. Stable identities, so
  // the gesture below is built once.
  //
  // Push-to-talk is used without looking at it, so each carries a haptic:
  // medium on open (the mic is live), rigid at the cancel threshold (releasing
  // now does something different), light on close.
  const beginTalk = useCallback((): void => {
    held();
    void talkRef.current.start();
  }, []);

  const reportCancelArmed = useCallback((isArmed: boolean): void => {
    setCancelArmed(isArmed);
    if (isArmed) armed();
    else released();
  }, []);

  // The hold became hands-free. The microphone is already open and stays open;
  // all that changes is who is holding it, which is now the bar rather than a
  // finger, so the X and Send appear exactly as they do for a tapped voice note.
  const lockTalk = useCallback((): void => {
    held();
    setCancelArmed(false);
    setIsPTTActive(false);
    setHandsFreeRecording(true);
  }, []);

  const finishTalk = useCallback((canceled: boolean): void => {
    setCancelArmed(false);
    released();
    // The system ended a held note's touch (a call, the side button, Control
    // Center), not a finger lifting: discarded as backgrounding would, since
    // nothing of a note was heard. A live burst already was, so it ends.
    if (
      !canceled &&
      AppState.currentState !== "active" &&
      !liveHoldRef.current &&
      recordingRef.current
    ) {
      void talkRef.current.cancel();
      setToast({ message: t("chat.perm.recording_stopped"), icon: "mic-off" });
      return;
    }
    void (canceled ? talkRef.current.cancel() : talkRef.current.end());
  }, []);

  // Hold the mic to talk, slide back to cancel.
  //
  // A Pan with no minimum distance: a press that also reports movement.
  // `onBegin` fires as the finger lands; `onFinalize` fires on every ending
  // there is (release, system cancellation, an incoming call), which is what
  // stops a live microphone outliving the touch that opened it.
  //
  // The callbacks are worklets, so the button tracks the finger on the UI thread
  // and crosses to JS three times per hold. During a live burst the JS thread is
  // packetizing and signing audio frames several times a second, and a drag
  // paced by it would stutter in exactly the case this serves. A memoized
  // config is not workletized automatically, hence the directives.
  const talkConfig = useMemo<PanGestureConfig>(
    () => ({
      minDistance: 0,
      // A cancel takes the finger off the button immediately; the hold has to
      // survive that.
      shouldCancelWhenOutside: false,
      onBegin: () => {
        "worklet";
        cancelSlide.value = 0;
        cancelArmedShared.value = false;
        lockedShared.value = false;
        lockAvailableShared.value = false;
        scheduleOnRN(beginTalk);
      },
      onUpdate: (e) => {
        "worklet";
        // Locked: the finger no longer steers anything. The bar's own X and
        // Send are the way out from here.
        if (lockedShared.value) return;
        // Lift to lock, but only on a hold that is recording a note and only
        // while it is not already sliding toward cancel. Checking the slide
        // is what keeps a diagonal drag from doing both.
        if (
          lockAvailableShared.value &&
          cancelSlide.value === 0 &&
          -e.translationY >= LOCK_SLIDE_DISTANCE
        ) {
          lockedShared.value = true;
          cancelSlide.value = withTiming(0, { duration: Duration.base });
          scheduleOnRN(lockTalk);
          return;
        }
        // Toward the start of the row, whichever side that is under RTL.
        const travel = isRTLLayout ? e.translationX : -e.translationX;
        const slid = Math.min(Math.max(travel, 0), CANCEL_SLIDE_DISTANCE);
        cancelSlide.value = slid;
        // Arming takes the full distance, disarming needs most of the way
        // back. See CANCEL_SLIDE_DISARM.
        const nextArmed = cancelArmedShared.value
          ? slid > CANCEL_SLIDE_DISARM
          : slid >= CANCEL_SLIDE_DISTANCE;
        if (nextArmed === cancelArmedShared.value) return;
        cancelArmedShared.value = nextArmed;
        scheduleOnRN(reportCancelArmed, nextArmed);
      },
      onFinalize: () => {
        "worklet";
        // A locked hold has already handed the recording to the bar, so
        // lifting is not a release: ending it here is what would send a note
        // the user has not finished.
        if (lockedShared.value) {
          lockedShared.value = false;
          return;
        }
        const canceled = cancelArmedShared.value;
        cancelArmedShared.value = false;
        cancelSlide.value = withTiming(0, { duration: Duration.base });
        scheduleOnRN(finishTalk, canceled);
      },
    }),
    [
      cancelSlide,
      cancelArmedShared,
      lockAvailableShared,
      lockedShared,
      beginTalk,
      reportCancelArmed,
      lockTalk,
      finishTalk,
    ],
  );
  const talkGesture = usePanGesture(talkConfig);

  // Going live, from the attach menu. The camera is required and the
  // microphone is not: a stream without one goes out silent.
  const liveVideoEnabled = useSettingsStore((s) => s.liveVideoEnabled);
  const liveVideoOffered =
    liveVideoEnabled &&
    LiveVideoReceiver.available &&
    mediaAllowed &&
    (channel === BRIDGE_CHANNEL || isMeshDM);
  const [liveStudio, setLiveStudio] = useState<{ micAllowed: boolean } | null>(
    null,
  );

  async function openLiveStudio(): Promise<void> {
    silencePlayback();
    const purpose = { purpose: t("chat.perm.live_video_purpose") };
    const camera = await ensurePermission(
      Camera.getCameraPermissionsAsync,
      Camera.requestCameraPermissionsAsync,
      { label: t("chat.perm.camera_label"), ...purpose },
    );
    if (!camera) return;
    // Asked, but never explained here: the microphone is optional, and the
    // blocked-permission alert would open under the studio. The studio says
    // it is off instead.
    const mic = await Camera.getMicrophonePermissionsAsync();
    const micAllowed =
      mic.granted ||
      (mic.canAskAgain &&
        (await Camera.requestMicrophonePermissionsAsync()).granted);
    setLiveStudio({ micAllowed });
  }

  const [liveViewer, setLiveViewer] = useState<{
    target: LiveVideoViewerTarget;
    senderName: string;
  } | null>(null);

  // Opening a stream is asking to watch it, sound and all. Reads only stable
  // things: the bubble's memo keeps the first copy of this it was given.
  function openLiveViewer(item: ChatMessage): void {
    const live = item.liveVideo;
    if (live === undefined) return;
    if (live.hasAudio) getMeshService()?.liveVideoReceiver?.setAudible(item.id);
    setLiveViewer({
      target: {
        channel: item.channel,
        rowID: item.id,
        senderID: item.senderID,
        streamID: live.streamID,
      },
      senderName: item.senderNickname,
    });
  }

  // The stream is over. A recording that fits one file transfer follows it,
  // and takes over every viewer's live row; a longer one stays here, since
  // viewers already hold the copy they rebuilt.
  function handleLiveFinished(recording: FinishedLiveVideo): void {
    if (recording.fitsAsFile) {
      sendAttachmentMessage(
        "video",
        recording.uri,
        recording.name,
        "video/mp4",
        recording.durationMs,
        { sizeBytes: recording.sizeBytes },
      );
      return;
    }
    useChatStore.getState().addMessage({
      id: newMessageId(),
      channel,
      senderID: localPeerID,
      senderNickname: localNickname,
      text: "",
      timestampMs: Date.now(),
      isMine: true,
      attachment: {
        type: "video",
        uri: recording.uri,
        name: recording.name,
        mimeType: "video/mp4",
        durationMs: recording.durationMs,
        sizeBytes: recording.sizeBytes,
      },
      status: "sent",
    });
    setToast({ message: t("chat.live_video.kept_here"), icon: "video" });
  }

  // The camera's twin of the mic, kept apart from the voice and live state
  // above; see video-note-recorder.tsx.
  const [composeAreaHeight, setComposeAreaHeight] = useState(0);
  const videoNote = useVideoNoteRecorder({
    // isPTTActive covers the mic while it is still opening, before isRecording
    // or isTalkingLive is set.
    enabled: mediaAllowed && !isPTTActive && !isRecording && !isTalkingLive,
    // The keyboard pads the screen from below, which an absolute overlay does
    // not feel, so it is added in.
    bottomInset: composeAreaHeight + keyboardInset,
    onRecorded: (note) => void sendVideoNote(note),
    onToast: (message) => setToast({ message, icon: "video" }),
    onStart: silencePlayback,
  });

  // The mesh holds incoming live sound while a note records; see
  // setNoteRecording.
  const noteRecording = isRecording || videoNote.active;
  // Video notes hold still while the camera or a live stream has the screen,
  // and while nobody can see them (background, the app lock).
  const notesMayLoop =
    present && liveViewer === null && liveStudio === null && !videoNote.active;
  useEffect(() => {
    const service = getMeshService();
    if (!service) return;
    service.setNoteRecording(noteRecording);
    return () => service.setNoteRecording(false);
  }, [noteRecording]);

  // A finished note, sent like any other video, under the name that has it
  // drawn round. The camera writes outside the attachment cache, so it is
  // adopted first, as a voice note is.
  async function sendVideoNote(note: RecordedVideoNote): Promise<void> {
    const name = videoNoteName();
    const uri = await adoptIntoAttachmentCache(note.uri, name);
    // "Sent" only once it is: the size caution below, on a build that cannot
    // shrink it, and the shrink itself can both still stop it.
    const send = (): void => {
      void sendVideoAttachment(
        {
          uri,
          name,
          mimeType: "video/mp4",
          sizeBytes: note.sizeBytes,
          durationMs: note.durationMs,
        },
        "note",
        {
          onSent: () => {
            if (note.atLimit) {
              setToast({
                message: t("chat.video_note.limit_sent"),
                icon: "video",
              });
            }
          },
        },
      );
    };
    const caution = bitchatMediaCaution("video", note.sizeBytes);
    if (caution !== null) {
      showAlert(caution.title, caution.body, [
        {
          text: T("common.cancel"),
          style: "cancel",
          onPress: () => discardPickerCopy(uri),
        },
        { text: T("chat.attach.send_anyway"), onPress: send },
      ]);
      return;
    }
    send();
  }

  // The button follows the finger, so the slide reads as dragging the recording
  // away rather than as missing the button. It also shrinks, which is the same
  // progress again for a thumb covering the hint text.
  const micSlideStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (isRTLLayout ? 1 : -1) * cancelSlide.value },
      { scale: 1 - 0.15 * (cancelSlide.value / CANCEL_SLIDE_DISTANCE) },
    ],
  }));

  // Whether to offer the lock. Mirrors the gesture's own condition, minus the
  // travel: a note recording is running, nothing is sliding toward cancel, and
  // the bar is not already hands-free.
  const lockHintVisible =
    isRecording && !isTalkingLive && !handsFreeRecording && !cancelArmed;

  // The recording bar's state: a video note's while one records, the mic's
  // otherwise. Never both, since each disables the other's button.
  const noteBar = videoNote.bar;
  const barHandsFree = noteBar?.handsFree ?? handsFreeRecording;
  const barCancelArmed = noteBar?.cancelArmed ?? cancelArmed;
  const barLockHint = noteBar?.canLock ?? lockHintVisible;
  const barSeconds = noteBar?.seconds ?? recordingSecs;

  // The hint fades as the mic closes on it; the armed copy replaces it.
  const cancelHintStyle = useAnimatedStyle(() => ({
    opacity: 1 - 0.5 * (cancelSlide.value / CANCEL_SLIDE_DISTANCE),
  }));

  // Who is talking right now, resolved to display names for the receiving pill
  // and the mic button ring. The whole list, not just the first: a mesh has no
  // floor arbiter, so two people keying up at once is ordinary.
  //
  // Only fires for the thread on screen. A burst is audible only in the channel
  // it belongs to (mesh-service gates both the broadcast and the DM path on
  // audibleChannel), and the report follows the audio.
  useEffect(() => {
    const service = getMeshService();
    if (!service) return;
    return service.setPttActivityListener((talkers) => {
      const names = talkers.map(resolveDisplayName);
      setLiveTalkers((prev) =>
        prev.length === names.length && prev.every((n, i) => n === names[i])
          ? prev
          : names,
      );
      // Someone taking the floor moves the view, where an arriving message does
      // not. Their audio is already playing out of this phone, so the
      // interruption has happened either way; following it puts the voice note
      // it finalizes into, and the mic to answer with, where they belong.
      // Only on the transition into talking, not once per burst packet.
      const talking = names.length > 0;
      if (talking && !liveTalkingRef.current) {
        jumpToLatest();
        // A live voice and a voice note would play over each other, so the note
        // pauses.
        setPlayingMessageId(null);
      }
      // Nobody is holding the floor any more, so the banner is about to go and
      // its meter must not be left showing the last thing that was said.
      if (!talking) resetWave();
      liveTalkingRef.current = talking;
    });
  }, [jumpToLatest, resetWave]);

  // The meter, fed from whichever pipeline is actually moving audio.
  //
  // One meter, owned by whichever bar is on screen. Sending wins: while the
  // microphone is open the recording bar is up and the incoming banner is
  // hidden behind it, so the bars have to be the user's own voice.
  //
  // The two directions really can overlap, and not only in the obvious way. A
  // DM burst reaches you over any number of hops, but sending one needs a
  // direct link to that peer, so a peer two hops away streams to you while your
  // own hold falls back to a voice note, which is metered by the poll below,
  // off a different clock. Both pushing into one history is a meter that
  // matches neither voice.
  useEffect(() => {
    const service = getMeshService();
    if (!service) return;
    return service.setPttLevelListener(({ outbound, inbound }) => {
      if (liveHoldRef.current) {
        // Past the ceiling the capture layer is dropping these frames, so the
        // bars would be showing a voice that is no longer going anywhere.
        if (!atLimitRef.current) pushWaveLevel(outbound);
        return;
      }
      // Recording a note: the poll owns the meter, and the banner is hidden.
      if (isRecording) return;
      pushWaveLevel(inbound);
    });
  }, [pushWaveLevel, isRecording]);

  // The same meter for an ordinary voice note, which is recorded by expo-audio
  // rather than by the live pipeline and so has no frames to ride along on.
  //
  // Polled off the recorder rather than read from `recorderState`, whose every
  // sample is a re-render of the whole thread. Metering is in decibels; the
  // conversion turns that back into the same 0-to-1 amplitude the live path
  // reports, so both feed one curve and the two bars look alike.
  useEffect(() => {
    if (!isRecording || isTalkingLive || atRecordingLimit) return;
    const timer = setInterval(() => {
      const db = audioRecorder.getStatus().metering;
      pushWaveLevel(
        typeof db === "number" && Number.isFinite(db)
          ? Math.min(1, 10 ** (db / 20))
          : 0,
      );
    }, VOICE_METER_POLL_MS);
    return () => clearInterval(timer);
  }, [
    isRecording,
    isTalkingLive,
    atRecordingLimit,
    audioRecorder,
    pushWaveLevel,
  ]);

  // Whether the next hold will go live, so the button can show which it is.
  // Re-checked as peers come and go: in a DM it depends on that peer having a
  // session and a link, in a room on anyone being in range at all.
  const [liveAvailable, setLiveAvailable] = useState(false);
  const [groupNoteAvailable, setGroupNoteAvailable] = useState(false);
  useEffect(() => {
    function sample(): void {
      setLiveAvailable(getMeshService()?.canSendLiveVoice(channel) === true);
      setGroupNoteAvailable(
        channel.startsWith("group:") && sendsMediaRemotely(channel, "voice"),
      );
    }
    sample();
    const timer = setInterval(sample, LIVE_AVAILABILITY_POLL_MS);
    return () => clearInterval(timer);
  }, [channel, liveVoiceEnabled]);
  // The mic in a group is live voice, sealed to each member in range, or a note
  // through a Blossom server, so it is offered while either can go out; other
  // media stays off there.
  const micAllowed =
    mediaAllowed || (isGroup && (liveAvailable || groupNoteAvailable));
  function explainMicBlocked(): void {
    if (isGroup) {
      showAlert(
        t("chat.thread.not_available"),
        t(
          !liveVoiceEnabled
            ? "media.blocked.group_voice_off"
            : remoteMediaNetworkBlock() === "tor"
              ? "media.blocked.group_voice_tor"
              : "media.blocked.group_voice",
        ),
      );
      return;
    }
    explainMediaBlocked();
  }

  // Inbound bursts only make sound while THIS conversation is what the user is
  // looking at, with the app in front of them. The service compares the burst's
  // own channel against what we report here, so a burst keyed up in the public
  // room never plays over a DM the user is reading, and vice versa. Cleared on
  // unmount, which covers leaving the thread entirely.
  useEffect(() => {
    const service = getMeshService();
    if (!service) return;
    service.setLiveVoiceAudible(present ? channel : null);
    return () => service.setLiveVoiceAudible(null);
  }, [present, channel]);

  // Nothing may keep the microphone open once this screen is not in front of
  // the user. Backgrounding the app or taking a call while still holding the
  // button lands here, and live voice is foreground-only by design.
  //
  // Ended, not abandoned: the release path, exactly. Whatever was said has
  // already been heard by everyone in range, so it is a message, and a message
  // has to leave a record: the far side gets its END, the thread gets its
  // voice note, and anyone who was out of range still receives it. Ending the
  // burst without the note would leave listeners holding audio that exists
  // nowhere else, including in the talker's own thread.
  useEffect(() => {
    if (appActive) return;
    if (!liveHoldRef.current) return;
    void talkRef.current.end();
  }, [appActive]);

  // A voice note being recorded was heard by nobody, so leaving the app
  // discards it: held, locked or hands-free alike. Sending half a thought the
  // user never finished is worse than asking them to say it again, and the
  // toast is waiting when they come back to explain the missing bar.
  //
  // On "background" only, not the `appActive` flip above. iOS goes inactive
  // for Control Center and the notification shade, and a glance at either
  // must not cost a note the user is still recording. Nothing was sent live,
  // so there is no far side for a late ending to strand.
  useEffect(() => {
    const sub = AppState.addEventListener("change", (next) => {
      if (next !== "background") return;
      if (liveHoldRef.current || !recordingRef.current) return;
      void talkRef.current.cancel();
      setToast({ message: t("chat.perm.recording_stopped"), icon: "mic-off" });
    });
    return () => sub.remove();
  }, []);

  // Leaving the thread mid-hold. The same ending as backgrounding, for the same
  // reason: the words were already heard, so they get their END and their note.
  //
  // Through the ref, not a copy of the work. The cleanup is created once and
  // would otherwise close over the first render's channel and nickname, and
  // send the note into whichever conversation this screen opened on. Everything
  // it needs (the store write, the transfer, the audio session) outlives the
  // component, so the send completes after the screen is gone.
  useEffect(
    () => () => {
      if (liveHoldRef.current) {
        void talkRef.current.end();
        return;
      }
      // A note recording nobody is holding: hands-free, or a hold that was
      // locked. Discarded rather than sent, which is what the interruption
      // rule above already says about audio nobody has heard, and unlike a
      // live burst there is no far side waiting on a close.
      //
      // Left running, it would outlive the screen: the microphone stays open
      // and the audio session stays in record mode, which routes every later
      // playback to the earpiece. Also reachable through the attach sheet's
      // Voice note; lift-to-lock makes it ordinary.
      if (recordingRef.current) void talkRef.current.cancel();
    },
    [],
  );

  // Returns whether the microphone opened. The hands-free callers gate
  // `handsFreeRecording` on it, so a denied permission cannot leave the flag on
  // describing a bar that is not on screen.
  //
  // `hold` is the press this belongs to; everything after an await is checked
  // against it. Opening the mic is not instant (a permission prompt can sit for
  // seconds), so a quick tap released first would otherwise start recording
  // unheld, leaving a bar only another full hold could dismiss. Same rule as
  // the live path. Omitted by hands-free callers, which have no release to race.
  async function startRecording(hold?: number): Promise<boolean> {
    const stillHeld = (): boolean =>
      hold === undefined || hold === holdSeqRef.current;
    const granted = await ensurePermission(
      () => AudioModule.getRecordingPermissionsAsync(),
      () => AudioModule.requestRecordingPermissionsAsync(),
      {
        label: t("chat.perm.mic_label"),
        purpose: t("chat.perm.mic_note_purpose"),
      },
    );
    if (!granted || !stillHeld()) return false;
    await setAudioForRecording();
    try {
      await audioRecorder.prepareToRecordAsync();
      // Re-checked before the call that opens the mic: preparing is the slow
      // half on both platforms.
      if (!stillHeld()) {
        await releaseAudioSession();
        return false;
      }
      audioRecorder.record();
      recordStartedAtRef.current = Date.now();
      startRecordingTimer();
      // A recording is running, so the hold can be locked. Set here rather than
      // where the path was chosen: a denied permission or a failed prepare
      // would otherwise leave the lift-to-lock gesture offered over a recorder
      // that never opened, and locking it would raise a bar with nothing behind
      // it. Also covers the live path falling back to a note.
      lockAvailableShared.value = true;
      return true;
    } catch {
      // Hand the session back before bailing out. Leaving allowsRecording on
      // keeps iOS in play-and-record, which routes playback to the earpiece:
      // one failed recording and every voice note afterwards sounds broken,
      // with nothing on screen to explain why.
      await releaseAudioSession();
      showAlert(T("chat.thread.error"), t("chat.perm.record_failed"));
      return false;
    }
  }

  async function stopRecording(): Promise<void> {
    setHandsFreeRecording(false);
    // The bar's Send and the length limit end a note without the release
    // handler, which is what clears this on the touch path.
    setIsPTTActive(false);
    const durationMs = Date.now() - recordStartedAtRef.current;
    stopRecordingTimer();
    try {
      // Only when a note is actually being recorded. Every other ending
      // (permission denied, a live capture that died under the hold, a live
      // start that never got off the ground) lands here too, because the
      // release handler reads "not a live hold" as "a note, then", and none of
      // those has a recorder running.
      //
      // Nothing below is safe on one that is not: expo-audio's stop() returns
      // silently when the recorder was never started (AudioRecorder.swift
      // guards on its own state), while `uri` keeps pointing at the last note
      // this screen recorded, which adoptIntoAttachmentCache has already MOVED
      // into the cache. So the branch would adopt a path with no file behind
      // it and post a voice message that plays nothing (or, if that file is
      // somehow still there, send the same note a second time).
      //
      // Read through getStatus() rather than `recorderState`, for the reason
      // the meter poll gives: the hook's value can be a render behind, and
      // this handler is the one place that must not be.
      if (!audioRecorder.getStatus().isRecording) return;
      await audioRecorder.stop();
      // A tap, not a message: the same floor a live burst is retracted under,
      // so the two paths agree. The hint says what the press was for. Its file
      // is outside the attachment prefix, so only this would ever delete it.
      if (durationMs < MIN_BURST_KEEP_MS) {
        const tapped = audioRecorder.uri;
        if (tapped) discardPickerCopy(tapped);
        setToast({ message: t("chat.voice.hold_record"), icon: "mic" });
        return;
      }
      const recorded = audioRecorder.uri;
      if (!recorded) {
        // The recorder produced nothing. Say so: the bar closes either way, and
        // a hold-to-record that silently vanishes reads as the message having
        // been sent. The start path already alerts on failure; this is the other
        // half of the same feature.
        setToast({ message: t("chat.voice.not_recorded"), icon: "mic-off" });
        return;
      }
      // expo-audio writes to a directory of its own, outside the attachment
      // cache: a note left there escapes the retention sweep, the Storage total
      // and Clear cache.
      const uri = await adoptIntoAttachmentCache(
        recorded,
        wireMediaName("voice", "m4a"),
      );
      // audio/mp4 is bitchat's name for AAC-in-MP4, which is what the recorder
      // produces. "audio/x-m4a" is not on either client's allow-list, so a
      // note labeled that way is refused on arrival while looking sent here.
      const file = new FileSystem.File(uri);
      const sizeBytes = file.exists ? file.size : undefined;
      const send = (): void =>
        sendAttachmentMessage(
          "voice",
          uri,
          wireMediaName("voice", "m4a"),
          "audio/mp4",
          durationMs,
          { sizeBytes },
        );
      // A note large enough to outrun bitchat's reassembly window gets the
      // picker's caution, as a picked file does. At 16 kbps that takes more
      // than the two-minute cap (about 234 KiB), so it rarely shows.
      const caution = bitchatMediaCaution("voice", sizeBytes);
      if (caution !== null) {
        showAlert(caution.title, caution.body, [
          {
            text: T("common.cancel"),
            style: "cancel",
            onPress: () => discardPickerCopy(uri),
          },
          { text: T("chat.attach.send_anyway"), onPress: send },
        ]);
        return;
      }
      send();
    } catch {
      // Same reasoning as the empty-recording branch above: never fail mute.
      setToast({ message: t("chat.voice.not_recorded"), icon: "mic-off" });
    } finally {
      // Always, even if stop() threw: an audio session left in record mode
      // sends every later playback to the earpiece instead of the speaker.
      await releaseAudioSession();
    }
  }

  async function cancelRecording(): Promise<void> {
    setHandsFreeRecording(false);
    setIsPTTActive(false);
    stopRecordingTimer();
    // Only a recorder that is running owns the file at `uri`. Otherwise it
    // still names the last note, which may be one sent from where it was
    // recorded (see stopRecording).
    const discarded = audioRecorder.getStatus().isRecording
      ? audioRecorder.uri
      : null;
    await audioRecorder.stop().catch(() => {});
    // Outside the attachment prefix, so nothing but the wipe would reach it.
    if (discarded) discardPickerCopy(discarded);
    await releaseAudioSession();
  }

  function handleInvite(): void {
    // A tappable deep link that opens Airhop and joins this exact channel,
    // carrying the encryption key so the invitee can both join and read. Only
    // reachable from a private channel: see isPrivate.
    const chat = useChatStore.getState();
    const key = chat.channelKeys[channel];
    const overNostr = chat.channelReach[channel] === "ble+nostr";
    // Stripped: the isolates around the channel name are display machinery,
    // and in another app's text they break a copied channel name.
    void Share.share({
      message: `${stripIsolates(t("chat.thread.invite_body", { channel }))}\n\n${channelInviteLink(channel, key, overNostr)}`,
    });
  }

  // Offered on a lost attachment somebody else sent. Drafts a message rather
  // than sending one, since a silent send in a room is a surprise everybody
  // sees. Plain text, so a bitchat peer can act on it too.
  function askResendFor(attachment: ChatAttachment, isMine: boolean) {
    if (isMine) return undefined;
    return () => {
      // Stripped: a draft is sent as typed, and the isolates would travel to
      // every peer, bitchat included.
      setDraft((current) =>
        current.trim().length > 0
          ? current
          : stripIsolates(
              t("chat.media.resend_draft", {
                kind: t(RESEND_KIND_KEY[attachment.type]),
              }),
            ),
      );
      composerRef.current?.focus();
    };
  }

  function renderAttachmentBubble(
    attachment: ChatAttachment,
    messageId: string,
    isMine: boolean,
  ): React.JSX.Element {
    const onAskResend = askResendFor(attachment, isMine);
    switch (attachment.type) {
      case "image": {
        if (!attachment.uri) {
          return (
            <View style={styles.attachImagePlaceholder}>
              <Feather name="image" size={28} color={Colors.textMuted} />
              <Text style={styles.attachImagePlaceholderText}>
                {attachment.name ?? t("chat.media.image")}
              </Text>
            </View>
          );
        }
        // Auto-download off: incoming photos stay collapsed behind a tap
        // instead of rendering inline immediately. Own sent photos always
        // show since they're already local.
        const revealed =
          isMine || autoDownloadMedia || revealedAttachments.has(messageId);
        if (!revealed) {
          return (
            <CollapsedMediaPlaceholder
              uri={attachment.uri}
              kind="image"
              onReveal={() =>
                setRevealedAttachments((prev) => new Set(prev).add(messageId))
              }
              onAskResend={onAskResend}
            />
          );
        }
        // Tap a loaded photo to view it full-screen, the standard gesture in
        // WhatsApp / Signal / Telegram.
        return (
          <ImageAttachment
            uri={attachment.uri}
            onPress={() => setFullscreenImage(attachment.uri)}
            onAskResend={onAskResend}
          />
        );
      }
      case "voice": {
        // Keyed by the message, not the file. Forwarding a voice note reuses
        // the same cached file, so two bubbles could share a uri and both play
        // at once off a single tap.
        const isPlaying = playingMessageId === messageId;
        return (
          <VoiceNoteBubble
            uri={attachment.uri}
            durationMs={attachment.durationMs ?? 0}
            isPlaying={isPlaying}
            isMine={isMine}
            onToggle={() =>
              setPlayingMessageId((current) =>
                current === messageId ? null : messageId,
              )
            }
            onFinished={() => releasePlaying(messageId)}
            onAskResend={onAskResend}
            registerSeek={(seek) => {
              if (seek === null) voiceSeekers.current.delete(messageId);
              else voiceSeekers.current.set(messageId, seek);
            }}
          />
        );
      }
      case "document":
        // Tapping opens the OS share/open sheet, the only way to reach a
        // received document's bytes.
        return (
          <DocumentAttachment
            attachment={attachment}
            isMine={isMine}
            onOpen={() => void openAttachment(attachment)}
            onAskResend={onAskResend}
          />
        );
      case "video": {
        // Same reveal pattern as images: a received video shows a poster with a
        // play badge and only mounts the (heavy) player once tapped. Own videos
        // and auto-download show the player straight away. There is no thumbnail
        // generation, so the poster is a neutral surface plus the universal play
        // affordance rather than a frame grab.
        const videoRevealed =
          isMine || autoDownloadMedia || revealedAttachments.has(messageId);
        if (!videoRevealed) {
          return (
            <CollapsedMediaPlaceholder
              uri={attachment.uri}
              kind="video"
              onReveal={() =>
                setRevealedAttachments((prev) => new Set(prev).add(messageId))
              }
              onAskResend={onAskResend}
            />
          );
        }
        if (isVideoNoteName(attachment.name)) {
          const playback = videoNotePlayback(
            messageId,
            visibleNoteIds,
            playingMessageId,
            notesMayLoop,
          );
          const toggleSound = (): void =>
            setPlayingMessageId((current) =>
              current === messageId ? null : messageId,
            );
          if (playback === "none") {
            return <VideoNotePlaceholder onToggleSound={toggleSound} />;
          }
          return (
            <VideoNoteAttachment
              uri={attachment.uri}
              withSound={playingMessageId === messageId}
              looping={playback === "loop"}
              onToggleSound={toggleSound}
              onFinished={() => releasePlaying(messageId)}
              onAskResend={onAskResend}
            />
          );
        }
        return (
          <VideoAttachment
            uri={attachment.uri}
            liveRecording={liveVideoStreamOf(attachment.name) !== null}
            playing={playingMessageId === messageId}
            onPlay={() => setPlayingMessageId(messageId)}
            onStop={() => releasePlaying(messageId)}
            onAskResend={onAskResend}
          />
        );
      }
    }
  }

  // Get an attachment out of Airhop and onto the device.
  //
  // Received files live in the app's private cache: cleared with the cache,
  // gone on uninstall, and invisible to every other app. Documents have the
  // share sheet (below); this is the way out for a photo or video, the thing
  // people most want to keep.
  //
  // Photos and videos go to the system gallery, which is where someone looks
  // for them. Everything else has no gallery to go to, so it gets the share
  // sheet, which can hand it to Files, a mail app, or anything else installed.
  //
  // `insideViewer`: the photo viewer is a Modal and every dialog is a
  // BottomSheet, which is another Modal at the app root. Two cannot present at
  // once (iOS shows neither, Android puts the second behind), so anything
  // needing buttons closes the viewer first, before the ask rather than after.
  // The toast is exempt: a copy of it is mounted inside the viewer.
  async function saveAttachmentToDevice(
    attachment: ChatAttachment,
    insideViewer = false,
  ): Promise<void> {
    if (attachment.type !== "image" && attachment.type !== "video") {
      await openAttachment(attachment);
      return;
    }
    if (
      insideViewer &&
      !(await MediaLibrary.getPermissionsAsync(true)).granted
    ) {
      setFullscreenImage(null);
    }
    const granted = await ensurePermission(
      () => MediaLibrary.getPermissionsAsync(true),
      () => MediaLibrary.requestPermissionsAsync(true),
      {
        label: t("chat.perm.photo_label"),
        purpose: t("chat.perm.photo_save_purpose"),
      },
    );
    if (!granted) return;
    try {
      // Asset.create, not saveToLibraryAsync.
      //
      // saveToLibraryAsync is not merely deprecated in expo-media-library: the
      // exported symbol is a stub that throws unconditionally. Inside the
      // try/catch below that failure is invisible: the user grants photo
      // permission and Save still reports "not saved".
      await MediaLibrary.Asset.create(attachment.uri);
      setToast({
        message:
          attachment.type === "video"
            ? t("chat.media.saved_videos")
            : t("chat.media.saved_photos"),
        icon: "check",
      });
    } catch {
      // A toast reaches the user in both places; the adjacent share button is
      // the way out either way.
      setToast({ message: t("chat.media.not_saved"), icon: "x-circle" });
    }
  }

  // Hand a received file to the OS so the user can view or save it. expo-sharing
  // rather than Linking.openURL, because Android blocks direct file:// URIs from
  // other apps. Sharing goes through a FileProvider and works on both platforms.
  //
  // `insideViewer`: as saveAttachmentToDevice. The native share sheet presents
  // fine over the viewer; only this app's failure dialog cannot.
  async function openAttachment(
    attachment: ChatAttachment,
    insideViewer = false,
  ): Promise<void> {
    function fail(body: TranslationKey): void {
      if (insideViewer) {
        setToast({ message: t("chat.media.cant_open"), icon: "x-circle" });
        return;
      }
      showAlert(t("chat.media.cant_open"), t(body));
    }
    try {
      if (!(await Sharing.isAvailableAsync())) {
        fail("chat.media.no_app");
        return;
      }
      await Sharing.shareAsync(attachment.uri, {
        mimeType: attachment.mimeType,
        dialogTitle: attachment.name ?? t("chat.attach.generic"),
      });
    } catch {
      fail("chat.media.open_failed");
    }
  }

  function renderTokenCard(
    token: ChatToken,
    item: ChatMessage,
  ): React.JSX.Element {
    const isMine = item.isMine;
    const paid = isMine && isSendPaid(item.id);
    const reclaimed = isMine && !paid && item.status === "reclaimed";
    const info = "info" in token ? token.info : null;
    const face = "info" in token ? token.info : token;
    return (
      <View style={styles.paymentCard}>
        <View style={styles.paymentCardHeader}>
          <Feather name="zap" size={17} color={Colors.accent} />
          <Text style={styles.paymentCardAmount}>
            {formatUnitAmount(face.amount, face.unit)}
          </Text>
        </View>
        <Text style={styles.paymentCardMint} numberOfLines={1}>
          {face.mintUrl.replace(/https?:\/\//, "")}
        </Text>
        {info?.memo ? (
          <Text style={styles.paymentCardMemo}>{info.memo}</Text>
        ) : null}
        {/* On the card, not just in message info: the amount is printed right
            above, so it would still read as money the recipient can take. */}
        {reclaimed && (
          <View style={styles.paymentCardVoid}>
            <Feather name="rotate-ccw" size={13} color={Colors.textMuted} />
            <Text style={styles.paymentCardVoidText}>
              {T("chat.ecash.reclaimed")}
            </Text>
          </View>
        )}
        {paid && (
          <View style={styles.paymentCardClaimed}>
            <Feather name="check" size={13} color={Colors.success} />
            <Text style={styles.paymentCardClaimedText}>
              {t("chat.ecash.claimed")}
            </Text>
          </View>
        )}
        {/* Nothing to claim on a token you sent: your copy of those proofs is
            already reserved against the pending send. */}
        {!isMine &&
          (isTokenClaimed(token) ? (
            <View style={styles.paymentCardClaimed}>
              <Feather name="check" size={13} color={Colors.success} />
              <Text style={styles.paymentCardClaimedText}>
                {t("chat.ecash.claimed")}
              </Text>
            </View>
          ) : info !== null && tokenLockedToOthers(info) ? (
            // Only its owner's key can spend it, so a Claim would only fail.
            <View style={styles.paymentCardVoid}>
              <Feather name="lock" size={13} color={Colors.textMuted} />
              <Text style={styles.paymentCardVoidText}>
                {t("chat.ecash.locked")}
              </Text>
            </View>
          ) : (
            <Pressable
              style={({ pressed }) => [
                styles.paymentCardClaim,
                pressed && styles.paymentCardClaimPressed,
                claimingToken !== null && styles.paymentCardClaimBusy,
              ]}
              hitSlop={hitSlopFor(PAYMENT_CLAIM_HEIGHT)}
              disabled={claimingToken !== null}
              onPress={() => void claimToken(token)}
              accessibilityRole="button"
              accessibilityLabel={t("chat.ecash.claim_amount", {
                ...amountParts(face.amount, face.unit),
              })}
            >
              <Text style={styles.paymentCardClaimText}>
                {claimingToken === token.raw
                  ? t("chat.ecash.claiming")
                  : t("chat.ecash.claim")}
              </Text>
            </Pressable>
          ))}
      </View>
    );
  }

  function revealAttachment(item: ChatMessage): void {
    setRevealedAttachments((prev) => new Set(prev).add(item.id));
  }

  // The controls renderAttachmentBubble and renderTokenCard draw, as actions a
  // screen reader can reach on the bubble (see MessageBubble). Same handlers,
  // same labels, same conditions, so the two never offer different things.
  function bubbleContentActions(
    item: ChatMessage,
    tokens: readonly ChatToken[],
  ): BubbleAction[] {
    const actions: BubbleAction[] = [];
    const attachment = item.attachment;
    const remoteMedia =
      attachment === undefined && (isDM || isGroup)
        ? parseRemoteMediaDescriptor(parseReply(item.text)?.body ?? item.text)
        : null;
    if (remoteMedia !== null && remoteMedia.kind !== "file") {
      actions.push({
        name: "media",
        label:
          remoteMedia.kind === "image"
            ? t("chat.media.tap_load_photo")
            : t("chat.media.tap_load_voice"),
        run: () =>
          void loadRemoteMedia(item.channel, item.id, remoteMedia).then(
            (result) => {
              if (result === "loaded") revealAttachment(item);
            },
          ),
        primary: true,
      });
    }
    if (attachment?.uri) {
      const id = item.id;
      const revealed =
        item.isMine || autoDownloadMedia || revealedAttachments.has(id);
      const reveal = (): void =>
        setRevealedAttachments((prev) => new Set(prev).add(id));
      const togglePlaying = (): void =>
        setPlayingMessageId((current) => (current === id ? null : id));
      const playing = playingMessageId === id;
      const onAskResend = askResendFor(attachment, item.isMine);
      if (!attachmentPresent(attachment.uri)) {
        if (onAskResend) {
          actions.push({
            name: "resend",
            label: t("chat.media.ask_resend"),
            run: onAskResend,
            primary: true,
          });
        }
      } else if (attachment.type === "image") {
        actions.push(
          revealed
            ? {
                name: "media",
                label: t("chat.media.view_full"),
                run: () => setFullscreenImage(attachment.uri),
                primary: true,
              }
            : {
                name: "media",
                label: t("chat.media.tap_load_photo"),
                run: reveal,
                primary: true,
              },
        );
      } else if (attachment.type === "voice") {
        actions.push(
          {
            name: "media",
            label: playing
              ? t("chat.media.pause_voice")
              : t("chat.media.play_voice"),
            run: togglePlaying,
            primary: true,
          },
          {
            name: "voiceBack",
            label: t("chat.media.voice_back"),
            run: () => voiceSeekers.current.get(id)?.(-VOICE_SEEK_STEP_SECS),
          },
          {
            name: "voiceForward",
            label: t("chat.media.voice_forward"),
            run: () => voiceSeekers.current.get(id)?.(VOICE_SEEK_STEP_SECS),
          },
        );
      } else if (attachment.type === "document") {
        actions.push({
          name: "media",
          label: t("chat.media.open_document", {
            name: attachment.name ?? t("chat.media.document"),
          }),
          run: () => void openAttachment(attachment),
          primary: true,
        });
      } else if (!revealed) {
        actions.push({
          name: "media",
          label: t("chat.media.tap_load_video"),
          run: reveal,
          primary: true,
        });
      } else {
        actions.push({
          name: "media",
          // A video note always plays; the action switches its sound, and is
          // named for what it will do, like the play and pause pair.
          label: isVideoNoteName(attachment.name)
            ? playing
              ? t("chat.video_note.sound_off")
              : t("chat.video_note.sound_on")
            : playing
              ? t("chat.media.pause_video")
              : t("chat.media.play_video"),
          run: togglePlaying,
          primary: true,
        });
      }
    }
    // As the card: nothing to claim on your own token, one already taken, one
    // locked to somebody else, or while another claim is in flight.
    if (!item.isMine && claimingToken === null) {
      tokens.forEach((token, i) => {
        if (isTokenClaimed(token)) return;
        if ("info" in token && tokenLockedToOthers(token.info)) return;
        const face = "info" in token ? token.info : token;
        actions.push({
          name: `claim${String(i)}`,
          label: t("chat.ecash.claim_amount", {
            ...amountParts(face.amount, face.unit),
          }),
          run: () => void claimToken(token),
        });
      });
    }
    return actions;
  }

  // A token is "claimed" once its proofs have been taken into the wallet.
  // Matched on the first proof's secret, which the store records on claim,
  // because after an online swap the proofs themselves are replaced and can no
  // longer be found in the balance.
  function isTokenClaimed(token: ChatToken): boolean {
    if (!("info" in token)) return false;
    const first = token.info.token.proofs[0]?.secret;
    return first !== undefined && claimedTokens.includes(first);
  }

  // A token message you sent carries its send's transaction ID, and the wallet
  // completes that send once the mint reports the coins spent (or you confirm
  // it landed). A token pasted in by hand has no send, so it never reads paid.
  function isSendPaid(messageId: string): boolean {
    return walletHistory.some(
      (tx) => tx.id === messageId && tx.status === "completed",
    );
  }

  // Show a date separator when consecutive messages are from different days.
  function needsDateSeparator(idx: number): boolean {
    if (idx === 0) return true;
    const cur = new Date(msgs[idx].timestampMs);
    const prev = new Date(msgs[idx - 1].timestampMs);
    return (
      cur.getDate() !== prev.getDate() ||
      cur.getMonth() !== prev.getMonth() ||
      cur.getFullYear() !== prev.getFullYear()
    );
  }

  // Date separator label, following what every messenger settles on: the two
  // days people think of by name, then the weekday while "last Tuesday" is
  // still a useful handle, then a plain date.
  //
  // The date always carries the year. Without it a thread from last July and one
  // from this July render identically, which is the one case a separator exists
  // to prevent.
  const displayName = channel.startsWith("dm:")
    ? resolveDisplayName(channel.slice(3))
    : isGroup
      ? (groupName ?? T("chat.thread.group"))
      : channel;

  return (
    // Padding, not KeyboardAvoidingView: Android is edge-to-edge, so the window
    // never shrinks for the IME and KAV's Android path (which waits for that
    // resize) leaves the compose bar buried under the keyboard. Measuring the IME
    // and padding by it works identically on both platforms. The inset is the
    // keyboard height minus the bottom safe-area, because the thread already
    // sits above the nav bar inside the app's root SafeAreaView.
    <View style={[styles.container, { paddingBottom: keyboardInset }]}>
      <View style={styles.header}>
        <Pressable
          onPress={selecting ? clearSelection : onBack}
          style={styles.backButton}
          hitSlop={HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel={
            selecting
              ? T("chat.select.cancel")
              : backUnreadCount > 0
                ? tPlural("chat.thread.go_back_unread", backUnreadCount)
                : T("chat.thread.go_back")
          }
        >
          <Feather
            name={selecting ? "x" : chevronBack}
            size={24}
            color={Colors.textPrimary}
          />
          {!selecting && backUnreadCount > 0 && (
            <UnreadBadge
              count={backUnreadCount}
              variant="ring"
              style={styles.backBadge}
            />
          )}
        </Pressable>

        {/* The count replaces the title while selecting: it is the one place
            with room, and opening the info sheet would lose the picks. */}
        {selecting ? (
          <View style={styles.headerCenter}>
            <Text style={styles.channelTitle} numberOfLines={1}>
              {TP("chat.select.count", selectedIds.size)}
            </Text>
          </View>
        ) : (
          <Pressable
            style={styles.headerCenter}
            onPress={() => {
              if (!isDM) setShowChannelInfo(true);
              else setShowDMInfo(true);
            }}
            accessibilityRole="button"
            // The relay glyph is silent, so the label says what it shows.
            accessibilityLabel={t("chat.thread.view_info", {
              name: dmWithRelay
                ? t("mesh.peer.relay_named", { name: displayName })
                : isDM
                  ? displayName
                  : channel,
            })}
          >
            {isDM ? (
              // DM: avatar + name, right after the back arrow.
              <View style={styles.headerDmId}>
                {dmWithRelay ? (
                  <RelayGlyph
                    size={28}
                    presence={isDMPeerOnline ? "online" : "offline"}
                  />
                ) : (
                  <Avatar
                    username={resolveDisplayName(channel.slice(3))}
                    peerID={channel.slice(3)}
                    size={28}
                    presence={isDMPeerOnline ? "online" : "offline"}
                  />
                )}
                <Text style={styles.channelTitle} numberOfLines={1}>
                  {displayName}
                </Text>
              </View>
            ) : (
              <>
                <Text style={styles.channelTitle} numberOfLines={1}>
                  {isGroup ? displayName : channelLabel}
                </Text>
                {/* Named in the info sheet's scope-tag words, since a bare
                    member count says nothing about who can read it. */}
                <Text style={styles.headerSubtitle} numberOfLines={1}>
                  {isGroup
                    ? TP("chat.group_members", memberCount)
                    : channelSubtitle}
                </Text>
              </>
            )}
          </Pressable>
        )}

        {/* The chat's timer, shown while it is on, and the way to change it
            without opening the info sheet. */}
        {isMeshDM && !dmWithRelay && !selecting && dmTimerDays > 0 && (
          <Pressable
            style={({ pressed }) => [
              styles.headerAction,
              pressed && styles.headerActionPressed,
            ]}
            onPress={() => setPickingTimer(true)}
            hitSlop={hitSlopFor(HEADER_ICON_SIZE)}
            accessibilityRole="button"
            accessibilityLabel={T("settings.general.message_retention")}
            accessibilityValue={{
              text: TP("settings.general.retention_days", dmTimerDays),
            }}
          >
            <Feather name="watch" size={18} color={Colors.textSecondary} />
          </Pressable>
        )}

        {/* Separate circles, as on the Chats header: a joined track reads as
            one control, and these do two unrelated things. */}
        {!isDM && !isGroup && !selecting && (
          <View style={styles.headerActions}>
            <Pressable
              style={({ pressed }) => [
                styles.headerAction,
                pressed && styles.headerActionPressed,
              ]}
              onPress={openNotices}
              hitSlop={hitSlopFor(HEADER_ICON_SIZE)}
              accessibilityRole="button"
              accessibilityLabel={
                unseenNotices > 0
                  ? tPlural("chat.thread.notices_new", unseenNotices)
                  : T("chat.thread.notices")
              }
            >
              <MaterialDesignIcons
                name="bulletin-board"
                size={18}
                color={Colors.textSecondary}
              />
              {unseenNotices > 0 && <View style={styles.noticeDot} />}
            </Pressable>
            {/* Private channels only: the link carries the key, so it is the
                only way in. */}
            {isPrivate && (
              <Pressable
                style={({ pressed }) => [
                  styles.headerAction,
                  pressed && styles.headerActionPressed,
                ]}
                onPress={handleInvite}
                hitSlop={hitSlopFor(HEADER_ICON_SIZE)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.thread.invite")}
              >
                <Feather
                  name="user-plus"
                  size={18}
                  color={Colors.textSecondary}
                />
              </Pressable>
            )}
          </View>
        )}
      </View>

      {/* The Mesh tab's banner, scoped to this room: the channel still works,
          and the one tap that widens it is here rather than in Settings. */}
      {showLocationOff && (
        <MeshStatusBar
          banners={[locationOffBanner(T("chat.thread.location_off"))]}
          onAction={() => void turnOnLocation()}
        />
      )}

      {/* Transport-honest: if the internet still reaches them, say so rather
          than imply delivery waits on Bluetooth range. */}
      {isDM && !isDMPeerOnline && (
        <View style={styles.peerOfflineBanner}>
          <Feather
            name={dmInternetReachable ? "globe" : "wifi-off"}
            size={12}
            color={Colors.textMuted}
          />
          <Text style={styles.peerOfflineBannerText}>
            {dmInternetReachable
              ? T("chat.thread.not_in_range")
              : T("chat.thread.not_nearby")}
          </Text>
        </View>
      )}

      {/* Wrapped so the jump-to-latest pill floats over the list rather than
          shoving the compose bar as it comes and goes. */}
      <View style={styles.listWrap}>
        <FlatList
          ref={listRef}
          data={msgs}
          keyExtractor={(item) => item.id}
          // Keep a long thread cheap to update: render fewer rows per batch and
          // keep a smaller window mounted, so a keyboard toggle or a new message
          // doesn't churn the whole list. The bubble itself is memoized.
          initialNumToRender={20}
          maxToRenderPerBatch={12}
          windowSize={11}
          updateCellsBatchingPeriod={50}
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
          // Hold the reader's place when rows are removed above them. A full
          // thread trims its oldest message for each new one, so in a busy
          // room someone reading back has the ground move under them every
          // time a message arrives. Pinning the first visible row is React
          // Native's own answer for chat lists.
          //
          // `autoscrollToTopThreshold` is deliberately unset: that is the part
          // that scrolls on its own, and where the view goes is decided by
          // resolveThreadScroll. This prop only stops content shifting.
          maintainVisibleContentPosition={{ minIndexForVisible: 1 }}
          renderItem={({ item, index }) => {
            // A 1:1 thread names the other person in its header, so a name on
            // every received bubble only repeats it, and would repeat whatever
            // name the message was stored under rather than the current one.
            const showAvatar = !item.isMine && !isDM;
            // A run also restarts after a date line, a system row or an
            // emote, so the bubble under one still says who wrote it.
            const prev = index === 0 ? undefined : msgs[index - 1];
            const isFirstFromSender =
              prev === undefined ||
              prev.senderID !== item.senderID ||
              prev.isSystem === true ||
              (prev.attachment === undefined &&
                emoteLine(prev.text, prev.senderNickname) !== null) ||
              needsDateSeparator(index);
            // Only rows this phone wrote render as a system row, never text
            // sniffed here. A peer's screenshot notice is one of them only
            // because `inboundText` matched it exactly, naming its sender, when
            // it was stored: a phrase anyone can type must not become Airhop's
            // voice, and "I took a screenshot of the map" stays a message.
            const isSystemRow = item.isSystem === true;

            if (isSystemRow) {
              // An urgent board line points at the Notices sheet, so it opens it.
              const isUrgentNotice =
                item.systemKey?.startsWith("chat.board.urgent") === true;
              return (
                <View>
                  {needsDateSeparator(index) && (
                    <View style={styles.dateSeparator}>
                      <View style={styles.dateLine} />
                      <UpperText style={styles.dateLabel}>
                        {formatDateSeparator(item.timestampMs)}
                      </UpperText>
                      <View style={styles.dateLine} />
                    </View>
                  )}
                  <Pressable
                    style={({ pressed }) => [
                      styles.systemRow,
                      pressed && styles.pressed,
                    ]}
                    onPress={isUrgentNotice ? openNotices : undefined}
                    disabled={!isUrgentNotice}
                    accessibilityRole={isUrgentNotice ? "button" : undefined}
                  >
                    <Feather
                      name={systemRowIcon(item.systemKey)}
                      size={12}
                      color={Colors.textMuted}
                    />
                    <Text style={styles.systemRowText}>
                      {messageText(item)}
                    </Text>
                  </Pressable>
                </View>
              );
            }

            // IRC-style emote (/hug, /slap): a real message wrapped in "* ... *",
            // rendered centered and italic like an action rather than a bubble.
            const emote =
              item.isSystem !== true && item.attachment === undefined
                ? emoteLine(item.text, item.senderNickname)
                : null;
            if (emote !== null) {
              // A bitchat peer can react to an emote like any message, so its
              // chips show, centered under the line.
              const emoteReactions = reactionSummary.reactionsByMessageID.get(
                item.id,
              );
              return (
                <View>
                  {needsDateSeparator(index) && (
                    <View style={styles.dateSeparator}>
                      <View style={styles.dateLine} />
                      <UpperText style={styles.dateLabel}>
                        {formatDateSeparator(item.timestampMs)}
                      </UpperText>
                      <View style={styles.dateLine} />
                    </View>
                  )}
                  {/* A message like any other: held for its menu, so it can be
                      reacted to, replied to, or its sender blocked. */}
                  <Pressable
                    style={[
                      styles.systemRow,
                      selecting && styles.emoteRowSelecting,
                    ]}
                    onPress={selecting ? () => toggleSelected(item) : undefined}
                    onLongPress={() => {
                      held();
                      if (selecting) toggleSelected(item);
                      else handleLongPressMessage(item);
                    }}
                    delayLongPress={LONG_PRESS_MS}
                    accessibilityRole={selecting ? "checkbox" : undefined}
                    accessibilityState={
                      selecting
                        ? { checked: selectedIds.has(item.id) }
                        : undefined
                    }
                    // While selecting, a tap toggles the row and the menu waits.
                    accessibilityActions={
                      selecting
                        ? undefined
                        : [
                            {
                              name: "longpress",
                              label: T("chat.bubble.more_options"),
                            },
                          ]
                    }
                    onAccessibilityAction={
                      selecting ? undefined : () => handleLongPressMessage(item)
                    }
                  >
                    {selecting && (
                      <SelectCheck
                        selected={selectedIds.has(item.id)}
                        style={styles.emoteCheck}
                      />
                    )}
                    <Text style={styles.emoteText}>{emote}</Text>
                  </Pressable>
                  {emoteReactions !== undefined &&
                    emoteReactions.length > 0 && (
                      <View style={styles.emoteReactions}>
                        <ReactionChips
                          reactions={emoteReactions}
                          isMine={false}
                          onToggle={
                            selecting
                              ? undefined
                              : (emoji) => handleReact(item, emoji)
                          }
                        />
                      </View>
                    )}
                </View>
              );
            }

            // Compute the token list once and suppress raw text when the
            // entire message is a Cashu token (no extra prose).
            const tokens = mayContainToken(item.text)
              ? findChatTokens(item.text, keysetRefs)
              : [];
            // A reply's quote is not part of what it pays.
            const body = parseReply(item.text)?.body ?? item.text;
            const isPureToken =
              tokens.length > 0 && tokens[0]!.raw.trim() === body.trim();

            // What the render props below will draw for this row beyond the
            // message itself; see MessageBubble's `renderState`. `claimingToken`
            // is not compared per-token, since every claim button is disabled
            // while any swap is in flight.
            const renderState = [
              revealedAttachments.has(item.id) ? "reveal" : "",
              playingMessageId === item.id ? "play" : "",
              videoNotePlayback(
                item.id,
                visibleNoteIds,
                playingMessageId,
                notesMayLoop,
              ),
              autoDownloadMedia ? "auto" : "",
              tokens.length === 0
                ? ""
                : item.isMine
                  ? isSendPaid(item.id)
                    ? "paid"
                    : ""
                  : `${claimingToken ?? ""}#${tokens.filter(isTokenClaimed).length}`,
              // A card priced from metadata redraws once its keyset arrives.
              String(tokens.filter((token) => "info" in token).length),
            ].join("|");

            return (
              <View>
                {needsDateSeparator(index) && (
                  <View style={styles.dateSeparator}>
                    <View style={styles.dateLine} />
                    <UpperText style={styles.dateLabel}>
                      {formatDateSeparator(item.timestampMs)}
                    </UpperText>
                    <View style={styles.dateLine} />
                  </View>
                )}
                <MessageBubble
                  item={item}
                  showAvatar={showAvatar}
                  isFirstFromSender={isFirstFromSender}
                  tokens={tokens}
                  isPureToken={isPureToken}
                  renderToken={(token) => renderTokenCard(token, item)}
                  renderAttachment={(attachment) =>
                    renderAttachmentBubble(attachment, item.id, item.isMine)
                  }
                  renderState={renderState}
                  formatTime={formatClockTime}
                  onLongPress={handleLongPressMessage}
                  selecting={selecting}
                  selected={selectedIds.has(item.id)}
                  onToggleSelect={toggleSelected}
                  onOpenLiveVideo={openLiveViewer}
                  contentActions={(row) => bubbleContentActions(row, tokens)}
                  onRetry={handleRetryMessage}
                  onPressSender={isDM ? handlePressDMSender : handlePressSender}
                  highlighted={item.id === highlightedMessageId}
                  reactions={reactionSummary.reactionsByMessageID.get(item.id)}
                  onReact={canReactTo(item) ? handleReact : undefined}
                  onPressQuote={
                    quotedTargets.has(item.id) ? handlePressQuote : undefined
                  }
                  remoteMediaLoad={
                    isDM || isGroup
                      ? item.isMine ||
                        (autoDownloadMedia &&
                          remoteMediaTrusted &&
                          item.viaGeohash === undefined)
                        ? "auto"
                        : "tap"
                      : undefined
                  }
                  onRemoteMediaLoaded={revealAttachment}
                />
              </View>
            );
          }}
          onScroll={handleListScroll}
          // The reader taking hold of the list ends the landing: from here on
          // their position is theirs, and only being at the bottom brings the
          // thread along with new messages.
          onScrollBeginDrag={() => {
            landingRef.current = false;
          }}
          // 16ms would fire this every frame; 100 is plenty to know which end of
          // the thread someone is reading, and costs a fraction as much.
          scrollEventThrottle={100}
          onContentSizeChange={() => {
            // Suppressed while a search-result message is flashed: a stray
            // content-size event (e.g. an image finishing layout) would
            // otherwise yank the view back to the bottom mid-flash.
            if (highlightedMessageId || msgs.length === 0) return;

            // Did the thread gain a message, or is the list only measuring
            // itself? That is the whole question here, and the rule that
            // answers it lives in resolveThreadScroll.
            const countChanged = msgs.length !== msgCountRef.current;
            msgCountRef.current = msgs.length;
            // Consumed here, not left set: it describes this one measurement,
            // and a send that has already been followed must not also claim the
            // next image that finishes loading.
            const ownMessage = ownSendRef.current;
            ownSendRef.current = false;
            if (ownMessage) unreadLandingRef.current = null;
            if (landingRef.current && landOnFirstUnread() !== -1) {
              scheduleLandingSettle();
              return;
            }

            const scroll = resolveThreadScroll({
              landing: landingRef.current,
              atBottom: atBottomRef.current,
              countChanged,
              ownMessage,
            });
            if (scroll === "none") return;
            listRef.current?.scrollToEnd({ animated: scroll === "animated" });
            // Keep the flag honest: content that grew between our scroll and
            // the throttled scroll event it triggers would otherwise report the
            // reader as having moved away from a bottom they never left.
            if (landingRef.current) {
              atBottomRef.current = true;
              // This event is the only thing driving the landing, so the landing
              // would otherwise end wherever the last one happened to leave it.
              // Re-arm the check instead: it runs once the batches stop coming.
              scheduleLandingSettle();
            }
          }}
          onScrollToIndexFailed={(info) => {
            // Bubble heights vary (attachments/tokens/multi-line text), so
            // scrollToIndex can fail before layout has measured that far.
            // Jump to the estimated offset, then retry once layout catches up,
            // a few times at most: each jump renders the rows around it, so
            // the estimate closes in. A landing on the first unread needs no
            // timer: the rows that jump renders re-place it as they measure.
            const unreadLanding =
              landingRef.current && unreadLandingRef.current != null;
            const target = scrollTargetRef.current;
            if (!unreadLanding && (target === null || target.retries <= 0)) {
              return;
            }
            listRef.current?.scrollToOffset({
              offset: info.averageItemLength * info.index,
              animated: false,
            });
            if (unreadLanding || target === null) return;
            target.retries--;
            setTimeout(() => {
              if (scrollTargetRef.current !== target) return;
              const index = msgs.findIndex((m) => m.id === target.id);
              if (index !== -1) {
                listRef.current?.scrollToIndex({
                  index,
                  animated: true,
                  viewPosition: 0.3,
                });
              }
            }, 100);
          }}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>{T("chat.thread.empty")}</Text>
              <Text style={styles.emptySubtitle}>
                {isDM
                  ? T("chat.thread.empty_desc")
                  : t("chat.thread.say_something", {
                      // Never the raw store key: a group's key is
                      // "group:<id>", which would read as "Say something
                      // in group:7920...". Same label the header shows.
                      channel: isGroup ? displayName : channelLabel,
                    })}
              </Text>
            </View>
          }
          ListFooterComponent={<View style={styles.listFooter} />}
          contentContainerStyle={styles.list}
        />

        {/* The other half of not auto-scrolling. Badged with what has arrived
            since, because that count is the reason to take the trip. */}
        {showJumpToLatest && msgs.length > 0 && (
          <Pressable
            style={({ pressed }) => [
              styles.jumpToLatest,
              pressed && styles.jumpToLatestPressed,
            ]}
            onPress={jumpToLatest}
            hitSlop={hitSlopFor(JUMP_BUTTON_SIZE)}
            accessibilityRole="button"
            accessibilityLabel={
              newWhileAway > 0
                ? tPlural("chat.thread.jump_latest_new", newWhileAway)
                : T("chat.thread.jump_latest")
            }
          >
            <Feather name="chevron-down" size={20} color={Colors.textPrimary} />
            {newWhileAway > 0 && (
              <UnreadBadge
                count={newWhileAway}
                variant="ring"
                style={styles.jumpBadge}
              />
            )}
          </Pressable>
        )}
      </View>

      {/* Outranks the other composer notices: a stop about to be hit is more
          urgent than why the last message queued. */}
      {showDraftCounter && !selecting && (
        <View style={styles.dmStatusBar}>
          <Feather name="edit-3" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {draftLeft! > 0
              ? TP("chat.thread.length_left", draftLeft!)
              : T("chat.thread.length_full")}
          </Text>
        </View>
      )}

      {/* No route to this person, and waiting will not make one. Said before
          the first send, or the queue holds a message for a week and then calls
          it failed. Outranks every other DM notice: those explain a slow route,
          this one says there is none. */}
      {dmKeyless && !showDraftCounter && !selecting && (
        <View style={styles.dmStatusBar}>
          <Feather name="alert-circle" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>{T("chat.thread.no_keys")}</Text>
        </View>
      )}

      {/* Sending still works and receiving does not, so the line is about them
          reaching us. Swapping codes replaces the pseudonym with durable keys. */}
      {leftGeoCell && !dmKeyless && !showDraftCounter && !selecting && (
        <View style={styles.dmStatusBar}>
          <Feather name="map-pin" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>{T("chat.thread.left_cell")}</Text>
        </View>
      )}

      {/* Below the three above: each names a reason, and this one only reports
          the transport's silence. */}
      {unconfirmedFrom !== null &&
        !dmKeyless &&
        !leftGeoCell &&
        !needsInternet &&
        !showDraftCounter &&
        !selecting && (
          <View style={styles.dmStatusBar}>
            <Feather name="clock" size={12} color={Colors.textMuted} />
            <Text style={styles.dmStatusText}>
              {T("chat.thread.unconfirmed_since", {
                date: formatLongDate(unconfirmedFrom),
              })}
            </Text>
          </View>
        )}

      {/* Standing, so the limit is clear before anything is typed; hidden
          while a per-send hint is up, so the two never stack. */}
      {!dmKeyless &&
        !leftGeoCell &&
        needsInternet &&
        dmStatus === null &&
        !showDraftCounter &&
        !selecting && (
          <View style={styles.dmStatusBar}>
            <Feather name="wifi-off" size={12} color={Colors.textMuted} />
            <Text style={styles.dmStatusText}>
              {/* The DM needs its own line: the channel wording promises a
                  Bluetooth fallback a per-cell pseudonym does not have. */}
              {isDM
                ? T("chat.thread.geo_dm_needs_internet")
                : isManualGeo
                  ? T("chat.thread.cell_needs_internet")
                  : T("chat.thread.channel_needs_internet")}
            </Text>
          </View>
        )}

      {/* Per-send hints. "queued": a DM is held for later retry. "gateway": a
          nearby peer is taking a channel post to the internet for us.
          "no-reach": no peers, no live cell and no gateway, so it went
          nowhere. */}
      {isDM && dmStatus === "queued" && (
        <View style={styles.dmStatusBar}>
          <Feather name="clock" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>{T("chat.thread.no_route")}</Text>
        </View>
      )}
      {/* Their texts go multi-hop or over the internet; a file only ever takes
          a direct link, so say so rather than leave a bare red bubble. */}
      {isDM && dmStatus === "media-far" && (
        <View style={styles.dmStatusBar}>
          <Feather name="bluetooth" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.attach_note")}
          </Text>
        </View>
      )}
      {isDM && dmStatus === "media-tor" && (
        <View style={styles.dmStatusBar}>
          <Feather name="shield" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>{T("chat.thread.media_tor")}</Text>
        </View>
      )}
      {isDM && dmStatus === "media-securing" && (
        <View style={styles.dmStatusBar}>
          <Feather name="lock" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.media_securing")}
          </Text>
        </View>
      )}
      {isDM && dmStatus === "media-unsupported" && (
        <View style={styles.dmStatusBar}>
          <Feather name="lock" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.media_unsupported")}
          </Text>
        </View>
      )}
      {!isDM && dmStatus === "gateway" && (
        <View style={styles.dmStatusBar}>
          <Feather name="radio" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.via_gateway")}
          </Text>
        </View>
      )}
      {!isDM && dmStatus === "group-queued" && (
        <View style={styles.dmStatusBar}>
          <Feather name="clock" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.group_queued")}
          </Text>
        </View>
      )}

      {/* We no longer hold this group's key, so nothing can be sent or read.
          Distinct from "nobody nearby": walking around will not fix it. */}
      {!isDM && dmStatus === "no-group-key" && (
        <View style={styles.dmStatusBar}>
          <Feather name="lock" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {T("chat.thread.no_group_key")}
          </Text>
        </View>
      )}
      {!isDM && dmStatus === "no-reach" && (
        <View style={styles.dmStatusBar}>
          <Feather name="alert-circle" size={12} color={Colors.textMuted} />
          <Text style={styles.dmStatusText}>
            {needsInternet
              ? T("chat.thread.no_reach_offline")
              : T("chat.thread.no_reach")}
          </Text>
        </View>
      )}

      <AppModal
        visible={fullscreenImage !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setFullscreenImage(null)}
      >
        <Pressable
          style={styles.fullscreenBackdrop}
          onPress={() => setFullscreenImage(null)}
          // A tap-anywhere dismiss for sighted users. As an accessible element
          // it would fold the photo and its Save and Share into one node; the
          // Close button is the screen reader's way out.
          accessible={false}
        >
          {fullscreenImage !== null && (
            <Image
              source={{ uri: fullscreenImage }}
              style={styles.fullscreenImage}
              resizeMode="contain"
              accessibilityLabel={T("chat.media.photo")}
            />
          )}
          {/* At the start, as on every other full-screen view. */}
          <Pressable
            style={({ pressed }) => [
              styles.fullscreenButton,
              styles.fullscreenClose,
              { top: insets.top + Spacing.sm },
              pressed && styles.fullscreenButtonPressed,
            ]}
            onPress={() => setFullscreenImage(null)}
            accessibilityRole="button"
            accessibilityLabel={T("chat.media.close_photo")}
          >
            <Feather name="x" size={22} color={Colors.onStatus} />
          </Pressable>
          {/* Both act on the file as it arrived, untouched. */}
          {fullscreenImage !== null && (
            <View
              style={[
                styles.fullscreenActions,
                { bottom: insets.bottom + Spacing.xl },
              ]}
            >
              <Pressable
                style={({ pressed }) => [
                  styles.fullscreenButton,
                  pressed && styles.fullscreenButtonPressed,
                ]}
                onPress={() =>
                  void saveAttachmentToDevice(
                    { type: "image", uri: fullscreenImage },
                    true,
                  )
                }
                accessibilityRole="button"
                accessibilityLabel={T("chat.media.save_photo")}
              >
                <Feather name="download" size={22} color={Colors.onStatus} />
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.fullscreenButton,
                  pressed && styles.fullscreenButtonPressed,
                ]}
                onPress={() =>
                  void openAttachment(
                    { type: "image", uri: fullscreenImage },
                    true,
                  )
                }
                accessibilityRole="button"
                accessibilityLabel={T("chat.media.share_photo")}
              >
                <Feather name="share" size={22} color={Colors.onStatus} />
              </Pressable>
            </View>
          )}
          {/* Inside the Modal: a toast in the thread below would sit behind
              this viewer, and the save would look like it did nothing. Lifted
              clear of the buttons. */}
          <Toast
            message={toast?.message ?? null}
            icon={toast?.icon}
            onHide={() => setToast(null)}
            bottomOffset={insets.bottom + Spacing.xl + MIN_TOUCH + Spacing.base}
          />
        </Pressable>
      </AppModal>

      {videoNote.overlay}

      {liveStudio !== null && (
        <LiveVideoStudio
          channel={channel}
          audienceName={isDM ? displayName : null}
          micAllowed={liveStudio.micAllowed}
          onClose={() => setLiveStudio(null)}
          onFinished={handleLiveFinished}
          onToast={(message) => setToast({ message, icon: "video" })}
        />
      )}

      {liveViewer !== null && (
        <LiveVideoViewer
          target={liveViewer.target}
          senderName={liveViewer.senderName}
          // Its own claim, not the row's: under the row's id, a replay would
          // also start the inline player for the same recording.
          replayPlaying={
            playingMessageId === viewerReplayKey(liveViewer.target.rowID)
          }
          onReplayPlay={() =>
            setPlayingMessageId(viewerReplayKey(liveViewer.target.rowID))
          }
          onReplayStop={() =>
            releasePlaying(viewerReplayKey(liveViewer.target.rowID))
          }
          onClose={() => {
            // The replay's player goes with the viewer, so its claim on the
            // speaker goes too.
            releasePlaying(viewerReplayKey(liveViewer.target.rowID));
            setLiveViewer(null);
          }}
        />
      )}

      <Toast
        message={toast?.message ?? null}
        icon={toast?.icon}
        onHide={() => setToast(null)}
        bottomOffset={88}
      />

      <TransferProgressList channel={channel} />

      {/* Keyed by message id, so a rapid second send remounts the pill and its
          countdown restarts in step with the new hold. */}
      {heldMessage && (
        <UndoSendPill
          key={heldMessage.id}
          onUndo={undoSend}
          Colors={Colors}
          durationMs={undoSendSeconds * 1000}
        />
      )}

      {/* Inserts with a trailing space, so a DM can send straight away and a
          channel is ready for the @name. */}
      {!selecting && slashMatches.length > 0 && (
        <View style={styles.mentionBar}>
          <ScrollView
            style={styles.mentionList}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {slashMatches.map((c) => (
              <Pressable
                key={c.cmd}
                style={styles.slashRow}
                onPress={() => setDraft(`/${c.cmd} `)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.cmd.a11y", {
                  cmd: c.cmd,
                  hint: T(c.hintKey),
                })}
              >
                <Text style={styles.slashEmoji}>{c.emoji}</Text>
                <View style={styles.slashText}>
                  <Text style={styles.slashCmd}>/{c.cmd}</Text>
                  <Text style={styles.slashHint}>{T(c.hintKey)}</Text>
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {mentionMatches.length > 0 && (
        <View style={styles.mentionBar}>
          <ScrollView
            style={styles.mentionList}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {mentionMatches.map((c) => (
              <Pressable
                key={c.id}
                style={styles.mentionRow}
                onPress={() => {
                  const next = applyMention(draft, c.nickname, mentionCaret);
                  setDraft(next.text);
                  setCaret(next.caret);
                  // After the new text lands, or the field puts the caret at
                  // its end.
                  requestAnimationFrame(() =>
                    composerRef.current?.setSelection(next.caret, next.caret),
                  );
                }}
                accessibilityRole="button"
                accessibilityLabel={t("chat.thread.mention", {
                  name: c.nickname,
                })}
              >
                <Avatar username={c.nickname} peerID={c.id} size={28} />
                <Text style={styles.mentionName} numberOfLines={1}>
                  {c.nickname}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Only while bridging: it keeps a single message radio-only. */}
      {channel === BRIDGE_CHANNEL && bridgeEnabled && !selecting && (
        <Pressable
          style={styles.nearbyOnlyRow}
          onPress={() => setNearbyOnly((v) => !v)}
          accessibilityRole="switch"
          accessibilityState={{ checked: nearbyOnly }}
          accessibilityLabel={T("chat.bridge.nearby_only")}
        >
          <Feather
            name={nearbyOnly ? "bluetooth" : "globe"}
            size={13}
            color={nearbyOnly ? Colors.textPrimary : Colors.textMuted}
          />
          <Text
            style={[
              styles.nearbyOnlyText,
              nearbyOnly && { color: Colors.textPrimary },
            ]}
          >
            {nearbyOnly
              ? T("chat.bridge.nearby_label")
              : T("chat.bridge.bridging_label")}
          </Text>
        </Pressable>
      )}

      {/* At the bottom, so Forward is under the thumb like the send button. */}
      {selecting && (
        <View style={styles.selectBar}>
          <Pressable
            style={({ pressed }) => [
              styles.selectForward,
              pressed && styles.selectForwardPressed,
            ]}
            onPress={() => setShowBulkForward(true)}
            accessibilityRole="button"
            accessibilityLabel={TP("chat.select.forward", selectedIds.size)}
          >
            <Feather
              name="corner-up-right"
              size={17}
              color={Colors.textInverse}
            />
            <Text style={styles.selectForwardText}>
              {TP("chat.select.forward", selectedIds.size)}
            </Text>
          </Pressable>
        </View>
      )}

      {/* Red in both directions: the accent is near-black or near-white, so an
          accent-tinted LIVE reads as ordinary chrome. The two states never
          appear at once, so nothing needs a second color. */}
      {!selecting &&
        liveTalker !== null &&
        !isPTTActive &&
        !isRecording &&
        !isTalkingLive && (
          <View
            style={styles.liveIncomingRow}
            accessibilityRole="alert"
            accessibilityLabel={
              liveTalkers.length > 1
                ? TP("chat.voice.live_speaking_count", liveTalkers.length)
                : T("chat.voice.live_speaking", { name: liveTalker })
            }
          >
            <LiveBadge />
            <Text style={styles.liveIncomingName} numberOfLines={1}>
              {liveTalkers.length > 1
                ? TP("chat.voice.live_speaking_count", liveTalkers.length)
                : T("chat.voice.live_speaking", { name: liveTalker })}
            </Text>
            {/* A still badge looks the same whether someone is speaking or the
                link died mid-sentence; this meter is the difference. One voice
                however many are named: only the floor holder is played. */}
            <VoiceWave
              levels={waveLevels}
              maxHeight={WAVE_INCOMING_MAX_HEIGHT}
              color={Colors.danger}
              style={styles.liveIncomingWave}
            />
          </View>
        )}

      {/* The compose row and the recording bar under it, measured as one: a
          video note's camera stops above both. */}
      <View onLayout={(e) => setComposeAreaHeight(e.nativeEvent.layout.height)}>
        {!selecting && !composerHidden && replyTarget !== null && (
          <ReplyBanner
            name={replyTarget.senderNickname}
            snippet={quote?.snippet ?? ""}
            onDismiss={() => setReplyTo(null)}
          />
        )}
        {!selecting && invitePending && (
          <GroupInviteBar channel={channel} onDeclined={onBack} />
        )}
        {!selecting && groupRemoved && !inviteWithdrawn && (
          <GroupRemovedBar
            channel={channel}
            name={displayName}
            onLeft={onBack}
          />
        )}
        {!selecting && !composerHidden && (
          <View
            style={[
              styles.composeBar,
              replyTarget !== null && styles.composeBarUnderBanner,
            ]}
          >
            {/* Attach. Always present, grayed where media cannot be delivered, so
            the bar keeps its shape and the reason is one tap away. */}
            <Pressable
              style={[
                styles.attachButton,
                !mediaAllowed && styles.composeDisabled,
              ]}
              onPress={mediaAllowed ? handleAttach : explainMediaBlocked}
              hitSlop={hitSlopFor(COMPOSE_ATTACH_SIZE)}
              accessibilityRole="button"
              accessibilityLabel={
                mediaAllowed
                  ? T("chat.attach.file")
                  : T("chat.attach.unavailable")
              }
              accessibilityState={{ disabled: !mediaAllowed }}
            >
              <Feather name="plus" size={20} color={Colors.textMuted} />
            </Pressable>
            <TextInput
              ref={composerRef}
              style={styles.input}
              value={draft}
              onChangeText={handleDraftChange}
              onSelectionChange={(e) => {
                const { start, end } = e.nativeEvent.selection;
                setCaret(
                  !draft.includes("@") ? null : start === end ? start : "range",
                );
              }}
              placeholder={T("chat.thread.message_placeholder")}
              placeholderTextColor={Colors.textMuted}
              multiline
              // A character ceiling over every conversation, on top of the byte
              // budget that additionally clamps DMs in handleDraftChange. Kept so
              // a runaway paste cannot build a packet nothing will carry.
              maxLength={2000}
              // Autocorrect, spellcheck and capitalization stay at the platform
              // defaults. A switch here would promise more than it can deliver:
              // the learned dictionary belongs to the OS, so turning it off only
              // stops future learning in this one field.
              // Return starts a new line and the arrow sends, on a hardware
              // keyboard too. Sending on Return leaves no way to write a second
              // paragraph, and blurring on submit drops the keyboard after every
              // message, when the next one is usually on its way.
              submitBehavior="newline"
              selectionColor={Colors.selection}
              // The placeholder is the only thing naming this field, and it vanishes
              // the moment there is a draft.
              accessibilityLabel={T("chat.thread.message")}
            />

            {draft.trim().length > 0 ? (
              <Pressable
                style={({ pressed }) => [
                  styles.sendButton,
                  pressed && styles.accentPressed,
                ]}
                onPress={handleSend}
                hitSlop={hitSlopFor(COMPOSE_BUTTON_SIZE)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.thread.send")}
              >
                <Feather name="arrow-up" size={18} color={Colors.textInverse} />
              </Pressable>
            ) : !micAllowed ? (
              // Voice is media, so it is off wherever attachments are, and it says
              // so the same way rather than leaving a gap in the bar.
              <Pressable
                style={[styles.pttButton, styles.composeDisabled]}
                onPress={explainMicBlocked}
                hitSlop={hitSlopFor(COMPOSE_BUTTON_SIZE)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.voice.unavailable")}
                accessibilityState={{ disabled: true }}
              >
                <Feather name="mic" size={16} color={Colors.textMuted} />
              </Pressable>
            ) : (
              // PTT button: hold to talk, slide back to cancel. The video note
              // sits beside it while nothing is being said.
              micAllowed && (
                <>
                  {mediaAllowed &&
                    !isRecording &&
                    !isTalkingLive &&
                    videoNote.button}
                  <GestureDetector gesture={talkGesture}>
                    {/* A padded wrapper, not `hitSlop`: gesture handlers ignore
                    it, so the 44pt target must be a real view. The negative
                    margin gives those points back to the layout. */}
                    <View
                      style={styles.pttTarget}
                      // Inert while the bar owns the recording. A press here would
                      // otherwise start a second recorder over the one already
                      // running and, worse, send it on release: the gesture's
                      // finalize has no way to tell a press that did nothing from a
                      // release that meant something. The bar's Send and X are the
                      // controls in this state, under a screen reader too.
                      pointerEvents={
                        handsFreeRecording || videoNote.active ? "none" : "auto"
                      }
                      accessible
                      accessibilityRole="button"
                      accessibilityLabel={
                        liveTalker !== null
                          ? T("chat.thread.someone_talking", {
                              hold: liveAvailable
                                ? T("chat.voice.hold_live")
                                : T("chat.voice.hold_record"),
                              name: liveTalker,
                            })
                          : liveAvailable
                            ? T("chat.voice.hold_live")
                            : T("chat.voice.hold_record")
                      }
                      // A hold-and-slide cannot be performed with a screen reader
                      // on, so this is a start/stop toggle there. No cancel: a
                      // gesture that exists only as a distance has no accessible
                      // form.
                      accessibilityHint={T("chat.voice.a11y_toggle")}
                      // The double tap arrives differently on each platform;
                      // see screen-reader-actions.ts.
                      accessibilityActions={activateOnly(Platform.OS)}
                      onAccessibilityTap={toggleTalkFromScreenReader}
                      onAccessibilityAction={(event) => {
                        if (event.nativeEvent.actionName === "activate") {
                          toggleTalkFromScreenReader();
                        }
                      }}
                    >
                      <Animated.View
                        style={[
                          styles.pttButton,
                          isPTTActive && styles.pttButtonActive,
                          // Somebody else has the floor. The button still works: a
                          // mesh has no floor arbiter, and refusing to send would
                          // desync the moment the network partitions. It just says
                          // so first.
                          liveTalker !== null &&
                            !isPTTActive &&
                            styles.pttButtonBusy,
                          // Past the threshold the button is a discard.
                          cancelArmed && styles.pttButtonCancel,
                          micSlideStyle,
                        ]}
                      >
                        {/* The mic, until the slide turns it into a discard. The
                      radio glyph already means "the mesh" elsewhere (peer list,
                      radar, network settings), so state is carried by color:

                        muted  hold records a voice note
                        accent hold goes out live
                        danger you are live right now

                      Busy is the border, a separate property, so "live
                      available" and "someone else is talking" can both show at
                      once. */}
                        <Feather
                          name={cancelArmed ? "trash-2" : "mic"}
                          size={16}
                          color={
                            cancelArmed || isPTTActive
                              ? Colors.danger
                              : liveAvailable
                                ? Colors.accent
                                : Colors.textMuted
                          }
                        />
                      </Animated.View>
                    </View>
                  </GestureDetector>
                </>
              )
            )}
          </View>
        )}

        {/* Recording bar, below the compose row while a microphone is open:
          elapsed time, whether this is going out live, and the way out. A video
          note shows here too, with the recorder's own state, so holding either
          button looks and behaves the same. */}
        {(isRecording || isTalkingLive || noteBar !== null) && (
          <View style={styles.recordingBar}>
            {/* Started by tap, an ordinary button ends it. Started by holding the
              button, lifting IS the release and a tap here would land after
              the send, so that path gets slide-to-cancel instead. */}
            {barHandsFree ? (
              <Pressable
                style={styles.recordingCancel}
                onPress={
                  noteBar !== null
                    ? noteBar.cancel
                    : () => void cancelRecording()
                }
                hitSlop={hitSlopFor(36)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.voice.cancel_recording")}
              >
                <Feather name="x" size={18} color={Colors.textMuted} />
              </Pressable>
            ) : (
              <Animated.View
                style={[
                  styles.recordingCancelHint,
                  noteBar?.hintStyle ?? cancelHintStyle,
                ]}
                accessibilityLiveRegion="polite"
              >
                <Feather
                  name={barCancelArmed ? "trash-2" : chevronBack}
                  size={16}
                  color={barCancelArmed ? Colors.danger : Colors.textMuted}
                />
                <Text
                  style={[
                    styles.recordingCancelText,
                    barCancelArmed && styles.recordingCancelTextArmed,
                  ]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={MaxFontScale.chrome}
                >
                  {barCancelArmed
                    ? T("chat.voice.release_cancel")
                    : T("chat.voice.slide_cancel")}
                </Text>
              </Animated.View>
            )}
            {/* Only while the hold can lock: a live burst never locks and a
              hands-free recording already is. An icon, since the cancel hint
              owns the bar's one line. */}
            {barLockHint && (
              <View
                style={styles.recordingLockHint}
                accessible
                accessibilityLabel={T("chat.voice.lift_lock")}
              >
                <Feather name="chevron-up" size={12} color={Colors.textMuted} />
                <Feather name="lock" size={13} color={Colors.textMuted} />
              </View>
            )}
            {/* A voice note can be canceled before anyone hears it; a live burst
              already played on the other phone. The sender must tell at once. */}
            {/* Past the ceiling nothing goes out, so the badge says it ended and
              drops the red: letting go is all that is left. */}
            {isTalkingLive && (
              <LiveBadge ended={burstEnded} accessibilityLiveRegion="polite" />
            )}
            {/* Past the ceiling the meter goes muted and flat, like the badge.
              A video note has no meter; the camera circle above shows it is
              recording, and the timer keeps its place at the end. */}
            {noteBar === null ? (
              <VoiceWave
                levels={waveLevels}
                maxHeight={WAVE_MAX_HEIGHT}
                color={burstEnded ? Colors.textMuted : Colors.danger}
                style={styles.recordingWave}
              />
            ) : (
              <View style={styles.recordingWave} />
            )}
            {/* Red while recording; muted once a live burst is past its
              ceiling, when nothing more goes out. */}
            <Text
              style={[
                styles.recordingTimer,
                burstEnded && styles.recordingTimerEnded,
              ]}
              accessibilityLabel={
                burstEnded
                  ? T("chat.voice.limit_reached")
                  : formatDuration(barSeconds)
              }
            >
              {formatDuration(burstEnded ? BURST_MAX_SECS : barSeconds)}
            </Text>
            {/* Only hands-free has anything to press: a held recording ends by
              letting go, and a live burst left as it was spoken. */}
            {barHandsFree && (
              <Pressable
                style={styles.recordingStop}
                onPress={
                  noteBar !== null ? noteBar.send : () => void stopRecording()
                }
                hitSlop={hitSlopFor(40)}
                accessibilityRole="button"
                accessibilityLabel={T("chat.voice.stop_send")}
              >
                <Feather name="send" size={16} color={Colors.textInverse} />
              </Pressable>
            )}
          </View>
        )}
      </View>

      <BottomSheet
        visible={showAttachMenu}
        onClose={() => setShowAttachMenu(false)}
        sheetStyle={styles.attachSheet}
      >
        <Text style={styles.attachSheetTitle}>{T("chat.attach.title")}</Text>
        {ATTACH_OPTIONS.filter(
          (o) =>
            (!o.dmOnly || isDM) &&
            (!o.meshOnly || isMeshDM) &&
            (!o.androidOnly || Platform.OS === "android") &&
            // Not over a note being recorded or a live burst: a stream, or
            // a second voice note, would need the microphone they hold.
            (!o.liveOnly ||
              (liveVideoOffered && !isRecording && !videoNote.active)) &&
            (o.action !== "voice" ||
              (!isRecording && !isTalkingLive && !videoNote.active)) &&
            (o.action !== "location" || acceptsLocationPin),
        ).map(({ action, icon, labelKey, descKey }, i) => (
          <React.Fragment key={action}>
            {i > 0 && <View style={styles.attachSeparator} />}
            <Pressable
              style={styles.attachOption}
              onPress={() => handleAttachAction(action)}
              accessibilityRole="button"
              accessibilityLabel={T(labelKey)}
            >
              <View style={styles.attachOptionIcon}>
                <Feather name={icon} size={20} color={Colors.textSecondary} />
              </View>
              <View style={styles.attachOptionBody}>
                <Text style={styles.attachOptionLabel}>{T(labelKey)}</Text>
                <Text style={styles.attachOptionDesc}>{T(descKey)}</Text>
              </View>
            </Pressable>
          </React.Fragment>
        ))}
        <View style={styles.attachNote}>
          <Feather name="bluetooth" size={12} color={Colors.textMuted} />
          <Text style={styles.attachNoteText}>
            {T("chat.thread.attach_note")}
          </Text>
        </View>
        <PrimaryButton
          variant="outline"
          label={T("common.cancel")}
          onPress={() => setShowAttachMenu(false)}
          style={styles.attachCancel}
        />
      </BottomSheet>

      {/* One point, no live updates. Mesh DMs only, see ATTACH_OPTIONS. */}
      {isMeshDM && dmPeerID !== null && (
        <SendLocationSheet
          visible={showSendLocation}
          onClose={() => setShowSendLocation(false)}
          peerID={dmPeerID}
          displayName={displayName}
        />
      )}

      {/* Shared with the contact sheet and Mesh, so the rail and its
          wording match wherever a payment starts. */}
      {isDM && dmPeerID !== null && (
        <SendEcashSheet
          visible={showSendEcash}
          onClose={() => setShowSendEcash(false)}
          peerID={dmPeerID}
          {...(dmContactNostr !== undefined
            ? { nostrPubkey: dmContactNostr }
            : {})}
          displayName={displayName}
          senderNickname={localNickname}
        />
      )}

      {!isDM && (
        <ChannelInfoSheet
          channel={showChannelInfo ? channel : null}
          onClose={() => setShowChannelInfo(false)}
          onLeave={onBack}
          onNavigateToChannel={onNavigateToChannel}
          localNickname={localNickname}
          localPeerID={localPeerID}
        />
      )}

      {isDM && (
        <ContactInfoSheet
          channel={showDMInfo ? channel : null}
          onClose={() => setShowDMInfo(false)}
        />
      )}
      {isMeshDM && (
        <DisappearingTimerSheet
          peerID={pickingTimer ? channel.slice(3) : null}
          onClose={() => setPickingTimer(false)}
        />
      )}

      {!isDM && (
        <NoticesSheet
          visible={showNotices}
          onClose={() => setShowNotices(false)}
          channel={channel}
        />
      )}

      {/* The caption rides the file packet, so media and caption land as one
          message. */}
      <BottomSheet
        visible={pendingAttachment !== null}
        onClose={cancelPendingAttachment}
        sheetStyle={styles.composerSheet}
        scrimColor={COMPOSER_SCRIM}
      >
        {sheetAttachment?.type === "image" ? (
          <Image
            source={{ uri: sheetAttachment.uri }}
            style={styles.composerPreview}
            resizeMode="contain"
          />
        ) : sheetAttachment?.type === "video" && trimmable ? (
          <VideoTrimmer
            key={sheetAttachment.uri}
            uri={sheetAttachment.uri}
            durationMs={sheetAttachment.durationMs ?? 0}
            initialRange={initialTrim(sheetAttachment.durationMs ?? 0)}
            previewPlaying={playingMessageId === sheetAttachment.uri}
            onPreviewPlay={() => setPlayingMessageId(sheetAttachment.uri)}
            onChange={(trim) =>
              setPendingAttachment((p) => (p === null ? p : { ...p, trim }))
            }
          />
        ) : (
          <View style={styles.composerFilePreview}>
            <Feather
              name={sheetAttachment?.type === "video" ? "film" : "file"}
              size={40}
              color={Colors.textSecondary}
            />
            <Text style={styles.composerFileName} numberOfLines={1}>
              {sheetAttachment?.name ??
                (sheetAttachment?.type === "video"
                  ? T("chat.media.video")
                  : T("chat.attach.document"))}
            </Text>
          </View>
        )}
        <View style={styles.composerInputRow}>
          <TextInput
            style={styles.composerInput}
            placeholder={T("chat.attach.caption")}
            placeholderTextColor={Colors.textMuted}
            value={captionDraft}
            onChangeText={(next) =>
              setCaptionDraft(clampCaption(next, channel))
            }
            multiline
          />
          <Pressable
            style={({ pressed }) => [
              styles.composerSend,
              pressed && styles.accentPressed,
            ]}
            onPress={confirmPendingAttachment}
            accessibilityRole="button"
            accessibilityLabel={T("chat.attach.send")}
          >
            <Feather name="send" size={18} color={Colors.textInverse} />
          </Pressable>
        </View>
      </BottomSheet>

      {!isDM && (
        <BottomSheet
          visible={senderInfoTarget !== null}
          onClose={() => setSenderInfoTarget(null)}
          sheetStyle={styles.dmInfoSheet}
        >
          {senderInfoTarget && (
            <>
              <View style={styles.dmInfoBody}>
                <Avatar
                  username={senderDisplayName}
                  peerID={senderInfoTarget.peerID}
                  size={64}
                />
                <Text style={styles.dmInfoName}>{senderDisplayName}</Text>
                {isNostrId(senderInfoTarget.peerID) ? (
                  <Pressable
                    style={styles.keyBox}
                    onPress={() => handleCopySenderKey(senderInfoTarget.peerID)}
                    accessibilityRole="button"
                    accessibilityLabel={T("chat.contact.copy_nostr")}
                  >
                    <UpperText style={styles.keyBoxLabel}>
                      {T("chat.thread.nostr_key")}
                    </UpperText>
                    <View style={styles.keyBoxRow}>
                      <Text style={styles.keyBoxValue}>
                        {senderInfoTarget.peerID.slice(NOSTR_ID_PREFIX.length)}
                      </Text>
                      <CopyGlyph
                        copied={senderKeyCopied}
                        size={15}
                        color={Colors.textMuted}
                      />
                    </View>
                    {/* The contact sheet carries it too: both are where someone
                        decides whether to keep a pseudonym as a person. */}
                    <Text style={styles.keyBoxNote}>
                      {T("chat.contact.cell_key_note")}
                    </Text>
                  </Pressable>
                ) : (
                  <Text style={styles.dmInfoPeerID}>
                    {senderInfoTarget.peerID}
                  </Text>
                )}
                {onlinePeers.some(
                  (p) => p.peerID === senderInfoTarget.peerID,
                ) && (
                  <View style={styles.dmInfoStatus}>
                    <View style={styles.dmInfoDot} />
                    <Text style={styles.dmInfoStatusText}>
                      {T("chat.thread.in_range")}
                    </Text>
                  </View>
                )}
              </View>
              <View style={styles.dmInfoActions}>
                <PrimaryButton
                  icon="message-circle"
                  label={T("chat.thread.message")}
                  onPress={handleMessageSender}
                  accessibilityLabel={t("chat.thread.message_peer", {
                    name: senderDisplayName,
                  })}
                />
              </View>
            </>
          )}
        </BottomSheet>
      )}

      <MessageActionSheet
        message={actionSheet}
        onClose={() => setActionSheet(null)}
        onForward={() => {
          // Let the action sheet's own close animation finish before the
          // forward sheet slides up: opening both at once reads as a glitch
          // rather than a handoff between two bottom sheets.
          const target = actionSheet;
          if (target) scheduleSheetHandoff(() => setForwardSource(target));
        }}
        onCopy={() => {
          if (!actionSheet) return;
          // What is on screen, not what is in the store: for a row Airhop wrote,
          // `text` holds the rendering from the moment it was saved, so copying
          // it hands over the previous language after a switch. Stripped because
          // a clipboard is somewhere else's input. A message carrying an ecash
          // token is a bearer secret like the wallet's.
          const text = stripIsolates(messageBody(actionSheet));
          void (
            mayContainToken(text)
              ? copySecret(text)
              : Clipboard.setStringAsync(text)
          ).catch(() => {});
          acknowledged();
        }}
        onInfo={() => {
          // Same close-then-open handoff as Forward, so the two sheets don't
          // fight for the screen.
          const target = actionSheet;
          if (target) scheduleSheetHandoff(() => setInfoMessageId(target.id));
        }}
        onSave={() => {
          const attachment = actionSheet?.attachment;
          if (attachment) void saveAttachmentToDevice(attachment);
        }}
        onSelect={() => {
          const target = actionSheet;
          if (target) setPickedIds(new Set([target.id]));
        }}
        onReply={
          // Not a live stream, which becomes a different message or none
          // when it ends, leaving the quote pointing nowhere.
          actionSheet !== null &&
          actionSheet.isSystem !== true &&
          actionSheet.liveVideo === undefined
            ? () => startReply(actionSheet)
            : undefined
        }
        onReact={
          actionSheet !== null && canReactTo(actionSheet)
            ? (emoji) => sendReaction(actionSheet, emoji)
            : undefined
        }
        ownReactions={ownReactionsOn(actionSheet)}
        onBlock={
          actionSheet !== null &&
          publicRoom &&
          !actionSheet.isMine &&
          actionSheet.isSystem !== true &&
          actionSheet.systemKey === undefined &&
          actionSheet.senderID.length > 0
            ? () => confirmBlockSender(actionSheet)
            : undefined
        }
      />

      <MessageInfoSheet
        message={msgs.find((m) => m.id === infoMessageId) ?? null}
        localPeerID={localPeerID}
        onClose={() => setInfoMessageId(null)}
      />

      <ForwardSheet
        visible={forwardSource !== null}
        excludeChannel={channel}
        carriesMedia={forwardSource?.attachment !== undefined}
        texts={
          forwardSource && forwardSource.attachment === undefined
            ? [messageBody(forwardSource)]
            : undefined
        }
        carriesEcash={
          forwardSource !== null && carriesEcash([forwardSource.text])
        }
        onClose={() => setForwardSource(null)}
        onForward={(target) => {
          if (!forwardSource) return false;
          if (!forwardMessage(forwardSource, target)) return false;
          onNavigateToChannel(target);
          return true;
        }}
      />

      {/* A separate instance, so its close animation is not tangled with the
          single-message picker's. */}
      <ForwardSheet
        visible={showBulkForward}
        excludeChannel={channel}
        carriesMedia={selectedCarriesMedia}
        texts={selectedTexts}
        carriesEcash={selectedCarriesEcash}
        count={selectedIds.size}
        onClose={() => setShowBulkForward(false)}
        onForward={(target) => {
          if (!forwardSelected(target)) return false;
          onNavigateToChannel(target);
          return true;
        }}
      />
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: Colors.border,
      gap: Spacing.sm,
      minHeight: 56,
    },
    backButton: {
      width: 36,
      height: 36,
      alignItems: "center",
      justifyContent: "center",
    },
    backBadge: {
      position: "absolute",
      top: 0,
      end: 0,
    },
    headerCenter: {
      flex: 1,
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 1,
    },
    channelTitle: {
      color: Colors.textPrimary,
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      flexShrink: 1,
    },
    headerSubtitle: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    headerActions: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    headerAction: {
      width: HEADER_ICON_SIZE,
      height: HEADER_ICON_SIZE,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: Colors.surfaceRaised,
    },
    headerActionPressed: { backgroundColor: Colors.surfacePressed },
    headerDmId: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    listWrap: {
      flex: 1,
    },
    list: {
      flexGrow: 1,
      paddingHorizontal: Spacing.base,
      paddingTop: Spacing.base,
    },
    // A footer, not paddingBottom: VirtualizedList.scrollToEnd counts the
    // footer and ignores the padding, so padding stops every follow short.
    listFooter: {
      height: Spacing.sm,
    },
    pressed: { opacity: PRESSED_OPACITY },
    jumpToLatest: {
      position: "absolute",
      end: Spacing.base,
      bottom: Spacing.md,
      width: JUMP_BUTTON_SIZE,
      height: JUMP_BUTTON_SIZE,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
      ...Shadow.medium,
    },
    jumpToLatestPressed: { backgroundColor: Colors.surfacePressed },
    jumpBadge: {
      position: "absolute",
      top: -2,
      end: -2,
    },
    dateSeparator: {
      flexDirection: "row",
      alignItems: "center",
      marginVertical: Spacing.md,
      gap: Spacing.sm,
    },
    dateLine: {
      flex: 1,
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
    },
    dateLabel: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      letterSpacing: 0.4,
    },
    emoteReactions: { alignItems: "center" },
    // The check sits at the leading edge, in the bubbles' column, and the
    // centered line keeps clear of it on both sides.
    emoteRowSelecting: {
      paddingHorizontal: SELECT_CHECK_SIZE + Spacing.sm,
    },
    emoteCheck: { position: "absolute", start: 0 },
    systemRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      marginVertical: Spacing.sm,
    },
    systemRowText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontStyle: "italic",
    },
    emoteText: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      fontStyle: "italic",
      textAlign: "center",
    },
    emptyState: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: Spacing["3xl"],
      gap: Spacing.sm,
    },
    emptyTitle: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textSecondary,
    },
    emptySubtitle: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
    },
    peerOfflineBanner: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing["xs-sm"],
      backgroundColor: Colors.surfaceRaised,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: Colors.border,
    },
    peerOfflineBannerText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      flex: 1,
    },
    dmStatusBar: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.xs,
      backgroundColor: Colors.surfaceRaised,
    },
    dmStatusText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    mentionBar: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      backgroundColor: Colors.bg,
    },
    mentionList: {
      maxHeight: 176,
    },
    mentionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
    },
    mentionName: {
      flex: 1,
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    slashRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
    },
    slashEmoji: {
      fontSize: FontSize.lg,
      width: 28,
      textAlign: "center",
    },
    slashText: {
      flex: 1,
      gap: 1,
    },
    slashCmd: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
      fontFamily: FontFamily.mono,
    },
    slashHint: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    selectBar: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      backgroundColor: Colors.bg,
    },
    selectForward: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.sm,
      minHeight: MIN_TOUCH,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
    },
    selectForwardPressed: {
      opacity: PRESSED_OPACITY,
    },
    selectForwardText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textInverse,
    },
    composeBar: {
      flexDirection: "row",
      alignItems: "flex-end",
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      gap: Spacing.sm,
      backgroundColor: Colors.bg,
    },
    // The reply banner above carries the top edge for both.
    composeBarUnderBanner: { borderTopWidth: 0 },
    nearbyOnlyRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      paddingHorizontal: Spacing.base,
      paddingTop: Spacing.xs,
      backgroundColor: Colors.bg,
    },
    nearbyOnlyText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    attachButton: {
      width: COMPOSE_ATTACH_SIZE,
      height: COMPOSE_ATTACH_SIZE,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      marginBottom: 3,
    },
    composeDisabled: {
      opacity: DISABLED_OPACITY,
    },
    input: {
      flex: 1,
      backgroundColor: Colors.surface,
      borderRadius: Radius.xl,
      borderWidth: 1,
      borderColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing["sm-md"],
      color: Colors.textPrimary,
      fontSize: FontSize.base,
      maxHeight: 120,
      lineHeight: LineHeight.base,
    },
    sendButton: {
      width: COMPOSE_BUTTON_SIZE,
      height: COMPOSE_BUTTON_SIZE,
      backgroundColor: Colors.accent,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      marginBottom: 1,
    },
    accentPressed: { opacity: PRESSED_OPACITY },
    // The mic's touch target: MIN_TOUCH square, occupying only the drawn
    // button's footprint. Padding rather than hitSlop; see the wrapper.
    pttTarget: {
      padding: (MIN_TOUCH - COMPOSE_BUTTON_SIZE) / 2,
      margin: -(MIN_TOUCH - COMPOSE_BUTTON_SIZE) / 2,
      flexShrink: 0,
    },
    pttButton: {
      width: COMPOSE_BUTTON_SIZE,
      height: COMPOSE_BUTTON_SIZE,
      borderRadius: Radius.full,
      borderWidth: 1.5,
      borderColor: Colors.borderStrong,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      marginBottom: 1,
    },
    pttButtonBusy: {
      borderColor: Colors.accent,
    },
    pttButtonActive: {
      backgroundColor: Colors.dangerDim,
      borderColor: Colors.danger,
    },
    pttButtonCancel: {
      backgroundColor: Colors.dangerDim,
      borderColor: Colors.danger,
    },
    liveIncomingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.xs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      backgroundColor: Colors.bg,
    },
    liveIncomingName: {
      flexShrink: 1,
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
    },
    liveIncomingWave: {
      flexGrow: 1,
      flexShrink: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 3,
    },
    attachSheet: {
      width: "100%",
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing["2xl"],
    },
    attachSheetTitle: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
      paddingHorizontal: Spacing.sm,
      marginBottom: Spacing.sm,
    },
    attachOption: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.base,
      paddingVertical: Spacing.base,
      paddingHorizontal: Spacing.sm,
      borderRadius: Radius.md,
    },
    attachOptionIcon: {
      width: 40,
      height: 40,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    attachOptionBody: {
      flexGrow: 1,
      flexShrink: 1,
      minWidth: 0,
    },
    attachOptionLabel: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    attachOptionDesc: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      marginTop: Spacing["2xs"],
    },
    attachSeparator: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
      marginStart: 40 + Spacing.base + Spacing.sm,
    },
    attachNote: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: Spacing.xs,
      paddingHorizontal: Spacing.xs,
      paddingTop: Spacing.md,
    },
    attachNoteText: {
      flex: 1,
      fontSize: FontSize.xs,
      lineHeight: LineHeight.xs,
      color: Colors.textMuted,
    },
    attachCancel: {
      marginTop: Spacing.base,
    },
    recordingBar: {
      flexDirection: "row",
      alignItems: "center",
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      gap: Spacing.sm,
      backgroundColor: Colors.bg,
      minHeight: 56,
    },
    recordingCancel: {
      width: 36,
      height: 36,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    recordingCancelHint: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      flexShrink: 1,
    },
    recordingCancelText: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      flexShrink: 1,
    },
    recordingCancelTextArmed: {
      color: Colors.danger,
      fontWeight: FontWeight.medium,
    },
    recordingLockHint: {
      alignItems: "center",
      gap: -2,
      paddingHorizontal: Spacing.xs,
    },
    recordingWave: {
      flexGrow: 1,
      flexShrink: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: 3,
      paddingHorizontal: Spacing.sm,
    },
    recordingTimer: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.danger,
      minWidth: 32,
      textAlign: textAlignEnd,
      flexShrink: 0,
    },
    recordingTimerEnded: {
      color: Colors.textMuted,
    },
    recordingStop: {
      width: 40,
      height: 40,
      backgroundColor: Colors.danger,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    // Attachment bubbles. A fixed width, not a percentage: a bubble is as wide
    // as its caption, so 100% of a short caption is a sliver. Height comes
    // from the photo's aspect (mediaHeightForAspect).
    attachImage: {
      width: MEDIA_BUBBLE_WIDTH,
      borderRadius: Radius.md,
      marginBottom: Spacing.xs,
      backgroundColor: Colors.surfaceRaised,
    },
    attachImagePlaceholder: {
      width: MEDIA_BUBBLE_WIDTH,
      height: mediaHeightForAspect(MEDIA_DEFAULT_ASPECT),
      borderRadius: Radius.md,
      backgroundColor: Colors.surfaceRaised,
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      marginBottom: Spacing.xs,
    },
    attachImagePlaceholderText: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    attachGone: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingVertical: Spacing.sm,
      paddingHorizontal: Spacing.sm,
      borderRadius: Radius.md,
      backgroundColor: Colors.surface,
      minWidth: 200,
      maxWidth: 260,
      marginBottom: Spacing.xs,
    },
    attachGoneBody: {
      flexShrink: 1,
      gap: 1,
    },
    attachGoneTitle: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textSecondary,
    },
    attachGoneNote: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    attachGoneAction: {
      marginStart: "auto",
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.sm,
    },
    attachGoneActionText: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.medium,
      color: Colors.accent,
    },
    attachVideoPoster: {
      width: MEDIA_BUBBLE_WIDTH,
      height: mediaHeightForAspect(MEDIA_DEFAULT_ASPECT),
      borderRadius: Radius.md,
      backgroundColor: Colors.surfaceRaised,
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.sm,
      marginBottom: Spacing.xs,
    },
    attachVideoPlayBadge: {
      width: 44,
      height: 44,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      alignItems: "center",
      justifyContent: "center",
    },
    fullscreenBackdrop: {
      flex: 1,
      backgroundColor: Colors.mediaBackdrop,
      alignItems: "center",
      justifyContent: "center",
    },
    fullscreenImage: {
      width: "100%",
      height: "100%",
    },
    fullscreenButton: {
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      borderRadius: Radius.full,
      backgroundColor: Colors.mediaScrim,
      alignItems: "center",
      justifyContent: "center",
    },
    // A scrim fill reads as no fill on a dark photo, so the press dims.
    fullscreenButtonPressed: {
      opacity: PRESSED_OPACITY,
    },
    fullscreenClose: {
      position: "absolute",
      start: Spacing.base,
    },
    fullscreenActions: {
      position: "absolute",
      flexDirection: "row",
      gap: Spacing.base,
    },
    attachVoice: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingVertical: Spacing.xs,
      minWidth: 160,
    },
    attachVoicePlay: {
      width: VOICE_PLAY_SIZE,
      height: VOICE_PLAY_SIZE,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    attachVoiceWave: {
      flexGrow: 1,
      flexDirection: "row",
      alignItems: "center",
      // Spread across the whole target, so where a tap lands along it is
      // where the bars say it is.
      justifyContent: "space-between",
      gap: Spacing["2xs"],
      direction: "ltr",
    },
    attachVoiceBar: {
      width: 3,
      borderRadius: Radius.xs,
    },
    attachVoiceDuration: {
      fontSize: FontSize.xs,
      flexShrink: 0,
    },
    attachDoc: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      paddingVertical: Spacing.xs,
      minWidth: 160,
    },
    attachDocIcon: {
      width: 36,
      height: 36,
      borderRadius: Radius.sm,
      backgroundColor: Colors.surface,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    attachDocInfo: {
      flexGrow: 1,
      flexShrink: 1,
      gap: 1,
    },
    attachDocName: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
    },
    attachDocMeta: {
      fontSize: FontSize.xs,
      opacity: 0.7,
    },
    textOnMyBubble: { color: Colors.textInverse },
    textOnTheirBubble: { color: Colors.textPrimary },
    barOnMyBubble: { backgroundColor: Colors.textInverse },
    barOnTheirBubble: { backgroundColor: Colors.textPrimary },
    dmInfoSheet: {
      width: "100%",
      paddingBottom: Spacing["2xl"],
    },
    dmInfoBody: {
      alignItems: "center",
      paddingHorizontal: Spacing.xl,
      paddingVertical: Spacing.xl,
      gap: Spacing.sm,
    },
    dmInfoName: {
      fontSize: FontSize.xl,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      marginTop: Spacing.xs,
    },
    dmInfoPeerID: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontFamily: FontFamily.mono,
      letterSpacing: 0.8,
      textAlign: "center",
    },
    keyBox: {
      alignSelf: "stretch",
      marginTop: Spacing.xs,
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
      gap: Spacing.xs,
    },
    keyBoxLabel: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
      letterSpacing: 0.6,
    },
    keyBoxRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    keyBoxValue: {
      flex: 1,
      fontSize: FontSize.xs,
      fontFamily: FontFamily.mono,
      color: Colors.textSecondary,
      letterSpacing: 0.3,
      lineHeight: LineHeight.xs,
    },
    keyBoxNote: {
      fontSize: FontSize["2xs"],
      lineHeight: LineHeight["2xs"],
      color: Colors.textMuted,
      marginTop: Spacing.sm,
    },
    dmInfoStatus: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      marginTop: Spacing.xs,
    },
    dmInfoDot: {
      width: 8,
      height: 8,
      borderRadius: Radius.full,
      backgroundColor: Colors.online,
    },
    noticeDot: {
      position: "absolute",
      top: -2,
      end: -2,
      width: 10,
      height: 10,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
      borderWidth: 2,
      borderColor: Colors.bg,
    },
    composerSheet: {
      backgroundColor: Colors.bg,
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
    },
    composerPreview: {
      width: "100%",
      height: 320,
      borderRadius: Radius.md,
      backgroundColor: Colors.surface,
    },
    composerFilePreview: {
      width: "100%",
      height: 140,
      borderRadius: Radius.md,
      backgroundColor: Colors.surface,
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.sm,
    },
    composerFileName: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      maxWidth: "80%",
    },
    composerInputRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: Spacing.sm,
    },
    composerInput: {
      flex: 1,
      maxHeight: 120,
      minHeight: 44,
      paddingHorizontal: Spacing.md,
      paddingTop: Spacing.sm,
      paddingBottom: Spacing.sm,
      borderRadius: Radius.xl,
      backgroundColor: Colors.surface,
      color: Colors.textPrimary,
      fontSize: FontSize.base,
    },
    composerSend: {
      width: 44,
      height: 44,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
      alignItems: "center",
      justifyContent: "center",
    },
    dmInfoStatusText: {
      fontSize: FontSize.sm,
      color: Colors.online,
      fontWeight: FontWeight.medium,
    },
    dmInfoActions: {
      width: "100%",
      gap: Spacing.sm,
      paddingHorizontal: Spacing.xl,
      paddingTop: Spacing.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
    },
    paymentCard: {
      marginTop: Spacing.xs,
      padding: Spacing.md,
      borderRadius: Radius.lg,
      backgroundColor: Colors.accentGhost,
      borderWidth: 1,
      borderColor: Colors.accent,
      gap: Spacing.xs,
      minWidth: 190,
    },
    paymentCardHeader: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
    },
    paymentCardAmount: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      letterSpacing: -0.3,
    },
    paymentCardMint: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    paymentCardMemo: {
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
      fontStyle: "italic",
    },
    paymentCardClaim: {
      marginTop: Spacing.xs,
      borderRadius: Radius.sm,
      backgroundColor: Colors.accent,
      paddingHorizontal: Spacing.sm,
      minHeight: PAYMENT_CLAIM_HEIGHT,
      justifyContent: "center",
      alignSelf: "flex-start",
    },
    paymentCardClaimPressed: {
      opacity: PRESSED_OPACITY,
    },
    paymentCardClaimBusy: {
      opacity: DISABLED_OPACITY,
    },
    paymentCardClaimed: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      alignSelf: "flex-start",
      marginTop: Spacing.xs,
    },
    paymentCardClaimedText: {
      fontSize: FontSize.xs,
      color: Colors.success,
      fontWeight: FontWeight.semibold,
    },
    paymentCardVoid: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      alignSelf: "flex-start",
      marginTop: Spacing.xs,
    },
    paymentCardVoidText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontWeight: FontWeight.semibold,
    },
    paymentCardClaimText: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textInverse,
    },
  });
}
