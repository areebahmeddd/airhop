// Accepting a group invite: the group becomes a member group and its thread
// gains the "you were added" row. Kept apart from the invite bar so anything
// that accepts an invite without a screen runs the same path.
//
// The row's ID carries the epoch, so a later invite to the same group after a
// removal adds its own row rather than colliding with the first.

import { useChatStore } from "@store/chat-store";
import { useGroupStore } from "@store/group-store";
import { groupIDOf } from "@utils/channel-key";
import { systemRow } from "@utils/message-text";

// False when there was no invite to accept, so a caller with no button to
// disable can report it.
export function joinGroupInvite(channel: string): boolean {
  const groupIDHex = groupIDOf(channel);
  const groups = useGroupStore.getState();
  const invite = groups.invite(groupIDHex);
  if (invite === undefined || !groups.acceptInvite(groupIDHex)) return false;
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
  return true;
}
