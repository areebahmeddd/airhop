// What the next message answers, shown above the compose bar until it is sent
// or dismissed.

import { useT } from "@i18n";
import { contentTextAlign } from "@i18n/layout";
import { Feather } from "@react-native-vector-icons/feather/static";
import {
  FontSize,
  FontWeight,
  hitSlopFor,
  LineHeight,
  PRESSED_OPACITY,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Drawn size of the dismiss glyph, grown to the touch floor by slop.
const DISMISS_SIZE = 24;

interface Props {
  name: string;
  snippet: string;
  onDismiss: () => void;
}

export default function ReplyBanner({
  name,
  snippet,
  onDismiss,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  return (
    <View style={styles.banner}>
      <Feather name="corner-up-left" size={16} color={Colors.textMuted} />
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>
          {T("chat.reply.replying_to", { name })}
        </Text>
        {snippet.length > 0 && (
          <Text
            style={[styles.snippet, { textAlign: contentTextAlign(snippet) }]}
            numberOfLines={1}
          >
            {snippet}
          </Text>
        )}
      </View>
      <Pressable
        style={({ pressed }) => [styles.dismiss, pressed && styles.pressed]}
        onPress={onDismiss}
        hitSlop={hitSlopFor(DISMISS_SIZE)}
        accessibilityRole="button"
        accessibilityLabel={T("chat.reply.cancel")}
      >
        <Feather name="x" size={16} color={Colors.textMuted} />
      </Pressable>
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    banner: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      // The accent bar ties it to the quote the message will carry.
      borderStartWidth: 3,
      borderStartColor: Colors.accent,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      // The compose bar's own ground, since the two read as one control.
      backgroundColor: Colors.bg,
    },
    text: { flex: 1, gap: Spacing["2xs"] },
    title: {
      fontSize: FontSize.xs,
      lineHeight: LineHeight.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    snippet: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
      color: Colors.textSecondary,
    },
    dismiss: {
      width: DISMISS_SIZE,
      height: DISMISS_SIZE,
      alignItems: "center",
      justifyContent: "center",
    },
    // No fill of its own, so a press dims it.
    pressed: { opacity: PRESSED_OPACITY },
  });
}
