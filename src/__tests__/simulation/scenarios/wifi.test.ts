// The same-platform fast path.
//
// The mesh engine is not supposed to notice Wi-Fi Aware: the same packet frames
// as BLE and one table of links. These scenarios form real links over
// harness/wifi-fabric.ts, some with no BLE topology at all, so that what
// arrives can only have come over Wi-Fi.

jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  (
    require("../harness/event-router") as { routerModule: () => unknown }
  ).routerModule(),
);
jest.mock("@bridge/NativeAirhopBLE", () => {
  const shim = require("../../harness/bridge-shim");
  return { __esModule: true, default: shim.bleBridge };
});
jest.mock("@bridge/NativeAirhopWiFi", () => {
  const shim = require("../../harness/bridge-shim");
  return { __esModule: true, default: shim.wifiBridge };
});
// A received file is only recorded once it has been written to this phone's
// disk.
jest.mock("expo-file-system", () =>
  require("../harness/media-fabric").createExpoFileSystemMock(),
);

import { SimDevice, type DeviceSpec } from "../harness/device";
import { noCrashes } from "../harness/invariants";
import { media, sameBytes } from "../harness/media-fabric";
import { RadioFabric } from "../harness/radio-fabric";
import { advanceFor, Scenario, waitFor } from "../harness/scenario";
import { WifiFabric } from "../harness/wifi-fabric";

jest.setTimeout(120_000);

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

const android = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "android",
  seedByte,
});

const iphone = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "ios",
  seedByte,
});

const CHANNEL = "#bluetooth";

test("W-F01 two phones meet over Wi-Fi with no Bluetooth between them", async () => {
  const s = (scenario = new Scenario({
    id: "W-F01",
    title: "discovery and delivery on the fast path alone",
    seed: 900,
  }));
  // A radio fabric with no topology between them: both phones have BLE running
  // and can hear nobody, so anything that happens below happened over Wi-Fi.
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  radio.setTopology([]); // nobody is in Bluetooth range of anybody
  s.track(a, b);
  a.launch();
  b.launch();

  wifi.link("a", "b");

  // mesh-service announces itself the instant a Wi-Fi link comes up, which is
  // how the peer is discovered.
  const met = await waitFor(
    s.world,
    () => a.peers().includes(b.peerID) && b.peers().includes(a.peerID),
    30_000,
  );
  s.check(
    "each phone discovered the other over Wi-Fi",
    met,
    `a sees ${a.peers().length}, b sees ${b.peers().length}`,
  );

  a.joinChannel(CHANNEL);
  b.joinChannel(CHANNEL);
  // A channel message is only rendered by a phone that has joined the room, and
  // joining is not instantaneous.
  await waitFor(
    s.world,
    () => a.channels().includes(CHANNEL) && b.channels().includes(CHANNEL),
    10_000,
  );
  a.send(CHANNEL, "carried by wifi");

  const arrived = await waitFor(
    s.world,
    () => b.texts(CHANNEL).includes("carried by wifi"),
    30_000,
  );
  s.check(
    "and the message crossed it",
    arrived,
    `b has ${b.texts(CHANNEL).length} messages, channels=${b.channels().join(",")}`,
  );
  s.check(
    "the fabric actually carried frames",
    wifi.framesCarried > 0,
    `frames=${wifi.framesCarried} bytes=${wifi.bytesCarried}`,
  );
  s.check(
    "with Bluetooth still carrying nothing",
    radio.bytesOnAir === 0,
    `ble bytes=${radio.bytesOnAir}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

test("W-F02 two paired iPhones meet over Wi-Fi with no Bluetooth between them", async () => {
  const s = (scenario = new Scenario({
    id: "W-F02",
    title: "the iOS fast path, end to end",
    seed: 904,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, iphone("a", 11));
  const b = SimDevice.create(s.world, iphone("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  radio.setTopology([]); // nobody is in Bluetooth range of anybody
  s.track(a, b);
  a.launch();
  b.launch();

  // As W-F01 for Android: once paired, an iPhone is a mesh node like any other.
  wifi.pair("a", "b");
  wifi.link("a", "b");

  const met = await waitFor(
    s.world,
    () => a.peers().includes(b.peerID) && b.peers().includes(a.peerID),
    30_000,
  );
  s.check(
    "each iPhone discovered the other over Wi-Fi",
    met,
    `a sees ${a.peers().length}, b sees ${b.peers().length}`,
  );

  a.joinChannel(CHANNEL);
  b.joinChannel(CHANNEL);
  await waitFor(
    s.world,
    () => a.channels().includes(CHANNEL) && b.channels().includes(CHANNEL),
    10_000,
  );
  a.send(CHANNEL, "carried by wifi on ios");

  const arrived = await waitFor(
    s.world,
    () => b.texts(CHANNEL).includes("carried by wifi on ios"),
    30_000,
  );
  s.check(
    "and the message crossed it",
    arrived,
    `b has ${b.texts(CHANNEL).length} messages`,
  );
  s.check(
    "with Bluetooth still carrying nothing",
    radio.bytesOnAir === 0,
    `ble bytes=${radio.bytesOnAir}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

test("W-F03 after Wi-Fi drops, a relink resumes delivery without a restart", async () => {
  const s = (scenario = new Scenario({
    id: "W-F03",
    title: "a lost link comes back without a restart",
    seed: 902,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  radio.setTopology([]);
  s.track(a, b);
  a.launch();
  b.launch();
  wifi.link("a", "b");

  s.check(
    "they met over Wi-Fi",
    await waitFor(s.world, () => a.peers().includes(b.peerID), 30_000),
  );
  a.joinChannel(CHANNEL);
  b.joinChannel(CHANNEL);

  wifi.unlink("a", "b");
  const carriedBefore = wifi.framesCarried;

  // The registry entry may linger until its expiry, which is correct: a peer
  // heard about recently is still worth trying. The send must not succeed over
  // a socket that is gone.
  a.send(CHANNEL, "shouted at a closed socket");
  await advanceFor(s.world, 3_000);

  s.check(
    "nothing was written to the dead link",
    wifi.framesCarried === carriedBefore,
    `carried ${carriedBefore} -> ${wifi.framesCarried}`,
  );
  s.check(
    "and the far side never got it",
    !b.texts(CHANNEL).includes("shouted at a closed socket"),
  );

  wifi.link("a", "b");
  a.send(CHANNEL, "back in range");
  const resumed = await waitFor(
    s.world,
    () => b.texts(CHANNEL).includes("back in range"),
    30_000,
  );
  s.check("and a relink resumes delivery", resumed);
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

test("W-F04 a photo too big for one BLE frame crosses Wi-Fi in one piece", async () => {
  const s = (scenario = new Scenario({
    id: "W-F04",
    title: "the reason the fast path exists",
    seed: 903,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  radio.setTopology([]);
  s.track(a, b);
  a.launch();
  b.launch();
  wifi.link("a", "b");
  s.check(
    "they met over Wi-Fi",
    await waitFor(s.world, () => a.peers().includes(b.peerID), 30_000),
  );
  a.joinChannel(CHANNEL);
  b.joinChannel(CHANNEL);

  // 64 KiB is around 140 BLE frames at the 464-byte data ceiling, paced 25 to
  // 30 ms apart: about 4 s of exclusive radio time. Over Wi-Fi it is one write.
  //
  // Real JPEG magic bytes, because the transfer layer refuses a file whose
  // declared MIME does not match its contents (media.test.ts M03).
  const bytes = media.jpeg(64 * 1024);
  const accepted = a.sendAttachment(CHANNEL, bytes, {
    type: "image",
    name: "big.jpg",
    mimeType: "image/jpeg",
    durationMs: 0,
  });
  s.check("the send was accepted for transmission", accepted);

  const received = await waitFor(
    s.world,
    () => b.attachments(CHANNEL).length > 0,
    120_000,
  );
  s.check(
    "the attachment arrived over the fast path",
    received,
    `frames=${wifi.framesCarried} bytes=${wifi.bytesCarried}`,
  );
  s.check(
    "and Bluetooth carried none of it",
    radio.bytesOnAir === 0,
    `ble bytes=${radio.bytesOnAir}`,
  );
  const uri = b.attachments(CHANNEL)[0]?.attachment?.uri;
  const landed = uri !== undefined ? b.readAttachment(uri) : null;
  s.check(
    "the bytes that landed are the bytes that were sent",
    landed !== null && sameBytes(landed, bytes),
    `uri=${String(uri)} bytes=${landed?.length ?? 0}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

// ---- Both radios at once ----

// A DM on both radios has no scenario, because it could not fail: a Double
// Ratchet message can only be decrypted once, so a second copy never reaches
// the thread even without dedup. A public message has no ratchet, so
// deduplication is all that stops it showing twice.
test("W-F06 a public message on both radios is still read once", async () => {
  const s = (scenario = new Scenario({
    id: "W-F06",
    title: "broadcast goes out on every link, and the far side dedupes",
    seed: 905,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  s.track(a, b);
  a.launch();
  b.launch();
  await waitFor(s.world, () => a.peers().includes(b.peerID), 30_000);
  wifi.link("a", "b");
  await waitFor(s.world, () => wifi.isLinked("a", "b"), 10_000);

  a.joinChannel(CHANNEL);
  b.joinChannel(CHANNEL);
  await waitFor(
    s.world,
    () => a.channels().includes(CHANNEL) && b.channels().includes(CHANNEL),
    10_000,
  );

  // A broadcast has no single destination, so it goes out on every open link,
  // and a peer holding both radios gets two copies of the same signed packet.
  a.send(CHANNEL, "said once");
  const seen = await waitFor(
    s.world,
    () => b.texts(CHANNEL).includes("said once"),
    30_000,
  );
  s.check("it arrived", seen);

  // Settle, so a late second copy would have landed by now.
  await advanceFor(s.world, 5_000);
  s.check(
    "and exactly once, however many radios carried it",
    b.texts(CHANNEL).filter((t) => t === "said once").length === 1,
    `copies=${b.texts(CHANNEL).filter((t) => t === "said once").length}`,
  );
  s.check(
    "both transports really were in play",
    wifi.bytesCarried > 0 && radio.bytesOnAir > 0,
    `wifi=${wifi.bytesCarried} ble=${radio.bytesOnAir}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

test("W-F07 a message crosses a Wi-Fi hop and a Bluetooth hop to get there", async () => {
  const s = (scenario = new Scenario({
    id: "W-F07",
    title: "the mesh engine does not care which radio carried a packet",
    seed: 906,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const relayPhone = SimDevice.create(s.world, android("middle", 22));
  const c = SimDevice.create(s.world, android("c", 33));
  const cast = [a, relayPhone, c];
  for (const d of cast) {
    radio.add(d);
    wifi.add(d);
  }
  // The only path is a --Wi-Fi--> middle --BLE--> c, so the packet has to
  // change transport on the way to arrive.
  radio.setTopology([["middle", "c"]]);
  s.track(...cast);
  for (const d of cast) d.launch();
  wifi.link("a", "middle");

  const ready = await waitFor(
    s.world,
    () =>
      a.peers().includes(relayPhone.peerID) &&
      c.peers().includes(relayPhone.peerID),
    30_000,
  );
  s.check(
    "the chain formed",
    ready,
    `a=${a.peers().length} c=${c.peers().length}`,
  );
  // The scenario's own control: a has no Bluetooth link and c has no Wi-Fi
  // link, so a message from a that reaches c changed transport in the middle.
  s.check(
    "a and c cannot hear each other directly on either radio",
    !wifi.isLinked("a", "c") && a.bleLinkCount() === 0,
    `wifi=${wifi.isLinked("a", "c")} a ble links=${a.bleLinkCount()}`,
  );

  // The far ends have to learn each other's signing key before a public message
  // is accepted, and that announce makes the same two-transport journey.
  const learned = await waitFor(
    s.world,
    () => c.peers().includes(a.peerID) && a.peers().includes(c.peerID),
    60_000,
  );
  s.check(
    "the announce crossed both transports too",
    learned,
    `c sees ${c.peers().length}, a sees ${a.peers().length}`,
  );

  for (const d of cast) d.joinChannel(CHANNEL);
  await waitFor(
    s.world,
    () => cast.every((d) => d.channels().includes(CHANNEL)),
    10_000,
  );
  a.send(CHANNEL, "two transports, one message");

  const arrived = await waitFor(
    s.world,
    () => c.texts(CHANNEL).includes("two transports, one message"),
    30_000,
  );
  s.check(
    "it reached the far end across both transports",
    arrived,
    `c has ${c.texts(CHANNEL).length} messages`,
  );
  s.expectNone("process health", noCrashes(cast));
  s.assert(true);
});

test("W-F08 losing Wi-Fi mid-conversation falls back to Bluetooth", async () => {
  const s = (scenario = new Scenario({
    id: "W-F08",
    title: "the fast path going away is not the conversation going away",
    seed: 907,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  s.track(a, b);
  a.launch();
  b.launch();
  await waitFor(s.world, () => a.peers().includes(b.peerID), 30_000);

  // Each device keys the thread by the other party. The session is established
  // before Wi-Fi arrives, so the failover below is about routing and not an
  // unfinished handshake.
  const toB = `dm:${b.peerID}`;
  const fromA = `dm:${a.peerID}`;
  a.send(toB, "establishing the session");
  s.check(
    "the conversation started",
    await waitFor(
      s.world,
      () => b.texts(fromA).includes("establishing the session"),
      60_000,
    ),
  );

  wifi.link("a", "b");
  await waitFor(s.world, () => wifi.isLinked("a", "b"), 10_000);

  a.send(toB, "while wifi is up");
  s.check(
    "a message arrived with both radios up",
    await waitFor(
      s.world,
      () => b.texts(fromA).includes("while wifi is up"),
      30_000,
    ),
  );

  // Wi-Fi Aware goes without warning when phones drift apart or the OS reclaims
  // the radio.
  wifi.unlink("a", "b");
  const bleBefore = radio.bytesOnAir;

  a.send(toB, "after wifi went away");
  const recovered = await waitFor(
    s.world,
    () => b.texts(fromA).includes("after wifi went away"),
    30_000,
  );
  s.check("the conversation continued over Bluetooth", recovered);
  s.check(
    "and Bluetooth is what carried it",
    radio.bytesOnAir > bleBefore,
    `ble ${bleBefore} -> ${radio.bytesOnAir}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

// W-F04 proves a photo crosses Wi-Fi with the BLE topology empty. In use, two
// phones close enough to hold a Wi-Fi link are close enough to be Bluetooth
// neighbors too, so the question here is which radio the file takes.
//
// There is no size threshold for the transport. An addressed packet goes to the
// Wi-Fi link when the recipient has been mapped to one (ARCHITECTURE.md,
// "Transport Stack"). If that mapping never populates, or the BLE path wins the
// race, every attachment quietly fragments over Bluetooth at ~18 KiB/s beside
// an idle Wi-Fi link, and nothing about the app's behavior says so.
test("W-F09 with both radios up, a DM attachment still takes the fast path", async () => {
  const s = (scenario = new Scenario({
    id: "W-F09",
    title: "the fast path is used in the configuration people are actually in",
    seed: 907,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const a = SimDevice.create(s.world, android("a", 11));
  const b = SimDevice.create(s.world, android("b", 22));
  for (const d of [a, b]) {
    radio.add(d);
    wifi.add(d);
  }
  // Both radios reach: BLE neighbors and a Wi-Fi link.
  radio.setTopology([["a", "b"]]);
  s.track(a, b);
  a.launch();
  b.launch();
  await waitFor(s.world, () => a.peers().includes(b.peerID), 30_000);
  wifi.link("a", "b");
  const bothUp = await waitFor(
    s.world,
    () => wifi.isLinked("a", "b") && a.bleLinkCount() > 0,
    10_000,
  );
  s.check(
    "both radios really are up between them",
    bothUp,
    `wifi=${wifi.isLinked("a", "b")} ble links=${a.bleLinkCount()}`,
  );

  // A DM attachment rides the Noise session, which a text opens.
  const dm = `dm:${b.peerID}`;
  a.send(dm, "photo coming");
  await waitFor(
    s.world,
    () => a.mesh?.canSealPrivateMedia(b.peerID) === true,
    30_000,
  );

  // Measure from here, so presence traffic that has already flowed over
  // Bluetooth is not counted against the file.
  const bleBefore = radio.bytesOnAir;
  const wifiBefore = wifi.bytesCarried;

  const bytes = media.jpeg(64 * 1024);
  s.check(
    "the send was accepted",
    a.sendAttachment(dm, bytes, {
      type: "image",
      name: "both-radios.jpg",
      mimeType: "image/jpeg",
      durationMs: 0,
    }),
  );

  const arrived = await waitFor(
    s.world,
    () => b.attachments(`dm:${a.peerID}`).length > 0,
    120_000,
  );
  s.check("the photo arrived", arrived);

  const bleSpent = radio.bytesOnAir - bleBefore;
  const wifiSpent = wifi.bytesCarried - wifiBefore;

  // The file is 64 KiB, so whichever radio carried it spent at least that much.
  // Naming the file size rather than comparing the two totals catches both
  // failures: a BLE-only send leaves wifiSpent near zero, and a flood over both
  // puts both above it.
  s.check(
    "Wi-Fi carried the file",
    wifiSpent > bytes.length,
    `wifi=${wifiSpent} file=${bytes.length}`,
  );
  s.check(
    "and Bluetooth was not made to fragment it as well",
    bleSpent < bytes.length,
    `ble=${bleSpent} file=${bytes.length}`,
  );

  const uri = b.attachments(`dm:${a.peerID}`)[0]?.attachment?.uri;
  const landed = uri !== undefined ? b.readAttachment(uri) : null;
  s.check(
    "and what landed is what was sent",
    landed !== null && sameBytes(landed, bytes),
    `bytes=${landed?.length ?? 0}`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});
