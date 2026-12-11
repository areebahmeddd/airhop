// A file shared through a Blossom server, sealed and opened as bitchat-ios does
// it: AES-256-GCM under a fresh key per file, stored as nonce (12) ||
// ciphertext || tag (16). The server holds only that blob; the key and both
// digests travel inside the end-to-end encrypted message that points at it.
//
// The checks run in bitchat-ios's order: the server's bytes against the
// ciphertext digest before any decryption, then the plaintext's length and
// digest after it. The digests are what make an untrusted server safe to read
// from: it can withhold the file, never change it.

import { gcm } from "@noble/ciphers/aes.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

import type { RemoteMediaDescriptor } from "../mesh/wire/message-interaction";

const NONCE_BYTES = 12;
const TAG_BYTES = 16;

// How much longer the stored blob is than the plaintext it holds.
export const REMOTE_MEDIA_BLOB_OVERHEAD = NONCE_BYTES + TAG_BYTES;

const KEY_BYTES = 32;

export interface SealedRemoteMedia {
  blob: Uint8Array<ArrayBuffer>;
  key: Uint8Array;
  cipherSha256: string;
  plainSha256: string;
}

export function sealRemoteMediaBlob(plaintext: Uint8Array): SealedRemoteMedia {
  const key = crypto.getRandomValues(new Uint8Array(KEY_BYTES));
  const nonce = crypto.getRandomValues(new Uint8Array(NONCE_BYTES));
  const sealed = gcm(key, nonce).encrypt(plaintext);
  const blob = new Uint8Array(NONCE_BYTES + sealed.length);
  blob.set(nonce);
  blob.set(sealed, NONCE_BYTES);
  return {
    blob,
    key,
    cipherSha256: bytesToHex(sha256(blob)),
    plainSha256: bytesToHex(sha256(plaintext)),
  };
}

// The plaintext, or null when the blob is not the one the marker describes.
export function openRemoteMediaBlob(
  blob: Uint8Array,
  media: Pick<
    RemoteMediaDescriptor,
    "key" | "cipherSha256" | "plainSha256" | "sizeBytes"
  >,
): Uint8Array | null {
  if (blob.length < REMOTE_MEDIA_BLOB_OVERHEAD) return null;
  if (bytesToHex(sha256(blob)) !== media.cipherSha256) return null;
  let plaintext: Uint8Array;
  try {
    plaintext = gcm(media.key, blob.subarray(0, NONCE_BYTES)).decrypt(
      blob.subarray(NONCE_BYTES),
    );
  } catch {
    return null;
  }
  if (plaintext.length !== media.sizeBytes) return null;
  if (bytesToHex(sha256(plaintext)) !== media.plainSha256) return null;
  return plaintext;
}
