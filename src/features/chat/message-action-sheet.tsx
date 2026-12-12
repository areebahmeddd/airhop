// Long-press context menu for a message: the quick reactions, then reply,
// info, save, forward, copy, select and, in a public room, block the sender.
// It shares the bottom-sheet chrome of the attachment picker and the channel
// info sheet.

import {
  hasRemoteMediaMarkerPrefix,
  QUICK_REACTION_PALETTE,
} from "@core/mesh/wire/message-interaction";
import { useT } from "@i18n";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import type { ChatMessage } from "@store/chat-store";
import BottomSheet from "@ui/components/bottom-sheet";
import {
  FontSize,
  FontWeight,
  MaxFontScale,
  MIN_TOUCH,
  OWN_REACTION_WASH_ALPHA,
  Radius,
  Spacing,
  useThemeColors,
  withAlpha,
} from "@ui/theme";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const ACTION_ICON_SIZE = 17;

interface Props {
  message: ChatMessage | null;
  onClose: () => void;
  onForward: () => void;
  onCopy: () => void;
  onInfo: () => void;
  // Get an attachment out of the app. Received files live in Airhop's private
  // cache, so without this a photo or a document dies with the cache.
  onSave: () => void;
  // Enter selection mode with this message picked, for forwarding several at
  // once. Same place WhatsApp and Signal put it: the long-press menu.
  onSelect: () => void;
  // Offered only in a public room, where a stranger's message is the one place
  // to act on them.
  onBlock?: () => void;
  // Quote this message in the composer. Absent where it cannot be answered.
  onReply?: () => void;
  // Send one of the palette's reactions. Absent for a row that takes none.
  onReact?: (emoji: string) => void;
  // The emoji this user already has on the message, NFC, shown as chosen:
  // picking one again takes it back.
  ownReactions?: ReadonlySet<string>;
}

export default function MessageActionSheet({
  message,
  onClose,
  onForward,
  onCopy,
  onInfo,
  onSave,
  onSelect,
  onBlock,
  onReply,
  onReact,
  ownReactions,
}: Props): React.JSX.Element | null {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  if (!message) return null;

  function act(action: () => void): void {
    action();
    onClose();
  }

  // Delivery info is only meaningful for your own outgoing messages.
  const canShowInfo =
    message.isMine && !message.isSystem && message.status !== undefined;

  // A row Airhop wrote is not forwarded (see forwardMessage), so it is not
  // offered. A place is, and explains why not when tapped: someone looking for
  // how to pass a location on is told, rather than finding nothing.
  // A live stream has nothing to forward until it ends as a recording.
  // A shared bitchat file's marker carries the key to it, so it is neither
  // copied nor passed on.
  const carriesMediaKey = hasRemoteMediaMarkerPrefix(message.text);
  const canForward =
    (message.systemKey === undefined || message.locationPin !== undefined) &&
    message.liveVideo === undefined &&
    !carriesMediaKey;

  // Photos and videos have somewhere to go (the system gallery); everything
  // else goes out through the share sheet, so the row says what will happen.
  const isGallery =
    message.attachment?.type === "image" ||
    message.attachment?.type === "video";

  const rows: {
    key: string;
    icon: FeatherIconName;
    label: string;
    onPress: () => void;
    color: string;
  }[] = [];
  if (onReply) {
    rows.push({
      key: "reply",
      icon: "corner-up-left",
      label: T("chat.action.reply"),
      onPress: onReply,
      color: Colors.textPrimary,
    });
  }
  if (canShowInfo) {
    rows.push({
      key: "info",
      icon: "info",
      label: T("chat.action.info"),
      onPress: onInfo,
      color: Colors.textPrimary,
    });
  }
  if (message.attachment) {
    rows.push({
      key: "save",
      icon: isGallery ? "download" : "share",
      label: isGallery
        ? T("chat.action.save_photos")
        : T("chat.action.save_copy"),
      onPress: onSave,
      color: Colors.textPrimary,
    });
  }
  if (canForward) {
    rows.push({
      key: "forward",
      icon: "corner-up-right",
      label: T("chat.action.forward"),
      onPress: onForward,
      color: Colors.textPrimary,
    });
  }
  if (message.text.length > 0 && !carriesMediaKey) {
    rows.push({
      key: "copy",
      icon: "copy",
      label: T("common.copy"),
      onPress: onCopy,
      color: Colors.textPrimary,
    });
  }
  rows.push({
    key: "select",
    icon: "check-circle",
    label: T("chat.action.select"),
    onPress: onSelect,
    color: Colors.textPrimary,
  });
  if (onBlock) {
    rows.push({
      key: "block",
      icon: "slash",
      label: T("chat.dm.block_confirm"),
      onPress: onBlock,
      color: Colors.danger,
    });
  }

  return (
    <BottomSheet visible onClose={onClose} sheetStyle={styles.sheet}>
      {/* The palette first, as every messenger puts it: one tap from the hold. */}
      {onReact && (
        <View style={styles.reactionGroup}>
          {QUICK_REACTION_PALETTE.map((emoji) => {
            const chosen = ownReactions?.has(emoji.normalize("NFC")) === true;
            return (
              <Pressable
                key={emoji}
                style={({ pressed }) => [
                  styles.reactionButton,
                  chosen && styles.reactionChosen,
                  pressed && styles.reactionPressed,
                ]}
                onPress={() => act(() => onReact(emoji))}
                accessibilityRole="button"
                accessibilityLabel={T("chat.action.react", { emoji })}
                accessibilityState={{ selected: chosen }}
              >
                <Text
                  style={styles.reactionEmoji}
                  maxFontSizeMultiplier={MaxFontScale.chrome}
                >
                  {emoji}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
      {/* One card of rows, matching the channel "more" sheet. */}
      <View style={styles.actionGroup}>
        {rows.map((row, i) => (
          <React.Fragment key={row.key}>
            {i > 0 && <View style={styles.divider} />}
            <ActionRow
              icon={row.icon}
              label={row.label}
              onPress={() => act(row.onPress)}
              color={row.color}
            />
          </React.Fragment>
        ))}
      </View>
    </BottomSheet>
  );
}

function ActionRow({
  icon,
  label,
  onPress,
  color,
}: {
  icon: FeatherIconName;
  label: string;
  onPress: () => void;
  color: string;
}): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <Pressable
      style={({ pressed }) => [
        styles.actionRow,
        pressed && styles.actionRowPressed,
      ]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Feather name={icon} size={ACTION_ICON_SIZE} color={color} />
      <Text style={[styles.actionLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    sheet: {
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing["2xl"],
    },
    reactionGroup: {
      flexDirection: "row",
      justifyContent: "space-between",
      padding: Spacing.xs,
      marginBottom: Spacing.md,
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
    },
    reactionButton: {
      width: MIN_TOUCH,
      height: MIN_TOUCH,
      alignItems: "center",
      justifyContent: "center",
      // Concentric: the card's Radius.lg less its Spacing.xs padding.
      borderRadius: Radius.md,
    },
    // Drawn as the chip under the message is when the reaction is yours.
    reactionChosen: {
      borderWidth: 1,
      borderColor: Colors.accent,
      backgroundColor: withAlpha(Colors.accent, OWN_REACTION_WASH_ALPHA),
    },
    reactionPressed: { backgroundColor: Colors.surfacePressed },
    reactionEmoji: { fontSize: FontSize.xl },
    actionGroup: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      overflow: "hidden",
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.base,
      paddingVertical: Spacing.md,
      paddingHorizontal: Spacing.base,
    },
    actionRowPressed: { backgroundColor: Colors.surfacePressed },
    divider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
      // Where the label starts: the row's padding, icon and gap.
      marginStart: Spacing.base + ACTION_ICON_SIZE + Spacing.base,
    },
    actionLabel: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
    },
  });
}
