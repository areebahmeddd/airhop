// Gateway: carry geohash chat between the mesh and Nostr for neighbors with no
// internet of their own, over the 0x28 carrier's gateway directions.
//
//   fromGateway (broadcast): a gateway with internet rebroadcast a geohash
//     event; surface it so mesh-only users see the channel.
//   toGateway (directed to us): a mesh-only peer asks us to publish its event
//     to Nostr. Only honored when this device is a gateway.
//
// Either way the event is verified against its own Schnorr signature before
// it is acted on, so a relay or gateway cannot forge or alter it. The limits
// are bitchat-ios's: events past the freshness window are dropped (receivers
// drop them too), and no more than a set number of ferries ride the mesh in
// any rolling minute, since BLE airtime is scarce.
//
// One instance lives as long as its MeshService, which owns the radio, the
// relay pool and the bridge directions, and lends them through the hooks.

import { SlidingWindowLimiter } from "@core/mesh/routing/sliding-window-limiter";
import {
  carriedEventFits,
  GATEWAY_CARRIED_KINDS,
  GEOHASH_CHANNEL_KIND,
  isFreshCarriedEvent,
  LOCATION_NOTE_KIND,
  parseCarriedEvent,
} from "@core/mesh/wire/carried-event";
import {
  CarrierDirection,
  encodeNostrCarrier,
  type NostrCarrierPacket,
} from "@core/mesh/wire/nostr-carrier";
import { isBroadcast, type Packet } from "@core/mesh/wire/packet-codec";
import { bytesToHex } from "@noble/hashes/utils.js";
import { useSettingsStore } from "@store/settings-store";
import { BoundedIdSet } from "@utils/bounded-id-set";
import { verifyEvent, type Event as NostrEvent } from "nostr-tools";
import type { GeohashChannelService } from "./geohash-channel-service";

export const DOWNLINK_EVENTS_PER_MINUTE = 30;
// Relay events held past the downlink budget, drop-oldest, as bitchat-ios holds
// them, so a burst in a busy cell reaches mesh-only peers late, not never.
export const MAX_PENDING_DOWNLINKS = 30;
// Uplink deposits accepted per depositor per rolling minute, as bitchat-ios
// takes them. Bounds how much a single mesh peer can make our gateway publish
// to relays on its behalf.
export const UPLINK_EVENTS_PER_MINUTE_PER_DEPOSITOR = 10;
// Deposits held while relays are unreachable, on bitchat-ios's bounds.
// Bounded twice: in total, so a busy island cannot make
// the gateway hold unbounded memory, and per depositor, so one peer cannot fill
// the bag and crowd everyone else out.
export const MAX_QUEUED_UPLINKS = 20;
export const MAX_QUEUED_UPLINKS_PER_DEPOSITOR = 5;
// Event IDs each gateway loop-prevention set remembers, bitchat-ios's cap.
// The sets only have to outlast the
// 15-minute freshness window at the downlink budget (450 events), and relay
// and radio ingress both fill them, so unbounded they are memory anyone can
// spend.
export const GATEWAY_ID_SET_CAP = 512;

export interface GatewayCarrierHooks {
  // Our peer ID, to tell a deposit addressed to us from one passing through.
  selfPeerID(): string;
  // Whether the packet carries a valid signature from the peer it names.
  senderIsAuthentic(packet: Packet, peerID: string): boolean;
  // The location channels, which render a downlink and publish a deposit.
  geoChannels(): GeohashChannelService | null;
  // Whether any Nostr relay is currently live.
  relaysConnected(): boolean;
  // A reachable peer advertising the gateway capability, or undefined.
  firstReachableGateway(): { peerID: string } | undefined;
  // Send a directed, signed carrier toward a peer.
  sendDirectedCarrier(payload: Uint8Array, peerID: string): void;
  // Broadcast an unsigned carrier onto the mesh.
  broadcastCarrier(payload: Uint8Array): void;
}

export class GatewayCarrier {
  // Nostr event ids seen via gateway carriers, to break rebroadcast loops and
  // drop duplicate ferries.
  private readonly seenCarrierEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  // Gateway loop prevention. publishedEventIDs: events we (as a gateway)
  // published to relays on a mesh peer's behalf; never rebroadcast their relay
  // echo. rebroadcastEventIDs: relay events we already ferried to the mesh;
  // ferry once.
  private readonly publishedEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  private readonly rebroadcastEventIDs = new BoundedIdSet(GATEWAY_ID_SET_CAP);
  // Deposits accepted while the relays were down, waiting for a connection.
  // Without this a mesh-only peer that hands its message to a gateway during a
  // momentary outage loses it silently: the deposit is directed, so no other
  // peer ever saw it, and the sender has no way to know it went nowhere.
  private queuedUplinks: {
    depositor: string;
    geohash: string;
    event: NostrEvent;
  }[] = [];
  // Bumped each time the bag is dropped (dropQueuedUplinks).
  private uplinkConsent = 0;
  // Sliding 60s window of downlink-rebroadcast timestamps, bounding BLE airtime.
  private downlinkSendTimes: number[] = [];
  private pendingDownlinks: { event: NostrEvent; geohash: string }[] = [];
  private downlinkTimer: ReturnType<typeof setTimeout> | null = null;
  // Per-depositor sliding 60s windows of uplink deposits, so one mesh peer
  // cannot make our gateway spam relays.
  private readonly uplinkDeposits = new SlidingWindowLimiter(
    UPLINK_EVENTS_PER_MINUTE_PER_DEPOSITOR,
    60_000,
  );

  constructor(private readonly hooks: GatewayCarrierHooks) {}

  // ---- Carriers from the mesh ----

  // A carrier in one of the gateway directions, with a cell already checked.
  handleCarrier(packet: Packet, carrier: NostrCarrierPacket): void {
    if (
      carrier.direction !== CarrierDirection.TO_GATEWAY &&
      carrier.direction !== CarrierDirection.FROM_GATEWAY
    ) {
      return;
    }
    // A downlink rides a broadcast. A directed one skips the relay gate and
    // its verification budget, and bitchat-ios never sends or handles one.
    if (
      carrier.direction === CarrierDirection.FROM_GATEWAY &&
      !isBroadcast(packet)
    ) {
      return;
    }

    const event = parseCarriedEvent(carrier.eventJSON);
    // The tag gates below run before any signature check, so on whatever
    // shape the JSON happens to have.
    if (
      typeof event !== "object" ||
      event === null ||
      typeof event.id !== "string" ||
      !Array.isArray(event.tags)
    ) {
      return;
    }

    // Loop / duplicate break: a carried event is only acted on once. Recorded
    // only once verified, below, so a forged copy cannot poison the set.
    //
    // The Schnorr check is the expensive part, so each direction runs its cheap
    // gates first, in bitchat-ios's order, as BridgeService does for its
    // carriers.
    if (this.seenCarrierEventIDs.has(event.id)) return;

    if (carrier.direction === CarrierDirection.FROM_GATEWAY) {
      // Downlink: render the ferried geohash chat into its channel.
      //
      // The same three structural gates the uplink applies below, for the same
      // reason. A downlink carrier is unsigned at the packet layer by design
      // (it is a broadcast), so the only thing vouching for the payload is the
      // inner event's own Nostr signature, and that proves who wrote it, not
      // that it belongs in this room, this cell, or this moment. Without these,
      // anyone in BLE range could take any correctly signed event off a public
      // relay and have it rendered as live chat here: a months-old message
      // replayed as current, or a kind-1 note the author never posted as chat.
      // BridgeService.handleDownlink already gates its own path this way.
      if (!this.fitsCell(event, carrier.geohash)) return;
      if (!verifyEvent(event)) return;
      this.seenCarrierEventIDs.add(event.id);
      // A reaction is carried for the bitchat-ios phones behind us; Airhop
      // shows none on a note, so it stops here.
      if (event.kind === GEOHASH_CHANNEL_KIND) {
        this.hooks.geoChannels()?.ingestCarriedEvent(event);
      } else if (event.kind === LOCATION_NOTE_KIND) {
        this.hooks.geoChannels()?.ingestCarriedNote(event, carrier.geohash);
      }
      return;
    }

    // Uplink: publish on the sender's behalf, but only if we are a gateway and
    // the carrier is directed at us. The same two switches the capability bit
    // reads: with the internet off a deposit has no connection to go out on,
    // and holding it would publish it whenever the user next turned it on.
    if (bytesToHex(packet.recipientID) !== this.hooks.selfPeerID()) return;
    if (!acceptsDeposits()) return;

    // Structural gate, as in bitchat: only ever publish a fresh event of a
    // carried kind whose own #g tag matches the carrier's cell. Without this
    // the gateway is an open proxy that would relay any kind, any content, to
    // any cell on a mesh peer's say-so.
    const depositor = bytesToHex(packet.senderID);
    if (!this.fitsCell(event, carrier.geohash)) return;

    // Authenticate the depositor: the carrier packet is signed by the mesh peer
    // that deposited it (bitchat requires this too), so the rate limit below
    // keys to a real identity rather than a spoofable ID. Drop if we cannot
    // verify (no signing key held for them, or bad signature).
    if (!this.hooks.senderIsAuthentic(packet, depositor)) return;

    // Absorb a repeat of something already handled, before the rate limit
    // spends a token on it. bitchat guards the same cases: already published by
    // us, or already waiting in the bag.
    if (
      this.publishedEventIDs.has(event.id) ||
      this.queuedUplinks.some((q) => q.event.id === event.id)
    ) {
      return;
    }

    // Per-depositor rate limit so one peer cannot make us flood relays.
    if (!this.uplinkDeposits.tryAcquire(depositor, Date.now())) return;

    if (!verifyEvent(event)) return;
    this.seenCarrierEventIDs.add(event.id);

    // No connection right now: hold it rather than dropping it. The deposit was
    // directed at us, so nobody else is carrying a copy.
    if (!this.hooks.relaysConnected()) {
      this.enqueueUplink(depositor, carrier.geohash, event);
      return;
    }

    this.publishDeposit(depositor, carrier.geohash, event);
  }

  // ---- Deposits held for the relays ----

  // The toggle, the internet switch or a stop withdrew the gateway: other
  // people's messages, accepted on the promise of putting them on the
  // internet, must not go out when it returns.
  dropQueuedUplinks(): void {
    this.queuedUplinks.length = 0;
    this.uplinkConsent++;
  }

  // Publish everything held while the relays were unreachable or refused it.
  // Called when the pool reports a connection, the trigger bitchat flushes on
  // too, and on the outbox sweep for a deposit whose cell's relays failed while
  // another stayed up. Events that went out by another route in the meantime
  // are skipped rather than published twice.
  //
  // An entry that went stale in the bag is dropped, not published: receivers
  // refuse a carried event past the freshness window, so it would reach nobody.
  flushQueuedUplinks(): void {
    if (!acceptsDeposits()) return;
    if (!this.hooks.relaysConnected() || this.queuedUplinks.length === 0) {
      return;
    }
    const queued = this.queuedUplinks;
    this.queuedUplinks = [];
    for (const item of queued) {
      if (this.publishedEventIDs.has(item.event.id)) continue;
      if (!isFreshCarriedEvent(item.event, Date.now())) continue;
      this.publishDeposit(item.depositor, item.geohash, item.event);
    }
  }

  // Recorded as ours before publishing: when our own relay subscription echoes
  // it back, the downlink rebroadcaster must not push it onto the mesh again
  // (the originating peer and its neighbors already hold the BLE copy).
  //
  // A deposit no relay took goes back in the bag for the next flush, as
  // bitchat-ios's relay manager queues a send for a relay that is not
  // connected, including across a relay-pool rebuild. Not once the bag was
  // dropped since: that is the user withdrawing it.
  private publishDeposit(
    depositor: string,
    geohash: string,
    event: NostrEvent,
  ): void {
    const channels = this.hooks.geoChannels();
    if (channels === null) return;
    const consent = this.uplinkConsent;
    this.publishedEventIDs.add(event.id);
    void channels.publishCarriedEvent(event, geohash).then((ok) => {
      if (ok || this.uplinkConsent !== consent) return;
      this.publishedEventIDs.delete(event.id);
      this.enqueueUplink(depositor, geohash, event);
    });
  }

  // Hold a deposit for a gateway whose relays are down, within both bounds,
  // as bitchat-ios holds them: a depositor at its share is refused, and a full
  // bag drops its oldest.
  private enqueueUplink(
    depositor: string,
    geohash: string,
    event: NostrEvent,
  ): void {
    const mine = this.queuedUplinks.filter((q) => q.depositor === depositor);
    if (mine.length >= MAX_QUEUED_UPLINKS_PER_DEPOSITOR) return;
    if (this.queuedUplinks.length >= MAX_QUEUED_UPLINKS) {
      this.queuedUplinks.shift();
    }
    this.queuedUplinks.push({ depositor, geohash, event });
  }

  // ---- Our own posts, and relay events for the mesh ----

  // Uplink: relays were unreachable for one of our own geohash posts. If a
  // nearby peer advertises the gateway capability, ferry the signed event to it
  // in a directed, signed toGateway carrier so it can publish on our behalf. The
  // carrier floods toward the gateway (it may be several hops away), as
  // bitchat's does.
  uplink(event: NostrEvent, geohash: string): void {
    const gateway = this.hooks.firstReachableGateway();
    if (gateway === undefined) return;
    // Never re-uplink an event we learned over the mesh: only our own fresh
    // posts should be ferried. (Our posts are not in seenCarrierEventIDs.)
    if (this.seenCarrierEventIDs.has(event.id)) return;
    const payload = encodeNostrCarrier({
      direction: CarrierDirection.TO_GATEWAY,
      geohash,
      eventJSON: new TextEncoder().encode(JSON.stringify(event)),
    });
    if (payload === null) return;
    // Directed + signed: the gateway keys its uplink quotas to an authenticated
    // depositor, so bitchat gateways require the packet signature to verify. The
    // inner event carries its own Schnorr signature.
    this.hooks.sendDirectedCarrier(payload, gateway.peerID);
  }

  // Downlink: every event our own geohash-channel relay subscription delivers
  // is offered here. When this device is a gateway we wrap fresh, genuinely
  // inbound relay events in a fromGateway broadcast carrier so mesh-only peers
  // see the channel, under bitchat's loop rules, within a per-minute airtime
  // budget.
  offerRelayEvent(event: NostrEvent, geohash: string): void {
    if (!useSettingsStore.getState().gatewayEnabled) return;
    // Freshness + geohash gate before spending any budget: a (re)subscribe
    // backfills up to an hour, but receivers drop anything older than the same
    // window, so ferrying backfill would burn airtime on events no one accepts.
    if (!this.fitsCell(event, geohash)) return;
    // Loop rules: never ferry a mesh-carried event (seenCarrierEventIDs), an
    // event we ourselves uplinked (publishedEventIDs), or one already ferried
    // (rebroadcastEventIDs).
    if (
      this.seenCarrierEventIDs.has(event.id) ||
      this.publishedEventIDs.has(event.id) ||
      this.rebroadcastEventIDs.has(event.id) ||
      this.pendingDownlinks.some((p) => p.event.id === event.id)
    ) {
      return;
    }
    if (!verifyEvent(event)) return;

    this.pendingDownlinks.push({ event, geohash });
    if (this.pendingDownlinks.length > MAX_PENDING_DOWNLINKS) {
      this.pendingDownlinks.shift();
    }
    this.drainDownlinks();
  }

  dropPendingDownlinks(): void {
    if (this.downlinkTimer !== null) clearTimeout(this.downlinkTimer);
    this.downlinkTimer = null;
    this.pendingDownlinks = [];
  }

  // Ferry what the budget allows now, and wait for the window to free for the
  // rest: a quiet cell brings no next event to drive it.
  private drainDownlinks(): void {
    if (!useSettingsStore.getState().gatewayEnabled) {
      this.dropPendingDownlinks();
      return;
    }
    const now = Date.now();
    this.downlinkSendTimes = this.downlinkSendTimes.filter(
      (t) => now - t < 60_000,
    );
    while (
      this.pendingDownlinks.length > 0 &&
      this.downlinkSendTimes.length < DOWNLINK_EVENTS_PER_MINUTE
    ) {
      const item = this.pendingDownlinks.shift();
      if (item === undefined) break;
      const { event, geohash } = item;
      // Rechecked at send time: another gateway may have put it on the radio
      // while it waited, or it may have gone past what receivers take.
      if (
        !isFreshCarriedEvent(event, Date.now()) ||
        this.seenCarrierEventIDs.has(event.id)
      ) {
        continue;
      }
      const payload = encodeNostrCarrier({
        direction: CarrierDirection.FROM_GATEWAY,
        geohash,
        eventJSON: new TextEncoder().encode(JSON.stringify(event)),
      });
      if (payload === null) continue;
      this.hooks.broadcastCarrier(payload);
      // Marked after the send, so an event dropped from a full queue stays
      // retryable on a relay redelivery.
      this.rebroadcastEventIDs.add(event.id);
      this.downlinkSendTimes.push(now);
    }
    if (this.pendingDownlinks.length === 0 || this.downlinkTimer !== null) {
      return;
    }
    const oldest = Math.min(...this.downlinkSendTimes);
    this.downlinkTimer = setTimeout(
      () => {
        this.downlinkTimer = null;
        this.drainDownlinks();
      },
      Math.max(50, 60_000 - (now - oldest)),
    );
  }

  private fitsCell(event: NostrEvent, geohash: string): boolean {
    return carriedEventFits(
      event,
      GATEWAY_CARRIED_KINDS,
      "g",
      geohash,
      Date.now(),
    );
  }
}

// Whether this phone carries deposits for its neighbors: the gateway
// toggle, and the internet switch the toggle depends on.
function acceptsDeposits(): boolean {
  const { gatewayEnabled, internetEnabled } = useSettingsStore.getState();
  return gatewayEnabled && internetEnabled;
}
