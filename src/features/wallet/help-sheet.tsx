// The wallet's help sheet: what Send, Receive, Zap, a mint and the recovery
// phrase each are, opened from the app header's help button.

import { useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import BottomSheet from "@ui/components/bottom-sheet";
import {
  FontSize,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function HelpSheet({
  visible,
  onClose,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      sheetStyle={[styles.modalSheet, styles.scrollSheet]}
      scrollable
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoPanel}>
          {[
            {
              icon: "help-circle" as const,
              title: T("wallet.explain.title"),
              body: T("wallet.explain.intro"),
            },
            {
              icon: "arrow-up" as const,
              title: T("wallet.explain.send"),
              body: T("wallet.explain.send_desc"),
            },
            {
              icon: "arrow-down" as const,
              title: T("wallet.explain.receive"),
              body: T("wallet.explain.receive_desc"),
            },
            {
              icon: "zap" as const,
              title: T("wallet.explain.zap"),
              body: T("wallet.explain.zap_desc"),
            },
            {
              icon: "plus" as const,
              title: T("wallet.mint.add_short"),
              body: T("wallet.explain.add_mint_desc"),
            },
            {
              icon: "shield" as const,
              title: T("wallet.backup.phrase"),
              body: T("wallet.explain.phrase_desc"),
            },
          ].map((row, index) => (
            <View key={row.title}>
              {index > 0 && <View style={styles.infoPanelDivider} />}
              <View style={styles.infoPanelRow}>
                <Feather
                  name={row.icon}
                  size={16}
                  color={Colors.textMuted}
                  style={styles.infoPanelIcon}
                />
                <View style={styles.infoPanelText}>
                  <Text style={styles.infoPanelTitle}>{row.title}</Text>
                  <Text style={styles.infoPanelBody}>{row.body}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    modalSheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
    },
    // Six explanations can outgrow a small screen.
    scrollSheet: {
      maxHeight: "80%",
    },
    infoPanel: {
      backgroundColor: Colors.surface,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      padding: Spacing.base,
      gap: Spacing.md,
    },
    infoPanelRow: {
      flexDirection: "row",
      gap: Spacing.md,
      alignItems: "flex-start",
      paddingVertical: Spacing.xs,
    },
    infoPanelIcon: {
      marginTop: Spacing["2xs"],
      flexShrink: 0,
    },
    infoPanelText: {
      flex: 1,
      gap: 3,
    },
    infoPanelTitle: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    infoPanelBody: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    infoPanelDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: Colors.border,
    },
  });
}
