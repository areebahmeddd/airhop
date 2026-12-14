# bitchat Reference

How the bitchat apps work, for Airhop contributors who need to match or compare against them. Everything here describes bitchat, not Airhop. For Airhop's own design see [ARCHITECTURE.md](../spec/ARCHITECTURE.md), and for its wire constants [PROTOCOLS.md](../spec/PROTOCOLS.md). Where bitchat-ios and bitchat-android disagree on a wire detail, bitchat-ios is the source of truth.

**Checked against:** bitchat-ios 2.2.0 and bitchat-android 2.2.0  
**Scope:** bitchat-ios, bitchat-android, and the georelays toolchain  
**Whitepaper:** version 2.2.0 (December 2026), `WHITEPAPER.md` in the bitchat-ios repository

## Table of Contents

1. [Project Vision and Core Philosophy](#1-project-vision-and-core-philosophy)
2. [High-Level Architecture](#2-high-level-architecture)
3. [Transport Layer 1: Bluetooth LE Mesh](#3-transport-layer-1-bluetooth-le-mesh)
4. [Transport Layer 2: Nostr (Internet)](#4-transport-layer-2-nostr-internet)
5. [Identity and Cryptography](#5-identity-and-cryptography)
6. [Store-and-Forward System](#6-store-and-forward-system)
7. [Channel Types and Routing Logic](#7-channel-types-and-routing-logic)
8. [Media Support: What Really Works](#8-media-support-what-really-works)
9. [iOS Codebase Walkthrough](#9-ios-codebase-walkthrough)
10. [Android Codebase Walkthrough](#10-android-codebase-walkthrough)
11. [Georelays Infrastructure](#11-georelays-infrastructure)
12. [Cross-Platform Protocol Compatibility](#12-cross-platform-protocol-compatibility)
13. [Distance Limitations](#13-distance-limitations)
14. [Is It Truly Offline?](#14-is-it-truly-offline)
15. [Privacy and Security Model](#15-privacy-and-security-model)
16. [Gaps and Known Limitations](#16-gaps-and-known-limitations)
17. [Roadmap and Future Work](#17-roadmap-and-future-work)
18. [Technology Stack Summary](#18-technology-stack-summary)

## 1. Project Vision and Core Philosophy

bitchat is a **decentralized, peer-to-peer messaging application** designed for secure, private, censorship-resistant communication that works **with or without the internet**. Its closest cultural reference is IRC, but implemented entirely without servers, accounts, or phone numbers.

### 1.1 Core Beliefs

- **No accounts.** Identity is a cryptographic key pair stored in the device Keychain; nothing registers anywhere.
- **No central server.** There is no bitchat server. Messages travel device-to-device.
- **Stable, not anonymous, peer IDs.** A peer's 8-byte ID is derived from its Noise static key, so it stays the same until a panic wipe replaces the identity. The whitepaper lists a rotating on-air identity as future work.
- **Erasable by design.** bitchat-ios keeps conversation history on disk, encrypted, and can be set to keep it in memory only. bitchat-android keeps conversation timelines in memory. Everything the store-and-forward stack persists is sealed ciphertext or already-public broadcast traffic, and all of it is erased by the panic wipe (triple-tap the logo). Accepted images and voice notes are the exception: they are written to disk unsealed, under the platform's data protection and a storage quota.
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
                  │  Nostr Mailboxes     │  48h relay lookback
                  └──────────────────────┘
```

### 2.1 Dual Transport Model

bitchat runs **two fully independent transports in parallel** under a unified `Transport` protocol interface:

| Transport | Medium            | Internet? | Scope           | Encryption                   |
| --------- | ----------------- | --------- | --------------- | ---------------------------- |
| BLE Mesh  | Bluetooth LE 4.0+ | No        | Local multi-hop | Noise XX (forward-secret)    |
| Nostr     | TCP/WebSocket     | Yes       | Global          | NIP-17 gift-wrap (XChaCha20) |

The `MessageRouter` picks the best option per message, prefers BLE when available, falls back to Nostr, and engages the courier system when neither can deliver promptly.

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

Every BLE packet is a compact binary structure:

```text
┌────────┬──────┬─────┬───────────┬───────────┬──────────┬───────────┬──────────────┐
│version │ type │ TTL │ timestamp │ sender ID │ recip ID │  payload  │  signature?  │
│ 1 byte │1 byte│1byte│  8 bytes  │  8 bytes  │  8 bytes │ variable  │  64 bytes    │
└────────┴──────┴─────┴───────────┴───────────┴──────────┴──────────┴──────────────┘
```

- **Version 2** packets may carry an explicit **source route** (array of peer ID hops).
- **Signatures** (Ed25519) exclude the TTL byte so relays can decrement it without invalidating them.
- Only Noise packets (`noiseHandshake`, `noiseEncrypted`) are **padded** on the air, so a ciphertext's length does not reveal its plaintext's. bitchat-ios pads them with PKCS#7 to the smallest multiple of 256 bytes up to 2,048, with no headroom. bitchat-android pads to 256, 512, 1,024 or 2,048 bytes with 16 bytes of headroom. Every other type goes out at its natural size.
- The **signing preimage** is padded on both platforms by the second rule (256, 512, 1,024 or 2,048 with 16 bytes of headroom), whatever the wire rule. bitchat-ios also accepts a signature over the 256-byte stride, which two of its own earlier releases signed.
- **Raw [DEFLATE](https://datatracker.ietf.org/doc/html/rfc1951) compression** is applied to message payloads before they are sent (`COMPRESSION_ZLIB` on bitchat-ios, `Deflater` in raw, headerless mode on bitchat-android).
- **Receivers cap each packet's decoded payload by type**, compressed or not: about 1.13 MiB for `fileTransfer` and `noiseEncrypted` (10 MiB on bitchat-android), 128 KiB for messages and groups, 64 KiB for courier and carrier envelopes, 8 KiB for `requestSync`, 1,280 bytes for a fragment and 4 KiB for other control types. A declared expansion above 1032:1 is rejected. bitchat-ios also rejects one above 32:1 for `fileTransfer` and `noiseEncrypted`, and its encoder leaves those types uncompressed rather than exceed it. bitchat-android caps every type at 1032:1 and compresses a file past 32:1.

### 3.3 Controlled Flood Routing

Messages propagate through a **deterministic controlled flood** (not pure flooding, not routing tables):

**TTL (Time-To-Live):**

- Packets originate with **TTL = 7** (7 hops maximum).
- Dense graphs (≥ 6 links): broadcast TTL clamped to 5.
- Thin chains (≤ 2 links): relay at full incoming TTL depth.
- Directed traffic (handshakes, private messages): relayed with TTL − 1.

**Deduplication (Seen-Set):**

- LRU cache of **1,000 entries** with **5-minute expiry**.
- Keyed on: sender + timestamp + type + payload digest.
- bitchat-ios **cancels** a scheduled relay when a duplicate arrives first from another relay, once more than two peers are connected.

**Jitter:**

- Relays wait a **random 10–220 ms** (wider in dense graphs) before re-sending.
- This lets duplicate suppression win; the first copy silences retransmits.

**Fanout Subsetting:**

- Broadcast messages go to a **deterministic, message-ID-seeded subset** (~log₂ of degree links) rather than all links.
- Announces, fragments, and sync packets use **full fanout** (all links).
- The ingress link is always excluded (split-horizon rule).
- Directed traffic (handshakes, DMs, courier envelopes) always uses full targeted fanout.

### 3.4 Source Routing

Announcements carry up to **10 direct-neighbor IDs**, giving each node a **shallow topology map** (60 s freshness). When a bidirectional path is confirmed, packets are source-routed along it. If no confirmed path exists, or if a route fails, delivery falls back to flooding.

### 3.5 Fragmentation

Packets exceeding the link MTU are split into **469-byte fragments**:

- Each fragment carries an 8-byte fragment ID plus index/total header.
- Fragments relay independently through the mesh.
- Reassembly happens at each receiving node (up to **128 concurrent assemblies**, **30 s timeout**). On bitchat-ios the timeout runs from the last fragment received, all assemblies share 16 MiB, and each is capped at the largest frame its claimed type can decode from. It drops a fragment whose inner type is itself a fragment, accepts a reassembled `IS_RSR` packet only when every fragment carried `IS_RSR`, and takes a fragmented `REQUEST_SYNC` only at TTL 0 and without `IS_RSR`. bitchat-android caps every assembly at **1 MiB**, but its limit of **256 fragments** per stream (about 117 KiB) binds first.

Both platforms default to the same figure, sized so a fragment and its header fit a 512-byte write. bitchat-ios cuts to the link's own write limit less 43 bytes instead, so on a link that negotiated more than 512 its fragments are larger, and it never cuts a fragment into fragments again. A client that fragments differently breaks interop with no error on either side. Airhop derives its own figure from the frame budget instead; see [PROTOCOLS.md](../spec/PROTOCOLS.md#34-fragmentation-the-budget-is-the-frame).

### 3.6 Presence and Discovery

- **Signed announcements** propagate multi-hop.
- Announcement cadence: every **4 s when isolated**, backing off to **15–30 s (jittered)** when connected.
- A verified announce retains a peer as _reachable_ for **60 seconds** after last contact (45 seconds for an unverified one).
- Connection scheduling is **RSSI-gated**: only connect when signal strength is strong enough.
- **Duty-cycled scanning** bounds battery drain: when well-connected and no recent traffic, the radio cycles between scan-on and scan-off windows instead of scanning continuously.

### 3.7 Battery Management

bitchat-ios picks its scanning mode by these rules:

- **Continuous scan** when: ≤ 2 connections OR recent traffic present.
- **Duty cycle** when: connected, app active, no recent traffic, and duty cycling is enabled.
- Dense graphs: shorter on-duration, longer off-duration.
- Sparse graphs: longer on-duration.

### 3.8 Android BLE Specifics

bitchat-android splits the mesh into separate GATT server and client managers, a fragment manager and a relay manager (section 10.1). It needs **API 26 (Android 8.0)** or later, and the location permission, which Android requires for BLE scanning.

## 4. Transport Layer 2: Nostr (Internet)

### 4.1 What Nostr Is

[Nostr](https://nostr.org) is an open protocol for censorship-resistant social networking. It uses WebSocket connections to **relays** (simple servers) and signs all events with cryptographic keys. bitchat uses Nostr as its internet bridge.

### 4.2 How bitchat Uses Nostr

bitchat does **not** use Nostr for social networking. It uses Nostr as a **message transport**:

| Usage               | Event Kind            | Purpose                                                               |
| ------------------- | --------------------- | --------------------------------------------------------------------- |
| Private DMs         | kind 14 -> 13 -> 1059 | NIP-17 gift-wrapped DMs                                               |
| Location channels   | kind 20000            | Ephemeral geohash room messages                                       |
| Presence heartbeats | kind 20001            | Geohash presence announcements                                        |
| Location notes      | kind 1                | Notes posted to a geohash cell, with NIP-10 replies and `imeta` media |
| Reactions           | kind 7                | Reactions to a location note                                          |
| Deletions           | kind 5                | Withdraw a location note; carries the cell's `g` tag                  |
| Media upload auth   | kind 24242            | Blossom upload authorization                                          |
| Courier drops       | kind 1401             | Store-and-forward relay mailboxes                                     |

### 4.3 NIP-17 Gift-Wrap Encryption

Private messages use a 3-layer wrapping scheme:

1. **Rumor** (kind 14): The actual message content, unsigned.
2. **Seal** (kind 13): The rumor encrypted to the recipient's key, signed by the **sender's real key** (authentication).
3. **Gift Wrap** (kind 1059): The seal encrypted under a **throwaway ephemeral key**. The outer layer hides the sender's identity from relay operators.

This means relays learn neither who is talking to whom nor what they are saying.

The cipher inside each layer is bitchat's legacy `v2:` construction ([PROTOCOLS.md section 7.1](../spec/PROTOCOLS.md#71-the-nostr-dm-construction-is-not-the-published-nip-44)). bitchat-ios also speaks the published NIP-44 v2 and plain NIP-17 to standard Nostr clients, and learns each npub's mode from what that npub sends it: an npub that sends a legacy `bitchat1:` DM gets legacy back, and one that sends content without the `bitchat1:` prefix is answered in NIP-44 v2 from then on. bitchat-android speaks the legacy construction only.

### 4.4 Tor Integration

All Nostr and geodata traffic routes through a **Tor SOCKS5 proxy** by default (fail-closed) on both platforms. Both embed **Arti**, the Rust Tor client. Neither ships bridges or pluggable transports.

On bitchat-ios:

- SOCKS5 on `127.0.0.1:39050`.
- `TorURLSession` wraps all URL sessions; `TorManager` manages lifecycle.
- `NostrRelayManager` and `GeoRelayDirectory` both await Tor readiness before starting.
- **Fail-closed**: the app will not connect at all if Tor hasn't bootstrapped.

### 4.5 Relay Network

- The `georelays` toolchain tracks and geolocates bitchat-capable relays (section 11).
- The `GeoRelayDirectory` routes a location channel to the 5 relays nearest the cell, for both publishing and subscribing. bitchat-ios breaks distance ties by relay host; bitchat-android has no explicit tie-break.

### 4.6 Geohash Location Channels

Location channels are Nostr channels scoped by [geohash](https://en.wikipedia.org/wiki/Geohash) precision:

| Channel Level | Geohash Length | Coverage               |
| ------------- | -------------- | ---------------------- |
| region        | 2 chars        | Country / large region |
| province      | 4 chars        | State / province       |
| city          | 5 chars        | City                   |
| neighborhood  | 6 chars        | District               |
| block         | 7 chars        | City block             |

Each geohash level gets its own Nostr identity (derived from the base identity + geohash string), and messages are published to the closest geographic relay(s) for that precision level.

Beyond these location-derived levels, a user can teleport to any cell by entering its geohash directly (1 to 12 characters) or by picking it on an offline globe drawn from bundled Natural Earth geometry, where the cell under the crosshair is the selection and zooming sets its precision. A teleported cell uses the same per-geohash identity and relay selection but runs over Nostr only, since nobody in Bluetooth range is in it, and its messages carry a `t=teleport` tag so other clients list the sender as teleported rather than nearby.

Presence heartbeats (kind 20001) are broadcast only to **region, province, and city** precision levels; the app explicitly refuses to broadcast presence at neighborhood/block level for privacy reasons.

## 5. Identity and Cryptography

### 5.1 Key Pairs

Each device holds **two long-term key pairs** in the Keychain:

| Key                 | Algorithm  | Purpose                                                         |
| ------------------- | ---------- | --------------------------------------------------------------- |
| Static identity key | Curve25519 | Noise key agreement; SHA-256 fingerprint = stable peer identity |
| Signing key         | Ed25519    | Packet signatures on the mesh                                   |

These are generated once on first launch and never leave the device (except through secure key exchange).

### 5.2 Noise Protocol XX Pattern

For **live BLE sessions**, bitchat runs the [Noise Protocol Framework](https://noiseprotocol.org) `XX` pattern:

- **3-message handshake**: `e -> e,ee,s,es -> s,se`
- **Mutual authentication**: both sides verify each other's static keys.
- **Identity hiding**: identities are only revealed after initial key exchange.
- **Forward secrecy**: session keys are ephemeral; compromise of static keys does not expose past sessions.
- **Cipher suite**: Curve25519 / ChaCha20-Poly1305 / SHA-256.

After handshake, all private payloads (messages, delivery acks, read receipts) ride inside the session as typed ciphertext. Intermediate relay nodes see only opaque `noiseEncrypted` packets. bitchat-ios's `NoisePayloadType` covers messages and receipts (`0x01` to `0x03`), group states (`0x06`, `0x07`), live voice (`0x08`), verification and vouches (`0x10` to `0x12`), private files (`0x20`), the session's identity proof (`0x21`) and the Nostr route exchange (`0x22`).

### 5.3 Noise X (Courier / Offline Sealing)

For offline courier envelopes, the **Noise X** (one-way) pattern is used:

- Sealed to the recipient's **static** key.
- Sender identity is authenticated inside the ciphertext.
- **No forward secrecy** on its own: compromise of the recipient's static key exposes undelivered sealed mail.
- bitchat-ios closes that gap with one-time prekeys (section 5.5) whenever it holds the recipient's verified bundle, and falls back to this static seal otherwise.

### 5.4 Peer Identity and Favorites

- On the mesh, peers appear under a **short 8-byte (16 hex char) peer ID**: the first 8 bytes of the SHA-256 fingerprint of the Noise static key. It is stable across sessions and reboots and changes only when a panic wipe replaces the identity.
- **Saving a peer as a contact** (a favorite, in bitchat-android and in bitchat-ios's wire names) pins their full Noise public key (64-hex fingerprint), making identity survive across sessions.
- A peer's **Nostr public key** travels inside the Noise session, which enables the internet delivery path. It rides the favorite notice: `[FAVORITED]:npub` on bitchat-android, and on bitchat-ios a signed binding, `[FAVORITED]:npub:noise:signing:sig`, a BIP-340 signature over `SHA256("bitchat-invite-v1" || noise || signing)`. bitchat-ios also sends the same string as Noise payload `0x22` (`nostrRouteExchange`) once both sides have exchanged a DM.
- **QR code verification** optionally binds a human nickname to a cryptographic fingerprint in person.

### 5.5 One-Time Prekeys (bitchat-ios)

bitchat-ios gossips signed one-time prekey bundles in their own sync round, and seals courier mail to an assigned prekey when it holds the recipient's verified bundle, falling back to the static key otherwise. It trusts a bundle only under a signing key its owner proved inside a Noise session (`0x21`), never an announce's. Until then the bundle is held, neither stored nor relayed. It refuses one dated more than 5 min ahead or older than 7 days, and keys each stored bundle to the signing key that verified it. bitchat-android has no prekey packet type.

### 5.6 Android Crypto

bitchat-android runs the same Noise suite (X25519, ChaCha20-Poly1305, SHA-256) and derives the peer ID the same way, as the **first 16 hex characters** of the Noise identity fingerprint.

## 6. Store-and-Forward System

Four layered mechanisms cover a recipient who is offline. **All persisted state is wiped by panic mode.**

### 6.1 Sender Outbox

```text
100 messages per peer, 24-hour TTL, 8 retry attempts max
Persisted as AES-ChaChaPoly ciphertext (key in Keychain; plaintext never touches disk)
```

- Private messages without a prompt route are retained per peer.
- Re-sent on reconnect events until a delivery or read ack clears them.
- On expiry or retry cap exhaustion: the UI surfaces a visible failure.

### 6.2 Courier System (Physical Carry)

When no transport can deliver:

1. The message is **sealed** (Noise X) into a **courier envelope**.
2. The envelope is handed to up to **4 connected peers** who may physically encounter the recipient.

**Opaque addressing:** The only routing information is a **16-byte rotating recipient tag**: an HMAC of the recipient's static key and the UTC day. Only parties who already know the recipient's key can compute this tag. Couriers see nothing about sender, recipient, or content. Tags rotate daily. They are NOT unlinkable: anyone who has heard a peer's announce can compute that peer's tag for any day. See PROTOCOLS.md section 6.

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

- Public broadcast messages are **cached** (1,000 packets and 8 MiB of payload on bitchat-ios, 100 packets on bitchat-android) and reconciled between peers every **15 seconds** on bitchat-ios and **30 seconds** on bitchat-android.
- Uses **[Golomb-Coded Set](https://en.wikipedia.org/wiki/Golomb_coding) (GCS) filters** (like Bitcoin's compact block filters): each side advertises what it holds, the other returns what is missing.
- Messages stay sync-able for **6 hours** (fragments and file transfers: 15 minutes).
- Cache persists to disk so a device that walks between two partitions, or relaunches later, serves the room's recent history.

### 6.4 Nostr Mailboxes

- Gift-wrapped private messages rest on Nostr relays indefinitely (subject to relay policy).
- On reconnect, clients **re-subscribe with a lookback** (48 hours 15 minutes on bitchat-ios, 48 hours on bitchat-android), covering the both-devices-offline case. bitchat-ios still holds a rumor to 24 hours (plus 15 minutes of skew) once it opens it.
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
2. **Nostr fallback**: if the peer has a Nostr route, learned from the favorite notice, Noise `0x22` or a group's member map. On bitchat-ios a DM that went over the mesh also goes over Nostr when no `DELIVERED` arrives within 4 s.
3. **Courier + Bridge**: if neither can deliver, seal into a courier envelope for physical carry **and** deposit on a Nostr relay.

`canDeliverPromptly()` on a transport checks active connection state plus Noise session establishment, not just BLE reachability.

### 7.3 Group / Channel Chats

bitchat-ios has one public mesh room (`#mesh`) plus the location channels, and IRC-style commands: `/m` (`/msg`), `/w` (`/who`), `/clear`, `/hug`, `/slap`, `/block`, `/unblock`, `/group`, `/ping`, `/trace`, `/pay`, `/drop` and `/help`. There are no named or password-protected channels. Private groups (`/group`) are sealed to their members and run over the mesh and Nostr. A creator can name co-admins, and a roster holds up to 64 members. A member that sees a post from an epoch it holds no key for asks an admin for the current state (a `BCKS1` request inside Noise `0x07`). Photos ride as encrypted Blossom media.

bitchat-ios also has a bulletin board (packet type `0x23`): signed posts that persist until an author-chosen expiry (1 h, 6 h, 24 h, 7 days or permanent) and spread by gossip sync. An `urgent` tag on a received location note is ignored. It is not in the bitchat-android type registry.

### 7.4 Gateway Mode

A "gateway" device can bridge the BLE mesh to the Nostr internet:

- `GatewayService` and `BridgeService` on iOS and `TransportBridgeService` on Android act as bridges.
- A gateway carries a `nostrCarrier` capability bit in its announce.
- Devices can deposit `nostrCarrier` packets (type `0x28`) into the gateway's BLE uplink for relay to the internet, enabling mesh-only devices to reach the Nostr network.
- A bitchat-ios gateway carries kinds 20000 (location chat), 1 (location notes) and 7 (reactions) both ways, and a poster's own phone republishes the notes and reactions it held once it is online.
- bitchat-ios delivers or relays a broadcast carrier only when it passes a gate: the right kinds for its direction (20000, 1 and 7 with a `g` tag from a gateway, 20000 and 20001 with an `r` tag from a bridge), fresh within 15 minutes, a valid Schnorr signature, and at most 720 checks a minute.

## 8. Media Support: What Really Works

### 8.1 Images

**Status: Supported over the BLE mesh. Over Nostr, bitchat-ios groups only.**

- Supported formats: JPEG, PNG, GIF, WebP.
- Images are sent as `fileTransfer` packets (type `0x22`), fragmented for the radio (section 3.5).
- **Hard size limit: 1 MiB.**
- Explicit user accept before anything touches disk (no auto-download).
- Magic byte validation: declared MIME type must match actual file header bytes.
- Sender authentication required: files from unverified/unknown peers are dropped.
- **Gossip sync**: image transfer progress tracked and sync-able for 15 minutes.
- **Couriers carry text only** (16 KiB courier envelope cap); images cannot be physically relayed.
- Nostr path: bitchat-ios uploads the file, encrypted, to a Blossom media server and sends a `[bitchat-media:v1:...]` marker in its place. Groups carry it, and a one-to-one DM over Nostr carries a marker past the 255-byte DM cap as extended content (`0x02`, PROTOCOLS section 6.2), which Airhop decodes and bitchat-android refuses. bitchat-android sends no media over Nostr. Airhop sends and opens photos and voice notes this way, under bitchat-ios's rules (ARCHITECTURE.md, "Attachments").

### 8.2 Audio / Voice Notes

**Status: Fully supported over BLE mesh.**

- AAC-LC at 16 kHz mono in an `.m4a` file: 16 kbps on bitchat-ios, 20 kbps on bitchat-android.
- Hold the mic button to record; on release the whole `.m4a` ships as a `fileTransfer` (type `0x22`), so the receiver hears it only once the entire file arrives.
- Supported MIME types: `audio/mp4`, `audio/m4a`, `audio/aac`, `audio/mpeg` (mp3), `audio/wav`, `audio/ogg`.
- PDFs and arbitrary binary (`application/octet-stream`) are also allowed.
- Subject to the **1 MiB limit**; long recordings will be rejected.
- **Geohash channels**: media cannot be sent.

### 8.3 Video

A recorded clip or gallery video is sent as a file, transcoded to fit and named `clip_*.mp4`.

Live video follows bitchat's LIVE_VIDEO_V1 spec: `VIDEO_FRAME` (`0x2D`) in the room and Noise payload `0x0A` in a DM, H.264 Constrained Baseline with AAC-LC audio, packets of at most 352 bytes protected by Reed-Solomon parity, and a final `video_<id>.mp4` that replaces viewers' live copy when it fits 100 KiB.

### 8.4 Push-to-Talk / Live Voice Streaming

**Status: Supported on both platforms.** `voiceFrame` (`0x29`) is the only type above `0x22` in bitchat-android's registry, so a live burst crosses between the two.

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

**Pipeline (bitchat-ios):** the design is in `docs/PUSH-TO-TALK-DESIGN.md` in the bitchat-ios repository.

- `AVAudioEngine` input tap -> `PTTInputResampler` -> `PTTFrameEncoder` -> packetizer -> BLE.
- Simultaneously writes to `.m4a` for finalized note delivery (no remux needed).
- 8 concurrent receive assemblies max, 384 KiB per burst cap, and a burst with no frames for 3 s counts as ended.
- Flood protection: drop inbound frames beyond ~3× realtime per sender.
- Playback: `ChatLiveVoiceCoordinator` feeding `PTTBurstPlayer` through the jitter buffer.

### 8.5 Video Calling

**Status: Not implemented.** No packet type carries a two-way video call, and the BLE mesh's ~18 KiB/s per link leaves too little for one. Live video (section 8.3) is one-way.

## 9. iOS Codebase Walkthrough

### 9.1 iOS Directory Structure

```text
bitchat/ios/bitchat/
├── App/               # AppRuntime (composition root), ConversationStore, LocationChannelsModel
├── Features/
│   ├── media/         # ImageUtils.swift
│   └── voice/         # PTTAudioCodec, PTTCaptureEngine, PTTBurstPlayer, VoiceRecorder
├── Identity/          # IdentityModels.swift, SecureIdentityStateManager.swift
├── Models/            # BitchatMessage, BitchatPeer, NoisePayload, ReadReceipt
├── Noise/             # NoiseProtocol, NoiseSession, NoiseSessionManager, SecureNoiseSession
├── Nostr/             # NIP-17, GeoRelayDirectory, NostrIdentity, NostrRelayManager
├── Protocols/         # (shared protocol definitions)
├── Services/
│   ├── BLE/           # the BLE mesh engine
│   ├── Board/         # Bulletin board feature
│   ├── Courier/       # CourierStore, MessageOutboxStore, StoreAndForwardMetrics
│   ├── Gateway/       # BridgeService, GatewayService (mesh->Nostr bridge)
│   ├── Groups/        # GroupProtocol, GroupStore
│   ├── Prekeys/       # PrekeyBundleStore, LocalPrekeyStore
│   ├── NoiseEncryptionService.swift # Noise crypto operations
│   ├── MessageRouter.swift   # Central routing logic
│   ├── NostrTransport.swift  # Nostr as a Transport impl
│   ├── Transport.swift       # Transport protocol + events
│   └── TransportConfig.swift # All tuning constants
├── Sync/              # GCSFilter, GossipSyncManager, RequestSyncManager
├── ViewModels/        # ChatViewModel (legacy hub), ChatViewModelBootstrapper
└── Views/             # SwiftUI views
```

### 9.2 Key Classes

| Class/File                     | Role                                                             |
| ------------------------------ | ---------------------------------------------------------------- |
| `AppRuntime.swift`             | Composition root that wires all services on launch               |
| `BLEService.swift`             | CoreBluetooth dual-role mesh engine (central + peripheral)       |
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
| `BLEScanDutyPolicy.swift`      | Adaptive scan duty cycling for battery                           |
| `BLEFanoutSelector.swift`      | Deterministic broadcast subsetting                               |
| `BLEFragmentHandler.swift`     | Fragment assembly and re-injection                               |
| `BLEAnnounceHandler.swift`     | Peer discovery via signed announcements                          |
| `GatewayService.swift`         | Bridges mesh `nostrCarrier` packets to Nostr internet            |

### 9.3 iOS-Specific Features

- **Tor integration** (Arti/Rust xcframework).
- **macOS support** (a native macOS target in the same project, not Catalyst).
- **Share Extension** (`bitchatShareExtension`): share content into bitchat from other apps.
- **Keychain** for key storage (iOS Keychain API).
- **Background BLE** via CoreBluetooth state restoration.
- **Tri-Band Radio**: UWB ranging for Crew Radar and in-person verification, peer-to-peer Wi-Fi for private media from 16 KiB to 16 MiB (on by default, iPhone to iPhone, Bonjour discovery), and a bridge to an external Meshtastic or RNode LoRa radio. UWB and LoRa are opt-in, and all three fall back to BLE. Airhop runs none of it; its payload types and capability bits are recorded in [PROTOCOLS.md](../spec/PROTOCOLS.md) so none is reused.

## 10. Android Codebase Walkthrough

### 10.1 Android Directory Structure

```text
bitchat/android/app/src/main/java/com/bitchat/android/
├── BitchatApplication.kt     # Application class
├── MainActivity.kt
├── MainViewModel.kt
├── core/                     # Core utilities
├── crypto/                   # EncryptionService.kt (X25519 + ChaCha20-Poly1305)
├── favorites/                # Favorite peer management
├── features/
│   ├── file/                 # FileUtils.kt
│   ├── media/                # ImageUtils.kt
│   └── voice/                # VoiceRecorder.kt, VoiceVisualizer.kt, Waveform.kt
├── geohash/                  # Geohash utilities
├── hotspot/                  # Share the APK from a local hotspot (ApkWebServer, QR)
├── identity/                 # Identity management
├── mesh/                     # BLE mesh engine
│   ├── BluetoothMeshService.kt  # Main mesh coordinator
│   ├── BluetoothConnectionManager.kt
│   ├── BluetoothGattClientManager.kt
│   ├── BluetoothGattServerManager.kt
│   ├── MeshCore.kt           # Shared mesh coordinator
│   ├── MessageHandler.kt     # Message type processing
│   ├── PacketRelayManager.kt # Relay decisions
│   ├── FragmentManager.kt    # Fragmentation/reassembly
│   ├── SecurityManager.kt    # Dedup + signature verification
│   ├── StoreForwardManager.kt # Offline message cache
│   ├── PeerManager.kt        # Peer lifecycle
│   └── PowerManager.kt       # Battery/scan management
├── model/                    # Data models (BitchatMessage, etc.)
├── net/                      # ArtiTorManager (Tor), OkHttpProvider
├── noise/                    # Noise protocol implementation
├── nostr/                    # Nostr client
│   ├── NostrClient.kt
│   ├── NostrRelayManager.kt
│   ├── NostrProtocol.kt      # NIP-17 implementation
│   ├── GeohashMessageHandler.kt
│   ├── RelayDirectory.kt
│   └── NostrIdentity.kt
├── protocol/                 # BitchatPacket, MessageType, SpecialRecipients
├── service/                  # TransportBridgeService, boot receiver
├── services/                 # VerificationService
├── sync/                     # GossipSyncManager
├── ui/                       # Jetpack Compose UI
├── util/                     # AppConstants, utilities
└── wifi-aware/               # Wi-Fi Aware transport (off unless enabled in debug settings)
```

A separate `wear/` module holds the Wear OS companion.

### 10.2 Key Differences from iOS

| Aspect         | iOS                             | Android                                  |
| -------------- | ------------------------------- | ---------------------------------------- |
| Crypto         | Noise XX (Curve25519/ChaCha20)  | Same: `Noise_XX_25519_ChaChaPoly_SHA256` |
| Tor            | Yes (Arti/Rust)                 | Yes (Arti, `ArtiTorManager.kt`)          |
| UI             | SwiftUI                         | Jetpack Compose + Material Design 3      |
| Background BLE | CoreBluetooth state restoration | Foreground service required              |
| macOS support  | Yes (native macOS target)       | No                                       |
| Wi-Fi Aware    | No                              | Off unless enabled in debug settings     |

## 11. Georelays Infrastructure

### 11.1 What It Is

The `georelays` repository is a **standalone toolchain** for discovering, filtering, and geolocating Nostr relays. It is not part of the app but infrastructure that produces the `nostr_relays.csv` dataset that the apps consume.

### 11.2 Pipeline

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

### 11.3 Automation

A GitHub Actions workflow runs the full pipeline daily and commits the results to `georelays`. bitchat-android fetches `nostr_relays.csv` from `georelays` directly; bitchat-ios fetches a reviewed copy kept in its own repository:

```text
https://raw.githubusercontent.com/permissionlesstech/bitchat/refs/heads/main/relays/online_relays_gps.csv
```

### 11.4 Usage in the App

The iOS `GeoRelayDirectory` class:

1. Tries the cached CSV from app support directory.
2. Falls back to bundled CSV files (shipped with the app).
3. Fetches remote CSV via `TorURLSession` (Tor-proxied).
4. `closestRelays(toGeohash:count:)` returns the nearest relay URLs by Haversine distance.

### 11.5 Scale

- Hundreds of Nostr relays worldwide.
- Subset support kind 20000 (bitchat-specific).
- Coverage maps and heatmaps tracked in `georelays/assets/`.
- IPv4-only geolocation (IPv6-only relays are skipped).

## 12. Cross-Platform Protocol Compatibility

bitchat-android shares bitchat-ios's header layout, framing and core packet types, but implements only a subset of the types. Its `MessageType` enum carries `0x01` to `0x03`, `0x10`, `0x11`, `0x20` to `0x22` and `0x29`. Everything else is bitchat-ios only: `0x04` courier envelope, `0x23` board post, `0x24` prekey bundle, `0x25` group message, `0x26`/`0x27` ping and pong, `0x28` gateway carrier, and the allocated `0x2C` (`announceV2`). bitchat-android ignores those as unknown types. Key shared elements:

| Element                    | Value                                                                                                |
| -------------------------- | ---------------------------------------------------------------------------------------------------- |
| BLE Service UUID (mainnet) | `F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C`                                                               |
| BLE Characteristic UUID    | `A1B2C3D4-E5F6-4A5B-8C9D-0E1F2A3B4C5D`                                                               |
| Peer ID format             | First 16 hex chars of Noise identity SHA-256 fingerprint                                             |
| TTL                        | 7 hops default                                                                                       |
| Packet types               | Same byte values for the types both implement                                                        |
| Announcement format        | Same binary layout (AnnouncementPacket)                                                              |
| Deduplication              | Same 5-minute window over sender, timestamp, type and payload; the hash form differs and stays local |
| Fragment size              | Same on both platforms (section 3.5)                                                                 |

## 13. Distance Limitations

### 13.1 BLE Radio Range

Bluetooth LE typically reaches **10–100 meters** depending on:

- Environment (walls, interference, obstacles).
- Device antenna quality.
- BLE power level (most phones use ~4 dBm).

In practice: **~30–50 meters** in open air, **10–20 meters** through walls.

### 13.2 Multi-Hop Extension

With TTL = 7, a message can traverse up to **7 hops**. In a dense crowd or city environment where peers are ~30–50 meters apart:

```text
7 hops × 30–50 m ≈ 210–350 meters effective range
```

In a dense indoor environment (15 m per hop through walls):

```text
7 hops × 15 m ≈ 105 meters
```

Range scales with the density of users. In a crowded stadium or protest, with hundreds of people all running bitchat, effective range can cover the entire venue. With sparse users (e.g., countryside), range is severely limited.

### 13.3 The Internet Extension

When BLE cannot reach, the Nostr path has **global range**, but requires internet connectivity. Mutual favorites can exchange messages across continents via Nostr relays.

### 13.4 The Courier Extension

When neither BLE nor Nostr is available, the courier system relies on **physical movement** of people. If a device carrier walks from one mesh partition to another, messages flow. This has effectively **unlimited range** but **unbounded and unpredictable latency** (could be hours).

## 14. Is It Truly Offline?

Partly.

### 14.1 Fully Offline (No Internet Needed)

- **BLE mesh chat**: public channels and private DMs within radio range.
- **Multi-hop relay**: up to 7 hops through nearby devices.
- **Store-and-forward**: messages queued in outbox, delivered on reconnect.
- **Courier system**: sealed envelopes physically carried by other users.
- **Gossip sync**: public message history reconciled between peers.
- **Voice notes**: sent as file transfers over BLE.
- **Image sharing**: sent as file transfers over BLE (≤ 1 MiB).

### 14.2 Requires Internet

- **Location (geohash) channels**: Nostr relays are internet-only.
- **Cross-mesh DMs to non-nearby mutual favorites**: requires Nostr delivery.
- **Courier drop on relays**: the internet bridge courier path.
- **Relay discovery updates**: fetching fresh `nostr_relays.csv`.
- **Tor bootstrapping**: requires initial internet to bootstrap Tor circuits.

### 14.3 The Offline Story in Practice

Fully offline, bitchat keeps working with less:

- You lose contact with people who are not physically nearby.
- Location channels go silent.
- The app functions as a local encrypted mesh chat for people in the same physical space.

This makes it valuable for **protests, disaster zones, events, and remote areas**, but not as a full replacement for internet messaging when you need to reach people who are far away.

## 15. Privacy and Security Model

### 15.1 What Is Private

- **Message content**: all private messages are E2E encrypted (Noise XX on mesh, NIP-17 on Nostr).
- **Relay operators**: Nostr relays see only encrypted event blobs; the sender/recipient identities are hidden by the gift-wrap layer.
- **Courier carriers**: couriers carry opaque ciphertext addressed by a daily-rotating tag; they learn nothing about sender, recipient, or content.
- **Tor**: all internet traffic is onion-routed, hiding IP address from relay operators. No bridges or pluggable transports on either platform, so the connection to the Tor network is itself visible to anyone inspecting traffic.

### 15.2 What Is Observable

- **BLE proximity and identity**: anyone with a BLE scanner can detect that a device with bitchat is nearby. The peer ID never rotates, and announces carry the nickname and static keys in cleartext, so a passive listener can follow a device between places.
- **PTT timing fingerprint**: a live burst's steady cadence (about 15 packets a second) reveals that someone is speaking, even under Noise encryption.
- **Mesh participation**: a relay device is detectable as an active node.

### 15.3 Relay Node Trust

- Relay nodes cannot read private traffic (only opaque padded ciphertext).
- A malicious relay can **drop** messages (mitigated by courier redundancy and outbox retry).
- A malicious relay **cannot** amplify messages beyond their TTL, but it can recognize a device across days, since the peer ID never rotates (see above).

### 15.4 Replay Protection

- Public broadcasts: a 2-minute timestamp window on live packets, 6 hours for ones served by gossip sync, plus deduplication.
- Private payloads: protected by Noise nonces (replay invalidates MAC).

### 15.5 Panic Wipe

Triple-tap the app logo and confirm the dialog -> **erases**:

- Identity keys (Keychain)
- Favorites list
- All carried courier envelopes
- Sealed outbox
- Archived public history
- Gossip sync cache
- Delivery metrics

## 16. Gaps and Known Limitations

### 16.1 Technical Gaps

| Gap                                    | Severity | Notes                                                                   |
| -------------------------------------- | -------- | ----------------------------------------------------------------------- |
| **No video calling**                   | High     | Architecturally infeasible over BLE; would require internet path        |
| **Courier envelopes = text only**      | Medium   | 16 KiB cap; images cannot be physically relayed                         |
| **No media over Nostr on Android**     | Medium   | bitchat-android sends no Blossom media; bitchat-ios and Airhop do       |
| **Courier forward secrecy is partial** | Medium   | Prekey sealing on bitchat-ios only, static-key Noise X without a bundle |
| **No offline geohash channels**        | Design   | Geohash = Nostr only; no BLE geohash broadcast                          |
| **Wi-Fi Aware (Android)**              | Low      | Off unless enabled in debug settings; none on iOS                       |

### 16.2 Operational Gaps

| Gap                                  | Notes                                                                                                      |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **Sparse network problem**           | With few users, mesh range collapses; the network requires critical mass                                   |
| **Discovery requires proximity**     | You cannot find strangers unless they are physically nearby or mutual favorites                            |
| **No push server (bitchat-android)** | Notifications fire only while the app process is alive, so a force-stopped app stays silent until reopened |
| **Large file transfers**             | 1 MiB cap; no chunked streaming or resumable transfers                                                     |
| **Relay quality variance**           | Not every relay reliably accepts kind 20000; the georelays filter checks it, but results drift             |
| **Android battery optimization**     | Many Android OEMs aggressively kill background apps, disrupting BLE mesh                                   |

### 16.3 Protocol Gaps

| Gap                                | Notes                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| **Multi-hop courier routing**      | Envelopes spread under a copy budget, not by encounter history                          |
| **Probabilistic relay**            | No TTL boosting for dense or sparse graphs                                              |
| **Public rooms are not encrypted** | `#mesh` and location channels are signed, not encrypted; only private groups are sealed |
| **No key rotation**                | Long-lived static keys and a never-rotating peer ID                                     |

## 17. Roadmap and Future Work

The whitepaper's "Future Work" list (section 9):

1. **Prekey-based forward secrecy for courier envelopes**: already in bitchat-ios (section 5.5).
2. **Couriered media beyond the 16 KiB text cap**: would need a larger envelope and memory-pressure handling.
3. **Probabilistic relay and edge-of-network TTL boosting**: for very dense and very sparse graphs.
4. **Multi-hop courier routing informed by encounter history**: routing based on how often peers meet.
5. **Rotating on-air identity**: epoch-rotating peer IDs, with static keys disclosed only inside the handshake.
6. **Padding for non-Noise packet types**, and for frames needing more than 255 bytes of padding.
7. **An optional neighbor list** in announcements, or one restricted to authenticated links.

## 18. Technology Stack Summary

### 18.1 iOS

| Layer          | Technology                                                                       |
| -------------- | -------------------------------------------------------------------------------- |
| Language       | Swift 5.9+                                                                       |
| UI             | SwiftUI (iOS + macOS)                                                            |
| BLE            | CoreBluetooth (dual central/peripheral)                                          |
| Noise Protocol | Custom Swift implementation                                                      |
| Nostr          | Custom Swift NIP-17/NIP-59 implementation                                        |
| Tor            | Arti (Rust, bundled as xcframework)                                              |
| Crypto         | CryptoKit (Curve25519, ChaCha20-Poly1305, SHA-256) + P256K (secp256k1 for Nostr) |
| Compression    | Raw DEFLATE (`COMPRESSION_ZLIB`)                                                 |
| Key Storage    | iOS Keychain                                                                     |
| Persistence    | File system (AES-ChaChaPoly encrypted), UserDefaults                             |
| Geolocation    | DB-IP database via `georelays`                                                   |
| Min OS         | iOS 17.0, macOS 14.0 (universal)                                                 |

### 18.2 Android

| Layer          | Technology                                     |
| -------------- | ---------------------------------------------- |
| Language       | Kotlin                                         |
| UI             | Jetpack Compose + Material Design 3            |
| BLE            | Android BluetoothLE API (GATT client + server) |
| Noise Protocol | Custom Kotlin implementation                   |
| Nostr          | Custom Kotlin NIP-17 implementation            |
| Tor            | Arti                                           |
| Crypto         | X25519 + ChaCha20-Poly1305 (Noise XX, as iOS)  |
| Compression    | Raw DEFLATE (`java.util.zip.Deflater`, nowrap) |
| Key Storage    | Android Keystore                               |
| Persistence    | Coroutines + ConcurrentHashMap, file system    |
| Min API        | 26 (Android 8.0)                               |

### 18.3 Georelays

| Layer       | Technology                            |
| ----------- | ------------------------------------- |
| Discovery   | Python (asyncio, aiohttp, websockets) |
| Filtering   | Bash + `nak` CLI (Nostr toolkit)      |
| Geolocation | Python + DB-IP IPv4 city database     |
| Automation  | GitHub Actions (daily cron)           |
| Output      | CSV (URL, Lat, Lon) consumed by apps  |

## Appendix: Key Constants Reference

These are bitchat's constants, not Airhop's.

| Constant                      | Value                                              | Meaning                                                                                                          |
| ----------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| TTL default                   | 7                                                  | Max hops for a packet                                                                                            |
| Dense graph threshold         | 6                                                  | ≥ 6 links = dense; clamp broadcast TTL to 5                                                                      |
| Jitter range                  | 10–220 ms                                          | Relay wait before re-sending                                                                                     |
| Dedup seen-set                | 1,000 entries, 5 min expiry                        | Duplicate suppression                                                                                            |
| Announce interval (isolated)  | 4 s                                                | Presence heartbeat when alone                                                                                    |
| Announce interval (connected) | 15–30 s jittered                                   | Presence heartbeat when in mesh                                                                                  |
| Peer reachable window         | 60 s verified, 45 s unverified                     | How long a peer stays "reachable" after last announce                                                            |
| Fragment size                 | 469 bytes                                          | Per-fragment chunk (BLE MTU limited)                                                                             |
| Max concurrent assemblies     | 128                                                | Fragment reassembly slots                                                                                        |
| Fragment timeout              | 30 s, from the last fragment on iOS                | Abandon incomplete fragment sets                                                                                 |
| Fragment assembly cap         | By type iOS; 256 fragments (about 117 KiB) Android | Reassembled payload hard limit; Android's nominal 1 MiB cap never binds                                          |
| Outbox TTL                    | 24 h                                               | Max retention for queued DMs                                                                                     |
| Outbox per-peer cap           | 100 messages                                       |                                                                                                                  |
| Outbox retry cap              | 8 attempts                                         | After 8 failures: drop + notify user                                                                             |
| Courier per-favorite          | 5 envelopes                                        | Deposit quota for mutual favorites                                                                               |
| Courier per-verified          | 2 envelopes                                        | Deposit quota for verified strangers                                                                             |
| Courier pool                  | 40 total, at most 20 verified                      |                                                                                                                  |
| Courier envelope max size     | 16 KiB                                             | Text-only; no media                                                                                              |
| Courier envelope TTL          | 24 h                                               |                                                                                                                  |
| Copy budget (spray-and-wait)  | 4 initial, 8 max                                   |                                                                                                                  |
| Gossip sync interval          | 15 s iOS, 30 s Android                             | Public message reconciliation cadence                                                                            |
| Gossip public message window  | 6 h                                                | How long messages stay sync-able                                                                                 |
| Gossip fragment/file window   | 15 min                                             | Shorter window for transfers                                                                                     |
| Gossip cache size             | 1,000 packets and 8 MiB iOS, 100 packets Android   |                                                                                                                  |
| Nostr lookback on reconnect   | 48 h 15 min iOS, 48 h Android                      |                                                                                                                  |
| Announce neighbor list        | 10 peers                                           | Topology carried in each announce                                                                                |
| BLE PTT burst content budget  | 210 bytes                                          | A voice packet (at most 298 bytes) fits one 512-byte write, so it never fragments; voice frames are never padded |
| PTT max burst duration        | 120 s                                              |                                                                                                                  |
| PTT jitter buffer             | 350 ms                                             | Before starting live playback                                                                                    |

### Where Airhop Differs

Airhop matches every value a carrier or peer can observe, because anything on the wire is judged by the other device's limits. Its only deliberate differences are local:

| Constant                | bitchat    | Airhop |
| ----------------------- | ---------- | ------ |
| Outbox TTL              | 24 h       | 7 days |
| DM inbox relay lookback | about 48 h | 7 days |

The outbox is the sender's own queue and never goes on the wire. Courier envelopes held by others still expire at 24 h, as bitchat carriers enforce, so the sender's queue is the only thing that can deliver on a later encounter, and a week covers people who do not meet daily. Retries stay bounded by the 8-attempt cap rather than the clock, so the longer life costs no airtime. The inbox lookback follows it, because a sender republishes unacknowledged mail only on a delivery opportunity, so a two-day window would lose a message to someone away longer than that.

_For how Airhop behaves, read [ARCHITECTURE.md](../spec/ARCHITECTURE.md). The bitchat protocol is public domain (Unlicense). Airhop is MIT licensed._
