import { gcm } from "@noble/ciphers/aes.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";

import {
  openRemoteMediaBlob,
  REMOTE_MEDIA_BLOB_OVERHEAD,
  sealRemoteMediaBlob,
} from "../remote-media-blob";

// The layout bitchat-ios stores (CryptoKit's `SealedBox.combined`):
// nonce || ciphertext || tag.
function seal(key: Uint8Array, nonce: Uint8Array, plaintext: Uint8Array) {
  const blob = new Uint8Array([
    ...nonce,
    ...gcm(key, nonce).encrypt(plaintext),
  ]);
  return {
    blob,
    media: {
      key,
      cipherSha256: bytesToHex(sha256(blob)),
      plainSha256: bytesToHex(sha256(plaintext)),
      sizeBytes: plaintext.length,
    },
  };
}

describe("openRemoteMediaBlob", () => {
  const key = new Uint8Array(32).fill(9);
  const nonce = new Uint8Array(12).fill(4);
  const plaintext = new TextEncoder().encode("a photo, more or less");

  it("reads the combined layout byte for byte (NIST GCM test case 14)", () => {
    const blob = hexToBytes(
      "000000000000000000000000" +
        "cea7403d4d606b6e074ec5d3baf39d18" +
        "d0d1c8a799996bf0265b98b5d48ab919",
    );
    const zeros = new Uint8Array(16);
    expect(
      openRemoteMediaBlob(blob, {
        key: new Uint8Array(32),
        cipherSha256: bytesToHex(sha256(blob)),
        plainSha256: bytesToHex(sha256(zeros)),
        sizeBytes: 16,
      }),
    ).toEqual(zeros);
  });

  it("opens a blob the marker describes", () => {
    const { blob, media } = seal(key, nonce, plaintext);
    expect(blob.length).toBe(plaintext.length + REMOTE_MEDIA_BLOB_OVERHEAD);
    expect(openRemoteMediaBlob(blob, media)).toEqual(plaintext);
  });

  it("refuses a blob that is not the one described", () => {
    const { blob, media } = seal(key, nonce, plaintext);
    const flipped = blob.slice();
    flipped[20] ^= 1;
    // Changed bytes fail the ciphertext digest before anything is decrypted.
    expect(openRemoteMediaBlob(flipped, media)).toBeNull();
    // A matching digest still needs the right key, length and plaintext digest.
    const rehashed = { ...media, cipherSha256: bytesToHex(sha256(flipped)) };
    expect(openRemoteMediaBlob(flipped, rehashed)).toBeNull();
    expect(
      openRemoteMediaBlob(blob, { ...media, key: new Uint8Array(32) }),
    ).toBeNull();
    expect(
      openRemoteMediaBlob(blob, { ...media, sizeBytes: media.sizeBytes + 1 }),
    ).toBeNull();
    expect(
      openRemoteMediaBlob(blob, { ...media, plainSha256: "00".repeat(32) }),
    ).toBeNull();
    expect(openRemoteMediaBlob(blob.subarray(0, 27), media)).toBeNull();
  });
});

describe("sealRemoteMediaBlob", () => {
  const plaintext = new TextEncoder().encode("a voice note, more or less");

  it("seals what openRemoteMediaBlob opens, under the digests it reports", () => {
    const sealed = sealRemoteMediaBlob(plaintext);
    expect(sealed.blob.length).toBe(
      plaintext.length + REMOTE_MEDIA_BLOB_OVERHEAD,
    );
    expect(sealed.cipherSha256).toBe(bytesToHex(sha256(sealed.blob)));
    expect(
      openRemoteMediaBlob(sealed.blob, {
        ...sealed,
        sizeBytes: plaintext.length,
      }),
    ).toEqual(plaintext);
  });

  it("draws a fresh key and nonce for every file", () => {
    const a = sealRemoteMediaBlob(plaintext);
    const b = sealRemoteMediaBlob(plaintext);
    expect(a.key).not.toEqual(b.key);
    expect(a.blob.subarray(0, 12)).not.toEqual(b.blob.subarray(0, 12));
  });
});
