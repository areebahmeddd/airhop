// Group store: persistence, epoch replacement, and the two-party state->message
// flow (creator signs state, member ingests it and opens a sealed message).
import {
  decodeGroupEnvelope,
  groupFingerprint,
  newGroupID,
  newGroupKey,
  openGroupMessage,
  sealGroupMessage,
  signGroupState,
  type BitchatGroup,
  type GroupMember,
} from "@core/mesh/rooms/group-protocol";
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { groupChannel } from "@utils/channel-key";
import { createMMKV } from "react-native-mmkv";
import { RETIRED_KEY_TTL_MS, useGroupStore } from "../group-store";

function member(nick: string): { member: GroupMember; signPriv: Uint8Array } {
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

describe("group store", () => {
  beforeEach(() => {
    useGroupStore.setState({
      groups: [],
      left: {},
      removedNames: {},
      invites: [],
    });
    createMMKV({ id: "group-store" }).clearAll();
  });

  it("stores a local group and returns it in runtime (bytes) form", () => {
    const creator = member("me");
    const group: BitchatGroup = {
      groupID: newGroupID(),
      name: "crew",
      epoch: 0,
      members: [creator.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    const key = newGroupKey();
    useGroupStore.getState().upsertLocal(group, key);

    const rt = useGroupStore.getState().getByID(group.groupID)!;
    expect(rt.name).toBe("crew");
    expect([...rt.key]).toEqual([...key]);
    expect(rt.members[0].signingKey).toBeInstanceOf(Uint8Array);
    const channel = groupChannel(bytesToHex(group.groupID));
    expect(useGroupStore.getState().nameForChannel(channel)).toBe("crew");
  });

  // The fingerprint is a hash of the Noise key. The roster pairs it with a
  // signing key the state itself supplies, so that key is pinned as well.
  it("refuses a creator whose signing key changed", () => {
    const creator = member("me");
    const groupID = newGroupID();
    const base: BitchatGroup = {
      groupID,
      name: "g",
      epoch: 1,
      members: [creator.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    useGroupStore.getState().upsertLocal(base, newGroupKey());
    const forged = { ...creator.member, signingKey: new Uint8Array(32) };
    useGroupStore
      .getState()
      .upsertLocal({ ...base, epoch: 2, members: [forged] }, newGroupKey());
    expect(useGroupStore.getState().get(bytesToHex(groupID))!.epoch).toBe(1);
  });

  it("keeps one valid entry per group when loading", () => {
    const creator = member("me");
    const stored = (epoch: number, withCreator: boolean) => ({
      groupID: "ab".repeat(16),
      name: "g",
      epoch,
      members: withCreator
        ? [
            {
              fingerprint: creator.member.fingerprint,
              signingKey: "cd".repeat(32),
              nickname: "me",
            },
          ]
        : [],
      creatorFingerprint: creator.member.fingerprint,
      key: "ef".repeat(32),
    });
    // The storage mock is module state, so it is seeded in the same isolated
    // registry the store loads from.
    jest.isolateModules(() => {
      const mmkv =
        require("react-native-mmkv") as typeof import("react-native-mmkv");
      mmkv
        .createMMKV({ id: "group-store" })
        .set(
          "groups",
          JSON.stringify([stored(1, true), stored(3, true), stored(5, false)]),
        );
      const { useGroupStore: reloaded } =
        require("../group-store") as typeof import("../group-store");
      expect(reloaded.getState().groups.map((g) => g.epoch)).toEqual([3]);
    });
  });

  it("adopts a newer epoch and ignores an older one", () => {
    const creator = member("me");
    const groupID = newGroupID();
    const base: BitchatGroup = {
      groupID,
      name: "g",
      epoch: 1,
      members: [creator.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    useGroupStore.getState().upsertLocal(base, newGroupKey());
    // Older epoch: ignored.
    useGroupStore.getState().upsertLocal({ ...base, epoch: 0 }, newGroupKey());
    expect(useGroupStore.getState().get(bytesToHex(groupID))!.epoch).toBe(1);
    // Newer epoch: adopted.
    const newKey = newGroupKey();
    useGroupStore.getState().upsertLocal({ ...base, epoch: 2 }, newKey);
    const rt = useGroupStore.getState().get(bytesToHex(groupID))!;
    expect(rt.epoch).toBe(2);
    expect([...rt.key]).toEqual([...newKey]);
  });

  it("carries a signed state from creator to member, who opens a message", () => {
    const creator = member("creator");
    const me = member("me");
    const groupID = newGroupID();
    const key = newGroupKey();
    const group: BitchatGroup = {
      groupID,
      name: "trip",
      epoch: 0,
      members: [creator.member, me.member],
      creatorFingerprint: creator.member.fingerprint,
    };
    const state = signGroupState(group, key, creator.signPriv)!;

    // Member ingests the verified state.
    useGroupStore.getState().upsertFromState(state);
    const rt = useGroupStore.getState().getByID(groupID)!;

    // The creator seals a message, and the member opens it with the stored key.
    const payload = sealGroupMessage({
      content: "wheels up",
      messageID: "g1",
      senderNickname: "creator",
      senderSigningKey: creator.member.signingKey,
      senderSigningPrivKey: creator.signPriv,
      timestampMs: 1_700_000_000_000,
      groupID,
      epoch: 0,
      key,
    })!;
    const opened = openGroupMessage(decodeGroupEnvelope(payload)!, rt.key)!;
    expect(opened.content).toBe("wheels up");
  });

  it("refuses to let a non-creator re-key a group at a higher epoch", () => {
    // groupID and epoch ride in cleartext in every group message, so an
    // attacker can read both off the air and mint a state for the same group at
    // epoch+1, naming themselves as creator and signing it with their own key.
    // Every check the ingest path makes passes: it is correctly signed, and it
    // is signed by the creator it claims. Only comparing against the creator
    // this group already has stops it. If it lands, members seal their next
    // message under the attacker's key.
    const creator = member("creator");
    const mallory = member("mallory");
    const me = member("me");
    const groupID = newGroupID();
    const realKey = newGroupKey();

    useGroupStore.getState().upsertFromState(
      signGroupState(
        {
          groupID,
          name: "trip",
          epoch: 3,
          members: [creator.member, me.member],
          creatorFingerprint: creator.member.fingerprint,
        },
        realKey,
        creator.signPriv,
      )!,
    );

    const hijack = signGroupState(
      {
        groupID, // same group
        name: "trip", // same name, so nothing looks different
        epoch: 4, // higher, so the epoch guard alone would accept it
        members: [mallory.member, me.member],
        creatorFingerprint: mallory.member.fingerprint,
      },
      newGroupKey(),
      mallory.signPriv,
    )!;
    useGroupStore.getState().upsertFromState(hijack);

    const rt = useGroupStore.getState().getByID(groupID)!;
    expect(rt.creatorFingerprint).toBe(creator.member.fingerprint);
    expect(rt.epoch).toBe(3);
    expect([...rt.key]).toEqual([...realKey]);
  });

  it("still lets the real creator rotate the key at a higher epoch", () => {
    // The other side of the boundary: pinning the creator must not freeze the
    // group. A rekey from the same creator has to keep working, or removing a
    // member would be impossible.
    const creator = member("creator");
    const me = member("me");
    const groupID = newGroupID();
    const rotated = newGroupKey();

    for (const [epoch, key] of [
      [3, newGroupKey()],
      [4, rotated],
    ] as const) {
      useGroupStore.getState().upsertFromState(
        signGroupState(
          {
            groupID,
            name: "trip",
            epoch,
            members: [creator.member, me.member],
            creatorFingerprint: creator.member.fingerprint,
          },
          key,
          creator.signPriv,
        )!,
      );
    }

    const rt = useGroupStore.getState().getByID(groupID)!;
    expect(rt.epoch).toBe(4);
    expect([...rt.key]).toEqual([...rotated]);
  });

  describe("invites", () => {
    function invite(name = "trip", epoch = 0) {
      const creator = member("creator");
      const me = member("me");
      const group: BitchatGroup = {
        groupID: newGroupID(),
        name,
        epoch,
        members: [creator.member, me.member],
        creatorFingerprint: creator.member.fingerprint,
      };
      const key = newGroupKey();
      return {
        creator,
        me,
        group,
        key,
        id: bytesToHex(group.groupID),
        state: signGroupState(group, key, creator.signPriv)!,
      };
    }

    // Who the invite came from: the peer whose session (or Nostr route)
    // carried it.
    const from = (m: { member: { fingerprint: string } }) => ({
      invitedBy: m.member.fingerprint.slice(0, 16),
      fromContact: false,
    });

    it("holds an invite without joining, and joins on accept", () => {
      const { state, id, key, creator } = invite();
      const store = useGroupStore.getState();
      expect(store.addInvite(state, from(creator))).toEqual([]);
      expect(store.get(id)).toBeUndefined();
      expect(store.invite(id)?.name).toBe("trip");
      expect(store.nameForChannel(groupChannel(id))).toBe("trip");

      expect(store.acceptInvite(id)).toBe(true);
      expect([...useGroupStore.getState().get(id)!.key]).toEqual([...key]);
      expect(useGroupStore.getState().invite(id)).toBeUndefined();
      expect(useGroupStore.getState().acceptInvite(id)).toBe(false);
    });

    it("remembers a declined invite as left, so a rotation does not ask again", () => {
      const { state, id, creator } = invite();
      const store = useGroupStore.getState();
      store.addInvite(state, from(creator));
      store.leave(id);
      expect(useGroupStore.getState().invite(id)).toBeUndefined();
      expect(useGroupStore.getState().hasLeft(id)).toBe(true);
      // A copy of the same invite by its other route is one already declined. A
      // re-add rotates the key, so it is newer.
      expect(useGroupStore.getState().leftAtOrAfter(id, 0)).toBe(true);
      expect(useGroupStore.getState().leftAtOrAfter(id, 1)).toBe(false);
    });

    it("keeps a removed group's name until its thread is left", () => {
      const { state, id, creator } = invite();
      const store = useGroupStore.getState();
      store.addInvite(state, from(creator));
      store.acceptInvite(id);
      store.markRemoved(id, 1);
      const removed = useGroupStore.getState();
      expect(removed.get(id)).toBeUndefined();
      expect(removed.leftAtOrAfter(id, 1)).toBe(true);
      expect(removed.nameForChannel(groupChannel(id))).toBe("trip");
      useGroupStore.getState().reload();
      expect(useGroupStore.getState().nameForChannel(groupChannel(id))).toBe(
        "trip",
      );
      useGroupStore.getState().leave(id);
      expect(
        useGroupStore.getState().nameForChannel(groupChannel(id)),
      ).toBeUndefined();
    });

    it("pins an invite to its creator and takes only a newer epoch", () => {
      const { state, group, key, creator } = invite();
      const store = useGroupStore.getState();
      store.addInvite(state, from(creator));

      const impostor = member("impostor");
      const hijack = signGroupState(
        {
          ...group,
          epoch: 1,
          members: [impostor.member, ...group.members],
          creatorFingerprint: impostor.member.fingerprint,
        },
        key,
        impostor.signPriv,
      )!;
      expect(store.addInvite(hijack, from(impostor))).toBeNull();

      const rotated = signGroupState(
        { ...group, epoch: 2, name: "trip 2" },
        key,
        creator.signPriv,
      )!;
      expect(store.addInvite(rotated, from(creator))).toEqual([]);
      expect(store.addInvite(state, from(creator))).toBeNull();
      expect(store.invite(bytesToHex(group.groupID))?.epoch).toBe(2);
    });

    it("keeps the newest twenty however many arrive", () => {
      const store = useGroupStore.getState();
      const dropped: string[] = [];
      const ids: string[] = [];
      for (let i = 0; i < 25; i++) {
        const next = invite(`g${i}`);
        ids.push(next.id);
        dropped.push(
          ...(store.addInvite(next.state, from(next.creator)) ?? []),
        );
      }
      const names = useGroupStore.getState().invites.map((i) => i.name);
      expect(names).toHaveLength(20);
      expect(names[0]).toBe("g5");
      // The caller removes the rows of the ones pushed out.
      expect(dropped).toEqual(ids.slice(0, 5));
    });

    it("keeps three per inviter, so a flood pushes out only its own", () => {
      const store = useGroupStore.getState();
      const friend = invite("friend");
      store.addInvite(friend.state, from(friend.creator));

      const spammer = member("spammer");
      const me = member("me");
      const dropped: string[] = [];
      const ids: string[] = [];
      for (let i = 0; i < 5; i++) {
        const group: BitchatGroup = {
          groupID: newGroupID(),
          name: `spam${i}`,
          epoch: 0,
          members: [spammer.member, me.member],
          creatorFingerprint: spammer.member.fingerprint,
        };
        ids.push(bytesToHex(group.groupID));
        const state = signGroupState(group, newGroupKey(), spammer.signPriv)!;
        dropped.push(...(store.addInvite(state, from(spammer)) ?? []));
      }

      const names = useGroupStore.getState().invites.map((i) => i.name);
      expect(names).toEqual(["friend", "spam2", "spam3", "spam4"]);
      expect(dropped).toEqual(ids.slice(0, 2));
    });

    it("holds a contact's invites past the per-inviter share", () => {
      const store = useGroupStore.getState();
      const friend = member("friend");
      const me = member("me");
      for (let i = 0; i < 5; i++) {
        const group: BitchatGroup = {
          groupID: newGroupID(),
          name: `plan${i}`,
          epoch: 0,
          members: [friend.member, me.member],
          creatorFingerprint: friend.member.fingerprint,
        };
        const state = signGroupState(group, newGroupKey(), friend.signPriv)!;
        expect(
          store.addInvite(state, { ...from(friend), fromContact: true }),
        ).toEqual([]);
      }
      expect(useGroupStore.getState().invites).toHaveLength(5);
    });
  });

  // A copy sealed just before a roster change still opens for a day. The key
  // that replaced it is never kept, and an expired one goes.
  it("keeps a replaced epoch key for a day, to open only", () => {
    jest.useFakeTimers();
    try {
      jest.setSystemTime(1_000_000);
      const creator = member("me");
      const groupID = newGroupID();
      const hex = bytesToHex(groupID);
      const base: BitchatGroup = {
        groupID,
        name: "g",
        epoch: 1,
        members: [creator.member],
        creatorFingerprint: creator.member.fingerprint,
      };
      const first = newGroupKey();
      const second = newGroupKey();
      const store = useGroupStore.getState();
      store.upsertLocal(base, first);
      store.upsertLocal({ ...base, epoch: 2 }, second);
      expect([...store.retiredKey(hex, 1)!]).toEqual([...first]);
      expect(store.retiredKey(hex, 2)).toBeUndefined();
      expect([...store.get(hex)!.key]).toEqual([...second]);

      // A same-epoch replacement keeps no copy of the losing key.
      store.upsertLocal({ ...base, epoch: 2 }, newGroupKey());
      expect(store.retiredKey(hex, 2)).toBeUndefined();
      expect([...store.retiredKey(hex, 1)!]).toEqual([...first]);

      jest.setSystemTime(1_000_000 + RETIRED_KEY_TTL_MS + 1);
      expect(store.retiredKey(hex, 1)).toBeUndefined();
      store.upsertLocal({ ...base, epoch: 3 }, newGroupKey());
      const stored = JSON.parse(
        createMMKV({ id: "group-store" }).getString("groups")!,
      ) as { retired?: { epoch: number }[] }[];
      expect(stored[0].retired?.map((r) => r.epoch)).toEqual([2]);
    } finally {
      jest.useRealTimers();
    }
  });

  it("clears everything on wipe", () => {
    const creator = member("me");
    useGroupStore.getState().upsertLocal(
      {
        groupID: newGroupID(),
        name: "g",
        epoch: 0,
        members: [creator.member],
        creatorFingerprint: creator.member.fingerprint,
      },
      newGroupKey(),
    );
    useGroupStore.getState().clearAll();
    expect(useGroupStore.getState().groups).toHaveLength(0);
    expect(
      createMMKV({ id: "group-store" }).getString("groups"),
    ).toBeUndefined();
  });
});
