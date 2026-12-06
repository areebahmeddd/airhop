// A private group that reaches its members over Nostr as well as the mesh, as
// bitchat-ios groups do.
//
//   GN01  Two members who met once over Bluetooth stay in the group apart: a
//         post goes to the one out of range as a gift-wrapped envelope, the
//         reply comes back the same way, and a relay holds only ciphertext.
//   GN02  A member out of range learns a key rotation over Nostr and reads
//         the post sealed under the new key.

jest.mock("expo-location", () => ({}));
jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  (
    require("../harness/event-router") as { routerModule: () => unknown }
  ).routerModule(),
);
jest.mock("@bridge/NativeAirhopBLE", () => {
  const shim = require("../../harness/bridge-shim") as { bleBridge: unknown };
  return { __esModule: true, default: shim.bleBridge };
});
jest.mock("@bridge/NativeAirhopWiFi", () => {
  const shim = require("../../harness/bridge-shim") as { wifiBridge: unknown };
  return { __esModule: true, default: shim.wifiBridge };
});

import { SimDevice, type DeviceSpec } from "../harness/device";
import { exactlyOnce, noCrashes } from "../harness/invariants";
import { RadioFabric } from "../harness/radio-fabric";
import { RelayFabric } from "../harness/relay-fabric";
import { Scenario, waitFor } from "../harness/scenario";

jest.setTimeout(240_000);

let scenario: Scenario | null = null;

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  scenario?.close();
  scenario = null;
  jest.clearAllTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

const online = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "android",
  seedByte,
  internetEnabled: true,
});

function relayUp(s: Scenario, relay: RelayFabric, d: SimDevice) {
  return waitFor(s.world, () => relay.connectionCount(d.id) > 0, 20_000);
}

// Two phones in range, talking long enough for each to learn the other's
// Nostr key over their session.
async function meet(
  s: Scenario,
  alice: SimDevice,
  bob: SimDevice,
): Promise<boolean> {
  alice.send(`dm:${bob.peerID}`, "hello");
  const heard = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    60_000,
  );
  bob.send(`dm:${alice.peerID}`, "hi");
  await waitFor(
    s.world,
    () => alice.texts(`dm:${bob.peerID}`).includes("hi"),
    60_000,
  );
  await s.world.advance(5_000);
  return heard;
}

test("GN01 a post reaches a member out of range over Nostr, and back", async () => {
  const s = (scenario = new Scenario({
    id: "GN01",
    title: "a group across the internet",
    seed: 1101,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  const bob = SimDevice.create(s.world, online("bob", 22), relay);
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);
  s.check("they meet in range", await meet(s, alice, bob));

  const groupID = alice.createGroup("trail crew", [bob.peerID]);
  if (groupID === null) {
    s.check("the group was created", false);
    s.assert();
    return;
  }
  s.check(
    "bob is invited",
    await waitFor(s.world, () => bob.isInvitedTo(groupID), 60_000),
  );
  s.check("bob joins", bob.acceptGroupInvite(groupID));

  radio.setIsolated(bob.id, true);
  const channel = `group:${groupID}`;
  alice.send(channel, "meet at the ridge");
  s.check(
    "out of range, bob reads it over Nostr",
    await waitFor(
      s.world,
      () => bob.texts(channel).includes("meet at the ridge"),
      120_000,
    ),
  );
  bob.send(channel, "on my way");
  s.check(
    "and alice reads his reply the same way",
    await waitFor(
      s.world,
      () => alice.texts(channel).includes("on my way"),
      120_000,
    ),
  );
  s.check(
    "no relay holds the text in the clear",
    !relay
      .allEvents()
      .some(
        (e) =>
          e.content.includes("meet at the ridge") ||
          e.content.includes("on my way"),
      ),
  );

  s.expectNone("exactly once", exactlyOnce([alice, bob]));
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("GN02 a member out of range learns a rotation over Nostr", async () => {
  const s = (scenario = new Scenario({
    id: "GN02",
    title: "a key rotation across the internet",
    seed: 1102,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  const bob = SimDevice.create(s.world, online("bob", 22), relay);
  const carol = SimDevice.create(s.world, online("carol", 33), relay);
  radio.add(alice);
  radio.add(bob);
  radio.add(carol);
  radio.setIsolated(carol.id, true);
  s.track(alice, bob, carol);
  alice.launch();
  bob.launch();
  carol.launch();
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);
  s.check("alice and bob meet in range", await meet(s, alice, bob));

  const groupID = alice.createGroup("trail crew", [bob.peerID]);
  if (groupID === null) {
    s.check("the group was created", false);
    s.assert();
    return;
  }
  await waitFor(s.world, () => bob.isInvitedTo(groupID), 60_000);
  bob.acceptGroupInvite(groupID);

  // Bob walks off; carol walks up and alice adds her, which rotates the key.
  radio.setIsolated(bob.id, true);
  radio.setIsolated(carol.id, false);
  // Once alice has carol's announce, adding her works.
  const addCarol = () =>
    (
      alice.mesh as unknown as {
        addGroupMembers: (id: string, peers: string[]) => boolean;
      }
    ).addGroupMembers(groupID, [carol.peerID]);
  s.check("alice adds carol", await waitFor(s.world, addCarol, 60_000));
  await waitFor(s.world, () => carol.isInvitedTo(groupID), 60_000);
  carol.acceptGroupInvite(groupID);

  const channel = `group:${groupID}`;
  alice.send(channel, "carol is with us");
  s.check(
    "bob, still away, reads the post under the new key",
    await waitFor(
      s.world,
      () => bob.texts(channel).includes("carol is with us"),
      180_000,
    ),
  );

  s.expectNone("process health", noCrashes([alice, bob, carol]));
  s.assert();
});
