// The dialog behind `showAlert()` in src/store/alert-store.ts, used in place of
// the OS Alert.alert box. Mounted once at the app root (app.tsx).
//
// It rides the app's one BottomSheet, so a confirm or a notice slides up within
// a thumb's reach like every picker and panel, rather than as a card in the
// middle of the screen.
//
// Buttons stack full-width, the most notable action on top: the others first (a
// default one filled, a destructive one in red), then the cancel button, if
// any, closest to the thumb, so the safe action is the easiest to hit. A
// backdrop tap or a drag-down dismisses without invoking any onPress, so a
// stray gesture can never trigger a destructive action.

import { type AlertButtonConfig, useAlertStore } from "@store/alert-store";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  BUTTON_HEIGHT,
  FontSize,
  FontWeight,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "../theme";

import BottomSheet from "./bottom-sheet";

export default function AlertModal(): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const { visible, title, message, buttons, hide } = useAlertStore();

  const cancelButton = buttons.find((b) => b.style === "cancel");
  const otherButtons = buttons.filter((b) => b.style !== "cancel");
  const ordered = [...otherButtons, ...(cancelButton ? [cancelButton] : [])];

  function handlePress(button: AlertButtonConfig): void {
    hide();
    button.onPress?.();
  }

  return (
    <BottomSheet visible={visible} onClose={hide} sheetStyle={styles.sheet}>
      {/* A header, so a screen reader opening the alert says what it is
          about before reading the buttons. */}
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <View style={styles.actions}>
        {ordered.map((button, i) => {
          const filled =
            button.style === "default" || button.style === undefined;
          return (
            <Pressable
              key={`${button.text}-${i}`}
              style={({ pressed }) => [
                filled ? styles.btnDefault : styles.btnOutline,
                pressed &&
                  (filled ? styles.btnFilledPressed : styles.btnOutlinePressed),
              ]}
              onPress={() => handlePress(button)}
              accessibilityRole="button"
              accessibilityLabel={button.text}
            >
              <Text
                style={
                  button.style === "destructive"
                    ? styles.btnDestructiveText
                    : button.style === "cancel"
                      ? styles.btnCancelText
                      : styles.btnDefaultText
                }
              >
                {button.text}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    sheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.sm,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
    },
    message: {
      fontSize: FontSize.base,
      color: Colors.textSecondary,
      lineHeight: 21,
      marginBottom: Spacing.sm,
    },
    actions: {
      width: "100%",
      gap: Spacing.sm,
      marginTop: Spacing.xs,
    },
    btnDefault: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
      alignItems: "center",
      justifyContent: "center",
    },
    btnDefaultText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.bold,
      color: Colors.textInverse,
    },
    btnOutline: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    // Every button answers the press: a confirm that does not acknowledge the
    // tap reads as "it didn't take", which is how a wipe gets tapped twice.
    btnFilledPressed: {
      opacity: PRESSED_OPACITY,
    },
    btnOutlinePressed: {
      backgroundColor: Colors.surfacePressed,
    },
    btnDestructiveText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.danger,
    },
    btnCancelText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
  });
}
