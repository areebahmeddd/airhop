// Stands in for the Avatar on a private group's row: the same circle in the
// same place as RelayGlyph's, so the Direct list keeps its rhythm, with the
// people icon groups carry everywhere else (the new-group sheet, forwarding).
//
// Colorless, as RelayGlyph is: Avatar tints by peer ID, and a group has no one
// peer to tint by. Hidden from screen readers, since the row says "Group" in
// words.

import { Feather } from "@react-native-vector-icons/feather/static";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import { useThemeColors } from "../theme";

interface Props {
  size?: number;
}

export default function GroupGlyph({ size = 40 }: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Feather
        name="users"
        size={Math.round(size * 0.42)}
        color={Colors.textSecondary}
      />
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    circle: {
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 1,
      borderColor: Colors.border,
      backgroundColor: Colors.surfaceRaised,
    },
  });
}
