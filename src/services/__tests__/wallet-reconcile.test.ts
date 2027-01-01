// The background reconcile pass: what it does on its own once the network is
// back, and what stops it.
//
// Runs the real wallet service against the simulated mint.

import { getDecodedToken } from "@cashu/cashu-ts";
import { KEYSET_TTL_MS } from "@core/payments/keyset-age";
import { useSettingsStore } from "@store/settings-store";
import { accountKey, keysetRefsOf, useWalletStore } from "@store/wallet-store";
import { Platform } from "react-native";
import { MintFabric } from "../../__tests__/simulation/harness/mint-fabric";
import { World } from "../../__tests__/simulation/harness/world";
import {
  addMint,
  initWalletService,
  receiveToken,
  reconcile,
  refreshAccount,
  resetWalletService,
} from "../wallet-service";
import {
  openMintWorld,
  receiveOffline,
  strangersTokenAt,
} from "./wallet-test-helpers";

jest.setTimeout(60_000);

const UNIT = "sat";

let world: World;
let fabric: MintFabric;
// Two more mints, for a pass with several accounts to redeem.
let others: MintFabric[];

function strangersToken(
  sats: number,
  at: MintFabric = fabric,
): Promise<string> {
  return strangersTokenAt(at.url, sats);
}

function pendingPreviews(): number {
  return useWalletStore
    .getState()
    .history.filter((t) => t.status === "pending" && t.swapPreview).length;
}

// Every mint request from here on, by path, with a hook that runs as each one
// leaves (before the mint answers).
function watchRequests(onRequest: (path: string) => void): {
  paths: string[];
  stop: () => void;
} {
  const inner = globalThis.fetch;
  const paths: string[] = [];
  globalThis.fetch = ((input: unknown, init?: unknown) => {
    const url = String(input);
    if (url.startsWith(fabric.url)) {
      const path = url.slice(fabric.url.length);
      paths.push(path);
      onRequest(path);
    }
    return inner(input as RequestInfo, init as RequestInit);
  }) as typeof globalThis.fetch;
  return {
    paths,
    stop: () => {
      globalThis.fetch = inner;
    },
  };
}

beforeAll(async () => {
  ({ world, fabric } = await openMintWorld(
    31,
    "wallet-reconcile",
    "https://reconcile.test",
  ));
  others = ["https://second.test", "https://third.test"].map((url) => {
    const other = new MintFabric(world, url);
    other.setConditions({ latencyMs: 0 });
    other.install();
    return other;
  });
});

afterAll(() => {
  world.close();
});

beforeEach(async () => {
  fabric.setConditions({
    offline: false,
    latencyMs: 0,
    swapResponseLost: false,
    motd: undefined,
  });
  useSettingsStore.setState({
    internetEnabled: true,
    torEnabled: false,
    allowMintOverClearnet: false,
  });
  resetWalletService();
  useWalletStore.getState().clearAll();
  expect(await initWalletService()).toBe(true);
  await addMint(fabric.url);
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("Tor switched on while a pass is running (iOS)", () => {
  it("lets no further mint request out once the gate closes", async () => {
    // The gate that refuses a clear-net mint call applies on iOS only, and the
    // test environment reports iOS.
    expect(Platform.OS).toBe("ios");

    // Two swaps whose answers were lost, so the pass has two replays to make.
    fabric.setConditions({ swapResponseLost: true });
    for (const sats of [8, 16]) {
      const received = await receiveToken(await strangersToken(sats));
      expect(received.outcome).toBe("stored");
    }
    fabric.setConditions({ swapResponseLost: false });
    expect(pendingPreviews()).toBe(2);

    let gateClosedAt = -1;
    const watch = watchRequests((path) => {
      if (gateClosedAt < 0 && path.startsWith("/v1/swap")) {
        useSettingsStore.setState({ torEnabled: true });
        gateClosedAt = watch.paths.length;
      }
    });
    try {
      await reconcile();
    } finally {
      watch.stop();
    }

    // The replay already on the wire lands and is written, and nothing follows.
    expect(gateClosedAt).toBeGreaterThan(0);
    expect(watch.paths.length).toBe(gateClosedAt);
    expect(pendingPreviews()).toBe(1);
  });

  it("stops the automatic redemption between one receipt and the next", async () => {
    expect(Platform.OS).toBe("ios");
    for (const sats of [8, 16, 32]) {
      await receiveOffline(await strangersToken(sats));
    }

    let gateClosedAt = -1;
    const watch = watchRequests((path) => {
      if (gateClosedAt < 0 && path.startsWith("/v1/swap")) {
        useSettingsStore.setState({ torEnabled: true });
        gateClosedAt = watch.paths.length;
      }
    });
    try {
      await reconcile();
    } finally {
      watch.stop();
    }

    // The oldest receipt's swap was already on the wire. The other two wait.
    expect(gateClosedAt).toBeGreaterThan(0);
    expect(watch.paths.length).toBe(gateClosedAt);
    expect(unverifiedAt(fabric.url)).toBe(48);
  });
});

function unverifiedAt(url: string): number {
  return (useWalletStore.getState().proofs[accountKey(url, UNIT)] ?? [])
    .filter((p) => p.verified !== true)
    .reduce((s, p) => s + p.amount, 0);
}

describe("offline receipts once the network is back", () => {
  it("are redeemed by reconcile, with no refresh from the user", async () => {
    await receiveOffline(await strangersToken(8));
    await receiveOffline(await strangersToken(16));
    expect(unverifiedAt(fabric.url)).toBe(24);

    await reconcile();

    expect(unverifiedAt(fabric.url)).toBe(0);
    expect(
      useWalletStore
        .getState()
        .history.filter((t) => t.kind === "receive")
        .map((t) => t.status),
    ).toEqual(["completed", "completed"]);
  });

  it("are redeemed two accounts per pass, oldest first", async () => {
    for (const other of others) await addMint(other.url);
    await receiveOffline(await strangersToken(8));
    await receiveOffline(await strangersToken(8, others[0]));
    await receiveOffline(await strangersToken(8, others[1]));

    await reconcile();

    expect(unverifiedAt(fabric.url)).toBe(0);
    expect(unverifiedAt(others[0]!.url)).toBe(0);
    expect(unverifiedAt(others[1]!.url)).toBe(8);
  });

  it("let a pull-to-refresh join the automatic one instead of racing it", async () => {
    await receiveOffline(await strangersToken(8));
    fabric.setConditions({ latencyMs: 30 });
    let swaps = 0;
    const watch = watchRequests((path) => {
      if (path.startsWith("/v1/swap")) swaps += 1;
    });
    try {
      const pass = reconcile();
      // Until the automatic refresh has reserved the coins it is swapping.
      const deadline = Date.now() + 5_000;
      while (Object.keys(useWalletStore.getState().reserved).length === 0) {
        if (Date.now() > deadline) throw new Error("no automatic refresh");
        await new Promise((resolve) => setTimeout(resolve, 2));
      }
      const pulled = await refreshAccount(fabric.url, UNIT);
      await pass;
      expect(pulled.swapped).toBe(8);
    } finally {
      watch.stop();
    }
    expect(swaps).toBe(1);
    expect(unverifiedAt(fabric.url)).toBe(0);
  });
});

describe("a mint's notice to its users", () => {
  it("arrives, and goes once withdrawn, with no refresh from the user", async () => {
    await receiveToken(await strangersToken(16));
    const record = () => useWalletStore.getState().mints[fabric.url];
    // The same process throughout, so nothing but the clock makes it refetch.
    const now = jest.spyOn(Date, "now");
    const passADayLater = async () => {
      now.mockReturnValue(Date.now() + KEYSET_TTL_MS);
      await reconcile();
    };

    fabric.setConditions({ motd: " Closing on January 8.\u202E " });
    await passADayLater();
    expect(record()?.motd).toBe("Closing on January 8.");

    fabric.setConditions({ motd: undefined });
    await passADayLater();
    expect(record()?.motd).toBeUndefined();

    // Nutshell's sample text, left in by a mint with nothing to say.
    fabric.setConditions({ motd: "Message to users" });
    await passADayLater();
    expect(record()?.motd).toBeUndefined();
  });
});

describe("a receive somebody else redeemed first", () => {
  it("closes as already spent, not as a swap the mint lost", async () => {
    const token = await strangersToken(8);
    const ids = keysetRefsOf(useWalletStore.getState().mints).map((k) => k.id);
    for (const proof of getDecodedToken(token, ids).proofs) {
      fabric.markSpent(proof.secret);
    }
    await expect(receiveToken(token)).rejects.toMatchObject({
      code: "already-spent",
    });

    await reconcile();
    const row = useWalletStore
      .getState()
      .history.find((t) => t.kind === "receive");
    expect(row?.status).toBe("failed");
    expect(row?.errorKey).toBe("wallet.svc.already_spent");
  });

  it("blames nobody when the mint cannot say what it signed", async () => {
    // Without NUT-09 the spend may be this phone's own swap, its answer lost.
    fabric.setConditions({ nut09: false });
    try {
      const token = await strangersToken(8);
      const ids = keysetRefsOf(useWalletStore.getState().mints).map(
        (k) => k.id,
      );
      for (const proof of getDecodedToken(token, ids).proofs) {
        fabric.markSpent(proof.secret);
      }
      await expect(receiveToken(token)).rejects.toMatchObject({
        code: "already-spent",
      });

      await reconcile();
      const row = useWalletStore
        .getState()
        .history.find((t) => t.kind === "receive");
      expect(row?.status).toBe("failed");
      expect(row?.errorKey).toBe("wallet.svc.swap_lost");
    } finally {
      fabric.setConditions({ nut09: true });
    }
  });
});
