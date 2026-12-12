// One-time prekey stores for forward-secret asynchronous first contact.
//
// Two halves, as bitchat splits them:
//
//   LocalPrekeyStore: our own one-time Curve25519 private prekeys. We publish
//   their public halves in a signed bundle (0x24); a sender seals courier mail
//   to one, and we open it with the matching private key, then consume it.
//   Consumed keys are kept for a grace window so in-flight envelopes still open
//   before the key is dropped, giving forward secrecy. A key nobody uses is
//   retired after a month, so a phone taken later opens no mail sealed to it
//   long ago.
//
//   PeerPrekeyStore: verified bundles from other peers. When we courier mail to
//   a peer we hold a bundle for, we assign one of their unused prekeys and seal
//   to it instead of their long-lived static key.
//
// The private prekeys live in one keychain item. Forward secrecy rests on a
// dropped key being gone, and MMKV appends, so a deleted value lingers in its
// file until a rewrite. Peer bundles are public and stay in MMKV. Both are
// wiped on panic.

import { x25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import { getStorage } from "@store/mmkv";
import {
  KEYCHAIN_ITEMS,
  readSecretSync,
  writeSecretSync,
} from "../../crypto/keychain";
import { base64ToBytes, bytesToBase64 } from "../../encoding/base64";
import {
  PREKEY_MAX_PREKEYS,
  signPrekeyBundle,
  type Prekey,
  type PrekeyBundle,
} from "../wire/prekey-bundle";

// Keep a used prekey's private key this long after consumption so a second
// in-flight envelope sealed to it still opens (bitchat's consumed-grace window).
const CONSUMED_GRACE_MS = 48 * 60 * 60 * 1000;
// At most one batch of consumed keys is kept, whatever their age. Anyone
// holding our public bundle can spend prekeys at will, and every one kept
// grows a keychain value some platforms cap near 2 KiB. bitchat-ios keeps
// every consumed key for the grace window; this cap is Airhop's.
const MAX_CONSUMED = PREKEY_MAX_PREKEYS;
// Cap on stored peer bundles (sender-controlled volume via gossip).
const MAX_PEERS = 200;
// The oldest bundle a message is sealed to. Past it the owner may have retired
// the prekey, so the envelope would be dropped unread; the static-key seal
// always opens. bitchat-ios's limit.
const MAX_BUNDLE_AGE_FOR_SEALING_MS = 7 * 24 * 60 * 60 * 1000;
// How far ahead of our clock a bundle may be dated. "Newer" is judged by that
// date and bundles are persisted, so one stamped far ahead would shut out every
// genuine one after it. bitchat-ios's allowance.
const MAX_FUTURE_SKEW_MS = 5 * 60 * 1000;
// Our own bundle is re-dated well inside that age, so a quiet pool is still
// sealed to: without it senders would fall back to the static seal and lose
// forward secrecy after a week.
const BUNDLE_REDATE_MS = 3 * 24 * 60 * 60 * 1000;
// An unused key leaves the bundle this long after it was made.
const LISTED_MS = 30 * 24 * 60 * 60 * 1000;
// And still opens for this long after. Re-dating means the last bundle to list
// it can be dated the day it left, a sender may seal to that bundle for
// MAX_BUNDLE_AGE_FOR_SEALING_MS, and the envelope then travels for up to a
// day (ENVELOPE_TTL_MS and its slack).
const RETIRED_GRACE_MS = MAX_BUNDLE_AGE_FOR_SEALING_MS + 25 * 60 * 60 * 1000;

// Blob layout, big-endian: nextId u32, generatedAt u64, then one 52-byte
// record per key: id u32, private key (32), createdAt u64, consumedAt u64 (0
// while unused). Public keys are derived on load.
const HEADER_BYTES = 12;
const RECORD_BYTES = 52;

// Time since a key was spent. One further ahead than the bundle skew allowance
// is no live window but a clock stepped back, and counts as infinitely old so a
// spent key cannot outlive the step; a smaller gap counts as none, as on
// bitchat-ios. Unused keys are restamped instead (see prune).
function elapsed(stamp: number, now: number): number {
  const delta = now - stamp;
  if (delta >= 0) return delta;
  return -delta > MAX_FUTURE_SKEW_MS ? Infinity : 0;
}

interface LocalPrekey {
  id: number;
  priv: Uint8Array;
  pub: Uint8Array;
  createdAt: number;
}
interface ConsumedPrekey extends LocalPrekey {
  consumedAt: number;
}
// `prekeys` are published; `retired` are past LISTED_MS, unused and still
// openable, never more than one batch, since all were published together when
// the oldest left.
interface LocalState {
  nextId: number;
  generatedAt: number;
  prekeys: LocalPrekey[];
  retired: LocalPrekey[];
  consumed: ConsumedPrekey[];
}

// Where the blob lives. The keychain in the app; a test passes its own.
export interface PrekeySecretSlot {
  // Null when absent; throws when the keychain cannot be read.
  read(): string | null;
  write(value: string): void;
}

const KEYCHAIN_SLOT: PrekeySecretSlot = {
  read: () => readSecretSync(KEYCHAIN_ITEMS.localPrekeys),
  write: (value) => writeSecretSync(KEYCHAIN_ITEMS.localPrekeys, value),
};

function emptyState(): LocalState {
  return { nextId: 1, generatedAt: 0, prekeys: [], retired: [], consumed: [] };
}

function encodeState(state: LocalState): string {
  const records = [
    ...state.prekeys.map((p) => ({ ...p, consumedAt: 0 })),
    ...state.retired.map((p) => ({ ...p, consumedAt: 0 })),
    ...state.consumed,
  ];
  const out = new Uint8Array(HEADER_BYTES + records.length * RECORD_BYTES);
  const view = new DataView(out.buffer);
  view.setUint32(0, state.nextId >>> 0, false);
  view.setBigUint64(4, BigInt(state.generatedAt), false);
  records.forEach((r, i) => {
    const off = HEADER_BYTES + i * RECORD_BYTES;
    view.setUint32(off, r.id >>> 0, false);
    out.set(r.priv, off + 4);
    view.setBigUint64(off + 36, BigInt(r.createdAt), false);
    view.setBigUint64(off + 44, BigInt(r.consumedAt), false);
  });
  return bytesToBase64(out);
}

// Null for a blob that does not parse, which is then replaced: keys that
// cannot be read are lost either way. A time a year ahead of the clock is no
// record this store wrote, while one a little ahead is a clock set back. An
// unused key comes back published, and the next `ensure` retires it if due.
function decodeState(blob: string, now: number): LocalState | null {
  const ceiling = now + 365 * 24 * 60 * 60 * 1000;
  let bytes: Uint8Array;
  try {
    bytes = base64ToBytes(blob);
  } catch {
    return null;
  }
  if (
    bytes.length < HEADER_BYTES ||
    (bytes.length - HEADER_BYTES) % RECORD_BYTES !== 0
  ) {
    return null;
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  const state: LocalState = {
    nextId: view.getUint32(0, false),
    generatedAt: Number(view.getBigUint64(4, false)),
    prekeys: [],
    retired: [],
    consumed: [],
  };
  for (let off = HEADER_BYTES; off < bytes.length; off += RECORD_BYTES) {
    const priv = bytes.slice(off + 4, off + 36);
    const createdAt = Number(view.getBigUint64(off + 36, false));
    const consumedAt = Number(view.getBigUint64(off + 44, false));
    if (createdAt === 0 || createdAt > ceiling || consumedAt > ceiling) {
      return null;
    }
    const record = {
      id: view.getUint32(off, false),
      priv,
      pub: x25519.getPublicKey(priv),
      createdAt,
    };
    if (consumedAt === 0) state.prekeys.push(record);
    else state.consumed.push({ ...record, consumedAt });
  }
  return state;
}

export class LocalPrekeyStore {
  // Null while the keychain cannot be read, as before first unlock on an iOS
  // relaunch. The store then holds no prekeys and mints none: minting would
  // overwrite the keys peers are already sealing mail to. Reads are retried
  // on every use.
  private state: LocalState | null = null;
  // Set when a write failed, so the next change tries it again.
  private unsaved = false;

  constructor(private readonly slot: PrekeySecretSlot = KEYCHAIN_SLOT) {
    this.load();
  }

  private load(): LocalState | null {
    if (this.state !== null) return this.state;
    let blob: string | null;
    try {
      blob = this.slot.read();
    } catch {
      return null;
    }
    this.state =
      (blob === null ? null : decodeState(blob, Date.now())) ?? emptyState();
    this.ensure();
    return this.state;
  }

  private persist(): void {
    if (this.state === null) return;
    try {
      this.slot.write(encodeState(this.state));
      this.unsaved = false;
    } catch {
      // Kept in memory and retried on the next change; the pool stays usable.
      this.unsaved = true;
    }
  }

  // Ensure the pool holds a full batch of unused prekeys, retiring the ones
  // past LISTED_MS and generating fresh Curve25519 keypairs in their place.
  // Bumps generatedAt when the pool changes so a freshly built bundle
  // supersedes older copies for our noise key, and every BUNDLE_REDATE_MS,
  // well before senders stop sealing to it.
  private ensure(): void {
    const state = this.state;
    if (state === null) return;
    const now = Date.now();
    const pruned = this.prune(state, now);
    let minted = false;
    while (state.prekeys.length < PREKEY_MAX_PREKEYS) {
      const priv = crypto.getRandomValues(new Uint8Array(32));
      state.prekeys.push({
        id: state.nextId,
        priv,
        pub: x25519.getPublicKey(priv),
        createdAt: now,
      });
      state.nextId = (state.nextId + 1) >>> 0 || 1;
      minted = true;
    }
    const stale = now - state.generatedAt > BUNDLE_REDATE_MS;
    if (minted || stale) {
      state.generatedAt = Math.max(now, state.generatedAt + 1);
    }
    if (minted || stale || pruned || this.unsaved) this.persist();
  }

  // A signed bundle over our current unused prekeys, for broadcast/gossip.
  // Null while the keychain is unreadable.
  buildBundle(
    noiseStaticPubKey: Uint8Array,
    signingPrivKey: Uint8Array,
  ): PrekeyBundle | null {
    const state = this.load();
    if (state === null) return null;
    this.ensure();
    const prekeys: Prekey[] = state.prekeys
      .slice(0, PREKEY_MAX_PREKEYS)
      .map((p) => ({ id: p.id, publicKey: p.pub }));
    if (prekeys.length === 0) return null;
    return signPrekeyBundle(
      {
        noiseStaticPublicKey: noiseStaticPubKey,
        prekeys,
        generatedAt: state.generatedAt,
      },
      signingPrivKey,
    );
  }

  // The private key for a prekey id, from the live pool or, inside their grace
  // windows, the retired and consumed sets.
  privForId(id: number, now: number = Date.now()): Uint8Array | null {
    const state = this.load();
    if (state === null) return null;
    const unused =
      state.prekeys.find((p) => p.id === id) ??
      state.retired.find((p) => p.id === id);
    if (unused !== undefined) {
      return now - unused.createdAt > LISTED_MS + RETIRED_GRACE_MS
        ? null
        : unused.priv;
    }
    const spent = state.consumed.find((p) => p.id === id);
    if (
      spent === undefined ||
      elapsed(spent.consumedAt, now) > CONSUMED_GRACE_MS
    ) {
      return null;
    }
    return spent.priv;
  }

  // Mark a prekey used: move it to the grace window and replenish the pool.
  // A retired key opened once is spent too, which only shortens how long it
  // opens. True only when a published key was spent, since only then has the
  // bundle changed.
  consume(id: number): boolean {
    const state = this.load();
    if (state === null) return false;
    const now = Date.now();
    const live = state.prekeys.findIndex((p) => p.id === id);
    const from = live >= 0 ? state.prekeys : state.retired;
    const idx = live >= 0 ? live : from.findIndex((p) => p.id === id);
    if (idx < 0) return false;
    const [used] = from.splice(idx, 1);
    state.consumed.push({ ...used, consumedAt: now });
    this.prune(state, now);
    this.persist();
    this.ensure();
    return live >= 0;
  }

  // Retire published keys past LISTED_MS, drop retired and consumed keys past
  // their grace, and keep at most the newest batch of the consumed.
  //
  // An unused key stamped ahead of the clock predates a clock set back.
  // Senders may have sealed to it, so its retention restarts from the step
  // rather than the key being dropped.
  private prune(state: LocalState, now: number): boolean {
    let restamped = false;
    for (const p of state.prekeys) {
      if (p.createdAt > now) {
        p.createdAt = now;
        restamped = true;
      }
    }
    for (const p of state.retired) {
      if (p.createdAt > now - LISTED_MS) {
        p.createdAt = now - LISTED_MS;
        restamped = true;
      }
    }
    const listed = (p: LocalPrekey): boolean => now - p.createdAt < LISTED_MS;
    const due = state.prekeys.filter((p) => !listed(p));
    state.prekeys = state.prekeys.filter(listed);
    const retired = [...state.retired, ...due].filter(
      (p) => now - p.createdAt <= LISTED_MS + RETIRED_GRACE_MS,
    );
    const consumed = state.consumed
      .filter((p) => elapsed(p.consumedAt, now) <= CONSUMED_GRACE_MS)
      .slice(-MAX_CONSUMED);
    const changed =
      restamped ||
      due.length > 0 ||
      retired.length !== state.retired.length + due.length ||
      consumed.length !== state.consumed.length;
    state.retired = retired;
    state.consumed = consumed;
    return changed;
  }
}

interface StoredPeerBundle {
  generatedAt: number;
  prekeys: { id: number; pub: string }[]; // pub hex
  usedIds: number[];
  // Message ID to the prekey it was sealed to, so every re-seal of one message
  // spends the same prekey. Each ID is assigned once and only IDs the bundle
  // still offers are kept, so this never outgrows the bundle.
  assignments?: Record<string, number>;
  receivedAt: number;
  // The owner's signing key the bundle verified under, hex. A seal to a
  // prekey is Noise X to that prekey alone, so this key decides who reads the
  // mail. A record without one was not checked against a proven key, and is
  // never sealed to.
  signingKey?: string;
}

export class PeerPrekeyStore {
  private readonly storage;
  private readonly key = "peers";
  private peers: Record<string, StoredPeerBundle>;

  constructor(mmkvId = "prekey-store") {
    this.storage = getStorage(mmkvId);
    this.peers = this.load();
  }

  private load(): Record<string, StoredPeerBundle> {
    const raw = this.storage.getString(this.key);
    if (raw !== undefined) {
      try {
        return JSON.parse(raw) as Record<string, StoredPeerBundle>;
      } catch {
        // fall through
      }
    }
    return {};
  }

  private persist(): void {
    this.storage.set(this.key, JSON.stringify(this.peers));
  }

  // Store a bundle the caller verified under `signingKey`, replacing an older
  // one for the same noise key. What we sealed to a prekey the new bundle still
  // offers stays spent: an owner's top-up keeps its unconsumed keys, and
  // forgetting would seal a second message to a key already in flight.
  // bitchat-ios carries both the same way.
  //
  // One held under another key is replaced whatever its date, and nothing of
  // it carries over: its signer was not the owner, so neither its date nor
  // what was sealed to it says anything about the owner's bundle.
  ingest(
    bundle: PrekeyBundle,
    signingKey: Uint8Array,
    now: number = Date.now(),
  ): void {
    if (bundle.generatedAt > now + MAX_FUTURE_SKEW_MS) return;
    const noiseHex = bytesToHex(bundle.noiseStaticPublicKey);
    const signingHex = bytesToHex(signingKey);
    const held = this.peers[noiseHex];
    const existing = held?.signingKey === signingHex ? held : undefined;
    if (existing !== undefined && bundle.generatedAt <= existing.generatedAt) {
      return; // not newer
    }
    const offered = new Set(bundle.prekeys.map((p) => p.id));
    this.peers[noiseHex] = {
      generatedAt: bundle.generatedAt,
      prekeys: bundle.prekeys.map((p) => ({
        id: p.id,
        pub: bytesToHex(p.publicKey),
      })),
      usedIds: (existing?.usedIds ?? []).filter((id) => offered.has(id)),
      assignments: Object.fromEntries(
        Object.entries(existing?.assignments ?? {}).filter(([, id]) =>
          offered.has(id),
        ),
      ),
      receivedAt: Date.now(),
      signingKey: signingHex,
    };
    this.enforceCap();
    this.persist();
  }

  // The prekey to seal this message to: the one it was already assigned, else
  // an unused one, marked used so a later message picks a different one. A
  // message is re-sealed for every courier sweep, and one message spending
  // exactly one prekey is bitchat-ios's rule. Null when we hold no fresh
  // prekey, or only a bundle too old or unproven to trust.
  assign(
    noiseStaticPubKey: Uint8Array,
    messageID: string,
    now: number = Date.now(),
  ): { id: number; publicKey: Uint8Array } | null {
    const noiseHex = bytesToHex(noiseStaticPubKey);
    const peer = this.peers[noiseHex];
    if (peer?.signingKey === undefined) return null;
    if (now - peer.generatedAt > MAX_BUNDLE_AGE_FOR_SEALING_MS) return null;
    const assigned = peer.assignments?.[messageID];
    const prior = peer.prekeys.find((p) => p.id === assigned);
    if (prior !== undefined) {
      return { id: prior.id, publicKey: hexToBytes(prior.pub) };
    }
    const used = new Set(peer.usedIds);
    const next = peer.prekeys.find((p) => !used.has(p.id));
    if (next === undefined) return null;
    peer.usedIds.push(next.id);
    peer.assignments = { ...peer.assignments, [messageID]: next.id };
    this.persist();
    return { id: next.id, publicKey: hexToBytes(next.pub) };
  }

  has(noiseStaticPubKey: Uint8Array): boolean {
    return this.peers[bytesToHex(noiseStaticPubKey)] !== undefined;
  }

  // Drop what we hold for one peer unless it verified under `signingKey`, the
  // key they just proved inside a session, as bitchat-ios does.
  forgetUnlessSignedBy(
    noiseStaticPubKey: Uint8Array,
    signingKey: Uint8Array,
  ): void {
    const noiseHex = bytesToHex(noiseStaticPubKey);
    const peer = this.peers[noiseHex];
    if (peer === undefined || peer.signingKey === bytesToHex(signingKey)) {
      return;
    }
    delete this.peers[noiseHex];
    this.persist();
  }

  private enforceCap(): void {
    const entries = Object.entries(this.peers);
    if (entries.length <= MAX_PEERS) return;
    entries
      .sort((a, b) => a[1].receivedAt - b[1].receivedAt)
      .slice(0, entries.length - MAX_PEERS)
      .forEach(([k]) => delete this.peers[k]);
  }

  clearAll(): void {
    this.peers = {};
    this.storage.remove(this.key);
  }
}
