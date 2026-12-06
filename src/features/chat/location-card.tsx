// A place, rendered inside a message bubble.
//
// No map, by design. Tiles are an HTTP call to somebody's server: a
// fingerprint, a dependency, and a gray square in exactly the conditions this
// app exists for. What a person in a crowd needs is a direction and a distance,
// which is what this draws.
//
// The arrow points against true north marked on the card, not against how the
// phone is held: a compass heading would need a subscription and would swing
// while it is read. "Open in Maps" is a handoff the user chooses. Our own pin
// has no arrow: the distance to where we just were says nothing.

import { t, useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import {
  getFreshLocation,
  hasLocationPermission,
} from "@services/location-service";
import type { ChatMessage } from "@store/chat-store";
import UpperText from "@ui/components/upper-text";
import {
  FontFamily,
  FontSize,
  FontWeight,
  INVERSE_SECONDARY_OPACITY,
  LineHeight,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { formatAgo, formatNumber } from "@utils/format";
import {
  bearingDegrees,
  compassPoint,
  distanceMeters,
  roundedDistance,
  type Point,
} from "@utils/geo";
import React, { useEffect, useMemo, useState } from "react";
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Pin = NonNullable<ChatMessage["locationPin"]>;

// The "Open in Maps" row's drawn height. Its slop grows upward only, into the
// inert header: below it sit a reply quote and a retry tick, each a target of
// its own.
const OPEN_MAPS_HEIGHT = Spacing.xs + LineHeight.sm;
const OPEN_MAPS_HIT_SLOP = {
  top: MIN_TOUCH - OPEN_MAPS_HEIGHT,
  bottom: 0,
  left: 0,
  right: 0,
} as const;

// SI symbols read the same in every language; the number follows the locale.
function formatMeters(meters: number): string {
  const { value, unit } = roundedDistance(meters);
  return `${formatNumber(value)} ${unit}`;
}

// Keyed the way `compassPoint` names them, so this is a lookup rather than a
// switch that can fall out of step with the eight points.
const DIRECTION_KEYS = {
  n: "chat.location.direction.n",
  ne: "chat.location.direction.ne",
  e: "chat.location.direction.e",
  se: "chat.location.direction.se",
  s: "chat.location.direction.s",
  sw: "chat.location.direction.sw",
  w: "chat.location.direction.w",
  nw: "chat.location.direction.nw",
} as const;

// A geo: URI opens whichever maps app the user has chosen on Android. iOS
// registers no handler for it, so Apple Maps is named there. Exported for the
// bubble's screen-reader action, which reaches the same handoff.
export function openInMaps(pin: Pin): void {
  const point = `${String(pin.lat)},${String(pin.lng)}`;
  const url =
    Platform.OS === "ios"
      ? `https://maps.apple.com/?ll=${point}&q=${point}`
      : `geo:${point}?q=${point}`;
  Linking.openURL(url).catch(() => {});
}

export default function LocationCard({
  pin,
  isMine,
}: {
  pin: Pin;
  isMine: boolean;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  // Where the reader is, for the arrow. Null until it resolves, and null for
  // good without a location grant.
  const [here, setHere] = useState<Point | null>(null);

  // Read once per card, and only against an existing grant. Never prompts:
  // somebody else's pin is theirs to read, not a reason to raise a permission
  // dialog, and the card says what is missing instead. `getFreshLocation` holds
  // "here" to the age and accuracy a sent pin must meet, and shares one fix
  // across the cards in a thread.
  useEffect(() => {
    if (isMine) return;
    let alive = true;
    void (async () => {
      if (!(await hasLocationPermission())) return;
      const coords = await getFreshLocation();
      if (alive && coords !== null) setHere(coords);
    })();
    return () => {
      alive = false;
    };
  }, [isMine]);

  const relative = useMemo(() => {
    if (here === null) return null;
    const target: Point = { lat: pin.lat, lng: pin.lng };
    const bearing = bearingDegrees(here, target);
    return {
      bearing,
      direction: compassPoint(bearing),
      distance: formatMeters(distanceMeters(here, target)),
    };
  }, [here, pin.lat, pin.lng]);

  const fg = isMine ? Colors.myBubbleText : Colors.accent;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {/* A ring with a north mark and an arrow rotated to the bearing, so
            the drawing carries the same fact the words do. */}
        <View style={styles.dial}>
          <Text style={[styles.northMark, isMine && styles.secondaryMine]}>
            N
          </Text>
          <View
            style={[
              styles.arrow,
              relative !== null
                ? { transform: [{ rotate: `${relative.bearing}deg` }] }
                : null,
            ]}
          >
            <Feather
              name={relative !== null ? "arrow-up" : "map-pin"}
              size={18}
              color={fg}
            />
          </View>
        </View>

        <View style={styles.text}>
          <UpperText style={[styles.title, isMine && styles.secondaryMine]}>
            {T("chat.location.title")}
          </UpperText>
          {isMine ? null : relative !== null ? (
            <Text style={styles.distance}>
              {t("chat.location.away", {
                distance: relative.distance,
                direction: t(DIRECTION_KEYS[relative.direction]),
              })}
            </Text>
          ) : (
            // No fix of our own, so nothing to measure from. Said plainly
            // rather than drawn as an arrow pointing nowhere.
            <Text style={styles.muted}>{T("chat.location.no_fix")}</Text>
          )}
          {/* The age of the fix, not of the message, and its accuracy when
              the OS gave one: a stale or approximate point is the one way
              this card can mislead. */}
          <Text style={[styles.muted, isMine && styles.secondaryMine]}>
            {pin.accuracyM === undefined
              ? formatAgo(pin.takenAtMs)
              : `${formatAgo(pin.takenAtMs)} · ${t("chat.location.accuracy", {
                  distance: formatMeters(pin.accuracyM),
                })}`}
          </Text>
        </View>
      </View>

      {/* Both sides: checking what you sent is as reasonable as opening what
          you were sent. */}
      <Pressable
        style={({ pressed }) => [styles.action, pressed && styles.pressed]}
        onPress={() => openInMaps(pin)}
        hitSlop={OPEN_MAPS_HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={T("chat.location.open_maps")}
      >
        <Feather name="external-link" size={13} color={fg} />
        <Text style={[styles.actionText, isMine ? styles.actionMine : null]}>
          {T("chat.location.open_maps")}
        </Text>
      </Pressable>
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    card: {
      minWidth: 200,
      gap: Spacing.sm,
    },
    header: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
    },
    dial: {
      width: 44,
      height: 44,
      borderRadius: Radius.full,
      borderWidth: 1,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    northMark: {
      position: "absolute",
      top: Spacing["2xs"],
      fontFamily: FontFamily.mono,
      fontSize: FontSize["2xs"],
      lineHeight: LineHeight["2xsTight"],
      includeFontPadding: false,
      color: Colors.textMuted,
    },
    arrow: {
      alignItems: "center",
      justifyContent: "center",
    },
    text: {
      flex: 1,
      gap: 1,
    },
    title: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.medium,
      color: Colors.textMuted,
      letterSpacing: 0.6,
    },
    distance: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    muted: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
    },
    // textMuted fails contrast on the inverse bubble.
    secondaryMine: {
      color: Colors.textInverse,
      opacity: INVERSE_SECONDARY_OPACITY,
    },
    pressed: { opacity: PRESSED_OPACITY },
    action: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      paddingTop: Spacing.xs,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
    },
    actionText: {
      fontSize: FontSize.sm,
      lineHeight: LineHeight.sm,
      color: Colors.accent,
    },
    actionMine: {
      color: Colors.myBubbleText,
    },
  });
}
