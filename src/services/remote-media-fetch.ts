// Fetches a photo or voice note shared through a Blossom server
// (remote-media-send.ts), opens it, and hands it to the row its marker arrived
// in, which from then on holds a received file like any other: the same quota,
// retention sweep, Storage total and panic wipe.
//
// What leaves the phone is one GET to the server the sender chose, for
// ciphertext it already holds. That still tells the server this phone's
// address, so the thread waits for a tap unless the sender is trusted.
//
// Read with XMLHttpRequest rather than a file download task: on Android that
// is React Native's client, the one whose connections are dropped when Tor
// comes or goes (AirhopTorProxy), where expo's downloader keeps a pool of its
// own. It holds at most 2 MiB, so memory is no reason to stream to disk.
//
// bitchat refuses redirects; the platform client follows them. A redirect
// cannot change what renders (both digests are checked), but it can point the
// GET somewhere the marker's host rule would refuse.

import {
  openRemoteMediaBlob,
  REMOTE_MEDIA_BLOB_OVERHEAD,
} from "@core/crypto/remote-media-blob";
import {
  isAllowedMime,
  mimeMatchesMagic,
  receivedFileName,
  typeFromMime,
} from "@core/mesh/wire/file-packet";
import {
  remoteHttpsHost,
  type RemoteMediaDescriptor,
} from "@core/mesh/wire/message-interaction";
import { useChatStore } from "@store/chat-store";
import { safeFileName } from "@utils/safe-file-name";
import { stripInvisibles } from "@utils/strip-invisibles";
import * as FileSystem from "expo-file-system";
import {
  deleteUnreferencedAttachments,
  enforceIncomingQuota,
  holdAttachmentFile,
  INCOMING_PRIVATE_FILE_PREFIX,
} from "./attachment-cache";
import { sweepMediaIfDue } from "./media-retention";
import {
  onionReachable,
  remoteMediaNetworkBlock,
  type RemoteMediaBlock,
} from "./network-gate";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

// bitchat's request timeout.
const DOWNLOAD_TIMEOUT_MS = 45_000;

export type RemoteMediaResult = "loaded" | "failed" | RemoteMediaBlock;

export type RemoteMediaStatus = "loading" | "failed" | RemoteMediaBlock;

const inFlight = new Map<string, Promise<RemoteMediaResult>>();
// Each row's last outcome short of loaded, so a thread scrolled past again
// shows why rather than fetching on its own; a tap still does.
const outcomes = new Map<string, "failed" | RemoteMediaBlock>();
const listeners = new Set<() => void>();
const activeRequests = new Set<XMLHttpRequest>();

function rowKey(channel: string, id: string): string {
  return `${channel}\n${id}`;
}

function notify(): void {
  for (const listener of listeners) listener();
}

export function subscribeRemoteMedia(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Null when the row has not been tried, or has loaded.
export function remoteMediaStatus(
  channel: string,
  id: string,
): RemoteMediaStatus | null {
  const key = rowKey(channel, id);
  return inFlight.has(key) ? "loading" : (outcomes.get(key) ?? null);
}

// One load per row at a time: a second call joins the first.
export function loadRemoteMedia(
  channel: string,
  id: string,
  media: RemoteMediaDescriptor,
): Promise<RemoteMediaResult> {
  const key = rowKey(channel, id);
  const running = inFlight.get(key);
  if (running !== undefined) return running;
  const block = remoteMediaNetworkBlock();
  if (block !== null) {
    outcomes.set(key, block);
    notify();
    return Promise.resolve(block);
  }
  const generation = currentWipeGeneration();
  const load = fetchIntoRow(channel, id, media, generation).then((result) => {
    // A wipe since has already cleared both maps.
    if (!isCurrentWipeGeneration(generation)) return "failed";
    inFlight.delete(key);
    if (result === "loaded") outcomes.delete(key);
    else outcomes.set(key, result);
    notify();
    return result;
  });
  inFlight.set(key, load);
  outcomes.delete(key);
  notify();
  return load;
}

// For the panic wipe: a download still running would bring back a file it has
// just erased.
export function cancelRemoteMediaDownloads(): void {
  for (const request of activeRequests) request.abort();
  activeRequests.clear();
  inFlight.clear();
  outcomes.clear();
  notify();
}

async function fetchIntoRow(
  channel: string,
  id: string,
  media: RemoteMediaDescriptor,
  generation: number,
): Promise<RemoteMediaResult> {
  const mimeType = media.mimeType.trim().toLowerCase();
  const type = typeFromMime(mimeType);
  // What bitchat renders; anything else stays a card.
  if ((type !== "image" && type !== "voice") || !isAllowedMime(mimeType)) {
    return "failed";
  }
  if (remoteHttpsHost(media.url)?.endsWith(".onion") && !onionReachable()) {
    return "failed";
  }
  const blob = await download(media);
  if (blob === null || !isCurrentWipeGeneration(generation)) return "failed";
  const plaintext = openRemoteMediaBlob(blob, media);
  if (plaintext === null || !mimeMatchesMagic(mimeType, plaintext)) {
    return "failed";
  }

  // A marker is drawn only in a DM or a group, so what it brings is private.
  const file = new FileSystem.File(
    FileSystem.Paths.cache,
    `${INCOMING_PRIVATE_FILE_PREFIX}${String(Date.now())}_${receivedFileName(safeFileName(media.fileName || "media"), mimeType)}`,
  );
  try {
    sweepMediaIfDue();
    enforceIncomingQuota(plaintext.length, true);
    file.create({ overwrite: true, intermediates: true });
    file.writeSync(plaintext);
  } catch {
    try {
      file.delete();
    } catch {
      // Never created.
    }
    return "failed";
  }

  // Held until the row has it, so a row trimmed meanwhile takes the file once
  // the store settles rather than leaving it behind.
  const releaseFile = holdAttachmentFile(file.uri);
  try {
    const stored = useChatStore.getState().setRemoteMediaFile(channel, id, {
      type,
      uri: file.uri,
      name: stripInvisibles(media.fileName, { singleLine: true }),
      mimeType,
      sizeBytes: plaintext.length,
    });
    if (!stored) deleteUnreferencedAttachments([file.uri]);
  } finally {
    releaseFile();
  }
  return "loaded";
}

// The ciphertext, or null. The size is exact, so anything larger is cut off as
// soon as the transfer reports it.
function download(media: RemoteMediaDescriptor): Promise<Uint8Array | null> {
  const limit = media.sizeBytes + REMOTE_MEDIA_BLOB_OVERHEAD;
  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    const settle = (bytes: Uint8Array | null): void => {
      activeRequests.delete(request);
      resolve(bytes);
    };
    request.open("GET", media.url);
    request.responseType = "arraybuffer";
    request.timeout = DOWNLOAD_TIMEOUT_MS;
    request.onprogress = ({ loaded, total }) => {
      if (loaded > limit || total > limit) request.abort();
    };
    request.onload = () => {
      const body: unknown = request.response;
      settle(
        request.status === 200 &&
          body instanceof ArrayBuffer &&
          body.byteLength <= limit
          ? new Uint8Array(body)
          : null,
      );
    };
    request.onerror = () => settle(null);
    request.ontimeout = () => settle(null);
    request.onabort = () => settle(null);
    activeRequests.add(request);
    request.send();
  });
}
