// A send the held coins cannot make exactly: swapped at the mint when it is in
// reach, offered as an overpaying offline token when it is not.
//
// Runs the real wallet service against the simulated mint.

import { useSettingsStore } from "@store/settings-store";
import { useWalletStore } from "@store/wallet-store";
import { MintFabric } from "../../__tests__/simulation/harness/mint-fabric";
import { World } from "../../__tests__/simulation/harness/world";
import {
  addMint,
  claimLightningDeposit,
  createLightningDeposit,
  exactSendQuote,
  initWalletService,
  quoteSend,
  resetWalletService,
} from "../wallet-service";
import { openMintWorld, spendable } from "./wallet-test-helpers";

jest.setTimeout(60_000);

const UNIT = "sat";

let world: World;
let fabric: MintFabric;

async function fund(sats: number): Promise<void> {
  const deposit = await createLightningDeposit({
    amount: sats,
    mintUrl: fabric.url,
  });
  await claimLightningDeposit(fabric.url, UNIT, deposit.quoteId);
}

beforeAll(async () => {
  ({ world, fabric } = await openMintWorld(
    53,
    "wallet-exact-send",
    "https://exact.test",
  ));
});

afterAll(() => {
  world.close();
});

beforeEach(async () => {
  fabric.setConditions({ offline: false, latencyMs: 0 });
  useSettingsStore.setState({
    internetEnabled: true,
    torEnabled: false,
    allowMintOverClearnet: false,
  });
  resetWalletService();
  const counters = useWalletStore.getState().counters;
  useWalletStore.getState().clearAll();
  useWalletStore.setState({ counters });
  expect(await initWalletService()).toBe(true);
  await addMint(fabric.url);
  // A single 256: nothing smaller to make 200 from.
  await fund(256);
});

describe("an amount the held coins cannot make", () => {
  it("is swapped into coins that make it exactly while the mint is in reach", async () => {
    const quote = await quoteSend({ amount: 200, unit: UNIT });
    expect(quote.exact).toBe(false);

    const exact = await exactSendQuote(quote);
    expect(exact.exact).toBe(true);
    expect(exact.spend).toBe(200);
    // The change stays in the balance, and nothing is left reserved.
    expect(spendable(fabric.url)).toBe(256);
    expect(Object.keys(useWalletStore.getState().reserved)).toHaveLength(0);
  });

  it("is not swapped when the mint calls one of its coins spent", async () => {
    const quote = await quoteSend({ amount: 200, unit: UNIT });
    fabric.markSpent(quote.proofs[0]!.secret);

    expect(await exactSendQuote(quote)).toBe(quote);
    // A refused swap would hold every coin in doubt until reconcile.
    expect(Object.keys(useWalletStore.getState().reserved)).toHaveLength(0);
  });

  it("stays the overpaying offline quote when the mint cannot be reached", async () => {
    const quote = await quoteSend({ amount: 200, unit: UNIT });
    fabric.setConditions({ offline: true });

    const offered = await exactSendQuote(quote);
    expect(offered).toBe(quote);
    // Nothing sent, so nothing is held in doubt.
    expect(Object.keys(useWalletStore.getState().reserved)).toHaveLength(0);
    expect(
      useWalletStore.getState().history.filter((t) => t.kind === "swap"),
    ).toHaveLength(0);
  });
});
