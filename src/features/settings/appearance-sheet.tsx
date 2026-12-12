// The Appearance sheet: theme, monospace font and language, each a group of
// option rows with a tick on the one in use. Picking a row applies it and
// closes the sheet, except a language that waits on a relaunch.

import {
  isShipped,
  LANGUAGES,
  needsRelaunch,
  PICKER_LANGUAGES,
  resolvePreference,
  useT,
  type TranslationKey,
} from "@i18n";
import {
  Feather,
  type FeatherIconName,
} from "@react-native-vector-icons/feather/static";
import { useSettingsStore } from "@store/settings-store";
import BottomSheet from "@ui/components/bottom-sheet";
import UpperText from "@ui/components/upper-text";
import { MONO_FONT_ORDER, MONO_FONTS } from "@ui/fonts";
import {
  FontFamily,
  FontSize,
  FontWeight,
  Spacing,
  useResolvedTheme,
  useThemeColors,
  type ResolvedTheme,
} from "@ui/theme";
import React, { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { languageA11yName, languageRowState } from "./language-rows";
import { useSharedStyles } from "./settings-primitives";

// Keys, translated on render.
//
// There is no "System default" row. An untouched install already follows the
// phone (see ThemePreference), so the row would only ever restate what the tick
// is already sitting on, and asking someone to choose between "dark" and "dark
// because your phone is" is a choice about plumbing, not about appearance.
// Picking a side here pins it; not picking one keeps tracking the phone.
const THEME_META: Record<
  ResolvedTheme,
  {
    labelKey: TranslationKey;
    descriptionKey: TranslationKey;
    icon: FeatherIconName;
  }
> = {
  light: {
    labelKey: "settings.theme.light",
    descriptionKey: "settings.theme.light_desc",
    icon: "sun",
  },
  dark: {
    labelKey: "settings.theme.dark",
    descriptionKey: "settings.theme.dark_desc",
    icon: "moon",
  },
};
const THEME_ORDER: ResolvedTheme[] = ["light", "dark"];

interface Props {
  visible: boolean;
  onClose: () => void;
}

export default function AppearanceSheet({
  visible,
  onClose,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const shared = useSharedStyles();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  // The tick follows the palette on screen, not the stored preference, so an
  // install that has never been touched still shows which of the two it is
  // rather than nothing at all.
  const theme = useResolvedTheme();
  const setTheme = useSettingsStore((s) => s.setTheme);
  const monoFont = useSettingsStore((s) => s.monoFont);
  const languagePreference = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);
  const setMonoFont = useSettingsStore((s) => s.setMonoFont);
  // The Phone language row. Its description is the language following the
  // phone resolves to, in its own script, re-read when the phone's changes.
  const phoneLanguageRow = languageRowState(
    "system",
    languagePreference,
    T.language,
    needsRelaunch(languagePreference),
  );
  const deviceEndonym = LANGUAGES[resolvePreference("system")].endonym;
  const phoneLanguageA11y = T("settings.language.name_endonym_a11y", {
    name: T("settings.language.phone"),
    endonym: deviceEndonym,
  });

  // Three groups outgrow a phone screen, so the body scrolls and the grab
  // handle keeps the drag.
  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      sheetStyle={[shared.sheet, styles.appearanceSheet]}
      scrollable
    >
      <Text style={shared.sheetTitle}>{T("settings.section.appearance")}</Text>

      <ScrollView
        style={styles.appearanceScroll}
        contentContainerStyle={styles.appearanceScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <UpperText style={styles.appearanceGroupLabel}>
          {T("settings.group.theme")}
        </UpperText>
        <View style={[shared.settingsGroup, styles.appearanceGroup]}>
          {THEME_ORDER.map((key, i) => {
            const meta = THEME_META[key];
            const selected = key === theme;
            return (
              <React.Fragment key={key}>
                {i > 0 && <View style={shared.groupDivider} />}
                <Pressable
                  style={({ pressed }) => [
                    styles.optionRowGrouped,
                    pressed && shared.rowPressed,
                  ]}
                  onPress={() => {
                    setTheme(key);
                    onClose();
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={T("settings.theme.set_a11y", {
                    value: T(meta.labelKey),
                  })}
                >
                  <View style={styles.optionIconGrouped}>
                    <Feather
                      name={meta.icon}
                      size={18}
                      color={Colors.textSecondary}
                    />
                  </View>
                  <View style={shared.optionText}>
                    <Text style={shared.optionLabel}>{T(meta.labelKey)}</Text>
                    <Text style={shared.optionDescription}>
                      {T(meta.descriptionKey)}
                    </Text>
                  </View>
                  {selected && (
                    <Feather
                      name="check"
                      size={18}
                      color={Colors.textPrimary}
                    />
                  )}
                </Pressable>
              </React.Fragment>
            );
          })}
        </View>

        <UpperText style={styles.appearanceGroupLabel}>
          {T("settings.group.font")}
        </UpperText>
        <View style={[shared.settingsGroup, styles.appearanceGroup]}>
          {MONO_FONT_ORDER.map((key, i) => {
            const meta = MONO_FONTS[key];
            const selected = key === monoFont;
            return (
              <React.Fragment key={key}>
                {i > 0 && <View style={shared.groupDivider} />}
                <Pressable
                  style={({ pressed }) => [
                    styles.optionRowGrouped,
                    pressed && shared.rowPressed,
                  ]}
                  onPress={() => {
                    setMonoFont(key);
                    onClose();
                  }}
                  accessibilityRole="button"
                  accessibilityState={{ selected }}
                  accessibilityLabel={T("settings.font.set_a11y", {
                    value: T(meta.labelKey),
                  })}
                >
                  <View style={styles.optionIconGrouped}>
                    <Feather
                      name={meta.icon}
                      size={18}
                      color={Colors.textSecondary}
                    />
                  </View>
                  <View style={shared.optionText}>
                    <Text
                      style={[shared.optionLabel, { fontFamily: meta.family }]}
                    >
                      {T(meta.labelKey)}
                    </Text>
                    <Text style={shared.optionDescription}>
                      {T(meta.descriptionKey)}
                    </Text>
                  </View>
                  {selected && (
                    <Feather
                      name="check"
                      size={18}
                      color={Colors.textPrimary}
                    />
                  )}
                </Pressable>
              </React.Fragment>
            );
          })}
        </View>

        {/* Phone language first, the way both OS per-app pickers offer
            it: a choice below pins a language, and this row is the way
            back to following the phone without resetting every other
            setting. A language with no catalog yet is dimmed, not hidden,
            and goes live the release its catalog lands. */}
        <UpperText style={styles.appearanceGroupLabel}>
          {T("settings.group.language")}
        </UpperText>
        <View style={[shared.settingsGroup, styles.appearanceGroup]}>
          <Pressable
            style={({ pressed }) => [
              styles.optionRowGrouped,
              pressed && shared.rowPressed,
            ]}
            onPress={() => {
              setLanguage("system");
              if (!needsRelaunch("system")) onClose();
            }}
            accessibilityRole="button"
            accessibilityState={{
              selected: phoneLanguageRow.selected,
              disabled: false,
            }}
            accessibilityLabel={
              phoneLanguageRow.pending
                ? T("settings.language.pending_a11y", {
                    value: phoneLanguageA11y,
                  })
                : T("settings.language.set_a11y", {
                    value: phoneLanguageA11y,
                  })
            }
          >
            <View style={styles.optionIconGrouped}>
              <Feather name="smartphone" size={18} color={Colors.textMuted} />
            </View>
            <View style={shared.optionText}>
              <Text style={shared.optionLabel}>
                {T("settings.language.phone")}
              </Text>
              <Text style={shared.optionDescription}>{deviceEndonym}</Text>
            </View>
            {phoneLanguageRow.pending && (
              <Text style={styles.languageSoon}>
                {T("settings.language.pending")}
              </Text>
            )}
            {phoneLanguageRow.selected && !phoneLanguageRow.pending && (
              <Feather name="check" size={18} color={Colors.textPrimary} />
            )}
          </Pressable>
          {PICKER_LANGUAGES.map((code) => {
            const spec = LANGUAGES[code];
            const shipped = isShipped(code);
            const { selected, pending } = languageRowState(
              code,
              languagePreference,
              T.language,
              needsRelaunch(languagePreference),
            );
            const name = T(spec.nameKey);
            const a11yName = languageA11yName(T, name, spec.endonym);
            return (
              <React.Fragment key={code}>
                <View style={shared.groupDivider} />
                <Pressable
                  style={({ pressed }) => [
                    styles.optionRowGrouped,
                    !shipped && styles.languageRowSoon,
                    pressed && shared.rowPressed,
                  ]}
                  disabled={!shipped}
                  onPress={() => {
                    // `@i18n` pins the direction and App raises the restart
                    // notice, not this row. The sheet stays open while a
                    // relaunch is pending, since the switch has not landed.
                    setLanguage(code);
                    if (!needsRelaunch(code)) onClose();
                  }}
                  accessibilityRole={shipped ? "button" : undefined}
                  accessibilityState={
                    shipped ? { selected, disabled: false } : { disabled: true }
                  }
                  accessibilityLabel={
                    shipped
                      ? pending
                        ? T("settings.language.pending_a11y", {
                            value: a11yName,
                          })
                        : T("settings.language.set_a11y", {
                            value: a11yName,
                          })
                      : T("settings.language.soon_a11y", {
                          value: a11yName,
                        })
                  }
                >
                  <View style={styles.optionIconGrouped}>
                    <Text style={styles.languageCode}>{spec.shortCode}</Text>
                  </View>
                  <View style={shared.optionText}>
                    <Text style={shared.optionLabel}>{name}</Text>
                    {/* Never translated, so someone who cannot read the
                        UI language can still find their own row. */}
                    <Text style={shared.optionDescription}>{spec.endonym}</Text>
                  </View>
                  {!shipped && (
                    <Text style={styles.languageSoon}>
                      {T("settings.language.soon")}
                    </Text>
                  )}
                  {pending && (
                    <Text style={styles.languageSoon}>
                      {T("settings.language.pending")}
                    </Text>
                  )}
                  {selected && !pending && (
                    <Feather
                      name="check"
                      size={18}
                      color={Colors.textPrimary}
                    />
                  )}
                </Pressable>
              </React.Fragment>
            );
          })}
        </View>
      </ScrollView>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    appearanceGroupLabel: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      letterSpacing: 0.8,
      paddingHorizontal: Spacing.xs,
      paddingBottom: Spacing.sm,
    },
    appearanceGroup: {
      width: "100%",
      marginBottom: Spacing.lg,
    },
    // Capped so the language list scrolls inside the sheet instead of pushing
    // it past the top of the screen, where it would clip.
    appearanceSheet: {
      maxHeight: "85%",
    },
    appearanceScroll: {
      alignSelf: "stretch",
      // Shrink inside the capped sheet rather than pushing past it: without
      // this the list keeps its full content height and clips at the top.
      flexShrink: 1,
    },
    appearanceScrollContent: {
      paddingBottom: Spacing.sm,
    },
    languageCode: {
      fontFamily: FontFamily.mono,
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
    },
    languageRowSoon: {
      opacity: 0.55,
    },
    languageSoon: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      flexShrink: 0,
    },
    optionRowGrouped: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      minHeight: 60,
    },
    optionIconGrouped: {
      width: 24,
      alignItems: "center",
      flexShrink: 0,
    },
  });
}
