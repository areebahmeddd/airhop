// The two Noise building blocks the XX handshake (noise-xx.ts) and the one-way
// X pattern (noise-x.ts) share, so both derive keys and nonces byte for byte
// the way bitchat does.

import { hmac } from "@noble/hashes/hmac.js";
import { sha256 } from "@noble/hashes/sha2.js";

// HKDF as specified by the Noise Protocol Framework:
//   tempKey = HMAC-SHA256(ck, ikm)
//   output[i] = HMAC-SHA256(tempKey, output[i-1] || [i])  (output[0] = empty)
export function noiseHkdf(
  ck: Uint8Array,
  ikm: Uint8Array,
  count: 2 | 3,
): Uint8Array[] {
  const tempKey = hmac(sha256, ck, ikm);
  const out: Uint8Array[] = [];
  let prev = new Uint8Array(0);
  for (let i = 1; i <= count; i++) {
    const data = new Uint8Array(prev.length + 1);
    data.set(prev);
    data[prev.length] = i;
    prev = hmac(sha256, tempKey, data);
    out.push(prev.slice());
  }
  return out;
}

// A 12-byte ChaCha20-Poly1305 nonce in bitchat's layout:
//   bytes [0-3]  = 0x00
//   bytes [4-7]  = counter as LE u32
//   bytes [8-11] = 0x00
export function makeNonce(counter: number): Uint8Array {
  const nonce = new Uint8Array(12);
  new DataView(nonce.buffer).setUint32(4, counter >>> 0, true);
  return nonce;
}
