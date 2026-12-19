// The people in range a built token can be handed to over the mesh. Owns the
// clock that ages peers out, so its tick re-renders this sheet alone.

import { useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import { isPerson, isPresent, usePeerStore } from "@store/peer-store";
import Avatar from "@ui/components/avatar";
import BottomSheet from "@ui/components/bottom-sheet";
import {
  BUTTON_HEIGHT,
  FontFamily,
  FontSize,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { peerIDToUsername } from "@utils/username";
import React, { useEffect, useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// How often presence is re-read while nothing else changes.
const PEER_CLOCK_MS = 30_000;

interface Props {
  visible: boolean;
  onClose: () => void;
  onPick: (peerID: string) => void;
}

export default function PeerPickerSheet({
  visible,
  onClose,
  onPick,
}: Props): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const peers = usePeerStore((s) => s.peers);
  const [peerClock, setPeerClock] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setPeerClock(Date.now()), PEER_CLOCK_MS);
    return () => clearInterval(timer);
  }, []);
  // People only: a relay node has no wallet, and its sheet offers no payment.
  const onlinePeers = useMemo(() => {
    return [...peers.values()].filter(
      (peer) => isPresent(peer, peerClock) && isPerson(peer),
    );
  }, [peerClock, peers]);

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      sheetStyle={styles.modalSheet}
    >
      <Text style={styles.modalTitle}>{T("wallet.send.to_peer_short")}</Text>
      <Text style={styles.modalSubtitle}>{T("wallet.send.mesh_note")}</Text>
      {onlinePeers.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>{T("wallet.send.no_peers")}</Text>
          <Text style={styles.emptyBody}>{T("wallet.send.no_peers_note")}</Text>
        </View>
      ) : (
        onlinePeers.map((peer) => {
          const username = peerIDToUsername(peer.peerID);
          return (
            <Pressable
              key={peer.peerID}
              style={({ pressed }) => [
                styles.peerPickerRow,
                pressed && styles.listRowPressed,
              ]}
              onPress={() => onPick(peer.peerID)}
              accessibilityRole="button"
              accessibilityLabel={T("wallet.send.send_to", {
                name: username,
              })}
            >
              <Avatar username={username} peerID={peer.peerID} size={40} />
              <View style={styles.peerPickerInfo}>
                <Text style={styles.peerPickerName}>{username}</Text>
                <Text style={styles.peerPickerID}>
                  {peer.peerID.slice(0, 8)}
                </Text>
              </View>
              <Feather name="send" size={16} color={Colors.textMuted} />
            </Pressable>
          );
        })
      )}
      <View style={styles.modalActions}>
        <Pressable
          style={({ pressed }) => [
            styles.modalCancel,
            pressed && styles.neutralPressed,
          ]}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={T("common.cancel")}
        >
          <Text style={styles.modalCancelText}>{T("common.cancel")}</Text>
        </Pressable>
      </View>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    modalSheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
    },
    modalTitle: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    modalSubtitle: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    emptyCard: {
      backgroundColor: Colors.surface,
      borderRadius: Radius.lg,
      borderWidth: 1,
      borderColor: Colors.border,
      padding: Spacing.xl,
      alignItems: "center",
      gap: Spacing.sm,
    },
    emptyTitle: {
      fontSize: FontSize.base,
      color: Colors.textSecondary,
      fontWeight: FontWeight.medium,
    },
    emptyBody: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
      lineHeight: LineHeight.sm,
    },
    peerPickerRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: Colors.border,
    },
    listRowPressed: {
      backgroundColor: Colors.surfacePressed,
    },
    peerPickerInfo: {
      flex: 1,
      gap: Spacing["2xs"],
    },
    peerPickerName: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    peerPickerID: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontFamily: FontFamily.mono,
    },
    modalActions: {
      width: "100%",
      marginTop: Spacing.xs,
      gap: Spacing.sm,
    },
    modalCancel: {
      width: "100%",
      minHeight: BUTTON_HEIGHT,
      paddingVertical: Spacing.md,
      backgroundColor: Colors.surfaceRaised,
      borderWidth: 1,
      borderColor: Colors.border,
      borderRadius: Radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    modalCancelText: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      fontWeight: FontWeight.semibold,
    },
    neutralPressed: {
      backgroundColor: Colors.surfacePressed,
    },
  });
}
