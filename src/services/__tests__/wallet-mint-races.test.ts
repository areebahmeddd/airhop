// Two operations wanting the same coins, or a mint answer that goes missing
// while the wallet carries on.
//
// Runs the real wallet service against the simulated mint (real blinding,
// double-spend refusal, NUT-19 cache and NUT-09 restore): the risk here is
// ordering between wallet and mint, which a stub would simply agree with.
//
// The invariant: a coin is spendable, or held against the one operation that
// may have spent it, or gone because the mint says so. Exactly one.

import { generateRecoveryPhrase } from "@core/payments/wallet-seed";
import { useSettingsStore } from "@store/settings-store";
import {
  accountKey,
  bootstrapWalletStorage,
  isWalletStorageReady,
  useWalletStore,
  whenWalletHydrated,
  wipeWalletStorage,
} from "@store/wallet-store";
import { txFailureVerbatim } from "@utils/message-text";
import {
  MintFabric,
  simInvoice,
} from "../../__tests__/simulation/harness/mint-fabric";
import { World } from "../../__tests__/simulation/harness/world";
import {
  addMint,
  claimLightningDeposit,
  createLightningDeposit,
  failNutzapDelivery,
  initWalletService,
  lockProofsForNutzap,
  payLightningInvoice,
  prepareSend,
  quoteLightningWithdrawal,
  receiveToken,
  reclaimSend,
  reconcile,
  refreshAccount,
  removeMint,
  resetWalletService,
  restoreFromRecoveryPhrase,
  resumeWalletService,
} from "../wallet-service";
import { spendable, strangersTokenAt } from "./wallet-test-helpers";

jest.setTimeout(60_000);

const UNIT = "sat";
const RECIPIENT_P2PK = "02" + "11".repeat(32);

let world: World;
let fabric: MintFabric;

function key(): string {
  return accountKey(fabric.url, UNIT);
}

function reservedTotal(): number {
  return Object.values(useWalletStore.getState().reserved).reduce(
    (sum, entry) => sum + entry.proofs.reduce((s, p) => s + p.amount, 0),
    0,
  );
}

function tx(id: string) {
  return useWalletStore.getState().history.find((t) => t.id === id);
}

async function waitFor(check: () => boolean, ms = 5_000): Promise<void> {
  const deadline = Date.now() + ms;
  while (!check()) {
    if (Date.now() > deadline) throw new Error("condition never held");
    await new Promise((resolve) => setTimeout(resolve, 2));
  }
}

// Coins this wallet was paid by somebody else: minted by a separate wallet at
// the same mint and handed over as a token string.
function strangersToken(sats: number): Promise<string> {
  return strangersTokenAt(fabric.url, sats);
}

async function fund(sats: number): Promise<void> {
  const deposit = await createLightningDeposit({
    amount: sats,
    mintUrl: fabric.url,
  });
  await claimLightningDeposit(fabric.url, UNIT, deposit.quoteId);
}

beforeAll(async () => {
  await bootstrapWalletStorage();
  await whenWalletHydrated();
  expect(await initWalletService()).toBe(true);
  world = new World({ seed: 7, name: "wallet-mint-races" });
  fabric = new MintFabric(world, "https://races.test");
  fabric.install();
});

afterAll(() => {
  world.close();
});

beforeEach(async () => {
  fabric.setConditions({
    latencyMs: 0,
    offline: false,
    swapResponseLost: false,
    inputFeePpk: 0,
  });
  // The NUT-13 cursor survives, as it does in the app: the seed is still
  // loaded, so starting it over would re-derive secrets the mint has already
  // seen spent in an earlier case.
  const counters = useWalletStore.getState().counters;
  useWalletStore.getState().clearAll();
  useWalletStore.setState({ counters });
  await addMint(fabric.url);
});

describe("replaying a lost swap", () => {
  it("does not replay a receive whose coins were passed on in the meantime", async () => {
    // Taken in with no signal: the swap was staged, never reached the mint, and
    // the token was kept offline so it could still be spent. Then it was.
    const token = await strangersToken(8);
    fabric.setConditions({ offline: true });
    const received = await receiveToken(token);
    expect(received.outcome).toBe("stored");
    const receipt = useWalletStore
      .getState()
      .history.find((t) => t.kind === "receive");
    expect(receipt?.swapPreview).toBeDefined();

    const forwarded = await prepareSend({ amount: 8 });
    const secrets = useWalletStore
      .getState()
      .reserved[forwarded.txId]!.proofs.map((p) => p.secret);

    // Back online. A replay now would be a brand new swap to the mint, and it
    // would spend the coins sitting in the token somebody else is holding.
    fabric.setConditions({ offline: false });
    await reconcile();

    for (const secret of secrets) expect(fabric.isSpent(secret)).toBe(false);
    // The receive stands as the offline receive it was; the send is untouched.
    expect(tx(receipt!.id)?.swapPreview).toBeUndefined();
    expect(tx(receipt!.id)?.status).toBe("pending");
    expect(tx(forwarded.txId)?.status).toBe("pending");
    expect(reservedTotal()).toBe(8);
  });

  it("settles a swap that did happen, and closes the send it killed", async () => {
    // Here the mint DID swap, and only its answer was lost, so the coins the
    // user then forwarded were already spent. The value came back to us, and
    // the send is not "delivered": its token can never be claimed.
    const token = await strangersToken(8);
    fabric.setConditions({ swapResponseLost: true });
    const received = await receiveToken(token);
    expect(received.outcome).toBe("stored");
    const forwarded = await prepareSend({ amount: 8 });

    fabric.setConditions({ swapResponseLost: false });
    await reconcile();

    expect(tx(forwarded.txId)?.status).toBe("failed");
    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(8);
    const receipt = useWalletStore
      .getState()
      .history.find((t) => t.kind === "receive");
    expect(receipt?.status).toBe("completed");
  });

  it("swaps the killed send's other coins, which its token still holds", async () => {
    await fund(16);
    const token = await strangersToken(8);
    fabric.setConditions({ swapResponseLost: true });
    expect((await receiveToken(token)).outcome).toBe("stored");
    const forwarded = await prepareSend({ amount: 24 });
    const others = useWalletStore
      .getState()
      .reserved[forwarded.txId]!.proofs.filter((p) => p.verified === true)
      .map((p) => p.secret);
    expect(others.length).toBeGreaterThan(0);

    fabric.setConditions({ swapResponseLost: false });
    await reconcile();

    // Whoever holds the token could still redeem these, so they were swapped
    // for fresh ones rather than put back as confirmed.
    expect(tx(forwarded.txId)?.status).toBe("failed");
    for (const secret of others) expect(fabric.isSpent(secret)).toBe(true);
    expect(spendable(fabric.url)).toBe(24);
  });

  it("closes the receipt the killed send's other coins came in under", async () => {
    // One token staged and unanswered, one stored with the internet off: both
    // offline receipts, both handed on in one send.
    fabric.setConditions({ swapResponseLost: true });
    expect((await receiveToken(await strangersToken(8))).outcome).toBe(
      "stored",
    );
    fabric.setConditions({ swapResponseLost: false });
    useSettingsStore.setState({ internetEnabled: false });
    try {
      expect((await receiveToken(await strangersToken(16))).outcome).toBe(
        "stored",
      );
    } finally {
      useSettingsStore.setState({ internetEnabled: true });
    }
    const stored = useWalletStore
      .getState()
      .history.find((t) => t.kind === "receive" && t.amount === 16);
    await prepareSend({ amount: 24 });

    await reconcile();

    // Its coins went back under the send, so it holds none and is not left
    // reading unconfirmed for good.
    expect(tx(stored!.id)?.status).toBe("completed");
  });
});

describe("swaps hold their inputs", () => {
  it("keeps a refresh's coins out of reach of a send while the mint answers", async () => {
    const token = await strangersToken(8);
    // Internet off: stored with no swap staged, so only a refresh swaps it.
    useSettingsStore.setState({ internetEnabled: false });
    let stored;
    try {
      stored = await receiveToken(token);
    } finally {
      useSettingsStore.setState({ internetEnabled: true });
    }
    expect(stored.outcome).toBe("stored");

    fabric.setConditions({ latencyMs: 40 });
    const refresh = refreshAccount(fabric.url, UNIT);
    await waitFor(() => reservedTotal() > 0);

    // The refresh is swapping these right now. A token built from them would
    // be dead the moment the swap lands.
    await expect(prepareSend({ amount: 8 })).rejects.toMatchObject({
      code: "insufficient",
    });

    const result = await refresh;
    expect(result.swapped).toBe(8);
    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(8);
  });

  it("holds a lock's inputs while its answer is missing, then settles them", async () => {
    await fund(16);
    fabric.setConditions({ swapResponseLost: true });

    await expect(
      lockProofsForNutzap({
        amount: 8,
        mintUrl: fabric.url,
        unit: UNIT,
        recipientPubkey: RECIPIENT_P2PK,
      }),
    ).rejects.toMatchObject({ inDoubt: true });

    // Whatever the lock spent is held, not spendable, so nothing else can pick
    // it while the mint's answer is outstanding.
    expect(reservedTotal()).toBeGreaterThan(0);
    expect(spendable(fabric.url) + reservedTotal()).toBe(16);

    fabric.setConditions({ swapResponseLost: false });
    await reconcile();

    // The lock happened: the locked token is on the transaction to hand over,
    // the change is back, and nothing is held any more.
    const lock = useWalletStore
      .getState()
      .history.find((t) => t.kind === "nutzap-out");
    expect(lock?.token).toBeDefined();
    expect(lock?.swapPreview).toBeUndefined();
    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(8);
  });

  it("gives a refused lock's coins straight back", async () => {
    await fund(16);
    // The mint raised its fee after the wallet cached the old one, so it
    // refuses the swap outright as underpaid. A refusal is an answer: nothing
    // was spent, and nothing needs holding.
    fabric.setConditions({ inputFeePpk: 1000 });

    await expect(
      lockProofsForNutzap({
        amount: 8,
        mintUrl: fabric.url,
        unit: UNIT,
        recipientPubkey: RECIPIENT_P2PK,
      }),
    ).rejects.toMatchObject({ code: "mint-error", inDoubt: false });

    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(16);
    const lock = useWalletStore
      .getState()
      .history.find((t) => t.kind === "nutzap-out");
    expect(lock?.status).toBe("failed");
    expect(lock?.swapPreview).toBeUndefined();
  });

  it("keeps holding the coins when the answer is 'already spent'", async () => {
    // That answer may describe our own first attempt, which succeeded, so the
    // preview and the held coins stay for reconcile to settle.
    await fund(16);
    for (const proof of useWalletStore.getState().proofs[key()] ?? []) {
      fabric.markSpent(proof.secret);
    }

    await expect(
      lockProofsForNutzap({
        amount: 8,
        mintUrl: fabric.url,
        unit: UNIT,
        recipientPubkey: RECIPIENT_P2PK,
      }),
    ).rejects.toMatchObject({ inDoubt: true });

    expect(reservedTotal()).toBeGreaterThan(0);
  });
});

describe("a melt in flight", () => {
  it("is left alone by a reconcile that runs before the mint marks it pending", async () => {
    await fund(64);
    const quote = await quoteLightningWithdrawal({
      invoice: simInvoice(32),
      mintUrl: fabric.url,
    });

    // The melt request takes the long way to the mint, so a quote check sent
    // after it is answered first, while the quote still reads UNPAID. Believing
    // that would put the proofs back just before the melt spends them.
    const direct = globalThis.fetch;
    let meltArrived = false;
    globalThis.fetch = (async (input: unknown, init?: unknown) => {
      if (String(input).endsWith("/v1/melt/bolt11")) {
        await waitFor(() => meltArrived);
      }
      return direct(input as RequestInfo, init as RequestInit);
    }) as typeof globalThis.fetch;
    try {
      const paying = payLightningInvoice(quote);
      await waitFor(() =>
        useWalletStore
          .getState()
          .history.some(
            (t) => t.kind === "melt" && t.meltOutputs !== undefined,
          ),
      );
      await reconcile();
      meltArrived = true;
      await paying;
    } finally {
      globalThis.fetch = direct;
    }

    const melt = useWalletStore
      .getState()
      .history.find((t) => t.kind === "melt");
    expect(melt?.status).toBe("completed");
    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(32);
  });

  it("is not failed by a pass that began before its blanks and outlived it", async () => {
    await fund(64);
    const unpaid = await createLightningDeposit({
      amount: 8,
      mintUrl: fabric.url,
    });
    const quote = await quoteLightningWithdrawal({
      invoice: simInvoice(32),
      mintUrl: fabric.url,
    });

    // The pass starts the moment the melt row exists, before its blanks, so
    // that is the history it reads. It then waits on an unpaid deposit until
    // the melt has finished.
    const direct = globalThis.fetch;
    let meltDone = false;
    globalThis.fetch = (async (input: unknown, init?: unknown) => {
      if (String(input).includes(`/v1/mint/quote/bolt11/${unpaid.quoteId}`)) {
        await waitFor(() => meltDone);
      }
      return direct(input as RequestInfo, init as RequestInit);
    }) as typeof globalThis.fetch;
    let pass: Promise<void> | undefined;
    const stop = useWalletStore.subscribe((state) => {
      if (pass !== undefined) return;
      const melt = state.history.find((t) => t.kind === "melt");
      if (melt !== undefined && melt.meltOutputs === undefined) {
        pass = reconcile();
      }
    });
    try {
      await payLightningInvoice(quote);
      meltDone = true;
      await pass;
    } finally {
      stop();
      globalThis.fetch = direct;
    }

    expect(pass).toBeDefined();
    const melt = useWalletStore
      .getState()
      .history.find((t) => t.kind === "melt");
    expect(melt?.status).toBe("completed");
    expect(reservedTotal()).toBe(0);
  });
});

describe("a deposit reconcile claimed first", () => {
  // Paid from another wallet app: coming back runs a reconcile, which claims
  // it before the deposit sheet's next poll.
  it("still reads as credited to the sheet that was waiting on it", async () => {
    const deposit = await createLightningDeposit({
      amount: 16,
      mintUrl: fabric.url,
    });
    await reconcile();
    expect(spendable(fabric.url)).toBe(16);

    expect(await claimLightningDeposit(fabric.url, UNIT, deposit.quoteId)).toBe(
      16,
    );
    expect(spendable(fabric.url)).toBe(16);
  });
});

describe("a melt that never sent its request", () => {
  // Blanks are written before the request leaves, so a pending melt without
  // them never reached the mint.
  it("is released by reconcile", async () => {
    await fund(32);
    const store = useWalletStore.getState();
    const proofs = store.proofs[key()] ?? [];
    expect(store.reserveProofs("melt-killed", fabric.url, UNIT, proofs)).toBe(
      true,
    );
    store.addTx({
      id: "melt-killed",
      kind: "melt",
      status: "pending",
      amount: 16,
      unit: UNIT,
      mintUrl: fabric.url,
      createdAtMs: Date.now(),
      updatedAtMs: Date.now(),
      quoteId: "never-sent",
    });
    expect(spendable(fabric.url)).toBe(0);

    await reconcile();

    expect(tx("melt-killed")?.status).toBe("failed");
    expect(reservedTotal()).toBe(0);
    expect(spendable(fabric.url)).toBe(32);
  });
});

describe("redeeming a token twice", () => {
  it("reports the second as a duplicate and opens no receipt for it", async () => {
    const token = await strangersToken(8);
    expect((await receiveToken(token)).outcome).toBe("swapped");
    const swaps = fabric.swapCount;
    const rows = useWalletStore.getState().history.length;

    const again = await receiveToken(token);

    expect(again.outcome).toBe("duplicate");
    expect(fabric.swapCount).toBe(swaps);
    expect(useWalletStore.getState().history).toHaveLength(rows);
    expect(
      useWalletStore
        .getState()
        .history.some((t) => t.kind === "receive" && t.status === "pending"),
    ).toBe(false);
  });
});

describe("claiming again while the first claim is in doubt", () => {
  const receipts = () =>
    useWalletStore.getState().history.filter((t) => t.kind === "receive");

  it("swaps nothing twice, and claims once the mint says the first never ran", async () => {
    const token = await strangersToken(8);
    // Reachable but failing before the swap runs: the claim is staged, and the
    // reply says nothing about whether it swapped.
    fabric.setConditions({ serverError: true });
    try {
      await expect(receiveToken(token)).rejects.toBeDefined();
    } finally {
      fabric.setConditions({ serverError: false });
    }
    expect(receipts()).toHaveLength(1);
    const swaps = fabric.swapCount;

    // Out of reach, nothing can settle the first claim, so no second starts.
    fabric.setConditions({ offline: true });
    try {
      expect((await receiveToken(token)).outcome).toBe("claiming");
    } finally {
      fabric.setConditions({ offline: false });
    }
    expect(fabric.swapCount).toBe(swaps);
    expect(receipts()).toHaveLength(1);

    // Back in reach, the replay closes the first claim and this one swaps.
    expect((await receiveToken(token)).outcome).toBe("swapped");
    await reconcile();
    expect(receipts().map((t) => t.status)).toEqual(["completed", "failed"]);
    expect(spendable(fabric.url)).toBe(8);
  });

  it("reads as already claimed once the replay recovers the first", async () => {
    const token = await strangersToken(8);
    // The mint swaps, and a proxy in front of it loses the answer.
    const direct = globalThis.fetch;
    globalThis.fetch = (async (input: unknown, init?: unknown) => {
      const response = await direct(input as RequestInfo, init as RequestInit);
      return String(input).endsWith("/v1/swap")
        ? new Response(JSON.stringify({ detail: "bad gateway" }), {
            status: 502,
          })
        : response;
    }) as typeof globalThis.fetch;
    try {
      await expect(receiveToken(token)).rejects.toBeDefined();
    } finally {
      globalThis.fetch = direct;
    }
    const swaps = fabric.swapCount;

    expect((await receiveToken(token)).outcome).toBe("duplicate");

    expect(fabric.swapCount).toBe(swaps);
    expect(receipts().map((t) => t.status)).toEqual(["completed"]);
    expect(spendable(fabric.url)).toBe(8);
  });
});

describe("restoring a different phrase", () => {
  it("stops counting the coins held now as covered", async () => {
    await fund(16);
    const held = useWalletStore.getState().proofs[key()] ?? [];
    expect(held.every((p) => p.derived === true)).toBe(true);

    await restoreFromRecoveryPhrase({
      phrase: generateRecoveryPhrase(),
      mintUrls: [fabric.url],
    });

    // The new words cannot rebuild these, so they read as uncovered until a
    // refresh re-issues them under the new phrase.
    const after = useWalletStore.getState().proofs[key()] ?? [];
    expect(after.length).toBeGreaterThan(0);
    expect(after.every((p) => p.derived !== true)).toBe(true);

    const refreshed = await refreshAccount(fabric.url, UNIT);
    expect(refreshed.securedForBackup).toBe(16);
    expect(
      (useWalletStore.getState().proofs[key()] ?? []).every(
        (p) => p.derived === true,
      ),
    ).toBe(true);
  });
});

// A nutzap is final once locked: the coins are the recipient's whatever
// happens to delivery. The lock leaves no reservation behind, so a reclaim,
// which would credit coins they can spend, has nothing to release.
describe("a nutzap, once locked to their key", () => {
  async function locked(): Promise<string> {
    await fund(16);
    const { txId } = await lockProofsForNutzap({
      amount: 8,
      mintUrl: fabric.url,
      unit: UNIT,
      recipientPubkey: RECIPIENT_P2PK,
    });
    return txId;
  }

  it("cannot be reclaimed, because the money is already theirs", async () => {
    const txId = await locked();

    expect(reclaimSend(txId)).toBe(false);
    expect(spendable(fabric.url)).toBe(8);
    expect(reservedTotal()).toBe(0);
  });

  it("records a delivery failure without giving the money back", async () => {
    const txId = await locked();

    failNutzapDelivery(txId, txFailureVerbatim("no relay accepted the event"));

    // A failed delivery says nothing about whether the recipient can spend
    // the coins, so they stay out of reach.
    expect(reclaimSend(txId)).toBe(false);
    expect(spendable(fabric.url)).toBe(8);
    expect(reservedTotal()).toBe(0);
  });
});

// A coin the mint never confirmed may already be spent, and its refusal would
// read as in doubt, so the lock offers it only when confirmed coins fall short.
describe("a nutzap lock", () => {
  it("spends confirmed coins before ecash the mint never saw", async () => {
    // The unconfirmed 8 fits exactly, so a selection blind to it takes it
    // over the confirmed 16.
    await fund(16);
    const [confirmed] = useWalletStore.getState().proofs[key()] ?? [];
    const unconfirmed = {
      ...confirmed,
      amount: 8,
      secret: "never-seen-by-the-mint",
      verified: false,
    };
    useWalletStore.setState((state) => ({
      proofs: { ...state.proofs, [key()]: [unconfirmed, confirmed] },
    }));

    await lockProofsForNutzap({
      amount: 8,
      mintUrl: fabric.url,
      unit: UNIT,
      recipientPubkey: RECIPIENT_P2PK,
    });
    expect(
      (useWalletStore.getState().proofs[key()] ?? []).map((p) => p.secret),
    ).toContain(unconfirmed.secret);
    expect(spendable(fabric.url)).toBe(16);
  });
});

describe("removing a mint while it answers", () => {
  it("keeps it removed when the answer lands", async () => {
    await fund(64);
    fabric.setConditions({ latencyMs: 60 });
    const refreshing = refreshAccount(fabric.url, UNIT).catch(() => null);
    await new Promise((resolve) => setTimeout(resolve, 20));
    removeMint(fabric.url);
    await refreshing;
    expect(useWalletStore.getState().mints[fabric.url]).toBeUndefined();
  });

  it("credits nothing there when a receive's answer lands afterwards", async () => {
    const token = await strangersToken(8);
    fabric.setConditions({ latencyMs: 60 });
    const receiving = receiveToken(token).catch(() => null);
    await waitFor(() =>
      useWalletStore.getState().history.some((t) => t.kind === "receive"),
    );
    removeMint(fabric.url);
    await receiving;
    expect(useWalletStore.getState().proofs[key()] ?? []).toEqual([]);
    expect(useWalletStore.getState().mints[fabric.url]).toBeUndefined();
  });

  it("files nothing there when the claim then falls back to storing offline", async () => {
    const token = await strangersToken(8);
    fabric.setConditions({ latencyMs: 60 });
    const receiving = receiveToken(token).catch(() => null);
    await waitFor(() =>
      useWalletStore.getState().history.some((t) => t.kind === "receive"),
    );
    removeMint(fabric.url);
    fabric.setConditions({ offline: true });
    await receiving;
    expect(useWalletStore.getState().proofs[key()] ?? []).toEqual([]);
    expect(useWalletStore.getState().mints[fabric.url]).toBeUndefined();
  });
});

// A transfer freezes the wallet with resetWalletService and, when it fails or
// is canceled, hands the same storage back.
describe("a wallet resumed after a transfer that did not finish", () => {
  it("derives new coins from the recovery phrase again", async () => {
    resetWalletService();
    await resumeWalletService();
    await fund(8);
    const held = useWalletStore.getState().proofs[key()] ?? [];
    expect(held.length).toBeGreaterThan(0);
    expect(held.every((p) => p.derived === true)).toBe(true);
  });
});

// Last, because it tears the storage down.
describe("a panic wipe during a mint round trip", () => {
  it("does not let the operation write the old wallet back", async () => {
    const token = await strangersToken(8);
    fabric.setConditions({ latencyMs: 60 });
    const receiving = receiveToken(token);
    await waitFor(() =>
      useWalletStore.getState().history.some((t) => t.kind === "receive"),
    );

    // What the panic wipe does to the wallet, in its order.
    resetWalletService();
    useWalletStore.getState().clearAll();
    wipeWalletStorage();

    await expect(receiving).rejects.toMatchObject({ code: "locked" });
    expect(useWalletStore.getState().proofs).toEqual({});
    expect(useWalletStore.getState().history).toEqual([]);

    // The wipe drops to onboarding in the same process, and the next identity
    // unlocks the wallet again. That must read the new partition, not wait out
    // the hydration timeout: the timeout settles hydration as failed, so init
    // reporting an open wallet proves a real read settled it first.
    expect(await initWalletService()).toBe(true);
    expect(isWalletStorageReady()).toBe(true);
    expect(useWalletStore.getState().history).toEqual([]);

    await addMint(fabric.url);
    await fund(8);
    expect(spendable(fabric.url)).toBe(8);
  });
});
