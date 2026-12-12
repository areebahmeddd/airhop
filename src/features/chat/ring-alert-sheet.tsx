// The Ring alert: the overlay that owns the ringing.
//
// Mounted at the app root like AlertModal, and shown for every ring not
// arriving in the thread on screen, in front or not, so somebody who opens
// the app mid-ring finds it waiting. Out of the foreground the system tray
// carries the same ring (raiseRingNotification); rings from other people
// wait in incoming-ring-store's queue.
//
// Rings for RING_ALERT_DURATION_MS from arrival: Android's ringtone loop, or
// a haptic pulse where the loop cannot start (iOS, silent mode, Do Not
// Disturb). With no overlay mounted, notification-pipeline starts the loop
// instead. Only Open and Snooze answer the sender. Closing the sheet
// silences it and sends nothing, as swiping a call banner away does; the
// bell row and tray card stay as the record.
//
// A full-screen modal (the live video studio) covers the root, and a sheet
// drawn from the root would ring unseen beneath it, so such a modal mounts a
// sheet of its own. Only the newest mounted sheet shows and rings.
import { useT } from "@i18n";
import { ringPulse } from "@platform/haptics";
import { startRingAlert, stopRingAlert } from "@platform/ring-alert";
import { Feather } from "@react-native-vector-icons/feather/static";
import { getMeshService } from "@services/mesh-service";
import {
  endRingAlertFor,
  openConversation,
  raiseRingNotification,
} from "@services/notification-service";
import {
  type IncomingRing,
  useIncomingRingStore,
} from "@store/incoming-ring-store";
import {
  RING_ALERT_DURATION_MS,
  RING_SNOOZE_1H_MS,
  useRingStore,
} from "@store/ring-store";
import BottomSheet from "@ui/components/bottom-sheet";
import {
  BUTTON_HEIGHT,
  FontSize,
  FontWeight,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { dmChannel } from "@utils/channel-key";
import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  AppState,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

const PULSE_INTERVAL_MS = 900;

// Mounted sheets, oldest first.
const hosts: symbol[] = [];
const hostListeners = new Set<() => void>();

function notifyHosts(): void {
  for (const fn of hostListeners) fn();
}

function subscribeHosts(fn: () => void): () => void {
  hostListeners.add(fn);
  return () => {
    hostListeners.delete(fn);
  };
}

function useIsTopHost(): boolean {
  const [id] = useState(() => Symbol("ring-host"));
  useEffect(() => {
    hosts.push(id);
    notifyHosts();
    const detach = useIncomingRingStore.getState().attachOverlay();
    return () => {
      hosts.splice(hosts.indexOf(id), 1);
      notifyHosts();
      detach();
    };
  }, [id]);
  return useSyncExternalStore(
    subscribeHosts,
    () => hosts[hosts.length - 1] === id,
  );
}

export default function RingAlertSheet(): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const isTop = useIsTopHost();
  const current = useIncomingRingStore((s) => s.current);
  const ring = isTop ? current : null;
  const visible = ring !== null;
  // Ref so the handlers read the latest ring without retriggering on every
  // update.
  const ringRef = useRef(ring);
  useEffect(() => {
    ringRef.current = ring;
  }, [ring]);

  useEffect(() => {
    if (ring === null) return;
    // Measured from arrival, not from this effect. iOS suspends JS shortly
    // after the app leaves the screen, so a timer can fire late, on a resume
    // minutes later, and flash the overlay for a ring long over. The resume
    // check below covers a suspension that began inside the window.
    const remainingMs = ring.receivedAtMs + RING_ALERT_DURATION_MS - Date.now();
    if (remainingMs <= 0) {
      useIncomingRingStore.getState().dismiss();
      return;
    }
    let pulse: ReturnType<typeof setInterval> | null = null;
    let canceled = false;
    // Haptics only where the loop could not start, so a phone in silent mode
    // still says something under the thumb.
    void startRingAlert(remainingMs).then((ringing) => {
      if (ringing || canceled) return;
      ringPulse();
      pulse = setInterval(ringPulse, PULSE_INTERVAL_MS);
    });
    const expire = (): void => {
      useIncomingRingStore.getState().dismiss();
    };
    const timeout = setTimeout(expire, remainingMs);
    // Backgrounding mid-ring posts the tray card, so a phone still ringing
    // has something to answer from. iOS posted its pulses on arrival.
    // Resuming past the window clears a ring JS slept through.
    let handedToTray = Platform.OS === "ios";
    const moved = AppState.addEventListener("change", (next) => {
      const endsAtMs = ring.receivedAtMs + RING_ALERT_DURATION_MS;
      if (next === "background" && !handedToTray && Date.now() < endsAtMs) {
        handedToTray = true;
        void raiseRingNotification(
          ring.peerID,
          ring.senderName,
          endsAtMs - Date.now(),
        );
      }
      if (next === "active" && Date.now() >= endsAtMs) expire();
    });
    return () => {
      canceled = true;
      if (pulse !== null) clearInterval(pulse);
      clearTimeout(timeout);
      moved.remove();
      void stopRingAlert();
    };
  }, [ring]);

  // endRingAlertFor takes this ring out of the store before its first await,
  // which moves the overlay on and stops the loop through the effect cleanup.
  function answer(current: IncomingRing): void {
    void endRingAlertFor(dmChannel(current.peerID));
    getMeshService()?.acknowledgeRingsIn(
      dmChannel(current.peerID),
      current.peerID,
    );
  }

  function handleOpen(): void {
    const current = ringRef.current;
    if (current === null) return;
    answer(current);
    openConversation(dmChannel(current.peerID));
  }

  function handleSnooze(): void {
    const current = ringRef.current;
    if (current === null) return;
    useRingStore
      .getState()
      .snooze(current.peerID, Date.now() + RING_SNOOZE_1H_MS);
    answer(current);
  }

  // Silences without answering. On iOS the remaining pulses are booked with the
  // OS, so closing the overlay alone leaves them to sound.
  function handleDismiss(): void {
    const current = ringRef.current;
    if (current === null) {
      useIncomingRingStore.getState().dismiss();
      return;
    }
    void endRingAlertFor(dmChannel(current.peerID));
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={handleDismiss}
      sheetStyle={styles.sheet}
    >
      <Feather
        name="bell"
        size={36}
        color={Colors.textPrimary}
        style={styles.bell}
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
      <Text style={styles.title}>
        {ring ? T("chat.ring.alert.title", { sender: ring.senderName }) : ""}
      </Text>
      <Text style={styles.body}>{T("chat.ring.alert.body")}</Text>
      <View style={styles.actions}>
        <Pressable
          style={({ pressed }) => [
            styles.btnDefault,
            pressed && styles.btnPressed,
          ]}
          onPress={handleOpen}
          accessibilityRole="button"
          accessibilityLabel={T("chat.ring.alert.open")}
        >
          <Text style={styles.btnDefaultText}>{T("chat.ring.alert.open")}</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.btnOutline,
            pressed && styles.btnOutlinePressed,
          ]}
          onPress={handleSnooze}
          accessibilityRole="button"
          accessibilityLabel={T("chat.ring.alert.snooze")}
        >
          <Text style={styles.btnOutlineText}>
            {T("chat.ring.alert.snooze")}
          </Text>
        </Pressable>
      </View>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    sheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.sm,
      alignItems: "center",
    },
    bell: {
      marginBottom: Spacing.xs,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
      textAlign: "center",
    },
    body: {
      fontSize: FontSize.base,
      color: Colors.textSecondary,
      textAlign: "center",
      marginBottom: Spacing.sm,
    },
    actions: {
      width: "100%",
      gap: Spacing.sm,
      marginTop: Spacing.xs,
    },
    btnDefault: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      borderRadius: Radius.full,
      backgroundColor: Colors.accent,
      alignItems: "center",
      justifyContent: "center",
    },
    btnDefaultText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.bold,
      color: Colors.textInverse,
    },
    btnOutline: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      borderRadius: Radius.full,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
      alignItems: "center",
      justifyContent: "center",
    },
    btnOutlineText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    btnPressed: {
      opacity: PRESSED_OPACITY,
    },
    btnOutlinePressed: {
      backgroundColor: Colors.surfacePressed,
    },
  });
}
