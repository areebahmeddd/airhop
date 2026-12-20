// Group state and message bytes as bitchat builds them. The helpers
// below are written from the Swift encoders and signers, independently of
// group-protocol, so a layout or preimage drift on either side shows here.
import { chacha20poly1305 } from "@noble/ciphers/chacha.js";
import { ed25519 } from "@noble/curves/ed25519.js";
import { schnorr } from "@noble/curves/secp256k1.js";
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex, concatBytes } from "@noble/hashes/utils.js";
import {
  encodeGroupKeySyncRequest,
  signGroupKeySyncRequest,
} from "../group-key-sync";
import {
  decodeGroupEnvelope,
  decodeGroupState,
  decodeRoster,
  encodeGroupState,
  encodeRoster,
  GROUP_MAX_MEMBERS,
  groupAdmins,
  groupStateSigner,
  isGroupAdmin,
  makeSignedNostrBinding,
  openGroupMessage,
  sealGroupMessage,
  signGroupState,
  verifyGroupState,
  verifyGroupStateFromSender,
  verifySignedNostrBinding,
  type GroupMember,
  type GroupStatePayload,
} from "../group-protocol";

const te = new TextEncoder();

// ---- the Swift side ----

function tlv(type: number, value: Uint8Array): Uint8Array {
  return concatBytes(
    new Uint8Array([type, value.length >> 8, value.length & 0xff]),
    value,
  );
}
function u32(n: number): Uint8Array {
  const out = new Uint8Array(4);
  new DataView(out.buffer).setUint32(0, n, false);
  return out;
}
function u64(n: number): Uint8Array {
  const out = new Uint8Array(8);
  new DataView(out.buffer).setBigUint64(0, BigInt(n), false);
  return out;
}

// As bitchat's own test fixture: the fingerprint is the seed byte
// repeated, the signing key is derived from the seed.
interface Ident {
  priv: Uint8Array;
  pub: Uint8Array;
  fpBytes: Uint8Array;
  fp: string;
  nick: string;
  nostrPriv?: Uint8Array;
  nostrPub?: Uint8Array;
}
function ident(seed: number, withNostr = false): Ident {
  const priv = new Uint8Array(32).fill(seed);
  const fpBytes = new Uint8Array(32).fill(seed);
  const nostrPriv = withNostr
    ? new Uint8Array(32).fill(seed + 0x40)
    : undefined;
  return {
    priv,
    pub: ed25519.getPublicKey(priv),
    fpBytes,
    fp: bytesToHex(fpBytes),
    nick: `peer-${bytesToHex(fpBytes).slice(0, 4)}`,
    nostrPriv,
    nostrPub: nostrPriv && schnorr.getPublicKey(nostrPriv),
  };
}
function asMember(i: Ident): GroupMember {
  return {
    fingerprint: i.fp,
    signingKey: i.pub,
    nickname: i.nick,
    ...(i.nostrPub ? { nostrPubkeyHex: bytesToHex(i.nostrPub) } : {}),
  };
}

function swiftRoster(members: Ident[]): Uint8Array {
  const parts: Uint8Array[] = [new Uint8Array([members.length])];
  for (const m of members) {
    const nick = te.encode(m.nick);
    parts.push(m.fpBytes, m.pub, new Uint8Array([nick.length]), nick);
  }
  return concatBytes(...parts);
}

// The member routing map: roster order, members with a key.
function swiftRouting(members: Ident[]): Uint8Array | null {
  const with_ = members.filter((m) => m.nostrPub !== undefined);
  if (with_.length === 0) return null;
  return concatBytes(
    new Uint8Array([with_.length]),
    ...with_.flatMap((m) => [m.fpBytes, m.nostrPub!]),
  );
}

interface SwiftStateArgs {
  groupID: Uint8Array;
  name: string;
  key: Uint8Array;
  epoch: number;
  members: Ident[];
  creator: Ident;
  admins?: Ident[];
  signer?: Ident;
  crew?: boolean;
  // Extra TLVs appended at the end, as a later client might add.
  trailing?: Uint8Array[];
}

// A signed, encoded state. Every state carries 0x0C.
function swiftState(a: SwiftStateArgs): Uint8Array {
  const admins = a.admins ?? [a.creator];
  const signer = a.signer ?? a.creator;
  const crew = a.crew ?? false;
  const roster = swiftRoster(a.members);
  const routing = swiftRouting(a.members);
  const isV2 =
    signer.fp !== a.creator.fp ||
    admins.length !== 1 ||
    admins[0].fp !== a.creator.fp ||
    crew;
  const adminsHash = sha256(
    te.encode(
      admins
        .map((x) => x.fp)
        .sort()
        .join(","),
    ),
  );
  const common = [
    a.groupID,
    u32(a.epoch),
    sha256(a.key),
    sha256(roster),
    sha256(te.encode(a.name)),
  ];
  const legacy = isV2
    ? concatBytes(
        te.encode("bitchat-group-v2"),
        ...common,
        adminsHash,
        sha256(te.encode(signer.fp)),
        new Uint8Array([crew ? 1 : 0]),
      )
    : concatBytes(te.encode("bitchat-group-v1"), ...common);
  const v3 = concatBytes(
    te.encode("bitchat-group-v3"),
    ...common,
    sha256(te.encode(a.creator.fp)),
    adminsHash,
    sha256(te.encode(signer.fp)),
    new Uint8Array([crew ? 1 : 0]),
    sha256(routing ?? new Uint8Array(0)),
  );
  const parts = [
    tlv(0x01, a.groupID),
    tlv(0x02, te.encode(a.name)),
    tlv(0x03, a.key),
    tlv(0x04, u32(a.epoch)),
    tlv(0x05, roster),
    tlv(0x06, a.creator.fpBytes),
    tlv(0x07, ed25519.sign(legacy, signer.priv)),
  ];
  if (routing !== null) parts.push(tlv(0x08, routing));
  if (isV2) {
    parts.push(
      tlv(
        0x09,
        concatBytes(
          new Uint8Array([admins.length]),
          ...admins.map((x) => x.fpBytes),
        ),
      ),
      tlv(0x0a, signer.fpBytes),
      tlv(0x0b, new Uint8Array([crew ? 1 : 0])),
    );
  }
  parts.push(tlv(0x0c, ed25519.sign(v3, signer.priv)), ...(a.trailing ?? []));
  return concatBytes(...parts);
}

// Splits encoded TLVs, to drop or reorder one in a test.
function splitTLV(data: Uint8Array): { type: number; raw: Uint8Array }[] {
  const out: { type: number; raw: Uint8Array }[] = [];
  let off = 0;
  while (off < data.length) {
    const len = (data[off + 1] << 8) | data[off + 2];
    out.push({ type: data[off], raw: data.slice(off, off + 3 + len) });
    off += 3 + len;
  }
  return out;
}
function withoutTLV(data: Uint8Array, type: number): Uint8Array {
  return concatBytes(
    ...splitTLV(data)
      .filter((f) => f.type !== type)
      .map((f) => f.raw),
  );
}
function replaceTLV(
  data: Uint8Array,
  type: number,
  value: Uint8Array,
): Uint8Array {
  return concatBytes(
    ...splitTLV(data).map((f) => (f.type === type ? tlv(type, value) : f.raw)),
  );
}

const GROUP_ID = Uint8Array.from({ length: 16 }, (_, i) => i);
const KEY = new Uint8Array(32).fill(0x42);
const NAME = "trail crew";

// ---- state ----

describe("bitchat group state", () => {
  const creator = ident(0xc1);
  const coAdmin = ident(0xb2);
  const airhop = ident(0xa3);

  test("a 17-member roster from the creator decodes and verifies", () => {
    const members = [
      creator,
      airhop,
      ...Array.from({ length: 15 }, (_, i) => ident(i + 1)),
    ];
    const bytes = swiftState({
      groupID: GROUP_ID,
      name: NAME,
      key: KEY,
      epoch: 3,
      members,
      creator,
    });
    const state = decodeGroupState(bytes)!;
    expect(state.members).toHaveLength(17);
    expect(state.signerFingerprint).toBe(creator.fp);
    expect(state.adminFingerprints).toEqual([creator.fp]);
    expect(state.crewModeEnabled).toBe(false);
    expect(state.signatureV3).toBeDefined();
    expect(verifyGroupState(state)).toBe(true);
    expect(verifyGroupStateFromSender(state, creator.fp)).toBe(true);

    // Airhop's creator signs the same bytes.
    const ours = signGroupState(
      {
        groupID: GROUP_ID,
        name: NAME,
        epoch: 3,
        members: members.map(asMember),
        creatorFingerprint: creator.fp,
      },
      KEY,
      creator.priv,
    )!;
    expect(bytesToHex(encodeGroupState(ours)!)).toBe(bytesToHex(bytes));
  });

  test("the roster cap is 64", () => {
    const atCap = Array.from({ length: GROUP_MAX_MEMBERS }, (_, i) =>
      asMember(ident(i + 1)),
    );
    const blob = encodeRoster(atCap)!;
    expect(decodeRoster(blob)).toHaveLength(64);
    const overCount = blob.slice();
    overCount[0] = 65;
    expect(decodeRoster(overCount)).toBeNull();
    expect(encodeRoster([...atCap, asMember(ident(0x99))])).toBeNull();
  });

  describe("signed by a co-admin (v2)", () => {
    const args: SwiftStateArgs = {
      groupID: GROUP_ID,
      name: NAME,
      key: KEY,
      epoch: 4,
      members: [creator, coAdmin, airhop],
      creator,
      admins: [creator, coAdmin],
      signer: coAdmin,
    };
    const bytes = swiftState(args);
    const held = {
      creatorFingerprint: creator.fp,
      adminFingerprints: [creator.fp, coAdmin.fp],
      members: [creator, coAdmin, airhop].map(asMember),
    };

    test("decodes the admin list and the signer", () => {
      const state = decodeGroupState(bytes)!;
      expect(state.adminFingerprints).toEqual([creator.fp, coAdmin.fp]);
      expect(groupStateSigner(state)).toBe(coAdmin.fp);
      expect(isGroupAdmin(state, coAdmin.fp)).toBe(true);
      expect(isGroupAdmin(state, airhop.fp)).toBe(false);
      expect(verifyGroupState(state)).toBe(true);
    });

    test("re-encodes to the same bytes", () => {
      expect(bytesToHex(encodeGroupState(decodeGroupState(bytes)!)!)).toBe(
        bytesToHex(bytes),
      );
    });

    test("Airhop signing as the co-admin matches bitchat", () => {
      const ours = signGroupState(
        {
          groupID: GROUP_ID,
          name: NAME,
          epoch: 4,
          members: args.members.map(asMember),
          creatorFingerprint: creator.fp,
          adminFingerprints: [creator.fp, coAdmin.fp],
        },
        KEY,
        coAdmin.priv,
        coAdmin.fp,
      )!;
      expect(bytesToHex(encodeGroupState(ours)!)).toBe(bytesToHex(bytes));
    });

    test("the Noise sender must be the signer", () => {
      const state = decodeGroupState(bytes)!;
      expect(verifyGroupStateFromSender(state, coAdmin.fp)).toBe(true);
      expect(verifyGroupStateFromSender(state, coAdmin.fp, held)).toBe(true);
      expect(verifyGroupStateFromSender(state, creator.fp)).toBe(false);
      expect(verifyGroupStateFromSender(state, airhop.fp, held)).toBe(false);
    });

    // A validly signed state from a co-admin that drops the creator would
    // leave the group with no founder to pin, so bitchat refuses it.
    test("refuses a state that drops the creator", () => {
      expect(
        decodeGroupState(swiftState({ ...args, admins: [coAdmin] })),
      ).toBeNull();
      expect(
        decodeGroupState(swiftState({ ...args, members: [coAdmin, airhop] })),
      ).toBeNull();
      // Signed over the list it names, so only the creator check refuses it.
      const signed = signGroupState(
        {
          groupID: GROUP_ID,
          name: NAME,
          epoch: 4,
          members: args.members.map(asMember),
          creatorFingerprint: creator.fp,
          adminFingerprints: [coAdmin.fp],
        },
        KEY,
        coAdmin.priv,
        coAdmin.fp,
      )!;
      expect(verifyGroupState(signed)).toBe(false);
    });

    test("a held group pins its own admins, not the state's", () => {
      const state = decodeGroupState(bytes)!;
      expect(
        verifyGroupStateFromSender(state, coAdmin.fp, {
          ...held,
          adminFingerprints: [creator.fp],
        }),
      ).toBe(false);
    });

    test("a held group pins the signer's signing key", () => {
      const state = decodeGroupState(bytes)!;
      const members = held.members.map((m) =>
        m.fingerprint === coAdmin.fp
          ? { ...m, signingKey: ident(0x77).pub }
          : m,
      );
      expect(
        verifyGroupStateFromSender(state, coAdmin.fp, { ...held, members }),
      ).toBe(false);
    });

    test("a member who names itself signer and admin is refused", () => {
      // Self-promotion: Airhop's member signs a state listing itself as admin.
      // On first contact the state vouches for itself, as on bitchat; a
      // held group refuses it.
      const forged = decodeGroupState(
        swiftState({ ...args, admins: [creator, airhop], signer: airhop }),
      )!;
      expect(verifyGroupStateFromSender(forged, airhop.fp, held)).toBe(false);
    });

    test("the crew byte is covered by the v2 signature", () => {
      const tampered = replaceTLV(bytes, 0x0b, new Uint8Array([1]));
      expect(verifyGroupState(decodeGroupState(tampered)!)).toBe(false);
    });

    test("a v1 signature does not pass in a v2 state", () => {
      // The same signer, so only the preimage's version differs.
      const v1Only = swiftState({
        ...args,
        creator: coAdmin,
        admins: [coAdmin],
        signer: coAdmin,
      });
      const legacy = splitTLV(v1Only).find((f) => f.type === 0x07)!;
      const spliced = replaceTLV(bytes, 0x07, legacy.raw.slice(3));
      expect(verifyGroupState(decodeGroupState(spliced)!)).toBe(false);
    });

    test("relabeling the signer breaks the signature", () => {
      const state = decodeGroupState(swiftState({ ...args, signer: coAdmin }))!;
      const relabeled: GroupStatePayload = {
        ...state,
        signerFingerprint: creator.fp,
      };
      expect(verifyGroupState(relabeled)).toBe(false);
    });

    test("an unknown TLV anywhere is skipped without breaking either signature", () => {
      const fields = splitTLV(bytes);
      const unknownMid = tlv(0x0e, new Uint8Array([1, 2, 3]));
      const unknownEnd = tlv(0xf0, new Uint8Array(40).fill(7));
      const mixed = concatBytes(
        ...fields.slice(0, 3).map((f) => f.raw),
        unknownMid,
        ...fields.slice(3).map((f) => f.raw),
        unknownEnd,
      );
      const state = decodeGroupState(mixed)!;
      expect(verifyGroupStateFromSender(state, coAdmin.fp, held)).toBe(true);
    });
  });

  describe("with member routing (v3)", () => {
    const nCreator = ident(0xc1, true);
    const nAirhop = ident(0xa3, true);
    const meshOnly = ident(0x05);
    const args: SwiftStateArgs = {
      groupID: GROUP_ID,
      name: NAME,
      key: KEY,
      epoch: 7,
      members: [nCreator, meshOnly, nAirhop],
      creator: nCreator,
    };
    const bytes = swiftState(args);

    test("decodes each member's Nostr key and verifies 0x0C", () => {
      const state = decodeGroupState(bytes)!;
      expect(state.members.map((m) => m.nostrPubkeyHex)).toEqual([
        bytesToHex(nCreator.nostrPub!),
        undefined,
        bytesToHex(nAirhop.nostrPub!),
      ]);
      expect(verifyGroupState(state)).toBe(true);
    });

    test("Airhop emits byte-identical 0x08 and 0x0C", () => {
      const ours = signGroupState(
        {
          groupID: GROUP_ID,
          name: NAME,
          epoch: 7,
          members: args.members.map(asMember),
          creatorFingerprint: nCreator.fp,
        },
        KEY,
        nCreator.priv,
      )!;
      expect(bytesToHex(encodeGroupState(ours)!)).toBe(bytesToHex(bytes));
      expect(verifyGroupState(ours)).toBe(true);
    });

    test("0x08 without 0x0C is refused at decode", () => {
      expect(decodeGroupState(withoutTLV(bytes, 0x0c))).toBeNull();
    });

    test("dropping 0x08 breaks the v3 signature", () => {
      const state = decodeGroupState(withoutTLV(bytes, 0x08))!;
      expect(state.members.every((m) => m.nostrPubkeyHex === undefined)).toBe(
        true,
      );
      expect(verifyGroupState(state)).toBe(false);
    });

    test("a reordered map is not canonical", () => {
      const reordered = concatBytes(
        new Uint8Array([2]),
        nAirhop.fpBytes,
        nAirhop.nostrPub!,
        nCreator.fpBytes,
        nCreator.nostrPub!,
      );
      expect(decodeGroupState(replaceTLV(bytes, 0x08, reordered))).toBeNull();
    });

    test("a map naming someone off the roster is refused", () => {
      const stranger = ident(0x66, true);
      const map = concatBytes(
        new Uint8Array([3]),
        nCreator.fpBytes,
        nCreator.nostrPub!,
        nAirhop.fpBytes,
        nAirhop.nostrPub!,
        stranger.fpBytes,
        stranger.nostrPub!,
      );
      expect(decodeGroupState(replaceTLV(bytes, 0x08, map))).toBeNull();
    });

    test("a swapped route fails the v3 signature", () => {
      const map = concatBytes(
        new Uint8Array([2]),
        nCreator.fpBytes,
        nAirhop.nostrPub!,
        nAirhop.fpBytes,
        nCreator.nostrPub!,
      );
      const state = decodeGroupState(replaceTLV(bytes, 0x08, map))!;
      expect(verifyGroupState(state)).toBe(false);
    });

    test("a second 0x08 or 0x0C is refused", () => {
      const routing = splitTLV(bytes).find((f) => f.type === 0x08)!.raw;
      const sigV3 = splitTLV(bytes).find((f) => f.type === 0x0c)!.raw;
      expect(decodeGroupState(concatBytes(bytes, routing))).toBeNull();
      expect(decodeGroupState(concatBytes(bytes, sigV3))).toBeNull();
    });
  });

  test("a 0x0C that fails is fatal even without routing", () => {
    const bytes = swiftState({
      groupID: GROUP_ID,
      name: NAME,
      key: KEY,
      epoch: 1,
      members: [creator, airhop],
      creator,
    });
    const bad = replaceTLV(bytes, 0x0c, new Uint8Array(64).fill(1));
    expect(verifyGroupState(decodeGroupState(bad)!)).toBe(false);
  });

  test("a key-sync request never decodes as a state", () => {
    const req = signGroupKeySyncRequest(
      {
        groupID: GROUP_ID,
        currentEpoch: 1,
        observedEpoch: 2,
        requesterFingerprint: airhop.fp,
        timestampMs: 1_700_000_000_000,
      },
      airhop.priv,
    )!;
    expect(decodeGroupState(encodeGroupKeySyncRequest(req)!)).toBeNull();
  });

  test("defaults admins to the creator when the wire leaves them out", () => {
    expect(groupAdmins({ creatorFingerprint: creator.fp })).toEqual([
      creator.fp,
    ]);
  });
});

// ---- messages ----

interface SwiftMessageArgs {
  sender: Ident;
  messageID: string;
  nickname: string;
  timestampMs: number;
  content: string;
  epoch: number;
  withV2?: boolean;
  binding?: Uint8Array[]; // 0x07, 0x08, 0x09 values
  trailing?: Uint8Array[];
}

// The sealed message's inner TLV, before encryption.
function swiftInner(a: SwiftMessageArgs): Uint8Array {
  const lp = (b: Uint8Array) => concatBytes(u32(b.length), b);
  const mid = te.encode(a.messageID);
  const nick = te.encode(a.nickname);
  const body = te.encode(a.content);
  const v1 = concatBytes(
    te.encode("bitchat-group-msg-v1"),
    GROUP_ID,
    u32(a.epoch),
    mid,
    u64(a.timestampMs),
    body,
  );
  const v2 = concatBytes(
    te.encode("bitchat-group-msg-v2"),
    GROUP_ID,
    u32(a.epoch),
    lp(mid),
    lp(nick),
    u64(a.timestampMs),
    lp(body),
  );
  const parts = [
    tlv(0x01, mid),
    tlv(0x02, a.sender.pub),
    tlv(0x03, nick),
    tlv(0x04, u64(a.timestampMs)),
    tlv(0x05, body),
    tlv(0x06, ed25519.sign(v1, a.sender.priv)),
  ];
  if (a.withV2 !== false)
    parts.push(tlv(0x0d, ed25519.sign(v2, a.sender.priv)));
  if (a.binding) {
    parts.push(
      tlv(0x07, a.binding[0]),
      tlv(0x08, a.binding[1]),
      tlv(0x09, a.binding[2]),
    );
  }
  parts.push(...(a.trailing ?? []));
  return concatBytes(...parts);
}

const NONCE = new Uint8Array(12).fill(0x0a);

function swiftEnvelope(inner: Uint8Array, epoch: number): Uint8Array {
  const aad = concatBytes(GROUP_ID, u32(epoch));
  return concatBytes(
    tlv(0x01, GROUP_ID),
    tlv(0x02, u32(epoch)),
    tlv(0x03, NONCE),
    tlv(0x04, chacha20poly1305(KEY, NONCE, aad).encrypt(inner)),
  );
}

function open(bytes: Uint8Array) {
  return openGroupMessage(decodeGroupEnvelope(bytes)!, KEY);
}

// The member Nostr binding, both halves signed.
function swiftBinding(member: Ident, nostr: Ident): Uint8Array[] {
  const content = concatBytes(
    te.encode("bitchat-group-nostr-bind-v1"),
    member.pub,
    nostr.nostrPub!,
  );
  return [
    nostr.nostrPub!,
    ed25519.sign(content, member.priv),
    schnorr.sign(sha256(content), nostr.nostrPriv!, new Uint8Array(32).fill(3)),
  ];
}

describe("bitchat group message", () => {
  const alice = ident(0xc1, true);
  const eve = ident(0xe3, true);
  const base: SwiftMessageArgs = {
    sender: alice,
    messageID: "msg-1",
    nickname: "alice",
    timestampMs: 1_750_000_000_000,
    content: "meet at the ridge",
    epoch: 2,
  };

  test("a message with 0x0D opens with its nickname", () => {
    const opened = open(swiftEnvelope(swiftInner(base), 2))!;
    expect(opened.content).toBe("meet at the ridge");
    expect(opened.senderNickname).toBe("alice");
    expect(opened.senderNostrPubkeyHex).toBeUndefined();
  });

  // Without it the name is unsigned, so any member could re-seal a post under
  // another.
  test("a message without 0x0D is refused", () => {
    expect(
      open(swiftEnvelope(swiftInner({ ...base, withV2: false }), 2)),
    ).toBeNull();
  });

  test.each(["msg\n1", "msg\u00001", "msg\u007f"])(
    "a message ID with a control character is refused (%j)",
    (messageID) => {
      expect(
        open(swiftEnvelope(swiftInner({ ...base, messageID }), 2)),
      ).toBeNull();
    },
  );

  test("a renamed copy re-sealed by another member is refused", () => {
    // The v1 signature does not cover the name, so it still verifies; the v2
    // one does, and fails.
    const original = splitTLV(swiftInner(base));
    const renamed = concatBytes(
      ...original.map((f) =>
        f.type === 0x03 ? tlv(0x03, te.encode("mallory")) : f.raw,
      ),
    );
    expect(open(swiftEnvelope(renamed, 2))).toBeNull();
  });

  test("0x06 stays mandatory beside 0x0D", () => {
    const noV1 = concatBytes(
      ...splitTLV(swiftInner(base))
        .filter((f) => f.type !== 0x06)
        .map((f) => f.raw),
    );
    expect(open(swiftEnvelope(noV1, 2))).toBeNull();
  });

  test("Airhop seals the same inner bytes, 0x0D included", () => {
    const sealed = sealGroupMessage({
      content: base.content,
      messageID: base.messageID,
      senderNickname: base.nickname,
      senderSigningKey: alice.pub,
      senderSigningPrivKey: alice.priv,
      timestampMs: base.timestampMs,
      groupID: GROUP_ID,
      epoch: 2,
      key: KEY,
    })!;
    const env = decodeGroupEnvelope(sealed)!;
    const inner = chacha20poly1305(
      KEY,
      env.nonce,
      concatBytes(GROUP_ID, u32(2)),
    ).decrypt(env.ciphertext);
    expect(bytesToHex(inner)).toBe(bytesToHex(swiftInner(base)));
    expect(openGroupMessage(env, KEY)!.senderNickname).toBe("alice");
  });

  test("Crew Radar fields and unknown TLVs are skipped", () => {
    const trailing = [
      tlv(0x0a, new Uint8Array(15).fill(1)),
      tlv(0x0b, new Uint8Array([0, 80])),
      tlv(0x0c, new Uint8Array(64).fill(2)),
      tlv(0x0e, new Uint8Array([9])),
    ];
    const opened = open(swiftEnvelope(swiftInner({ ...base, trailing }), 2))!;
    expect(opened.content).toBe("meet at the ridge");
  });

  describe("member Nostr binding (inner 0x07 to 0x09)", () => {
    test("a valid binding yields the sender's Nostr key", () => {
      const binding = swiftBinding(alice, alice);
      const opened = open(swiftEnvelope(swiftInner({ ...base, binding }), 2))!;
      expect(opened.senderNostrPubkeyHex).toBe(bytesToHex(alice.nostrPub!));
    });

    test("another member's binding spliced on is ignored, not fatal", () => {
      const binding = swiftBinding(eve, eve);
      const opened = open(swiftEnvelope(swiftInner({ ...base, binding }), 2))!;
      expect(opened.content).toBe("meet at the ridge");
      expect(opened.senderNostrPubkeyHex).toBeUndefined();
    });

    test("claiming someone else's Nostr key fails the Schnorr half", () => {
      const content = concatBytes(
        te.encode("bitchat-group-nostr-bind-v1"),
        eve.pub,
        alice.nostrPub!,
      );
      const forged = [
        alice.nostrPub!,
        ed25519.sign(content, eve.priv),
        swiftBinding(eve, eve)[2],
      ];
      const opened = open(
        swiftEnvelope(swiftInner({ ...base, sender: eve, binding: forged }), 2),
      )!;
      expect(opened.senderNostrPubkeyHex).toBeUndefined();
    });

    test("Airhop's binding verifies and lands after 0x0D", () => {
      const binding = makeSignedNostrBinding(
        alice.pub,
        alice.priv,
        alice.nostrPriv!,
      )!;
      expect(verifySignedNostrBinding(binding, alice.pub)).toBe(true);
      expect(verifySignedNostrBinding(binding, eve.pub)).toBe(false);
      const sealed = sealGroupMessage({
        content: base.content,
        messageID: base.messageID,
        senderNickname: base.nickname,
        senderSigningKey: alice.pub,
        senderSigningPrivKey: alice.priv,
        senderNostrBinding: binding,
        timestampMs: base.timestampMs,
        groupID: GROUP_ID,
        epoch: 2,
        key: KEY,
      })!;
      const env = decodeGroupEnvelope(sealed)!;
      const inner = chacha20poly1305(
        KEY,
        env.nonce,
        concatBytes(GROUP_ID, u32(2)),
      ).decrypt(env.ciphertext);
      expect(splitTLV(inner).map((f) => f.type)).toEqual([
        0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x0d, 0x07, 0x08, 0x09,
      ]);
      expect(openGroupMessage(env, KEY)!.senderNostrPubkeyHex).toBe(
        bytesToHex(alice.nostrPub!),
      );
    });
  });
});
