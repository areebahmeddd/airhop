// Noise payload 0x22, bitchat-ios's nostrRouteExchange: a peer's Nostr key,
// bound to its mesh keys by a signature from that Nostr key.
//
//   "[FAVORITED]:" npub ":" b64url(noiseKey) ":" b64url(signingKey) ":" b64url(sig)
//
// UTF-8 text with no length prefix, the same string bitchat-ios appends to a
// [FAVORITED] notice and puts in an invite acceptance. base64url is unpadded.
// `sig` is BIP-340 by the npub over
//
//   SHA-256("bitchat-invite-v1" || noiseKey(32) || signingKey(32))
//
// so the npub's holder chose these mesh keys. The Noise session carrying it
// proves the sender holds the Noise key. Together they prove one person holds
// both, which no third party can forge, unlike a 0x54 that names any key.
//
// Parsing follows bitchat-ios: an exact "[FAVORITED]:" prefix, at least five
// colon-separated fields (more are ignored), an npub in bech32 or 64-char hex
// in any case, and base64url that may carry padding or "+" and "/".

import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes, hexToBytes } from "@noble/hashes/utils.js";
import { decode as decodeBech32, npubEncode } from "nostr-tools/nip19";
import { bytesToBase64Url, tryBase64UrlToBytes } from "../../encoding/base64";

const PREFIX = "[FAVORITED]:";
const BINDING_DOMAIN = new TextEncoder().encode("bitchat-invite-v1");
const KEY_SIZE = 32;
const SIGNATURE_SIZE = 64;
const HEX_32 = /^[0-9a-f]{64}$/;
// bitchat's decoder takes both alphabets and strips any trailing "=".
const BASE64_ANY = /^[A-Za-z0-9\-_+/]*=*$/;

export interface NostrRouteExchange {
  // Canonical lowercase bech32, as bitchat-ios stores it.
  npub: string;
  // The same key, 32 bytes x-only: what NOSTR_KEY (0x54) carries.
  nostrPubKey: Uint8Array;
  noisePubKey: Uint8Array;
  signingPubKey: Uint8Array;
  signature: Uint8Array;
}

// The 32-byte message the npub signs.
export function nostrRouteBindingDigest(
  noisePubKey: Uint8Array,
  signingPubKey: Uint8Array,
): Uint8Array {
  return sha256(concatBytes(BINDING_DOMAIN, noisePubKey, signingPubKey));
}

// The body this node sends: our npub, signed by our Nostr key over our Noise
// and signing keys. Throws on a key of the wrong size, which is a caller bug.
export function buildNostrRouteExchange(
  nostrPrivKey: Uint8Array,
  noisePubKey: Uint8Array,
  signingPubKey: Uint8Array,
): Uint8Array {
  if (noisePubKey.length !== KEY_SIZE || signingPubKey.length !== KEY_SIZE) {
    throw new Error("nostr-route-exchange: mesh keys are 32 bytes");
  }
  // BIP-340 with fresh auxiliary randomness, as bitchat-ios signs.
  const signature = schnorr.sign(
    nostrRouteBindingDigest(noisePubKey, signingPubKey),
    nostrPrivKey,
  );
  const npub = npubEncode(bytesToHex(schnorr.getPublicKey(nostrPrivKey)));
  const text =
    PREFIX +
    npub +
    ":" +
    bytesToBase64Url(noisePubKey) +
    ":" +
    bytesToBase64Url(signingPubKey) +
    ":" +
    bytesToBase64Url(signature);
  return new TextEncoder().encode(text);
}

// Decode a 0x22 body. Null on anything malformed, including bytes that are
// not UTF-8. Checks shape only: nothing is trusted before verify.
export function parseNostrRouteExchange(
  body: Uint8Array,
): NostrRouteExchange | null {
  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(body);
  } catch {
    return null;
  }
  return parseNostrRouteExchangeText(text);
}

// The same string arrives as DM text in an invite acceptance, so the text
// form is parsed on its own.
export function parseNostrRouteExchangeText(
  text: string,
): NostrRouteExchange | null {
  if (!text.startsWith(PREFIX)) return null;
  const parts = text.split(":");
  if (parts.length < 5) return null;
  const nostrPubKey = decodeNostrPubKey(parts[1]);
  const noisePubKey = decodeBase64Url(parts[2]);
  const signingPubKey = decodeBase64Url(parts[3]);
  const signature = decodeBase64Url(parts[4]);
  if (
    nostrPubKey === null ||
    noisePubKey?.length !== KEY_SIZE ||
    signingPubKey?.length !== KEY_SIZE ||
    signature?.length !== SIGNATURE_SIZE
  ) {
    return null;
  }
  return {
    npub: npubEncode(bytesToHex(nostrPubKey)),
    nostrPubKey,
    noisePubKey,
    signingPubKey,
    signature,
  };
}

// True when the npub signed this binding and both mesh keys are the session
// peer's. Stricter than bitchat-ios, which compares the Noise key alone: a
// genuine bitchat-ios peer binds the signing key it proves in its 0x21, so
// requiring it costs nothing and refuses a binding for a key it never proved.
export function verifyNostrRouteExchange(
  exchange: NostrRouteExchange,
  sessionNoisePubKey: Uint8Array,
  sessionSigningPubKey: Uint8Array,
): boolean {
  if (
    !sameBytes(exchange.noisePubKey, sessionNoisePubKey) ||
    !sameBytes(exchange.signingPubKey, sessionSigningPubKey)
  ) {
    return false;
  }
  try {
    return schnorr.verify(
      exchange.signature,
      nostrRouteBindingDigest(exchange.noisePubKey, exchange.signingPubKey),
      exchange.nostrPubKey,
    );
  } catch {
    return false;
  }
}

// bitchat-ios's npub normalizer: trimmed and lowercased, then bech32 with the
// "npub" prefix or 64 hex characters, always 32 bytes. A key off the curve
// passes here and fails verify, as on bitchat-ios.
function decodeNostrPubKey(raw: string): Uint8Array | null {
  const lower = raw.trim().toLowerCase();
  let hex: string;
  if (lower.startsWith("npub1")) {
    try {
      const decoded = decodeBech32(lower);
      if (decoded.type !== "npub") return null;
      hex = decoded.data;
    } catch {
      return null;
    }
  } else {
    hex = lower;
  }
  return HEX_32.test(hex) ? hexToBytes(hex) : null;
}

function decodeBase64Url(field: string): Uint8Array | null {
  if (!BASE64_ANY.test(field)) return null;
  return tryBase64UrlToBytes(field.replace(/=+$/, ""));
}

function sameBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
