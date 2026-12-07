# Airhop: Roadmap

What Airhop adds to bitchat, what each version sets out to do, and the risks the plan carries. Read it before proposing a feature. Why Airhop exists is in [VISION.md](VISION.md), how it is built in [ARCHITECTURE.md](../spec/ARCHITECTURE.md), where the build stands in [PROGRESS.md](../dev/PROGRESS.md), and what each release shipped in [CHANGELOG.md](../dev/CHANGELOG.md).

## 1. Where Airhop Fits: Gap Analysis vs bitchat

### Gap 1: Unified Codebase

**bitchat:** bitchat-ios and bitchat-android are separate native codebases that drift. A feature can ship on one platform and never reach the other, and a constant changed on one side alone breaks interop with no error on either.

**Airhop:** One TypeScript protocol stack. A protocol bug surfaces on both platforms at once, and a fix lands on both at once.

### Gap 2: Transports Beyond Bluetooth

**bitchat:** Bluetooth only in practice, around 18 KiB/s, with no way to use an ordinary Wi-Fi network.

**Airhop:** Two transports beside Bluetooth, picked per link, with Bluetooth as the fallback that always works. Wi-Fi Aware ships enabled on both platforms as the fast path between two Androids or two iPhones; Apple requires a paired data path Android cannot complete, so it never crosses platforms. LAN closes that gap with mDNS discovery and plain TCP links, carrying the same packets the radio carries. It stays off until the user turns it on, since announcing yourself on a network is visible to everyone on it.

### Gap 3: Per-Message Forward Secrecy

**bitchat:** A live DM runs on one Noise XX session, so a leaked session key exposes the whole session. bitchat-ios seals courier mail to a one-time prekey when it holds one and to the recipient's long-term key otherwise, where a leak of that key exposes every piece of mail still waiting.

**Airhop:** Signal's Double Ratchet inside the Noise session for Airhop-to-Airhop DMs, so every message has its own key. One-time prekeys for courier mail on both platforms, in bitchat-ios's format: bundles travel signed over the mesh and never touch Nostr, and an envelope seals to a one-time prekey, so waiting mail survives the long-term key leaking later. Internet DMs between Airhop phones seal to keys each phone hands the other privately.

### Gap 4: Reaching the Network Where Tor Is Blocked

**bitchat:** Routes internet traffic through Tor, with no bridges and no pluggable transports. The first hop is a publicly listed relay, so a network that blocks Tor blocks bitchat's internet half outright, and deep packet inspection sees Tor in use.

**Airhop:** The same embedded Arti, plus obfs4, Snowflake and WebTunnel compiled into the app. A bridge is an unlisted entry point and the transport in front of it disguises the connection, so Tor keeps working where it is blocked and stops being visible where it is watched. Bridges are off by default, since they cost speed and only earn it on such a network. Built-in bridge lines are synced from the Tor Project rather than frozen at release.

### Gap 5: Cashu Wallet

**bitchat:** A Cashu token decoder. It recognizes a token in a message and shows what it is worth. There is no balance, no mint, no way to spend it.

**Airhop:** A full wallet in its own tab: encrypted proof storage, per-mint accounts, Lightning in and out, Nutzaps, and a BIP-39 recovery phrase. Tokens are plain strings, so value moves device to device over Bluetooth with no server in the middle, and a bitchat peer still sees an ordinary token.

### Gap 6: Non-Technical UX

**bitchat:** The protocol work is excellent. The app around it is hard to use.

**Airhop:** This is priority one. It follows the conventions Apple's Human Interface Guidelines and Material Design agree on, so it behaves the way people expect a messaging app to, in their own language.

## 2. Version Targets

### Shipped

What exists, grouped by the milestone that opened each area, is in [PROGRESS.md](../dev/PROGRESS.md#what-exists).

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

| Version | Goal                                                                                           |
| ------- | ---------------------------------------------------------------------------------------------- |
| v1.1.0  | Smartwatch companions, relay hardware and a terminal / CLI node                                |
| v1.2.0  | Upgrades, web and desktop: Expo SDK 59, Cashu TS v5, Airlink, a browser client, macOS, Windows |
| v1.3.0  | Post-quantum DMs: a PQXDH-style handshake                                                      |
| v1.4.0  | SDK: the protocol core as a package                                                            |
| v1.5.0  | Security hardening: two independent audits                                                     |
| v2.0.0  | Flagship interface: the redesign                                                               |

#### v1.1.0: Smartwatch Companions, Relay Hardware and Terminal / CLI

##### Smartwatch Companions

**Goal:** Companion apps for Apple Watch and Wear OS.

Neither watchOS nor Wear OS lets an app run the background Bluetooth a mesh node needs, so both are interfaces to the phone app rather than nodes. The watch holds no keys and no history: the phone pushes a little state to it and runs what it asks. Both watches already mirror the phone's notifications, rings included, so reading and replying start on the phone. What the watch shows follows the notification preview setting, and message text never sits on an always-on face. Each ships inside the phone app's store listing: embedded in the iPhone app, and as a Wear OS bundle in the same Play listing.

- [ ] Apple Watch app over WatchConnectivity: panic trigger and an unread-count complication
- [ ] Wear OS app over the Wearable Data Layer: panic trigger and an unread-count tile
- [ ] Panic trigger guarded against accidental taps, acting only while the two are connected

**Milestone:** A user replies to a message and triggers a panic wipe from their wrist on both Apple Watch and Wear OS.

##### Relay Hardware

**Goal:** Run the relay path against real nodes.

Relay support is specified in [PROTOCOLS.md section 10](../spec/PROTOCOLS.md#10-relay-nodes) and runs on Airlink nodes. The firmware is Airlink (C, ESP-IDF, MIT), in its own repository, since it shares nothing with this one but the protocol. It stays bitchat-compatible. Its LoRa trunk carries text, not files or live voice, on a band set per region at provisioning, with no default.

- [x] Airlink on the mesh: Noise XX, courier mailbox, gossip sync, and the `0xB1` relay flag read off a real announce
- [x] The LoRa trunk carrying messages between two nodes with no phone bridging the gap
- [x] The same runs against bitchat, so one deployed node serves both clients

**Milestone:** An Airlink node relays between an Airhop phone and a bitchat phone, and two nodes carry traffic over LoRa alone.

##### Terminal / CLI

**Goal:** A headless Node.js node for Linux, Raspberry Pi, or any server.

A terminal node relays, carries courier mail and bridges to Nostr where phones are not always present. It is its own identity, never a copy of a phone's, and lives in this repository so the app and the CLI run one engine. The protocol pieces in `src/core/` are close to running in Node.js, but the mesh service that drives them is bound to the app's stores, so the engine moves into `src/core/` first. The web client and the SDK build on that move.

- [ ] The mesh engine moved into `src/core/`, with storage and the keychain behind interfaces the app implements
- [ ] Linux BLE through the maintained `noble` (central) and `bleno` (peripheral) forks, which need raw HCI access
- [ ] CLI interface: join channel, send message, peer list, relay stats
- [ ] Daemonize support for always-on relay nodes
- [ ] Docker image, on host networking for Bluetooth

**Milestone:** A Raspberry Pi running Airhop CLI relays BLE packets between two mobile nodes.

#### v1.2.0: Upgrades, Web and Desktop

##### Upgrades

**Goal:** Move to Expo SDK 59 and Cashu TS v5, and Airlink to the latest ESP-IDF on more boards.

No protocol change. Cashu TS v5 removes what v4 deprecated, so the wallet moves to the replacements in the same step.

- [ ] Expo SDK 59 and its compatible dependencies, as listed in [ARCHITECTURE.md](../spec/ARCHITECTURE.md#toolchain-versions)
- [ ] Cashu TS v5, with every deprecated v4 call replaced
- [ ] Airlink on the latest ESP-IDF, with support for more boards

**Milestone:** The app ships on Expo SDK 59 and Cashu TS v5, a wallet restored from twelve words still holds its balance, and Airlink builds on the latest ESP-IDF.

##### Web

**Goal:** A Nostr-only web client that shares the TypeScript protocol core.

A browser tab cannot advertise as a Bluetooth peripheral, so it cannot join the mesh and reaches people over Nostr only. It is its own identity rather than a mirror of a phone, since two devices answering for one identity break each other's sessions, and it holds no wallet. The browser weakens three guarantees, and the client says so: keys sit in browser storage rather than a keychain, relays see the IP because a page cannot embed Tor, and whoever serves the page serves the code.

- [ ] `react-native-web` build target, with Bluetooth, Wi-Fi, LAN, Tor and voice gated behind platform checks
- [ ] Nostr client, gift-wrap DMs and location channels working in the browser
- [ ] A wipe that clears the keys and all history
- [ ] Progressive Web App manifest for offline caching, served as a static bundle from a tagged release
- [ ] The storage, Tor and serving differences stated before first use

**Milestone:** A browser tab exchanges encrypted DMs with an Airhop mobile node over Nostr.

##### Desktop

**Goal:** Airhop on the desktop, macOS first.

The iOS app already runs on Apple silicon Macs, as an iPad app or through Mac Catalyst, with CoreBluetooth unchanged, so the Mac starts from the same binary. `react-native-macos` trails React Native and Expo covers macOS only in part, so a native target waits until that path falls short. Wi-Fi Aware is iPhone and iPad only, so Bluetooth and LAN carry the Mac. A desktop is its own identity, as a browser is. Windows follows once the Mac is stable, since WinRT needs a BLE module of its own.

- [ ] The iOS app on Apple silicon Macs, as an iPad app or through Mac Catalyst
- [ ] Bluetooth, LAN and Tor tested on the Mac, with the sandbox entitlements it needs
- [ ] Mac App Store submission
- [ ] `react-native-windows` target scoped, with a WinRT BLE module and a Windows Tor build
- [ ] Microsoft Store submission

**Milestone:** A Mac joins the BLE mesh alongside iOS and Android peers, and the Windows target is scoped.

#### v1.3.0: Post-Quantum Key Agreement

**Goal:** Keep recorded direct messages safe from a future quantum computer.

Every DM key comes from X25519, which a large enough quantum computer would break. The exposure is traffic recorded now and opened later: a live DM sniffed over Bluetooth, and, kept far longer, a courier drop or an internet DM sitting on a relay. Signal answered this with [PQXDH](https://signal.org/docs/specifications/pqxdh/), which pairs X25519 with the post-quantum [ML-KEM](https://csrc.nist.gov/pubs/fips/203/final), so an attacker has to break both. Airhop follows it between Airhop phones, announced by a capability bit in the authenticated peer state, so a session with a bitchat phone is unchanged:

- **Live DMs.** An ML-KEM-768 exchange inside the established Noise session, its secret mixed into the Double Ratchet seed. Running it after the handshake rather than in it keeps the Noise XX bytes bitchat speaks exactly as they are. It costs about 2.2 KiB, five BLE fragments, once per session.
- **Mail.** An ML-KEM prekey beside each X25519 one, as PQXDH does, so a courier envelope or an internet DM sealed to it holds too. Internet DM prekeys already travel inside the Noise session; courier bundles are bitchat-ios's format and flood in the clear, so they need an Airhop-only form. Each ML-KEM key is 1,184 bytes, and each envelope grows by 1,088.

Out of scope: signatures, since a forged Ed25519 signature needs a quantum computer at the moment of forging and recorded traffic gives it nothing, and Signal's Triple Ratchet ([SPQR](https://signal.org/blog/spqr/)), which keeps adding ML-KEM secrets as a conversation runs at a cost in bytes on every message.

- [ ] ML-KEM-768 through [`@noble/post-quantum`](https://github.com/paulmillr/noble-post-quantum), added to the crypto allow-list in [AGENTS.md](../../AGENTS.md) and covered by the v1.5.0 audit
- [ ] Live DMs: the exchange inside the Noise session, gated on the new capability bit, its secret mixed into the ratchet seed
- [ ] Mail: ML-KEM prekeys for internet DMs and courier envelopes, with the bundle and envelope sizes measured against Bluetooth and the LoRa trunk
- [ ] FIPS 203 test vectors, and the exchange timed on the oldest supported phone
- [ ] [PROTOCOLS.md](../spec/PROTOCOLS.md) and [SECURITY-REVIEW.md](../dev/SECURITY-REVIEW.md) updated

**Milestone:** Two Airhop phones finish a hybrid X25519 and ML-KEM-768 DM session over Bluetooth and exchange courier mail sealed under both, and a bitchat phone still talks to both.

#### v1.4.0: SDK

**Goal:** Publish the protocol core as a versioned package.

Since v1.1.0 the engine lives in `src/core/`, so it can ship on its own, and shipping it before v1.5.0 puts its public API inside the audit. It lets developers build bitchat-compatible apps without reimplementing Noise XX, the GCS gossip filter, Double Ratchet, or the packet codec. Other languages implement the protocol natively against the spec and its vectors rather than wrapping this one, since TypeScript does not compile to WebAssembly.

##### SDK Packages

- [ ] `@airhop/core` on npm with semantic versioning, running in Node.js, Deno, Bun and browsers
- [ ] `AirhopBLEModule` as a distributable React Native library (`@airhop/ble`)
- [ ] A conformance suite built from [PROTOCOLS.md](../spec/PROTOCOLS.md) and its vectors, runnable against any implementation
- [ ] Stabilize the public API surface; mark internal utilities as private
- [ ] Developer documentation: API reference and integration guide
- [ ] Example: a minimal bitchat-compatible node on `@airhop/core` in under 200 lines

##### Custom Application Profiles

- [ ] Build-time configuration for enabling and disabling feature modules (`payments`, `voice`, `video`, `nostr`)
- [ ] Document the customization surface and the constraints that cannot change (crypto stack, packet signing, wire protocol)
- [ ] Reference build: emergency communications, no payments
- [ ] Reference build: high anonymity, internet off by default, Tor with bridges when it is on

**Milestone:** `@airhop/core` published on npm, and a third-party app built on it joins the mesh. Two reference custom builds ship.

#### v1.5.0: Security Hardening

**Goal:** Independent verification of every security guarantee before the v2.0.0 flagship release.

This phase exists because cryptographic correctness cannot be self-certified. The Noise XX state machine, the Double Ratchet's steps, key storage boundaries, and packet signing paths all require external eyes before Airhop can be recommended for high-risk use. The v1.4.0 SDK packages are included in the audit scope, because a public API that ships without independent review is a liability for every downstream developer building on it. [OTF's Security Lab](https://www.opentech.fund/labs/security-lab/) funds audits of internet freedom tools and publishes the reports.

- [ ] Engage a third-party security firm (Cure53 or equivalent) for a full cryptographic audit covering `src/core/crypto/`, packet signing, key storage, the post-quantum exchange, the wallet, and the public API surface of `@airhop/core`
- [ ] Engage a second independent auditor for the BLE mesh layer, Nostr bridge, device transfer, Tor integration, and `@airhop/ble`
- [ ] Verify that every packet type that requires a signature is silently dropped without a valid one, with no observable side effects
- [ ] Remediate all findings from both audits
- [ ] Publish both reports in full, unredacted

**Milestone:** Both audits complete with no open critical or high findings. All recommendations addressed or formally accepted with documented rationale.

#### v2.0.0: Flagship Interface

**Goal:** A production-grade chat interface once the SDK and the audits are complete, plus a standing transparency commitment.

Private communication should be understandable, not merely trusted. v2.0.0 redesigns the interface for both modern and constrained devices, and makes the documentation and audit trail a permanent obligation rather than a release artifact.

##### Flagship Chat Interface

- [ ] Full UI/UX audit against established messaging conventions (Signal, WhatsApp, Telegram interaction patterns)
- [ ] Redesign on the existing design system: typography scale, spacing, color tokens, light and dark
- [ ] Accessibility audit: WCAG 2.2 AA, screen reader support, dynamic text sizing
- [ ] Performance profiling on the oldest supported hardware (2 GiB RAM Android, iPhone 8)
- [ ] Animations that degrade gracefully on old hardware

##### Transparency and Public Knowledge

- [ ] Public API fully documented, with no silent changes between releases
- [ ] CVEs and security findings disclosed as soon as a fix is available, with timeline and impact
- [ ] Blog series on building private decentralized applications: Noise, offline-first architecture, BLE mesh design, Cashu, Nostr identity
- [ ] YouTube deep dives: how the BLE mesh works, how Noise XX is implemented, how Double Ratchet gives forward secrecy, how Cashu tokens move offline

**Milestone:** The redesigned UI ships across iOS, Android, macOS, and web, WCAG 2.2 AA verified, with audit reports and documentation public.

## 3. Risk Register

### Risk 1: iOS Background BLE

- **Probability:** High. iOS suspends background apps aggressively.
- **Impact:** Once Airhop leaves the foreground, CoreBluetooth moves its service UUID into the advertisement's overflow area, so Android stops discovering the iPhone until the app is reopened. Links already open keep carrying traffic, and iPhone-to-iPhone discovery continues.
- **Mitigation:** State restoration relaunches the app on a BLE event, the LAN transport carries the mesh on a shared network, and the limitation is documented rather than hidden ([ARCHITECTURE.md section 4](../spec/ARCHITECTURE.md#background-execution)).

### Risk 2: Android BLE and Battery Managers

- **Probability:** Medium. OEM BLE stacks differ, and many OEM battery managers kill background apps.
- **Impact:** Dual-role GATT or the background mesh fails on some devices.
- **Mitigation:** The foreground service holds the process; the battery optimization flow flags the OEM skins known to kill background apps and deep-links to the right setting where one exists. Field reports from the Samsung testers drive the Wi-Fi Aware and BLE quirk handling. Device checks stay manual, since the simulation models the OS contract rather than the silicon.

### Risk 3: Crypto Cost on Old Phones

- **Probability:** Medium. X25519 is well under a millisecond on a current phone and can be ten times slower on a budget one from 2019.
- **Impact:** A burst of handshakes blocks the JS thread, which also runs the UI.
- **Mitigation:** Sessions are cached, so the X25519 cost is paid per handshake rather than per message, and inbound handshakes are rate limited (10 a minute per claimed peer, 30 first messages a minute in total). Crypto still runs on the JS thread; moving it off is open, and is measured in the v2.0.0 low-end profiling.

### Risk 4: Drift From bitchat

- **Probability:** Medium. bitchat ships often, and bitchat-ios and bitchat-android disagree with each other.
- **Impact:** A changed constant or a new packet type breaks interop silently.
- **Mitigation:** bitchat-ios is the reference. Vector tests pin every byte layout bitchat defines, a conformance test checks constants against a local bitchat checkout, and the multi-device simulation runs a bitchat actor in both directions. The `@upstream-sync` agent turns each bitchat release into an integration checklist.

### Risk 5: Self-Certified Cryptography

- **Probability:** Low to medium. Noise, the Double Ratchet and packet signing pass their tests and a full internal security review, but nobody outside the project has audited them.
- **Impact:** A subtle state-machine error could leak keys or break interop, and Airhop cannot yet be recommended for high-risk use.
- **Mitigation:** Reference vectors where bitchat or the specs publish them, adversarial scenarios in the simulation ([SECURITY-REVIEW.md](../dev/SECURITY-REVIEW.md#2-executive-summary)), and two independent audits in [v1.5.0](#v150-security-hardening).

## 4. Porting From bitchat

bitchat is public domain, so Airhop ports its logic freely. Which bitchat-ios and bitchat-android file each Airhop module follows is kept with the `@upstream-sync` agent, which uses that map to check each bitchat release. Everything bitchat has no equivalent for, from dual-role GATT in React Native to Noise XX and the GCS filter in TypeScript, was written for Airhop.
