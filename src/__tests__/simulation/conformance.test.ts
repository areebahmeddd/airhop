// bitchat compatibility, tested against bitchat rather than against ourselves.
//
// VISION.md principle 6 says Airhop nodes must talk to bitchat nodes, and
// principle 7 says that when in doubt Airhop does what bitchat does.
// packet-frame-vectors.test.ts already pins byte offsets, but against Airhop's
// own constants, which cannot catch a divergence both sides of the assertion
// share.
//
// This goes further with a live mixed mesh. A BitchatActor implements
// bitchat's rules (its own type registry, its own signature policy, its own
// courier ceiling) and stands in the same room as real Airhop phones. Messages
// have to cross in both directions, and Airhop's private extensions have to
// cost it nothing.

jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  // Every phone needs its own listener set. See harness/event-router.ts.
  (
    require("./harness/event-router") as { routerModule: () => unknown }
  ).routerModule(),
);
jest.mock("@bridge/NativeAirhopBLE", () => {
  const shim = require("../harness/bridge-shim") as {
    bleBridge: unknown;
  };
  return { __esModule: true, default: shim.bleBridge };
});
jest.mock("@bridge/NativeAirhopWiFi", () => {
  const shim = require("../harness/bridge-shim") as {
    wifiBridge: unknown;
  };
  return { __esModule: true, default: shim.wifiBridge };
});

import {
  decodeGossipFilterPayload,
  SYNC_ROUNDS,
} from "@core/mesh/sync/gossip-sync";
import { decodePacket, PacketType } from "@core/mesh/wire/packet-codec";
import { isRelayFirmwareType } from "@core/mesh/wire/packet-type";
import { BitchatActor } from "./harness/bitchat-actor";
import { SimDevice } from "./harness/device";
import { noCrashes } from "./harness/invariants";
import { RadioFabric } from "./harness/radio-fabric";
import { Scenario, waitFor, waitForCoarse } from "./harness/scenario";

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

// Node's fs/path, declared rather than pulled in via @types/node. The app ships
// with no Node type dependency, and adding one for a test's readFileSync would
// widen the dependency surface of a shipping product.
declare const __dirname: string;
declare function require(id: string): unknown;

interface NodeFs {
  readFileSync(path: string, encoding: string): string;
}
interface NodePath {
  join(...parts: string[]): string;
}
const fs = require("fs") as NodeFs;
const path = require("path") as NodePath;

const REPO_ROOT = path.join(__dirname, "..", "..", "..");

function airhopSource(relative: string): string {
  return fs.readFileSync(path.join(REPO_ROOT, relative), "utf8");
}

test("X01 an Airhop phone and a bitchat phone talk to each other", async () => {
  const s = (scenario = new Scenario({
    id: "X01",
    title: "mixed mesh: messages cross in both directions",
    seed: 400,
  }));
  const radio = new RadioFabric(s.world);
  const airhop = SimDevice.create(s.world, {
    id: "airhop",
    platform: "android",
    seedByte: 11,
  });
  const bitchat = new BitchatActor(s.world, {
    id: "bitchat",
    seedByte: 210,
  });
  radio.add(airhop);
  radio.add(bitchat);
  s.track(airhop);
  airhop.launch();
  bitchat.launch();

  const channel = "#bluetooth";
  airhop.joinChannel(channel);

  const met = await waitFor(
    s.world,
    () =>
      airhop.peers().includes(bitchat.peerID) &&
      bitchat.seen.knownPeers.has(airhop.peerID),
    30_000,
  );
  s.check(
    "they discovered each other with no configuration",
    met,
    `airhop sees [${airhop.peers().join(",")}], bitchat sees [${[...bitchat.seen.knownPeers].join(",")}]`,
  );

  // Airhop speaks; bitchat must hear it.
  airhop.send(channel, "from airhop to bitchat");
  const heardByBitchat = await waitFor(
    s.world,
    () =>
      bitchat.seen.publicMessages.some(
        (m) => m.text === "from airhop to bitchat",
      ),
    20_000,
  );
  s.check(
    "a bitchat node decoded and accepted an Airhop message",
    heardByBitchat,
    `bitchat heard [${bitchat.seen.publicMessages.map((m) => m.text).join(" | ")}]`,
  );

  // bitchat speaks; Airhop must hear it.
  bitchat.sendPublicMessage(channel, "from bitchat to airhop");
  const heardByAirhop = await waitFor(
    s.world,
    () => airhop.texts(channel).includes("from bitchat to airhop"),
    20_000,
  );
  s.check(
    "an Airhop node decoded and accepted a bitchat message",
    heardByAirhop,
    `airhop heard [${airhop.texts(channel).join(" | ")}]`,
  );
  s.check(
    "and attributed it to the bitchat peer, not to nobody",
    airhop.messages(channel).some((m) => m.senderID === bitchat.peerID),
    `senders seen: ${airhop
      .messages(channel)
      .map((m) => m.senderID)
      .join(",")}`,
  );
  s.check(
    "bitchat rejected nothing it should have accepted",
    bitchat.seen.rejectedSignatures === 0,
    `rejected ${bitchat.seen.rejectedSignatures} signatures`,
  );
  s.expectNone("process health", noCrashes([airhop]));
  s.assert(true);
});

test("X02 Airhop's private extensions cost a bitchat node nothing", async () => {
  const s = (scenario = new Scenario({
    id: "X02",
    title: "Airhop-only types reach no handler, and the mesh carries on",
    seed: 401,
  }));
  const radio = new RadioFabric(s.world);
  const a = SimDevice.create(s.world, {
    id: "airhopA",
    platform: "android",
    seedByte: 11,
  });
  const b = SimDevice.create(s.world, {
    id: "airhopB",
    platform: "android",
    seedByte: 22,
  });
  const bitchat = new BitchatActor(s.world, {
    id: "bitchat",
    seedByte: 220,
  });
  // A line, so every Airhop-to-Airhop packet has to pass THROUGH the bitchat
  // node. If its handling of an unknown type were destructive, this is where it
  // would show.
  radio.add(a);
  radio.add(bitchat);
  radio.add(b);
  radio.setTopology([
    ["airhopA", "bitchat"],
    ["bitchat", "airhopB"],
  ]);
  s.track(a, b);
  a.launch();
  b.launch();
  bitchat.launch();

  const publicChannel = "#bluetooth";
  for (const d of [a, b]) d.joinChannel(publicChannel);
  await waitFor(s.world, () => radio.linkCount() === 2, 30_000);

  // A private channel is an Airhop-only construct sealed as 0x50. Both Airhop
  // phones join it; the bitchat node in the middle must relay without
  // understanding, and must not choke.
  const privateChannel = "#secret";
  const key = new Uint8Array(32).fill(9);
  for (const d of [a, b]) d.joinPrivateChannel(privateChannel, key);

  // A two-hop peer is only knowable once its ANNOUNCE has been relayed, and a
  // public message from a peer whose signing key you do not hold is refused
  // (that is the point of the signature rule). So wait for the topology to be
  // known before speaking, and assert that it becomes known at all, which is
  // itself the interesting property here, since the relay in the middle is a
  // bitchat node.
  const learnedAcrossHop = await waitForCoarse(
    s.world,
    () => b.peers().includes(a.peerID),
    60_000,
  );
  s.check(
    "airhopB learned airhopA through the bitchat node in between",
    learnedAcrossHop,
    `airhopB peers=[${b.peers().join(",")}], airhopA is ${a.peerID}`,
  );

  // A named Airhop channel. Both Airhop phones join it; the bitchat node has no
  // such room and no field on the wire to name one, so it must not see it.
  const namedChannel = "#neighborhood";
  for (const d of [a, b]) d.joinChannel(namedChannel);

  a.send(publicChannel, "public, everyone hears this");
  a.send(privateChannel, "private, bitchat cannot read this");
  a.send(namedChannel, "neighborhood, not bitchat's room");

  await s.world.settle(30_000);

  s.check(
    "the public message crossed the bitchat node to the far Airhop phone",
    b.texts(publicChannel).includes("public, everyone hears this"),
    `airhopB public = [${b.texts(publicChannel).join(" | ")}] ` +
      `| links=${radio.linkCount()} ` +
      `| airhopB peers=[${b.peers().join(",")}] ` +
      `| airhopA peer=${a.peerID} bitchat peer=${bitchat.peerID} ` +
      `| bitchat relayed=${bitchat.seen.relayed}`,
  );
  s.check(
    "bitchat could read the public message",
    bitchat.seen.publicMessages.some(
      (m) => m.text === "public, everyone hears this",
    ),
  );
  s.check(
    "bitchat could NOT read the private-channel message",
    !bitchat.seen.publicMessages.some((m) =>
      m.text.includes("bitchat cannot read this"),
    ),
    `bitchat heard [${bitchat.seen.publicMessages.map((m) => m.text).join(" | ")}]`,
  );
  // The message must reach the far Airhop phone THROUGH the bitchat relay while
  // staying invisible to the relay's own user.
  s.check(
    "the named channel crossed the bitchat node to the far Airhop phone",
    b.texts(namedChannel).includes("neighborhood, not bitchat's room"),
    `airhopB ${namedChannel} = [${b.texts(namedChannel).join(" | ")}]`,
  );
  s.check(
    "bitchat did NOT see the named channel in its public room",
    !bitchat.seen.publicMessages.some((m) =>
      m.text.includes("not bitchat's room"),
    ),
    `bitchat heard [${bitchat.seen.publicMessages.map((m) => m.text).join(" | ")}]`,
  );
  const droppedTypes = [...bitchat.seen.droppedUnknownTypes.keys()];
  s.check(
    "it dropped every Airhop-only type as unknown rather than mishandling it",
    droppedTypes.every(
      (t) =>
        t === PacketType.CHANNEL_ENC || t === PacketType.CHANNEL_MSG_AIRHOP,
    ),
    `dropped types: ${droppedTypes.map((t) => `0x${t.toString(16)}`).join(", ")}`,
  );
  s.check(
    "including the named-channel type, which it saw and refused",
    droppedTypes.includes(PacketType.CHANNEL_MSG_AIRHOP),
    `dropped types: ${droppedTypes.map((t) => `0x${t.toString(16)}`).join(", ")}`,
  );
  // bitchat's relay counter also counts every announce it forwards, so it
  // cannot show this. The far phone reading a type bitchat refused is the
  // evidence it relayed one.
  s.check(
    "and still relayed the private-channel message it could not read",
    b.texts(privateChannel).includes("private, bitchat cannot read this"),
    `airhopB ${privateChannel} = [${b.texts(privateChannel).join(" | ")}]`,
  );
  s.expectNone("process health", noCrashes([a, b]));
  s.assert(true);
});

test("X03 gossip sync crosses both ways with bitchat right after first contact", async () => {
  // Both sides only answer a signed, link-local request from the peer bound
  // to that link, and only take a reply to a request of their own. bitchat
  // serves six hours of public history and a board post for its whole life,
  // cutting a long one into fragments that carry its original timestamp and
  // IS_RSR. Each of those has to arrive, from the first round.
  const s = (scenario = new Scenario({
    id: "X03",
    title: "sync with bitchat in both directions",
    seed: 403,
  }));
  const radio = new RadioFabric(s.world);
  const airhop = SimDevice.create(s.world, {
    id: "airhop",
    platform: "android",
    seedByte: 11,
  });
  const bitchat = new BitchatActor(s.world, {
    id: "bitchat",
    seedByte: 230,
  });
  radio.add(airhop);
  radio.add(bitchat);
  s.track(airhop);
  airhop.launch();
  const channel = "#bluetooth";
  airhop.joinChannel(channel);

  // Airhop speaks while nobody is in range, and bitchat carries history of
  // its own: a message from three hours ago and a board post from yesterday.
  airhop.send(channel, "said before bitchat arrived");
  await s.world.advance(10 * 60_000);
  const hourMs = 60 * 60_000;
  bitchat.rememberPublicMessage(
    "three hours old, from bitchat",
    s.world.wallClock() - 3 * hourMs,
  );
  const alphabet =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-_";
  let notice = "";
  for (let i = 0; i < 480; i++) notice += alphabet[s.world.rng.int(0, 63)];
  const postedAt = s.world.wallClock() - 24 * hourMs;
  bitchat.rememberBoardPost(notice, postedAt);

  let replyFragments = 0;
  const requestedTypes = new Set<number>();
  radio.tapWrites((who, _link, data) => {
    const p = decodePacket(Uint8Array.from(atob(data), (c) => c.charCodeAt(0)));
    if (who === airhop.id && p?.type === PacketType.REQUEST_SYNC) {
      const types = decodeGossipFilterPayload(p.payload)?.types;
      if (types !== undefined) requestedTypes.add(types);
    }
    if (who !== bitchat.id) return;
    if (
      p?.type === PacketType.FRAGMENT &&
      p.isRSR === true &&
      p.ttl === 0 &&
      p.timestamp === postedAt
    ) {
      replyFragments++;
    }
  });
  bitchat.launch();

  const bitchatCaughtUp = await waitFor(
    s.world,
    () =>
      bitchat.seen.publicMessages.some(
        (m) => m.text === "said before bitchat arrived",
      ),
    10_000,
  );
  s.check(
    "bitchat's first sync round drew Airhop's history as a reply",
    bitchatCaughtUp && bitchat.seen.syncReplies > 0,
    `replies=${String(bitchat.seen.syncReplies)}`,
  );
  s.check(
    "bitchat refused none of Airhop's replies",
    bitchat.seen.refusedSyncReplies === 0,
  );

  const airhopCaughtUp = await waitFor(
    s.world,
    () => airhop.texts(channel).includes("three hours old, from bitchat"),
    40_000,
  );
  s.check(
    "bitchat answered Airhop's request, which passed its ttl and key checks",
    bitchat.seen.syncRequestsAnswered > 0,
  );
  s.check(
    "Airhop took bitchat's three-hour-old message as a reply",
    airhopCaughtUp,
    `airhop thread = [${airhop.texts(channel).join(" | ")}]`,
  );
  const posts = airhop.store("boardStore").getState().posts as {
    content: string;
  }[];
  s.check(
    "and bitchat's day-old board post, cut into fragments",
    replyFragments > 1 && posts.some((p) => p.content === notice),
    `fragments=${String(replyFragments)} posts=${String(posts.length)}`,
  );
  // One request per round, as bitchat sends one per schedule: board
  // posts alone, and everything else together.
  s.check(
    "Airhop asked in bitchat's rounds",
    SYNC_ROUNDS.every((round) => requestedTypes.has(round.types)) &&
      requestedTypes.size === SYNC_ROUNDS.length,
    `types asked = [${[...requestedTypes].join(", ")}]`,
  );
  s.expectNone("process health", noCrashes([airhop]));
  s.assert(true);
});

// Relay firmware's node-to-node updates (PROTOCOLS section 3). A relay node
// takes 0xA0 to 0xA3 as its own and stops them at the first hop, and so does
// an Airhop phone, so a packet type of ours there would never leave the link.
//
// The registry is read out of the enum's source because a const enum has no
// runtime object to iterate, so a type added there is covered the moment it is
// written.
test("X04 no packet type sits in the range relay firmware reserves", () => {
  const s = (scenario = new Scenario({
    id: "X04",
    title: "Airhop's packet type registry against relay firmware's",
    seed: 404,
  }));
  const types = [
    ...airhopSource("src/core/mesh/wire/packet-type.ts").matchAll(
      /^\s+[A-Z][A-Z0-9_]*\s*=\s*0x([0-9a-fA-F]{2}),/gm,
    ),
  ].map((m) => parseInt(m[1], 16));
  const listed = `[${types.map((t) => `0x${t.toString(16)}`).join(", ")}]`;
  s.check(
    "the enum was read, not assumed",
    types.length > 10 && types.includes(PacketType.CHANNEL_MSG_AIRHOP),
    listed,
  );
  s.check(
    "and none of its values is a relay firmware type",
    types.every((t) => !isRelayFirmwareType(t)),
    listed,
  );
  s.check(
    "the reserved range is exactly 0xA0 to 0xA3",
    [0xa0, 0xa1, 0xa2, 0xa3].every(isRelayFirmwareType) &&
      !isRelayFirmwareType(0x9f) &&
      !isRelayFirmwareType(0xa4),
    "isRelayFirmwareType",
  );
  s.assert();
});
