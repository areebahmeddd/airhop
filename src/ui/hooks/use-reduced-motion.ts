// Whether the OS "reduce motion" accessibility setting is on.
//
// WCAG 2.3.3 asks that motion which is not essential to the content can be
// switched off, for people with vestibular disorders.
//
// For React Native `Animated`, such as the radar's sonar sweep, and for a
// Modal's animation in `AppModal`. Anything driven by Reanimated is already
// covered and must not be gated a second time: every Reanimated config defaults
// to `ReduceMotion.System`, so `withSpring`, `withTiming` and the layout
// animations become instant on their own.
//
// Reanimated exports its own `useReducedMotion()`, but per its docs that reads
// the value once at app start and never re-renders on change, so flipping the
// switch would leave the radar sweeping. `AccessibilityInfo` has both the query
// and the change event, so this hook stays live.
//
// The query resolves after mount, so each hook starts from the last value any
// of them saw, kept from app start. Without it a Modal mounted already open
// would slide once before the answer came back.

import { useEffect, useState } from "react";
import { AccessibilityInfo } from "react-native";

let lastKnown = false;
void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
  lastKnown = enabled;
});
AccessibilityInfo.addEventListener("reduceMotionChanged", (enabled) => {
  lastKnown = enabled;
});

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(lastKnown);

  useEffect(() => {
    let active = true;
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      lastKnown = enabled;
      if (active) setReduced(enabled);
    });
    const sub = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      setReduced,
    );
    return () => {
      active = false;
      sub.remove();
    };
  }, []);

  return reduced;
}
