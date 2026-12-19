// The chrome over a full-screen QR camera: a top bar with a close control and
// a title, and the square to aim at with its hint. White on the camera image in
// either theme, so it reads the same over a bright or a dark scene.

import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  CameraChrome,
  FontSize,
  FontWeight,
  HIT_SLOP,
  PRESSED_OPACITY,
  Radius,
  Spacing,
} from "../theme";

// With HIT_SLOP around it, the control clears MIN_TOUCH.
const ICON_BUTTON_SIZE = 40;

export function ScannerTopBar({
  title,
  onClose,
  closeLabel,
  closeIcon = "x",
}: {
  title: string;
  onClose: () => void;
  closeLabel: string;
  closeIcon?: FeatherIconName;
}): React.JSX.Element {
  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={onClose}
        // Dims rather than darkens: there is no neutral fill on a camera image.
        style={({ pressed }) => [styles.iconButton, pressed && styles.pressed]}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={closeLabel}
      >
        <Feather
          name={closeIcon}
          // A back chevron keeps the size every other back chevron has.
          size={closeIcon === "x" ? 22 : 24}
          color={CameraChrome.foreground}
        />
      </Pressable>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {/* Balances the close control, so the title sits centered. */}
      <View style={styles.iconButton} />
    </View>
  );
}

// The hint is a live region when it can change under the camera (a wrong code),
// so a screen reader hears the change without leaving the viewfinder.
export function ScannerFrame({
  hint,
  hintChanges = false,
}: {
  hint: string;
  hintChanges?: boolean;
}): React.JSX.Element {
  return (
    <View style={styles.frameWrap} pointerEvents="none">
      <View style={styles.frame} />
      <Text
        style={styles.hint}
        accessibilityLiveRegion={hintChanges ? "polite" : undefined}
      >
        {hint}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.sm,
  },
  iconButton: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    borderRadius: Radius.full,
    backgroundColor: CameraChrome.scrim,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: {
    opacity: PRESSED_OPACITY,
  },
  title: {
    flex: 1,
    fontSize: FontSize.base,
    fontWeight: FontWeight.semibold,
    color: CameraChrome.foreground,
    textAlign: "center",
  },
  frameWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  frame: {
    width: CameraChrome.frameSize,
    height: CameraChrome.frameSize,
    borderRadius: Radius.xl,
    borderWidth: 2,
    borderColor: CameraChrome.foreground,
  },
  hint: {
    fontSize: FontSize.sm,
    color: CameraChrome.foreground,
    textAlign: "center",
  },
});
