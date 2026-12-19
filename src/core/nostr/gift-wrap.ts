// NIP-17/59 gift-wrap implementation for private Nostr DMs.
//
// Message flow (send):
//   1. Build a rumor (kind 14, unsigned) containing the plaintext.
//   2. Seal the rumor: encrypt to the recipient (bitchat's legacy cipher, or
//      NIP-44 for a standard client, below); sign the seal with the SENDER's
//      real key (required by NIP-17 so recipients can authenticate who sent
//      the message).
//   3. Gift-wrap the seal: encrypt the same way using a fresh throwaway key;
//      sign the gift wrap with that throwaway key. This hides the sender
//      identity from relay operators.
//
// Message flow (receive):
//   1. Unwrap the gift wrap (decrypt with recipient private key).
//   2. Verify the seal's signature (rejects forged DMs).
//   3. Open the seal (decrypt rumor with recipient key).
//   4. Check the rumor is a well-formed kind 14 whose claimed sender is the
//      seal's signer.
//
// bitchat learns each npub's mode from what that npub sends it: its legacy
// "v2:" cipher (bitchat-nip44.ts), or the published NIP-44 v2 a standard Nostr
// client uses. Every layer whose content starts "v2:" is legacy and anything
// else is NIP-44, and the seal must use the gift wrap's. Airhop opens both, so
// a peer whose mode flips, or a standard client, still reaches it. It answers
// in legacy (wrapDm), since answering a bitchat peer in NIP-44 would make
// bitchat record the mode and stop speaking legacy to us, except an npub whose
// last DM came from a standard client, which reads nothing else (wrapPlainDm).
// The NIP-44 path takes bitchat's checks for that mode: every outer `p` tag
// names us, the seal has no tags, and the rumor is unsigned, any `id` it
// carries is its real one, and its `p` tags, if any, name us.
//
// Security notes:
//   - Relay operators see: kind 1059, recipient pubkey, and a timestamp
//     randomized +/-15 minutes (bitchat's window), or up to two days back for
//     a standard client (NIP-59's). They cannot read the content or the
//     sender identity.
//   - A legacy rumor's recipient tag is not checked: the seal is encrypted to
//     the recipient's key, so only a rumor meant for us can open at all.
//   - The seal (kind 13) is signed by the REAL sender key, providing
//     deniability only at the gift-wrap layer while still authenticating
//     the sender to the recipient.

import { hkdf } from "@noble/hashes/hkdf.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { hexToBytes } from "@noble/hashes/utils.js";
import {
  finalizeEvent,
  generateSecretKey,
  getEventHash,
  getPublicKey,
  validateEvent,
  verifyEvent,
  type Event,
  type UnsignedEvent,
} from "nostr-tools";
import {
  getConversationKey as nip44ConversationKey,
  decrypt as nip44Decrypt,
  encrypt as nip44Encrypt,
} from "nostr-tools/nip44";
import { secureRandom } from "../crypto/secure-random";
import { bitchatNip44Decrypt, bitchatNip44Encrypt } from "./bitchat-nip44";

// Event kinds per PROTOCOLS.md section 8.
const KIND_DM_RUMOR = 14;
const KIND_SEAL = 13;
export const KIND_GIFT_WRAP = 1059;

// bitchat randomizes seal + gift-wrap timestamps by +/-15 minutes, which blurs
// send timing without moving them so far that relays reject them. Matching it
// keeps our events indistinguishable from theirs to a relay.
const TIMESTAMP_JITTER_SECONDS = 15 * 60;

// The cipher a received gift wrap used. Reported, never mirrored: wrapDm
// answers everyone in legacy.
export type GiftWrapFormat = "legacy" | "nip44";

export interface DecryptedDm {
  content: string;
  senderPubkey: string;
  // Actual send time from the rumor (not the randomized gift-wrap time).
  timestamp: number;
  format: GiftWrapFormat;
  // The rumor's NIP-01 id, computed here whether or not it carried one. A
  // stable message ID for content with no envelope of its own (a plain NIP-17
  // DM), the same one bitchat files it under.
  rumorId: string;
}

export interface GiftWrapResult {
  event: Event;
  // The ephemeral pubkey used as the gift-wrap sender (for diagnostics).
  wrapperPubkey: string;
}

// Wrap a plaintext DM from senderPrivKey to recipientPubkey (hex).
// Returns the kind 1059 gift wrap event ready to publish to relays.
export function wrapDm(
  content: string,
  senderPrivKey: Uint8Array,
  recipientPubkeyHex: string,
): GiftWrapResult {
  const senderPubkey = getPublicKey(senderPrivKey);
  const recipientXOnly = hexToBytes(recipientPubkeyHex);

  // Step 1: Rumor (kind 14, unsigned: per NIP-17 a rumor is never signed).
  // Empty tags, matching bitchat (the recipient is targeted by the gift wrap's
  // `p` tag, not the rumor).
  const rumor: UnsignedEvent = {
    kind: KIND_DM_RUMOR,
    pubkey: senderPubkey,
    created_at: Math.floor(Date.now() / 1000),
    tags: [],
    content,
  };
  const rumorJson = JSON.stringify(rumor);

  // Step 2: Seal (kind 13). Encrypt the rumor to the recipient with bitchat's
  // nip44-v2 flavor, sign with the sender's real key so the recipient can
  // authenticate who sent it.
  const sealEvent = finalizeEvent(
    {
      kind: KIND_SEAL,
      created_at: randomizedTimestamp(),
      tags: [],
      content: bitchatNip44Encrypt(rumorJson, recipientXOnly, senderPrivKey),
    },
    senderPrivKey,
  );

  // Step 3: Gift wrap (kind 1059). Encrypt the seal with a throwaway ephemeral
  // key so relays cannot see the sender.
  const ephemeralPrivKey = generateSecretKey();
  const ephemeralPubkey = getPublicKey(ephemeralPrivKey);

  const giftWrap = finalizeEvent(
    {
      kind: KIND_GIFT_WRAP,
      created_at: randomizedTimestamp(),
      tags: [["p", recipientPubkeyHex]],
      content: bitchatNip44Encrypt(
        JSON.stringify(sealEvent),
        recipientXOnly,
        ephemeralPrivKey,
      ),
    },
    ephemeralPrivKey,
  );

  return { event: giftWrap, wrapperPubkey: ephemeralPubkey };
}

// A DM as a standard Nostr client writes one: NIP-17 under the published
// NIP-44, the text bare in a rumor that names its recipient and carries its
// own id. The seal and wrap are backdated up to NIP-59's two days, as those
// clients date theirs. `createdAtMs` is the message's own time, so a retry is
// the same rumor, with the same id, to a client that collapses copies by it.
export function wrapPlainDm(
  content: string,
  senderPrivKey: Uint8Array,
  recipientPubkeyHex: string,
  createdAtMs: number,
): GiftWrapResult {
  const rumorBase: UnsignedEvent = {
    kind: KIND_DM_RUMOR,
    pubkey: getPublicKey(senderPrivKey),
    created_at: Math.floor(createdAtMs / 1000),
    tags: [["p", recipientPubkeyHex]],
    content,
  };
  const rumor = { ...rumorBase, id: getEventHash(rumorBase) };

  const sealEvent = finalizeEvent(
    {
      kind: KIND_SEAL,
      created_at: backdatedTimestamp(),
      tags: [],
      content: nip44Encrypt(
        JSON.stringify(rumor),
        nip44ConversationKey(senderPrivKey, recipientPubkeyHex),
      ),
    },
    senderPrivKey,
  );

  const ephemeralPrivKey = generateSecretKey();
  const giftWrap = finalizeEvent(
    {
      kind: KIND_GIFT_WRAP,
      created_at: backdatedTimestamp(),
      tags: [["p", recipientPubkeyHex]],
      content: nip44Encrypt(
        JSON.stringify(sealEvent),
        nip44ConversationKey(ephemeralPrivKey, recipientPubkeyHex),
      ),
    },
    ephemeralPrivKey,
  );

  return { event: giftWrap, wrapperPubkey: getPublicKey(ephemeralPrivKey) };
}

function backdatedTimestamp(): number {
  return Math.floor(Date.now() / 1000 - secureRandom() * WRAP_BACKDATE_SECONDS);
}

function randomizedTimestamp(): number {
  const jitter = Math.floor(
    (secureRandom() * 2 - 1) * TIMESTAMP_JITTER_SECONDS,
  );
  return Math.floor(Date.now() / 1000) + jitter;
}

// How far the inner rumor's clock may sit ahead of ours before we stop believing
// it. Matches the skew bitchat tolerates on the same field.
const RUMOR_CLOCK_SKEW_SECONDS = 15 * 60;

// NIP-17 lets a sender backdate the wrap two days.
const WRAP_BACKDATE_SECONDS = 2 * 24 * 60 * 60;

const WRAP_FUTURE_SECONDS = TIMESTAMP_JITTER_SECONDS + RUMOR_CLOCK_SKEW_SECONDS;

// The relay `since` for rumors up to `lookbackSeconds` old. Pass the same
// lookback to unwrapDm.
export function giftWrapSince(lookbackSeconds: number): number {
  return Math.floor(
    Date.now() / 1000 -
      lookbackSeconds -
      WRAP_BACKDATE_SECONDS -
      RUMOR_CLOCK_SKEW_SECONDS,
  );
}

// Decrypt and authenticate a received kind 1059 gift wrap.
// Throws on any authentication or decryption failure so callers can drop the
// event without inspecting error details.
//
// `lookbackSeconds` bounds how old the inner rumor may claim to be, and must
// match the giftWrapSince the caller subscribed with. Pass Infinity when the
// subscription has no `since`: a relay may then legitimately hold a message from
// while the recipient was away, and rejecting it would lose real mail.
export function unwrapDm(
  giftWrap: Event,
  recipientPrivKey: Uint8Array,
  lookbackSeconds: number,
): DecryptedDm {
  if (giftWrap.kind !== KIND_GIFT_WRAP) {
    throw new Error("Not a gift wrap event");
  }

  // The subscription's window, checked before two rounds of ECDH.
  const wrapAgeSec = Date.now() / 1000 - giftWrap.created_at;
  if (
    !(wrapAgeSec >= -WRAP_FUTURE_SECONDS) ||
    wrapAgeSec >
      lookbackSeconds + WRAP_BACKDATE_SECONDS + RUMOR_CLOCK_SKEW_SECONDS
  ) {
    throw new Error("Gift wrap timestamp outside the plausible window");
  }

  const format = layerFormat(giftWrap.content);
  // Only the NIP-44 path needs our own key in the clear, for its tag checks.
  const me = format === "nip44" ? getPublicKey(recipientPrivKey) : "";
  if (format === "nip44" && !outerTagsAddressOnly(giftWrap.tags, me)) {
    throw new Error("Gift wrap is not addressed to us alone");
  }

  // Step 1: Unwrap the gift wrap with the recipient key and the ephemeral sender
  // pubkey embedded in the gift wrap's `pubkey` field.
  const sealJson = openLayer(
    giftWrap.content,
    giftWrap.pubkey,
    recipientPrivKey,
    format,
  );
  if (sealJson === null) throw new Error("Gift wrap decrypt failed");
  const seal: Event = JSON.parse(sealJson) as Event;

  // Step 2: Verify the seal's signature. Per NIP-17 the seal is signed by the
  // real sender key; without this check DMs are forgeable by anyone who knows
  // the recipient's pubkey. bitchat's seal is BIP-340 Schnorr, which nostr-tools
  // verifyEvent checks.
  if (!verifyEvent(seal)) {
    throw new Error("Seal signature invalid");
  }
  if (seal.kind !== KIND_SEAL) {
    throw new Error("Inner event is not a seal");
  }
  if (format === "nip44" && seal.tags.length !== 0) {
    throw new Error("Seal carries tags");
  }
  // A seal in the other cipher is refused, as bitchat does, so neither
  // layer can be swapped to steer the other's checks.
  if (layerFormat(seal.content) !== format) {
    throw new Error("Seal cipher differs from the gift wrap's");
  }

  // Step 3: Decrypt the seal to reveal the rumor.
  const rumorJson = openLayer(
    seal.content,
    seal.pubkey,
    recipientPrivKey,
    format,
  );
  if (rumorJson === null) throw new Error("Seal decrypt failed");
  const rumor: unknown = JSON.parse(rumorJson);

  // Step 4: The rumor is unsigned, so nothing else has checked its shape. A
  // missing or non-numeric created_at would slip past the window below, since
  // every comparison with it is false, and file the message at NaN.
  if (!validateEvent(rumor) || rumor.kind !== KIND_DM_RUMOR) {
    throw new Error("Rumor is not a well-formed DM");
  }

  // Ensure the seal's signer is who the rumor claims to be.
  if (seal.pubkey !== rumor.pubkey) {
    throw new Error("Rumor pubkey does not match seal signer");
  }

  const rumorId = getEventHash(rumor);
  if (format === "nip44" && !isStandardRumor(rumor, rumorId, me)) {
    throw new Error("Rumor is not a well-formed NIP-17 DM");
  }

  // The rumor's own clock has to be plausible.
  //
  // The gift wrap's outer timestamp is randomized by design (NIP-17), so the
  // inner rumor's `created_at` is the only claim about when this was sent, and
  // nothing signs it into a window. A relay, or the sender, can date it
  // arbitrarily. Threads sort by time, so a far-future rumor pins itself to the
  // bottom of a conversation for good and a far-past one buries itself in
  // history where it is never seen. Neither breaks the crypto above; both let
  // someone choose where their message lands in your timeline.
  //
  // The exact lookback, unlike the wrap window, so a rewrapped envelope cannot
  // revive an old message. Same check as bitchat's.
  const nowSec = Date.now() / 1000;
  const tooOld =
    rumor.created_at < nowSec - lookbackSeconds - RUMOR_CLOCK_SKEW_SECONDS;
  const tooNew = rumor.created_at > nowSec + RUMOR_CLOCK_SKEW_SECONDS;
  if (tooOld || tooNew) {
    throw new Error("Rumor timestamp outside the plausible window");
  }

  return {
    content: rumor.content,
    senderPubkey: seal.pubkey,
    timestamp: rumor.created_at,
    format,
    rumorId,
  };
}

// The largest NIP-44 v2 payload, in base64 characters: 65,535 bytes of
// plaintext. nostr-tools also decodes its extended padding past that, which
// bitchat refuses, so the cap is checked here before any ECDH.
const NIP44_MAX_PAYLOAD_CHARS = 87_472;

function layerFormat(content: string): GiftWrapFormat {
  return content.startsWith("v2:") ? "legacy" : "nip44";
}

// Decrypt one layer from `senderPubkeyHex` (x-only). Null on any failure.
function openLayer(
  content: string,
  senderPubkeyHex: string,
  recipientPrivKey: Uint8Array,
  format: GiftWrapFormat,
): string | null {
  try {
    if (format === "legacy") {
      return bitchatNip44Decrypt(
        content,
        hexToBytes(senderPubkeyHex),
        recipientPrivKey,
      );
    }
    if (content.length > NIP44_MAX_PAYLOAD_CHARS) return null;
    return nip44Decrypt(
      content,
      nip44ConversationKey(recipientPrivKey, senderPubkeyHex),
    );
  } catch {
    return null;
  }
}

// At least one `p` tag, and every one names us (a relay hint may follow).
function outerTagsAddressOnly(tags: string[][], me: string): boolean {
  const pTags = tags.filter((tag) => tag[0] === "p");
  return (
    pTags.length > 0 &&
    pTags.every((tag) => tag.length >= 2 && tag[1].toLowerCase() === me)
  );
}

// bitchat's NIP-17 rumor rules. No signature, since a signed rumor is
// evidence the sender could not deny. A claimed `id` must be the real one,
// or two copies of one message would file twice. Tags may be empty; if not,
// a `p` tag names us, or names anyone on a copy the sender addressed to
// itself (a multi-device self-copy).
function isStandardRumor(
  rumor: UnsignedEvent & { id?: unknown; sig?: unknown },
  rumorId: string,
  me: string,
): boolean {
  if (rumor.sig !== undefined && rumor.sig !== null) return false;
  if (rumor.id !== undefined && rumor.id !== null) {
    if (typeof rumor.id !== "string") return false;
    if (rumor.id !== "" && rumor.id !== rumorId) return false;
  }
  if (rumor.tags.length === 0) return true;
  const pTags = rumor.tags.filter((tag) => tag[0] === "p");
  const toMe = pTags.some(
    (tag) => tag.length >= 2 && tag[1].toLowerCase() === me,
  );
  const selfCopy =
    rumor.pubkey.toLowerCase() === me &&
    pTags.some((tag) => tag.length >= 2 && tag[1].length === 64);
  return toMe || selfCopy;
}

// Derive a secp256k1 private key from an Ed25519 signing key via HKDF-SHA256.
// This gives each identity a deterministic Nostr key without a second key pair.
export function deriveNostrPrivKey(ed25519PrivKey: Uint8Array): Uint8Array {
  const info = new TextEncoder().encode("airhop-nostr-key-v1");
  return hkdf(sha256, ed25519PrivKey, undefined, info, 32);
}
