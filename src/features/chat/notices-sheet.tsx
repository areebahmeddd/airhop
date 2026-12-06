// Notices: the bulletin board for a channel.
//
// A notice is a signed, persistent post that outlives chat. It rides the mesh as
// a BOARD_POST (0x23) and, on a location channel, is also bridged to Nostr as a
// kind-1 note so people who are online but out of Bluetooth range see it.
//
// Two scopes, mirroring bitchat:
//   Geo   this location cell (geo board posts + Nostr location notes)
//   Mesh  the Bluetooth-local board (geohash "", BLE-only)
//
// The two feeds are merged (see mergeNotices). Urgent posts sort first, then
// newest. Deleting your own post sends a signed tombstone that outruns stale
// copies across the mesh and retracts the bridged note.

import {
  BoardWireConstants,
  isUrgent,
  type BoardPost,
} from "@core/mesh/wire/board-packet";
import { t, tPlural, useT, type TranslationKey } from "@i18n";
import { bytesToHex } from "@noble/hashes/utils.js";
import { Feather } from "@react-native-vector-icons/feather/static";
import { MaterialDesignIcons } from "@react-native-vector-icons/material-design-icons/static";
import { getMeshService } from "@services/mesh-service";
import { showAlert } from "@store/alert-store";
import { useBlockedStore } from "@store/blocked-store";
import { useBoardStore } from "@store/board-store";
import {
  matchesBridged,
  noticeAuthor,
  useLocationNotesStore,
  type LocationNote,
} from "@store/location-notes-store";
import BottomSheet from "@ui/components/bottom-sheet";
import UpperText from "@ui/components/upper-text";
import {
  CHIP_HIT_SLOP,
  DISABLED_OPACITY,
  FontSize,
  FontWeight,
  hitSlopFor,
  LineHeight,
  MIN_TOUCH,
  PRESSED_OPACITY,
  Radius,
  Shadow,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { formatAgo } from "@utils/format";
import { useEffect, useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const CONTENT_MAX = 512;

const HOUR_MS = 60 * 60 * 1000;

// A day: long enough to be read, short enough not to sit in every gossip store
// for a week.
const DEFAULT_LIFETIME_MS = 24 * HOUR_MS;

// bitchat-ios's lifetimes, so both apps offer one vocabulary. A null lifetime
// is the permanent (∞) option, offered only in a location cell: it is a
// standalone Nostr note with no expiry, while a board post lives at most the
// wire's 7 days.
const EXPIRY_OPTIONS: {
  labelKey: TranslationKey | null;
  lifetimeMs: number | null;
}[] = [
  { labelKey: "chat.notices.1_hour", lifetimeMs: HOUR_MS },
  { labelKey: "chat.notices.6_hours", lifetimeMs: 6 * HOUR_MS },
  { labelKey: "chat.notices.24_hours", lifetimeMs: DEFAULT_LIFETIME_MS },
  {
    labelKey: "chat.notices.7_days",
    lifetimeMs: BoardWireConstants.MAX_LIFETIME_MS,
  },
  // The infinity glyph is a symbol, not a word, and reads the same everywhere.
  { labelKey: null, lifetimeMs: null },
];

interface NoticeRow {
  id: string;
  author: string;
  content: string;
  createdAtMs: number;
  urgent: boolean;
  expiresAtMs?: number;
  isBoard: boolean;
  post?: BoardPost;
}

// Merge board posts and location notes for one cell. A note that looks like the
// bridged copy of a board post is dropped; the board copy wins, because it
// carries urgency and can be deleted.
//
// The match runs through the shared `matchesBridged`. The board store applies
// the same predicate when a tombstone arrives, so the two must not drift.
function mergeNotices(posts: BoardPost[], notes: LocationNote[]): NoticeRow[] {
  const rows: NoticeRow[] = posts.map((post) => ({
    id: bytesToHex(post.postID),
    author: noticeAuthor(post.authorNickname),
    content: post.content,
    createdAtMs: post.createdAt,
    urgent: isUrgent(post),
    expiresAtMs: post.expiresAt,
    isBoard: true,
    post,
  }));

  for (const note of notes) {
    const isBridged = posts.some((post) =>
      matchesBridged(
        {
          geohash: post.geohash,
          content: post.content,
          nickname: noticeAuthor(post.authorNickname),
          createdAtMs: post.createdAt,
        },
        note,
      ),
    );
    if (isBridged) continue;
    rows.push({
      id: note.id,
      author: noticeAuthor(note.nickname),
      content: note.content,
      createdAtMs: note.createdAtMs,
      urgent: note.isUrgent,
      expiresAtMs: note.expiresAtMs,
      isBoard: false,
    });
  }

  return rows.sort((a, b) => {
    if (a.urgent !== b.urgent) return a.urgent ? -1 : 1;
    return b.createdAtMs - a.createdAtMs;
  });
}

function fadeLabel(
  expiresAtMs: number | undefined,
  now: number,
): string | null {
  if (expiresAtMs === undefined) return null;
  const s = Math.max(0, Math.floor((expiresAtMs - now) / 1000));
  if (s <= 0) return t("chat.notices.fading");
  const h = Math.floor(s / 3600);
  if (h < 1) return t("chat.notices.fades_soon");
  if (h < 24) return tPlural("chat.notices.fades_in_hours", h);
  return tPlural("chat.notices.fades_in_days", Math.floor(h / 24));
}

interface Props {
  visible: boolean;
  onClose: () => void;
  channel: string;
}

export function NoticesSheet({ visible, onClose, channel }: Props) {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const mesh = getMeshService();
  const geohash = visible ? (mesh?.getChannelGeohash(channel) ?? null) : null;
  const myKey = mesh?.boardAuthorKey ?? new Uint8Array(0);

  // Scope tab. Derived, not stored: default to the location cell when one is
  // resolved, else the mesh board, and let an explicit tab tap override that.
  // (Avoids a setState-in-effect just to seed the default.)
  const [scopeOverride, setScopeOverride] = useState<"here" | "mesh" | null>(
    null,
  );
  const scope: "here" | "mesh" =
    scopeOverride ?? (geohash !== null ? "here" : "mesh");

  const [draft, setDraft] = useState("");
  const [urgent, setUrgent] = useState(false);
  const [lifetimeMs, setLifetimeMs] = useState<number | null>(
    DEFAULT_LIFETIME_MS,
  );

  // The permanent (∞) option exists only in a location cell, so on the mesh
  // board a pick of it falls back to the default.
  const effectiveLifetimeMs =
    scope !== "here" && lifetimeMs === null ? DEFAULT_LIFETIME_MS : lifetimeMs;
  const expiryOptions = EXPIRY_OPTIONS.filter(
    (opt) => opt.lifetimeMs !== null || scope === "here",
  );

  // Re-render on a slow tick so relative times and fade labels stay fresh.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(timer);
  }, [visible]);

  const posts = useBoardStore((s) => s.posts);
  const notesByGeohash = useLocationNotesStore((s) => s.notesByGeohash);
  const blockedPeerIDs = useBlockedStore((s) => s.blockedPeerIDs);
  const blockedAliases = useBlockedStore((s) => s.blockedAliases);

  const scopeGeohash = scope === "here" && geohash !== null ? geohash : "";
  // Derived directly; the React Compiler memoizes it from the reads below.
  const livePosts = posts.filter(
    (p) => p.geohash === scopeGeohash && p.expiresAt > now,
  );
  const liveNotes = (
    scopeGeohash.length > 0 ? (notesByGeohash[scopeGeohash] ?? []) : []
  ).filter(
    (n) =>
      (n.expiresAtMs === undefined || n.expiresAtMs > now) &&
      // A note that landed before its author was blocked goes quiet with them.
      !blockedPeerIDs.includes(`nostr_${n.pubkey}`) &&
      blockedAliases[`nostr_${n.pubkey}`] === undefined,
  );
  const rows = mergeNotices(livePosts, liveNotes);

  const draftBytes = new TextEncoder().encode(draft.trim()).length;
  const canPost = draftBytes > 0 && draftBytes <= CONTENT_MAX;

  function handlePost() {
    if (!canPost) return;
    // Permanent (∞) is a Nostr-only note in a location cell, as bitchat's is:
    // no mesh board post and no NIP-40 expiry. It needs a relay, so the draft
    // clears only once it is published.
    if (
      scope === "here" &&
      effectiveLifetimeMs === null &&
      scopeGeohash.length > 0
    ) {
      void mesh?.createPermanentNote(draft, scopeGeohash).then((ok) => {
        if (ok) setDraft("");
      });
      return;
    }
    // Urgency belongs to the mesh board, as in bitchat: a location cell can be
    // huge, and an urgent geohash notice would let anyone shout across a city.
    // The flag is dropped off-mesh even if it was set before a scope switch.
    const ok = mesh?.createBoardPost(
      draft,
      scopeGeohash,
      scope === "mesh" && urgent,
      effectiveLifetimeMs ?? DEFAULT_LIFETIME_MS,
    );
    if (ok === true) {
      setDraft("");
      setUrgent(false);
    }
  }

  // Confirmed like every other delete: the tombstone goes out signed at once
  // and nothing brings the notice back.
  function handleDelete(post: BoardPost) {
    showAlert(t("chat.notices.delete_title"), t("chat.notices.delete_body"), [
      { text: t("common.cancel"), style: "cancel" },
      {
        text: t("common.delete"),
        style: "destructive",
        onPress: () => mesh?.deleteBoardPost(post),
      },
    ]);
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      sheetStyle={styles.sheet}
      scrollable
    >
      <View style={styles.titleRow}>
        <MaterialDesignIcons
          name="bulletin-board"
          size={18}
          color={Colors.textPrimary}
        />
        <Text style={styles.title}>{T("chat.notices.title")}</Text>
      </View>

      {/* Scope tabs: only offer "Here" when a location cell is resolved. The
          app's segment pattern (app.tsx): roles and selected state for screen
          readers, a hairline on the thumb because in dark `surface` sits darker
          than this `surfaceRaised` track, and a dim when pressed. */}
      {geohash !== null && (
        <View style={styles.tabs} accessibilityRole="tablist">
          <Pressable
            style={({ pressed }) => [
              styles.tab,
              scope === "here" && styles.thumb,
              pressed && styles.pressed,
            ]}
            onPress={() => setScopeOverride("here")}
            accessibilityRole="tab"
            accessibilityState={{ selected: scope === "here" }}
          >
            <Feather
              name="map-pin"
              size={13}
              color={
                scope === "here" ? Colors.textPrimary : Colors.textSecondary
              }
            />
            <Text
              style={[styles.tabText, scope === "here" && styles.tabTextActive]}
            >
              {T("chat.notices.scope_geo")}
            </Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.tab,
              scope === "mesh" && styles.thumb,
              pressed && styles.pressed,
            ]}
            onPress={() => setScopeOverride("mesh")}
            accessibilityRole="tab"
            accessibilityState={{ selected: scope === "mesh" }}
          >
            <Feather
              name="bluetooth"
              size={13}
              color={
                scope === "mesh" ? Colors.textPrimary : Colors.textSecondary
              }
            />
            <Text
              style={[styles.tabText, scope === "mesh" && styles.tabTextActive]}
            >
              {T("chat.notices.scope_mesh")}
            </Text>
          </Pressable>
        </View>
      )}

      <View style={styles.composer}>
        <TextInput
          style={styles.input}
          value={draft}
          onChangeText={setDraft}
          placeholder={
            scope === "here"
              ? T("chat.notices.post_area")
              : T("chat.notices.post_mesh")
          }
          placeholderTextColor={Colors.textMuted}
          multiline
          maxLength={CONTENT_MAX * 2}
        />
        <View style={styles.composerControls}>
          {scope === "mesh" && (
            <Pressable
              style={({ pressed }) => [
                styles.urgentToggle,
                urgent && styles.urgentToggleOn,
                pressed && styles.pressed,
              ]}
              onPress={() => setUrgent((u) => !u)}
              hitSlop={CHIP_HIT_SLOP}
              accessibilityRole="switch"
              accessibilityState={{ checked: urgent }}
              accessibilityLabel={T("chat.notices.mark_urgent")}
            >
              <Text style={[styles.urgentText, urgent && styles.urgentTextOn]}>
                {T("chat.notices.urgent_short")}
              </Text>
            </Pressable>
          )}

          {/* Expiry: the same segmented control as the scope tabs. */}
          <View style={styles.expiryChips} accessibilityRole="radiogroup">
            {expiryOptions.map((opt) => (
              <Pressable
                key={opt.lifetimeMs ?? "permanent"}
                style={({ pressed }) => [
                  styles.chip,
                  effectiveLifetimeMs === opt.lifetimeMs && styles.thumb,
                  pressed && styles.pressed,
                ]}
                onPress={() => setLifetimeMs(opt.lifetimeMs)}
                hitSlop={CHIP_HIT_SLOP}
                accessibilityRole="radio"
                accessibilityState={{
                  checked: effectiveLifetimeMs === opt.lifetimeMs,
                }}
                // The glyph is not a word a screen reader can say.
                accessibilityLabel={
                  opt.labelKey === null
                    ? T("chat.notices.permanent")
                    : undefined
                }
              >
                <Text
                  style={[
                    styles.chipText,
                    effectiveLifetimeMs === opt.lifetimeMs &&
                      styles.chipTextActive,
                  ]}
                >
                  {opt.labelKey === null ? "∞" : T(opt.labelKey)}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        {/* ∞ is the one step with no way back: every other note stops existing
            on its own, this one is a standalone Nostr note that relays keep and
            that stays tied to this cell. Say so at the moment it is picked,
            rather than after the fact. */}
        {effectiveLifetimeMs === null && (
          <View style={styles.permanentNote}>
            <Feather
              name="alert-triangle"
              size={11}
              color={Colors.textMuted}
              style={styles.permanentNoteIcon}
            />
            <Text style={styles.permanentNoteText}>
              {T("chat.notices.permanent_warning")}
            </Text>
          </View>
        )}
        <Pressable
          style={({ pressed }) => [
            styles.postBtn,
            !canPost && styles.postBtnDisabled,
            pressed && styles.pressed,
          ]}
          onPress={handlePost}
          disabled={!canPost}
          accessibilityRole="button"
          accessibilityLabel={T("chat.notices.post")}
        >
          <Text style={styles.postBtnText}>{T("chat.notices.post_short")}</Text>
        </Pressable>
      </View>

      {rows.length === 0 ? (
        <Text style={styles.empty}>{T("chat.notices.none")}</Text>
      ) : (
        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {rows.map((row) => {
            const mine =
              row.post !== undefined &&
              myKey.length > 0 &&
              bytesToHex(row.post.authorSigningKey) === bytesToHex(myKey);
            const fade = fadeLabel(row.expiresAtMs, now);
            return (
              <View key={row.id} style={styles.row}>
                <View style={styles.rowHead}>
                  {row.urgent && (
                    <View style={styles.urgentBadge}>
                      <Feather
                        name="alert-triangle"
                        size={10}
                        color={Colors.onStatus}
                      />
                      <UpperText style={styles.urgentBadgeText}>
                        {T("chat.notices.urgent_short")}
                      </UpperText>
                    </View>
                  )}
                  <Text style={styles.rowAuthor} numberOfLines={1}>
                    {row.author}
                  </Text>
                  {!row.isBoard && (
                    <Feather name="globe" size={11} color={Colors.textMuted} />
                  )}
                  <Text style={styles.rowTime}>
                    {formatAgo(row.createdAtMs, now)}
                  </Text>
                </View>
                <Text style={styles.rowContent}>{row.content}</Text>
                <View style={styles.rowFoot}>
                  {fade !== null && <Text style={styles.rowFade}>{fade}</Text>}
                  {mine && row.post !== undefined && (
                    <Pressable
                      onPress={() => handleDelete(row.post as BoardPost)}
                      style={({ pressed }) => pressed && styles.pressed}
                      // A line of small text, alone at the end of its row.
                      hitSlop={hitSlopFor(LineHeight.xs)}
                      accessibilityRole="button"
                      accessibilityLabel={t("chat.notices.delete")}
                    >
                      <Text style={styles.rowDelete}>{T("common.delete")}</Text>
                    </Pressable>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      )}
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    sheet: {
      paddingHorizontal: Spacing.lg,
      paddingBottom: Spacing["2xl"],
      maxHeight: "88%",
    },
    titleRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      marginBottom: Spacing.md,
    },
    title: {
      fontSize: FontSize.lg,
      fontWeight: FontWeight.bold,
      color: Colors.textPrimary,
    },
    tabs: {
      flexDirection: "row",
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.full,
      padding: Spacing["2xs"],
      marginBottom: Spacing.base,
    },
    tab: {
      flex: 1,
      flexDirection: "row",
      gap: Spacing["xs-sm"],
      paddingVertical: Spacing.sm,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: Radius.full,
      // Transparent when inactive, so selecting changes the border's color
      // and never the control's geometry.
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: "transparent",
    },
    // The selected segment of both controls.
    thumb: {
      backgroundColor: Colors.surface,
      borderColor: Colors.border,
      ...Shadow.low,
    },
    pressed: { opacity: PRESSED_OPACITY },
    tabText: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.medium,
      color: Colors.textSecondary,
    },
    tabTextActive: { color: Colors.textPrimary },
    composer: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.xl,
      padding: Spacing.md,
      marginBottom: Spacing.base,
    },
    input: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      minHeight: 40,
      maxHeight: 120,
      padding: 0,
    },
    // Wraps: "Urgent" and four expiry labels overflow a 360pt phone in the
    // longer languages.
    composerControls: {
      flexDirection: "row",
      flexWrap: "wrap",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: Spacing.md,
      gap: Spacing.sm,
    },
    urgentToggle: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.xs,
      paddingHorizontal: Spacing.sm,
      paddingVertical: Spacing["xs-sm"],
      borderRadius: Radius.full,
      backgroundColor: Colors.surface,
    },
    urgentToggleOn: { backgroundColor: Colors.dangerFill },
    urgentText: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textSecondary,
    },
    urgentTextOn: { color: Colors.onStatus },
    // The composer is this track's color already, so a hairline outlines it.
    expiryChips: {
      flexDirection: "row",
      marginStart: "auto",
      backgroundColor: Colors.surfaceRaised,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: Colors.border,
      borderRadius: Radius.full,
      padding: Spacing["2xs"],
    },
    chip: {
      minWidth: MIN_TOUCH,
      alignItems: "center",
      paddingHorizontal: Spacing.md,
      paddingVertical: Spacing["xs-sm"],
      borderRadius: Radius.full,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: "transparent",
    },
    chipText: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.medium,
      color: Colors.textSecondary,
    },
    chipTextActive: { color: Colors.textPrimary },
    permanentNote: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: Spacing.xs,
      marginTop: Spacing.sm,
    },
    // Nudge the leading icon down so it optically centers on the first text
    // line, since the copy wraps at this size.
    permanentNoteIcon: {
      marginTop: Spacing["2xs"],
    },
    permanentNoteText: {
      flex: 1,
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      lineHeight: LineHeight.xs,
    },
    postBtn: {
      marginTop: Spacing.md,
      backgroundColor: Colors.accent,
      borderRadius: Radius.full,
      paddingVertical: Spacing.md,
      alignItems: "center",
    },
    postBtnDisabled: { opacity: DISABLED_OPACITY },
    postBtnText: {
      fontSize: FontSize.base,
      fontWeight: FontWeight.semibold,
      color: Colors.textInverse,
    },
    empty: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      textAlign: "center",
      paddingVertical: Spacing["2xl"],
    },
    list: { flexGrow: 0, flexShrink: 1 },
    row: {
      paddingVertical: Spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: Colors.border,
    },
    rowHead: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.sm,
      marginBottom: Spacing.xs,
    },
    urgentBadge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 3,
      backgroundColor: Colors.dangerFill,
      paddingHorizontal: Spacing["xs-sm"],
      paddingVertical: Spacing["2xs"],
      borderRadius: Radius.sm,
    },
    urgentBadgeText: {
      fontSize: FontSize["2xs"],
      fontWeight: FontWeight.bold,
      color: Colors.onStatus,
      letterSpacing: 0.5,
    },
    rowAuthor: {
      fontSize: FontSize.sm,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
      flexShrink: 1,
    },
    rowTime: {
      fontSize: FontSize.xs,
      color: Colors.textMuted,
      marginStart: "auto",
    },
    rowContent: {
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      lineHeight: LineHeight.base,
    },
    rowFoot: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: Spacing["xs-sm"],
    },
    rowFade: { fontSize: FontSize.xs, color: Colors.textMuted },
    rowDelete: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.danger,
      marginStart: "auto",
    },
  });
}
