// Private group wire + crypto (0x25 messages, admin-signed state over Noise).
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import {
  decodeGroupEnvelope,
  decodeGroupState,
  decodeRoster,
  encodeGroupState,
  encodeRoster,
  GROUP_MAX_EPOCH,
  GROUP_MAX_EPOCH_STEP,
  GROUP_MAX_MEMBERS,
  GROUP_NAME_MAX_BYTES,
  groupFingerprint,
  groupStateAction,
  newGroupID,
  newGroupKey,
  openGroupMessage,
  REMOVAL_NOTICE_KEY,
  sealGroupMessage,
  signGroupState,
  verifyGroupState,
  type BitchatGroup,
  type GroupMember,
} from "../group-protocol";

function member(nick: string): {
  member: GroupMember;
  signPriv: Uint8Array;
} {
  const signPriv = ed25519.utils.randomSecretKey();
  const noisePub = x25519.getPublicKey(
    crypto.getRandomValues(new Uint8Array(32)),
  );
  return {
    member: {
      fingerprint: groupFingerprint(noisePub),
      signingKey: ed25519.getPublicKey(signPriv),
      nickname: nick,
    },
    signPriv,
  };
}

describe("group roster", () => {
  it("round-trips through encode/decode", () => {
    const a = member("alice").member;
    const b = member("bob").member;
    const decoded = decodeRoster(encodeRoster([a, b])!)!;
    expect(decoded).toHaveLength(2);
    expect(decoded[0].nickname).toBe("alice");
    expect(decoded[1].fingerprint).toBe(b.fingerprint);
  });

  it("refuses a roster listing a fingerprint or signing key twice", () => {
    const a = member("alice").member;
    const b = member("bob").member;
    const alias = { ...b, signingKey: a.signingKey };
    expect(encodeRoster([a, { ...b, fingerprint: a.fingerprint }])).toBeNull();
    expect(encodeRoster([a, alias])).toBeNull();
    // The same on the wire, from an encoder that does not check.
    const one = encodeRoster([a])!.slice(1);
    const two = encodeRoster([alias])!.slice(1);
    expect(decodeRoster(new Uint8Array([2, ...one, ...two]))).toBeNull();
  });

  it("cuts an over-long name between characters, never inside an emoji", () => {
    // 61 bytes leave 3: too few for the emoji, room for a lone surrogate.
    const long = member(`${"a".repeat(61)}\u{1F985}tail`).member;
    const decoded = decodeRoster(encodeRoster([long])!)!;
    expect(decoded[0].nickname).toBe("a".repeat(61));
  });
});

describe("group state (invite/key update)", () => {
  it("signs, encodes, decodes and verifies against the creator key", () => {
    const creator = member("creator");
    const other = member("member");
    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: "trip planning",
      epoch: 1,
      members: [creator.member, other.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    const key = newGroupKey();
    const state = signGroupState(group, key, creator.signPriv)!;
    expect(verifyGroupState(state)).toBe(true);

    const decoded = decodeGroupState(encodeGroupState(state)!)!;
    expect(decoded.name).toBe("trip planning");
    expect(decoded.members).toHaveLength(2);
    expect([...decoded.key]).toEqual([...key]);
    expect(verifyGroupState(decoded)).toBe(true);
  });

  it("carries a full group at its largest, and refuses one member more", () => {
    // 64-byte names, a Nostr route each and every member an admin: the
    // biggest state the cap allows.
    const people = Array.from({ length: GROUP_MAX_MEMBERS }, (_, i) =>
      member(`${i}`.padEnd(64, "x")),
    );
    for (const p of people) {
      p.member.nostrPubkeyHex = bytesToHex(
        crypto.getRandomValues(new Uint8Array(32)),
      );
    }
    const creator = people[0];
    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: "n".repeat(GROUP_NAME_MAX_BYTES),
      epoch: 3,
      members: people.map((p) => p.member),
      creatorFingerprint: creator.member.fingerprint,
      adminFingerprints: people.map((p) => p.member.fingerprint),
    };
    const state = signGroupState(group, newGroupKey(), creator.signPriv)!;
    const bytes = encodeGroupState(state)!;
    // The gift wrap test in bitchat-envelope sends 16 KiB.
    expect(bytes.length).toBeLessThan(16 * 1024);
    const decoded = decodeGroupState(bytes)!;
    expect(decoded.members).toHaveLength(GROUP_MAX_MEMBERS);
    expect(decoded.members[63].nostrPubkeyHex).toBe(
      people[63].member.nostrPubkeyHex,
    );
    expect(verifyGroupState(decoded)).toBe(true);

    const extra = member("one too many").member;
    expect(
      signGroupState(
        { ...group, members: [...group.members, extra] },
        newGroupKey(),
        creator.signPriv,
      ),
    ).toBeNull();
  });

  // Outside bitchat's range, a state it refuses would split the roster, and
  // the ceiling's next rotation would wrap to 0.
  it.each([0, GROUP_MAX_EPOCH + 1])("refuses a state at epoch %d", (epoch) => {
    const creator = member("creator");
    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: "g",
      epoch,
      members: [creator.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    const state = signGroupState(group, newGroupKey(), creator.signPriv)!;
    expect(decodeGroupState(encodeGroupState(state)!)).toBeNull();
    const top = signGroupState(
      { ...group, epoch: GROUP_MAX_EPOCH },
      newGroupKey(),
      creator.signPriv,
    )!;
    expect(decodeGroupState(encodeGroupState(top)!)?.epoch).toBe(
      GROUP_MAX_EPOCH,
    );
  });

  it("fails verification if the roster is tampered", () => {
    const creator = member("creator");
    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: "g",
      epoch: 1,
      members: [creator.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    const state = signGroupState(group, newGroupKey(), creator.signPriv)!;
    const intruder = member("intruder").member;
    const forged = { ...state, members: [...state.members, intruder] };
    expect(verifyGroupState(forged)).toBe(false);
  });
});

describe("group message (0x25)", () => {
  it("seals and opens with the epoch key, verifying the sender signature", () => {
    const groupID = newGroupID();
    const key = newGroupKey();
    const sender = member("sender");
    const payload = sealGroupMessage({
      content: "meet at 8",
      messageID: "m1",
      senderNickname: "sender",
      senderSigningKey: sender.member.signingKey,
      senderSigningPrivKey: sender.signPriv,
      timestampMs: 1_700_000_000_000,
      groupID,
      epoch: 2,
      key,
    })!;

    const env = decodeGroupEnvelope(payload)!;
    expect(env.epoch).toBe(2);
    const opened = openGroupMessage(env, key)!;
    expect(opened.content).toBe("meet at 8");
    expect(opened.messageID).toBe("m1");
    expect([...opened.senderSigningKey]).toEqual([...sender.member.signingKey]);
  });

  it("cannot be opened with the wrong key", () => {
    const groupID = newGroupID();
    const sender = member("s");
    const payload = sealGroupMessage({
      content: "x",
      messageID: "m",
      senderNickname: "s",
      senderSigningKey: sender.member.signingKey,
      senderSigningPrivKey: sender.signPriv,
      timestampMs: 1,
      groupID,
      epoch: 1,
      key: newGroupKey(),
    })!;
    const env = decodeGroupEnvelope(payload)!;
    expect(openGroupMessage(env, newGroupKey())).toBeNull();
  });

  it("rejects a message replayed under a different epoch (AAD binding)", () => {
    const groupID = newGroupID();
    const key = newGroupKey();
    const sender = member("s");
    const payload = sealGroupMessage({
      content: "x",
      messageID: "m",
      senderNickname: "s",
      senderSigningKey: sender.member.signingKey,
      senderSigningPrivKey: sender.signPriv,
      timestampMs: 1,
      groupID,
      epoch: 3,
      key,
    })!;
    const env = decodeGroupEnvelope(payload)!;
    // Flip the epoch: the AEAD additional data no longer matches, so decrypt
    // fails outright.
    expect(openGroupMessage({ ...env, epoch: 4 }, key)).toBeNull();
  });
});

// groupStateAction: which question gets asked first. Why the order is the
// security property is on the function.
describe("groupStateAction", () => {
  const ME = "a".repeat(64);
  const BOB = "b".repeat(64);
  const CREATOR = "c".repeat(64);
  const ATTACKER = "e".repeat(64);

  const KEY = new Uint8Array(32);
  const OTHER_KEY = new Uint8Array(32).fill(9);
  const SELF = { myFingerprint: ME, mySigningKey: KEY };

  const member = (fingerprint: string, signingKey = KEY) => ({
    fingerprint,
    nickname: "x",
    signingKey,
  });

  const state = (
    creatorFingerprint: string,
    memberFps: string[],
    epoch = 2,
  ) => ({
    creatorFingerprint,
    members: memberFps.map((fp) => member(fp)),
    epoch,
  });

  it("a first-contact invite that includes us is applied", () => {
    expect(groupStateAction(state(CREATOR, [CREATOR, ME]), SELF)).toBe("apply");
  });

  it("a new epoch from the same creator is applied", () => {
    expect(
      groupStateAction(state(CREATOR, [CREATOR, ME]), {
        heldCreatorFingerprint: CREATOR,
        ...SELF,
      }),
    ).toBe("apply");
  });

  it("the real creator dropping us from the roster is a removal", () => {
    expect(
      groupStateAction(state(CREATOR, [CREATOR]), {
        heldCreatorFingerprint: CREATOR,
        ...SELF,
      }),
    ).toBe("remove");
  });

  it("an attacker naming themselves creator cannot replace the roster", () => {
    expect(
      groupStateAction(state(ATTACKER, [ATTACKER, ME]), {
        heldCreatorFingerprint: CREATOR,
        ...SELF,
      }),
    ).toBe("reject");
  });

  // A roster we were never in, for a group we do not hold, is somebody else's
  // group rather than an eviction. The removal branch stays reachable only with
  // a held group.
  it("a roster for a group we do not hold is refused, not removed", () => {
    expect(groupStateAction(state(CREATOR, [CREATOR]), SELF)).toBe("reject");
  });

  // Same fingerprint, different key: the fingerprint is a hash of the Noise
  // key, but the roster pairs it with a signing key the state itself supplies.
  it("a state whose creator signs with another key is refused", () => {
    expect(
      groupStateAction(state(CREATOR, [CREATOR, ME]), {
        heldCreatorFingerprint: CREATOR,
        heldMembers: [member(CREATOR, OTHER_KEY)],
        ...SELF,
      }),
    ).toBe("reject");
  });

  // A co-admin could otherwise write as Bob under a key of its own.
  describe("a state naming a held member under another signing key", () => {
    const rekeyed = {
      ...state(CREATOR, [CREATOR, ME]),
      members: [member(CREATOR), member(ME), member(BOB, OTHER_KEY)],
    };
    const ctx = {
      heldCreatorFingerprint: CREATOR,
      heldMembers: [member(CREATOR), member(ME), member(BOB)],
      ...SELF,
    };

    it("is refused from a co-admin", () => {
      expect(
        groupStateAction({ ...rekeyed, signerFingerprint: BOB }, ctx),
      ).toBe("reject");
    });

    it("is applied from the creator, who may correct a false key", () => {
      expect(groupStateAction(rekeyed, ctx)).toBe("apply");
    });

    it("leaves a co-admin free to add and remove members", () => {
      const added = "d".repeat(64);
      expect(
        groupStateAction(
          { ...state(CREATOR, [CREATOR, ME, added]), signerFingerprint: BOB },
          ctx,
        ),
      ).toBe("apply");
    });
  });

  it("a state listing us under another signing key is refused", () => {
    expect(
      groupStateAction(state(CREATOR, [CREATOR, ME]), {
        ...SELF,
        mySigningKey: OTHER_KEY,
      }),
    ).toBe("reject");
  });

  // An old state from the real creator, replayed, must not re-run a removal.
  it("a stale epoch is refused before the removal branch", () => {
    expect(
      groupStateAction(state(CREATOR, [CREATOR], 1), {
        heldCreatorFingerprint: CREATOR,
        heldEpoch: 2,
        ...SELF,
      }),
    ).toBe("reject");
  });

  it("a jump past the epoch step is refused, one at it applied", () => {
    const ctx = {
      heldCreatorFingerprint: CREATOR,
      heldEpoch: 2,
      ...SELF,
    };
    const at = (epoch: number) => state(CREATOR, [CREATOR, ME], epoch);
    expect(groupStateAction(at(2 + GROUP_MAX_EPOCH_STEP), ctx)).toBe("apply");
    expect(groupStateAction(at(3 + GROUP_MAX_EPOCH_STEP), ctx)).toBe("reject");
  });

  it("the removal notice's key never becomes a group's key", () => {
    expect(
      groupStateAction(
        { ...state(CREATOR, [CREATOR, ME], 3), key: REMOVAL_NOTICE_KEY },
        { heldCreatorFingerprint: CREATOR, heldEpoch: 2, ...SELF },
      ),
    ).toBe("reject");
  });

  it("the creator check runs before the roster check", () => {
    // Same input differing only in the held creator. If the roster check ran
    // first, both of these would come back "remove".
    const hostile = state(ATTACKER, [ATTACKER]);
    expect(
      groupStateAction(hostile, {
        heldCreatorFingerprint: CREATOR,
        ...SELF,
      }),
    ).toBe("reject");
    expect(
      groupStateAction(hostile, {
        heldCreatorFingerprint: ATTACKER,
        ...SELF,
      }),
    ).toBe("remove");
  });

  // Two co-admins rotating at once both reach the same epoch with different
  // keys. Every member keeps the smaller key, so they converge.
  describe("two rotations to the same epoch", () => {
    const low = new Uint8Array(32).fill(1);
    const high = new Uint8Array(32).fill(2);
    const ctx = (heldKey: Uint8Array) => ({
      heldCreatorFingerprint: CREATOR,
      heldEpoch: 2,
      heldKey,
      ...SELF,
    });
    const at2 = (key: Uint8Array) => ({
      ...state(CREATOR, [CREATOR, ME], 2),
      key,
    });

    it("the smaller key replaces the held one", () => {
      expect(groupStateAction(at2(low), ctx(high))).toBe("apply");
    });

    it("the larger key is refused", () => {
      expect(groupStateAction(at2(high), ctx(low))).toBe("reject");
    });

    it("a removal notice is honored whatever key is held", () => {
      const notice = {
        ...state(CREATOR, [CREATOR], 2),
        key: REMOVAL_NOTICE_KEY,
      };
      expect(groupStateAction(notice, ctx(low))).toBe("remove");
    });

    it("the same key is applied again", () => {
      expect(groupStateAction(at2(low), ctx(low))).toBe("apply");
    });

    it("a newer epoch is applied whatever its key", () => {
      expect(
        groupStateAction(
          { ...state(CREATOR, [CREATOR, ME], 3), key: high },
          ctx(low),
        ),
      ).toBe("apply");
    });
  });
});
