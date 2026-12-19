// The money between "send" and "they got it".
//
// A send moves proofs into a reservation and serializes them into a token, all
// offline. It resolves by `confirmSend` (drop the reservation), `reclaimSend`
// (put it back) or neither (pending, its token kept to share again). Coins are
// always in exactly one place. The cases follow real taps, including two sends
// at once, reclaim tapped twice and reclaim after delivery confirmed.
//
// No mint is involved: the offline path is the subject.

import { getDecodedToken, getEncodedToken, type Token } from "@cashu/cashu-ts";
import { toProofLike } from "@core/payments/cashu";
import type { StoredProof } from "@core/payments/stored-proof";
import {
  accountKey,
  bootstrapWalletStorage,
  isWalletStorageReady,
  useWalletStore,
  whenWalletHydrated,
} from "@store/wallet-store";
import { txFailureVerbatim } from "@utils/message-text";
import {
  confirmSend,
  failSend,
  prepareSend,
  quoteSend,
  receiveToken,
  reclaimSend,
  WalletError,
} from "../wallet-service";

const MINT = "https://mint.example.com";
const KEYSET = "00ad268c4d1f5826";
const UNIT = "sat";

// A real encodable token from an arbitrary mint, for the cases that turn on
// which mint a token names.
function encodedToken(mint: string, amounts: number[]): string {
  return getEncodedToken({
    mint,
    unit: UNIT,
    proofs: proofsOf(amounts).map(toProofLike),
  } as unknown as Token);
}

// Seed with powers of two, as a mint issues, so exact amounts are
// constructible and the fee-free fallback selector can land on them.
function proofsOf(amounts: number[]): StoredProof[] {
  return amounts.map((amount, i) => ({
    id: KEYSET,
    amount,
    secret: `secret-${String(amount)}-${String(i)}`,
    C: "02" + i.toString(16).padStart(2, "0").repeat(32),
    verified: true,
  }));
}

function spendable(): number {
  const held = useWalletStore.getState().proofs[accountKey(MINT, UNIT)] ?? [];
  return held.reduce((sum, p) => sum + p.amount, 0);
}

function reservedTotal(): number {
  return Object.values(useWalletStore.getState().reserved).reduce(
    (sum, entry) => sum + entry.proofs.reduce((s, p) => s + p.amount, 0),
    0,
  );
}

function txStatus(txId: string): string | undefined {
  return useWalletStore.getState().history.find((t) => t.id === txId)?.status;
}

// The invariant every test below re-checks. Coins are conserved: whatever is
// not spendable is reserved, and nothing is in both places or neither.
function totalHeld(): number {
  return spendable() + reservedTotal();
}

beforeAll(async () => {
  await bootstrapWalletStorage();
  await whenWalletHydrated();
  expect(isWalletStorageReady()).toBe(true);
});

beforeEach(() => {
  useWalletStore.getState().clearAll();
  // Added first, as in the app: receiving refuses a mint the user never chose.
  useWalletStore.getState().addMint(MINT, { units: [UNIT] });
  useWalletStore
    .getState()
    .addProofs(MINT, UNIT, proofsOf([1, 2, 4, 8, 16, 32]));
});

describe("preparing a send", () => {
  it("moves the coins out of the balance and into a reservation", async () => {
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    // 2 + 8, exactly. The user is told 10 and 10 is what leaves.
    expect(prepared.amount).toBe(10);
    expect(prepared.spend).toBe(10);
    expect(spendable()).toBe(before - 10);
    expect(reservedTotal()).toBe(10);
    expect(totalHeld()).toBe(before);
    expect(txStatus(prepared.txId)).toBe("pending");
  });

  it("hands back a token that carries the money", async () => {
    // The token string is what the recipient actually receives, and it is kept
    // on the transaction so it can be shared again.
    const prepared = await prepareSend({ amount: 4 });
    const decoded = getDecodedToken(prepared.token, [KEYSET]);
    expect(decoded.mint).toBe(MINT);
    expect(decoded.unit).toBe(UNIT);
    expect(
      decoded.proofs.reduce((sum, p) => sum + p.amount.toNumber(), 0),
    ).toBe(4);
    const tx = useWalletStore
      .getState()
      .history.find((t) => t.id === prepared.txId);
    expect(tx?.token).toBe(prepared.token);
  });

  it("refuses to overpay silently when no exact amount can be made", async () => {
    // Only a 16 is left, so paying 10 would really spend 16. The user has to be
    // told and has to agree, otherwise a tap costs them 6 sats they never saw.
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([16]));

    await expect(prepareSend({ amount: 10 })).rejects.toMatchObject({
      code: "inexact",
    });
    // And nothing moved, so a refusal is not a silent reservation.
    expect(spendable()).toBe(16);
    expect(reservedTotal()).toBe(0);
  });

  it("spends the larger coin once the user has agreed to it", async () => {
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([16]));

    const prepared = await prepareSend({ amount: 10, allowInexact: true });
    expect(prepared.spend).toBe(16);
    expect(reservedTotal()).toBe(16);
  });

  it("refuses to spend more than the user agreed to when the coins changed meanwhile", async () => {
    // The confirm offered 12 from a 4 and an 8. While it was open a refresh
    // re-issued the coins as one 16, so the same send now takes 16.
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([16]));

    await expect(
      prepareSend({ amount: 10, allowInexact: true, maxSpend: 12 }),
    ).rejects.toMatchObject({ code: "inexact" });
    expect(spendable()).toBe(16);
    expect(reservedTotal()).toBe(0);

    // What was agreed to still goes through.
    const prepared = await prepareSend({
      amount: 10,
      allowInexact: true,
      maxSpend: 16,
    });
    expect(prepared.spend).toBe(16);
  });

  // The larger balance is not always the one that can pay: its input fees can
  // leave it short where a smaller, fee-free one is not.
  it("pays from another mint when input fees leave the larger one short", async () => {
    const feeMint = "https://fees.example.com";
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(feeMint, {
      units: [UNIT],
      feePpkByKeysetId: { [KEYSET]: 1000 },
    });
    useWalletStore
      .getState()
      .addProofs(feeMint, UNIT, proofsOf([64, 32, 16, 8, 4, 2, 1, 1, 1]));
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([128]));

    const quote = await quoteSend({ amount: 127 });
    expect(quote.mintUrl).toBe(MINT);
  });

  it("refuses a send larger than the balance", async () => {
    await expect(prepareSend({ amount: 10_000 })).rejects.toBeInstanceOf(
      WalletError,
    );
    expect(reservedTotal()).toBe(0);
  });

  it("refuses a zero or negative amount", async () => {
    for (const amount of [0, -5]) {
      await expect(quoteSend({ amount })).rejects.toMatchObject({
        code: "insufficient",
      });
    }
  });

  // A coin the mint never confirmed hands its double-spend risk to whoever
  // takes it, so it goes only when the confirmed ones cannot make the amount,
  // and the quote says so.
  it("pays with confirmed coins before ecash the mint never saw", async () => {
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    const [confirmed] = proofsOf([8]);
    const unconfirmed = {
      ...confirmed,
      secret: "unconfirmed",
      verified: false,
    };
    useWalletStore.getState().addProofs(MINT, UNIT, [unconfirmed, confirmed]);

    const one = await quoteSend({ amount: 8 });
    expect(one.proofs.map((p) => p.secret)).toEqual([confirmed.secret]);
    expect(one.unverified).toBe(false);

    const both = await quoteSend({ amount: 16 });
    expect(both.unverified).toBe(true);
  });
});

describe("resolving a send", () => {
  it("keeps the money gone once the recipient has it", async () => {
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    confirmSend(prepared.txId);

    expect(spendable()).toBe(before - 10);
    expect(reservedTotal()).toBe(0);
    expect(txStatus(prepared.txId)).toBe("completed");
  });

  it("gives the money back when the transfer never landed", async () => {
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    expect(reclaimSend(prepared.txId)).toBe(true);

    expect(spendable()).toBe(before);
    expect(reservedTotal()).toBe(0);
    expect(txStatus(prepared.txId)).toBe("reclaimed");
  });

  it("does not pay the user twice when reclaim is tapped again", async () => {
    // Crediting twice would invent coins the mint refuses later.
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    expect(reclaimSend(prepared.txId)).toBe(true);
    expect(reclaimSend(prepared.txId)).toBe(false);

    expect(spendable()).toBe(before);
    expect(totalHeld()).toBe(before);
  });

  it("refuses to reclaim money the recipient already has", async () => {
    // Delivery confirms, then the user taps reclaim on a stale screen. The
    // coins are genuinely spent, so putting them back would show a balance
    // that does not exist.
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    confirmSend(prepared.txId);
    expect(reclaimSend(prepared.txId)).toBe(false);

    expect(spendable()).toBe(before - 10);
    expect(txStatus(prepared.txId)).toBe("completed");
  });

  it("keeps the coins reclaimable after a delivery failure", async () => {
    // `failSend` records why without resolving anything, because a failed
    // delivery is not proof the recipient has nothing. The reservation stays so
    // the token can still be re-shared or pulled back deliberately.
    const prepared = await prepareSend({ amount: 10 });

    failSend(prepared.txId, txFailureVerbatim("relay timeout"));

    expect(reservedTotal()).toBe(10);
    expect(reclaimSend(prepared.txId)).toBe(true);
    expect(reservedTotal()).toBe(0);
  });
});

describe("two sends at once", () => {
  it("never puts the same coin into two tokens", async () => {
    // Both are quoted against the same pool before either reserves, so both
    // hold the same coin. Exactly one may win; the loser retries.
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([8]));

    const results = await Promise.allSettled([
      prepareSend({ amount: 8 }),
      prepareSend({ amount: 8 }),
    ]);

    const won = results.filter((r) => r.status === "fulfilled");
    expect(won).toHaveLength(1);
    expect(reservedTotal()).toBe(8);
    expect(spendable()).toBe(0);
    expect(totalHeld()).toBe(8);
  });

  it("makes the loser retry even when the balance covers both", async () => {
    // Two coins, but both sends quoted the same one. Serializing them costs a
    // retry, which is the deliberate trade.
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([8, 8]));

    const first = await Promise.allSettled([
      prepareSend({ amount: 8 }),
      prepareSend({ amount: 8 }),
    ]);
    expect(first.filter((r) => r.status === "fulfilled")).toHaveLength(1);

    // The retry is what the user's second tap becomes, and it must succeed
    // against the coin the winner did not take.
    const retry = await prepareSend({ amount: 8 });
    expect(retry.spend).toBe(8);
    expect(reservedTotal()).toBe(16);
    expect(spendable()).toBe(0);
    expect(totalHeld()).toBe(16);
  });

  it("conserves the balance when one of two racing sends is reclaimed", async () => {
    useWalletStore.getState().clearAll();
    useWalletStore.getState().addMint(MINT, { units: [UNIT] });
    useWalletStore.getState().addProofs(MINT, UNIT, proofsOf([8, 8]));

    const results = await Promise.allSettled([
      prepareSend({ amount: 8 }),
      prepareSend({ amount: 8 }),
    ]);
    const winner = results.find((r) => r.status === "fulfilled");
    if (winner?.status !== "fulfilled") throw new Error("expected one send");

    expect(reclaimSend(winner.value.txId)).toBe(true);

    // Back where it started: nothing reserved, nothing lost, nothing invented.
    expect(totalHeld()).toBe(16);
    expect(spendable()).toBe(16);
    expect(reservedTotal()).toBe(0);
  });
});

// Receiving is where a token can be credited twice, or credited when it was
// never anybody else's. Only the offline paths are exercised here, which is
// deliberate: they are the ones that decide whether the money is real before
// any mint is asked, and they are what runs when there is no signal.
describe("receiving a token", () => {
  it("refuses an unreadable token without touching the balance", async () => {
    const before = spendable();

    await expect(receiveToken("not a token")).rejects.toMatchObject({
      code: "invalid-token",
    });

    expect(spendable()).toBe(before);
    expect(reservedTotal()).toBe(0);
  });

  it("says which mint, rather than 'unreadable', for a mint we do not have", async () => {
    // Only this failure is actionable (add the mint), so it gets its own code.
    const before = spendable();
    const other = "https://mint.someone-else.example";
    const token = encodedToken(other, [8]);

    await expect(receiveToken(token)).rejects.toMatchObject({
      code: "no-mint",
    });

    // Refused, and nothing about our own mint's balance moved.
    expect(spendable()).toBe(before);
    expect(reservedTotal()).toBe(0);
  });

  it("points a re-scanned own send at reclaim instead of redeeming it", async () => {
    // The user scans their own failed send to "get the money back". Redeeming
    // would pay a swap fee, file it as income and leave the send pending;
    // reclaim does it for free.
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });

    const result = await receiveToken(prepared.token);

    expect(result.outcome).toBe("own-pending");
    expect(result.amount).toBe(10);
    // Nothing was credited and the reservation is intact, so reclaim still works.
    expect(spendable()).toBe(before - 10);
    expect(reservedTotal()).toBe(10);
    expect(reclaimSend(prepared.txId)).toBe(true);
    expect(spendable()).toBe(before);
  });

  it("reports a token it already holds rather than crediting it twice", async () => {
    // Scanning the same token twice, or receiving it over two rails at once.
    // A second credit would invent coins the mint has already spent.
    const before = spendable();
    const prepared = await prepareSend({ amount: 10 });
    reclaimSend(prepared.txId);
    expect(spendable()).toBe(before);

    const result = await receiveToken(prepared.token);

    expect(result.outcome).toBe("duplicate");
    expect(spendable()).toBe(before);
    expect(totalHeld()).toBe(before);
  });
});
