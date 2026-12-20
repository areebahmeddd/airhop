// Undo Send pill: shown just above the compose bar while a message is held in
// its brief send window. A thin line along its bottom shrinks toward the start
// edge as a countdown; tapping Undo pulls the message back into the input.

import { useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import {
  FontSize,
  FontWeight,
  HIT_SLOP,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useEffect, useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

export default function UndoSendPill({
  onUndo,
  durationMs,
}: {
  onUndo: () => void;
  durationMs: number;
}): React.JSX.Element {
  const Colors = useThemeColors();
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
