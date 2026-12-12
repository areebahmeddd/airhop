// Inner payload of a NOISE_ENCRYPTED direct message, byte-identical to
// bitchat's.
//
// Once the Noise session decrypts the packet, the plaintext is a NoisePayload: a
// single type byte followed by a body. That byte is what distinguishes a private
// message from a receipt on the same encrypted channel. It is not optional:
// bitchat rejects an unknown first byte, so raw text here
// is dropped outright.

import {
  completeDmTimer,
  encodeDmTimer,
  readDmTimerTlv,
  type DmTimer,
} from "./dm-timer";

// bitchat's Noise payload types. 0x04/0x05 are reserved;
// Airhop has no verify (0x10/0x11), vouch (0x12) or radio negotiation
// (0x23 to 0x25: UWB, Wi-Fi bulk offer and accept) payloads.
export const NoisePayloadType = {
  PRIVATE_MESSAGE: 0x01,
  READ_RECEIPT: 0x02,
  DELIVERED: 0x03,
  GROUP_INVITE: 0x06, // creator-signed group state (invite)
  GROUP_KEY_UPDATE: 0x07, // creator-signed group state (key rotation / roster)
  // One live push-to-talk burst packet. The body is a VoiceBurstPacket, the
  // same bytes a public burst carries in a VOICE_FRAME packet, so one wire
  // format serves both scopes and only the envelope differs.
  VOICE_FRAME: 0x08,
  // One live video packet, a VideoBurstPacket: the same bytes a public stream
  // carries in a VIDEO_FRAME packet (LIVE_VIDEO_V1). 0x0A, since 0x09 is the
  // private-file alias below.
  VIDEO_FRAME: 0x0a,
  // A whole file, encrypted inside the session rather than signed in the open.
  // Body is a BitchatFilePacket TLV, the same bytes a public FILE_TRANSFER
  // carries, so one encoder serves both and only the envelope differs.
  //
  // 0x20 is the value already deployed by bitchat-android and required of new
  // senders. bitchat-ios also accepts 0x09 from its own prerelease builds and
  // canonicalizes it on receive; it never emits it, and neither do we. We
  // accept it for the same reason it does: those builds exist in the wild.
  PRIVATE_FILE: 0x20,
  PRIVATE_FILE_LEGACY_ALIAS: 0x09,
  // Capabilities and signing key, proven inside the session instead of
  // asserted in an announce. See peer-state-packet.ts for why that difference
  // is the whole point.
  AUTHENTICATED_PEER_STATE: 0x21,
  // bitchat-ios's nostrRouteExchange: its Nostr key, signed by that key over
  // its Noise and signing keys, so a contact stays reachable over the internet
  // once out of range. Body in nostr-route-exchange.ts. bitchat's value, so
  // wire-identical; bitchat-android drops it as an unknown type.
  NOSTR_ROUTE_EXCHANGE: 0x22,
  // A place, sent once, to one person. Body is a LocationPin (location-pin.ts).
  //
  // 0x50, and the gap below it is deliberate: PROTOCOLS.md section 3 starts
  // Airhop's packet types at 0x50 so bitchat keeps room to allocate forward, and
  // the same applies here. Every Airhop-only payload type sits at 0x50 or above.
  LOCATION_PIN: 0x50,
  // A "come check your messages" alert, its acknowledgment, and its refusal.
  // Bodies in ring-payload.ts. Airhop-only: bitchat drops an unknown
  // NoisePayload type, and the action is never offered toward a peer whose
  // proven capability bits (peer-state-packet.ts) lack it.
  RING: 0x51,
  RING_ACK: 0x52,
  RING_REFUSED: 0x53,
  // This node's Nostr public key, 32 bytes x-only (nostr-key-payload.ts), so
  // an Airhop peer can reach it over the internet once out of radio range.
  // Sent only to a peer whose 0x21 proved Capability.doubleRatchet, so
  // bitchat never receives a type it does not know, and only to a contact or
  // someone a DM has passed with. Inside the session rather than in the
  // public announce, which would hand the inbox to anyone in range.
  NOSTR_KEY: 0x54,
  // One Double Ratchet message, header and ciphertext (double-ratchet.ts),
  // whose plaintext is a DM payload (dm-payload.ts). Inside the session so its
  // AEAD rejects a forgery before any ratchet work, hides the header, and
  // proves the sender to the recipient alone. Sent only to a peer whose 0x21
  // proved Capability.doubleRatchet, or whose own 0x55 seeded this side, so
  // bitchat never receives it.
  RATCHET_MESSAGE: 0x55,
  // Where this phone's LAN transport listens (lan-endpoint-payload.ts), so a
  // peer on the same network can dial it where mDNS is filtered. Sent only to
  // a peer whose 0x21 proved Capability.doubleRatchet.
  LAN_ENDPOINT: 0x56,
  // A signed batch of keys this phone hands one contact for forward-secret
  // internet DMs (core/nostr/dm-prekeys.ts), inside a session or a gift wrap.
  // Sent only to a peer proven to run Airhop, and never broadcast.
  DM_PREKEYS: 0x57,
  // A contact card handed over inside a location-channel DM, so two people who
  // met under pseudonyms can choose to become durable contacts. Body is the
  // binary a QR encodes (core/crypto/contact-exchange) plus a proof
  // (core/nostr/geo-card-proof.ts), so one format serves the camera and the
  // wire. Travels only inside a gift wrap; bitchat drops the unknown type,
  // which is the right outcome for a client with no such contacts.
  CONTACT_CARD: 0x58,
} as const;
export type NoisePayloadTypeValue =
  (typeof NoisePayloadType)[keyof typeof NoisePayloadType];

export interface NoisePayload {
  type: number;
  body: Uint8Array;
}

// PrivateMessagePacket TLV type bytes.
const TLV_MESSAGE_ID = 0x00;
const TLV_CONTENT = 0x01;
// Content with a two-byte big-endian length, for a remote media marker past
// 255 bytes. Sent only over Nostr and only for a marker, as bitchat-ios sends
// it, since older decoders reject the tag; decoded on every path.
const TLV_EXTENDED_CONTENT = 0x02;
const EXTENDED_CONTENT_MAX_BYTES = 16_000;

// How much text one DM can carry, in BYTES of UTF-8 rather than characters.
//
// bitchat's number, not a product decision: its private message packet writes
// one byte of length per field, and both clients refuse
// anything longer. Raising it needs a versioned or negotiated format agreed
// across bitchat-ios and bitchat-android; reinterpreting the existing length
// byte in place corrupts a legitimate 255-byte DM from every deployed client.
//
// Exported so the composer enforces the same budget the wire does: a longer DM
// encodes to null and goes nowhere on any transport.
export const PRIVATE_MESSAGE_MAX_CONTENT_BYTES = 255;

function utf8(s: string): Uint8Array {
  return new TextEncoder().encode(s);
}

// Encode a PrivateMessagePacket: [0x00,len,messageID][0x01,len,content], then
// an Airhop peer's disappearing timer (dm-timer.ts). Returns null when either
// field exceeds its single-byte length; see PRIVATE_MESSAGE_MAX_CONTENT_BYTES.
// `extended` lets content past that go as 0x02 instead, which only the Nostr
// envelope asks for, and only for a remote media marker.
export function encodePrivateMessagePacket(
  messageID: string,
  content: string,
  timer?: DmTimer,
  extended = false,
): Uint8Array | null {
  const id = utf8(messageID);
  const c = utf8(content);
  const limit = extended
    ? EXTENDED_CONTENT_MAX_BYTES
    : PRIVATE_MESSAGE_MAX_CONTENT_BYTES;
  if (id.length > 255 || c.length > limit) return null;
  const long = c.length > PRIVATE_MESSAGE_MAX_CONTENT_BYTES;
  const extra = timer === undefined ? [] : encodeDmTimer(timer);
  const out = new Uint8Array(
    2 + id.length + (long ? 3 : 2) + c.length + extra.length,
  );
  let o = 0;
  out[o++] = TLV_MESSAGE_ID;
  out[o++] = id.length;
  out.set(id, o);
  o += id.length;
  if (long) {
    out[o++] = TLV_EXTENDED_CONTENT;
    out[o++] = c.length >> 8;
    out[o++] = c.length & 0xff;
  } else {
    out[o++] = TLV_CONTENT;
    out[o++] = c.length;
  }
  out.set(c, o);
  out.set(extra, o + c.length);
  return out;
}

export function decodePrivateMessagePacket(
  data: Uint8Array,
): { messageID: string; content: string; timer?: DmTimer } | null {
  let off = 0;
  let messageID: string | null = null;
  let content: string | null = null;
  const timer: Partial<DmTimer> = {};
  const dec = new TextDecoder();
  while (off + 2 <= data.length) {
    const type = data[off];
    let len: number;
    if (type === TLV_EXTENDED_CONTENT) {
      if (off + 3 > data.length) return null;
      len = (data[off + 1] << 8) | data[off + 2];
      if (len > EXTENDED_CONTENT_MAX_BYTES) return null;
      off += 3;
    } else {
      len = data[off + 1];
      off += 2;
    }
    if (off + len > data.length) return null;
    const value = data.slice(off, off + len);
    off += len;
    // A second ID or body is refused rather than letting the last one win, as
    // bitchat-ios refuses it.
    if (type === TLV_MESSAGE_ID) {
      if (messageID !== null) return null;
      messageID = dec.decode(value);
    } else if (type === TLV_CONTENT || type === TLV_EXTENDED_CONTENT) {
      if (content !== null) return null;
      content = dec.decode(value);
    } else if (!readDmTimerTlv(type, value, timer)) return null;
  }
  if (messageID === null || content === null) return null;
  const complete = completeDmTimer(timer);
  if (complete === null) return null;
  return complete === undefined
    ? { messageID, content }
    : { messageID, content, timer: complete };
}

function typedPayload(type: number, body: Uint8Array): Uint8Array {
  const out = new Uint8Array(1 + body.length);
  out[0] = type;
  out.set(body, 1);
  return out;
}

// Generic NoisePayload: [type] ++ body. Used for payloads whose body is already
// a self-describing blob (e.g. a group-state TLV under GROUP_INVITE).
export function encodeNoisePayload(type: number, body: Uint8Array): Uint8Array {
  return typedPayload(type, body);
}

// The plaintext for a NOISE_ENCRYPTED private message: [0x01] ++ PMP TLV.
export function encodeNoisePrivateMessage(
  messageID: string,
  content: string,
  timer?: DmTimer,
  extended = false,
): Uint8Array | null {
  const pmp = encodePrivateMessagePacket(messageID, content, timer, extended);
  if (pmp === null) return null;
  return typedPayload(NoisePayloadType.PRIVATE_MESSAGE, pmp);
}

// The plaintext for a NOISE_ENCRYPTED receipt: [type] ++ utf8(messageID).
// bitchat encodes the ack body as the raw message-ID string (no TLV).
export function encodeNoiseReceipt(
  type:
    typeof NoisePayloadType.DELIVERED | typeof NoisePayloadType.READ_RECEIPT,
  messageID: string,
): Uint8Array {
  return typedPayload(type, utf8(messageID));
}

// Split a decrypted NOISE_ENCRYPTED plaintext into its type byte and body.
export function decodeNoisePayload(data: Uint8Array): NoisePayload | null {
  if (data.length === 0) return null;
  return { type: data[0], body: data.slice(1) };
}
