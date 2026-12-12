// What the wallet suites share: a simulated mint in a fresh world, the balance
// held at a mint, a token from a stranger's wallet, and a receive made with the
// internet off.

import { getEncodedToken, Mint, Wallet, type Token } from "@cashu/cashu-ts";

import { useSettingsStore } from "@store/settings-store";
import {
  accountKey,
  bootstrapWalletStorage,
  useWalletStore,
  whenWalletHydrated,
} from "@store/wallet-store";
import { MintFabric } from "../../__tests__/simulation/harness/mint-fabric";
import { World } from "../../__tests__/simulation/harness/world";
import { receiveToken } from "../wallet-service";

const UNIT = "sat";

// Boots wallet storage and installs one simulated mint. The suite closes the
// world in its own afterAll.
export async function openMintWorld(
  seed: number,
  name: string,
  mintUrl: string,
): Promise<{ world: World; fabric: MintFabric }> {
  await bootstrapWalletStorage();
  await whenWalletHydrated();
  const world = new World({ seed, name });
  const fabric = new MintFabric(world, mintUrl);
  fabric.install();
  return { world, fabric };
}

// What the wallet holds at a mint, reserved sends excluded.
export function spendable(mintUrl: string): number {
  return (
    useWalletStore.getState().proofs[accountKey(mintUrl, UNIT)] ?? []
  ).reduce((sum, p) => sum + p.amount, 0);
}

export async function strangersTokenAt(
  mintUrl: string,
  sats: number,
): Promise<string> {
  const sender = new Wallet(new Mint(mintUrl), { unit: UNIT });
  await sender.loadMint();
  const quote = await sender.createMintQuoteBolt11(sats);
  const proofs = await sender.mintProofsBolt11(sats, quote);
  return getEncodedToken({
    mint: mintUrl,
    unit: UNIT,
    proofs,
  } as unknown as Token);
}

export async function receiveOffline(token: string): Promise<void> {
  useSettingsStore.setState({ internetEnabled: false });
  try {
    expect((await receiveToken(token)).outcome).toBe("stored");
  } finally {
    useSettingsStore.setState({ internetEnabled: true });
  }
}
