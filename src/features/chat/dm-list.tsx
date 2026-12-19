// Direct list screen: one-on-one conversations ("dm:<peerID>") and the private
// groups ("group:<id>") beside them, ordered together, as utils/chat-list
// assigns them. Swipe or long-press a row for More, the same gesture as the
// Channels list, so both chat surfaces manage conversations consistently. A
// group's More offers what a person's does except the person: its info, and
// Leave in place of remove, block and delete.

import { t, tPlural, useT } from "@i18n";
import { directionMark, trailingSwipeActions } from "@i18n/layout";
import { fillRichText } from "@i18n/rich-text";
import { held } from "@platform/haptics";
import { Feather } from "@react-native-vector-icons/feather/static";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons/static";
import { getMeshService } from "@services/mesh-service";
import { showAlert } from "@store/alert-store";
import { useBlockedStore } from "@store/blocked-store";
import { useChatStore } from "@store/chat-store";
import { loadDraft } from "@store/composer-drafts";
import { isVerified, useContactsStore } from "@store/contacts-store";
import { useGroupStore } from "@store/group-store";
import { isPresent, usePeerStore } from "@store/peer-store";
import { useSettingsStore } from "@store/settings-store";
import Avatar from "@ui/components/avatar";
import BottomSheet from "@ui/components/bottom-sheet";
import EmptyState from "@ui/components/empty-state";
import GroupGlyph from "@ui/components/group-glyph";
import RelayGlyph from "@ui/components/relay-glyph";
import UnreadBadge from "@ui/components/unread-badge";
import { usePullRefreshColors } from "@ui/hooks/use-pull-refresh";
import {
  Duration,
  FontSize,
  FontWeight,
  LONG_PRESS_MS,
  MIN_TOUCH,
  Radius,
  Spacing,
  TAB_BAR_CLEARANCE,
  useThemeColors,
} from "@ui/theme";
import { isGroupChannel, peerIDOfDm } from "@utils/channel-key";
import { dmMatches, type DmFilter } from "@utils/chat-filter";
import { chatListOf, MAX_PINNED_PER_LIST } from "@utils/chat-list";
import { sortConversationsByActivity } from "@utils/conversation-order";
import { formatListTimestamp, formatNumber } from "@utils/format";
import {
  messageRetentionWindowMs,
  withoutExpiredInAll,
} from "@utils/message-expiry";
import { messagePreviewText } from "@utils/message-preview";
import { resolveDisplayName } from "@utils/peer-display-name";
import { previewRow } from "@utils/thread-interactions";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, { FadeIn, LinearTransition } from "react-native-reanimated";
import ChannelInfoSheet from "./channel-info-sheet";
import ContactInfoSheet from "./contact-info-sheet";
import {
  confirmLeaveConversation,
  leaveConversation,
} from "./leave-conversation";
import {
  isBlockedThread,
  setAsideBlockedThread,
} from "./set-aside-blocked-thread";
import { useAwaitingReceipt } from "./use-awaiting-receipt";

const AVATAR_SIZE = 46;

// The leading glyph of a row in the More sheet.
const MORE_ICON_SIZE = 18;

// What a row and its More sheet are titled by: a group's name, or the person.
function conversationName(channel: string): string {
  if (isGroupChannel(channel)) {
    return (
      useGroupStore.getState().nameForChannel(channel) ?? t("chat.group_badge")
    );
  }
  return resolveDisplayName(peerIDOfDm(channel));
}

interface Props {
  onSelectDM: (channel: string) => void;
  filter: DmFilter;
}

export default function DmList({
  onSelectDM,
  filter,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const pullRefreshColors = usePullRefreshColors();
  const channels = useChatStore((s) => s.channels);
  const messages = useChatStore((s) => s.messages);
  const unreadCounts = useChatStore((s) => s.unreadCounts);
  const clearChannelMessages = useChatStore((s) => s.clearChannelMessages);
  const pinnedChannels = useChatStore((s) => s.pinnedChannels);
  const togglePinChannel = useChatStore((s) => s.togglePinChannel);
  const mutedChannels = useChatStore((s) => s.mutedChannels);
  const toggleMuteChannel = useChatStore((s) => s.toggleMuteChannel);
  // The whole store, so a block or an unblock re-renders the list.
  const { blockPeer, isBlocked } = useBlockedStore();
  const removeContact = useContactsStore((s) => s.removeContact);
  const contacts = useContactsStore((s) => s.contacts);
  // Subscribed so a group's row follows its name, from an invite through a
  // rename; read by conversationName.
  useGroupStore((s) => s.groups);
  useGroupStore((s) => s.invites);
  // Subscribe to the peers Map so the list re-renders when any peer
  // comes online or goes offline (Map reference changes on every upsert).
  const peerMap = usePeerStore((s) => s.peers);
  // Snapshot of Date.now() refreshed every 15 s; avoids calling the impure
  // function inside renderItem (React Compiler / react-hooks/purity rule).
  const [nowMs, setNowMs] = useState(Date.now);
  useEffect(() => {
    const id = setInterval(() => setNowMs(Date.now()), 15_000);
    return () => clearInterval(id);
  }, []);
  // Rows disappearing messages retired leave the preview and the order within
  // a tick of expiring, as they leave the thread, not at the next sweep.
  const messageRetentionDays = useSettingsStore((s) => s.messageRetentionDays);
  const awaitingReceipt = useAwaitingReceipt();
  const shownMessages = useMemo(
    () =>
      withoutExpiredInAll(
        messages,
        nowMs,
        messageRetentionWindowMs(messageRetentionDays),
        awaitingReceipt,
      ),
    [messages, nowMs, messageRetentionDays, awaitingReceipt],
  );
  const [refreshing, setRefreshing] = useState(false);
  const [moreOptionsDM, setMoreOptionsDM] = useState<string | null>(null);
  // Which DM's contact-info sheet is open (null when closed).
  const [infoChannel, setInfoChannel] = useState<string | null>(null);
  // Which group's info sheet is open (null when closed).
  const [groupInfoChannel, setGroupInfoChannel] = useState<string | null>(null);
  const swipeableRefs = useRef(new Map<string, SwipeableMethods>()).current;

  function handleRefresh(): void {
    setRefreshing(true);
    getMeshService()?.refresh();
    setTimeout(() => setRefreshing(false), Duration.refreshSpinner);
  }

  function handleSwipeMore(channel: string): void {
    swipeableRefs.get(channel)?.close();
    setMoreOptionsDM(channel);
  }

  function handleShowInfo(channel: string): void {
    setMoreOptionsDM(null);
    if (isGroupChannel(channel)) setGroupInfoChannel(channel);
    else setInfoChannel(channel);
  }

  function handleMuteDM(channel: string): void {
    setMoreOptionsDM(null);
    toggleMuteChannel(channel);
  }

  function handleClearDM(channel: string): void {
    setMoreOptionsDM(null);
    showAlert(
      t("chat.dm.clear"),
      t(
        isGroupChannel(channel)
          ? "chat.channels.clear_body"
          : "chat.dm.clear_body",
        { name: conversationName(channel) },
      ),
      [
        { text: T("common.cancel"), style: "cancel" },
        {
          text: T("chat.clear_confirm"),
          style: "destructive",
          onPress: () => clearChannelMessages(channel),
        },
      ],
    );
  }

  // Remove contact: forget the person (contact + ephemeral peer entry) and the
  // conversation. Not a block: if they are still nearby they reappear on the
  // Mesh tab and can be messaged again.
  //
  // Not a block, so their queued mail still goes: a message the user already
  // pressed send on is sent as far as they know, and tidying a contact list
  // should not quietly unsend it.
  function handleRemoveContactDM(channel: string): void {
    setMoreOptionsDM(null);
    const peerID = peerIDOfDm(channel);
    showAlert(
      t("chat.dm.remove_contact"),
      t("chat.dm.remove_contact_body", { name: resolveDisplayName(peerID) }),
      [
        { text: T("common.cancel"), style: "cancel" },
        {
          text: T("common.remove"),
          style: "destructive",
          onPress: () => {
            leaveConversation(channel);
            removeContact(peerID);
            usePeerStore.getState().removePeer(peerID);
          },
        },
      ],
    );
  }

  // Block: refuse to hear from them again. Enforced in mesh-service
  // (announces and messages dropped before reaching any store), so a block
  // survives them re-announcing. The thread and contact are kept, as from the
  // thread itself, so an unblock brings them back.
  function handleBlockDM(channel: string): void {
    setMoreOptionsDM(null);
    const peerID = peerIDOfDm(channel);
    showAlert(
      t("chat.dm.block"),
      t("chat.dm.block_body", { name: resolveDisplayName(peerID) }),
      [
        { text: T("common.cancel"), style: "cancel" },
        {
          text: t("chat.dm.block_confirm"),
          style: "destructive",
          onPress: () => {
            blockPeer(peerID);
            // Tear down the live crypto session and link maps too, not just the
            // UI entry (forgetPeer also drops them from the peer store).
            getMeshService()?.forgetPeer(peerID);
            setAsideBlockedThread(channel);
          },
        },
      ],
    );
  }

  function handleDeleteDM(channel: string): void {
    setMoreOptionsDM(null);
    showAlert(t("chat.dm.delete"), t("chat.dm.delete_body"), [
      { text: T("common.cancel"), style: "cancel" },
      {
        text: T("common.delete"),
        style: "destructive",
        // Only the conversation view is removed. The peer stays in contacts
        // (unlike Remove contact), so this is a clean "hide this chat" rather
        // than "forget this person".
        onPress: () => leaveConversation(channel),
      },
    ]);
  }

  function handlePinDM(channel: string): void {
    setMoreOptionsDM(null);
    if (!togglePinChannel(channel)) {
      showAlert(
        t("chat.pin_limit", { max: formatNumber(MAX_PINNED_PER_LIST) }),
        t("chat.pin_limit_body"),
      );
    }
  }

  function handleLeaveGroup(channel: string): void {
    setMoreOptionsDM(null);
    confirmLeaveConversation(channel, conversationName(channel));
  }

  // People and groups in one order: pinned first, then most recent activity,
  // the same rule the channel list uses.
  const dmChannels = sortConversationsByActivity(
    channels.filter(
      (c) =>
        chatListOf(c) === "dms" &&
        // A block from a room keeps the thread for an unblock to bring back.
        !isBlockedThread(c, isBlocked) &&
        dmMatches(c, filter, {
          unreadCount: (channel) => unreadCounts[channel] ?? 0,
          isVerified: (peerID) => isVerified(contacts[peerID]),
          isNearby: (peerID) => {
            const entry = peerMap.get(peerID);
            return entry !== undefined && isPresent(entry, nowMs);
          },
        }),
    ),
    shownMessages,
    pinnedChannels,
  );

  // The More sheet's subject.
  const moreIsGroup = moreOptionsDM !== null && isGroupChannel(moreOptionsDM);
  const moreIsRelay =
    moreOptionsDM !== null &&
    !moreIsGroup &&
    peerMap.get(peerIDOfDm(moreOptionsDM))?.isRelay === true;
  const moreName =
    moreOptionsDM === null ? "" : conversationName(moreOptionsDM);

  return (
    <View style={styles.container}>
      <FlatList
        data={dmChannels}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          const isGroup = isGroupChannel(item);
          // Meaningless on a group row, which reads no peer by it.
          const peerID = peerIDOfDm(item);
          const username = conversationName(item);
          const msgs = shownMessages[item] ?? [];
          // A reaction taken back is not news, so the row skips it.
          const last = previewRow(msgs);
          // One line, as a preview is: newlines and runs of spaces collapse.
          const draft = loadDraft(item).replace(/\s+/g, " ").trim();
          const peerEntry = isGroup ? undefined : peerMap.get(peerID);
          const isOnline =
            peerEntry !== undefined && isPresent(peerEntry, nowMs);
          // Only while its announces arrive: nothing is kept on the contact,
          // so an old thread with a node out of range reads like any other.
          const isRelay = peerEntry?.isRelay === true;
          const isPinned = pinnedChannels.includes(item);
          const isMuted = mutedChannels.includes(item);
          const verified = !isGroup && isVerified(contacts[peerID]);
          // A group's preview names who spoke, as a room's does; a person's
          // only says when it was you.
          const sender =
            last === undefined
              ? null
              : last.isMine
                ? T("chat.you")
                : isGroup
                  ? last.senderNickname
                  : null;

          // Formatted once for both the visible timestamp and the label below.
          const timeLabel =
            last === undefined ? null : formatListTimestamp(last.timestampMs);

          // The whole row as one sentence, matching the channel list.
          const rowLabel = [
            isGroup ? t("chat.a11y.group", { name: username }) : username,
            // Said, since the glyph that shows it is silent.
            isRelay ? t("mesh.peer.relay") : null,
            verified ? t("chat.contact.verified") : null,
            isOnline ? t("chat.dm.in_range") : null,
            (unreadCounts[item] ?? 0) > 0
              ? tPlural("chat.a11y.unread", unreadCounts[item] ?? 0)
              : null,
            isMuted ? t("chat.a11y.muted") : null,
            isPinned ? t("chat.a11y.pinned") : null,
            draft.length > 0
              ? T("chat.draft_preview", { draft })
              : last
                ? sender !== null
                  ? T("chat.sender_preview", {
                      sender,
                      preview: messagePreviewText(last),
                    })
                  : messagePreviewText(last)
                : T("chat.no_messages"),
            timeLabel,
          ]
            .filter((part) => part !== null)
            .join(", ");

          const row = (
            <Pressable
              style={({ pressed }) => [
                styles.row,
                pressed && styles.rowPressed,
              ]}
              onPress={() => onSelectDM(item)}
              // Long-press opens the same sheet the swipe does, for the reasons
              // the channel list gives.
              onLongPress={() => {
                held();
                handleSwipeMore(item);
              }}
              delayLongPress={LONG_PRESS_MS}
              accessibilityRole="button"
              accessibilityLabel={rowLabel}
              accessibilityHint={t("chat.dm.row_hint")}
            >
              {/* Avatar with presence dot (green in range, gray otherwise) */}
              {isGroup ? (
                <GroupGlyph size={AVATAR_SIZE} />
              ) : isRelay ? (
                <RelayGlyph
                  size={AVATAR_SIZE}
                  presence={isOnline ? "online" : "offline"}
                />
              ) : (
                <Avatar
                  username={username}
                  peerID={peerID}
                  size={AVATAR_SIZE}
                  presence={isOnline ? "online" : "offline"}
                />
              )}

              {/* Content */}
              <View style={styles.rowContent}>
                <View style={styles.rowTop}>
                  <View style={styles.nameRow}>
                    <Text style={styles.username} numberOfLines={1}>
                      {username}
                    </Text>
                    {/* Blue means verified app-wide. No mark for anyone
                        else: absence is the signal. */}
                    {verified && (
                      <Feather
                        name="shield"
                        size={14}
                        color={Colors.verified}
                      />
                    )}
                  </View>
                  <View style={styles.rowMeta}>
                    {last ? (
                      <Text style={styles.timestamp}>{timeLabel}</Text>
                    ) : null}
                    {isMuted && (
                      <Feather
                        name="bell-off"
                        size={13}
                        color={Colors.textMuted}
                      />
                    )}
                    {isPinned && (
                      <MaterialDesignIcons
                        name="pin"
                        size={13}
                        color={Colors.textMuted}
                      />
                    )}
                  </View>
                </View>
                <View style={styles.rowBottom}>
                  {draft.length > 0 ? (
                    // Templates, as in the channel list: the words around the
                    // value are the translator's to place.
                    <Text
                      style={[styles.preview, styles.previewDraft]}
                      numberOfLines={1}
                    >
                      {fillRichText(T("chat.draft_preview"), {
                        draft: (
                          <Text style={styles.previewDraftBody}>{draft}</Text>
                        ),
                      })}
                    </Text>
                  ) : last ? (
                    <Text style={styles.preview} numberOfLines={1}>
                      {sender !== null ? (
                        <>
                          {/* Built only from values, so the line takes its
                              direction from this mark rather than the first
                              letter of the message. */}
                          {directionMark}
                          {fillRichText(T("chat.sender_preview"), {
                            sender: (
                              <Text style={styles.previewSender}>{sender}</Text>
                            ),
                            preview: messagePreviewText(last),
                          })}
                        </>
                      ) : (
                        messagePreviewText(last)
                      )}
                    </Text>
                  ) : (
                    <Text style={styles.previewEmpty}>
                      {T("chat.no_messages")}
                    </Text>
                  )}
                  {(unreadCounts[item] ?? 0) > 0 && (
                    <UnreadBadge
                      count={unreadCounts[item] ?? 0}
                      muted={isMuted}
                      style={styles.badge}
                    />
                  )}
                </View>
              </View>
            </Pressable>
          );

          // The wrapper animates the row settling into place when the list
          // reorders (pin, new activity) and fading in and out on add and remove.
          return (
            <Animated.View
              layout={LinearTransition.duration(Duration.slow)}
              entering={FadeIn.duration(Duration.base)}
            >
              <ReanimatedSwipeable
                // The actions render beneath the row, which must be opaque to hide
                // them at rest.
                childrenContainerStyle={styles.swipeRow}
                ref={(ref) => {
                  if (ref) swipeableRefs.set(item, ref);
                  else swipeableRefs.delete(item);
                }}
                {...trailingSwipeActions(() => (
                  <View style={styles.swipeActions}>
                    <Pressable
                      style={styles.swipeAction}
                      onPress={() => handleSwipeMore(item)}
                      accessibilityRole="button"
                      accessibilityLabel={t("chat.dm.more_options", {
                        name: username,
                      })}
                    >
                      <Feather
                        name="more-horizontal"
                        size={18}
                        color={Colors.textSecondary}
                      />
                      <Text style={styles.swipeActionText}>
                        {T("chat.more")}
                      </Text>
                    </Pressable>
                  </View>
                ))}
              >
                {row}
              </ReanimatedSwipeable>
            </Animated.View>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            {...pullRefreshColors}
          />
        }
        ListEmptyComponent={
          filter === "all" ? (
            <EmptyState
              icon="message-circle"
              title={T("chat.dm.none")}
              subtitle={T("chat.dm.none_desc")}
            />
          ) : (
            <EmptyState icon="filter" title={T("chat.filter.none")} />
          )
        }
        contentContainerStyle={styles.list}
      />

      {/* Swipe "More" sheet: clear or delete a conversation */}
      <BottomSheet
        visible={moreOptionsDM !== null}
        onClose={() => setMoreOptionsDM(null)}
        sheetStyle={styles.modalSheet}
      >
        {moreOptionsDM && (
          <>
            <View style={styles.modalTitleRow}>
              {moreIsGroup ? (
                <GroupGlyph size={32} />
              ) : moreIsRelay ? (
                <RelayGlyph size={32} />
              ) : (
                <Avatar
                  username={moreName}
                  peerID={peerIDOfDm(moreOptionsDM)}
                  size={32}
                />
              )}
              {/* Said, since the glyph that shows it is silent. */}
              <Text
                style={styles.modalTitle}
                numberOfLines={1}
                accessibilityLabel={
                  moreIsGroup
                    ? t("chat.a11y.group", { name: moreName })
                    : moreIsRelay
                      ? t("mesh.peer.relay_named", { name: moreName })
                      : undefined
                }
              >
                {moreName}
              </Text>
            </View>

            {/* Everyday actions, grouped in one box. */}
            <View style={styles.moreRowsGroup}>
              <Pressable
                style={({ pressed }) => [
                  styles.moreRow,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => handleShowInfo(moreOptionsDM)}
                accessibilityRole="button"
              >
                <Feather
                  name="info"
                  size={MORE_ICON_SIZE}
                  color={Colors.textSecondary}
                />
                <Text style={styles.moreRowText}>
                  {moreIsGroup
                    ? T("chat.group.info")
                    : T("chat.dm.contact_info")}
                </Text>
              </Pressable>

              <View style={styles.moreDivider} />
              <Pressable
                style={({ pressed }) => [
                  styles.moreRow,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => handlePinDM(moreOptionsDM)}
                accessibilityRole="button"
              >
                <MaterialDesignIcons
                  name={
                    pinnedChannels.includes(moreOptionsDM) ? "pin-off" : "pin"
                  }
                  size={MORE_ICON_SIZE}
                  color={Colors.textSecondary}
                />
                <Text style={styles.moreRowText}>
                  {pinnedChannels.includes(moreOptionsDM)
                    ? T("chat.dm.unpin")
                    : T("chat.dm.pin")}
                </Text>
              </Pressable>

              <View style={styles.moreDivider} />
              <Pressable
                style={({ pressed }) => [
                  styles.moreRow,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => handleMuteDM(moreOptionsDM)}
                accessibilityRole="button"
              >
                <Feather
                  name={
                    mutedChannels.includes(moreOptionsDM) ? "bell" : "bell-off"
                  }
                  size={MORE_ICON_SIZE}
                  color={Colors.textSecondary}
                />
                <Text style={styles.moreRowText}>
                  {mutedChannels.includes(moreOptionsDM)
                    ? T("chat.dm.unmute")
                    : T("chat.dm.mute")}
                </Text>
              </Pressable>

              <View style={styles.moreDivider} />
              <Pressable
                style={({ pressed }) => [
                  styles.moreRow,
                  pressed && styles.rowPressed,
                ]}
                onPress={() => handleClearDM(moreOptionsDM)}
                accessibilityRole="button"
              >
                <Feather
                  name="x-circle"
                  size={MORE_ICON_SIZE}
                  color={Colors.textSecondary}
                />
                <Text style={styles.moreRowText}>{T("chat.dm.clear")}</Text>
              </Pressable>
            </View>

            {/* Destructive actions in their own red box. A group has no
                person to remove or block, and leaving is how it goes. */}
            {moreIsGroup ? (
              <View style={styles.moreRowsGroup}>
                <Pressable
                  style={({ pressed }) => [
                    styles.moreRow,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => handleLeaveGroup(moreOptionsDM)}
                  accessibilityRole="button"
                >
                  <Feather
                    name="log-out"
                    size={MORE_ICON_SIZE}
                    color={Colors.danger}
                  />
                  <Text style={[styles.moreRowText, styles.moreRowTextDanger]}>
                    {T("chat.info.leave_group")}
                  </Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.moreRowsGroup}>
                <Pressable
                  style={({ pressed }) => [
                    styles.moreRow,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => handleRemoveContactDM(moreOptionsDM)}
                  accessibilityRole="button"
                >
                  <Feather
                    name="user-x"
                    size={MORE_ICON_SIZE}
                    color={Colors.danger}
                  />
                  <Text style={[styles.moreRowText, styles.moreRowTextDanger]}>
                    {T("chat.dm.remove_contact_short")}
                  </Text>
                </Pressable>

                <View style={styles.moreDivider} />
                <Pressable
                  style={({ pressed }) => [
                    styles.moreRow,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => handleBlockDM(moreOptionsDM)}
                  accessibilityRole="button"
                >
                  <Feather
                    name="slash"
                    size={MORE_ICON_SIZE}
                    color={Colors.danger}
                  />
                  <Text style={[styles.moreRowText, styles.moreRowTextDanger]}>
                    {T("chat.dm.block_short")}
                  </Text>
                </Pressable>

                <View style={styles.moreDivider} />
                <Pressable
                  style={({ pressed }) => [
                    styles.moreRow,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => handleDeleteDM(moreOptionsDM)}
                  accessibilityRole="button"
                >
                  <Feather
                    name="trash-2"
                    size={MORE_ICON_SIZE}
                    color={Colors.danger}
                  />
                  <Text style={[styles.moreRowText, styles.moreRowTextDanger]}>
                    {T("chat.dm.delete_short")}
                  </Text>
                </Pressable>
              </View>
            )}
          </>
        )}
      </BottomSheet>

      <ContactInfoSheet
        channel={infoChannel}
        onClose={() => setInfoChannel(null)}
      />
      <ChannelInfoSheet
        channel={groupInfoChannel}
        onClose={() => setGroupInfoChannel(null)}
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
    list: {
      flexGrow: 1,
      paddingBottom: TAB_BAR_CLEARANCE,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      gap: Spacing.md,
      minHeight: 72,
    },
    rowPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    rowContent: {
      flex: 1,
      gap: 3,
    },
    rowTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    rowBottom: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    rowMeta: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      flexShrink: 0,
      marginStart: Spacing.sm,
    },
    nameRow: {
      flex: 1,
      minWidth: 0,
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
    },
    username: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
      flexShrink: 1,
    },
    timestamp: {
      fontSize: FontSize.xs,
      color: Colors.textPrimary,
    },
    preview: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      flex: 1,
    },
    previewSender: {
      color: Colors.textMuted,
    },
    previewDraft: {
      color: Colors.textPrimary,
      fontWeight: FontWeight.semibold,
    },
    previewDraftBody: {
      color: Colors.textSecondary,
      fontWeight: FontWeight.regular,
    },
    previewEmpty: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      fontStyle: "italic",
    },
    separator: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
      // Where the name starts: the row's padding, avatar and gap.
      marginStart: Spacing.base + AVATAR_SIZE + Spacing.md,
    },
    badge: {
      marginStart: Spacing.sm,
    },
    swipeActions: {
      flexDirection: "row",
      height: "100%",
    },
    swipeRow: {
      backgroundColor: Colors.bg,
    },
    swipeAction: {
      width: 72,
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      backgroundColor: Colors.border,
    },
    swipeActionText: {
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
    },
    modalSheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.base,
    },
    modalTitleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    modalTitle: {
      flexShrink: 1,
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    moreRowsGroup: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      overflow: "hidden",
    },
    moreRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.base,
      // Same 44pt floor as the channel list's sheet. Half the rows here are
      // destructive, which is where an undersized target costs the most.
      minHeight: MIN_TOUCH,
    },
    moreDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
      // Where the label starts: the row's padding, icon and gap.
      marginStart: Spacing.base + MORE_ICON_SIZE + Spacing.md,
    },
    moreRowText: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      fontWeight: FontWeight.medium,
    },
    moreRowTextDanger: {
      color: Colors.danger,
    },
  });
}
