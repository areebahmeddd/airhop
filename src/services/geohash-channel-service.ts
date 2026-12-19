// Location-scoped channels bridged over Nostr.
//
// This is what makes #block / #neighborhood / #city / #province / #region mean
// something: two people in the same city but out of Bluetooth range still see
// each other in #city.
//
// How it works:
//   - The device's coarse position is truncated to a geohash. Each channel maps
//     to a precision, so "#city" resolves to a ~5 km cell and "#region" to a
//     ~1250 km one.
//   - Messages are published as ephemeral Nostr events tagged with that
//     geohash, and we subscribe to the same tag. Anyone whose position falls in
//     the same cell shares the channel.
//   - Relays are chosen by distance from the user, so a city channel is carried
//     by relays near that city rather than whatever is hardcoded.
//
// Privacy: raw coordinates NEVER leave the device. Only the truncated geohash
// is published, and the finest cell we ever publish is ~150 m across. Presence
// heartbeats are additionally restricted to coarse precisions by geohash-presence.ts.
//
// Degradation: with location denied, the NAMED channels resolve to no cell and
// keep working over BLE. Location is an enhancement, never a requirement.
// Teleported channels (geohash:<gh>) carry a fixed geohash, so they stay live
// over the internet even with no location fix.

import { BoardWireConstants } from "@core/mesh/wire/board-packet";
import { isFavoriteControl } from "@core/mesh/wire/favorite-control";
import { NoisePayloadType } from "@core/mesh/wire/noise-payload";
import {
  decodeBitchatEnvelope,
  encodeBitchatAckEnvelope,
  encodeBitchatCardEnvelope,
  encodeBitchatDmEnvelope,
} from "@core/nostr/bitchat-envelope";
import {
  GEO_RELAY_COUNT,
  GeoRelayDirectory,
  mergeGeoRelays,
} from "@core/nostr/geo-relay";
import { loadGeoRelays } from "@core/nostr/geo-relay-source";
import {
  deriveGeohashIdentity,
  deriveGeohashSeed,
  geohashDisplayName,
  type GeohashIdentity,
} from "@core/nostr/geohash-identity";
import {
  decodeGeohash,
  decorrelationDelayMs,
  encodeGeohash,
  GeohashPresence,
  KIND_PRESENCE,
  mayBroadcastPresence,
  nextHeartbeatDelayMs,
  TAG_MESSAGE_ID,
} from "@core/nostr/geohash-presence";
import { giftWrapSince, unwrapDm, wrapDm } from "@core/nostr/gift-wrap";
import { parseNip40ExpirationMs } from "@core/nostr/nip40-expiration";
import type { NostrClient } from "@core/nostr/nostr-client";
import { ProcessedEvents } from "@core/nostr/processed-events";
import { sharedRowID } from "@core/nostr/shared-row-id";
import {
  publicContentKey,
  PublicMessageLimiter,
} from "@core/router/public-message-limiter";
import { SpamFilter } from "@core/spam/spam-filter";
import { t } from "@i18n";
import { useActivityStore } from "@store/activity-store";
import { useBlockedStore } from "@store/blocked-store";
import { hasStoredMessage, useChatStore } from "@store/chat-store";
import { useLocationNotesStore } from "@store/location-notes-store";
import { useMeshStateStore } from "@store/mesh-state-store";
import { useOutboxStore } from "@store/outbox-store";
import { useSettingsStore } from "@store/settings-store";
import {
  dmChannel,
  GEO_CHANNEL_PRECISION,
  geohashChannel,
  isGeoChannel,
  isManualGeoChannel,
  isValidGeohash,
  manualGeohashOf,
} from "@utils/channel-key";
import { inboundText } from "@utils/emote";
import { systemPreview } from "@utils/message-text";
import { nostrId } from "@utils/username";
import { truncateToUtf8Bytes } from "@utils/utf8-budget";
import { sleep } from "@utils/with-timeout";
import { finalizeEvent, type Event as NostrEvent } from "nostr-tools";
import { getCoarseLocation, type Coords } from "./location-service";
import { ROOM_REPLAY_WINDOW_MS } from "./notification-policy";
import { MAX_READ_ACKS_PER_CHAT, ReadAckQueue } from "./read-ack-queue";

// Blocking, on the Nostr side. The mesh enforces it at one chokepoint in
// `routePacket`, and this is the equivalent here, so a blocked person neither
// posts in location channels, counts toward the participant total, nor opens a
// geo DM.
//
// A geohash identity is a per-cell secp256k1 pubkey addressed everywhere as
// `nostr_<pubkey>`: the `senderID` these events carry into chat-store, and the
// key the DM list passes to `blockPeer`. One lookup therefore covers channel
// messages, presence and geo DMs.
//
// Relaying is deliberately out of scope. The gateway hands every inbound event
// to the mesh before this runs, matching `routePacket`, which keeps relaying for
// a blocked sender. A block says what you read, not who the mesh serves.
//
// Not a shield either: cells key on a fresh identity, so someone determined
// reappears under a new pubkey. This stops the ordinary case.
function isBlockedPubkey(pubkey: string): boolean {
  return useBlockedStore.getState().isBlocked(nostrId(pubkey));
}

// A bitchat Place Feed note that Airhop has no view for, and so neither
// shows nor notifies:
//   - a reply, which belongs under its thread and reads as a stray note alone;
//   - a photo note, whose caption leans on a picture Airhop never fetches;
//   - an empty note, which has nothing to show at all.
// A `["t","teleport"]` tag is no reason: a teleported note is still a note.
// Airhop's own notes carry no `e` or `imeta` tag, so they always pass.
//
// A reply is read as bitchat reads a NIP-10 thread reference: any `e` tag
// holding an event ID, unless marked as a mere mention. A photo carries a
// NIP-92 `imeta` tag.
const TAG_EVENT = "e";
const TAG_MEDIA = "imeta";
const EVENT_ID_HEX = /^[0-9a-f]{1,64}$/;
function isPlaceFeedOnly(event: NostrEvent): boolean {
  if (event.content.trim().length === 0) return true;
  return event.tags.some((tag) => {
    if (tag.length < 2) return false;
    const name = tag[0].toLowerCase();
    if (name === TAG_MEDIA) return true;
    return (
      name === TAG_EVENT &&
      EVENT_ID_HEX.test(tag[1].trim().toLowerCase()) &&
      (tag[3] ?? "").trim().toLowerCase() !== "mention"
    );
  });
}

// The coverage level a geohash length maps to, as bitchat labels it, where
// a 1-char cell is a region too. Display only.
export function geohashLevelName(gh: string): string {
  const n = gh.length;
  if (n <= 2) return t("mesh.level.region");
  if (n <= 4) return t("mesh.level.province");
  if (n === 5) return t("mesh.level.city");
  if (n === 6) return t("mesh.level.neighborhood");
  if (n === 7) return t("mesh.level.block");
  return t("mesh.level.building");
}

// Max age of a per-cell DM, bitchat's DM lookback.
const GEO_DM_LOOKBACK_SECONDS = 24 * 60 * 60;

// How long a sender stays listed as present in a channel after their last post.
// Matches bitchat's activity cutoff so both apps show the same "who is here
// now" count.
//
// Paired with the 40-80s presence heartbeat (nextHeartbeatDelayMs in
// core/nostr/geohash-presence.ts), so five minutes is about four missed rounds
// of slack. Shortening one without the other makes the list flicker.
const PARTICIPANT_TTL_MS = 5 * 60 * 1000;
// bitchat's cap per cell. A key costs nothing to mint, so the window alone
// does not bound a flood of fresh ones.
const MAX_PARTICIPANTS_PER_CHANNEL = 1337;

// Largest inbound channel message that is kept.
//
// A Nostr event arrives behind nothing but the relay's own size limit, and
// addMessage persists, so an oversized one sits on every device in the cell
// across restarts. Three bytes per UTF-16 unit is the composer's own 2000 at its
// widest, so no compliant client is cut, and cutting beats dropping: one over
// the limit is likelier buggy than hostile.
const MAX_INBOUND_MESSAGE_BYTES = 2000 * 3;

// Cap on the flood-limit pause for a join's history replay, if EOSE never
// comes.
const BACKFILL_GRACE_MS = 10_000;

// Nostr tag carrying the sender's chosen display name. Nostr events identify
// the author only by pubkey, so without this every geohash message would show
// as a raw hex string.
const TAG_NICKNAME = "n";

// Nostr event kinds for the board's Nostr bridge: a geohash board post is
// mirrored as a kind-1 location note so online users see it, and retracted with
// a kind-5 deletion, the kinds bitchat uses for both.
const KIND_TEXT_NOTE = 1;
const KIND_DELETION = 5;
const TAG_GEOHASH = "g";
const TAG_EXPIRATION = "expiration"; // NIP-40
// An expiry further off than this is kept as none: no note is meant to last a
// decade, and one centuries away would only draw an absurd fade label.
const MAX_NOTE_EXPIRY_MS = 10 * 365 * 86_400_000;
// Written on an urgent note, as bitchat writes it, and never read back:
// any key can write it, so urgency is trusted only from a signed board post.
const TAG_TOPIC = "t";

// How far back the location-note feed looks.
//
// Without a `since`, five joined cells each pull their relays' 200 most recent
// `#g` notes however old they are. A note that predates this window is either
// NIP-40 expired or older than the 7-day life of the board post it mirrors, so
// it has nothing to show; asking for it only buys a bigger cold-start burst to
// verify and throw away.
const GEO_NOTE_LOOKBACK_SECONDS = 7 * 24 * 60 * 60;

// Deletions are asked for by author, and this caps how many authors one filter
// may name. Ordered by when we last heard from them, so the cap drops the
// authors whose notes are oldest, which are the ones nearest to aging out of
// the window above anyway.
const MAX_DELETION_AUTHORS = 128;

// Debounce on rebuilding a cell's deletion subscription. A backfill hands us a
// couple of hundred notes in a burst, and resubscribing per new author would
// open and close a subscription per note.
const DELETION_RESUBSCRIBE_DEBOUNCE_MS = 2_000;

// Hooks the mesh layer supplies so geohash chat can cross the mesh/internet
// boundary through a gateway peer. Both are optional; without them the service
// is a plain internet-only geohash client.
export interface GatewayHooks {
  // Relays were unreachable for our own post: ferry the signed event to a nearby
  // internet gateway peer over the mesh (uplink carrier), if one is reachable.
  uplink(event: NostrEvent, geohash: string): void;
  // Every channel event our relay subscription delivers. When this device is a
  // gateway it may rebroadcast the event onto the mesh (downlink carrier).
  onRelayEvent(event: NostrEvent, geohash: string): void;
  // Someone in a location channel handed us their durable contact card. The
  // mesh layer owns what happens next (the peer-ID binding check, the contact
  // record, the routing registry) because it already does all three for a
  // scanned QR and a card must not get an easier path for arriving over a wire.
  // Returns the peer ID once accepted, or null if the card does not hold up.
  // `recipientPubkey` is our own cell key in that conversation, which the
  // card's proof is bound to (geo-card-proof.ts).
  onContactCard(
    body: Uint8Array,
    senderPubkey: string,
    recipientPubkey: string,
  ): string | null;
}

export interface GeoParticipant {
  pubkey: string;
  nickname: string;
  lastSeenMs: number;
  // True when this participant posted with a teleport marker, i.e. they are not
  // physically in the cell. bitchat sets the same flag from the ["t","teleport"]
  // tag, so the two apps show the same "here vs teleported" state.
  teleported: boolean;
}

export class GeohashChannelService {
  private readonly client: NostrClient;
  private readonly relayDirectory = new GeoRelayDirectory();
  private readonly nickname: string;
  // Seed for per-geohash key derivation. Never published.
  private readonly geohashSeed: Uint8Array;

  // channel -> unsubscribe function for that cell's geo-DM gift-wrap inbox.
  private readonly dmSubscriptions = new Map<string, () => void>();
  // channel -> unsubscribe function for that cell's kind-1 location-note feed.
  private readonly noteSubscriptions = new Map<string, () => void>();
  // channel -> unsubscribe for the NIP-09 deletions that can retract those
  // notes, scoped to the authors we have actually heard from. See
  // resubscribeDeletions for why this is not one standing filter.
  private readonly deletionSubscriptions = new Map<string, () => void>();
  // channel -> authors of the notes we hold there, in the order we last saw
  // them, which is what MAX_DELETION_AUTHORS trims against.
  private readonly noteAuthors = new Map<string, Set<string>>();
  // channel -> pending debounce for the above.
  private readonly deletionResubscribes = new Map<
    string,
    ReturnType<typeof setTimeout>
  >();
  // The geo-DM peer -> cell binding lives in chat-store (`geoDmCells`), NOT in a
  // field here, because an in-memory Map does not survive a relaunch. See the
  // note on that field for what a reply does without it.

  // Read receipts owed over geo DM, keyed by the peer's Nostr pubkey.
  private readonly pendingGeoDmReadAcks = new ReadAckQueue(
    MAX_READ_ACKS_PER_CHAT,
  );

  // Last resolved position. Retained so refresh() can detect a cell change.
  private coords: Coords | null = null;
  // channel -> resolved geohash for our current position.
  private readonly channelGeohash = new Map<string, string>();
  // channel -> unsubscribe function.
  private readonly subscriptions = new Map<string, () => void>();
  // channel -> pubkey -> participant, and when this phone last heard of them.
  private readonly participants = new Map<
    string,
    Map<string, GeoParticipant & { heardAtMs: number }>
  >();
  // geohash -> the identity we post under there. Cached so a user keeps a
  // stable pseudonym within a channel for the session.
  private readonly identities = new Map<string, GeohashIdentity>();
  // One presence broadcaster per geohash, since each signs with its own key.
  private readonly presenceByGeohash = new Map<string, GeohashPresence>();
  // Wraps already opened, this launch or an earlier one: each cell's DM
  // subscription replays the last day every time it opens.
  private readonly openedGiftWraps = new ProcessedEvents(
    "geo-dm",
    GEO_DM_LOOKBACK_SECONDS,
  );

  // Mesh<->internet bridge hooks, injected by MeshService. Undefined in tests
  // and in an internet-only build.
  private readonly gateway?: GatewayHooks;

  // Shared with the mesh room: one budget per sender and text across
  // transports.
  private readonly publicLimiter: PublicMessageLimiter;
  private readonly spamFilter: SpamFilter;

  constructor(
    client: NostrClient,
    signingPrivKey: Uint8Array,
    nickname: string,
    gateway?: GatewayHooks,
    publicLimiter: PublicMessageLimiter = new PublicMessageLimiter(),
    spamFilter: SpamFilter = new SpamFilter(),
  ) {
    this.client = client;
    this.nickname = nickname;
    this.gateway = gateway;
    this.publicLimiter = publicLimiter;
    this.spamFilter = spamFilter;
    this.geohashSeed = deriveGeohashSeed(signingPrivKey);
    // Load the vendored relay directory synchronously. It is kept current by a
    // weekly CI sync from bitchat's reviewed list (see geo-relay-source.ts); we
    // never fetch it at runtime, so there is nothing to refresh here.
    this.relayDirectory.loadEntries(loadGeoRelays());
  }

  // The identity used for one geohash. Derived lazily and cached.
  private identityFor(geohash: string): GeohashIdentity {
    let identity = this.identities.get(geohash);
    if (identity === undefined) {
      identity = deriveGeohashIdentity(this.geohashSeed, geohash);
      this.identities.set(geohash, identity);
    }
    return identity;
  }

  private presenceFor(geohash: string): GeohashPresence {
    let p = this.presenceByGeohash.get(geohash);
    if (p === undefined) {
      p = new GeohashPresence(
        { nostrPrivKey: this.identityFor(geohash).privKey },
        this.client,
      );
      this.presenceByGeohash.set(geohash, p);
    }
    return p;
  }

  // Resolve position and subscribe to every geo channel the user has joined.
  // Safe to call repeatedly; re-resolves location and re-subscribes only where
  // the geohash actually changed.
  async refresh(): Promise<void> {
    // Location may be null (denied or off). That only affects the named
    // channels, whose cell is derived from where the user is. Teleported
    // channels carry a fixed geohash and stay live regardless, so a missing fix
    // takes down only the named ones.
    const coords = await getCoarseLocation();
    this.coords = coords;

    const joined = useChatStore.getState().channels.filter(isGeoChannel);

    // Drop subscriptions for channels the user has since left.
    for (const channel of [...this.subscriptions.keys()]) {
      if (!joined.includes(channel)) this.leaveCell(channel);
    }

    for (const channel of joined) {
      const geohash = this.resolveGeohash(channel, coords);
      if (geohash === null) {
        // A named channel with no location fix: it runs BLE-only, so make sure
        // it isn't left subscribed to a stale cell from before permission went.
        if (this.channelGeohash.has(channel)) this.leaveCell(channel);
        continue;
      }
      if (this.channelGeohash.get(channel) === geohash) continue; // unchanged

      // New cell (moved, or first resolve): the old cell's traffic is no
      // longer ours.
      this.leaveCell(channel);
      this.channelGeohash.set(channel, geohash);
      this.subscribeChannel(channel, geohash);
    }

    // Decided here, once, from the state that actually exists, rather than
    // started as a side effect of a cell changing. Leaving every location
    // channel would otherwise leave a heartbeat timer running forever with
    // nothing to announce into.
    if (this.foreground && this.broadcastableCells().length > 0) {
      this.startPresenceHeartbeat();
    } else {
      this.stopPresenceHeartbeat();
    }

    // Every subscribe and unsubscribe above has landed, so this is the one place
    // the answer is settled. Publishing per-channel instead would flap through
    // "not listening anywhere" on the way past a cell change.
    this.publishLiveCells();
  }

  // Reopen every live cell subscription against the relay set as it stands now.
  // relaysForGeohash is read per publish, but a subscription reads it only as it
  // opens, so without this the two split: messages go out on a relay nothing is
  // listening to, and keep arriving from one no longer published to. bitchat
  // reconciles its live relay connections on the same event.
  //
  // Not folded into refresh(), which skips a channel whose geohash is unchanged.
  // Here the geohash is always unchanged and the relays are what moved.
  applyRelayChange(): void {
    for (const channel of [...this.subscriptions.keys()]) {
      const geohash = this.channelGeohash.get(channel);
      if (geohash === undefined) continue;
      // Note authors go with the subscription and repopulate as it replays.
      // Restoring them would be worse: rememberNoteAuthor re-arms the deletion
      // filter only for an author it has not seen.
      this.unsubscribeChannel(channel);
      this.channelGeohash.set(channel, geohash);
      this.subscribeChannel(channel, geohash);
    }
  }

  // The geohash a joined channel should subscribe to right now. Teleported
  // channels use their fixed key geohash; named channels derive it from the
  // current position, or null when there is no fix (BLE-only).
  private resolveGeohash(
    channel: string,
    coords: Coords | null,
  ): string | null {
    const manual = manualGeohashOf(channel);
    if (manual !== null) return isValidGeohash(manual) ? manual : null;
    if (coords === null) return null;
    const precision = GEO_CHANNEL_PRECISION[channel];
    if (precision === undefined) return null;
    return encodeGeohash(coords.lat, coords.lng, precision);
  }

  // The relays carrying a given geohash cell, chosen from the cell's CENTER so
  // every participant converges on the same set. bitchat selects relays
  // exactly this way, so routing geohash traffic through these rather than the
  // default DM pool is what makes location channels interoperate.
  //
  // Public for the channel info sheet, which lists the cell's relays. Keyed on
  // the geohash, not the channel, because the sheet reads a teleported cell off
  // the channel name (manualGeohashOf) before refresh() has filled
  // channelGeohash.
  //
  // Returns GEO_RELAY_COUNT relays plus any custom ones, so up to
  // GEO_RELAY_COUNT + MAX_CUSTOM_RELAYS. That total is exactly NostrClient's
  // per-call ceiling, which is what keeps the count shown in the info sheet
  // equal to the count actually contacted.
  relaysForGeohash(geohash: string): string[] {
    const nearest = this.relayDirectory.closestRelaysToGeohash(
      geohash,
      decodeGeohash,
      GEO_RELAY_COUNT,
    );
    const { geoRelayDiscovery, customRelays } = useSettingsStore.getState();
    return mergeGeoRelays(
      nearest,
      customRelays,
      geoRelayDiscovery,
      GEO_RELAY_COUNT,
    );
  }

  // The geohash this channel currently resolves to, or null when location is
  // unavailable (in which case the channel is BLE-only).
  geohashFor(channel: string): string | null {
    return this.channelGeohash.get(channel) ?? null;
  }

  // The named location channel (#city etc.) whose current cell equals `geohash`,
  // or null. Lets the teleport flow redirect to a channel the user is already
  // standing in rather than opening a duplicate teleported room for the same
  // cell. Mirrors bitchat, which clears teleport when the target matches one of
  // the device's own computed channels. Returns null with no location fix, since
  // then no named channel has a resolved cell to compare against.
  namedChannelForGeohash(geohash: string): string | null {
    for (const channel of Object.keys(GEO_CHANNEL_PRECISION)) {
      if (this.channelGeohash.get(channel) === geohash) return channel;
    }
    return null;
  }

  // Whether a position has been resolved. The UI uses this to explain that a
  // location channel is running BLE-only rather than leaving it silently local.
  get hasLocation(): boolean {
    return this.coords !== null;
  }

  // Publish the cells we are currently listening for geo DMs in.
  //
  // The per-cell DM inbox is opened per SUBSCRIBED channel, so leaving the
  // channel, or simply moving until the cell resolves elsewhere, ends it with
  // nothing said. Sending still works either way (the key is derived from the
  // cell, not from where we are standing), so this is the RECEIVING half, and it
  // is the half a conversation goes quiet on. A thread compares its own cell
  // against this to say so out loud.
  //
  // `null` when we have no position: with no fix, "not listening there" and
  // "no idea where we are" look the same, and only the first is worth telling
  // a thread about. Null says nothing, which is the honest answer.
  private publishLiveCells(): void {
    if (!this.hasLocation) {
      useMeshStateStore.getState().setLiveGeoCells(null);
      return;
    }
    const live: string[] = [];
    for (const [channel, cell] of this.channelGeohash) {
      if (this.dmSubscriptions.has(channel)) live.push(cell);
    }
    useMeshStateStore.getState().setLiveGeoCells(live);
  }

  // Publish a message to a geo channel's Nostr cell. Returns false when there
  // is no cell to publish to, so the caller knows the message went out over
  // BLE only. `onUndelivered` gets the signed event when no relay took it, for
  // a caller that will put it out again (republishOwnEvent).
  async publish(
    channel: string,
    text: string,
    msgId: string,
    onUndelivered?: (event: NostrEvent, geohash: string) => void,
  ): Promise<boolean> {
    const geohash = this.channelGeohash.get(channel);
    if (geohash === undefined) return false;
    const { event, delivered } = await this.presenceFor(
      geohash,
    ).publishChannelMessage(
      geohash,
      text,
      this.nickname,
      msgId,
      this.relaysForGeohash(geohash),
      // A teleported cell is one we are not standing in, so mark our posts
      // teleported, as bitchat's participant list reads them.
      isManualGeoChannel(channel),
      // Skip the publish attempt (and its timeout) when no relay is live, so an
      // offline send ferries to a gateway immediately instead of after ~8s.
      this.client.isConnected,
    );
    // bitchat names a location message by its event ID, reactions too.
    useChatStore.getState().setReactionID(channel, msgId, event.id);
    if (!delivered) {
      // No relay reachable directly. If a nearby peer bridges to the internet,
      // hand it our signed event to publish on our behalf. The BLE broadcast of
      // this same message still happened, so this is additive, not a failure.
      this.gateway?.uplink(event, geohash);
      onUndelivered?.(event, geohash);
    }
    return delivered;
  }

  // Put one of our own channel events out again, unchanged, so relays and
  // receivers that already hold it see the same event. Resolves whether a
  // relay accepted it.
  republishOwnEvent(event: NostrEvent, geohash: string): Promise<boolean> {
    return this.client
      .publish(
        event,
        this.relaysForGeohash(geohash),
        this.identityFor(geohash).privKey,
      )
      .then(
        () => true,
        () => false,
      );
  }

  // Everyone who has posted in this channel recently, newest first.
  //
  // Derived from actual messages rather than presence heartbeats on purpose:
  // presence is only broadcast at coarse precisions (privacy), so it cannot
  // populate a block- or neighborhood-level participant list, and "people who
  // spoke here" is a more honest definition of who is in a channel anyway.
  participantsFor(channel: string): GeoParticipant[] {
    const map = this.participants.get(channel);
    if (map === undefined) return [];
    const cutoff = Date.now() - PARTICIPANT_TTL_MS;
    return [...map.values()]
      .filter((p) => p.lastSeenMs >= cutoff && !isBlockedPubkey(p.pubkey))
      .sort((a, b) => {
        // People physically here first, teleported below them, matching
        // bitchat's list ordering; within each group, most recent first.
        if (a.teleported !== b.teleported) return a.teleported ? 1 : -1;
        return b.lastSeenMs - a.lastSeenMs;
      });
  }

  // ---- Presence heartbeat ----

  // Tell the cells we are in that somebody is here.
  //
  // Without this an Airhop user reads the participant count and never appears
  // in anyone else's, on Airhop or bitchat. A room that says "2 people" when
  // five are reading it is worse than no count, because people act on it.
  //
  // Three rules from the cross-platform spec:
  //
  //   * Coarse cells only (precision <= 5), enforced in geohash-presence.ts.
  //   * Each cell signs with its own derived key, so being in the city cell and
  //     the region cell cannot be linked to one person.
  //   * Cells within a round are spaced 2-5s apart. Distinct keys arriving in
  //     the same instant, round after round, group by timing alone.
  private heartbeatTimer: ReturnType<typeof setTimeout> | null = null;

  // Presence only while on screen. Position is re-read only on refresh, so a
  // pocketed phone would keep claiming a cell it left.
  private foreground = true;

  setForeground(foreground: boolean): void {
    if (this.foreground === foreground) return;
    this.foreground = foreground;
    if (foreground) void this.refresh();
    else this.stopPresenceHeartbeat();
  }

  private startPresenceHeartbeat(): void {
    if (this.heartbeatTimer !== null) return;
    const tick = (): void => {
      void this.broadcastPresenceRound();
      this.heartbeatTimer = setTimeout(tick, nextHeartbeatDelayMs());
    };
    this.heartbeatTimer = setTimeout(tick, nextHeartbeatDelayMs());
  }

  private stopPresenceHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      clearTimeout(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  // The cells we may announce presence into right now.
  //
  // A teleported cell is somewhere the user is NOT. Announcing presence there
  // would be a false statement about their location, which is worse than an
  // undercount, and the `t=teleport` marker on messages exists precisely
  // because the two are different things. Fine-grained cells are excluded by
  // mayBroadcastPresence; see geohash-presence.ts for why that restriction is the
  // feature rather than a limitation.
  private broadcastableCells(): string[] {
    const cells = [...this.channelGeohash.entries()]
      .filter(([channel]) => !isManualGeoChannel(channel))
      .filter(([channel]) =>
        mayBroadcastPresence(GEO_CHANNEL_PRECISION[channel] ?? 99),
      )
      .map(([, geohash]) => geohash);
    return [...new Set(cells)];
  }

  // One round: a heartbeat into every cell we may announce into.
  private async broadcastPresenceRound(): Promise<void> {
    const unique = this.broadcastableCells();
    for (let i = 0; i < unique.length; i++) {
      // Spacing inside a round: a plain timer rather than a scheduler, because
      // the round is a sequence rather than a set of independent jobs.
      if (i > 0) await sleep(decorrelationDelayMs());
      // The timer may have been canceled while we were spacing the round out.
      if (this.heartbeatTimer === null) return;
      await this.presenceFor(unique[i])
        .publishHeartbeat(unique[i], this.relaysForGeohash(unique[i]))
        .catch(() => {
          // Best-effort. Presence is a hint, and a relay that refuses one
          // heartbeat must not stop the next cell in the round.
        });
    }
  }

  stop(): void {
    this.stopPresenceHeartbeat();
    this.teardownAll();
    // The mesh is going down, so we are not listening anywhere and no longer
    // know whether we would be. Back to "cannot say" rather than "nowhere",
    // which would tell every location thread it had been left behind.
    useMeshStateStore.getState().setLiveGeoCells(null);
    this.presenceByGeohash.clear();
  }

  // ---- Board Nostr bridge ----

  // Mirror a geohash board post as a kind-1 location note so users who are
  // online (out of BLE range) see it. Signed with our per-cell identity and
  // published to the cell's relays. Returns the Nostr event id for a later
  // merged delete, or null when there is no relay to carry it.
  async publishBoardNote(
    geohash: string,
    content: string,
    nickname: string,
    // A number bridges a mesh board post (NIP-40 expiry, fades with the post).
    // `null` is a permanent, standalone note: no expiry tag, no mesh copy.
    expiresAtMs: number | null,
    urgent: boolean,
  ): Promise<string | null> {
    const relays = this.relaysForGeohash(geohash);
    if (relays.length === 0) return null;
    const tags: string[][] = [[TAG_GEOHASH, geohash]];
    if (nickname.length > 0) tags.push([TAG_NICKNAME, nickname]);
    // NIP-40: a bridged note fades in step with the board post's expiry. A
    // permanent note carries no expiration tag.
    if (expiresAtMs !== null) {
      tags.push([TAG_EXPIRATION, String(Math.floor(expiresAtMs / 1000))]);
    }
    if (urgent) tags.push([TAG_TOPIC, "urgent"]);
    try {
      const event = finalizeEvent(
        {
          kind: KIND_TEXT_NOTE,
          created_at: Math.floor(Date.now() / 1000),
          tags,
          content,
        },
        this.identityFor(geohash).privKey,
      );
      await this.client.publish(
        event,
        relays,
        this.identityFor(geohash).privKey,
      );
      // A permanent note has no mesh board post to render it locally, and our
      // own bridged copy is filtered out on receive, so add it optimistically:
      // the author sees their own note the moment it goes out.
      if (expiresAtMs === null) {
        useLocationNotesStore.getState().addNote({
          id: event.id,
          pubkey: event.pubkey,
          nickname: nickname.length > 0 ? nickname : undefined,
          content,
          isUrgent: urgent,
          geohash,
          createdAtMs: Date.now(),
          expiresAtMs: undefined,
        });
      }
      return event.id;
    } catch {
      return null;
    }
  }

  // Retract a previously bridged note with a NIP-09 deletion (kind 5), signed
  // by the same per-cell key that published it. Resolves whether a relay
  // accepted it, so a caller can try again rather than lose the retraction.
  //
  // The `g` tag is how bitchat finds it: it asks for deletions by cell
  // (`#g`), not by author, so one without the tag never reaches it.
  async deleteBoardNote(geohash: string, eventID: string): Promise<boolean> {
    const relays = this.relaysForGeohash(geohash);
    if (relays.length === 0) return false;
    try {
      const event = finalizeEvent(
        {
          kind: KIND_DELETION,
          created_at: Math.floor(Date.now() / 1000),
          tags: [
            ["e", eventID],
            [TAG_GEOHASH, geohash],
          ],
          content: "",
        },
        this.identityFor(geohash).privKey,
      );
      await this.client.publish(
        event,
        relays,
        this.identityFor(geohash).privKey,
      );
      return true;
    } catch {
      return false;
    }
  }

  // ---- Gateway carrier bridge ----

  // Publish a pre-signed Nostr event to a cell's relays. Used by an uplink
  // gateway to forward a mesh-only peer's toGateway carrier to the internet.
  publishCarriedEvent(event: NostrEvent, geohash: string): Promise<boolean> {
    return this.client.publish(event, this.relaysForGeohash(geohash)).then(
      () => true,
      () => false,
    );
  }

  // A location note that arrived via a mesh gateway (fromGateway), kept as
  // the cell's own note subscription would keep it, if the user is in that
  // cell. Verified and gated by the caller.
  ingestCarriedNote(event: NostrEvent, geohash: string): void {
    let channel: string | undefined;
    for (const [ch, gh] of this.channelGeohash) {
      if (gh === geohash) {
        channel = ch;
        break;
      }
    }
    if (channel === undefined) return;
    const self = this.identityFor(geohash).pubKeyHex;
    if (this.handleLocationNote(event, geohash, self)) {
      this.rememberNoteAuthor(channel, geohash, event.pubkey);
    }
  }

  // Render a geohash chat event that arrived via a mesh gateway (fromGateway),
  // exactly as the live Nostr subscription would, so a mesh-only user sees the
  // channel a nearby gateway is bridging. No-op unless the user is in a channel
  // resolving to the event's cell.
  ingestCarriedEvent(event: NostrEvent): void {
    const geohash = event.tags.find(([t]) => t === TAG_GEOHASH)?.[1];
    if (geohash === undefined) return;
    let channel: string | undefined;
    for (const [ch, gh] of this.channelGeohash) {
      if (gh === geohash) {
        channel = ch;
        break;
      }
    }
    if (channel === undefined) return;
    if (event.pubkey === this.identityFor(geohash).pubKeyHex) return; // own echo
    if (isBlockedPubkey(event.pubkey)) return;
    if (event.kind === KIND_PRESENCE || event.content.length === 0) return;

    const rawNick = event.tags.find(([t]) => t === TAG_NICKNAME)?.[1];
    const nickname = geohashDisplayName(event.pubkey, rawNick);
    this.trackParticipant(
      channel,
      event.pubkey,
      nickname,
      this.isTeleportEvent(event),
    );
    const sharedId = event.tags.find(([t]) => t === TAG_MESSAGE_ID)?.[1];
    const id =
      sharedId !== undefined && sharedId.length > 0
        ? sharedRowID(sharedId, event.content)
        : `geo-${event.id}`;
    // Flood-limited like the relay path: the carrier is unsigned, so anyone in
    // radio range can ferry fresh self-signed events at any rate.
    if (hasStoredMessage(channel, id)) {
      // Never hidden, but still judged; see SpamFilter.check.
      this.isSpam(event, id);
    } else if (
      !this.publicLimiter.allow(
        `nostr:${event.pubkey}`,
        publicContentKey(event.content),
        Date.now(),
      ) ||
      this.isSpam(event, id)
    ) {
      return;
    }
    useChatStore.getState().addMessage({
      id,
      channel,
      senderID: nostrId(event.pubkey),
      senderNickname: nickname,
      text: truncateToUtf8Bytes(event.content, MAX_INBOUND_MESSAGE_BYTES),
      timestampMs:
        Math.min(event.created_at, Math.floor(Date.now() / 1000)) * 1000,
      isMine: false,
    });
    // Also onto a radio copy filed first, which has no event ID of its own.
    useChatStore.getState().setReactionID(channel, id, event.id);
  }

  // The spam filter runs on backfill too: its buckets run on message time, so
  // an hour of history arriving at once is judged as it was sent.
  private isSpam(event: NostrEvent, rowID: string): boolean {
    return (
      this.spamFilter.check(
        `nostr:${event.pubkey}`,
        rowID,
        event.content,
        event.created_at * 1000,
      ) !== "allowed"
    );
  }

  // ---- Geohash direct messages ----

  // Whether this Nostr pubkey is someone we met in a location channel, i.e. the
  // caller must route a reply from our per-cell identity rather than our main
  // one. Returns the cell if so, and undefined for a peer who reached our
  // durable identity, where replying from it is the correct thing to do.
  //
  // Read from the persisted store rather than a field, so the answer is the same
  // on the first launch of a conversation and every one after it. The cell is
  // all that is needed: our per-cell key is derived from (seed, geohash), so we
  // can still write from it long after we have left the cell.
  geohashForGeoDmPeer(pubkey: string): string | undefined {
    return useChatStore.getState().geoDmCells[pubkey];
  }

  // Bind a participant's geohash pubkey to a cell, so tapping them in a channel
  // and sending first (before they message us) still routes correctly.
  // `displayName` is the `nick#last4` the channel rendered. Optional because a
  // geo DM carries no nickname: only the channel that introduced the two people
  // knows it, and only once they have posted there. Refused for a key whose
  // conversation lives elsewhere (livesElsewhere), which leaves the thread
  // on the identity it already has.
  registerGeoDmPeer(
    pubkey: string,
    geohash: string,
    displayName?: string,
  ): void {
    if (this.livesElsewhere(pubkey, geohash)) return;
    useChatStore.getState().setGeoDmCell(pubkey, geohash, displayName);
  }

  // Whether a key's conversation belongs somewhere a geo DM in `geohash` must
  // not reach: another cell, or a thread our main identity holds with it.
  // bitchat and Airhop derive a key per cell, so one key writing to two of our
  // identities is someone testing whether they are one person, and a reply in
  // the shared thread, sent from whichever key it is bound to, would say yes.
  // The first place wins. A thread folded away by a card exchange resolves
  // elsewhere and is not ours to guard.
  private livesElsewhere(pubkey: string, geohash: string): boolean {
    const chat = useChatStore.getState();
    const cell = chat.geoDmCells[pubkey];
    if (cell !== undefined) return cell !== geohash;
    const thread = dmChannel(nostrId(pubkey));
    return (
      chat.resolveChannel(thread) === thread &&
      (chat.messages[thread] ?? []).some((m) => m.isSystem !== true)
    );
  }

  // Send an end-to-end encrypted DM to a participant's per-geohash pubkey, from
  // our own per-geohash identity for that cell. Returns false when no relay is
  // live or the content is too long for one PrivateMessagePacket, as the main
  // identity's DM path does, so the caller's outbox keeps it queued.
  //
  // True is optimistic, as for any Nostr DM: no relay has answered yet.
  // `onRelayAnswer` hears whether one accepted it.
  //
  // The envelope carries a random sender ID and no recipient, never our mesh
  // peer ID: that ID does not rotate per cell, so it would let a correspondent
  // who meets us in two neighborhoods link the two.
  sendGeoDm(
    geohash: string,
    recipientPubkey: string,
    messageID: string,
    text: string,
    onRelayAnswer?: (accepted: boolean) => void,
  ): boolean {
    // The DM relays, not any relay: a geo DM goes to those alone.
    if (!this.client.isDMConnected) return false;
    const envelope = encodeBitchatDmEnvelope(null, null, messageID, text);
    if (envelope === null) return false;
    this.publishGeoWrap(geohash, recipientPubkey, envelope, onRelayAnswer);
    this.registerGeoDmPeer(recipientPubkey, geohash);
    return true;
  }

  // Hand our durable contact card to someone we met under a location-channel
  // pseudonym, so the two of us can keep talking once either of us moves.
  //
  // The one thing that can cross the gap per-cell identities create on purpose:
  // a cell key works only in its own cell, so both sides lose the thread as soon
  // as either one moves.
  //
  // It is the first thing to name us: the envelopes so far carried a random
  // sender ID (see sendGeoDm). The card holds our peer ID and the Noise, Ed25519
  // and durable Nostr keys, an identity they can verify, encrypt to and reach
  // anywhere.
  //
  // Never automatic, and never a reply to receiving one. It has to be a tap.
  //
  // Still written from our PER-CELL key, like every other message in this
  // conversation. The card in the payload is what discloses us; the envelope
  // around it stays pseudonymous, so a relay learns nothing new.
  sendContactCard(
    geohash: string,
    recipientPubkey: string,
    card: Uint8Array,
    onRejected?: () => void,
  ): void {
    this.publishGeoWrap(
      geohash,
      recipientPubkey,
      encodeBitchatCardEnvelope(null, null, card),
      (accepted) => {
        if (!accepted) onRejected?.();
      },
    );
    this.registerGeoDmPeer(recipientPubkey, geohash);
  }

  // Our per-cell Nostr key in `geohash`, which a contact card's proof binds.
  cellPubkeyFor(geohash: string): string {
    return this.identityFor(geohash).pubKeyHex;
  }

  // Flush queued read receipts for a geo-DM conversation when its thread opens,
  // each from the identity its message was sent to. A row gone since owes
  // nothing, and no other cell may answer for it. With no DM relay live they
  // stay queued, since a publish into a dead pool is lost.
  sendGeoReadReceipts(pubkey: string): void {
    if (!this.client.isDMConnected) return;
    const chat = useChatStore.getState();
    const rows =
      chat.messages[chat.resolveChannel(dmChannel(nostrId(pubkey)))] ?? [];
    for (const messageID of this.pendingGeoDmReadAcks.take(pubkey)) {
      const geohash = rows.find((m) => m.id === messageID)?.viaGeohash;
      if (geohash === undefined) continue;
      this.publishGeoWrap(
        geohash,
        pubkey,
        encodeBitchatAckEnvelope(
          null,
          null,
          NoisePayloadType.READ_RECEIPT,
          messageID,
        ),
      );
    }
  }

  // Owe a read receipt for a message already in a geo-DM thread, which only
  // the mesh layer's launch-time rebuild of unread rows needs.
  oweGeoReadReceipt(pubkey: string, messageID: string): void {
    this.pendingGeoDmReadAcks.add(pubkey, messageID);
  }

  // Forget receipts owed to conversations `keep` says are gone, deleted or
  // blocked, as the mesh layer does for its own queues.
  retainGeoReadReceipts(keep: (pubkey: string) => boolean): void {
    this.pendingGeoDmReadAcks.retain(keep);
  }

  // Forget receipts owed for messages disappearing messages removed, as the
  // mesh layer does for its own queues: nobody will read them here.
  forgetGeoReadReceipts(messageIDs: ReadonlySet<string>): void {
    this.pendingGeoDmReadAcks.forget(messageIDs);
  }

  // Gift-wrap `envelope` from our per-cell identity to `recipientPubkey` and
  // publish it to the default relays (matching bitchat's geo-DM transport).
  // `onAnswer` hears whether any relay accepted it; receipts pass none, since a
  // lost one has nothing to retry.
  private publishGeoWrap(
    geohash: string,
    recipientPubkey: string,
    envelope: string,
    onAnswer?: (accepted: boolean) => void,
  ): void {
    const identity = this.identityFor(geohash);
    const { event } = wrapDm(envelope, identity.privKey, recipientPubkey);
    // Signing in with the cell's key would tie the wrap to its sender.
    void this.client.publish(event, undefined, "throwaway").then(
      () => onAnswer?.(true),
      () => onAnswer?.(false),
    );
  }

  // Handle an inbound gift wrap on a cell's DM inbox.
  private handleGeoDm(event: NostrEvent, geohash: string): void {
    if (this.openedGiftWraps.has(event.id)) return;
    let dm: { content: string; senderPubkey: string; timestamp: number };
    try {
      dm = unwrapDm(
        event,
        this.identityFor(geohash).privKey,
        GEO_DM_LOOKBACK_SECONDS,
      );
    } catch {
      return;
    }
    this.openedGiftWraps.add(event.id);
    // Before the peer binding and before the delivery ack: a blocked person
    // must not learn we are here, and must not be able to reopen a thread the
    // block closed.
    if (isBlockedPubkey(dm.senderPubkey)) return;
    if (this.livesElsewhere(dm.senderPubkey, geohash)) return;
    const env = decodeBitchatEnvelope(dm.content);
    if (env === null) return;

    // Resolved, not assumed. Once a card exchange completes we fold this
    // pseudonymous thread into the durable one, but the other side only stops
    // using this rail when OUR card reaches them, and that is a relay round trip
    // away. Anything they send in between arrives here addressed to a name that
    // is now an alias, and writing to it directly would file the message in a
    // thread the user can no longer open. resolveChannel is exactly the contract
    // for "anything still holding the old name".
    const pseudonymous = dmChannel(nostrId(dm.senderPubkey));
    const channel = useChatStore.getState().resolveChannel(pseudonymous);
    // A geo DM carries no nickname. One recorded for the conversation is
    // current (trackParticipant); a first message takes the one their posts
    // in the cell carried.
    const name =
      useChatStore.getState().geoDmNames[dm.senderPubkey] ??
      this.nameIn(geohash, dm.senderPubkey);
    // Re-bound only while this is still a pseudonymous conversation. Completing
    // a card exchange deliberately drops the cell (once the thread is durable,
    // where we met is a location breadcrumb with nothing left to serve), and a
    // late message on the old rail must not quietly write it back. Nor may a
    // receipt, or a message the user's delete refused: deleting the thread
    // dropped the cell too. Written straight to the store: livesElsewhere
    // passed on arrival, and the row just filed would now read as a thread
    // our main identity holds.
    const bindCell = (): void => {
      if (channel === pseudonymous) {
        useChatStore.getState().setGeoDmCell(dm.senderPubkey, geohash, name);
      }
    };

    // A receipt is what the outbox entry waits for, as on every DM transport.
    if (env.type === NoisePayloadType.DELIVERED) {
      useChatStore
        .getState()
        .setMessageStatus(channel, env.messageID, "delivered", Date.now());
      useOutboxStore.getState().resolve(env.messageID);
      return;
    }
    if (env.type === NoisePayloadType.READ_RECEIPT) {
      useChatStore
        .getState()
        .setMessageStatus(channel, env.messageID, "read", Date.now());
      useOutboxStore.getState().resolve(env.messageID);
      return;
    }
    // They chose to tell us who they durably are. Accepting it is what turns a
    // conversation that dies when either of us moves into one that does not.
    //
    // No bubble and no receipt: a card is not a message. What the reader gets is
    // the system line the mesh layer writes once the card has actually been
    // accepted: saying "they shared their contact" for one that failed its
    // binding check would be worse than silence.
    if (env.type === NoisePayloadType.CONTACT_CARD) {
      if (env.body !== undefined) {
        // Before the card: completing the exchange drops the cell again.
        bindCell();
        this.gateway?.onContactCard(
          env.body,
          dm.senderPubkey,
          this.identityFor(geohash).pubKeyHex,
        );
      }
      return;
    }
    if (env.type !== NoisePayloadType.PRIVATE_MESSAGE) return;

    // bitchat's favorite notice is control text: acknowledged, never shown.
    if (isFavoriteControl(env.content)) {
      this.publishGeoWrap(
        geohash,
        dm.senderPubkey,
        encodeBitchatAckEnvelope(
          null,
          null,
          NoisePayloadType.DELIVERED,
          env.messageID,
        ),
      );
      return;
    }

    const held = useChatStore.getState().addMessage({
      id: env.messageID,
      channel,
      senderID: nostrId(dm.senderPubkey),
      senderNickname: name ?? geohashDisplayName(dm.senderPubkey),
      // The name they go by in the cell, which is what their screenshot notice
      // carries. Unknown until they have spoken in the channel, and until then
      // a notice stays an ordinary message.
      ...inboundText(env.content, name ?? ""),
      timestampMs: Math.min(dm.timestamp, Math.floor(Date.now() / 1000)) * 1000,
      isMine: false,
      viaGeohash: geohash,
    });

    // Acknowledge delivery now, even for a message the user's clear refused
    // (see addMessage). Only a row the user can open brings the thread and its
    // cell back, and owes a read receipt for when it opens.
    this.publishGeoWrap(
      geohash,
      dm.senderPubkey,
      encodeBitchatAckEnvelope(
        null,
        null,
        NoisePayloadType.DELIVERED,
        env.messageID,
      ),
    );
    if (!held) return;
    bindCell();
    useChatStore.getState().addChannel(channel);
    this.pendingGeoDmReadAcks.add(dm.senderPubkey, env.messageID);
  }

  // ---- Private ----

  private subscribeChannel(channel: string, geohash: string): void {
    const selfPubkey = this.identityFor(geohash).pubKeyHex;
    // A join replays an hour of history at once, which is not a flood. The
    // grace starts at the first event, not the subscribe, since relays can
    // take longer than it to connect (Tor, a cold start).
    let backfillUntilMs: number | null = null;

    const close = this.presenceFor(geohash).subscribeChannel(
      geohash,
      (event) => {
        // Gateway downlink: hand every inbound relay event to the mesh layer,
        // which rebroadcasts it to mesh-only peers when this device is a
        // gateway. Runs before the own-echo/membership gates below because a
        // gateway must relay events for the cell whether or not it renders
        // them, and even for cells it is only bridging.
        this.gateway?.onRelayEvent(event, geohash);
        // Ignore the echo of our own publishes; the sender already rendered
        // the message optimistically.
        if (event.pubkey === selfPubkey) return;
        // Only surface traffic for channels the user is still in.
        if (!useChatStore.getState().channels.includes(channel)) return;
        // Below the gateway hand-off above on purpose: we stop reading them,
        // we do not stop carrying their traffic for the rest of the cell.
        if (isBlockedPubkey(event.pubkey)) return;

        const rawNick = event.tags.find(([t]) => t === TAG_NICKNAME)?.[1];
        const nickname = geohashDisplayName(event.pubkey, rawNick);

        // Both chat (20000) and presence (20001) prove someone is in the cell.
        // Only a chat event can carry the teleport marker; presence never does,
        // nor a name, so it says nothing about theirs. Until the stored history
        // ends, an event counts from when it was posted: a post from 50
        // minutes ago is no sign they are here now.
        this.trackParticipant(
          channel,
          event.pubkey,
          event.kind === KIND_PRESENCE ? undefined : nickname,
          this.isTeleportEvent(event),
          backfillUntilMs === 0
            ? undefined
            : Math.min(event.created_at * 1000, Date.now()),
        );

        // Presence heartbeats carry no content: they update the participant
        // list only and must never render as an empty chat bubble.
        if (event.kind === KIND_PRESENCE || event.content.length === 0) return;

        // Prefer the sender-assigned cross-transport ID, bound to the text
        // (sharedRowID), so the BLE copy of this same message collapses into
        // one bubble. In a location channel both copies arrive, and the Nostr
        // one is signed with a per-geohash key, so without this the reader sees
        // the message twice, apparently from two different people. Falls back
        // to the Nostr event id, which still dedupes copies from several relays.
        const sharedId = event.tags.find(([t]) => t === TAG_MESSAGE_ID)?.[1];
        const id =
          sharedId !== undefined && sharedId.length > 0
            ? sharedRowID(sharedId, event.content)
            : `geo-${event.id}`;

        const nowMs = Date.now();
        backfillUntilMs ??= nowMs + BACKFILL_GRACE_MS;
        if (hasStoredMessage(channel, id)) {
          // Never hidden, but still judged; see SpamFilter.check.
          this.isSpam(event, id);
        } else if (
          (nowMs >= backfillUntilMs &&
            !this.publicLimiter.allow(
              `nostr:${event.pubkey}`,
              publicContentKey(event.content),
              nowMs,
            )) ||
          this.isSpam(event, id)
        ) {
          return;
        }

        useChatStore.getState().addMessage({
          id,
          channel,
          senderID: nostrId(event.pubkey),
          senderNickname: nickname,
          text: truncateToUtf8Bytes(event.content, MAX_INBOUND_MESSAGE_BYTES),
          // Clamp to now: a relay event may carry a future-dated created_at,
          // and without this it would sort ahead of real messages and stick to
          // the bottom of the thread.
          timestampMs:
            Math.min(event.created_at, Math.floor(Date.now() / 1000)) * 1000,
          isMine: false,
        });
        // Reactions name it by event ID, also on a radio copy filed first.
        useChatStore.getState().setReactionID(channel, id, event.id);
      },
      this.relaysForGeohash(geohash),
      () => {
        backfillUntilMs = 0;
      },
    );
    this.subscriptions.set(channel, close);

    // Per-cell direct-message inbox: gift wraps addressed to our geohash
    // identity. bitchat runs this on the DEFAULT relay set (not the geo-closest
    // ones), so we pass no relay list.
    const identity = this.identityFor(geohash);
    const dmClose = this.client.subscribe(
      [
        {
          kinds: [1059],
          "#p": [identity.pubKeyHex],
          since: giftWrapSince(GEO_DM_LOOKBACK_SECONDS),
        },
      ],
      (event) => this.handleGeoDm(event, geohash),
      undefined,
      undefined,
      identity.privKey,
    );
    this.dmSubscriptions.set(channel, () => dmClose.close());

    // Location-note feed: kind-1 notes tagged to this cell (standalone notes
    // and bitchat board posts bridged to Nostr) surface in the notices sheet.
    const notesClose = this.client.subscribe(
      [
        {
          kinds: [KIND_TEXT_NOTE],
          "#g": [geohash],
          since: Math.floor(Date.now() / 1000) - GEO_NOTE_LOOKBACK_SECONDS,
          limit: 200,
        },
      ],
      (event) => {
        // A gateway carries fresh notes onto the mesh for offline bitchat
        // phones, as their gateways do; never our own, which the mesh already
        // has as a board post.
        if (event.pubkey !== identity.pubKeyHex) {
          this.gateway?.onRelayEvent(event, geohash);
        }
        // Only an author whose note we KEPT is worth asking about: our own
        // bridged copies and notes tagged to a neighboring cell are both
        // dropped by handleLocationNote, and a deletion for either could never
        // apply to anything on screen.
        if (this.handleLocationNote(event, geohash, identity.pubKeyHex)) {
          this.rememberNoteAuthor(channel, geohash, event.pubkey);
        }
      },
      undefined,
      this.relaysForGeohash(geohash),
      identity.privKey,
    );
    this.noteSubscriptions.set(channel, () => notesClose.close());
  }

  // Note the author of a note we now hold, and rebuild this cell's deletion
  // subscription if that is somebody new.
  private rememberNoteAuthor(
    channel: string,
    geohash: string,
    pubkey: string,
  ): void {
    let authors = this.noteAuthors.get(channel);
    if (authors === undefined) {
      authors = new Set();
      this.noteAuthors.set(channel, authors);
    }
    const known = authors.has(pubkey);
    // Re-inserted even when known, so the set stays ordered by last-seen and
    // the trim below drops the stalest rather than an arbitrary 128. Only a
    // genuinely new author is worth a resubscribe.
    authors.delete(pubkey);
    authors.add(pubkey);
    // Bounded to what a filter can carry, so a busy cell cannot grow this
    // without limit for the life of the subscription.
    while (authors.size > MAX_DELETION_AUTHORS) {
      const oldest = authors.values().next();
      if (oldest.done === true) break;
      authors.delete(oldest.value);
    }
    if (known) return;
    const pending = this.deletionResubscribes.get(channel);
    if (pending !== undefined) return;
    this.deletionResubscribes.set(
      channel,
      setTimeout(() => {
        this.deletionResubscribes.delete(channel);
        // The cell may have been left, or moved, during the debounce.
        if (this.channelGeohash.get(channel) !== geohash) return;
        this.resubscribeDeletions(channel, geohash);
      }, DELETION_RESUBSCRIBE_DEBOUNCE_MS),
    );
  }

  // Deletions that can retract the notes on screen, asked for BY AUTHOR.
  //
  // Never a bare `{ kinds: [5], limit: 200 }` on the note subscription. With no
  // author, no tag and no `since` that requests every deletion event the relay
  // holds plus a standing feed of every new one. Five joined cells across five
  // geo relays apiece would pull thousands of events with nothing to do with this
  // app. Every one of them costs a SHA-256 and a schnorr verify inside
  // nostr-tools' socket handler, on the JS thread, before our handler is even
  // reached, which is enough to freeze the app on a fresh install with WiFi
  // on.
  //
  // Scoping by author loses nothing. handleNoteDeletion already refuses any
  // deletion not signed by the same key that signed the note (`e` tags are
  // free to write), so a deletion from an author we hold no note from could never
  // have applied. The relay filters it rather than the client paying for it
  // first.
  private resubscribeDeletions(channel: string, geohash: string): void {
    const close = this.deletionSubscriptions.get(channel);
    if (close !== undefined) {
      close();
      this.deletionSubscriptions.delete(channel);
    }
    const authors = [...(this.noteAuthors.get(channel) ?? [])];
    if (authors.length === 0) return;
    const deletionsClose = this.client.subscribe(
      [
        {
          kinds: [KIND_DELETION],
          authors,
          // A deletion older than the notes it could retract is unusable.
          since: Math.floor(Date.now() / 1000) - GEO_NOTE_LOOKBACK_SECONDS,
        },
      ],
      (event) => this.handleNoteDeletion(event),
      undefined,
      this.relaysForGeohash(geohash),
      this.identityFor(geohash).privKey,
    );
    this.deletionSubscriptions.set(channel, () => deletionsClose.close());
  }

  // Apply a NIP-09 deletion to the notes on screen. The authorship check is the
  // whole mechanism: `e` tags are free to write, so a deletion only counts for
  // events signed by the same key that signed the note.
  private handleNoteDeletion(event: NostrEvent): void {
    const notices = useLocationNotesStore.getState();
    // Flattened once per event rather than once per `e` tag. A deletion may
    // carry many, so rebuilding the whole cross-cell note list and rescanning it
    // for each one is work that grows with the product of the two.
    let held: { id: string; pubkey: string }[] | null = null;
    for (const [tag, value] of event.tags) {
      if (tag !== "e" || value === undefined) continue;
      held ??= Object.values(notices.notesByGeohash).flat();
      const target = held.find((n) => n.id === value);
      if (target === undefined || target.pubkey !== event.pubkey) continue;
      notices.removeNote(value);
    }
  }

  // Parse a kind-1 location note into the notices store. Our own bridged copy
  // is skipped: the signed board post already renders it, carrying urgency and
  // supporting merged deletion. A received note is never urgent (see
  // TAG_TOPIC); a bridged urgent post keeps its badge through the board copy,
  // which wins the merge in the notices sheet.
  //
  // Returns whether the note was kept, which is what decides whether its author
  // is worth watching for deletions. See rememberNoteAuthor.
  private handleLocationNote(
    event: NostrEvent,
    geohash: string,
    selfPubkey: string,
  ): boolean {
    if (event.pubkey === selfPubkey) return false;
    // Same rule as the channel: a block silences them on the board too.
    if (isBlockedPubkey(event.pubkey)) return false;
    const matched = event.tags.find(
      ([t, v]) => t === TAG_GEOHASH && v === geohash,
    );
    if (matched === undefined) return false;
    if (isPlaceFeedOnly(event)) return false;
    const expirationSec = event.tags.find(([t]) => t === TAG_EXPIRATION)?.[1];
    const expiresAtMs =
      expirationSec !== undefined
        ? parseNip40ExpirationMs(expirationSec)
        : null;
    const nickname = event.tags.find(([t]) => t === TAG_NICKNAME)?.[1];
    // The board wire limit, which is also the composer's, so one note is one
    // size whichever way it arrived.
    const content = truncateToUtf8Bytes(
      event.content,
      BoardWireConstants.CONTENT_MAX_BYTES,
    );
    // Clamp to now: a relay event may carry a future-dated created_at.
    const createdAtMs =
      Math.min(event.created_at, Math.floor(Date.now() / 1000)) * 1000;
    useLocationNotesStore.getState().addNote({
      id: event.id,
      pubkey: event.pubkey,
      nickname,
      content,
      isUrgent: false,
      geohash,
      createdAtMs,
      expiresAtMs:
        expiresAtMs !== null && expiresAtMs - Date.now() <= MAX_NOTE_EXPIRY_MS
          ? expiresAtMs
          : undefined,
    });
    // Log a live note on the bell + the room's board badge. Own notes are
    // already filtered above; the recency gate skips replayed history.
    if (Date.now() - createdAtMs <= ROOM_REPLAY_WINDOW_MS) {
      const channel =
        this.namedChannelForGeohash(geohash) ?? geohashChannel(geohash);
      // Same shape as the mesh board's bell entry in mesh-service. An absent
      // nickname is stored empty rather than resolved, so the bell renders
      // "someone" in the language being read now.
      useActivityStore.getState().record({
        id: event.id,
        channel,
        isDM: false,
        senderID: event.pubkey,
        senderNickname: nickname ?? "",
        // The note is the author's own words and is stored as written. Only the
        // sentence around it belongs to Airhop.
        ...systemPreview("notif.notice", { content }),
        timestampMs: createdAtMs,
        kind: "notice",
        geohash,
      });
    }
    return true;
  }

  private unsubscribeChannel(channel: string): void {
    const close = this.subscriptions.get(channel);
    if (close !== undefined) {
      close();
      this.subscriptions.delete(channel);
    }
    const dmClose = this.dmSubscriptions.get(channel);
    if (dmClose !== undefined) {
      dmClose();
      this.dmSubscriptions.delete(channel);
    }
    const notesClose = this.noteSubscriptions.get(channel);
    if (notesClose !== undefined) {
      notesClose();
      this.noteSubscriptions.delete(channel);
    }
    const deletionsClose = this.deletionSubscriptions.get(channel);
    if (deletionsClose !== undefined) {
      deletionsClose();
      this.deletionSubscriptions.delete(channel);
    }
    const resubscribe = this.deletionResubscribes.get(channel);
    if (resubscribe !== undefined) {
      clearTimeout(resubscribe);
      this.deletionResubscribes.delete(channel);
    }
    // Dropped with the subscription: the authors belong to the cell that was
    // just left, and carrying them into the next one would ask its relays for
    // deletions by people who never posted there.
    this.noteAuthors.delete(channel);
    this.channelGeohash.delete(channel);
  }

  // Unsubscribing, plus forgetting who spoke there. Separate from
  // unsubscribeChannel because applyRelayChange reopens the same cell, whose
  // people are still the ones in it.
  private leaveCell(channel: string): void {
    this.unsubscribeChannel(channel);
    this.participants.delete(channel);
  }

  private teardownAll(): void {
    for (const channel of [...this.subscriptions.keys()]) {
      this.leaveCell(channel);
    }
  }

  // The `nick#last4` someone last posted under in `geohash`, if they have
  // spoken there lately.
  private nameIn(geohash: string, pubkey: string): string | undefined {
    for (const [channel, cell] of this.channelGeohash) {
      if (cell !== geohash) continue;
      const name = this.participants.get(channel)?.get(pubkey)?.nickname;
      if (name !== undefined) return name;
    }
    return undefined;
  }

  // `nickname` is the name a chat event carried, undefined for presence,
  // which keeps the last one. `seenAtMs` is when they were there: the post's
  // own time for replayed history.
  private trackParticipant(
    channel: string,
    pubkey: string,
    nickname: string | undefined,
    teleported = false,
    seenAtMs = Date.now(),
  ): void {
    let map = this.participants.get(channel);
    if (map === undefined) {
      map = new Map();
      this.participants.set(channel, map);
    }
    // Pruned as it grows rather than only filtered on read, so a busy cell
    // holds its last few minutes of speakers, not everyone it ever heard.
    // Pruned by arrival, so a name heard in the replay still names a DM.
    const nowMs = Date.now();
    const cutoff = nowMs - PARTICIPANT_TTL_MS;
    for (const [key, p] of map) {
      if (p.heardAtMs < cutoff) map.delete(key);
    }
    const prev = map.get(pubkey);
    // History replays in no set order, so an older post changes nothing.
    const newer = prev === undefined || seenAtMs >= prev.lastSeenMs;
    // Re-inserted so the map stays in order of last heard, and the cap drops
    // whoever has been quiet longest.
    map.delete(pubkey);
    map.set(pubkey, {
      pubkey,
      nickname:
        (newer ? nickname : undefined) ??
        prev?.nickname ??
        geohashDisplayName(pubkey),
      lastSeenMs: newer ? seenAtMs : prev.lastSeenMs,
      teleported: newer ? teleported : prev.teleported,
      heardAtMs: nowMs,
    });
    for (const key of map.keys()) {
      if (map.size <= MAX_PARTICIPANTS_PER_CHANNEL) break;
      map.delete(key);
    }
    if (nickname === undefined || !newer) return;
    // Someone we have a conversation with renamed: the thread follows. Only
    // while it is pseudonymous; a finished card exchange clears the cell, and
    // with it this.
    const cell = useChatStore.getState().geoDmCells[pubkey];
    if (cell !== undefined) {
      useChatStore.getState().setGeoDmCell(pubkey, cell, nickname);
    }
  }

  // Whether an event was published with a teleport marker (["t","teleport"]).
  // Only meaningful on chat events; presence heartbeats never carry it.
  private isTeleportEvent(event: NostrEvent): boolean {
    return event.tags.some(([t, v]) => t === "t" && v === "teleport");
  }
}
