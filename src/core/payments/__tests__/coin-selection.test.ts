// Which stored coins a spend takes: the verified ones when they suffice, and
// exactly the rows cashu-ts chose.

import { Amount, type Proof } from "@cashu/cashu-ts";
import {
  matchStored,
  verifiedFirst,
  verifiedFirstAsync,
} from "../coin-selection";
import type { StoredProof } from "../stored-proof";

function coin(secret: string, verified?: boolean): StoredProof {
  return { id: "00ab", amount: 8, secret, C: "02c1", verified };
}

function asProof(p: StoredProof): Proof {
  return { id: p.id, amount: Amount.from(p.amount), secret: p.secret, C: p.C };
}

const VERIFIED = coin("v", true);
const RECEIVED = coin("r");

// Takes coins in order until `count` are chosen, and throws when it cannot.
function take(count: number) {
  return (pool: StoredProof[]): Proof[] => {
    if (pool.length < count) throw new Error("insufficient");
    return pool.slice(0, count).map(asProof);
  };
}

function secrets(proofs: { secret: string }[]): string[] {
  return proofs.map((p) => p.secret);
}

describe("verifiedFirst", () => {
  test("spends verified coins alone when they cover the amount", () => {
    expect(secrets(verifiedFirst([RECEIVED, VERIFIED], take(1)))).toEqual([
      "v",
    ]);
  });

  test("falls back to every coin when the verified ones fall short", () => {
    expect(secrets(verifiedFirst([RECEIVED, VERIFIED], take(2)))).toEqual([
      "r",
      "v",
    ]);
  });

  test("an empty pick from the verified coins also falls back", () => {
    const select = (pool: StoredProof[]): Proof[] =>
      pool.length === 1 ? [] : pool.map(asProof);
    expect(secrets(verifiedFirst([RECEIVED, VERIFIED], select))).toEqual([
      "r",
      "v",
    ]);
  });

  test("asks once when every coin, or none, is verified", () => {
    const select = jest.fn(take(1));
    verifiedFirst([VERIFIED, coin("v2", true)], select);
    verifiedFirst([RECEIVED], select);
    expect(select).toHaveBeenCalledTimes(2);
  });
});

describe("verifiedFirstAsync", () => {
  test("falls back to every coin when the verified pick rejects", async () => {
    const select = (pool: StoredProof[]): Promise<number> =>
      pool.length === 1
        ? Promise.reject(new Error("insufficient"))
        : Promise.resolve(pool.length);
    await expect(
      verifiedFirstAsync([RECEIVED, VERIFIED], select),
    ).resolves.toBe(2);
  });
});

describe("matchStored", () => {
  test("returns the stored rows by secret and drops any it cannot find", () => {
    const chosen = [asProof(coin("v")), asProof(coin("missing"))];
    expect(matchStored([RECEIVED, VERIFIED], chosen)).toEqual([VERIFIED]);
  });
});
