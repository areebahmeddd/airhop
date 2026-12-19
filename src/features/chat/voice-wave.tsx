// The live voice meter: the last WAVE_BARS loudness readings, oldest first, so
// the newest sample enters at the end and the shape scrolls left as somebody
// speaks.
//
// One reading arrives roughly fifteen times a second from whichever pipeline is
// running, which is fast enough to read as speech and far too fast to put
// through React. The whole history therefore lives in one shared value and the
// bars animate on the UI thread, the same reason the slide-to-cancel travel
// does: a thread of hundreds of bubbles must not re-render for a meter.

import { Radius } from "@ui/theme";
import React from "react";
import { View, type StyleProp, type ViewStyle } from "react-native";
import Animated, {
  useAnimatedStyle,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";

// Readings kept, one bar each.
export const WAVE_BARS = 12;

// The floor. A bar never disappears, so an idle meter reads as a quiet line
// rather than a gap where a control should be.
const WAVE_MIN_HEIGHT = 3;

// The ceilings, one per row. The sending bar is its own strip and can afford
// the taller meter the static bars use. The incoming banner is a single thin
// line above the composer, so its meter is sized to sit inside that without
// pushing the row taller when somebody shouts.
export const WAVE_MAX_HEIGHT = 16;
export const WAVE_INCOMING_MAX_HEIGHT = 11;

// Speech RMS lands around 0.05 to 0.25 of full scale, so a bar drawn straight
// from it would barely leave the floor. The square root opens up the quiet end
// where speech actually lives, and the gain puts an ordinary talking voice near
// the top of the track without pinning it there.
const WAVE_GAIN = 1.8;

// Long enough to smooth the step between samples, short enough that the meter
// still lands on the syllable that caused it.
const WAVE_SETTLE_MS = 90;

function WaveBar({
  levels,
  index,
  maxHeight,
  color,
}: {
  levels: SharedValue<number[]>;
  index: number;
  maxHeight: number;
  color: string;
}): React.ReactElement {
  const style = useAnimatedStyle(() => {
    const raw = levels.value[index] ?? 0;
    const shaped = Math.min(1, Math.sqrt(raw) * WAVE_GAIN);
    return {
      height: withTiming(
        WAVE_MIN_HEIGHT + (maxHeight - WAVE_MIN_HEIGHT) * shaped,
        { duration: WAVE_SETTLE_MS },
      ),
    };
  });
  return (
    <Animated.View
      style={[
        { width: 3, borderRadius: Radius.xs, backgroundColor: color },
        style,
      ]}
    />
  );
}

// Carries no text, but every height is a measurement of the voice being sent
// or heard. Hidden from screen readers, which are told who is talking in words
// by the row this sits in.
export default function VoiceWave({
  levels,
  maxHeight,
  color,
  style,
}: {
  levels: SharedValue<number[]>;
  maxHeight: number;
  color: string;
  style: StyleProp<ViewStyle>;
}): React.ReactElement {
  return (
    <View
      style={style}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {Array.from({ length: WAVE_BARS }, (_, i) => (
        <WaveBar
          key={i}
          levels={levels}
          index={i}
          maxHeight={maxHeight}
          color={color}
        />
      ))}
    </View>
  );
}
