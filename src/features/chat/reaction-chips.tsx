// The reaction chips under a bubble. Tapping one sends the same reaction again,
// which every client reads as a toggle. A double tap counts once: its second tap
// would undo the first, or hit the chip that slid into its place.

import type { AggregatedReaction } from "@core/mesh/wire/message-interaction";
import { useT } from "@i18n";
import {
  CHIP_HEIGHT,
  CHIP_HIT_SLOP,
  FontSize,
  FontWeight,
  LineHeight,
  MaxFontScale,
  MIN_TOUCH,
  OWN_REACTION_WASH_ALPHA,
  Radius,
  Spacing,
  useThemeColors,
  withAlpha,
} from "@ui/theme";
import { isDoubleTap } from "@utils/double-tap";
import { formatNumber } from "@utils/format";
import React, { useMemo, useRef } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type GestureResponderEvent,
} from "react-native";

interface Props {
  reactions: readonly AggregatedReaction[];
  isMine: boolean;
  // Absent while selecting, when a tap belongs to the row.
  onToggle?: (emoji: string) => void;
}

export default function ReactionChips({
  reactions,
  isMine,
  onToggle,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const lastTapMs = useRef<number | undefined>(undefined);

  function handlePress(emoji: string, event: GestureResponderEvent): void {
    const tapMs = event.nativeEvent.timestamp;
    const repeated = isDoubleTap(lastTapMs.current, tapMs);
    lastTapMs.current = tapMs;
    if (!repeated) onToggle?.(emoji);
  }

  return (
    <View style={[styles.row, isMine && styles.rowMine]}>
      {reactions.map((reaction) => (
        <Pressable
          key={reaction.emoji}
          style={({ pressed }) => [
            styles.chip,
            reaction.includesCurrentUser && styles.chipOwn,
            pressed && styles.chipPressed,
          ]}
          onPress={(event) => handlePress(reaction.emoji, event)}
          disabled={onToggle === undefined}
          hitSlop={CHIP_HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel={T("chat.reaction.chip", {
            emoji: reaction.emoji,
          })}
          accessibilityValue={{ text: formatNumber(reaction.count) }}
          accessibilityState={{
            selected: reaction.includesCurrentUser,
            disabled: onToggle === undefined,
          }}
        >
          <Text
            style={styles.emoji}
            maxFontSizeMultiplier={MaxFontScale.chrome}
          >
            {reaction.emoji}
          </Text>
          {reaction.count > 1 && (
            <Text
              maxFontSizeMultiplier={MaxFontScale.chrome}
              style={[
                styles.count,
                reaction.includesCurrentUser && styles.countOwn,
              ]}
            >
              {formatNumber(reaction.count)}
            </Text>
          )}
        </Pressable>
      ))}
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    // The chips' vertical slop must not reach the bubble above (its bottom
    // edge holds the time and the retry tick) or a wrapped row's chips, so
    // the row clears one slop above it and two between its own lines.
    row: {
      flexDirection: "row",
      flexWrap: "wrap",
      columnGap: Spacing.xs,
      rowGap: CHIP_HIT_SLOP.top + CHIP_HIT_SLOP.bottom,
      marginTop: CHIP_HIT_SLOP.top,
    },
    rowMine: { justifyContent: "flex-end" },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.xs,
      minHeight: CHIP_HEIGHT,
      minWidth: MIN_TOUCH,
      paddingHorizontal: Spacing.sm,
      borderRadius: Radius.full,
      // The page and a raised surface are close in both themes, so the edge
      // carries the separation.
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surfaceRaised,
    },
    chipOwn: {
      borderColor: Colors.accent,
      backgroundColor: withAlpha(Colors.accent, OWN_REACTION_WASH_ALPHA),
    },
    chipPressed: { backgroundColor: Colors.surfacePressed },
    emoji: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
    },
    count: {
      fontSize: FontSize.xs,
      lineHeight: LineHeight.xs,
      fontWeight: FontWeight.medium,
      color: Colors.textSecondary,
    },
    countOwn: {
      color: Colors.textPrimary,
      fontWeight: FontWeight.semibold,
    },
  });
}
