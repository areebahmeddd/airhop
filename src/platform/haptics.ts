// Haptic feedback, named by situation rather than by feedback type.
//
// Keeps the vocabulary small: two call sites that mean the same thing to the
// user cannot drift into two different buzzes.
//
// Every call is fire-and-forget. A device with no motor, a simulator, or a
// declined vibration permission rejects, and none of it is actionable, so it is
// swallowed once here rather than at each call site.
//
// Not wired to reduced-motion. That setting is about animation, and haptics are
// what the app falls back to when motion is off (see radar-view).
//
// On Android, feedback that answers a finger goes through the view's haptic
// constants rather than the vibration patterns expo plays for the iOS styles:
// the device tunes them, and the system's touch feedback switch silences them,
// which a plain vibration ignores. Feedback that answers an event instead (money
// settling, a message arriving, a ring) stays a vibration, so turning touch
// feedback off never mutes news. Every constant used exists from API 30, below
// the app's minimum.

import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

const { AndroidHaptics } = Haptics;

function touch(
  android: Haptics.AndroidHaptics,
  ios: () => Promise<void>,
): void {
  const done =
    Platform.OS === "android"
      ? Haptics.performAndroidHapticsAsync(android)
      : ios();
  void done.catch(() => {});
}

// A silent action landed. Copying is the case that matters: the only visual
// confirmation is a glyph under the thumb that just covered it.
export function acknowledged(): void {
  touch(AndroidHaptics.Confirm, () => Haptics.selectionAsync());
}

// A press-and-hold crossed its threshold. The only gesture with no visible
// progress, so the tick is what confirms the hold is working: a long-press
// opening a menu, or a held voice or video note starting or locking.
export function held(): void {
  touch(AndroidHaptics.Long_Press, () =>
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  );
}

// An operation completed while the user may not be watching the screen: a scan,
// with the phone held up at another display, or money settling at a mint after
// a round trip long enough to look away.
export function succeeded(): void {
  void Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Success,
  ).catch(() => {});
}

// A message landed in a conversation other than the one on screen, with the app
// open: the stand-in for the banner a backgrounded app would get. One firm
// pulse, not `succeeded`'s pattern, since nothing the user did has completed.
export function arrived(): void {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
}

// A drag crossed the point where letting go closes rather than springs back.
// The sheet's dismiss threshold is invisible, so this is the only thing marking
// it. Selection-style because neither outcome is destructive, unlike `armed`.
// Entering the zone only, so a drag settling near the line does not chatter.
export function crossedThreshold(): void {
  touch(AndroidHaptics.Context_Click, () => Haptics.selectionAsync());
}

// A finger moved the globe picker onto a new cell. The cell is chosen by what
// sits under the crosshair, not by where the finger is, so the tick is what
// says the selection changed while the eyes are on the land. Only under a
// finger: a flight or a fling crosses dozens of cells and would buzz
// throughout. Android's lightest tick, the one it gives a dial's every step.
export function stepped(): void {
  touch(AndroidHaptics.Clock_Tick, () => Haptics.selectionAsync());
}

// A drag ran into a stop it cannot pass: a trimmer handle at the shortest or
// longest part a video send allows, or at the video's own end. The handle halts
// under a finger that keeps moving, and the finger hides it, so the tick is what
// says the stop is deliberate. Entering the stop only, so a finger pressing
// against it does not chatter.
export function reachedLimit(): void {
  touch(AndroidHaptics.Context_Click, () => Haptics.selectionAsync());
}

// A hold crossed into "let go now and this is thrown away": sliding a
// push-to-talk recording back to cancel. Rigid rather than the tick
// `crossedThreshold` uses, because push-to-talk is used without looking and the
// destructive threshold has to be tellable apart by feel.
export function armed(): void {
  touch(AndroidHaptics.Reject, () =>
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Rigid),
  );
}

// A hold ended, or backed out of an armed threshold. The light counterpart to
// `held`, closing the pair a press-and-hold opens.
export function released(): void {
  touch(AndroidHaptics.Gesture_End, () =>
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  );
}

// Something irreversible happened with no dialog in front of it. The panic
// wipe's triple tap is the only one, and this is its only confirmation. A
// warning notification, not an impact: the OS pattern for "something serious
// just happened".
export function warned(): void {
  void Haptics.notificationAsync(
    Haptics.NotificationFeedbackType.Warning,
  ).catch(() => {});
}

// A check refused something. For failures the user must register rather than
// ones already on screen: a card that does not match the contact, or whose keys
// do not match its own peer ID. Not for "that wasn't a QR code".
export function rejected(): void {
  void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(
    () => {},
  );
}

// One pulse of a foreground Ring alert. The one function here meant to run
// on a loop: ring-alert-sheet repeats it on an interval while the alert is
// on screen. Heavy impact, so it reads as insistent, not a confirmation.
export function ringPulse(): void {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
}
