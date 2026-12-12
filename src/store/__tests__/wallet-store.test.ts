// Wallet store tests: account keying, proof lifecycle, reservations, history.
//
// These cover the invariants that protect real money rather than the plumbing:
// a proof can never be counted twice, a reserved proof is out of the spendable
// balance but not gone, and units from the same mint never merge.
//
// Uses the in-memory MMKV mock, so no native module and no network.

import type { StoredProof } from "@core/payments/stored-proof";
import * as mmkv from "react-native-mmkv";
import {
  accountKey,
  bootstrapWalletStorage,
  normalizeMintUrl,
  parseAccountKey,
  resetWalletStorage,
  selectAccounts,
  selectPendingSends,
  unitTotalsOf,
  useWalletStore,
  visibleAccountsOf,
  walletStorageByteSize,
  type WalletTx,
} from "../wallet-store";

const MINT = "https://mint.example.com";
const OTHER = "https://other.mint";

beforeEach(() => {
  useWalletStore.getState().clearAll();
});

// ---- Helpers ----

let secretCounter = 0;
function makeProof(amount: number, secret?: string): StoredProof {
  secretCounter += 1;
  return {
    id: "00ad268c4d1f5826",
    amount,
    secret: secret ?? `secret-${String(secretCounter)}`,
    C: "02" + "ab".repeat(32),
  };
}

function state() {
  return useWalletStore.getState();
}

// The spendable balance in one unit across every mint, read through the
// accounts the wallet screen lists.
function balance(unit: string): number {
  return selectAccounts(state())
    .filter((account) => account.unit === unit)
    .reduce((total, account) => total + account.balance, 0);
}

function tx(overrides: Partial<WalletTx> = {}): WalletTx {
  return {
    id: "tx-1",
    kind: "send",
    status: "pending",
    amount: 100,
    unit: "sat",
    mintUrl: MINT,
    createdAtMs: 1,
    updatedAtMs: 1,
    ...overrides,
  };
}

// ---- Account keys ----

describe("account keys", () => {
  it("normalizes trailing slashes and host case to one mint", () => {
    expect(normalizeMintUrl("https://Mint.Example.com/")).toBe(MINT);
    expect(normalizeMintUrl("https://mint.example.com")).toBe(MINT);
  });

  it("strips query and fragment, which are not part of a mint identity", () => {
    expect(normalizeMintUrl("https://mint.example.com/?x=1#y")).toBe(MINT);
  });

  it("round-trips through parseAccountKey", () => {
    const key = accountKey(MINT, "usd");
    expect(parseAccountKey(key)).toEqual({ mintUrl: MINT, unit: "usd" });
  });

  it("keeps a path-bearing mint URL intact", () => {
    const key = accountKey("https://host.example/cashu/", "sat");
    expect(parseAccountKey(key).mintUrl).toBe("https://host.example/cashu");
  });
});

// ---- addProofs ----

describe("addProofs", () => {
  it("adds proofs under the (mint, unit) account", () => {
    state().addProofs(MINT, "sat", [makeProof(64), makeProof(128)]);
    expect(state().proofs[accountKey(MINT, "sat")]).toHaveLength(2);
  });

  it("deduplicates by secret so a re-paste cannot inflate the balance", () => {
    const proof = makeProof(32, "same-secret");
    state().addProofs(MINT, "sat", [proof]);
    const result = state().addProofs(MINT, "sat", [proof, makeProof(64)]);

    // Only the new coin's value: a caller reporting what arrived must not
    // count the one already held.
    expect(result).toEqual({ added: 1, duplicates: 1, addedValue: 64 });
    expect(state().proofs[accountKey(MINT, "sat")]).toHaveLength(2);
  });

  it("refuses a proof that is currently reserved for an in-flight send", () => {
    const proof = makeProof(50, "reserved-secret");
    state().addProofs(MINT, "sat", [proof]);
    state().reserveProofs("tx-1", MINT, "sat", [proof]);

    // Receiving our own outgoing token back must not credit it twice: the
    // reservation still holds those proofs against the pending send.
    const result = state().addProofs(MINT, "sat", [proof]);
    expect(result).toEqual({ added: 0, duplicates: 1, addedValue: 0 });
    expect(balance("sat")).toBe(0);
  });

  it("never merges units from the same mint", () => {
    state().addProofs(MINT, "sat", [makeProof(100)]);
    state().addProofs(MINT, "usd", [makeProof(5)]);

    expect(balance("sat")).toBe(100);
    expect(balance("usd")).toBe(5);
  });

  it("is a no-op for an empty array", () => {
    expect(state().addProofs(MINT, "sat", [])).toEqual({
      added: 0,
      duplicates: 0,
      addedValue: 0,
    });
    expect(state().proofs[accountKey(MINT, "sat")]).toBeUndefined();
  });
});

// ---- Verification state ----

describe("verification", () => {
  it("reports offline-received proofs as unverified", () => {
    state().addProofs(MINT, "sat", [
      makeProof(10, "a"),
      { ...makeProof(20, "b"), verified: true },
    ]);

    const account = selectAccounts(state())[0];
    expect(account.balance).toBe(30);
    expect(account.unverified).toBe(10);
  });

  it("files reclaimed coins as unverified under the send that held them", () => {
    state().addProofs(MINT, "sat", [{ ...makeProof(20, "b"), verified: true }]);

    state().markUnverified(MINT, "sat", ["b"], "send-1");

    expect(selectAccounts(state())[0].unverified).toBe(20);
    expect(state().proofs[accountKey(MINT, "sat")]?.[0]?.receiptTxId).toBe(
      "send-1",
    );
  });
});

// ---- Reservations ----

describe("reservations", () => {
  it("moves proofs out of the spendable balance without deleting them", () => {
    const proof = makeProof(64, "held");
    state().addProofs(MINT, "sat", [proof, makeProof(32)]);
    state().reserveProofs("tx-1", MINT, "sat", [proof]);

    expect(balance("sat")).toBe(32);
    const account = selectAccounts(state()).find((a) => a.unit === "sat");
    expect(account?.reserved).toBe(64);
    expect(state().reserved["tx-1"].proofs).toHaveLength(1);
  });

  it("restores a reservation on release", () => {
    const proof = makeProof(64, "held");
    state().addProofs(MINT, "sat", [proof]);
    state().reserveProofs("tx-1", MINT, "sat", [proof]);

    const restored = state().releaseReserved("tx-1");
    expect(restored).toHaveLength(1);
    expect(balance("sat")).toBe(64);
    expect(state().reserved["tx-1"]).toBeUndefined();
  });

  it("does not double-credit when the reserved proof is already back", () => {
    const proof = makeProof(64, "held");
    state().addProofs(MINT, "sat", [proof]);
    state().reserveProofs("tx-1", MINT, "sat", [proof]);
    // The same proof arrives again before the reservation is released.
    useWalletStore.setState({
      proofs: { [accountKey(MINT, "sat")]: [proof] },
    });

    state().releaseReserved("tx-1");
    expect(balance("sat")).toBe(64);
  });

  it("drops a reservation for good once delivery is confirmed", () => {
    const proof = makeProof(64, "held");
    state().addProofs(MINT, "sat", [proof]);
    state().reserveProofs("tx-1", MINT, "sat", [proof]);
    state().dropReserved("tx-1");

    expect(state().reserved["tx-1"]).toBeUndefined();
    expect(balance("sat")).toBe(0);
  });

  it("returns null when releasing an unknown reservation", () => {
    expect(state().releaseReserved("nope")).toBeNull();
  });

  // The reservation is the only thing standing between two concurrent sends and
  // putting one coin into two tokens. Callers select proofs, then await a mint
  // round trip, so both arrive here holding the same coins.
  it("refuses to reserve a proof another send already took", () => {
    const proof = makeProof(64, "contested");
    state().addProofs(MINT, "sat", [proof]);

    expect(state().reserveProofs("tx-a", MINT, "sat", [proof])).toBe(true);
    expect(state().reserveProofs("tx-b", MINT, "sat", [proof])).toBe(false);

    expect(state().reserved["tx-b"]).toBeUndefined();
    expect(balance("sat")).toBe(0);
  });

  it("reserves all or nothing when only part of the set is still available", () => {
    const kept = makeProof(8, "kept");
    const taken = makeProof(16, "taken");
    state().addProofs(MINT, "sat", [kept, taken]);
    state().reserveProofs("tx-a", MINT, "sat", [taken]);

    // A second send that wants both must not quietly reserve just the one it
    // can get: the token it builds would be short of the amount promised.
    expect(state().reserveProofs("tx-b", MINT, "sat", [kept, taken])).toBe(
      false,
    );
    expect(state().reserved["tx-b"]).toBeUndefined();
    expect(balance("sat")).toBe(8);
  });

  it("is idempotent, so a retry cannot reserve twice under one id", () => {
    const proof = makeProof(32, "once");
    state().addProofs(MINT, "sat", [proof]);

    expect(state().reserveProofs("tx-a", MINT, "sat", [proof])).toBe(true);
    expect(state().reserveProofs("tx-a", MINT, "sat", [proof])).toBe(false);
    expect(state().reserved["tx-a"].proofs).toHaveLength(1);
  });

  it("never lets a reused id replace a reservation with different coins", () => {
    // The case the check above cannot reach. Retrying with the SAME coins is
    // refused either way, because those coins are no longer spendable. Retrying
    // with DIFFERENT ones is only refused by the id check, and without it the
    // reservation is overwritten: the first coins are then in neither the
    // spendable pool nor any reservation, so the balance simply loses them.
    const first = makeProof(32, "first");
    const second = makeProof(8, "second");
    state().addProofs(MINT, "sat", [first, second]);

    expect(state().reserveProofs("tx-a", MINT, "sat", [first])).toBe(true);
    expect(state().reserveProofs("tx-a", MINT, "sat", [second])).toBe(false);

    expect(state().reserved["tx-a"].proofs).toEqual([first]);
    // The 8 was never taken, so it is still spendable and nothing vanished.
    expect(balance("sat")).toBe(8);
  });
});

// ---- removeProofs ----

describe("removeProofs", () => {
  it("removes by secret and leaves the rest", () => {
    state().addProofs(MINT, "sat", [
      makeProof(64, "keep-me"),
      makeProof(32, "remove-me"),
    ]);
    state().removeProofs(MINT, "sat", ["remove-me"]);

    const remaining = state().proofs[accountKey(MINT, "sat")];
    expect(remaining).toHaveLength(1);
    expect(remaining[0].secret).toBe("keep-me");
  });

  it("is a no-op for unknown secrets", () => {
    state().addProofs(MINT, "sat", [makeProof(64, "existing")]);
    state().removeProofs(MINT, "sat", ["ghost"]);
    expect(state().proofs[accountKey(MINT, "sat")]).toHaveLength(1);
  });
});

// ---- Mints ----

describe("mints", () => {
  it("keeps addedAtMs stable across patches", () => {
    // The clock moves between the two calls, so a second add that rewrote the
    // timestamp would show here.
    jest.useFakeTimers({ now: 1_700_000_000_000 });
    try {
      state().addMint(MINT, { name: "First" });
      jest.setSystemTime(1_700_000_060_000);
      state().addMint(MINT, { name: "Renamed" });

      expect(state().mints[MINT].addedAtMs).toBe(1_700_000_000_000);
      expect(state().mints[MINT].name).toBe("Renamed");
    } finally {
      jest.useRealTimers();
    }
  });

  it("removing a mint deletes every account it holds", () => {
    state().addMint(MINT);
    state().addProofs(MINT, "sat", [makeProof(10)]);
    state().addProofs(MINT, "usd", [makeProof(5)]);
    state().addProofs(OTHER, "sat", [makeProof(20)]);

    state().removeMint(MINT);

    expect(state().proofs[accountKey(MINT, "sat")]).toBeUndefined();
    expect(state().proofs[accountKey(MINT, "usd")]).toBeUndefined();
    expect(state().proofs[accountKey(OTHER, "sat")]).toHaveLength(1);
  });

  it("removing a mint drops its reservations, so no account of it lingers", () => {
    state().addMint(MINT);
    const held = makeProof(10);
    state().addProofs(MINT, "usd", [held]);
    state().reserveProofs("send-1", MINT, "usd", [held]);
    const other = makeProof(20);
    state().addProofs(OTHER, "sat", [other]);
    state().reserveProofs("send-2", OTHER, "sat", [other]);

    state().removeMint(MINT);

    expect(Object.keys(state().reserved)).toEqual(["send-2"]);
    expect(
      selectAccounts(state()).filter((a) => a.mintUrl === MINT),
    ).toHaveLength(0);
  });
});

// ---- History ----

describe("history", () => {
  it("prepends newest first and updates in place", () => {
    state().addTx(tx({ id: "a" }));
    state().addTx(tx({ id: "b" }));
    expect(state().history.map((t) => t.id)).toEqual(["b", "a"]);

    state().updateTx("a", { status: "completed" });
    expect(state().history.find((t) => t.id === "a")?.status).toBe("completed");
  });

  it("trims settled rows but never one that money still depends on", () => {
    // The oldest rows are the ones a cap drops first, and the oldest rows are
    // exactly where a deposit nobody has claimed yet, a send still reserved,
    // or a swap whose answer went missing end up after a busy week.
    state().addTx(tx({ id: "pending", status: "pending" }));
    state().addTx(
      tx({ id: "swap", kind: "swap", status: "failed", swapPreview: {} }),
    );
    state().addTx(
      tx({ id: "melt", kind: "melt", status: "failed", meltOutputs: [] }),
    );
    state().addTx(tx({ id: "reserved", status: "completed" }));
    state().reserveProofs("reserved", MINT, "sat", []);
    for (let i = 0; i < 600; i++) {
      state().addTx(tx({ id: `done-${String(i)}`, status: "completed" }));
    }

    const ids = state().history.map((t) => t.id);
    expect(ids).toHaveLength(500);
    for (const id of ["pending", "swap", "melt", "reserved"]) {
      expect(ids).toContain(id);
    }
    // Newest first still, and the settled rows that went are the oldest.
    expect(ids[0]).toBe("done-599");
    expect(ids).not.toContain("done-0");
  });
});

// ---- Nutzap replay guard ----

describe("settled nutzaps", () => {
  const nowS = (): number => Math.floor(Date.now() / 1000);

  it("records an event id once so a relay replay cannot re-credit it", () => {
    state().markNutzapSettled("event-1", nowS());
    state().markNutzapSettled("event-1", nowS());
    expect(state().settledNutzaps.map((e) => e.id)).toEqual(["event-1"]);
  });

  it("forgets markers by age, never by count, so spam cannot evict them", () => {
    const old = nowS() - 31 * 24 * 60 * 60;
    state().markNutzapSettled("genuine", nowS() - 60);
    state().markNutzapSettled("ancient", old);
    for (let i = 0; i < 1500; i++)
      state().markNutzapSettled(`spam-${i}`, nowS());
    const ids = state().settledNutzaps.map((e) => e.id);
    expect(ids).toContain("genuine");
    expect(ids).not.toContain("ancient");
  });

  it("clamps a future created_at, which a sender chooses", () => {
    state().markNutzapSettled("future", nowS() + 10 ** 9);
    const entry = state().settledNutzaps.find((e) => e.id === "future");
    expect(entry?.createdAt).toBeLessThanOrEqual(nowS());
  });
});

// ---- What survives a restart ----

// A field left out of `partialize` silently resets on every launch. The key
// list is asserted whole so that adding a field forces a decision on whether
// it must outlive the process.
describe("persistence", () => {
  function persisted(): Record<string, unknown> {
    const partialize = useWalletStore.persist.getOptions().partialize;
    if (partialize === undefined) throw new Error("no partialize configured");
    return partialize(state()) as unknown as Record<string, unknown>;
  }

  it("writes exactly the state the wallet cannot rebuild for itself", () => {
    expect(Object.keys(persisted()).sort()).toEqual(
      [
        "backupEnabled",
        "backupVerified",
        "claimedTokens",
        "counters",
        "history",
        "mints",
        "nutzapPubkey",
        "proofs",
        "settledNutzaps",
        "reserved",
      ].sort(),
    );
  });

  it("keeps claimed-token markers, which outlive the process that made them", () => {
    // A payment chip lives in a chat message and messages survive a restart, so
    // a marker that does not leaves the chip offering a tap whose only possible
    // outcome is an error.
    state().markTokenClaimed("first-proof-secret");
    expect(persisted().claimedTokens).toEqual(["first-proof-secret"]);
  });
});

// ---- Selectors ----

describe("selectors", () => {
  it("keeps each mint and unit its own account, never summed across units", () => {
    state().addProofs(MINT, "sat", [makeProof(100), makeProof(50)]);
    state().addProofs(OTHER, "sat", [makeProof(200)]);
    state().addProofs(OTHER, "usd", [makeProof(7)]);

    expect(
      selectAccounts(state()).map((account) => [account.key, account.balance]),
    ).toEqual([
      [accountKey(OTHER, "sat"), 200],
      [accountKey(MINT, "sat"), 150],
      [accountKey(OTHER, "usd"), 7],
    ]);
  });

  it("returns 0 for an empty store", () => {
    expect(balance("sat")).toBe(0);
    expect(selectAccounts(state())).toEqual([]);
  });

  it("lists an added mint with no proofs so it is visible in the UI", () => {
    state().addMint(MINT, { units: ["sat"] });
    const accounts = selectAccounts(state());
    expect(accounts).toHaveLength(1);
    expect(accounts[0]).toMatchObject({
      mintUrl: MINT,
      unit: "sat",
      balance: 0,
    });
  });

  it("totals each unit across mints, sats first", () => {
    state().addProofs(OTHER, "usd", [makeProof(7)]);
    state().addProofs(MINT, "sat", [makeProof(100)]);
    state().addProofs(OTHER, "sat", [makeProof(200)]);

    expect(unitTotalsOf(selectAccounts(state()))).toEqual([
      { unit: "sat", balance: 300, unverified: 300, reserved: 0 },
      { unit: "usd", balance: 7, unverified: 7, reserved: 0 },
    ]);
  });

  it("lists an empty multi-unit mint once, as its sat account", () => {
    state().addMint(MINT, { units: ["usd", "sat", "eur"] });
    state().addMint(OTHER, { units: ["sat", "usd"] });
    state().addProofs(OTHER, "usd", [makeProof(7)]);

    expect(
      visibleAccountsOf(selectAccounts(state())).map((a) => a.key),
    ).toEqual([accountKey(OTHER, "usd"), accountKey(MINT, "sat")]);
  });

  it("offers a send for delivery while its token is held or reserved", () => {
    const history = [
      tx({ id: "reserved" }),
      tx({ id: "token", token: "cashuBabc" }),
      tx({ id: "spent" }),
      tx({ id: "done", status: "completed", token: "cashuBabc" }),
      tx({ id: "zap", kind: "nutzap-out", token: "cashuBdef" }),
      tx({
        id: "zap-in-doubt",
        kind: "nutzap-out",
        token: "cashuBdef",
        swapPreview: {},
      }),
      tx({ id: "melt", kind: "melt", token: "cashuBabc" }),
    ];
    const reserved = {
      reserved: { account: accountKey(MINT, "sat"), proofs: [] },
    };

    expect(selectPendingSends({ history, reserved }).map((t) => t.id)).toEqual([
      "reserved",
      "token",
      "zap",
    ]);
  });
});

// ---- Backup coverage ----

describe("backup coverage", () => {
  it("reports nothing as unbacked while backup is off", () => {
    // `backupEnabled` records that the user has seen the phrase. Until then the
    // recovery row asks them to back up, and an uncovered figure is noise.
    state().addProofs(MINT, "sat", [makeProof(10), makeProof(20)]);
    expect(selectAccounts(state())[0].unbacked).toBe(0);
  });

  it("counts proofs that were not derived from the phrase", () => {
    state().setBackupEnabled(true);
    state().addProofs(MINT, "sat", [
      { ...makeProof(10), secret: "ours", derived: true },
      { ...makeProof(20), secret: "theirs", derived: false },
    ]);

    const account = selectAccounts({
      proofs: state().proofs,
      reserved: state().reserved,
      mints: state().mints,
      backupEnabled: true,
    })[0];
    expect(account.balance).toBe(30);
    expect(account.unbacked).toBe(20);
  });

  it("stops calling coins covered once the phrase behind them is replaced", () => {
    // A restored phrase cannot rebuild coins derived from the one it replaced,
    // so reading them as covered would promise a restore that cannot happen.
    state().setBackupEnabled(true);
    state().addProofs(MINT, "sat", [
      { ...makeProof(10), secret: "held", derived: true },
      { ...makeProof(20), secret: "sent", derived: true },
    ]);
    state().reserveProofs("tx-send", MINT, "sat", [
      { ...makeProof(20), secret: "sent", derived: true },
    ]);

    state().clearDerived();

    expect(
      state().proofs[accountKey(MINT, "sat")]?.every((p) => !p.derived),
    ).toBe(true);
    expect(state().reserved["tx-send"]?.proofs[0]?.derived).toBe(false);
    expect(selectAccounts(state())[0]?.unbacked).toBe(10);
  });
});

// ---- NUT-13 counters ----

describe("counters", () => {
  const KEYSET = "00ad268c4d1f5826";

  it("hands out a fresh range each time and never repeats", () => {
    // Reusing a counter re-derives a secret the mint has already signed, which
    // it rejects as a duplicate. Ranges must not overlap.
    const first = state().reserveCounters(KEYSET, 3);
    const second = state().reserveCounters(KEYSET, 2);

    expect(first).toEqual({ start: 0, count: 3 });
    expect(second).toEqual({ start: 3, count: 2 });
    expect(state().counters[KEYSET]).toBe(5);
  });

  it("treats a zero-size reservation as a read-only peek", () => {
    state().reserveCounters(KEYSET, 4);
    const peek = state().reserveCounters(KEYSET, 0);

    expect(peek).toEqual({ start: 4, count: 0 });
    expect(state().counters[KEYSET]).toBe(4);
  });

  it("tracks keysets independently", () => {
    state().reserveCounters(KEYSET, 5);
    expect(state().reserveCounters("other-keyset", 1).start).toBe(0);
  });

  it("advances to a floor but never backwards", () => {
    state().reserveCounters(KEYSET, 10);
    state().advanceCounter(KEYSET, 50);
    expect(state().counters[KEYSET]).toBe(50);

    // A restore that finds an older last-signature must not rewind the cursor
    // into counters already used by live proofs.
    state().advanceCounter(KEYSET, 20);
    expect(state().counters[KEYSET]).toBe(50);
  });

  it("a phrase change starts every keyset from zero", () => {
    state().reserveCounters(KEYSET, 240);
    state().reserveCounters("other-keyset", 3);

    state().resetCounters();

    expect(state().counters).toEqual({});
    expect(state().reserveCounters(KEYSET, 1).start).toBe(0);
  });

  it("clearAll resets backup state and counters together", () => {
    state().setBackupEnabled(true);
    state().reserveCounters(KEYSET, 5);
    state().clearAll();

    expect(state().backupEnabled).toBe(false);
    expect(state().counters).toEqual({});
  });
});

// ---- clearAll ----

describe("clearAll", () => {
  it("empties proofs, reservations, mints and history", () => {
    state().addMint(MINT);
    const held = makeProof(5);
    state().addProofs(MINT, "sat", [makeProof(10), held]);
    state().addTx(tx());
    // reserveProofs only moves proofs the wallet holds, so reserve one it has.
    expect(state().reserveProofs("tx-2", MINT, "sat", [held])).toBe(true);
    expect(Object.keys(state().reserved)).toHaveLength(1);

    state().clearAll();

    expect(Object.keys(state().proofs)).toHaveLength(0);
    expect(Object.keys(state().reserved)).toHaveLength(0);
    expect(Object.keys(state().mints)).toHaveLength(0);
    expect(state().history).toHaveLength(0);
  });
});

// ---- After a wipe ----

// The panic wipe forgets the open partition and destroys its key. Operations
// still in flight (a melt can hold a request open for minutes) keep writing to
// the store afterwards, and a write that opened the partition again would mint
// a fresh key and persist the wallet the user had just destroyed.
describe("writes after the partition is reset", () => {
  afterEach(async () => {
    jest.restoreAllMocks();
    // Leave the partition open for whatever runs next.
    await bootstrapWalletStorage();
  });

  async function settle(): Promise<void> {
    for (let i = 0; i < 5; i++) await new Promise((r) => setTimeout(r, 0));
  }

  it("never open it again, and never land in the old file", async () => {
    const old = await bootstrapWalletStorage();
    resetWalletStorage();
    const opened = jest.spyOn(mmkv, "createMMKV");

    state().addTx(tx({ id: "after-wipe" }));
    await settle();

    expect(opened).not.toHaveBeenCalled();
    expect(old.getString("wallet-state") ?? "").not.toContain("after-wipe");
    expect(walletStorageByteSize()).toBe(0);
  });

  it("still persist through the open partition in normal use", async () => {
    const handle = await bootstrapWalletStorage();
    state().addTx(tx({ id: "normal" }));
    await settle();
    expect(handle.getString("wallet-state") ?? "").toContain("normal");
  });
});
