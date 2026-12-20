// The restart notice a change of layout direction waits on, and the only place
// it is raised.
//
// A language that reads the other way from the frame is a preference until the
// next launch (see `@i18n`). It arrives from the picker, a phone-language
// change under "system", Reset settings, a transfer, or a first launch on a
// right-to-left phone. One owner, so every route says the same thing once.
//
// Written in the language being waited for, not the one on screen: its reader
// is by definition somebody who cannot read the current UI language.

import NativeAirhopApp from "@bridge/NativeAirhopApp";
import {
  LANGUAGES,
  needsRelaunch,
  resolvePreference,
  translatorFor,
  useWantedLanguage,
} from "@i18n";
import { showAlert } from "@store/alert-store";
import { useSettingsStore } from "@store/settings-store";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";

export function useRtlRelaunchNotice(): void {
  const languagePreference = useSettingsStore((s) => s.language);
  // Watched too, so a phone-language change under "system" raises it.
  const wantedLanguage = useWantedLanguage();
  const noticeShownFor = useRef<string | null>(null);
  useEffect(() => {
    // Cleared once nothing waits, so going back and choosing it again re-asks.
    if (!needsRelaunch(languagePreference)) {
      noticeShownFor.current = null;
      return;
    }
    const target = resolvePreference(languagePreference);
    if (noticeShownFor.current === target) return;
    noticeShownFor.current = target;
    const inTarget = translatorFor(target);
    // Offered where the platform allows it, not merely asked for: a warm start
    // flips the frame while the JS context survives, so only a cold process gets
    // both. iOS cannot relaunch itself (App Store policy), so there this stays a
    // notice. Platform check, not module presence: AirhopApp exists on iOS too,
    // for recentLog, and rejects restart there.
    const canRestart = Platform.OS === "android";
    showAlert(
      inTarget("settings.language.rtl_title"),
      inTarget("settings.language.rtl_body", {
        value: inTarget(LANGUAGES[target].nameKey),
      }),
      canRestart
        ? [
            { text: inTarget("common.cancel"), style: "cancel" },
            {
              text: inTarget("settings.language.rtl_restart"),
              onPress: () => {
                // A refused restart leaves the app running and the notice
                // already read, so the user does by hand what the body asks.
                void NativeAirhopApp?.restart().catch(() => {});
              },
            },
          ]
        : // Passed rather than left to the alert's default, which would say
          // OK in the language on screen under a title in the target one.
          [{ text: inTarget("common.ok") }],
    );
  }, [languagePreference, wantedLanguage]);
}
