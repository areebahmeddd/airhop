// Version sub-screen: the running version, the author credit, and a button
// that opens the store listing, since the store is what knows of and installs
// an update.

import {
  APP_STORE_URL,
  APP_VERSION,
  APP_VERSION_LABEL,
  AUTHOR_NAME,
  AUTHOR_URL,
  LICENSE_NAME,
  LICENSE_URL,
  PLAY_STORE_URL,
} from "@data/app-info";
import { birdForVersion } from "@data/releases";
import { useT } from "@i18n";
import { useRichText } from "@i18n/rich-text";
import PixelBird from "@ui/components/pixel-bird";
import PrimaryButton from "@ui/components/primary-button";
import UpperText from "@ui/components/upper-text";
import { useBirdFlap } from "@ui/hooks/use-bird-flap";
import { FontSize, FontWeight, Spacing, useThemeColors } from "@ui/theme";
import React, { useMemo } from "react";
import {
  Animated,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import {
  SettingsScroll,
  SubHeader,
  useSharedStyles,
} from "../settings-primitives";

interface Props {
  onBack: () => void;
}

export default function VersionScreen({ onBack }: Props): React.JSX.Element {
  const Colors = useThemeColors();
  const T = useT();
  const shared = useSharedStyles();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const bird = birdForVersion(APP_VERSION);

  // One translated sentence with the license name substituted in as a tappable
  // node, so a translator can put it wherever their language needs it. The name
  // itself stays English. See i18n/rich-text.tsx.
  const license = useRichText("settings.version.released_under", {
    license: (
      <Text
        style={styles.creditLink}
        onPress={() => void Linking.openURL(LICENSE_URL)}
        accessibilityRole="link"
        suppressHighlighting
      >
        {LICENSE_NAME}
      </Text>
    ),
  });

  // The same, with the heart drawn inline and the author's name as the link.
  const credit = useRichText("settings.version.credit", {
    heart: (
      <PixelHeart
        color={Colors.textPrimary}
        label={T("settings.version.heart_a11y")}
      />
    ),
    author: (
      <Text
        style={styles.creditLink}
        onPress={() => void Linking.openURL(AUTHOR_URL)}
        accessibilityRole="link"
        suppressHighlighting
      >
        {AUTHOR_NAME}
      </Text>
    ),
  });

  const flap = useBirdFlap(Spacing["sm-md"]);

  return (
    <View style={shared.container}>
      <SubHeader title={T("settings.about.version")} onBack={onBack} />
      <SettingsScroll fill>
        <Pressable style={styles.hero} onPress={flap.onTap} accessible={false}>
          <Animated.View style={{ transform: [{ translateY: flap.hop }] }}>
            <PixelBird
              color={Colors.textPrimary}
              cell={HERO_BIRD_CELL}
              frame={flap.frame}
            />
          </Animated.View>
          <Text style={styles.wordmark}>airhop</Text>
          <View style={styles.versionBlock}>
            <Text style={styles.version}>
              {T("settings.version.number", { version: APP_VERSION_LABEL })}
            </Text>
            {bird ? (
              <View style={styles.codenameRow}>
                <UpperText style={styles.codenameLabel}>
                  {T("settings.version.codename")}
                </UpperText>
                <Text style={styles.codenameName}>{bird}</Text>
              </View>
            ) : null}
          </View>
        </Pressable>

        <View style={styles.actions}>
          <PrimaryButton
            label={T("settings.version.check")}
            onPress={() =>
              void Linking.openURL(
                Platform.OS === "ios" ? APP_STORE_URL : PLAY_STORE_URL,
              )
            }
          />
        </View>

        <View style={styles.credit}>
          <Text style={styles.creditText}>{credit}</Text>
          <Text style={styles.creditText}>{license}</Text>
        </View>
      </SettingsScroll>
    </View>
  );
}

const HERO_BIRD_CELL = 3;

// A small pixel heart, the same shape as the landing footer's, drawn as a grid
// of square cells so it stays crisp at any density. Filled cells take the text
// color, so it reads in both themes.
const HEART_PIXELS = [
  [0, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0],
];
const CELL = 2;

function PixelHeart({
  color,
  label,
}: {
  color: string;
  label: string;
}): React.JSX.Element {
  return (
    <View
      style={{ width: HEART_PIXELS[0].length * CELL }}
      accessibilityLabel={label}
    >
      {HEART_PIXELS.map((row, y) => (
        <View key={y} style={{ flexDirection: "row" }}>
          {row.map((cell, x) => (
            <View
              key={x}
              style={{
                width: CELL,
                height: CELL,
                backgroundColor: cell ? color : "transparent",
              }}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    hero: {
      alignItems: "center",
      gap: Spacing.sm,
      paddingTop: Spacing["3xl"],
      paddingBottom: Spacing["2xl"],
    },
    wordmark: {
      fontSize: FontSize["2xl"],
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      letterSpacing: -1,
    },
    versionBlock: {
      alignItems: "center",
      gap: Spacing.xs,
    },
    // The number is machine data, "Version {version}" is a sentence around it,
    // and the sentence is what the face renders. Same call as `settingValue`: a
    // value through a catalog key is prose.
    version: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
    },
    codenameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
    },
    codenameLabel: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      letterSpacing: 0.5,
    },
    codenameName: {
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
      letterSpacing: 0.2,
    },
    actions: {
      gap: Spacing.base,
    },
    credit: {
      marginTop: "auto",
      paddingTop: Spacing["2xl"],
      alignItems: "center",
      gap: Spacing.xs,
    },
    creditText: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    creditLink: {
      fontSize: FontSize.xs,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
      textDecorationLine: "underline",
    },
  });
}
