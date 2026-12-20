// One person, one thread, whichever way they first reached you.
//
//   NK01  A card scanned one way, a chat over Nostr, then a meeting over
//         Bluetooth: the npub's own DMs name the peer and the peer's proven
//         session names the npub, so the threads fold, the reply's tick moves
//         and the mail queued for the npub goes over the mesh.
//   NK02  The same two halves the other way around: the session's key first,
//         the Nostr DM naming the peer after, which moves a stranger's earlier
//         claim on that npub, and keeps the key past the launch.
//   NK03  The key a session handed over outlives a relaunch for a peer whose
//         DM went unanswered, without making them a contact.
//   NK04  Internet DMs between Airhop phones go sealed to one-time keys the
//         session handed over, and a phone that lost its keys is handed fresh
//         ones and the DM goes again.
//   NK05  A sealed DM from an npub nobody maps proves its sender, and a phone
//         holding none of the peer's keys sends under the long-term key and
//         is handed a batch.
//   NK06  A plain NIP-17 DM from a Nostr client outside bitchat is filed as
//         text under its npub with no receipt, a "verify:" probe is not, and
//         the reply goes back as that client reads it, once: plain NIP-17,
//         settled when a relay takes it, and a long one sent offline goes
//         once relays return. A bitchat1: envelope from the same npub turns
//         the replies back to bitchat's form.
//   NK07  A DM down a direct link that silently stalls reaches its peer over
//         Nostr seconds later, and shows once.
//   NK08  A DM to a peer in range whose handshake never answers waits out
//         the handshake, then goes over Nostr, and shows once.
//   NK09  A bitchat favorite notice over Nostr is neither shown nor
//         acknowledged, while a message beside it gets its receipt.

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

import { base64ToBytes } from "@core/encoding/base64";
import { PacketType } from "@core/mesh/wire/packet-type";
import {
  BITCHAT_ENVELOPE_PREFIX,
  decodeBitchatEnvelope,
  encodeBitchatDmEnvelope,
} from "@core/nostr/bitchat-envelope";
import { unwrapDm, wrapDm } from "@core/nostr/gift-wrap";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import * as nip17 from "nostr-tools/nip17";
import * as nip59 from "nostr-tools/nip59";
import { generateSecretKey, getPublicKey } from "nostr-tools/pure";
import { SimDevice, type DeviceSpec } from "../harness/device";
import { noCrashes } from "../harness/invariants";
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

// What `holder`'s QR scan of `owner`'s card leaves behind: a verified contact
// with the owner's npub. Nothing goes the other way.
function scanCard(s: Scenario, holder: SimDevice, owner: SimDevice): void {
  (
    holder.mesh as unknown as {
      addVerifiedContact: (card: unknown, opts: unknown) => unknown;
    }
  ).addVerifiedContact(
    {
      peerID: owner.peerID,
      noisePubKey: owner.identity.noiseStaticPubKey,
      signingPubKey: owner.identity.signingPubKey,
      nickname: owner.id,
      nostrPubKey: hexToBytes(owner.nostrPubkey),
    },
    { inPerson: true },
  );
  (holder.store("contactsStore").getState().addContact as (c: unknown) => void)(
    {
      peerID: owner.peerID,
      noisePubKeyHex: bytesToHex(owner.identity.noiseStaticPubKey),
      signingPubKeyHex: bytesToHex(owner.identity.signingPubKey),
      nickname: owner.id,
      addedAtMs: s.world.wallClock(),
      source: "qr",
      verifiedAtMs: s.world.wallClock(),
      nostrPubkeyHex: owner.nostrPubkey,
    },
  );
}

function outboxIDs(d: SimDevice): string[] {
  return (d.store("outboxStore").getState().pending as { id: string }[]).map(
    (m) => m.id,
  );
}

function copiesOf(d: SimDevice, text: string): number {
  return Object.values(d.allMessages())
    .flat()
    .filter((m) => m.text === text).length;
}

function nostrRoute(d: SimDevice): Map<string, string> {
  return (d.mesh as unknown as { nostrPubkeyToPeerID: Map<string, string> })
    .nostrPubkeyToPeerID;
}

function relayUp(s: Scenario, relay: RelayFabric, d: SimDevice) {
  return waitFor(s.world, () => relay.connectionCount(d.id) > 0, 20_000);
}

test("NK01 a card scanned one way, a Nostr chat, then a meeting: one thread", async () => {
  const s = (scenario = new Scenario({
    id: "NK01",
    title: "mutual claim folds the Nostr thread",
    seed: 401,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  const bob = SimDevice.create(s.world, online("bob", 22), relay);
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  radio.setIsolated(bob.id, true);
  alice.launch();
  bob.launch();
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);
  // Bob holds alice's card; alice holds nothing of his.
  scanCard(s, bob, alice);

  const nostrThread = `dm:nostr_${bob.nostrPubkey}`;
  const thread = `dm:${bob.peerID}`;
  bob.send(`dm:${alice.peerID}`, "found your card");
  const arrived = await waitFor(
    s.world,
    () => alice.texts(nostrThread).includes("found your card"),
    60_000,
  );
  s.check("bob's DM lands in a Nostr thread on alice's side", arrived);

  // Bob drops off the internet, so alice's reply waits for his receipt.
  bob.setSetting("internetEnabled", false);
  await waitFor(s.world, () => relay.connectionCount(bob.id) === 0, 20_000);
  alice.send(nostrThread, "nice to meet you");
  const replyID = alice
    .messages(nostrThread)
    .find((m) => m.text === "nice to meet you")?.id;
  await s.world.advance(5_000);
  s.check(
    "the reply waits in alice's outbox under the npub",
    replyID !== undefined && outboxIDs(alice).includes(replyID),
  );

  radio.setIsolated(bob.id, false);
  const folded = await waitFor(
    s.world,
    () =>
      !alice.channels().includes(nostrThread) &&
      alice.texts(thread).includes("found your card"),
    60_000,
  );
  s.check(
    "meeting over Bluetooth folds the Nostr thread into bob's",
    folded,
    `channels=${alice.channels().join(",")}`,
  );
  s.check(
    "the reply moved with it",
    alice.texts(thread).includes("nice to meet you"),
  );
  const overMesh = await waitFor(
    s.world,
    () => copiesOf(bob, "nice to meet you") > 0,
    60_000,
  );
  s.check("the queued reply reaches bob over Bluetooth", overMesh);
  const status = (): string | undefined =>
    alice.messages(thread).find((m) => m.id === replyID)?.status;
  const ticked = await waitFor(
    s.world,
    () => status() === "delivered" || status() === "read",
    60_000,
  );
  s.check("its tick advances", ticked, `status=${String(status())}`);
  s.check(
    "and the outbox lets it go",
    replyID !== undefined && !outboxIDs(alice).includes(replyID),
  );

  // Out of range again and back on the internet: still the one thread.
  radio.setIsolated(bob.id, true);
  bob.setSetting("internetEnabled", true);
  await relayUp(s, relay, bob);
  bob.send(`dm:${alice.peerID}`, "back on the internet");
  const later = await waitFor(
    s.world,
    () => alice.texts(thread).includes("back on the internet"),
    60_000,
  );
  s.check("later Nostr DMs land in bob's thread", later);
  s.check(
    "and no Nostr thread comes back",
    !alice.channels().includes(nostrThread),
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("NK02 the session's key first, the npub's DM after, moves a stranger's claim", async () => {
  const s = (scenario = new Scenario({
    id: "NK02",
    title: "mutual claim in the other order",
    seed: 402,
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

  // A stranger got there first: some other peer ID named bob's npub.
  const stranger = "0123456789abcdef";
  nostrRoute(alice).set(bob.nostrPubkey, stranger);

  scanCard(s, bob, alice);
  const handed = await waitFor(
    s.world,
    () =>
      (
        alice.mesh as unknown as {
          npubNamedInSession: Map<string, string>;
        }
      ).npubNamedInSession.get(bob.peerID) === bob.nostrPubkey,
    60_000,
  );
  s.check("bob's session hands alice his key", handed);
  s.check(
    "which on its own does not move the stranger's claim",
    nostrRoute(alice).get(bob.nostrPubkey) === stranger,
  );

  radio.setIsolated(bob.id, true);
  bob.send(`dm:${alice.peerID}`, "it is really me");
  const thread = `dm:${bob.peerID}`;
  const landed = await waitFor(
    s.world,
    () => alice.texts(thread).includes("it is really me"),
    60_000,
  );
  s.check("bob's Nostr DM lands in his own thread", landed);
  s.check(
    "the npub now routes to bob",
    nostrRoute(alice).get(bob.nostrPubkey) === bob.peerID,
  );
  s.check(
    "nothing was filed under the stranger",
    !alice.channels().includes(`dm:${stranger}`),
  );
  // Unanswered, so bob is no contact: only the remembered key routes him
  // after a relaunch.
  s.check(
    "and alice keeps his key past this launch",
    (
      alice.store("nostrKeysStore").getState().learned as Record<string, string>
    )[bob.peerID] === bob.nostrPubkey,
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("NK03 an unanswered peer's Nostr key survives a relaunch", async () => {
  const s = (scenario = new Scenario({
    id: "NK03",
    title: "learned Nostr key persists",
    seed: 403,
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
  await waitFor(
    s.world,
    () =>
      alice.peers().includes(bob.peerID) && bob.peers().includes(alice.peerID),
    20_000,
  );

  const thread = `dm:${bob.peerID}`;
  bob.send(`dm:${alice.peerID}`, "hello neighbor");
  await waitFor(
    s.world,
    () => alice.texts(thread).includes("hello neighbor"),
    30_000,
  );
  const learned = (): Record<string, string> =>
    alice.store("nostrKeysStore").getState().learned as Record<string, string>;
  const kept = await waitFor(
    s.world,
    () => learned()[bob.peerID] === bob.nostrPubkey,
    30_000,
  );
  s.check("alice keeps the key bob's session named", kept);
  s.check(
    "without saving bob as a contact",
    !alice.contacts().includes(bob.peerID),
  );

  radio.setIsolated(bob.id, true);
  alice.kill();
  alice.relaunch();
  await relayUp(s, relay, alice);

  bob.send(`dm:${alice.peerID}`, "over the internet now");
  const landed = await waitFor(
    s.world,
    () => alice.texts(thread).includes("over the internet now"),
    60_000,
  );
  s.check("bob's Nostr DM after the relaunch lands in his thread", landed);
  s.check(
    "not a stranger's",
    !alice.channels().includes(`dm:nostr_${bob.nostrPubkey}`),
  );

  alice.send(thread, "got it");
  const reached = await waitFor(
    s.world,
    () => copiesOf(bob, "got it") > 0,
    60_000,
  );
  s.check("alice's answer reaches bob over the relays", reached);

  // Deleting the thread lets the key go.
  (alice.store("chatStore").getState().removeChannel as (c: string) => void)(
    thread,
  );
  await s.world.advance(1_000);
  s.check(
    "removing the thread forgets the key",
    learned()[bob.peerID] === undefined,
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

interface DmPrekeyInternals {
  localDmPrekeys: {
    keys: unknown[];
    spend: (kind: number, id: number, peerID: string) => boolean;
  };
}

// One-time keys a device opened a message under: each is deleted as it
// opens, so they are counted at the spend.
const spends = new WeakMap<SimDevice, number>();

function countSpends(d: SimDevice): void {
  const store = (d.mesh as unknown as DmPrekeyInternals).localDmPrekeys;
  const spend = store.spend.bind(store);
  spends.set(d, 0);
  store.spend = (kind, id, peerID) => {
    const ok = spend(kind, id, peerID);
    if (ok && kind === 0) spends.set(d, (spends.get(d) ?? 0) + 1);
    return ok;
  };
}

function spentOneTime(d: SimDevice): number {
  return spends.get(d) ?? 0;
}

test("NK04 internet DMs between Airhop phones go sealed to keys handed over in person", async () => {
  const s = (scenario = new Scenario({
    id: "NK04",
    title: "forward-secret internet DMs",
    seed: 404,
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
  countSpends(bob);
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);

  // In range, they talk: the session hands each the other's Nostr key and a
  // batch of keys to seal to.
  alice.send(`dm:${bob.peerID}`, "hello");
  await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    60_000,
  );
  bob.send(`dm:${alice.peerID}`, "hi");
  s.check(
    "they talk in range",
    await waitFor(
      s.world,
      () => alice.texts(`dm:${bob.peerID}`).includes("hi"),
      60_000,
    ),
  );
  await s.world.advance(5_000);

  radio.setIsolated(bob.id, true);
  alice.send(`dm:${bob.peerID}`, "over the internet");
  s.check(
    "out of range, the DM arrives over the internet",
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("over the internet"),
      120_000,
    ),
  );
  s.check(
    "sealed to a one-time key bob handed over, which opening it spent",
    spentOneTime(bob) === 1,
    `spent=${String(spentOneTime(bob))}`,
  );

  // Bob's phone loses its keys (a transfer to a new phone, say): alice's next
  // message is sealed to a key he no longer holds.
  (bob.mesh as unknown as DmPrekeyInternals).localDmPrekeys.keys = [];
  alice.send(`dm:${bob.peerID}`, "after the move");
  s.check(
    "it is answered with fresh keys and sent again, and then opens",
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("after the move"),
      300_000,
    ),
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

function sealsTo(d: SimDevice, peer: SimDevice): boolean {
  return (
    d.mesh as unknown as { peerDmPrekeys: { has: (id: string) => boolean } }
  ).peerDmPrekeys.has(peer.peerID);
}

test("NK05 a sealed DM proves its sender, and a phone without keys is handed some", async () => {
  const s = (scenario = new Scenario({
    id: "NK05",
    title: "sealed DMs recover on their own",
    seed: 405,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 13), relay);
  const bob = SimDevice.create(s.world, online("bob", 24), relay);
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  countSpends(bob);
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);
  scanCard(s, alice, bob);

  alice.send(`dm:${bob.peerID}`, "hello");
  await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    60_000,
  );
  bob.send(`dm:${alice.peerID}`, "hi");
  s.check(
    "they talk in range",
    await waitFor(
      s.world,
      () => alice.texts(`dm:${bob.peerID}`).includes("hi"),
      60_000,
    ),
  );
  await s.world.advance(5_000);
  radio.setIsolated(bob.id, true);

  // What an unblock leaves: alice no longer maps bob's npub, and holds none
  // of his keys. His sealed DM proves who sealed it.
  (alice.mesh as unknown as { forgetPeer: (id: string) => void }).forgetPeer(
    bob.peerID,
  );
  bob.send(`dm:${alice.peerID}`, "sealed by me");
  s.check(
    "a sealed DM from an npub alice no longer maps lands in bob's thread",
    await waitFor(
      s.world,
      () => alice.texts(`dm:${bob.peerID}`).includes("sealed by me"),
      120_000,
    ),
  );
  s.check(
    "and maps his npub again",
    nostrRoute(alice).get(bob.nostrPubkey) === bob.peerID,
  );

  // Alice holds no key of bob's, so she sends under his long-term key, and
  // bob answers with a batch.
  alice.send(`dm:${bob.peerID}`, "unsealed");
  s.check(
    "a DM with no key to seal to still arrives",
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("unsealed"),
      120_000,
    ),
  );
  s.check(
    "and gets alice keys to seal to",
    await waitFor(s.world, () => sealsTo(alice, bob), 120_000),
  );
  const spentBefore = spentOneTime(bob);
  alice.send(`dm:${bob.peerID}`, "sealed again");
  s.check(
    "her next DM goes sealed",
    (await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("sealed again"),
      120_000,
    )) && spentOneTime(bob) === spentBefore + 1,
    `spent ${String(spentBefore)} -> ${String(spentOneTime(bob))}`,
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("NK06 a plain NIP-17 DM is shown as text, and answered in kind", async () => {
  const s = (scenario = new Scenario({
    id: "NK06",
    title: "plain NIP-17 from another client",
    seed: 606,
  }));
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  s.track(alice);
  alice.launch();
  await relayUp(s, relay, alice);

  const stranger = generateSecretKey();
  const strangerPub = getPublicKey(stranger);
  const thread = `dm:nostr_${strangerPub}`;
  const wrapsToStranger = () =>
    relay
      .eventsOfKind(1059)
      .filter((e) => e.tags.some((t) => t[0] === "p" && t[1] === strangerPub));
  // What the stranger's client shows: plain rumors only, as nostr-tools opens
  // them, so a bitchat1: wrap never counts.
  const plainRepliesTo = (text: string) =>
    wrapsToStranger().filter((e) => {
      try {
        return nip59.unwrapEvent(e as never, stranger).content === text;
      } catch {
        return false;
      }
    }).length;
  const enveloped = (text: string) =>
    wrapsToStranger().some((e) => {
      try {
        const dm = unwrapDm(e as never, stranger, Number.POSITIVE_INFINITY);
        return (
          dm.format === "legacy" &&
          dm.content.startsWith(BITCHAT_ENVELOPE_PREFIX) &&
          decodeBitchatEnvelope(dm.content)?.content === text
        );
      } catch {
        return false;
      }
    });

  relay.inject(
    nip17.wrapEvent(stranger, { publicKey: alice.nostrPubkey }, "verify:abc"),
  );
  relay.inject(
    nip17.wrapEvent(
      stranger,
      { publicKey: alice.nostrPubkey },
      "hello from another app",
    ),
  );
  s.check(
    "the plain DM is filed under the npub",
    await waitFor(
      s.world,
      () => alice.texts(thread).includes("hello from another app"),
      60_000,
    ),
  );
  await s.world.advance(10_000);
  s.check(
    "the verify: probe is not",
    !alice.texts(thread).some((t) => t.startsWith("verify:")),
  );
  s.check(
    "and no receipt goes back",
    wrapsToStranger().length === 0,
    `wraps=${String(wrapsToStranger().length)}`,
  );

  alice.send(thread, "hi back");
  s.check(
    "the reply opens in the stranger's client as plain text",
    await waitFor(s.world, () => plainRepliesTo("hi back") === 1, 120_000),
  );
  s.check(
    "and settles once a relay takes it",
    await waitFor(
      s.world,
      () =>
        alice.outboxSize() === 0 &&
        alice.messages(thread).find((m) => m.text === "hi back")?.status ===
          "sent",
      30_000,
    ),
  );
  // Past the daily republish an unanswered bitchat DM gets.
  await s.world.advance(25 * 60 * 60 * 1000);
  s.check(
    "with no second copy",
    plainRepliesTo("hi back") === 1,
    `copies=${String(plainRepliesTo("hi back"))}`,
  );

  // Past the 255 bytes bitchat's envelope carries, as a token with its proofs
  // runs: the plain form takes it, and one sent offline goes once relays
  // return.
  const long = "longer words ".repeat(50);
  relay.setOffline(alice.id, true);
  alice.send(thread, long);
  await s.world.advance(60_000);
  relay.setOffline(alice.id, false);
  s.check(
    "a long reply sent offline goes once relays return",
    await waitFor(s.world, () => plainRepliesTo(long) === 1, 10 * 60_000),
  );

  relay.inject(
    wrapDm(
      encodeBitchatDmEnvelope(null, null, "from-bitchat", "now on bitchat")!,
      stranger,
      alice.nostrPubkey,
    ).event as never,
  );
  await waitFor(
    s.world,
    () => alice.texts(thread).includes("now on bitchat"),
    60_000,
  );
  alice.send(thread, "welcome over");
  s.check(
    "an envelope from them turns the replies back to bitchat1:",
    await waitFor(s.world, () => enveloped("welcome over"), 120_000),
  );

  s.expectNone("process health", noCrashes([alice]));
  s.assert();
});

test("NK07 a DM down a stalled direct link goes over Nostr seconds later", async () => {
  const s = (scenario = new Scenario({
    id: "NK07",
    title: "failover from a stalled link",
    seed: 707,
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

  alice.send(`dm:${bob.peerID}`, "hello");
  await waitFor(
    s.world,
    () => bob.texts(`dm:${alice.peerID}`).includes("hello"),
    60_000,
  );
  bob.send(`dm:${alice.peerID}`, "hi");
  s.check(
    "they talk in range",
    await waitFor(
      s.world,
      () => alice.texts(`dm:${bob.peerID}`).includes("hi"),
      60_000,
    ),
  );
  await s.world.advance(5_000);

  // The link stays up, but nothing alice writes arrives.
  const restore = radio.loseWrites((fromID) => fromID === alice.id);
  alice.send(`dm:${bob.peerID}`, "are you still there?");
  s.check(
    "bob reads it over Nostr within seconds",
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("are you still there?"),
      15_000,
    ),
  );
  restore();
  await s.world.advance(30_000);
  s.check(
    "and once, whichever copy lands later",
    copiesOf(bob, "are you still there?") === 1,
    `copies=${String(copiesOf(bob, "are you still there?"))}`,
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("NK08 a DM whose handshake never answers goes over Nostr after it", async () => {
  const s = (scenario = new Scenario({
    id: "NK08",
    title: "failover from a stalled handshake",
    seed: 808,
  }));
  const radio = new RadioFabric(s.world);
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  const bob = SimDevice.create(s.world, online("bob", 22), relay);
  // Announces cross both ways, but none of bob's handshake messages does, so
  // alice hears him and no session can form.
  radio.loseWrites(
    (fromID, data) =>
      fromID === bob.id &&
      base64ToBytes(data)[1] === PacketType.NOISE_HANDSHAKE,
  );
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  scanCard(s, alice, bob);
  scanCard(s, bob, alice);
  await relayUp(s, relay, alice);
  await relayUp(s, relay, bob);
  await s.world.advance(10_000);

  alice.send(`dm:${bob.peerID}`, "can you hear me?");
  await s.world.advance(20_000);
  s.check(
    "the handshake gets its time first",
    !bob.texts(`dm:${alice.peerID}`).includes("can you hear me?"),
  );
  s.check(
    "then bob reads it over Nostr",
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).includes("can you hear me?"),
      30_000,
    ),
  );
  await s.world.advance(30_000);
  s.check(
    "once",
    copiesOf(bob, "can you hear me?") === 1,
    `copies=${String(copiesOf(bob, "can you hear me?"))}`,
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("NK09 a favorite notice over Nostr is neither shown nor acknowledged", async () => {
  const s = (scenario = new Scenario({
    id: "NK09",
    title: "favorite notices stay silent",
    seed: 909,
  }));
  const relay = new RelayFabric(s.world);
  const alice = SimDevice.create(s.world, online("alice", 11), relay);
  s.track(alice);
  alice.launch();
  await relayUp(s, relay, alice);

  const stranger = generateSecretKey();
  const strangerPub = getPublicKey(stranger);
  const thread = `dm:nostr_${strangerPub}`;
  const wrapsToStranger = () =>
    relay
      .eventsOfKind(1059)
      .filter((e) => e.tags.some((t) => t[0] === "p" && t[1] === strangerPub));
  const send = (messageID: string, text: string) =>
    relay.inject(
      wrapDm(
        encodeBitchatDmEnvelope(null, null, messageID, text)!,
        stranger,
        alice.nostrPubkey,
      ).event as never,
    );

  send("fav-1", "[FAVORITED]");
  await s.world.advance(10_000);
  s.check(
    "the notice draws no row and no receipt",
    alice.texts(thread).length === 0 && wrapsToStranger().length === 0,
    `rows=${String(alice.texts(thread).length)} wraps=${String(wrapsToStranger().length)}`,
  );

  send("msg-1", "hello");
  s.check(
    "a message beside it is shown and acknowledged",
    (await waitFor(
      s.world,
      () => alice.texts(thread).includes("hello"),
      60_000,
    )) && (await waitFor(s.world, () => wrapsToStranger().length > 0, 60_000)),
  );

  s.expectNone("process health", noCrashes([alice]));
  s.assert();
});
