// Money, end to end across simulated phones.
//
// Scenarios assert conservation rather than outcomes: what everybody holds,
// plus what is reserved or in flight, equals what the mint put into
// circulation, under every interleaving, crash and mint failure. The mint runs
// real BDHKE on a real secp256k1 keyset, so a double-spend is refused by the
// same arithmetic a real mint uses.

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

import {
  createP2PKsecret,
  getDecodedToken,
  getEncodedToken,
  type Token,
} from "@cashu/cashu-ts";
import { KIND_NUTZAP, KIND_NUTZAP_INFO } from "@core/payments/nutzap";
import { secp256k1 } from "@noble/curves/secp256k1.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { finalizeEvent, generateSecretKey } from "nostr-tools";
import { SimDevice, type DeviceSpec } from "../harness/device";
import { noCrashes } from "../harness/invariants";
import { MintFabric, simInvoice } from "../harness/mint-fabric";
import { RadioFabric } from "../harness/radio-fabric";
import { RelayFabric } from "../harness/relay-fabric";
import { advanceFor, Scenario, waitFor } from "../harness/scenario";

// Driving a fake clock while awaiting real app promises costs real seconds.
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

// Internet on: the wallet makes no mint call while the Internet switch is off.
// "No signal" is the mint fabric going offline, not the switch.
const android = (id: string, seedByte: number): DeviceSpec => ({
  id,
  platform: "android",
  seedByte,
  internetEnabled: true,
});

// Rewrite a token so it claims twice what the mint signed, which is the forgery
// worth defending against: the payload still decodes and still names a real
// keyset, so nothing short of checking the witness against the mint's keys can
// tell it apart from the genuine article.
function tamperToken(raw: string): string {
  const decoded = getDecodedToken(raw, []);
  const proofs = decoded.proofs.map((p, i) => ({
    id: p.id,
    amount: i === 0 ? Number(p.amount) * 2 : Number(p.amount),
    secret: p.secret,
    C: p.C,
    ...(p.dleq === undefined ? {} : { dleq: p.dleq }),
  }));
  return getEncodedToken({
    mint: decoded.mint,
    unit: decoded.unit,
    proofs,
  } as unknown as Token);
}

// Append coins nobody signed to a genuine token, carrying no witness: real
// denominations under the mint's real keyset, so offline they look like any
// coin whose sender stripped its witness to shorten a QR code.
function padWithForgeries(raw: string, amounts: number[]): string {
  const decoded = getDecodedToken(raw, []);
  const keysetId = decoded.proofs[0]?.id ?? "";
  const forged = amounts.map((amount) => ({
    id: keysetId,
    amount,
    secret: bytesToHex(crypto.getRandomValues(new Uint8Array(32))),
    C: bytesToHex(
      secp256k1.getPublicKey(crypto.getRandomValues(new Uint8Array(32)), true),
    ),
  }));
  return getEncodedToken({
    mint: decoded.mint,
    unit: decoded.unit,
    proofs: [...decoded.proofs, ...forged],
  } as unknown as Token);
}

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

test("W01 a mint that speaks real BDHKE issues verifiable ecash", async () => {
  const s = (scenario = new Scenario({
    id: "W01",
    title: "deposit over Lightning, then hold spendable proofs",
    seed: 101,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;

  const ready = await alice.walletReady();
  s.check("the wallet opened its encrypted storage", ready);

  const added = await alice.addMint(mint.url);
  s.check(
    "the mint was accepted after validation",
    added,
    `added=${String(added)}`,
  );

  const minted = await alice.depositSats(500);
  s.check("500 sats were minted", minted, `balance=${alice.balance()}`);
  s.check(
    "the balance reflects exactly what was minted",
    alice.balance() === 500,
    `balance=${alice.balance()} mint issued ${mint.totalIssued}`,
  );
  // Minted proofs come straight from the mint, so nothing is pending its word
  // on whether they are unspent. The offline DLEQ check is a separate question
  // and is covered by W14.
  s.check(
    "nothing is left waiting on the mint to confirm it",
    alice.unverifiedBalance() === 0,
    `unverified=${alice.unverifiedBalance()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W02 ecash moves device to device with no mint reachable", async () => {
  const s = (scenario = new Scenario({
    id: "W02",
    title: "offline send over BLE, redeemed later when online",
    seed: 102,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);

  const before = { alice: alice.balance(), bob: bob.balance() };
  s.check(
    "alice starts with money and bob with none",
    before.alice === 500 && before.bob === 0,
    `alice=${before.alice} bob=${before.bob}`,
  );

  // The mint goes away entirely: this is the dead-zone case the whole feature
  // exists for.
  mint.setConditions({ offline: true });

  const prepared = await alice.prepareSend(120);
  s.check(
    "a token can be built with no mint reachable",
    prepared !== null,
    prepared === null
      ? "prepareSend returned nothing"
      : `${prepared.length} chars`,
  );
  s.check(
    "the sent value is reserved, not deleted",
    alice.reservedBalance() >= 120,
    `reserved=${alice.reservedBalance()} spendable=${alice.balance()}`,
  );

  // Hand it over as a chat message, which is how a payment actually travels.
  if (prepared !== null) {
    alice.send(`dm:${bob.peerID}`, prepared);
    await waitFor(
      s.world,
      () => bob.texts(`dm:${alice.peerID}`).length > 0,
      20_000,
    );
  }
  // Offline there is no change, so the amount that actually moves is whatever
  // the wallet had to reserve to cover 120. Asserting on 120 would be asserting
  // that change exists offline, which is the one thing Cashu cannot do.
  const handedOver = alice.reservedBalance();
  const received = await bob.receiveToken(prepared ?? "");
  s.check("bob could claim the token with no internet", received);
  s.check(
    "and it is held as UNVERIFIED, not presented as confirmed money",
    bob.totalHeld() === handedOver && bob.unverifiedBalance() === handedOver,
    `bob holds ${bob.totalHeld()} (unverified ${bob.unverifiedBalance()}), alice handed over ${handedOver}`,
  );

  // Bob gets internet back and redeems. Alice's send is confirmed, as the
  // Wallet screen does once delivery is acknowledged; until then her reserve is
  // still hers.
  mint.setConditions({ offline: false });
  alice.confirmLastSend();
  // As a pull-to-refresh does: the receive staged a swap before the dead zone
  // cut it off, and only its replay may settle those coins.
  await bob.reconcile();
  await bob.refreshWallet();
  s.check(
    "once online the mint confirms it and it becomes spendable",
    bob.balance() === handedOver && bob.unverifiedBalance() === 0,
    `bob balance=${bob.balance()} unverified=${bob.unverifiedBalance()}`,
  );

  // Conservation, now that the send is settled on both sides.
  const total = alice.totalHeld() + bob.totalHeld();
  s.check(
    "no value was created or destroyed by the transfer",
    total === 500,
    `alice held ${alice.totalHeld()} + bob held ${bob.totalHeld()} = ${total}, minted 500`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W03 the same token cannot be redeemed twice", async () => {
  const s = (scenario = new Scenario({
    id: "W03",
    title: "two people race to the mint with one bearer token",
    seed: 103,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("carol", 33),
  ]);
  const [alice, bob, carol] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  await alice.depositSats(500);

  // Whoever holds a bearer token can try to spend it. Alice hands the same one
  // to two people, and only the mint resolves it.
  const token = await alice.prepareSend(64);
  s.check("a token was produced", token !== null);
  if (token === null) {
    s.assert();
    return;
  }

  const handedOver = alice.reservedBalance();
  const bobGot = await bob.receiveToken(token);
  const carolGot = await carol.receiveToken(token);
  // One of them took it, so the send is done from her side. Until confirmSend
  // her reserve still counts as hers, since an unconfirmed send is reclaimable.
  alice.confirmLastSend();

  s.check(
    "exactly one of them ended up with the money",
    (bobGot ? 1 : 0) + (carolGot ? 1 : 0) === 1,
    `bob=${String(bobGot)} (${bob.totalHeld()}) carol=${String(carolGot)} (${carol.totalHeld()})`,
  );
  s.check(
    "the mint refused the second attempt rather than signing it",
    mint.doubleSpendRefusals === 1,
    `refusals=${mint.doubleSpendRefusals}`,
  );
  s.check(
    "the loser's balance was not credited",
    bob.totalHeld() + carol.totalHeld() === handedOver,
    `bob=${bob.totalHeld()} carol=${carol.totalHeld()} handed over ${handedOver}`,
  );
  s.check(
    "no sat was created across the whole world",
    alice.totalHeld() + bob.totalHeld() + carol.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} carol=${carol.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W04 an undelivered send is reclaimable rather than lost", async () => {
  const s = (scenario = new Scenario({
    id: "W04",
    title: "the sheet is dismissed after the token was built",
    seed: 104,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(300);

  const token = await alice.prepareSend(100);
  s.check("a token was prepared", token !== null);
  // Offline there is no change: the wallet cannot make exactly 100 out of
  // {256, 32, 8, 4}, so it spends the smallest set that covers it and the
  // difference goes to the recipient. That is the documented behavior, and the
  // number to assert is "something left the balance and is accounted for", not
  // a figure that assumes change exists.
  const reserved = alice.reservedBalance();
  s.check(
    "the value left the spendable balance",
    alice.balance() < 300,
    `spendable=${alice.balance()}`,
  );
  s.check(
    "but is held in reserve, not deleted, and covers the amount",
    reserved >= 100 && alice.balance() + reserved === 300,
    `reserved=${reserved} spendable=${alice.balance()}`,
  );
  s.check(
    "so the total is unchanged",
    alice.totalHeld() === 300,
    `total=${alice.totalHeld()}`,
  );

  // The user backs out. Nothing was ever handed over.
  const reclaimed = alice.reclaimLastSend();
  s.check("the send could be reclaimed", reclaimed);
  s.check(
    "and the money came back to the spendable balance",
    alice.balance() === 300 && alice.reservedBalance() === 0,
    `spendable=${alice.balance()} reserved=${alice.reservedBalance()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W23 a reclaim is final at the mint, or says the recipient got there first", async () => {
  // A reclaim puts the coins back, but the token handed out still exists.
  // Online, the coins are swapped at once, as cashu.me reclaims by receiving
  // its own token, so that copy dies. If the recipient redeemed it first, the
  // money reached them, and the send says so instead of showing a balance
  // that is not there. Offline, the next refresh does the swap.
  const s = (scenario = new Scenario({
    id: "W23",
    title: "reclaiming a token that may already be in someone's hands",
    seed: 123,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  // 511 arrives as one coin of each power of two, so every send is exact.
  await alice.depositSats(511);

  // Reclaimed online, never redeemed: the handed-out token stops working.
  const kept = await alice.prepareSend(64);
  s.check("a token was prepared", kept !== null);
  s.check("it can be reclaimed", alice.reclaimLastSend());
  const secured = await alice.settleLastReclaim();
  s.check("the reclaim is settled at the mint", secured === "secured", secured);
  s.check(
    "and the copy bob might hold no longer pays",
    !(await bob.receiveToken(kept ?? "")),
  );
  s.check(
    "the coins are confirmed hers",
    alice.unverifiedBalance() === 0 && alice.reservedBalance() === 0,
    alice.walletDebug(),
  );

  // Redeemed before the reclaim: nothing comes back, and the send completes.
  const heldBefore = alice.totalHeld();
  const given = await alice.prepareSend(32);
  const givenTx = alice.lastSendTxId() ?? "";
  s.check("bob redeems the second token", await bob.receiveToken(given ?? ""));
  alice.reclaimLastSend();
  const claimed = await alice.settleLastReclaim();
  s.check("the mint says bob got there first", claimed === "claimed", claimed);
  s.check(
    "so the send counts as completed, not reclaimed",
    alice.txStatus(givenTx) === "completed",
    String(alice.txStatus(givenTx)),
  );
  s.check(
    "and no phantom balance is left behind",
    alice.totalHeld() === heldBefore - 32 && alice.unverifiedBalance() === 0,
    `before=${heldBefore} after=${alice.totalHeld()}`,
  );

  // Reclaimed with no mint: deferred, then made final by the next refresh.
  const offline = await alice.prepareSend(16);
  mint.setConditions({ offline: true });
  alice.reclaimLastSend();
  const deferred = await alice.settleLastReclaim();
  s.check("offline, the reclaim waits", deferred === "deferred", deferred);
  s.check(
    "with the coins back but unconfirmed",
    alice.unverifiedBalance() === 16,
    alice.walletDebug(),
  );
  mint.setConditions({ offline: false });
  await alice.refreshWallet();
  s.check(
    "the next refresh swaps them, so that copy dies too",
    !(await bob.receiveToken(offline ?? "")) && alice.unverifiedBalance() === 0,
    alice.walletDebug(),
  );

  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W05 a mint that dies mid-swap does not destroy the input proofs", async () => {
  const s = (scenario = new Scenario({
    id: "W05",
    title: "the nastiest failure: inputs burned, outputs never returned",
    seed: 105,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  await alice.depositSats(400);

  const token = await alice.prepareSend(80);
  s.check("a token was prepared", token !== null);

  // The mint accepts the swap, marks the inputs spent, then times out.
  mint.setConditions({ swapVanishes: true });
  await bob.receiveToken(token ?? "");
  // The swap did not complete, so bob holds nothing from it yet: no balance,
  // verified or not, and one swap kept on disk to replay, which is how the
  // value comes back (W17). What must never happen is credit for money the
  // mint may never sign for.
  s.check(
    "bob is credited nothing, and keeps the swap to replay",
    bob.balance() === 0 &&
      bob.unverifiedBalance() === 0 &&
      bob.pendingSwapPreviews() === 1,
    `bob balance=${bob.balance()} unverified=${bob.unverifiedBalance()} previews=${bob.pendingSwapPreviews()}`,
  );
  // Burned at the mint with no signatures sent back, which is what makes this
  // the nasty case rather than an ordinary refusal.
  const inputs = getDecodedToken(token ?? "", []).proofs;
  s.check(
    "and the mint really did burn the inputs without completing the swap",
    inputs.length > 0 && inputs.every((p) => mint.isSpent(p.secret)),
    `${inputs.filter((p) => mint.isSpent(p.secret)).length}/${inputs.length} inputs spent at the mint`,
  );

  // The honest position afterward: alice's reserve still shows the value as
  // hers until the mint says otherwise, and the app must not report it twice.
  s.check(
    "alice's books still balance",
    alice.totalHeld() === 400,
    `alice holds ${alice.totalHeld()} (spendable ${alice.balance()}, reserved ${alice.reservedBalance()})`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W06 a locked nutzap that reached its owner late stops looking pending", async () => {
  const s = (scenario = new Scenario({
    id: "W06",
    title:
      "reconcile closes a nutzap delivered by something other than a relay",
    seed: 106,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);

  // The state a nutzap lands in when the relay refuses the kind 9321 and no
  // transport carries the token either: the proofs are gone from alice's wallet
  // (locked to bob's key, so not hers to reclaim), there is no reservation, and
  // the transaction sits pending holding the token as the only way to the money.
  //
  // Staged rather than driven, because the fabric cannot make a relay refuse a
  // publish. Everything after this point is real: a real token, a real mint, and
  // the real reconcile.
  //
  // 200 is not a sum of the denominations alice holds, so the token is the
  // smallest one that covers it. Asserting on the real figure rather than the
  // requested one is the point: an inexact offline send overpays, and a test
  // that pretended otherwise would be hiding it.
  const token = await alice.prepareSend(200);
  const sent = 224;
  const txId = alice.lastSendTxId();
  alice.confirmLastSend();
  alice.updateTx(txId ?? "", {
    kind: "nutzap-out",
    status: "pending",
    token,
    error: "locked but undelivered",
  });

  s.check(
    "the payment starts out parked as pending",
    alice.txStatus(txId ?? "") === "pending",
    `status=${String(alice.txStatus(txId ?? ""))}`,
  );

  // The outbox gets it there and bob redeems it. Nothing tells alice: no
  // receipt, no relay event, no reservation. Only the nutzap pass in reconcile
  // stops it sitting in Activity forever, offering a token already spent.
  await bob.receiveToken(token ?? "");
  s.check(
    "bob really did redeem it",
    bob.balance() === sent,
    `bob=${bob.balance()}`,
  );

  await alice.reconcile();

  s.check(
    "reconcile closed it out once the mint said the proofs were spent",
    alice.txStatus(txId ?? "") === "completed",
    `status=${String(alice.txStatus(txId ?? ""))}`,
  );
  s.check(
    "and the money is counted once, on bob's side only",
    alice.totalHeld() === 500 - sent && bob.totalHeld() === sent,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} issued=${mint.totalIssued}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W07 a nutzap crosses the internet, locked to a key only the recipient holds", async () => {
  const s = (scenario = new Scenario({
    id: "W07",
    title: "NIP-61 end to end: 10019 discovery, P2PK lock, 9321, redemption",
    seed: 107,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const relay = new RelayFabric(s.world);
  const radio = new RadioFabric(s.world);
  // No radio link between them on purpose: this is the rail for someone you
  // cannot reach over Bluetooth, which is the only time the ladder reaches for
  // NIP-61 at all.
  const alice = SimDevice.create(s.world, android("alice", 11), relay);
  const bob = SimDevice.create(s.world, android("bob", 22), relay);
  radio.add(alice);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  await waitFor(s.world, () => relay.connectionCount("alice") > 0, 20_000);
  await waitFor(s.world, () => relay.connectionCount("bob") > 0, 20_000);

  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);

  // Bob announces how to pay him and starts watching. Without the kind 10019
  // there is nothing to discover and the ladder correctly refuses this rail.
  const ready = await bob.startNutzapReceiving();
  s.check("bob published his nutzap info and is watching", ready);

  const bobPubkey = bob.nostrPubkey;
  s.check("bob has a Nostr identity to be paid at", bobPubkey.length > 0);

  const result = await alice.pay({
    nostrPubkey: bobPubkey,
    amount: 128,
    memo: "over the internet",
  });

  s.check(
    "alice's payment took the nutzap rail",
    result?.rail === "nutzap",
    `rail=${String(result?.rail)}`,
  );
  s.check(
    "and it is reported as final, because locked proofs are not hers to recall",
    result?.final === true,
  );
  // Nothing is reserved on a nutzap: the coins were swapped into new ones bound
  // to bob's key. Offering a reclaim here would be offering money that is gone.
  s.check(
    "alice holds no reservation against it",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );

  await waitFor(s.world, () => bob.balance() > 0, 30_000);

  s.check(
    "bob's watcher redeemed it without him doing anything",
    bob.balance() === 128,
    `bob=${bob.balance()}`,
  );
  s.check(
    "and the mint's books balance across both phones",
    alice.totalHeld() + bob.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()}`,
  );
  s.check(
    "bob swapped the locked proofs, so only he can spend them now",
    bob.unverifiedBalance() === 0,
    `unverified=${bob.unverifiedBalance()}`,
  );
  // NIP-61 observers verify the witness; bob's redemption checked it too,
  // since a witness present must verify.
  const zap = relay.eventsOfKind(KIND_NUTZAP)[0];
  const proofTags = (zap?.tags ?? []).filter((tag) => tag[0] === "proof");
  s.check(
    "the published proofs carry their DLEQ witness, blinding factor included",
    proofTags.length > 0 &&
      proofTags.every(
        (tag) =>
          (JSON.parse(tag[1] ?? "{}") as { dleq?: { r?: string } }).dleq?.r !==
          undefined,
      ),
    JSON.stringify(proofTags.map((tag) => tag[1]?.slice(0, 40))),
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert(true);
});

test("W27 nutzap spam leaves no trace", async () => {
  // Anyone can publish a kind 9321 naming bob. Fifty of them, carrying coins
  // locked to bob's real key that no mint ever signed: each may cost one mint
  // request, then never another, and none shows as money coming in.
  const s = (scenario = new Scenario({
    id: "W27",
    title: "forged nutzaps are refused once and forgotten",
    seed: 127,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const relay = new RelayFabric(s.world);
  const radio = new RadioFabric(s.world);
  const alice = SimDevice.create(s.world, android("alice", 11), relay);
  const bob = SimDevice.create(s.world, android("bob", 22), relay);
  radio.add(alice);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  await waitFor(s.world, () => relay.connectionCount("alice") > 0, 20_000);
  await waitFor(s.world, () => relay.connectionCount("bob") > 0, 20_000);
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);
  s.check("bob is watching", await bob.startNutzapReceiving());

  // Everything the attacker needs is public: bob's lock key from his kind
  // 10019, and a real keyset id from any token.
  const info = relay
    .eventsOfKind(KIND_NUTZAP_INFO)
    .find((e) => e.pubkey === bob.nostrPubkey);
  const lockKey = info?.tags.find((t) => t[0] === "pubkey")?.[1] ?? "";
  const sample = await alice.prepareSend(1);
  alice.reclaimLastSend();
  const keysetId = getDecodedToken(sample ?? "", []).proofs[0]?.id ?? "";
  const attacker = generateSecretKey();
  const before = mint.swapCount;
  for (let i = 0; i < 50; i++) {
    relay.inject(
      finalizeEvent(
        {
          kind: KIND_NUTZAP,
          created_at: Math.floor(Date.now() / 1000),
          tags: [
            [
              "proof",
              JSON.stringify({
                id: keysetId,
                amount: 64,
                secret: createP2PKsecret(lockKey),
                C: bytesToHex(
                  secp256k1.getPublicKey(
                    crypto.getRandomValues(new Uint8Array(32)),
                    true,
                  ),
                ),
              }),
            ],
            ["u", mint.url],
            ["p", bob.nostrPubkey],
          ],
          content: "",
        },
        attacker,
      ),
    );
  }
  // Until the last refusal has been answered and settled.
  await waitFor(
    s.world,
    () => mint.swapCount - before >= 50 && bob.txCount("nutzap-in") === 0,
    60_000,
  );
  s.check(
    "each forgery cost at most one mint request",
    mint.swapCount - before === 50,
    `swaps=${mint.swapCount - before}`,
  );
  s.check(
    "and none is shown as a nutzap, pending or otherwise",
    bob.txCount("nutzap-in") === 0 && bob.totalHeld() === 0,
    `rows=${bob.txCount("nutzap-in")} held=${bob.totalHeld()}`,
  );

  // A transport rebuild resubscribes, and the relay replays all fifty.
  const afterSpam = mint.swapCount;
  await bob.startNutzapReceiving();
  await advanceFor(s.world, 5_000);
  s.check(
    "a replay of the spam asks the mint nothing",
    mint.swapCount === afterSpam,
    `swaps=${mint.swapCount - afterSpam}`,
  );

  // A real payment still gets through.
  await alice.pay({ nostrPubkey: bob.nostrPubkey, amount: 128 });
  await waitFor(s.world, () => bob.balance() > 0, 30_000);
  s.check(
    "a genuine nutzap is redeemed as ever",
    bob.balance() === 128 && bob.txCount("nutzap-in") === 1,
    `bob=${bob.balance()} rows=${bob.txCount("nutzap-in")}`,
  );
  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert(true);
});

test("W08 withdrawing to Lightning returns the unused routing reserve", async () => {
  const s = (scenario = new Scenario({
    id: "W08",
    title: "melt with a fee reserve, change credited back (NUT-05 / NUT-08)",
    seed: 108,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  // A real mint cannot know the Lightning fee before it routes, so it holds
  // back a reserve and refunds what it did not spend. Quoting exactly is the
  // easy case; this is the one where sats go missing if the change path is
  // wrong, because the reserve leaves the wallet either way.
  mint.setConditions({ meltFeeReserve: 16, meltActualFee: 3 });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);

  const quote = await alice.withdrawQuote(simInvoice(100));
  s.check(
    "the quote separates what they receive from what it may cost",
    quote?.amount === 100 && quote?.feeReserve === 16 && quote?.total === 116,
    `amount=${String(quote?.amount)} reserve=${String(quote?.feeReserve)} total=${String(quote?.total)}`,
  );

  const before = alice.totalHeld();
  const result = await alice.withdraw(simInvoice(100));

  s.check(
    "the invoice was paid",
    result?.paid === 100,
    `paid=${String(result?.paid)}`,
  );
  s.check(
    "the unused reserve came back as change",
    result?.changeReturned === 13,
    `change=${String(result?.changeReturned)} (reserve 16 - actual fee 3)`,
  );
  s.check(
    "the fee reported is what the route really cost, not the reserve",
    result?.fee === 3,
    `fee=${String(result?.fee)}`,
  );
  // The arithmetic that matters: exactly amount + real fee left the wallet.
  s.check(
    "alice is down the invoice plus the real fee, and nothing else",
    alice.totalHeld() === before - 103,
    `before=${before} after=${alice.totalHeld()}`,
  );
  s.check(
    "nothing is left reserved against a finished withdrawal",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  s.check(
    "and the change is verified money, not an unconfirmed IOU",
    alice.unverifiedBalance() === 0,
    `unverified=${alice.unverifiedBalance()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W09 a Lightning payment that fails gives the money back", async () => {
  const s = (scenario = new Scenario({
    id: "W09",
    title: "melt refused by the mint: proofs survive, balance intact",
    seed: 109,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  mint.setConditions({ meltFeeReserve: 8, meltFails: true });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);

  const before = alice.totalHeld();
  const result = await alice.withdraw(simInvoice(100));

  s.check(
    "the withdrawal reports failure rather than success",
    result === null,
  );
  // The mint paid nobody, so the proofs it was offered are still good. A wallet
  // that left them reserved would show the user a balance they cannot spend,
  // and one that dropped them would have burned the money for a payment that
  // never happened.
  s.check(
    "every sat is still alice's",
    alice.totalHeld() === before,
    `before=${before} after=${alice.totalHeld()}`,
  );
  s.check(
    "and spendable, not stranded in a reservation",
    alice.balance() === before && alice.reservedBalance() === 0,
    `spendable=${alice.balance()} reserved=${alice.reservedBalance()}`,
  );

  // And it must be genuinely spendable, not merely counted: the mint never
  // marked those proofs spent, so a real withdrawal should now succeed.
  mint.setConditions({ meltFails: false, meltActualFee: 2 });
  const retry = await alice.withdraw(simInvoice(100));
  s.check(
    "a retry after the outage goes through",
    retry?.paid === 100,
    `paid=${String(retry?.paid)}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W10 a wiped phone gets its money back from twelve words", async () => {
  const s = (scenario = new Scenario({
    id: "W10",
    title: "NUT-13 deterministic secrets, NUT-09 restore, counters advanced",
    seed: 110,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [{ ...android("alice", 11), wipeable: true }]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);

  // The phrase already exists from first launch; this hands it over and marks
  // backup on. The deposit below derives from it.
  const phrase = await alice.enableBackup();
  s.check(
    "backup produced a twelve word phrase",
    (phrase ?? "").split(" ").length === 12,
    `words=${(phrase ?? "").split(" ").length}`,
  );

  await alice.depositSats(500);
  s.check(
    "alice has money to lose",
    alice.balance() === 500,
    `${alice.balance()}`,
  );

  // Losing the phone. Keys, proofs, history, everything.
  await alice.panicWipe();
  alice.launch();
  await alice.walletReady();
  s.check(
    "the wipe really emptied the wallet",
    alice.totalHeld() === 0,
    `held=${alice.totalHeld()}`,
  );

  await alice.addMint(mint.url);
  const restored = await alice.restoreFrom(phrase ?? "", [mint.url]);

  s.check(
    "the words brought the balance back",
    alice.balance() === 500,
    `balance=${alice.balance()} restored=${String(restored?.recovered)}`,
  );
  s.check(
    "and it is verified money the mint confirmed unspent",
    alice.unverifiedBalance() === 0,
    `unverified=${alice.unverifiedBalance()}`,
  );

  // The counter test. Restore has to push the derivation cursor past everything
  // the mint has already signed, or the very next swap re-derives a blinded
  // message the mint has seen and is refused as a duplicate. That failure does
  // not show up in the balance: it shows up the first time the user tries to
  // spend, which is the worst possible moment to discover it.
  const token = await alice.prepareSend(64);
  s.check(
    "and spending after a restore still works",
    token !== null && token.startsWith("cashu"),
    token === null ? "prepareSend returned nothing" : "token built",
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W11 a withdrawal whose answer never arrives is resolved, not guessed", async () => {
  const s = (scenario = new Scenario({
    id: "W11",
    title:
      "melt response lost after payment: reservation held, then reconciled",
    seed: 111,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  // The mint pays, burns the inputs, signs the change, and then the connection
  // drops. The wallet cannot know any of that happened.
  mint.setConditions({
    meltFeeReserve: 16,
    meltActualFee: 3,
    meltVanishes: true,
  });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);

  const before = alice.totalHeld();
  const result = await alice.withdraw(simInvoice(100));
  s.check("the withdrawal could not report success", result === null);

  // The only honest position: the money is neither spendable nor written off.
  // Releasing it would let the user spend proofs the mint has already burned;
  // dropping it would throw away the routing reserve the mint is holding.
  s.check(
    "the coins stay reserved rather than being handed back",
    alice.reservedBalance() > 0,
    `reserved=${alice.reservedBalance()} spendable=${alice.balance()}`,
  );
  s.check(
    "and nothing has been written off yet",
    alice.totalHeld() === before,
    `before=${before} after=${alice.totalHeld()}`,
  );

  // Later, on any launch, the wallet asks the mint what actually happened.
  await alice.reconcile();

  s.check(
    "reconcile closed it out once the quote said PAID",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  // 13 of the 16 sat reserve comes back, recovered from the blank outputs the
  // wallet stored BEFORE the request. Without those it would be gone for good.
  s.check(
    "and recovered the unused routing reserve from the stored blanks",
    alice.totalHeld() === before - 103,
    `held=${alice.totalHeld()} expected=${before - 103}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W21 a withdrawal whose change is unreachable is not read as a refusal", async () => {
  const s = (scenario = new Scenario({
    id: "W21",
    title: "melt paid, change signed on a keyset the wallet cannot resolve",
    seed: 121,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  // The reading of the error is what decides whether money survives here. The
  // invoice is paid and the inputs are burned, so handing the proofs back the
  // way an ordinary melt failure demands would show a balance the mint has
  // already spent, and drop the blanks that are the only route to the reserve.
  mint.setConditions({
    meltFeeReserve: 16,
    meltActualFee: 3,
    meltChangeKeysetUnknown: true,
  });
  const { devices } = room(s, [android("alice", 21)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);

  const before = alice.totalHeld();
  const result = await alice.withdraw(simInvoice(100));
  s.check("the withdrawal could not report success", result === null);

  s.check(
    "the coins the mint burned are not handed back as spendable",
    alice.reservedBalance() > 0,
    `reserved=${alice.reservedBalance()} spendable=${alice.balance()}`,
  );
  s.check(
    "and nothing has been written off yet",
    alice.totalHeld() === before,
    `before=${before} after=${alice.totalHeld()}`,
  );

  // The quote is the authority, exactly as it is for a lost response. It says
  // PAID, so the transaction closes on what the mint actually did.
  await alice.reconcile();

  s.check(
    "reconcile closed it out against the quote",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  // The full 116 leaves: the invoice, plus a reserve whose change is signed
  // under keys that exist nowhere. That loss is real and recorded; the 384
  // still held was never at risk.
  s.check(
    "the payment is accounted for and the balance is not double-counted",
    alice.totalHeld() === before - 116,
    `held=${alice.totalHeld()} expected=${before - 116}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W12 a balance split across two mints can be moved onto one", async () => {
  const s = (scenario = new Scenario({
    id: "W12",
    title: "consolidate: melt at the source, mint at the destination",
    seed: 112,
  }));
  // Two mints at once. A Cashu token names exactly one mint, so a balance split
  // between them genuinely cannot pay a sum neither covers: that is a protocol
  // fact, not a UI limitation, and moving value between them means a real
  // Lightning round trip.
  const mintA = new MintFabric(s.world, "https://mint-a.test");
  const mintB = new MintFabric(s.world, "https://mint-b.test");
  // A non-zero reserve at the source is what makes this realistic. Consolidate
  // deliberately under-shoots to leave room for the Lightning fee, and with no
  // reserve there are no blank outputs, so that headroom would be lost to the
  // mint rather than refunded. Real mints quote a reserve; so does this one.
  mintA.setConditions({ meltFeeReserve: 8, meltActualFee: 1 });
  mintA.install();
  mintB.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mintA.url);
  await alice.addMint(mintB.url);
  await alice.depositSats(256, mintA.url);
  await alice.depositSats(128, mintB.url);

  s.check(
    "alice starts with a genuinely split balance",
    alice.balanceAt(mintA.url) === 256 && alice.balanceAt(mintB.url) === 128,
    `A=${alice.balanceAt(mintA.url)} B=${alice.balanceAt(mintB.url)}`,
  );

  const before = alice.totalHeld();
  const beforeB = alice.balanceAt(mintB.url);
  const moved = await alice.consolidate(mintA.url, mintB.url);

  s.check("the move reported a result", moved !== null);
  s.check(
    "the destination grew by exactly what the mint says arrived",
    alice.balanceAt(mintB.url) === beforeB + (moved?.received ?? -1),
    `B=${alice.balanceAt(mintB.url)} was ${beforeB} received=${String(moved?.received)}`,
  );
  // Consolidate has to under-shoot: it cannot know the Lightning fee before
  // quoting, so it holds a buffer back and the unused part returns as change to
  // the SOURCE mint. The user ends up heavily weighted onto one mint rather
  // than perfectly emptied, which is the honest outcome of a fee it cannot
  // predict, not a bug.
  s.check(
    "the bulk of the source balance made it across",
    (moved?.received ?? 0) >= 230,
    `received=${String(moved?.received)} of 256`,
  );
  // Only the sat Lightning charged may go missing. The buffer consolidate
  // holds back and the unused routing reserve both come back.
  s.check(
    "and nothing was lost beyond the real routing fee",
    alice.totalHeld() === before - (moved?.fee ?? 0),
    `held=${alice.totalHeld()} before=${before} fee=${String(moved?.fee)}`,
  );
  // The reserve was 8 and the route cost 1. Reporting 8 would be telling the
  // user a move cost eight times what it did, and would disagree with the
  // balance in front of them.
  s.check(
    "and the fee reported is what the route charged, not the reserve held",
    moved?.fee === 1,
    `fee=${String(moved?.fee)} reserve=8 actual=1`,
  );
  s.check(
    "nothing is left reserved against the transfer",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W13 Tor on iOS blocks mint traffic instead of leaking it", async () => {
  const s = (scenario = new Scenario({
    id: "W13",
    title: "clearnet mint calls refused while Tor is up on iOS",
    seed: 113,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const radio = new RadioFabric(s.world);
  // iOS only: Arti wraps WebSockets, not fetch, so a mint request under Tor
  // would leave in the clear. `Platform.OS` is one global in the harness, so
  // the Android side is covered in services/__tests__/wallet-mint-network-gate.test.ts.
  const iphone = SimDevice.create(s.world, {
    id: "iphone",
    platform: "ios",
    seedByte: 31,
    internetEnabled: true,
  });
  radio.add(iphone);
  s.track(iphone);
  iphone.launch();
  await iphone.walletReady();
  await iphone.addMint(mint.url);
  await iphone.depositSats(500);

  s.check(
    "with Tor down, mint calls are allowed",
    !iphone.mintNetworkBlocked(),
  );

  iphone.setTorActive(true);

  s.check(
    "Tor up on iOS blocks mint traffic",
    iphone.mintNetworkBlocked(),
    "the UI grays the buttons off this",
  );

  // Blocked means refused: the withdrawal must not reach the network or deduct
  // anything on the way to failing.
  const before = iphone.totalHeld();
  const withdrew = await iphone.withdraw(simInvoice(100));
  s.check("a withdrawal while blocked fails", withdrew === null);
  s.check(
    "and takes nothing with it",
    iphone.totalHeld() === before && iphone.reservedBalance() === 0,
    `held=${iphone.totalHeld()} reserved=${iphone.reservedBalance()}`,
  );

  // The offline paths are the whole point of the app and must be unaffected:
  // building a token touches no mint.
  const token = await iphone.prepareSend(64);
  s.check(
    "but handing ecash to someone still works with Tor up",
    token !== null,
    token === null ? "prepareSend refused" : "token built",
  );

  iphone.setTorActive(false);
  s.check("and it unblocks when Tor drops", !iphone.mintNetworkBlocked());
  s.expectNone("process health", noCrashes([iphone]));
  s.assert(true);
});

test("W14 a tampered token is refused in a dead zone, a real one is not", async () => {
  // The offline forgery check, the only defense with no mint to ask. It needs
  // the mint to issue NUT-12 witnesses: without one every verdict is
  // "unchecked", and a forgery looks like a legitimate offline transfer.
  const s = (scenario = new Scenario({
    id: "W14",
    title: "offline DLEQ accepts real ecash and refuses a forged proof",
    seed: 114,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  // Bob must know the mint's keys BEFORE the lights go out. Cached keys are
  // what makes the check possible offline, and fetching them is an online act.
  await bob.addMint(mint.url);
  await alice.depositSats(500);
  await waitFor(s.world, () => alice.peers().includes(bob.peerID), 20_000);

  const genuine = await alice.prepareSend(64);
  s.check("alice built a token to hand over", genuine !== null);
  if (genuine === null) {
    s.assert(false);
    return;
  }

  // The dead zone. Everything from here is decided on this phone alone.
  mint.setConditions({ offline: true });

  const accepted = await bob.receiveTokenResult(genuine);
  s.check(
    "a genuinely signed token is accepted with no mint reachable",
    accepted !== null && accepted.outcome === "stored",
    accepted === null ? "refused" : `outcome=${accepted.outcome}`,
  );
  // The mint really signed it, and the phone proves that without the mint.
  s.check(
    "and its witness verifies against the cached mint keys",
    accepted?.dleq === "valid",
    `dleq=${accepted?.dleq ?? "none"}`,
  );

  // The attack, built from a SECOND token bob has never seen. Tampering with
  // the one he just accepted would prove nothing: those secrets are already in
  // his wallet, so the duplicate check refuses it before the witness is ever
  // examined, and the forgery gate could be removed entirely without the
  // scenario noticing.
  const second = await alice.prepareSend(32);
  s.check("alice built a second, unseen token", second !== null);
  if (second === null) {
    s.assert(false);
    return;
  }
  const forged = tamperToken(second);
  s.check("the forgery still looks like a token", forged !== second);

  const before = bob.totalHeld();
  const refused = await bob.receiveTokenResult(forged);
  s.check(
    "a tampered token is refused rather than credited",
    refused === null,
    refused === null ? "refused" : `outcome=${refused.outcome}`,
  );
  s.check(
    "and the balance did not move",
    bob.totalHeld() === before,
    `held ${bob.totalHeld()}, was ${before}`,
  );

  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W24 a real coin cannot vouch for forged ones in a dead zone", async () => {
  // One genuine 4 sat coin, witness and all, and a pile of made-up coins with
  // none. Offline the phone can check only the one, so the token is not taken
  // until the mint can be asked: someone selling for ecash in a dead zone must
  // not see a forgery in the balance.
  const s = (scenario = new Scenario({
    id: "W24",
    title: "a partly witnessed token waits for the mint and never pays",
    seed: 124,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);

  const genuine = await alice.prepareSend(4);
  alice.confirmLastSend();
  s.check("alice handed over one real 4 sat coin", genuine !== null);
  if (genuine === null) {
    s.assert(false);
    return;
  }
  const padded = padWithForgeries(genuine, [256, 128]);

  mint.setConditions({ offline: true });
  const offline = await bob.receiveTokenResult(padded);
  s.check(
    "in the dead zone it is not taken",
    offline === null && bob.totalHeld() === 0,
    offline === null ? bob.walletDebug() : `outcome=${offline.outcome}`,
  );

  // Back online, claimed again from the chat.
  mint.setConditions({ offline: false });
  const online = await bob.receiveTokenResult(padded);
  s.check(
    "the mint refuses it, and none of it reaches the balance",
    online === null && bob.totalHeld() === 0,
    online === null ? bob.walletDebug() : `outcome=${online.outcome}`,
  );
  s.check(
    "and the mint issued nothing for the forgeries",
    mint.totalIssued === 500 && alice.totalHeld() === 496,
    `issued=${mint.totalIssued} alice=${alice.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W26 one refused receipt cannot freeze a wallet", async () => {
  // Offline receipts pool in one account until a refresh. Swapped as one
  // batch, a single refused coin would fail the whole swap on every refresh,
  // leaving the honest receipts beside it in their senders' hands. The refused
  // one is genuine offline and disowned by the mint, as after a lost key.
  const s = (scenario = new Scenario({
    id: "W26",
    title: "each receipt is swapped on its own",
    seed: 126,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);

  const first = await alice.prepareSend(64);
  alice.confirmLastSend();
  const disowned = await alice.prepareSend(128);
  alice.confirmLastSend();
  const second = await alice.prepareSend(32);
  alice.confirmLastSend();
  s.check(
    "alice built three tokens",
    first !== null && disowned !== null && second !== null,
  );
  if (first === null || disowned === null || second === null) {
    s.assert(false);
    return;
  }
  for (const proof of getDecodedToken(disowned, []).proofs) {
    mint.disown(proof.secret);
  }

  // Taken in with the internet off: three receipts, none of them swapped.
  bob.setSetting("internetEnabled", false);
  for (const token of [first, disowned, second]) {
    await bob.receiveTokenResult(token);
  }
  bob.setSetting("internetEnabled", true);
  s.check(
    "bob holds all three, unconfirmed",
    bob.unverifiedBalance() === 224,
    `unverified=${bob.unverifiedBalance()}`,
  );

  await bob.refreshWallet();
  s.check(
    "one refresh swaps the honest receipts and refuses the disowned one",
    bob.balance() === 96 && bob.unverifiedBalance() === 0,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()}`,
  );
  s.check(
    "the refused receipt keeps its token and leaves the balance",
    bob.refusedReceipts().length === 1,
    JSON.stringify(bob.refusedReceipts().map((r) => r.amount)),
  );

  await bob.refreshWallet();
  s.check(
    "and the next refresh has nothing left to fail on",
    bob.balance() === 96 && bob.refusedReceipts().length === 1,
    `balance=${bob.balance()}`,
  );
  s.check(
    "nothing but the disowned coins left circulation",
    alice.totalHeld() + bob.totalHeld() === 500 - 128,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W29 a token taken in a dead zone is secured on reconnect without a tap", async () => {
  // Until an offline receipt is swapped, anyone holding the token (the
  // sender, or everyone who read it in a public channel) can redeem it first.
  // Turning the internet switch back on starts the reconcile pass, which
  // swaps it, so the window closes without the recipient thinking to refresh.
  const s = (scenario = new Scenario({
    id: "W29",
    title: "reconcile redeems offline receipts on its own",
    seed: 129,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [
    android("alice", 11),
    android("bob", 22),
    android("carol", 33),
  ]);
  const [alice, bob, carol] = devices;
  for (const d of devices) {
    await d.walletReady();
    await d.addMint(mint.url);
  }
  await alice.depositSats(500);

  const token = await alice.prepareSend(64);
  alice.confirmLastSend();
  s.check("alice posted a token", token !== null);
  if (token === null) {
    s.assert(false);
    return;
  }

  // Bluetooth only: nothing is even attempted at the mint, so no swap is
  // staged for a replay to finish.
  bob.setSetting("internetEnabled", false);
  const stored = await bob.receiveTokenResult(token);
  s.check(
    "bob takes it with the internet off, unconfirmed",
    stored?.outcome === "stored" && bob.unverifiedBalance() === 64,
    `outcome=${stored?.outcome ?? "refused"} unverified=${bob.unverifiedBalance()}`,
  );

  // The internet switch goes back on, and nothing else from bob: the switch
  // itself starts the pass.
  bob.setSetting("internetEnabled", true);
  await waitFor(
    s.world,
    () => bob.balance() === 64 && bob.unverifiedBalance() === 0,
    20_000,
  );
  s.check(
    "the receipt is confirmed with no refresh from bob",
    bob.balance() === 64 && bob.unverifiedBalance() === 0,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()}`,
  );

  const raced = await carol.receiveTokenResult(token);
  s.check(
    "someone else who read the token is too late",
    raced === null && carol.totalHeld() === 0,
    raced === null ? "refused" : `outcome=${raced.outcome}`,
  );
  s.check(
    "no sat was created or destroyed",
    alice.totalHeld() + bob.totalHeld() + carol.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} carol=${carol.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W25 a token cannot relabel sats as dollars", async () => {
  // The unit label is the sender's to write. Believed, 150 sats would show as
  // $1.50 and be filed in a dollar account no swap could ever settle. The
  // mint's keysets say which currency the coins are, offline, from the cache.
  const s = (scenario = new Scenario({
    id: "W25",
    title: "a token whose label contradicts its keysets is refused",
    seed: 125,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await bob.addMint(mint.url);
  await alice.depositSats(500);

  const genuine = await alice.prepareSend(128);
  s.check("alice built a token", genuine !== null);
  if (genuine === null) {
    s.assert(false);
    return;
  }
  const decoded = getDecodedToken(genuine, []);
  const relabeled = getEncodedToken({ ...decoded, unit: "usd" });

  for (const online of [false, true]) {
    mint.setConditions({ offline: !online });
    const refused = await bob.receiveTokenResult(relabeled);
    s.check(
      `the relabeled token is refused ${online ? "online" : "in a dead zone"}`,
      refused === null,
      refused === null ? "refused" : `outcome=${refused.outcome}`,
    );
  }
  s.check(
    "and bob holds nothing, in any currency",
    bob.totalHeld() === 0,
    bob.walletDebug(),
  );

  // The same coins under their true label are an ordinary payment.
  const accepted = await bob.receiveTokenResult(genuine);
  s.check(
    "the genuine token still pays",
    accepted?.outcome === "swapped" && bob.balance() === 128,
    `outcome=${accepted?.outcome ?? "refused"} balance=${bob.balance()}`,
  );
  alice.confirmLastSend();
  s.check(
    "no value was created or destroyed",
    alice.totalHeld() + bob.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W28 a token from before a key rotation still pays", async () => {
  // Mints rotate keys and keep honoring the old ones as inputs. NUT-01 serves
  // keys for active keysets only, so after a refresh the old keyset is listed
  // with no keys cached. That is a gap in what this phone knows, not evidence
  // of forgery: offline the token waits, and online it redeems.
  const s = (scenario = new Scenario({
    id: "W28",
    title: "an old-keyset token waits offline and redeems online",
    seed: 128,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  await alice.walletReady();
  await bob.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);

  const older = await alice.prepareSend(64);
  alice.confirmLastSend();
  const old = await alice.prepareSend(32);
  alice.confirmLastSend();
  s.check("alice built two tokens", older !== null && old !== null);
  if (older === null || old === null) {
    s.assert(false);
    return;
  }

  // Bob meets the mint after its rotation: the old keyset is listed, its keys
  // are not.
  mint.rotateKeyset();
  await bob.addMint(mint.url);

  mint.setConditions({ offline: true });
  const waiting = await bob.receiveTokenResult(older);
  s.check(
    "in a dead zone it waits, taking nothing on trust",
    waiting === null && bob.totalHeld() === 0,
    waiting === null ? bob.walletDebug() : `outcome=${waiting.outcome}`,
  );

  mint.setConditions({ offline: false });
  const redeemed = await bob.receiveTokenResult(old);
  const claimed = await bob.receiveTokenResult(older);
  s.check(
    "online both redeem, fetching the old keyset's keys by id",
    redeemed?.outcome === "swapped" && claimed?.outcome === "swapped",
    `old=${redeemed?.outcome ?? "refused"} older=${claimed?.outcome ?? "refused"}`,
  );

  s.check(
    "and both are confirmed",
    bob.balance() === 96 && bob.unverifiedBalance() === 0,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()}`,
  );
  s.check(
    "no value was created or destroyed",
    alice.totalHeld() + bob.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W15 an unpaid invoice mints nothing, however hard the user taps", async () => {
  // Tapping "I've paid" before the payment settles, or after it failed. The
  // mint has had no money, so the only correct outcome is a refusal. Minting
  // here would create coins backed by nothing, and the wallet would show a
  // balance that no mint will honor.
  const s = (scenario = new Scenario({
    id: "W15",
    title: "claiming a deposit whose invoice was never paid",
    seed: 115,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);

  mint.setConditions({ depositUnpaid: true });

  const claimed = await alice.depositSats(500);
  s.check(
    "claiming an unpaid invoice is refused",
    !claimed,
    `depositSats returned ${String(claimed)}`,
  );
  s.check(
    "and no coins were created",
    alice.totalHeld() === 0,
    `held ${alice.totalHeld()}`,
  );
  s.check(
    "the mint agrees it issued nothing",
    mint.totalIssued === 0,
    `mint issued ${mint.totalIssued}`,
  );

  // The invoice is paid for real, and the same tap now works. This is what
  // makes the refusal a "not yet" rather than a dead end.
  mint.setConditions({ depositUnpaid: false });
  const retried = await alice.depositSats(500);
  s.check("paying the invoice makes the same claim succeed", retried);
  s.check(
    "and the balance is exactly what was paid for",
    alice.balance() === 500,
    `balance=${alice.balance()} issued=${mint.totalIssued}`,
  );

  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W16 a balance the mint has already spent does not linger", async () => {
  // The phantom balance a lost swap response leaves behind. The mint took the
  // inputs, the answer never arrived, so the wallet still lists proofs the mint
  // considers spent. Nothing pending records it, which is why the other
  // reconcile passes cannot find it: they all follow a transaction.
  //
  // Left alone the number is not merely stale, it is a trap. The next send
  // selects those proofs and fails at the mint, and the user is told they have
  // money they cannot spend.
  const s = (scenario = new Scenario({
    id: "W16",
    title: "reconcile drops proofs the mint reports spent",
    seed: 116,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);
  s.check("alice starts with the deposit", alice.balance() === 500);

  // Spend half of them behind the wallet's back, which is exactly what the mint
  // sees after a swap whose response was lost.
  const amounts = new Map(
    Object.values(
      alice.store("walletStore").getState().proofs as Record<
        string,
        { secret: string; amount: number }[]
      >,
    )
      .flat()
      .map((p) => [p.secret, p.amount]),
  );
  const secrets = alice.secrets();
  const stolen = secrets.slice(0, Math.floor(secrets.length / 2));
  const survivors = secrets.slice(stolen.length);
  const surviving = survivors.reduce(
    (sum, x) => sum + (amounts.get(x) ?? 0),
    0,
  );
  for (const secret of stolen) mint.markSpent(secret);
  s.check(
    "the wallet has not noticed and still reports the full balance",
    alice.balance() === 500,
    `balance=${alice.balance()}`,
  );

  await alice.reconcile();

  // Exactly the survivors, by secret: dropping one honest proof too many, or
  // keeping one spent proof, would both pass a bound on the total.
  const held = [...alice.secrets()].sort();
  s.check(
    "reconcile drops exactly what the mint says is gone",
    held.length === survivors.length &&
      held.every((x, i) => x === [...survivors].sort()[i]),
    `held ${String(held.length)} proofs, expected ${String(survivors.length)}`,
  );
  s.check(
    "and keeps everything the mint still honors",
    alice.balance() === surviving,
    `balance=${alice.balance()} expected=${String(surviving)}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W17 a swap whose answer never came back is replayed, not written off", async () => {
  // The failure the rest of the wallet has no answer for. A melt can ask its
  // quote what happened and a deposit can ask its; a swap has neither. The mint
  // takes the inputs, signs the outputs, and answers exactly once, so a
  // connection that gives out on the way back leaves the money spent at the mint
  // and the outputs nowhere: the blinding factors that would unblind them were
  // only ever in the memory of the call that sent the request.
  //
  // What makes it survivable is that the prepared swap is written to disk before
  // the request leaves, so both the exact request and the blinding factors
  // outlive the process. Replaying that request against a mint implementing
  // NUT-19 is answered from its cache with the signatures it produced the first
  // time.
  const s = (scenario = new Scenario({
    id: "W17",
    title: "lost swap response recovered from the persisted preview (NUT-19)",
    seed: 117,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  await alice.depositSats(500);

  const token = await alice.prepareSend(120);
  s.check("alice built a token to hand over", token !== null);
  if (token === null) {
    s.assert(false);
    return;
  }
  const handedOver = alice.reservedBalance();
  alice.confirmLastSend();

  // The network goes down for longer than cashu-ts will retry. That bound
  // matters: a single dropped response is already handled inside the library
  // against a NUT-19 mint, so an outage is the only thing that reaches the
  // wallet's own recovery.
  mint.setConditions({ swapResponseLost: true });
  const received = await bob.receiveTokenResult(token);

  s.check(
    "bob is told the mint could not be reached, not that it worked",
    received?.outcome === "stored",
    `outcome=${received?.outcome ?? "refused"}`,
  );
  s.check(
    "the mint really did take the inputs",
    mint.isSpent(getDecodedToken(token, []).proofs[0]?.secret ?? ""),
    "the first proof of the token is spent at the mint",
  );
  s.check(
    "nothing bob holds is presented as confirmed money",
    bob.unverifiedBalance() === bob.balance() && bob.balance() === handedOver,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()}`,
  );
  // The bit that makes the rest possible. Without a preview on disk there is
  // nothing to replay and nothing that names the outputs the mint is holding.
  s.check(
    "and the swap is on disk, waiting to be replayed",
    bob.pendingSwapPreviews() === 1,
    `previews=${bob.pendingSwapPreviews()}`,
  );

  // The OS reclaims the process and bob opens the app again later. Everything
  // in memory is gone; only what was written survives.
  bob.relaunch();
  await bob.walletReady();
  mint.setConditions({ swapResponseLost: false });

  // Bob pulls to refresh before anything has reconciled, which is one tap away
  // on the Wallet screen. The mint will call these proofs spent, because they
  // are, and a refresh that acted on that would empty the balance seconds
  // before the replay refilled it.
  await bob.refreshWallet();
  s.check(
    "a refresh before the replay does not take the money away and give it back",
    bob.balance() === handedOver && bob.pendingSwapPreviews() === 1,
    `balance=${bob.balance()} previews=${bob.pendingSwapPreviews()}`,
  );

  // Counted across the reconcile alone: the library's own retries during the
  // outage were cache hits too.
  const hitsBefore = mint.cacheHits;
  const swapsBefore = mint.swapCount;
  await bob.reconcile();

  s.check(
    "the replay was answered from the mint's cache, not processed again",
    mint.cacheHits - hitsBefore === 1 && mint.swapCount === swapsBefore,
    `cacheHits=${mint.cacheHits - hitsBefore} swaps=${mint.swapCount - swapsBefore} during the reconcile`,
  );
  s.check(
    "the money came back, and as proofs the mint has confirmed",
    bob.balance() === handedOver && bob.unverifiedBalance() === 0,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()} expected=${handedOver}`,
  );
  s.check(
    "nothing is left claiming to be in flight",
    bob.pendingSwapPreviews() === 0,
    `previews=${bob.pendingSwapPreviews()}`,
  );
  // The proofs bob now holds have to be the swap's OUTPUTS, not the burned
  // inputs he stored while the answer was in doubt. A balance made of spent
  // proofs looks identical until he tries to spend it, so ask the mint: the
  // NUT-07 pass inside a refresh drops anything it says is gone.
  await bob.refreshWallet();
  s.check(
    "and it is genuinely spendable, not a balance of proofs the mint burned",
    bob.balance() === handedOver,
    `balance after a state check=${bob.balance()}`,
  );
  s.check(
    "no sat was created or destroyed by any of it",
    alice.totalHeld() + bob.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} issued=${mint.totalIssued}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W20 a mint that charges input fees is paid what it asks, and no more", async () => {
  // The other scenarios run against a fee-free mint. Nutshell's default is 100
  // parts per thousand per input, which under NUT-02's round-the-total-up rule
  // is a whole sat on any spend of ten proofs or fewer.
  //
  // Two claims are on the line, and both are things the wallet says out loud.
  // The Send sheet promises "they receive N" while showing a larger figure
  // leaving the balance, which is only true if the sender covers the fee the
  // RECIPIENT will pay on their swap. And a melt has to be funded for the
  // invoice, the routing reserve and the input fee together, or the mint
  // refuses it a sat short after the user has already confirmed.
  const s = (scenario = new Scenario({
    id: "W20",
    title: "NUT-02 input fees priced into a send and funded on a melt",
    seed: 120,
  }));
  const mint = new MintFabric(s.world);
  // Before anybody adds the mint: the fee rides on the keyset, and the wallet
  // caches that to price sends with no signal.
  mint.setConditions({ inputFeePpk: 100, meltFeeReserve: 8, meltActualFee: 1 });
  mint.install();
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  await alice.depositSats(511);
  s.check(
    "a deposit costs nothing, because it spends no inputs",
    alice.balance() === 511 && mint.feesCollected === 0,
    `balance=${alice.balance()} fees=${mint.feesCollected}`,
  );

  const quote = await alice.sendQuote(100);
  s.check(
    "the quote says the mint will take its fee, one sat at 100 ppk",
    quote?.fee === 1,
    `fee=${String(quote?.fee)}`,
  );
  s.check(
    "and that what leaves the balance is the amount plus that fee",
    quote?.spend === (quote?.amount ?? 0) + (quote?.fee ?? 0),
    `spend=${String(quote?.spend)} amount=${String(quote?.amount)} fee=${String(quote?.fee)}`,
  );
  s.check(
    "priced offline, from the keyset the wallet cached when the mint was added",
    quote?.exact === true,
    `exact=${String(quote?.exact)}`,
  );

  const token = await alice.prepareSend(100);
  s.check("a token was built", token !== null);
  if (token === null) {
    s.assert(false);
    return;
  }
  const handedOver = alice.reservedBalance();
  const received = await bob.receiveToken(token);
  alice.confirmLastSend();

  s.check("bob redeemed it at the mint", received);
  // The claim the Send sheet makes. Bob asked for nothing and reads 100.
  s.check(
    "so 'send 100' really did mean 'they get 100'",
    bob.balance() === 100,
    `bob=${bob.balance()} alice handed over ${handedOver}`,
  );
  s.check(
    "the mint kept the fee bob's swap owed it",
    mint.feesCollected === handedOver - 100,
    `fees=${mint.feesCollected} handed over ${handedOver}`,
  );
  // Conservation, with the term that only exists once a mint charges. Nothing
  // was created or destroyed; the difference is not lost, it is the mint's.
  s.check(
    "and every sat is accounted for",
    alice.totalHeld() + bob.totalHeld() + mint.feesCollected === 511,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} fees=${mint.feesCollected}`,
  );

  // The melt side. Getting this wrong is worse than a mispriced send, because
  // the refusal lands after the user has confirmed the payment.
  const feesBefore = mint.feesCollected;
  const heldBefore = alice.totalHeld();
  const withdrawn = await alice.withdraw(simInvoice(64));
  s.check(
    "a withdrawal funded for the fee as well as the invoice goes through",
    withdrawn?.paid === 64,
    `paid=${String(withdrawn?.paid)}`,
  );
  // Two sat: this melt spends between eleven and twenty inputs, which NUT-02
  // rounds up to two at 100 ppk.
  s.check(
    "the mint charged for the melt's own inputs too",
    mint.feesCollected - feesBefore === 2,
    `fees=${mint.feesCollected} was ${feesBefore}`,
  );
  // 64 left over Lightning, 1 went to the route, and the rest of what the mint
  // took is fees. Anything else on either side is a sat invented or destroyed.
  s.check(
    "and the books still close across the mint, both phones and Lightning",
    alice.totalHeld() ===
      heldBefore - 64 - 1 - (mint.feesCollected - feesBefore),
    `held=${alice.totalHeld()} was ${heldBefore} fees charged=${mint.feesCollected - feesBefore}`,
  );
  s.check(
    "with nothing left reserved against a finished withdrawal",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W19 a withdrawal does not lock the whole balance while Lightning routes", async () => {
  // Cashu denominations are powers of two, so a balance straight out of a
  // deposit is coarse: 512 sats is one coin. Paying 100 of it means handing the
  // mint the whole 512 and waiting for 404 to come back as change, and a melt
  // can sit in routing for minutes.
  //
  // Nothing is lost (`prepareMelt` sizes the NUT-08 blanks from the real
  // overage), but a user who walks out of range with four fifths of their
  // money locked behind a payment cannot hand anybody ecash. So the selection
  // is broken up first and only what the payment needs is tied up.
  const s = (scenario = new Scenario({
    id: "W19",
    title: "an oversized melt selection is swapped down before it is reserved",
    seed: 119,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  // The melt is left hanging on purpose. A payment that settles immediately
  // never shows what was tied up, and the whole point is what the user can do
  // while it is still in flight.
  mint.setConditions({
    meltFeeReserve: 8,
    meltActualFee: 1,
    meltVanishes: true,
  });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(512);
  s.check(
    "alice's balance is one coarse coin",
    alice.balance() === 512,
    `balance=${alice.balance()}`,
  );

  const result = await alice.withdraw(simInvoice(100));
  s.check("the withdrawal is still in flight", result === null);

  // 108 is the invoice plus the quoted routing reserve. Without the swap down
  // this reads 512: the entire balance, held against a 100 sat payment.
  s.check(
    "only what the payment needs is reserved",
    alice.reservedBalance() === 108,
    `reserved=${alice.reservedBalance()} (invoice 100 + reserve 8)`,
  );
  s.check(
    "and the rest is still spendable",
    alice.balance() === 404,
    `spendable=${alice.balance()}`,
  );
  s.check(
    "with nothing created or destroyed by breaking the coin up",
    alice.totalHeld() === 512,
    `held=${alice.totalHeld()}`,
  );

  // The part that matters: the remainder is usable in the dead zone, while the
  // payment is still unresolved and no mint can be reached.
  mint.setConditions({ offline: true });
  const token = await alice.prepareSend(16);
  s.check(
    "so ecash can still be handed over with no signal",
    token !== null,
    token === null ? "prepareSend refused" : "token built",
  );
  alice.reclaimLastSend();
  mint.setConditions({ offline: false });

  // And the payment itself still settles.
  await alice.reconcile();
  s.check(
    "the withdrawal settles once the mint can be asked",
    alice.reservedBalance() === 0,
    `reserved=${alice.reservedBalance()}`,
  );
  s.check(
    "costing the invoice plus the fee the route really charged",
    alice.totalHeld() === 512 - 101,
    `held=${alice.totalHeld()} expected=${512 - 101}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W18 a mint with no response cache still gives the outputs back", async () => {
  // NUT-19 is the fast path, not the guarantee. Plenty of mints do not cache,
  // and against one of those an identical replay is simply a second spend: the
  // inputs are gone and the request is refused.
  //
  // The backstop is NUT-09, used in a way a seed scan cannot manage. The exact
  // blinded messages are on the transaction, so the mint can be asked whether it
  // ever signed THESE, and a signature coming back is proof the swap completed
  // along with everything needed to unblind it. It does not depend on the
  // secrets having been derived from a phrase, because the blinding factors were
  // persisted rather than re-derived.
  const s = (scenario = new Scenario({
    id: "W18",
    title: "lost swap recovered by NUT-09 from a mint that does not cache",
    seed: 118,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  mint.setConditions({ nut19: false });
  const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
  const [alice, bob] = devices;
  for (const d of devices) await d.walletReady();
  for (const d of devices) await d.addMint(mint.url);
  await alice.depositSats(500);

  const token = await alice.prepareSend(120);
  s.check("alice built a token to hand over", token !== null);
  if (token === null) {
    s.assert(false);
    return;
  }
  const handedOver = alice.reservedBalance();
  alice.confirmLastSend();

  mint.setConditions({ swapResponseLost: true });
  await bob.receiveTokenResult(token);
  s.check(
    "the swap is on disk after the answer went missing",
    bob.pendingSwapPreviews() === 1,
    `previews=${bob.pendingSwapPreviews()}`,
  );

  bob.relaunch();
  await bob.walletReady();
  mint.setConditions({ swapResponseLost: false });

  await bob.reconcile();

  s.check(
    "the mint never served a cached response, so the replay was refused",
    mint.cacheHits === 0,
    `cacheHits=${mint.cacheHits}`,
  );
  s.check(
    "and the outputs came back from NUT-09 instead",
    bob.balance() === handedOver && bob.unverifiedBalance() === 0,
    `balance=${bob.balance()} unverified=${bob.unverifiedBalance()} expected=${handedOver}`,
  );
  s.check(
    "nothing is left claiming to be in flight",
    bob.pendingSwapPreviews() === 0,
    `previews=${bob.pendingSwapPreviews()}`,
  );
  await bob.refreshWallet();
  s.check(
    "and what he holds is spendable, not the proofs the mint burned",
    bob.balance() === handedOver,
    `balance after a state check=${bob.balance()}`,
  );
  s.check(
    "no sat was created or destroyed by any of it",
    alice.totalHeld() + bob.totalHeld() === 500,
    `alice=${alice.totalHeld()} bob=${bob.totalHeld()} issued=${mint.totalIssued}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W22 a deposit whose answer never arrives is rebuilt, not written off", async () => {
  // The mint signs the outputs and marks the quote ISSUED, then the connection
  // drops. The quote can be asked what happened, but it only says ISSUED; the
  // coins exist nowhere until the outputs the wallet stored before the request
  // are replayed (NUT-19) or asked about (NUT-09). Both mints are tried.
  for (const nut19 of [true, false]) {
    const s = (scenario = new Scenario({
      id: "W22",
      title: `mint response lost, NUT-19 ${nut19 ? "on" : "off"}`,
      seed: nut19 ? 122 : 123,
    }));
    const mint = new MintFabric(s.world);
    mint.install();
    mint.setConditions({ nut19 });
    const { devices } = room(s, [android("alice", 11)]);
    const [alice] = devices;
    await alice.walletReady();
    await alice.addMint(mint.url);

    mint.setConditions({ mintResponseLost: true });
    const claimed = await alice.depositSats(500);
    s.check("the claim could not report success", !claimed);
    s.check(
      "nothing is credited on a lost answer",
      alice.balance() === 0,
      `balance=${alice.balance()}`,
    );

    // The wire comes back. On any launch the wallet asks the mint, sees
    // ISSUED, and rebuilds the coins from the outputs it kept.
    mint.setConditions({ mintResponseLost: false });
    await alice.reconcile();
    s.check(
      "reconcile rebuilt the deposit from the stored outputs",
      alice.balance() === 500,
      `balance=${alice.balance()}`,
    );
    await alice.reconcile();
    s.check(
      "and a second pass does not credit it twice",
      alice.balance() === 500,
      `balance=${alice.balance()}`,
    );
    s.expectNone("process health", noCrashes(devices));
    s.assert(true);
    s.close();
    scenario = null;
  }
});

test("W30 a mint answering recovery with a 5xx, a 429 or a proxy page loses nothing", async () => {
  // The outage that lost a swap's answer is the same one the replay meets on
  // the next pass. None of these answers is the mint's own: it may hold
  // outputs only the stored preview can rebuild, so the preview stays and the
  // coins stay counted until a real answer comes.
  for (const failure of [
    "server-error",
    "rate-limited",
    "proxy-page",
  ] as const) {
    const s = (scenario = new Scenario({
      id: "W30",
      title: `lost swap replayed against a ${failure}`,
      seed: 130,
    }));
    const mint = new MintFabric(s.world);
    mint.install();
    const { devices } = room(s, [android("alice", 11), android("bob", 22)]);
    const [alice, bob] = devices;
    for (const d of devices) await d.walletReady();
    for (const d of devices) await d.addMint(mint.url);
    await alice.depositSats(500);
    const token = await alice.prepareSend(120);
    s.check("alice built a token to hand over", token !== null);
    if (token === null) {
      s.assert(false);
      return;
    }
    const handedOver = alice.reservedBalance();
    alice.confirmLastSend();

    mint.setConditions({ swapResponseLost: true });
    await bob.receiveTokenResult(token);
    mint.setConditions({
      swapResponseLost: false,
      httpFailures: {
        "/v1/swap": { failure, when: "before" },
        "/v1/restore": { failure, when: "before" },
      },
    });

    await bob.reconcile();
    s.check(
      "the replay is still waiting on the mint",
      bob.pendingSwapPreviews() === 1,
      `previews=${bob.pendingSwapPreviews()}`,
    );
    await bob.refreshWallet();
    s.check(
      "and the balance did not fall",
      bob.balance() === handedOver,
      `balance=${bob.balance()} expected=${handedOver}`,
    );

    mint.setConditions({ httpFailures: {} });
    await bob.reconcile();
    s.check(
      "once the mint answers, the outputs come back as confirmed money",
      bob.balance() === handedOver &&
        bob.unverifiedBalance() === 0 &&
        bob.pendingSwapPreviews() === 0,
      `balance=${bob.balance()} unverified=${bob.unverifiedBalance()} previews=${bob.pendingSwapPreviews()}`,
    );
    s.check(
      "no sat was created or destroyed",
      alice.totalHeld() + bob.totalHeld() === 500,
      `alice=${alice.totalHeld()} bob=${bob.totalHeld()}`,
    );
    s.expectNone("process health", noCrashes(devices));
    s.assert(true);
    s.close();
    scenario = null;
  }
});

test("W31 a paid withdrawal answered with a proxy's 504 page is not handed back", async () => {
  const s = (scenario = new Scenario({
    id: "W31",
    title: "melt paid, then a gateway timeout in place of the answer",
    seed: 131,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  mint.setConditions({ meltFeeReserve: 16, meltActualFee: 3 });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);
  const before = alice.totalHeld();

  // nginx in front of the mint gives up while the mint is still paying.
  mint.setConditions({
    httpFailures: {
      "/v1/melt/bolt11": { failure: "proxy-page", when: "after" },
    },
  });
  const result = await alice.withdraw(simInvoice(100));
  s.check("the withdrawal could not report success", result === null);
  s.check(
    "the coins the mint burned are not shown as spendable",
    alice.reservedBalance() > 0 && alice.totalHeld() === before,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()} before=${before}`,
  );

  mint.setConditions({ httpFailures: {} });
  await alice.reconcile();
  s.check(
    "the quote settles it: paid, with the unused reserve back as change",
    alice.reservedBalance() === 0 && alice.totalHeld() === before - 103,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()} expected=${before - 103}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W32 a melt's swap-down replayed after a lost answer stays the user's", async () => {
  // Breaking a coin up before a melt is a swap to ourselves. Replayed, both
  // halves are ours, unlike a nutzap's lock, whose send half is someone
  // else's.
  const s = (scenario = new Scenario({
    id: "W32",
    title: "swap-down replay credits both halves",
    seed: 132,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  mint.setConditions({ meltFeeReserve: 4, meltActualFee: 1 });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(64);

  mint.setConditions({ swapResponseLost: true });
  const result = await alice.withdraw(simInvoice(32));
  s.check("the payment did not go ahead", result === null);
  mint.setConditions({ swapResponseLost: false });

  await alice.reconcile();
  s.check(
    "every sat of the swap is spendable again, none held as a token",
    alice.balance() === 64 && alice.pendingSwapPreviews() === 0,
    `balance=${alice.balance()} previews=${alice.pendingSwapPreviews()}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W33 a mint added after a restore picks up where the phrase left off", async () => {
  // The restore named one mint, so the phrase's counters at the other start
  // from zero, behind outputs the mint has signed. A mint refuses a blinded
  // message twice (11003), so the next deposit there would fail for good.
  const s = (scenario = new Scenario({
    id: "W33",
    title: "NUT-13 counters caught up on a mint added after a restore",
    seed: 133,
  }));
  const first = new MintFabric(s.world, "https://first.test");
  const second = new MintFabric(s.world, "https://second.test");
  // Its own keyset: two fabrics otherwise share one, and so its counters.
  second.rotateKeyset();
  first.install();
  second.install();
  const { devices } = room(s, [{ ...android("alice", 11), wipeable: true }]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(first.url);
  await alice.addMint(second.url);
  const phrase = await alice.enableBackup();
  await alice.depositSats(64, first.url);
  await alice.depositSats(32, second.url);

  await alice.panicWipe();
  alice.launch();
  await alice.walletReady();
  await alice.addMint(first.url);
  const restored = await alice.restoreFrom(phrase ?? "", [first.url]);
  s.check(
    "the named mint's coins came back",
    restored?.recovered === 64,
    `recovered=${String(restored?.recovered)}`,
  );

  await alice.addMint(second.url);
  const deposited = await alice.depositSats(16, second.url);
  s.check(
    "a deposit at the mint added later is not refused",
    deposited && alice.balanceAt(second.url) === 16,
    `deposited=${String(deposited)} balance=${alice.balanceAt(second.url)}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W34 a withdrawal the mint is still paying is held, not refused", async () => {
  // A slow route outlasts the gateway in front of the mint, and cashu-ts's
  // NUT-19 retry meets "quote is pending" (20005). A refusal in form only: the
  // payment may still land, and the coins with it.
  const s = (scenario = new Scenario({
    id: "W34",
    title: "melt still routing: gateway timeout, then 'quote is pending'",
    seed: 134,
  }));
  const mint = new MintFabric(s.world);
  mint.install();
  mint.setConditions({ meltFeeReserve: 16, meltActualFee: 3 });
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mint.url);
  await alice.depositSats(500);
  const before = alice.totalHeld();

  mint.setConditions({ meltRoutesSlowly: "gateway" });
  const result = await alice.withdraw(simInvoice(100));
  s.check("the withdrawal could not report success", result === null);
  s.check(
    "the coins the mint holds are not shown as spendable",
    alice.reservedBalance() > 0 && alice.totalHeld() === before,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()} before=${before}`,
  );

  mint.setConditions({ meltRoutesSlowly: null });
  await alice.reconcile();
  s.check(
    "and stay held while the quote reads PENDING",
    alice.reservedBalance() > 0 && alice.totalHeld() === before,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()}`,
  );

  mint.settlePendingMelts("paid");
  await alice.reconcile();
  s.check(
    "the quote settles it: paid, with the unused reserve back as change",
    alice.reservedBalance() === 0 && alice.totalHeld() === before - 103,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()} expected=${before - 103}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});

test("W35 a move whose payment failed leaves no deposit waiting", async () => {
  const s = (scenario = new Scenario({
    id: "W35",
    title: "consolidate: the melt is refused, the deposit row closes",
    seed: 135,
  }));
  const mintA = new MintFabric(s.world, "https://mint-a.test");
  const mintB = new MintFabric(s.world, "https://mint-b.test");
  mintA.install();
  mintB.install();
  const { devices } = room(s, [android("alice", 11)]);
  const [alice] = devices;
  await alice.walletReady();
  await alice.addMint(mintA.url);
  await alice.addMint(mintB.url);
  await alice.depositSats(256, mintA.url);
  const before = alice.totalHeld();

  mintA.setConditions({ meltFails: true });
  const moved = await alice.consolidate(mintA.url, mintB.url);

  s.check("the move could not report success", moved === null);
  // Nothing will pay that invoice, so a pending row would wait out its expiry.
  s.check(
    "no deposit is left waiting for money",
    alice.pendingTxCount("mint") === 0,
    `pending=${alice.pendingTxCount("mint")}`,
  );
  s.check(
    "and the source coins are back",
    alice.reservedBalance() === 0 && alice.totalHeld() === before,
    `reserved=${alice.reservedBalance()} held=${alice.totalHeld()} before=${before}`,
  );
  s.expectNone("process health", noCrashes(devices));
  s.assert(true);
});
