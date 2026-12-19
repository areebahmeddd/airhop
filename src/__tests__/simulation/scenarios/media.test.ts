// Attachments and voice: the two features whose bugs only show up when
// something else is happening at the same moment.
//
// A photo is one FILE_TRANSFER packet split into fragments that each fit a single
// BLE write, paced onto the radio 25 to 30 ms apart. A live voice burst is a
// stream of small packets that must NOT enter the fragment scheduler. Both share
// one radio. Every scenario here is about what happens when they share it badly.

jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  // Every phone needs its own listener set. See harness/event-router.ts.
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
// Each of these factories re-runs inside every sandboxed phone's module
// registry, so each phone gets its own disk and its own microphone.
jest.mock("expo-file-system", () =>
  require("../harness/media-fabric").createExpoFileSystemMock(),
);
jest.mock("@bridge/NativeAirhopVoice", () => {
  const { createNativeVoiceMock } = require("../harness/media-fabric");
  const built = createNativeVoiceMock();
  const mod = built.module as Record<string, unknown>;
  mod.__record = built.record;
  return { __esModule: true, default: mod };
});

import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import { fragmentPacket } from "@core/mesh/routing/fragment-manager";
import {
  encodeBurstData,
  encodeBurstStart,
  VoiceCodec,
} from "@core/mesh/voice/voice-capture";
import {
  encodeFilePacket,
  MAX_SENT_IMAGE_BYTES,
} from "@core/mesh/wire/file-packet";
import {
  decodePacket,
  encodePacket,
  Flags,
  PacketType,
  signPacket,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, hexToBytes, randomBytes } from "@noble/hashes/utils.js";
import { BitchatActor } from "../harness/bitchat-actor";
import { SimDevice, type DeviceSpec } from "../harness/device";
import {
  exactlyOnce,
  noCrashes,
  noForgedSenders,
  noOversizedFrames,
} from "../harness/invariants";
import { media, sameBytes } from "../harness/media-fabric";
import { RadioFabric } from "../harness/radio-fabric";
import { Scenario, waitFor } from "../harness/scenario";

// mesh-service's cap on receiving cards shown at once. Internal to the service,
// so restated here, and M14 fails if the two ever disagree.
const MAX_INBOUND_CARDS = 3;

// An attachment packet that CLAIMS to come from `claimedPeerID`.
function forgeAttachment(opts: {
  claimedPeerID: string;
  recipientPeerID?: string;
  channel?: string;
  content: Uint8Array;
  caption: string;
  timestamp: number;
  signWith?: Uint8Array;
}): string {
  const tlv = encodeFilePacket({
    fileName: "photo.jpg",
    mimeType: "image/jpeg",
    content: opts.content,
    channel: opts.channel,
    caption: opts.caption,
  })!;
  const directed = opts.recipientPeerID !== undefined;
  const packet: Packet = {
    type: PacketType.FILE_TRANSFER,
    ttl: 7,
    flags:
      (directed ? Flags.HAS_RECIPIENT : 0) |
      (opts.signWith !== undefined ? Flags.SIGNED : 0),
    senderID: hexToBytes(opts.claimedPeerID),
    recipientID: directed
      ? hexToBytes(opts.recipientPeerID!)
      : new Uint8Array(8),
    timestamp: opts.timestamp,
    signature: new Uint8Array(64),
    payload: tlv,
  };
  if (opts.signWith !== undefined) {
    packet.signature = signPacket(packet, opts.signWith);
  }
  return bytesToBase64(encodePacket(packet));
}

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

function room(
  s: Scenario,
  specs: DeviceSpec[],
): { radio: RadioFabric; devices: SimDevice[] } {
  const radio = new RadioFabric(s.world);
  const devices = specs.map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  return { radio, devices };
}

const android = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "android",
  seedByte,
});

test("M01 a photo arrives byte-exact and is readable from its bubble", async () => {
  const s = (scenario = new Scenario({
    id: "M01",
    title: "40KB JPEG over BLE: fragment, reassemble, cache, render",
    seed: 3,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  const photo = media.jpeg(40_000);
  const accepted = alice.sendAttachment(channel, photo, {
    type: "image",
    name: "roadblock.jpg",
    mimeType: "image/jpeg",
  });
  s.check("the send was accepted by a transport", accepted);

  const arrived = await waitFor(
    s.world,
    () => bob.attachments(channel).length > 0,
    60_000,
  );
  s.check(
    "the attachment arrived",
    arrived,
    `bob has ${bob.attachments(channel).length} attachment(s), ${bob.files().length} file(s) cached`,
  );

  const bubble = bob.attachments(channel)[0];
  s.check(
    "it is rendered as an image with its filename",
    bubble?.attachment?.type === "image" &&
      bubble.attachment.name === "roadblock.jpg",
    `type=${String(bubble?.attachment?.type)} name=${String(bubble?.attachment?.name)}`,
  );
  s.check(
    "the declared size matches what was sent",
    bubble?.attachment?.sizeBytes === photo.length,
    `sizeBytes=${String(bubble?.attachment?.sizeBytes)} sent=${photo.length}`,
  );

  const stored = bubble?.attachment?.uri
    ? bob.readAttachment(bubble.attachment.uri)
    : null;
  s.check(
    "the cached file is byte-identical to what alice sent",
    stored !== null && sameBytes(stored, photo),
    stored === null
      ? "nothing at the bubble's uri"
      : `${stored.length} bytes cached vs ${photo.length} sent`,
  );
  s.expectNone("exactly once", exactlyOnce(devices));
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M10 a photo at the send budget arrives, every frame legal", async () => {
  const s = (scenario = new Scenario({
    id: "M10",
    title: "256KiB JPEG: the largest photo Airhop will put on the air",
    seed: 31,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  // A full-size photo is hundreds of fragments, the path where a sizing mistake
  // or a stalled assembly actually shows up.
  const photo = media.jpeg(MAX_SENT_IMAGE_BYTES);
  const accepted = alice.sendAttachment(channel, photo, {
    type: "image",
    name: "big.jpg",
    mimeType: "image/jpeg",
  });
  s.check("the send was accepted by a transport", accepted);

  const arrived = await waitFor(
    s.world,
    () => bob.attachments(channel).length > 0,
    120_000,
  );
  s.check(
    "a photo at the send budget still arrives whole",
    arrived,
    `bob has ${bob.attachments(channel).length} attachment(s)`,
  );

  const bubble = bob.attachments(channel)[0];
  const stored = bubble?.attachment?.uri
    ? bob.readAttachment(bubble.attachment.uri)
    : null;
  s.check(
    "byte-identical after several hundred fragments",
    stored !== null && sameBytes(stored, photo),
    stored === null
      ? "nothing at the bubble's uri"
      : `${stored.length} bytes cached vs ${photo.length} sent`,
  );

  s.expectNone("exactly once", exactlyOnce(devices));
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M17 a photo reaches neighbors on narrow links, cut once for the narrowest", async () => {
  // A notification is held to the MTU its central negotiated: 182 bytes here,
  // and 20 from a central that never exchanges one.
  // The narrow phones only dial out (no peripheral role), so every link to
  // them is one they dialed and everything sent down it is a notification.
  // Fragments cut for a full 512-byte frame would reach only the 512
  // neighbor; one set cut for 182 reaches all three, and the 20-byte one must
  // not shrink it to nothing.
  const s = (scenario = new Scenario({
    id: "M17",
    title: "per-link frame limits: 20, 182, 244 and 512 around one hub",
    seed: 37,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-tiny", 20);
  radio.limitNotifications("b-old", 182);
  radio.limitNotifications("c-mid", 244);
  const dialer = (id: string, seedByte: number): DeviceSpec => ({
    ...android(id, seedByte),
    canAdvertise: false,
  });
  const devices = [
    dialer("a-tiny", 11),
    dialer("b-old", 22),
    dialer("c-mid", 33),
    android("d-new", 44),
    android("hub", 55),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [, old, mid, fresh, hub] = devices;
  const receivers = [old, mid, fresh];
  await waitFor(
    s.world,
    () => receivers.every((d) => d.isDirectPeer(hub.peerID)),
    30_000,
  );

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  const photo = media.jpeg(20_000);
  hub.sendAttachment(channel, photo, {
    type: "image",
    name: "narrow.jpg",
    mimeType: "image/jpeg",
  });
  const arrived = await waitFor(
    s.world,
    () => receivers.every((d) => d.attachments(channel).length > 0),
    120_000,
  );
  s.check(
    "every neighbor able to carry a fragment has the photo",
    arrived,
    receivers
      .map((d) => `${d.id}=${String(d.attachments(channel).length)}`)
      .join(" "),
  );
  for (const d of receivers) {
    const uri = d.attachments(channel)[0]?.attachment?.uri;
    const stored = uri === undefined ? null : d.readAttachment(uri);
    s.check(
      `${d.id}'s copy is byte-identical`,
      stored !== null && sameBytes(stored, photo),
    );
  }

  // A private photo to the 182 neighbor: the handshake, the sealed file and
  // its receipt all cross the narrow link.
  const thread = `dm:${old.peerID}`;
  hub.send(thread, "one more");
  const sealable = await waitFor(
    s.world,
    () => hub.mesh?.canSealPrivateMedia(old.peerID) === true,
    30_000,
  );
  s.check("a session with the 182 neighbor is up", sealable);
  const secret = media.jpeg(6_000);
  hub.sendAttachment(thread, secret, {
    type: "image",
    name: "private.jpg",
    mimeType: "image/jpeg",
  });
  const sealedIn = await waitFor(
    s.world,
    () => old.attachments(`dm:${hub.peerID}`).length > 0,
    60_000,
  );
  s.check("the private photo crossed the narrow link", sealedIn);

  s.expectNone("every frame fits its link", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M18 a relay cuts a long packet for its narrow link but never re-cuts a fragment", async () => {
  // A chain: the sender's one link is a full 512, the relay's link onward is
  // a 182 notification to a phone that only dials out. A long message arrives
  // whole and the relay cuts it for the narrow link. The sender's photo
  // arrives already cut for 512, and a fragment is never cut again, so it
  // stops at the relay rather than going onward as frames the narrow link
  // would truncate.
  const s = (scenario = new Scenario({
    id: "M18",
    title: "relaying across a narrow link: packets re-cut, fragments not",
    seed: 41,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-old", 182);
  const devices = [
    { ...android("a-old", 11), canAdvertise: false },
    android("m-relay", 22),
    android("z-sender", 33),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  radio.setChain(["a-old", "m-relay", "z-sender"]);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [old, relay, sender] = devices;
  await waitFor(
    s.world,
    () => relay.isDirectPeer(old.peerID) && relay.isDirectPeer(sender.peerID),
    30_000,
  );

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  // A public message is verified against a key learned from an announce, so
  // the far end has to have heard the sender's first.
  await waitFor(s.world, () => old.peers().includes(sender.peerID), 60_000);
  const long =
    "Water point by the old mill is dry, so we moved north past the quarry. " +
    "Bring spare batteries and a paper map; the ridge trail forks twice " +
    "after the bridge, take the left both times. Medic tent opens at dawn " +
    "near the bus depot, ask for Lena or Tomas if the gate is locked. " +
    "Radios on channel six, check in every hour on the hour.";
  sender.send(channel, long);
  const relayed = await waitFor(
    s.world,
    () => old.texts(channel).includes(long),
    30_000,
  );
  s.check(
    "a message longer than the narrow link crosses it",
    relayed,
    `sender=${String(sender.texts(channel).length)} relay=${String(relay.texts(channel).length)} old=${String(old.texts(channel).length)}`,
  );

  const photo = media.jpeg(8_000);
  sender.sendAttachment(channel, photo, {
    type: "image",
    name: "chain.jpg",
    mimeType: "image/jpeg",
  });
  const atRelay = await waitFor(
    s.world,
    () => relay.attachments(channel).length > 0,
    60_000,
  );
  s.check("the relay has the photo", atRelay);

  s.expectNone("every frame fits its link", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M19 live DM voice crosses a link too narrow for one sealed frame", async () => {
  // A sealed live frame is padded past what a 182-byte notification carries.
  // Written whole it is refused at the link and the burst is silent; cut
  // into fragments, as bitchat sends it, every frame arrives.
  const s = (scenario = new Scenario({
    id: "M19",
    title: "live DM voice over a 182-byte link",
    seed: 43,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-old", 182);
  const devices = [
    { ...android("a-old", 11), canAdvertise: false },
    android("hub", 22),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [old, hub] = devices;
  await waitFor(s.world, () => old.isDirectPeer(hub.peerID), 30_000);

  const thread = `dm:${old.peerID}`;
  hub.send(thread, "can you hear me");
  const sealed = await waitFor(
    s.world,
    () => hub.mesh?.canSealPrivateMedia(old.peerID) === true,
    30_000,
  );
  s.check("a session with the 182 neighbor is up", sealed);

  old.listenTo(`dm:${hub.peerID}`);
  s.check("hub keyed up", await hub.startVoiceBurst(thread));
  await s.world.advance(1_500);
  await hub.stopVoiceBurst();
  await s.world.advance(2_000);
  const played = old.voice?.framesPlayed.length ?? 0;
  s.check("the old phone heard the burst", played > 0, `${String(played)}`);

  s.expectNone("every frame fits its link", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M20 a link whose MTU exchange lands late hears the greeting it missed", async () => {
  // A central that subscribes before exchanging its MTU leaves 20 bytes a
  // notification, too few for an announce whole or for one fragment of it.
  // When the exchange lands the link is greeted then, rather than waiting on
  // the next periodic announce.
  const s = (scenario = new Scenario({
    id: "M20",
    title: "greeting a link once its MTU exchange lands",
    seed: 47,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-late", 20);
  const devices = [
    { ...android("a-late", 11), canAdvertise: false },
    android("hub", 22),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [late, hub] = devices;
  await waitFor(s.world, () => hub.isDirectPeer(late.peerID), 30_000);
  await s.world.advance(3_000);
  s.check(
    "nothing from the hub fits 20 bytes, so the late phone has not heard it",
    !late.peers().includes(hub.peerID),
  );

  // At once: the periodic announce, the other way it could arrive, is
  // seconds out.
  radio.renegotiateNotifications("a-late", 182);
  const greeted = await waitFor(
    s.world,
    () => late.peers().includes(hub.peerID),
    300,
  );
  s.check("the hub's greeting followed the exchange at once", greeted);

  s.expectNone("every frame fits its link", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M21 a large room file leaves out a neighbor too narrow to finish it in time", async () => {
  // Cut for a 182-byte neighbor, 700 KB is over 5,000 fragments, more than
  // the room's pacing lands inside a receiver's assembly lifetime with room
  // to spare. That neighbor is left out of the budget, as one under 112 bytes
  // is: everyone else gets the file in full frames, and it gets no write of
  // it. A private file that large to it alone does not start.
  const s = (scenario = new Scenario({
    id: "M21",
    title: "a narrow neighbor that could not finish a large file is left out",
    seed: 53,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-old", 182);
  const devices = [
    { ...android("a-old", 11), canAdvertise: false },
    android("d-new", 22),
    android("hub", 33),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [old, fresh, hub] = devices;
  await waitFor(
    s.world,
    () => old.isDirectPeer(hub.peerID) && fresh.isDirectPeer(hub.peerID),
    30_000,
  );

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  let toOld = 0;
  radio.tapWrites((from, linkID, dataBase64) => {
    const packet = decodePacket(base64ToBytes(dataBase64));
    if (from === hub.id && linkID.endsWith("a-old")) {
      if (packet?.type === PacketType.FRAGMENT) toOld++;
    }
  });
  const file = media.pdf(700_000);
  let outcome: boolean | null = null;
  hub.sendAttachment(
    channel,
    file,
    { type: "document", name: "big.pdf", mimeType: "application/pdf" },
    (ok) => {
      outcome = ok;
    },
  );
  const arrived = await waitFor(
    s.world,
    () => fresh.attachments(channel).length > 0,
    120_000,
  );
  s.check("the full-frame neighbor has the file", arrived);
  const uri = fresh.attachments(channel)[0]?.attachment?.uri;
  const stored = uri === undefined ? null : fresh.readAttachment(uri);
  s.check(
    "its copy is byte-identical",
    stored !== null && sameBytes(stored, file),
  );
  s.check("the narrow neighbor was sent none of it", toOld === 0, `${toOld}`);
  await waitFor(s.world, () => outcome !== null, 30_000);
  s.check("the send settled as sent", outcome === true, `${String(outcome)}`);

  const thread = `dm:${old.peerID}`;
  hub.send(thread, "a big one coming");
  await waitFor(
    s.world,
    () => hub.mesh?.canSealPrivateMedia(old.peerID) === true,
    30_000,
  );
  let dmOutcome: boolean | null = null;
  hub.sendAttachment(
    thread,
    media.pdf(900_000),
    { type: "document", name: "bigger.pdf", mimeType: "application/pdf" },
    (ok) => {
      dmOutcome = ok;
    },
  );
  s.check(
    "a private file too large for its 182-byte link to finish is refused",
    dmOutcome === false,
    `${String(dmOutcome)}`,
  );

  s.expectNone("every frame fits its link", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M22 a large room file with only a narrow neighbor is refused", async () => {
  // The same file with nobody able to finish it: refused before a write,
  // rather than paced for minutes into an assembly that expires.
  const s = (scenario = new Scenario({
    id: "M22",
    title: "a room file no neighbor could finish in time",
    seed: 59,
  }));
  const radio = new RadioFabric(s.world);
  radio.limitNotifications("a-old", 182);
  const devices = [
    { ...android("a-old", 11), canAdvertise: false },
    android("hub", 22),
  ].map((spec) => SimDevice.create(s.world, spec));
  for (const d of devices) radio.add(d);
  s.track(...devices);
  for (const d of devices) d.launch();
  const [old, hub] = devices;
  await waitFor(s.world, () => old.isDirectPeer(hub.peerID), 30_000);

  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  let outcome: boolean | null = null;
  hub.sendAttachment(
    channel,
    media.pdf(700_000),
    { type: "document", name: "big.pdf", mimeType: "application/pdf" },
    (ok) => {
      outcome = ok;
    },
  );
  s.check(
    "the send is refused at once",
    outcome === false,
    `${String(outcome)}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M02 three phones sending photos to one receiver at the same time", async () => {
  const s = (scenario = new Scenario({
    id: "M02",
    title: "parallel inbound transfers contend for one radio",
    seed: 17,
  }));
  const { radio, devices } = room(s, [
    android("hub", 11),
    android("a", 22),
    android("b", 33),
    android("c", 44),
  ]);
  const [hub, ...senders] = devices;
  await waitFor(
    s.world,
    () => senders.every((d) => d.peers().includes(hub.peerID)),
    30_000,
  );
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  // All three start on the same tick, so the radio refuses writes and the
  // pacer has to back off rather than lose a file.
  const sent = new Map<string, Uint8Array>();
  for (const sender of senders) {
    const bytes = media.jpeg(20_000 + sender.id.charCodeAt(0) * 7);
    sent.set(sender.id, bytes);
    sender.sendAttachment(channel, bytes, {
      type: "image",
      name: `${sender.id}.jpg`,
      mimeType: "image/jpeg",
    });
  }

  const allIn = await waitFor(
    s.world,
    () => hub.attachments(channel).length >= 3,
    120_000,
  );
  s.check(
    "all three transfers completed",
    allIn,
    `hub received ${hub.attachments(channel).length} of 3`,
  );

  for (const sender of senders) {
    const bubble = hub
      .attachments(channel)
      .find((m) => m.attachment?.name === `${sender.id}.jpg`);
    const original = sent.get(sender.id);
    const stored =
      bubble?.attachment?.uri !== undefined
        ? hub.readAttachment(bubble.attachment.uri)
        : null;
    s.check(
      `${sender.id}'s photo arrived intact and was not mixed with another`,
      stored !== null && original !== undefined && sameBytes(stored, original),
      stored === null
        ? "missing"
        : `${stored.length} bytes vs ${String(original?.length)} sent`,
    );
  }
  s.expectNone("exactly once", exactlyOnce(devices));
  s.expectNone("no forged senders", noForgedSenders(devices));
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M03 a file that lies about its type is refused", async () => {
  const s = (scenario = new Scenario({
    id: "M03",
    title: "declared image/jpeg, actually a PDF",
    seed: 21,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  // A real photo first, so a later refusal cannot be explained by a broken link.
  alice.sendAttachment(channel, media.jpeg(8_000), {
    type: "image",
    name: "real.jpg",
    mimeType: "image/jpeg",
  });
  const good = await waitFor(
    s.world,
    () => bob.attachments(channel).length === 1,
    60_000,
  );
  s.check("a genuine photo gets through", good);

  // Now bytes whose magic says PDF while the packet claims JPEG. The receiver
  // checks magic against the declared type precisely so a file cannot lie about
  // what it is (PROTOCOLS.md 3.2).
  alice.sendAttachment(channel, media.pdf(8_000), {
    type: "image",
    name: "not-really.jpg",
    mimeType: "image/jpeg",
  });
  await s.world.advance(30_000);

  const liar = bob
    .attachments(channel)
    .find((m) => m.attachment?.name === "not-really.jpg");
  s.check(
    "a file whose magic bytes contradict its MIME is not rendered",
    liar === undefined,
    `bob attachments: ${bob
      .attachments(channel)
      .map((m) => String(m.attachment?.name))
      .join(", ")}`,
  );
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M04 a voice note is delivered as a playable file", async () => {
  const s = (scenario = new Scenario({
    id: "M04",
    title: "recorded AAC sent as a file, with its duration",
    seed: 23,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  const note = media.voiceNote(24_000);
  alice.sendAttachment(channel, note, {
    type: "voice",
    name: "note.m4a",
    mimeType: "audio/aac",
    durationMs: 7_400,
  });

  const arrived = await waitFor(
    s.world,
    () => bob.attachments(channel).length > 0,
    60_000,
  );
  s.check("the voice note arrived", arrived);

  const bubble = bob.attachments(channel)[0];
  s.check(
    "it renders as voice, not as a document",
    bubble?.attachment?.type === "voice",
    `type=${String(bubble?.attachment?.type)}`,
  );
  s.check(
    "its duration survived the wire (Airhop TLV 0x06)",
    bubble?.attachment?.durationMs === 7_400,
    `durationMs=${String(bubble?.attachment?.durationMs)}`,
  );
  const stored =
    bubble?.attachment?.uri !== undefined
      ? bob.readAttachment(bubble.attachment.uri)
      : null;
  s.check(
    "the audio is on disk and playable, byte-exact",
    stored !== null && sameBytes(stored, note),
    stored === null ? "no bytes at the uri" : `${stored.length} bytes`,
  );
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M08 an attachment cannot be forged, misrouted, or aimed at a room you never joined", async () => {
  // Attachments carry the same authority as text (they render in a thread with
  // a sender's name on them), so they need the same three rules text has.
  const s = (scenario = new Scenario({
    id: "M08",
    title: "attachment forgery, confused deputy, and channel injection",
    seed: 41,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("mallory", 77),
  ]);
  const [alice, bob, mallory] = devices;
  await waitFor(s.world, () => bob.peers().includes(alice.peerID), 20_000);
  await waitFor(s.world, () => bob.peers().includes(mallory.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  const captions = (): string[] =>
    [...bob.texts(channel), ...bob.texts(`dm:${alice.peerID}`)].filter(Boolean);

  // What bob forwards under alice's name while alice herself sends nothing.
  let relayedAsAlice = 0;
  const stopTap = radio.tapWrites((who, _linkID, dataBase64) => {
    if (who !== bob.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (
      p !== null &&
      (p.type === PacketType.FILE_TRANSFER || p.type === PacketType.FRAGMENT) &&
      bytesToHex(p.senderID) === alice.peerID
    ) {
      relayedAsAlice++;
    }
  });

  // 1. Unsigned, claiming alice. Only a signature check on the attachment path
  //    itself stops it.
  radio.injectTo(
    bob.id,
    mallory.id,
    forgeAttachment({
      claimedPeerID: alice.peerID,
      recipientPeerID: bob.peerID,
      content: media.jpeg(2_000),
      caption: "unsigned, claiming alice",
      timestamp: s.world.wallClock(),
    }),
  );
  await s.world.advance(2_000);
  s.check(
    "an UNSIGNED attachment claiming a known peer is not rendered",
    !captions().includes("unsigned, claiming alice"),
    `bob sees [${captions().join(" | ")}]`,
  );

  // 2. Signed, but with mallory's key while claiming alice's ID.
  radio.injectTo(
    bob.id,
    mallory.id,
    forgeAttachment({
      claimedPeerID: alice.peerID,
      recipientPeerID: bob.peerID,
      content: media.jpeg(2_000),
      caption: "signed by the wrong key",
      timestamp: s.world.wallClock(),
      signWith: mallory.identity.signingPrivKey,
    }),
  );
  await s.world.advance(2_000);
  s.check(
    "an attachment signed by the WRONG key is not rendered",
    !captions().includes("signed by the wrong key"),
    `bob sees [${captions().join(" | ")}]`,
  );

  // 3. Confused deputy: correctly signed by mallory, but addressed to ALICE.
  //    Bob is only a relay here and must forward without ever rendering it.
  //    Rendered, it would land in bob's thread with mallory, which is how a
  //    private photo would leak to every node within seven hops of either end.
  radio.injectTo(
    bob.id,
    mallory.id,
    forgeAttachment({
      claimedPeerID: mallory.peerID,
      recipientPeerID: alice.peerID,
      content: media.jpeg(2_000),
      caption: "addressed to alice, not bob",
      timestamp: s.world.wallClock(),
      signWith: mallory.identity.signingPrivKey,
    }),
  );
  await s.world.advance(2_000);
  s.check(
    "an attachment addressed to someone else is relayed but never rendered",
    ![
      ...bob.texts(channel),
      ...bob.texts(`dm:${mallory.peerID}`),
      ...bob.texts(`dm:${alice.peerID}`),
    ].includes("addressed to alice, not bob"),
    `bob sees [${captions().join(" | ")}]`,
  );

  // 4. Channel injection: a genuinely signed broadcast from mallory tagged for
  //    a room bob never joined. Honoring the tag verbatim would create the
  //    room on the spot to hold it.
  radio.injectTo(
    bob.id,
    mallory.id,
    forgeAttachment({
      claimedPeerID: mallory.peerID,
      channel: "#never-joined",
      content: media.jpeg(2_000),
      caption: "into a room you never joined",
      timestamp: s.world.wallClock(),
      signWith: mallory.identity.signingPrivKey,
    }),
  );
  await s.world.advance(2_000);
  s.check(
    "an attachment cannot conjure a channel bob never joined",
    !bob.channels().includes("#never-joined"),
    `bob's rooms = [${bob.channels().join(", ")}]`,
  );

  // 5. A public photo under alice's ID, signed by mallory, arriving whole as it
  //    would over Wi-Fi or LAN. Relaying it would cut it into Bluetooth
  //    fragments for every other neighbor.
  radio.injectTo(
    bob.id,
    mallory.id,
    forgeAttachment({
      claimedPeerID: alice.peerID,
      content: media.jpeg(2_000),
      caption: "public, claiming alice",
      timestamp: s.world.wallClock(),
      signWith: mallory.identity.signingPrivKey,
    }),
  );
  await s.world.advance(5_000);
  stopTap();
  s.check(
    "no forged file under alice's name left bob, whole or in fragments",
    relayedAsAlice === 0,
    `${relayedAsAlice} written`,
  );
  s.check(
    "nor was it rendered",
    !captions().includes("public, claiming alice"),
  );

  // The control: a real attachment from alice still arrives. A rule that
  // dropped everything would pass every check above and be worthless. A DM
  // attachment needs a session, which a text opens.
  alice.send(`dm:${bob.peerID}`, "photo coming");
  await waitFor(
    s.world,
    () => alice.mesh?.canSealPrivateMedia(bob.peerID) === true,
    30_000,
  );
  alice.sendAttachment(`dm:${bob.peerID}`, media.jpeg(3_000), {
    type: "image",
    name: "real.jpg",
    mimeType: "image/jpeg",
    caption: "genuinely alice",
  });
  const arrived = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("genuinely alice"),
    30_000,
  );
  s.check("a genuine attachment from alice still arrives", arrived);

  s.expectNone("no forged senders", noForgedSenders(devices));
  // No frame-size check here. This scenario deliberately injects packets far
  // past the link limit, and bob relaying one is the app under test behaving
  // correctly rather than a sender sizing a frame wrong.
  s.expectNone("process health", noCrashes(devices));
  s.assert();
});

test("M07 a recorded voice burst cannot be replayed later at someone else", async () => {
  // Live voice is the one feature where a signature alone is not enough.
  //
  // The signing preimage normalizes ttl and isRSR, so a captured VOICE_FRAME
  // replays byte-for-byte and verifies perfectly against the real speaker's
  // announce-bound key. The deduplicator is no defense either: its window is
  // five minutes and its state is per device, so it has nothing to say about a
  // phone that never heard the original. Without a freshness bound, someone
  // could record Alice in one room and play her voice out of a stranger's phone
  // later, attributed to her and presented as live.
  const s = (scenario = new Scenario({
    id: "M07",
    title: "voice burst replay",
    seed: 31,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("carol", 33),
    android("dave", 44),
  ]);
  const [alice, bob, carol, dave] = devices;
  // Out of range while alice speaks, so nothing of her burst sits in his
  // deduplicator when it is replayed at him.
  radio.setIsolated(dave.id, true);
  await waitFor(s.world, () => bob.peers().includes(alice.peerID), 20_000);
  await waitFor(s.world, () => carol.peers().includes(alice.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  bob.listenTo(channel);
  carol.listenTo(channel);
  dave.listenTo(channel);

  // Capture everything Alice puts on the air, exactly as an attacker with a
  // radio would. No keys, no session, no cooperation from anyone.
  const captured: string[] = [];
  const untap = radio.tapWrites((fromID, _linkID, dataBase64) => {
    if (fromID === alice.id) captured.push(dataBase64);
  });

  const started = await alice.startVoiceBurst(channel);
  s.check("the microphone opened", started);
  await s.world.advance(1_000);
  await alice.stopVoiceBurst();
  await s.world.advance(2_000);
  untap();

  const heardLive = carol.voice?.framesPlayed.length ?? 0;
  s.check(
    "carol heard the burst live",
    heardLive > 0,
    `${String(heardLive)} frames played`,
  );
  s.check("frames were captured off the air", captured.length > 0);

  // 45 s on: inside the two-minute ingress window every packet gets, past the
  // 30 s a burst lives. Stale audio is not worth anyone's airtime either, so
  // dave neither plays nor forwards it.
  const spokenAt = s.world.wallClock();
  radio.setIsolated(dave.id, false);
  const daveHeard = await waitFor(
    s.world,
    () => dave.peers().includes(alice.peerID),
    30_000,
  );
  s.check("dave came into range", daveHeard);
  await s.world.advance(Math.max(0, spokenAt + 45_000 - s.world.wallClock()));
  let daveRelayed = 0;
  const unwatch = radio.tapWrites((fromID, _linkID, dataBase64) => {
    if (fromID !== dave.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (p?.type === PacketType.VOICE_FRAME) daveRelayed++;
  });
  for (const frame of captured) radio.injectTo(dave.id, alice.id, frame);
  await s.world.advance(3_000);
  unwatch();
  s.check(
    "a 45 s old burst is neither played nor relayed",
    (dave.voice?.framesPlayed.length ?? 0) === 0 && daveRelayed === 0,
    `played=${String(dave.voice?.framesPlayed.length)} relayed=${daveRelayed}`,
  );

  // Well past the 30s window. Also past the deduplicator's five minutes, so
  // dedup cannot be what refuses the replay.
  await s.world.advance(10 * 60 * 1000);

  const bobBefore = bob.voice?.framesPlayed.length ?? 0;
  for (const frame of captured) radio.injectTo(bob.id, alice.id, frame);
  await s.world.advance(3_000);

  s.check(
    "replaying alice's recorded burst plays nothing",
    (bob.voice?.framesPlayed.length ?? 0) === bobBefore,
    `before=${String(bobBefore)} after=${String(bob.voice?.framesPlayed.length)}`,
  );

  // A fresh burst under alice's ID signed by a stranger's key, padded past one
  // frame so it arrives as fragments. Nobody fragments a real burst, and a
  // reassembled packet is never relayed, so this is a way round the relay
  // gate; it must meet the same check there.
  const strangerKey = ed25519.utils.randomSecretKey();
  const forgedBurst = randomBytes(8);
  const forgeFrame = (payload: Uint8Array): void => {
    const packet: Packet = {
      type: PacketType.VOICE_FRAME,
      ttl: 7,
      flags: Flags.SIGNED,
      senderID: hexToBytes(alice.peerID),
      recipientID: new Uint8Array(8),
      timestamp: s.world.wallClock(),
      signature: new Uint8Array(64),
      payload,
    };
    packet.signature = signPacket(packet, strangerKey);
    for (const f of fragmentPacket(packet, { peerID: alice.peerID })) {
      radio.injectTo(bob.id, carol.id, bytesToBase64(encodePacket(f)));
    }
  };
  const padded = randomBytes(600);
  padded.set(encodeBurstStart(forgedBurst, VoiceCodec.AAC_LC_16KHZ_MONO));
  forgeFrame(padded);
  forgeFrame(
    encodeBurstData(forgedBurst, 1, [
      randomBytes(150),
      randomBytes(150),
      randomBytes(150),
      randomBytes(150),
    ]),
  );
  await s.world.advance(3_000);
  s.check(
    "a forged burst sent as fragments plays nothing",
    (bob.voice?.framesPlayed.length ?? 0) === bobBefore,
    `before=${String(bobBefore)} after=${String(bob.voice?.framesPlayed.length)}`,
  );
  s.expectNone("no forged senders", noForgedSenders(devices));
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert();
});

test("M05 live push-to-talk reaches the other phone's speaker", async () => {
  const s = (scenario = new Scenario({
    id: "M05",
    title: "a burst is captured, packetized, relayed, buffered and played",
    seed: 29,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  // Bob is looking at the thread, which is what makes audio audible at all.
  bob.listenTo(channel);
  s.check(
    "alice may talk on this channel",
    alice.canSendLiveVoice(channel),
    "a peer is reachable and live voice is enabled",
  );

  const started = await alice.startVoiceBurst(channel);
  s.check("the microphone opened", started);
  // Hold the button for about a second of speech.
  await s.world.advance(1_000);
  await alice.stopVoiceBurst();
  // Past the 350ms jitter buffer, so the receiver has released what it holds.
  await s.world.advance(2_000);

  s.check(
    "alice's microphone actually ran",
    (alice.voice?.captureStarted ?? 0) > 0 &&
      (alice.voice?.captureStopped ?? 0) > 0,
    `started=${String(alice.voice?.captureStarted)} stopped=${String(alice.voice?.captureStopped)}`,
  );
  s.check(
    "voice packets went on the air as VOICE_FRAME (0x29)",
    radio.countOfType(0x29) > 0,
    `airtime: ${radio.airtimeReport()}`,
  );
  s.check(
    "bob's speaker received frames",
    (bob.voice?.framesPlayed.length ?? 0) > 0,
    `${String(bob.voice?.framesPlayed.length)} frames played`,
  );
  // PROTOCOLS.md 3.1: a voice payload stays under 210 bytes so it never enters
  // the fragment scheduler and cannot starve a file transfer.
  s.check(
    "no voice packet was large enough to be fragmented",
    radio.countOfType(0x20) === 0,
    `FRAGMENT packets seen: ${radio.countOfType(0x20)}`,
  );
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M06 talking while a file is in flight starves neither", async () => {
  const s = (scenario = new Scenario({
    id: "M06",
    title: "a photo transfer and a voice burst share one radio",
    seed: 31,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);
  bob.listenTo(channel);

  const photo = media.jpeg(60_000);
  alice.sendAttachment(channel, photo, {
    type: "image",
    name: "busy.jpg",
    mimeType: "image/jpeg",
  });
  // Start talking a moment into the transfer, so the two genuinely overlap.
  await s.world.advance(400);
  const talking = await alice.startVoiceBurst(channel);
  s.check("the burst opened while a transfer was running", talking);
  await s.world.advance(1_200);
  await alice.stopVoiceBurst();

  const done = await waitFor(
    s.world,
    () => bob.attachments(channel).length > 0,
    120_000,
  );
  s.check(
    "the file still completed",
    done,
    `bob has ${bob.attachments(channel).length} attachment(s)`,
  );
  const bubble = bob.attachments(channel)[0];
  const stored =
    bubble?.attachment?.uri !== undefined
      ? bob.readAttachment(bubble.attachment.uri)
      : null;
  s.check(
    "and arrived byte-exact despite the contention",
    stored !== null && sameBytes(stored, photo),
    stored === null ? "missing" : `${stored.length} of ${photo.length} bytes`,
  );
  s.check(
    "the audio was heard too",
    (bob.voice?.framesPlayed.length ?? 0) > 0,
    `${String(bob.voice?.framesPlayed.length)} frames played`,
  );
  s.check(
    "both traffic classes were on the air",
    radio.countOfType(0x29) > 0 && radio.countOfType(0x20) > 0,
    radio.airtimeReport(),
  );
  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M09 a private photo is sealed in the session, not signed in the open", async () => {
  // What this is really about: a DM attachment sent as a signed FILE_TRANSFER.
  // Signed means a relay cannot forge it; it does NOT mean a relay cannot read
  // it, so a private photo in that form is legible to every node it passes
  // through. A DM attachment therefore goes only sealed, and with no proof of
  // the capability to open one, it does not go at all.
  //
  // The seal is gated on the recipient having proven capability bit 8 inside a
  // Noise session (payload 0x21), never on the bit it announced: an announce
  // is self-signed with a key it carries itself, so gating on that would let
  // anyone in radio range clear the bit for a peer and force every attachment
  // back into the clear.
  const s = (scenario = new Scenario({
    id: "M09",
    title: "a DM attachment never appears in cleartext on the air",
    seed: 21,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("relay", 33),
  ]);
  const [alice, bob] = devices;
  // A DM attachment needs a DIRECT link, not merely a known peer: a file is far
  // too large to flood, so mesh-service refuses the send outright without one.
  const direct = await waitFor(
    s.world,
    () => alice.isDirectPeer(bob.peerID) && bob.isDirectPeer(alice.peerID),
    30_000,
  );
  s.check("alice and bob hold a direct link", direct);

  // Each side keys the thread by the OTHER peer.
  const aliceThread = `dm:${bob.peerID}`;
  const bobThread = `dm:${alice.peerID}`;
  alice.openThread(aliceThread);
  bob.openThread(bobThread);

  // A DM has to happen first: the Noise session, and therefore the 0x21 proof
  // that authorizes sealing, is established by talking. This is the real
  // sequence a person goes through, not a shortcut around it.
  alice.send(aliceThread, "sending you the photo");
  const talked = await waitFor(
    s.world,
    () => bob.texts(bobThread).includes("sending you the photo"),
    30_000,
  );
  s.check("a session was established by the first message", talked);

  // Then wait for the thing that actually authorizes sealing, rather than
  // treating "the text arrived" as a proxy for it. Bob receiving alice's
  // message proves alice's session works; it does NOT prove alice has yet
  // processed bob's 0x21 coming the other way, and that is what she needs.
  // A send in that window is refused, which would test the refusal (M15)
  // rather than the seal.
  const sealable = await waitFor(
    s.world,
    () => alice.mesh?.canSealPrivateMedia(bob.peerID) === true,
    30_000,
  );
  s.check("bob has proven he can read sealed media", sealable);
  // The same proof carries bit 25, without which a pin is not offered.
  s.check(
    "and that he reads location pins",
    alice.mesh?.peerAcceptsLocationPin(bob.peerID) === true,
  );

  // Watch every byte alice puts on the air from here on.
  const onAir: Packet[] = [];
  const stopTap = radio.tapWrites((who, _linkID, dataBase64) => {
    if (who !== alice.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (p !== null) onAir.push(p);
  });

  const photo = media.jpeg(20_000);
  const accepted = alice.sendAttachment(aliceThread, photo, {
    type: "image",
    name: "private.jpg",
    mimeType: "image/jpeg",
  });
  s.check("the send was accepted by a transport", accepted);

  const arrived = await waitFor(
    s.world,
    () => bob.attachments(bobThread).length > 0,
    60_000,
  );
  stopTap();

  s.check(
    "the photo still arrives",
    arrived,
    `bob has ${bob.attachments(bobThread).length} attachment(s)`,
  );
  const uri = bob.attachments(bobThread)[0]?.attachment?.uri;
  const stored = uri !== undefined ? bob.readAttachment(uri) : null;
  s.check(
    "and it decrypts to the exact bytes alice picked",
    stored !== null && sameBytes(stored, photo),
    stored === null
      ? "nothing at the bubble's uri"
      : `${stored.length} bytes cached vs ${photo.length} sent`,
  );

  const fragments = onAir.filter((p) => p.type === PacketType.FRAGMENT);
  s.check(
    "the file went out fragmented, as any file does",
    fragments.length > 0,
    `saw ${String(fragments.length)} fragments`,
  );

  // The load-bearing assertion. Checking only for a whole FILE_TRANSFER packet
  // would be worthless: a 20KB file is always split, so no whole file packet is
  // transmitted either way, and that check passes just as happily when the
  // photo crosses the mesh in the clear. The fragment header names the inner
  // type it carries (byte 12), which is what distinguishes the two wire forms.
  const innerTypes = new Set(
    fragments.map((f) => (f.payload.length > 12 ? f.payload[12] : -1)),
  );
  s.check(
    "every fragment carries a Noise-encrypted packet, not a file packet",
    fragments.length > 0 && !innerTypes.has(PacketType.FILE_TRANSFER),
    `inner types seen: [${[...innerTypes].join(",")}] (${String(PacketType.FILE_TRANSFER)} would be cleartext)`,
  );
  s.check(
    "and no whole cleartext file packet was transmitted either",
    onAir.every((p) => p.type !== PacketType.FILE_TRANSFER),
  );

  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M15 a first photo to a stranger waits for a session instead of going out in the clear", async () => {
  // The seal needs a session, and a stranger nobody has messaged yet has none.
  // A photo as the first act in a conversation is refused and starts the
  // handshake, so the retry goes sealed. That it never crosses the air in the
  // clear is M09's check, which covers every DM attachment.
  const s = (scenario = new Scenario({
    id: "M15",
    title: "a photo before any text starts the handshake and is refused",
    seed: 23,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  const direct = await waitFor(
    s.world,
    () => alice.isDirectPeer(bob.peerID) && bob.isDirectPeer(alice.peerID),
    30_000,
  );
  s.check("alice and bob hold a direct link", direct);

  const aliceThread = `dm:${bob.peerID}`;
  const bobThread = `dm:${alice.peerID}`;
  const photo = media.jpeg(8_000);
  const meta = {
    type: "image",
    name: "first.jpg",
    mimeType: "image/jpeg",
  };
  s.check(
    "the first send is refused while there is no session",
    !alice.sendAttachment(aliceThread, photo, meta),
  );

  const sealable = await waitFor(
    s.world,
    () => alice.mesh?.canSealPrivateMedia(bob.peerID) === true,
    30_000,
  );
  s.check("the refusal started the handshake, and bob proved bit 8", sealable);

  s.check(
    "the retry is accepted",
    alice.sendAttachment(aliceThread, photo, meta),
  );
  const arrived = await waitFor(
    s.world,
    () => bob.attachments(bobThread).length > 0,
    60_000,
  );
  s.check("the photo arrives", arrived);

  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M16 a private photo shows delivered once the other phone has it", async () => {
  // bitchat's private media receipt: both ends derive one stable ID from the
  // sender, the recipient and the file name, the sender's bubble is keyed by
  // it, and the receiver answers a sealed file with a DELIVERED naming it.
  const s = (scenario = new Scenario({
    id: "M16",
    title: "sealed photo under a stable-ID name, acknowledged end to end",
    seed: 29,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
  ]);
  const [alice, bob] = devices;
  await waitFor(
    s.world,
    () => alice.isDirectPeer(bob.peerID) && bob.isDirectPeer(alice.peerID),
    30_000,
  );
  const aliceThread = `dm:${bob.peerID}`;
  const bobThread = `dm:${alice.peerID}`;
  alice.send(aliceThread, "photo coming");
  const sealable = await waitFor(
    s.world,
    () => alice.mesh?.canSealPrivateMedia(bob.peerID) === true,
    30_000,
  );
  s.check("a session with bob's proof is up", sealable);

  // The composer's row, keyed as message-thread keys it.
  const name = "img_3f2b8c1e-9d4a-4e7b-a1c2-5d6e7f8a9b0c.jpg";
  const id = privateMediaStableID(alice.peerID, bob.peerID, name);
  s.check("the name has a stable ID", id !== null);
  (
    alice.store("chatStore").getState() as {
      addMessage: (m: Record<string, unknown>) => void;
    }
  ).addMessage({
    id,
    channel: aliceThread,
    senderID: alice.peerID,
    senderNickname: "alice",
    text: "",
    timestampMs: s.world.wallClock(),
    isMine: true,
    attachment: { type: "image", uri: "file:///sent.jpg", name },
    status: "sending",
  });
  alice.sendAttachment(aliceThread, media.jpeg(6_000), {
    type: "image",
    name,
    mimeType: "image/jpeg",
  });

  const delivered = await waitFor(
    s.world,
    () =>
      alice.messages(aliceThread).find((m) => m.id === id)?.status ===
      "delivered",
    60_000,
  );
  s.check(
    "alice's bubble reaches delivered",
    delivered,
    `status=${String(alice.messages(aliceThread).find((m) => m.id === id)?.status)}`,
  );
  s.check(
    "bob's row carries the same ID",
    bob.attachments(bobThread).some((m) => m.id === id),
  );

  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M12 a photo Airhop sends is reassembled by a bitchat phone", async () => {
  // Byte fixtures prove Airhop's file TLV matches bitchat's layout, and the
  // radio's link limit proves each frame is legal, but neither says a node
  // playing by bitchat's rules can put the fragments back together and get the
  // original photo out. bitchat's decoder rejects a frame over the ATT ceiling,
  // so an oversized fragment means no photo ever arrives, silently, in both
  // directions.
  //
  // Sent at the real send budget, so this also stands as the guard on it:
  // 256 KiB is about eleven seconds of paced fragments, and bitchat abandons a
  // stream thirty seconds after its FIRST fragment. Raise the budget far enough
  // and this scenario reports an expired assembly instead of a photo.
  const s = (scenario = new Scenario({
    id: "M12",
    title: "Airhop photo, reassembled and decoded by bitchat's rules",
    seed: 41,
  }));
  const radio = new RadioFabric(s.world);
  const alice = SimDevice.create(s.world, android("alice", 11));
  const bitchat = new BitchatActor(s.world, {
    id: "bitchat",
    seedByte: 231,
    channels: ["#bluetooth"],
  });
  radio.add(alice);
  radio.add(bitchat);
  s.track(alice);
  alice.launch();
  bitchat.launch();

  const channel = "#bluetooth";
  alice.joinChannel(channel);

  // An unverifiable file packet is dropped, and the signing key travels in the
  // ANNOUNCE, so there is nothing to test until the two have met.
  const met = await waitFor(
    s.world,
    () => bitchat.seen.knownPeers.has(alice.peerID),
    30_000,
  );
  s.check("the bitchat phone learned alice and her signing key", met);

  const photo = media.jpeg(MAX_SENT_IMAGE_BYTES);
  const accepted = alice.sendAttachment(channel, photo, {
    type: "image",
    name: "img_9f8e7d6c-5b4a-4938-8271-6f5e4d3c2b1a.jpg",
    mimeType: "image/jpeg",
  });
  s.check("the send was accepted by a transport", accepted);

  const arrived = await waitFor(
    s.world,
    () => bitchat.seen.filesReceived.length > 0,
    120_000,
  );
  s.check(
    "bitchat reassembled the fragments into a file",
    arrived,
    `filesReceived=${bitchat.seen.filesReceived.length} expired=${bitchat.seen.expiredAssemblies}`,
  );

  const file = bitchat.seen.filesReceived[0];
  s.check(
    "the photo is byte-identical to what alice sent",
    file !== undefined && sameBytes(file.content, photo),
    file === undefined
      ? "nothing decoded"
      : `${file.content.length}B decoded vs ${photo.length}B sent`,
  );
  s.check(
    "the name and MIME survived the TLV",
    file?.mime === "image/jpeg" && (file?.name ?? "").startsWith("img_"),
    `name=${String(file?.name)} mime=${String(file?.mime)}`,
  );
  // A stream that stalls shows up here rather than as a missing photo.
  s.check(
    "no stream was abandoned inside bitchat's assembly window",
    bitchat.seen.expiredAssemblies === 0,
    `${bitchat.seen.expiredAssemblies} expired`,
  );
  s.check(
    "it went as fragmented FILE_TRANSFER, the path bitchat understands",
    radio.countOfType(0x20) > 0,
    `airtime: ${radio.airtimeReport()}`,
  );

  s.expectNone("every frame fits a BLE write", noOversizedFrames(radio));
  s.expectNone("process health", noCrashes([alice]));
  s.assert(true);
});

test("M13 past 100 MiB of received media, the oldest file goes and the newest plays", async () => {
  // bitchat keeps received media under a 100 MiB quota, oldest first. The
  // disk is filled directly rather than over a radio: it is the eviction that
  // is under test, not 100 MiB of Bluetooth.
  const s = (scenario = new Scenario({
    id: "M13",
    title: "received media is capped, and the oldest is what makes room",
    seed: 1313,
  }));
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  const first = media.jpeg(40_000);
  alice.sendAttachment(channel, first, {
    type: "image",
    name: "first.jpg",
    mimeType: "image/jpeg",
  });
  await waitFor(s.world, () => bob.attachments(channel).length === 1, 60_000);

  // Everything received since, up to 20 KB short of room for the next photo.
  // One buffer shared by every entry, so the test holds 1 MiB, not 100.
  const MiB = 1024 * 1024;
  const second = media.jpeg(40_000);
  const filler = new Uint8Array(MiB);
  const room100 = 100 * MiB - first.length - second.length + 20_000;
  const whole = Math.floor(room100 / MiB);
  for (let i = 0; i < whole; i++) {
    bob.seedCacheFile(`airhop_in_${String(i)}_filler.jpg`, filler);
  }
  bob.seedCacheFile(
    "airhop_in_rest_filler.jpg",
    new Uint8Array(room100 - whole * MiB),
  );

  alice.sendAttachment(channel, second, {
    type: "image",
    name: "second.jpg",
    mimeType: "image/jpeg",
  });
  const arrived = await waitFor(
    s.world,
    () => bob.attachments(channel).length === 2,
    60_000,
  );
  s.check("the newest photo arrived", arrived);

  const [oldest, newest] = bob.attachments(channel);
  const oldBytes = oldest?.attachment?.uri
    ? bob.readAttachment(oldest.attachment.uri)
    : null;
  const newBytes = newest?.attachment?.uri
    ? bob.readAttachment(newest.attachment.uri)
    : null;
  s.check(
    "the oldest received file made room, so its bubble reads as not on this device",
    oldBytes === null,
    `oldest still holds ${String(oldBytes?.length)} bytes`,
  );
  s.check(
    "the newest plays, byte for byte",
    newBytes !== null && sameBytes(newBytes, second),
  );
  const received = bob
    .files()
    .filter((f) => f.uri.startsWith("file:///cache/airhop_in_"))
    .reduce((sum, f) => sum + f.bytes.length, 0);
  s.check(
    "what bob keeps of others' media fits the quota",
    received <= 100 * MiB,
    `${String(received)} bytes kept`,
  );
  s.check(
    "only as much as needed was evicted",
    bob.files().some((f) => f.uri.endsWith("airhop_in_0_filler.jpg")),
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("M14 a receiving card appears only for a file that could be real, and never more than three", async () => {
  // Fragments carry no signature, so the first one of a stream is a claim
  // anybody can make, one forged frame per card. A card is kept to senders
  // whose file could verify, to a sealed file there is a session to open, and
  // to three at once.
  const s = (scenario = new Scenario({
    id: "M14",
    title: "incoming progress cards under forged fragments",
    seed: 57,
  }));
  const { radio, devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("mallory", 77),
  ]);
  const [alice, bob, mallory] = devices;
  await waitFor(
    s.world,
    () =>
      bob.peers().includes(alice.peerID) &&
      bob.peers().includes(mallory.peerID),
    20_000,
  );
  const channel = "#bluetooth";
  for (const d of devices) d.joinChannel(channel);

  const cards = (where?: string): { channel: string; peerLabel: string }[] =>
    Object.values(
      bob.store("transferStore").getState().transfers as Record<
        string,
        { direction: string; channel: string; peerLabel: string }
      >,
    ).filter(
      (t) =>
        t.direction === "receive" &&
        (where === undefined || t.channel === where),
    );

  // The control: alice's real photo shows its card while it crosses.
  alice.sendAttachment(channel, media.jpeg(20_000), {
    type: "image",
    name: "real.jpg",
    mimeType: "image/jpeg",
  });
  const carded = await waitFor(
    s.world,
    () => cards(channel).length > 0,
    10_000,
  );
  s.check("a genuine photo shows a card", carded);
  s.check(
    "which names nobody, since fragments cannot say who sends",
    cards(channel).every((c) => c.peerLabel === ""),
  );
  await waitFor(s.world, () => bob.attachments(channel).length > 0, 60_000);
  await waitFor(s.world, () => cards().length === 0, 10_000);

  // The first fragment of a stream, which is all a card needs.
  const firstFragment = (opts: {
    type: PacketType;
    claimed: string;
    to?: string;
    bytes: number;
  }): string => {
    const inner: Packet = {
      type: opts.type,
      ttl: 7,
      flags: opts.to !== undefined ? Flags.HAS_RECIPIENT : 0,
      senderID: hexToBytes(opts.claimed),
      recipientID:
        opts.to !== undefined ? hexToBytes(opts.to) : new Uint8Array(8),
      timestamp: s.world.wallClock(),
      signature: new Uint8Array(64),
      payload: randomBytes(opts.bytes),
    };
    const [first] = fragmentPacket(inner, { peerID: opts.claimed });
    return bytesToBase64(encodePacket(first));
  };

  // A file from an ID bob holds no key for could never verify.
  const stranger = "5a5a5a5a5a5a5a5a";
  radio.injectTo(
    bob.id,
    mallory.id,
    firstFragment({
      type: PacketType.FILE_TRANSFER,
      claimed: stranger,
      to: bob.peerID,
      bytes: 2_000,
    }),
  );
  // A sealed file under alice's name, with no session between them to open it.
  radio.injectTo(
    bob.id,
    mallory.id,
    firstFragment({
      type: PacketType.NOISE_ENCRYPTED,
      claimed: alice.peerID,
      to: bob.peerID,
      bytes: 12_000,
    }),
  );
  await s.world.advance(1_000);
  s.check(
    "neither forged stream put a card in a DM thread",
    cards(`dm:${stranger}`).length === 0 &&
      cards(`dm:${alice.peerID}`).length === 0,
    cards()
      .map((c) => c.channel)
      .join(" "),
  );

  // Twenty public streams from a sender bob knows.
  for (let i = 0; i < 20; i++) {
    radio.injectTo(
      bob.id,
      mallory.id,
      firstFragment({
        type: PacketType.FILE_TRANSFER,
        claimed: mallory.peerID,
        bytes: 2_000,
      }),
    );
  }
  await s.world.advance(1_000);
  // Exactly the cap: fewer would mean the streams were refused for some other
  // reason and the cap was never reached.
  s.check(
    `exactly ${String(MAX_INBOUND_CARDS)} cards at once`,
    cards().length === MAX_INBOUND_CARDS,
    `${String(cards().length)} cards`,
  );
  s.check(
    "none of them under mallory's name",
    cards(channel).every((c) => c.peerLabel === ""),
  );

  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});
