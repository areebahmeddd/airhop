// Private groups this device belongs to: metadata, roster, and the current
// epoch's symmetric key. Persisted to MMKV (wiped on panic, since the epoch key
// decrypts every group message). The chat itself lives in chat-store under the
// virtual channel `group:<groupID hex>`.
//
// State arrives two ways: our own groups (we are the creator) via upsertLocal,
// and groups we are invited to via a creator-signed GroupStatePayload the caller
// has already verified. An invite waits in `invites` until the user joins
// (acceptInvite) or declines it, so nobody can put us in a group unasked. A
// newer epoch replaces an older one, and the key it replaces is kept for
// RETIRED_KEY_TTL_MS to open copies sealed before the change, never to seal.

import {
  type BitchatGroup,
  type GroupMember,
  type GroupStatePayload,
} from "@core/mesh/rooms/group-protocol";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { create } from "zustand";
import { getStorage } from "./mmkv";

interface StoredMember {
  fingerprint: string;
  signingKey: string; // hex
  nickname: string;
  nostrPubkey?: string; // 64 hex x-only, from the signed routing map
}
export interface StoredGroup {
  groupID: string; // hex
  name: string;
  epoch: number;
  members: StoredMember[];
  creatorFingerprint: string;
  // Kept so a co-admin's state still verifies against what we pin, and so a
  // state we re-sign does not demote anyone.
  adminFingerprints?: string[];
  crewModeEnabled?: boolean;
  key: string; // hex epoch key
  retired?: RetiredKey[];
}

// The key of an epoch the group has moved past, stamped when this device
// left it.
interface RetiredKey {
  epoch: number;
  key: string; // hex
  retiredAt: number;
}

interface StoredInvite extends StoredGroup {
  receivedAtMs: number;
  // The 16-hex peer the invite came from, authenticated by its session or
  // its Nostr route. The roster's creator is only what the state claims.
  invitedBy?: string;
}

export interface RuntimeGroup extends BitchatGroup {
  key: Uint8Array;
}

interface GroupState {
  groups: StoredGroup[];
  // Groups the user left or declined, each with the epoch it was at then. The
  // creator is never told, so its next key rotation would otherwise bring the
  // group back as "you were added", and a copy of the same invite arriving by
  // its other route would ask again.
  left: Record<string, number>;
  // The names of groups whose creator removed us, for the thread kept as a
  // record: the group itself is gone with its key. Dropped with the thread.
  removedNames: Record<string, string>;
  invites: StoredInvite[];
  upsertLocal: (group: BitchatGroup, key: Uint8Array) => void;
  upsertFromState: (payload: GroupStatePayload) => void;
  // Holds a verified state as an invite, or updates the one held. Null when
  // refused (another creator, or an older epoch); otherwise the invites the
  // cap pushed out, whose rows the caller removes. A contact's invites are not
  // held to the per-inviter share.
  addInvite: (
    payload: GroupStatePayload,
    opts: { invitedBy: string; fromContact: boolean },
  ) => string[] | null;
  invite: (groupIDHex: string) => RuntimeGroup | undefined;
  acceptInvite: (groupIDHex: string) => boolean;
  get: (groupIDHex: string) => RuntimeGroup | undefined;
  // The key of an older epoch this device left within RETIRED_KEY_TTL_MS, to
  // open a message sealed before a roster change. Never used to seal.
  retiredKey: (groupIDHex: string, epoch: number) => Uint8Array | undefined;
  // A member's Nostr route learned from a binding their own post proved, for
  // a member the roster gives none. Never replaces one.
  setMemberNostrKey: (
    groupIDHex: string,
    fingerprint: string,
    nostrPubkeyHex: string,
  ) => void;
  getByID: (groupID: Uint8Array) => RuntimeGroup | undefined;
  nameForChannel: (channel: string) => string | undefined;
  remove: (groupIDHex: string) => void;
  // `throughEpoch` covers a removal, whose state is newer than the group held:
  // anything up to it is a copy from before we were dropped.
  leave: (groupIDHex: string, throughEpoch?: number) => void;
  // Left as `leave` leaves, keeping the name for the thread that stays.
  markRemoved: (groupIDHex: string, throughEpoch: number) => void;
  hasLeft: (groupIDHex: string) => boolean;
  // Whether a state for a group we left is one we already turned down: no
  // newer than the epoch we left at. A re-add rotates the key, so it is newer.
  leftAtOrAfter: (groupIDHex: string, epoch: number) => boolean;
  // Re-reads disk after a transfer wrote underneath the store.
  reload: () => void;
  clearAll: () => void;
}

const STORAGE_ID = "group-store";
const STORAGE_KEY = "groups";
const LEFT_KEY = "left";
const REMOVED_NAMES_KEY = "removed-names";
const INVITES_KEY = "invites";
// Newest kept. Anyone who completes a handshake can invite us, so the list is
// bounded however many arrive, and one inviter holds only a few of its places:
// pushing out someone else's invite then takes seven identities, not one.
const MAX_INVITES = 20;
const MAX_INVITES_PER_INVITER = 3;
// How long a replaced epoch key still opens messages: the 24 h bitchat-ios
// keeps a group post in its outbox, the longest a copy sealed before the
// change can still arrive (relay, offline queue, a member who missed the
// update). The sender must be on the current roster all the same.
export const RETIRED_KEY_TTL_MS = 24 * 60 * 60 * 1000;
// Every roster change rotates the key, so one burst of invites retires one key
// per member; the age limit is the real bound.
const MAX_RETIRED_KEYS = 64;
const storage = getStorage(STORAGE_ID);

function toStoredMember(m: GroupMember): StoredMember {
  return {
    fingerprint: m.fingerprint,
    signingKey: bytesToHex(m.signingKey),
    nickname: m.nickname,
    ...(m.nostrPubkeyHex !== undefined && { nostrPubkey: m.nostrPubkeyHex }),
  };
}

function toStored(group: BitchatGroup, key: Uint8Array): StoredGroup {
  return {
    groupID: bytesToHex(group.groupID),
    name: group.name,
    epoch: group.epoch,
    members: group.members.map(toStoredMember),
    creatorFingerprint: group.creatorFingerprint,
    ...(group.adminFingerprints !== undefined && {
      adminFingerprints: [...group.adminFingerprints],
    }),
    ...(group.crewModeEnabled === true && { crewModeEnabled: true }),
    key: bytesToHex(key),
  };
}

function toRuntime(g: StoredGroup): RuntimeGroup {
  return {
    groupID: hexToBytes(g.groupID),
    name: g.name,
    epoch: g.epoch,
    members: g.members.map((m) => ({
      fingerprint: m.fingerprint,
      signingKey: hexToBytes(m.signingKey),
      nickname: m.nickname,
      ...(m.nostrPubkey !== undefined && { nostrPubkeyHex: m.nostrPubkey }),
    })),
    creatorFingerprint: g.creatorFingerprint,
    ...(g.adminFingerprints !== undefined && {
      adminFingerprints: [...g.adminFingerprints],
    }),
    ...(g.crewModeEnabled === true && { crewModeEnabled: true }),
    key: hexToBytes(g.key),
  };
}

function loadLeft(): Record<string, number> {
  const raw = storage.getString(LEFT_KEY);
  if (raw === undefined) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed !== null &&
      typeof parsed === "object" &&
      !Array.isArray(parsed)
      ? (parsed as Record<string, number>)
      : {};
  } catch {
    return {};
  }
}

function loadRemovedNames(): Record<string, string> {
  const raw = storage.getString(REMOVED_NAMES_KEY);
  if (raw === undefined) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    return parsed !== null &&
      typeof parsed === "object" &&
      !Array.isArray(parsed)
      ? (parsed as Record<string, string>)
      : {};
  } catch {
    return {};
  }
}

function loadInvites(): StoredInvite[] {
  const raw = storage.getString(INVITES_KEY);
  if (raw === undefined) return [];
  try {
    return (JSON.parse(raw) as StoredInvite[]).filter(
      (i) => creatorKeyOf(i) !== undefined,
    );
  } catch {
    return [];
  }
}

function stateToStored(payload: GroupStatePayload): StoredGroup {
  return toStored(
    {
      groupID: payload.groupID,
      name: payload.name,
      epoch: payload.epoch,
      members: payload.members,
      creatorFingerprint: payload.creatorFingerprint,
      adminFingerprints: payload.adminFingerprints,
      crewModeEnabled: payload.crewModeEnabled,
    },
    payload.key,
  );
}

// Whether `entry` may replace `existing`: the same creator under the same key,
// at an epoch no older.
function supersedes(entry: StoredGroup, existing: StoredGroup): boolean {
  return (
    entry.epoch >= existing.epoch &&
    entry.creatorFingerprint === existing.creatorFingerprint &&
    creatorKeyOf(entry) === creatorKeyOf(existing)
  );
}

// `abs` also ends a retirement stamped ahead of a clock later set back.
function liveRetired(g: StoredGroup, now: number): RetiredKey[] {
  return (g.retired ?? []).filter(
    (r) => Math.abs(now - r.retiredAt) <= RETIRED_KEY_TTL_MS,
  );
}

// What `entry` keeps of the keys `existing` held: a newer epoch retires the
// current key, and a same-epoch replacement (two rotations racing) keeps no
// copy of the losing one.
function withRetired(
  entry: StoredGroup,
  existing: StoredGroup | undefined,
  now: number,
): StoredGroup {
  if (existing === undefined) return entry;
  const kept = liveRetired(existing, now).filter(
    (r) => r.epoch !== existing.epoch,
  );
  if (entry.epoch > existing.epoch) {
    kept.push({ epoch: existing.epoch, key: existing.key, retiredAt: now });
  }
  const retired = kept.slice(-MAX_RETIRED_KEYS);
  return retired.length > 0
    ? { ...entry, retired }
    : { ...entry, retired: undefined };
}

function creatorKeyOf(g: StoredGroup): string | undefined {
  return g.members.find((m) => m.fingerprint === g.creatorFingerprint)
    ?.signingKey;
}

// What was written is re-checked on the way back in, since it is the one input
// put() never saw: one entry per group, the newest epoch, and a creator who is
// in its own roster.
function load(): StoredGroup[] {
  const raw = storage.getString(STORAGE_KEY);
  if (raw === undefined) return [];
  let parsed: StoredGroup[];
  try {
    parsed = JSON.parse(raw) as StoredGroup[];
  } catch {
    return [];
  }
  const byID = new Map<string, StoredGroup>();
  for (const g of parsed) {
    if (creatorKeyOf(g) === undefined) continue;
    const kept = byID.get(g.groupID);
    if (kept === undefined || g.epoch > kept.epoch) byID.set(g.groupID, g);
  }
  // Expired keys go at launch too, since a quiet group never asks for one.
  const now = Date.now();
  return [...byID.values()].map((g) => {
    const retired = liveRetired(g, now);
    return retired.length > 0
      ? { ...g, retired }
      : { ...g, retired: undefined };
  });
}

export const useGroupStore = create<GroupState>((set, get) => {
  function persist(groups: StoredGroup[]): void {
    if (groups.length === 0) storage.remove(STORAGE_KEY);
    else storage.set(STORAGE_KEY, JSON.stringify(groups));
  }

  function put(entry: StoredGroup): void {
    set((state) => {
      const existing = state.groups.find((g) => g.groupID === entry.groupID);
      // An older epoch is ignored: the newest key and roster win. And a group
      // keeps the creator it was created with.
      //
      // The epoch guard above orders updates but says nothing about who is
      // allowed to make them, and the caller only checks that a state is signed
      // by the creator it names, which an attacker satisfies by naming
      // themselves. groupID and epoch travel in cleartext in every group
      // message, so both are free to read off the air: anyone could send a
      // self-signed state for a known groupID at a higher epoch and replace the
      // key, the roster and the creator in one step. Members would then encrypt
      // to a key the attacker holds, while the real group silently stopped
      // seeing them.
      //
      // Pinning here rather than at the call site because this is the last
      // point every path goes through, local and remote alike.
      if (existing !== undefined && !supersedes(entry, existing)) return state;
      const groups = [
        ...state.groups.filter((g) => g.groupID !== entry.groupID),
        withRetired(entry, existing, Date.now()),
      ];
      persist(groups);
      return { groups };
    });
  }

  function persistLeft(left: Record<string, number>): void {
    if (Object.keys(left).length === 0) storage.remove(LEFT_KEY);
    else storage.set(LEFT_KEY, JSON.stringify(left));
  }

  function setInvites(invites: StoredInvite[]): void {
    if (invites.length === 0) storage.remove(INVITES_KEY);
    else storage.set(INVITES_KEY, JSON.stringify(invites));
    set({ invites });
  }

  function setRemovedNames(removedNames: Record<string, string>): void {
    if (Object.keys(removedNames).length === 0) {
      storage.remove(REMOVED_NAMES_KEY);
    } else {
      storage.set(REMOVED_NAMES_KEY, JSON.stringify(removedNames));
    }
    set({ removedNames });
  }

  function forgetRemovedName(groupIDHex: string): void {
    if (get().removedNames[groupIDHex] === undefined) return;
    const { [groupIDHex]: _forgotten, ...rest } = get().removedNames;
    setRemovedNames(rest);
  }

  function forgetLeft(groupIDHex: string): void {
    forgetRemovedName(groupIDHex);
    if (!get().hasLeft(groupIDHex)) return;
    const { [groupIDHex]: _forgotten, ...left } = get().left;
    persistLeft(left);
    set({ left });
  }

  return {
    groups: load(),
    left: loadLeft(),
    removedNames: loadRemovedNames(),
    invites: loadInvites(),

    upsertLocal(group, key) {
      put(toStored(group, key));
    },

    // An accepted state is the creator adding us, including back into a group
    // we once left.
    upsertFromState(payload) {
      const groupIDHex = bytesToHex(payload.groupID);
      forgetLeft(groupIDHex);
      // A route learned from a member's own post outlives a state that
      // carries none for them, as bitchat-ios keeps it.
      const known = new Map(
        (get().groups.find((g) => g.groupID === groupIDHex)?.members ?? [])
          .filter((m) => m.nostrPubkey !== undefined)
          .map((m) => [m.fingerprint, m.nostrPubkey]),
      );
      const entry = stateToStored(payload);
      put({
        ...entry,
        members: entry.members.map((m) =>
          m.nostrPubkey === undefined && known.has(m.fingerprint)
            ? { ...m, nostrPubkey: known.get(m.fingerprint) }
            : m,
        ),
      });
    },

    addInvite(payload, opts) {
      const entry = stateToStored(payload);
      const existing = get().invites.find((i) => i.groupID === entry.groupID);
      if (existing !== undefined && !supersedes(entry, existing)) return null;
      const all = [
        ...get().invites.filter((i) => i.groupID !== entry.groupID),
        {
          ...entry,
          receivedAtMs: existing?.receivedAtMs ?? Date.now(),
          invitedBy: opts.invitedBy,
        },
      ];
      const overShare = new Set(
        opts.fromContact
          ? []
          : all
              .filter((i) => i.invitedBy === opts.invitedBy)
              .slice(0, -MAX_INVITES_PER_INVITER)
              .map((i) => i.groupID),
      );
      const kept = all.filter((i) => !overShare.has(i.groupID));
      setInvites(kept.slice(-MAX_INVITES));
      return [
        ...overShare,
        ...kept.slice(0, -MAX_INVITES).map((i) => i.groupID),
      ];
    },

    invite(groupIDHex) {
      const i = get().invites.find((x) => x.groupID === groupIDHex);
      return i !== undefined ? toRuntime(i) : undefined;
    },

    acceptInvite(groupIDHex) {
      const invite = get().invites.find((i) => i.groupID === groupIDHex);
      if (invite === undefined) return false;
      // Held before the invite goes, so no moment reads as neither: an open
      // thread takes that for a removal.
      const { receivedAtMs: _received, invitedBy: _by, ...group } = invite;
      put(group);
      forgetLeft(groupIDHex);
      setInvites(get().invites.filter((i) => i.groupID !== groupIDHex));
      return true;
    },

    get(groupIDHex) {
      const g = get().groups.find((x) => x.groupID === groupIDHex);
      return g !== undefined ? toRuntime(g) : undefined;
    },

    retiredKey(groupIDHex, epoch) {
      const g = get().groups.find((x) => x.groupID === groupIDHex);
      if (g === undefined) return undefined;
      const r = liveRetired(g, Date.now()).find((k) => k.epoch === epoch);
      return r !== undefined ? hexToBytes(r.key) : undefined;
    },

    setMemberNostrKey(groupIDHex, fingerprint, nostrPubkeyHex) {
      set((state) => {
        let changed = false;
        const groups = state.groups.map((g) => {
          if (g.groupID !== groupIDHex) return g;
          const members = g.members.map((m) => {
            if (m.fingerprint !== fingerprint || m.nostrPubkey !== undefined) {
              return m;
            }
            changed = true;
            return { ...m, nostrPubkey: nostrPubkeyHex };
          });
          return { ...g, members };
        });
        if (!changed) return state;
        persist(groups);
        return { groups };
      });
    },

    getByID(groupID) {
      return get().get(bytesToHex(groupID));
    },

    nameForChannel(channel) {
      if (!channel.startsWith("group:")) return undefined;
      const id = channel.slice("group:".length);
      return (
        get().groups.find((g) => g.groupID === id)?.name ??
        get().invites.find((i) => i.groupID === id)?.name ??
        get().removedNames[id]
      );
    },

    remove(groupIDHex) {
      set((state) => {
        const groups = state.groups.filter((g) => g.groupID !== groupIDHex);
        persist(groups);
        return { groups };
      });
    },

    // Declining an invite is leaving too, so the creator's next rotation does
    // not ask again. So is being removed.
    leave(groupIDHex, throughEpoch = -1) {
      const epoch = Math.max(
        throughEpoch,
        (
          get().groups.find((g) => g.groupID === groupIDHex) ??
          get().invites.find((i) => i.groupID === groupIDHex)
        )?.epoch ?? -1,
      );
      get().remove(groupIDHex);
      if (get().invites.some((i) => i.groupID === groupIDHex)) {
        setInvites(get().invites.filter((i) => i.groupID !== groupIDHex));
      }
      const left = {
        ...get().left,
        [groupIDHex]: Math.max(epoch, get().left[groupIDHex] ?? -1),
      };
      persistLeft(left);
      set({ left });
      forgetRemovedName(groupIDHex);
    },

    markRemoved(groupIDHex, throughEpoch) {
      const name = get().groups.find((g) => g.groupID === groupIDHex)?.name;
      get().leave(groupIDHex, throughEpoch);
      if (name !== undefined) {
        setRemovedNames({ ...get().removedNames, [groupIDHex]: name });
      }
    },

    hasLeft(groupIDHex) {
      return get().left[groupIDHex] !== undefined;
    },

    leftAtOrAfter(groupIDHex, epoch) {
      const leftAt = get().left[groupIDHex];
      return leftAt !== undefined && epoch <= leftAt;
    },

    reload() {
      set({
        groups: load(),
        left: loadLeft(),
        removedNames: loadRemovedNames(),
        invites: loadInvites(),
      });
    },

    clearAll() {
      set({ groups: [], left: {}, removedNames: {}, invites: [] });
      storage.remove(STORAGE_KEY);
      storage.remove(LEFT_KEY);
      storage.remove(REMOVED_NAMES_KEY);
      storage.remove(INVITES_KEY);
    },
  };
});

// The virtual chat channel for a group.
export function groupChannel(groupIDHex: string): string {
  return `group:${groupIDHex}`;
}
