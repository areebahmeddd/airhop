// Channel keys are stored as they are, so these pin the exact strings. The
// teleported-cell key also matches bitchat's for the same cell, so a round trip
// that loses or mangles the geohash puts the two apps in different rooms.

import {
  dmChannel,
  geohashChannel,
  groupChannel,
  groupIDOf,
  isDmChannel,
  isGroupChannel,
  isManualGeoChannel,
  isNostrDmChannel,
  manualGeohashOf,
  peerIDOfDm,
} from "../channel-key";
import { nostrId } from "../username";

describe("DM and group keys", () => {
  it("builds and reads back a mesh DM key", () => {
    const channel = dmChannel("0123456789abcdef");
    expect(channel).toBe("dm:0123456789abcdef");
    expect(isDmChannel(channel)).toBe(true);
    expect(isNostrDmChannel(channel)).toBe(false);
    expect(peerIDOfDm(channel)).toBe("0123456789abcdef");
  });

  it("keys a Nostr-only DM by the prefixed pubkey", () => {
    const channel = dmChannel(nostrId("ab12"));
    expect(channel).toBe("dm:nostr_ab12");
    expect(isNostrDmChannel(channel)).toBe(true);
    expect(peerIDOfDm(channel)).toBe("nostr_ab12");
  });

  it("builds and reads back a group key", () => {
    const channel = groupChannel("feed");
    expect(channel).toBe("group:feed");
    expect(isGroupChannel(channel)).toBe(true);
    expect(isDmChannel(channel)).toBe(false);
    expect(groupIDOf(channel)).toBe("feed");
  });

  it("recognizes neither in a public channel name", () => {
    expect(isDmChannel("#mesh")).toBe(false);
    expect(isGroupChannel("#mesh")).toBe(false);
  });
});

describe("teleported cell channels", () => {
  it("recognizes a teleported cell, and not a named location channel", () => {
    expect(isManualGeoChannel("geohash:tdr1k")).toBe(true);
    expect(isManualGeoChannel("#city")).toBe(false);
  });

  it("round-trips a geohash through the channel key", () => {
    const channel = geohashChannel("tdr1k");
    expect(channel).toBe("geohash:tdr1k");
    expect(manualGeohashOf(channel)).toBe("tdr1k");
  });

  it("returns null geohash for a non-manual channel", () => {
    expect(manualGeohashOf("#city")).toBeNull();
    expect(manualGeohashOf("group:abcd")).toBeNull();
  });
});
