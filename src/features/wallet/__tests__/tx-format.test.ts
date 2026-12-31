// How an Activity row signs and labels a transaction.

import type { WalletTx } from "@store/wallet-store";
import {
  isCredit,
  isNeutral,
  isVoided,
  txStatusNote,
  txTitle,
} from "../tx-format";

jest.mock("@i18n", () => ({ t: (key: string) => key }));

function tx(
  fields: Pick<WalletTx, "kind" | "status"> & Partial<WalletTx>,
): WalletTx {
  return {
    id: "tx1",
    amount: 21,
    unit: "sat",
    mintUrl: "https://mint.example",
    createdAtMs: 0,
    updatedAtMs: 0,
    ...fields,
  };
}

describe("the sign of an Activity row", () => {
  test("money in reads as a credit, money out does not", () => {
    expect(isCredit(tx({ kind: "receive", status: "completed" }))).toBe(true);
    expect(isCredit(tx({ kind: "mint", status: "completed" }))).toBe(true);
    expect(isCredit(tx({ kind: "nutzap-in", status: "completed" }))).toBe(true);
    expect(isCredit(tx({ kind: "send", status: "completed" }))).toBe(false);
    expect(isCredit(tx({ kind: "melt", status: "completed" }))).toBe(false);
  });

  test("a reclaim, an expiry or a failure moved no money", () => {
    expect(isVoided(tx({ kind: "send", status: "reclaimed" }))).toBe(true);
    expect(isVoided(tx({ kind: "mint", status: "expired" }))).toBe(true);
    expect(isVoided(tx({ kind: "send", status: "failed" }))).toBe(true);
    expect(isVoided(tx({ kind: "send", status: "pending" }))).toBe(false);
  });

  test("a failed swap that dropped spent coins is a real reduction", () => {
    const dropped = tx({ kind: "swap", status: "failed", spentRemoved: true });
    expect(isVoided(dropped)).toBe(false);
    expect(isNeutral(dropped)).toBe(false);
  });

  test("a swap that went through trades coins and moves no value", () => {
    expect(isNeutral(tx({ kind: "swap", status: "completed" }))).toBe(true);
    expect(isNeutral(tx({ kind: "swap", status: "pending" }))).toBe(true);
  });
});

describe("the words on an Activity row", () => {
  test("a send's reclaim or failure is in its title, not repeated as a note", () => {
    const reclaimed = tx({ kind: "send", status: "reclaimed" });
    expect(txTitle(reclaimed)).toBe("wallet.activity.reclaimed");
    expect(txStatusNote(reclaimed)).toBeUndefined();
    const failed = tx({ kind: "send", status: "failed" });
    expect(txTitle(failed)).toBe("wallet.activity.send_failed");
    expect(txStatusNote(failed)).toBeUndefined();
  });

  test("a completed row has no note, and anything else names its status", () => {
    expect(
      txStatusNote(tx({ kind: "receive", status: "completed" })),
    ).toBeUndefined();
    expect(txStatusNote(tx({ kind: "mint", status: "expired" }))).toBe(
      "wallet.activity.status_expired",
    );
    expect(txStatusNote(tx({ kind: "receive", status: "pending" }))).toBe(
      "wallet.activity.status_pending",
    );
  });

  test("a pending receive or nutzap is not yet money", () => {
    expect(txTitle(tx({ kind: "receive", status: "pending" }))).toBe(
      "wallet.activity.received_unconfirmed",
    );
    expect(txTitle(tx({ kind: "nutzap-in", status: "pending" }))).toBe(
      "wallet.activity.nutzap_claiming",
    );
  });

  test("a swap that dropped spent coins says so before it says failed", () => {
    expect(
      txTitle(tx({ kind: "swap", status: "failed", spentRemoved: true })),
    ).toBe("wallet.activity.spent_removed");
    expect(txTitle(tx({ kind: "swap", status: "failed" }))).toBe(
      "wallet.refresh.failed",
    );
  });
});
