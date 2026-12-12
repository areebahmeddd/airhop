// Sends a photo or voice note through a Blossom server, as bitchat-ios does
// for a peer no radio reaches and for a voice note to a group: sealed
// (remote-media-blob.ts), uploaded (blossom-upload.ts), and pointed at by a
// marker that leaves as an ordinary private message or group post.
//
// The row keeps its file and caption; only the wire text is the marker, so the
// outbox resends it like any DM and a receipt lands on the same row.

import { sealRemoteMediaBlob } from "@core/crypto/remote-media-blob";
import { isAllowedMime, typeFromMime } from "@core/mesh/wire/file-packet";
import {
  encodeRemoteMediaMarker,
  REMOTE_MEDIA_MAX_BYTES,
} from "@core/mesh/wire/message-interaction";
import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import { useChatStore } from "@store/chat-store";
import { isDmChannel, peerIDOfDm } from "@utils/channel-key";
import { utf8ByteLength } from "@utils/utf8-budget";
import { uploadBlossomBlob } from "./blossom-upload";
import type { AttachmentMeta } from "./file-transfer-service";
import { getMeshService } from "./mesh-service";
import { transmitMessage, type SendNotice } from "./message-send";
import { remoteMediaNetworkBlock } from "./network-gate";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

export function sendsMediaRemotely(
  channel: string,
  type: AttachmentMeta["type"],
): boolean {
  return (
    remoteMediaNetworkBlock() === null &&
    getMeshService()?.sendsMediaRemotely(channel, type) === true
  );
}

// "failed" leaves the row to its caller: nothing has left. "dropped" owes
// nothing, since the row was deleted or the phone wiped during the upload.
export type RemoteMediaSendResult = "sent" | "dropped" | "failed";

// Uploads the file and sends the marker for row `messageID`, then the caption
// as a DM of its own, as Airhop sends one to bitchat beside a mesh file.
export async function sendRemoteMedia(
  channel: string,
  messageID: string,
  bytes: Uint8Array,
  meta: Pick<AttachmentMeta, "name" | "mimeType">,
  caption: string,
  notice?: (notice: SendNotice) => void,
): Promise<RemoteMediaSendResult> {
  // What a recipient fetches, by the same test.
  const kind = typeFromMime(meta.mimeType);
  if ((kind !== "image" && kind !== "voice") || !isAllowedMime(meta.mimeType)) {
    return "failed";
  }
  if (bytes.length === 0 || bytes.length > REMOTE_MEDIA_MAX_BYTES) {
    return "failed";
  }
  const generation = currentWipeGeneration();
  const sealed = sealRemoteMediaBlob(bytes);
  const url = await uploadBlossomBlob(sealed.blob, sealed.cipherSha256);
  if (url === null || !isCurrentWipeGeneration(generation)) {
    sealed.key.fill(0);
    return isCurrentWipeGeneration(generation) ? "failed" : "dropped";
  }
  const marker = encodeRemoteMediaMarker({
    kind: kind === "image" ? "image" : "audio",
    mimeType: meta.mimeType,
    sizeBytes: bytes.length,
    fileName: meta.name || `media.${kind === "image" ? "jpg" : "m4a"}`,
    url,
    key: sealed.key,
    cipherSha256: sealed.cipherSha256,
    plainSha256: sealed.plainSha256,
  });
  sealed.key.fill(0);

  const row = useChatStore
    .getState()
    .messages[channel]?.find((m) => m.id === messageID);
  if (row === undefined) return "dropped";
  transmitMessage({ ...row, text: marker }, { notice });
  if (
    caption.length > 0 &&
    isDmChannel(channel) &&
    utf8ByteLength(caption) <= PRIVATE_MESSAGE_MAX_CONTENT_BYTES
  ) {
    getMeshService()?.sendDm(peerIDOfDm(channel), caption);
  }
  return "sent";
}
