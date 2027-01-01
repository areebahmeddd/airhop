// Support sub-screen. One link, which leaves the app on both platforms.
//
// It must never go straight to a checkout. App Store Review Guideline 3.1.1
// treats an in-app path to a payment sheet as a purchase that has to go through
// in-app purchase, and the carve-outs (registered nonprofits, person-to-person
// gifts) do not cover supporting an individual developer. GitHub Sponsors is a
// third-party page the user already has an account relationship with, not a
// checkout this app is presenting.

import { useT } from "@i18n";
import {
  FontSize,
  LineHeight,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import React, { useMemo } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";
import {
  SettingLinkRow,
  SettingsScroll,
  SubHeader,
  useSharedStyles,
} from "../settings-primitives";

interface Props {
  onBack: () => void;
}

const GITHUB_SPONSORS_URL = "https://github.com/sponsors/areebahmeddd";

export default function SupportScreen({ onBack }: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const T = useT();
  const styles = useSharedStyles();
  const localStyles = useMemo(() => createLocalStyles(Colors), [Colors]);
  return (
    <View style={styles.container}>
      <SubHeader title={T("settings.section.support")} onBack={onBack} />
      <SettingsScroll>
        <View style={styles.section}>
          <View style={styles.settingsGroup}>
            <SettingLinkRow
              id="support-sponsors"
              icon="github"
              label={T("settings.support.sponsors")}
              description={T("settings.support.sponsors_desc")}
              onPress={() => void Linking.openURL(GITHUB_SPONSORS_URL)}
              accessibilityLabel={T("settings.support.sponsors_a11y")}
              external
            />
          </View>
        </View>
        <View style={localStyles.note}>
          <Text style={localStyles.noteText}>{T("settings.support.note")}</Text>
        </View>
      </SettingsScroll>
    </View>
  );
}

function createLocalStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    note: {
      marginTop: Spacing.xs,
      backgroundColor: Colors.surface,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      padding: Spacing.base,
    },
    noteText: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
  });
}
