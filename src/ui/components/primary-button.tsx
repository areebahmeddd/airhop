// The single filled CTA surface for a screen's primary action (onboarding,
// confirmations). Near-black fill + inverse text, matching the same
// iMessage-style inversion used for outgoing message bubbles. The outline
// variant is the bordered pill of a second action beside it, as in the sheets,
// and the danger variant is that pill for a destructive one: the red is in the
// label, so the action does not outweigh the safe choice next to it.

import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import React, { useMemo } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import {
  BUTTON_HEIGHT,
  FontSize,
  FontWeight,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "../theme";

interface Props {
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
  // Spoken after the label, for saying WHY a disabled CTA is disabled. A dimmed
  // button with no stated blocker is the most common dead end in an onboarding
  // flow, and it is invisible to a screen reader without this.
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
  // When true the button reads as inactive: muted fill, muted label, no
  // press feedback, and taps do nothing. Used for gated CTAs (e.g. an
  // agreement checkbox must be ticked first).
  disabled?: boolean;
  variant?: "filled" | "outline" | "danger";
  // A glyph before the label, drawn in the label's color so it follows the
  // variant and the disabled state.
  icon?: FeatherIconName;
}

export default function PrimaryButton({
  label,
  onPress,
  accessibilityLabel,
  accessibilityHint,
  style,
  disabled = false,
  variant = "filled",
  icon,
}: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const outlined = variant !== "filled";
  return (
    <Pressable
      // Pressable's style callback, the one form every tappable surface here
      // uses: holding the press in state re-renders twice per tap, which a list
      // row cannot afford.
      style={({ pressed }) => [
        styles.button,
        outlined && styles.outline,
        style,
        disabled && styles.disabled,
        !disabled &&
          pressed &&
          (outlined ? styles.outlinePressed : styles.pressed),
      ]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
    >
      {icon !== undefined && (
        <Feather
          name={icon}
          size={16}
          color={
            disabled
              ? Colors.textMuted
              : variant === "danger"
                ? Colors.danger
                : variant === "outline"
                  ? Colors.textPrimary
                  : Colors.textInverse
          }
        />
      )}
      <Text
        style={[
          styles.label,
          variant === "outline" && styles.labelOutline,
          variant === "danger" && styles.labelDanger,
          disabled && styles.labelDisabled,
        ]}
        // Two lines, not one: at a large text size "Pay {amount} {unit}" or a
        // Tamil label outgrows the width, and a truncated action is unreadable
        // (WCAG 1.4.4). The pill grows from BUTTON_HEIGHT to fit the second.
        numberOfLines={2}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    button: {
      backgroundColor: Colors.accent,
      borderRadius: Radius.full,
      paddingVertical: Spacing["md-base"],
      // Keeps a wrapped label clear of the full radius, which curves into the
      // corners of a two-line pill.
      paddingHorizontal: Spacing.lg,
      minHeight: BUTTON_HEIGHT,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: Spacing.sm,
      // A transparent border when enabled, so disabling changes only its color,
      // never the button's geometry.
      borderWidth: 1,
      borderColor: "transparent",
    },
    pressed: {
      opacity: PRESSED_OPACITY,
    },
    outline: {
      backgroundColor: Colors.surfaceRaised,
      borderColor: Colors.borderStrong,
    },
    // A neutral fill darkens rather than dims.
    outlinePressed: {
      backgroundColor: Colors.surfacePressed,
    },
    // Disabled keeps a visible border: the raised fill barely differs from the
    // onboarding background, so without it the pill reads as stray gray text.
    disabled: {
      backgroundColor: Colors.surfaceRaised,
      borderColor: Colors.border,
    },
    label: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textInverse,
      letterSpacing: 0.1,
      textAlign: "center",
      // Wraps inside the row beside an icon instead of pushing past the pill.
      flexShrink: 1,
    },
    labelOutline: {
      color: Colors.textPrimary,
    },
    labelDanger: {
      color: Colors.danger,
    },
    labelDisabled: {
      color: Colors.textMuted,
    },
  });
}
