// Sending the file behind an attachment row the user already added: the ID it
// is keyed by, the transport it takes (a Blossom server or the mesh), and the
// status the row settles on. The attachment counterpart of message-send, so
// the thread keeps the UI and every hint comes back as a notice.

import {
  videoClipName,
  videoNoteName,
  wireMediaName,
} from "@core/mesh/wire/file-packet";
import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { privateVideoStableID } from "@core/mesh/wire/private-video-id";
import { newMessageId } from "@core/router/message-router";
import { useChatStore } from "@store/chat-store";
import { isDmChannel, peerIDOfDm } from "@utils/channel-key";
import { canSendMedia } from "@utils/media-policy";
import { utf8ByteLength } from "@utils/utf8-budget";
import type { AttachmentMeta } from "./file-transfer-service";
import { getMeshService } from "./mesh-service";
import type { SendNotice } from "./message-send";
import { remoteMediaNetworkBlock } from "./network-gate";
import { sendRemoteMedia, sendsMediaRemotely } from "./remote-media-send";

// The send path's own notices, and why an attachment cannot go to this peer.
export type AttachmentNotice =
  | SendNotice
  | "media-far"
  | "media-securing"
  | "media-unsupported"
  | "media-tor";

// The ID a new row is keyed by, and the file name it travels under.
//
// A private photo or voice note is keyed by bitchat's stable ID, and a video
// note or clip by Airhop's, which is what the receiver's DELIVERED names.
// Forwarding one into a thread that already holds it would reuse the ID, so
// the copy gets a fresh name of the same kind.
export function attachmentIdentity(
  localPeerID: string,
  channel: string,
  name: string | undefined,
): { id: string; wireName: string | undefined } {
  const dmPeer = isDmChannel(channel) ? peerIDOfDm(channel) : null;
  const stableIDFor = (fileName: string | undefined): string | null =>
    dmPeer === null
      ? null
      : (privateMediaStableID(localPeerID, dmPeer, fileName) ??
        privateVideoStableID(localPeerID, dmPeer, fileName));
  let wireName = name;
  let stableID = stableIDFor(name);
  if (
    stableID !== null &&
    (useChatStore.getState().messages[channel] ?? []).some(
      (m) => m.id === stableID,
    )
  ) {
    wireName = name?.startsWith("voice_")
      ? wireMediaName("voice", "m4a")
      : name?.startsWith("note_")
        ? videoNoteName()
        : name?.startsWith("clip_")
          ? videoClipName()
          : wireMediaName("image", "jpg");
    stableID = stableIDFor(wireName);
  }
  return { id: stableID ?? newMessageId(), wireName };
}

// Why an attachment was refused before it started. A DM one needs a direct
// link and a session to seal it under, which the refusal has just started to
// open, or a peer whose app reads sealed files at all. A photo or voice note
// that would have gone through a Blossom server but for Tor says that instead.
export function mediaRefusedNotice(
  channel: string,
  type?: AttachmentMeta["type"],
): AttachmentNotice {
  if (!isDmChannel(channel)) return "no-reach";
  if (
    type !== undefined &&
    remoteMediaNetworkBlock() === "tor" &&
    getMeshService()?.sendsMediaRemotely(channel, type) === true
  ) {
    return "media-tor";
  }
  const reason = getMeshService()?.mediaRefusal(peerIDOfDm(channel)) ?? "far";
  return `media-${reason}`;
}

// Only a DM to a peer known to run Airhop. A room has listeners of both
// kinds, and an unidentified peer may be on bitchat.
export function recipientRunsAirhop(channel: string): boolean {
  if (!isDmChannel(channel)) return false;
  return getMeshService()?.peerRunsAirhop(peerIDOfDm(channel)) === true;
}

// Whether a DM peer we hold a link to runs an app that cannot take sealed
// files, the one refusal no retry fixes. A session still opening is not
// refused: prepareDmSession started it when the thread opened. A peer out of
// range, and a room's reach, are left to the send.
export function mediaUnsupported(channel: string): boolean {
  if (!isDmChannel(channel)) return false;
  const service = getMeshService();
  if (service === null) return false;
  const peerID = peerIDOfDm(channel);
  return (
    service.hasDirectLink(peerID) &&
    service.mediaRefusal(peerID) === "unsupported"
  );
}

// A caption rides the file packet as an Airhop TLV (0x07) that bitchat skips
// as an unknown tag, so a bitchat recipient gets the photo and none of the
// words. Rather than warn about it, the caption follows the file as an
// ordinary DM: bitchat renders that natively, so the intent survives even
// though the representation cannot.
//
// No local echo. The caption is already on the attachment bubble, and a
// second bubble would show the sender their own words twice for a difference
// that is not theirs to care about.
//
// DMs only, and only to a peer we KNOW is bitchat. `peerRunsAirhop` returns
// undefined for a peer we have not identified, and a channel has recipients
// of both kinds: sending there would double the caption for every Airhop
// reader to fix it for some bitchat ones.
//
// A caption the composer did not clamp (a forwarded one, written for a room)
// goes only if it fits a DM whole. It is someone's words, so it is not cut,
// and a DM over the budget would sit in the outbox until its retries ran out.
function sendCaptionForBitchat(channel: string, caption: string): void {
  if (caption.length === 0) return;
  if (!isDmChannel(channel)) return;
  if (utf8ByteLength(caption) > PRIVATE_MESSAGE_MAX_CONTENT_BYTES) return;
  const service = getMeshService();
  const peerID = peerIDOfDm(channel);
  if (service?.peerRunsAirhop(peerID) !== false) return;
  service.sendDm(peerID, caption);
}

// Send the file behind a row already on screen, and settle the row. A photo
// or voice note no radio can carry goes through a Blossom server; anything
// else rides the mesh. `heardLive` marks a group burst's recording, already
// heard by the members in range.
export async function deliverAttachment(
  channel: string,
  id: string,
  bytes: Uint8Array,
  meta: AttachmentMeta,
  options: {
    heardLive?: boolean;
    notice?: (notice: AttachmentNotice) => void;
  } = {},
): Promise<void> {
  const { heardLive = false, notice = () => {} } = options;
  const setStatus = useChatStore.getState().setMessageStatus;
  const service = getMeshService();
  if (!service) {
    setStatus(channel, id, "failed");
    return;
  }
  const caption = meta.caption ?? "";
  if (sendsMediaRemotely(channel, meta.type)) {
    const result = await sendRemoteMedia(
      channel,
      id,
      bytes,
      meta,
      caption,
      notice,
    );
    if (result !== "failed") return;
    // Nothing left. A DM peer who came into range meanwhile still gets it
    // over the mesh, as on bitchat-ios. A burst the group heard live stays
    // sent, as there; anything else waits for a retry.
    if (!isDmChannel(channel) || !service.hasDirectLink(peerIDOfDm(channel))) {
      setStatus(channel, id, heardLive ? "sent" : "failed");
      return;
    }
  } else if (!canSendMedia(channel)) {
    // A group whose relays went away since the row was added: its posts
    // carry no attachment, so the mesh is no fallback.
    setStatus(channel, id, "failed");
    return;
  }
  const reached = service.sendAttachment(
    channel,
    bytes,
    meta,
    // Settled once every fragment has actually been taken by the radio, or
    // once the transfer has given up or been canceled. The bubble stays on
    // its clock face until then: a photo is thousands of paced writes, not
    // one, and calling it sent the moment it is queued would let a transfer
    // the radio never carried look delivered.
    (delivered) => {
      setStatus(channel, id, delivered ? "sent" : "failed");
      // After the file, not before: the caption should land under the photo
      // it belongs to, and a transfer that never left should not leave a
      // stray line of commentary about a photo that never came.
      if (delivered) sendCaptionForBitchat(channel, caption);
    },
  );
  // No route right now: mark it failed so the bubble shows the same red,
  // tap-to-retry mark a text message would, rather than a confident card.
  if (!reached) {
    setStatus(channel, id, "failed");
    notice(mediaRefusedNotice(channel, meta.type));
  }
}
