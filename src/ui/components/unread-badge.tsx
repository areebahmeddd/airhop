// The unread count: a list row's trailing badge, one beside a section title,
// and one ringed on an icon button. One component, so every count draws the
// same digit in the same circle.
//
// Hidden from screen readers: each host states the count in its own label.

import React, { useMemo } from "react";
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  FontSize,
  FontWeight,
  LineHeight,
  MaxFontScale,
  Radius,
  Spacing,
  useThemeColors,
} from "../theme";

// A row's badge sits beside 13-15pt text and takes the larger circle; one
// beside chrome text or on an icon stays small enough not to hide it.
const ROW_SIZE = 18;
const COMPACT_SIZE = 16;

// Past two digits the exact count stops mattering and starts widening the pill.
const MAX_SHOWN = 99;

interface Props {
  count: number;
  // "ring" sits on top of an icon or a segment, cut out of it by a ring of the
  // page. A host on another surface sets borderColor to that surface.
  variant?: "row" | "compact" | "ring";
  // A muted conversation's count stays readable but steps back to gray, as
  // it already drops out of the app-level badges.
  muted?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function UnreadBadge({
  count,
  variant = "row",
  muted = false,
  style,
}: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <View
      style={[
        styles.badge,
        variant === "row" ? styles.row : styles.compact,
        variant === "ring" && styles.ring,
        muted && styles.muted,
        style,
      ]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <Text style={styles.digits} maxFontSizeMultiplier={MaxFontScale.badge}>
        {count > MAX_SHOWN ? `${String(MAX_SHOWN)}+` : String(count)}
      </Text>
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    badge: {
      backgroundColor: Colors.accent,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    row: {
      minWidth: ROW_SIZE,
      height: ROW_SIZE,
      paddingHorizontal: Spacing.xs,
    },
    compact: {
      minWidth: COMPACT_SIZE,
      height: COMPACT_SIZE,
      paddingHorizontal: Spacing.xs,
    },
    // textInverse on textMuted clears 4.5:1 in both themes.
    muted: {
      backgroundColor: Colors.textMuted,
    },
    // The ring eats into the circle, so the digits get less side padding.
    ring: {
      paddingHorizontal: Spacing["2xs"],
      borderWidth: 1.5,
      borderColor: Colors.bg,
    },
    // includeFontPadding off, or Android reserves ascender room a digit never
    // uses and the numeral sits low in the circle.
    digits: {
      fontSize: FontSize["2xs"],
      lineHeight: LineHeight["2xsTight"],
      includeFontPadding: false,
      fontVariant: ["tabular-nums"],
      fontWeight: FontWeight.bold,
      color: Colors.textInverse,
    },
  });
}
