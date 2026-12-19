// The selectable monospace fonts.
//
// Adding one is an entry here plus loading its file in app.tsx. The Appearance
// picker and the FontFamily.mono resolver (ui/theme.ts) both read this table,
// so a family string is never written twice and an option cannot map to the
// wrong font.

import type { TranslationKey } from "@i18n";
import type { FeatherIconName } from "@react-native-vector-icons/feather/static";
import type { MonoFont } from "@store/settings-store";

export interface MonoFontSpec {
  // The React Native `fontFamily` value. "monospace" is the OS built-in; the
  // others must be loaded via useFonts in app.tsx under this exact name.
  family: string;
  // Shown in the Appearance picker.
  // Keys, not text: this is a module constant, so translated strings would
  // freeze in the language the app started in. The picker translates them on
  // render. "JetBrains Mono" is a product name and stays put.
  labelKey: TranslationKey;
  descriptionKey: TranslationKey;
  icon: FeatherIconName;
}

export const MONO_FONTS: Record<MonoFont, MonoFontSpec> = {
  system: {
    family: "monospace",
    labelKey: "settings.font.system",
    descriptionKey: "settings.font.system_desc",
    icon: "type",
  },
  jetbrains: {
    family: "JetBrainsMono_400Regular",
    labelKey: "settings.font.jetbrains",
    descriptionKey: "settings.font.jetbrains_desc",
    icon: "terminal",
  },
};

// The order the Appearance picker lists the fonts in.
export const MONO_FONT_ORDER: MonoFont[] = ["system", "jetbrains"];
