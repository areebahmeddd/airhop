// The round check of a multi-select: thread rows while messages are being
// selected, and peer pickers. One component, so every selection draws the same
// control.

import { Feather } from "@react-native-vector-icons/feather/static";
import React, { useMemo } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import { Radius, useThemeColors } from "../theme";

export const SELECT_CHECK_SIZE = 22;

interface Props {
  selected: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function SelectCheck({
  selected,
  style,
}: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <View style={[styles.check, selected && styles.checkOn, style]}>
      {selected && (
        <Feather name="check" size={13} color={Colors.textInverse} />
      )}
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    check: {
      width: SELECT_CHECK_SIZE,
      height: SELECT_CHECK_SIZE,
      borderRadius: Radius.full,
      borderWidth: 1.5,
      // A text token doing border duty: a checkbox owes WCAG 1.4.11's 3:1, and
      // borderStrong measures 1.58:1 on the page in light, 1.81:1 in dark.
      borderColor: Colors.textMuted,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    checkOn: {
      backgroundColor: Colors.accent,
      borderColor: Colors.accent,
    },
  });
}
