// The quote a reply carries, drawn above its body inside the bubble. Tapping
// it goes to the quoted message when the thread still holds it.

import { contentTextAlign } from "@i18n/layout";
import {
  FontSize,
  FontWeight,
  INVERSE_SECONDARY_OPACITY,
  LineHeight,
  LONG_PRESS_MS,
  Radius,
  Spacing,
  useThemeColors,
  withAlpha,
} from "@ui/theme";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";

interface Props {
  sender: string;
  snippet: string;
  isMine: boolean;
  onPress?: () => void;
  // The bubble's own long press, so holding the quote still opens the menu.
  onLongPress: () => void;
}

export default function ReplyQuote({
  sender,
  snippet,
  isMine,
  onPress,
  onLongPress,
}: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  return (
    <Pressable
      style={({ pressed }) => [
        styles.quote,
        isMine ? styles.quoteMine : styles.quoteTheirs,
        // A wash of its own, so a press deepens it rather than dimming.
        pressed &&
          onPress !== undefined &&
          (isMine ? styles.quotePressedMine : styles.quotePressedTheirs),
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
      delayLongPress={LONG_PRESS_MS}
      // Read as part of the bubble's label; the jump is offered as one of its
      // screen-reader actions.
      accessible={false}
    >
      <Text
        style={[styles.sender, isMine ? styles.inkMine : styles.senderTheirs]}
        numberOfLines={1}
      >
        {sender}
      </Text>
      <Text
        style={[
          styles.snippet,
          isMine ? styles.snippetMine : styles.snippetTheirs,
          { textAlign: contentTextAlign(snippet) },
        ]}
        numberOfLines={2}
      >
        {snippet}
      </Text>
    </Pressable>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    quote: {
      // Concentric with the bubble: its xl corner less the padding it sits in.
      borderRadius: Radius.md,
      borderStartWidth: 3,
      paddingVertical: Spacing.xs,
      paddingHorizontal: Spacing.sm,
      marginBottom: Spacing.xs,
    },
    // Your bubble is the accent fill, so the quote is a control on it.
    quoteMine: {
      borderStartColor: Colors.textInverse,
      backgroundColor: Colors.onAccentFill,
    },
    quoteTheirs: {
      borderStartColor: Colors.accent,
      backgroundColor: withAlpha(Colors.textPrimary, 0.06),
    },
    quotePressedMine: {
      backgroundColor: Colors.onAccentPressed,
    },
    quotePressedTheirs: {
      backgroundColor: withAlpha(Colors.textPrimary, 0.12),
    },
    sender: {
      fontSize: FontSize.xs,
      lineHeight: LineHeight.xs,
      fontWeight: FontWeight.semibold,
    },
    inkMine: { color: Colors.textInverse },
    senderTheirs: { color: Colors.textPrimary },
    snippet: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
    },
    snippetMine: {
      color: Colors.textInverse,
      opacity: INVERSE_SECONDARY_OPACITY,
    },
    snippetTheirs: { color: Colors.textSecondary },
  });
}
