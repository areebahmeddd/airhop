# Airhop: Architecture

How Airhop fits together and why each layer is built the way it is. Read it before changing a subsystem's shape. For exact bytes, constants and packet types, [PROTOCOLS.md](PROTOCOLS.md) is the contract, and this document links to it rather than restating it. What is planned and when is in [ROADMAP.md](../design/ROADMAP.md).

## Table of Contents

1. [At a Glance](#1-at-a-glance)
2. [Identity](#2-identity)
3. [Transport Stack](#3-transport-stack)
4. [Running in the Background](#4-running-in-the-background)
5. [Encryption](#5-encryption)
6. [Messaging](#6-messaging)
7. [Channels and Groups](#7-channels-and-groups)
8. [Payments](#8-payments)
9. [Privacy and Tor](#9-privacy-and-tor)
10. [On the Device](#10-on-the-device)
11. [Threat Model](#11-threat-model)
12. [Localization](#12-localization)
13. [Codebase Layout](#13-codebase-layout)
14. [Native Modules](#14-native-modules)
15. [Decision Log](#15-decision-log)

## 1. At a Glance

Airhop is encrypted peer-to-peer messaging over a Bluetooth mesh, with Wi-Fi Aware and LAN links beside it, Nostr for internet reach, embedded Tor and a Cashu wallet.

### Ground rules

- **Offline first.** The radios work with no internet, server or account. Nostr extends their reach, and the feature matrix below says what needs it.
- **bitchat wire compatible.** Airhop nodes appear as ordinary peers to bitchat devices, and bitchat relays Airhop's extension packet types without interpreting them. The [byte layout](PROTOCOLS.md#2-packet-frame-layout), the [packet type registry](PROTOCOLS.md#3-packet-type-registry) and the [routing constants](PROTOCOLS.md#4-routing-constants) are in PROTOCOLS.md.
- **Protocol in TypeScript, bytes in native.** One TypeScript core runs the protocol on both platforms. Native modules move raw bytes and make no protocol or routing decision.

### System overview

```text
┌──────────────────────────────────────────────────────────────────────────┐
│                        SCREENS  (src/features, src/ui)                   │
│  Chats · DMs · Location channels · Groups · Board · Wallet · Profile     │
└────────────────────────────────────┬─────────────────────────────────────┘
                                     │ Zustand stores (src/store, MMKV)
┌────────────────────────────────────▼─────────────────────────────────────┐
│                     MESH SERVICE  (src/services)                         │
│  sendDm ladder: Double Ratchet over a link -> Noise session over the     │
│  mesh -> Nostr gift wrap -> courier; the outbox holds it until a receipt │
│  Also: wallet-service (the only mint caller), tor-routing, bridge,       │
│  geohash channels, device transfer                                       │
└──────────┬─────────────────────────────────────────────┬─────────────────┘
           │                                             │
┌──────────▼───────────────────────────┐   ┌─────────────▼─────────────────┐
│  PROTOCOL CORE  (src/core, pure TS)  │   │  NOSTR  (src/core/nostr)      │
│  crypto: Noise XX / X, Double        │   │  NIP-17/59 gift wrap,         │
│    Ratchet, Ed25519, @noble only     │   │  bitchat nip44-v2 envelope    │
│  mesh/wire: packet codec, TLVs       │   │  NostrClient: 10 nearest geo  │
│  mesh/routing: FloodRouter, dedup,   │   │    relays + up to 5 custom    │
│    fragments, source routes          │   │    per cell; up to 5 for DMs  │
│  mesh/sync: GossipSync (GCS)         │   │  GeoRelayDirectory: the       │
│  mesh/courier, discovery, rooms,     │   │    georelays list, bundled    │
│    voice, video; payments (Cashu)    │   │  Through Arti when Tor is on  │
│  mesh/links: LinkRegistry picks one  │   └───────────────────────────────┘
│    link: Wi-Fi Aware > LAN > BLE     │
└──────────┬───────────────────────────┘
           │ TurboModules (src/bridge), raw bytes only
┌──────────▼───────────────────────────────────────────────────────────────┐
│                  NATIVE MODULES  (android/, ios/, native/)               │
│  AirhopBLEModule   CoreBluetooth / BluetoothGatt                         │
│  AirhopLANModule   Network framework / NsdManager (mDNS)                 │
│  AirhopWiFiModule  Wi-Fi Aware (Android 12+, iOS 26+)                    │
│  AirhopVoiceModule AAC capture and playback                              │
│  AirhopVideoModule H.264 camera, surface decode, MP4 record, transcode   │
│  AirhopTorModule   Arti (Rust), obfs4, Snowflake, WebTunnel (Go)         │
│  AirhopAppModule   restart, boot start, ring alert, APK share            │
│  AirhopWatchModule WatchConnectivity / Wear OS Data Layer                │
└──────────────────────────────────────────────────────────────────────────┘
```

Dependencies point down only: screens read stores and call the mesh service, the service drives the core and the bridge, and the core imports nothing native.

### Feature matrix

| Feature                                              | Offline (BLE)             | Online (Nostr)       | Notes                                                                                                                                   |
| ---------------------------------------------------- | ------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| [Private DMs](#direct-messages)                      | Yes, Noise XX (+ ratchet) | Yes, NIP-17 wrap     | Delivery and read receipts on every path. Double Ratchet only between Airhop peers                                                      |
| [Public channels](#public-channels)                  | Yes, TTL flood            | Yes, kind 20000      | `#bluetooth` is the mesh room; the location channels `#block` to `#region` run on both transports                                       |
| [Private channels](#private-channels-airhop-only)    | Yes, sealed `0x50` packet | Optional, same blob  | Airhop only. Key rides an invite link, no member cap                                                                                    |
| [Private groups](#private-groups-bitchat-compatible) | Yes, sealed `0x25` packet | Yes, NIP-17 wrap     | bitchat compatible. Admin-signed roster                                                                                                 |
| [Bulletin board](#bulletin-board)                    | Yes, signed `0x23` packet | Yes, kind 1 mirror   | Public notices lasting up to 7 days, or permanent in a location cell                                                                    |
| [Store-and-forward courier](#store-and-forward)      | Yes, sealed envelope      | Yes, parked drop     | 24 hour life, as bitchat carriers enforce. Sealed to a one-time prekey for forward secrecy                                              |
| [Location pin](#pins-and-rings)                      | Yes, `0x50` Noise payload | No                   | Airhop only. One point in a DM, sent once                                                                                               |
| [Ring](#pins-and-rings)                              | Yes, `0x51` Noise payload | No                   | Airhop only. A doorbell for someone in range                                                                                            |
| [Photos](#attachments)                               | Yes, as a file            | Yes, through Blossom | Fitted to 256 KiB. Online only in a DM, sealed before upload                                                                            |
| [Voice notes](#attachments)                          | Yes, as a file            | Yes, through Blossom | Recorded AAC at 16 kbps, not live. Online in a DM or group, sealed before upload                                                        |
| [Video sharing](#attachments)                        | Yes, as a file            | No                   | Shrunk to fit its recipient, played inline                                                                                              |
| [File transfer](#attachments)                        | Yes, per-type caps        | No                   | 1 MiB at most, any type                                                                                                                 |
| [Live push-to-talk](#live-voice-and-video)           | Yes, `0x29` bursts        | No                   | Works between Airhop and bitchat                                                                                                        |
| [Live video](#live-voice-and-video)                  | Yes, `0x2D` streams       | No                   | Works between Airhop and bitchat                                                                                                        |
| [Peer discovery](#3-transport-stack)                 | Yes, announce broadcasts  | Yes, kind 20001      | Peers show on the mesh radar and in the location cell                                                                                   |
| [LAN mesh](#lan-transport)                           | Yes, mDNS + TCP           | No                   | Same wire format as Bluetooth. Runs the whole mesh over a shared Wi-Fi network or a phone hotspot, iPhone to Android unlike Wi-Fi Aware |
| [Wi-Fi Aware](#wi-fi-aware)                          | Yes, NAN                  | No                   | Faster file transfers between two Android devices, or two iPhones. Not across platforms                                                 |
| [Internet gateway](#gateway-and-bridge)              | Relays for others         | Yes                  | Off by default. Carries public location traffic for offline peers                                                                       |
| [Mesh bridge](#gateway-and-bridge)                   | Relays for others         | Yes                  | Off by default. Joins two Bluetooth islands' `#bluetooth` rooms through a Nostr rendezvous cell                                         |
| [Relay discovery](#nostr)                            | n/a                       | Yes                  | Bundled CSV from georelays, refreshed weekly                                                                                            |
| [Tor routing](#tor)                                  | n/a                       | Yes                  | Embedded Arti on both. BLE is local, so nothing to route                                                                                |
| [Payments (Cashu)](#why-cashu)                       | Yes, token in a message   | Yes, NIP-61 nutzap   | Transfer works offline, redemption needs internet                                                                                       |
| [Lightning](#wallet-operations)                      | No                        | Yes                  | Top up or cash out through a mint the user chooses (NUT-04 / NUT-05)                                                                    |
| [Wallet recovery](#recovery)                         | No                        | Yes                  | A 12-word phrase rebuilds the balance from the mints that signed it (NUT-13 / NUT-09)                                                   |
| [Contact verification](#verifying-a-contact)         | Yes, QR or safety code    | n/a                  | A camera scan, or each reading their own six-word safety code to the other                                                              |
| [Panic wipe](#panic-wipe)                            | Yes                       | Yes                  | Panic button on the You tab, or a paired watch. Destroys keys, messages, groups, board, prekeys                                         |
| [bitchat compatibility](#ground-rules)               | Yes                       | Yes                  | Same wire format both directions. Airhop-only types cross a bitchat mesh unread                                                         |

## 2. Identity

An Airhop identity is a key pair generated on the device, stored in the OS keychain, and never transmitted to any server. There are no accounts. How the keys are stored is under [Key storage](#key-storage).

### Key pair

```text
Identity
├── Noise Static Key   (X25519)     - session encryption (Noise XX handshake)
├── Signing Key        (Ed25519)    - packet, board, prekey and group authentication
├── Nostr Key          (secp256k1)  - derived from the signing key; the Nostr identity
└── Peer ID            (string)     - hex(SHA-256(noiseStaticPubKey)).slice(0, 16)
```

Nostr uses secp256k1, so the Ed25519 signing key cannot serve as an `npub`. The Nostr key is derived from it by HKDF (`deriveNostrPrivKey`), which gives one root identity a single stable Nostr identity across mesh, relays and payments with no link to a phone number or email.

Location channels derive a further per-geohash secp256k1 identity. By that key, lurking in a cell (presence heartbeats included) cannot be linked to another cell or to this identity. Posting links them: every location message and note carries the mesh name, which derives from the peer ID, and a post made in place also goes over Bluetooth, signed by the mesh key under the same message ID. The default DM relays can link them too, since they see one connection ask for this npub's inbox and every joined cell's.

### Names

Usernames are derived from the public key, never chosen:

```text
peerID 6925aa00 -> "swift-falcon-6925"
```

A name is a label for a key, not a claim on one. It comes from the peer ID's first 2 bytes, so there are only 65,536 names and anyone can generate keys until one matches. A contact is bound to a person by scanning their QR code.

Impersonation has a second route on the mesh. A bitchat peer chooses its own nickname freely and Airhop renders what it announces, which is why a public-channel sender is always shown with a `#last4` suffix taken from the peer ID. An announced name loses its invisible and bidirectional control characters on arrival ([PROTOCOLS.md section 3.5](PROTOCOLS.md#35-nicknames-are-canonicalized-not-just-carried)), so it cannot reverse the text after it or hide a difference from a name it imitates.

A generated nickname is fixed after setup. Either person may assign the other a local nickname once their keys are held. That label never leaves the device and never touches the cryptographic identity, and the sheet keeps showing the name the peer chose beside it.

### Verifying a contact

A name does not prove who holds the key. That is confirmed separately, two ways:

- **Scanning their QR in person.** The camera witnesses the exchange, so this is also the only route allowed to re-pin keys already bound to a peer ID.
- **Comparing safety codes.** Each person has a code of their own: six words from their Noise and signing keys alone, stretched by 5,200 rounds of SHA-512 as Signal stretches its safety numbers. Each reads theirs aloud over a channel they both trust. The other checks it against "Their code" on their own screen and marks them verified on their own phone, since verification is per phone.

  A code over both people's keys would let a man in the middle, who picks the fake key on each side, search for any two that collide (about 2^21 keys per side). Against one person's code the impostor must match six fixed words: about 2^42 keys at 5,200 hashes each, roughly 2^54 hash operations per person targeted, done in advance.

  Comparing codes confirms keys already held rather than importing any, so it grants no re-pinning power. It is the only way to verify someone reachable only by call or radio. Scanning the QR in person compares the full keys and stays the strong path.

Both earn the same badge. `source` records how the keys arrived (`qr`, `link` or `manual`), and `verification` records whether a human has checked them. The two are independent, so a contact learned from a link can be verified on a call.

### Anti-impersonation

- A packet whose sender nothing else vouches for carries an Ed25519 signature. Which packets are signed, and why the rest need not be, is under [Not every packet is signed](#not-every-packet-is-signed).
- Receivers verify signatures before displaying or acting on a message, and drop unsigned and invalid-signature packets. The exception is the types that are unsigned by design ([Not every packet is signed](#not-every-packet-is-signed)), which authenticate otherwise.
- Relaying is separate from verification. A node forwards opaque bytes it may not be able to check, since it may not hold the sender's key yet, and the flood router runs before per-type verification. Some types are the exception: an announce, a public message, a LEAVE, a file, a board post, a live voice or video frame and a broadcast gateway carrier are checked first, and one that fails is neither relayed nor handled. See [PROTOCOLS.md section 3.6](PROTOCOLS.md#36-some-types-are-verified-before-they-are-relayed).
- A signing key is resolved in a fixed order of trust: proven inside a Noise session, then a saved contact's, then the first announce's pin. See [Signing-key substitution](#identity-and-forgery) in the threat model.

## 3. Transport Stack

Messages route through the best available transport with no user involvement. Every radio carries the same packet frames, and the mesh engine sees all of their links in one table, so nothing above it needs to know which radio a packet used.

```text
Local radios, used together:
  Wi-Fi Aware  - same platform, in range (~30 m), and on iOS paired
  LAN          - same Wi-Fi network or hotspot, opt-in
  BLE mesh     - always, and the only radio that relays across strangers

When no radio reaches the recipient:
  Nostr relays - DMs by gift-wrap, location channels by kind 20000
  Courier      - sealed mail carried by nearby phones, and parked on relays
```

The radios are not a priority ladder for broadcast traffic. A broadcast goes out to every neighbor on every radio, and a packet that enters on one radio is relayed out on the others, because no node knows the mesh topology.

A broadcast is one write per neighbor per radio. Two phones that meet over Bluetooth each dial the other and hold two links, so the link registry picks the roomier of them. When both carry the same frame size, it prefers one that a handshake proved, then the one most recently bound to that peer. A relay writes nothing to any link of the peer it heard the packet from. Only this phone's own direct announce goes down every link, since the announce is what binds a link to its peer. Duplicates are collapsed by the seen set and by a sender-generated message ID, so a message is displayed once however many radios delivered it.

A packet addressed to a peer is different. When the peer holds a direct link to this phone, it goes down that one link, choosing Wi-Fi Aware, then LAN, then Bluetooth. The point of the faster radios is to move an attachment that Bluetooth would have to fragment into hundreds of writes. With no direct link, it floods through any neighbor with the recipient ID set, at full TTL, and only the recipient decrypts it, forwarding nothing addressed to itself. How a DM falls back from there to the internet and to couriers is under [Direct messages](#direct-messages).

### BLE mesh

- Dual-role: every device is both GATT Central (scanner) and GATT Peripheral (advertiser)
- Service UUID `F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C`, bitchat-compatible
- TTL at most 7, decremented per relay and clamped by neighbor count ([PROTOCOLS.md section 4](PROTOCOLS.md#4-routing-constants))
- Jitter of 10 to 220 ms before relay, by neighbor count (8 to 25 ms for live voice and fragments), which prevents cascade storms
- Dedup against a 1,000-entry seen set, each entry expiring after 5 minutes ([PROTOCOLS.md section 2.3](PROTOCOLS.md#23-packet-id-and-source-routes) defines the key). Fragments have a second set of their own and live voice and video a third (10,000 entries, 150 s), so neither file traffic nor a stream can shorten the window
- A duplicate is dropped before its signature is checked, and never cancels this phone's own pending relay: Bluetooth links are point to point, so a neighbor's copy says nothing about the others
- Fragments of 464 data bytes inside a 512-byte frame, the BLE write ceiling, or fewer on a link that negotiated less: a send is cut once, for the narrowest Bluetooth link it goes down, and a link too narrow for even one fragment is left out
- Up to 128 concurrent reassemblies and 8 MiB across them. A stream is dropped after 30 s idle or 5 minutes in all, and a full table evicts the one idle longest
- Range of roughly 30 to 50 m per hop, so 7 hops reaches about 350 m

### Wi-Fi Aware

Both platforms run Wi-Fi Aware, the Wi-Fi Alliance's NAN: the same service name, the same length-prefixed frames, one TypeScript contract and one reconciler. Its links sit in the same link registry as Bluetooth's.

> [!IMPORTANT]
> It is not a cross-platform path. Apple requires a paired device for every data path and refuses an open one, and Android cannot complete Apple's pairing. So this is an Android-to-Android or iPhone-to-iPhone accelerator, and anything crossing platforms uses Bluetooth, LAN or Nostr.

| Platform | Framework                                                                                | Floor             |
| -------- | ---------------------------------------------------------------------------------------- | ----------------- |
| Android  | [`WifiAwareManager`](https://developer.android.com/develop/connectivity/wifi/wifi-aware) | Android 12        |
| iOS      | [`WiFiAware`](https://developer.apple.com/documentation/WiFiAware) on Network framework  | iOS 26, iPhone 12 |

Neither has a power policy of its own. The [radio power policy](#radio-power-policy-android) scales the BLE radios and leaves this one alone: the OS withdraws Aware under battery saver, which arrives as `availabilityChanged(false)` and the controller's retry ladder.

An attachment crosses at link speed. The Bluetooth-sized fragments stay, since the receiver reassembles by index and the next hop may be Bluetooth, but the gap between them (25 ms for a DM, 30 ms for a broadcast) is skipped: it exists because the BLE stack drops writes handed over faster than it can make them, and a socket has flow control of its own. File transfer paces on one question, whether anything on the path touches the Bluetooth radio.

The transport has a switch on the Network screen on both platforms, on by default.

#### Android

The peer's address is a link-local IPv6 in `WifiAwareNetworkInfo`. Android 17 drops the socket without `ACCESS_LOCAL_NETWORK`, which is declared and requested at launch on API 37+. Below API 33 discovery needs fine location, which Airhop does not ask for on the mesh's behalf, so Android 12 and 12L go without it. A permission refusal is retried for about 16 s, then left until a grant or the next start.

Three framework facts decide the module's shape:

- A subscriber is told about a peer once: the framework subscribes with `MATCH_ONCE` and match expiry off, so `onServiceDiscovered` fires a single time per peer per subscribe session.
- Follow-up messages are best effort and arrive dropped, reordered or twice.
- A data path that is released, replaced or lost destroys every socket on it, which the far side sees as `ECONNABORTED`.

So connecting is a per-peer state machine driven by a 15 s maintenance tick rather than a chain of reactions to callbacks. A peer is keyed by the 8-byte instance ID it advertises beside its tiebreak token and keeps the handles both discovery sessions issued for it. The connect request carries an attempt epoch: a repeat gets another "ready" reply, and a newer one replaces what the last attempt left. The request (12 s), the data path (30 s) and the connect (750 ms to settle, then three tries) each have a deadline, and a failure returns the peer to idle with a backoff of 3 s doubling to a minute. The lower token dials at once and the other side dials after 20 s if nothing has happened, since discovery is often one-directional. Crossed dials are settled by the same tokens on both ends.

A hello naming the sender is the first frame on every socket, both ways, so an accepted socket is attributed to its peer and a peer holds one link, the newest.

After the hello both ends send a zero-length heartbeat every 8 s and close after 30 s of silence, or after 5 s with no hello at all. An accepted socket whose interface can be named must be on an Aware one (`aware_data*`), at most four wait for their hello at once, and a link is reported to TypeScript only after its first hello, an inbound one only from a peer this side holds a responder path for. That ties a socket to a path it opened. It cannot tell the real peer's socket from another that names the same peer while the path is open. The frame and write-stall deadlines are the [LAN transport](#lan-transport)'s, from one shared reader.

Discovery is reopened under the same attach, keeping the links, after a session the framework ended (with a rebuild if it keeps happening), after 3 idle minutes with no link, and when a peer has failed four attempts over 2 minutes. `availabilityChanged(false)` means the radio is gone or the attach must be rebuilt, nothing less, so the JS ladder is a backstop rather than the recovery path.

The ladder also carries a breaker. Three sessions the framework ends within 3 minutes of attaching, inside a quarter of an hour, pause the transport until the app restarts. On some phones opening a data path resets the Wi-Fi chip, and a plain retry would drop the router connection once a minute for as long as the app runs. A session that ended because the user switched the radio off never counts, and native says which it was. Flipping the Network screen switch clears the breaker.

The module keeps its own event log and peer table for Diagnostics (`dumpState()`), because Samsung retail builds drop every informational logcat line.

#### iOS

The module needs the `com.apple.developer.wifi-aware` entitlement, a managed capability, and the service under `WiFiAwareServices` in `Info.plist`.

The browser reports a device once and stays silent while it remains in range, so a link that ends is redialed by both sides after 2 s, doubling to a minute, and the tiebreak collapses the pair. Three constraints are Apple's, and each shapes the code:

| Constraint                                                                                                                                        | Consequence                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No unpaired mode. Every target a listener or browser can name comes from the app's paired list, and the only way into that list is a system sheet | A pairing gate in the controller, a second native module for the sheet (`AirhopWiFiPairing`), and an `unpaired` state that is reported rather than retried, because only a pairing changes it |
| Discovery is symmetric and there is no `serviceSpecificInfo` to break a tie with before connecting                                                | An 8-byte token exchanged as the first frame of every connection. Both ends keep the one whose initiator holds the lower token, and the loser is closed before TypeScript hears of it         |
| `NetworkConnection` has no cancel; a connection ends when its last reference is dropped                                                           | One task per link owns its connection for the link's life. Closing means canceling that task, and the framework owns liveness, so there is no heartbeat                                       |

Pairing is two-sided, like Bluetooth pairing: one phone browses and the other advertises at the same moment. That is a user-visible cost with no one-tap version to build, so it lives on one screen (Settings, Network) that says which half each person is playing.

### LAN transport

Wi-Fi Aware is a radio protocol rather than a way of using a network: two phones on the same router cannot reach each other over it, and it cannot cross platforms. So an iPhone and an Android sharing a Wi-Fi network have no local path between them, which is the gap on a ship, in a hotel, at a conference, or anywhere with Wi-Fi and no route out.

mDNS discovery on `_airhop-lan-v1._tcp` plus TCP links closes it. The links carry the same packet frames BLE carries, so the mesh engine needs no new concept and the wire format does not move. It sits beside Wi-Fi Aware rather than replacing it: Aware needs no network at all, which mDNS cannot do, and mDNS reaches everyone on a network, which Aware cannot. The service name is kept apart from Aware's `_airhop-mesh-v1._tcp` so neither reads as a typo of the other.

Three things are unique to it.

**Who to connect to.** Bluetooth answers this with physics: the radio holds six or so links and refuses more. mDNS returns the whole network, and taking all of it is quadratic. Thirty phones fully connected is 435 sockets, and one broadcast costs 841 writes instead of 29 because every phone relays to everyone it holds and the deduplicator discards the copies. A channel photo turns that into millions of writes for one file.

So LAN caps at 8, sized against bitchat's `bleMaxCentralLinks` of 6, which keeps a LAN room reading the way a Bluetooth room does to every constant tuned for Bluetooth density. Names are sorted into one ring and a device links to the four either side of it, dialing only those sorting after its own so no pair is dialed twice. Both ends compute the same ring, so they agree without negotiating, and below the cap the ring wraps and everyone is a neighbor, which is right for a hotspot. The rule is a pure TypeScript function, and the native modules open the sockets they are told to.

**What to publish.** The instance name is random and minted per publishing session, never the peer ID: an mDNS record is cleartext to the network and is logged by ordinary infrastructure, so a stable name would let anyone holding logs from two networks link them. The ring sorts on that random name, so discovery needs no durable identifier, and identity is proven in the ANNOUNCE once the link is up.

**A second way in.** Ships, hotels and conferences often filter mDNS while still letting devices reach each other, so peers who already share a Noise session also meet by address, as Briar's LAN plugin has contacts do ([`LanTcpPlugin`](https://github.com/briar/briar/blob/master/bramble-core/src/main/java/org/briarproject/bramble/plugin/tcp/LanTcpPlugin.java)). Each phone hands an Airhop peer its private IPv4 addresses and listening port inside the session (Noise payload `0x56`), and again whenever its LAN transport restarts on a new network, and the phone whose peer ID sorts lower dials it. It is the same link mDNS opens, and the dialer holds the same cap of 8. The phone dialed takes what arrives, up to native's inbound bound of 16, rather than leave a latecomer with no link.

The address is the peer's word, so it is dialed only within these limits:

- It must be private (RFC 1918, while carrier-grade NAT's `100.64.0.0/10` is left to mDNS), on one of this phone's own subnets and not its own, at a port from 1024 up.
- One address per peer.
- First dialed 20 to 35 s after it arrives (at the first 15 s review past 20 s), so mDNS links the pair first where it can.
- At most once every 30 s per peer, however many addresses arrive, and at most eight connects in any 30 s across peers, the longest-waiting peer first.
- Never as a sweep.

Three dials that come to nothing drop the address until the peer sends one again, which also retires one carried over from a network left behind.

TypeScript writes nothing to the link until the announce on it names that peer, and the native side sends no heartbeat until the far end has sent a frame, so an address that is no Airhop phone (a printer's port) is never sent a byte.

A link that does not prove itself within 10 s, names anyone else, or arrives once mDNS has linked the pair is closed. If an mDNS link arrives later, the dialer closes the direct one. On Android each LAN dial is bound to the Wi-Fi or Ethernet network holding its address, as Briar's AndroidLanTcpPlugin binds its sockets, so a network with no internet cannot push it onto mobile data.

An announce shows which identity is speaking, not that its sender is on the far end: a host that relays another phone's fresh announce could hold that link, as it could on an mDNS link, though Noise keeps what crosses it unreadable.

A direct dial follows the same local network switch as mDNS, and strangers on a filtered network still meet over Bluetooth.

This is the only transport off by default. Publishing tells every device on the network, and whoever runs it, that this phone is carrying Airhop, which on a workplace or venue network is an attendance list, and the Settings copy says so.

Only local interfaces take part. On Android an accepted socket whose interface can be named must be on Wi-Fi, its own hotspot, USB tethering or Ethernet (one it cannot name is accepted). iOS refuses cellular and loopback and does not use peer-to-peer Wi-Fi (AWDL), so two iPhones on different networks do not find each other. At most 16 inbound mesh sockets and 4 transfer sockets are held at once. One over the cap is closed on accept, since each is a thread. Both platforms hold at most 64 discovered mDNS names.

Links carry the same liveness as Android's Wi-Fi Aware links: a zero-length heartbeat every 8 s, closed after 30 s of silence, on both platforms. On Android a frame must also finish within 30 s of its first byte, and a write blocked for 30 s closes the link, so a peer that drips bytes or stops reading cannot hold a thread. iOS gets the write half from a 30 s TCP persist timeout.

A LAN link outranks Bluetooth for a peer held on both, so a phone that walked off the network without a FIN must be noticed in seconds rather than minutes or every DM to it goes into a dead socket.

Dials time out at 5 s on both platforms. On iOS a connection left `.waiting` by a network that drops peer traffic is treated as a failed dial, since Network framework would otherwise wait for a better path forever.

Five things still limit it:

| Constraint            | Consequence                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Client isolation      | Most guest and venue Wi-Fi blocks peer-to-peer traffic at the access point, and it cannot be detected before trying. The UI has to say "No Airhop devices on this network" rather than spin                                                                                                                                                                                                                                                    |
| mDNS filtering        | Common even where ordinary traffic works, and reads the same as client isolation. Phones already in a session meet by address instead (above); strangers still meet over Bluetooth                                                                                                                                                                                                                                                             |
| iOS background        | A TCP socket has no equivalent of `bluetooth-central`. With background running on, the mesh keeps LAN wanted off screen on iOS as on Android, but iOS suspends the app, and a suspended app has its listener reclaimed; the failure reaches the controller, whose retry ladder and the refresh on resume bring it back. In practice LAN carries traffic on iOS only while the app runs, and Bluetooth keeps the mesh alive with the screen off |
| Local network refusal | A permission refusal is retried for about 2 s, then left to a resume, the switch or the next start. On iOS a refused browse still lets the listener come up, so the transport reads available and dies a moment later; resetting the retries on that edge would republish every couple of seconds for good                                                                                                                                     |
| Hotspot hosts         | A phone sharing its connection serves the network rather than joins it, so `ConnectivityManager` has no `Network` for it. Availability is read off the interfaces instead. Android has served mDNS on that interface since 13; below that the host sees an empty network, which reads the same as client isolation                                                                                                                             |

### Nostr

- **Relay list.** Hundreds of public relays from the georelays directory, taken weekly as published and bundled with the app
- **Choosing relays.** A location cell's relays are chosen by [Haversine](https://en.wikipedia.org/wiki/Haversine_formula) distance from the cell: its 10 nearest (the 5 nearest, which bitchat uses, plus 5 warm backups, all used for both publishing and subscribing), plus up to five the user adds. DMs use a pool of well-known relays, at most five
- **DMs.** NIP-17-shaped gift-wrap, so a relay sees the recipient's key but neither the sender nor the content
  - The layering is NIP-17's. The encryption inside each layer is bitchat's `nip44-v2` rather than the published NIP-44, and has to be, since the event signature covers the ciphertext and interop is byte for byte
  - Airhop also opens the published NIP-44 v2, which bitchat speaks to standard clients, and shows a plain NIP-17 DM from another Nostr app as text. It answers someone writing from such an app in that app's form and everyone else in bitchat's, so a bitchat phone keeps answering in it. See [PROTOCOLS.md section 7.1](PROTOCOLS.md#71-the-nostr-dm-construction-is-not-the-published-nip-44)
  - Between Airhop phones that have met, the message inside is also sealed to a one-time or weekly key the recipient handed over in a session or an earlier DM and later deletes, so a key leaked later does not open the messages relays kept. Receipts, key batches, a message to a contact known only from a card, and one sent after a week with no fresh key still go under the long-term key. A sealed message is padded to its own sizes, so a relay that reads sizes can tell an Airhop pair's messages from bitchat's ([section 7.2](PROTOCOLS.md#72-forward-secret-internet-dms-between-airhop-phones))
- **Channels and presence.** Kinds 20000 and 20001 for geohash channels and presence heartbeats. A heartbeat goes to the cell's own geo relays, where the cell reads presence, and is skipped when the cell has none. It pauses off screen, since position is only re-read on a refresh. It never falls back to the DM relays, where nobody in the cell listens and the relays carrying this phone's DMs would learn where it is
- **Publishing.** A publish goes to every relay in its set and counts as sent on the first acceptance, so no single relay is load-bearing
- **Subscribing.** Each relay is subscribed on its own, so a subscription one relay closed is reopened there alone. An event ID counts as seen across relays only once its signature has verified, so one hostile relay's forged copy cannot hide the genuine event the others deliver. A reconnect resumes 15 minutes behind the newest event that relay sent, except a gift-wrap subscription, which asks again from where it opened, since wrap timestamps are blurred
- **Sign-in ([NIP-42](https://github.com/nostr-protocol/nips/blob/master/42.md)).** A relay may refuse a read or a post until the client signs its challenge
  - Airhop signs in only when refused with `auth-required:`, never on a challenge alone, and with the key the operation belongs to: a location cell's own key for its feed, notes, DM inbox and posts, the main key for the DM inbox, and a key made for the one sign-in for a gift wrap or courier drop, since the main key would tie the wrap to its sender. Everything else never signs in and stays refused there: courier mail reads, the bridge, private channels, the wallet, and a gateway's carried posts, which are someone else's events
  - A connection proves one key, ever, since a second would link the two on that relay. The first to sign in keeps it, and a refused proof is not sent again on it. One the relay did not answer within nostr-tools' 4.4 s may be sent again, by the same key. A reconnect starts over
  - A refused read is reopened once by `NostrClient` itself, under the closer its caller holds (nostr-tools' own `onauth` reopen is never handed back to the closer, so it would outlive the call), and a refused post is sent once more, unchanged, to the relay that refused it
  - nostr-tools' pool-wide `automaticallyAuth` stays off, since it answers every challenge with one key
- **First connect.** nostr-tools retries a relay that drops, but never one whose first connect fails, so a pool is built only when it has a route: with Tor on, it waits for the circuit
- **Connectivity.** Read from the sockets themselves, on every question and on a 5 s poll, because nostr-tools has no hook for a socket dropping or for its own reconnect. Every consumer (the gateway capability, the banners, the uplink flush) follows those edges. A DM, a location DM and a courier drop are published only to the default DM relays, so they count a route only while one of those is live (`isDMConnected`). A live location or custom relay alone is not one
- **Replays.** Every subscribe replays the inbox's lookback, so gift wraps and courier mail already opened are recorded across launches (`nostr-processed-events`, [Data at rest](#data-at-rest)) and a relaunch neither files nor acknowledges them again
- **Network return.** A network coming back is one debounced event, not a wait on a timer: it rebuilds the pool when the network it was built on has gone or no relay is live, re-checks Tor, retries queued mail and settles wallet leftovers. The wallet's pass also starts, unthrottled, the moment the internet switch goes back on or the iOS Tor block lifts. Nothing refuses to connect because the OS reports no network, since the mesh is offline-first and a captive portal reads as connected
- **Tor.** Off by default on both platforms, behind one toggle ([section 9](#tor))

### Gateway and bridge

Two opt-in roles let a phone with internet carry traffic for phones without it. Both are off by default and ride the `NOSTR_CARRIER` packet, whose rules are [PROTOCOLS.md section 3.9](PROTOCOLS.md#39-gateway-carrier).

**Internet gateway.** A mesh-only phone hands its signed location-channel message to a nearby gateway, which publishes it to the cell's relays. The gateway also puts that cell's relay traffic onto the mesh. A gateway advertises the role only while its internet switch, its toggle and a live relay all hold, so a gateway that loses signal withdraws at once rather than drawing deposits into a dead pool. Deposits that arrive while its relays are unreachable are held, bounded per depositor, and flushed on reconnect. Turning presence to Away switches the gateway off, since a stopped mesh can relay for nobody.

**Mesh bridge.** Two crowds out of Bluetooth range of each other share one `#bluetooth` room: each bridge republishes its island's public messages to a Nostr rendezvous cell of about 1.2 km, and renders the other island's into its own room. Mesh-only phones reach the rendezvous through a nearby bridge. Receiving bridged messages is passive and needs neither the toggle nor the internet.

Both copies of a message key the same timeline row on a content-derived ID, and the signed radio copy replaces a bridged one when it arrives, because the ID the bridged row carries is an unsigned hint. With several bridges on one island, each holds a remote message for a random moment before sending it onto the mesh, and stands down if another got there first.

The bridge signs under its own derived key, never the phone's `#neighborhood` one, and listens to the cells around its own so two crowds astride a cell edge still meet. Its presence heartbeat names its 6-character cell, finer than location presence ever goes, so it is sent only while the app is on screen. Carrying deposits and downlinks goes on in the background.

Private traffic never takes either path. DMs, groups, private channels and media stay on the radios, or go to relays sealed from this phone's own connection.

## 4. Running in the Background

The mesh only works if it keeps running off screen, so the app needs a process that stays alive and radios that do not drain the battery doing it.

### Background execution

| Platform | Mechanism                                           | Result                                             |
| -------- | --------------------------------------------------- | -------------------------------------------------- |
| iOS      | `UIBackgroundModes: bluetooth-central`              | Receives BLE data while backgrounded               |
| iOS      | `UIBackgroundModes: bluetooth-peripheral`           | Keeps advertising, though not visibly to Android   |
| iOS      | `CBCentralManagerOptionRestoreIdentifierKey`        | Relaunches the app on a BLE event after suspension |
| Android  | `AirhopForegroundService` (persistent notification) | Survives Doze and battery optimization             |
| Android  | `Airhop.KeepAlive` headless JS task                 | Keeps JS timers running while that service runs    |
| Android  | `FOREGROUND_SERVICE_CONNECTED_DEVICE`               | Required for that service on Android 14+           |
| Android  | `neverForLocation` on `BLUETOOTH_SCAN`              | Delivers scan results without a location grant     |

With background running off, leaving the screen stands down Bluetooth, Wi-Fi Aware and LAN, which would otherwise advertise a frozen phone.

#### Android

The foreground service belongs to the mesh, not to Bluetooth. It runs while the background preference allows and something local has work: Bluetooth scanning, LAN up, or Wi-Fi Aware running. It also holds through what the OS hands back unprompted (Bluetooth toggled off, airplane mode, Aware withdrawn by doze or battery saver), since only a living process can resume. A refused permission or missing hardware releases it. The `connectedDevice` type is granted against `CHANGE_WIFI_STATE` too, so it starts with Bluetooth refused. Native is told to start on boot only when auto-start and background running are both on.

Its notice shows how many peers are in range, pushed once a burst settles, since Android drops faster updates, and re-posted only while it still shows: one swiped away on Android 14+ stays away until the service next starts. It has a channel of its own, so Settings opens that channel's system page to quiet or hide it while message alerts carry on.

React Native pauses JS timers on Android once no Activity is resumed, unless a headless JS task is running. The mesh is timer-driven (announces, relay jitter, gossip sync, the throttled chat write, Nostr's inbound queue), so `AirhopBLEModule` holds one open-ended task for exactly as long as the foreground service runs. Without it a backgrounded phone would still receive and notify, but stop announcing, relaying and saving.

The scan flag is what makes the rest deliver. Android treats a BLE scan as a location access unless the manifest says otherwise, and an app counts as foreground for location only with a visible activity or a `location`-typed foreground service. A `connectedDevice` service does not qualify, so without the flag a backgrounded phone would hold its process up, keep its notification, and be handed no scan results.

Airhop asserts `neverForLocation` rather than requesting `ACCESS_BACKGROUND_LOCATION` with a `location` service type, which is accurate here: a scan result is read for its service UUID, its 8-byte peer ID and its RSSI, none of which is a position. That is why `minSdk` is 31: the flag does not exist below it.

#### iOS

Under the scene life cycle, launch options are always nil, so the app delegate creates the restorable managers on every launch once Bluetooth is authorized, and `willRestoreState` marks a Bluetooth relaunch. iOS may relaunch without a scene, so that signal starts React Native in a view no window holds yet, which the scene adopts when the person opens the app.

A backgrounded iPhone is not discoverable from Android. Once the app leaves the foreground, CoreBluetooth moves the service UUID into the advertisement's overflow area, where only another iOS device scanning for that exact UUID can see it. iPhone-to-iPhone still works, iPhone-to-Android discovery stops until the app is reopened, and an already connected link keeps carrying traffic. Android has no equivalent restriction, since the foreground service keeps it advertising normally.

#### Location permission

On both platforms, location is requested on every launch until it is granted, after the mesh has started and before notifications, for the location channels only. Bluetooth and the mesh never wait on it. A denial leaves the location channels Bluetooth-only, and a "Location off" banner on the Mesh tab and inside a location channel says so. Each has a Turn on button, which asks again while the OS still will and otherwise points to Settings.

### Radio power policy (Android)

BLE scanning is the largest battery cost in the app. A continuous `SCAN_MODE_LOW_LATENCY` scan costs roughly an order of magnitude more than `SCAN_MODE_LOW_POWER`, and the app is meant to run in a pocket all day, so the radios scale with what the device can afford.

Policy lives in TypeScript, mechanism in Kotlin. The policy is a pure function of the battery level, charging, foreground and the OS Battery Saver switch, plus the band it is leaving. The native module reports those facts, applies whichever mode it is given, and decides nothing itself. This keeps the decision testable without a device and puts "how hard to run the radios" beside "whether to run them at all" in one radio controller.

Battery bands: critical at `≤10%`, low at `≤20%`.

| Mode              | Scan          | Advertise     | TX power    | RSSI poll | Duty cycle      |
| ----------------- | ------------- | ------------- | ----------- | --------- | --------------- |
| `performance`     | `LOW_LATENCY` | `LOW_LATENCY` | `HIGH`      | 5s        | continuous      |
| `balanced`        | `BALANCED`    | `BALANCED`    | `MEDIUM`    | 10s       | continuous      |
| `power-saver`     | `LOW_POWER`   | `LOW_POWER`   | `LOW`       | 30s       | 2s on / 28s off |
| `ultra-low-power` | `LOW_POWER`   | `LOW_POWER`   | `ULTRA_LOW` | 60s       | 1s on / 29s off |

The selection order carries the policy:

1. Backgrounded gives `power-saver`, or `ultra-low-power` on a critical battery. Nobody is waiting on discovery latency off screen, and this is where a phone spends nearly all of its day.
2. Battery Saver on gives the same two answers in the foreground. It is the user saying outright to spend less, so it outranks the charger, which only implies what they can afford. Android turns it off on the charger by default, so the two rarely meet.
3. Charging in the foreground gives `performance`, since the cost is someone else's.
4. Otherwise the battery band decides: critical gives `ultra-low-power`, low gives `power-saver`, anything else gives `balanced`.

Foreground on battery is `balanced` rather than `performance`, since a balanced scan still finds peers within seconds.

> [!NOTE]
> The five knobs move together. A duty-cycled `LOW_POWER` scan beside a `LOW_LATENCY` advertise at full TX power saves almost nothing, since the advertiser transmits continuously either way.

The mode has hysteresis. `ACTION_BATTERY_CHANGED` fires per 1%, so re-resolving on every one would flip a phone hovering at a threshold between modes repeatedly, and every flip restarts the scanner. Dropping into a lower band is immediate, since running hard on a nearly flat phone is the failure that matters. Climbing back out needs three points more (14% to leave critical, 24% to leave low).

The duty cycle is invisible above the native boundary. JS asks for scanning and keeps getting it while native decides the rate. A burst ending is never reported as an adapter or link change, or the reconciler would try to repair a state that is working correctly.

In the foreground on a low battery or under Battery Saver, peers can take up to half a minute to appear, which is indistinguishable from a broken mesh unless it is stated. The Mesh tab shows a muted `Battery saver · scanning less often` note, with no button since charging or leaving Battery Saver is the fix, and no dismiss since it clears itself. It stays silent while backgrounded, where nobody is waiting on the scan.

> [!IMPORTANT]
> iOS is a declared no-op. CoreBluetooth exposes no scan-rate control and already throttles background BLE aggressively. `setPowerMode` exists on both platforms so the shared reconciler has one code path, and iOS ignores it. `getRadioState` reports `batteryPercent: -1` there, which the policy reads as unknown and treats as a healthy battery, and Low Power Mode as `powerSaveMode: false`. The OS already throttles BLE under it, and reading it would only raise a "scanning less often" note for a change nothing here can make.

## 5. Encryption

What protects each kind of traffic:

| Traffic               | Protection                                                                                                                                                                                                                                                                                                                                                      |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Live DM session       | Noise XX: mutual auth, forward secrecy per session                                                                                                                                                                                                                                                                                                              |
| Live DM, Airhop peers | Double Ratchet inside that session: forward secrecy per message                                                                                                                                                                                                                                                                                                 |
| Courier envelope      | Noise X one-way seal to a one-time prekey, or to the recipient's static key when no fresh one is held                                                                                                                                                                                                                                                           |
| Nostr DM              | bitchat's `nip44-v2` inside a NIP-17-shaped gift-wrap ([PROTOCOLS.md section 7.1](PROTOCOLS.md#71-the-nostr-dm-construction-is-not-the-published-nip-44)), or the published NIP-44 to a standard Nostr app; between Airhop phones also sealed to a key the recipient deletes ([section 7.2](PROTOCOLS.md#72-forward-secret-internet-dms-between-airhop-phones)) |
| Private channel       | XChaCha20-Poly1305 under the key in the invite link                                                                                                                                                                                                                                                                                                             |
| Private group         | ChaCha20-Poly1305 under the current epoch key                                                                                                                                                                                                                                                                                                                   |
| Public channel        | Plaintext plus Ed25519 signature, readable by every peer                                                                                                                                                                                                                                                                                                        |

### Sessions: Noise XX

```text
Protocol: Noise_XX_25519_ChaChaPoly_SHA256
```

Used for every live DM session, over whichever link the peer is on.

- Pattern XX mutually authenticates both parties, each sending their static key encrypted
- Ephemeral keys are fresh per session, so a leaked static key does not expose past sessions
- Neither party can prove to a third party what was said

The handshake produces `send` and `recv` keys. Messages are then encrypted with [ChaCha20-Poly1305](https://datatracker.ietf.org/doc/html/rfc7539) under a counter nonce, and a 1024-nonce window refuses any nonce already seen.

Sessions live in memory and are kept across link drops, since resuming one is far cheaper than a fresh handshake and radios drop links constantly. They are not kept forever: at 21.6 hours of age (90% of a day, polled each minute) a fresh handshake replaces the session, so a leaked transport key reads at most a day of traffic.

Between two Airhop phones the lower peer ID starts it, and the higher starts one only if the session reaches 24 hours, so the two never cross.

A replaced session and the ratchet bound to it keep decrypting for 60 seconds, for packets already in flight, and for as long as a file from that peer is still arriving in fragments. The ratchet is reseeded on the new session, never carried over: a rekey and a peer that restarted look identical on the wire.

Toward a peer that proved it runs Airhop, the side that starts a rekey keeps sending under the old session until something from the peer decrypts under the new one (normally the peer's `0x21`), which proves this side's last handshake message landed. After 5 seconds without that proof, it sends its last handshake message and its own `0x21` once more and switches anyway. Toward bitchat, which drops the old session while the new handshake runs, it switches at once.

Four rules keep the two ends on the same session:

- **Inbound handshakes are rate-limited.** Each link gets 10 a minute, with its own peer counted apart from what it relays. First messages, which create state, are also held to 30 a minute in total. None is charged to the peer it claims to be from, so a forger cannot use up a contact's budget. This phone's own handshakes have a separate budget. A second or third message is read on a copy of the pending handshake, so one that fails to verify leaves the genuine exchange intact.
- **A lost final message converges.** If the initiator completes on message 2 and message 3 never arrives, the two sides hold different sessions. When a responder attempt expires while this side still holds a session with that peer, this side owes one handshake as initiator, and the new session replaces the old one only on completion. That handshake waits while the peer is unheard, since a lost message 3 usually means a dropped link.
- **A packet that fails to decrypt is discarded**, never used to tear down a session. The deduplicator is a bounded window anyone in range can flush, so a recorded packet replayed past it would otherwise evict working keys. Only a peer with no session at all is answered with a handshake.
- **A verified LEAVE retires the session**, and so does stopping the mesh. See [PROTOCOLS.md section 3.6](PROTOCOLS.md#36-some-types-are-verified-before-they-are-relayed).

The protocol detail an implementer needs is in [`.github/skills/noise-sessions.md`](../../.github/skills/noise-sessions.md).

### Per-message keys: [Double Ratchet](https://signal.org/docs/specifications/doubleratchet)

Used for live DMs between two Airhop phones, on top of the Noise session it is seeded from and bound to: a ratchet from an earlier session is never used to send under a later one, and decrypts only for the minute a replaced session is held. A peer runs it when its `0x21` proves capability bit 26, which nothing public carries. The initiator seeds on the responder's proof, and the responder on the initiator's proof or the first ratchet message. Until both proofs have crossed, DMs ride plain Noise. bitchat peers, which do not implement it, get Noise alone, and courier mail does not use it.

- Per-message forward secrecy: compromise of message N does not expose N-1 or N+1
- Break-in recovery: if current keys leak, future messages are protected again after a few ratchet steps
- A ratchet message travels inside the Noise session it is bound to (Noise payload `0x55`), so the session's AEAD refuses a forgery before the ratchet is touched and hides the header that steers it, and the message is deniable: nothing about it is signed
- The time a ratchet message shows travels inside it too and must fall within the freshness window of the packet's own time, so a relay cannot restamp a message it held back
- Decryption runs on a copy of the state, kept only once the message authenticates, so a message that fails leaves the ratchet exactly as it was
- A message that fails to decrypt is discarded, as the Signal specification requires. An out-of-step pair recovers through the session convergence above. More than 1000 lost messages in one chain (`MAX_SKIP`) leave the pair out of step until a restart, a LEAVE or the next rekey (24 h at most), which seeds a fresh ratchet

X3DH is not used, since the Noise handshake already seeds the ratchet. The seed is the handshake's exporter secret, a third HKDF output of `split()` alongside the two transport keys, descending from the Noise chaining key. Both sides already hold it, so it costs no extra round trips, and because the chaining key absorbs ephemeral DH outputs whose private halves are destroyed at split, it cannot be reconstructed from long-term keys. The session's copy is erased from memory once the ratchet is set up, so the first chain cannot be rebuilt from it later.

The seed must not be the transcript hash: `mixHash` absorbs only bytes that went over the wire, so that value is public to anyone who captured the handshake, and handshakes flood the mesh at TTL 7. Nor can it be a static-static ECDH, which would stay derivable from long-term keys forever.

### Offline mail: one-time prekeys

Courier mail gets its forward secrecy from one-time prekeys instead. They are signed and flooded over the mesh as `0x24` to each new link, never published to Nostr, and a sender seals a courier envelope to one with Noise X, the seal bitchat reads, so undelivered mail stays protected even if the recipient's long-lived key leaks later. A prekey that opened a message is retired, and every re-seal of one message targets the same prekey.

### Packet signing: [Ed25519](https://ed25519.cr.yp.to)

- Signed before transmission, verified before display or action
- The signature covers every packet field except the TTL, the solicited-response flag and the signature itself ([PROTOCOLS.md section 2](PROTOCOLS.md#2-packet-frame-layout))
- Replay is bounded by a millisecond timestamp plus a deduplicator that rejects any packet already seen. There is no nonce field. Every packet is held to a ±2-minute freshness window at ingress, with gossip-sync replies judged by their own rules, and live voice and video to 30 seconds. The deduplicator is per device and cannot speak for a phone that never heard the original

### Not every packet is signed

Signatures are required where a claimed sender is otherwise unverifiable: announces, public and private channel messages, attachments, voice and video frames, board posts, sync requests, LEAVE, and gateway and bridge deposits. These are unsigned:

- **Noise handshake messages**, because the peer may not hold this phone's signing key yet and the handshake authenticates itself.
- **Messages inside a Noise session**, the Double Ratchet's included. The session already authenticates them to the recipient, and a long-term signature would let anyone holding a packet and its message key prove who wrote it, so DMs over the mesh stay deniable. Courier mail and internet DMs are not deniable, since the deposit and the gift wrap's seal are signed. One message inside a session is signed, the internet DM prekey batch (`0x57`), since the same batch also travels in a gift wrap. It names its recipient, so it can show that two phones exchanged keys and when, never what they said.
- **Fragments**, since the reassembled packet is checked as any other: verified when signed, authenticated by its session when it is Noise.

## 6. Messaging

Direct messages take the most paths, so they lead here. The other kinds cross the same transports with narrower rules.

### Direct messages

`MeshService.sendDm` walks one ladder, top to bottom, for every DM and every outbox retry:

1. **Double Ratchet over the mesh**, when a ratchet with a sending chain exists and any link reaches the peer, directly or through a neighbor.
2. **Noise XX handshake**, when the peer is reachable over the mesh but has no session. The text waits in the outbox, which the completed handshake flushes at once. If the handshake is still unanswered after its 30 s timeout plus the 4 s below, the DM also goes down tier 4.
3. **The Noise session over the mesh**, the path bitchat peers take.
4. **Nostr gift-wrap**, when no radio reaches the peer, an npub is known (the saved contact's first, else the one the peer named inside its session, `0x54` from an Airhop peer or `0x22` from a bitchat one) and a default DM relay is live. A DM that left over the mesh also goes this way when no `DELIVERED` returns within 4 s and the peer has a route. An announce never carries an npub, so a stranger never talked to on the mesh has no internet route.
5. **Courier**, when nothing reaches them now ([Store-and-forward](#store-and-forward)).

The mesh tiers come first on purpose: when a radio already reaches the peer, using a relay would spend data and hand a third party the metadata for a hop this phone can make itself. A peer counts as reachable only while heard within the router's window (45 s on a direct link, 60 s through the mesh), so a flood to someone who has left does not keep the message from reaching Nostr or a courier.

**Outbox.** Every DM sits in the outbox until a delivery or read receipt names it, whichever tier carried it: a flood has nothing to acknowledge it, even a direct link can carry a packet sealed under a session the other side has lost, and a relay holds a gift wrap for a recipient who may stay offline for days. A retry reuses the message ID and the recipient collapses duplicates, so a peer who walks into range while a relay holds their copy gets it over the radio. The outbox caps each recipient's queue, and a message it evicts shows as failed rather than waiting forever. A retry that finds the recipient in range but still handshaking costs no attempt, since nothing left the phone, and the message waits out the outbox week. A flood with no direct link does cost one.

**Relay copies.** A relay copy is paced: republished daily once a relay accepted it, every 2 minutes while none has, and retried by the 45 s outbox sweep as well as by announces, foregrounds and reconnects. It is never charged against the attempt cap, and a copy a relay accepted never shows as failed, since the recipient's inbox reads the full 7-day outbox lifetime back. One every relay refused drops back to queued.

**Receipts.** They use the same ID on every path. The recipient answers each DM with a delivery receipt, and owes a read receipt until the thread is opened (bounded per conversation). Owed receipts are not stored: each launch rebuilds them from the unread rows from others. A read receipt goes back over the mesh when the sender is still reachable, and over Nostr when they have left. Couriered mail owes one like any other DM. A read receipt that finds no route when the thread opens (in range with no session, or out of range with no Nostr) waits for that peer's next route, and in range a handshake is started for it.

**Deleted threads.** A DM brings a deleted thread back only when the chat store keeps the row, on every path. A row the store refuses (one older than the thread's last clear, or a resend of a message that disappearing messages already removed) is still acknowledged as delivered, since the sender waits on it, but owes no read receipt and recreates nothing.

**Folded threads.** Blocking a contact also blocks the location pseudonym a card exchange folded into their thread and the Nostr key a shared group's roster lists for them, and sets those threads aside with theirs. A card exchange that merges a pseudonymous thread moves its queued mail onto the contact, and a send still naming the folded key goes to the contact, so this phone's main identity never writes to a cell key.

A Nostr key keeps the first place it wrote to: a location DM from it in another cell, or onto a thread with the main identity, is dropped unacknowledged, as is a main-inbox DM from a key bound to a cell, so no reply ties the identities together.

**Attachments, pins and rings.** These are narrower. A DM attachment goes only sealed inside the Noise session, over a direct link, to a peer that has proven it can read one, and is acknowledged under a stable media ID: bitchat's for a photo or voice note, Airhop's own for a video note or clip, which bitchat never acknowledges ([PROTOCOLS.md section 3.3](PROTOCOLS.md#private-media-0x20)).

A pin or a ring needs a link and a session, and is refused rather than queued without them.

A group invite or key update that finds no route waits for the member's next announce. A key update to a member with no link of their own waits too, even when it went out, since a member who just walked off still looks reachable for a while. An invite is not repeated, since a repeat after a decline would bring the group back.

### Store-and-forward

When no transport reaches a DM's recipient, the sender seals it with Noise X to the recipient's one-time prekey (or static key, when no bundle under a week old is held) and deposits the envelope with up to four directly linked couriers, and as a drop on Nostr when a relay is connected. A courier carries it for at most 24 hours and hands it over, or sprays copies to other trusted carriers, as it meets people. The recipient dedupes the copies on the sender's message ID and acknowledges it like any DM. The deposit, carrying and envelope rules, and the recipient tag's known linkability, are in [PROTOCOLS.md section 6](PROTOCOLS.md#6-store-and-forward-courier-constants).

### Bulletin board

Signed public notices (`0x23`) that outlive a conversation. Each post carries an expiry its author chose, 1 hour, 6 hours, 24 hours (the default) or 7 days, and catches up over gossip sync. A notice is named by its post ID and author key together, so a stranger reusing an ID can neither hide nor delete someone else's. It mirrors to Nostr as kind 1, and a location cell can also take a permanent note, which lives on Nostr only. An urgent post also writes one line into the chat it belongs to. The urgent tag on a note received over Nostr is ignored, since anyone can set it, so such a note shows no badge. A received reply, media note or empty note is hidden.

### Attachments

A file in a public room crosses as one signed packet (`0x22`), split into fragments on Bluetooth ([PROTOCOLS.md section 3.2](PROTOCOLS.md#32-file-packet-payload)). A DM attachment goes sealed inside the Noise session ([Direct messages](#direct-messages)). Airhop resizes photos to 256 KiB within a 512 KiB cap, sends voice notes up to 512 KiB and anything else up to 1 MiB, and accepts 1 MiB of any type, bitchat's decoder ceiling. Received files share a 100 MiB budget, oldest out first, where a file in a public room evicts only public ones and a DM's evicts public ones before older DM files.

Voice notes are recorded AAC (16 kHz mono, 16 kbps), not live, so a 2-minute note is about 235 KiB, some 15 seconds of airtime in a room. A video is shrunk to fit its recipient, its picture held to 350 kbps between two Airhop phones, and played inline. A round video note is held to record.

In a thread only the notes on screen hold a player, and the newest two loop (none while the camera or a live stream has the screen, or the app is out of sight), since each player holds a hardware decoder and a low-end phone has only a handful. A video playing with sound gives up the speaker when the app goes to the background, including when a call sends it there.

A photo or voice note to a DM peer that only a relay route reaches, and any voice note to a group, go through a Blossom server instead. The file is sealed with AES-256-GCM under a fresh key and uploaded as opaque ciphertext (BUD-02, `PUT /upload`) to the first of bitchat's four servers that takes it, each request signed by a throwaway Nostr key. A server that fails is passed over for 5 minutes.

A `[bitchat-media:v1:...]` marker carrying the URL, the key and the digests of the ciphertext and the plaintext then leaves as the row's DM or group post, so the outbox and receipts treat it as text, and a caption follows as a DM of its own. A failed upload sends nothing, and a DM peer who came into range meanwhile gets the file over the mesh.

Blossom is never used in a geohash DM, or for a video or other file, which bitchat does not render this way.

A marker that arrives is drawn as a card and fetched on a tap, or on sight from a verified contact or in a group. A geohash DM always waits for the tap. The URL must name a public DNS host, the download is cut off past the size the marker states, and both digests must match before the file is written, under the received-file budget, and attached to the row. Uploads and fetches pass the mint's gate: never with the internet off, and never on iOS while Tor is on or wanted.

### Disappearing messages

- **Setting.** Disappearing messages are set per mesh chat (its info sheet, or the timer beside the name in the thread header, shown while one is on) and default for new chats from General (off by default, or 1, 7 or 30 days). Deleting a chat keeps its timer, so a chat started again picks up where both phones left it.
- **DMs and how each side counts.** Each private message keeps the timer it was sent with, so a change applies to new messages only. Between Airhop phones the timer travels with each text message on every route (the `0x50` TLV, [PROTOCOLS.md section 3.3](PROTOCOLS.md#33-noise-inner-payload-types)), so both phones delete their copy alike: the sender's from sending, the recipient's from when it was first read (on screen in the open thread, or marked read from its notification), so an offline recipient loses nothing unread.
- **Settling a mismatch.** A chat starts on the timer its first message carried. Two phones that started on different defaults settle on the higher peer ID's, since both first messages carry one. A change goes to the peer as a message without words through the outbox, the later change winning (ties to the higher peer ID), and leaves a row in both threads when it changes how long messages last. Picking the timer a chat merely started on makes it a change too. This phone's latest change is sent again until the peer acknowledges it, so one set before a peer has proven it runs Airhop, or whose message expired unsent, still arrives, and the picker says it is waiting.
- **bitchat peers.** With a bitchat peer the timer stays on this phone, and the picker and the row say so.
- **Attachments and local rows.** A photo, voice note or file, and a row this phone writes into the chat (a pin, a payment, a ring), follow each phone's own chat timer.
- **Rooms.** Rooms, channels, groups and location chats follow the default on this phone alone, timed from when each message reached it, a local `receivedAtMs` rather than the sender's clock.
- **When it is removed.** In a DM or a room alike, a message is hidden from the thread, search and the conversation lists the moment it expires, and is removed, with its files, its bell line, its outbox entry and any read receipt still owed for it, at launch, at the next message's deadline (checked at least hourly), and on a return to the app once a deadline has passed. The conversation's notification is dismissed once nothing in it is unread.
- **What outlives the window.** A message still on its way stays past the window: one sending, queued or with a courier, a DM the outbox retries with no relay holding a copy, and a live stream. So does a Cashu token received in a DM until the wallet has claimed it, since its bubble holds the only copy. A token posted to a room expires like any other message.
- **Resends.** A removed DM's ID is kept for the outbox week, so a resend from a sender whose delivery receipt was lost is acknowledged and refused rather than shown again.
- **Limits.** A clock that went back deletes nothing. A modified client or a screenshot can still keep a copy.

### Live voice and video

Live push-to-talk (`0x29`) is AAC-LC at 16 kHz mono, played through a 350 ms jitter buffer. Live video (`0x2D`) is sent as H.264 and AAC-LC in erasure-coded packets, from the attach menu, watched live in the chat or full screen, and kept as a recording. In a DM each rides a Noise payload instead of its own packet type.

Both are bitchat's formats, so voice bursts and video streams cross between the two, and neither is gossip-synced, since stale media is worthless. Both go to each neighbor once, on its fastest link, from their origin and at every relay, and a live write left in a Bluetooth link's queue past 1.5 s is dropped unsent there. A video stream paces itself by its viewers' reports and that queue's depth. The radio is asked for a faster connection interval while live video is sent, or while a received stream is live rather than reconnecting.

A room stream reaches 2 hops, the sender's neighbors and theirs, at Low quality while any neighbor has only Bluetooth and High otherwise. A DM stream needs a direct link.

Live voice and live video are both opt-in, since live voice streams before the mic is let go and both play what anyone in range sends. While they are off, holding the mic records a voice note, and a stream arrives only if it is short enough for its sender to resend as a file. The formats are in [PROTOCOLS.md section 3.1](PROTOCOLS.md#31-voice-burst-payload) and [section 3.10](PROTOCOLS.md#310-live-video).

### Pins and rings

A location pin is one point in a DM, sent once: no live sharing, no map, never couriered ([PROTOCOLS.md section 3.8](PROTOCOLS.md#38-location-pin)). A ring is a doorbell for someone in range. It is opt-in per contact and proven per session, rings for 45 s or until answered, and every refusal is answered so the sender is never left guessing ([PROTOCOLS.md section 3.3](PROTOCOLS.md#ring-0x51-to-0x53)).

### Gossip sync

A phone that rejoins catches up from its neighbors through GCS gossip sync. It sends a link peer a filter of the packets it holds, and the peer answers with what the filter lacks, at TTL 0 so a catch-up cannot re-flood the mesh. Public and group messages are served for 6 hours, board posts until they expire and announces for 60 s. The constants are in [PROTOCOLS.md section 5](PROTOCOLS.md#5-gossip-sync-constants).

## 7. Channels and Groups

Rooms come in three kinds: public channels anyone can join, private channels joined by a link, and private groups with a signed roster.

### Public channels

Public channels are registered nowhere, and anyone in them participates. There are two kinds:

- **`#bluetooth`**, bitchat's one public mesh room: everyone in radio range, with no location involved.
- **Location channels**, `#block`, `#neighborhood`, `#city`, `#province` and `#region`, each a geohash cell of the phone's own position at a fixed precision, so everyone in the same place derives the same room.

Both keep a 6 hour public message window, reconciled by gossip sync on connect. Moderation is a client-side block list. Muted peer IDs are not surfaced.

### One channel, two transports

A location channel exists on both transports at once:

1. BLE mesh, relaying through nearby devices, as the Airhop-only `0x51` packet type ([PROTOCOLS.md section 3.7](PROTOCOLS.md#37-public-channel-messages))
2. Nostr when internet is available, through relays chosen near the cell

`#bluetooth` stays on the radios unless a mesh bridge joins two islands ([Gateway and bridge](#gateway-and-bridge)).

### Teleported cells

When a user opens a location channel by its geohash rather than by being there, nobody in Bluetooth range is in it, so it runs over Nostr only. Its messages carry a `t=teleport` tag, and bitchat lists the sender as teleported rather than nearby.

The cell is picked on a globe or typed as its geohash. The globe draws Natural Earth geometry bundled with the app, so it works offline and asks no one anything: no map tiles, no map SDK, and no place-name lookup for wherever it is pointed, since each of those would tell a third party where the user is looking. The cell under the crosshair is the selection and the zoom sets its precision, by bitchat's rules, so the same view picks the same cell in both apps. A picked cell takes the same path as a typed one, which decides between the user's own named channel and a teleport. The globe renders with Skia on the UI thread. A phone whose GPU Skia cannot use (no Vulkan 1.1 on Android) is offered the geohash field alone.

### Private channels (Airhop only)

An invite-only room. A symmetric key is generated at creation and travels inside the invite link, so anyone holding the link can read. There is no roster and no member cap, so the link can spread faster than anyone could add people by hand.

- Sealed with XChaCha20-Poly1305 and broadcast as `0x50`
- Reach is the creator's choice: Bluetooth only, or Bluetooth plus Nostr, where the same sealed blob is published so out-of-range members receive it
- bitchat relays `0x50` without interpreting it, so the two coexist

### Private groups (bitchat compatible)

A fixed set of people rather than a place. An admin signs a roster and delivers the group key to each member inside their Noise session. No link exists, so nobody can forward their way in ([PROTOCOLS.md](PROTOCOLS.md#private-groups-0x06-0x07-0x25)).

- Messages are sealed with ChaCha20-Poly1305 under the current epoch key and broadcast as `0x25`, with group ID and epoch in the clear so relays can carry them
- Members are reached over Bluetooth and, when the internet is on, over Nostr: a member with no link gets each message and state there instead, when a route to them is known. A state no relay accepted is kept on disk and published once one does, since an invite may have no other way to its member. A held post lives in memory
- Rotating the key bumps the epoch. Older epochs are refused, except that a replaced key still opens copies sealed before a rotation for 24 hours, from a sender still on the roster
- A post under a newer epoch than the key held (a member back from away hears it through sync before the key update arrives) is held, up to 64 across groups with the one furthest ahead dropped first, and read once that update lands. The member also asks the admins for the current state (a `BCKS1` key-sync request), and an Airhop admin answers one
- A group pins its creator, and a state naming a different creator is refused even at a higher epoch. It pins every member's signing key too, which only the creator may correct, so a co-admin cannot write as someone else
- A state is accepted only from its signer, and for a group already held only from an admin pinned for it. Being removed is recorded as leaving at the removal's epoch, so an older key update arriving late is not taken for an invite
- Live push-to-talk reaches the members in range, one sealed copy each

### Room messages

A channel or group message carries its ID on the wire, and a retry resends it under the same ID, so a neighbor who got the first copy collapses the second. `#bluetooth` messages carry no ID on the wire, so a retry after a kill can show twice to a neighbor who had the first copy.

A message's bubble reports what actually carried it: a relay post shows sent only once a relay has accepted it, and a message still queued when the app was killed shows failed with Retry at the next launch, since only the in-memory gossip store held it. A post marked nearby-only keeps that on the message, so no retry bridges it to the internet.

When the radio copy of a location post, or of a private-room post set to reach Nostr, goes out but the relay copy does not, the post shows sent and is held: the next time the relay pool connects, it is republished under the same message ID (a location post as the identical signed event), at most 20 held, for at most 15 minutes. A post no radio took is not held, and fails with Retry.

### NIP-29 was not used

Relay-hosted groups put membership enforcement on a relay, which makes a server the authority on who may speak. Private channels and groups keep that decision on the devices holding the keys.

## 8. Payments

The wallet holds Cashu ecash, which moves like a message and reaches Lightning through a mint.

### Why Cashu

Cashu is Chaumian ecash: a token is a string that carries value, signed blind so the mint cannot link issuance to redemption. That fits a mesh app.

- Transfer is offline. A token sent over BLE moves the value at once, and whoever holds it owns it.
- Only the mint knows whether a proof is spent, so a received token is confirmed by a swap once the mint is reachable.
- Redemption to Lightning needs the mint, and so the internet.
- Lightning alone would not fit: it needs internet at the moment of payment, since routing happens live. Online, NIP-61 ties Cashu to the Nostr identity ([Nutzaps](#nutzaps-nip-61)).

### Wallet tab

- **Balance card.** The primary unit's spendable balance, unconfirmed ecash included and named beneath it. Reserved, other-unit and pending-deposit amounts are stated beside it rather than folded in, since units are separate currencies and never summed. It carries four actions: Receive, Send, Scan and Mints.
- **Receive and Send.** Receive lists scan a QR code, paste a token and top up over Lightning. Send lists create a token, zap a Nostr contact and pay a Lightning invoice. The rail is a choice inside the verb.
- **Scan.** Reads a token, a bolt11 invoice or an npub and opens the sheet that handles it, filled in. It never claims or pays by itself.
- **`cashu:` links.** Airhop registers NUT-00's scheme and token QRs carry it, so a camera scan opens Receive filled in, never claimed. When the OS hands Airhop's own link straight back because no other wallet is installed, Share opens instead.
- **Adding a mint.** A mint not yet held is never added silently: Receive and a chat card's Claim ask first, and adding it needs internet once. Until its keysets are cached, a chat card reads the token's metadata.
- **Mint notices.** A mint's own message (NUT-06 `motd`), such as a closing date, shows untranslated in a banner that names the mint. Closing it hides it until the text changes, and the mint's dialog keeps it. Pull-to-refresh fetches the latest one, and so does the background pass once a day for mints that hold ecash.
- **Removing a mint.** It gives up every unit held there: its proofs and reservations go, and its unsettled rows close as failed (mint removed) with their stored outputs, so no later pass contacts it or adds it back. The confirm lists each unit's holdings and how many payments are unsettled.
- **Recovery phrase row.** The backup's status, opening its sheet.
- **Activity.** Sends still waiting to be claimed lead with their actions, then the latest 3 transactions, expandable.

### Wallet operations

| Operation   | Behavior                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Balance     | Spendable proofs per (mint, unit), unverified ones included and named under the headline, reserved ones shown apart from it                                                                                                                                                                                                                                                                                                                                                                                           |
| Deposit     | bolt11 from the mint (NUT-04), polled while the sheet is open and reconciled on next launch                                                                                                                                                                                                                                                                                                                                                                                                                           |
| Withdraw    | Pay a bolt11 from ecash (NUT-05), quoted with the routing reserve first, unused reserve returned as change                                                                                                                                                                                                                                                                                                                                                                                                            |
| Send        | Build a token from held proofs, fee-aware so the recipient can claim the amount asked                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Receive     | Paste, scan or claim from a message. Swapped at once when the mint is reachable; otherwise, when every coin's DLEQ checks out against the cached keys, stored unverified, up to 10,000 sat per account, and swapped automatically by `reconcile` once the mint is reachable (up to two accounts per pass). A token it cannot check, or one past that cap, waits for the mint and stays in the chat. Coins locked to someone else, or whose keysets contradict the token's unit, are refused before anything is stored |
| Pay         | The [`payPerson` ladder](#paying-a-person)                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Consolidate | A token names one mint, so two mints' ecash never combine. `consolidateMints` moves it instead: the destination mint issues an invoice and the source pays it, for one routing fee and no other app                                                                                                                                                                                                                                                                                                                   |
| Refresh     | NUT-07 state check, then this wallet's own coins outside the recovery phrase as one swap, then each offline receipt as its own swap (oldest first, eight per refresh). A refused receipt is removed and kept as a token on its failed row; one worth no more than its fee waits                                                                                                                                                                                                                                       |
| Backup      | The 12-word phrase (NUT-13, NUT-09), with the uncovered remainder shown                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| History     | Every send, receive, deposit, withdrawal, nutzap and swap, with status                                                                                                                                                                                                                                                                                                                                                                                                                                                |

### Fiat units

A Cashu amount is an integer in the unit's smallest denomination (NUT-00), so 150 in a `usd` keyset is 1.50 USD. `formatAmount` scales a three-letter fiat unit by its minor digits (two, or none for ISO 4217 zero-decimal currencies such as JPY) and labels it with the code. Only `sat` switches to BTC, and no exchange rate is ever applied.

### Token in a message

A payment is a message whose body is a token string. Whatever carries text carries it (encrypted in a DM, authenticated to the recipient), and the recipient sees a payment card. A token with DLEQ witnesses runs past the 255-byte message cap of the Noise, Nostr and courier paths, so only the Airhop-to-Airhop ratchet carries it. Anywhere else the [payment ladder](#paying-a-person) picks another rail, and a queued token says where it can go.

A `cashuB` token names a v2 keyset by an 8-byte short id that only the mint's keyset list expands. When a token from a held mint names a keyset newer than the cached list, the wallet fetches that list (on Claim, and for the card at most once per mint every 5 minutes, whatever unit the token claims) and decodes again. A mint the user has not added is never contacted, and Claim refuses its token.

The unit a token declares is the sender's to write, so it is checked against the keysets its coins name: a token calling sats dollars is refused, online or off. So is one holding coins locked (NUT-10 P2PK) to someone else's key, before anything is stored. Coins locked to this wallet's own key are claimed only online, where the swap signs them.

### Nutzaps (NIP-61)

Online, a payment can address a Nostr identity instead of a conversation.

1. Fetch the recipient's `kind:10019`: trusted mints and a P2PK pubkey
2. Lock proofs at one of those mints to that pubkey
3. Publish a `kind:9321` to **the recipient's** relays, where they subscribe
4. The recipient subscribes with `#u` for its own mints, refuses a mint it does not hold and proofs not locked to its key before any request, redeems one event at a time, and never retries an event once refused. One from a blocked sender is redeemed without a notice, so a blocked person cannot make the phone announce them

History stays local in `wallet-store`. Airhop publishes no NIP-60 events, including the redemption record (kind 7376) NIP-61 suggests after a claim. Event fields are in [PROTOCOLS.md section 8](PROTOCOLS.md#8-identity-and-nostr-constants).

### Paying a person

Every entry point that pays somebody (DM attach menu, contact sheet, Mesh peer sheet, Wallet Zap) calls `payPerson`, which walks one ladder:

| Order | Rail   | When                                                                                                 | Reclaimable |
| ----- | ------ | ---------------------------------------------------------------------------------------------------- | ----------- |
| 1     | Radio  | A direct Bluetooth, Wi-Fi Aware or LAN link exists (`hasDirectLink`)                                 | Yes         |
| 2     | Nutzap | No radio link, their Nostr key and `kind:10019` are known, and this wallet holds value at their mint | No          |
| 3     | Token  | Otherwise. `sendDm` picks Nostr gift-wrap, a courier or the outbox                                   | Yes         |
| 4     | Manual | Nothing carried it, so the token returns for the user to hand over                                   | Yes         |

Radio leads so a person in front of you does not wait on a mint, and so it works with no internet. A nutzap beats a token because locked proofs are the recipient's whether or not they come online.

- **One confirm.** The user is asked once, after the rail is known, and the question says whether the payment can be undone. A nutzap that fails to lock falls through to a token without asking again, unless the token was priced from a stale fee schedule, which is then said in a second confirm. An inexact token amount asks its overpay question in place of the confirm. A send is priced again as it is built, and refused if a background pass has made it cost more than the confirm showed.
- **One commitment.** Proofs are reserved (rails 1, 3, 4) or P2PK-locked (rail 2), never both. A failure before committing falls through. After committing, only delivery retries. A lock whose request may have reached the mint stops the ladder.
- **Finality is reported.** `PayResult.final` is true only for nutzaps, and the result names the rail and whether Activity will offer the money back.

### Recovery

A 12-word BIP-39 phrase is generated when the wallet first opens and kept in the keychain beside the identity keys, so every proof the wallet creates uses NUT-13 deterministic secrets. NUT-09 restore re-derives them on any device and asks each mint which it signed, so the balance is rebuilt from the mint's records, not a backup file.

The backup itself starts off, because "covered" is a promise about the person, not the crypto: `backupEnabled` records that the user has seen the words and `backupVerified` that they proved they wrote them down. The recovery phrase row reads safe only with both, since a phrase never copied out looks protected and is not.

| The phrase | What                                                                                                                                                |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Covers     | Ecash derived from the phrase, at mints the user re-adds                                                                                            |
| Excludes   | The Airhop identity, chats, contacts and the mint list; coins received and not yet swapped, which carry the sender's secrets until `refreshAccount` |

- The keychain is the source of truth. If the phrase is confirmed missing, startup clears `backupEnabled` and every `derived` mark, then seeds a fresh phrase. If the keychain refuses the write, secrets fall back to random and nothing claims coverage. A phrase the keychain would not read, or one that no longer parses, is never replaced: the phrase and its flags stay as they are, new coins use random secrets for the session, and the next refresh re-issues them under the phrase.
- `StoredProof.derived` marks what the phrase can rebuild, and the UI shows the uncovered remainder.
- Backup cannot be turned off, since deleting a phrase coins derive from deletes the coins. Only the panic wipe removes it.
- The words are shown only after the OS confirms the owner (Face ID, fingerprint or passcode), the check a transfer asks for, since they move every coin to any phone without a trace. A phone with no screen lock has no owner to ask and shows them.
- The per-keyset counter only moves forward, and restore pushes it past everything the mint has signed, for every unit at every named mint. A reused counter recreates a signed secret and the mint refuses the swap (11003) with the inputs untouched. The wallet then scans the account's active keysets forward from the counter (NUT-09, gap 200), moves the counters past what it finds and retries the claim, nutzap or lock once. A refresh leaves its coins pending for the next pass. Counters reset when the phrase changes, and a mint added while a phrase is active is scanned the same way, so its counters start past what the phrase already used there.

### Mint network gate

Every mint call passes one gate (`assertMintNetworkAllowed`).

- **Internet switch off.** No mint call at all, since the switch promises Bluetooth only. The refusal is `offline`, so a received token whose DLEQ checks out is stored unconfirmed and swapped by the reconcile pass that starts when the switch goes back on. Lightning actions say why they are off.
- **Tor on, iOS.** Refused (`tor-blocked`) unless the user allows mint calls over the clear net. Tor wraps only Nostr WebSockets there, so `fetch` would expose the IP. Android routes every web request through the proxy and needs no refusal.

The reconcile pass and every refresh, including the one the pass runs to redeem receipts, read the gate again before each request, so turning Tor on mid-pass stops the next one. A request already on the wire cannot be recalled.

`mintNetworkBlock()` gives the same answer ahead of time, so the Wallet tab shows a banner and disables what would fail.

### Payment security model

| Attack              | Mitigation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Double-spend        | The mint is the only authority. Sends, melts and nutzap locks spend confirmed coins first, and one that must include unconfirmed ecash says so. An offline receipt is stored unverified and swapped on its own (one staged swap per receipt) by the reconcile pass once the mint is reachable, or by a refresh; a receipt the mint refuses (a NUT error, or a check its own keys disprove, never a rate limit, a server error or no answer) leaves the balance and its row keeps the token. A NUT-07 state check only removes what is spent; it never marks a coin verified |
| Fake token          | NUT-12 DLEQ against the mint's cached keys on every receive. A failing witness is rejected. Offline, a token is taken only when every coin's witness verifies; one with a coin that carries none, or whose keys are not cached, waits in the chat for the mint                                                                                                                                                                                                                                                                                                              |
| Inflated amount     | Amounts come from the decoded proofs, each bounded before summing, never from a declared field                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Token interception  | DMs encrypt the token. A token posted to a public channel is redeemable by any reader, which the UI says before sending                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Interrupted send    | Proofs move to a reserved bucket and the token stays on the transaction, so a crash or an unrouted DM leaves the value reclaimable                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Lost mint answer    | Only the mint's own NUT error (HTTP 400 with a code, including one cashu-ts wraps in `StaleKeysetError`) is a refusal. A 5xx, a 429 or a proxy's error page reads as a lost connection at every recovery site and in a melt, so the stored outputs or change blanks stay for the next pass, and a melt left in doubt is reported as such rather than failed. A mint lacks NUT-09 only when its advertised NUTs or a 404 say so                                                                                                                                              |
| Mint failure        | The user picks mints, and ecash is redeemed only from a mint the user added, before or when a token asks. Balances are per (mint, unit) and never pooled, so one failing mint cannot take the rest                                                                                                                                                                                                                                                                                                                                                                          |
| Proofs at rest      | The encrypted wallet partition ([Wallet partition](#wallet-partition)). Without the key the wallet locks rather than falling back to plaintext                                                                                                                                                                                                                                                                                                                                                                                                                              |
| IP linkage over Tor | The mint network gate above                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

Two limits hold regardless. DLEQ proves the mint signed a proof, not that the sender has not spent it. And a reclaimed send races the recipient until the mint is reached.

Online, reclaiming swaps the coins at once, as cashu.me does by receiving its own token, so the copy handed out stops working. If the recipient redeemed it first, the send is marked completed rather than shown as balance. Offline, the coins come back unconfirmed until the reconcile pass or a refresh reaches the mint: it swaps them, or finds the recipient redeemed them first and marks the send completed the same way, with the chat card and bubble following. The UI says so before reclaiming.

## 9. Privacy and Tor

What Airhop reveals to others, how findable a phone is, and how its internet traffic leaves it.

### Metadata minimization

- No phone numbers, email addresses or registered usernames
- No IP address reaches a relay while Tor is active
- NIP-17 gift-wrap hides who is talking to whom from relay operators
- BLE mesh is radio-local, requires physical proximity, and leaves no internet signature
- An announce names the radio identity and nothing else: the Nostr key, and with it the internet inbox, goes only to a peer this phone has held a session with
- Geolocation is opt-in, used for location channels, the mesh bridge and a location pin the user sends, and never stored or transmitted otherwise. Presence heartbeats go out only at coarse precisions (about 5 km or wider). The one exception is a mesh bridge's heartbeat for its 1.2 km rendezvous cell, opt-in and on screen only
- Message history is stored only on the phone, under the OS's file encryption and excluded from every backup ([Data at rest](#data-at-rest)). The panic wipe destroys it and every key

### Presence

The Status picker on the You tab sets how findable the phone is:

| Status    | Radios                                             | Survives a relaunch |
| --------- | -------------------------------------------------- | ------------------- |
| Online    | Advertises and scans                               | Yes                 |
| Invisible | Scans and relays, but stops advertising            | Yes                 |
| Away      | Stops the mesh, and turns the internet gateway off | No                  |

Invisible hides the phone from discovery, not from its links: it still dials every advertiser and announces to it, Wi-Fi Aware and LAN keep publishing, and on Android stopping the advertiser also closes the GATT server and its inbound links, while iOS keeps its subscribers. The Status screen says so.

Invisible is about who can see this phone, so it is persisted and carried by a transfer: a relaunch or a start on boot must not quietly make the phone findable again. Away is a pause for the session, and the Mesh banner's Resume comes back in the kept visibility. Reset settings leaves the status alone, since it is set in the picker rather than among the preferences.

### Tor

Both platforms embed [Arti](https://gitlab.torproject.org/tpo/core/arti), the Tor Project's Rust client, [built](#building-the-tor-client) from `native/arti/`: one crate, one SOCKS5 listener on loopback, two thin FFI faces. There is no `tor` binary, no `torrc`, no control port and no third-party app. Off by default on both. Tor covers internet traffic only. BLE, Wi-Fi Aware and LAN are local radios and have nothing to route.

#### Coverage

| Platform | How it is linked                     | What it covers                                                         |
| -------- | ------------------------------------ | ---------------------------------------------------------------------- |
| iOS      | Static library in `arti.xcframework` | Nostr relay WebSockets only                                            |
| Android  | `libarti_airhop.so` in `jniLibs`     | Every web request the Java stack makes, `fetch` and downloads included |

The difference in coverage is a platform limit. React Native on Android is OkHttp end to end, so installing the proxy into `OkHttpClientProvider` at application start covers `fetch` and WebSocket at once, and a process-wide default `ProxySelector` covers every other OkHttp client built without a selector of its own (expo-file-system's downloads among them) and `HttpURLConnection`.

Only `http`, `https`, `ws` and `wss` are routed. The LAN, Wi-Fi Aware and transfer sockets ask the same selector, and all three would break if sent to Arti, which refuses local addresses. Anything else, and web traffic while Tor is off, gets the system's own answer, so a proxy the user set for their Wi-Fi still applies.

The clients React Native builds share one connection pool, and a change of route empties it and refuses a request riding a connection opened before the change. The same factory drops React Native's `AppName/versionName` User-Agent for OkHttp's generic one, so no server can tell Airhop's releases apart.

System services such as the geocoder run in another process and are outside any app proxy, so no place name is looked up while the internet is off or Tor is on or wanted, on either platform.

iOS has no equivalent hook, so nostr-tools is handed a WebSocket that speaks SOCKS5 and everything else stays outside the tunnel. That is why a Cashu mint call, and a photo or voice note sent or fetched through Blossom, is refused on iOS while Tor is on, and needs no such refusal on Android ([Mint network gate](#mint-network-gate)). A marker naming an onion server is fetched only on Android with Tor on or wanted. Anywhere else its name would reach the system resolver.

That socket carries every iOS relay connection, Tor or not, because it also bounds what a relay can send: a message past 1 MiB fails the socket before more is buffered, where React Native's own WebSocket buffers any length a relay declares. It also sends a fixed User-Agent and language in place of the app build, Darwin version and device language CFNetwork would add. On Android, React Native's WebSocket is OkHttp's, which exposes no inbound limit, so a relay's message there has no size bound.

Each destination (host and port) gets circuits of its own, so two relays, or a relay and a mint, are never tied together by a shared circuit.

Any app on the phone can reach a loopback port, so the listener admits only Airhop. The kernel picks its port at each start, and every connection must give a random password made at launch and kept only in memory. Another app cannot hold the port first, find it at a known number, or send traffic through it, and Airhop and another app that embeds Tor run side by side.

Tor hides the device IP from the relay and DM metadata from the relay operator. On a direct connection it does not conceal that Tor is in use, since the first hop goes to a publicly listed relay. A bridge closes that (below).

#### Failing closed

Both platforms fail closed at the socket, for the same reason: Arti has no clearnet path. A request made before a circuit exists fails rather than falling back, so protection starts when the user consents rather than when the circuit finishes forming. On Android, traffic is also held on a proxy nothing can listen on until Arti is listening, and again while it stops, so a failed start fails closed. A bridge change stops with the stack kept held (`stopTor(keepHeld)`) and starts again only once Arti and its transports are down, on both platforms, so nothing routes direct between the two and the new start never meets the old stop.

#### Failing safe: the held state

Failing closed is about traffic. Failing safe is a separate promise about the rest of the app: a bug in the Tor client must cost the user Tor and nothing else. Every FFI entry point runs inside a `catch_unwind`, so a panic in Arti returns an error code rather than terminating a process that is also running the Bluetooth mesh, the wallet and the courier store.

When Tor is wanted but cannot run, the app enters one held state rather than going direct: Tor stays on, the relay pool is held, Android holds its HTTP stack on a proxy nothing can listen on, the status reads blocked, and the Tor screen offers Try again beside the switch that turns Tor off. The Mesh banner links to that screen, and the mesh runs normally throughout. Four things lead there:

- **A start that crashed the process.** `torStartPending` is written across the native start and read back at launch, so a failure severe enough to end the process is not replayed. The next launch starts nothing native and holds. Without the marker, persisting the preference before the client exists (which is what stops a relaunch mid-bootstrap from landing on the clear net) would turn one native crash into an app that cannot be opened.
- **A Try again the native client refuses**, which lands back in the state.
- **A bridge change whose restart is refused**, for a line that does not parse, a transport Airhop does not ship, or one whose local proxy did not start.
- **A start with bridges chosen and no lines to use** (Custom left empty), at launch or when the internet comes back, which would otherwise connect straight to a public relay.

Only turning Tor off, or a start the native client accepts (Try again, or a bridge change), leaves the held state. Turning the internet switch off and on again lands back in it. A start that fails acts only if Tor and the internet are still on and no newer start has begun. Otherwise whatever changed them has already set the state, and a late failure must not undo it.

#### Bridges

The Connection setting (Settings, Tor) hides that Tor is in use: a bridge is an unlisted entry point, and the transport in front of it disguises the connection.

| Connection | What it hides                             | Cost                                   |
| ---------- | ----------------------------------------- | -------------------------------------- |
| Direct     | The IP, from the relay                    | None. The default                      |
| obfs4      | That Tor is in use, as random bytes       | Public lines, some networks block them |
| Snowflake  | That Tor is in use, with no list to block | Slowest to connect                     |
| WebTunnel  | That Tor is in use, as an HTTPS visit     | No built-in lines, so through Custom   |
| Custom     | The same, from lines you supply           | You fetch them yourself                |

Bridges stay off by default: one is slower than a direct connection and only earns that cost on a network that blocks or watches for Tor.

obfs4, Snowflake and WebTunnel are Go, and Arti would normally run them as the child processes iOS forbids, so they are compiled into the app (`native/iptproxy/`) and reached over loopback as unmanaged transports. Built-in lines are synced from the Tor Project weekly by CI, because a list frozen at release time goes stale between store updates and would fail exactly where a user needed it.

The client refuses to start rather than fall back: a line that does not parse, a transport Airhop does not ship, or one whose local proxy is not running stops the start before anything binds. A user who asked for a bridge is likely somewhere a direct connection is unsafe, so the app follows suit and holds ([above](#failing-safe-the-held-state)). Only turning Tor off goes direct. A refused start says why (`tor_bridge_rejected`, `tor_transport_failed` or `tor_start_failed`), and the Tor screen names the bridge lines rather than inviting a retry that cannot help.

Reset settings keeps Tor, the bridge mode, custom bridge lines and the internet switch, so a tap meant to fix the theme never puts a Tor user on the clear net.

## 10. On the Device

What Airhop keeps on the phone, how it is protected there, and the two ways it leaves: destroyed by a panic wipe, or moved to a new phone.

### Key storage

| Secret                   | Storage                       | Backed by                         |
| ------------------------ | ----------------------------- | --------------------------------- |
| `noiseStaticPrivKey`     | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| `signingPrivKey`         | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| Wallet AES-256 key       | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| Nutzap P2PK privkey      | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| Recovery phrase          | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| One-time prekey keys     | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| Internet DM prekeys      | `expo-secure-store`           | iOS Keychain / Android Keystore   |
| Cashu proofs             | `react-native-mmkv` (AES-256) | File encrypted with the key above |
| Noise sessions, ratchets | Memory only                   | Not persisted                     |
| Group and channel keys   | `react-native-mmkv`           | See [Data at rest](#data-at-rest) |
| Message history          | `react-native-mmkv`           | See [Data at rest](#data-at-rest) |

The seven `expo-secure-store` secrets go through one keychain module, as nine items (the two identity keys share one, and the internet DM prekeys are split across four so each fits the 2 KiB some keychains allow). Nothing else calls `expo-secure-store` directly. The module exports a union type of the item names, so a caller cannot write a secret outside the registry. Both sets of prekeys (courier mail, internet DMs) live in the keychain rather than MMKV because MMKV appends: a consumed key deleted there lingers in the file until a rewrite, and forward secrecy rests on it being gone.

That registry is what the [panic wipe](#panic-wipe) walks, since `expo-secure-store` has no delete-all. A secret stored under an ad-hoc key would survive the wipe. Every item is attempted even after one fails, and anything left behind is reported as `keysDestroyed: false` rather than as success.

Items are written `AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY` rather than the `WHEN_UNLOCKED` default. `AFTER_FIRST_UNLOCK` because iOS relaunches the app on a BLE event after termination and that relaunch must load the identity to join the mesh, and `WHEN_UNLOCKED` refuses the read on a locked phone. `THIS_DEVICE_ONLY` because the default class is included in encrypted iCloud and iTunes backups and restorable onto another device. The trade is that the keychain is unreadable between boot and the first unlock.

#### At launch

Since the keychain can be unreadable, launch tells three answers apart: an identity, none, or no answer. A read that throws, or has not answered in 8 s, is unreadable rather than absent: it shows a screen that retries (again by itself each time the app comes to the front), and it neither onboards nor sweeps anything. Read as "no identity", the same answer would send a returning user through onboarding, which then writes a new identity over the old one once the keychain wakes, and iOS gives exactly that answer to a background relaunch before the first unlock.

iOS keeps Keychain items when the app is deleted, while the app's own storage goes with it, so a reinstall would boot the old identity with none of its history. An install records that it has had an identity (on onboarding, on a transfer arriving, and on every boot) in a partition the panic wipe leaves alone. An identity found by an install with no such record, and with none of the app's long-lived stores present, is a leftover: launch wipes every keychain item, the wallet's with it, and onboards. The check runs only on an identity the keychain actually returned, so a relaunch before the first unlock never reaches it. Android removes the Keystore keys with the app, so there it never fires.

A panic wipe whose keychain delete was refused marks the identity condemned, in the wipe marker's own partition rather than one the wipe clears. Launch deletes a condemned identity again and never boots it. The mark clears only when that delete succeeds or a new identity (onboarding, or a transfer arriving) takes its place.

The launch sweep that deletes secrets with no identity to own them leaves two kinds of item alone. The first is both sets of prekeys (`IDENTITY_PREKEY_ITEMS`), because the mesh can hand out a batch right after onboarding, and a delete landing late would drop keys peers are already sealing to. Every path that replaces an identity deletes them instead. The second is the wallet's file key, because the wallet partition opens at launch on every install, identity or not, and deleting its key under it would leave the wallet unreadable on the next launch. The panic wipe deletes them all.

### Storage key names

Three families of string, all at `v1`.

| Family                    | Shape                        | Example                 | Renaming costs                      |
| ------------------------- | ---------------------------- | ----------------------- | ----------------------------------- |
| Keychain item             | `airhop.<domain>.<thing>.v1` | `airhop.wallet.p2pk.v1` | The secret becomes unreachable      |
| HKDF domain separator     | `airhop-<purpose>-v1`        | `airhop-dr-root-v1`     | Every key derived from it changes   |
| Persisted store / MMKV id | `<name>-store`               | `wallet-store`          | The user's data becomes unreachable |

The third family has names outside the convention: `airhop-chat`, `wallet-state` (beside the `wallet-store` partition), `activity`, `group-invite-outbox`, `nostr-processed-events`, `dm-relay-list`, `panic-wipe-marker`, `install-marker` and `move-marker`. They stay as they are.

> [!WARNING]
> A persisted name is the address of the data, not a label on it. Renaming one points the next launch at a file that has never been written, while the old data stays on disk with nothing referencing it. No store declares a `migrate`. Changing these safely means a per-store migration that reads the old name and writes the new, shipped at least one release before the old name is dropped.

### Wallet partition

Cashu proofs are bearer instruments, so `wallet-store` is the one MMKV partition opened with an explicit `encryptionKey`. MMKV encrypts it with AES-256 in CFB mode, under a 32-character key holding 192 random bits (24 random bytes, base64-encoded), generated on first run and held in the keychain. That buys confidentiality only: MMKV's CRC detects corruption, not tampering, which the threat model accepts because writing the app's files needs the same access that reads the keychain.

The key is fetched asynchronously, so the store cannot exist at module scope. `bootstrapWalletStorage()` opens it, and the `zustand/persist` adapter reads only through that open partition. A write with no open partition is dropped rather than written anywhere else. If the keychain refuses, the wallet reports itself locked rather than opening unencrypted, and no proof reaches plaintext disk.

The panic wipe empties an open partition with `clearAll`, since `deleteMMKV` would free the native instance under a write still in flight, and uses `deleteMMKV` only when nothing opened it. Either way the same wipe destroys the key, so what stays on disk cannot be read. MMKV keeps one native instance per id for the life of the process and hands it back to every later open with the key it was first opened under, so a reopen after a wipe in the same session (re-onboarding, or a transfer arriving) re-keys it with `encrypt` onto the key the keychain holds by then.

### Data at rest

Outside the keychain, only the wallet partition carries a key of Airhop's own. The rest (the other MMKV stores, message history included, Arti's state, and attachments in the cache directory) relies on the OS: iOS Data Protection and Android file-based encryption, keyed to the device passcode, with the same after-first-unlock availability as the keychain items. A second key held in this phone's keychain would add nothing against someone who can read the app's files on an unlocked phone, since they can use the keychain too, and it would make every store open asynchronously, as the wallet does.

What such a key would stop is a copy leaving the phone, and that is closed at the source instead. Nothing is backed up or transferred:

- **iOS.** `AppDelegate` marks `Documents/mmkv` and `Application Support/airhop` (Arti's guards and consensus) excluded from iCloud and iTunes backup on every launch, before JS runs. The cache directory is never backed up.
- **Android.** `allowBackup="false"`, plus `data_extraction_rules.xml` excluding every domain from cloud backup and device-to-device transfer. On Android 12+, `allowBackup` alone leaves device-to-device transfer on for some manufacturers.

Nothing is lost by it. A restored copy would not bring Airhop back, since the identity is a this-device-only keychain item, so a backup only ever copied the data off the phone. Moving to a new phone is an in-app transfer that moves the identity rather than cloning it, [described below](#moving-to-a-new-phone).

Two partitions hold no content at all:

- `nostr-processed-events` records which gift wraps and courier messages this identity has already opened (public event and message IDs with the time each was recorded, kept for the inbox's lookback plus an hour, at most 5,000 per inbox), because relays replay a whole lookback on every subscribe and each replay would otherwise be filed and acknowledged again. Which IDs a phone opened says who writes to it, so the panic wipe clears it, and a transfer moves it with the chat history.
- `dm-relay-list` holds only a digest of the DM relay list a relay last accepted for this account, so the list is not re-signed and dated at every launch. The wipe clears it, and a transfer leaves it, so the new phone publishes the list once more.

History is deleted row by row as well as all at once. Each conversation keeps its newest 500 messages in a DM, group or keyed channel and its newest 200 in a public room, stored under a key of its own so a new message rewrites only its conversation. Leaving or clearing a conversation, removing a message, that trim and [disappearing messages](#disappearing-messages) all report the rows they take, and the attachment cache deletes each file no remaining row references, counted across every conversation since forwards share files, and never one a send or receive still holds.

Leaving or clearing also drops the conversation's lines in the bell, which keep a preview of each message, and its DMs still in the outbox, which hold their text. A token in flight stays, since the wallet's Pending owns it.

### App lock

Keys stay readable after first unlock and messages are on disk, so an unlocked phone out of its owner's hand opens to everything. The optional app lock (off by default, in Privacy & security) closes that gap.

- **The phone's own screen lock opens it.** No Airhop PIN, nothing stored.
- **Never armed without a screen lock**, and turning it on asks once.
- **Opens and turns itself off if the screen lock is removed.** That takes the passcode, so the owner did it.
- **Locked from the first frame**, and after the chosen time away: immediately (default), or 1, 5 or 30 minutes. Away is the larger of wall time and the monotonic clock, so sleep counts and a wound-back clock does not dodge it. With a delay the screen is covered on leaving. An Android system prompt that pauses the app does not count as leaving. iOS prompts never background it, so there a background mid-prompt still locks.
- **Above everything.** Every Modal is `AppModal` and stands down while the lock asks. Back leaves the app, and screen readers cannot reach beneath.
- **Nobody reads behind it.** Receipts, marking read, live voice and the Mesh and Wallet "seen" states wait, and messages notify as if the app were away.
- **Nobody answers past it.** Message notifications lose Reply and Mark as read while it is on, and turning it on takes the cards already shown down.
- **Reset settings leaves it on**, with its delay, as it leaves the media retention window, the internet switch and Tor, and its confirm says so: dropping any of them would lower a protection or delete media unasked. The panic wipe resets them.

The app-switcher snapshot stays blank with the lock on or off (iOS cover, Android recents from Android 13).

### Panic wipe

Triggered from the You tab. One tap opens a confirmation sheet. Three quick taps skip it and wipe immediately. A paired watch can trigger it too ([Smartwatch companions](#smartwatch-companions)). A second trigger while a wipe runs joins it.

1. Issue the delete of every private key in the keychain
2. Clear or delete every MMKV partition, including the encrypted wallet file, without waiting for the keychain, so a stalled Keystore cannot hold the messages on disk
3. Await the keychain's answer (under a 5 s deadline). A refusal condemns the identity
4. Let video work settle, then empty the cache directory. Not just the files Airhop prefixes: a picker's copy of something never sent and the saved QR card live under other names or in the pickers' own subdirectories, and a prefix-only sweep leaves them behind. On iOS it also empties `tmp`, where the system and the pickers keep their own copies of a picked document and a recorded video
5. Take every delivered notification out of the system tray, and cancel any still scheduled (a ring pulse). Each carries a sender name and a message preview, and they outlive the process. Then put the home screen widget and the background notice back to no count, and empty the clipboard, which may hold a copied token, recovery phrase or message
6. Stop Arti and delete its data directory, on both platforms. It sits outside the media cache (Application Support on iOS, the files directory on Android) and holds a cached consensus, chosen guard nodes and timestamps, which is evidence that this device used Tor and roughly when

Steps 5 and 6 are native round trips, each best-effort under a 2 s deadline, so they come after everything that holds message content.

The keychain step is best-effort like the rest, and the wipe continues past a failure rather than abandoning the data. It is the one step whose outcome is reported: `panicWipe` returns `keysDestroyed`, and the You tab says so when the OS refused, because a locked keychain on a booted-but-locked device is exactly the seizure case and "your keys are gone" must never be claimed falsely. A refused delete also condemns the identity ([Key storage](#key-storage)).

The app is left in a first-run state and drops to onboarding. The process is not terminated and the sandbox is not otherwise touched.

Two things are out of its reach, and the confirmation sheet names the second. Wi-Fi Aware pairings on iOS live in the system's paired list, and Apple offers no API to remove one. Photos saved to the gallery belong to the system's photo library, not the app.

### Smartwatch companions

The Apple Watch and Wear OS apps are remotes for the phone, not mesh nodes: a watch has neither the battery nor the radio time to be a useful node, and the phone already is one. A watch holds no keys and no history. Notifications, rings included, reach it through the OS's own mirroring.

The phone sends one small JSON state: the unread count the app icon badge shows, left out while the phone has no identity, and how the watch's last panic request ended. It travels as WatchConnectivity's application context on iOS (also sent as a message while the watch app is on screen) and as an urgent Data Layer item on Android, which Google may relay through its servers, so it carries nothing a message could be rebuilt from. Pushes coalesce to one a second, and an unchanged state is not sent again.

The watch app shows the count when anything is unread, as do a complication on both watches and a tile on Wear OS. Before setup, after a wipe, or on a state version it cannot read, the watch asks for the phone app instead, with no panic button.

Whoever holds the unlocked watch can wipe the phone, app lock or not. The watch confirms first, then sends one request with a random ID, only while the phone is reachable. Nothing is queued: the phone drops a request it has not taken within 90 s. It acknowledges at once and runs the same wipe as the You tab. The answer returns in the state, keyed to the ID, and says whether the keys are gone. A watch that hears none within 90 s says it could not confirm, until a late answer replaces that.

A request can wake a closed app. On Android it starts a headless JS task that wipes with no screen. On iOS it relaunches the app in the background, and the screen answers once mounted, so nothing boots under the identity being erased. A request during a wipe joins it, and requests taken together share one wipe.

### Moving to a new phone

It starts from Transfer to a new phone on the old phone's You tab, and Transfer from another phone on the new phone's welcome screen. The new phone shows a QR code, the old phone scans it, and everything crosses one TCP connection on the local network: the same Wi-Fi, or a hotspot either phone serves. No internet, no server, no file. The wire format is [PROTOCOLS.md section 11](PROTOCOLS.md#11-device-transfer).

The exact keys move, so nothing on the wire changes. The peer ID, the username, the npub, every geohash pseudonym and every safety code are derived from the two private keys and come out identical. Contacts see the old phone say goodbye and the same identity come back, and a verified contact stays verified, because the keys they checked are the keys that arrived. No protocol version bump, and bitchat peers notice nothing.

It is a move, not a copy. Two phones holding one identity would each answer its handshakes and remotes would flip their session between them, so the old phone erases itself (the panic wipe) once the new one confirms it has everything.

| What                         | Moves | Why                                                                         |
| ---------------------------- | ----- | --------------------------------------------------------------------------- |
| Noise and signing keys       | Yes   | They are the identity. Written last on the new phone                        |
| Contacts, blocks, groups     | Yes   | Group epoch keys included, so the creator can still rotate                  |
| Rooms and their keys         | Yes   | Private channel keys ride in the chat store                                 |
| Chat history and outbox      | Yes   | Unless the person switches history off; the rooms still move                |
| Wallet, phrase, P2PK key     | Yes   | The wallet lands under the new phone's own file key                         |
| Settings                     | Yes   | Less the ones describing the old phone (`DEVICE_SETTINGS`)                  |
| One-time prekey private keys | No    | Never leave the phone that made them; the new phone publishes a fresh batch |
| Internet DM prekeys, both    | No    | Ours never leave; contacts hand the new phone theirs when it first writes   |
| Noise and ratchet sessions   | No    | Memory only. Renegotiated on first contact, as after any restart            |
| Carried courier mail, board  | No    | Other people's mail, and public posts the mesh gossips back                 |
| Media files, Tor state       | No    | Attachments render as "not on this device"; Tor state is this phone's own   |

This table is held as code, typed against the panic wipe's registry, so a store added later does not compile until someone decides whether it moves.

The sequence, and where it can stop:

1. The old phone asks the OS to confirm the owner (Face ID, fingerprint or passcode) before any key is read. A phone with no lock at all has no owner to ask, and the confirmation after the scan still stands.
2. The new phone listens on a free port and shows a code carrying a one-time X25519 key, a random token and its addresses.
3. The old phone dials only an address on the subnet of one of its own local interfaces, and runs Noise XX as initiator with its identity key, the token as prologue, its mesh still running. It refuses any responder whose key is not the one it scanned, and the new phone learns the identity by possession. Both phones then show the same six words, derived from the handshake.
4. The person taps They match on the new phone, which sends `CONFIRM`, and Transfer on the old one, in either order. Only with both does the old phone write a `sending` marker, stop the mesh (its goodbye retires remotes' sessions) and send the bundle, moving the marker to `sent` just before the last message. Cancel on the new phone turns that connection away and replaces the code, since whoever answered has read it.
5. The new phone holds the bundle whole, checks it, then writes under a `receiving` marker: every partition, the wallet, its secrets, and the identity last, each read back. Prekeys an earlier identity left on the phone are deleted, so the arriving identity never hands them out. It marks `committed` and sends the commit.
6. The old phone erases itself and says so. The new phone clears its marker.

If it stops partway, a marker decides what the next launch does:

| Stopped at                        | On relaunch                                                                 |
| --------------------------------- | --------------------------------------------------------------------------- |
| New phone mid-install             | `receiving`: wiped like an interrupted panic wipe, back to welcome          |
| Old phone before the stream ended | `sending`: nothing can have moved, so it clears and starts as usual         |
| Old phone after, with no commit   | `sent`: asks. Neither phone can know which holds the identity               |
| New phone committed, no release   | `committed`: asks the person to check the old phone before joining the mesh |

The question does not wait for a relaunch: an unconfirmed outcome that arrives after the transfer screen has closed keeps the `sent` marker and the mesh down, and the shell asks at once.

If the person keeps both phones anyway (Keep using this phone, after the new one had committed), the mesh says so. An announce under this phone's own peer ID, signed with its key, stamped after this run started and not one this run sent, can only be this identity on another phone, and both phones raise a Mesh banner until the other goes quiet for 5 minutes.

A backup file was the alternative and was turned down. A file is a copy by construction: restorable twice, brute-forceable offline, and a backup to compel, which VISION.md rules out. The wallet's recovery phrase stays the answer for a lost phone.

## 11. Threat Model

### The attacker

Anyone within radio range can transmit anything. They can forge any plaintext header field (`senderID`, `ttl`, `flags`, `timestamp`), replay captured packets, mint unlimited identities, and drop or alter anything passing through them. They cannot break Ed25519, X25519, ChaCha20-Poly1305, or SHA-256 preimage resistance.

### Countermeasures

#### Identity and forgery

| Threat                      | Countermeasure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity impersonation      | `peerID == hex(SHA-256(noiseStaticPubKey)).slice(0, 16)`, enforced on announces and completed Noise sessions, so a peer ID cannot be claimed without its key                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Signing-key substitution    | Three tiers of trust, below                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Man-in-the-middle (session) | Noise XX mutual authentication, with the authenticated static key required to derive the peer ID it claims                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Nostr key claim             | The npub a peer names for itself is a forwarding address for that peer, nothing more: first claim stands, no claim folds a thread keyed by that npub or re-addresses mail queued for it. Only a card scanned in person may do either, or a mutual claim: a proven session names the npub and that npub's own sealed DMs name the peer. A card from a QR, a link or a pasted code is signed by the signing key it names, so its Nostr key cannot be swapped by whoever passes it on. On the mesh a peer names its npub only inside a session (`0x54`), never in an announce, and only to a saved contact or someone a DM has passed with, so neither a listener in range nor a stranger who completes a handshake can tie the radio identity to an internet inbox, and the key that reaches a saved contact is the one its session vouched for. See [PROTOCOLS.md section 3.3](PROTOCOLS.md#nostr-keys-a-peer-names-for-itself) |
| Message forgery             | Ed25519 signature verified against the key bound to the claimed sender. A missing key or missing SIGNED flag is a failed check, never a skipped one                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| System-line spoofing        | A peer's `* … *` text renders as an action only when it is exactly the `/hug` or `/slap` template with the wire sender as actor and a single name as target. Anything else is a normal bubble under their name                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Capability downgrade        | Announced bits are a discovery hint and never authorize a change in how Airhop sends. Encrypted private media is selected only on an authenticated capability, and a DM attachment never falls back to cleartext, so nobody in radio range can force one into the clear                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |

Signing keys come in three tiers, strongest first, for every signature check but one: a key proven inside a Noise session (payload `0x21`), then a saved contact's key (verified or not), then the first announce's TOFU pin. The exception is a prekey bundle, which takes only a proven key or the key of a contact a human verified, since whoever signed it reads the courier mail sealed to it.

After a restart the registry is empty, and an announce whose key contradicts a saved contact's is refused whole, so the contact tier is the durable pin. A proof may correct a pin, or an unverified contact's key, that an attacker got in first. It then drops any prekey bundle stored under another key, and the Nostr key that came with the wrong one. A proof that contradicts a verified contact's key is refused. No announce can overwrite a proven key, only an in-person QR scan re-pins a verified one, and stranger pins are not persisted.

#### Replay and sessions

| Threat                      | Countermeasure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Replay                      | A content-derived deduplication key, and a ±2-minute freshness window on every packet at ingress, so stale packets are neither relayed nor acted on. A packet tagged `IS_RSR` is judged on the sync rules alone, fresh or not: TTL 0, from the peer bound to the link a request went to in the last 30 s, and of a type that sync serves, no older than that type's limit (announces 60 s, public and group messages 6 h, board posts 7 days). Live voice and video frames are also refused once 30 s old |
| Replayed session traffic    | A Noise packet, or a ratchet message inside one, that fails to decrypt is discarded and never tears down a session, so a genuine packet replayed after it has left the dedup window cannot evict working keys or spend the handshake budget                                                                                                                                                                                                                                                               |
| Handshake flood             | Inbound handshakes are rate-limited and pending ones expire ([Sessions: Noise XX](#sessions-noise-xx))                                                                                                                                                                                                                                                                                                                                                                                                    |
| Key compromise (session)    | Noise XX forward secrecy, so past sessions stay safe if a static key later leaks, and a session renewed daily, so a leaked transport key reads at most a day                                                                                                                                                                                                                                                                                                                                              |
| Key compromise (DM history) | Double Ratchet per-message keys seeded from the Noise exporter secret rather than the public transcript hash, so the chain is not derivable by observers                                                                                                                                                                                                                                                                                                                                                  |

#### Abuse of the mesh

| Threat                   | Countermeasure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sync amplification       | `REQUEST_SYNC` is never relayed, and is answered only when it is the link peer's own: TTL 0, from the peer bound to that link, signed by it. It and every packet answering one ride at TTL 0, so a rejoining peer's catch-up cannot re-flood the mesh. Responses to one peer are capped at 8 per 30 s. Each kind of packet has its own store (public messages 1000, group 200, board 200, one announce per peer) and only accepted packets are kept, so forgeries neither evict real history nor get served                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Forged departure         | A LEAVE is checked against the signing key held for its sender before the relay decision, so an unverifiable one is neither acted on nor passed to nodes that may check less strictly. See [PROTOCOLS.md section 3.6](PROTOCOLS.md#36-some-types-are-verified-before-they-are-relayed)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Public spam              | A spam filter: per sender 6 messages then one per 10 s (a public photo or file counts as one), 1200 characters and 2 links a minute, and near-copies hidden whether one sender repeats a text or many identities spread it, with disguises folded away first. A reply's quote is judged apart from its answer, so a room answering one question is not one text spread around, while an advert carried in the quote is still hidden. A bare reaction counts only toward its sender's rate, like a photo, so a room reacting alike is not one text spread around; only a single emoji counts as one, so words sent as a reaction are judged as text. Runs on message time, trusted back 6 hours on the mesh (the sync window) and 1 hour in a location channel, so backfill is judged as it was sent. Mesh history more than an hour back also spends a per-sender arrival budget (30, then 30 per 10 minutes), so backdating a flood across those hours gains little over the live rate. Local only: a hidden message is still relayed, and the user can switch it off |
| Sybil flooding           | TTL bounds propagation. The registry and radar are capped with oldest-first eviction that never drops a peer holding a real BLE link                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Relay abuse              | A forged announce, public message, file, board post, voice or video frame, or LEAVE is dropped before it is relayed; nothing addressed to this phone or sent under its own ID is relayed by it. A receiving card is shown only for a sender whose key is held, at most three at once, unnamed in public rooms                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Confused-deputy delivery | Directed packets are relayed but rendered only by the addressee, so a relay never surfaces someone else's private content                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Storage exhaustion       | Received media shares a 100 MiB budget, oldest out first, and sent media is not counted, so anyone who announced once cannot fill the phone a file at a time. A public file evicts only public ones; a DM's evicts public ones first                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Traffic analysis (BLE)   | Private payloads (Noise, ratchet messages inside it, and private channels) are encrypted and padded to fixed buckets, so their length says little about the message. Public traffic is plaintext by design, and headers are always in the clear (see [Out of scope](#out-of-scope))                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

#### Relays and the internet

| Threat                             | Countermeasure                                                                                                                                                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Traffic analysis (Nostr)           | NIP-17 gift-wrap hides the sender and content from the relay, which sees only the recipient's key; Tor hides the IP; geohash channels use per-cell keys, though posting links them ([Key pair](#key-pair))                                                                          |
| Relay censorship                   | Several relays are queried in parallel, so any single relay failure is transparent                                                                                                                                                                                                  |
| Malicious relay injecting messages | A relay cannot produce the sender's signature, and forwarding is separate from delivery                                                                                                                                                                                             |
| Gateway abuse                      | A gateway publishes only a fresh location-channel note tagged for the carrier's cell, from a depositor whose packet signature verifies, within a per-depositor rate. Every carried event is checked against its own signature, and a bridged row gives way to the signed radio copy |

#### Groups

| Threat                       | Countermeasure                                                                                                                                                                                                                                                                                                                       |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Group takeover               | A group keeps the creator it was created with, and a state naming a different creator is refused even at a higher epoch. Enforced in two places, since a group state can either update or delete a group: the store pins it for every write, and `groupStateAction` pins it before the removal branch, which never reaches the store |
| Group eviction by a stranger | A group ID travels in the clear on every group message so relays can carry it. Without the ordering above, anyone who saw one could craft a self-signed state naming themselves creator with a roster omitting the victim, and the victim's client would destroy its own key and drop the room. The creator pin is checked first     |

#### Payments

Double-spends, fake and inflated tokens, hostile mints and the rest are under [Payment security model](#payment-security-model).

#### The device

| Threat                         | Countermeasure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Picked-up unlocked phone       | The optional app lock: the phone's own screen lock before anything shows, from launch and after the chosen time away. Sheets stand down beneath it, and nothing behind it counts as read                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Physical device seizure        | Panic wipe by triple-tap, with keys in the keychain, hardware-backed on modern devices. Attachments are swept on a schedule (General, Keep media for: 7 days by default, 14 or 30 by choice, with no unbounded option), so a stored photo does not outlive its conversation                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Screen surveillance            | Notification previews can be withheld (Settings, Privacy & security), since the system renders them on the lock screen. The app-switcher snapshot is covered on both platforms, raised on leaving the app rather than on losing focus, so a system dialog never triggers it; Android needs API 33, leaving 31 and 32 exposed. Screenshots stay possible on purpose, and one taken inside a chat is announced to the other side rather than blocked, except on Android 13, where detecting one needs a media read permission Airhop does not hold                                                                                                                                            |
| Cloud backup or phone transfer | Nothing on either platform is backed up or moved by the OS, so a backup held by Apple or Google holds no history, contacts or keys. See [Data at rest](#data-at-rest)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Identity lifted by a transfer  | Started only after the OS confirms the owner. The old phone dials only an address on one of its own local subnets, and reaches only the phone whose code it scanned (Noise XX pinned to the key in the code, the token as prologue); nothing is advertised on the network. Both phones show six words from the handshake, and nothing freezes or installs until the person confirms them on the new phone, so a third phone that read the code and connected first is turned away. The old phone erases itself once the new phone commits. A transfer that ends unconfirmed freezes the old phone rather than let two run one identity. See [Moving to a new phone](#moving-to-a-new-phone) |

### Out of scope

Known limits Airhop does not defend against:

- **Physical proximity.** BLE mesh reveals that you are near certain peers.
- **A stable peer ID.** It derives from the long-term Noise key and does not rotate, so the same device is linkable across sessions until the identity is regenerated. Per-cell geohash identities are unlinkable only while lurking ([Key pair](#key-pair)).
- **Who you are talking to on the mesh.** Packet headers carry sender and recipient IDs in the clear.
- **Traffic timing correlation.** An observer watching several BLE radios could infer communication patterns.
- **Authorship of a broadcast, some of the time.** A packet this phone authored leaves with a TTL drawn from the 3 values at and below the relay ceiling for its class at this phone's degree: 5 to 7 when sparse, 4 to 6 at mid degree (5 to 7 for an urgent board post), 3 to 5 when dense. Live voice and public files follow the fragment ceiling (5 to 7, or 3 to 5 dense). The draw covers channel messages, group messages, board posts, public files and live voice (one draw per burst). Live video always starts at 2, its relay cap, so the radio sending a stream is identifiable as the streamer. Relays at the same degree emit at most 1 below the ceiling, so the lower 2 values look relayed and about a third of authored packets stay attributable. A dense originator whose neighbors are sparse starts up to 2 hops short of what they would carry. Announces and directed traffic keep 7.
- **Courier mail linkability.** The courier recipient tag is keyed on the recipient's public Noise key, which every announce broadcasts, so anyone in radio range can compute a peer's tags for any day and follow their mail. Inherited from bitchat, which documents the same flaw. Fixing it needs a coordinated v2 tag. See [PROTOCOLS.md section 6.3](PROTOCOLS.md#63-recipient-tag-and-seal).
- **A location you chose to send.** A location pin carries real coordinates. It is encrypted inside the recipient's Noise session, so no relay can read it, but the recipient holds it and can do what they like with it, including screenshotting it. Sent only on an explicit tap, to one contact, never automatically, never as a reply in kind, and never forwarded onward by the app.
- **Location inside a file sent unchanged.** JPEG and WebP photos and every picked or recorded video are always re-encoded, which drops their metadata, GPS included, and one the encoder cannot open is refused rather than sent as it is. A document, and a GIF or PNG small enough to fit and within bitchat's image bounds, are sent byte for byte, with whatever location they hold.
- **Attachment confidentiality in a public room.** A photo posted to `#bluetooth` is signed but not encrypted, exactly like the text beside it. A private attachment is sealed inside the recipient's Noise session ([PROTOCOLS.md section 3.3](PROTOCOLS.md#private-media-0x20)). Mesh media stays restricted to `#bluetooth` and mesh DMs, and is never bridged. A photo or voice note that goes over the internet is sealed end to end first ([Attachments](#attachments)).
- **The fact that Tor is in use, on a direct connection.** The first hop then goes to a publicly listed relay and deep packet inspection sees it. A bridge closes this and is a setting rather than the default, because it costs speed. See [Bridges](#bridges).
- **Mint trust.** Cashu requires trusting the mint to honor redemption.
- **A compromised OS.** All guarantees are void.

## 12. Localization

Every user-facing string lives in one catalog per language, compiled into the bundle and byte-identical on every device. Working reference: [`.github/skills/i18n.md`](../../.github/skills/i18n.md).

### Why it matters

The app is scoped to blackouts, protests and disasters. The languages spoken there include Arabic, Bengali, Burmese, Haitian Creole, Persian, Tigrinya, Ukrainian and Urdu. An English-only UI during a shutdown in Tehran or Dhaka does not reach the person it was built for.

Some of those read right to left and many are written in scripts with rendering rules the code has to know about, so this is a correctness concern rather than a presentation one. A mention that never fires, a name that reorders the punctuation around it and a row frozen in last week's language are all silent: nothing looks broken, and the feature does not work.

### Decisions

| Decision                                         | Rationale                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Bundled catalogs, never fetched                  | A translation download is a network call and a fingerprint, and it would fail in exactly the conditions this app exists for                                                                                                                                                                                                                                                                       |
| No i18n library                                  | i18next and react-intl bring namespaces, lazy network backends and untyped runtime keys, none of which suits an offline-first app with a bundled catalog                                                                                                                                                                                                                                          |
| Completeness enforced by `tsc`                   | Every locale is `Record<TranslationKey, string>` derived from the English catalog, so a partial locale does not compile and needs no runtime fallback                                                                                                                                                                                                                                             |
| Plural rules hand-written, not polyfilled        | Hermes has no `Intl.PluralRules`. The shipped languages reduce to a handful of CLDR rule shapes, so the rules are a handful of functions rather than a dependency plus a locale-data module per language. A test checks every rule against Node's ICU                                                                                                                                             |
| Device language read through `expo-localization` | `getLocales()` returns the phone's whole preferred-language list, per-app language first, where Hermes' `Intl` gives only its head. The app takes the first entry it ships, the way both OSes pick a resource. No config plugin is used, so the native trees never see `prebuild`                                                                                                                 |
| Translation happens at display, never at storage | A `t()` result written into MMKV freezes in the language of the day it was stored. Chat rows, bell entries and wallet failures persist a key and its variables, and translate on render                                                                                                                                                                                                           |
| A right-to-left switch waits for the next launch | React Native fixes layout direction at process start and iOS has no sanctioned self-restart, so the preference is stored and applied next launch. Both facts it depends on are read rather than assumed: `I18nManager.isRTL` for the direction in force, `frameLanguage` for the language it belongs to                                                                                           |
| Every substituted value is bidi-isolated         | A placeholder holds text of unknown direction. Unisolated, the bidirectional algorithm resolves the punctuation around it against whichever way that text reads, so an Arabic name in an English sentence drags the comma to the wrong side. One wrap in `interpolate` covers every key. The isolates are display machinery, so text that is stored, shared or sent to a peer is stripped of them |
| Word boundaries are Unicode, not ASCII           | A closing `[\s.,!?;:]` misses the punctuation many of these languages write, so "@name。" has to count as a mention, or it neither gets past a mute nor raises a notification. Comparisons normalize to NFC, since two keyboards spell the same accented character differently                                                                                                                    |
| Case follows the app, alignment the text         | `textTransform` upper-cases with no locale on iOS and the device's on Android, so capitals go through `upperCase` in the reading language. A message aligns by its own first letter, since iOS aligns a paragraph running against the UI to its own start and Android to the layout's                                                                                                             |
| One digit system, locale grouping                | Every number the app renders uses Latin digits, prose counts included, and a test forbids a catalog its own digits. Grouping still follows the locale, which is the half that helps: Hindi and Tamil group by lakh                                                                                                                                                                                |
| Strings the OS renders stay where it reads them  | Passing them through the app would mean a native shim on both platforms for a permission dialog and a notification. `npm run i18n:native` holds them to the shipped set instead                                                                                                                                                                                                                   |
| A generated pseudolocale, debug builds only      | `qps-ploc` accents every string, brackets it and pads it past the longest real translation of the same key, so a layout can be proven against every language at once without reading any of them                                                                                                                                                                                                  |

### Which language each surface follows

Both platforms offer a per-app language of their own: Android 13's picker, which the app opts into, and iOS's, which appears once a bundle carries more than one localization. Airhop ships its own as well, because Android has none below version 13 and because changing a system setting is not something to ask of somebody using this app under duress.

What each surface follows:

| Surface                                                                     | Follows              |
| --------------------------------------------------------------------------- | -------------------- |
| Everything rendered by React Native                                         | The in-app picker    |
| iOS permission dialogs, Android's foreground notice, the home screen widget | The OS per-app value |
| Reverse-geocoded place names                                                | The OS per-app value |
| The watch apps                                                              | The watch's language |

On the default "system" preference the two agree, because the device language is re-sampled on every foreground edge. Android needs that: it recreates the Activity for a language change while keeping the JS context alive.

Picking a language explicitly pins the app and leaves the OS-rendered strings on the system value. Writing through to `LocaleManager.setApplicationLocales` would close that gap and is not done: it recreates the Activity underneath a live mesh, in-flight transfers and possibly live voice, for the notice's and the widget's few strings.

### What never gets translated

Some strings cross the wire or derive an identity, so a translated variant is an interop bug rather than a cosmetic one. The full list lives in the skill file, enforced by tests and the audit. The ones that matter here:

- **The username word lists.** A generated name must resolve identically on every device, and in bitchat.
- **The transmitted `/hug` and `/slap` text and the screenshot notice.** bitchat recognizes them by their English words. A received screenshot notice is stored as a keyed row, so each reader sees it in their own language.

Terms of Service and Privacy Policy stay in English, with the reader chrome around them translated. English is the authoritative version.

Nothing on the wire carries a language, a locale or a script. A Persian reader and an English one are indistinguishable at the protocol layer, and a courier holding sealed mail for either cannot tell them apart.

### What varies between devices

Text is identical everywhere because it is compiled in. Three things are not:

| Varies                                        | Handling                                                                                                                                                                                                                                             |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Intl` date and number output, per OS and OEM | Centralized in one set of formatters, in the app's language rather than the device's, with cached formatters and Latin digits throughout                                                                                                             |
| Font glyph coverage for non-Latin scripts     | The system monospace covers Latin, Greek and Cyrillic and none of the other scripts shipped, so the monospace face is reserved for machine data: a value from a formatter or a constant may use it, a value through a catalog key is prose           |
| Cached reverse-geocoded place names           | The OS geocoder answers in the device's language. Both native APIs accept a locale and `expo-location` exposes neither, and a native shim for a room-header label is not worth it, so the place-name cache is keyed on that language and re-resolves |

## 13. Codebase Layout

Anything that compiles to JS lives in `src/`. Anything that touches hardware lives in `android/` or `ios/`.

| Path               | Holds                                                                                        |
| ------------------ | -------------------------------------------------------------------------------------------- |
| `android/`         | Kotlin native modules and the foreground service that keeps the mesh alive                   |
| `ios/`             | Swift native modules, on CoreBluetooth and Network framework                                 |
| `native/arti/`     | The embedded Tor client in Rust, and the pinned build that produces it                       |
| `native/iptproxy/` | The obfs4, Snowflake and WebTunnel transports in Go, and the pinned build that produces them |
| `src/app/`         | The root component and the four-tab state machine                                            |
| `src/bridge/`      | Native module specs, the only place native and TypeScript meet                               |
| `src/core/`        | The protocol in pure TypeScript: crypto, encoding, mesh, nostr, payments, router, spam, move |
| `src/services/`    | Long-lived runtime wiring, chiefly the mesh service that owns the radios                     |
| `src/features/`    | Screens and screen-level logic                                                               |
| `src/store/`       | Zustand state with MMKV persistence                                                          |
| `src/ui/`          | Shared components, hooks, and theme tokens                                                   |
| `src/platform/`    | Thin wrappers over OS APIs: permissions, haptics, battery settings                           |
| `src/utils/`       | Side-effect-free helpers; a few read stores, none write                                      |
| `src/i18n/`        | Translation runtime, plural rules and every bundled catalog                                  |
| `src/data/`        | Generated and static tables: relays, Tor bridges, licenses, releases, globe geometry         |
| `src/__tests__/`   | Whole-app suites: the device harness, lifecycle, and the simulator                           |
| `assets/data/`     | The relay list the directory is generated from, refreshed by CI, and the globe's geometry    |

### Inside the mesh engine

`src/core/mesh/` is the one subsystem large enough to be grouped further, into `wire/`, `routing/`, `links/`, `sync/`, `discovery/`, `rooms/`, `courier/`, `voice/` and `video/`. Two of them carry rules worth stating here:

- `wire/` is the byte layout [PROTOCOLS.md](PROTOCOLS.md) describes, so a diff that changes the wire format shows up under one directory.
- `links/` is the one table of links the device holds, over every transport, and the only place bytes are written to one. It answers what is connected, writes bytes to a named link, and decides one thing: which of a peer's links a broadcast or relay goes down, a link-table question. Every decision about what to send, and what a refused write means, stays in `src/services/`.

### Module boundaries

`src/core/` imports nothing native, so the whole protocol is testable in CI without a phone: the wire format, the handshakes and the routing. The radios stay unproven until a field test.

The native layer exposes an identical TypeScript interface on both platforms, so a fix in gossip sync fixes iOS and Android at once and protocol changes ship together.

### Builds and CI

Gradle builds `android/` into an `.aab` and Xcode builds `ios/` into an `.ipa`, and the stores treat the result as a fully native app.

Android is automated end to end. `ci.yml` builds a full R8-minified release on every change, so a broken keep rule or a dependency that stops being 16 KiB aligned fails a pull request rather than a tagged release. `release.yml` builds the APK and the phone and Wear OS AABs unsigned in one job, with no secrets, and signs them in a second job that checks out nothing and runs only the SDK's build tools, refusing any signer but the release certificate pinned in the workflow. The GitHub release stays a draft until the signed APK, the SBOM and the source manifest are on it, so a failed build never publishes an empty release.

iOS is automated up to review submission. `ci.yml` compiles an unsigned Release build on a macOS runner, so native and release-only breakage fails the same pull request Android does. The `ios-release` job in `release.yml` signs with the distribution certificate, uploads to TestFlight through fastlane and pushes the listing. Submitting for review is done by hand.

A release candidate, tagged `vX.Y.Z-rc.N` from a commit off main, runs the same workflow as a GitHub pre-release: the signed APK, a TestFlight build and the Play bundle, but no App Store listing. A pre-release is never GitHub's latest release, so the landing page stays on the last final. A candidate's build number sorts below its final's, so the final installs over it.

Neither platform uses EAS: its main draws are prebuild and managed credentials, and this project does not run prebuild.

### Building the Tor client

The Tor client's binaries are committed, but built here rather than vendored, on both platforms. `native/arti/build-in-container.sh` produces the Android libraries inside a pinned container (Rust, NDK, Debian snapshot and `Cargo.lock` all fixed by `TOOLCHAIN.env`), and `native/arti/build-apple.sh` produces the xcframework on macOS.

`scripts/verify-vendored.js` hashes every committed binary, and the `SHA256SUMS` files the build scripts write, against `vendor.lock.json`, so a binary cannot change without a recorded rebuild. It also refuses an executable or archive anywhere else in the tree. That does not prove a binary corresponds to its source. Rebuilding it does. The Android container build is reproducible (run it twice from clean and `SHA256SUMS.android` must not move), and `build-native.yml` rebuilds both platforms in CI.

### Toolchain versions

Language and build-tool versions, separate from the npm dependencies in `package.json`. Some are free to pick. The rest arrive with React Native or Expo and move only when those do.

Android:

| Tool                  | Version         | Pinned in                                    | Free to bump             |
| --------------------- | --------------- | -------------------------------------------- | ------------------------ |
| JDK (Temurin)         | `21`            | `setup-android/action.yml`                   | Yes, see below           |
| Gradle                | `9.6.1`         | `android/gradle/wrapper/`, checksum included | Yes, see below           |
| Kotlin                | `2.2.0`         | React Native's `libs.versions.toml`          | No                       |
| Android Gradle plugin | `9.2.1`         | React Native's catalog                       | No                       |
| NDK (app)             | `27.1.12297006` | `setup-android/action.yml`                   | No, matches React Native |
| `minSdk`              | `31`            | `android/gradle.properties`                  | Yes                      |
| `minSdk` (Wear OS)    | `33`            | `android/wear/build.gradle`                  | Yes                      |
| `compileSdk`          | Expo's          | the `expo-root-project` plugin               | No, bump Expo            |

React Native caps both the JDK and Gradle. Gradle 9.7 and later embed Kotlin 2.4, which React Native's and Expo's Gradle plugins, compiled with Kotlin 2.2, cannot read, so Gradle stays on 9.6. React Native recommends JDK 17 and warns about newer ones, and compiles every module to Java 17 bytecode whichever JDK runs Gradle, so the JDK stays on 21, which CI already runs.

AGP 9's built-in Kotlin and new DSL are switched off in `android/gradle.properties` while the app and several native dependencies still apply the Kotlin plugin and use the legacy variant API. AGP 10 removes both switches, so that bump is a migration.

Apple:

| Tool                | Version  | Pinned in                            | Free to bump                     |
| ------------------- | -------- | ------------------------------------ | -------------------------------- |
| Swift language mode | `5.0`    | `SWIFT_VERSION` in `project.pbxproj` | Yes, but mode 6 is a migration   |
| swift-tools-version | `5.9`    | `ios/Package.swift`                  | Yes, in step with the mode       |
| Deployment target   | `17.0`   | `project.pbxproj`                    | Yes                              |
| watchOS target      | `10.0`   | `project.pbxproj`                    | Yes                              |
| CocoaPods           | `1.17.0` | `Gemfile.lock`                       | Yes, with the Podfile.lock guard |

The Tor client and its transports, all in `native/arti/TOOLCHAIN.env`:

| Tool                     | Version         | Note                                                     |
| ------------------------ | --------------- | -------------------------------------------------------- |
| Rust                     | `1.100.1`       |                                                          |
| Arti client              | `0.49.0`        |                                                          |
| cbindgen                 | `0.29.4`        | Generates `arti.h`                                       |
| Go                       | `1.27.5`        |                                                          |
| IPtProxy                 | `5.11.0`        | Release and commit, so a tag cannot move under the build |
| gomobile                 | pinned commit   | Upstream would otherwise resolve `@latest`               |
| NDK (Tor and transports) | `30.0.16248370` | r28 and later align to the 16 KiB Play requires          |

One value, several files. Each carries a comment saying so, and a mismatch fails a build rather than drifting quietly:

- **Deployment target.** `project.pbxproj`, `ios/Podfile.properties.json`, `ios/Podfile`, `ios/Package.swift`, `ios/Arti.podspec`, `ios/IPtProxy.podspec`, `IOS_MIN_VERSION`.
- **`minSdk`.** `android/gradle.properties`, `ANDROID_MIN_SDK`.
- **Rust.** `TOOLCHAIN.env`, `native/arti/rust-toolchain.toml`, `native/arti/Dockerfile` (base image tag and digest).
- **Arti client.** `TOOLCHAIN.env`, `native/arti/Cargo.toml`.
- **NDK (app).** `setup-android/action.yml`, React Native's `ndkVersion`.

Changing anything under `native/` means rebuilding the committed binaries and re-recording their hashes in the same commit (`node scripts/verify-vendored.js --write`). See `native/README.md`.

## 14. Native Modules

Hardware requires native code. Routing, crypto, Nostr and payments do not, and native code is harder to test, keep consistent across platforms and reason about. So there is one module per hardware or OS capability and no more.

| Module              | Platform | Capability                                                                                                                                                                                                                                                      |
| ------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AirhopBLEModule`   | Both     | BLE GATT Peripheral and Central, radio state, power mode                                                                                                                                                                                                        |
| `AirhopVoiceModule` | Both     | AAC-LC capture and playback for live push-to-talk; voice notes record through `expo-audio`                                                                                                                                                                      |
| `AirhopVideoModule` | Both     | Live video's camera and H.264 encoder, H.264 and HEVC decoding onto a native surface, Opus sound to AAC, the MP4 a stream is recorded into, and re-encoding a video to the trimmed part and a smaller size before it is sent, with the trimmer's preview frames |
| `AirhopWiFiModule`  | Both     | Wi-Fi Aware same-platform fast path                                                                                                                                                                                                                             |
| `AirhopLANModule`   | Both     | mDNS discovery, its TCP links, a link dialed at an address a peer handed over, and the transfer socket                                                                                                                                                          |
| `AirhopWiFiPairing` | iOS      | The system pairing sheet that fast path needs                                                                                                                                                                                                                   |
| `AirhopTorModule`   | Both     | Embedded Arti's lifecycle and bootstrap status                                                                                                                                                                                                                  |
| `AirhopRelaySocket` | iOS      | The WebSocket every relay connection rides, through Arti's SOCKS5 or direct, with a 1 MiB cap on an incoming message                                                                                                                                            |
| `AirhopAppModule`   | Both     | Process-level operations: recent log and the mesh snapshot on both; relaunch, start on boot, APK sharing and the ring loop on Android only, which iOS rejects                                                                                                   |
| `AirhopWatchModule` | Both     | The watch link: hands the state string to WatchConnectivity or the Data Layer, and holds a watch's panic request until JS takes it                                                                                                                              |

Services and widgets sit beside the modules rather than among them. On Android, `AirhopForegroundService` keeps the process, and so the mesh, alive in the background, `AirhopBootReceiver` with `AirhopBootService` handles the opt-in start after a reboot, and `AirhopWatchListenerService` with `AirhopWatchTaskService` takes a watch's panic request. The home screen widget is `AirhopMeshWidget` on Android and the `AirhopWidget` WidgetKit extension on iOS, each showing the reachable count and the time it was counted, drawn from the snapshot JS pushes (the iOS one reads it from the App Group the app writes it to).

None of them knows anything about packets, routing or encryption.

### The native contract

Bridge specs live in `src/bridge/`. They are hand-maintained, not Codegen input: the native modules are legacy bridge modules reached through the New Architecture interop layer, and the spec shape keeps both platforms exposing the same surface. Bytes cross base64-encoded, the only representation both runtimes agree on safely. The full per-module contract is in [`.github/skills/native-boundary.md`](../../.github/skills/native-boundary.md).

The methods of `AirhopBLEModule`:

- `startAdvertising` / `stopAdvertising`: GATT Peripheral
- `startScanning` / `stopScanning`: GATT Central. Stopping the scan also disconnects every link this phone dialed, pending dials included, so stopping the mesh leaves no central link up to carry a neighbor's traffic, or a new identity's announce after a wipe. Duty cycling and power changes keep their links. Invisible only stops advertising
- `writeToLink`: raw bytes to a connected peer, through a per-link FIFO queue the radio's readiness callbacks release. Each write carries a deadline (`ttlMs`, 1.5 s for live voice and video, none otherwise) past which native drops it unsent, and resolves with the link's queue depth
- `setLiveMediaActive`: raise connection priority while live video is sent or received, and lower it after
- `getRadioState`: support, power, authorization and battery in one answer
- `setPowerMode`: how hard to run the radios
- `requestEnableBluetooth`: the one-tap fix for the Mesh banner
- `setBackgroundServiceEnabled`: hold the process up, independent of advertising

The foreground service's notice is set through `AirhopAppModule`, not the BLE module. `setMeshSnapshot` carries one reading of how many people are reachable (relay nodes left out, by the same `isPerson` rule as the radar headline), whether the mesh runs, whether Bluetooth is off, and when. The notice and the home screen widget on both platforms draw it, and `clearMeshSnapshot` puts them back for the panic wipe.

On iOS each push reloads the widget against a daily budget, so pushes are held to one per 45 minutes while the app is in the background, and the widget retires a reading after an hour rather than Android's 15 minutes. On Android an alarm redraws the widget when its reading turns stale, so a killed process cannot leave an old count up.

Native calls back with these events:

- `packetReceived`
- `linkConnected`
- `linkMaxFrameChanged`
- `linkDisconnected`
- `rssiUpdated`
- `adapterStateChanged`
- `powerStateChanged`
- `scanFailed`
- `advertiseFailed`
- `meshStopRequested`

`linkConnected` carries the longest frame the link delivers whole, which fragments are sized by: a link this phone dialed takes long writes to 512 bytes, while one it notifies on is held to the MTU its central negotiated. `linkMaxFrameChanged` amends it when that MTU exchange lands after the link came up.

Every module's events are subscribed through that module (a `NativeEventEmitter` over it), never through `DeviceEventEmitter` alone. On iOS an `RCTEventEmitter` drops every event while its listener count is zero, and only the module's own `addListener` raises it, so a JavaScript-only subscription hears nothing. Removing the subscriptions when the mesh stops lowers the count, so iOS stops sending too. The iOS test harness models the gate, and a lifecycle test fails on any Airhop module event subscribed without its module. The one exception is `meshStopRequested`, Android only, which Kotlin emits with no listener gate.

`AirhopWiFiModule` mirrors the shape with four of its own: `packetReceived`, `linkConnected`, `linkDisconnected` and `availabilityChanged`. The last is what lets the fast path recover without a relaunch, and it is sent only when the radio is gone or the attach has to be rebuilt. Everything Android recovers from on its own (a discovery session ending, a peer not answering, a data path dropping) stays inside the module and the links survive it. Android carries both edges, from the framework's Wi-Fi Aware state broadcast. iOS has no such broadcast and reports only the falling edge, so the reconciler answers a drop with its retry ladder rather than by waiting to be told the radio came back.

`AirhopWiFiPairing` is iOS-only and not part of that contract: pairing is a precondition to having links on one platform, not a property of a link, so folding it in would make the Kotlin module answer three questions that mean nothing there. It has two methods (`getPairingState`, `presentPairing`) and one event (`devicesChanged`), which is also how a pairing removed in the Settings app reaches the transport.

## 15. Decision Log

### Nostr over Matrix, XMPP or Signal

| Protocol     | Verdict      | Reason                                                                                                                                                         |
| ------------ | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Matrix       | Rejected     | Requires a homeserver, which is a single point of failure. Federated but not serverless                                                                        |
| XMPP         | Rejected     | Also requires an always-on server, with a complex extension ecosystem and a limited offline story                                                              |
| Signal       | Rejected     | Signal owns the relay infrastructure and requires a phone number, so it is not permissionless                                                                  |
| MLS (Marmot) | Rejected     | Needs one ordered stream of group changes, which a mesh split while offline cannot give, so group state forks. Not bitchat-compatible either                   |
| SimpleX      | Close second | No persistent identifiers and privacy-first, but no BLE mesh story, a smaller ecosystem and fewer relays                                                       |
| Nostr        | Chosen       | Permissionless keypair identity, hundreds of independent relays, NIP-17 gift-wrap for DMs, NIP-61 for payments, and bitchat's internet half already runs on it |

### Noise XX over TLS or X3DH

- TLS requires CAs and server certificates, which a serverless system cannot have
- X3DH starts a session with a peer who is offline. Noise XX already authenticates both sides when they meet, and courier mail's one-time prekeys cover the offline case
- Noise XX gives mutual authentication and forward secrecy with no CAs, comes from the Noise framework WireGuard is also built on, and is what bitchat uses

### Relay URLs stay strict

`validateRelayUrl` refuses `ws://`, IPv4 addresses in any spelling a WHATWG URL parser accepts (a last label that is decimal, `0x` hex or leading-zero octal, so `0x7f.1` is refused as `127.0.0.1`), `.local`, `localhost`, `.internal` and single-label hosts. It is stricter than bitchat, whose directory check refuses a host whose labels are all decimal and a non-public address in any spelling, but passes `foo.123` or a public address written in hex. No real TLD is numeric, so nothing legitimate is lost. The CI relay-list check applies the same rule, and a parity test pins both.

Relaxing it would compromise two things at once. Android blocks cleartext from API 28 and its network security config cannot scope an exception to an address range, so permitting `ws://` to a user-typed address means permitting cleartext for the whole app, including the mint URLs that carry bearer ecash. And a `ws://` public host would carry gift-wrapped DMs over the open internet without TLS.

A relay reachable only on a local network is served by the LAN transport in [section 3](#lan-transport), which needs no cleartext exception because it does not go through the HTTP stack at all.

### Cashu over Lightning alone

Lightning needs internet at the moment of payment, while a Cashu token moves offline like any message and is redeemed later. See [Why Cashu](#why-cashu).

### Double Ratchet alongside Noise XX

Noise XX gives forward secrecy per session but not per message within one, so the ratchet adds per-message keys between Airhop phones, and courier mail keeps Noise X to a one-time prekey. See [Per-message keys](#per-message-keys-double-ratchet).
