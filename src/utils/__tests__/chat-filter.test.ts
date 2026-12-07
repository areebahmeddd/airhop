// A filter keeps exactly the conversations it names.

import { channelMatches, dmMatches } from "../chat-filter";

const facts = {
  unreadCount: (channel: string) => (channel.endsWith("unread") ? 2 : 0),
  isVerified: (peerID: string) => peerID === "verified",
  isNearby: (peerID: string) => peerID === "nearby",
};

describe("dmMatches", () => {
  it("keeps everything under all", () => {
    expect(dmMatches("dm:anyone", "all", facts)).toBe(true);
  });

  it("keeps only unread conversations under unread", () => {
    expect(dmMatches("dm:unread", "unread", facts)).toBe(true);
    expect(dmMatches("dm:read", "unread", facts)).toBe(false);
  });

  it("keeps only verified contacts under verified", () => {
    expect(dmMatches("dm:verified", "verified", facts)).toBe(true);
    expect(dmMatches("dm:stranger", "verified", facts)).toBe(false);
  });

  it("keeps only reachable peers under nearby", () => {
    expect(dmMatches("dm:nearby", "nearby", facts)).toBe(true);
    expect(dmMatches("dm:away", "nearby", facts)).toBe(false);
  });

  it("keeps only groups under groups", () => {
    expect(dmMatches("group:abc", "groups", facts)).toBe(true);
    expect(dmMatches("dm:anyone", "groups", facts)).toBe(false);
  });

  // "group:" sliced as a DM reads as peer "up:...", which no fact should match.
  it("keeps no group under a filter about one person", () => {
    const yesToAll = { ...facts, isVerified: () => true, isNearby: () => true };
    expect(dmMatches("group:abc", "verified", yesToAll)).toBe(false);
    expect(dmMatches("group:abc", "nearby", yesToAll)).toBe(false);
  });

  it("keeps an unread group under unread", () => {
    expect(dmMatches("group:unread", "unread", facts)).toBe(true);
  });
});

describe("channelMatches", () => {
  const channelFacts = {
    unreadCount: facts.unreadCount,
    isPrivate: (channel: string) => channel === "#keyed",
  };

  it("keeps everything under all", () => {
    expect(channelMatches("#public", "all", channelFacts)).toBe(true);
  });

  it("keeps only unread channels under unread", () => {
    expect(channelMatches("#unread", "unread", channelFacts)).toBe(true);
    expect(channelMatches("#public", "unread", channelFacts)).toBe(false);
  });

  it("keeps keyed rooms under private", () => {
    expect(channelMatches("#keyed", "private", channelFacts)).toBe(true);
    expect(channelMatches("#public", "private", channelFacts)).toBe(false);
  });
});
