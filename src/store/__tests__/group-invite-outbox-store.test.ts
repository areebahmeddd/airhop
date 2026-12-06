// Group states owed to a member not reachable yet, and which of them are kept.

import {
  encodeGroupState,
  type GroupStatePayload,
} from "@core/mesh/rooms/group-protocol";
import { NoisePayloadType } from "@core/mesh/wire/noise-payload";
import {
  clearOwedGroupStates,
  holdGroupRelayCopy,
  OWED_STATE_TTL_MS,
  queueOwedGroupState,
  takeGroupRelayCopies,
  takeOwedGroupStates,
} from "../group-invite-outbox-store";

const KEY_UPDATE = NoisePayloadType.GROUP_KEY_UPDATE;

function state(groupByte: number, epoch: number): Uint8Array {
  const payload: GroupStatePayload = {
    groupID: new Uint8Array(16).fill(groupByte),
    name: "trip",
    epoch,
    members: [
      {
        fingerprint: "ab".repeat(32),
        signingKey: new Uint8Array(32).fill(1),
        nickname: "ana",
      },
    ],
    creatorFingerprint: "cd".repeat(32),
    key: new Uint8Array(32).fill(epoch),
    signature: new Uint8Array(64),
  };
  return encodeGroupState(payload)!;
}

beforeEach(() => clearOwedGroupStates());

describe("queueOwedGroupState", () => {
  // Sent together over several hops, an older state can land after the newer
  // one that replaced it: a removal overtaken by the key update it followed.
  it("keeps only the newest epoch of a group", () => {
    queueOwedGroupState("peer", KEY_UPDATE, state(1, 2));
    queueOwedGroupState("peer", KEY_UPDATE, state(1, 3));
    queueOwedGroupState("peer", KEY_UPDATE, state(1, 2));
    const owed = takeOwedGroupStates("peer");
    expect(owed).toHaveLength(1);
    expect(owed[0].stateBytes).toEqual(state(1, 3));
  });

  it("leaves other groups alone", () => {
    queueOwedGroupState("peer", KEY_UPDATE, state(1, 5));
    queueOwedGroupState("peer", KEY_UPDATE, state(2, 1));
    expect(takeOwedGroupStates("peer")).toHaveLength(2);
  });
});

describe("group relay copies", () => {
  const copy = (heldAtMs: number) => ({ npub: "n", envelope: "e", heldAtMs });

  it("keeps the newer copy for a key, whatever order they are put back in", () => {
    holdGroupRelayCopy("state:n:g", copy(200));
    holdGroupRelayCopy("state:n:g", copy(100));
    expect(takeGroupRelayCopies(300)).toEqual([["state:n:g", copy(200)]]);
    expect(takeGroupRelayCopies(300)).toEqual([]);
  });

  it("past the cap, drops the oldest copy", () => {
    for (let i = 1; i <= 257; i++) holdGroupRelayCopy(`state:n:${i}`, copy(i));
    const kept = takeGroupRelayCopies(300).map(([k]) => k);
    expect(kept).toHaveLength(256);
    expect(kept).not.toContain("state:n:1");
    expect(kept[0]).toBe("state:n:2");
  });

  it("drops a copy past the TTL, and the wipe clears them", () => {
    holdGroupRelayCopy("state:n:a", copy(0));
    holdGroupRelayCopy("state:n:b", copy(OWED_STATE_TTL_MS));
    expect(takeGroupRelayCopies(OWED_STATE_TTL_MS + 1).map(([k]) => k)).toEqual(
      ["state:n:b"],
    );
    holdGroupRelayCopy("state:n:c", copy(0));
    clearOwedGroupStates();
    expect(takeGroupRelayCopies(1)).toEqual([]);
  });
});
