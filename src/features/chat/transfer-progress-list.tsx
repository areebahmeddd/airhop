// Progress cards for the attachments currently moving through this thread.
// Files crawl over Bluetooth (~18 KiB/s), so one at the 1 MiB cap takes about a
// minute; showing live percent, speed and ETA is the difference between
// "working" and "frozen" from the user's side.
//
// A video still being shrunk shows here too, ahead of the transfers, since it
// is the step before one: its bubble appears only once it is ready to send.

import { tPlural, useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import { getMeshService } from "@services/mesh-service";
import { cancelVideoPreparation } from "@services/video-prepare";
import {
  transferEtaSec,
  transferSpeedBps,
  useTransferStore,
} from "@store/transfer-store";
import { useVideoPrepStore, type VideoPrep } from "@store/video-prep-store";
import {
  FontSize,
  FontWeight,
  hitSlopFor,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { formatBytes, formatDuration, formatPercent } from "@utils/format";
import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Attachments leave one at a time on one paced queue, so at most this many
// transfer cards can be telling the user anything; the rest are at 0% and get
// counted on a single line instead.
const TRANSFER_CARD_LIMIT = 2;

// A card's X glyph, kept small so the card stays compact. The percentage beside
// it sits further away than the slop reaches.
const TRANSFER_CLOSE_SIZE = 16;

// One video being shrunk, pass by pass: one that comes out over budget is
// followed by a second, labeled as such, whose bar starts again from 0% rather
// than reading as the first one's bar falling back.
function VideoPrepCard({
  prep,
  styles,
}: {
  prep: VideoPrep;
  styles: ReturnType<typeof createTransferStyles>;
}): React.JSX.Element {
  const Colors = useThemeColors();
  const T = useT();
  const pct = Math.round(prep.fraction * 100);
  return (
    <View style={styles.card}>
      <Feather name="film" size={18} color={Colors.textSecondary} />
      <View style={styles.body}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {prep.status !== "active"
              ? T("chat.video_prep.waiting")
              : prep.pass > 1
                ? T("chat.video_prep.retrying")
                : T("chat.video_prep.preparing")}
          </Text>
          <View style={styles.transferRight}>
            {prep.status === "active" && (
              <Text style={styles.pct}>{formatPercent(pct / 100)}</Text>
            )}
            <Pressable
              onPress={() => cancelVideoPreparation(prep.id)}
              style={({ pressed }) => pressed && styles.closePressed}
              hitSlop={hitSlopFor(TRANSFER_CLOSE_SIZE)}
              accessibilityRole="button"
              accessibilityLabel={T("chat.video_prep.cancel")}
            >
              <Feather name="x" size={16} color={Colors.textMuted} />
            </Pressable>
          </View>
        </View>
        <View style={styles.track}>
          <View
            style={[
              styles.fill,
              { width: `${pct}%`, backgroundColor: Colors.accent },
            ]}
          />
        </View>
      </View>
    </View>
  );
}

export default function TransferProgressList({
  channel,
}: {
  channel: string;
}): React.JSX.Element | null {
  const Colors = useThemeColors();
  const T = useT();
  const styles = useMemo(() => createTransferStyles(Colors), [Colors]);
  // Subscribe to the whole map, then filter, so any advance() re-renders us.
  const transfers = useTransferStore((s) => s.transfers);
  const mine = Object.values(transfers)
    .filter((t) => t.channel === channel)
    .sort((a, b) => a.startedAtMs - b.startedAtMs);
  const preps = useVideoPrepStore((s) => s.preps);
  const preparing = Object.values(preps).filter((p) => p.channel === channel);

  if (mine.length === 0 && preparing.length === 0) return null;

  // Only the front of the queue gets a card. Attachments go out one at a time
  // over one paced radio queue, so everything behind the first is sitting at 0%
  // by definition: five voice notes fired off in a row produced five near
  // identical cards, four of them reporting nothing, shoving the thread and the
  // compose bar up the screen. One card for what is moving, one line for what
  // is waiting.
  const shown = mine.slice(0, TRANSFER_CARD_LIMIT);
  const queued = mine.length - shown.length;

  return (
    <View style={styles.wrap}>
      {preparing.map((p) => (
        <VideoPrepCard key={p.id} prep={p} styles={styles} />
      ))}
      {shown.map((t) => {
        const pct =
          t.totalBytes > 0
            ? Math.min(
                100,
                Math.round((t.transferredBytes / t.totalBytes) * 100),
              )
            : 0;
        const speed = transferSpeedBps(t);
        const eta = transferEtaSec(t);

        // `t` here is the Transfer, which shadows the module translator, so
        // this reads through the component's `T` instead.
        const verb =
          t.status === "done"
            ? t.direction === "send"
              ? T("chat.status.sent")
              : T("chat.status.received")
            : t.status === "failed"
              ? T("chat.status.failed")
              : t.status === "canceled"
                ? T("chat.status.canceled")
                : t.status === "stalled"
                  ? T("chat.status.waiting")
                  : t.direction === "send"
                    ? T("chat.status.sending_short")
                    : T("chat.status.receiving");

        const detail =
          t.status === "active"
            ? [
                T("chat.transfer.progress", {
                  done: formatBytes(t.transferredBytes),
                  total: formatBytes(t.totalBytes),
                }),
                speed > 0
                  ? T("chat.transfer.speed", { size: formatBytes(speed) })
                  : null,
                eta !== null && eta > 0
                  ? T("chat.transfer.left", { time: formatDuration(eta) })
                  : null,
              ]
                .filter(Boolean)
                .join(" · ")
            : t.status === "stalled"
              ? T("chat.thread.waiting_for", {
                  name: t.peerLabel || T("chat.thread.peer"),
                  percent: formatPercent(pct / 100),
                })
              : formatBytes(t.totalBytes);

        // A receive has no name until the file is whole, so its title is the
        // status and, in a DM, who it is from.
        const title =
          t.direction === "send"
            ? t.peerLabel
              ? T("chat.transfer.title_peer", {
                  status: verb,
                  name: t.name,
                  peer: t.peerLabel,
                })
              : T("chat.transfer.title", { status: verb, name: t.name })
            : t.peerLabel
              ? T("chat.transfer.title_from", {
                  status: verb,
                  peer: t.peerLabel,
                })
              : verb;

        return (
          <View key={t.id} style={styles.card}>
            <Feather
              name={
                t.status === "failed"
                  ? "alert-circle"
                  : t.status === "done"
                    ? "check-circle"
                    : t.status === "stalled"
                      ? "clock"
                      : t.direction === "send"
                        ? "arrow-up-circle"
                        : "arrow-down-circle"
              }
              size={18}
              color={
                t.status === "failed"
                  ? Colors.danger
                  : t.status === "stalled"
                    ? Colors.syncing
                    : Colors.textSecondary
              }
            />
            <View style={styles.body}>
              <View style={styles.topRow}>
                <Text style={styles.name} numberOfLines={1}>
                  {title}
                </Text>
                {t.status === "active" || t.status === "stalled" ? (
                  <View style={styles.transferRight}>
                    <Text style={styles.pct}>{formatPercent(pct / 100)}</Text>
                    {/* A receive cannot be stopped (the sender keeps sending),
                        so X only hides its card and the file still lands. Only
                        a stream's first fragment opens a card, so it stays
                        hidden. */}
                    <Pressable
                      onPress={() =>
                        t.direction === "send"
                          ? getMeshService()?.cancelTransfer(t.id)
                          : useTransferStore.getState().dismiss(t.id)
                      }
                      style={({ pressed }) => pressed && styles.closePressed}
                      hitSlop={hitSlopFor(TRANSFER_CLOSE_SIZE)}
                      accessibilityRole="button"
                      accessibilityLabel={
                        t.direction === "send"
                          ? T("chat.thread.cancel_transfer", { name: t.name })
                          : T("chat.thread.hide_transfer")
                      }
                      accessibilityHint={
                        t.direction === "send"
                          ? undefined
                          : T("chat.thread.hide_transfer_hint")
                      }
                    >
                      <Feather name="x" size={16} color={Colors.textMuted} />
                    </Pressable>
                  </View>
                ) : null}
              </View>
              <Text style={styles.detail} numberOfLines={1}>
                {detail}
              </Text>
              <View style={styles.track}>
                <View
                  style={[
                    styles.fill,
                    {
                      width: `${t.status === "active" || t.status === "stalled" ? pct : 100}%`,
                      backgroundColor:
                        t.status === "failed"
                          ? Colors.danger
                          : t.status === "stalled"
                            ? Colors.syncing
                            : Colors.accent,
                    },
                  ]}
                />
              </View>
            </View>
          </View>
        );
      })}
      {queued > 0 && (
        <Text style={styles.queued}>
          {tPlural("chat.thread.queued_more", queued)}
        </Text>
      )}
    </View>
  );
}

function createTransferStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    wrap: {
      paddingHorizontal: Spacing.base,
      paddingBottom: Spacing.xs,
      gap: Spacing.xs,
    },
    card: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    queued: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      paddingHorizontal: Spacing.md,
    },
    body: { flex: 1, gap: 3 },
    topRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: Spacing.sm,
    },
    name: {
      flex: 1,
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textPrimary,
    },
    transferRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
    },
    pct: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.textSecondary,
      fontVariant: ["tabular-nums"],
    },
    detail: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      fontVariant: ["tabular-nums"],
    },
    track: {
      height: 3,
      borderRadius: Radius.xs,
      backgroundColor: Colors.border,
      overflow: "hidden",
      marginTop: Spacing["2xs"],
    },
    fill: { height: 3, borderRadius: Radius.xs },
    closePressed: { opacity: PRESSED_OPACITY },
  });
}
