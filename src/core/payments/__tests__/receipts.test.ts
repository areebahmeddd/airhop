// Unverified coins grouped by the receipt that brought them in.

import { groupByReceipt, oldestOf, receiptsOf } from "../receipts";
import type { StoredProof } from "../stored-proof";

function coin(
  secret: string,
  receiptTxId?: string,
  receivedAtMs?: number,
): StoredProof {
  return {
    id: "00ab",
    amount: 1,
    secret,
    C: "02c1",
    receiptTxId,
    receivedAtMs,
  };
}

test("coins with no receipt share one group", () => {
  const groups = groupByReceipt([
    coin("a", "tx1"),
    coin("b"),
    coin("c", "tx1"),
  ]);
  expect([...groups.keys()]).toEqual(["tx1", ""]);
  expect(groups.get("tx1")?.map((p) => p.secret)).toEqual(["a", "c"]);
  expect(groups.get("")?.map((p) => p.secret)).toEqual(["b"]);
});

test("the oldest coin dates a group, and an undated coin counts as oldest", () => {
  expect(oldestOf([coin("a", "tx1", 30), coin("b", "tx1", 20)])).toBe(20);
  expect(oldestOf([coin("a", "tx1", 30), coin("b", "tx1")])).toBe(0);
});

test("lists each receipt once and skips coins without one", () => {
  expect(receiptsOf([coin("a", "tx1"), coin("b"), coin("c", "tx1")])).toEqual(
    new Set(["tx1"]),
  );
});
