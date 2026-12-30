// Every secret Airhop stores in the OS keychain, and the only access to it.
//
// expo-secure-store has no clear-all, so the panic wipe deletes the items listed
// here and nothing else. A secret written outside this registry survives a wipe.
// `KeychainItem` is a union of these names, so callers cannot write one.

import * as SecureStore from "expo-secure-store";

// Item names are the on-device addresses of the data: renaming one orphans the
// secret rather than moving it. Shape is `airhop.<domain>.<thing>.v1`, per
// ARCHITECTURE.md.
export const KEYCHAIN_ITEMS = {
  // JSON: Noise static and Ed25519 signing private keys, hex.
  identity: "airhop.identity.v1",
  // AES-256 key for the wallet's MMKV partition.
  walletEncryptionKey: "airhop.wallet.mmkvKey.v1",
  // secp256k1 private key, hex. Nutzaps lock to its public half.
  walletP2pkKey: "airhop.wallet.p2pk.v1",
  // 12-word BIP-39 phrase, generated with the wallet whether or not the user
  // has seen it yet.
  walletRecoveryPhrase: "airhop.wallet.recovery.v1",
  // Base64 blob: our one-time prekey private keys (courier/prekey-store.ts).
  localPrekeys: "airhop.prekeys.local.v1",
  // Base64 blobs: our internet DM prekey private keys, split across four so
  // each fits the 2 KiB some keychains allow (nostr/dm-prekey-store.ts).
  dmPrekeys: "airhop.prekeys.dm.v1",
  dmPrekeys2: "airhop.prekeys.dm2.v1",
  dmPrekeys3: "airhop.prekeys.dm3.v1",
  dmPrekeys4: "airhop.prekeys.dm4.v1",
} as const;

export type KeychainItem = (typeof KEYCHAIN_ITEMS)[keyof typeof KEYCHAIN_ITEMS];

export const DM_PREKEY_ITEMS = [
  KEYCHAIN_ITEMS.dmPrekeys,
  KEYCHAIN_ITEMS.dmPrekeys2,
  KEYCHAIN_ITEMS.dmPrekeys3,
  KEYCHAIN_ITEMS.dmPrekeys4,
] as const;

// The prekeys an identity hands out, which no other identity may: each store
// adopts any blob it finds, so one a refused delete left behind would go out
// signed by the next identity, linking the two. Deleted wherever an identity
// is replaced, and never by the launch sweep (sweepOrphanedSecrets).
export const IDENTITY_PREKEY_ITEMS = [
  KEYCHAIN_ITEMS.localPrekeys,
  ...DM_PREKEY_ITEMS,
] as const;

// iOS only, since Android uses Keystore either way.
//
// AFTER_FIRST_UNLOCK: iOS relaunches the app on a BLE event, and that relaunch
// must load the identity to join the mesh. The WHEN_UNLOCKED default refuses
// that read on a locked phone.
//
// THIS_DEVICE_ONLY: the default class is included in encrypted iCloud/iTunes
// backups and restorable onto another device.
//
// Trade: unreadable between boot and first unlock.
const OPTIONS: SecureStore.SecureStoreOptions = {
  keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
};

// Null when absent, throws when the keychain is unreachable. Callers must keep
// these apart: a locked keystore read as "no identity" sends a returning user
// back through onboarding.
export async function readSecret(item: KeychainItem): Promise<string | null> {
  return SecureStore.getItemAsync(item, OPTIONS);
}

export async function writeSecret(
  item: KeychainItem,
  value: string,
): Promise<void> {
  await SecureStore.setItemAsync(item, value, OPTIONS);
}

// Synchronous, for the prekey stores: they answer inside packet handling and
// must not leave a write in flight across a teardown.
// Same null-or-throw contract as readSecret.
export function readSecretSync(item: KeychainItem): string | null {
  return SecureStore.getItem(item, OPTIONS);
}

export function writeSecretSync(item: KeychainItem, value: string): void {
  SecureStore.setItem(item, value, OPTIONS);
}

export async function deleteSecret(item: KeychainItem): Promise<void> {
  await SecureStore.deleteItemAsync(item, OPTIONS);
}

// Every item is attempted even after one fails, since a keychain that refuses
// one value may release the next. Throws if anything was left behind, so the
// caller reports `keysDestroyed: false` rather than overclaiming.
export async function wipeAllSecrets(): Promise<void> {
  const items = Object.values(KEYCHAIN_ITEMS);
  const results = await Promise.allSettled(items.map(deleteSecret));
  const failed = results.filter((r) => r.status === "rejected").length;
  if (failed > 0) {
    throw new Error(`keychain wipe left ${String(failed)} item(s) behind`);
  }
}

// Enforce the invariant that no identity means no secrets, and report whether
// anything defied it. Called at launch, and only on the branch where there is
// definitively no identity to own them.
//
// This turns a failed panic wipe into a retry. `AFTER_FIRST_UNLOCK` refuses
// reads and deletes on a phone that has booted but not been unlocked, which is
// exactly the seizure the gesture exists for. The next launch is past that
// unlock, where the same delete usually works. The sweep need not know a wipe
// happened: a secret with no identity has no owner and no reader, so deleting
// it is always correct. The identity cannot be judged that way, so it alone
// carries a flag (services/wipe-marker).
//
// Three things are not swept:
//
//   * The identity. The caller runs this without waiting, and the next thing
//     onboarding does is write an identity. A delete still in flight then would
//     destroy the key the user just created and leave an app that cannot start.
//     Nothing is lost by skipping it: the launch runs this only on a confirmed
//     absence, never after a failed read, and an identity still present there
//     is a condemned one that launch-identity already tried to delete.
//   * The wallet's file key. The wallet partition opens under it at launch on
//     every install, identity or not, and deleting it leaves that partition
//     writing under a key the next launch cannot find. It guards nothing a wipe
//     has not already cleared.
//   * The prekeys (IDENTITY_PREKEY_ITEMS). The mesh can mint and hand out a
//     batch right after onboarding, and a late delete would drop keys peers are
//     already sealing to. The panic wipe deletes them, and so does the launch
//     that deletes a condemned identity.
//
// Returns true only when a leftover is confirmed: the delete was refused and a
// read afterwards still hands back a value. A keychain that refuses both is
// unreadable, and reporting it would alarm someone whose phone is only locked.
export async function sweepOrphanedSecrets(): Promise<boolean> {
  const orphanable = Object.values(KEYCHAIN_ITEMS).filter(
    (item) =>
      item !== KEYCHAIN_ITEMS.identity &&
      item !== KEYCHAIN_ITEMS.walletEncryptionKey &&
      !(IDENTITY_PREKEY_ITEMS as readonly string[]).includes(item),
  );
  const deletes = await Promise.allSettled(orphanable.map(deleteSecret));
  if (deletes.every((r) => r.status === "fulfilled")) return false;
  // Something refused, so ask what actually survived it.
  const reads = await Promise.allSettled(orphanable.map(readSecret));
  return reads.some((r) => r.status === "fulfilled" && r.value !== null);
}
