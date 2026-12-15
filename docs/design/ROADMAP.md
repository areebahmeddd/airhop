# Airhop: Roadmap

What Airhop adds to bitchat, what each version sets out to do, and the risks the plan carries. Read it before proposing a feature. Why Airhop exists is in [VISION.md](VISION.md), how it is built in [ARCHITECTURE.md](../spec/ARCHITECTURE.md), where the build stands in [PROGRESS.md](../dev/PROGRESS.md), and what each release shipped in [CHANGELOG.md](../dev/CHANGELOG.md).

## 1. Where Airhop Fits: Gap Analysis vs bitchat

### Gap 1: Unified Codebase

**bitchat:** Each platform is a separate native codebase, and they drift. A feature can ship on one platform and never reach the other, and a constant changed on one side alone breaks interop with no error on either.

**Airhop:** One TypeScript protocol stack, so a bug and its fix land on both platforms at once.

### Gap 2: Transports Beyond Bluetooth

**bitchat:** Bluetooth carries the mesh, at around 18 KiB/s. The one Wi-Fi path is a burst for private media of 16 KiB or more to another Apple device that offers it, falling back to Bluetooth.

**Airhop:** Two transports beside Bluetooth, picked per link, with Bluetooth as the fallback. Wi-Fi Aware is the fast path between two Androids or two iPhones. Apple requires a paired data path Android cannot complete, so it never crosses platforms. LAN closes that gap with mDNS discovery and TCP links. It is off by default, since announcing yourself on a network is visible to everyone on it.

### Gap 3: Per-Message Forward Secrecy

**bitchat:** A live DM runs on one Noise XX session, so a leaked session key exposes the whole session. bitchat seals courier mail to a one-time prekey when it holds one and to the recipient's long-term key otherwise, where a leak of that key exposes every piece of mail still waiting.

**Airhop:** Signal's Double Ratchet inside the Noise session for Airhop-to-Airhop DMs, so every message has its own key. Courier mail seals to a one-time prekey in bitchat's format, with bundles signed and carried over the mesh only, so waiting mail survives the long-term key leaking later. Internet DMs between Airhop phones seal to keys each phone hands the other privately.

### Gap 4: Reaching the Network Where Tor Is Blocked

**bitchat:** Routes internet traffic through Tor, with no bridges and no pluggable transports. The first hop is a publicly listed relay, so a network that blocks Tor blocks bitchat's internet half outright, and deep packet inspection sees Tor in use.

**Airhop:** The same embedded Arti, plus obfs4, Snowflake and WebTunnel compiled into the app. A bridge is an unlisted entry point and the transport in front of it disguises the connection, so Tor keeps working where it is blocked and stops being visible where it is watched. Bridges are off by default, since they cost speed. Built-in bridge lines sync from the Tor Project.

### Gap 5: Cashu Wallet

**bitchat:** A pocket wallet for ecash. It claims a token received over Bluetooth, sends exact proofs with no mint involved, and swaps them at the mint over Tor once online. There is no Lightning in or out, no Nutzaps and no recovery phrase.

**Airhop:** A full wallet in its own tab: encrypted proof storage and per-mint accounts, plus Lightning in and out, Nutzaps and a BIP-39 recovery phrase. Tokens are plain strings, so value moves device to device over Bluetooth with no server in the middle, and a bitchat peer still sees an ordinary token.

### Gap 6: Non-Technical UX

**bitchat:** The protocol work is excellent. The app around it is hard to use.

**Airhop:** Priority one. It follows the conventions Apple's Human Interface Guidelines and Material Design share, in the user's own language.

## 2. Version Targets

### Shipped

What each area holds is in [PROGRESS.md](../dev/PROGRESS.md#what-exists).

| Version | Goal                                                          | Milestone                                                                                                                                     |
| ------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| v0.5.0  | Foundation: a BLE mesh between two phones                     | Two phones discover each other and exchange signed announces                                                                                  |
| v0.6.0  | Core messaging, bitchat wire-compatible                       | Full offline mesh chat, with Airhop to bitchat delivery verified                                                                              |
| v0.7.0  | Internet bridge and live voice                                | DMs across a city over Nostr, through embedded Arti on both platforms. Live push-to-talk over BLE, interoperating with bitchat                |
| v0.8.0  | Identity and forward secrecy                                  | Double Ratchet passing its tests. Courier mail survives the recipient's long-term key leaking. A scanned card is trusted, a linked one is not |
| v0.9.0  | Two transports beside Bluetooth, one fast, one cross-platform | Attachments over same-platform Wi-Fi Aware. An iPhone and an Android carrying the mesh over shared Wi-Fi with Bluetooth idle                  |
| v0.9.5  | Localization, with the compiler enforcing completeness        | Every screen reads from the catalogs, and CI cannot regress it                                                                                |
| v0.9.6  | A real wallet, not a token viewer                             | Ecash sent and received offline over BLE, topped up and cashed out over Lightning, and rebuilt on a new phone from twelve words               |
| v1.0.0  | Production UI and public release                              | UI complete, accessibility audited, submitted to both stores                                                                                  |

### Planned

| Version | Goal                                                                    |
| ------- | ----------------------------------------------------------------------- |
| v1.1.0  | Relay hardware, a terminal / CLI node and smartwatch companions         |
| v1.2.0  | Upgrades and desktop: Expo SDK 60, Cashu TS v5, Airlink, macOS, Windows |
| v1.3.0  | Post-quantum DMs: a PQXDH-style handshake                               |
| v1.4.0  | SDK: the protocol core as a package                                     |
| v1.5.0  | Security hardening: two independent audits                              |
| v2.0.0  | Flagship interface: the redesign                                        |

#### v1.1.0: Relay Hardware, Terminal / CLI and Smartwatch Companions

##### Relay Hardware

**Goal:** Run the relay path against real nodes.

Airlink is the relay firmware (C, ESP-IDF, MIT), bitchat-compatible and running the relay support in [PROTOCOLS.md section 10](../spec/PROTOCOLS.md#10-relay-nodes). Its LoRa trunk carries text, not files or live voice, on a band set per region at provisioning, with no default.

- [x] Airlink on the mesh: Noise XX, courier mailbox, gossip sync, and the `0xB1` relay flag read off a real announce
- [x] The LoRa trunk carrying messages between two nodes with no phone bridging the gap
- [x] The same against bitchat, so one node serves Airhop and bitchat phones alike

**Milestone:** An Airlink node relays between an Airhop phone and a bitchat phone, and two nodes carry traffic over LoRa alone.

##### Terminal / CLI

**Goal:** A headless node for Linux and Raspberry Pi.

A terminal node relays, carries courier mail and bridges to Nostr where phones are not always present. It is its own identity, never a copy of a phone's.

- [x] Airhop's mesh running in Node.js
- [x] A daemon, with a terminal chat screen and commands
- [x] Public mesh, location channels, encrypted DMs, relaying and courier mail
- [x] Installs from npm and as a single file

**Milestone:** A Raspberry Pi running Airhop CLI relays BLE packets between two mobile nodes.

##### Smartwatch Companions

**Goal:** Companion apps for Apple Watch and Wear OS.

Neither watchOS nor Wear OS lets an app run the background Bluetooth a mesh node needs, so both are interfaces to the phone app rather than nodes. The watch holds no keys and no history. Notifications, rings included, already reach it by mirroring, so reading and replying need nothing new. What it shows follows the notification preview setting, and message text never sits on an always-on face. Each ships inside the phone app's store listing.

- [ ] Apple Watch app over WatchConnectivity: panic trigger and an unread-count complication
- [ ] Wear OS app over the Wearable Data Layer: panic trigger and an unread-count tile
- [ ] Panic trigger guarded against accidental taps, acting only while the two are connected

**Milestone:** A user replies to a message and triggers a panic wipe from their wrist on both Apple Watch and Wear OS.

#### v1.2.0: Upgrades and Desktop

##### Upgrades

**Goal:** Current toolchains for the app and Airlink.

- [ ] Expo SDK 60 and its compatible dependencies, as listed in [ARCHITECTURE.md](../spec/ARCHITECTURE.md#toolchain-versions)
- [ ] Cashu TS v5, with every deprecated v4 call replaced
- [ ] Airlink on the latest ESP-IDF, with support for more boards

**Milestone:** The app ships on Expo SDK 60 and Cashu TS v5, and Airlink builds on the latest ESP-IDF.

##### Desktop

**Goal:** Airhop on macOS and Windows.

The iOS app already runs on Apple silicon Macs with CoreBluetooth unchanged, so the Mac starts from the same binary. `react-native-macos` trails React Native, so a native target waits until that path falls short. Wi-Fi Aware is mobile only, so Bluetooth and LAN carry both desktops. A desktop is its own identity, since two devices answering for one identity break each other's sessions.

- [ ] The iOS app on Apple silicon Macs, as an iPad app or through Mac Catalyst
- [ ] Bluetooth, LAN and Tor tested on the Mac, with the sandbox entitlements it needs
- [ ] Mac App Store submission
- [ ] `react-native-windows` target, with a WinRT BLE module and a Windows Tor build
- [ ] Bluetooth, LAN and Tor tested on Windows
- [ ] Microsoft Store submission

**Milestone:** A Mac and a Windows PC join the BLE mesh alongside iOS and Android peers.

#### v1.3.0: Post-Quantum Key Agreement

**Goal:** Keep recorded direct messages safe from a future quantum computer.

Every DM key comes from X25519, which a large enough quantum computer would break. The exposure is traffic recorded now and opened later: a live DM sniffed over Bluetooth, and, kept far longer, a courier drop or an internet DM sitting on a relay. Signal answered this with [PQXDH](https://signal.org/docs/specifications/pqxdh/), which pairs X25519 with the post-quantum [ML-KEM](https://csrc.nist.gov/pubs/fips/203/final), so an attacker has to break both. Airhop follows it between Airhop phones, announced by a capability bit in the authenticated peer state, so a session with a bitchat phone is unchanged:

- **Live DMs.** An ML-KEM-768 exchange inside the established Noise session, its secret mixed into the Double Ratchet seed. Running it after the handshake rather than in it keeps the Noise XX bytes bitchat speaks exactly as they are. It costs about 2.2 KiB, five BLE fragments, once per session.
- **Mail.** An ML-KEM prekey beside each X25519 one, as PQXDH does, so a courier envelope or an internet DM sealed to it holds too. Internet DM prekeys already travel inside the Noise session. Courier bundles are bitchat's format and flood in the clear, so they need an Airhop-only form. Each ML-KEM key is 1,184 bytes, and each envelope grows by 1,088.

**Out of scope:** signatures and Signal's Triple Ratchet. Signatures stay as they are, since a forged Ed25519 signature needs a quantum computer at the moment of forging, and recorded traffic gives it nothing. The Triple Ratchet ([SPQR](https://signal.org/blog/spqr/)) keeps adding ML-KEM secrets as a conversation runs, at a cost in bytes on every message.

- [ ] ML-KEM-768 through [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum), added to the crypto allow-list in [AGENTS.md](../../AGENTS.md)
- [ ] Live DMs, gated on the new capability bit
- [ ] Mail, with the bundle and envelope sizes measured against Bluetooth and the LoRa trunk
- [ ] FIPS 203 test vectors, and the exchange timed on the oldest supported phone

**Milestone:** Two Airhop phones finish a hybrid X25519 and ML-KEM-768 DM session over Bluetooth and exchange courier mail sealed under both, and a bitchat phone still talks to both.

#### v1.4.0: SDK

**Goal:** Publish the protocol core as a versioned package.

It lets developers build bitchat-compatible apps without reimplementing Noise XX, the GCS gossip filter, the Double Ratchet or the packet codec. Other languages implement the protocol against the spec and its vectors, since TypeScript does not compile to WebAssembly.

- [ ] The mesh engine moved into `src/core/`, with storage and the keychain behind interfaces the app implements
- [ ] `@airhop/core` on npm with semantic versioning, running in Node.js, Deno, Bun and browsers
- [ ] `AirhopBLEModule` as a distributable React Native library (`@airhop/ble`)
- [ ] A conformance suite built from [PROTOCOLS.md](../spec/PROTOCOLS.md) and its vectors, runnable against any implementation
- [ ] A stable public API, with internals marked private
- [ ] API reference and integration guide
- [ ] Example: a minimal bitchat-compatible node on `@airhop/core` in under 200 lines

**Milestone:** A third-party app built on `@airhop/core` joins the mesh.

#### v1.5.0: Security Hardening

**Goal:** Independent verification of every security guarantee.

Airhop cannot be recommended for high-risk use until someone outside the project has checked its cryptography. [OTF's Security Lab](https://www.opentech.fund/labs/security-lab/) funds audits of internet freedom tools and publishes the reports.

- [ ] Engage a third-party security firm (Cure53 or equivalent) for a full cryptographic audit covering `src/core/crypto/`, packet signing, key storage, the post-quantum exchange, the wallet, and the public API surface of `@airhop/core`
- [ ] Engage a second independent auditor for the BLE mesh layer, Nostr bridge, device transfer, Tor integration, and `@airhop/ble`
- [ ] Verify that every packet type that requires a signature is silently dropped without a valid one, with no observable side effects
- [ ] Every finding fixed, or accepted with the reason written down
- [ ] Both reports published in full

**Milestone:** Both audits complete with no open critical or high findings, and both reports public.

#### v2.0.0: Flagship Interface

**Goal:** Redesign the interface for modern and constrained devices, and keep how Airhop works public.

##### Interface

- [ ] Full UI/UX audit against established messaging conventions (Signal, WhatsApp, Telegram interaction patterns)
- [ ] Redesign on the existing design system: typography scale, spacing, color tokens, light and dark
- [ ] Screen reader support and dynamic text sizing across every screen
- [ ] Performance profiling on the oldest supported hardware (2 GiB RAM Android, iPhone 8), with animations that degrade gracefully

##### Transparency and Public Knowledge

- [ ] Public API changes listed in the changelog, never silent
- [ ] Security findings disclosed once the fix ships, with timeline and impact
- [ ] Write-ups and videos on how the mesh, Noise XX, the Double Ratchet and offline Cashu work

**Milestone:** The redesigned UI ships on iOS, Android, macOS and Windows.

## 3. Risk Register

### Risk 1: iOS Background BLE

- **Probability:** High. iOS suspends background apps aggressively.
- **Impact:** Once Airhop leaves the foreground, CoreBluetooth moves its service UUID into the advertisement's overflow area, so Android stops discovering the iPhone until the app is reopened. Links already open keep carrying traffic, and iPhone-to-iPhone discovery continues.
- **Mitigation:** State restoration relaunches the app on a BLE event, the LAN transport carries the mesh on a shared network, and the limitation is documented rather than hidden ([ARCHITECTURE.md section 4](../spec/ARCHITECTURE.md#background-execution)).

### Risk 2: Android BLE and Battery Managers

- **Probability:** Medium. OEM BLE stacks differ, and many OEM battery managers kill background apps.
- **Impact:** Dual-role GATT or the background mesh fails on some devices.
- **Mitigation:** The foreground service holds the process. The battery optimization flow flags the OEM skins known to kill background apps and deep-links to the right setting where one exists. Field reports from the Samsung testers drive the Wi-Fi Aware and BLE quirk handling. Device checks stay manual, since the simulation models the OS contract rather than the silicon.

### Risk 3: Crypto Cost on Old Phones

- **Probability:** Medium. X25519 is well under a millisecond on a current phone and can be ten times slower on a budget one from 2019.
- **Impact:** A burst of handshakes blocks the JS thread, which also runs the UI.
- **Mitigation:** Sessions are cached, so the X25519 cost is paid per handshake rather than per message, and inbound handshakes are rate limited (10 a minute per claimed peer, 30 first messages a minute in total). Crypto still runs on the JS thread. Moving it off is open, and is measured in the v2.0.0 low-end profiling.

### Risk 4: Drift From bitchat

- **Probability:** Medium. bitchat ships often.
- **Impact:** A changed constant or a new packet type breaks interop silently.
- **Mitigation:** bitchat is the reference. Vector tests pin every byte layout bitchat defines, a conformance test checks constants against a local bitchat checkout, and the multi-device simulation runs a bitchat actor in both directions. The `@upstream-sync` agent turns each bitchat release into an integration checklist.

### Risk 5: Self-Certified Cryptography

- **Probability:** Low to medium. Noise, the Double Ratchet and packet signing pass their tests and a full internal security review, but nobody outside the project has audited them.
- **Impact:** A subtle state-machine error could leak keys or break interop, and Airhop cannot yet be recommended for high-risk use.
- **Mitigation:** Reference vectors where bitchat or the specs publish them, adversarial scenarios in the simulation ([SECURITY-REVIEW.md](../dev/SECURITY-REVIEW.md#2-executive-summary)), and two independent audits in [v1.5.0](#v150-security-hardening).

## 4. Porting From bitchat

bitchat is public domain, so Airhop ports its logic freely. Which bitchat file each Airhop module follows is kept with the `@upstream-sync` agent, which uses that map to check each bitchat release. Everything bitchat has no equivalent for, from dual-role GATT in React Native to Noise XX and the GCS filter in TypeScript, was written for Airhop.
