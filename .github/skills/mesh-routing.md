---
description: >
  Reference for mesh flood routing, deduplication, fragment reassembly and
  gossip sync. Read this before modifying src/core/mesh/routing/ or
  src/core/mesh/sync/. Subtle mistakes here cause routing loops, dropped
  messages, or broken interoperability with bitchat nodes.
---

# Mesh Routing and Deduplication

Which packets a node passes on, how far and how soon, how large packets are cut and rebuilt, and how peers backfill what they missed. The constants are in [PROTOCOLS.md](../../docs/spec/PROTOCOLS.md) sections 3.4, 4 and 5. This card is the working summary.

## Key Files

| Path                                                                                                                                       | Holds                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| `src/core/mesh/routing/flood-router.ts`                                                                                                    | `relayDecision`, `relayLimit`, `FloodRouter` (`seen`, `receive`, `admit`, `originate`) |
| `src/core/mesh/routing/deduplicator.ts`                                                                                                    | The seen set (the router holds three: packets, fragments, live media)                  |
| `src/core/mesh/links/write-deadline.ts`                                                                                                    | Which packet types are live media, and the deadline their link writes carry            |
| `src/core/mesh/routing/fragment-manager.ts`                                                                                                | Fragmentation and reassembly                                                           |
| `src/core/mesh/routing/origin-ttl.ts`                                                                                                      | The TTL a broadcast this node authors leaves with                                      |
| `src/core/mesh/routing/source-route.ts`                                                                                                    | `nextHopFor`: following another node's source route                                    |
| `src/core/mesh/sync/gossip-sync.ts`, `request-sync-manager.ts`, `packet-store.ts`                                                          | GCS gossip sync                                                                        |
| `src/services/mesh-service.ts`                                                                                                             | Ingress gates (`isFreshOrSolicited`, `mayRelay`), dispatch                             |
| [`bitchat/Services/RelayController.swift`](https://github.com/permissionlesstech/bitchat/blob/main/bitchat/Services/RelayController.swift) | Reference: the relay decision                                                          |
| [`bitchat/Services/BLE/`](https://github.com/permissionlesstech/bitchat/tree/main/bitchat/Services/BLE)                                    | Reference: `BLEMeshEngine`, `BLEFragmentHandler`, `BLEIngressPacketGuard`              |
| [`bitchat/Sync/GossipSyncManager.swift`](https://github.com/permissionlesstech/bitchat/blob/main/bitchat/Sync/GossipSyncManager.swift)     | Reference: gossip sync                                                                 |

## Ingress, in Order

1. **Freshness.** A packet more than 2 minutes from our clock (`PACKET_MAX_SKEW_MS`) is dropped before relay or handling. A packet tagged `IS_RSR` is judged on the sync rules instead (below). A late fragment of a stream already under way passes, so a slow transfer is not cut off.
2. **Peek** (`FloodRouter.seen`, after the fragment branch): a packet already recorded is a duplicate, dropped before any signature check, since with several relaying neighbors every packet arrives once from each. A duplicate direct announce may still bind an unbound second link (`bindSecondLink`, which verifies on its own).
3. **Pre-relay checks** (`mayRelay`), run before a relay is scheduled:
   - `ANNOUNCE`: decodes, is fresh, names the peer its Noise key derives to, and verifies against the key it carries, never one pinned before it.
   - `CHANNEL_MSG`, `CHANNEL_MSG_AIRHOP`, `LEAVE`, `FILE_TRANSFER`: verifies against the key held for its sender.
   - `VOICE_FRAME`, `VIDEO_FRAME`: verifies, is a broadcast (or an addressed video report), is not ours and is under 30 s old. Only the past is bounded. A frame dated ahead is left to the 2-minute skew.
   - `BOARD_POST`: decodes, carries a valid author signature and, as a post, is still live.
   - Broadcast `NOSTR_CARRIER`: passes bitchat's carrier relay gate (`carrierMayRelay`): a kind its direction carries, fresh within 15 minutes, a valid Schnorr signature, at most 720 checks a minute.
4. **Record and relay** (`FloodRouter.receive`): records the packet, returns `true` for the caller to handle, and schedules a relay when `relayDecision` allows. So ingress is **peek, check, then record**. Fragments skip the peek and the checks and go straight here: a duplicate fragment (our own echoed back, or a late copy) returns `false` and is never fed to reassembly.

A packet failing a pre-relay check is dropped **before it is recorded**, so forgeries never push genuine packets out of the seen set. A sync reply skips the announce and channel checks, since it is never relayed and must reach `noteReply`. Every other type is relayed unchecked, since a relay carries traffic for peers whose keys it has never seen.

A packet rebuilt from fragments goes through `admit`, not `receive`: it is deduplicated and held to the same checks, but not relayed again, since its fragments already were. One addressed to another peer is dropped before `admit`, so a whole copy arriving later is still relayed.

## Relay Decision

`relayDecision` in `flood-router.ts` transcribes bitchat's `RelayController.decide`, with live video capped at 2 hops as LIVE_VIDEO_V1 sets. TTL is capped at 7 and decremented **before** the relay.

- **Never relayed:** `REQUEST_SYNC`, relay firmware's update types `0xA0` to `0xA3` (`isRelayFirmwareType`), anything with `ttl <= 1`, and a packet whose sender or recipient is this node. The caller still handles it, which is how an announce under our own ID reveals the identity running elsewhere.
- **Full depth** (`ttl - 1`): handshakes, and with a recipient `NOISE_ENCRYPTED`, `COURIER_ENV`, `PING`, `PONG`, `NOSTR_CARRIER` and fragments.
- **Clamped by degree** (`relayLimit`), the relayed copy carrying the lower of the cap and its own TTL, less one:

| Class                           | Degree ≤ 2 | 3 to 5 | ≥ 6 |
| ------------------------------- | ---------- | ------ | --- |
| Broadcast fragments, live voice | 7          | 7      | 5   |
| Live video                      | 2          | 2      | 2   |
| Announces, urgent board posts   | 7          | 7      | 5   |
| Other broadcasts                | 7          | 6      | 5   |

An all-`0xFF` recipient counts as a broadcast, so such a fragment is clamped rather than relayed at full depth.

**Origin TTL.** A broadcast this node authors (channel, group, board, public file, live voice per burst, live video per stream) draws its TTL from `[max(2, ceiling - 2), ceiling]` of `relayLimit` at this node's degree, so the maximum alone does not mark the author. Live video's ceiling is `2`, so a stream always starts there. Announces keep `7`, because a directly heard announce is recognized by `ttl === ANNOUNCE_TTL`. Directed traffic, prekey bundles and gateway carriers keep `7` too.

**Jitter.** Every relay waits a random delay so a room's relays do not collide: 10 to 35 ms for handshakes, 20 to 60 ms for other directed traffic, 8 to 25 ms for broadcast fragments and live voice and video, and for other broadcasts 10 to 40, 60 to 150, 80 to 180 or 100 to 220 ms at degree ≤ 2, 3 to 5, 6 to 9 and 10 up.

**No duplicate cancel.** A duplicate never withdraws a relay this node already scheduled. bitchat has a rule for it (`BLEReceivePipeline.shouldCancelScheduledRelayForDuplicate`, above two connected peers), but Bluetooth links are point to point: a neighbor's copy reaching us says nothing about whether our other neighbors have it, and the simulation of a crowded room loses messages with it.

**Fanout.** `LinkRegistry` decides it (bitchat's `BLEFanoutSelector.collapseDuplicateLinksPerPeer`, `excludedPeerLinks`), since dual-role Bluetooth leaves most pairs on two links and writing both doubles the airtime.

- **Broadcasts and relays** go once per neighbor per transport, on that neighbor's roomiest link (among equals, one a handshake proved, then the most recently bound), falling back to its other links on the same transport if the write is refused, plus once to every link no announce has bound yet. A relay skips every link of the peer it arrived from, not just the ingress link.
- **Our own direct announce** goes on every link (`everyLink`), since it is what binds a link to its peer.
- **Live voice and video**, authored or relayed, take one link per peer, its fastest (`broadcastFastest`, which skips the ingress peer as a relay's fanout does): a stream started at Wi-Fi's budget would otherwise be copied onto every Bluetooth link too. Their writes carry a 1.5 s deadline (`write-deadline.ts`), past which native drops them unsent from the link's queue. Everything else never expires.
- **Source routes.** A source-routed packet naming this node goes to the next named hop, falling back to the flood when anything about the route is unclear. Airhop follows routes and never originates them.

bitchat's fanout subset is not implemented, nor its live video pruning, which needs a neighbor graph Airhop does not build.

Relays decrement TTL but never re-sign: the signature covers the packet with TTL zeroed (see [`bitchat-wire-format.md`](bitchat-wire-format.md)).

## Deduplication

```text
seen key = SHA-256(version[1] | type[1] | senderID[8] | timestamp_u64_BE[8] |
                   recipientID[8] | hopCount[1] | route | signature[64] |
                   compressed[1] | payload)[0:16]
```

`computeSeenKey` is local to this phone and covers everything a relay leaves unchanged, the same fields as bitchat's key (`relayInvariantDigestHex`). A duplicate is judged before the checks, and a sealed packet passing through gets none, so with fewer fields an altered copy arriving first would shadow the genuine packet.

For a signed packet, `payload` is the bytes as they travel, since the signature covers those. For an unsigned one it is the decoded payload, so two encodings stay one packet. The encoder and the key share one function for the wire form (`wireForm`), so our own packet keys the same before it is sent as when it echoes back. Otherwise an echoed announce would look like a second phone on this identity.

| Parameter     | Value     |
| ------------- | --------- |
| Max entries   | 1000      |
| Expiry window | 5 minutes |

Oldest evicted on overflow. Fragments go in a second set of the same size and expiry: one 1 MiB file is over two thousand fragments, which in a shared set would cut the message window to about half a minute (bitchat keeps fragments out of its dedup entirely). Live voice and video go in a third, 10,000 entries for 150 s, the 30 s past which `mayRelay` refuses a live frame plus the 2 minutes a sender's clock may run ahead: one stream plus a push-to-talk burst is about 35 packets a second, which in the shared set would cut chat's window to about half a minute too. Call `originate(packet)` for everything this node sends, so its own broadcasts echoing back are not relayed.

Only `receive`, `admit` and `originate` record a key. `seen` never does.

## Fragmentation

**The budget is the whole encoded frame, not the payload.** 512 bytes is the Bluetooth ATT ceiling for one attribute write, and a frame past it fails to decode at the far end with nothing reported on either side. A link can carry less: a notification is held to the MTU its central negotiated (20 bytes before any exchange), and native reports each link's limit at link-up (`maxFrame`, kept by `LinkRegistry`), and again if the MTU exchange lands after the subscription (`linkMaxFrameChanged`, which also sends a link the greeting it was too narrow for). Android caps the report at 512. iOS can report a little more, which only a relayed fragment uses. A link that reports none is taken at 512.

```text
[8 bytes: stream ID, u64 BE, random per original packet]
[2 bytes: index, u16 BE, 0-based]
[2 bytes: total, u16 BE]
[1 byte:  original packet type]
[up to 464 bytes: data]
```

512 = 16 v2 header + 8 senderID + 8 recipientID + 13 fragment header + 3 worst-case compression (a payload that shrinks by 1 byte gains a 4-byte size field) + 464 data. A narrower frame carries its size less those 48 (`fragmentDataSize`). Fragments are unsigned. Authenticity belongs to the inner packet, verified after reassembly. A fragment copies only `ttl`, `recipientID` and `IS_RSR` from the packet it carries. The flag is there because bitchat accepts a reassembled sync reply only when every fragment carried it, and Airhop holds a reassembled `IS_RSR` packet to the same rule (`AssemblyInfo.allRSR`).

- **No nesting.** A fragment whose inner type is `FRAGMENT` is refused at decode.
- **One set of fragments per send, cut for the narrowest link.** A packet goes whole when every Bluetooth link it reaches delivers it whole, and otherwise is cut once for the narrowest of them (`broadcastBluetooth`), so the same fragments fit every neighbor and every hop beyond. A link too narrow for even one fragment (`MIN_FRAGMENT_FRAME`, the 48 bytes of envelope plus the 64-byte minimum) is left out of that choice and takes only what fits it whole, so one such neighbor cannot shrink everyone's fragments to nothing. A peer's roomiest link comes first.
- **Never cut a fragment again.** A relayed `FRAGMENT` goes whole to every link it fits and none narrower than `MIN_FRAGMENT_FRAME`, so a short last fragment cannot open an assembly the rest of its stream never reaches (`fragmentFloor`). bitchat's own fragments can exceed 512 bytes (below), and a fragment wrapped in fragments is dropped there.
- **Refused before it starts.** A send that would need more than 10,000 fragments, the most a receiver accepts, fails before its first fragment (`canFragment`). A paced Bluetooth file also has a floor of its own: the narrowest frame that lands it within half the receiver's 5-minute assembly lifetime (`PACED_SEND_LIMIT_MS`, `smallestFragmentFrame`). In a room a neighbor under that floor is left out of the budget and the fanout, as one under `MIN_FRAGMENT_FRAME` is, since it could not finish the file anyway. The file is refused only when no Bluetooth neighbor clears it and no Wi-Fi Aware or LAN one is there. A DM whose link is under it fails. Only a large file meets it: 1 MiB to the room misses a 182-byte neighbor and reaches the rest in full frames.
- **Live frames are cut unpaced.** A sealed live packet (DM or group voice, DM video) too long for its link goes as fragments written back to back with the live deadline (`sendLiveOnLink`). A full-frame link still takes it in one write. Public live packets fit a full frame and skip a narrower link.

| Parameter                 | Value                                                                                   |
| ------------------------- | --------------------------------------------------------------------------------------- |
| Frame budget              | 512 bytes, or the narrowest link able to carry a fragment                               |
| Data per fragment         | 464 bytes at 512; the frame less 48 on a narrower link                                  |
| Smallest fragment frame   | 112 bytes                                                                               |
| Max concurrent assemblies | 128; a full table evicts the assembly idle longest                                      |
| Overall reassembly budget | 8 MiB across all assemblies; past it new fragment bytes are refused, nothing is evicted |
| Reassembly timeout        | 30 s since the **last** fragment, and 5 min for the whole stream                        |
| Min non-final fragment    | 64 bytes; empty ones refused                                                            |
| Max fragments per stream  | 10,000                                                                                  |
| Max reassembled size      | The inner type's ceiling in `payload-limits.ts`, plus frame overhead                    |

Three deliberate differences from bitchat: its chunk is 469 bytes under its smaller v1 header, or the link's limit less 43 (a sender-side choice the receiver never has to agree with); it evicts the oldest-started assembly, so a burst of forged one-fragment streams cancels every transfer in flight; and it bounds only idle time, so a sender trickling one fragment every half-minute holds a slot for good. The 5 min cap sits far past the slowest real transfer, a 1 MiB file's minute.

## Gossip Sync

`REQUEST_SYNC` is link-local: sent at TTL 0 to one link peer, never relayed whatever TTL it arrives with. Relay firmware's `0xA0` to `0xA3` are link-local too: a node sends them at TTL 0 to the node beside it.

- **Answering.** Only a request that is plainly the link peer's own (bitchat's `BLEMeshEngine.handleRequestSync`): TTL 0, `senderID` equal to the peer bound to the link it arrived on, a signature verifying against the key held for that peer, and a recipient that is this node or no one. A request for another phone is ignored. The budget is 8 responses per 30 s per peer, and replies go back down that link only, at TTL 0 with `IS_RSR` set, on every fragment too when a reply needs more than one frame.
- **Accepting a reply.** An `IS_RSR` packet is judged on the sync rules alone, fresh or not (bitchat's `BLEIngressPacketGuard`): TTL 0, arriving on the link bound to a peer we asked in the last 30 s, never dated past the 2-minute skew, and a type we sync within the age we serve it for (`isSyncReplyInWindow`).

| Type                                                 | Served and accepted for                                    |
| ---------------------------------------------------- | ---------------------------------------------------------- |
| `ANNOUNCE`                                           | 60 s                                                       |
| `CHANNEL_MSG`, `CHANNEL_MSG_AIRHOP`, `GROUP_MESSAGE` | 6 h                                                        |
| `BOARD_POST`                                         | 7 days                                                     |
| `FRAGMENT` (reply fragments)                         | 7 days; the reassembled packet meets its own type's window |

The 6 h window is bitchat's `syncPublicMessageMaxAgeSeconds`, the default of `GossipSyncManager.Config.publicMessageMaxAgeSeconds`. Its 900 s `maxMessageAgeSeconds` applies to the other types. Copy constants from where they are applied, not from the first config default that looks right.

- **Rounds** (`SYNC_ROUNDS`): announces, public, named-channel and group messages every 15 s, and board posts alone every 60 s. Each round has its own 400-byte filter and since-cursor. A peer's first direct link also gets every round 1 s after it binds (`requestNow`, bitchat's `scheduleInitialSyncToPeer`), since the tick restarts with each launch and a phone that keeps relaunching would otherwise never catch up.
- **Stores.** Only accepted packets are stored, one store per kind (public messages 1000 and 8 MiB, group messages 200 and 4 MiB, board posts 200, the latest announce per peer), so one kind cannot evict another and a forgery is never served. A sync reply this node refused is never served, but it is advertised in this node's filters, so peers stop offering it. When its author's signing key is first pinned, it is dropped (`forgetDeclinedFrom`) and its IDs leave the flood router's dedup set (`FloodRouter.forget`), so the next round offers that history again and it is taken. A signed sync reply carrying our own packet is tracked again, so an author that relaunched can serve it, and is never shown as a second row.
- **Never synced:** prekey bundles, DMs, live voice and video, files.
- **Filter.** A Golomb-Coded Set, not a bloom filter, so the false-positive formula differs.

## Announce Cadence

With no link nothing is sent, and the timer looks again every 4 s. With any link it goes out every 15 to 30 s (jittered). A new link gets our announce immediately, with re-origination throttled so a room meeting at once does not flood fresh packets. A valid announce is how a node learns a peer's `senderID` to signing-key mapping.

## What Not to Do

- Relay before decrementing TTL, or relay a packet this node originated (register it with `originate()`).
- Record an ID before the pre-relay checks (peek with `seen`, check, then `receive`), verify a packet the peek already found, or add a signature check for types outside `mayRelay`.
- Cancel a pending relay on a duplicate.
- Relay `REQUEST_SYNC`, or answer one that did not come from the link's bound peer.
- Size a fragment by payload rather than by the encoded frame.
- Change the fragment budget, the 30 s reassembly timeout or the packet and fragment dedup expiry without matching bitchat. The 5 min stream cap and the live media set (150 s) are Airhop's own, the second tied to the live freshness bound and the clock skew.
- Track a packet for gossip before it is accepted.
- Use a bloom filter for gossip.
