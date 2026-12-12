// The Authorization header for a Blossom upload (BUD-02): a kind 24242 event
// naming the blob's SHA-256, valid for five minutes, as bitchat-ios builds it.
//
// Signed by a key made for this one request and then dropped, so the server
// cannot tie an upload to this node's Nostr identity or to any other upload.

import { finalizeEvent, generateSecretKey } from "nostr-tools";

import { bytesToBase64 } from "../encoding/base64";

const BLOSSOM_AUTH_KIND = 24242;
// bitchat-ios's expiry; a request slower than this has timed out anyway.
const AUTH_LIFETIME_S = 300;

export function blossomUploadAuthorization(
  sha256Hex: string,
  nowS: number,
): string {
  const key = generateSecretKey();
  const event = finalizeEvent(
    {
      kind: BLOSSOM_AUTH_KIND,
      created_at: nowS,
      tags: [
        ["t", "upload"],
        ["x", sha256Hex],
        ["expiration", String(nowS + AUTH_LIFETIME_S)],
      ],
      content: "Upload blob",
    },
    key,
  );
  key.fill(0);
  return `Nostr ${bytesToBase64(new TextEncoder().encode(JSON.stringify(event)))}`;
}
