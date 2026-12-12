// Where media (photos, videos, files, voice notes) may be sent over the mesh.
//
// The mesh file-transfer path is flood-broadcast over Bluetooth, never bridged
// to Nostr, and signed but not encrypted outside a DM. So it is offered only
// where that is coherent:
//   - `#bluetooth`, the public Bluetooth-mesh channel (public anyway, and
//     everyone there is reachable over BLE).
//   - Direct mesh DMs (`dm:<peerID>`), which travel over BLE to that peer.
//
// It is OFF everywhere else:
//   - Location channels and teleported `geohash:<gh>` cells are Nostr-scoped;
//     media can't ride Nostr, so remote participants would never receive it.
//   - Private `#name` channels and `group:<id>` groups encrypt their text, so
//     broadcasting unencrypted media would quietly break that privacy.
//   - Geohash DMs (`dm:nostr_<pubkey>`) are Nostr-only pseudonym chats.
//
// bitchat draws the same line (media only in the mesh room and mesh peer DMs),
// so the two apps agree on what a channel can carry. A photo or voice note to
// a DM peer out of range, and a voice note to a group, can go through a
// Blossom server instead, sealed end to end; remote-media-send.ts decides that.

import { MESH_PUBLIC_CHANNEL } from "@core/router/message-router";
import { t } from "@i18n";
import {
  isDmChannel,
  isGeoChannel,
  isGroupChannel,
  isNostrDmChannel,
} from "./channel-key";

// The public BLE broadcast channel: bitchat's single mesh room, which its UI
// labels "bluetooth" rather than naming as a channel.
//
// Re-exported here, in a util with no service dependencies, because both the
// mesh service and the chat screens need it and neither may import the other
// (mesh-service already imports file-transfer-service). It decides where an
// untagged broadcast attachment lands, whether media and live voice are
// allowed, and which room shows the bridge toggle.
//
// The name itself is owned by the CHANNEL_MSG codec, which needs it to decide
// whether a payload is bitchat's bare UTF-8 or an Airhop frame. Two spellings
// of the same room would put that decision out of step with the routing, so
// there is one constant and this is a view onto it.
export const BRIDGE_CHANNEL = MESH_PUBLIC_CHANNEL;

export function canSendMedia(channel: string): boolean {
  if (isDmChannel(channel)) return !isNostrDmChannel(channel);
  return channel === BRIDGE_CHANNEL;
}

// Whether a screenshot here should tell the other people in the conversation.
//
// Yes wherever the notice is encrypted to a bounded set: a DM (the peer's Noise
// session), a private group (epoch key), a private `#name` channel (channel
// key). Each reaches exactly the people who could already read the thread.
//
// No in the public mesh room or a location cell. There the notice is a plaintext
// broadcast to every radio in range, and on a location channel it is also
// published to Nostr relays as a signed event, permanently recording that this
// nickname was in this cell at this moment. Screenshotting police conduct or a
// threat is a core use case, and announcing it outs the person doing it. Warn
// them locally instead.
//
// `hasChannelKey` is passed in rather than looked up: key ownership lives in
// chat-store, and this module stays free of store dependencies. Callers read it
// from `channelKeys[channel]`.
//
// Only decides what this phone emits. Notices from other clients still render,
// so mixed rooms stay consistent.
export function notifiesOnScreenshot(
  channel: string,
  hasChannelKey: boolean,
): boolean {
  if (isDmChannel(channel)) return true;
  if (isGroupChannel(channel)) return true;
  return hasChannelKey;
}

// Why media is off here, in one sentence, for the disabled attach and mic
// buttons. Showing them grayed rather than hiding them answers "where did the
// plus go" before it is asked, and this is what they say when tapped. Returns
// null wherever media IS allowed, so a caller can key off this one call.
export function mediaBlockedReason(channel: string): string | null {
  if (canSendMedia(channel)) return null;
  if (isNostrDmChannel(channel)) {
    return t("media.blocked.nostr_only");
  }
  if (isGeoChannel(channel)) {
    return t("media.blocked.location_channel");
  }
  // Everything left is private: a `#name` channel or a `group:<id>`.
  return t(
    isGroupChannel(channel)
      ? "media.blocked.private_group"
      : "media.blocked.private_channel",
  );
}
