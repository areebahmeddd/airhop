// Global search results: ranked "Chats" (name matches) and "Messages"
// (content matches) sections, shown in place of the channel/DM list while
// the App-level search bar has an active query. Mirrors the WhatsApp /
// Telegram / Signal convention of one unified search surface across every
// chat, not scoped to whichever sub-tab happens to be selected.

import { isUrgent } from "@core/mesh/wire/board-packet";
import { t, useT, type TranslationKey } from "@i18n";
import { directionMark } from "@i18n/layout";
import { fillRichText } from "@i18n/rich-text";
import { bytesToHex } from "@noble/hashes/utils.js";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import { isDmChannel, isGroupChannel, peerIDOfDm } from "@utils/channel-key";

import { getMeshService } from "@services/mesh-service";
import { useBlockedStore } from "@store/blocked-store";
import { useBoardStore } from "@store/board-store";
import { useChatStore } from "@store/chat-store";
import { useLocationNotesStore } from "@store/location-notes-store";
import { useSettingsStore } from "@store/settings-store";
import Avatar from "@ui/components/avatar";
import EmptyState from "@ui/components/empty-state";
import UpperText from "@ui/components/upper-text";
import {
  FontSize,
  FontWeight,
  LineHeight,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { geohashChannel } from "@utils/channel-key";
import {
  filterMessages,
  searchChats,
  searchMessages,
  searchNotices,
  type ChatHit,
  type MediaFilter,
  type MessageHit,
  type NoticeHit,
  type SearchableNotice,
} from "@utils/chat-search";
import { conversationDisplayName } from "@utils/conversation-display-name";
import { formatListTimestamp } from "@utils/format";
import { BRIDGE_CHANNEL } from "@utils/media-policy";
import {
  messageRetentionWindowMs,
  withoutExpiredInAll,
} from "@utils/message-expiry";
import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  ScrollView,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { isBlockedThread } from "./set-aside-blocked-thread";
import { useAwaitingReceipt } from "./use-awaiting-receipt";

// The filter chips shown above search, one per content kind Airhop supports.
// Keys, not text: the component translates on render.
//
// Each empty state is its own sentence rather than the label spliced into one:
// a label is a capitalized plural, and the noun's gender, number and case all
// change the words around it.
const MEDIA_FILTERS: {
  key: MediaFilter;
  labelKey: TranslationKey;
  emptyKey: TranslationKey;
  noMatchKey: TranslationKey;
  icon: FeatherIconName;
}[] = [
  {
    key: "photos",
    labelKey: "chat.search.photos",
    emptyKey: "chat.search.no_photos",
    noMatchKey: "chat.search.no_photos_matching",
    icon: "image",
  },
  {
    key: "videos",
    labelKey: "chat.search.videos",
    emptyKey: "chat.search.no_videos",
    noMatchKey: "chat.search.no_videos_matching",
    icon: "video",
  },
  {
    key: "audio",
    labelKey: "chat.search.audio",
    emptyKey: "chat.search.no_audio",
    noMatchKey: "chat.search.no_audio_matching",
    icon: "mic",
  },
  {
    key: "documents",
    labelKey: "chat.search.documents",
    emptyKey: "chat.search.no_documents",
    noMatchKey: "chat.search.no_documents_matching",
    icon: "file-text",
  },
  {
    key: "links",
    labelKey: "chat.search.links",
    emptyKey: "chat.search.no_links",
    noMatchKey: "chat.search.no_links_matching",
    icon: "link",
  },
  {
    key: "ecash",
    labelKey: "chat.search.ecash",
    emptyKey: "chat.search.no_ecash",
    noMatchKey: "chat.search.no_ecash_matching",
    icon: "dollar-sign",
  },
];

// Debounce so fast typing doesn't recompute the scan on every keystroke.
const DEBOUNCE_MS = 150;

// The glyph a group carries on the Direct list, and a room's hash otherwise.
function roomIcon(channel: string): FeatherIconName {
  return isGroupChannel(channel) ? "users" : "hash";
}

interface Props {
  query: string;
  onSelectChat: (channel: string) => void;
  onSelectMessage: (channel: string, messageId: string) => void;
}

type ResultRow =
  | { kind: "chat"; hit: ChatHit }
  | { kind: "message"; hit: MessageHit }
  | { kind: "notice"; hit: NoticeHit };

interface ResultSection {
  title: string;
  data: ResultRow[];
}

export default function ChatSearchResults({
  query,
  onSelectChat,
  onSelectMessage,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  // The store's state, not its isBlocked alone: that function never changes,
  // so only a new state recomputes what a block hides.
  const blocked = useBlockedStore();
  const allChannels = useChatStore((s) => s.channels);
  const channels = useMemo(
    () => allChannels.filter((c) => !isBlockedThread(c, blocked.isBlocked)),
    [allChannels, blocked],
  );
  const storedMessages = useChatStore((s) => s.messages);
  const messageRetentionDays = useSettingsStore((s) => s.messageRetentionDays);
  const boardPosts = useBoardStore((s) => s.posts);
  const notesByGeohash = useLocationNotesStore((s) => s.notesByGeohash);

  const [debouncedQuery, setDebouncedQuery] = useState(query);
  // When the current query was asked, which is the moment its answer is for.
  const [askedAt, setAskedAt] = useState(() => Date.now());
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
      setAskedAt(Date.now());
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  // A disappearing message the sweep has not reached yet is still gone from
  // search.
  const awaitingReceipt = useAwaitingReceipt();
  const messages = useMemo(
    () =>
      withoutExpiredInAll(
        storedMessages,
        askedAt,
        messageRetentionWindowMs(messageRetentionDays),
        awaitingReceipt,
      ),
    [storedMessages, messageRetentionDays, askedAt, awaitingReceipt],
  );

  const chatHits = useMemo(
    () => searchChats(debouncedQuery, channels),
    [debouncedQuery, channels],
  );
  const messageHits = useMemo(
    () =>
      searchMessages(
        debouncedQuery,
        Object.fromEntries(
          Object.entries(messages).filter(
            ([c]) => !isBlockedThread(c, blocked.isBlocked),
          ),
        ),
      ),
    [debouncedQuery, messages, blocked],
  );

  // Board notices + Nostr location notes, normalized with their room resolved so
  // a tapped result opens the right board. The mesh board ("") lives on
  // #bluetooth; a cell resolves to its named channel, else the teleport key. A
  // note that is the bridged copy of a board post is dropped (the post wins).
  const searchableNotices = useMemo<SearchableNotice[]>(() => {
    const mesh = getMeshService();
    const roomFor = (gh: string): string =>
      gh === ""
        ? BRIDGE_CHANNEL
        : (mesh?.localGeoChannelFor(gh) ?? geohashChannel(gh));
    const seen = new Set<string>();
    const out: SearchableNotice[] = [];
    for (const p of boardPosts) {
      seen.add(`${p.geohash}|${p.content}`);
      out.push({
        id: bytesToHex(p.postID),
        channel: roomFor(p.geohash),
        content: p.content,
        author: p.authorNickname || "anon",
        timestampMs: p.createdAt,
        isUrgent: isUrgent(p),
        expiresAtMs: p.expiresAt,
      });
    }
    for (const [gh, notes] of Object.entries(notesByGeohash)) {
      for (const n of notes) {
        if (seen.has(`${n.geohash}|${n.content}`)) continue;
        out.push({
          id: n.id,
          channel: roomFor(gh),
          content: n.content,
          author: n.nickname || "anon",
          timestampMs: n.createdAtMs,
          isUrgent: n.isUrgent,
          expiresAtMs: n.expiresAtMs,
        });
      }
    }
    return out;
  }, [boardPosts, notesByGeohash]);

  const noticeHits = useMemo(
    () => searchNotices(debouncedQuery, searchableNotices, askedAt),
    [debouncedQuery, searchableNotices, askedAt],
  );

  // Active media filter (Photos / Links / ...), or null for plain text search.
  const [filter, setFilter] = useState<MediaFilter | null>(null);
  const mediaHits = useMemo(
    () => (filter ? filterMessages(filter, debouncedQuery, messages) : []),
    [filter, debouncedQuery, messages],
  );

  const sections: ResultSection[] = [
    ...(chatHits.length > 0
      ? [
          {
            title: T("chat.search.section_chats"),
            data: chatHits.map((hit): ResultRow => ({ kind: "chat", hit })),
          },
        ]
      : []),
    ...(messageHits.length > 0
      ? [
          {
            title: T("chat.search.section_messages"),
            data: messageHits.map((hit): ResultRow => ({
              kind: "message",
              hit,
            })),
          },
        ]
      : []),
    ...(noticeHits.length > 0
      ? [
          {
            title: T("chat.search.section_notices"),
            data: noticeHits.map((hit): ResultRow => ({
              kind: "notice",
              hit,
            })),
          },
        ]
      : []),
  ];

  const trimmed = debouncedQuery.trim();
  const activeFilter = filter
    ? MEDIA_FILTERS.find((f) => f.key === filter)
    : undefined;

  return (
    <View style={styles.container}>
      {/* Filter chips, always available so you can browse by kind without
          typing anything, WhatsApp-style. Tapping the active one clears it. */}
      <ScrollView
        horizontal
        style={styles.chipScroll}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
        keyboardShouldPersistTaps="handled"
        accessibilityRole="tablist"
      >
        {MEDIA_FILTERS.map((f) => {
          const selected = filter === f.key;
          return (
            <Pressable
              key={f.key}
              style={({ pressed }) => [
                styles.chip,
                selected && styles.chipSelected,
                pressed &&
                  (selected ? styles.chipSelectedPressed : styles.chipPressed),
              ]}
              onPress={() => setFilter(selected ? null : f.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={t("chat.search.filter_by", {
                filter: t(f.labelKey),
              })}
            >
              <Feather
                name={f.icon}
                size={13}
                color={selected ? Colors.textInverse : Colors.textSecondary}
              />
              <Text
                style={[styles.chipText, selected && styles.chipTextSelected]}
              >
                {t(f.labelKey)}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {activeFilter ? (
        // Media-filtered view: messages of the selected kind, narrowed by the
        // query if one is typed.
        mediaHits.length === 0 ? (
          <EmptyState
            icon={activeFilter.icon}
            title={
              trimmed.length > 0
                ? T(activeFilter.noMatchKey, { query: trimmed })
                : T(activeFilter.emptyKey)
            }
          />
        ) : (
          <FlatList
            data={mediaHits}
            keyExtractor={(hit, index) => `media-${hit.messageId}-${index}`}
            renderItem={({ item }) => (
              <MediaResultRow
                hit={item}
                filter={activeFilter}
                styles={styles}
                colors={Colors}
                onPress={onSelectMessage}
              />
            )}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.list}
          />
        )
      ) : trimmed.length === 0 ? (
        // No query, no filter: leave the chips as the only affordance.
        <View style={styles.hintState}>
          <Text style={styles.emptyText}>{T("chat.search.hint")}</Text>
        </View>
      ) : sections.length === 0 ? (
        <EmptyState
          icon="search"
          title={T("chat.search.no_results", { query: trimmed })}
        />
      ) : (
        <SectionList<ResultRow, ResultSection>
          sections={sections}
          keyExtractor={(row, index) =>
            row.kind === "chat"
              ? `chat-${row.hit.channel}`
              : row.kind === "notice"
                ? `notice-${row.hit.id}-${index}`
                : `msg-${row.hit.messageId}-${index}`
          }
          renderSectionHeader={({ section }) => (
            <UpperText style={styles.sectionTitle}>{section.title}</UpperText>
          )}
          renderItem={({ item }) =>
            item.kind === "chat" ? (
              <ChatResultRow
                hit={item.hit}
                styles={styles}
                colors={Colors}
                onPress={onSelectChat}
              />
            ) : item.kind === "notice" ? (
              <NoticeResultRow
                hit={item.hit}
                styles={styles}
                colors={Colors}
                onPress={onSelectChat}
              />
            ) : (
              <MessageResultRow
                hit={item.hit}
                styles={styles}
                colors={Colors}
                onPress={onSelectMessage}
              />
            )
          }
          stickySectionHeadersEnabled={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

function ChatResultRow({
  hit,
  styles,
  colors,
  onPress,
}: {
  hit: ChatHit;
  styles: ReturnType<typeof createStyles>;
  colors: ReturnType<typeof useThemeColors>;
  onPress: (channel: string) => void;
}): React.JSX.Element {
  const isDM = isDmChannel(hit.channel);
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => onPress(hit.channel)}
      accessibilityRole="button"
      accessibilityLabel={t("chat.search.open_chat", { name: hit.displayName })}
    >
      {isDM ? (
        <Avatar
          username={hit.displayName}
          peerID={peerIDOfDm(hit.channel)}
          size={36}
        />
      ) : (
        <View style={styles.channelIcon}>
          <Feather
            name={roomIcon(hit.channel)}
            size={16}
            color={colors.textSecondary}
          />
        </View>
      )}
      <Text style={styles.chatName} numberOfLines={1}>
        {hit.displayName}
      </Text>
    </Pressable>
  );
}

// "sender: snippet" with the match picked out. One catalog sentence, so a
// right-to-left name or message keeps its place on either side of the colon,
// led by the UI's direction mark for the reason `directionMark` gives.
function SenderSnippet({
  lead,
  sender,
  hit,
  styles,
}: {
  lead?: string;
  sender: string;
  hit: { snippet: string; matchStart: number; matchEnd: number };
  styles: ReturnType<typeof createStyles>;
}): React.JSX.Element {
  const T = useT();
  return (
    <Text style={styles.messageSnippet} numberOfLines={2}>
      {directionMark}
      {lead !== undefined && (
        <Text style={styles.messageSender}>{`${lead} `}</Text>
      )}
      {fillRichText(T("chat.sender_preview"), {
        sender: <Text style={styles.messageSender}>{sender}</Text>,
        preview: (
          <>
            {hit.snippet.slice(0, hit.matchStart)}
            <Text style={styles.messageMatch}>
              {hit.snippet.slice(hit.matchStart, hit.matchEnd)}
            </Text>
            {hit.snippet.slice(hit.matchEnd)}
          </>
        ),
      })}
    </Text>
  );
}

function MessageResultRow({
  hit,
  styles,
  colors,
  onPress,
}: {
  hit: MessageHit;
  styles: ReturnType<typeof createStyles>;
  colors: ReturnType<typeof useThemeColors>;
  onPress: (channel: string, messageId: string) => void;
}): React.JSX.Element {
  const T = useT();
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => onPress(hit.channel, hit.messageId)}
      accessibilityRole="button"
      accessibilityLabel={
        hit.isMine
          ? t("chat.search.message_mine_a11y", {
              chat: conversationDisplayName(hit.channel),
              snippet: hit.snippet,
            })
          : t("chat.search.message_a11y", {
              chat: conversationDisplayName(hit.channel),
              sender: hit.senderNickname,
              snippet: hit.snippet,
            })
      }
    >
      <View style={styles.channelIcon}>
        <Feather
          name={isDmChannel(hit.channel) ? "user" : roomIcon(hit.channel)}
          size={16}
          color={colors.textSecondary}
        />
      </View>
      <View style={styles.messageBody}>
        <View style={styles.messageHead}>
          <Text style={styles.messageChannel} numberOfLines={1}>
            {conversationDisplayName(hit.channel)}
          </Text>
          <Text style={styles.messageTime}>
            {formatListTimestamp(hit.timestampMs)}
          </Text>
        </View>
        <SenderSnippet
          sender={hit.isMine ? T("chat.you") : hit.senderNickname}
          hit={hit}
          styles={styles}
        />
      </View>
    </Pressable>
  );
}

// A board-notice result: a bell icon (red when urgent), the room and time, and
// the author + matched content snippet. Tap opens the notice's room.
function NoticeResultRow({
  hit,
  styles,
  colors,
  onPress,
}: {
  hit: NoticeHit;
  styles: ReturnType<typeof createStyles>;
  colors: ReturnType<typeof useThemeColors>;
  onPress: (channel: string) => void;
}): React.JSX.Element {
  const T = useT();
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => onPress(hit.channel)}
      accessibilityRole="button"
      accessibilityLabel={t("chat.search.notice_a11y", {
        chat: conversationDisplayName(hit.channel),
        author: hit.author,
        snippet: hit.snippet,
      })}
    >
      <View style={styles.channelIcon}>
        <Feather
          name="bell"
          size={16}
          color={hit.isUrgent ? colors.danger : colors.textSecondary}
        />
      </View>
      <View style={styles.messageBody}>
        <View style={styles.messageHead}>
          <Text style={styles.messageChannel} numberOfLines={1}>
            {conversationDisplayName(hit.channel)}
          </Text>
          <Text style={styles.messageTime}>
            {formatListTimestamp(hit.timestampMs)}
          </Text>
        </View>
        <SenderSnippet
          lead={hit.isUrgent ? T("chat.search.urgent") : undefined}
          sender={hit.author}
          hit={hit}
          styles={styles}
        />
      </View>
    </Pressable>
  );
}

// A media-filter result: a thumbnail for photos/videos (icon otherwise),
// then the chat, time, and a snippet. Same tap-to-jump as a message result.
function MediaResultRow({
  hit,
  filter,
  styles,
  colors,
  onPress,
}: {
  hit: MessageHit;
  filter: (typeof MEDIA_FILTERS)[number];
  styles: ReturnType<typeof createStyles>;
  colors: ReturnType<typeof useThemeColors>;
  onPress: (channel: string, messageId: string) => void;
}): React.JSX.Element {
  const T = useT();
  // The bubble's rule: someone else's photo stays behind a tap while "Show
  // media automatically" is off, and search must not be the way around it.
  const autoDownloadMedia = useSettingsStore((s) => s.autoDownloadMedia);
  const showThumbnail = hit.isMine || autoDownloadMedia;
  return (
    <Pressable
      style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
      onPress={() => onPress(hit.channel, hit.messageId)}
      accessibilityRole="button"
      accessibilityLabel={
        hit.isMine
          ? T("chat.search.result_mine_a11y", {
              chat: conversationDisplayName(hit.channel),
              kind: T(filter.labelKey),
            })
          : T("chat.search.result_a11y", {
              chat: conversationDisplayName(hit.channel),
              kind: T(filter.labelKey),
              sender: hit.senderNickname,
            })
      }
    >
      <View style={styles.mediaThumb}>
        <Feather name={filter.icon} size={16} color={colors.textSecondary} />
        {hit.thumbnailUri && showThumbnail ? (
          <Image
            source={{ uri: hit.thumbnailUri }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
        ) : null}
      </View>
      <View style={styles.messageBody}>
        <View style={styles.messageHead}>
          <Text style={styles.messageChannel} numberOfLines={1}>
            {conversationDisplayName(hit.channel)}
          </Text>
          <Text style={styles.messageTime}>
            {formatListTimestamp(hit.timestampMs)}
          </Text>
        </View>
        <SenderSnippet
          sender={hit.isMine ? T("chat.you") : hit.senderNickname}
          hit={hit}
          styles={styles}
        />
      </View>
    </Pressable>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.bg,
    },
    list: {
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing["3xl"],
    },
    // flexGrow 0 stops the horizontal ScrollView from claiming the column's
    // spare vertical space, so it stays as tall as one chip row.
    chipScroll: {
      flexGrow: 0,
    },
    chipRow: {
      alignItems: "center",
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      gap: Spacing.sm,
    },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing["xs-sm"],
      minHeight: MIN_TOUCH,
      paddingHorizontal: Spacing.md,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    chipSelected: {
      backgroundColor: Colors.accent,
      borderColor: Colors.accent,
    },
    chipPressed: { backgroundColor: Colors.surfacePressed },
    // The accent fill cannot darken, so a selected chip dims.
    chipSelectedPressed: { opacity: PRESSED_OPACITY },
    chipText: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textSecondary,
    },
    chipTextSelected: {
      color: Colors.textInverse,
    },
    mediaThumb: {
      width: 40,
      height: 40,
      borderRadius: Radius.md,
      overflow: "hidden",
      backgroundColor: Colors.surface,
      borderWidth: 1,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    hintState: {
      alignItems: "center",
      paddingHorizontal: Spacing.xl,
      paddingTop: Spacing["2xl"],
    },
    sectionTitle: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
      letterSpacing: 0.8,
      marginTop: Spacing.base,
      marginBottom: Spacing.xs,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      padding: Spacing.sm,
      borderRadius: Radius.lg,
      backgroundColor: Colors.surfaceRaised,
      marginBottom: Spacing.xs,
    },
    rowPressed: { backgroundColor: Colors.surfacePressed },
    channelIcon: {
      width: 36,
      height: 36,
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
      borderWidth: 1,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    chatName: {
      flex: 1,
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    messageBody: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    messageHead: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    messageChannel: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
      flexShrink: 1,
    },
    messageTime: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    messageSnippet: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
    messageSender: {
      color: Colors.textPrimary,
      fontWeight: FontWeight.medium,
    },
    messageMatch: {
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      backgroundColor: Colors.accentGhost,
    },
    emptyText: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
    },
  });
}
