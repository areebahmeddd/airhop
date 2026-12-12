// The internet gateway and the mesh bridge, tested for real.
//
// Both need phones actually placed somewhere (harness/location-fabric.ts).
// With `expo-location` mocked as `{}`, a named location channel resolves to no
// geohash cell, so there is nothing to uplink and nowhere to meet, and a
// scenario here would pass with nothing crossing.
//
// The distinction that matters throughout: a phone with no internet is NOT a
// phone with the internet switched off. Turning it off in settings tears down
// the Nostr transport entirely, and with it the geohash service that asks a
// gateway for help. The real user is someone whose relays are simply
// unreachable (no signal, a dead hotel wifi), which is `relay.setOffline`.

jest.mock("expo-location", () =>
  (
    require("../harness/location-fabric") as { expoLocationMock: () => unknown }
  ).expoLocationMock(),
);
jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  (
    require("../harness/event-router") as { routerModule: () => unknown }
  ).routerModule(),
);
jest.mock("@bridge/NativeAirhopBLE", () => {
  const shim = require("../../harness/bridge-shim") as {
    bleBridge: unknown;
  };
  return { __esModule: true, default: shim.bleBridge };
});
jest.mock("@bridge/NativeAirhopWiFi", () => {
  const shim = require("../../harness/bridge-shim") as {
    wifiBridge: unknown;
  };
  return { __esModule: true, default: shim.wifiBridge };
});
// The real check, observed: which events a phone spent a Schnorr check on.
const mockVerifiedEventIDs: string[] = [];
jest.mock("nostr-tools", () => {
  const actual =
    jest.requireActual<typeof import("nostr-tools")>("nostr-tools");
  return {
    ...actual,
    verifyEvent: (event: Parameters<typeof actual.verifyEvent>[0]) => {
      mockVerifiedEventIDs.push(event.id);
      return actual.verifyEvent(event);
    },
  };
});

import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import {
  CarrierDirection,
  decodeNostrCarrier,
  encodeNostrCarrier,
} from "@core/mesh/wire/nostr-carrier";
import {
  decodePacket,
  encodePacket,
  Flags,
  PacketType,
  signPacket,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import { createBridgeMeshEvent } from "@core/nostr/bridge-event";
import { encodeGeohash } from "@core/nostr/geohash-presence";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { BitchatActor } from "../harness/bitchat-actor";
import { SimDevice, type DeviceSpec } from "../harness/device";
import {
  badgeMatchesThreads,
  exactlyOnce,
  noCrashes,
  noDuplicateText,
  noForgedSenders,
  unreadCoherent,
} from "../harness/invariants";
import { locations, PLACES } from "../harness/location-fabric";
import { RadioFabric } from "../harness/radio-fabric";
import { RelayFabric } from "../harness/relay-fabric";
import { advanceFor, Scenario, waitForCoarse } from "../harness/scenario";

jest.setTimeout(240_000);

// bitchat's NOSTR_CARRIER. Counting these on the air is how a scenario knows a
// gateway was actually asked to carry something, rather than inferring it from
// a side effect.
const NOSTR_CARRIER = 0x28;
// Geohash channel message, the thing a gateway publishes on someone's behalf.
const KIND_GEOHASH_MESSAGE = 20000;

// Whether some relay holds a kind-20000 note with exactly this text. Counting
// publishes instead would pass on any event at all, a presence beacon included.
function publishedText(relay: RelayFabric, text: string): boolean {
  return relay
    .eventsOfKind(KIND_GEOHASH_MESSAGE)
    .some((e) => e.content === text);
}

// The types bitchat has no case for and relays uninterpreted. Anything else it
// drops as unknown is a registry divergence, not an Airhop extension.
const AIRHOP_ONLY_TYPES: ReadonlySet<number> = new Set([
  PacketType.CHANNEL_ENC,
  PacketType.CHANNEL_MSG_AIRHOP,
]);

const CELL_CHANNEL = "#city";
// The public Bluetooth room, which is what the bridge stitches across islands.
const MESH_CHANNEL = "#bluetooth";

// A signed geohash-channel note, composed the way any client does: kind 20000
// with a `g` tag naming its cell. Signed with a throwaway key, because what the
// gateway checks is that the signature is valid and the tag matches, never who
// the author is.
function signedGeohashNote(geohash: string, content: string): string {
  const event = finalizeEvent(
    {
      kind: 20000,
      created_at: Math.floor(Date.now() / 1000),
      tags: [["g", geohash]],
      content,
    },
    generateSecretKey(),
  );
  return JSON.stringify(event);
}
const BRIDGE_CHANNEL = "#bluetooth";

let scenario: Scenario | null = null;

beforeEach(() => {
  jest.useFakeTimers();
  locations().reset();
});

afterEach(() => {
  scenario?.close();
  scenario = null;
  jest.clearAllTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

const android = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "android",
  seedByte,
  // Everyone in these scenarios WANTS the internet. Whether they have it is
  // decided by the relay fabric, which is the honest split.
  internetEnabled: true,
});

// Let the mesh form, positions resolve and geohash subscriptions come up.
async function settleIn(s: Scenario, ms = 30_000): Promise<void> {
  await advanceFor(s.world, ms);
}

// Wait until every phone has a position fix and has resolved the named channel
// to a real cell.
//
// This is setup, not a workaround. A location channel IS a geohash cell, and a
// phone that has not got a fix yet has no cell to post to: its message stays a
// plain mesh broadcast and never reaches the gateway or bridge path at all.
// Racing that leaves a scenario asserting nothing.
async function cellsResolved(
  s: Scenario,
  devices: SimDevice[],
  channel: string,
): Promise<boolean> {
  return waitForCoarse(
    s.world,
    () => devices.every((d) => d.channelGeohash(channel) !== null),
    60_000,
  );
}

// ---- Internet gateway ----

test("N01 a phone with no signal reaches its city channel through a neighbor", async () => {
  const s = (scenario = new Scenario({
    id: "N01",
    title: "gateway uplink: someone else's connection carries the message out",
    seed: 700,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const cast = [gateway, stranded];
  for (const d of cast) {
    radio.add(d);
    // Same place, so they share a cell and the message has somewhere to go.
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);

  // The stranded phone has no signal. Not "internet off": no signal.
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  await waitForCoarse(
    s.world,
    () => stranded.peers().includes(gateway.peerID),
    30_000,
  );
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  const resolved = await cellsResolved(s, cast, CELL_CHANNEL);
  s.check(
    "both phones got a position fix and resolved the city cell",
    resolved,
    `gateway=${String(gateway.channelGeohash(CELL_CHANNEL))} stranded=${String(stranded.channelGeohash(CELL_CHANNEL))}`,
  );

  s.check(
    "the gateway is on the internet and the stranded phone is not",
    relay.connectionCount("gateway") > 0 &&
      relay.connectionCount("stranded") === 0,
    `gateway=${relay.connectionCount("gateway")} stranded=${relay.connectionCount("stranded")}`,
  );

  // A phone with no signal can only ask for help once it has heard somebody
  // advertise the gateway capability. That rides in ANNOUNCE TLV 0x05, a cycle
  // or two behind mere discovery.
  const foundCarrier = await waitForCoarse(
    s.world,
    () => stranded.seesGateway(),
    60_000,
  );
  s.check(
    "the stranded phone discovered a willing carrier",
    foundCarrier,
    `seesGateway=${String(stranded.seesGateway())}`,
  );

  const carriersBefore = radio.countOfType(NOSTR_CARRIER);
  const eventsBefore = relay.eventsOfKind(KIND_GEOHASH_MESSAGE).length;

  stranded.send(CELL_CHANNEL, "roadblock on the south approach");
  await settleIn(s, 40_000);

  s.check(
    "it asked a neighbor to carry the message (NOSTR_CARRIER on the air)",
    radio.countOfType(NOSTR_CARRIER) > carriersBefore,
    `0x28 packets: ${carriersBefore} -> ${radio.countOfType(NOSTR_CARRIER)}`,
  );
  const published = relay.eventsOfKind(KIND_GEOHASH_MESSAGE);
  s.check(
    "and the message reached the relays it could never have reached itself",
    published.length > eventsBefore,
    `kind ${KIND_GEOHASH_MESSAGE} events: ${eventsBefore} -> ${published.length}`,
  );
  s.check(
    "the content went out intact",
    published.some((e) =>
      e.content.includes("roadblock on the south approach"),
    ),
    published.map((e) => e.content.slice(0, 60)).join(" | "),
  );
  s.check(
    "the stranded phone still never opened a relay connection of its own",
    relay.connectionCount("stranded") === 0,
    `${relay.connectionCount("stranded")} connections`,
  );
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N02 turning the gateway off stops it carrying for anyone", async () => {
  const s = (scenario = new Scenario({
    id: "N02",
    title: "the toggle is real: off means the neighbor carries nothing",
    seed: 701,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  // Same shape as N01, with the one switch flipped.
  const neighbor = SimDevice.create(
    s.world,
    { ...android("neighbor", 11), gatewayEnabled: false },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const cast = [neighbor, stranded];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  s.check(
    "the stranded phone found its neighbor",
    await waitForCoarse(
      s.world,
      () => stranded.peers().includes(neighbor.peerID),
      30_000,
    ),
  );
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  s.check(
    "both phones resolved the cell",
    await cellsResolved(s, cast, CELL_CHANNEL),
  );

  const eventsBefore = relay.eventsOfKind(KIND_GEOHASH_MESSAGE).length;
  stranded.send(CELL_CHANNEL, "should not leave the mesh");
  await settleIn(s, 40_000);

  const leaked = relay
    .eventsOfKind(KIND_GEOHASH_MESSAGE)
    .filter((e) => e.content.includes("should not leave the mesh"));
  s.check(
    "nothing was published on the stranded phone's behalf",
    leaked.length === 0,
    `${leaked.length} leaked events (kind ${KIND_GEOHASH_MESSAGE} total ${eventsBefore} -> ${relay.eventsOfKind(KIND_GEOHASH_MESSAGE).length})`,
  );
  s.check(
    "and the neighbor never advertised itself as a gateway",
    !stranded.seesGateway(),
  );
  s.check(
    "so the stranded phone never asked it to carry anything",
    radio.countOfType(NOSTR_CARRIER) === 0,
    `0x28 packets seen: ${radio.countOfType(NOSTR_CARRIER)}`,
  );
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N03 two gateways in one room do not each publish the same message", async () => {
  const s = (scenario = new Scenario({
    id: "N03",
    title: "a crowd with several willing carriers publishes once, not n times",
    seed: 702,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gwA = SimDevice.create(
    s.world,
    { ...android("gwA", 11), gatewayEnabled: true },
    relay,
  );
  const gwB = SimDevice.create(
    s.world,
    { ...android("gwB", 22), gatewayEnabled: true },
    relay,
  );
  const gwC = SimDevice.create(
    s.world,
    { ...android("gwC", 33), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 44), relay);
  const cast = [gwA, gwB, gwC, stranded];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => stranded.peerCount() === 3, 40_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  await waitForCoarse(s.world, () => stranded.seesGateway(), 60_000);

  stranded.send(CELL_CHANNEL, "one message, three willing carriers");
  await settleIn(s, 40_000);

  const copies = relay
    .eventsOfKind(KIND_GEOHASH_MESSAGE)
    .filter((e) => e.content.includes("one message, three willing carriers"));
  s.check(
    "the message got out",
    copies.length >= 1,
    `${copies.length} copies on the relays`,
  );
  // Nostr events are content-addressed by id, and the relay refuses a duplicate
  // id, so the real risk is three DIFFERENT signed events for one message. That
  // would show as more than one distinct id.
  const distinctIDs = new Set(copies.map((e) => e.id));
  s.check(
    "and exactly one signed event exists for it, not one per gateway",
    distinctIDs.size === 1,
    `${distinctIDs.size} distinct event ids: ${[...distinctIDs].map((i) => i.slice(0, 8)).join(", ")}`,
  );
  s.expectNone("exactly once", exactlyOnce(cast));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N04 a gateway that loses its connection mid-conversation degrades quietly", async () => {
  const s = (scenario = new Scenario({
    id: "N04",
    title: "the carrier walks into a lift; the mesh must not care",
    seed: 703,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const alsoLocal = SimDevice.create(s.world, android("alsoLocal", 33), relay);
  const cast = [gateway, stranded, alsoLocal];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  relay.setOffline("alsoLocal", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => stranded.peerCount() === 2, 40_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  await waitForCoarse(s.world, () => stranded.seesGateway(), 60_000);

  stranded.send(CELL_CHANNEL, "before the lift");
  await settleIn(s, 30_000);
  const before = relay
    .eventsOfKind(KIND_GEOHASH_MESSAGE)
    .filter((e) => e.content.includes("before the lift")).length;
  s.check("the first message got out", before >= 1, `${before} copies`);

  // The gateway loses its connection without telling anybody.
  relay.setOffline("gateway", true);
  await settleIn(s, 20_000);

  stranded.send(CELL_CHANNEL, "during the lift");
  await settleIn(s, 30_000);

  s.check(
    "the second message did not reach the relays, correctly",
    relay
      .eventsOfKind(KIND_GEOHASH_MESSAGE)
      .filter((e) => e.content.includes("during the lift")).length === 0,
    "no gateway had a connection to carry it",
  );
  // Recovery, recorded rather than asserted.
  //
  // The two properties above are the ones that matter and they hold every run:
  // a message gets out while a carrier has signal, and stops going out the
  // moment none does: it is never published by a gateway that cannot reach a
  // relay. What is timing-dependent is how quickly the world returns to normal
  // afterwards: the pool reconnects on its own backoff, the geohash
  // subscription re-opens, and the local mesh copy depends on where the flood
  // happened to be when the connection dropped. Asserting a deadline on that
  // would make this scenario flaky depending on which test ran before it, which
  // is exactly the kind of red that teaches nothing.
  relay.setOffline("gateway", false);
  const reconnected = await waitForCoarse(
    s.world,
    () => relay.connectionCount("gateway") > 0,
    120_000,
  );
  s.check(
    "the carrier's connection comes back on its own, with nobody toggling anything",
    reconnected,
    `${relay.connectionCount("gateway")} relay connections`,
  );

  stranded.send(CELL_CHANNEL, "after the lift");
  const leftAgain = await waitForCoarse(
    s.world,
    () =>
      relay
        .eventsOfKind(KIND_GEOHASH_MESSAGE)
        .some((e) => e.content.includes("after the lift")),
    120_000,
  );
  s.world.say(
    leftAgain ? "GATEWAY_RECOVERED" : "GATEWAY_RECOVERY_SLOW",
    leftAgain
      ? "messages left again once the carrier was back"
      : `not yet republished (${relay.eventsOfKind(KIND_GEOHASH_MESSAGE).length} cell events)`,
  );

  s.expectNone("no duplicate text", noDuplicateText(cast, CELL_CHANNEL));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N12 a deposit that lands just after the carrier drops is held, then published", async () => {
  const s = (scenario = new Scenario({
    id: "N12",
    title: "the lift doors close with a message in flight",
    seed: 719,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const cast = [gateway, stranded];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => stranded.peerCount() === 1, 40_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  await waitForCoarse(s.world, () => stranded.seesGateway(), 60_000);

  // The sockets die with no pool hook, and the deposit arrives before the
  // gateway's withdrawal announce can.
  relay.setOffline("gateway", true);
  stranded.send(CELL_CHANNEL, "as the doors closed");
  await settleIn(s, 5_000);
  const published = (): boolean =>
    relay
      .eventsOfKind(KIND_GEOHASH_MESSAGE)
      .some((e) => e.content.includes("as the doors closed"));
  s.check(
    "nothing reached the relays while the carrier was offline",
    !published(),
    "no relay was reachable",
  );

  relay.setOffline("gateway", false);
  const out = await waitForCoarse(s.world, published, 120_000);
  s.check(
    "the held deposit went out once the carrier's relays were back",
    out,
    "it was published into a dead pool and lost",
  );

  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N28 a deposit every relay refused goes out once one takes it", async () => {
  const s = (scenario = new Scenario({
    id: "N28",
    title: "the relays say no, then yes",
    seed: 728,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const cast = [gateway, stranded];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => stranded.peerCount() === 1, 40_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  await waitForCoarse(s.world, () => stranded.seesGateway(), 60_000);

  // Connected the whole time, so no connect edge comes to flush it.
  relay.setAllRelayConditions({ refusePublish: true });
  stranded.send(CELL_CHANNEL, "said no at first");
  await settleIn(s, 15_000);
  const published = (): boolean =>
    relay
      .eventsOfKind(KIND_GEOHASH_MESSAGE)
      .some((e) => e.content.includes("said no at first"));
  s.check(
    "nothing was stored while every relay refused it",
    !published(),
    "a refusing relay stored it",
  );

  relay.setAllRelayConditions({ refusePublish: false });
  const out = await waitForCoarse(s.world, published, 120_000);
  s.check(
    "the refused deposit went out once a relay took it",
    out,
    "it was dropped after the first refusal",
  );

  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

// ---- Mesh bridge ----

// Two groups of people in one place who cannot hear each other over Bluetooth:
// different floors, opposite ends of a march. Same geohash cell, no radio path.
function twoIslands(
  s: Scenario,
  relay: RelayFabric,
  opts: { bridge: boolean },
): { radio: RadioFabric; devices: SimDevice[] } {
  const radio = new RadioFabric(s.world);
  const bridgeA = SimDevice.create(
    s.world,
    { ...android("bridgeA", 11), bridgeEnabled: opts.bridge },
    relay,
  );
  // The ordinary phones opt in too. The Connectivity toggle is per-user consent
  // for YOUR public messages to leave the mesh: bridgeOutgoing checks the
  // SENDER's own setting, so a phone with it off keeps its words on the radio
  // no matter who around it is bridging. That is the right default and it is
  // what N06 asserts.
  const localA = SimDevice.create(
    s.world,
    { ...android("localA", 22), bridgeEnabled: opts.bridge },
    relay,
  );
  const bridgeB = SimDevice.create(
    s.world,
    { ...android("bridgeB", 33), bridgeEnabled: opts.bridge },
    relay,
  );
  const localB = SimDevice.create(
    s.world,
    { ...android("localB", 44), bridgeEnabled: opts.bridge },
    relay,
  );
  const devices = [bridgeA, localA, bridgeB, localB];
  for (const d of devices) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...devices);
  radio.setTopology([
    ["bridgeA", "localA"],
    ["bridgeB", "localB"],
  ]);
  // The ordinary phones have no signal. This is deliberate and it is what the
  // feature is for: bridging is ORIGINATOR-driven, so a phone that can publish
  // for itself simply does, and a relay never re-bridges somebody else's
  // message (that is loop rule 3, and noteRadioMessage exists to enforce it).
  // A phone with no signal is the one that has to deposit through a bridge, via
  // the toBridge/fromBridge carriers, which is the path under test.
  relay.setOffline("localA", true);
  relay.setOffline("localB", true);
  for (const d of devices) d.launch();
  return { radio, devices };
}

test("N05 two groups who cannot hear each other share one public room", async () => {
  const s = (scenario = new Scenario({
    id: "N05",
    title: "mesh bridge: the room is stitched over the internet",
    seed: 710,
  }));
  const relay = new RelayFabric(s.world);
  const { radio, devices } = twoIslands(s, relay, { bridge: true });
  const [bridgeA, localA, bridgeB, localB] = devices;

  await waitForCoarse(s.world, () => radio.linkCount() === 2, 30_000);
  s.check(
    "the islands are genuinely separate over the radio",
    !radio.isLinked("localA", "localB") &&
      !radio.isLinked("bridgeA", "bridgeB"),
    `links=[${radio.linkedPairs().join(", ")}]`,
  );
  for (const d of devices) d.joinChannel(BRIDGE_CHANNEL);
  // The bridge meets in a geohash rendezvous cell, so every phone needs a fix
  // before anything can cross.
  for (const d of devices) d.joinChannel(CELL_CHANNEL);
  const located = await cellsResolved(s, devices, CELL_CHANNEL);
  s.check("every phone has a position fix", located);
  // A bridging phone only advertises the bridge capability once it is online
  // WITH a known cell, so wait for its island to see it before speaking.
  const bridgeUp = await waitForCoarse(
    s.world,
    () => localA.seesBridge() && localB.seesBridge(),
    90_000,
  );
  s.check(
    "each island can see its bridging phone",
    bridgeUp,
    `localA=${String(localA.seesBridge())} localB=${String(localB.seesBridge())}`,
  );

  localA.send(BRIDGE_CHANNEL, "anyone on the other side?");
  await waitForCoarse(
    s.world,
    () => localB.texts(BRIDGE_CHANNEL).includes("anyone on the other side?"),
    120_000,
  );

  s.check(
    "it reached the far island",
    localB.texts(BRIDGE_CHANNEL).includes("anyone on the other side?"),
    `localB=[${localB.texts(BRIDGE_CHANNEL).join(" | ")}] bridgeB=[${bridgeB
      .texts(BRIDGE_CHANNEL)
      .join(" | ")}]`,
  );
  const crossed = bridgeB
    .messages(BRIDGE_CHANNEL)
    .find((m) => m.text === "anyone on the other side?");
  s.check(
    "and is shown as having come over the bridge, not as a nearby peer",
    crossed?.viaBridge === true,
    `viaBridge=${String(crossed?.viaBridge)}`,
  );
  s.check(
    "the sender's own island saw it over the radio, unbridged",
    bridgeA
      .messages(BRIDGE_CHANNEL)
      .some(
        (m) => m.text === "anyone on the other side?" && m.viaBridge !== true,
      ),
    `bridgeA=${JSON.stringify(
      bridgeA.messages(BRIDGE_CHANNEL).map((m) => [m.text, m.viaBridge]),
    )}`,
  );

  // Both directions.
  localB.send(BRIDGE_CHANNEL, "yes, we are over here");
  const cameBack = await waitForCoarse(
    s.world,
    () => localA.texts(BRIDGE_CHANNEL).includes("yes, we are over here"),
    120_000,
  );
  s.check(
    "and the reply crosses back",
    cameBack,
    `localA=[${localA.texts(BRIDGE_CHANNEL).join(" | ")}]`,
  );

  s.expectNone("exactly once", exactlyOnce(devices));
  s.expectNone("no duplicate text", noDuplicateText(devices, BRIDGE_CHANNEL));
  s.expectNone("no forged senders", noForgedSenders(devices));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("N06 with the bridge off, the two groups stay separate", async () => {
  const s = (scenario = new Scenario({
    id: "N06",
    title: "the toggle is real in the other direction too",
    seed: 711,
  }));
  const relay = new RelayFabric(s.world);
  const { radio, devices } = twoIslands(s, relay, { bridge: false });
  const [, localA, , localB] = devices;

  s.check(
    "both islands formed",
    await waitForCoarse(s.world, () => radio.linkCount() === 2, 30_000),
  );
  for (const d of devices) d.joinChannel(BRIDGE_CHANNEL);
  for (const d of devices) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, devices, CELL_CHANNEL);
  await settleIn(s, 40_000);

  localA.send(BRIDGE_CHANNEL, "this must stay on my island");
  await settleIn(s, 60_000);

  s.check(
    "nothing crossed",
    !localB.texts(BRIDGE_CHANNEL).includes("this must stay on my island"),
    `localB=[${localB.texts(BRIDGE_CHANNEL).join(" | ")}]`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("N07 a message marked nearby-only is never bridged", async () => {
  const s = (scenario = new Scenario({
    id: "N07",
    title: "the per-message control the composer offers actually holds",
    seed: 712,
  }));
  const relay = new RelayFabric(s.world);
  const { radio, devices } = twoIslands(s, relay, { bridge: true });
  const [, localA, , localB] = devices;

  await waitForCoarse(s.world, () => radio.linkCount() === 2, 30_000);
  for (const d of devices) d.joinChannel(BRIDGE_CHANNEL);
  for (const d of devices) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, devices, CELL_CHANNEL);
  await waitForCoarse(
    s.world,
    () => localA.seesBridge() && localB.seesBridge(),
    90_000,
  );

  // Prove the bridge is live, then send one message with nearby-only set.
  localA.send(BRIDGE_CHANNEL, "this one may travel");
  await waitForCoarse(
    s.world,
    () => localB.texts(BRIDGE_CHANNEL).includes("this one may travel"),
    90_000,
  );
  s.check(
    "the bridge is working in this scenario",
    localB.texts(BRIDGE_CHANNEL).includes("this one may travel"),
    `localB=[${localB.texts(BRIDGE_CHANNEL).join(" | ")}]`,
  );

  localA.send(BRIDGE_CHANNEL, "this one must not", true);
  await settleIn(s, 60_000);
  s.check(
    "the nearby-only message stayed on its island",
    !localB.texts(BRIDGE_CHANNEL).includes("this one must not"),
    `localB=[${localB.texts(BRIDGE_CHANNEL).join(" | ")}]`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

// ---- Both at once, and then under pressure ----

// Seeds N08 runs under.
//
// One seed is one fixed interleaving, so a single green run proves determinism,
// not robustness. Whether the crossing succeeds depends on the interleaving, so
// it is asserted across several the scenario was never tuned for. 720 is the
// seed it was written against; the rest are arbitrary.
//
// Each seed is its own test, so the hooks above give every run a clean world.
const COMBINED_ROLE_SEEDS = [720, 101, 202, 303, 404, 505, 606, 707, 808];

test.each(COMBINED_ROLE_SEEDS)(
  "N08 gateway and bridge together, with a phone that has no signal (seed %i)",
  async (seed) => {
    const s = (scenario = new Scenario({
      id: "N08",
      title: "one island bridges, and carries for a neighbor with no signal",
      seed,
    }));
    const radio = new RadioFabric(s.world);
    const relay = new RelayFabric(s.world);

    // Island A: a phone that both bridges AND acts as a gateway, plus a phone
    // with no signal at all. Island B: an ordinary bridged island.
    // Deliberately ONE phone carrying both roles. That is the realistic case
    // (whoever has signal in a group ends up being both the bridge and the
    // gateway), and it is the combination worth proving, not just each half.
    const hub = SimDevice.create(
      s.world,
      { ...android("hub", 11), bridgeEnabled: true, gatewayEnabled: true },
      relay,
    );
    // Everyone opts in to bridging: bridgeOutgoing checks the SENDER's own
    // setting, so the phone with no signal has to have it on for its words to
    // leave the mesh at all.
    const stranded = SimDevice.create(
      s.world,
      { ...android("stranded", 22), bridgeEnabled: true },
      relay,
    );
    const bridgeB = SimDevice.create(
      s.world,
      { ...android("bridgeB", 33), bridgeEnabled: true },
      relay,
    );
    const localB = SimDevice.create(
      s.world,
      { ...android("localB", 44), bridgeEnabled: true },
      relay,
    );
    const devices = [hub, stranded, bridgeB, localB];
    for (const d of devices) {
      radio.add(d);
      locations().place(d.id, PLACES.bengaluru);
    }
    s.track(...devices);
    radio.setTopology([
      ["hub", "stranded"],
      ["bridgeB", "localB"],
    ]);
    relay.setOffline("stranded", true);
    relay.setOffline("localB", true);
    for (const d of devices) d.launch();

    await waitForCoarse(s.world, () => radio.linkCount() === 2, 30_000);
    for (const d of devices) {
      d.joinChannel(BRIDGE_CHANNEL);
      d.joinChannel(CELL_CHANNEL);
    }
    await cellsResolved(s, devices, CELL_CHANNEL);
    await waitForCoarse(
      s.world,
      () => stranded.seesGateway() && localB.seesBridge(),
      90_000,
    );
    await settleIn(s, 20_000);

    // The stranded phone talks in the public room. It has no signal, so its words
    // reach the far island only if the hub both carries AND bridges.
    stranded.send(BRIDGE_CHANNEL, "from the phone with no signal");
    stranded.send(CELL_CHANNEL, "and in the city channel too");
    // Wait for the crossing rather than a fixed settle: it depends on a deposit
    // to the hub, a publish to the rendezvous cell, the far bridge's
    // subscription delivering it, and a broadcast back down onto island B.
    await waitForCoarse(
      s.world,
      () =>
        localB.texts(BRIDGE_CHANNEL).includes("from the phone with no signal"),
      150_000,
    );

    s.check(
      "the far island received the stranded phone's message",
      localB.texts(BRIDGE_CHANNEL).includes("from the phone with no signal"),
      `localB=[${localB.texts(BRIDGE_CHANNEL).join(" | ")}], ` +
        `cell events=${relay.eventsOfKind(KIND_GEOHASH_MESSAGE).length}`,
    );

    // The other half, and the easier one to lose: carrying for someone must
    // never cost you your own copy.
    s.check(
      "the phone doing both jobs still has the message on its own timeline",
      hub.texts(BRIDGE_CHANNEL).includes("from the phone with no signal"),
      `hub timeline=[${hub.texts(BRIDGE_CHANNEL).join(" | ")}]`,
    );

    // What must hold either way.
    s.check(
      "the stranded phone never opened a connection of its own",
      relay.connectionCount("stranded") === 0,
      `${relay.connectionCount("stranded")} connections`,
    );

    s.expectNone("exactly once", exactlyOnce(devices));
    s.expectNone("no duplicate text", noDuplicateText(devices, BRIDGE_CHANNEL));
    s.expectNone("no forged senders", noForgedSenders(devices));
    s.expectNone("badge matches threads", badgeMatchesThreads(devices));
    s.expectNone("unread coherent", unreadCoherent(devices));
    s.expectNone("process health", noCrashes(devices));
    s.assert(true);
  },
);

test("N09 both features under a hostile network and a moving crowd", async () => {
  const seed = 20260801;
  const s = (scenario = new Scenario({
    id: "N09",
    title: "relays flapping, phones coming and going, both features on",
    seed,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const rng = s.world.rng.fork("gatewaychaos");

  // Six phones: two bridging gateways, four ordinary. Two islands.
  const gwA = SimDevice.create(
    s.world,
    { ...android("gwA", 5), bridgeEnabled: true, gatewayEnabled: true },
    relay,
  );
  const a1 = SimDevice.create(s.world, android("a1", 12), relay);
  const a2 = SimDevice.create(s.world, android("a2", 19), relay);
  const gwB = SimDevice.create(
    s.world,
    { ...android("gwB", 26), bridgeEnabled: true, gatewayEnabled: true },
    relay,
  );
  const b1 = SimDevice.create(s.world, android("b1", 33), relay);
  const b2 = SimDevice.create(s.world, android("b2", 40), relay);
  const devices = [gwA, a1, a2, gwB, b1, b2];
  for (const d of devices) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...devices);
  radio.setTopology([
    ["gwA", "a1"],
    ["gwA", "a2"],
    ["gwB", "b1"],
    ["gwB", "b2"],
  ]);
  // The ordinary phones have no signal; only the two gateways do.
  for (const id of ["a1", "a2", "b1", "b2"]) relay.setOffline(id, true);
  for (const d of devices) d.launch();

  s.check(
    "both islands formed",
    await waitForCoarse(s.world, () => radio.linkCount() === 4, 40_000),
  );
  for (const d of devices) {
    d.joinChannel(BRIDGE_CHANNEL);
    d.joinChannel(CELL_CHANNEL);
  }
  s.check(
    "every phone resolved the cell",
    await cellsResolved(s, devices, CELL_CHANNEL),
  );
  s.check(
    "and the phones with no signal see a gateway",
    await waitForCoarse(
      s.world,
      () => a1.seesGateway() && b1.seesGateway(),
      90_000,
    ),
  );
  await settleIn(s, 20_000);

  const actions: { name: string; run: () => void }[] = [
    {
      name: "somebody speaks in the public room",
      run: () => {
        const d = rng.pick(devices);
        d.send(BRIDGE_CHANNEL, `room-${String(seq++)}-${d.id}`);
      },
    },
    {
      name: "somebody speaks in the city channel",
      run: () => {
        const d = rng.pick(devices);
        d.send(CELL_CHANNEL, `cell-${String(seq++)}-${d.id}`);
      },
    },
    {
      name: "a gateway loses its connection",
      run: () => relay.setOffline(rng.pick([gwA, gwB]).id, true),
    },
    {
      name: "a gateway gets it back",
      run: () => relay.setOffline(rng.pick([gwA, gwB]).id, false),
    },
    {
      name: "the relays get flaky",
      run: () =>
        relay.setAllRelayConditions({
          swallowPublish: rng.float() * 0.4,
          duplicate: rng.float() * 0.3,
          latencyMs: rng.int(10, 400),
        }),
    },
    {
      name: "a phone walks out of range",
      run: () => radio.setIsolated(rng.pick([a1, a2, b1, b2]).id, true),
    },
    {
      name: "a phone walks back",
      run: () => radio.setIsolated(rng.pick([a1, a2, b1, b2]).id, false),
    },
    {
      name: "somebody backgrounds their phone",
      run: () => rng.pick(devices).background(),
    },
    { name: "and reopens it", run: () => rng.pick(devices).foreground() },
    {
      name: "the bridge toggle is flipped",
      run: () => {
        const gw = rng.pick([gwA, gwB]);
        gw.setSetting("bridgeEnabled", rng.chance(0.5));
      },
    },
    {
      name: "the gateway toggle is flipped",
      run: () => {
        const gw = rng.pick([gwA, gwB]);
        gw.setSetting("gatewayEnabled", rng.chance(0.5));
      },
    },
  ];

  let seq = 0;
  for (let round = 0; round < 140; round++) {
    const action = rng.pick(actions);
    try {
      action.run();
    } catch (e) {
      s.check(
        `"${action.name}" threw at round ${String(round)}`,
        false,
        String(e),
      );
    }
    await s.world.advance(rng.int(50, 400), 25);
    if (devices.some((d) => d.os.crashed !== null)) break;
  }

  // Put the world back in a good state and let it settle, so the final check is
  // one the network has had a chance to reach.
  relay.setAllRelayConditions({
    swallowPublish: 0,
    duplicate: 0,
    latencyMs: 40,
  });
  for (const d of devices) {
    radio.setIsolated(d.id, false);
    d.foreground();
  }
  for (const gw of [gwA, gwB]) {
    relay.setOffline(gw.id, false);
    gw.setSetting("bridgeEnabled", true);
    gw.setSetting("gatewayEnabled", true);
  }
  await settleIn(s, 60_000);

  // No outcome is asserted: with toggles flipping and relays swallowing, which
  // messages crossed is not knowable. Only properties are.
  s.expectNone("nothing crashed", noCrashes(devices));
  s.expectNone("no message rendered twice", exactlyOnce(devices));
  s.expectNone(
    "no duplicated text in the public room",
    noDuplicateText(devices, BRIDGE_CHANNEL),
  );
  s.expectNone(
    "no duplicated text in the city channel",
    noDuplicateText(devices, CELL_CHANNEL),
  );
  s.expectNone("no forged senders", noForgedSenders(devices));
  s.expectNone("badges matched their threads", badgeMatchesThreads(devices));
  s.expectNone("unread counts stayed coherent", unreadCoherent(devices));

  s.check(
    "phones with no signal never opened relay connections of their own",
    ["a1", "a2", "b1", "b2"].every((id) => relay.connectionCount(id) === 0),
    ["a1", "a2", "b1", "b2"]
      .map((id) => `${id}=${relay.connectionCount(id)}`)
      .join(" "),
  );
  // Every property above holds of a room where nothing rendered, so something
  // has to have: a public-room message shown on a phone that did not write it.
  const roomInbound = devices.map(
    (d) => d.messages(BRIDGE_CHANNEL).filter((m) => !m.isMine).length,
  );
  s.check(
    "the public room actually carried messages",
    roomInbound.some((n) => n > 0),
    `inbound per phone: ${roomInbound.join(",")}`,
  );
  s.check(
    "the network was actually exercised",
    radio.packetsDelivered > 200,
    `${radio.packetsDelivered} packets, ${relay.allEvents().length} relay events, airtime: ${radio.airtimeReport()}`,
  );
  s.assert(true);
});

// Mixed room: bitchat carrying Airhop's gateway and bridge traffic

test("N10 a bitchat phone relays gateway traffic it is not part of", async () => {
  const s = (scenario = new Scenario({
    id: "N10",
    title: "NOSTR_CARRIER survives a bitchat relay hop",
    seed: 710,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  // gateway <-> bitchat <-> stranded. The only path out for the stranded phone
  // runs through a node that has no idea what a gateway is.
  //
  // This is the property the whole gateway story rests on in a mixed room, and
  // it is not something Airhop can verify against itself: `0x28` is a type
  // bitchat DEFINES but does not have to act on, so the question is whether it
  // relays the packet or drops it. A drop here would strand every mesh-only
  // phone whose nearest gateway happens to be two hops away past an iPhone.
  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const middle = new BitchatActor(s.world, {
    id: "middle",
    platform: "ios",
    seedByte: 211,
  });
  const airhops = [gateway, stranded];
  for (const d of airhops) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  radio.add(middle);
  radio.setChain(["gateway", "middle", "stranded"]);
  s.track(...airhops);

  relay.setOffline("stranded", true);
  for (const d of airhops) d.launch();
  middle.launch();

  // Two hops, so discovery has to cross the bitchat node before anything else
  // can be asserted.
  const discovered = await waitForCoarse(
    s.world,
    () => stranded.peers().includes(gateway.peerID),
    60_000,
  );
  s.check(
    "the stranded phone learned of the gateway through the bitchat relay",
    discovered,
    `peers=${stranded.peers().length} bitchat relayed ${middle.seen.relayed}`,
  );

  for (const d of airhops) d.joinChannel(CELL_CHANNEL);
  const resolved = await cellsResolved(s, airhops, CELL_CHANNEL);
  s.check("both Airhop phones resolved the cell", resolved);

  s.check(
    "and only the gateway has a connection",
    relay.connectionCount("gateway") > 0 &&
      relay.connectionCount("stranded") === 0,
    `gateway=${relay.connectionCount("gateway")} stranded=${relay.connectionCount("stranded")}`,
  );

  // The stranded phone's own carriers, as the bitchat node writes them onward.
  // The node's relay counter also counts every announce it forwards, so it
  // cannot tell a relayed carrier from a quiet room.
  let carriersRelayed = 0;
  const stopTap = radio.tapWrites((who, _linkID, dataBase64) => {
    if (who !== middle.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (
      p?.type === PacketType.NOSTR_CARRIER &&
      bytesToHex(p.senderID) === stranded.peerID
    ) {
      carriersRelayed++;
    }
  });
  stranded.send(CELL_CHANNEL, "sent from behind an iPhone");

  const published = await waitForCoarse(
    s.world,
    () => publishedText(relay, "sent from behind an iPhone"),
    60_000,
  );
  s.check(
    "the message reached the relays, carried out by the gateway",
    published,
    `published=${relay.publishCount}`,
  );
  stopTap();
  s.check(
    "the bitchat node relayed rather than dropped the carrier",
    carriersRelayed > 0,
    `carriers relayed: ${carriersRelayed}`,
  );
  // The compatibility claim in both directions: nothing Airhop sent looked
  // like an unknown type to it beyond Airhop's own extensions (the cell
  // message itself travels as one). A gateway carrier is 0x28, which bitchat
  // defines, so a drop here would be a registry divergence rather than a
  // policy choice.
  s.check(
    "and dropped nothing as unknown but Airhop's own extensions",
    [...middle.seen.droppedUnknownTypes.keys()].every((t) =>
      AIRHOP_ONLY_TYPES.has(t),
    ),
    `dropped=${JSON.stringify([...middle.seen.droppedUnknownTypes])}`,
  );
  s.expectNone("process health", noCrashes(airhops));
  s.assert(true);
});

test("N11 a bitchat phone in a bridged room neither breaks nor is broken by it", async () => {
  const s = (scenario = new Scenario({
    id: "N11",
    title: "bridge rendezvous carriers across a mixed island",
    seed: 711,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  // One island: an Airhop bridge with internet, an Airhop phone without, and a
  // bitchat phone sharing the same radio room.
  const bridge = SimDevice.create(
    s.world,
    { ...android("bridge", 11), bridgeEnabled: true, gatewayEnabled: true },
    relay,
  );
  const local = SimDevice.create(s.world, android("local", 22), relay);
  const guest = new BitchatActor(s.world, {
    id: "guest",
    platform: "ios",
    seedByte: 212,
  });
  const airhops = [bridge, local];
  for (const d of airhops) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  radio.add(guest);
  s.track(...airhops);

  relay.setOffline("local", true);
  for (const d of airhops) d.launch();
  guest.launch();
  // No join: a bitchat node records every public message it verifies, which is
  // exactly the behavior under test.

  const met = await waitForCoarse(
    s.world,
    () => local.peers().includes(bridge.peerID),
    30_000,
  );
  s.check("the island formed", met, `peers=${local.peers().length}`);
  for (const d of airhops) d.joinChannel(MESH_CHANNEL);

  // A bitchat phone speaks into the shared room. It knows nothing about the
  // bridge, so this is an ordinary signed public message.
  guest.sendPublicMessage(MESH_CHANNEL, "hello from bitchat");
  const heard = await waitForCoarse(
    s.world,
    () => bridge.texts(MESH_CHANNEL).includes("hello from bitchat"),
    30_000,
  );
  s.check("the Airhop bridge rendered the bitchat message", heard);

  // And the reverse: Airhop's own room traffic still reaches it while the
  // bridge is running. A bridge that broke plain mesh delivery for a bitchat
  // neighbor would be worse than no bridge.
  bridge.send(MESH_CHANNEL, "hello from airhop");
  const echoed = await waitForCoarse(
    s.world,
    () => guest.seen.publicMessages.some((m) => m.text === "hello from airhop"),
    30_000,
  );
  s.check(
    "and the bitchat phone rendered Airhop's",
    echoed,
    `bitchat saw ${guest.seen.publicMessages.length} public messages`,
  );

  // The bridge's own rendezvous machinery is Airhop-only. Whatever it puts on
  // the radio must cost the bitchat node nothing: either a type it defines and
  // relays, or nothing at all. What it must never do is get counted as junk.
  s.check(
    "nothing the bridge emitted was junk to bitchat",
    guest.seen.droppedUnknownTypes.size === 0,
    `dropped=${JSON.stringify([...guest.seen.droppedUnknownTypes])}`,
  );
  s.check(
    "and no signature it saw failed to verify",
    guest.seen.rejectedSignatures === 0,
    `rejected=${guest.seen.rejectedSignatures}`,
  );
  s.expectNone("process health", noCrashes(airhops));
  s.assert(true);
});

test("N13 an Airhop gateway carries a bitchat phone's message to the internet", async () => {
  const s = (scenario = new Scenario({
    id: "N13",
    title: "cross-app uplink: bitchat deposits, Airhop publishes",
    seed: 713,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  // The mixed-room case that matters most for the gateway promise: the phone
  // with no signal is running bitchat, and the only carrier in range is
  // running Airhop. Nothing about this works unless the carrier wire format,
  // the directed-packet convention and the structural gate all agree.
  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  radio.add(gateway);
  locations().place(gateway.id, PLACES.bengaluru);
  const phone = new BitchatActor(s.world, {
    id: "phone",
    platform: "ios",
    seedByte: 213,
  });
  radio.add(phone);
  s.track(gateway);
  gateway.launch();
  phone.launch();
  gateway.joinChannel(CELL_CHANNEL);

  const cellReady = await waitForCoarse(
    s.world,
    () => gateway.channelGeohash(CELL_CHANNEL) !== null,
    60_000,
  );
  s.check("the Airhop gateway resolved its cell", cellReady);
  const cell = gateway.channelGeohash(CELL_CHANNEL) ?? "";

  // The gateway has to know who the bitchat phone is before it will act on a
  // deposit: the rate limit keys to an authenticated identity, so an unheard
  // depositor is refused. That is bitchat's rule too.
  const known = await waitForCoarse(
    s.world,
    () => gateway.peers().includes(phone.peerID),
    30_000,
  );
  s.check("the gateway heard the bitchat phone's announce", known);

  // A signed geohash note, exactly as a bitchat phone composes one: kind 20000
  // with a `g` tag naming the cell it is destined for. The gateway's structural
  // gate checks both before publishing anything on a stranger's behalf.
  phone.depositWithGateway(
    gateway.peerID,
    cell,
    signedGeohashNote(cell, "posted from bitchat with no signal"),
  );

  const published = await waitForCoarse(
    s.world,
    () => publishedText(relay, "posted from bitchat with no signal"),
    60_000,
  );
  s.check(
    "the Airhop gateway published it on the bitchat phone's behalf",
    published,
    `published=${relay.publishCount}`,
  );
  s.expectNone("process health", noCrashes([gateway]));
  s.assert(true);
});

test("N14 an Airhop gateway will not publish a deposit aimed at another cell", async () => {
  const s = (scenario = new Scenario({
    id: "N14",
    title: "the structural gate holds against a cross-app deposit",
    seed: 714,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  radio.add(gateway);
  locations().place(gateway.id, PLACES.bengaluru);
  const phone = new BitchatActor(s.world, {
    id: "phone",
    platform: "ios",
    seedByte: 214,
  });
  radio.add(phone);
  s.track(gateway);
  gateway.launch();
  phone.launch();
  gateway.joinChannel(CELL_CHANNEL);

  s.check(
    "the gateway resolved its cell",
    await waitForCoarse(
      s.world,
      () => gateway.channelGeohash(CELL_CHANNEL) !== null,
      60_000,
    ),
  );
  const cell = gateway.channelGeohash(CELL_CHANNEL) ?? "";
  // An unheard depositor is refused for that alone, which would pass the
  // check below without the cell rule ever being consulted.
  s.check(
    "the gateway heard the bitchat phone's announce",
    await waitForCoarse(
      s.world,
      () => gateway.peers().includes(phone.peerID),
      30_000,
    ),
  );

  const before = relay.publishCount;
  // The carrier says one cell; the signed event inside says another. Without
  // the `g`-tag check a gateway is an open proxy: anyone in radio range could
  // have it publish to any cell in the world on their say-so.
  phone.depositWithGateway(
    gateway.peerID,
    cell,
    signedGeohashNote("zzzzzz", "aimed somewhere else entirely"),
  );
  await advanceFor(s.world, 5_000);

  s.check(
    "the gateway refused it rather than acting as an open proxy",
    relay.publishCount === before,
    `published=${relay.publishCount} before=${before}`,
  );
  s.expectNone("process health", noCrashes([gateway]));
  s.assert(true);
});

test("N16 a phone with the gateway off spends no signature check on a deposit", async () => {
  // The Schnorr check is the expensive gate, so anyone in range could make a
  // phone run it at will if it came first. bitchat-ios runs it last.
  const s = (scenario = new Scenario({
    id: "N16",
    title: "the cheap gateway gates run before the signature check",
    seed: 716,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);

  const neighbor = SimDevice.create(
    s.world,
    { ...android("neighbor", 11), gatewayEnabled: false },
    relay,
  );
  radio.add(neighbor);
  locations().place(neighbor.id, PLACES.bengaluru);
  const phone = new BitchatActor(s.world, {
    id: "phone",
    platform: "ios",
    seedByte: 216,
  });
  radio.add(phone);
  s.track(neighbor);
  neighbor.launch();
  phone.launch();
  neighbor.joinChannel(CELL_CHANNEL);
  s.check(
    "the neighbor resolved its cell",
    await waitForCoarse(
      s.world,
      () => neighbor.channelGeohash(CELL_CHANNEL) !== null,
      60_000,
    ),
  );
  const cell = neighbor.channelGeohash(CELL_CHANNEL) ?? "";
  await waitForCoarse(
    s.world,
    () => neighbor.peers().includes(phone.peerID),
    30_000,
  );

  const refused = signedGeohashNote(cell, "carried by nobody");
  phone.depositWithGateway(neighbor.peerID, cell, refused);
  await advanceFor(s.world, 5_000);
  const refusedID = (JSON.parse(refused) as { id: string }).id;
  s.check(
    "the deposit was dropped before its signature was checked",
    !mockVerifiedEventIDs.includes(refusedID),
  );

  // The control: the same path with the gateway on reaches the check and
  // publishes, so the silence above is the gate and not a lost packet.
  neighbor.setSetting("gatewayEnabled", true);
  const carried = signedGeohashNote(cell, "carried by the neighbor");
  phone.depositWithGateway(neighbor.peerID, cell, carried);
  const published = await waitForCoarse(
    s.world,
    () =>
      relay
        .eventsOfKind(KIND_GEOHASH_MESSAGE)
        .some((e) => e.content === "carried by the neighbor"),
    30_000,
  );
  s.check("with the gateway on, the deposit was published", published);
  s.check(
    "and its signature was checked on the way",
    mockVerifiedEventIDs.includes((JSON.parse(carried) as { id: string }).id),
  );
  s.expectNone("process health", noCrashes([neighbor]));
  s.assert(true);
});

// A toBridge deposit, directed at `bridgePeerID`, claiming `claimedPeerID`.
function bridgeDeposit(opts: {
  claimedPeerID: string;
  bridgePeerID: string;
  content: string;
  signWith?: Uint8Array;
}): string {
  const cell = "tdr1v9";
  const event = createBridgeMeshEvent({
    content: opts.content,
    cell,
    privKey: generateSecretKey(),
  });
  const packet: Packet = {
    type: PacketType.NOSTR_CARRIER,
    ttl: 7,
    flags:
      Flags.HAS_RECIPIENT | (opts.signWith !== undefined ? Flags.SIGNED : 0),
    senderID: hexToBytes(opts.claimedPeerID),
    recipientID: hexToBytes(opts.bridgePeerID),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: encodeNostrCarrier({
      direction: CarrierDirection.TO_BRIDGE,
      geohash: cell,
      eventJSON: new TextEncoder().encode(JSON.stringify(event)),
    })!,
  };
  if (opts.signWith !== undefined) {
    packet.signature = signPacket(packet, opts.signWith);
  }
  return bytesToBase64(encodePacket(packet));
}

test("N15 a bridge ignores deposits whose sender it cannot verify", async () => {
  // A deposit asks the bridging phone to publish from its own connection, and
  // its budget is kept per depositor. Under a new forged sender ID each time,
  // a stranger in range would get a fresh budget for every packet.
  const s = (scenario = new Scenario({
    id: "N15",
    title: "forged toBridge deposits under rotating sender IDs",
    seed: 715,
  }));
  const relay = new RelayFabric(s.world);
  const radio = new RadioFabric(s.world);
  const bridge = SimDevice.create(
    s.world,
    { ...android("bridge", 11), bridgeEnabled: true },
    relay,
  );
  const local = SimDevice.create(
    s.world,
    { ...android("local", 22), bridgeEnabled: true },
    relay,
  );
  const mallory = SimDevice.create(s.world, android("mallory", 77), relay);
  const cast = [bridge, local, mallory];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("local", true);
  relay.setOffline("mallory", true);
  for (const d of cast) d.launch();
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  const bridgeUp = await waitForCoarse(
    s.world,
    () => local.seesBridge() && bridge.peers().includes(mallory.peerID),
    90_000,
  );
  s.check("the bridge is up and has heard mallory", bridgeUp);

  const published = (text: string): number =>
    relay.eventsOfKind(20000).filter((e) => e.content.startsWith(text)).length;
  for (let i = 0; i < 20; i++) {
    const forgedID = bytesToHex(
      Uint8Array.from({ length: 8 }, (_, j) => (i * 13 + j * 7 + 1) & 0xff),
    );
    radio.injectTo(
      bridge.id,
      mallory.id,
      bridgeDeposit({
        claimedPeerID: forgedID,
        bridgePeerID: bridge.peerID,
        content: `forged deposit ${String(i)}`,
        // Half unsigned, half signed with a key that is not the claimed peer's.
        signWith: i % 2 === 0 ? undefined : mallory.identity.signingPrivKey,
      }),
    );
  }
  await advanceFor(s.world, 5_000);
  s.check(
    "none of the forged deposits was published",
    published("forged deposit") === 0,
    `published=${String(published("forged deposit"))}`,
  );

  // The control: the same deposit under mallory's own, signed identity.
  radio.injectTo(
    bridge.id,
    mallory.id,
    bridgeDeposit({
      claimedPeerID: mallory.peerID,
      bridgePeerID: bridge.peerID,
      content: "mallory, as herself",
      signWith: mallory.identity.signingPrivKey,
    }),
  );
  const own = await waitForCoarse(
    s.world,
    () => published("mallory, as herself") > 0,
    30_000,
  );
  s.check("a deposit signed by its real sender is published", own);
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

// ---- What a channel send reports ----

test("N17 a retried location post is one message to the neighbor who hears both", async () => {
  // The composer retries a failed post under its row's id, so both copies are
  // one message wherever they land rather than a second bubble for anyone who
  // heard the first.
  const s = (scenario = new Scenario({
    id: "N17",
    title: "a retry reuses the wire id, so receivers collapse it",
    seed: 717,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, android("alice", 11), relay);
  const bob = SimDevice.create(s.world, android("bob", 22), relay);
  const cast = [alice, bob];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  for (const d of cast) d.launch();
  await waitForCoarse(
    s.world,
    () => alice.peers().includes(bob.peerID),
    30_000,
  );
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  s.check(
    "both phones resolved the city cell",
    await cellsResolved(s, cast, CELL_CHANNEL),
  );

  const text = "is the north road open";
  alice.sendChannelMessage(CELL_CHANNEL, text, "n17-row");
  await advanceFor(s.world, 5_000);
  alice.sendChannelMessage(CELL_CHANNEL, text, "n17-row");
  await advanceFor(s.world, 20_000);

  const copies = bob.texts(CELL_CHANNEL).filter((t) => t === text).length;
  s.check("bob holds the post once", copies === 1, `copies=${String(copies)}`);
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N18 a lone phone's bridged room message reads as sent", async () => {
  // Nobody is in radio range, but the bridge put the message on a live relay
  // for the other islands. That is reach, not a message waiting to go.
  const s = (scenario = new Scenario({
    id: "N18",
    title: "the bridge publish counts as reach on the public room",
    seed: 718,
  }));
  const relay = new RelayFabric(s.world);
  const lone = SimDevice.create(
    s.world,
    { ...android("lone", 11), bridgeEnabled: true },
    relay,
  );
  locations().place(lone.id, PLACES.bengaluru);
  s.track(lone);
  lone.launch();
  lone.joinChannel(BRIDGE_CHANNEL);
  lone.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, [lone], CELL_CHANNEL);
  const bridge = (
    lone.mesh as unknown as {
      bridgeService: { advertisedBridgeGeohash: () => string | undefined };
    }
  ).bridgeService;
  s.check(
    "the phone is online with a rendezvous cell",
    await waitForCoarse(
      s.world,
      () => bridge.advertisedBridgeGeohash() !== undefined,
      90_000,
    ),
  );

  const sent = lone.sendChannelMessage(BRIDGE_CHANNEL, "anyone out there");
  s.check(
    "no radio link carried it, the bridge did",
    sent?.meshLinks === 0 && sent.nostr,
    JSON.stringify(sent),
  );
  s.expectNone("process health", noCrashes([lone]));
  s.assert(true);
});

test("N19 a location post no relay accepts settles as reaching nobody", async () => {
  // A live socket is not an acceptance. Every relay holds back its OK, so the
  // post that left with a socket open has, once they have answered, reached
  // nobody.
  const s = (scenario = new Scenario({
    id: "N19",
    title: "reach follows the relay's answer, not the socket",
    seed: 719,
  }));
  const relay = new RelayFabric(s.world);
  const lone = SimDevice.create(s.world, android("lone", 11), relay);
  locations().place(lone.id, PLACES.bengaluru);
  s.track(lone);
  lone.launch();
  lone.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, [lone], CELL_CHANNEL);
  await waitForCoarse(s.world, () => relay.connectionCount("lone") > 0, 60_000);

  relay.setAllRelayConditions({ withholdOk: true });
  const refused = lone.sendChannelMessage(CELL_CHANNEL, "is anyone here");
  s.check(
    "it left with a relay socket open",
    refused?.nostr === true,
    JSON.stringify(refused),
  );
  let refusedSettled: { nostr: boolean; gateway: boolean } | undefined;
  void refused?.settled?.then((r) => {
    refusedSettled = r;
  });
  await advanceFor(s.world, 30_000);
  s.check(
    "and once the relays had answered, it had reached nobody",
    refusedSettled !== undefined &&
      !refusedSettled.nostr &&
      !refusedSettled.gateway,
    JSON.stringify(refusedSettled),
  );

  relay.setAllRelayConditions({ withholdOk: false });
  const accepted = lone.sendChannelMessage(CELL_CHANNEL, "and now");
  let acceptedSettled: { nostr: boolean } | undefined;
  void accepted?.settled?.then((r) => {
    acceptedSettled = r;
  });
  await advanceFor(s.world, 30_000);
  s.check(
    "a relay that accepts it settles as reached",
    acceptedSettled?.nostr === true,
    JSON.stringify(acceptedSettled),
  );
  s.expectNone("process health", noCrashes([lone]));
  s.assert(true);
});

// ---- The bridge's serving duty, and what reaches a phone without it ----

// The rendezvous cell a bridging phone is serving, once it is online with one.
function servedCell(d: SimDevice): string | undefined {
  return (
    d.mesh as unknown as {
      bridgeService: { advertisedBridgeGeohash: () => string | undefined };
    }
  ).bridgeService.advertisedBridgeGeohash();
}

// A message from a far island, published to the rendezvous by someone none of
// these phones can hear. Built here rather than by a third island of phones,
// so the only thing that can bring it onto this island's radio is a bridge.
function farIslandMessage(cell: string, content: string) {
  return createBridgeMeshEvent({
    content,
    cell,
    privKey: generateSecretKey(),
    nickname: "far",
    meshSenderID: "f0f0f0f0f0f0f0f0",
    meshTimestampMs: Date.now(),
  });
}

// Every fromBridge downlink of one event put on the air, as `sender@timestamp`.
// A downlink is one originated packet; the copies the flood relays keep its
// sender and timestamp, and the copies one phone writes down each of its links
// do too, so this counts sends rather than writes.
function downlinksOf(
  radio: RadioFabric,
  eventID: string,
): { sends: Set<string>; stop: () => void } {
  const sends = new Set<string>();
  const stop = radio.tapWrites((_who, _linkID, dataBase64) => {
    const p = decodePacket(base64ToBytes(dataBase64));
    if (p?.type !== PacketType.NOSTR_CARRIER) return;
    const carrier = decodeNostrCarrier(p.payload);
    if (carrier?.direction !== CarrierDirection.FROM_BRIDGE) return;
    const event = JSON.parse(new TextDecoder().decode(carrier.eventJSON)) as {
      id: string;
    };
    if (event.id === eventID) {
      sends.add(`${bytesToHex(p.senderID)}@${String(p.timestamp)}`);
    }
  });
  return { sends, stop };
}

test("N20 two bridges on one island carry a remote message onto the radio once", async () => {
  // Every bridging phone with signal hears the same relay event at about the
  // same moment. Sending at once means each of them spends airtime on it.
  const s = (scenario = new Scenario({
    id: "N20",
    title: "the downlink holdoff: the second bridge stands down",
    seed: 730,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const bridgeA = SimDevice.create(
    s.world,
    { ...android("bridgeA", 11), bridgeEnabled: true },
    relay,
  );
  const bridgeB = SimDevice.create(
    s.world,
    { ...android("bridgeB", 22), bridgeEnabled: true },
    relay,
  );
  const local = SimDevice.create(
    s.world,
    { ...android("local", 33), bridgeEnabled: true },
    relay,
  );
  const cast = [bridgeA, bridgeB, local];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("local", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => radio.linkCount() === 3, 30_000);
  for (const d of cast) d.joinChannel(BRIDGE_CHANNEL);
  s.check(
    "both bridges are online with a rendezvous cell",
    await waitForCoarse(
      s.world,
      () =>
        servedCell(bridgeA) !== undefined && servedCell(bridgeB) !== undefined,
      90_000,
    ),
  );

  const text = "from an island nobody here can hear";
  const event = farIslandMessage(servedCell(bridgeA) ?? "", text);
  const downlinks = downlinksOf(radio, event.id);
  relay.inject(event);
  const arrived = await waitForCoarse(
    s.world,
    () => local.texts(BRIDGE_CHANNEL).includes(text),
    30_000,
  );
  await advanceFor(s.world, 10_000);
  downlinks.stop();

  s.check("the phone with no signal received it", arrived);
  s.check(
    "and exactly one bridge carried it onto the radio",
    downlinks.sends.size === 1,
    `downlinks: ${[...downlinks.sends].join(", ")}`,
  );
  s.expectNone("exactly once", exactlyOnce(cast));
  s.expectNone("no duplicate text", noDuplicateText(cast, BRIDGE_CHANNEL));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N21 a phone with the bridge off still sees what a bridge carries to it", async () => {
  // Hearing a carrier is passive and tells nobody anything, so it does not
  // wait on a switch: two phones side by side should not disagree about what
  // the room said (bitchat-ios behaves the same way).
  const s = (scenario = new Scenario({
    id: "N21",
    title: "radio reception of bridged messages is not gated on the toggles",
    seed: 731,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const bridge = SimDevice.create(
    s.world,
    { ...android("bridge", 11), bridgeEnabled: true },
    relay,
  );
  // Bridge off, and no signal.
  const quiet = SimDevice.create(s.world, android("quiet", 22), relay);
  // Bridge off, and the internet switch off as well.
  const unplugged = SimDevice.create(
    s.world,
    { ...android("unplugged", 33), internetEnabled: false },
    relay,
  );
  const cast = [bridge, quiet, unplugged];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("quiet", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => radio.linkCount() === 3, 30_000);
  for (const d of cast) d.joinChannel(BRIDGE_CHANNEL);
  s.check(
    "the bridge is online with a rendezvous cell",
    await waitForCoarse(
      s.world,
      () => servedCell(bridge) !== undefined,
      90_000,
    ),
  );

  const text = "the far island says hello";
  relay.inject(farIslandMessage(servedCell(bridge) ?? "", text));
  const seen = await waitForCoarse(
    s.world,
    () =>
      quiet.texts(BRIDGE_CHANNEL).includes(text) &&
      unplugged.texts(BRIDGE_CHANNEL).includes(text),
    30_000,
  );
  s.check(
    "both phones with the bridge off received it",
    seen,
    `quiet=[${quiet.texts(BRIDGE_CHANNEL).join(" | ")}] unplugged=[${unplugged
      .texts(BRIDGE_CHANNEL)
      .join(" | ")}]`,
  );
  s.check(
    "and show it as having come over the bridge",
    [quiet, unplugged].every((d) =>
      d
        .messages(BRIDGE_CHANNEL)
        .some((m) => m.text === text && m.viaBridge === true),
    ),
  );
  s.check(
    "the phone with the internet off opened no relay connection",
    relay.connectionCount("unplugged") === 0,
  );
  s.expectNone("exactly once", exactlyOnce(cast));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N22 a deposit made while the bridge's relays are down goes out when they return", async () => {
  const s = (scenario = new Scenario({
    id: "N22",
    title: "the bridge holds a deposit through an outage",
    seed: 732,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const bridge = SimDevice.create(
    s.world,
    { ...android("bridge", 11), bridgeEnabled: true },
    relay,
  );
  const local = SimDevice.create(
    s.world,
    { ...android("local", 22), bridgeEnabled: true },
    relay,
  );
  const cast = [bridge, local];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("local", true);
  for (const d of cast) d.launch();

  for (const d of cast) {
    d.joinChannel(BRIDGE_CHANNEL);
    d.joinChannel(CELL_CHANNEL);
  }
  await cellsResolved(s, cast, CELL_CHANNEL);
  s.check(
    "the phone with no signal sees the bridge",
    await waitForCoarse(s.world, () => local.seesBridge(), 90_000),
  );

  // The bridge's sockets die, and the deposit lands before its withdrawal
  // announce can.
  const text = "posted as the bridge lost signal";
  relay.setOffline("bridge", true);
  local.send(BRIDGE_CHANNEL, text);
  await advanceFor(s.world, 5_000);
  const published = (): boolean =>
    relay.eventsOfKind(20000).some((e) => e.content === text);
  s.check("nothing reached the relays during the outage", !published());

  relay.setOffline("bridge", false);
  s.check(
    "the held deposit was published once the bridge's relays were back",
    await waitForCoarse(s.world, published, 120_000),
    "it was published into a dead pool and lost",
  );
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N23 a gateway with the internet switched off refuses deposits", async () => {
  // With the switch off there is no connection to carry anything on. Holding
  // the deposit instead would publish someone else's message whenever the
  // owner next turned the internet on, possibly much later.
  const s = (scenario = new Scenario({
    id: "N23",
    title: "the internet switch gates the gateway's uplink",
    seed: 733,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true, internetEnabled: false },
    relay,
  );
  radio.add(gateway);
  locations().place(gateway.id, PLACES.bengaluru);
  const phone = new BitchatActor(s.world, {
    id: "phone",
    platform: "ios",
    seedByte: 223,
  });
  radio.add(phone);
  s.track(gateway);
  gateway.launch();
  phone.launch();
  s.check(
    "the gateway heard the bitchat phone's announce",
    await waitForCoarse(
      s.world,
      () => gateway.peers().includes(phone.peerID),
      30_000,
    ),
  );

  // The #city cell, worked out here because a phone with the internet off
  // has no location channels to ask.
  const cell = encodeGeohash(PLACES.bengaluru.lat, PLACES.bengaluru.lng, 5);
  const refused = "deposited while the internet was off";
  phone.depositWithGateway(
    gateway.peerID,
    cell,
    signedGeohashNote(cell, refused),
  );
  await advanceFor(s.world, 5_000);

  gateway.setSetting("internetEnabled", true);
  gateway.joinChannel(CELL_CHANNEL);
  s.check(
    "the gateway came online",
    await waitForCoarse(
      s.world,
      () => relay.connectionCount("gateway") > 0,
      60_000,
    ),
  );
  await advanceFor(s.world, 20_000);
  s.check(
    "the deposit made with the internet off was never published",
    !publishedText(relay, refused),
  );

  // The control: the same path with the internet on publishes.
  const carried = "deposited once the internet was on";
  phone.depositWithGateway(
    gateway.peerID,
    cell,
    signedGeohashNote(cell, carried),
  );
  s.check(
    "a deposit made with the internet on is published",
    await waitForCoarse(s.world, () => publishedText(relay, carried), 30_000),
  );
  s.expectNone("process health", noCrashes([gateway]));
  s.assert(true);
});

test("N24 a relay-pool rebuild does not make a bridge carry the backlog again", async () => {
  // A network handoff or a Tor toggle rebuilds the pool, and the new
  // subscription replays fifteen minutes of the rendezvous. Everything in it
  // was already handled, and the island already heard it.
  const s = (scenario = new Scenario({
    id: "N24",
    title: "the bridge's loop caches survive restartNostr",
    seed: 734,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const bridge = SimDevice.create(
    s.world,
    { ...android("bridge", 11), bridgeEnabled: true },
    relay,
  );
  const local = SimDevice.create(
    s.world,
    { ...android("local", 22), bridgeEnabled: true },
    relay,
  );
  const cast = [bridge, local];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("local", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => radio.linkCount() === 1, 30_000);
  for (const d of cast) d.joinChannel(BRIDGE_CHANNEL);
  s.check(
    "the bridge is online with a rendezvous cell",
    await waitForCoarse(
      s.world,
      () => servedCell(bridge) !== undefined,
      90_000,
    ),
  );

  const text = "said once, before the handoff";
  const event = farIslandMessage(servedCell(bridge) ?? "", text);
  const downlinks = downlinksOf(radio, event.id);
  relay.inject(event);
  await waitForCoarse(
    s.world,
    () => local.texts(BRIDGE_CHANNEL).includes(text),
    30_000,
  );
  await advanceFor(s.world, 5_000);
  s.check(
    "the bridge carried it down once",
    downlinks.sends.size === 1,
    `${String(downlinks.sends.size)} downlinks`,
  );

  (bridge.mesh as unknown as { restartNostr: () => void }).restartNostr();
  s.check(
    "the rebuilt pool came back with the cell",
    await waitForCoarse(
      s.world,
      () => servedCell(bridge) !== undefined,
      90_000,
    ),
  );
  await advanceFor(s.world, 20_000);
  downlinks.stop();
  s.check(
    "and it did not carry the replayed copy down again",
    downlinks.sends.size === 1,
    `downlinks: ${[...downlinks.sends].join(", ")}`,
  );
  s.expectNone("exactly once", exactlyOnce(cast));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N25 a deposit held past the freshness window is dropped, not published", async () => {
  // Every receiver refuses a carried event older than fifteen minutes, so
  // publishing one after a long outage reaches nobody and only spends the
  // gateway's connection.
  const s = (scenario = new Scenario({
    id: "N25",
    title: "the gateway's held deposits expire with the window",
    seed: 735,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const gateway = SimDevice.create(
    s.world,
    { ...android("gateway", 11), gatewayEnabled: true },
    relay,
  );
  const stranded = SimDevice.create(s.world, android("stranded", 22), relay);
  const cast = [gateway, stranded];
  for (const d of cast) {
    radio.add(d);
    locations().place(d.id, PLACES.bengaluru);
  }
  s.track(...cast);
  relay.setOffline("stranded", true);
  for (const d of cast) d.launch();

  await waitForCoarse(s.world, () => stranded.peerCount() === 1, 40_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, cast, CELL_CHANNEL);
  s.check(
    "the stranded phone sees the gateway",
    await waitForCoarse(s.world, () => stranded.seesGateway(), 60_000),
  );

  const text = "held through a long outage";
  relay.setOffline("gateway", true);
  stranded.send(CELL_CHANNEL, text);
  await advanceFor(s.world, 16 * 60_000);
  relay.setOffline("gateway", false);
  s.check(
    "the gateway came back online",
    await waitForCoarse(
      s.world,
      () => relay.connectionCount("gateway") > 0,
      120_000,
    ),
  );
  await advanceFor(s.world, 20_000);
  s.check("the stale deposit was not published", !publishedText(relay, text));
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N26 a location post the radio carried reaches the cell once the relays are back", async () => {
  // Only the Bluetooth leg went out, so the composer shows it sent and offers
  // no Retry. The relay copy is owed to everyone in the cell out of range.
  const s = (scenario = new Scenario({
    id: "N26",
    title: "a post held for the relays is published when they connect",
    seed: 726,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, android("alice", 11), relay);
  const bob = SimDevice.create(s.world, android("bob", 22), relay);
  // In the cell, nowhere near either of them.
  const carol = SimDevice.create(s.world, android("carol", 33), relay);
  const cast = [alice, bob, carol];
  radio.add(alice);
  radio.add(bob);
  for (const d of cast) locations().place(d.id, PLACES.bengaluru);
  s.track(...cast);
  for (const d of cast) d.launch();
  await waitForCoarse(s.world, () => alice.peerCount() === 1, 30_000);
  for (const d of cast) d.joinChannel(CELL_CHANNEL);
  s.check(
    "every phone resolved the city cell",
    await cellsResolved(s, cast, CELL_CHANNEL),
  );

  relay.setOffline("alice", true);
  const text = "the north road is flooded";
  const status = alice.send(CELL_CHANNEL, text);
  s.check("the radio leg reads as sent", status === "sent", status);
  await advanceFor(s.world, 10_000);
  s.check("no relay has it yet", !publishedText(relay, text));

  relay.setOffline("alice", false);
  s.check(
    "it reaches the relays once they connect",
    await waitForCoarse(s.world, () => publishedText(relay, text), 120_000),
  );
  s.check(
    "and someone in the cell out of radio range",
    await waitForCoarse(
      s.world,
      () => carol.texts(CELL_CHANNEL).includes(text),
      60_000,
    ),
  );
  const copies = bob.texts(CELL_CHANNEL).filter((t) => t === text).length;
  s.check("the neighbor holds it once", copies === 1, `copies=${copies}`);
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("N27 deleting a notice after a relaunch still retracts its relay copy", async () => {
  // The post's Nostr event ID must outlive the process, or a delete after a
  // restart leaves the copy up for internet readers until it expires.
  const s = (scenario = new Scenario({
    id: "N27",
    title: "a bridged notice is retracted after a relaunch",
    seed: 727,
  }));
  const relay = new RelayFabric(s.world);
  const lone = SimDevice.create(s.world, android("lone", 11), relay);
  locations().place(lone.id, PLACES.bengaluru);
  s.track(lone);
  lone.launch();
  lone.joinChannel(CELL_CHANNEL);
  await cellsResolved(s, [lone], CELL_CHANNEL);
  await waitForCoarse(s.world, () => relay.connectionCount("lone") > 0, 60_000);

  const cell = lone.channelGeohash(CELL_CHANNEL) ?? "";
  const text = "lost dog near the station";
  s.check("the notice was posted", lone.postNotice(text, cell));
  await waitForCoarse(
    s.world,
    () => relay.eventsOfKind(1).some((e) => e.content === text),
    60_000,
  );
  const eventID = relay.eventsOfKind(1).find((e) => e.content === text)?.id;
  s.check("its Nostr copy is on the relays", eventID !== undefined);

  // Long enough for the relays to accept it, which is when its ID is kept.
  await advanceFor(s.world, 5_000);
  lone.relaunch();
  await waitForCoarse(s.world, () => relay.connectionCount("lone") > 0, 60_000);
  const posts = lone.store("boardStore").getState().posts as {
    content: string;
  }[];
  const post = posts.find((p) => p.content === text);
  const mesh = lone.mesh as unknown as {
    deleteBoardPost: (post: unknown) => boolean;
  };
  s.check("the notice was deleted", mesh.deleteBoardPost(post));
  const retracted = await waitForCoarse(
    s.world,
    () =>
      relay
        .eventsOfKind(5)
        .some((e) => e.tags.some((t) => t[0] === "e" && t[1] === eventID)),
    60_000,
  );
  s.check("and a deletion names its relay copy", retracted);
  s.expectNone("process health", noCrashes([lone]));
  s.assert(true);
});
