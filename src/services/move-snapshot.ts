// What a transfer carries, how the old phone reads it and how the new one
// installs it.
//
// Every partition and keychain item has an entry below, typed against the panic
// wipe's registry, so a new store does not compile until someone decides
// whether it moves.
//
// The new phone writes in this order, each step read back:
//
//   1. the "receiving" marker, so a crash below is wiped on the next launch
//   2. every partition
//   3. the wallet, under this phone's own file key
//   4. the wallet's secrets
//   5. the identity, last: its presence is what makes a launch treat the phone
//      as set up
//   6. the "committed" marker, then the stores reload
//
// Straight to MMKV, not through store setters: the live stores are empty and
// each setter would persist that emptiness over what arrived.

import { loadIdentity } from "@core/crypto/identity";
import {
  deleteSecret,
  IDENTITY_PREKEY_ITEMS,
  KEYCHAIN_ITEMS,
  readSecret,
  writeSecret,
} from "@core/crypto/keychain";
import type { MoveSection } from "@core/move/move-bundle";
import { x25519 } from "@noble/curves/ed25519.js";
import { equalBytes } from "@noble/curves/utils.js";
import { hexToBytes } from "@noble/hashes/utils.js";
import { useBlockedStore } from "@store/blocked-store";
import {
  dropPendingChatPersistence,
  flushChatPersistence,
  isThreadStorageKey,
  useChatStore,
} from "@store/chat-store";
import { useContactsStore } from "@store/contacts-store";
import { useGeohashBookmarksStore } from "@store/geohash-bookmarks-store";
import { useGroupStore } from "@store/group-store";
import { getStorage } from "@store/mmkv";
import { useNostrKeysStore } from "@store/nostr-keys-store";
import { useOutboxStore } from "@store/outbox-store";
import { DEVICE_SETTINGS, useSettingsStore } from "@store/settings-store";
import { exportWalletState, importWalletState } from "@store/wallet-store";
import { markInstallHadIdentity } from "./install-marker";
import { setMoveMarker } from "./move-marker";
import { MMKV_STORE_IDS } from "./panic-wipe";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";
import { clearCondemnedIdentity } from "./wipe-marker";

type StoreId = (typeof MMKV_STORE_IDS)[number];
type SecretName = keyof typeof KEYCHAIN_ITEMS;

interface MovedPartition {
  // "history": only with the chats. An outbox without its threads would resend
  // messages that appear nowhere.
  carry: "always" | "history";
  // The value to send for `key`, or null to leave the key behind.
  edit?: (key: string, value: string, history: boolean) => string | null;
  reload: () => void;
}

// Edits the state inside a zustand-persisted value and leaves anything else.
function editPersisted(
  value: string,
  edit: (state: Record<string, unknown>) => void,
): string {
  let parsed: unknown;
  try {
    parsed = JSON.parse(value);
  } catch {
    return value;
  }
  if (typeof parsed !== "object" || parsed === null) return value;
  const state = (parsed as { state?: unknown }).state;
  if (typeof state !== "object" || state === null) return value;
  edit(state as Record<string, unknown>);
  return JSON.stringify(parsed);
}

const PARTITIONS: Record<StoreId, MovedPartition | null> = {
  // Rooms and their keys always move. Without history their threads are empty.
  "chat-store": {
    carry: "always",
    edit: (key, value, history) => {
      if (history) return value;
      if (isThreadStorageKey(key)) return null;
      return editPersisted(value, (state) => {
        state.unreadCounts = {};
        state.lastThread = "";
      });
    },
    reload: () => void useChatStore.persist.rehydrate(),
  },
  "blocked-store": {
    carry: "always",
    reload: () => void useBlockedStore.persist.rehydrate(),
  },
  "outbox-store": {
    carry: "history",
    reload: () => void useOutboxStore.persist.rehydrate(),
  },
  // Verification carries over: the keys checked are the keys that arrive.
  "contacts-store": {
    carry: "always",
    reload: () => void useContactsStore.persist.rehydrate(),
  },
  // Notification history of this phone.
  "activity-store": null,
  "settings-store": {
    carry: "always",
    edit: (_key, value) =>
      editPersisted(value, (state) => {
        for (const key of DEVICE_SETTINGS) delete state[key];
      }),
    // A direction change applies on the next launch: `@i18n` pins it when the
    // rehydrated language lands, and the shell's notice says so.
    //
    // Written back once merged: what arrived lacks the device settings, and
    // rehydrating only keeps this phone's in memory, so a relaunch before the
    // next settings write would put them back to their defaults.
    reload: () =>
      void useSettingsStore.persist
        .rehydrate()
        ?.then(() => useSettingsStore.setState({})),
  },
  // Public and gossiped: the mesh brings it back.
  "board-store": null,
  // Private prekeys never leave their phone. The new one publishes a fresh
  // batch, and senders' outboxes retry mail sealed to the old ones.
  "prekey-store": null,
  // Other people's mail, of which other carriers hold copies.
  "courier-store": null,
  "group-store": {
    carry: "always",
    reload: () => useGroupStore.getState().reload(),
  },
  // Read from disk on every call.
  "group-invite-outbox": { carry: "always", reload: () => undefined },
  // Moves with the history it describes, so the new phone does not reopen and
  // re-acknowledge the week its relays replay. Read when the mesh is built,
  // which on the new phone is after the move lands.
  "nostr-processed-events": { carry: "history", reload: () => undefined },
  // Keys learned for the threads that move, so those peers stay reachable.
  "nostr-keys-store": {
    carry: "history",
    reload: () => void useNostrKeysStore.persist.rehydrate(),
  },
  "geohash-bookmarks-store": {
    carry: "always",
    reload: () => void useGeohashBookmarksStore.persist.rehydrate(),
  },
  // A cache, rebuilt on demand.
  "place-names-store": null,
  // Cooldowns on this phone's clock.
  "ring-store": null,
  // This phone's own progress.
  "move-marker": null,
  // Sent by this phone's next mesh start, which a move ends.
  "held-quick-actions": null,
  // The new phone publishes the list once more, which replaces the same one.
  "dm-relay-list": null,
};

const SECRETS: Record<SecretName, "move" | "regenerate"> = {
  identity: "move",
  // Protects a file that stays behind.
  walletEncryptionKey: "regenerate",
  // Nutzaps already locked to it, and kind 10019 still names it.
  walletP2pkKey: "move",
  walletRecoveryPhrase: "move",
  // One-time keys never leave their phone, so the new one mints its own batch.
  localPrekeys: "regenerate",
  // Never leave their phone, as courier prekeys do not: contacts sealing to
  // the old ones are answered with a fresh batch and their outboxes reseal.
  dmPrekeys: "regenerate",
  dmPrekeys2: "regenerate",
  dmPrekeys3: "regenerate",
  dmPrekeys4: "regenerate",
};

const PARTITION_PREFIX = "mmkv:";
const SECRET_PREFIX = "secret:";
const WALLET_SECTION = "wallet";
const IDENTITY_SECTION = `${SECRET_PREFIX}identity`;

const utf8 = new TextEncoder();
const fromUtf8 = new TextDecoder();

function movedPartitions(): [StoreId, MovedPartition][] {
  return (
    Object.entries(PARTITIONS) as [StoreId, MovedPartition | null][]
  ).filter((entry): entry is [StoreId, MovedPartition] => entry[1] !== null);
}

function movedSecrets(): SecretName[] {
  return (Object.keys(SECRETS) as SecretName[]).filter(
    (name) => SECRETS[name] === "move",
  );
}

// The section names a receiver accepts.
export function isKnownSection(name: string): boolean {
  if (name === WALLET_SECTION) return true;
  // Own keys only: "constructor" is a valid section name and `in` would find it.
  const own = (table: object, key: string): boolean =>
    Object.prototype.hasOwnProperty.call(table, key);
  if (name.startsWith(PARTITION_PREFIX)) {
    const id = name.slice(PARTITION_PREFIX.length);
    return own(PARTITIONS, id) && PARTITIONS[id as StoreId] !== null;
  }
  if (name.startsWith(SECRET_PREFIX)) {
    const secret = name.slice(SECRET_PREFIX.length);
    return own(SECRETS, secret) && SECRETS[secret as SecretName] === "move";
  }
  return false;
}

// ---- Old phone ----

// Read after the mesh has stopped, so nothing lands in a store halfway through.
export async function snapshotForMove(
  history: boolean,
): Promise<MoveSection[]> {
  flushChatPersistence();
  const sections: MoveSection[] = [];

  for (const [id, policy] of movedPartitions()) {
    if (policy.carry === "history" && !history) continue;
    const storage = getStorage(id);
    const entries: Record<string, string> = {};
    for (const key of storage.getAllKeys()) {
      const value = storage.getString(key);
      if (value === undefined) continue;
      const sent = policy.edit ? policy.edit(key, value, history) : value;
      if (sent !== null) entries[key] = sent;
    }
    if (Object.keys(entries).length === 0) continue;
    sections.push({
      name: PARTITION_PREFIX + id,
      data: utf8.encode(JSON.stringify(entries)),
    });
  }

  const wallet = await exportWalletState();
  if (wallet !== null) {
    sections.push({ name: WALLET_SECTION, data: utf8.encode(wallet) });
  }

  // The identity is required, and goes last.
  for (const name of movedSecrets()) {
    if (name === "identity") continue;
    const value = await readSecret(KEYCHAIN_ITEMS[name]);
    if (value !== null) {
      sections.push({ name: SECRET_PREFIX + name, data: utf8.encode(value) });
    }
  }
  const identity = await readSecret(KEYCHAIN_ITEMS.identity);
  if (identity === null) throw new Error("move-snapshot-no-identity");
  sections.push({ name: IDENTITY_SECTION, data: utf8.encode(identity) });
  return sections;
}

// ---- New phone ----

export type ApplyFailure = "invalid" | "storage";

export class MoveApplyError extends Error {
  constructor(readonly failure: ApplyFailure) {
    super(`move-apply-${failure}`);
  }
}

// The Noise public key the bundle's identity derives, or null if unparseable.
function identityNoiseKey(raw: string): Uint8Array | null {
  try {
    const parsed = JSON.parse(raw) as { noisePrivHex?: unknown };
    if (typeof parsed.noisePrivHex !== "string") return null;
    const priv = hexToBytes(parsed.noisePrivHex);
    return priv.length === 32 ? x25519.getPublicKey(priv) : null;
  } catch {
    return null;
  }
}

function parseEntries(data: Uint8Array): Record<string, string> | null {
  try {
    const parsed: unknown = JSON.parse(fromUtf8.decode(data));
    if (typeof parsed !== "object" || parsed === null) return null;
    const entries = parsed as Record<string, unknown>;
    for (const value of Object.values(entries)) {
      if (typeof value !== "string") return null;
    }
    return entries as Record<string, string>;
  } catch {
    return null;
  }
}

// Throws if a panic wipe began since `generation`: a watch can start one while
// the transfer is saving.
function assertNotWiped(generation: number): void {
  if (!isCurrentWipeGeneration(generation)) throw new MoveApplyError("storage");
}

async function writeAndVerify(
  item: (typeof KEYCHAIN_ITEMS)[SecretName],
  value: string,
  generation: number,
): Promise<void> {
  assertNotWiped(generation);
  await writeSecret(item, value);
  if (!isCurrentWipeGeneration(generation)) {
    // The wipe's delete may have run before this write landed.
    await deleteSecret(item);
    throw new MoveApplyError("storage");
  }
  if ((await readSecret(item)) !== value) {
    throw new MoveApplyError("storage");
  }
}

// `senderNoiseKey` is the static key the old phone proved in the handshake. The
// identity must be its private half. Throws MoveApplyError, leaving whatever it
// wrote under the "receiving" marker for the caller to wipe.
export async function applyMove(
  sections: Map<string, Uint8Array>,
  senderNoiseKey: Uint8Array,
): Promise<string> {
  const generation = currentWipeGeneration();
  for (const name of sections.keys()) {
    if (!isKnownSection(name)) throw new MoveApplyError("invalid");
  }
  const identityData = sections.get(IDENTITY_SECTION);
  if (identityData === undefined) throw new MoveApplyError("invalid");
  const identityRaw = fromUtf8.decode(identityData);
  const noiseKey = identityNoiseKey(identityRaw);
  if (noiseKey === null || !equalBytes(noiseKey, senderNoiseKey)) {
    throw new MoveApplyError("invalid");
  }
  const partitions: [StoreId, Record<string, string>][] = [];
  for (const [id] of movedPartitions()) {
    const data = sections.get(PARTITION_PREFIX + id);
    if (data === undefined) continue;
    const entries = parseEntries(data);
    if (entries === null) throw new MoveApplyError("invalid");
    partitions.push([id, entries]);
  }

  try {
    setMoveMarker("receiving");
    // A throttled write still in flight would land over what arrives.
    dropPendingChatPersistence();
    for (const [id, entries] of partitions) {
      const storage = getStorage(id);
      storage.clearAll();
      for (const [key, value] of Object.entries(entries)) {
        storage.set(key, value);
      }
      for (const [key, value] of Object.entries(entries)) {
        if (storage.getString(key) !== value) {
          throw new MoveApplyError("storage");
        }
      }
    }

    const wallet = sections.get(WALLET_SECTION);
    if (wallet !== undefined) await importWalletState(fromUtf8.decode(wallet));

    for (const name of movedSecrets()) {
      if (name === "identity") continue;
      const data = sections.get(SECRET_PREFIX + name);
      if (data !== undefined) {
        await writeAndVerify(
          KEYCHAIN_ITEMS[name],
          fromUtf8.decode(data),
          generation,
        );
      }
    }
    // Any prekeys here belong to an earlier identity, a condemned one whose
    // delete was refused, and the arriving identity must not hand them out:
    // that would link the two.
    await Promise.all(IDENTITY_PREKEY_ITEMS.map(deleteSecret));
    await writeAndVerify(KEYCHAIN_ITEMS.identity, identityRaw, generation);
  } catch (error) {
    if (error instanceof MoveApplyError) throw error;
    throw new MoveApplyError("storage");
  }

  const identity = await loadIdentity().catch(() => null);
  if (identity === null || !equalBytes(identity.noiseStaticPubKey, noiseKey)) {
    throw new MoveApplyError("storage");
  }
  assertNotWiped(generation);
  // A condemned identity from an earlier refused wipe is overwritten now, and
  // this install owns the one that arrived.
  clearCondemnedIdentity();
  markInstallHadIdentity();
  setMoveMarker("committed");
  for (const [, policy] of movedPartitions()) policy.reload();
  return identity.peerID;
}
