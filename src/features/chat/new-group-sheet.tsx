// Create a private group: pick a name and members from the peers currently in
// range, then hand it to mesh-service, which signs the roster and epoch key and
// invites each member over their Noise session. The group then appears as a
// `group:<id>` channel.
//
// Members must be reachable now: building the roster and delivering the invite
// take their Noise and signing keys, so a peer without them cannot be added
// yet.

import { normalizeNickname } from "@core/mesh/discovery/nickname";
import {
  GROUP_MAX_MEMBERS,
  GROUP_NAME_MAX_CHARACTERS,
} from "@core/mesh/rooms/group-protocol";
import { t, useT } from "@i18n";
import { Feather } from "@react-native-vector-icons/feather/static";
import { getMeshService } from "@services/mesh-service";
import { isPerson, usePeerStore } from "@store/peer-store";
import Avatar from "@ui/components/avatar";
import BottomSheet from "@ui/components/bottom-sheet";
import PrimaryButton from "@ui/components/primary-button";
import SelectCheck from "@ui/components/select-check";
import UpperText from "@ui/components/upper-text";
import {
  FontSize,
  FontWeight,
  LineHeight,
  PRESSED_OPACITY,
  Radius,
  Spacing,
  useThemeColors,
} from "@ui/theme";
import { groupChannel } from "@utils/channel-key";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface Props {
  visible: boolean;
  // Dismiss entirely: backdrop tap or system back.
  onClose: () => void;
  // Step back to whatever opened this sheet, for the Back button.
  onBack: () => void;
  onCreated: (channel: string) => void;
}

// The creator is always one of the members, so the picker offers one fewer.
const MAX_OTHER_MEMBERS = GROUP_MAX_MEMBERS - 1;

export function NewGroupSheet({ visible, onClose, onBack, onCreated }: Props) {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const peers = usePeerStore((s) => s.peers);
  // A relay node holds a Noise key but no one to talk to, so it is no member.
  const reachable = useMemo(
    () => [...peers.values()].filter((p) => p.noisePubKeyHex && isPerson(p)),
    [peers],
  );

  const [name, setName] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [error, setError] = useState<string | null>(null);

  function toggle(peerID: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(peerID)) next.delete(peerID);
      // Taps past the cap are ignored here rather than left for createGroup
      // to fail later with a misleading error.
      else if (next.size < MAX_OTHER_MEMBERS) next.add(peerID);
      return next;
    });
  }

  function reset() {
    setName("");
    setSelected(new Set());
    setError(null);
  }

  // As createGroup will store it, so a name of only invisible characters
  // never enables Create.
  const cleanName = normalizeNickname(name);

  function handleCreate() {
    if (cleanName.length === 0 || selected.size === 0) return;
    const id = getMeshService()?.createGroup(cleanName, [...selected]);
    if (id === undefined || id === null) {
      setError(t("chat.group.unreachable"));
      return;
    }
    reset();
    onCreated(groupChannel(id));
  }

  function handleClose() {
    reset();
    onClose();
  }

  function handleBack() {
    reset();
    onBack();
  }

  const canCreate = cleanName.length > 0 && selected.size > 0;

  return (
    <BottomSheet
      visible={visible}
      onClose={handleClose}
      sheetStyle={styles.sheet}
      scrollable
    >
      <Text style={styles.title}>{T("chat.group.create_title")}</Text>
      {/* Same scannable card as the create-channel sheet, so the two sides
          of the chooser stay comparable: what it protects, who can get in,
          how far it reaches. */}
      <View style={styles.privacyNote}>
        <View style={styles.privacyNoteRow}>
          <Feather
            name="lock"
            size={14}
            color={Colors.e2ee}
            style={styles.noteIcon}
          />
          <Text style={styles.privacyNoteText}>{T("chat.group.e2ee")}</Text>
        </View>
        <View style={styles.privacyNoteRow}>
          <Feather
            name="users"
            size={14}
            color={Colors.textMuted}
            style={styles.noteIcon}
          />
          <Text style={styles.privacyNoteText}>{T("chat.group.cap")}</Text>
        </View>
        <View style={styles.privacyNoteRow}>
          <Feather
            name="radio"
            size={14}
            color={Colors.textMuted}
            style={styles.noteIcon}
          />
          <Text style={styles.privacyNoteText}>{T("chat.group.reach")}</Text>
        </View>
      </View>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder={T("chat.group.name_placeholder")}
        placeholderTextColor={Colors.textMuted}
        selectionColor={Colors.selection}
        maxLength={GROUP_NAME_MAX_CHARACTERS}
      />

      {/* Label and list are one block: the sheet's own gap would otherwise
          push the heading away from the thing it labels. */}
      <View style={styles.section}>
        <UpperText style={styles.sectionLabel}>
          {T("chat.group.members_label")}
          {selected.size > 0 ? ` · ${String(selected.size)}` : ""}
        </UpperText>

        {reachable.length === 0 ? (
          <Text style={styles.empty}>{T("chat.group.none_in_range")}</Text>
        ) : (
          <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
            {reachable.map((peer) => {
              const isSel = selected.has(peer.peerID);
              return (
                <Pressable
                  key={peer.peerID}
                  style={({ pressed }) => [
                    styles.row,
                    pressed && styles.rowPressed,
                  ]}
                  onPress={() => toggle(peer.peerID)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: isSel }}
                >
                  <Avatar
                    username={peer.nickname}
                    peerID={peer.peerID}
                    size={36}
                  />
                  <Text style={styles.rowName} numberOfLines={1}>
                    {peer.nickname}
                  </Text>
                  <SelectCheck selected={isSel} />
                </Pressable>
              );
            })}
          </ScrollView>
        )}
      </View>

      {error !== null && <Text style={styles.error}>{error}</Text>}

      <View style={styles.actions}>
        <PrimaryButton
          variant="outline"
          label={T("common.back")}
          onPress={handleBack}
          style={styles.action}
        />
        <PrimaryButton
          label={T("chat.group.create")}
          onPress={handleCreate}
          disabled={!canCreate}
          style={styles.action}
        />
      </View>
    </BottomSheet>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    sheet: {
      paddingHorizontal: Spacing.xl,
      paddingBottom: Spacing.xl,
      gap: Spacing.md,
      maxHeight: "85%",
    },
    title: {
      fontSize: FontSize.md,
      fontWeight: FontWeight.semibold,
      color: Colors.textPrimary,
    },
    privacyNote: {
      gap: Spacing.sm,
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.lg,
      padding: Spacing.md,
    },
    privacyNoteRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: Spacing.sm,
    },
    // Nudge the leading icon down so it optically centers on the first text
    // line (the text's lineHeight otherwise leaves the icon sitting high).
    noteIcon: {
      marginTop: Spacing["2xs"],
    },
    privacyNoteText: {
      flex: 1,
      fontSize: FontSize.sm,
      color: Colors.textSecondary,
      lineHeight: LineHeight.sm,
    },
    input: {
      backgroundColor: Colors.surfaceRaised,
      borderRadius: Radius.xl,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.md,
      color: Colors.textPrimary,
      fontSize: FontSize.base,
      borderWidth: 1,
      borderColor: Colors.border,
    },
    // flexShrink, since RN defaults it to 0: with the keyboard up the list
    // would otherwise push Back and Create out of the clipped sheet.
    section: { gap: Spacing.sm, flexShrink: 1 },
    sectionLabel: {
      fontSize: FontSize.xs,
      fontWeight: FontWeight.semibold,
      color: Colors.textMuted,
      letterSpacing: 0.8,
    },
    empty: {
      fontSize: FontSize.sm,
      color: Colors.textMuted,
      lineHeight: LineHeight.sm,
    },
    list: { flexGrow: 0, flexShrink: 1 },
    row: {
      flexDirection: "row",
      alignItems: "center",
      gap: Spacing.md,
      paddingVertical: Spacing.sm,
    },
    // No fill and no side padding, so a darkened row would end flush at the
    // avatar: it dims, as the add-members picker does.
    rowPressed: { opacity: PRESSED_OPACITY },
    rowName: {
      flex: 1,
      fontSize: FontSize.base,
      color: Colors.textPrimary,
      fontWeight: FontWeight.medium,
    },
    error: {
      fontSize: FontSize.sm,
      color: Colors.danger,
    },
    actions: {
      flexDirection: "row",
      gap: Spacing.sm,
      marginTop: Spacing.xs,
    },
    action: { flex: 1 },
  });
}
