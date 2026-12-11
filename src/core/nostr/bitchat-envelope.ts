// The "bitchat1:" envelope carried inside a Nostr DM's decrypted rumor.
//
// bitchat never puts raw text in a Nostr DM. It wraps the message in a binary
// BitchatPacket (type NOISE_ENCRYPTED, unsigned) whose payload is a NoisePayload
// (private message or receipt), base64url-encoded behind a "bitchat1:" prefix.
// bitchat-android drops any DM without this prefix, and bitchat-ios shows one
// as a plain NIP-17 message and from then on answers that npub in the
// published NIP-44, so we must produce and parse it to interoperate. The
// packet is exactly our BLE wire format, so this reuses packet-codec +
// noise-payload.
//
// A private group rides the same envelope two ways: a signed state as a Noise
// payload (GROUP_INVITE or GROUP_KEY_UPDATE, a key-sync request included), and
// a post as the sealed GROUP_MESSAGE packet itself, unsigned, since the seal
// inside authenticates it.

import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { base64UrlToBytes, bytesToBase64Url } from "../encoding/base64";
import { parseRemoteMediaMarker } from "../mesh/wire/message-interaction";
import {
  decodeNoisePayload,
  decodePrivateMessagePacket,
  encodeNoisePrivateMessage,
  encodeNoiseReceipt,
  NoisePayloadType,
} from "../mesh/wire/noise-payload";
import {
  BROADCAST_ID,
  decodePacket,
  encodePacket,
  PacketType,
  type Packet,
} from "../mesh/wire/packet-codec";

import type { DmTimer } from "../mesh/wire/dm-timer";

export const BITCHAT_ENVELOPE_PREFIX = "bitchat1:";

export interface BitchatDmContent {
  type: number; // NoisePayloadType
  messageID: string;
  content: string; // empty for receipts
  // An Airhop peer's disappearing timer for a private message (dm-timer.ts).
  timer?: DmTimer;
  // Raw payload body, for the types that carry bytes rather than text:
  // CONTACT_CARD and DM_PREKEYS. `content` stays the text channel.
  body?: Uint8Array;
  // The mesh peer ID the sender names for itself, as 16 hex digits. Only a
  // claim: the seal proves the npub wrote it, not that the npub owns that peer
  // ID. Random for a location DM.
  senderPeerID: string;
}

// Strict: parseInt would also read "+f" or " 1", giving one ID several
// spellings. Anything but 16 hex digits encodes as zeros.
function peerIdBytes(peerID: string | null): Uint8Array {
  if (peerID === null) return BROADCAST_ID;
  const head = peerID.slice(0, 16);
  return /^[0-9a-f]{16}$/i.test(head) ? hexToBytes(head) : new Uint8Array(8);
}

// A null sender is a pseudonymous DM (a location channel), which must not carry
// our durable mesh ID: that would tie the per-cell identity to it. It gets
// fresh random bytes per envelope instead, as bitchat does. The gift wrap
// authenticates the sender; the field is only what that sender says its mesh
// identity is (see decodeBitchatEnvelope).
function wrap(
  senderPeerID: string | null,
  recipientPeerID: string | null,
  noisePayload: Uint8Array,
): string {
  const packet: Packet = {
    type: PacketType.NOISE_ENCRYPTED,
    ttl: 7,
    flags: 0, // unsigned: the Nostr gift-wrap already authenticates the sender
    senderID:
      senderPeerID === null
        ? crypto.getRandomValues(new Uint8Array(8))
        : peerIdBytes(senderPeerID),
    recipientID: peerIdBytes(recipientPeerID),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: noisePayload,
  };
  return BITCHAT_ENVELOPE_PREFIX + bytesToBase64Url(encodePacket(packet));
}

// Build the "bitchat1:" content for a private message. Null when the content is
// longer than one PrivateMessagePacket (255 bytes), matching bitchat, unless it
// is a remote media marker, which bitchat-ios lets run longer here alone.
export function encodeBitchatDmEnvelope(
  senderPeerID: string | null,
  recipientPeerID: string | null,
  messageID: string,
  content: string,
  timer?: DmTimer,
): string | null {
  const np = encodeNoisePrivateMessage(
    messageID,
    content,
    timer,
    parseRemoteMediaMarker(content) !== null,
  );
  if (np === null) return null;
  return wrap(senderPeerID, recipientPeerID, np);
}

// Build the "bitchat1:" content for a delivery/read receipt.
export function encodeBitchatAckEnvelope(
  senderPeerID: string | null,
  recipientPeerID: string | null,
  type:
    typeof NoisePayloadType.DELIVERED | typeof NoisePayloadType.READ_RECEIPT,
  messageID: string,
): string {
  return wrap(
    senderPeerID,
    recipientPeerID,
    encodeNoiseReceipt(type, messageID),
  );
}

// An Airhop peer's internet DM prekeys (dm-prekeys.ts), as a card is carried.
export function encodeBitchatPrekeysEnvelope(
  senderPeerID: string | null,
  batch: Uint8Array,
): string {
  const payload = new Uint8Array(1 + batch.length);
  payload[0] = NoisePayloadType.DM_PREKEYS;
  payload.set(batch, 1);
  return wrap(senderPeerID, null, payload);
}

// Build the "bitchat1:" content for a contact card handed over inside a
// conversation. The body is the same binary a QR carries, so a card that arrives
// this way goes through exactly the checks a scanned one does.
//
// No message ID: a card is not a message, gets no bubble and no receipt. It is
// wrapped in the same envelope only because that is the shape this transport
// carries, and because a bitchat client then drops it on the unknown type rather
// than rendering something it cannot read.
export function encodeBitchatCardEnvelope(
  senderPeerID: string | null,
  recipientPeerID: string | null,
  card: Uint8Array,
): string {
  const payload = new Uint8Array(1 + card.length);
  payload[0] = NoisePayloadType.CONTACT_CARD;
  payload.set(card, 1);
  return wrap(senderPeerID, recipientPeerID, payload);
}

// A signed group state for one member, as bitchat-ios sends it over Nostr.
export function encodeBitchatGroupStateEnvelope(
  senderPeerID: string,
  recipientPeerID: string,
  type:
    | typeof NoisePayloadType.GROUP_INVITE
    | typeof NoisePayloadType.GROUP_KEY_UPDATE,
  state: Uint8Array,
): string {
  const payload = new Uint8Array(1 + state.length);
  payload[0] = type;
  payload.set(state, 1);
  return wrap(senderPeerID, recipientPeerID, payload);
}

// A sealed group post (the 0x25 payload) for one member.
export function encodeBitchatGroupMessageEnvelope(
  senderPeerID: string,
  recipientPeerID: string,
  sealed: Uint8Array,
): string {
  const packet: Packet = {
    type: PacketType.GROUP_MESSAGE,
    ttl: 7,
    flags: 0,
    senderID: peerIdBytes(senderPeerID),
    recipientID: peerIdBytes(recipientPeerID),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: sealed,
  };
  return BITCHAT_ENVELOPE_PREFIX + bytesToBase64Url(encodePacket(packet));
}

function decodeEnvelopePacket(s: string): Packet | null {
  if (!s.startsWith(BITCHAT_ENVELOPE_PREFIX)) return null;
  let bytes: Uint8Array;
  try {
    bytes = base64UrlToBytes(s.slice(BITCHAT_ENVELOPE_PREFIX.length));
  } catch {
    return null;
  }
  return decodePacket(bytes);
}

// The group post a "bitchat1:" string carries, or null when it carries
// anything else. Nothing outside the sealed payload is trusted.
export function decodeBitchatGroupMessageEnvelope(s: string): Packet | null {
  const packet = decodeEnvelopePacket(s);
  return packet?.type === PacketType.GROUP_MESSAGE && packet.payload.length > 0
    ? packet
    : null;
}

// Parse a "bitchat1:" string into its NoisePayload contents. Null if it is not
// a bitchat envelope or is malformed.
export function decodeBitchatEnvelope(s: string): BitchatDmContent | null {
  const packet = decodeEnvelopePacket(s);
  if (packet === null || packet.type !== PacketType.NOISE_ENCRYPTED)
    return null;
  const np = decodeNoisePayload(packet.payload);
  if (np === null) return null;
  const senderPeerID = bytesToHex(packet.senderID);

  if (np.type === NoisePayloadType.PRIVATE_MESSAGE) {
    const pm = decodePrivateMessagePacket(np.body);
    if (pm === null) return null;
    return {
      type: np.type,
      messageID: pm.messageID,
      content: pm.content,
      ...(pm.timer === undefined ? {} : { timer: pm.timer }),
      senderPeerID,
    };
  }
  if (
    np.type === NoisePayloadType.DELIVERED ||
    np.type === NoisePayloadType.READ_RECEIPT
  ) {
    return {
      type: np.type,
      messageID: new TextDecoder().decode(np.body),
      content: "",
      senderPeerID,
    };
  }
  if (
    np.type === NoisePayloadType.CONTACT_CARD ||
    np.type === NoisePayloadType.DM_PREKEYS ||
    np.type === NoisePayloadType.GROUP_INVITE ||
    np.type === NoisePayloadType.GROUP_KEY_UPDATE
  ) {
    // Handed back as bytes and validated by the caller, not here: a card is only
    // trustworthy once its peer ID is checked against SHA-256 of its Noise key,
    // and that check lives with the one place that already does it.
    return {
      type: np.type,
      messageID: "",
      content: "",
      body: np.body,
      senderPeerID,
    };
  }
  return null;
}
