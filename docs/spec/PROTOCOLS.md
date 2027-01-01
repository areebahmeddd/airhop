# Airhop: Protocol Reference

The wire contract: every identifier, byte layout, packet type, TTL, cap and timing that another implementation must match to talk to Airhop. Read it before touching `src/core/mesh/wire/`, a native radio module or anything that encodes or decodes a packet. This document wins over memory, and any disagreement between it and `src/core/` is a bug to report.

How the pieces fit together, and why, is in [ARCHITECTURE.md](ARCHITECTURE.md).

**Compatibility scope.** Airhop is wire-compatible with bitchat: the header layout, the framing and the packet types.

## Contents

1. [BLE Identifiers](#1-ble-identifiers)
2. [Packet Frame Layout](#2-packet-frame-layout)
3. [Packet Type Registry](#3-packet-type-registry)
4. [Routing Constants](#4-routing-constants)
5. [Gossip Sync Constants](#5-gossip-sync-constants)
6. [Store-and-Forward (Courier) Constants](#6-store-and-forward-courier-constants)
7. [Cryptographic Constants](#7-cryptographic-constants)
8. [Identity and Nostr Constants](#8-identity-and-nostr-constants)
9. [bitchat Wire Compatibility Table](#9-bitchat-wire-compatibility-table)
10. [Relay Nodes](#10-relay-nodes)
11. [Device Transfer](#11-device-transfer)

## 1. BLE Identifiers

| Identifier                | Value                                  | Notes                                                                       |
| ------------------------- | -------------------------------------- | --------------------------------------------------------------------------- |
| **Service UUID**          | `F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C` | Same as bitchat mainnet. Do not change                                      |
| **Characteristic UUID**   | `A1B2C3D4-E5F6-4A5B-8C9D-0E1F2A3B4C5D` | Read, write, write without response, notify                                 |
| **Peer ID in the advert** | Android only, in scan-response data    | iOS advertises the service UUID alone, see below                            |
| **Protocol version**      | `2` emitted, `1` and `2` decoded       | `u8` at byte `[0]` of every packet, see [section 2](#2-packet-frame-layout) |

A scanner reads the peer ID out of the advertisement, when there is one, so it can identify and de-duplicate a device before opening a link:

- **Android** puts the first 8 bytes of the peer ID in scan-response service data under the service UUID, and advertises no local name.
- **iOS** advertises the service UUID and nothing else. CoreBluetooth has no API for service data, and a local name would be a stable identifier in the clear.

Neither platform advertises a `bitchat-` name prefix. A scanner that finds no peer ID still connects and learns the peer from its first `ANNOUNCE`, which is what happens on every link with an iPhone at either end.

### 1.1 Wi-Fi Aware Identifiers

The same-platform fast path is a second radio carrying the same packet frames. Its identifiers are protocol constants in the same sense the BLE UUIDs are: NAN derives the on-air service ID by hashing the service name, so one different character means two devices never match.

| Identifier       | Value                    | Notes                                                                                                                                                                          |
| ---------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Service name** | `_airhop-mesh-v1._tcp`   | Airhop only. bitchat publishes `bitchat` and never matches                                                                                                                     |
| **Frame**        | `[u32 BE length][bytes]` | Length excludes the prefix. A zero-length frame is a heartbeat                                                                                                                 |
| **Max frame**    | `65544`-byte body        | Readers refuse a longer body; senders cap it at `65540`                                                                                                                        |
| **Link hello**   | First frame, both sides  | iOS: 8 random bytes, the dial tiebreak. Android: `"AHWA"`, `0x01`, then the 8-byte instance ID, binding the socket to a peer                                                   |
| **Instance ID**  | 8 random bytes, Android  | Per process, after the tiebreak token in `serviceSpecificInfo`. Names a device across the new `PeerHandle` a session restart hands out, so a linked peer is never dialed twice |

The DNS-SD wrapper is Apple's requirement rather than the Alliance's: iOS accepts only `_name._tcp` or `_name._udp`, with a name component of at most 15 characters from `[A-Za-z0-9-]`. The string appears in three places that must agree: `SERVICE_NAME` in `AirhopWiFiModule.kt`, `WiFiConst.serviceName` in `AirhopWiFiModule.swift`, and the `WiFiAwareServices` key in `ios/Airhop/Info.plist`.

On iOS both devices publish and subscribe, so both discover each other and both dial. Each end keeps the connection whose initiator holds the lower hello token and drops the other before reporting a link. Android breaks the same tie before connecting, using a token in the publish config's `serviceSpecificInfo`, and its hello only attributes an accepted socket. The two platforms cannot form a link with each other in any case, so the asymmetry costs nothing.

### 1.2 LAN Identifiers

The third radio is the network itself: mDNS discovery plus a TCP link, carrying the same packet frames as Bluetooth and Wi-Fi Aware. It is the one path that joins an iPhone to an Android without the internet.

| Identifier        | Value                    | Notes                                                                    |
| ----------------- | ------------------------ | ------------------------------------------------------------------------ |
| **Service type**  | `_airhop-lan-v1._tcp`    | Airhop only. Distinct from the Wi-Fi Aware name so the two never cross   |
| **Instance name** | Random per session       | Never the peer ID or nickname; a durable name would link across networks |
| **Frame**         | `[u32 BE length][bytes]` | Same framing and caps as Wi-Fi Aware                                     |
| **Link cap**      | `8`                      | `MAX_LAN_LINKS`, sized against bitchat's 6 central Bluetooth links       |

A peer already in a session can also be dialed at the private address and port it hands over inside it (Noise payload `0x56`), for a network that filters mDNS:

- **Who is sent one.** Only a peer whose session proved it runs Airhop is sent an endpoint, and one from any other is ignored.
- **Who dials, and where.** The lower peer ID dials, and only a private address on one of its own subnets, at a port from 1024 up.
- **When.** The first dial comes 20 to 35 s after the endpoint arrives, so where mDNS gets through, its link lands first. After that, once every 30 s per peer.
- **Caps.** Dials stay within the dialer's link cap. The phone dialed takes what arrives, up to native's inbound bound of 16.
- **Giving up.** An endpoint is dropped after three dials that come to nothing, until the peer sends it again.
- **Keeping the link.** A dialed link is kept only once the announce on it names that peer.
- **mDNS replaces it.** An mDNS link that lands later replaces it: the dialer closes its own.
- **Android network binding.** On Android the dial is bound to the Wi-Fi or Ethernet network that holds the address, so a network with no internet cannot push it onto mobile data.

mDNS returns every device on the network, so the cap and the choice of whom to dial are policy in TypeScript, not native. Every device sorts the discovered instance names into one ring and links to the four either side of itself. It dials only the pairs that sort after its own name, so no two devices dial each other. The service type appears in `AirhopLANModule.kt`, `AirhopLANModule.swift` and `NSBonjourServices` in `ios/Airhop/Info.plist`, and all three must agree.

## 2. Packet Frame Layout

Every packet on every radio uses this binary format (bitchat v2):

```text
Fixed header (v2 = 16 bytes):
Offset  Size  Type     Field
------  ----  -------  ----------------------------------------
[0]        1   u8       version = 2
[1]        1   u8       type (see section 3 for packet types)
[2]        1   u8       ttl (decremented each hop; set to 0 for signing)
[3 to 10]  8   u64-BE   timestamp (Unix MILLISECONDS, not seconds)
[11]       1   u8       flags
                          bit 0 (0x01): hasRecipient: recipientID field present
                          bit 1 (0x02): hasSignature: 64-byte Ed25519 signature appended
                          bit 2 (0x04): isCompressed: raw-DEFLATE payload, preceded by originalSize
                          bit 3 (0x08): hasRoute: source-route hop list present
                          bit 4 (0x10): isRSR: solicited sync response
[12 to 15] 4   u32-BE   payloadLength (originalSize field + payload; excludes the route)

Variable sections (in this exact order after the header):
  senderID     (8 bytes, always present)
  recipientID  (8 bytes, only when hasRecipient = 1)
  route        (when hasRoute = 1: [count: u8][hop1: 8 bytes]...[hopN: 8 bytes])
  originalSize (u32-BE, only when isCompressed = 1)
  payload      (payloadLength bytes, less the originalSize field)
  signature    (64 bytes Ed25519, only when hasSignature = 1)
```

The TTL an originator stamps depends on the packet class and this phone's neighbor count ([section 4](#4-routing-constants)). An `ANNOUNCE` always starts at 7.

**v1 frames are decoded too.** A v1 header is 14 bytes, with a `u16` `payloadLength` and a `u16` `originalSize`, and has no route. bitchat emits its core broadcasts as v1. Airhop decodes both and always emits v2, which bitchat decodes for every type.

**Broadcast packets** omit the recipientID field (hasRecipient = 0), and decoders set recipientID to all zeros. An all-`0xFF` recipient with hasRecipient set is also a broadcast.

**Signature coverage** (`toBinaryDataForSigning()`): encode the full packet with `ttl=0`, `isRSR=false`, `hasSignature=0` (no signature field), **padded** by the signing rule ([section 2.1](#21-padding-two-different-rules)), then Ed25519-sign the resulting bytes. Relays can then decrement TTL and tag solicited responses without invalidating the original signature. bitchat signs the same preimage, and also accepts a signature over the wire-rule padding, which Airhop does not.

### 2.1 Padding: two different rules

Padding is used in two places, each under its own rule.

|                      | Padded?                                                                 | Why                                                                                                                                                                                                        |
| -------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Signing preimage** | Every type, always                                                      | bitchat's `toBinaryDataForSigning()` encodes with padding on, so pad bytes are inside the signed material of every signed packet. Any deviation means no other implementation can verify anything we send. |
| **Outbound frame**   | `NOISE_ENCRYPTED`, `NOISE_HANDSHAKE`, and the Airhop-only `CHANNEL_ENC` | Only where ciphertext length reveals plaintext length. The set bitchat pads, extended to the Airhop private channel type bitchat never interprets.                                                         |

Both are PKCS#7, and they pad to different block sizes:

- **On the wire** (`optimalBlockSize`), a frame grows to the next multiple of 256 bytes up to 2048, so a frame of up to 2048 bytes takes 0 to 255 pad bytes and none goes out at its true length. A larger frame is sent as it is. The same rule applies on every radio.
- **For signing** (`signingBlockSize`), the unsigned encoding pads to the smallest of 256, 512, 1024 or 2048 bytes that fits it plus 16. An encoding over 2032 bytes fits no block, and one needing more than 255 pad bytes (241 to 256, 497 to 768, 1009 to 1792) is signed unpadded.

Do not pad every frame. It buys nothing for a type whose size is already public and costs airtime on a radio of about 18 KiB/s: a 41-byte `PING` becomes 256 bytes, and the largest live voice packet (298 bytes) becomes exactly 512, the whole fragment frame budget.

Decoders accept both forms (decode as-is, then retry after stripping PKCS#7), and the pad length sits in the last byte whichever rule wrote it, so a frame padded by either rule, or not at all, stays readable.

### 2.2 Compression

**Re-encoding must preserve the payload as received.** Because the signature covers a re-encoding of the packet, verifying re-encodes and therefore re-compresses. DEFLATE output is not canonical: two encoders, such as Apple's `compression_encode_buffer` and pako, inflate each other's streams but need not emit identical bytes for identical input, and the "only if smaller" check can make them disagree on whether to compress at all. A re-encode that compresses again would produce a different signing preimage and reject a valid packet.

Airhop's decoder keeps the payload exactly as it arrived (compressed bytes and the `isCompressed` decision) and its encoder reuses that form instead of re-compressing. Two places depend on it:

- **Verification**, so a packet signed by any implementation verifies here.
- **Relaying**, because a relay re-encodes. Re-compressing would replace the originator's bytes with the relay's own and invalidate the signature for every node downstream.

Locally originated packets have no received form and are compressed normally. The reuse is keyed to the decoded payload, so replacing the payload discards the received form and falls back to compressing, keeping tampering detectable.

Airhop's outbound DEFLATE is byte-identical to reference zlib (`pako` with `legacyHash: false`, locked by test vectors and verified against zlib 1.3.1). It **differs from Apple's encoder**: two of the five compressed vectors recorded from bitchat are not what `pako` emits. bitchat's published wire vectors are vendored unchanged and replayed in Airhop's tests.

**Decompression is bounded by the declared size while it runs.** `originalSize` is a sender-supplied field, so a packet can declare 100 bytes and carry a stream that expands to a gigabyte. The decoder caps output at the declared size and refuses the packet at the first byte over, inflating into a buffer of exactly `originalSize`. A valid stream inflates to exactly `originalSize`, so nothing legitimate is affected. The declared size is itself capped per type ([section 4](#4-routing-constants)), and so is the expansion: 32:1 for `FILE_TRANSFER` and `NOISE_ENCRYPTED` and 1032:1 for the rest. A text file can genuinely compress past 32:1, so the encoder leaves a payload uncompressed rather than exceed its type's ratio.

### 2.3 Packet ID and source routes

**Packet ID.** `PacketID = SHA-256(type[1] | senderID[8] | timestamp_u64_BE[8] | payload)[0:16]`. There is no nonce field. Gossip sync exchanges it ([section 5](#5-gossip-sync-constants)), so every client computes it the same way.

**Deduplication key.** The seen sets key on more than the packet ID. They add the header version, the recipient, the source route, the signature and, for a signed packet, the payload in the form it travels, since that is what the signature covers. A duplicate is judged before anything is authenticated, so if an altered copy counted as the packet it copies, the genuine one would be dropped instead of relayed. TTL and `IS_RSR` stay out, since relays change them. The key is never on the wire, so each implementation is free to hash the fields its own way.

**Source route field** (when `hasRoute=1`): `count` (1 byte) followed by `count × 8` bytes of intermediate hop peer IDs. The sender and final recipient are in the header, not in the route list.

Airhop **follows** routes and never **originates** them, and never emits the `directNeighbors` TLV (`0x04`) that route planning depends on. Following is nearly free and keeps Airhop from being a node other implementations must route around: a relay named in the list unicasts to the next name, falling back to flooding when that hop is unreachable. Originating would mean publishing this node's adjacency in cleartext to every nearby radio. Flooding is the documented fallback for a route that cannot be built.

## 3. Packet Type Registry

Every type below `0x50` matches bitchat's `MessageType` enum. bitchat allocates forward, with `0x2A` and `0x2B` reserved upstream for courier spray-ack and `0x2C` for a rotating-ID announce it parses and ignores. `0x2D` is live video under bitchat's LIVE_VIDEO_V1 spec, and `0x2E` a crew beacon that Airhop relays unread. Airhop extensions start at `0x50`, clear of all of them.

A bitchat node never interprets a type it does not know, but it relays it, so an extension still crosses a mesh of bitchat phones. Each bitchat release is checked to keep the gap between the two allocations above 16.

| Name                 | Hex    | Direction         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| -------------------- | ------ | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ANNOUNCE`           | `0x01` | Broadcast         | Signed presence heartbeat. TLV payload and receive rules below the table                                                                                                                                                                                                                                                                                                                                                                                                        |
| `CHANNEL_MSG`        | `0x02` | Broadcast         | Public message in `#bluetooth`, the one public mesh room. Plaintext and signed. Payload is the message text as bare UTF-8. Every other public channel uses `0x51`. See [section 3.7](#37-public-channel-messages)                                                                                                                                                                                                                                                               |
| `LEAVE`              | `0x03` | Broadcast         | Departure notice. Signature mandatory, checked against the signing key held for the sender before the relay decision. A verified one retires the sender's sessions. See [section 3.6](#36-some-types-are-verified-before-they-are-relayed)                                                                                                                                                                                                                                      |
| `COURIER_ENV`        | `0x04` | Directed          | Store-and-forward sealed envelope, Noise X encrypted, TLV. See [section 6](#6-store-and-forward-courier-constants)                                                                                                                                                                                                                                                                                                                                                              |
| `NOISE_HANDSHAKE`    | `0x10` | Unicast           | Noise XX handshake message (initiator msg1, responder msg2, initiator msg3). Unsigned; recipientID set                                                                                                                                                                                                                                                                                                                                                                          |
| `NOISE_ENCRYPTED`    | `0x11` | Unicast           | Post-handshake encrypted payload, typed by its first byte ([section 3.3](#33-noise-inner-payload-types)). Unsigned; recipientID set. See below the table                                                                                                                                                                                                                                                                                                                        |
| `FRAGMENT`           | `0x20` | Broadcast/Unicast | One piece of a packet too large for a Bluetooth frame. Stream ID, index, total and inner type in the payload header. See [section 3.4](#34-fragmentation-the-budget-is-the-frame)                                                                                                                                                                                                                                                                                               |
| `REQUEST_SYNC`       | `0x21` | Unicast           | GCS filter gossip request. TTL 0, link-local, never relayed, signed. Names the types it wants in a `SyncTypeFlags` bitfield. See [section 5](#5-gossip-sync-constants)                                                                                                                                                                                                                                                                                                          |
| `FILE_TRANSFER`      | `0x22` | Broadcast/Unicast | One whole file as a `BitchatFilePacket` TLV ([section 3.2](#32-file-packet-payload)). Signature mandatory, verified before relay. A directed file is rendered only by its addressee; a broadcast one only in a joined room that permits media                                                                                                                                                                                                                                   |
| `BOARD_POST`         | `0x23` | Broadcast         | Signed bulletin-board post or tombstone (TLV). Persists until its author-chosen expiry (at most 7 days) and gossip-syncs. Checked before relay                                                                                                                                                                                                                                                                                                                                  |
| `PREKEY_BUNDLE`      | `0x24` | Broadcast         | Signed batch of one-time Curve25519 prekeys (TLV). Flooded to each new link, not carried by sync ([section 5.2](#52-sync-type-bits)); a courier envelope is sealed to one, so whoever signed the bundle reads the mail. Kept only when it verifies against a key its owner proved or a verified contact's, never one from an announce. Until such a key is known it is relayed as usual and held, the latest per owner, 64 owners at most ([section 3.3](#identity-proof-0x21)) |
| `GROUP_MESSAGE`      | `0x25` | Broadcast         | Private-group message: cleartext groupID and epoch framing a ChaCha20-Poly1305 body with an Ed25519-signed inner payload. Roster and key travel over Noise (`0x06`/`0x07`)                                                                                                                                                                                                                                                                                                      |
| `PING`               | `0x26` | Unicast           | Directed mesh echo request: 8-byte nonce and origin TTL. Unsigned; the reply's echoed nonce binds it to the probe                                                                                                                                                                                                                                                                                                                                                               |
| `PONG`               | `0x27` | Unicast           | Directed mesh echo reply: echoed nonce and origin TTL. Hops = originTTL − receivedTTL + 1                                                                                                                                                                                                                                                                                                                                                                                       |
| `NOSTR_CARRIER`      | `0x28` | Broadcast/Unicast | A signed Nostr event ferried between the mesh and a gateway or bridge. See [section 3.9](#39-gateway-carrier)                                                                                                                                                                                                                                                                                                                                                                   |
| `VOICE_FRAME`        | `0x29` | Broadcast         | One live push-to-talk packet, signed like a public message ([section 3.1](#31-voice-burst-payload)). A DM burst rides `NoisePayloadType.VOICE_FRAME` (`0x08`) instead. Broadcast only, and no more than 30 s old, both checked with the signature before relay                                                                                                                                                                                                                  |
| `VIDEO_FRAME`        | `0x2D` | Broadcast/Unicast | One live video packet, signed like a voice frame ([section 3.10](#310-live-video)). bitchat's LIVE_VIDEO_V1 format, byte for byte. Never gossip-synced                                                                                                                                                                                                                                                                                                                          |
| `CHANNEL_ENC`        | `0x50` | Broadcast         | Airhop private channel: XChaCha20-Poly1305 sealed message (Airhop extension)                                                                                                                                                                                                                                                                                                                                                                                                    |
| `CHANNEL_MSG_AIRHOP` | `0x51` | Broadcast         | Public message in a location channel. Payload `[chLen u8][channel][idLen u8][msgId][cellLen u8][cell][text]`, see [section 3.7](#37-public-channel-messages) (Airhop extension)                                                                                                                                                                                                                                                                                                 |

**`ANNOUNCE` payload.** TLVs with 1-byte lengths: `0x01` nickname (UTF-8, 32 bytes on send, see [section 3.5](#35-nicknames-are-canonicalized-not-just-carried)), `0x02` Noise public key (32 bytes), `0x03` Ed25519 signing public key (32 bytes), `0x04` direct neighbors (skipped on decode, never written, see [section 2.3](#23-packet-id-and-source-routes)), `0x05` [capability bits](#capability-bits), `0x06` bridge rendezvous geohash, and from relay firmware only `0xB0` firmware version and `0xB1` relay role, read and never written ([section 10.1](#101-two-kinds-of-relay)). A Nostr key never rides an announce. It goes inside the session as `0x54` ([section 3.3](#33-noise-inner-payload-types)). On receive the signature is mandatory, `senderID` must equal `SHA-256(noisePubKey)[0:16]`, and the timestamp must lie inside the ingress window ([section 5.1](#51-solicited-responses-and-the-freshness-window)). An older announce arriving after a newer one counts as presence, but the newer one's name and capabilities stand.

**`NOISE_ENCRYPTED` payload.** DM text, receipts, Double Ratchet messages, group states, live voice and video, private media, peer state, Nostr keys, pins, rings, LAN endpoints and DM prekey batches. The packet is unsigned. The session's AEAD proves the sender to the recipient alone, so a DM over the mesh is deniable. Courier mail and internet DMs are not, since a courier deposit and a gift wrap's seal are signed. A DM prekey batch (`0x57`) is signed and names its recipient, so it can show that two phones exchanged keys and when, never what they said.

**Reserved for relay firmware.** `0xA0` to `0xA3` are the node-to-node update protocol of Airlink (Airhop's relay firmware): MANIFEST, REQUEST, CHUNK and STATUS, sent at TTL 0 from one node to the next and never to a phone. A phone never relays one, whatever TTL it claims. The ANNOUNCE TLVs `0xB0` and `0xB1` are relay firmware's as well ([section 10.1](#101-two-kinds-of-relay)). Airhop never allocates any of them: a conformance test reads every value of Airhop's packet type enum and fails if one lands in that range.

### 3.1 Voice burst payload

One packet of a live push-to-talk burst. The same bytes are the payload of a `VOICE_FRAME` (`0x29`) broadcast and of a `NoisePayloadType.VOICE_FRAME` (`0x08`) DM, so one format serves both scopes and only the envelope differs.

```text
[burstID: 8][seq: u16 BE][flags: u8][groupID: 16, only with flag 0x80][payload...]
```

| flags  | Meaning  | Payload                                                |
| ------ | -------- | ------------------------------------------------------ |
| `0x01` | START    | `[codec: u8]` (`0x01` = AAC-LC, 16 kHz, mono, 16 kbps) |
| `0x00` | DATA     | repeated `[len: u16 BE][raw AAC frame]`                |
| `0x02` | END      | `[totalDataPackets: u16 BE][durationMs: u32 BE]`       |
| `0x04` | CANCELED | empty; receivers discard the burst                     |

`seq` 0 is reserved for START. DATA packets start at 1. Frames carry no ADTS header: the codec byte describes them, and the receiver rebuilds the `AudioSpecificConfig` from it. Airhop refuses any codec other than `0x01`. START, END and CANCELED bodies must be exactly the lengths above, and one AAC frame is at most 8,184 bytes (the 13-bit ADTS frame length less its 7-byte header).

**Group bursts.** Bit `0x80` on the flags byte marks a burst for a private group: the 16-byte group ID follows the flags byte, and the low 7 bits still name the kind. A group burst is never broadcast. It goes to each member in range with a session, one copy per member inside Noise `0x08`, and plays in that group's thread only when its sender is on the roster. The 210-byte budget covers the 16 extra header bytes.

- **A burst can begin at a DATA packet.** START is sent once, so a lost packet at the head of a burst, or walking into range mid-sentence, would otherwise mean silence. The assembly opens with the default codec in that case.
- **DATA decodes strictly.** A packet with an empty frame, a byte left over after its last frame, or more than 8 frames is refused whole.
- **END waits for its stragglers.** Each relay hop jitters every packet on its own, so the last DATA and the END, sent together, can arrive swapped. A burst finishes once DATA 1 through `totalDataPackets` have all played or wait in the jitter buffer with no hole, or 500 ms after END, whichever comes first.
- **A closed burst stays closed.** The last 32 bursts ended by END, retracted by CANCELED or cut off at an inbound cap are remembered, so a straggler after them opens nothing: not a clipped tail with the floor held for 3 s, and never the audio a CANCELED took back. bitchat opens a new assembly for such a straggler.
- **Payloads are at most 210 bytes** (`PTT_MAX_BURST_BYTES`), so a voice packet never enters the fragment scheduler, which caps concurrent transfers and would starve file sends while somebody talks.
- **Voice frames are never padded and never gossiped.** Padding would push them into fragmentation, and gossip would only replay stale audio.
- **Only the past is bounded.** A frame over 30 s old (`PTT_FRAME_MAX_AGE_MS`) is refused. One dated ahead is left to the 2-minute guard every packet, reassembled ones included, already passes (`PACKET_MAX_SKEW_MS`). A talker whose clock runs fast is heard and relayed rather than cut off at every Airhop hop. Live video frames follow the same rule.
- **Relayed on the stream policy**: 8 to 25 ms jitter, TTL clamped to 5 at a degree of 6 or more and 7 otherwise, so multi-hop audio stays inside the receiver's 350 ms jitter buffer.
- **Sent and relayed once per neighbor, on its fastest link**, as live video is, rather than once per transport, and with the 1.5 s live write deadline ([section 4](#4-routing-constants)).

### 3.2 File packet payload

One whole file per packet, as a TLV blob. There is no app-level chunking: the fragment layer splits the packet for the radio and reassembles it on the far side.

| Tag    | Field      | Length | Notes                                |
| ------ | ---------- | ------ | ------------------------------------ |
| `0x01` | fileName   | u16    |                                      |
| `0x02` | fileSize   | u16    | value is u32                         |
| `0x03` | mimeType   | u16    |                                      |
| `0x04` | content    | u32    | last; u16 also accepted              |
| `0x05` | channel    | u16    | Airhop: routes a room attachment     |
| `0x06` | durationMs | u16    | Airhop: voice length, value is u32   |
| `0x07` | caption    | u16    | Airhop: media caption, 512 bytes max |

Tags `0x05` to `0x07` are Airhop additions. bitchat skips unknown tags by reading their u16 length, so a bitchat client reads the file and ignores the extras.

**Size caps are per type on send, one number on receive.** Airhop checks the send budgets before the first fragment goes out. Neither Airhop nor bitchat applies them on receive: both accept up to 1 MiB of any type. A photo is also resized to 256 KiB (`MAX_SENT_IMAGE_BYTES`), half its 512 KiB cap, before it is sent, for half the airtime.

| Type          | Send cap |
| ------------- | -------- |
| Photo         | 512 KiB  |
| Voice note    | 512 KiB  |
| Anything else | 1 MiB    |

A video is shrunk before it is sent, to the size its recipient can take: 100 KiB (`MAX_BITCHAT_VIDEO_BYTES`, bitchat's clip budget) for the Bluetooth room and for a DM to anyone not known to run Airhop, and the 1 MiB ceiling for a DM to another Airhop phone. Nothing on the wire changes.

- **Format.** An ordinary H.264 + AAC `video/mp4` named `clip_<uuid>.mp4` (a video note keeps `note_<uuid>.mp4`), never `video_<16 hex>.mp4`, which names a finished live stream ([section 3.10](#310-live-video)).
- **Plan.** At most 60 s is kept: the first minute, unless the sender trims another part. Sound is kept, at 12 kbps, only when the whole budget reaches 30 kbps. Size and frame rate step down with the bitrate. For another Airhop phone the picture may use a 480-pixel long edge and tops out at 350 kbps rather than bitchat's 600.
- **When.** A picked or recorded video is always re-encoded, which strips its location as the photo resize does. A video note or a forward is re-encoded only when it does not fit or, for a recipient not known to run Airhop, is not an MP4.

> [!IMPORTANT]
> **The 1 MiB ceiling cannot be raised unilaterally.** bitchat refuses any packet whose declared expanded size passes its framed file ceiling (its 1 MiB file payload limit plus the TLV and binary envelopes, about 1.13 MiB), and it refuses by returning nil with nothing logged. Raising `MAX_FILE_BYTES` past that would leave sending, delivery between Airhop phones and the local UI all working while every attachment to a bitchat phone silently stopped arriving.
>
> Each packet type is capped at what its encoders can produce, before anything is inflated ([section 4](#4-routing-constants)). The file ceiling (`MAX_FRAMED_FILE_BYTES`) uses bitchat's formula verbatim, because a file is the only payload that approaches it.

**MIME is resolved, never passed through.** A picker often returns nothing, and an empty or unrecognized type is dropped on arrival by bitchat, which looks identical to a successful send from the sender's side. The type is taken from the declared value when the allow-list admits it, else inferred from the file extension, else `application/octet-stream`, which is always accepted and renders as a document.

On receive, the declared type is checked against the file's magic bytes, so a file cannot lie about what it is. Video is held to MP4 and QuickTime, recognized by an ISO BMFF box name at bytes 4 to 7.

The received file is stored under a name reduced to the letters, marks and digits of any script plus `._-`, and to 128 UTF-8 bytes, with an extension taken from the checked type rather than the sender's name (an octet-stream keeps the sender's).

### 3.3 Noise inner payload types

The plaintext inside a `NOISE_ENCRYPTED` packet is `[type: u8][body]`. Values below `0x50` match bitchat's `NoisePayloadType`.

| Type   | Name                     | Body                                                                                                                           |
| ------ | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `0x01` | PRIVATE_MESSAGE          | `PrivateMessagePacket` TLV (messageID, content)                                                                                |
| `0x02` | READ_RECEIPT             | UTF-8 messageID                                                                                                                |
| `0x03` | DELIVERED                | UTF-8 messageID                                                                                                                |
| `0x06` | GROUP_INVITE             | Admin-signed group state ([private groups](#private-groups-0x06-0x07-0x25))                                                    |
| `0x07` | GROUP_KEY_UPDATE         | Admin-signed group state (rotation or roster), or a `BCKS1` key-sync request told apart by its magic                           |
| `0x08` | VOICE_FRAME              | `VoiceBurstPacket` ([section 3.1](#31-voice-burst-payload))                                                                    |
| `0x0A` | VIDEO_FRAME              | `VideoBurstPacket` ([section 3.10](#310-live-video)), a live stream sent to one person                                         |
| `0x20` | PRIVATE_FILE             | `BitchatFilePacket` TLV ([section 3.2](#32-file-packet-payload)), encrypted before fragmenting                                 |
| `0x21` | AUTHENTICATED_PEER_STATE | `[version=0x01][TLV…]`: `0x01` capabilities, `0x02` Ed25519 key                                                                |
| `0x22` | NOSTR_ROUTE_EXCHANGE     | bitchat's `nostrRouteExchange`: a signed Nostr key binding for a peer that is not Airhop ([below](#nostr-route-exchange-0x22)) |
| `0x23` | _(bitchat, never sent)_  | `uwbHandshake`: a UWB ranging token, sent to a peer advertising bit 11. Airhop runs no UWB and drops it                        |
| `0x24` | _(bitchat, never sent)_  | `wifiBulkOffer`: a peer-to-peer Wi-Fi offer for private media, sent to a peer advertising bit 1 ([below](#capability-bits))    |
| `0x25` | _(bitchat, never sent)_  | `wifiBulkAccept`: the answer to `0x24`                                                                                         |
| `0x50` | LOCATION_PIN             | One place, sent once, to one person. 19-byte fixed layout ([section 3.8](#38-location-pin))                                    |
| `0x51` | RING                     | `[sentAt: u64 BE ms]` then UTF-8 ringID, 1 to 64 bytes. A "check your messages" alert                                          |
| `0x52` | RING_ACK                 | UTF-8 ringID, sent only when a person answers the ring                                                                         |
| `0x53` | RING_REFUSED             | `[reason: u8]` then UTF-8 ringID. Sent when the receiver's phone chose to stay quiet                                           |
| `0x54` | NOSTR_KEY                | The sender's Nostr public key, 32 bytes x-only secp256k1, nothing else                                                         |
| `0x55` | RATCHET_MESSAGE          | One Double Ratchet message: 40-byte header, then ciphertext and tag. Airhop peers only                                         |
| `0x56` | LAN_ENDPOINT             | `[port u16 BE, 1024 up][count u8][IPv4 x count]`, 1 to 4 private addresses. Airhop peers only                                  |
| `0x57` | DM_PREKEYS               | A signed batch of internet DM prekeys for one contact ([section 7.2](#72-forward-secret-internet-dms-between-airhop-phones))   |
| `0x58` | CONTACT_CARD             | Contact card binary, the QR card's body without its signature, then a 64-byte proof. Location-channel DMs only                 |

**A private message's disappearing timer** travels between Airhop phones as two TLVs appended to its `PrivateMessagePacket` (`0x01` above, and so the Nostr and courier forms too) and, in a ratchet message (`0x55`), in a TLV block `[extLen u8][TLVs]` between the message ID and the text:

| TLV    | Value                                                                                         |
| ------ | --------------------------------------------------------------------------------------------- |
| `0x50` | `u32` BE seconds the message disappears after: 0, 86,400, 604,800 or 2,592,000 (others below) |
| `0x51` | `u64` BE ms: this message sets the chat's timer instead of carrying words, as of this time    |
| `0x52` | `u64` BE ms the message was sent. Ratchet messages only, and required there (below)           |

- **Airhop phones, mesh chats.** Sent only to a peer whose `0x21` proved bit 26, since bitchat refuses a TLV it does not know, and only for a mesh chat (a location chat keeps the default).
- **Each copy counts from its own start.** The sender's copy counts from sending, the recipient's from when it was first read.
- **A ratchet message's time is `0x52`.** The packet around a ratchet message is unsigned, so the time a message shows comes from `0x52`, under the ratchet. One dated more than the freshness window (2 minutes) from its packet's time is dropped without a receipt and sent again by the outbox, so a relay that held it back cannot restamp it as new.
- **The later change wins.** A change (`0x51`) wins when it is later, ties to the higher peer ID, and is acknowledged like any DM. One dated more than a year ahead of the recipient's clock is taken as dated a year ahead. A later change has to be dated after it, and the cap keeps that date a number both phones can read.
- **Two defaults converge.** A chat starts on the timer its first message carried, and until someone sets one, a message carrying the higher peer ID's `0x50` replaces it, so two phones that started on different defaults agree.
- **A change is resent until acknowledged.** A newer change replaces a queued one. A change queued for a peer this phone can no longer tell runs Airhop waits rather than going without its TLVs. Until the peer acknowledges our latest change, it is sent again whenever they come back in reach or prove they run Airhop, unless a copy is already on its way. So a change whose message expired unsent still arrives, and one they already hold has no effect there.
- **Only a real change leaves a row**, one that changes how long messages last.
- **An unknown duration rounds down.** Any other `0x50` value (a later version's choice) is read as the longest of the four not above it, or as a day when it is shorter than a day, so no message is refused for its timer and none disappears within the minute.

**Airhop's own Noise payloads start at `0x50`.** bitchat holds `0x01` to `0x03`, `0x06` to `0x09`, `0x10` to `0x12` and `0x20` to `0x25`, plus `0x0A` for live video, and allocates forward, so the reasoning that puts Airhop's packet types at `0x50` applies here.

Only `0x01`, `0x02`, `0x03`, `0x06`, `0x07`, `0x57` and `0x58` travel over Nostr, inside bitchat's `bitchat1:` envelope ([section 7.1](#71-the-nostr-dm-construction-is-not-the-published-nip-44)), and so does a sealed `GROUP_MESSAGE` (`0x25`) packet whole, unsigned, for a group member out of range. The Nostr decoder refuses every other type: private media, session proofs, Nostr keys, pins and rings are mesh only.

#### Private media (`0x20`)

`0x20` is how a DM attachment travels. The cleartext directed `FILE_TRANSFER` is signed, so a relay cannot forge it, but every node it crosses can read the whole file. Airhop:

- **Sends a DM attachment only sealed**, and only over a direct link to a recipient that has **proven** capability bit 8 inside the session. With no session, the send starts the handshake and is refused, so the retry finds the session and the proof that follows it. A peer whose announce lacks bit 8 is told its app cannot receive encrypted media. Nothing goes in the clear.
- **Still receives the cleartext form.**
- **Acknowledges sealed media.** Both ends derive a stable ID from fields already on the wire, the sender keys its bubble by it, and the receiver of a sealed file answers with a Noise `DELIVERED` naming it. A repeat is acknowledged again rather than stored twice.

The stable ID is bitchat's `PrivateMediaMessageIdentity` v1:

```text
media- || hex(SHA-256("bitchat-private-media-message-v1"
                      || len32(sender) || sender
                      || len32(recipient) || recipient
                      || len32(fileName) || fileName))[0:32]
```

`sender` and `recipient` are lowercase 16-hex peer IDs and `len32` is a u32 BE byte length. Only two name shapes qualify: `img_…_<UUID>.jpg` (or `.jpeg`), and `voice_…_<UUID>.m4a` or `voice_<16 hex burst ID>.m4a`. Any other name gets no receipt and no dedup from that function, in Airhop or bitchat.

bitchat gives video no stable ID, so Airhop derives its own for the two video names it writes, `note_<UUID>.mp4` and `clip_<UUID>.mp4` (lowercase UUID, the whole name and nothing else), with the same layout under its own domain string:

```text
media- || hex(SHA-256("airhop-private-video-message-v1"
                      || len32(sender) || sender
                      || len32(recipient) || recipient
                      || len32(fileName) || fileName))[0:32]
```

It is a local derivation, not a wire change: nothing new travels, and the `DELIVERED` that names it is the existing one. Between two Airhop phones a DM video gets a receipt and arrival dedup. bitchat ignores a `DELIVERED` for an ID it does not hold, so a video to bitchat stays at "sent". bitchat's own clips (`clip_<8 hex>.mp4`) are excluded on purpose, since deduplicating on 32 bits would drop a second, distinct clip. Rooms get no receipts for any media.

#### Identity proof (`0x21`)

An announce is signed with a key carried inside the same announce, so an attacker who reads a victim's public Noise key off the air can self-sign a consistent announce under that peer ID, and trust-on-first-use then binds whoever announced first. `0x21` travels inside a completed Noise XX session, which only completes when the remote static key hashes to the claimed peer ID, so it proves possession of the private key.

- A proven signing key **may correct** a TOFU pin. An announce **may never** overwrite a proven one.
- Nor may it overwrite a saved contact's. After a restart the registry is empty, and an announce whose key contradicts a saved contact's (verified or not) is refused whole. A proof may correct an unverified contact's key. That drops any prekey bundle stored under another key, and the Nostr key that came with the wrong one. A proof that contradicts a verified contact's key is refused. Every signature check resolves the sender's key in this order: proven, then contact, then the announce pin. A prekey bundle is the exception, below.
- A prekey bundle (`0x24`) is kept only when it verifies against a proven key or a verified contact's, never an announce's: whoever signed it reads the courier mail sealed to it. One that arrives before the owner's proof is relayed as usual and held until it: the latest per owner, for at most 64 owners, the oldest out first. The store records the key each bundle verified under, a bundle under another key replaces it whatever its date, and one dated more than 5 min ahead is refused. A bitchat relay forwards a bundle only if it already held its owner's proof when the bundle arrived.
- Capabilities from `0x21` are authoritative. Announced bits are a discovery hint and never authorize a change in how Airhop sends.
- Decoding is all-or-nothing: an unknown version, a missing or duplicated required field, a non-minimal capability encoding or a malformed length changes no state.

#### Geohash contact card (`0x58`)

Nothing in a per-cell pubkey's derivation leads back to a peer ID, so only the holder can assert they are the same person. `0x58` carries that assertion as a contact card inside an existing geohash DM, so it only ever travels over Nostr, inside a gift wrap. It is an Airhop extension: `0x58` sits in Airhop's range, so bitchat drops it as unknown.

- Sent only on explicit user action. Never automatic, and never an automatic reply to an inbound card.
- Gift-wrapped from the sender's **per-cell** key, so the envelope stays pseudonymous. Only the card body identifies the sender.
- Validated on receipt exactly as a scanned card: peer ID must equal `SHA-256(noisePubKey)[0:16]`. Treated as **not in person**, so it may introduce a contact but never re-pin keys already bound to a peer ID.
- Proven by its owner, since every field of a card is public and anyone could forward a friend's. The card is followed by a 64-byte Ed25519 signature, by the card's own signing key, over `"airhop-geo-card-v1" || senderCellPubkey(32) || recipientCellPubkey(32) || card`, the two per-cell Nostr keys of this conversation. A receiver verifies it, and refuses a card whose signing key differs from the one it already holds for that peer, before writing anything. Trust stays `link`.
- Threads merge only after **both** cards have crossed. Merging moves replies to the durable rail, which attributes senders by known Nostr key alone. Merging earlier strands them in an unattributed thread.

#### Airhop peers: the ratchet and the Nostr key (bit 26, `0x54`)

No announce marks a phone as Airhop or carries its Nostr key. Only the `0x21` each side sends carries capability bit 26 (`doubleRatchet`): an announce is free to forge and reaches everyone in range. The bit gates every Airhop-only session payload (`0x54` to `0x57`) and the timer TLVs, so bitchat never receives a type it does not know, and counts only under the session it was sent under. Keeping the bit and the key out of announces hides the Nostr key from listeners, and it goes only to someone we have talked to, so a stranger who merely completes a handshake does not learn it. The `0x5x` types, the ratchet's `0x55` among them, travel inside the session, so a listener sees only `NOISE_ENCRYPTED`.

- **The Double Ratchet, bound to its session.** It rides the session as Noise payload `0x55`, so the session's AEAD refuses a forgery before any ratchet work, the header that steers the ratchet is hidden from listeners, and nothing about it is signed. It opens only under the ratchet bound to the session that carried it, either the one this phone sends under or one held through a rekey's grace.
- **Seeding.** The ratchet is seeded when the peer's `0x21` with bit 26 arrives. The initiator seeds a sending chain on the responder's proof, which the responder sends only after reading msg3, so the first ratchet message can never fall into the msg2 window. The responder seeds a receiving chain on the initiator's proof, or on the first ratchet message if that comes first, and never sends one first. So the initiator, on seeding, sends one at once: an empty `DELIVERED` receipt under a random message ID, which gives the responder its sending chain and is filed nowhere. A repeated proof (the echo, a re-proven ring grant) does not reseed.
- **Before both proofs cross**, DMs ride plain Noise. The initiator holds its queue for the responder's proof, for at most 5 s, so a long DM goes on the ratchet rather than to the relays.
- **Proof retries.** Each side answers a proof with its own at once and up to 3 more times, at least 1 s apart, and sends its proof again every 1.8 s while the peer's has not arrived (at most 3 times a session), so one lost `0x21` still leaves both proven and two clients cannot bounce proofs forever.
- **`0x54`** goes to a peer whose `0x21` proved the bit and who is a saved contact or someone a DM has passed with: right after each such `0x21` lands (the echo included, so one lost `0x54` is made good), and once per proven session when the first DM passes or the peer is saved as a contact. A receiver applies it only once that session's `0x21` has been accepted (an earlier one is held until then), since the proof may drop a Nostr key planted on the contact. The key is exactly 32 bytes, and any other length is refused.

Before any session a peer reads as bitchat: more cautions before sending media, and a video cut to bitchat's budget. A peer met on the mesh but never talked to has no internet route. The Noise key in its announce still reaches it through courier mail.

#### Nostr keys a peer names for itself

`0x54` inside a session, a card from a link and the card inside `0x58` all say "reach this peer at this key", signed by the peer and never by the key. A receiver treats such a claim as a forwarding address only: the first claim for a key stands, a later one cannot move it, and no claim folds the thread already keyed by that npub or re-addresses mail queued for it. Only a card scanned in person may do those, the same act that may re-pin keys, or a mutual claim: a proven session's `0x54` names the npub and that npub's own sealed DMs name the session's peer ID as the envelope sender, which no third party can forge.

#### Nostr route exchange (`0x22`)

bitchat's `nostrRouteExchange`, how a bitchat peer and Airhop learn each other's Nostr key. The body is UTF-8 text with no length prefix, the same string bitchat appends to a `[FAVORITED]` notice:

```text
"[FAVORITED]:" npub ":" b64url(noiseKey) ":" b64url(signingKey) ":" b64url(sig)
sig = BIP-340 by the npub over SHA-256("bitchat-invite-v1" || noiseKey(32) || signingKey(32))
```

- **Sent** once per proven session, to a peer that has not proven bit 26 and is a saved contact or someone a DM has gone both ways with, so one message from a stranger does not earn the npub. When a peer's `0x22` arrives, this phone answers with its own once more per session, even if it had already sent one. A receiver that keeps a `0x22` only from someone it has messaged therefore still gets one sent after it did. An Airhop peer gets `0x54` instead.
- **Received**, it must name the session's Noise key and the signing key that session's `0x21` proved, so it is held until that proof is accepted. The npub signed the mesh keys and the session proves the Noise key, so it binds the npub to the peer both ways, which a bare `0x54` claim cannot. It outranks an earlier claim for that npub, and replaces the npub on the peer's contact, since a bitchat phone can regenerate its Nostr key and keep its Noise key.

#### Private groups (`0x06`, `0x07`, `0x25`)

A group state travels inside Noise as `0x06` (invite) or `0x07` (key update), and a post is broadcast as `GROUP_MESSAGE` (`0x25`). Both reach members over Bluetooth and, when the internet is allowed, over Nostr. TLVs carry 2-byte big-endian lengths, and an unknown one is skipped.

- **State signatures.** TLV `0x07` signs over `"bitchat-group-v1"` and hashes of the key, roster and name when the creator signs as sole admin, and over `"bitchat-group-v2"` with the admin list, signer and crew byte added (TLVs `0x09` to `0x0B`) otherwise. A state carrying the member routing map (`0x08`) must also carry the v3 signature (`0x0C`, `"bitchat-group-v3"`), which binds the creator and that map. Airhop verifies all three and signs v3 onto every state, over an empty map when no member has a Nostr key.
- **Who may send a state.** The sender must be the state's signer: the peer its Noise session proves, or over Nostr the member the gift wrap's npub routes to (an admin of a group already held, else a peer this phone already knows by that npub or its Noise key, never one the state's own routing map names).
- **Which signer counts.** For a group already held, the signer is an admin this phone pinned, under its stored signing key. For a first contact, the creator or an admin the state lists. A state that changes a held member's signing key is refused unless the creator signed it. One that changes the creator's, or lists this phone under a key not its own, is always refused. A blocked sender's states are dropped.
- **Which state wins.** The creator is pinned and must stay in every state's roster and admin list. An older epoch is refused, as is one outside 1 to `0xFFFFFFFE` or more than 1,024 past the held one. Of two states for one epoch, the one whose key sorts first wins, so members converge whatever the arrival order.
- **Removal notice.** The member removed is sent the new roster with a key of 32 `0xFF` bytes in place of the group's. It is honored at the held epoch too, and refused as a key for anyone the roster still lists.
- **Invites and leaving.** An invite is attributed to its sender, not to the creator the roster names, and one for a group the user left or declined is dropped unless it is newer than the epoch left at (a re-add rotates the key). Being removed counts as leaving at the removal's epoch, so an older key update arriving late is not taken for an invite.
- **Rosters** hold up to 64 members, which also caps the admin list and the routing map. One that lists a fingerprint or a signing key twice is refused. Airhop names no co-admins, but honors those a joined group lists. A name is trimmed, non-empty and at most 160 UTF-8 bytes.
- **Posts.** The sealed body carries the author's v1 signature (`0x06`) and the v2 one (`0x0D`), which also covers the nickname. Both are required, and a message ID holding a control character is refused. A post with no text is dropped.
- **Retired keys.** A rotation keeps each replaced epoch's key for 24 h (64 at most), to open copies sealed before it, never to seal, and only from a sender still on the current roster.
- **Key sync (`BCKS1`).** A request rides Noise `0x07`, told apart from a state by its magic `"BCKS1\0"`: the group ID, the epoch held, the epoch observed, the requester's fingerprint and a timestamp, signed by the requester's roster key over `"bitchat-group-keysync-v1"` and those fields. A member holding a post from a newer epoch asks every admin, once per group and admin in 10 s, and again when an admin comes back in range. An admin answers with a freshly signed current state only when the session matches the requester, the requester is on the roster and not blocked, the signature verifies under the roster's key, and the admin is not itself behind. Answers are limited to one per requester in 5 s, half the asking window, so one request arriving by both mesh and Nostr is answered once and an honest re-ask is never refused.
- **Over Nostr.** When the internet is allowed, a member with no link gets each state and post over Nostr when a route to them is known (the routing map's npub, else a contact's), inside the `bitchat1:` envelope, once: a later mesh retry does not wrap it again. A member in mesh range but not directly linked gets both copies and keeps one, by message ID. A roster this phone signs carries its own npub in the routing map, and a member's only when the roster already carried it. An npub learned privately goes to its holder alone. A post carries the author's signed Nostr binding only when the internet is allowed. A copy no relay accepts waits for one: a state on disk, the newest per member and group for up to 7 days, since an invite may have no other way to its member. A post or key-sync request waits in memory, apart from room posts.
- **Live voice.** A group burst rides Noise `0x08` to each member ([section 3.1](#31-voice-burst-payload)).

#### Ring (`0x51` to `0x53`)

A ring sounds through mute, so the receiver holds every gate. It is offered only to a peer whose proven `0x21` state carries bit 24, set for this sender specifically. It is accepted only from a saved contact granted ring permission, with the master switch on, not snoozed, outside the cooldown and inside the staleness window. That window is 2 minutes, measured from the send time sealed inside the ring, since the unsigned packet's own timestamp is anyone's to rewrite. A ring dated further ahead than the freshness window is stale too. A ring from a blocked sender is dropped unanswered. Never couriered, and never sent over Nostr.

- **The sender is always answered.** `0x52` when a person answers (opens the thread, taps Open or Snooze). Closing the alert only silences it, like swiping a call banner away. `0x53` when the ring is refused, with a reason: `0x01` not allowed (no grant, or the master switch off), `0x02` snoozed, `0x03` inside the cooldown. Both causes of `0x01` share one value, since the sender's next step is the same. A `0x53` with any other reason is dropped. A stale ring gets no reply, so a replay cannot probe whether its sender is still permitted.
- **The overlay owns the ringing** and goes up whether or not the app is in front. A ring from the thread already on screen is one pulse and the thread's own receipt. Rings from different people queue, one sounding at a time, each inside its own window.
- **Android** loops the default ringtone and vibration from `AirhopAppModule`, honoring ringer mode and Do Not Disturb, and posts one heads-up card when the app is not in front, at arrival or the moment the app is backgrounded mid-ring (Android 15's notification cooldown quiets a second). **iOS** schedules time-sensitive notifications, in the foreground too since they are the only sound an iOS ring has, and cancels the rest when answered. Nothing short of CallKit can loop a sound there. Neither crosses the silent switch.

| Constant        | Value         | Where it applies                                                                                                   |
| --------------- | ------------- | ------------------------------------------------------------------------------------------------------------------ |
| Ring window     | `45 s`        | From arrival on the receiver, from send on the sender's "Ringing…"                                                 |
| Native loop cap | `60 s`        | Android, whatever JS asked, so a lost stop cannot leave a phone ringing                                            |
| Cooldown        | `5 min`       | Per person, both sides: the sender's button holds, the receiver refuses (`0x03`)                                   |
| Staleness       | `2 min`       | From the send time sealed in the ring, never the packet's; dropped without a reply                                 |
| Snooze          | `1 h`         | The overlay's preset. The ring on screen is answered (`0x52`); later ones in the hour get `0x02`                   |
| iOS pulses      | `0, 15, 30 s` | Inside the window, canceled together when answered                                                                 |
| Reachability    | `60 s`        | Since the last announce, for the button to show. A send also needs the router's window: `45 s` direct, `60 s` mesh |

#### Capability bits

Carried in ANNOUNCE TLV `0x05` and `0x21` TLV `0x01`, minimal little-endian.

| Bit    | Name                 | Meaning                                                                                                                 |
| ------ | -------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 0 to 7 | prekeys … bridge     | As bitchat `PeerCapabilities`                                                                                           |
| 8      | privateMedia         | Reads Noise `0x20`. Only the **authenticated** bit counts                                                               |
| 9      | privateMediaReceipts | bitchat: durable dedup of stable media IDs. Airhop neither sets nor reads it                                            |
| 10     | (bitchat, reserved)  | Never set or acted on; bitchat keeps it decodable so it is never reused                                                 |
| 11     | uwbRanging           | bitchat: answers a UWB ranging token (`0x23`). Airhop neither sets nor reads it                                         |
| 12     | loraBridge           | bitchat: an external LoRa radio is connected. Shown in its UI, never routed on. Airhop neither sets nor reads it        |
| 24     | ring                 | Proven only, never announced. In a `0x21` to peer X: "I accept a Ring (`0x51`) from X". Re-proven whenever that changes |
| 25     | locationPin          | Proven only, never announced (bitchat never sets it, so it would mark the phone). Reads a location pin (`0x50`)         |
| 26     | doubleRatchet        | Proven only, never announced. Gates `0x54` to `0x57` and the timer TLVs; the mark of an Airhop peer                     |

**Bit 1 (`wifiBulk`) stays clear.** bitchat sets it by default and offers private media from 16 KiB to any peer advertising it (`0x24`), waiting up to 2.5 s for an accept before falling back to BLE. Airhop does not answer that offer and leaves the bit unset, or every file a bitchat phone sends it would wait out that timeout.

bitchat allocates upward from bit 0, so Airhop-only bits start at 24, as Airhop's packet types start at `0x50`.

### 3.4 Fragmentation: the budget is the frame

A fragment's size limit is the **whole encoded packet**, not its payload. The Bluetooth ATT ceiling on a single attribute value is 512 bytes, and a frame over it is truncated or refused by the stack, which the far side sees as a frame that fails to decode. Nothing is reported at either end, so the transfer never completes. A link can carry less: a notification is held to the MTU its central negotiated (20 bytes before any exchange), so each Bluetooth link reports its own limit, and one that reports none is taken at 512.

| Part                  | Bytes | Notes                                           |
| --------------------- | ----- | ----------------------------------------------- |
| v2 packet header      | 16    |                                                 |
| senderID              | 8     |                                                 |
| recipientID           | 8     | present on a DM fragment; a public one omits it |
| fragment header       | 13    | streamID 8 + index 2 + total 2 + inner type 1   |
| compression           | 3     | a payload that shrinks by 1 byte gains 4        |
| **data per fragment** | 464   | what is left of a 512-byte frame                |

A narrower frame leaves its own size less the same 48 bytes. bitchat derives 469 data bytes from the same budget with a smaller header, and cuts to a link's own limit less 43 bytes, so on a link that negotiated more its fragments exceed 512 bytes. The difference is harmless: the chunk size is a sender-side choice, and the receiver reassembles by index without needing to agree on it.

A packet goes whole when every Bluetooth link it reaches takes it whole. Otherwise it is cut once, for the narrowest of them, so one set of fragments fits every neighbor and every hop beyond. A link too narrow for even one fragment, under 112 bytes (the 48 above plus the 64-byte minimum below), is left out of that choice and takes only packets that fit it whole, so one such neighbor cannot shrink everyone's fragments to nothing.

A peer reached on two Bluetooth links is written on the roomier. A send that would need more than 10,000 fragments, the most a receiver accepts, fails before its first fragment.

A paced file is also never cut below the frame that lands it within half the receiver's assembly lifetime: in a room, a neighbor narrower than that is left out of the budget and every write, as one under 112 bytes is. A DM whose link is narrower fails. Any fragment, even a relayed one or a short last one, goes only to links at least 112 bytes wide, so it never opens an assembly where the rest of its stream cannot follow.

A sealed live frame too long for its link is cut too, written back to back rather than paced.

Two rules follow:

- **Fragments are unsigned.** Authenticity belongs to the inner packet, checked after reassembly: verified when it is signed, and authenticated by its Noise session when it is a DM. A per-fragment signature would cost 64 of the 512 bytes for nothing.
- **A fragment carries its parent's TTL and recipientID**, never its route. Addressed to nobody, bitchat classifies a DM's fragments as public: it archives sealed private media in its gossip store, re-offers it to third parties, and floods each fragment to every neighbor instead of sending it down the directed path.

A fragment whose inner type is itself `FRAGMENT` is refused: no conformant sender cuts one, and nesting would hide a stream's real type from the checks keyed on it. A fragment carrying no data is refused, and so is one other than the last carrying under 64 bytes. No sender cuts one smaller, and tiny fragments would only pack a reassembly slot with entries. A stream claiming more than 10,000 fragments is refused, one idle for 30 s is dropped, and so is one still incomplete after 5 minutes, however steadily it trickles.

A full table (128 assemblies) evicts the assembly idle longest, not the one started first as bitchat does: a genuine stream refreshes every few tens of milliseconds, so a burst of forged one-fragment streams evicts its own kind before a live transfer. All assemblies together hold at most 8 MiB. Past that a new fragment's bytes are refused and nothing is evicted, since evicting would let the sender of junk cancel genuine transfers.

Fragments are deduplicated in a set of their own, the same size and expiry as the packet set ([section 4](#4-routing-constants)): one 1 MiB file is over two thousand fragments, which in a shared set would push every message out in about half a minute. A fragment the flood router reports as a duplicate (our own echoed back, or a late copy after completion) is not relayed again, and is never fed to reassembly.

Any packet, not only a file, is written as fragments once it passes the frame on a Bluetooth link: a group roster of four or more members, a long message, a full courier envelope, a gossip sync reply. Wi-Fi and LAN links carry it whole, so a relay that received one whole re-cuts it for its Bluetooth neighbors. A fragment is never cut again, whatever its size: a relay writes it whole to every link it fits and skips the rest, so a bitchat fragment over 512 bytes reaches a link that can take it rather than arriving nested.

Fragments name the inner packet's author as their senderID, whoever cut them, and carry its `IS_RSR` flag, since bitchat accepts a reassembled sync reply only when every fragment carried it. A write to one link counts only once every fragment is taken: a courier handover is not a handover until then.

The inner packet is judged after reassembly as a whole one would be: held to the freshness window ([section 5.1](#51-solicited-responses-and-the-freshness-window)) and to the same pre-relay checks ([section 3.6](#36-some-types-are-verified-before-they-are-relayed)), then deduplicated against the flood (it may also arrive whole over another radio). One addressed to another peer is dropped without being recorded. Its fragments carry it on, and a whole copy arriving later must still be relayed. Fragments are stamped when cut, so their own freshness says nothing about the packet inside. Reassembly holds a stream to the frame its claimed type could fill and drops a packet that turns out to be another type.

### 3.5 Nicknames are canonicalized, not just carried

The nickname in `ANNOUNCE` TLV `0x01` is UTF-8 with a **32-byte** budget, applied on send, and the same visible name has more than one valid encoding: "José" is either `U+00E9` or `U+0065` followed by the combining acute `U+0301`. The two render identically and compare unequal.

Airhop normalizes to **NFC** on both encode and decode, so everything downstream of the wire compares one form. The same step drops invisible and bidirectional control characters (C0 and C1 controls, bidi embeddings, overrides and isolates, zero-width space, the word joiner, the BOM and tag characters), keeping ZWNJ and ZWJ, which Persian spelling and emoji need, and turns line breaks into spaces, so a name cannot reorder the text around it or hide a difference from the name it imitates. Without it, an accented name typed on one platform and announced from another fails to match: an @-mention never fires, and one person occupies two rows of a participant list, silently at both ends.

This is a local canonicalization, not a wire change. The packet still carries whatever bytes the sender chose, peer IDs derive from keys rather than names, and no signature covers the normalized form, so a peer that normalizes differently or not at all stays fully interoperable.

Truncation to the budget counts **UTF-8 bytes and drops whole code points**. Counting UTF-16 units instead is wrong twice over: 32 emoji is 128 bytes, 4 times the budget, and a slice can land inside a surrogate pair and emit a lone half that decodes to a replacement character on the far side.

### 3.6 Some types are verified before they are relayed

Every other packet type is relayed first and checked afterward. That is the right default: a relay carries traffic for peers whose signing keys it has never seen, and demanding a key before forwarding would break multi-hop delivery for exactly the strangers the mesh exists to reach.

The types below are the exception: each is handled before a relay is scheduled, and relayed only if its handler accepted it. Any of them can be forged for free under any peer ID in earshot. Forwarding one already refused spends the room's airtime and carries the attack onward to any node that checks less strictly. A whole file arriving over Wi-Fi or LAN would be cut into thousands of Bluetooth fragments.

| Type                                | Must, before the relay decision                                                                                                                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ANNOUNCE`                          | Decode, be fresh, name the peer its Noise key derives to, and verify against the signing key it carries. Nothing held about the peer counts                                                                        |
| `CHANNEL_MSG`, `CHANNEL_MSG_AIRHOP` | Verify against the signing key held for the claimed sender                                                                                                                                                         |
| `LEAVE`                             | Verify against the signing key held for the claimed sender                                                                                                                                                         |
| `FILE_TRANSFER`                     | Verify against the signing key held for the claimed sender                                                                                                                                                         |
| `VOICE_FRAME`                       | Be a broadcast, not our own, no more than 30 s old, and verify as above                                                                                                                                            |
| `VIDEO_FRAME`                       | As `VOICE_FRAME`, except that a viewer's report must be addressed rather than broadcast, and decode as a whole `VideoBurstPacket` under every rule a bitchat decoder holds it to ([section 3.10](#310-live-video)) |
| `BOARD_POST`                        | Decode and carry a valid author signature; a post must also be live (not expired, not dated over an hour ahead, not expiring past its maximum lifetime plus an hour)                                               |
| `NOSTR_CARRIER`                     | When broadcast, pass bitchat's carrier relay gate ([section 3.9](#39-gateway-carrier)). A directed carrier passes                                                                                                  |

Ingress peeks, checks, then records. A copy of a packet already recorded is dropped before it is verified, so a packet heard from several neighbors costs one signature check. A new one is checked here and recorded only once it passes. A failure is not acted on or relayed, and it takes no room in the seen set from genuine packets. A packet reassembled from fragments meets the same checks, although it is never relayed.

The check has two costs. A genuine packet whose author's announce never reached this node stops here as it would at a bitchat relay. And for a public message or a file, a forger whose announce pinned a stranger's peer ID first already hides that stranger's messages and files at this node, and the check keeps this node from relaying them either. An announce is held only to what it proves on its own, so the forger cannot also stop the stranger's announces, which bitchat does withhold when they contradict its pin.

A sync reply (`IS_RSR`) carrying an announce or a public message skips the check: it is never relayed, and its handler checks it in full.

bitchat also checks a `PREKEY_BUNDLE` before relaying it, and the fragment that completes a reassembly. Airhop does neither. A bundle is relayed while it is held for its owner's proof, which such a check would stop, and fragments are relayed as they arrive.

`LEAVE` is also an eviction instruction rather than content. Two details make checking it safe rather than merely strict:

- **The key is the held one, not the reachable one.** A departure arrives precisely when a peer has stopped announcing, so resolving its signing key through the reachability window would refuse the genuine ones. Identity pinning has no expiry. Reachability does. The same split governs inbound decryption: a `NOISE_ENCRYPTED` packet resolves its session directly rather than through that window, because the packet having arrived is the presence the window only estimates.
- **A saved contact's key counts, ahead of the announce pin.** After a restart the live registry is empty until the next announce, and without it a departure from someone already in the address book would be unverifiable for that window. It outranks the pin because an announce contradicting it is refused, so whoever announces first after a restart cannot leave in a contact's name ([section 3.3](#identity-proof-0x21)).

The cost is a legitimate leave from a peer whose key is held in neither place. That is bounded: `LEAVE` rides `ttl 3` while announces flood at `ttl 7` every 15 to 30 s once connected and on every link-up, so a peer close enough for their leave to arrive is one whose announce almost certainly already did. Worst case their row lingers until it ages out, which is what an ungraceful departure does anyway.

**Sending one has an ordering rule of its own.** Stopping the mesh sends the leave, then holds the radios up for a short grace (150 ms) before tearing them down, because taking the transport down first hands the farewell to something already told to shut. Without the grace, peers keep showing this phone until its presence ages out. The grace is canceled if the mesh restarts within it, and skipped on dispose, so a panic wipe never waits on a timer.

A verified leave also **retires the sender's sessions**: the Noise session, any session a rekey replaced and still holds, the Double Ratchet state and the ring grant proven in it. A leave is a deliberate shutdown, so the peer tears their own session down on the way out. Keeping ours would seal the next DM under a session that no longer exists on the other side. Only an explicit leave does this. An ordinary link drop keeps the session on purpose, because resuming one is far cheaper than a fresh handshake and radios drop links constantly.

### 3.7 Public channel messages

A public message travels under one of two packet types, decided by the channel. The type is the discriminator, so neither payload carries a marker byte.

| Channel      | Type   | Payload                                                               |
| ------------ | ------ | --------------------------------------------------------------------- |
| `#bluetooth` | `0x02` | `text` as UTF-8. Nothing else                                         |
| Any other    | `0x51` | `[chLen u8][channel][idLen u8][msgId][cellLen u8][cell][text]`, UTF-8 |

**`#bluetooth` is bitchat's mesh room, so it uses bitchat's type and payload.** It is the one public room on the Bluetooth mesh, which bitchat labels `#mesh`. bitchat writes the text's UTF-8 bytes as the whole payload and reads the whole payload back as the body, so anything wrapped around the text is displayed as part of it.

That channel carries no message ID and needs none: both implementations derive the same content-stable identifier from sender, timestamp and content (`bridgeStableID`), which is what `onChannelMsg` keys the bridge channel on and what the Nostr bridge dedupes against. The payload is decoded strictly: invalid UTF-8 is dropped rather than rendered as replacement characters. `0x51` is decoded leniently, and its sender cuts the channel name to 64 characters, the message ID to 32 and the cell to 12.

**A location level names its cell.** `#block` is a different place to every phone, and gossip serves a public message for 6 hours to whoever it meets, so without the cell a phone that moved would hand one block's history to the next.

`cell` is the geohash the level was written in, empty for any other channel and from a sender with no location fix, which still sends the levels over Bluetooth. A receiver drops a level message only when both cells are known and differ. It shows one whose cell is empty, or when its own is unknown, or when they match. Teleported (`geohash:`) and named channels ignore the field.

The message is verified, kept for sync and relayed whatever its cell, so a phone outside the room still serves it to those inside. The cell travels in the clear on purpose: the Nostr copy carries the same message ID and names the cell in its public `g` tag, and a hash of a geohash is reversed by enumerating the cells.

**Every other public channel carries its own type, because bitchat reaches those channels a different way.** bitchat has the same location channels Airhop does, at the same geohash precisions, but it publishes them to Nostr relays and never over Bluetooth. So the Bluetooth copy of a location-channel message is an Airhop-only path, and a bitchat peer already receives the Nostr copy. Sent under `0x02` it would be rendered in their mesh room as well, addressed to an audience its author never chose. Under `0x51` it is a type bitchat never interprets.

Catch-up is preserved by giving the type its own sync bit ([section 5.2](#52-sync-type-bits)).

### 3.8 Location pin

One place, sent once, to one person. Body of `NoisePayloadType.LOCATION_PIN` (`0x50`). Airhop only. bitchat drops the unknown payload type, so a pin is offered only to a peer that has proven capability bit 25.

```text
[0]        u8      version = 1
[1 to 4]   i32-BE  latitude,  microdegrees (degrees x 1e6)
[5 to 8]   i32-BE  longitude, microdegrees
[9 to 10]  u16-BE  horizontal accuracy in meters, 0xFFFF = unknown
[11 to 18] u64-BE  when the fix was taken, Unix milliseconds
```

19 bytes fixed, so it never approaches a fragment boundary. Microdegrees rather than a float: 1e-6 degrees is about 11 cm, far finer than any phone fix, and an integer encodes identically everywhere a float's last bits do not. A sender refuses an accuracy over 5,000 m.

The timestamp is the **fix**, not the send. A pin that waited in a composer or crossed several hops is older than the message carrying it, and the receiver has to be able to say so.

- **Never couriered and never gossiped.** A position delivered 6 hours later by a passing carrier points at where somebody used to be. A pin with no link or no session to carry it is refused outright rather than queued.
- **Coordinates are refused, not clamped.** A sender chooses these bytes, and clamping an out-of-range value would turn nonsense into a plausible point somebody would then walk toward.

### 3.9 Gateway carrier

The payload of `NOSTR_CARRIER` (`0x28`): a complete, signed Nostr event ferried over the mesh. TLV with 2-byte big-endian lengths, unknown tags skipped:

| Tag    | Field     | Length           |
| ------ | --------- | ---------------- |
| `0x01` | direction | 1 byte           |
| `0x02` | geohash   | 1 to 12 bytes    |
| `0x03` | eventJSON | 1 to 16384 bytes |

| Direction | Name        | Packet                  | Meaning                                                       |
| --------- | ----------- | ----------------------- | ------------------------------------------------------------- |
| `0x01`    | toGateway   | Directed to the gateway | A mesh-only peer asks a gateway to publish its event          |
| `0x02`    | fromGateway | Broadcast               | A gateway puts a relay event onto the mesh                    |
| `0x03`    | toBridge    | Directed to the bridge  | A mesh-only peer deposits a `#bluetooth` message for a bridge |
| `0x04`    | fromBridge  | Broadcast               | A bridge puts another island's message onto the mesh          |

The carried event is verified against its own Schnorr signature before anything acts on it, so no relay or gateway can forge or alter it. A carrier whose cell is not 1 to 12 base32 geohash characters is dropped before anything is parsed. Every other rule is the receiver's:

- **Deposits** (`0x01`, `0x03`) must be addressed to this node and signed at the packet layer by the peer they name, because the gateway's budget is keyed by depositor.
- **A gateway** publishes only kind 20000 (location chat), 1 (location notes) and 7 (reactions), fresh within 15 minutes, whose `g` tag names the carrier's cell. Nothing else crosses: no DMs, profiles or courier drops. The cell itself is not restricted: a teleported channel, or a region channel above the gateway's own cells, is legitimately far away. It accepts 10 deposits a minute per depositor, only while its internet switch and gateway toggle are both on, and while relays are unreachable holds up to 20 (5 per depositor) rather than dropping them. A deposit gone stale by the time relays return is dropped.
- **Downlink** (`0x02`) events are held to the same kinds, freshness and cell checks before they render, and at most 30 are ferried onto the mesh a minute. A kind 1 note is filed as the cell's own note, only for a cell the user is in. A kind 7 reaction is carried and never shown.
- **Relaying a broadcast carrier** (`0x02`, `0x04`) takes bitchat's carrier relay gate first: a kind its direction may carry (20000, 1 or 7 with a `g` tag from a gateway, 20000 or 20001 with an `r` tag from a bridge), fresh within 15 minutes, and a valid Schnorr signature, with at most 720 signature checks a minute spent deciding. A directed carrier (`0x01`, `0x03`) skips the gate.
- **A bridge** signs its rendezvous events with a key derived from `bridge|` plus the cell, never the location-channel key for that cell. It subscribes to its cell and the 8 around it, accepts an event only for a cell in that ring, and publishes to its own cell only. Like a gateway, it accepts deposits only while its toggle and internet switch are both on, and holds them through a relay outage (20, 5 per depositor). Each remote message goes onto the mesh after a random 0.2 to 1.5 s, and only if no other bridge on the island sent it first, at most 20 a minute with 30 pending. Relay ingress is capped at 600 events a minute, 120 per signer and 720 signature checks, with at most 128 people counted across the bridge.
- **`fromBridge`** (`0x04`) is passive, so a phone accepts it over the radio whatever its own bridge toggle and internet switch say, still subject to the structural, freshness, signature, block and flood-limit checks, and only into a joined `#bluetooth`.
- Loop caches (events seen, published and rebroadcast) hold 512 IDs each, for the gateway and the bridge alike.
- A gateway advertises capability bit `gateway` only while its internet switch, its gateway toggle and a live relay connection all hold, and re-announces without it the moment one drops. A bridge advertises its rendezvous cell in ANNOUNCE TLV `0x06`, a geohash of precision 6.

### 3.10 Live video

bitchat's LIVE_VIDEO_V1, byte for byte. A stream is a run of `VideoBurstPacket`s, each at most 352 bytes so a signed, Noise-wrapped packet with a 4-hop route still fits one 512-byte BLE write. In the room it travels as `VIDEO_FRAME` (`0x2D`), signed and admitted like a voice frame. In a DM it is Noise payload `0x0A`. The codec's tests replay the spec's golden vectors and bitchat's loss simulations, and pin a 3-source, 2-parity Reed-Solomon vector computed from bitchat's encoder.

```text
[streamID: 8][sequence: u16][kind: u8][body]

START    0x01  [version=1][videoCodec][width u16][height u16][fps][bitrateKbps u16][audioCodec][repairWindowMs u16]
DATA     0x00  [block u16][index][entries: [flags][unitSeq u16][ptsMs u32][fragIndex][fragCount][len u16][bytes]...]
PARITY   0x03  [block u16][parityIndex][k][r][symbolLen u16][symbol]
END      0x02  [durationMs u32][videoUnits u16][audioUnits u16][packets u16]
CANCELED 0x04  no body
FEEDBACK 0x05  [flags][queueDelayMs u16][received u16][expected u16]
```

| Field         | Value                                                                                                                                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Video         | `0x01` H.264 or `0x02` HEVC, Annex B, parameter sets in-band on every keyframe. Airhop sends H.264 Constrained Baseline, which every phone decodes, and shows both                                     |
| Audio         | `0x00` none, `0x01` raw AAC-LC at 16 kHz mono in 64 ms frames (live voice's own format), or `0x02` Opus, 1 to 6 packets of 20 ms, each behind a length byte. Airhop sends AAC-LC and plays both        |
| Entry flags   | Bits 0 and 1 the track, bit 2 keyframe, bit 3 discardable (no picture is predicted from this one), bits 4 to 6 how many units back its reference is: 1 to 7, and 0 for a keyframe or sound. Bit 7 is 0 |
| Repair window | The longest a packet waits for the last parity that could rebuild it, at most 5000 ms                                                                                                                  |
| Erasure code  | Systematic Reed-Solomon over GF(2^8), polynomial `0x11D`, Cauchy rows; any k of k + r                                                                                                                  |
| Block         | At most 32 sources and 16 parity, closed by count, by time or ahead of a keyframe                                                                                                                      |
| START         | At sequence 0 and again before every keyframe, so a late viewer starts at the next one                                                                                                                 |
| FEEDBACK      | A viewer's report. Flag bit 0 asks for a keyframe, and `received` is at most `expected`                                                                                                                |
| END, CANCELED | Sent 3 times and the copies ignored; bitchat sends CANCELED once                                                                                                                                       |
| Final file    | `video_<streamID hex>.mp4`, resent only when it fits 100 KiB, and takes over the stream                                                                                                                |

#### Sending

- **Presets.** The route sets the preset when the stream starts: Low (144x192, 8 fps, 18 kbps video, 800 ms repair window) with any Bluetooth hop ahead, High (480x640, 30 fps, 360 kbps, 460 ms) over Wi-Fi Aware or LAN alone. Each has its own parity ratios. LIVE_VIDEO_V1's Medium (240x320, 15 fps, 56 kbps) is not sent: it needs more than Bluetooth carries, and High fits wherever Medium would.
- **Keyframes.** One every 8 s, and one whenever a viewer's report asks, at most one per 1.5 s. Each costs about 10 pictures' airtime.
- **References.** Airhop predicts every picture from the one before it, so its reference is always 1 back and none is discardable. It also plays streams from senders that use longer references and discardable pictures.
- **Pacing.** The sender paces to the lower of the preset's rate and the route's packet rate, and drops a packet that waited over 1.2 s. The packet rate starts at what the route carries unconfirmed, 24 a second with any Bluetooth hop ahead and 300 over Wi-Fi Aware or LAN alone, and climbs to at most 4 times that, only while viewers report no queue and the stream uses what it has. A stream that starts at 300 keeps it while any neighbor (for a DM, the peer) still has a link faster than Bluetooth, and starts over from 24 once none does.
- **Fanout.** A room stream goes to each neighbor once, on its fastest link, and relays forward it the same way, skipping the neighbor it came from, so only a neighbor with nothing faster than Bluetooth holds it to Bluetooth's budget.
- **Reach.** A room stream reaches 2 hops, its sender's neighbors and theirs. It starts at TTL 2 and relays clamp it there at any degree. A recording that fits 100 KiB then travels as an ordinary file. A DM stream goes only down a direct link to its peer.
- **Congestion.** Two signals set the rate. A viewer's report says how long packets queue on the way, which only the far end sees, and the worst-placed viewer decides for everyone, since all get the same stream. The sender's own queues cover a stream nobody reports on: the deeper of the pacing queue and the radio's. Every Bluetooth write reports its link queue's depth, and the lower median among the links that took a packet or were skipped is the radio's backlog. In bitchat the deepest of these queues sets the pace. But the link of a viewer who walked away stops draining long before it closes, so as the deepest it would freeze the picture for the whole room. In Airhop that viewer alone loses the frames its queue holds past the deadline.
- **Crowded links.** Relays and the origin also skip a Bluetooth link whose last reported depth is a second of stream or more, so a stream cannot crowd chat out of it. Such a link enters the median at that depth. A refused write is a queue already full: any refusal counts as a queue at its high water, and refusals for half the link writes count as a queue far enough behind to skip video. One refusing neighbor of three is only a third of the writes, so video goes on.
- **Backing off.** At 300 ms of reported delay, or 0.6 s of packets queued here, the bitrate drops, and the packet rate drops under what that viewer really received. At 1.2 s of delay, or 1.5 s queued, video is skipped until the queue drains and a fresh keyframe follows, while audio carries on. Packets missing while no queue stands were lost on the air, so parity grows to cover them, up to 2.5 times the preset's.
- **Deadline.** A live write that has waited over 1.5 s in a link queue is dropped there unsent, and the radio is asked for a faster connection interval while a stream is sent or a received one is live, not while it is reconnecting.
- **Clock.** Sound and picture are stamped from one origin, taken when the encoder has started.

#### Receiving

- **Clock.** One clock times sound and picture. A unit is due at its capture time plus the fastest recent trip from the sender, the announced repair window and 250 ms, so a packet rebuilt from parity still arrives before its turn. "Recent" is the last 4 to 8 s, so a path that slows for good, or a clock that drifts, is followed. The player plays sound in the order it is given, so a late frame would delay every one after it for good: sound goes to it 150 ms early, and sound more than 100 ms late is dropped.
- **Release.** Units are released per track in order. A missing one is waited for until 40 ms before the next that did arrive is due. A picture is released only if the one it names as its reference was, so losing a discardable picture costs only itself, and any other loss holds the last good picture until a keyframe rather than showing corruption.
- **Ending.** A stream closes once its last moment has played, not when END arrives, since a viewer runs up to a second behind.
- **Reports.** A viewer reports once a second, every 2 s for a room stream that is going well, and at once when the picture first sticks or no START has come. A room report is a `VIDEO_FRAME` addressed to the streamer. A DM's is sealed like the stream. A report naming any stream but the one being sent is ignored: the ID is random and only a viewer has seen it.
- **Bounds.** Per phone and stream: 4 streams, 24 MiB a segment, 96 KB/s with 3 s of burst, 48 blocks, 192 units a track, and, unlike bitchat, 2 MiB held in unfinished and waiting units. A unit still unfinished 3 playout delays (2.1 s at High, 3.2 s at Low) after its first piece is let go, and over the 2 MiB the oldest unfinished unit goes first, then the head gap is skipped: to the viewer it is packet loss, never a closed stream. A stream over the rate is ended for good. One past the 24 MiB, about 7 minutes of High over Wi-Fi Aware or LAN, ends that segment as its recording, and its next packet opens the next segment, as after a 90 s close.
- **Lifecycle.** A sender holds one stream at a time, so a new one ends its last even if that END was lost. An END or CANCELED for a stream never followed is ignored. A stream with no picture after 10 s gives its slot back but not for good: a sender sending sound only has no keyframe to offer, and its picture opens the stream again. A stream quiet for 4 s shows as reconnecting. One whose END arrived finishes. One with no END closes after 90 s.
- **Rows.** Every stream becomes a row in its chat with its first picture, so a stray START or a stream canceled within a second leaves nothing. It is decoded only while that chat is open, heard only once unmuted and never over live voice, and ends as the recording this phone rebuilt. bitchat reopens a stream that resumes after its 90 s close in the same row and joins the segments. Airhop gives the new segment a row of its own, since joining needs a remux, and the sender's file, when it comes, replaces both with one. CANCELED removes every segment's row.
- **Opus and HEVC.** Opus sound is turned into AAC as it arrives, so the speaker and the recording take one format, and a pause the sender left out is filled with silence in the recording. A phone that cannot decode a stream's HEVC still records it.
- **Sound.** A thread plays one sound at a time, so unmuting a stream stops a voice or video note and giving a note sound silences the stream. bitchat also silences stream sound while its live voice setting is off. Airhop leaves that to the mute, since the stream is only heard once unmuted.

#### Ending with the mesh

A stream ended because the mesh stopped sends its END only if the radios are still up when it is queued, after the encoder and the microphone flush. The DM sessions and the radios go down right after the LEAVE. Viewers that miss it see the stream reconnect, then close after 90 s, keeping what they rebuilt.

## 4. Routing Constants

Airhop uses bitchat's values unless noted.

| Constant                                       | Value                                                                                                                                                                                                                           | Notes                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default TTL                                    | `7`                                                                                                                                                                                                                             |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Origin TTL, authored broadcasts                | `ceiling-2` to `ceiling`                                                                                                                                                                                                        | Drawn per packet, per burst for voice, per stream for video. The ceiling is the relay cap below for the packet's class at this phone's degree: the broadcast one, or the stream one for live voice and public files (which cross Bluetooth as fragments). Live video always starts at `2`, its relay cap. Announces, prekey bundles, gateway carriers and directed traffic stay `7`                                                                                                                                                                              |
| Relay jitter, broadcasts                       | `10 to 40`, `60 to 150`, `80 to 180`, `100 to 220 ms`                                                                                                                                                                           | By degree (≤ 2, 3 to 5, 6 to 9, 10+)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Broadcast relay TTL                            | `min(ttl, 7)` at degree ≤ 2; `min(ttl, 6)` at 3 to 5 (`7` for announces and urgent board posts); `min(ttl, 5)` at ≥ 6; then one less                                                                                            |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Directed relay                                 | `min(ttl, 7)` less one; `10 to 35 ms` for handshakes, `20 to 60 ms` otherwise                                                                                                                                                   | Handshakes, and `NOISE_ENCRYPTED`, `COURIER_ENV`, `PING`, `PONG`, `NOSTR_CARRIER` and `FRAGMENT` with a recipient                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Never relayed                                  | `REQUEST_SYNC`; relay firmware's `0xA0` to `0xA3`; `ttl <= 1`; a packet whose sender or recipient is this node                                                                                                                  | This node's own announce is still handled, which is how an identity running elsewhere shows                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Relay fanout                                   | One write per neighbor per transport, on its roomiest link, a proven one before the newest (its other links on that transport if refused), plus every link no announce has bound yet; none to any link of the peer it came from | Dual-role Bluetooth leaves most pairs on two links. This node's own direct announce goes on every link, since it is what binds one. Live voice and video take the fastest link per peer instead, from their origin and at every relay, skipping the peer they came from. A source route naming this node goes to the next hop only. bitchat's fanout subset is not implemented, nor LIVE_VIDEO_V1's relay pruning (no relay to a neighbor the mesh graph shows hears the origin directly); receivers dedupe both                                                 |
| Fragment frame budget                          | `512 bytes`, or the narrowest link that carries a fragment (`112` at least)                                                                                                                                                     | ATT attribute ceiling: the whole encoded frame, not the payload                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Fragment data per frame                        | `464 bytes` at 512, the frame less `48` on a narrower link                                                                                                                                                                      | Frame budget minus header, senderID, recipientID and fragment header                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Max concurrent assemblies                      | `128`                                                                                                                                                                                                                           | In-flight fragment reassembly slots, each dropped after 30 s idle or 5 min in all. A full table evicts the one idle longest (bitchat: the oldest started)                                                                                                                                                                                                                                                                                                                                                                                                        |
| Reassembly budget                              | `8 MiB`                                                                                                                                                                                                                         | Across every assembly; past it new fragment bytes are refused and nothing is evicted                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Min non-final fragment data                    | `64 bytes`                                                                                                                                                                                                                      | An empty fragment is refused too                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Max payload length                             | per type                                                                                                                                                                                                                        | Declared and decompressed: 1280 B fragments, 4 KiB control, 8 KiB sync, 64 KiB envelopes, 128 KiB messages and unknown types, the framed-file cap for files and `NOISE_ENCRYPTED`. A public message over 65,535 bytes is still relayed and synced, but never shown                                                                                                                                                                                                                                                                                               |
| Dedup LRU size                                 | `1000 entries`                                                                                                                                                                                                                  | Seen packet keys, 16 bytes each ([section 2.3](#23-packet-id-and-source-routes)). Fragments have a second set of the same size and expiry, so file traffic cannot shorten the message window; bitchat keeps fragments out of its dedup entirely. Live voice and video have a third, `10,000` entries expiring after `150 s` (the 30 s past which a live frame is refused plus the 2-minute clock skew), so a room stream cannot shorten it either. A DM stream travels as `NOISE_ENCRYPTED`, whose type is unknown until decrypted, so it shares the message set |
| Dedup expiry window                            | `5 minutes`                                                                                                                                                                                                                     | How long a seen packet stays a duplicate                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Link write deadline                            | `1500 ms` for live voice and video, none otherwise                                                                                                                                                                              | How long a write may wait in a Bluetooth link's native queue before it is dropped unsent, chosen from the packet type so native never reads the bytes. LIVE_VIDEO_V1 sets the same deadline. A DM's live voice or video frame carries it too, inside its Noise packet                                                                                                                                                                                                                                                                                            |
| Stream relay (live voice, broadcast fragments) | `8 to 25 ms`, TTL cap `7` / `5`                                                                                                                                                                                                 | Sparse / dense (degree ≥ 6)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Live video relay                               | `8 to 25 ms`, TTL cap `2`                                                                                                                                                                                                       | 2 hops at any degree, as LIVE_VIDEO_V1 sets                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Voice jitter buffer                            | `350 ms`                                                                                                                                                                                                                        | Buffered before live playback starts                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Concurrent voice bursts                        | `8`                                                                                                                                                                                                                             | Inbound assembly cap per device                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

## 5. Gossip Sync Constants

Airhop uses bitchat's values unless noted.

| Constant                        | Airhop / bitchat                                                                                                                                                             | Notes                                                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Sync interval                   | `15 s` tick: announces, public and group messages every tick, board posts every 4th (`60 s`), one request each                                                               | bitchat: message schedule 15 s and board 60 s, checked on a 15 s maintenance timer                                       |
| Triggered sync delay            | `1 s` after a peer's first direct link binds, every round at once                                                                                                            | Then the 15 s tick. A sync reply carrying our own message is carried again, so a relaunched author can serve it          |
| Gossip cache size               | public messages `1000` / `8 MiB`; group messages `200` / `4 MiB`; board posts `200`; announces the latest per peer (at most `1000` peers)                                    | One store per kind, so one kind flooding cannot evict another's history; oldest out first                                |
| What is kept                    | accepted packets only: public messages after the signature check, board posts the store did not reject, group messages (opaque) as they arrive, announces after verification | A sync reply this node refused is advertised in its own filters, so peers stop offering it, but never served             |
| Request decode                  | refused when `m = 0` or `p` outside `1..32`                                                                                                                                  | `m = 1` with no data is the empty filter and asks for everything. Only a request that decodes spends the response budget |
| GCS filter false positive rate  | `1%` (`targetFpr = 0.01`)                                                                                                                                                    | P = ceil(log2(1/fpr)) = 7                                                                                                |
| GCS hash modulus M              | `count × 2^P`                                                                                                                                                                | Gives FPR ≈ 1/2^P per element; u32 on wire                                                                               |
| GCS filter size budget          | `400 bytes`                                                                                                                                                                  |                                                                                                                          |
| GCS hash function               | `SHA-256(packetID)[0:8]` as u63 BE (sign bit cleared)                                                                                                                        | Not SipHash                                                                                                              |
| Packet ID for GCS               | `SHA-256(type\|senderID\|timestamp\|payload)[0:16]`                                                                                                                          | 128-bit deterministic ID                                                                                                 |
| Sync scope                      | local only (ttl 0)                                                                                                                                                           | `REQUEST_SYNC` **and every response** ride ttl 0                                                                         |
| Response rate limit             | `8 per 30 s per peer`                                                                                                                                                        | Spent under the requesting link peer                                                                                     |
| Candidate max age (ANNOUNCE)    | `60 s`                                                                                                                                                                       |                                                                                                                          |
| Candidate max age (CHANNEL_MSG) | `21600 s` (6 h)                                                                                                                                                              | Also `CHANNEL_MSG_AIRHOP`                                                                                                |
| Candidate max age (BOARD_POST)  | `7 days`                                                                                                                                                                     | Backstop only; the board store owns expiry                                                                               |
| Candidate max age (GROUP_MSG)   | `21600 s` (6 h)                                                                                                                                                              | Same window as public messages                                                                                           |

`REQUEST_SYNC` is never relayed, whatever TTL it carries. It is answered only at TTL 0, from the peer bound to the link it arrived on, with a signature that verifies against the key held for that peer, and addressed to this node or to no one, and the response budget is that peer's. A request addressed to another phone is ignored. Neither Airhop nor bitchat sends a request before verifying the far side's announce, which is what binds the link. Requests are unicast for the same reason: a broadcast request has no peer to register against, so nothing it draws back could be attributed.

### 5.1 Solicited responses and the freshness window

Every packet is held to a **±2-minute** timestamp window at ingress, and is neither relayed nor acted on outside it. Gossip sync exists to replay old packets, so it needs an exemption, and the exemption is what makes the window possible at all.

- A response is sent with **`IS_RSR` set and `ttl = 0`**. Both fields are normalized out of the signing preimage, so retagging a stored packet leaves its original signature intact.
- A packet carrying `IS_RSR` is judged on that alone, fresh or not. It must have `ttl = 0`, arrive on the link bound to a peer this node sent a `REQUEST_SYNC` within the last 30 s, and be a type sync serves, within the age it is served for: announces 60 s, public and group messages 6 h, board posts 7 days. A `FRAGMENT` is allowed the board window, since bitchat stamps a reply's fragments with the time of the packet inside, and the reassembled packet is then held to its own. The flag alone is a sender's claim, while the pending request is the receiver's own record. bitchat also takes one from any peer while a broadcast `REQUEST_SYNC` of its own is open, which Airhop never sends.
- A packet without `IS_RSR` is held to the ±2-minute window whatever its TTL, except a fragment of a stream already being assembled, which only the future bound applies to. Neither kind may be dated more than the skew ahead.
- A response longer than a Bluetooth frame goes as fragments, each carrying `IS_RSR` and `ttl = 0` like the packet inside, and the window applies to the reassembled packet. A reassembled packet carrying `IS_RSR` is refused unless every fragment carried it too. It passes when it dates from no earlier than the stream's first fragment less the skew (a slow transfer of a packet stamped as it was cut), or when it passes the rule above with every fragment having arrived over the one link attributed. An old packet wrapped in fresh fragments by anyone else is refused.

**`sinceTimestamp` (TLV `0x05`)** is a coverage disclaimer, not a request boundary. It is sent **only when the filter could not cover everything held** (the store exceeded the cap, or the encoder trimmed the tail to fit 400 bytes), and names the oldest packet the filter reaches. Candidates are ordered newest-first so the covered set is a contiguous newest-prefix and the cursor is exact. Sending it unconditionally would tell every peer to withhold anything older than the requester's oldest packet, which for a device that just joined is precisely the history it came to collect.

**`fragmentIdFilter` (TLV `0x06`)** is not implemented. Airhop neither emits nor reads it. It narrows a request to specific stalled fragment streams. Without it a stalled reassembly recovers through the ordinary 15-second round instead. A peer that sends one receives a normal full response, so the omission is compatible in both directions.

### 5.2 Sync type bits

A request carries a `SyncTypeFlags` bitfield naming the types it wants, and a responder answers only with those. The field is a little-endian integer inside a length-prefixed TLV, 1 to 8 bytes with trailing zero bytes trimmed, and a bit that maps to no known type is ignored. That makes the set extensible in both directions: a peer setting a bit Airhop does not implement still gets a valid response covering the types it does.

| Bit  | Type                 | Airhop | bitchat |
| ---- | -------------------- | ------ | ------- |
| `0`  | `ANNOUNCE`           | Yes    | Yes     |
| `1`  | `CHANNEL_MSG`        | Yes    | Yes     |
| `5`  | `FRAGMENT`           | No     | Yes     |
| `7`  | `FILE_TRANSFER`      | No     | Yes     |
| `8`  | `BOARD_POST`         | Yes    | Yes     |
| `9`  | `PREKEY_BUNDLE`      | No     | Yes     |
| `10` | `GROUP_MESSAGE`      | Yes    | Yes     |
| `24` | `CHANNEL_MSG_AIRHOP` | Yes    | n/a     |

Airhop asks in rounds, each its own request with the whole 400-byte filter and its own since-cursor: one for announces, public and group messages (and bit 24) every 15 s, and one for board posts alone every 60 s. In one filter over everything, a busy room's messages would push board posts behind the cursor, where nobody offers them again. A request is sent even when its store is empty, which is how a newcomer collects the board.

**Bit 24 is Airhop-only and safe by the bitfield's own rules.** bitchat masks off every bit that maps to no known type, so a request carrying it is answered with the types bitchat does know, and bitchat never sets it. Location channels need their own bit because they do not ride `0x02`. Without one they would have no catch-up at all. It is 24 rather than 11 because bitchat's table ends at 10 and allocates forward, so 11 is the next value it would reach for. 24 also stays under 31, which the encoder needs, since `1 << 31` is negative in JavaScript.

**Bits 5 and 7 are bitchat only.** An attachment is up to 1 MiB, so serving one from sync costs about a minute (56 to 67 s at 25 to 30 ms per fragment) of exclusive radio per asking peer, against a filter sized for small, numerous items. Airhop keeps no file or fragment store for sync, never asks for either bit, and answers them with nothing. Neither side errors. A channel attachment missed while out of range is therefore not backfilled.

**Bit 9 is the one gap.** Airhop floods its own prekey bundle to each new link, and accepts and verifies bundles that reach it that way, but does not reconcile them through sync. A device that arrives after a bundle has flooded cannot pull it from a peer that still holds one, so a courier message it seals to that owner falls back to the owner's long-lived static key instead of a one-time prekey. The message is still delivered and still encrypted. What is lost is forward secrecy for that envelope. A bundle is also kept only when it verifies against a key its owner proved in a Noise session or a verified contact's key ([section 3.3](#identity-proof-0x21)), so mail to an unverified peer this phone has never held a session with falls back the same way.

Every other type is absent from both implementations' sync rounds by design. Courier envelopes are directed deposits and must not spread by gossip. Ping, pong and gateway carriers are ephemeral and would replay as unanswerable echoes. Live voice, live video and location pins are only useful in the moment. Rotating-ID presence is valid only inside its epoch, so syncing it would let a device that was never in radio range collect presence it could not otherwise observe.

## 6. Store-and-Forward (Courier) Constants

| Constant                          | Value          | Notes                                                               |
| --------------------------------- | -------------- | ------------------------------------------------------------------- |
| Courier pool size                 | `40 envelopes` | Max carried per device                                              |
| Verified-tier sub-cap             | `20 envelopes` | Verified mail cannot crowd out favorites                            |
| Envelope TTL                      | `24 hours`     | Stamped by the sender, dropped after                                |
| Expiry slack accepted             | `1 hour`       | Clock skew only; longer expiries rejected                           |
| Per-envelope size cap             | `16 KiB`       | Ciphertext ceiling; the plaintext rule below caps content far lower |
| Per-peer deposit quota (favorite) | `5 envelopes`  | Trust tier: favorite                                                |
| Per-peer deposit quota (verified) | `2 envelopes`  | Trust tier: verified or known                                       |
| Couriers per message              | `4`            | Per envelope lifetime; a message still queued after it gets 4 more  |
| Initial spray budget              | `4 copies`     | Stamped on each envelope; clamped to `8` on decode                  |
| Remote handover cooldown          | `10 minutes`   | Per envelope, toward a recipient heard only through relays          |

A carrier judges an envelope by its own limits, not the sender's. An expiry beyond `TTL + slack` is refused outright rather than clamped, so a sender that stamps longer does not get longer carriage. It gets none at all.

### 6.1 Depositing and carrying

A sender seals to the recipient's static key as it last knew it (the announce pin, else the saved contact), not to a reachability-gated lookup, since a courier exists for exactly the peer who has left. It deposits whenever no transport reaches the recipient now: with up to four directly linked couriers, each getting the full spray budget, and, while a relay is connected, as one kind 1401 drop on Nostr ([section 8](#8-identity-and-nostr-constants)).

The courier round and the drop are each renewed only once the last one has expired, since the outbox outlives an envelope by 6 days.

Every re-seal of one message, for a new courier or a retry, targets the same one-time prekey, unless the recipient's bundle is over 7 days old, when it seals to their static key instead. Airhop re-dates its own bundle every 3 days, so a pool with unused keys never ages into that fallback.

An unused key leaves the bundle 30 days after it was made and still opens for 8 days and an hour more: the last bundle to list it may be dated the day it left, a sender may seal to that bundle for 7 days, and the envelope may travel for 25 hours.

A received envelope is dated from its seal (expiry less the lifetime), never from its hand-over, so a late copy cannot bring back a cleared message.

A carrier acts on each verified announce:

- **Announce on a link a handshake proved:** hand over the peer's own mail (retired once the write lands), then spray them half the budget of anything else, once per peer, both down that link. Mail addressed to the peer is never sprayed to them. A link is proved when a Noise handshake with the peer completes over it while it is bound to them, and stays proved until it closes or its binding changes. An announce alone proves nothing: anyone in range can replay a peer's fresh one onto a link of their own.
- **Any other announce,** heard through relays or on a link not yet proved: flood the peer's own mail toward them, at most once per envelope per cooldown, and keep carrying it, because nothing acknowledges a flood. Never spray: a flood cannot confirm that a carrier took the copy, so no budget would be spent. On a direct announce the carrier then opens a handshake, or runs the session it holds again, since a session can outlive the link it was made on. Completing it proves the link and hands the mail over at once.

### 6.2 Envelope plaintext

The sealed plaintext is a **typed Noise payload**, not raw text, and this is a compatibility requirement rather than a preference: bitchat refuses any courier envelope whose plaintext is not a private message, so a raw-text envelope is carried by the mesh and then dropped by its recipient.

```text
plaintext = 0x01 || PrivateMessagePacket
PrivateMessagePacket = 0x00 || len(messageID) || messageID
                       0x01 || len(content)   || content
```

`0x01` is `NoisePayloadType.privateMessage`. Both TLV lengths are 1 byte, so **messageID and content are each capped at 255 bytes** (UTF-8 bytes, not characters) in Airhop and bitchat, and both return nothing rather than truncating. A message too long to encode has no courier representation anywhere and stays in the sender's outbox instead.

bitchat also defines extended content, `0x02 || len16(content) || content` with a big-endian 2-byte length of at most 16,000 bytes. It sends that only in a Nostr DM, and only for a `[bitchat-media:v1:...]` marker past 255 bytes. Airhop sends it under the same two conditions, decodes it on every path, and refuses a second message ID or content field. Both clients refuse an empty message ID.

The message ID is what makes the rest work. Spray-and-wait puts several copies on the mesh by design, and the sender seals afresh on each later pass, so no envelope-derived identity can collapse them. The recipient dedupes on the sender's ID, and because it has one to name, it can acknowledge the message and later mark it read.

### 6.3 Recipient tag and seal

| Constant                 | Value                                                                                   | Notes                                                   |
| ------------------------ | --------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Recipient tag derivation | HMAC-SHA256(key=noiseStaticKey, msg=`"bitchat-courier-tag-v1"` \|\| epochDay_BE4)[0:16] | epochDay = floor(unixSec/86400) as u32 BE               |
| Seal prologue, v1        | `"bitchat-courier-v1"`                                                                  | Sealed to the recipient's static key                    |
| Seal prologue, v2        | `"bitchat-prekey-v2"` \|\| prekeyID_BE4 \|\| recipientStaticKey                         | Sealed to a one-time prekey; binds its ID and its owner |

The Noise X seal mixes its prologue into the transcript before the recipient's key. The two must match or nothing opens, so the prologue is chosen by the envelope's prekey ID TLV on both sides, and a v2 envelope opened against another prekey ID, or by anyone but the recipient it was sealed for, fails. Binding the recipient stops someone who lists another person's prekey as their own from passing on mail they were sent as if it had been written to that person.

Every constant above is pinned in machine-readable form in [`courier-test-vectors.json`](courier-test-vectors.json), so a second implementation can be written against this section without reading Airhop's source. Airhop's tests read their expected values out of that file, so a drift between the two fails CI. The seal itself is pinned by [`courier-seal-vectors.json`](courier-seal-vectors.json): reference seals made with the Python `noiseprotocol` package (a spec implementation, not Airhop's) from fixed keys and bitchat's prologues, one to the static key and two to prekeys. The test opens each one.

> [!WARNING]
> **The courier tag is not unlinkable, and this is inherited from bitchat rather than chosen.** The HMAC key is the recipient's **public** Noise static key, which every announce broadcasts in the clear. Anyone who has heard one announce can compute that peer's tags for any day, past or future, and follow their mail across days. bitchat documents the same flaw in its own implementation, and notes that its whitepaper's claim that couriers cannot link mail across days does not hold.
>
> Airhop keeps the derivation byte for byte because changing it alone breaks courier interop with bitchat for no gain: every carrier on both sides would have to change together. Fixing it means a v2 tag keyed on a shared secret, agreed across implementations. Until then, do not describe courier mail as unlinkable.

## 7. Cryptographic Constants

| Constant                      | Value                                                                                                                                                                                                                         |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Noise XX algorithm string** | `Noise_XX_25519_ChaChaPoly_SHA256`                                                                                                                                                                                            |
| **Noise X algorithm string**  | `Noise_X_25519_ChaChaPoly_SHA256`                                                                                                                                                                                             |
| DH function                   | Curve25519 (X25519)                                                                                                                                                                                                           |
| AEAD cipher                   | ChaCha20-Poly1305                                                                                                                                                                                                             |
| Hash function                 | SHA-256                                                                                                                                                                                                                       |
| Noise static key type         | X25519 (32-byte scalar)                                                                                                                                                                                                       |
| Signing key type              | Ed25519                                                                                                                                                                                                                       |
| Peer ID derivation            | `hex(SHA-256(noiseStaticPubKey)).slice(0, 16)`                                                                                                                                                                                |
| Noise transport replay window | `1024` nonces                                                                                                                                                                                                                 |
| Noise session rekey           | At `21.6 h` of age (90% of `24 h`), polled every `60 s`. Between Airhop phones the lower peer ID starts it; the higher only at `24 h`                                                                                         |
| Replaced session kept         | `60 s`, receive only, with the ratchet bound to it, and longer while a fragmented packet from that peer is still arriving                                                                                                     |
| Rekey switch                  | Toward a peer that proved bit 26, the initiator sends under the new session once anything from the peer decrypts under it (normally its `0x21`), or after `5 s`, resending msg3 and its `0x21` first. Toward bitchat, at once |
| Nostr DM encryption           | bitchat `nip44-v2`, see below                                                                                                                                                                                                 |

### 7.1 The Nostr DM construction is NOT the published NIP-44

bitchat labels its relay-DM encryption `nip44-v2`, and the name is misleading: it is a bitchat-specific construction, not the registered [NIP-44](https://github.com/nostr-protocol/nips/blob/master/44.md). The differences are load-bearing:

|              | Published NIP-44 v2                        | bitchat `nip44-v2` (and Airhop)                |
| ------------ | ------------------------------------------ | ---------------------------------------------- |
| Cipher       | ChaCha20 + HMAC-SHA256                     | XChaCha20-Poly1305 (AEAD, 24-byte nonce)       |
| Key schedule | HKDF extract then expand, per-message salt | Single-step HKDF, `info = "nip44-v2"`, no salt |
| ECDH output  | x-coordinate only                          | COMPRESSED point, 33 bytes                     |
| Padding      | Padded to a power-of-two bucket            | None                                           |
| Framing      | base64, version byte inside the payload    | `"v2:"` prefix plus base64url                  |

**Airhop implements bitchat's construction on purpose, and must keep doing so.** The Nostr event signature covers the encrypted content, so byte-identical output is the whole of DM interoperability. bitchat also speaks the published NIP-44 v2, but learns each npub's mode from what that npub sends it and answers in kind, so Airhop sends the legacy construction only and a bitchat phone keeps answering it in legacy. Airhop opens both: a layer whose content starts `v2:` is legacy and anything else is NIP-44 v2 (through nostr-tools), held to bitchat's checks for that mode (every outer `p` tag names us, the seal has no tags, and the rumor is unsigned and names only us).

The envelope around it **is** NIP-17-shaped: kinds 13, 14 and 1059 in [section 8](#8-identity-and-nostr-constants) carry their standard meanings, and the gift-wrap layering is the one NIP-17 describes. Only the encryption inside each layer diverges, so "NIP-17 gift-wrap" elsewhere in these docs is accurate about the structure and excludes the cipher. Inside the rumor, the content is bitchat's `bitchat1:` envelope around a Noise inner payload ([section 3.3](#33-noise-inner-payload-types)).

An implementer who reads "NIP-44" and reaches for a standard library to send moves a bitchat peer onto NIP-44 for every later reply, silently at both ends.

**Plain NIP-17 from other Nostr clients.** A DM whose rumor carries no `bitchat1:` envelope is shown as text under the sender's npub, keyed by the rumor ID, with no receipts either way. It is dropped when empty, over 16 KiB, prefixed `verify:`, or a copy of our own. A reply to a Nostr-only sender whose last DM was plain goes as their client reads it: the published NIP-44 v2 in both layers, a rumor naming the recipient in a `p` tag with its `id` and the text bare, the seal and wrap backdated up to 2 days (NIP-59). It carries no timer or reaction and expects no receipt, so a relay taking it settles it, and a retry keeps the rumor's time, so its `id` holds. A `bitchat1:` DM from the same npub turns replies back to bitchat's form. A sender known as a mesh peer keeps bitchat's form throughout.

### 7.2 Forward-secret internet DMs between Airhop phones

A gift wrap is encrypted to the recipient's long-term key, and relays keep it. So between Airhop phones the `bitchat1:` envelope goes sealed to a key the recipient handed over and later deletes, inside the unchanged gift wrap. The scheme is Signal's prekeys ([X3DH](https://signal.org/docs/specifications/x3dh)), adapted to a serverless app. Relays see the same kinds and tags, though a sealed message pads to its own sizes, so a relay that reads sizes can tell an Airhop pair's messages from bitchat's.

bitchat peers keep getting bitchat's form. The sealed form covers messages between phones that have proven Airhop to each other in a session. A contact known only from a card gets bitchat's form until they meet, and receipts, key batches and a message sent with no key under a week old always do.

- **Keys.** One-time keys, three a batch, are used once and deleted as they open. A last-resort key is reused, replaced weekly and deleted 15 days after it was made, the most a later leak exposes.
- **Key lifetimes.** A sender seals to a key for a week after it arrived (one-time) or was made (last resort). An unused one-time key is kept 22 days, to outlast that week, the week a batch may wait on relays and the inbox's week. A new batch replaces what its contact held, so the keys handed them before are retired, kept 2 days for mail already sealed to them. A contact holds at most one batch unused and one retired, so none crowds out the rest.
- **Pool.** 72 one-time and 3 last-resort private keys fit four keychain values. A key a contact may still seal to is never evicted for another's: a contact that finds the pool full is handed the last-resort key alone.
- **Batch** (`0x57`). `[1][flags u8][issuedAt u64][lastResort: id u32, pub 32, createdAt u64][n u8][n x (id u32, pub 32)][Ed25519 sig 64]`, signed over `"airhop-dm-prekeys-v1" || recipient peer ID || body`. Flag bit 0 asks the recipient to send its queued mail to the issuer again. Handed to one contact only (a saved contact, or a peer a DM has passed with), inside the session with the Nostr key (`0x54`) or inside a gift wrap, never broadcast or published, so no stranger can spend them.
- **Checking a batch.** Verified against the issuer's signing key, or the key their last batch was checked against, which outlives a relaunch. `issuedAt` rises with every batch its issuer hands out, and one issued no later than the batch held is refused, so a copy that waited on a relay cannot roll a contact back to retired keys (unless the held one is dated ahead of the recipient's clock, which would otherwise shut out an issuer whose clock ran ahead once).
- **Seal.** `"airhop1:" + base64url([kind u8: 0 one-time, 1 last resort] [id u32][Noise X seal])` as the rumor content, Noise X with prologue `"airhop-dm-prekey-seal-v1"` from the sender's static key, over `[len u16][bitchat1 envelope][zeros]` padded to 256, 512, 1,024 or 2,048 bytes. The seal's static key names the sender's peer ID, and a one-time key opens only for the peer it was handed to. The npub is bound to that peer, since the same person signed the gift wrap's seal, and this overrides any peer that had only claimed the npub. A key is spent only once its seal has opened, so naming key ids spends nothing.
- **Choice.** An unused one-time key under a week old, else the last-resort key while under a week old, else the long-term key. Every send, a retry included, takes its own key.
- **Top-ups.** After acknowledging a message, the recipient sends a batch: when the sender holds fewer than two one-time keys under a week old (and the pool has one to spare), or at once when the message came under the long-term key, which says the sender holds no key. At most every 10 minutes per contact over the internet.
- **Failure.** A message sealed to a key no longer held is not opened and gets no receipt. The recipient answers with a batch flagged to resend, and the sender's outbox sends it again under the new keys. It answers even a sender not yet proven to run Airhop, since only Airhop seals, so a phone that lost its keys can still ask for the message again. A peer whose identity changed, or who was blocked or deleted, loses the keys held for them. A device transfer makes new ones, and the panic wipe clears both stores.

## 8. Identity and Nostr Constants

| Constant             | Value                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nostr public key     | secp256k1 pubkey (hex), derived via HKDF-SHA256 from the Ed25519 signing key (info=`"airhop-nostr-key-v1"`)                                                                                                                                                                                                                                                                           |
| Nostr channel kind   | `20000` (geohash channel message), with no proof of work                                                                                                                                                                                                                                                                                                                              |
| Nostr presence kind  | `20001` (geohash heartbeat: a `g` tag and an empty body, sent to the cell's geo relays, skipped when it has none, and only while the app is on screen)                                                                                                                                                                                                                                |
| Nostr DM rumor kind  | `14` (NIP-17 unsigned inner event; refused unless a well-formed kind 14 whose `pubkey` is the seal's signer)                                                                                                                                                                                                                                                                          |
| Nostr seal kind      | `13` (NIP-17 seal, signed by the real sender, encrypts the rumor to the recipient)                                                                                                                                                                                                                                                                                                    |
| Nostr gift wrap kind | `1059` (NIP-17 outer envelope, signed by an ephemeral key). Ours are randomized ±15 min. Inbound `since` reaches 48 h 15 min past the rumor lookback (NIP-17 backdating)                                                                                                                                                                                                              |
| DM relay list kind   | `10050` (NIP-17; a `relay` tag per default DM relay, `wss://` only, at most 8, empty content, signed by the main key). Sent when relays connect and the account or its relays changed since a relay last accepted it; senders' lists are not read                                                                                                                                     |
| Location note kind   | `1` (a board post mirrored to a cell's relays, with a NIP-40 expiry matching the post; a permanent note has no expiry and no mesh copy). A received reply (an `e` tag that is not a mention), a media note (`imeta`) or an empty note is hidden and never notifies, and a received `urgent` tag is ignored. A deletion (kind `5`) carries the cell's `g` tag, as bitchat filters them |
| Nostr courier drop   | `1401` (store-and-forward envelope; `#x` tag = recipient tag hex; NIP-40 expiry). Fetched 24 h back, `limit` 100                                                                                                                                                                                                                                                                      |
| Blossom upload auth  | `24242` (BUD-02; `t` = `upload`, `x` = the blob's SHA-256, a 5-minute `expiration`, content `Upload blob`, signed by a key made for that one request)                                                                                                                                                                                                                                 |
| Nutzap event kind    | `9321` (NIP-61; `proof` tag per proof, with `dleq` including `r` when the mint issued one; `u` = mint; `unit`, default sat). Airhop subscribes with `#p` and `#u` (the mints it holds)                                                                                                                                                                                                |
| Wallet info kind     | `10019` (NIP-61; `mint`, `relay`, `pubkey`: an x-only key is locked to as `02` + key). The newest by `created_at`, then lowest id, is used; an unparseable newest one means none. Units listed after a mint URL decide where a nutzap may go (a mint listed only for other units is skipped); a mint listing none takes any                                                           |
| Channel precisions   | `#block` 7, `#neighborhood` 6, `#city` 5, `#province` 4, `#region` 2 geohash characters                                                                                                                                                                                                                                                                                               |
| Presence precisions  | 5, 4 and 2 only; never 6 or finer, which would place the phone to within about a kilometer. The one exception is opt-in: a mesh bridge's heartbeat names its 6-character rendezvous cell, and is sent only while the app is on screen                                                                                                                                                 |
| Contact card         | `airhop:v1/` then base64url(`card \|\| sig`), the same string for a QR, a link and a pasted code: the binary card, then a 64-byte Ed25519 signature by the card's own signing key over `"airhop-contact-card-v1" \|\| card`. Without it anyone could swap the Nostr key in a real person's card. Unsigned, failing or with bytes after the card, it is refused. Airhop only           |
| Bridge cell          | 6 characters (about 1.2 km), the rendezvous a mesh bridge publishes `#bluetooth` into; it also listens to the 8 cells around it                                                                                                                                                                                                                                                       |

Airhop publishes no NIP-60 wallet events (kinds 17375, 7375 and 7376), so no redemption record follows a claimed nutzap: history stays on the phone, and a claimed proof is spent at the mint, which refuses it a second time.

DMs, location DMs and courier drops go only to the default DM relays, so they count as routable only while one of those is live (`isDMConnected`). The gateway capability, the connection banner and the bridge need any live relay (`isConnected`).

Relay sign-in (NIP-42, kind `22242`) happens only after a refusal starting `auth-required:`, with the key the operation belongs to: a cell's key for its own traffic, the main key for the DM inbox, a single-use key for a gift wrap or courier drop, and none for anything else. One key per relay connection. Challenges over 4,096 characters are not signed. Client and relay only, so no peer sees it.

Inbound public messages are flood limited: per sender 5 at once, then 1 a second, and per normalized text 3 at once, then one every 2 s. A quoted reply is keyed by its parts (sender, snippet and body), so replies to one message do not share a text bucket, and a bare reaction spends only its sender's. Sync replies and a channel's join replay are exempt.

## 9. bitchat Wire Compatibility Table

| Field                         | Airhop                    | bitchat                   | Must match          |
| ----------------------------- | ------------------------- | ------------------------- | ------------------- |
| Service UUID                  | `F47B5E2D...`             | `F47B5E2D...`             | Yes                 |
| Characteristic UUID           | `A1B2C3D4...`             | `A1B2C3D4...`             | Yes                 |
| Packet version                | `2` (decodes `1`)         | `1` and `2`               | Yes                 |
| TTL default                   | `7`                       | `7`                       | Yes                 |
| Fragment frame size           | `≤512`, or the link limit | `≤512`, or the link limit | Yes                 |
| Fragment signed               | no                        | no                        | Yes                 |
| Peer ID format                | SHA-256 slice 16          | SHA-256 slice 16          | Yes                 |
| Noise XX cipher suite         | `25519_ChaChaPoly_SHA256` | `25519_ChaChaPoly_SHA256` | Yes                 |
| Packet types `0x50+`          | Airhop extensions         | Relayed, not interpreted  | Safe                |
| Packet types `0xA0` to `0xA3` | Airlink's, never relayed  | Relayed as unknown        | Safe: sent at TTL 0 |

## 10. Relay Nodes

A bare relay node extends an Airhop mesh with no change to this repository and nothing on either phone knowing it is there. Forwarding consults no peer registry and verifies no signature, so **a relay needs no standing with anyone**: it is handed bytes, reads the header, and puts them back on the air.

Airhop's relay node is Airlink: an ESP32 on solar power, built against this specification, a full peer (Noise XX, courier mailbox, gossip sync) with a LoRa trunk between nodes that carries text.

The rules below are the least any relay must keep, and all a bare repeater does:

| Rule            | Value                                                                                                                                                       |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Forward         | Every unseen packet, on every link but the arrival one                                                                                                      |
| TTL             | Decrement before forwarding; drop at `ttl <= 1`                                                                                                             |
| Dedup           | On every field but TTL and `IS_RSR` ([section 2.3](#23-packet-id-and-source-routes)), so a ring forwards each packet once and an altered copy hides nothing |
| Malformed frame | Drop, never fail                                                                                                                                            |

A relay never relays a packet it reassembled or decrypted. Fragments are forwarded individually. A bare repeater reassembles and decrypts nothing. A peer relay ([section 10.1](#101-two-kinds-of-relay)) also checks `LEAVE`, `FILE_TRANSFER`, `VOICE_FRAME`, `VIDEO_FRAME` and `BOARD_POST` before relaying them, as the phones do ([section 3.6](#36-some-types-are-verified-before-they-are-relayed)). It reassembles only what it keeps for sync or holds as courier mail, and decrypts only what is addressed to it.

Airlink departs from Airhop's phones in three places:

- **Directed traffic.** A directed packet with no source route goes only to the recipient's link when the recipient is its neighbor, where a phone floods it.
- **Announce timestamps.** Once its clock is confirmed it takes an announce dated up to 15 minutes from it, not 2, so a phone a few minutes off still binds and gets its mail.
- **Stale packets.** It relays a packet outside the freshness window ([section 5.1](#51-solicited-responses-and-the-freshness-window)), acting on none, since its time may rest on one phone's word or on other nodes'.

### 10.1 Two kinds of relay

A bare repeater holds no keys and announces nothing. It stays out of every roster, which costs it nothing, because forwarding never required standing.

A peer relay holds a Noise identity and announces like anybody else, which is what lets it take part in gossip sync and carry courier mail rather than only repeating what it hears. The cost is that it lands in every phone's peer list looking like a person nobody can message.

Airlink takes the second shape and marks its firmware and relay role using ANNOUNCE TLVs outside the range Airhop or bitchat assigns:

| TLV    | Length | Meaning                                         |
| ------ | ------ | ----------------------------------------------- |
| `0xB0` | 4      | Firmware version, a big-endian u32              |
| `0xB1` | 1      | Flags. Bit 0 dedicated relay; the rest reserved |

The version packs `major << 16 | minor << 8 | patch`, so 1.0.0 is `0x00010000`. Airhop shows it on a relay's sheet as `major.minor.patch`, and skips a `0xB0` of any other length. It reads bit 0 of `0xB1` and, for as long as a node's announces keep arriving (nothing about it is stored), treats it as equipment rather than a person:

- Drawn with a radio tower in place of the avatar, wherever a peer is drawn
- An explanation in place of the Message and Send ecash actions, and no Verify, Pay, Ring grant, attachments or voice in a conversation opened with one
- Left out of every count of people and every list of recipients: the nearby alert, the new-peers dot, the widget and background notice, the room counts, mentions, group members and ecash recipients
- Never saved as a contact

A relay still counts wherever the question is reach rather than people: it is drawn on the radar, carries routes and courier mail, answers sync and mesh pings, and keeps the "no local peers" banner down.

**The flag decides presentation and nothing else.** It sits inside the signed payload, but a node signs its own announce, so any device can claim to be a relay. The claim only takes the claimant out of other phones' counts and alerts and removes the actions aimed at it, and a device that wants to go unnoticed can already stay silent, so there is nothing to gain by making it falsely. Airlink states the same contract where it writes the byte. Never let this flag gate a capability, a trust decision or a routing choice.

Airhop reads `0xB0` and `0xB1` and never writes either. A phone that claimed to be a relay would hide its own Message button on every other device.

No bit may ever claim authority, a clock source above all. A node signs its own announce, so anyone can claim it, and a device that set the time for the mesh could push every phone outside the ingress window. Airlink sets bit 0 only. It takes its time from the phones it links to directly, and from other nodes only while no phone is near, and never lets time from nodes alone expire mail.

### 10.2 Announces travel first

A relay does not make two strangers reachable. It makes their announces reachable, and delivery follows. A public message is verified against a signing key learned from an ANNOUNCE, so one sent before that announce has propagated is dropped at the far end. This is correct behavior and reads as a delivery bug in the field.

The relay simulation (`src/__tests__/simulation/scenarios/relay.test.ts`) pins the forwarding rules against a relay that holds no keys and never announces: delivery through one relay, discovery without the relay entering the roster, a two-relay chain with no person between, a three-relay ring forwarding each packet once, and a private message crossing a node that cannot read it. That is the bare shape on purpose, because it is the weakest thing Airhop has to work with. A peer relay is an ordinary peer to everything upstream of the roster: the `0xB0` and `0xB1` handling is covered by the announce manager's unit tests, and end to end, from a real announce to the roster, by mesh ingress scenario MI06. No simulation here runs a LoRa link. The trunk is Airlink's to test.

## 11. Device Transfer

Moving an identity to a new phone (see [ARCHITECTURE.md, Moving to a new phone](ARCHITECTURE.md#moving-to-a-new-phone)). Not part of the mesh: it runs over one TCP connection between two phones on the same local network, never touches a BLE link, and no bitchat node ever sees it. Airhop-only, so it is versioned on its own and changes nothing in sections 1 to 10.

### 11.1 The code

The new phone's QR code. Its own scheme rather than a path under `airhop:`, so a system camera has nothing to open.

```text
airhop-move:v1/<base64url>

[0]          u8      version (1)
[1 to 2]     u16-BE  TCP port
[3 to 34]    bytes   X25519 public key, one-time, generated for this screen
[35 to 50]   bytes   token, 16 random bytes
[51]         u8      address count, 1 to 4
[52 to end]  bytes   IPv4 addresses, 4 bytes each
```

Addresses rather than an mDNS name: nothing about a transfer is advertised on the network, and a hotspot host that answers no multicast still works.

The old phone dials an address only if it lies on the subnet (address and prefix length, /8 or longer) of one of its own local interfaces: Wi-Fi, a hotspot, USB tethering or Ethernet. Anything else fails as unreachable before any packet is sent, so a code cannot point the old phone across the internet. Native reports the subnets, and TypeScript makes the decision.

### 11.2 Framing and handshake

TCP frames are the LAN transport's: a 4-byte big-endian length, then the bytes, an empty frame as the heartbeat ([section 1.2](#12-lan-identifiers)). The transfer has its own listener, apart from the mesh's, and its service type is never published.

`Noise_XX_25519_ChaChaPoly_SHA256`, the old phone initiating with its identity's Noise static key, the new phone responding with the key in the code. The prologue is `"airhop-move-v1" || token`, so a party that did not read the code fails at message 2. The old phone refuses a session whose remote static key is not the one it scanned. The new phone takes the remote static key as the identity arriving, and refuses a bundle whose Noise private key does not derive it.

Both phones then show six words from `SHA-256("airhop-move-sas-v1" || handshakeHash)`, rendered with the safety code's word lists and never translated. The handshake hash differs across any two sessions, so a third phone that read the code and connected first shows words the real old phone never shows.

### 11.3 Messages

Inside the session, each transport message is `[type: u8][body]`.

| Type   | Name     | Direction | Body                                                             |
| ------ | -------- | --------- | ---------------------------------------------------------------- |
| `0x01` | OFFER    | old → new | UTF-8 JSON: `format` (1), `appVersion`, `history`, `sections`    |
| `0x02` | CHUNK    | old → new | Up to 32 KiB of the section stream                               |
| `0x03` | END      | old → new | Empty                                                            |
| `0x04` | COMMIT   | new → old | SHA-256 of the OFFER body, 32 bytes                              |
| `0x05` | RELEASED | old → new | `[keysDestroyed: u8]`                                            |
| `0x06` | ABORT    | either    | `[reason: u8]`: 1 canceled, 2 incompatible, 3 storage, 4 invalid |
| `0x07` | CONFIRM  | new → old | Empty                                                            |

CONFIRM is sent once the person on the new phone says the words match. The old phone sends OFFER only after both that and its own Transfer tap, in either order: an early CONFIRM is held, not refused, and nothing is frozen while either person decides. The new phone treats any message other than ABORT before its own confirm as invalid. A decline there sends ABORT (canceled), closes that connection, and replaces the code's key and token, since whoever answered has read it.

Each offered section is `{ name, size, sha256 }`, and the stream is the sections concatenated in offer order. At most 32 sections and 256 MiB. Names are `mmkv:<partition>` (a JSON object of that partition's keys and string values), `wallet` (the wallet's persisted state, decrypted) and `secret:<item>` (a keychain item's value). A receiver refuses a name it does not know, and an offer from a newer app version than its own.

The receiver writes nothing before END, commits only after reading everything back, and the sender erases itself only on a COMMIT whose digest matches what it offered. An ABORT is honored only before the commit.
