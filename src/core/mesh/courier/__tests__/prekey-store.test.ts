// Prekey stores, and the forward-secret courier seal/open path they enable.
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { getStorage } from "@store/mmkv";
import * as SecureStore from "expo-secure-store";
import { KEYCHAIN_ITEMS } from "../../../crypto/keychain";
import { noiseXOpen, noiseXSeal } from "../../../crypto/noise-x";
import {
  PREKEY_MAX_PREKEYS,
  verifyPrekeyBundle,
} from "../../wire/prekey-bundle";
import {
  computeRecipientTag,
  decodeEnvelopePayload,
  encodeEnvelopePayload,
  sealPrologue,
} from "../courier-store";
import {
  LocalPrekeyStore,
  PeerPrekeyStore,
  type PrekeySecretSlot,
} from "../prekey-store";

// A keychain slot in memory, with the stored value readable by the test.
function memorySlot(): PrekeySecretSlot & { value: string | null } {
  const slot = {
    value: null as string | null,
    read: () => slot.value,
    write: (v: string) => {
      slot.value = v;
    },
  };
  return slot;
}

let counter = 0;
function freshId(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter}`;
}

function x25519Keypair(): { priv: Uint8Array; pub: Uint8Array } {
  const priv = crypto.getRandomValues(new Uint8Array(32));
  return { priv, pub: x25519.getPublicKey(priv) };
}

describe("LocalPrekeyStore", () => {
  it("generates a full pool and builds a verifiable bundle", () => {
    const store = new LocalPrekeyStore(memorySlot());
    const signPriv = ed25519.utils.randomSecretKey();
    const signPub = ed25519.getPublicKey(signPriv);
    const noise = x25519Keypair();

    const bundle = store.buildBundle(noise.pub, signPriv)!;
    expect(bundle.prekeys).toHaveLength(PREKEY_MAX_PREKEYS);
    expect(verifyPrekeyBundle(bundle, signPub)).toBe(true);

    // A private key exists for every published prekey.
    for (const p of bundle.prekeys) {
      expect(store.privForId(p.id)).not.toBeNull();
    }
  });

  it("keeps a consumed key openable during the grace window but drops it from new bundles", () => {
    const store = new LocalPrekeyStore(memorySlot());
    const signPriv = ed25519.utils.randomSecretKey();
    const noise = x25519Keypair();
    const first = store.buildBundle(noise.pub, signPriv)!;
    const usedId = first.prekeys[0].id;

    store.consume(usedId);
    // Still openable (grace window) ...
    expect(store.privForId(usedId)).not.toBeNull();
    // ... but not offered in a fresh bundle.
    const second = store.buildBundle(noise.pub, signPriv)!;
    expect(second.prekeys.some((p) => p.id === usedId)).toBe(false);
    expect(second.prekeys).toHaveLength(PREKEY_MAX_PREKEYS);
  });

  // A quiet pool is still good until its keys retire. Re-dating it keeps
  // senders sealing to it rather than falling back to the static key.
  it("re-dates an unchanged bundle before senders would call it stale", () => {
    jest.useFakeTimers();
    try {
      const store = new LocalPrekeyStore(memorySlot());
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const first = store.buildBundle(noise.pub, signPriv)!;

      jest.setSystemTime(first.generatedAt + 60 * 60 * 1000);
      expect(store.buildBundle(noise.pub, signPriv)!.generatedAt).toBe(
        first.generatedAt,
      );

      jest.setSystemTime(first.generatedAt + 4 * 24 * 60 * 60 * 1000);
      const later = store.buildBundle(noise.pub, signPriv)!;
      expect(later.generatedAt).toBeGreaterThan(first.generatedAt);
      expect(later.prekeys).toEqual(first.prekeys);
    } finally {
      jest.useRealTimers();
    }
  });

  it("refuses a consumed key once its grace has passed", () => {
    const store = new LocalPrekeyStore(memorySlot());
    const first = store.buildBundle(
      x25519Keypair().pub,
      ed25519.utils.randomSecretKey(),
    )!;
    const usedId = first.prekeys[0].id;
    store.consume(usedId);
    const later = Date.now() + 49 * 60 * 60 * 1000;
    expect(store.privForId(usedId, later)).toBeNull();
  });

  // The private keys live in the keychain, never in MMKV, where a dropped key
  // lingers in the file until it is rewritten.
  it("keeps its keys in the keychain item and reads them back", () => {
    const keychain = SecureStore as unknown as { __reset: () => void };
    keychain.__reset();
    const signPriv = ed25519.utils.randomSecretKey();
    const noise = x25519Keypair();
    const first = new LocalPrekeyStore();
    const bundle = first.buildBundle(noise.pub, signPriv)!;
    expect(SecureStore.getItem(KEYCHAIN_ITEMS.localPrekeys)).not.toBeNull();
    expect(getStorage("prekey-store").getString("local")).toBeUndefined();

    const reopened = new LocalPrekeyStore();
    for (const p of bundle.prekeys) {
      expect(x25519.getPublicKey(reopened.privForId(p.id)!)).toEqual(
        p.publicKey,
      );
    }
  });

  it("stays inside a small keychain value however many keys are spent", () => {
    const slot = memorySlot();
    const store = new LocalPrekeyStore(slot);
    const noise = x25519Keypair();
    const signPriv = ed25519.utils.randomSecretKey();
    for (let i = 0; i < 50; i++) {
      store.consume(store.buildBundle(noise.pub, signPriv)!.prekeys[0].id);
    }
    // One live batch and one consumed batch: 12 + 16 * 52 bytes, as base64.
    expect(slot.value!.length).toBeLessThanOrEqual(1128);
  });

  // The bundle is re-dated every 3 days, so the last one to list a key can be
  // dated the day it left, and a sender may seal to that for a week and the
  // envelope travel a day.
  it("retires an unused key after a month and opens it a week and a day longer", () => {
    jest.useFakeTimers();
    try {
      const day = 24 * 60 * 60 * 1000;
      const store = new LocalPrekeyStore(memorySlot());
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const first = store.buildBundle(noise.pub, signPriv)!;
      const oldId = first.prekeys[0].id;
      const t0 = Date.now();

      jest.setSystemTime(t0 + 29 * day);
      expect(store.buildBundle(noise.pub, signPriv)!.prekeys).toEqual(
        first.prekeys,
      );

      jest.setSystemTime(t0 + 30 * day);
      const next = store.buildBundle(noise.pub, signPriv)!;
      expect(next.prekeys).toHaveLength(PREKEY_MAX_PREKEYS);
      expect(next.prekeys.some((p) => p.id === oldId)).toBe(false);
      expect(next.generatedAt).toBeGreaterThan(first.generatedAt);

      expect(
        store.privForId(oldId, t0 + 30 * day + 7 * day + 24 * 60 * 60 * 1000),
      ).not.toBeNull();
      expect(
        store.privForId(oldId, t0 + 30 * day + 8 * day + 2 * 60 * 60 * 1000),
      ).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });

  it("keeps its keys when the clock is set back inside the skew allowance", () => {
    jest.useFakeTimers();
    try {
      const slot = memorySlot();
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const bundle = new LocalPrekeyStore(slot).buildBundle(
        noise.pub,
        signPriv,
      )!;
      jest.setSystemTime(Date.now() - 4 * 60 * 1000);
      const reopened = new LocalPrekeyStore(slot);
      for (const p of bundle.prekeys) {
        expect(x25519.getPublicKey(reopened.privForId(p.id)!)).toEqual(
          p.publicKey,
        );
      }
    } finally {
      jest.useRealTimers();
    }
  });

  // Senders may already have sealed to the published keys, so a clock set
  // back must not cost them, and their retention restarts from the step.
  it("keeps its published keys when the clock is set back", () => {
    jest.useFakeTimers();
    try {
      const slot = memorySlot();
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const bundle = new LocalPrekeyStore(slot).buildBundle(
        noise.pub,
        signPriv,
      )!;
      const ids = bundle.prekeys.map((p) => p.id);
      jest.setSystemTime(Date.now() - 60 * 60 * 1000);

      const reopened = new LocalPrekeyStore(slot);
      for (const id of ids) expect(reopened.privForId(id)).not.toBeNull();
      const same = reopened.buildBundle(noise.pub, signPriv)!;
      expect(same.prekeys.map((p) => p.id)).toEqual(ids);
      expect(same.generatedAt).toBe(bundle.generatedAt);
      // The restamp persisted: a later reopen still lists them.
      const again = new LocalPrekeyStore(slot).buildBundle(
        noise.pub,
        signPriv,
      )!;
      expect(again.prekeys.map((p) => p.id)).toEqual(ids);

      jest.setSystemTime(Date.now() + 30 * 24 * 60 * 60 * 1000 + 1);
      const later = new LocalPrekeyStore(slot).buildBundle(
        noise.pub,
        signPriv,
      )!;
      expect(later.prekeys.some((p) => ids.includes(p.id))).toBe(false);
    } finally {
      jest.useRealTimers();
    }
  });

  it("does not open a spent key after the clock is set back", () => {
    jest.useFakeTimers();
    try {
      const day = 24 * 60 * 60 * 1000;
      const slot = memorySlot();
      const store = new LocalPrekeyStore(slot);
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const id = store.buildBundle(noise.pub, signPriv)!.prekeys[0].id;
      const t = Date.now();
      store.consume(id);
      expect(store.privForId(id, t)).not.toBeNull();
      expect(store.privForId(id, t - 4 * 60 * 1000)).not.toBeNull();
      expect(store.privForId(id, t - day)).toBeNull();

      // Pruned at the stepped-back clock, the spent key is gone from the
      // keychain item, not merely refused.
      jest.setSystemTime(t - day);
      store.buildBundle(noise.pub, signPriv);
      jest.setSystemTime(t);
      expect(new LocalPrekeyStore(slot).privForId(id, t)).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });

  it("spends a retired key without changing the bundle", () => {
    jest.useFakeTimers();
    try {
      const day = 24 * 60 * 60 * 1000;
      const store = new LocalPrekeyStore(memorySlot());
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      const oldId = store.buildBundle(noise.pub, signPriv)!.prekeys[0].id;
      jest.setSystemTime(Date.now() + 30 * day);
      const bundle = store.buildBundle(noise.pub, signPriv)!;

      expect(store.consume(oldId)).toBe(false);
      expect(store.buildBundle(noise.pub, signPriv)).toEqual(bundle);
      // Opened once, it keeps only the consumed grace, not the retired one.
      expect(
        store.privForId(oldId, Date.now() + 47 * 60 * 60 * 1000),
      ).not.toBeNull();
      expect(
        store.privForId(oldId, Date.now() + 49 * 60 * 60 * 1000),
      ).toBeNull();
    } finally {
      jest.useRealTimers();
    }
  });

  it("stays inside a small keychain value with a batch published, retired and spent", () => {
    jest.useFakeTimers();
    try {
      const slot = memorySlot();
      const store = new LocalPrekeyStore(slot);
      const signPriv = ed25519.utils.randomSecretKey();
      const noise = x25519Keypair();
      store.buildBundle(noise.pub, signPriv);
      jest.setSystemTime(Date.now() + 30 * 24 * 60 * 60 * 1000);
      for (let i = 0; i < 20; i++) {
        store.consume(store.buildBundle(noise.pub, signPriv)!.prekeys[0].id);
      }
      // 12 + 24 * 52 bytes, as base64, under the 2 KiB some keychains allow.
      expect(slot.value!.length).toBeLessThanOrEqual(1680);
    } finally {
      jest.useRealTimers();
    }
  });

  // Before first unlock an iOS relaunch cannot read the keychain. Minting then
  // would overwrite the keys peers are sealing to.
  it("mints nothing and writes nothing while the keychain is unreadable", () => {
    const slot = memorySlot();
    const seeded = new LocalPrekeyStore(slot);
    const noise = x25519Keypair();
    const signPriv = ed25519.utils.randomSecretKey();
    const published = seeded.buildBundle(noise.pub, signPriv)!;
    const saved = slot.value;

    let locked = true;
    const write = jest.fn();
    const store = new LocalPrekeyStore({
      read: () => {
        if (locked) throw new Error("keychain locked");
        return slot.value;
      },
      write,
    });
    expect(store.buildBundle(noise.pub, signPriv)).toBeNull();
    expect(store.privForId(published.prekeys[0].id)).toBeNull();
    expect(write).not.toHaveBeenCalled();

    locked = false;
    expect(store.buildBundle(noise.pub, signPriv)!.prekeys).toEqual(
      published.prekeys,
    );
    expect(slot.value).toBe(saved);
  });

  it("stays usable when a write fails, and saves on the next change", () => {
    let fail = true;
    const slot = memorySlot();
    const store = new LocalPrekeyStore({
      read: () => slot.value,
      write: (v) => {
        if (fail) throw new Error("keystore busy");
        slot.write(v);
      },
    });
    const bundle = store.buildBundle(
      x25519Keypair().pub,
      ed25519.utils.randomSecretKey(),
    )!;
    expect(slot.value).toBeNull();
    expect(store.privForId(bundle.prekeys[0].id)).not.toBeNull();
    fail = false;
    store.consume(bundle.prekeys[0].id);
    expect(slot.value).not.toBeNull();
  });
});

describe("PeerPrekeyStore", () => {
  // An owner: their Noise key, their signing key, and a pool of prekeys.
  function owner(): {
    noise: { priv: Uint8Array; pub: Uint8Array };
    signPriv: Uint8Array;
    signPub: Uint8Array;
    local: LocalPrekeyStore;
  } {
    const signPriv = ed25519.utils.randomSecretKey();
    return {
      noise: x25519Keypair(),
      signPriv,
      signPub: ed25519.getPublicKey(signPriv),
      local: new LocalPrekeyStore(memorySlot()),
    };
  }

  it("assigns distinct prekeys until the pool runs out", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    peers.ingest(o.local.buildBundle(o.noise.pub, o.signPriv)!, o.signPub);
    const assigned = new Set<number>();
    for (let i = 0; i < PREKEY_MAX_PREKEYS; i++) {
      const a = peers.assign(o.noise.pub, `msg-${i}`)!;
      expect(assigned.has(a.id)).toBe(false);
      assigned.add(a.id);
    }
    // Pool exhausted: no more to hand out.
    expect(peers.assign(o.noise.pub, "msg-new")).toBeNull();
  });

  // A message is re-sealed on every courier sweep. Spending a prekey per seal
  // burns the owner's bundle, and every copy but the first leaves its key live.
  it("seals every copy of one message to the same prekey", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    peers.ingest(o.local.buildBundle(o.noise.pub, o.signPriv)!, o.signPub);

    const first = peers.assign(o.noise.pub, "msg-a")!;
    expect(peers.assign(o.noise.pub, "msg-a")!.id).toBe(first.id);
    expect(peers.assign(o.noise.pub, "msg-b")!.id).not.toBe(first.id);
  });

  // Past a week the owner may have retired the key, and an envelope sealed to
  // it would be dropped unread, so the caller falls back to the static seal.
  it("seals to no prekey from a bundle older than a week", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    const bundle = o.local.buildBundle(o.noise.pub, o.signPriv)!;
    peers.ingest(bundle, o.signPub);

    const week = 7 * 24 * 60 * 60 * 1000;
    expect(
      peers.assign(o.noise.pub, "msg-a", bundle.generatedAt + week),
    ).not.toBeNull();
    expect(
      peers.assign(o.noise.pub, "msg-b", bundle.generatedAt + week + 1),
    ).toBeNull();
  });

  // The owner's top-up keeps its unconsumed keys, so a newer bundle must not
  // make a key already sealed to look unused, or re-seal a message elsewhere.
  it("keeps what it sealed across the owner's next bundle", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    peers.ingest(o.local.buildBundle(o.noise.pub, o.signPriv)!, o.signPub);
    const a = peers.assign(o.noise.pub, "msg-a")!;
    const b = peers.assign(o.noise.pub, "msg-b")!;

    // The owner opens msg-a: its key goes, msg-b's stays on offer.
    expect(o.local.consume(a.id)).toBe(true);
    expect(o.local.consume(a.id)).toBe(false);
    peers.ingest(o.local.buildBundle(o.noise.pub, o.signPriv)!, o.signPub);

    expect(peers.assign(o.noise.pub, "msg-b")!.id).toBe(b.id);
    const c = peers.assign(o.noise.pub, "msg-c")!;
    expect([a.id, b.id]).not.toContain(c.id);
    // A message whose key the owner spent gets a fresh one.
    expect(peers.assign(o.noise.pub, "msg-a")!.id).not.toBe(a.id);
  });

  it("ignores an older bundle and adopts a newer one", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    // Two pools under one Noise key, so the prekey handed out shows which
    // bundle the store is holding.
    const held = o.local.buildBundle(o.noise.pub, o.signPriv)!;
    const other = new LocalPrekeyStore(memorySlot()).buildBundle(
      o.noise.pub,
      o.signPriv,
    )!;
    const pubsOf = (b: typeof held): string[] =>
      b.prekeys.map((k) => bytesToHex(k.publicKey));

    peers.ingest(held, o.signPub);
    const first = peers.assign(o.noise.pub, "msg-1")!;

    peers.ingest({ ...other, generatedAt: held.generatedAt - 1000 }, o.signPub);
    // Ignored: the assignment stands and fresh keys still come from `held`.
    expect(bytesToHex(peers.assign(o.noise.pub, "msg-1")!.publicKey)).toBe(
      bytesToHex(first.publicKey),
    );
    expect(pubsOf(held)).toContain(
      bytesToHex(peers.assign(o.noise.pub, "msg-2")!.publicKey),
    );

    peers.ingest({ ...other, generatedAt: held.generatedAt + 1000 }, o.signPub);
    expect(pubsOf(other)).toContain(
      bytesToHex(peers.assign(o.noise.pub, "msg-3")!.publicKey),
    );
  });

  // A bundle held under someone else's key was never the owner's, so its date
  // cannot shut the owner's out, and nothing sealed to it carries over.
  it("lets the owner's bundle replace one held under another key, whatever its date", () => {
    const o = owner();
    const forger = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    const now = Date.now();
    const forged = forger.local.buildBundle(o.noise.pub, forger.signPriv)!;
    peers.ingest(
      { ...forged, generatedAt: now + 4 * 60_000 },
      forger.signPub,
      now,
    );
    const sealed = peers.assign(o.noise.pub, "msg-a")!;
    expect(forged.prekeys.map((p) => p.id)).toContain(sealed.id);

    const genuine = o.local.buildBundle(o.noise.pub, o.signPriv)!;
    peers.ingest({ ...genuine, generatedAt: now }, o.signPub, now);
    const resealed = peers.assign(o.noise.pub, "msg-a", now)!;
    expect(bytesToHex(resealed.publicKey)).toBe(
      bytesToHex(genuine.prekeys[0].publicKey),
    );
  });

  // "Newer" is judged by the bundle's own date, and bundles are persisted, so
  // one dated ahead would shut out every genuine bundle after it.
  it("refuses a bundle dated more than five minutes ahead", () => {
    const o = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    const b = o.local.buildBundle(o.noise.pub, o.signPriv)!;
    const now = Date.now();
    peers.ingest({ ...b, generatedAt: now + 5 * 60_000 + 1 }, o.signPub, now);
    expect(peers.has(o.noise.pub)).toBe(false);
    peers.ingest({ ...b, generatedAt: now + 5 * 60_000 }, o.signPub, now);
    expect(peers.has(o.noise.pub)).toBe(true);
  });

  // A record that names no verifying key was never checked against one the
  // owner proved, so whoever signed it may be someone else.
  it("seals to no record without its verifying key", () => {
    const o = owner();
    const id = freshId("peers");
    const bundle = o.local.buildBundle(o.noise.pub, o.signPriv)!;
    getStorage(id).set(
      "peers",
      JSON.stringify({
        [bytesToHex(o.noise.pub)]: {
          generatedAt: bundle.generatedAt,
          prekeys: bundle.prekeys.map((p) => ({
            id: p.id,
            pub: bytesToHex(p.publicKey),
          })),
          usedIds: [],
          receivedAt: Date.now(),
        },
      }),
    );
    const peers = new PeerPrekeyStore(id);
    expect(peers.has(o.noise.pub)).toBe(true);
    expect(peers.assign(o.noise.pub, "msg")).toBeNull();
  });

  it("forgets a bundle unless the key its owner proved signed it", () => {
    const o = owner();
    const forger = owner();
    const peers = new PeerPrekeyStore(freshId("peers"));
    peers.ingest(o.local.buildBundle(o.noise.pub, o.signPriv)!, o.signPub);
    peers.forgetUnlessSignedBy(o.noise.pub, o.signPub);
    expect(peers.assign(o.noise.pub, "msg-a")).not.toBeNull();

    peers.forgetUnlessSignedBy(o.noise.pub, forger.signPub);
    expect(peers.has(o.noise.pub)).toBe(false);
    expect(peers.assign(o.noise.pub, "msg-b")).toBeNull();
  });
});

describe("forward-secret courier seal/open via prekey", () => {
  it("seals to a peer's one-time prekey and opens with the matching private key", () => {
    // Recipient publishes a bundle.
    const recipLocal = new LocalPrekeyStore(memorySlot());
    const recipSignPriv = ed25519.utils.randomSecretKey();
    const recipNoise = x25519Keypair();
    const bundle = recipLocal.buildBundle(recipNoise.pub, recipSignPriv)!;

    // Sender stores it and assigns a prekey to seal to.
    const senderPeers = new PeerPrekeyStore(freshId("peers"));
    senderPeers.ingest(bundle, ed25519.getPublicKey(recipSignPriv));
    const prekey = senderPeers.assign(recipNoise.pub, "msg")!;

    const sender = x25519Keypair();
    // Sealed as mesh-service does: Noise X to the ONE-TIME prekey rather than
    // the static key, the prekey id on the envelope, and the routing tag still
    // derived from the static key so carriers match a delivery without learning
    // which key opens it.
    const payload = encodeEnvelopePayload({
      recipientTag: computeRecipientTag(recipNoise.pub),
      expiryMs: Date.now() + 60_000,
      copies: 4,
      ciphertext: noiseXSeal(
        sender.priv,
        prekey.publicKey,
        new TextEncoder().encode("secret handshake"),
        sealPrologue(prekey.id, recipNoise.pub),
      ),
      prekeyID: prekey.id,
    });

    const env = decodeEnvelopePayload(payload)!;
    expect(env.prekeyID).toBe(prekey.id);

    // Recipient opens with the matching one-time private prekey.
    const openKey = recipLocal.privForId(env.prekeyID!)!;
    const { plaintext, senderStaticPubKey } = noiseXOpen(
      openKey,
      env.ciphertext,
      sealPrologue(env.prekeyID, recipNoise.pub),
    );
    expect(new TextDecoder().decode(plaintext)).toBe("secret handshake");
    expect([...senderStaticPubKey]).toEqual([...sender.pub]);

    // A different one-time key cannot open it (forward secrecy boundary).
    const otherId = bundle.prekeys.find((p) => p.id !== env.prekeyID)!.id;
    const wrongKey = recipLocal.privForId(otherId)!;
    expect(() =>
      noiseXOpen(
        wrongKey,
        env.ciphertext,
        sealPrologue(otherId, recipNoise.pub),
      ),
    ).toThrow();
  });

  // A bundle signs its owner's claim to a prekey, not possession of it, so
  // Mallory can list Bob's prekey as her own and forward what is sealed to it.
  it("does not open mail sealed to someone else under a copied prekey", () => {
    const [alice, bob, mallory, prekey] = Array.from({ length: 4 }, () =>
      x25519Keypair(),
    );
    const ciphertext = noiseXSeal(
      alice.priv,
      prekey.pub,
      new TextEncoder().encode("for Mallory"),
      sealPrologue(7, mallory.pub),
    );
    expect(() =>
      noiseXOpen(prekey.priv, ciphertext, sealPrologue(7, bob.pub)),
    ).toThrow();
  });
});
