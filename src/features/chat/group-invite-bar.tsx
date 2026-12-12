// What a group shows in place of the composer when there is nothing to send
// under: an invite's Join or Decline, since nothing is read or sent in a group
// until the user joins it, and Leave once its creator removed us.

import { peerIDFromFingerprint } from "@core/crypto/peer-id";
import { t, useT } from "@i18n";
import { getMeshService } from "@services/mesh-service";
import { showAlert } from "@store/alert-store";
import { useBlockedStore } from "@store/blocked-store";
import { useChatStore } from "@store/chat-store";
import { useContactsStore } from "@store/contacts-store";
import { useGroupStore } from "@store/group-store";
import PrimaryButton from "@ui/components/primary-button";
import { Spacing, useThemeColors } from "@ui/theme";
import { groupChannel } from "@utils/channel-key";
import { systemRow } from "@utils/message-text";
import React, { useMemo } from "react";
import { StyleSheet, View } from "react-native";
import {
  confirmLeaveConversation,
  leaveConversation,
} from "./leave-conversation";
import { setAsideBlockedThread } from "./set-aside-blocked-thread";

export function joinGroupInvite(channel: string): void {
  const groupIDHex = channel.slice("group:".length);
  const groups = useGroupStore.getState();
  const invite = groups.invite(groupIDHex);
  if (invite === undefined || !groups.acceptInvite(groupIDHex)) return;
  const { name, epoch } = invite;
  useChatStore.getState().addMessage({
    id: `sys-group-join-${groupIDHex}-${epoch}`,
    channel,
    senderID: "",
    senderNickname: "",
    ...systemRow("chat.group.you_were_added", { name }),
    timestampMs: Date.now(),
    isMine: false,
    isSystem: true,
  });
}

// Declining is leaving, so the creator's next rotation does not ask again. An
// invite from someone who is not a contact also offers to block them, which is
// what ends a stranger re-inviting: their pending invites go with the block.
// "Them" is whoever sent the invite, which their session or Nostr route
// proved, not the creator the roster names.
function declineGroupInvite(channel: string, onDeclined: () => void): void {
  const groupIDHex = channel.slice("group:".length);
  const invite = useGroupStore
    .getState()
    .invites.find((i) => i.groupID === groupIDHex);
  const inviterID = invite?.invitedBy;
  const inviter = invite?.members.find(
    (m) => peerIDFromFingerprint(m.fingerprint) === inviterID,
  );
  const decline = (): void => {
    leaveConversation(channel);
    onDeclined();
  };
  if (
    invite === undefined ||
    inviterID === undefined ||
    inviter === undefined
  ) {
    decline();
    return;
  }
  if (useContactsStore.getState().getContact(inviterID) !== undefined) {
    decline();
    return;
  }
  showAlert(
    t("chat.group.decline_title", { name: invite.name }),
    t("chat.group.decline_body", { name: inviter.nickname }),
    [
      { text: t("common.cancel"), style: "cancel" },
      { text: t("chat.group.decline"), onPress: decline },
      {
        text: t("chat.group.decline_block"),
        style: "destructive",
        onPress: () => {
          useBlockedStore.getState().blockPeer(inviterID);
          getMeshService()?.forgetPeer(inviterID);
          setAsideBlockedThread(`dm:${inviterID}`);
          for (const pending of useGroupStore.getState().invites) {
            if (pending.invitedBy === inviterID) {
              leaveConversation(groupChannel(pending.groupID));
            }
          }
          onDeclined();
        },
      },
    ],
  );
}

// Stacked like every other pair of actions: the filled one first.
export default function GroupInviteBar({
  channel,
  onDeclined,
}: {
  channel: string;
  onDeclined: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <View style={styles.bar}>
      <PrimaryButton
        label={T("chat.join.join")}
        onPress={() => joinGroupInvite(channel)}
      />
      <PrimaryButton
        label={T("chat.group.decline")}
        variant="outline"
        onPress={() => declineGroupInvite(channel, onDeclined)}
      />
    </View>
  );
}

// Removed by the creator: the key is gone, so nothing typed could be sent. The
// thread stays as a record, and leaving is what is left to do.
export function GroupRemovedBar({
  channel,
  name,
  onLeft,
}: {
  channel: string;
  name: string;
  onLeft: () => void;
}): React.JSX.Element {
  const T = useT();
  const Colors = useThemeColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  return (
    <View style={styles.bar}>
      <PrimaryButton
        label={T("chat.info.leave_group")}
        variant="outline"
        onPress={() => confirmLeaveConversation(channel, name, onLeft)}
      />
    </View>
  );
}

function createStyles(Colors: ReturnType<typeof useThemeColors>) {
  return StyleSheet.create({
    // The compose bar's edge and padding, so the swap reads as the same strip.
    bar: {
      gap: Spacing.sm,
      paddingHorizontal: Spacing.base,
      paddingVertical: Spacing.sm,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: Colors.border,
      backgroundColor: Colors.bg,
    },
  });
}
