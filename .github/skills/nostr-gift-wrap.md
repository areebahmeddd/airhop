---
description: >
  Reference for Nostr DMs (NIP-17 gift wrap with bitchat's nip44-v2 cipher),
  the bitchat1: envelope inside them, courier drops (kind 1401) and relay
  subscriptions. Read this before touching src/core/nostr/. The layering has
  key and verification requirements that are not obvious from the NIPs alone,
  and the cipher sent to bitchat peers is deliberately not the published
  NIP-44, which is opened on receive and sent only to standard Nostr clients.
---

# Nostr Gift Wrap and Courier Relay

How a DM, a receipt or parked courier mail crosses the internet when no radio reaches the peer. Kinds and constants are in [PROTOCOLS.md section 8](../../docs/spec/PROTOCOLS.md#8-identity-and-nostr-constants). The cipher's divergence from NIP-44 is [section 7.1](../../docs/spec/PROTOCOLS.md#71-the-nostr-dm-construction-is-not-the-published-nip-44).

## Key Files

| Path                                                                                      | Holds                                                                                            |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `src/core/nostr/gift-wrap.ts`                                                             | `wrapDm`, `wrapPlainDm`, `unwrapDm`, `deriveNostrPrivKey`                                        |
| `src/core/nostr/bitchat-nip44.ts`                                                         | bitchat's `nip44-v2` encryption, even-Y key normalization                                        |
| `src/core/nostr/bitchat-envelope.ts`                                                      | The `bitchat1:` content: DM, receipt, contact card and prekey batch                              |
| `src/core/nostr/dm-prekeys.ts`, `dm-prekey-store.ts`                                      | Forward-secret DMs between Airhop phones: key batches and the local pool                         |
| `src/core/nostr/courier-relay.ts`                                                         | `publishCourierDrop`, `subscribeCourierDrops` (kind 1401)                                        |
| `src/core/nostr/nostr-client.ts`                                                          | `NostrClient`: pool, per-relay subscriptions, `isConnected`, `isDMConnected`                     |
| `src/core/nostr/processed-events.ts`                                                      | Wraps and courier mail already opened, kept across launches (own MMKV partition, wiped on panic) |
| `src/core/nostr/geohash-identity.ts`                                                      | Per-cell identity for location channels and their DMs                                            |
| `src/services/mesh-service.ts`                                                            | Inbox subscription, `publishNostrAck`, `sendReadReceipts`                                        |
| `src/services/tor-routing.ts`                                                             | Whether relay sockets may open at all                                                            |
| [`bitchat/Nostr/`](https://github.com/permissionlesstech/bitchat/tree/main/bitchat/Nostr) | Reference: `NostrProtocol.swift`, `NostrEmbeddedBitChat.swift`                                   |

## Keys

| Key          | Curve     | Used for                                      |
| ------------ | --------- | --------------------------------------------- |
| Noise static | X25519    | Mesh sessions (Noise XX), peer ID             |
| Signing key  | Ed25519   | Packet, board, prekey and group-state signing |
| Nostr key    | secp256k1 | Nostr events; derived, never stored           |

The Ed25519 key is **not** the Nostr key. Nostr signs with BIP-340 Schnorr on secp256k1. `deriveNostrPrivKey(signingPrivKey)` is `HKDF-SHA256(ikm = signing key, info = "airhop-nostr-key-v1", 32)`. Location channels derive a further identity per geohash from the same key (`geohash-identity.ts`), so presence in one cell cannot be linked to another. A DM from a location channel is wrapped from that per-cell key.

## Gift Wrap (NIP-17 Shape, bitchat Cipher)

```text
content (a bitchat1: envelope)
  -> Rumor     kind 14, unsigned, pubkey = sender, tags []
  -> Seal      kind 13, signed by the sender, rumor encrypted to the recipient
  -> Gift wrap kind 1059, signed by a fresh throwaway key, tags [["p", recipient]]
```

- **Cipher.** Both layers use `bitchatNip44Encrypt`: XChaCha20-Poly1305, key `HKDF(compressed ECDH point, salt empty, info "nip44-v2")`, no padding, framed `"v2:" + base64url(nonce24 || ciphertext || tag)`. It is not NIP-44 and must stay byte-identical to bitchat's, since the event signature covers the ciphertext. Reaching for `nip44` in nostr-tools to send moves a bitchat peer onto NIP-44 for every later reply, silently at both ends.
- **Receiving the published NIP-44 v2.** bitchat also speaks it, to standard Nostr clients, and learns each npub's mode from what it receives, so Airhop opens it (nostr-tools) and sends it only to a standard client (below). Every layer whose content starts `"v2:"` is bitchat's cipher and anything else is NIP-44, and the seal must match its gift wrap. The NIP-44 path takes bitchat's checks for that mode: every outer `p` tag names us, the seal has no tags, and the rumor is unsigned, its `id` is its real one, and its `p` tags, if any, name us.
- **Plain NIP-17.** A rumor without the `bitchat1:` envelope, from another Nostr app, shows as text under the sender's npub, keyed by the rumor ID, with no receipts. It is dropped when empty, over 16 KiB, prefixed `verify:`, or our own self-copy. A Nostr-only sender of one goes into `plainSenders` (`nostr-keys-store.ts`), and a `bitchat1:` DM from them takes them out. Replies to a sender in it go through `wrapPlainDm`: published NIP-44 in both layers, the rumor `[["p", recipient]]` with its `id` and the text bare, seal and wrap backdated up to 2 days by `secureRandom` (nostr-tools' NIP-59 helpers blur with `Math.random`). No timer, no receipt expected: a relay accepting it resolves the outbox entry, and the rumor keeps the message's `createdAtMs`, so a retry has the same `id`. The thread offers no reactions there, since that app would show the raw token.
- **Keys.** Private keys are normalized to even Y before ECDH, and decrypt tries both parities of the sender's x-only key.
- **Timestamps.** Seal and wrap `created_at` are randomized ±15 minutes (bitchat's window, not NIP-59's 2 days). The rumor keeps the real send time.
- **The throwaway key** is new for every wrap, so relays see neither sender nor linkage between wraps.

### Receive (`unwrapDm`)

1. Decrypt the wrap with our key and the wrap's `pubkey`.
2. `verifyEvent(seal)`, and require kind 13. **Security-critical:** without it anyone who knows our pubkey can forge DMs.
3. Decrypt the seal with our key and the seal's `pubkey`.
4. `validateEvent(rumor)`, require kind 14, and require `seal.pubkey === rumor.pubkey`. The rumor is unsigned, so this is the only shape check it gets. A missing or non-numeric `created_at` would otherwise slip past every comparison.
5. Require the rumor's `created_at` within the subscription's lookback (plus 15 minutes) and at most 15 minutes ahead, so nobody chooses where their message lands in a thread.

No recipient tag is checked on the rumor: the seal is encrypted to our key, so a rumor meant for anyone else cannot open. The inbox subscribes to kind 1059 `#p` our key with a 7-day lookback (the sender's outbox lifetime), and skips a wrap ID already opened (`ProcessedEvents`, persisted for the lookback plus an hour), so a relay replaying the window after a reconnect or a relaunch is neither filed nor acknowledged again. A sender's retry arrives in a new wrap and is acknowledged again.

## The bitchat1: Envelope

bitchat never puts raw text in a Nostr DM. The rumor's content is `"bitchat1:" + base64url(packet)`, where the packet is an unsigned `NOISE_ENCRYPTED` frame (the mesh wire format) holding a Noise payload: `PRIVATE_MESSAGE`, `DELIVERED`, `READ_RECEIPT`, or Airhop's `CONTACT_CARD` and `DM_PREKEYS`. A bitchat client drops a DM without the prefix.

- Content is capped at one `PrivateMessagePacket`, 255 UTF-8 bytes. `encodeBitchatDmEnvelope` returns null past it. A remote media marker alone goes longer, as extended content (`0x02`, up to 16,000 bytes).
- A pseudonymous (location-channel) DM puts random bytes in `senderID`, never our mesh ID, which would tie the cell identity to it.
- **Receipts.** A message read after its sender left range has no mesh route for its receipt, so `sendReadReceipts` sends it over Nostr. A DM that arrived over Nostr is acknowledged over Nostr. Couriered mail is acknowledged over both routes.

## Forward-Secret DMs Between Airhop Phones

The construction is in [PROTOCOLS.md section 7.2](../../docs/spec/PROTOCOLS.md#72-forward-secret-internet-dms-between-airhop-phones).

- **Sealing.** To a peer proven to run Airhop, the `bitchat1:` content goes sealed (Noise X, `"airhop1:"` prefix) to one of their one-time keys, else their weekly last-resort key, else the long-term key as bitchat sends it. Receipts, batches and location DMs stay unsealed.
- **What the seal proves.** The sender's peer ID: it binds the npub to that peer, over a mapping another peer only claimed. A one-time key opens only for the peer it was handed to and is deleted as it opens.
- **Batches.** Keys arrive in a signed batch (`0x57`) meant for one contact, inside the session with `0x54` or inside a gift wrap, never broadcast. Each carries a rising `issuedAt`, so a delayed copy cannot roll a contact back. A message under the long-term key earns its sender a batch. A message sealed to a key no longer held does not open, and earns a batch flagged to resend queued mail, even from a peer not yet proven.
- **Local pool.** Four keychain values. It never evicts a key a contact may still seal to, and holds at most one batch unused and one retired per contact.

## Courier Drop (Kind 1401)

Sealed courier envelopes parked on relays, so delivery does not need a carrier to meet the recipient (bitchat's `BridgeCourierService`).

```text
kind:    1401
tags:    [["x", recipientTagHex], ["expiration", unixSeconds]]
content: base64(CourierEnvelope TLV), as bitchat's createCourierDropEvent
```

- Signed by a throwaway key minted per publish, never the device identity: the envelope authenticates its sender inside the Noise X seal, and a stable publisher key would make every drop attributable to one npub. The key is not a parameter, so no caller can pass the identity.
- One live drop per message, renewed once it lapses, with `copies` 1, since a relay copy goes to the recipient, never to another carrier.
- The `x` tag is the envelope's daily recipient tag (see [`courier-envelopes.md`](courier-envelopes.md)). It is not unlinkable: anyone holding the peer's static key computes it for any day.
- **Subscription:** `{ kinds: [1401], "#x": candidateTags (yesterday, today, tomorrow), since: now - 24 h, limit: 100 }`, renewed when the UTC day rolls over. The limit is bitchat's `courierDrops`. There is no paging with `until`, since a flood can outrun any page budget and every junk page costs Schnorr checks.
- NIP-40 relays expire the event. A drop whose expiry has passed is ignored.

## Relays and Subscriptions

- **One subscription per relay and filter.** The pool reports a close only once every relay in a call has closed, so each relay's subscription is its own and is reopened on its own after a backoff. `NostrClient.subscribe` keeps one delivered-ID set across them, recorded only after verification, and hands nostr-tools a lookup-only `alreadyHaveEvent`.
- **A reconnect resumes 15 minutes behind, except for gift wraps (`resumeCursor`).** nostr-tools resumes a reconnected subscription from `lastEmitted`, capped at now. `NostrClient` sets it as each verified event lands: 15 minutes behind the newest `created_at` that relay sent, never before the requested `since`, so neither a sender with a slow clock nor one validly signed event from a fast clock makes a reconnect skip what was sent meanwhile. A wrap's `created_at` is blurred (15 minutes either side here, up to 2 days back under NIP-59), so a gift-wrap subscription gets no cursor and a reconnect repeats the `since` it opened with. Dedup absorbs the replay.
- **`isConnected` reads the sockets on every call**, so a gateway that just lost signal stops advertising and publishing into a dead pool. `isDMConnected` is true only for a live default DM relay: DM, geo-DM and courier-drop publishes gate on it (bitchat's `isDMRelayConnected`), while the gateway capability, the banner and the bridge gate on `isConnected`.
- **Sign-in (NIP-42).** `subscribe` and `publish` take a `RelayAuth`: the secret of the key the operation belongs to, or `"throwaway"`. The inbox passes the main key, a location cell's feed, notes, deletions, DM inbox and posts pass the cell's key, and gift wraps and courier drops pass `"throwaway"`. Anything else passes none and never signs in. Sign-in happens only after a refusal starting `auth-required:`. A read reopens once in `NostrClient`'s own reopen path, never through nostr-tools' `onauth` (its reopened subscription is not handed back to the closer). A post is resent once, the same event to the same relay. One key per connection: the first proof, accepted or refused, owns it until the relay is seen down, and a refused proof is not resent. A throwaway post goes out on a connection already signed in as anyone, since it proves no one. Challenges over 4,096 characters and anything after `close()` are never signed.
- **Tor.** Relay sockets open only when `tor-routing.ts` allows. While Tor is wanted and not yet carrying, or held after a failed start, `nostrBlockedByTor` holds the pool: nothing falls back to the clear net.

## What Not to Do

- Use nostr-tools `nip44`, or any standard NIP-44 library, for a DM layer to anyone outside `plainSenders`.
- Sign the rumor, or skip `verifyEvent(seal)` or the `seal.pubkey === rumor.pubkey` check.
- Reuse a throwaway key across wraps or drops, or sign a drop with the device identity.
- Use the Ed25519 signing key directly with nostr-tools. Derive the secp256k1 key first instead.
- Put raw text in a DM rumor to anyone outside `plainSenders`, or our mesh ID in a location-channel envelope.
- Subscribe across relays in one call, or open a relay socket around the Tor gate.
- Pass `onauth` to nostr-tools or turn on `automaticallyAuth`, sign in with the main key for a gift wrap or courier drop, or prove a second key on a connection that has already seen one.
