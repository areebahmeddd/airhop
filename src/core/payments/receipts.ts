// Unverified coins by the receipt that brought them in (an offline receive or
// a reclaimed send). A refresh swaps each receipt on its own, so a mint
// refusing one token's coins cannot block the others.

import type { StoredProof } from "./stored-proof";

// Coins with no receipt form one group.
export function groupByReceipt(
  coins: StoredProof[],
): Map<string, StoredProof[]> {
  const groups = new Map<string, StoredProof[]>();
  for (const coin of coins) {
    const receipt = coin.receiptTxId ?? "";
    groups.set(receipt, [...(groups.get(receipt) ?? []), coin]);
  }
  return groups;
}

export function oldestOf(coins: StoredProof[]): number {
  return Math.min(...coins.map((p) => p.receivedAtMs ?? 0));
}

export function receiptsOf(coins: StoredProof[]): Set<string> {
  return new Set(
    coins.flatMap((p) => (p.receiptTxId !== undefined ? [p.receiptTxId] : [])),
  );
}
