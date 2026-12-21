# Airhop: Build Progress

Where the build stands: what exists, how it is verified, and which gaps are accepted. Read it before starting work. It is updated when a milestone completes, a blocker appears or a decision is made. What comes next, and when, is in [ROADMAP.md](../design/ROADMAP.md), and what each release contained is in [CHANGELOG.md](CHANGELOG.md).

## Current Version: v1.0.0

**Verified by tests:**

- The packet codec (v1 and v2 headers, padding, compression)
- Fragment format and reassembly
- Gossip filters (including type-aware board rounds)
- Bulletin-board wire and store quotas
- The gateway carrier codec
- Mesh ping and pong
- LAN endpoints
- Noise XX
- The Double Ratchet
- One-time prekey bundles
- Courier envelopes (static and prekey-sealed)
- Private-group wire and epoch keys
- Contact-card binding
- Outbox delivery
- The disappearing timer
- Geohash derivation and relay determinism
- The geohash DM round trip
- Nostr gift wrap and the bitchat envelope
- Internet DM prekeys and their seal
- Relay sign-in
- Ecash proof selection

Wire decoders are fuzzed, and where bitchat publishes or implies a byte layout a vector test pins it: packet frames, payloads, courier seals ([`courier-seal-vectors.json`](../spec/courier-seal-vectors.json)), private media IDs and Nostr DMs.

**Verified by the multi-device simulation** (`src/__tests__/simulation/`):

- Multi-hop delivery across a chain of phones that cannot hear each other
- A 25-phone room converging on one channel
- A live mixed Airhop and bitchat mesh in both directions
- Parallel attachment transfers
- Live push-to-talk sharing a radio with a file transfer
- Offline ecash transfer and double-spend refusal against a real BDHKE mint
- Recovery from a swap whose answer never came back
- Replay and Sybil floods
- Panic wipe
- Crash recovery
- A seeded soak of hundreds of random events across eight phones

Each simulated phone is a fully isolated copy of the app driven through a modeled OS and radio. A conformance suite runs a bitchat actor beside Airhop phones, with messages crossing in both directions.

**Still cannot be verified without hardware:** real BLE discovery timing, MTU negotiation, CoreBluetooth on real silicon, OEM battery managers, real Tor circuits, and the watch links (WatchConnectivity and the Wear OS Data Layer). The simulation models the OS contract; it cannot prove the hardware honors it.

**Built with:** Claude in Claude Code, working against bitchat's source as the protocol source of truth. The multi-device simulation, the adversarial scenarios, and the [security review](SECURITY-REVIEW.md) were produced the same way. Every claim here is meant to be checkable against the code rather than taken on trust.

**Known gaps, accepted:**

- More than 1,000 lost Double Ratchet messages in one chain (`MAX_SKIP`) leave a pair out of step until a restart, a `LEAVE` or the daily rekey, which seeds a fresh ratchet. A ratchet message arrives inside its authenticated session, so healing on the error at once would be safe. It is left to the rekey, since that many losses in a row is rare.
- The app-switcher snapshot cover needs Android API 33, leaving API 31 and 32 exposed ([ARCHITECTURE.md](../spec/ARCHITECTURE.md#countermeasures)).
- A screenshot in a private chat is not announced on Android 13 alone, where detecting one needs a media read permission Airhop does not hold ([ARCHITECTURE.md](../spec/ARCHITECTURE.md#countermeasures)).
- Posting in a location channel links the cell to this identity: a post carries the display name, and an in-place post also goes over Bluetooth under the mesh key ([ARCHITECTURE.md](../spec/ARCHITECTURE.md#key-pair)).
- On Android, a relay WebSocket frame has no inbound size bound, so a hostile relay could send one huge frame ([SECURITY-REVIEW.md](SECURITY-REVIEW.md#5-limitations-and-accepted-risks)).
- A public `#bluetooth` message retried after an app kill can show twice to a neighbor who had the first copy, since those packets carry no message ID.
- On Android the globe picker draws with Vulkan 1.1, which every 64-bit phone launched on Android 10 or later has. A phone without it (older, 32-bit or Android Go) still installs Airhop, since the manifest drops Skia's Vulkan requirement, but is not offered the globe and picks a location channel by typing its geohash. Every supported iPhone has Metal.

## What Exists

What exists, grouped by the milestone that opened each area; later work in an area is filed under it. The plan each one answered is in [ROADMAP.md](../design/ROADMAP.md#2-version-targets).

### v0.5.0: Foundation

- [x] Expo bare workflow, TypeScript strict, Jest over `src/core/`, folder layout per [ARCHITECTURE.md section 13](../spec/ARCHITECTURE.md#13-codebase-layout)
- [x] `AirhopBLEModule`: dual-role GATT on both platforms (`CBPeripheralManager` + `CBCentralManager`, `BluetoothGattServer` + `BluetoothLeScanner`)
- [x] Android foreground service (`connectedDevice` type), started with the mesh, so the process, BLE and the Nostr socket survive backgrounding
- [x] Packet codec: binary encode and decode, matching [PROTOCOLS.md](../spec/PROTOCOLS.md#2-packet-frame-layout) byte for byte
- [x] Flood router and deduplicator: TTL flood with 10 to 220 ms jitter by degree, LRU 1,000-entry seen-set
- [x] Link registry: open links per radio, peer bindings, writes
- [x] Announces: signed presence broadcasts
- [x] Identity: key generation, keychain storage, peer ID derivation
- [x] Local notifications (`expo-notifications`, no push server): per-conversation heads-up, tap to open, Reply and Mark as read on DM, group and private channel cards when previews are shown and the app lock is off, badge synced to unread

### v0.6.0: Core Messaging

- [x] Noise XX: the full pattern over `@noble`, transport encrypt and decrypt, replay window
- [x] Noise X: one-way seals for courier mail and internet DMs
- [x] Fragmentation: split and reassemble (464 data bytes per 512-byte frame, cut smaller for a narrower link), dropped after 30 s idle or 5 min in all, 128 concurrent assemblies
- [x] Gossip sync: GCS filter reconciliation (Golomb-Rice, TLV wire format)
- [x] Courier store: sealed envelopes, trust tiers, spray-and-wait, daily recipient tags
- [x] Message router: broadcast, unicast, courier fallback
- [x] Packet frame vectors: peer ID derivation, byte offsets, signature relay compatibility, ANNOUNCE TLV, fragment constants, BLE UUIDs
- [x] Basic UI: channel list, message thread, peer list

### v0.7.0: Internet Bridge and Voice

- [x] Nostr client: SimplePool, auto-reconnect, proxy config, and relay sign-in (NIP-42) with each operation's own key, one key per connection
- [x] Forward-secret internet DMs between Airhop phones: sealed to a one-time or weekly last-resort key handed over privately; bitchat peers keep bitchat's gift wrap
- [x] NIP-17/59 gift-wrap DMs, HKDF key derivation
- [x] Plain NIP-17 DMs from other Nostr apps shown as text and answered in the form those apps read
- [x] Geo-relays: Haversine nearest relays from the bundled CSV; the channel info sheet lists the relays carrying a cell and marks the ones the user added
- [x] Geohash presence: kind 20001 heartbeats every 40 to 80 s, never finer than precision 5
- [x] Nostr courier drops (kind 1401, NIP-40 expiry)
- [x] Arti embedded on both platforms from one Rust crate behind `AirhopTorModule`: lifecycle, real bootstrap progress, dormancy, per-destination circuit isolation, and a SOCKS5 listener on 39050. Android installs the proxy into React Native's OkHttp client so `fetch` is covered too. iOS routes only WebSockets through Arti, so with Tor on it refuses Blossom media, and mint calls unless the clear-net setting allows them, rather than send them in the clear
- [x] Bridges and pluggable transports: obfs4, Snowflake and WebTunnel compiled in, reached over loopback because iOS forbids the child processes Arti would otherwise manage. Built-in bridge lines are synced from the Tor Project; off by default
- [x] Reproducible native builds: the Android container build pins Rust, the NDK and a Debian snapshot, and the Apple build produces the xcframework; both verify exported symbols, and Android also verifies 16 KiB page alignment and that no build-machine path survived ([native/README.md](../../native/README.md))
- [x] Tor routing: the single toggle and startup choke point. Every relay connection is dialed through the proxy, so Tor fails closed
- [x] Push-to-talk: AAC-LC 16 kHz mono with a 350 ms jitter buffer, and `AirhopVoiceModule` streaming mic and speaker off the JS thread. `VOICE_FRAME` (`0x29`) is relayed in the mesh, and DM bursts ride Noise payload `0x08`. Hold-to-talk UI with a live HUD, a floor-courtesy hint and autoplay gating
- [x] DM delivery tries Nostr gift wrap after the radios, before the courier

### v0.8.0: Identity and Forward Secrecy

- [x] Deniable DMs over the mesh: Noise transport goes unsigned, the Double Ratchet rides inside the session (`0x55`), and the time a message shows travels under it (`0x52`)
- [x] Signal Double Ratchet, per-message forward secrecy. The root key comes from the Noise XX **exporter secret**, so it cannot be rebuilt from long-lived keys or from the public handshake bytes
- [x] One-time prekey bundles flooded as `0x24`, never published to Nostr. **X3DH is not used**: the handshake already seeds the ratchet ([ARCHITECTURE.md section 5](../spec/ARCHITECTURE.md#5-encryption))
- [x] Contact cards: binary card over the `airhop:v1/<base64url>` QR scheme, signed by the card's own signing key, peer ID checked against the keys it carries; a card arriving by link is recorded unverified
- [x] Usernames: deterministic adjective-noun-suffix name from the peer ID, 128-entry word lists
- [x] Panic wipe: clears every keychain item, all MMKV partitions, the media cache, the notification tray and Arti's data directory, and reports whether the keys were destroyed. A marker records the intent first, so a wipe killed mid-run finishes on the next launch

### v0.9.0: Wi-Fi Transports

- [x] Wi-Fi Aware on both platforms: Apple's `WiFiAware` framework on iOS, `WifiAwareManager` on Android, on by default
- [x] `AirhopLANModule`: mDNS discovery plus TCP links (`NWListener` / `NWBrowser`, `NsdManager`), carrying the same packets the radio carries, and a direct dial at the address a session peer hands over (`0x56`) where the network filters mDNS
- [x] Disappearing messages per mesh chat, shared between Airhop phones. Each message keeps the timer it was sent with, counted from sending or from first being read. Either side can change the duration, which adds a row to both threads. The timer stays local with bitchat peers, and rooms and location chats follow the default on this phone
- [x] LAN link lifecycle, registered beside BLE and Wi-Fi Aware, off by default
- [x] LAN dial ring capping each phone at 8 links
- [x] Video and any other allowed file type shared as attachments, played inline. A video is trimmed to the part chosen on the caption sheet, at most a minute, and shrunk first in one native pass, to bitchat's 100 KiB clip budget wherever a bitchat phone may receive it and to the 1 MiB ceiling for another Airhop phone
- [x] Battery optimization flow: OEM deep links, standard Android fallback

### v0.9.5: Localization

- [x] Translation runtime with no library: `t` / `useT` / `tPlural`, named-placeholder interpolation
- [x] Completeness enforced by `tsc`: every locale is a `Record<TranslationKey, string>` derived from the English catalog, so a partial locale does not compile and there is no runtime fallback
- [x] Every user-facing string in the catalog, zero hardcoded, enforced in CI
- [x] A catalog for every shipped language, the same set the landing site serves
- [x] Locale store, in-app picker, and device language negotiation through `expo-localization`
- [x] CLDR plurals for every locale, checked against Node's ICU for every integer 0 to 2000
- [x] Right to left for Arabic, Persian and Urdu: `textAlignEnd`, mirrored chevrons and logical properties app-wide, with the radar exempt as a polar plot of physical space
- [x] Layout direction pinned at startup, and a direction change applied on the next launch rather than by restarting the process
- [x] Persisted rows carry a catalog key and translate on render, so history follows a language change
- [x] Formatting centralized: cached formatters, Latin numerals for machine data
- [x] Locale builder: makes a catalog from a translation map, refusing one with a missing key, a dropped placeholder, a wrong plural category, a localized protocol token or a stray script
- [x] Copy audit: hardcoded strings, unreferenced keys and frozen translations, read from the TypeScript AST so wrapped JSX text and template literals are in scope
- [x] CI guards: a hardcoded-string ceiling of zero, no translation frozen at module load or in a memo, no physical style properties
- [x] i18n tests: placeholder parity, plural categories, do-not-translate enforcement, terminal punctuation per script
- [x] Catalog ordered by screen (shell, onboarding, chats, mesh, wallet, contacts, settings), so one screen's copy is one contiguous block

### v0.9.6: Cashu Wallet

- [x] Cashu tokens: detection, decoding, NUT-12 DLEQ verification against cached keysets, fee-aware proof selection
- [x] NIP-61 kind 9321 / 10019 construction and parsing
- [x] BIP-39 recovery phrase, kept in the keychain
- [x] Wallet store: AES-256 encrypted proofs, per (mint, unit) accounts, reserved bucket, history, NUT-13 counters
- [x] One wallet service, the only module that talks to a mint
- [x] One payment ladder (radio, nutzap, token, manual) shared by all four entry points: DM attach, contact sheet, Mesh peer sheet and Wallet Zap
- [x] Send that reserves rather than deletes, so an undelivered token is reclaimable
- [x] Lightning deposit and withdrawal (NUT-04 / NUT-05) with a quoted routing reserve
- [x] Opt-in recovery phrase (NUT-13 / NUT-09), off by default, with any uncovered balance shown
- [x] Mint management: validated add, per-mint balances, consolidate over Lightning
- [x] Nutzap send and receive, with an honest fallback when the recipient publishes no NIP-61 info
- [x] Tap the balance to read it in sats or bitcoin (display only, no price feed)
- [x] QR display and scan for tokens, so a hand-off works without BLE and with Cashu wallets that are not Airhop

### v1.0.0: UI and Store Release

- [x] Onboarding: welcome, animated identity generation, username reveal
- [x] Visual design: design tokens for color, type and spacing, light and dark themes, Feather icons
- [x] Animations: keyframe spin and fade during identity generation, fade-up reveal on the username screen
- [x] Navigation shell: 4-tab state machine (Chats / Mesh / Wallet / You), sub-tab segment (Channels / Direct)
- [x] Accessibility audit
- [x] App Store and Play Store submission

### v1.1.0: Smartwatch Companions

- [x] Apple Watch app (watchOS 10+) over WatchConnectivity, with an unread-count complication
- [x] Wear OS app (Wear OS 4+) over the Data Layer, with an unread-count tile and complication
- [x] Panic from the wrist: off by default, confirmed on the watch, sent only while the phone is reachable, answered with whether the keys are gone
- [x] Both watch apps tested in CI, built and signed by the release flow, and shipped inside the phone app's store listings
