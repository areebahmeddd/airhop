// Known contacts: identities the user has chosen to keep (a scanned QR, a
// link, a typed peer ID, or someone they messaged).
//
// `peer-store` holds *nearby* peers and is ephemeral by design: it is rebuilt
// from live ANNOUNCE traffic and forgets everything on restart. This is where
// "Add Contact" writes the keys and name that must survive a relaunch.
//
// A contact is a *known* identity; a peer is a *reachable* one. They are
// deliberately separate: someone can be a contact while out of range for days,
// and appearing on the Mesh tab should keep meaning "actually nearby right now".
//
// Storing the public keys is what makes adding a contact meaningful: it lets a
// DM route be established without waiting to hear their ANNOUNCE, gives the
// thread their real nickname instead of one generated from the peer ID, and
// pins the identity so a later ANNOUNCE claiming that peer ID with different
// keys can be recognized as an impersonation attempt.

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { zustandStorage } from "./mmkv";

// Cap on a local nickname, matching the 32 bytes a contact card carries for the
// peer's own name. A label the user types has no wire format of its own, but
// holding the two to one length keeps the sheet's two name rows the same shape.
const MAX_NICKNAME_LENGTH = 32;

export interface Contact {
  peerID: string; // 16 hex chars
  noisePubKeyHex: string; // 32-byte X25519, hex
  signingPubKeyHex: string; // 32-byte Ed25519, hex
  nickname: string;
  addedAtMs: number;
  // How this contact's keys reached us. NOT whether they have been confirmed:
  // that is `verification` below, and keeping the two apart is the point.
  //
  // "qr"     scanned off the other person's screen with the camera
  // "link"   the same card delivered some other way: an airhop:// link, the
  //          photo roll, a card handed over inside a geohash DM. The keys are
  //          equally real and equally self-consistent; what is missing is any
  //          evidence about WHO sent it, since a link can be posted on a web
  //          page or pasted into a message by anyone
  // "manual" no card at all: a peer ID typed in, or someone saved by being
  //          messaged (saveIfAbsent), with at most the Noise key an announce
  //          gave. The rest arrives only with a session proof (setProvenKeys)
  source: "qr" | "link" | "manual";
  // Whether a human has confirmed the keys above are this person's, and how.
  // Absent means nobody has checked.
  //
  // Separate from `source` because the two change under opposite rules: how
  // keys arrived may be rewritten by any later write, confirmation may not.
  //
  // "in-person"   camera scan of their live screen. The app witnessed the
  //               exchange, which is also the only thing that earns the right
  //               to re-pin keys (see MeshService.addVerifiedContact)
  // "fingerprint" they read their safety code over a channel we trust and it
  //               matched the one this phone draws from their keys. Confirms
  //               keys already held rather than importing any, so it grants
  //               no re-pinning power
  //
  // Equally strong as verification. They differ in what else they may do.
  verification?: "in-person" | "fingerprint";
  // The peer's Nostr public key (secp256k1 hex), once we've learned it from a
  // v2 QR card or inside a mesh session. This is what makes an out-of-range
  // contact reachable over the internet: the registry forgets a peer's npub 60s
  // after their radio disappears, but a contact keeps it for good, so a DM to
  // someone who has left Bluetooth range (or was never in it) can still fall
  // back to a gift-wrapped Nostr DM. Absent for contacts we only know by peer
  // ID.
  nostrPubkeyHex?: string;
  // A name only you see, kept apart from `nickname` above.
  //
  // `nickname` is what the peer calls themselves, and it must survive being
  // relabeled: the contact sheet shows both, so "who they say they are" stays
  // checkable after you have renamed them to something you recognize. Writing
  // your label over theirs would destroy the only copy of it you hold.
  //
  // Never leaves the device. It is not announced, not carried in a card, and
  // not what anyone else sees.
  //
  // Available for any contact whose keys we hold, see setLocalNickname.
  localNickname?: string;
  // When the confirmation happened, which is not when the contact was saved.
  // Holding them apart is what lets `addContact` keep the earliest `addedAtMs`
  // unconditionally. Written with `verification`, never without it.
  verifiedAtMs?: number;
  // Whether this contact may Ring you: an alert that rings/vibrates through
  // mute until acknowledged. Absent or false means no. A per-contact grant,
  // separate from just being a contact, the same way `verification` is kept
  // apart from `source`. Never leaves the device.
  allowRing?: boolean;
  // Whether this contact's app is Airhop rather than bitchat, as their last
  // session proof (0x21) said: true when it carried Capability.doubleRatchet,
  // which bitchat never sets, false when it did not. Absent until a proof
  // arrives. Kept here because a proof dies with the session, and a Nostr key
  // says nothing about the app: a bitchat QR card carries one too.
  provenAirhop?: boolean;
}

// Ordering for the merge, so a write can never lower a contact's standing. A
// camera scan witnessed the exchange, a link witnessed nothing, and a typed
// peer ID carries no keys at all.
const SOURCE_RANK: Readonly<Record<Contact["source"], number>> = {
  manual: 0,
  link: 1,
  qr: 2,
};

// Has a human confirmed this identity, by any means. The one place that
// question is answered, so no two surfaces can disagree about one contact.
export function isVerified(contact: Contact | undefined): boolean {
  return contact?.verification !== undefined;
}

// Do we hold enough of this identity to reach them and to label them.
//
// The Noise key is the test rather than the signing key: it is what a session
// opens against, so a contact without one is a peer ID and nothing more.
// A predicate rather than a boolean so a caller that has checked can reach the
// fields it just proved are present.
export function hasKeys(contact: Contact | undefined): contact is Contact {
  return contact !== undefined && contact.noisePubKeyHex.length > 0;
}

interface ContactsState {
  contacts: Record<string, Contact>;

  // Save or update a contact. Merges onto an existing record and can never
  // weaken one, whichever caller writes it. The policy lives here rather than
  // in the callers, because a rule several of them have to remember is not a
  // rule:
  //
  //   source           never decreases (see SOURCE_RANK)
  //   verification     kept once earned; only a write carrying one may set it
  //   addedAtMs        earliest wins; a re-add is not a new acquaintance
  //   verifiedAtMs     kept once set
  //   localNickname    kept unless the caller supplies one
  //   nickname         a name already on file wins over one arriving now
  //   nostrPubkeyHex   first key wins, matching setNostrPubkey, bar an
  //                    in-person scan, which replaces it with the keys, and
  //                    a 0x22 the npub signed over the peer's mesh keys
  //                    (replaceNostrPubkey)
  //   noise/signing    filled when absent, replaced only by an in-person scan
  //
  // The last is the security-relevant one. `signingPubKeyHex` is not a display
  // field: mesh-service checks every signature against it ahead of any key an
  // announce pinned, and refuses an announce that contradicts it, which is what
  // stops someone announcing first after a restart. The registry already
  // refuses an over-the-air re-pin, and this holds the durable copy to the
  // same rule.
  addContact: (contact: Contact) => void;
  // Save a peer as an unverified contact if not already saved. The one entry
  // point for the Signal-style "people you message are kept" behavior, so
  // every path that starts a conversation stays consistent.
  saveIfAbsent: (
    peerID: string,
    nickname: string,
    noisePubKeyHex: string,
  ) => void;
  removeContact: (peerID: string) => void;
  // Bind a peer's durable Nostr pubkey to their contact. Idempotent: learning
  // the same key again is a no-op, and it never overwrites a stored key with a
  // different one (a peer naming a new npub for itself is treated as suspect,
  // not authoritative). No-op when no contact exists for the peer,
  // so we never manufacture a contact for a stranger just because we heard them.
  setNostrPubkey: (peerID: string, nostrPubkeyHex: string) => void;
  // The one exception, for a 0x22 the caller verified under a proven session:
  // the npub signed this peer's mesh keys and the session proves the Noise
  // key. A bitchat phone can regenerate its Nostr key and keep its Noise key,
  // and the old npub would then take DMs that never arrive. Still no-op when
  // no contact exists.
  replaceNostrPubkey: (peerID: string, nostrPubkeyHex: string) => void;
  // Bind the mesh keys a peer PROVED, onto a contact saved without them.
  //
  // `saveIfAbsent` reaches only what the live registry held at that instant, so
  // a messaged contact carries no signing key and often no Noise key either. A
  // safety code needs both, which is why the two keys travel together here.
  //
  // Proof, never an announce: an announce carries the same two fields and
  // establishes neither. AUTHENTICATED_PEER_STATE qualifies because it rides
  // inside a completed Noise session, and a session completes only when the
  // remote static key hashes to the claimed peer ID.
  //
  // Fills empty slots, and on a contact nobody has verified also replaces keys
  // the session contradicts, dropping the Nostr key and name that came with
  // them: those came from a link card that proves nothing about who made it,
  // and the session does. A verified contact's keys are never touched, so it
  // can never re-pin what a scan or a safety code established. Grants no
  // verification: holding somebody's keys is not having checked them.
  setProvenKeys: (
    peerID: string,
    noisePubKeyHex: string,
    signingPubKeyHex: string,
  ) => void;
  // Record that their safety code was compared and matched. The other half of
  // verification, beside the camera scan.
  //
  // Touches no keys, which is what makes it safe for a contact whose keys
  // arrived by link: it confirms what is already stored, and a substituted key
  // would have produced words that did not match. Nothing is imported, so there
  // is no re-pinning power to gate.
  //
  // Refused without keys, since there would be nothing to have compared.
  markVerified: (peerID: string) => void;
  // Give a contact a name only you see. An empty string clears it and hands the
  // peer their own name back.
  //
  // Gated on holding their keys, not on verification. The label is typed
  // against one specific peer ID and never leaves the device, so no attacker
  // can cause one, and the sheet keeps `ownNicknameFor` beside it so the
  // claimed identity stays checkable after a rename. A label on an identity the
  // app cannot address is a label on nothing, which is the case the gate still
  // refuses.
  setLocalNickname: (peerID: string, nickname: string) => void;
  // Grant or revoke Ring for one contact. Same key gate as setLocalNickname.
  setAllowRing: (peerID: string, allow: boolean) => void;
  // Record what a session proof said about the contact's app (provenAirhop).
  // Only ever from a proof, and a later proof overrides an earlier one either
  // way. No-op without a contact.
  setProvenAirhop: (peerID: string, airhop: boolean) => void;
  getContact: (peerID: string) => Contact | undefined;
  // Display name for a peer ID, or undefined to fall back to a generated one.
  nicknameFor: (peerID: string) => string | undefined;
  // The peer's own name, ignoring any local label. Undefined when they have
  // never announced one.
  ownNicknameFor: (peerID: string) => string | undefined;
  all: () => Contact[];
  clearAll: () => void;
}

// Fold an incoming record onto what is stored, per the rules on `addContact`.
// Pure, so the policy is one testable function rather than four conventions.
function mergeContact(prior: Contact | undefined, next: Contact): Contact {
  if (prior === undefined) {
    // A camera scan confirms as it imports, so stamp both here rather than
    // asking every caller to remember.
    if (next.source !== "qr") return next;
    return {
      ...next,
      verification: next.verification ?? "in-person",
      verifiedAtMs: next.verifiedAtMs ?? next.addedAtMs,
    };
  }

  const source =
    SOURCE_RANK[next.source] > SOURCE_RANK[prior.source]
      ? next.source
      : prior.source;
  // Only an in-person write may replace keys already held. Anything else fills
  // an empty slot and nothing more. See addContact for why the signing key is
  // not merely cosmetic.
  const mayReplaceKeys = next.source === "qr";
  const pick = (priorKey: string, nextKey: string): string => {
    if (priorKey.length === 0) return nextKey;
    return mayReplaceKeys && nextKey.length > 0 ? nextKey : priorKey;
  };

  // First key wins, matching setNostrPubkey: a new npub for a known peer is
  // suspect rather than authoritative. The scan that may replace the mesh keys
  // replaces it too, since it came with the ones replaced.
  const npub = pick(prior.nostrPubkeyHex ?? "", next.nostrPubkeyHex ?? "");

  return {
    peerID: prior.peerID,
    noisePubKeyHex: pick(prior.noisePubKeyHex, next.noisePubKeyHex),
    signingPubKeyHex: pick(prior.signingPubKeyHex, next.signingPubKeyHex),
    // A name already on file wins, so re-adding somebody never replaces what
    // they called themselves at first contact.
    nickname: prior.nickname.trim().length > 0 ? prior.nickname : next.nickname,
    addedAtMs: Math.min(prior.addedAtMs, next.addedAtMs),
    source,
    // Set only by a write that carries one: a camera scan states "in-person",
    // `markVerified` states "fingerprint". A link carries neither, so it can
    // neither remove nor invent it.
    verification:
      prior.verification ??
      (next.source === "qr" ? "in-person" : next.verification),
    verifiedAtMs:
      prior.verifiedAtMs ??
      (next.source === "qr" || next.verification !== undefined
        ? (next.verifiedAtMs ?? next.addedAtMs)
        : undefined),
    nostrPubkeyHex: npub.length > 0 ? npub : undefined,
    // Never dropped by a write that did not set one.
    localNickname: next.localNickname ?? prior.localNickname,
    // A re-add (e.g. re-scanning a QR) must never revoke a ring grant.
    allowRing: next.allowRing ?? prior.allowRing,
    // A card says nothing about the app; only a proof sets this.
    provenAirhop: prior.provenAirhop,
  };
}

export const useContactsStore = create<ContactsState>()(
  persist(
    (set, get) => ({
      contacts: {},

      addContact(contact) {
        set((state) => ({
          contacts: {
            ...state.contacts,
            [contact.peerID]: mergeContact(
              state.contacts[contact.peerID],
              contact,
            ),
          },
        }));
      },

      saveIfAbsent(peerID, nickname, noisePubKeyHex) {
        if (get().contacts[peerID]) return;
        set((state) => ({
          contacts: {
            ...state.contacts,
            [peerID]: {
              peerID,
              noisePubKeyHex,
              signingPubKeyHex: "",
              nickname,
              addedAtMs: Date.now(),
              source: "manual",
            },
          },
        }));
      },

      removeContact(peerID) {
        set((state) => {
          const next = { ...state.contacts };
          delete next[peerID];
          return { contacts: next };
        });
      },

      setNostrPubkey(peerID, nostrPubkeyHex) {
        if (nostrPubkeyHex.length === 0) return;
        set((state) => {
          const existing = state.contacts[peerID];
          // Only bind onto an existing contact, and never re-bind a different
          // key over one we already trust (first key wins, matching how the
          // peerID/key binding is pinned on first sight).
          if (!existing || existing.nostrPubkeyHex === nostrPubkeyHex)
            return state;
          if (
            existing.nostrPubkeyHex !== undefined &&
            existing.nostrPubkeyHex.length > 0
          )
            return state;
          return {
            contacts: {
              ...state.contacts,
              [peerID]: { ...existing, nostrPubkeyHex },
            },
          };
        });
      },

      replaceNostrPubkey(peerID, nostrPubkeyHex) {
        if (nostrPubkeyHex.length === 0) return;
        set((state) => {
          const existing = state.contacts[peerID];
          if (!existing || existing.nostrPubkeyHex === nostrPubkeyHex)
            return state;
          return {
            contacts: {
              ...state.contacts,
              [peerID]: { ...existing, nostrPubkeyHex },
            },
          };
        });
      },

      setProvenKeys(peerID, noisePubKeyHex, signingPubKeyHex) {
        set((state) => {
          const existing = state.contacts[peerID];
          // Never manufacture a contact, matching setNostrPubkey: completing a
          // session with somebody is not the user choosing to keep them.
          if (!existing) return state;
          const correctable = !isVerified(existing);
          const pick = (held: string, proven: string): string =>
            held.length === 0 || correctable ? proven : held;
          const noise = pick(existing.noisePubKeyHex, noisePubKeyHex);
          const signing = pick(existing.signingPubKeyHex, signingPubKeyHex);
          // Same object when neither slot moved, so a peer re-proving itself on
          // every reconnect does not re-render every screen watching this store.
          if (
            noise === existing.noisePubKeyHex &&
            signing === existing.signingPubKeyHex
          ) {
            return state;
          }
          // A replaced key takes the Nostr key and name from the same card with
          // it. The npub is where internet DMs to this contact go, and their
          // next vouched announce supplies the real one.
          const replaced = (held: string, next: string): boolean =>
            held.length > 0 && held !== next;
          const contradicted =
            replaced(existing.noisePubKeyHex, noise) ||
            replaced(existing.signingPubKeyHex, signing);
          return {
            contacts: {
              ...state.contacts,
              [peerID]: {
                ...existing,
                noisePubKeyHex: noise,
                signingPubKeyHex: signing,
                ...(contradicted
                  ? { nostrPubkeyHex: undefined, nickname: "" }
                  : {}),
              },
            },
          };
        });
      },

      markVerified(peerID) {
        set((state) => {
          const existing = state.contacts[peerID];
          // Nothing to confirm without keys, and a second comparison of the
          // same words must not move "Verified since" to today.
          if (!hasKeys(existing) || isVerified(existing)) return state;
          return {
            contacts: {
              ...state.contacts,
              [peerID]: {
                ...existing,
                verification: "fingerprint",
                verifiedAtMs: Date.now(),
              },
            },
          };
        });
      },

      setLocalNickname(peerID, nickname) {
        set((state) => {
          const existing = state.contacts[peerID];
          if (!existing) return state;
          // Here rather than in the sheet, so the rule holds however the store
          // is reached. See the interface for why.
          if (!hasKeys(existing)) return state;
          const trimmed = nickname.trim().slice(0, MAX_NICKNAME_LENGTH);
          return {
            contacts: {
              ...state.contacts,
              [peerID]: {
                ...existing,
                localNickname: trimmed.length > 0 ? trimmed : undefined,
              },
            },
          };
        });
      },

      setAllowRing(peerID, allow) {
        set((state) => {
          const existing = state.contacts[peerID];
          if (!existing) return state;
          if (!hasKeys(existing)) return state;
          return {
            contacts: {
              ...state.contacts,
              [peerID]: { ...existing, allowRing: allow },
            },
          };
        });
      },

      setProvenAirhop(peerID, airhop) {
        set((state) => {
          const existing = state.contacts[peerID];
          // Same object when unchanged, as setProvenKeys: every reconnect
          // re-proves.
          if (!existing || existing.provenAirhop === airhop) return state;
          return {
            contacts: {
              ...state.contacts,
              [peerID]: { ...existing, provenAirhop: airhop },
            },
          };
        });
      },

      getContact(peerID) {
        return get().contacts[peerID];
      },

      // Your own label wins over theirs. Everything downstream reads names
      // through here, so one line puts a local nickname on the DM list, the
      // radar, channel messages and notifications at once.
      nicknameFor(peerID) {
        const contact = get().contacts[peerID];
        const name = contact?.localNickname ?? contact?.nickname;
        return name !== undefined && name.length > 0 ? name : undefined;
      },

      // What the peer calls themselves, ignoring any label you have put on
      // them. The contact sheet shows this beside your name for them, so the
      // identity you verified stays checkable after renaming.
      ownNicknameFor(peerID) {
        const nickname = get().contacts[peerID]?.nickname;
        return nickname !== undefined && nickname.length > 0
          ? nickname
          : undefined;
      },

      all() {
        return Object.values(get().contacts).sort(
          (a, b) => b.addedAtMs - a.addedAtMs,
        );
      },

      clearAll() {
        set({ contacts: {} });
      },
    }),
    {
      name: "contacts-store",
      storage: createJSONStorage(() => zustandStorage("contacts-store")),
    },
  ),
);
