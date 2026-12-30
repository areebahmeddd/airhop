// Choosing which stored coins to spend: verified coins first, and the rows
// behind whatever cashu-ts chose.

import type { Proof } from "@cashu/cashu-ts";
import type { StoredProof } from "./stored-proof";

// A selection from the verified coins alone when they can make it, else from
// all of them. `select` throws, or comes back short, when the pool cannot.
export function verifiedFirst(
  proofs: StoredProof[],
  select: (pool: StoredProof[]) => Proof[],
): Proof[] {
  const verified = proofs.filter((p) => p.verified === true);
  if (verified.length > 0 && verified.length < proofs.length) {
    try {
      const chosen = select(verified);
      if (chosen.length > 0) return chosen;
    } catch {
      // Not enough among the verified: every coin is a candidate.
    }
  }
  return select(proofs);
}

// verifiedFirst for a selection that resolves later.
export async function verifiedFirstAsync<T>(
  proofs: StoredProof[],
  select: (pool: StoredProof[]) => Promise<T>,
): Promise<T> {
  const verified = proofs.filter((p) => p.verified === true);
  if (verified.length > 0 && verified.length < proofs.length) {
    try {
      return await select(verified);
    } catch {
      // Not enough among the verified: every coin is a candidate.
    }
  }
  return select(proofs);
}

// By secret, so a reservation removes exactly the rows cashu-ts chose. Drops
// what it cannot find, so callers check the count.
export function matchStored(
  stored: StoredProof[],
  chosen: Proof[],
): StoredProof[] {
  const bySecret = new Map(stored.map((p) => [p.secret, p]));
  const out: StoredProof[] = [];
  for (const proof of chosen) {
    const hit = bySecret.get(proof.secret);
    if (hit) out.push(hit);
  }
  return out;
}
