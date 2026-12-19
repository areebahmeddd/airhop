// Location-channel DMs across a real relay pool.
//
// A geohash DM goes out from the per-cell identity, never from the phone's
// durable npub, or the pseudonym the cell exists to provide is tied to the
// person behind it. These pin that a retry holds to that as the first send
// does.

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

import { encodeBitchatDmEnvelope } from "@core/nostr/bitchat-envelope";
import {
  deriveGeohashIdentity,
  deriveGeohashSeed,
} from "@core/nostr/geohash-identity";
import { unwrapDm, wrapDm } from "@core/nostr/gift-wrap";
import { ed25519 } from "@noble/curves/ed25519.js";
import { ATTEMPT_MIN_INTERVAL_MS } from "@store/outbox-store";
import { SimDevice } from "../harness/device";
import { noCrashes } from "../harness/invariants";
import { RadioFabric } from "../harness/radio-fabric";
import { RelayFabric } from "../harness/relay-fabric";
import { Scenario, waitFor, waitForCoarse } from "../harness/scenario";

jest.setTimeout(180_000);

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

const GIFT_WRAP_KIND = 1059;

test("G01 a geohash DM retried from the outbox still leaves from the cell identity", async () => {
  const s = (scenario = new Scenario({
    id: "G01",
    title: "a refused geohash DM is retried under its pseudonym",
    seed: 901,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(
    s.world,
    { id: "alice", platform: "android", seedByte: 11, internetEnabled: true },
    relay,
  );
  radio.add(alice);
  s.track(alice);
  alice.launch();
  s.check(
    "alice is online",
    await waitForCoarse(s.world, () => relay.connectionCount("alice") > 0),
  );

  // Somebody alice met in a location channel, known only by their cell key.
  const cell = "u4pruy";
  const stranger = deriveGeohashIdentity(
    deriveGeohashSeed(ed25519.utils.randomSecretKey()),
    cell,
  );
  const thread = `nostr_${stranger.pubKeyHex}`;
  (
    alice.store("chatStore").getState().setGeoDmCell as (
      pubkey: string,
      geohash: string,
    ) => void
  )(stranger.pubKeyHex, cell);

  const mesh = alice.mesh as unknown as {
    publishNostrDm: (...args: unknown[]) => boolean;
  };
  let mainIdentitySends = 0;
  const publishNostrDm = mesh.publishNostrDm.bind(mesh);
  mesh.publishNostrDm = (...args: unknown[]) => {
    mainIdentitySends++;
    return publishNostrDm(...args);
  };
  const pending = (): { id: string }[] =>
    alice.store("outboxStore").getState().pending as { id: string }[];
  const status = (): string | undefined =>
    alice.messages(`dm:${thread}`).find((m) => m.text === "meet at the plaza")
      ?.status;

  // No relay acknowledges it, so it is parked for the retry sweep.
  relay.setAllRelayConditions({ withholdOk: true });
  alice.send(`dm:${thread}`, "meet at the plaza");
  const refused = await waitForCoarse(
    s.world,
    () => status() === "queued",
    30_000,
  );
  s.check(
    "the refused DM's bubble goes back to queued",
    refused,
    `status=${String(status())}`,
  );
  const msgID = alice
    .messages(`dm:${thread}`)
    .find((m) => m.text === "meet at the plaza")?.id;
  s.check(
    "the refused DM waits in the outbox",
    pending().some((m) => m.id === msgID),
  );

  // Nothing announces that the relays would now take it: the outbox sweep
  // retries it once the resend spacing has passed.
  relay.setAllRelayConditions({ withholdOk: false });
  const before = relay.eventsOfKind(GIFT_WRAP_KIND).length;
  await s.world.advance(ATTEMPT_MIN_INTERVAL_MS + 60_000);

  const retried = relay
    .eventsOfKind(GIFT_WRAP_KIND)
    .slice(before)
    .flatMap((event) => {
      try {
        return [
          unwrapDm(event as never, stranger.privKey, Number.POSITIVE_INFINITY),
        ];
      } catch {
        return [];
      }
    });
  s.check("the retry reached the stranger's cell key", retried.length > 0);
  s.check(
    "and was written by a key other than alice's npub",
    retried.every((dm) => dm.senderPubkey !== alice.nostrPubkey),
  );
  s.check(
    "the main identity was never asked to carry it",
    mainIdentitySends === 0,
    `sends=${String(mainIdentitySends)}`,
  );
  s.check(
    "a retry a relay took waits in the queue for the stranger's receipt",
    pending().some((m) => m.id === msgID),
  );
  s.check("and its bubble is ticked again", status() === "sent");

  s.expectNone("process health", noCrashes([alice]));
  s.assert(true);
});

test("G02 a contact card no relay took can be shared again", async () => {
  // "Keep this person" is one tap that survives relaunch as "already shared",
  // so a card every relay refused must not spend it.
  const s = (scenario = new Scenario({
    id: "G02",
    title: "every relay withholds its OK for the contact card",
    seed: 902,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(
    s.world,
    { id: "alice", platform: "android", seedByte: 11, internetEnabled: true },
    relay,
  );
  radio.add(alice);
  s.track(alice);
  alice.launch();
  s.check(
    "alice is online",
    await waitForCoarse(s.world, () => relay.connectionCount("alice") > 0),
  );

  const cell = "u4pruy";
  const stranger = deriveGeohashIdentity(
    deriveGeohashSeed(ed25519.utils.randomSecretKey()),
    cell,
  );
  (
    alice.store("chatStore").getState().setGeoDmCell as (
      pubkey: string,
      geohash: string,
    ) => void
  )(stranger.pubKeyHex, cell);
  const mesh = alice.mesh as unknown as {
    shareContactCardOverGeoDm: (pubkey: string) => boolean;
  };
  const sentMine = (): boolean | undefined =>
    (
      alice.store("chatStore").getState().geoCardExchange as Record<
        string,
        { sentMine?: boolean } | undefined
      >
    )[stranger.pubKeyHex]?.sentMine;

  relay.setAllRelayConditions({ withholdOk: true });
  s.check(
    "the card is handed to the relays",
    mesh.shareContactCardOverGeoDm(stranger.pubKeyHex),
  );
  s.check("the action reads shared at once", sentMine() === true);
  const offered = await waitForCoarse(
    s.world,
    () => sentMine() === false,
    30_000,
  );
  s.check("once no relay took it, it is offered again", offered);

  relay.setAllRelayConditions({ withholdOk: false });
  mesh.shareContactCardOverGeoDm(stranger.pubKeyHex);
  await s.world.advance(15_000);
  s.check("a card a relay took stays shared", sentMine() === true);

  s.expectNone("process health", noCrashes([alice]));
  s.assert(true);
});

test("G03 a cell key writing to the main npub is not filed in its location thread", async () => {
  // Filed there, alice's reply would leave from her cell key, and tell a
  // sender who wrote to both that the two are one person.
  const s = (scenario = new Scenario({
    id: "G03",
    title: "a location key reaching the main inbox is dropped",
    seed: 903,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(
    s.world,
    { id: "alice", platform: "android", seedByte: 13, internetEnabled: true },
    relay,
  );
  radio.add(alice);
  s.track(alice);
  alice.launch();
  s.check(
    "alice is online",
    await waitForCoarse(s.world, () => relay.connectionCount("alice") > 0),
  );

  const keyIn = (cell: string) =>
    deriveGeohashIdentity(
      deriveGeohashSeed(ed25519.utils.randomSecretKey()),
      cell,
    );
  const toMainNpub = (from: Uint8Array, id: string, text: string): void => {
    relay.inject(
      wrapDm(
        encodeBitchatDmEnvelope(null, null, id, text)!,
        from,
        alice.nostrPubkey,
      ).event as never,
    );
  };

  // A key alice holds no cell for reaches her main inbox as ever.
  const writer = keyIn("u4pruy");
  toMainNpub(writer.privKey, "m-open", "hello npub");
  s.check(
    "an unbound key's DM arrives",
    await waitFor(
      s.world,
      () => alice.texts(`dm:nostr_${writer.pubKeyHex}`).includes("hello npub"),
      60_000,
    ),
  );

  const prober = keyIn("u4pruy");
  (
    alice.store("chatStore").getState().setGeoDmCell as (
      pubkey: string,
      geohash: string,
    ) => void
  )(prober.pubKeyHex, "u4pruy");
  toMainNpub(prober.privKey, "m-probe", "is this you");
  await s.world.advance(60_000);
  s.check(
    "a key bound to a cell is dropped",
    !alice.texts(`dm:nostr_${prober.pubKeyHex}`).includes("is this you"),
  );

  s.expectNone("process health", noCrashes([alice]));
  s.assert(true);
});
