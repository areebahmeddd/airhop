# bitchat Reference

How bitchat works, for Airhop contributors who need to match or compare against it. Everything here describes bitchat, not Airhop. For Airhop's own design see [ARCHITECTURE.md](../spec/ARCHITECTURE.md), and for its wire constants [PROTOCOLS.md](../spec/PROTOCOLS.md).

**Checked against:** bitchat 2.2.0  
**Scope:** bitchat and the georelays toolchain  
**Whitepaper:** version 2.2.0 (December 2026), `WHITEPAPER.md` in the bitchat repository

## Table of Contents

1. [Project Vision and Core Philosophy](#1-project-vision-and-core-philosophy)
2. [High-Level Architecture](#2-high-level-architecture)
3. [Transport Layer 1: Bluetooth LE Mesh](#3-transport-layer-1-bluetooth-le-mesh)
4. [Transport Layer 2: Nostr (Internet)](#4-transport-layer-2-nostr-internet)
5. [Identity and Cryptography](#5-identity-and-cryptography)
6. [Store-and-Forward System](#6-store-and-forward-system)
7. [Channel Types and Routing Logic](#7-channel-types-and-routing-logic)
8. [Media Support: What Really Works](#8-media-support-what-really-works)
9. [What Works Offline](#9-what-works-offline)
10. [Privacy and Security Model](#10-privacy-and-security-model)
11. [Gaps and Future Work](#11-gaps-and-future-work)
12. [Codebase Walkthrough](#12-codebase-walkthrough)
13. [Technology Stack Summary](#13-technology-stack-summary)
14. [Georelays Infrastructure](#14-georelays-infrastructure)

## 1. Project Vision and Core Philosophy

bitchat is a **decentralized, peer-to-peer messaging application** designed for secure, private, censorship-resistant communication that works **with or without the internet**. Its closest cultural reference is IRC, but implemented entirely without servers, accounts, or phone numbers.

### 1.1 Core Beliefs

- **No accounts.** Identity is a cryptographic key pair stored in the device Keychain; nothing registers anywhere.
- **No central server.** There is no bitchat server. Messages travel device-to-device.
- **Erasable by design.** bitchat keeps conversation history on disk, encrypted, and can be set to keep it in memory only. Everything the store-and-forward stack persists is sealed ciphertext or already-public broadcast traffic, and the panic wipe (section 10.5) erases all of it. Accepted images and voice notes are the exception: they are written to disk unsealed, under the platform's data protection and a storage quota.
- **Censorship resistance.** Because there is no infrastructure to take down, the network cannot be "turned off."
- **Emergency use.** Works in protests, natural disasters, remote areas: any situation where internet infrastructure has failed.

The tagline: _"the side-groupchat."_

## 2. High-Level Architecture

```text
┌─────────────────────────────────────────────────────────────────┐
│                          APPLICATION LAYER                      │
│  Public Chat │ Private DMs │ Location Channels │ Voice Notes    │
└─────────────────────────────┬───────────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │   MessageRouter   │  ← decides which transport
                    └──────┬────────────┘    to use for each message
                           │
          ┌────────────────┴────────────────┐
          │                                 │
 ┌────────▼─────────┐             ┌─────────▼────────────┐
 │  BLE Mesh        │             │  Nostr Transport     │
 │  (Transport 1)   │             │  (Transport 2)       │
 │  - GATT Central  │             │  - NIP-17 gift-wrap  │
 │  - GATT Periph.  │             │  - hundreds of relays│
 │  - TTL=7 flood   │             │  - Tor by default    │
 │  - Noise XX E2E  │             │  - Geohash channels  │
 └──────────────────┘             └──────────────────────┘
          │                                 │
          └──────────── Store & Forward ────┘
                  ┌──────────────────────┐
                  │  Sender Outbox       │  24h, 100 msgs/peer
                  │  Courier System      │  physical carry
                  │  Gossip Sync         │  GCS filter reconcile
                  │  Nostr Mailboxes     │  24h inbox window
                  └──────────────────────┘
```

### 2.1 Dual Transport Model

bitchat runs **two fully independent transports in parallel** under a unified `Transport` protocol interface:

| Transport | Medium            | Internet? | Scope           | Encryption                   |
| --------- | ----------------- | --------- | --------------- | ---------------------------- |
| BLE Mesh  | Bluetooth LE 4.0+ | No        | Local multi-hop | Noise XX (forward-secret)    |
| Nostr     | TCP/WebSocket     | Yes       | Global          | NIP-17 gift-wrap (XChaCha20) |

The `MessageRouter` picks one per message, in the order section 7.2 gives.

## 3. Transport Layer 1: Bluetooth LE Mesh

### 3.1 How BLE Mesh Is Built

Every device operates as **both a GATT Central and a GATT Peripheral simultaneously**. This dual-role design means:

- As a **central**: it scans for and connects to nearby peripherals.
- As a **peripheral**: it advertises itself and accepts connections from nearby centrals.

```text
Service UUID:  F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C  (mainnet)
               F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5A  (testnet/debug)
Characteristic UUID: A1B2C3D4-E5F6-4A5B-8C9D-0E1F2A3B4C5D
```

No pairing, no Bluetooth bonding, no user prompts; just open GATT writes.

### 3.2 Packet Format

Every BLE packet is a compact big-endian binary structure:

```text
┌───────┬──────┬─────┬───────────┬───────┬──────────┬───────────┬───────────┬─────────┬─────────┬───────────┐
│version│ type │ TTL │ timestamp │ flags │  length  │ sender ID │ recip ID? │ route?  │ payload │signature? │
│1 byte │1 byte│1byte│  8 bytes  │1 byte │ 2 or 4 B │  8 bytes  │  8 bytes  │ 1 + 8n  │variable │ 64 bytes  │
└───────┴──────┴─────┴───────────┴───────┴──────────┴───────────┴───────────┴─────────┴─────────┴───────────┘
```

- The fixed header is 14 bytes in version 1 (two-byte length) and 16 in version 2 (four-byte length).
- Flags: `0x01` recipient present, `0x02` signature present, `0x04` compressed, `0x08` source route present (version 2 only), `0x10` `IS_RSR` (a sync reply).
- **Version 2** packets may carry an explicit **source route**: a hop count and that many 8-byte peer IDs.
- **Signatures** (Ed25519) cover the packet re-encoded with TTL 0 and `IS_RSR` clear, so relays can change both without invalidating them.
- Only Noise packets (`noiseHandshake`, `noiseEncrypted`) are **padded** on the air, so a ciphertext's length does not reveal its plaintext's. They are padded with PKCS#7 to the smallest multiple of 256 bytes up to 2,048, with no headroom. Every other type goes out at its natural size.
- The **signing preimage** is padded by a different rule from the wire: to 256, 512, 1,024 or 2,048 bytes with 16 bytes of headroom. bitchat also accepts a signature over the 256-byte stride, which two of its own earlier releases signed.
- **Raw [DEFLATE](https://datatracker.ietf.org/doc/html/rfc1951) compression** (`COMPRESSION_ZLIB`) is applied to a payload of 100 bytes or more unless it looks already compressed or encrypted. A compressed payload is preceded by its original size.
- **Receivers cap each packet's decoded payload by type**, compressed or not: about 1.13 MiB for `fileTransfer` and `noiseEncrypted`, 128 KiB for messages and groups, 64 KiB for courier and carrier envelopes, 8 KiB for `requestSync`, 1,280 bytes for a fragment and 4 KiB for other control types. A declared expansion above 1032:1 is rejected, or above 32:1 for `fileTransfer` and `noiseEncrypted`, and the encoder leaves those types uncompressed rather than exceed it.

### 3.3 Controlled Flood Routing

Messages propagate through a **deterministic controlled flood** (not pure flooding, not routing tables):

**TTL (Time-To-Live):**

- Packets originate with **TTL = 7** (7 hops maximum).
- Dense graphs (≥ 6 links): broadcast TTL clamped to 5.
- Mid-size graphs (3 to 5 links): clamped to 6, or 7 for announces and urgent board posts.
- Thin chains (≤ 2 links): relay at full incoming TTL depth.
- Directed traffic (handshakes, private messages): relayed with TTL − 1.

**Deduplication (Seen-Set):**

- LRU cache of **1,000 entries** with **5-minute expiry**.
- Keyed on: sender + timestamp + type + payload digest.
- bitchat **cancels** a scheduled relay when a duplicate arrives first from another relay, once more than two peers are connected.

**Jitter:**

- Broadcast relays wait a **random 10–220 ms** before re-sending, wider as the link count grows (10–40 ms at two links or fewer, 100–220 ms at ten or more). Handshakes wait 10–35 ms, other directed traffic 20–60 ms, and fragments and voice frames 8–25 ms.
- This lets duplicate suppression win; the first copy silences retransmits.

**Fanout Subsetting:**

- Broadcast messages go to a **deterministic, message-ID-seeded subset** of about log₂(links) + 1 links rather than all of them.
- Announces, fragments, sync requests, voice frames and gateway carriers use **full fanout** (all links).
- The ingress link is always excluded (split-horizon rule).
- Directed traffic (handshakes, DMs, courier envelopes) always uses full targeted fanout.

### 3.4 Source Routing

Announcements carry up to **10 direct-neighbor IDs**, giving each node a **shallow topology map** (60 s freshness). When a bidirectional path of at most 4 intermediate hops is confirmed, packets are source-routed along it. If no confirmed path exists, or if a route fails, delivery falls back to flooding.

### 3.5 Fragmentation

Packets exceeding the link MTU are split into **469-byte fragments**:

- Each fragment carries a 13-byte header: an 8-byte fragment ID, a two-byte index, a two-byte total and the original packet type.
- Fragments relay independently through the mesh.
- Reassembly happens at each receiving node (up to **128 concurrent assemblies**, **30 s timeout** from the last fragment received). All assemblies share 16 MiB, and each is capped at the largest frame its claimed type can decode from. A fragment whose inner type is itself a fragment is dropped, a reassembled `IS_RSR` packet is accepted only when every fragment carried `IS_RSR`, and a fragmented `REQUEST_SYNC` is taken only at TTL 0 and without `IS_RSR`.

The default figure is sized so a fragment and its header fit a 512-byte write. A packet too long for its link is cut to that link's write limit less 43 bytes instead, so on a link that negotiated more than 512 its fragments are larger, and a fragment is never cut into fragments again. The chunk size is the sender's choice, since a receiver reassembles by index. Airhop derives its own from the frame budget; see [PROTOCOLS.md](../spec/PROTOCOLS.md#34-fragmentation-the-budget-is-the-frame).

### 3.6 Presence and Discovery

- **Signed announcements** propagate multi-hop.
- Announcement cadence: every **4 s when isolated**; once connected, every **15 s ± 4 s**, or **30 s ± 8 s** in a dense graph (≥ 6 links).
- A verified announce retains a peer as _reachable_ for **60 seconds** after last contact (45 seconds for an unverified one).
- Connection scheduling is **RSSI-gated**: only connect when signal strength is strong enough.

### 3.7 Battery Management

bitchat picks its scanning mode by these rules:

- **Continuous scan** when there was recent traffic, or the app is in the background (CoreBluetooth coalesces background scans itself).
- **Duty cycle** when the app is active and idle, alone or connected: 5 s on and 10 s off, or 3 s on and 15 s off in a dense graph.
- Low Power Mode tightens the idle duty cycle further.

## 4. Transport Layer 2: Nostr (Internet)

### 4.1 How bitchat Uses Nostr

bitchat does **not** use [Nostr](https://nostr.org) for social networking. It uses Nostr relays as a **message transport**:

| Usage               | Event Kind            | Purpose                                                               |
| ------------------- | --------------------- | --------------------------------------------------------------------- |
| Private DMs         | kind 14 -> 13 -> 1059 | NIP-17 gift-wrapped DMs                                               |
| DM relay list       | kind 10050            | NIP-17 list of the relays it reads DMs from                           |
| Location channels   | kind 20000            | Ephemeral geohash room messages                                       |
| Presence heartbeats | kind 20001            | Geohash presence announcements                                        |
| Location notes      | kind 1                | Notes posted to a geohash cell, with NIP-10 replies and `imeta` media |
| Reactions           | kind 7                | Reactions to a location note                                          |
| Deletions           | kind 5                | Withdraw a location note; carries the cell's `g` tag                  |
| Profiles            | kind 0                | Profile metadata                                                      |
| Media upload auth   | kind 24242            | Blossom upload authorization                                          |
| Push wake-up auth   | kind 27235            | NIP-98 authorization to bitchat's push gateway                        |
| Courier drops       | kind 1401             | Store-and-forward relay mailboxes                                     |

### 4.2 NIP-17 Gift-Wrap Encryption

Private messages use a 3-layer wrapping scheme:

1. **Rumor** (kind 14): The actual message content, unsigned.
2. **Seal** (kind 13): The rumor encrypted to the recipient's key, signed by the **sender's real key** (authentication).
3. **Gift Wrap** (kind 1059): The seal encrypted under a **throwaway ephemeral key**. The outer layer hides the sender's identity from relay operators.

This means relays learn neither who is talking to whom nor what they are saying.

The cipher inside each layer is bitchat's legacy `v2:` construction ([PROTOCOLS.md section 7.1](../spec/PROTOCOLS.md#71-the-nostr-dm-construction-is-not-the-published-nip-44)). bitchat also speaks the published NIP-44 v2 and plain NIP-17 to standard Nostr clients, and learns each npub's mode from what that npub sends it: an npub that sends a legacy `bitchat1:` DM gets legacy back, and one that sends content without the `bitchat1:` prefix is answered in NIP-44 v2 from then on.

### 4.3 Tor Integration

All Nostr and geodata traffic routes through a **Tor SOCKS5 proxy** by default (fail-closed). bitchat embeds **Arti**, the Rust Tor client, and ships no bridges or pluggable transports.

- SOCKS5 on `127.0.0.1:39050`.
- `TorURLSession` wraps all URL sessions; `TorManager` manages lifecycle.
- `NostrRelayManager` and `GeoRelayDirectory` both await Tor readiness before starting.
- **Fail-closed**: the app will not connect at all if Tor hasn't bootstrapped.

### 4.4 Relay Selection

The `GeoRelayDirectory` routes a location channel to the **5 relays nearest the cell** by Haversine distance, for both publishing and subscribing. Distance ties break by relay host. Its relay list comes from the georelays toolchain (section 14), and it loads that list in this order:

1. The cached CSV in the app support directory.
2. The CSV bundled with the app.
3. A fresh copy of `online_relays_gps.csv` from the bitchat repository, fetched through Tor once a day.

### 4.5 Geohash Location Channels

Location channels are Nostr channels scoped by [geohash](https://en.wikipedia.org/wiki/Geohash) precision:

| Channel Level | Geohash Length | Coverage               |
| ------------- | -------------- | ---------------------- |
| region        | 2 chars        | Country / large region |
| province      | 4 chars        | State / province       |
| city          | 5 chars        | City                   |
| neighborhood  | 6 chars        | District               |
| block         | 7 chars        | City block             |
| building      | 8 chars        | Building               |

Each geohash gets its own Nostr identity, HMAC-SHA256 of a per-device seed and the geohash, so posts in different cells do not link to each other or to the DM key.

Beyond these location-derived levels, a user can teleport to any cell by entering its geohash directly (1 to 12 characters) or by picking it on an offline globe drawn from bundled Natural Earth geometry, where the cell under the crosshair is the selection and zooming sets its precision. A teleported cell uses the same per-geohash identity and relay selection but runs over Nostr only, since nobody in Bluetooth range is in it, and its messages carry a `t=teleport` tag so other clients list the sender as teleported rather than nearby.

Presence heartbeats (kind 20001) are broadcast only to **region, province, and city** precision levels; the app refuses to broadcast presence at neighborhood, block or building level for privacy reasons.

## 5. Identity and Cryptography

### 5.1 Key Pairs

Each device holds **three long-term key pairs** in the Keychain:

| Key                 | Algorithm  | Purpose                                                         |
| ------------------- | ---------- | --------------------------------------------------------------- |
| Static identity key | Curve25519 | Noise key agreement; SHA-256 fingerprint = stable peer identity |
| Signing key         | Ed25519    | Packet signatures on the mesh                                   |
| Nostr key           | secp256k1  | The npub that Nostr DMs are addressed to                        |

These are generated once on first launch and leave the device only inside an encrypted identity backup or device-linking code.

### 5.2 Noise Protocol XX Pattern

For **live BLE sessions**, bitchat runs the [Noise Protocol Framework](https://noiseprotocol.org) `XX` pattern:

- **3-message handshake**: `e -> e,ee,s,es -> s,se`
- **Mutual authentication**: both sides verify each other's static keys.
- **Identity hiding**: the pattern reveals static keys only after the first key exchange, though announces already carry them in the clear (section 10.2).
- **Forward secrecy**: session keys are ephemeral; compromise of static keys does not expose past sessions.
- **Cipher suite**: Curve25519 / ChaCha20-Poly1305 / SHA-256.

After handshake, all private payloads (messages, delivery acks, read receipts) ride inside the session as typed ciphertext. Intermediate relay nodes see only opaque `noiseEncrypted` packets. bitchat's `NoisePayloadType` covers messages and receipts (`0x01` to `0x03`), group states (`0x06`, `0x07`), live voice (`0x08`), verification and vouches (`0x10` to `0x12`), private files (`0x20`), the session's identity proof (`0x21`), the Nostr route exchange (`0x22`) and Tri-Band Radio signaling (`0x23` to `0x25`).

### 5.3 Noise X (Courier / Offline Sealing)

For offline courier envelopes, the **Noise X** (one-way) pattern is used:

- Sealed to the recipient's **static** key.
- Sender identity is authenticated inside the ciphertext.
- **No forward secrecy** on its own: compromise of the recipient's static key exposes undelivered sealed mail.
- bitchat closes that gap with one-time prekeys (section 5.5) whenever it holds the recipient's verified bundle, and falls back to this static seal otherwise.

### 5.4 Peer Identity and Favorites

- On the mesh, peers appear under a **short 8-byte (16 hex char) peer ID**: the first 8 bytes of the SHA-256 fingerprint of the Noise static key. It is stable across sessions and reboots and changes only when a panic wipe replaces the identity.
- **Saving a peer as a contact** (a favorite, in bitchat's wire names) pins their full Noise public key (64-hex fingerprint), making identity survive across sessions.
- A peer's **Nostr public key** travels inside the Noise session, which enables the internet delivery path. It rides the favorite notice as a signed binding, `[FAVORITED]:npub:noise:signing:sig`, a BIP-340 signature over `SHA256("bitchat-invite-v1" || noise || signing)`. bitchat also sends the same string as Noise payload `0x22` (`nostrRouteExchange`) once both sides have exchanged a DM.
- **QR code verification** optionally binds a human nickname to a cryptographic fingerprint in person.

### 5.5 One-Time Prekeys

bitchat gossips signed one-time prekey bundles in their own sync round, and seals courier mail to an assigned prekey when it holds the recipient's verified bundle, falling back to the static key otherwise. It trusts a bundle only under a signing key its owner proved inside a Noise session (`0x21`), never an announce's. Until then the bundle is held, neither stored nor relayed. It refuses one dated more than 5 min ahead or older than 7 days, and keys each stored bundle to the signing key that verified it.

## 6. Store-and-Forward System

Four layered mechanisms cover a recipient who is offline. **All persisted state is wiped by panic mode.**

### 6.1 Sender Outbox

```text
100 messages per peer, 24-hour TTL, 8 retry attempts max
Persisted as ChaCha20-Poly1305 ciphertext (key in Keychain; plaintext never touches disk)
```

- Private messages without a prompt route are retained per peer.
- Re-sent on reconnect events until a delivery or read ack clears them.
- On expiry or retry cap exhaustion: the UI surfaces a visible failure.

### 6.2 Courier System (Physical Carry)

When no transport can deliver:

1. The message is **sealed** (Noise X) into a **courier envelope**.
2. The envelope is handed to up to **3 connected peers** who may physically encounter the recipient, and re-deposited whenever a new eligible courier connects until 3 distinct couriers carry it.

**Opaque addressing:** The only routing information is a **16-byte rotating recipient tag**: an HMAC of the recipient's static key and the UTC day. Only parties who already know the recipient's key can compute this tag. Couriers see nothing about sender, recipient, or content. Tags rotate daily. They are NOT unlinkable: anyone who has heard a peer's announce can compute that peer's tag for any day. See [PROTOCOLS.md section 6.3](../spec/PROTOCOLS.md#63-recipient-tag-and-seal).

**Trust tiers:**

- Mutual favorites: deposit up to **5 envelopes**.
- Verified strangers (signature-verified announce): deposit up to **2 envelopes**.
- Pool size: 40 total slots, at most 20 of them verified-tier, so strangers' mail can never crowd out favorites.
- Envelope cap: **16 KiB**, **24-hour lifetime**.

**Spray-and-Wait:**

- Each envelope carries a **copy budget** (initially 4, max 8).
- When a courier meets another eligible courier, it hands over **half its remaining budget**.
- Mail diffuses through a moving crowd rather than riding one person.

**Handover:**

- Direct announce from the recipient -> deliver over live link and remove envelope.
- Relayed announce from the recipient -> flood a directed copy toward them (throttled to one attempt per envelope per 10 minutes), retain the carried original.

**Bridge Courier (Internet Extension):**

- When a live transport fails, the `MessageRouter` can also deposit a **sealed copy on Nostr relays** (kind 1401, `courierDrop`) as a parallel internet courier path.
- Tagged with the same rotating recipient tag.
- Receiver deduplicates by message ID; redundant copies are harmless.

### 6.3 Gossip Sync (Public History)

- Public broadcast messages are **cached** (1,000 packets and 8 MiB of payload) and reconciled between peers every **15 seconds**.
- Uses **[Golomb-Coded Set](https://en.wikipedia.org/wiki/Golomb_coding) (GCS) filters** (like Bitcoin's compact block filters): each side advertises what it holds, the other returns what is missing.
- Messages stay sync-able for **6 hours** (fragments and file transfers: 15 minutes).
- Cache persists to disk so a device that walks between two partitions, or relaunches later, serves the room's recent history.

### 6.4 Nostr Mailboxes

- Gift-wrapped private messages rest on Nostr relays indefinitely (subject to relay policy).
- bitchat accepts a private message up to 24 hours old, plus 15 minutes of clock skew. On reconnect, clients **re-subscribe with a lookback** of 72 hours 30 minutes: that window, plus the 48 hours NIP-59 may back-date a gift wrap and another 15 minutes of skew.
- This is the fallback for contacts whose Nostr key is known when the BLE mesh and courier system both fail.

## 7. Channel Types and Routing Logic

### 7.1 Three Conversation Types in the App

| Conversation                                                      | Transport               | Internet? | Scope                                 |
| ----------------------------------------------------------------- | ----------------------- | --------- | ------------------------------------- |
| The public mesh room (`#mesh` in bitchat, `#bluetooth` in Airhop) | BLE mesh                | No        | All nearby devices in multi-hop range |
| Location channels (`#dr5rsj7` etc.)                               | Nostr                   | Yes       | Geographic area by geohash            |
| Direct Messages                                                   | BLE -> Nostr -> Courier | Optional  | One specific peer                     |

### 7.2 DM Routing Priority

The `MessageRouter` selects transport in this order:

1. **BLE first**: if peer is reachable and a Noise session can deliver promptly.
2. **Nostr fallback**: if the peer has a Nostr route, learned from the favorite notice, Noise `0x22` or a group's member map. A DM that went over the mesh also goes over Nostr when no `DELIVERED` arrives within 4 s.
3. **Courier + Bridge**: if neither can deliver, seal into a courier envelope for physical carry **and** deposit on a Nostr relay.

`canDeliverPromptly()` on a transport checks active connection state plus Noise session establishment, not just BLE reachability.

### 7.3 Group / Channel Chats

bitchat has one public mesh room (`#mesh`) plus the location channels, and IRC-style commands: `/m` (`/msg`), `/w` (`/who`), `/clear`, `/hug`, `/slap`, `/block`, `/unblock`, `/group`, `/ping`, `/trace`, `/pay`, `/drop` and `/help`. There are no named or password-protected channels. Private groups (`/group`) are sealed to their members and run over the mesh and Nostr. A creator can name co-admins, and a roster holds up to 64 members. A member that sees a post from an epoch it holds no key for asks an admin for the current state (a `BCKS1` request inside Noise `0x07`). Photos ride as encrypted Blossom media.

bitchat also has a bulletin board (packet type `0x23`): signed posts that expire at an author-chosen time (1 h, 6 h, 24 h or 7 days, never later) and spread by gossip sync. An `urgent` tag on a received location note is ignored.

### 7.4 Gateway Mode

A "gateway" device can bridge the BLE mesh to the Nostr internet:

- `GatewayService` and `BridgeService` act as bridges.
- A gateway carries a `nostrCarrier` capability bit in its announce.
- Devices can deposit `nostrCarrier` packets (type `0x28`) into the gateway's BLE uplink for relay to the internet, enabling mesh-only devices to reach the Nostr network.
- A bitchat gateway carries kinds 20000 (location chat), 1 (location notes) and 7 (reactions) both ways, and a poster's own phone republishes the notes and reactions it held once it is online.
- bitchat delivers or relays a broadcast carrier only when it passes a gate: the right kinds for its direction (20000, 1 and 7 with a `g` tag from a gateway, 20000 and 20001 with an `r` tag from a bridge), fresh within 15 minutes, a valid Schnorr signature, and at most 720 checks a minute.

## 8. Media Support: What Really Works

### 8.1 Images

**Status: Supported over the BLE mesh, and over Nostr in DMs and private groups.**

- Supported formats: JPEG, PNG, GIF, WebP.
- Images are sent as `fileTransfer` packets (type `0x22`), fragmented for the radio (section 3.5).
- **Hard size limit: 1 MiB.**
- Explicit user accept before anything touches disk (no auto-download).
- Magic byte validation: declared MIME type must match actual file header bytes.
- Sender authentication required: files from unverified/unknown peers are dropped.
- **Gossip sync**: image transfer progress tracked and sync-able for 15 minutes.
- **Couriers carry text only** (16 KiB courier envelope cap); images cannot be physically relayed.
- Nostr path: bitchat uploads the file, encrypted, to a Blossom media server and sends a `[bitchat-media:v1:...]` marker in its place. Groups carry it, and a one-to-one DM over Nostr carries a marker past the 255-byte DM cap as extended content (`0x02`, [PROTOCOLS.md section 6.2](../spec/PROTOCOLS.md#62-envelope-plaintext)).

### 8.2 Audio / Voice Notes

**Status: Supported over the BLE mesh, and over Nostr as Blossom media (section 8.1).**

- AAC-LC at 16 kHz mono and 16 kbps in an `.m4a` file.
- Hold the mic button to record; on release the whole `.m4a` ships as a `fileTransfer` (type `0x22`), so the receiver hears it only once the entire file arrives.
- Supported MIME types: `audio/mp4`, `audio/m4a`, `audio/aac`, `audio/mpeg` (mp3), `audio/wav`, `audio/ogg`.
- PDFs and arbitrary binary (`application/octet-stream`) are also allowed.
- Subject to the **1 MiB limit**; long recordings will be rejected.
- **Geohash channels**: media cannot be sent.

### 8.3 Video

A recorded clip or gallery video is sent as a file, transcoded to fit and named `clip_*.mp4`.

Live video follows the LIVE_VIDEO_V1 spec: `VIDEO_FRAME` (`0x2D`) in the room and Noise payload `0x0A` in a DM, H.264 Constrained Baseline with AAC-LC audio, packets of at most 352 bytes protected by Reed-Solomon parity, and a final `video_<id>.mp4` that replaces viewers' live copy when it fits 100 KiB.

Live video is one-way. No packet type carries a two-way video call, and the BLE mesh's ~18 KiB/s per link leaves too little for one.

### 8.4 Push-to-Talk / Live Voice Streaming

**Status: Supported over the BLE mesh.**

Scopes:

| Scenario                   | Delivery                                                    |
| -------------------------- | ----------------------------------------------------------- |
| DM, peer connected on mesh | Live stream (Noise-encrypted frames) + finalized voice note |
| DM, peer via Nostr only    | Voice note only (no live)                                   |
| Public mesh chat           | Live broadcast stream (signed) + voice note                 |
| Geohash (Nostr) channels   | Not available                                               |

**Wire protocol:**

- Packet type `0x29` (`voiceFrame`) for public broadcasts.
- `NoisePayloadType.voiceFrame = 0x08` for DMs.
- A group burst sets bit `0x80` on the flags byte and carries the 16-byte group ID after it, and goes to each member separately inside Noise `0x08`.
- START, END and CANCEL bodies must be exactly their lengths, and one AAC frame is at most 8,184 bytes (the 13-bit ADTS length less its 7-byte header).
- AAC-LC at 16 kHz, ~2 KiB/s, ~1 frame/packet, ~15.6 pkt/s.
- Each burst shares an 8-byte random `burstID`; sequence numbers allow gap detection.
- Jitter buffer: 350 ms before playback starts.
- **No delivery acks, no retransmit** for individual frames (live audio; reliability is the fallback voice note).
- Bandwidth math: BLE mesh moves ~18 KiB/s per link; voice needs ~2 KiB/s; fits with margin.

**Pipeline:** the design is in `docs/PUSH-TO-TALK-DESIGN.md` in the bitchat repository.

- `AVAudioEngine` input tap -> `PTTInputResampler` -> `PTTFrameEncoder` -> packetizer -> BLE.
- Simultaneously writes to `.m4a` for finalized note delivery (no remux needed).
- 8 concurrent receive assemblies max, 384 KiB per burst cap, and a burst with no frames for 3 s counts as ended.
- Flood protection: drop inbound frames beyond ~3× realtime per sender.
- Playback: `ChatLiveVoiceCoordinator` feeding `PTTBurstPlayer` through the jitter buffer.

## 9. What Works Offline

Without internet, bitchat is a local encrypted mesh chat for people in the same physical space, with mail carried between partitions by people who move.

**No internet needed:**

- **BLE mesh chat**: the public room and private DMs, up to 7 hops through nearby devices.
- **Store-and-forward**: the outbox, couriers and gossip sync (section 6).
- **Media**: voice notes, images and live voice as BLE transfers (section 8).

**Internet required:**

- **Location channels**: Nostr relays are internet-only.
- **DMs to a contact out of mesh range**: Nostr delivery, or the courier drop on relays.
- **Relay list updates** and Tor bootstrapping.

## 10. Privacy and Security Model

### 10.1 What Is Private

- **Message content**: all private messages are E2E encrypted (Noise XX on mesh, NIP-17 on Nostr).
- **Relay operators**: Nostr relays see only encrypted event blobs; the sender/recipient identities are hidden by the gift-wrap layer.
- **Courier carriers**: couriers carry opaque ciphertext addressed by a daily-rotating tag; they learn nothing about sender, recipient, or content.
- **Tor**: all internet traffic is onion-routed, hiding IP address from relay operators. No bridges or pluggable transports, so the connection to the Tor network is itself visible to anyone inspecting traffic.

### 10.2 What Is Observable

- **BLE proximity and identity**: anyone with a BLE scanner can detect that a device with bitchat is nearby. The peer ID never rotates, and announces carry the nickname and static keys in cleartext, so a passive listener can follow a device between places, even across days.
- **Mesh topology**: announces list up to ten direct neighbors, which hands one sniffer the local adjacency graph, and packets leave their origin at the default TTL, so hop distance points at the originator.
- **PTT timing fingerprint**: a live burst's steady cadence (about 15 packets a second) reveals that someone is speaking, even under Noise encryption.
- **Mesh participation**: a relay device is detectable as an active node.

### 10.3 Relay Node Trust

- Relay nodes cannot read private traffic (only opaque padded ciphertext).
- A malicious relay can **drop** messages (mitigated by courier redundancy and outbox retry).
- A malicious relay **cannot** amplify messages beyond their TTL.

### 10.4 Replay Protection

- Public broadcasts: a 2-minute timestamp window on live packets, 6 hours for ones served by gossip sync, plus deduplication.
- Private payloads: protected by Noise nonces (replay invalidates MAC).

### 10.5 Panic Wipe

Triple-tap the app logo and confirm the dialog -> **erases**:

- Identity keys (Keychain)
- Favorites list
- All carried courier envelopes
- Sealed outbox
- Archived public history
- Gossip sync cache
- Delivery metrics

## 11. Gaps and Future Work

### 11.1 Known Limitations

| Gap                                | Notes                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Sparse network problem**         | With few users, mesh range collapses; the network requires critical mass                       |
| **Discovery requires proximity**   | You cannot find strangers unless they are physically nearby or mutual favorites                |
| **Public rooms are not encrypted** | `#mesh` and location channels are signed, not encrypted; only private groups are sealed        |
| **Relay quality variance**         | Not every relay reliably accepts kind 20000; the georelays filter checks it, but results drift |

### 11.2 Whitepaper Future Work

The whitepaper's "Future Work" list (section 9):

1. **Couriered media beyond the 16 KiB text cap.**
2. **Probabilistic relay and edge-of-network TTL boosting**: for very dense and very sparse graphs.
3. **Multi-hop courier routing informed by encounter history**: today envelopes spread under a copy budget alone.
4. **Rotating on-air identity**: epoch-rotating peer IDs, with static keys disclosed only inside the handshake.
5. **Padding for non-Noise packet types**, beyond the 256-byte Noise stride.
6. **An optional neighbor list** in announcements, or one restricted to authenticated links.

## 12. Codebase Walkthrough

### 12.1 Directory Structure

```text
bitchat/
├── bitchat/
│   ├── App/               # AppRuntime (composition root), ConversationStore, LocationChannelsModel
│   ├── Features/
│   │   ├── media/         # ImageUtils, ImageDownsampler
│   │   └── voice/         # PTTAudioCodec, PTTCaptureEngine, PTTBurstPlayer, VoiceRecorder
│   ├── Identity/          # SecureIdentityStateManager, IdentityRecoveryKit, DeviceLinkingService
│   ├── Models/            # BitchatPeer, NoisePayload, ReadReceipt, RequestSyncPacket
│   ├── Noise/             # NoiseProtocol, NoiseSession, NoiseSessionManager, NoiseRateLimiter
│   ├── Nostr/             # NostrProtocol (NIP-17/NIP-59), NIP44v2, GeoRelayDirectory, NostrRelayManager
│   ├── Protocols/         # Packet codecs: BitchatProtocol, Packets, BoardPackets, VoiceBurstPacket
│   ├── Services/
│   │   ├── BLE/           # The BLE mesh engine
│   │   ├── Board/         # Bulletin board
│   │   ├── Cashu/         # Cashu wallet behind /pay
│   │   ├── Courier/       # CourierStore, MessageOutboxStore
│   │   ├── Gateway/       # BridgeService, GatewayService, BridgeCourierService
│   │   ├── Groups/        # GroupProtocol, GroupStore, GroupCrypto
│   │   ├── Prekeys/       # PrekeyBundleStore, LocalPrekeyStore
│   │   ├── Radio/         # Tri-Band Radio: UWB, peer-to-peer Wi-Fi, LoRa bridge
│   │   ├── Spam/          # Public-message spam filter
│   │   ├── MessageRouter.swift   # Central routing logic
│   │   ├── RelayController.swift # Flood relay decisions: TTL clamp, jitter
│   │   ├── NostrTransport.swift  # Nostr as a Transport impl
│   │   ├── Transport.swift       # Transport protocol + events
│   │   └── TransportConfig.swift # Most tuning constants
│   ├── Sync/              # GCSFilter, GossipSyncManager, RequestSyncManager
│   ├── ViewModels/        # ChatViewModel and its coordinators
│   └── Views/             # SwiftUI views
├── localPackages/
│   ├── BitFoundation/     # Wire basics: BinaryProtocol, MessageType, padding, payload caps, envelopes
│   ├── Arti/              # Embedded Tor: TorManager, TorURLSession, arti.xcframework
│   └── BitSecp256k1/      # Vendored libsecp256k1 for Nostr
└── relays/                # online_relays_gps.csv, the reviewed relay list
```

### 12.2 Key Classes

| Class/File                     | Role                                                             |
| ------------------------------ | ---------------------------------------------------------------- |
| `AppRuntime.swift`             | Composition root that wires all services on launch               |
| `BLEService.swift`             | CoreBluetooth dual-role mesh engine (central + peripheral)       |
| `BinaryProtocol.swift`         | Packet frame encode and decode (BitFoundation)                   |
| `MessageRouter.swift`          | Routes messages across transports + outbox + courier             |
| `NostrTransport.swift`         | Nostr as a `Transport` protocol implementation                   |
| `NostrRelayManager.swift`      | Manages WebSocket connections to Nostr relays                    |
| `GeoRelayDirectory.swift`      | Geohash -> nearest relay lookup; fetches `online_relays_gps.csv` |
| `GossipSyncManager.swift`      | GCS-based public message history reconciliation                  |
| `CourierStore.swift`           | Holds sealed courier envelopes for third-party peers             |
| `MessageOutboxStore.swift`     | Per-peer sent message queue (24h, 100/peer)                      |
| `NoiseSession.swift`           | Per-peer Noise XX state machine                                  |
| `NoiseEncryptionService.swift` | Crypto operations: handshake, encrypt/decrypt, key management    |
| `NostrProtocol.swift`          | NIP-17/NIP-59 gift-wrap implementation                           |
| `GeohashPresenceService.swift` | Broadcasts kind 20001 presence to geohash channels               |
| `BLEConnectionScheduler.swift` | RSSI-gated connection candidate management                       |
| `BLERadioController.swift`     | Scan duty cycling for battery (`BLEScanDutyPolicy`)              |
| `BLEFanoutSelector.swift`      | Deterministic broadcast subsetting                               |
| `BLEFragmentHandler.swift`     | Fragment assembly and re-injection                               |
| `BLEAnnounceHandler.swift`     | Peer discovery via signed announcements                          |
| `GatewayService.swift`         | Bridges mesh `nostrCarrier` packets to Nostr internet            |

### 12.3 Platform Features

- **macOS support** (a native macOS target in the same project, not Catalyst).
- **Share Extension** (`bitchatShareExtension`): share content into bitchat from other apps.
- **Notification Service Extension** (`bitchatNotificationServiceExtension`): opt-in background notifications through bitchat's push gateway.
- **Background BLE** via CoreBluetooth state restoration.
- **Tri-Band Radio**: UWB ranging for Crew Radar and in-person verification, peer-to-peer Wi-Fi for private media from 16 KiB to 16 MiB (on by default, between Apple devices over Wi-Fi Aware or AWDL with Bonjour discovery), and a bridge to an external Meshtastic or RNode LoRa radio. UWB and LoRa are opt-in, and all three fall back to BLE. Airhop runs none of it; its payload types and capability bits are recorded in [PROTOCOLS.md](../spec/PROTOCOLS.md) so none is reused.

## 13. Technology Stack Summary

| Layer          | Technology                                                                                |
| -------------- | ----------------------------------------------------------------------------------------- |
| Language       | Swift 5.9+                                                                                |
| UI             | SwiftUI (iOS + macOS)                                                                     |
| BLE            | CoreBluetooth (dual central/peripheral)                                                   |
| Noise Protocol | Custom Swift implementation                                                               |
| Nostr          | Custom Swift NIP-17/NIP-59 implementation                                                 |
| Tor            | Arti (Rust, bundled as xcframework)                                                       |
| Crypto         | CryptoKit (Curve25519, ChaCha20-Poly1305, SHA-256) + vendored libsecp256k1 (BitSecp256k1) |
| Compression    | Raw DEFLATE (`COMPRESSION_ZLIB`)                                                          |
| Key Storage    | iOS Keychain                                                                              |
| Persistence    | File system (ChaCha20-Poly1305 encrypted), UserDefaults                                   |
| Min OS         | iOS 17.0, macOS 14.0 (universal)                                                          |

## 14. Georelays Infrastructure

The `georelays` repository is a **standalone toolchain** for discovering, filtering, and geolocating Nostr relays. It is not part of the app; it produces the relay dataset that `GeoRelayDirectory` reads (section 4.4).

### 14.1 Pipeline

```text
1. nostr_relay_discovery.py
   └─ BFS from seed relay -> follows kind 3 / kind 10002 events -> tests responsiveness
   └─ Output: relay_discovery_results.json (functioning relay URLs)

2. filter_bitchat_relays.sh
   └─ Filters relays that support kind 20000 (bitchat ephemeral events)
   └─ Tests both read (nak req -k 20000) and write (nak event -k 20000)
   └─ Output: bitchat_relays.txt

3. relays_geo_lookup.py <output.csv>
   └─ Downloads DB-IP city IPv4 ranges
   └─ Resolves relay URLs to A records
   └─ Binary search to map IPv4 -> lat/lon
   └─ Output: nostr_relays.csv (URL, Latitude, Longitude)
```

Geolocation is IPv4-only, so a relay reachable only over IPv6 is skipped.

### 14.2 Automation

A GitHub Actions workflow runs the full pipeline daily and commits the results to `georelays`. bitchat fetches a reviewed copy kept in its own repository:

```text
https://raw.githubusercontent.com/permissionlesstech/bitchat/refs/heads/main/relays/online_relays_gps.csv
```

### 14.3 Stack

| Layer       | Technology                            |
| ----------- | ------------------------------------- |
| Discovery   | Python (asyncio, aiohttp, websockets) |
| Filtering   | Bash + `nak` CLI (Nostr toolkit)      |
| Geolocation | Python + DB-IP IPv4 city database     |
| Automation  | GitHub Actions (daily cron)           |
| Output      | CSV (URL, Lat, Lon) consumed by apps  |

## Appendix: Key Constants Reference

These are bitchat's constants, not Airhop's.

| Constant                      | Value                              | Meaning                                                                                                          |
| ----------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| TTL default                   | 7                                  | Max hops for a packet                                                                                            |
| Dense graph threshold         | 6                                  | ≥ 6 links = dense; clamp broadcast TTL to 5                                                                      |
| Jitter range                  | 10–220 ms                          | Broadcast relay wait before re-sending                                                                           |
| Dedup seen-set                | 1,000 entries, 5 min expiry        | Duplicate suppression                                                                                            |
| Announce interval (isolated)  | 4 s                                | Presence heartbeat when alone                                                                                    |
| Announce interval (connected) | 15 s ± 4 s, dense 30 s ± 8 s       | Presence heartbeat when in mesh                                                                                  |
| Peer reachable window         | 60 s verified, 45 s unverified     | How long a peer stays "reachable" after last announce                                                            |
| Fragment size                 | 469 bytes                          | Per-fragment chunk at 512 bytes; a link's own write limit less 43 otherwise                                      |
| Max concurrent assemblies     | 128                                | Fragment reassembly slots                                                                                        |
| Fragment timeout              | 30 s, from the last fragment       | Abandon incomplete fragment sets                                                                                 |
| Fragment assembly cap         | By claimed type, 16 MiB across all | Reassembled payload hard limit                                                                                   |
| Outbox TTL                    | 24 h                               | Max retention for queued DMs                                                                                     |
| Outbox per-peer cap           | 100 messages                       |                                                                                                                  |
| Outbox retry cap              | 8 attempts                         | After 8 failures: drop + notify user                                                                             |
| Couriers per message          | 3                                  | Distinct couriers a sender deposits one message with                                                             |
| Courier per-favorite          | 5 envelopes                        | Deposit quota for mutual favorites                                                                               |
| Courier per-verified          | 2 envelopes                        | Deposit quota for verified strangers                                                                             |
| Courier pool                  | 40 total, at most 20 verified      |                                                                                                                  |
| Courier envelope max size     | 16 KiB                             | Text-only; no media                                                                                              |
| Courier envelope TTL          | 24 h                               |                                                                                                                  |
| Copy budget (spray-and-wait)  | 4 initial, 8 max                   |                                                                                                                  |
| Gossip sync interval          | 15 s                               | Public message reconciliation cadence                                                                            |
| Gossip public message window  | 6 h                                | How long messages stay sync-able                                                                                 |
| Gossip fragment/file window   | 15 min                             | Shorter window for transfers                                                                                     |
| Gossip cache size             | 1,000 packets and 8 MiB            |                                                                                                                  |
| Nostr DM window               | 24 h                               | Oldest DM accepted; relays are asked 72 h 30 min back to cover gift-wrap back-dating                             |
| Announce neighbor list        | 10 peers                           | Topology carried in each announce                                                                                |
| BLE PTT burst content budget  | 210 bytes                          | A voice packet (at most 298 bytes) fits one 512-byte write, so it never fragments; voice frames are never padded |
| PTT max burst duration        | 120 s                              |                                                                                                                  |
| PTT jitter buffer             | 350 ms                             | Before starting live playback                                                                                    |

### Where Airhop Differs

Airhop holds to every limit a carrier or peer enforces, because anything on the wire is judged by the other device's limits. Where it differs, the value is its own to choose:

| Constant             | bitchat | Airhop |
| -------------------- | ------- | ------ |
| Outbox TTL           | 24 h    | 7 days |
| DM inbox window      | 24 h    | 7 days |
| Fragment size        | 469 B   | 464 B  |
| Couriers per message | 3       | 4      |
| Reassembly budget    | 16 MiB  | 8 MiB  |

The outbox is the sender's own queue and never goes on the wire. Courier envelopes held by others still expire at 24 h, as bitchat carriers enforce, so the sender's queue is the only thing that can deliver on a later encounter, and a week covers people who do not meet daily. Retries stay bounded by the 8-attempt cap rather than the clock, so the longer life costs no airtime. The inbox window follows it, because a sender republishes unacknowledged mail only on a delivery opportunity, so a one-day window would lose a message to someone away longer than that. Fragment size and courier count are the sender's choice, and 8 MiB still reassembles seven full files at once ([PROTOCOLS.md section 3.4](../spec/PROTOCOLS.md#34-fragmentation-the-budget-is-the-frame)).

_For how Airhop behaves, read [ARCHITECTURE.md](../spec/ARCHITECTURE.md). The bitchat protocol is public domain (Unlicense). Airhop is MIT licensed._
