// What a phone does with packets arriving in an awkward order or at an awkward
// time: its own fragments echoed back, voice from a clock running ahead, a
// handshake that never answers, an altered copy ahead of the genuine packet.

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

import type { Identity } from "@core/crypto/identity";
import { base64ToBytes, bytesToBase64 } from "@core/encoding/base64";
import {
  Capability,
  encodeAnnouncePayload,
} from "@core/mesh/discovery/announce-manager";
import { fragmentPacket } from "@core/mesh/routing/fragment-manager";
import {
  encodeBurstData,
  encodeBurstEnd,
  encodeBurstStart,
  VoiceCodec,
} from "@core/mesh/voice/voice-capture";
import {
  decodePacket,
  encodePacket,
  Flags,
  PacketType,
  signPacket,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import {
  encodePrekeyBundle,
  signPrekeyBundle,
} from "@core/mesh/wire/prekey-bundle";
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, hexToBytes, randomBytes } from "@noble/hashes/utils.js";
import { prekeysHeldFor, SimDevice, type DeviceSpec } from "../harness/device";
import { noCrashes } from "../harness/invariants";
import { media } from "../harness/media-fabric";
import { RadioFabric } from "../harness/radio-fabric";
import { Scenario, waitFor } from "../harness/scenario";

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

async function pair(
  s: Scenario,
): Promise<{ radio: RadioFabric; alice: SimDevice; bob: SimDevice }> {
  const radio = new RadioFabric(s.world);
  const alice = SimDevice.create(s.world, android("alice", 11));
  const bob = SimDevice.create(s.world, android("bob", 22));
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  const met = await waitFor(
    s.world,
    () =>
      alice.peers().includes(bob.peerID) && bob.peers().includes(alice.peerID),
    20_000,
  );
  s.check("alice and bob met", met, "precondition");
  return { radio, alice, bob };
}

// Someone who is not on the radio, whose packets reach bob only as injected
// bytes, so the order they arrive in is the test's to choose.
function stranger(seedByte: number): Identity {
  const noisePriv = new Uint8Array(32).fill(seedByte);
  const noisePub = x25519.getPublicKey(noisePriv);
  const signingPriv = new Uint8Array(32).fill(seedByte + 1);
  return {
    noiseStaticPrivKey: noisePriv,
    noiseStaticPubKey: noisePub,
    signingPrivKey: signingPriv,
    signingPubKey: ed25519.getPublicKey(signingPriv),
    peerID: bytesToHex(sha256(noisePub)).slice(0, 16),
  };
}

function signed(
  sender: Identity,
  type: PacketType,
  payload: Uint8Array,
  timestamp: number,
  signWith: Uint8Array = sender.signingPrivKey,
): string {
  const packet: Packet = {
    type,
    // Relayed, not direct, so the injected announce binds no link.
    ttl: 6,
    flags: Flags.SIGNED,
    senderID: hexToBytes(sender.peerID),
    recipientID: new Uint8Array(8),
    timestamp,
    signature: new Uint8Array(64),
    payload,
  };
  packet.signature = signPacket(packet, signWith);
  return bytesToBase64(encodePacket(packet));
}

function bundleFrom(owner: Identity, prekeyByte: number, at: number): string {
  const bundle = signPrekeyBundle(
    {
      noiseStaticPublicKey: owner.noiseStaticPubKey,
      prekeys: [{ id: 1, publicKey: new Uint8Array(32).fill(prekeyByte) }],
      generatedAt: at,
    },
    owner.signingPrivKey,
  );
  return signed(
    owner,
    PacketType.PREKEY_BUNDLE,
    encodePrekeyBundle(bundle)!,
    at,
  );
}

function assembliesHeldBy(device: SimDevice): number {
  return (device.mesh as unknown as { fragmentManager: { size: number } })
    .fragmentManager.size;
}

// A whole push-to-talk burst from `talker`, every packet dated `at`.
function burstFrom(talker: Identity, at: number): string[] {
  const burstID = randomBytes(8);
  const frames = [randomBytes(60), randomBytes(60), randomBytes(60)];
  return [
    encodeBurstStart(burstID, VoiceCodec.AAC_LC_16KHZ_MONO),
    encodeBurstData(burstID, 1, frames),
    encodeBurstData(burstID, 2, frames),
    encodeBurstEnd(burstID, 3, 2, 120),
  ].map((payload) => signed(talker, PacketType.VOICE_FRAME, payload, at));
}

test("MI01 our own fragments echoed back open no assembly", async () => {
  // A dual link or a relay hands our broadcast fragments straight back. They
  // are duplicates of what we originated, and reassembling them rebuilds and
  // decodes our own file, or with one missing, holds a slot until it expires.
  const s = (scenario = new Scenario({
    id: "MI01",
    title: "own fragments echoed",
    seed: 91,
  }));
  const { radio, alice } = await pair(s);
  const channel = "#bluetooth";
  alice.joinChannel(channel);

  const echoes: string[] = [];
  const untap = radio.tapWrites((fromID, _linkID, dataBase64) => {
    if (fromID !== alice.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (p?.type === PacketType.FRAGMENT) echoes.push(dataBase64);
  });
  alice.sendAttachment(channel, media.jpeg(20_000), {
    type: "image",
    name: "echo.jpg",
    mimeType: "image/jpeg",
  });
  await s.world.advance(10_000);
  untap();
  s.check("alice sent the photo as fragments", echoes.length > 2);

  // All but the last, so an assembly opened by them would still be open.
  for (const frame of echoes.slice(0, -1)) {
    radio.injectTo(alice.id, "bob", frame);
  }
  await s.world.advance(500);
  s.check(
    "no assembly was opened for alice's own fragments",
    assembliesHeldBy(alice) === 0,
    `${assembliesHeldBy(alice)} assemblies held`,
  );
  s.expectNone("process health", noCrashes([alice]));
  s.assert();
});

test("MI02 a prekey bundle is kept only once its owner proves their key", async () => {
  // Courier mail sealed to a prekey opens under that prekey alone, so whoever
  // signed the bundle reads it. An announce proves nothing, since it can pair
  // anyone's Noise key with any signing key, so a bundle waits for its owner's
  // proof inside a session and is then checked against the key proved.
  const s = (scenario = new Scenario({
    id: "MI02",
    title: "prekey bundle held until proof",
    seed: 92,
  }));
  const { radio, alice, bob } = await pair(s);
  const dave = stranger(71);
  const now = (): number => s.world.wallClock();

  radio.injectTo(bob.id, alice.id, bundleFrom(dave, 9, now()));
  radio.injectTo(
    bob.id,
    alice.id,
    signed(
      dave,
      PacketType.ANNOUNCE,
      encodeAnnouncePayload(dave, "dave"),
      now(),
    ),
  );
  await s.world.advance(500);
  s.check("bob heard dave's announce", bob.peers().includes(dave.peerID));
  s.check(
    "dave's bundle is not kept on his announce alone",
    prekeysHeldFor(bob, dave.noiseStaticPubKey).length === 0,
  );

  const aliceNoise = alice.identity.noiseStaticPubKey;
  s.check(
    "alice's bundle from the link-up is not kept before a session",
    prekeysHeldFor(bob, aliceNoise).length === 0,
  );
  bob.sendDm(alice.peerID, "hello");
  const kept = await waitFor(
    s.world,
    () => prekeysHeldFor(bob, aliceNoise).length > 0,
    20_000,
  );
  s.check("it is kept once her session proves her key", kept);
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI03 live voice from a clock running ahead is heard, but too far ahead or too old is not", async () => {
  // bitchat bounds only the past for live frames (30 s) and leaves the
  // future to its 2-minute ingress guard. Bounding the future at 30 s here
  // would cut a fast-clocked talker off at every Airhop hop while bitchat
  // phones hear and relay them.
  const s = (scenario = new Scenario({
    id: "MI03",
    title: "live voice clock skew",
    seed: 93,
  }));
  const { radio, alice, bob } = await pair(s);
  const channel = "#bluetooth";
  alice.joinChannel(channel);
  bob.joinChannel(channel);
  bob.listenTo(channel);
  const talker = alice.identity;
  const played = (): number => bob.voice?.framesPlayed.length ?? 0;
  const inject = (frames: string[]): void => {
    for (const f of frames) radio.injectTo(bob.id, alice.id, f);
  };

  inject(burstFrom(talker, s.world.wallClock() + 60_000));
  await s.world.advance(2_000);
  const ahead = played();
  s.check(
    "a burst dated 60 s ahead plays",
    ahead > 0,
    `${String(ahead)} frames played`,
  );

  inject(burstFrom(talker, s.world.wallClock() + 150_000));
  await s.world.advance(2_000);
  s.check(
    "one dated past the two-minute guard does not",
    played() === ahead,
    `before=${String(ahead)} after=${String(played())}`,
  );

  inject(burstFrom(talker, s.world.wallClock() - 45_000));
  await s.world.advance(2_000);
  s.check(
    "nor one 45 s old",
    played() === ahead,
    `before=${String(ahead)} after=${String(played())}`,
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI04 a burst silenced for a note stays quiet to its end, and the next one plays", async () => {
  // A note starting stops a burst: one sound at a time, and the listener
  // chose the note.
  const s = (scenario = new Scenario({
    id: "MI04",
    title: "live voice silenced by the listener",
    seed: 94,
  }));
  const { alice, bob } = await pair(s);
  const channel = "#bluetooth";
  alice.joinChannel(channel);
  bob.joinChannel(channel);
  bob.listenTo(channel);
  const played = (): number => bob.voice?.framesPlayed.length ?? 0;
  const silence = (): void =>
    (bob.mesh as unknown as { silenceLiveVoice(): void }).silenceLiveVoice();

  s.check("alice keyed up", await alice.startVoiceBurst(channel));
  await s.world.advance(1_000);
  const before = played();
  s.check("bob was hearing her", before > 0, `${String(before)} frames`);
  silence();
  await s.world.advance(1_000);
  await alice.stopVoiceBurst();
  await s.world.advance(2_000);
  s.check(
    "nothing more of that burst played",
    played() === before,
    `before=${String(before)} after=${String(played())}`,
  );

  s.check("alice keyed up again", await alice.startVoiceBurst(channel));
  await s.world.advance(1_000);
  await alice.stopVoiceBurst();
  await s.world.advance(2_000);
  s.check(
    "her next burst played",
    played() > before,
    `before=${String(before)} after=${String(played())}`,
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI05 a DM waiting on a handshake is not spent like a failed send", async () => {
  // Under a handshake nothing carrying the words has left the phone. Charged as
  // an attempt, a peer in range whose handshake never answers would see the
  // message fail within minutes. It is kept instead, bounded by the outbox's
  // week.
  const s = (scenario = new Scenario({
    id: "MI05",
    title: "DM held by a silent handshake",
    seed: 95,
  }));
  const { radio, alice, bob } = await pair(s);
  // Heard through bob, never answering a handshake: nobody holds his keys.
  const dave = stranger(61);
  const announce = (): void => {
    radio.injectTo(
      alice.id,
      bob.id,
      signed(
        dave,
        PacketType.ANNOUNCE,
        encodeAnnouncePayload(dave, "dave"),
        s.world.wallClock(),
      ),
    );
  };
  announce();
  await s.world.advance(500);
  s.check("alice knows dave", alice.peers().includes(dave.peerID));
  s.check(
    "the DM waits for a session",
    alice.sendDm(dave.peerID, "are you there?") === "queued",
  );

  // Twenty minutes of dave announcing, each announce a flush: well past eight
  // charged attempts at their 2-minute spacing.
  for (let i = 0; i < 20; i++) {
    await s.world.advance(60_000);
    announce();
  }
  await s.world.advance(1_000);
  s.check(
    "the message is still queued for him",
    alice.outboxSize() === 1,
    `outbox=${String(alice.outboxSize())}`,
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI06 a relay node's announce marks it as equipment until one without the mark", async () => {
  // A relay firmware announce carries 0xB0 (its version) and 0xB1 (the role)
  // after the keys. The newest announce decides both, and an older copy
  // arriving late changes neither.
  const s = (scenario = new Scenario({
    id: "MI06",
    title: "relay role from a real announce",
    seed: 96,
  }));
  const { radio, alice, bob } = await pair(s);
  const node = stranger(61);
  const relayTlvs = [0xb0, 4, 0x00, 0x01, 0x00, 0x00, 0xb1, 1, 0x01];
  const announce = (at: number, asRelay: boolean): string => {
    const base = encodeAnnouncePayload(node, "AirhopRelay-61AB");
    const payload = asRelay ? new Uint8Array([...base, ...relayTlvs]) : base;
    return signed(node, PacketType.ANNOUNCE, payload, at);
  };

  const first = s.world.wallClock();
  radio.injectTo(bob.id, alice.id, announce(first, true));
  await s.world.advance(500);
  const marked = bob.relayRole(node.peerID);
  s.check(
    "the node is held as a relay with its firmware version",
    marked?.isRelay === true && marked.firmwareVersion === 0x010000,
    JSON.stringify(marked),
  );

  radio.injectTo(bob.id, alice.id, announce(first - 30_000, false));
  await s.world.advance(500);
  s.check(
    "an older announce without the mark changes nothing",
    bob.relayRole(node.peerID)?.isRelay === true,
    JSON.stringify(bob.relayRole(node.peerID)),
  );

  radio.injectTo(bob.id, alice.id, announce(s.world.wallClock(), false));
  await s.world.advance(500);
  const cleared = bob.relayRole(node.peerID);
  s.check(
    "a newer announce without it makes the node a person again",
    cleared?.isRelay === false && cleared.firmwareVersion === undefined,
    JSON.stringify(cleared),
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI07 a neighbor that goes quiet on a held link is still reached over the radio", async () => {
  // A phone in the background announces once a minute or less, far past any
  // announce window. Its link is up, so it is reachable: still on the radar,
  // and a DM to it still takes the session rather than waiting for its next
  // announce.
  const s = (scenario = new Scenario({
    id: "MI07",
    title: "quiet neighbor on a held link",
    seed: 97,
  }));
  const { radio, alice, bob } = await pair(s);
  alice.sendDm(bob.peerID, "hello");
  const opened = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    20_000,
  );
  s.check("a session carries their first DM", opened, "precondition");

  radio.loseWrites(
    (fromID, dataBase64) =>
      fromID === bob.id &&
      decodePacket(base64ToBytes(dataBase64))?.type === PacketType.ANNOUNCE,
  );
  await s.world.advance(5 * 60_000);

  s.check(
    "bob is still on alice's radar",
    alice.reachablePeers().includes(bob.peerID),
    alice.reachablePeers().join(","),
  );
  const result = alice.sendDm(bob.peerID, "still there?");
  s.check("the DM leaves over the radio", result === "sent", result);
  const arrived = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("still there?"),
    10_000,
  );
  s.check("bob gets it", arrived);
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI08 a DM queued behind a message too long for bitchat still goes", async () => {
  // Bob plays a bitchat phone: a session and a proof, without the ratchet bit.
  // A token over 255 bytes has no form bitchat reads (no Noise message, no
  // relay envelope, no courier seal), so it waits. The short DM queued after it
  // must not wait with it once bob is back.
  const s = (scenario = new Scenario({
    id: "MI08",
    title: "short DM behind an unsendable one",
    seed: 98,
  }));
  const { radio, alice, bob } = await pair(s);
  const bobMesh = bob.mesh as unknown as {
    localCapabilities: (forPeer?: string) => number;
  };
  const caps = bobMesh.localCapabilities.bind(bobMesh);
  bobMesh.localCapabilities = (forPeer?: string) =>
    caps(forPeer) & ~Capability.doubleRatchet;
  alice.sendDm(bob.peerID, "hello");
  const opened = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    20_000,
  );
  s.check("a session carries their first DM", opened, "precondition");

  radio.setIsolated(bob.id, true);
  await s.world.advance(90_000);
  alice.sendDm(bob.peerID, `cashuB${"a".repeat(300)}`);
  alice.sendDm(bob.peerID, "short one");
  radio.setIsolated(bob.id, false);

  const arrived = await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("short one"),
    60_000,
  );
  s.check("the short DM reaches bob", arrived);
  const settled = await waitFor(
    s.world,
    () => alice.outboxSize() === 1,
    10_000,
  );
  s.check(
    "the long one still waits for a route that can carry it",
    settled,
    `outbox=${String(alice.outboxSize())}`,
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("MI09 a sealed packet for someone else is relayed after an altered or wrapped copy", async () => {
  // Bob cannot check a sealed packet passing through him, so a copy that got
  // to him first must not make the genuine one look like a duplicate.
  const s = (scenario = new Scenario({
    id: "MI09",
    title: "altered copy ahead of a relayed DM",
    seed: 99,
  }));
  const { radio, alice, bob } = await pair(s);
  const carol = SimDevice.create(s.world, android("carol", 33));
  radio.add(carol);
  s.track(carol);
  carol.launch();
  const met = await waitFor(
    s.world,
    () => bob.peers().includes(carol.peerID),
    20_000,
  );
  s.check("bob met carol", met, "precondition");

  const sealedFor = (recipientID: Uint8Array): Packet => ({
    type: PacketType.NOISE_ENCRYPTED,
    ttl: 6,
    flags: Flags.HAS_RECIPIENT,
    senderID: hexToBytes(stranger(61).peerID),
    recipientID,
    timestamp: s.world.wallClock(),
    signature: new Uint8Array(64),
    payload: randomBytes(600),
  });
  const absent = hexToBytes(stranger(63).peerID);
  const relayed: string[] = [];
  radio.tapWrites((fromID, _linkID, dataBase64) => {
    if (fromID !== bob.id) return;
    const p = decodePacket(base64ToBytes(dataBase64));
    if (p?.type === PacketType.FRAGMENT) relayed.push(bytesToHex(p.senderID));
  });
  const deliver = (packet: Packet): void => {
    radio.injectTo(bob.id, alice.id, bytesToBase64(encodePacket(packet)));
  };

  const readdressed = sealedFor(absent);
  // Addressed to bob, so he keeps it and relays nothing.
  deliver({ ...readdressed, recipientID: hexToBytes(bob.peerID) });
  await s.world.advance(1_000);
  s.check("the altered copy goes no further", relayed.length === 0);
  deliver(readdressed);
  await s.world.advance(1_000);
  s.check("the genuine packet is relayed after it", relayed.length > 0);

  relayed.length = 0;
  const wrapped = sealedFor(absent);
  for (const fragment of fragmentPacket(wrapped, {
    peerID: bytesToHex(wrapped.senderID),
  })) {
    deliver({ ...fragment, recipientID: hexToBytes(bob.peerID) });
  }
  await s.world.advance(1_000);
  s.check("fragments addressed to bob go no further", relayed.length === 0);
  deliver(wrapped);
  await s.world.advance(1_000);
  s.check("the packet they held is relayed when it comes", relayed.length > 0);

  s.expectNone("process health", noCrashes([alice, bob, carol]));
  s.assert();
});
