// The human-readable name for a conversation key, as shown in search results.
//
// One source of truth so the Chats and Messages sections cannot diverge and show
// a teleported cell or a group by its raw store key. The `#` is stripped because
// search rows already carry a hash icon.
//   - `dm:<peerID>`          -> the peer's name, as the DM list shows it
//   - `geohash:<gh>`         -> the bare geohash (icon supplies the #)
//   - `group:<id>`           -> the group's name from group-store
//   - `#name` / everything   -> the name without its leading #

import { t } from "@i18n";
import { useGroupStore } from "@store/group-store";
import {
  isDmChannel,
  isGroupChannel,
  isManualGeoChannel,
  manualGeohashOf,
  peerIDOfDm,
} from "./channel-key";
import { resolveDisplayName } from "./peer-display-name";

export function conversationDisplayName(channel: string): string {
  if (isDmChannel(channel)) return resolveDisplayName(peerIDOfDm(channel));
  if (isManualGeoChannel(channel)) return manualGeohashOf(channel) ?? channel;
  if (isGroupChannel(channel)) {
    return (
      useGroupStore.getState().nameForChannel(channel) ?? t("chat.group_badge")
    );
  }
  return channel.replace(/^#/, "");
}

// A room label for notifications and the bell (the "in <room>" tag and the
// system-notification title for a channel). Unlike conversationDisplayName it
// KEEPS the "#" so a channel still reads as a channel where there is no hash
// icon: a group renders by name, a teleported cell as "#<geohash>", and a
// public channel keeps its own "#name". Not for DMs (those use the
// sender/contact name).
export function channelLabel(channel: string): string {
  if (isGroupChannel(channel)) {
    return (
      useGroupStore.getState().nameForChannel(channel) ?? t("chat.group_badge")
    );
  }
  if (isManualGeoChannel(channel)) {
    return `#${manualGeohashOf(channel) ?? channel}`;
  }
  return channel;
}
