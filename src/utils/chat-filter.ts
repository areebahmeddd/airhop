// Which conversations a filter on the Chats screen keeps. Pure predicates
// over facts the caller holds, so both lists filter the same way and the rule
// is testable without a store.

import { isGroupChannel, peerIDOfDm } from "./channel-key";

export const DM_FILTERS = [
  "all",
  "unread",
  "groups",
  "verified",
  "nearby",
] as const;
export type DmFilter = (typeof DM_FILTERS)[number];

export const CHANNEL_FILTERS = ["all", "unread", "private"] as const;
export type ChannelFilter = (typeof CHANNEL_FILTERS)[number];

export interface DmFilterFacts {
  unreadCount: (channel: string) => number;
  isVerified: (peerID: string) => boolean;
  isNearby: (peerID: string) => boolean;
}

export interface ChannelFilterFacts {
  unreadCount: (channel: string) => number;
  isPrivate: (channel: string) => boolean;
}

// The Direct list holds groups too. Verified and nearby are facts about one
// person, so a group is never kept by them.
export function dmMatches(
  channel: string,
  filter: DmFilter,
  facts: DmFilterFacts,
): boolean {
  const isGroup = isGroupChannel(channel);
  const peerID = peerIDOfDm(channel);
  switch (filter) {
    case "all":
      return true;
    case "unread":
      return facts.unreadCount(channel) > 0;
    case "groups":
      return isGroup;
    case "verified":
      return !isGroup && facts.isVerified(peerID);
    case "nearby":
      return !isGroup && facts.isNearby(peerID);
  }
}

export function channelMatches(
  channel: string,
  filter: ChannelFilter,
  facts: ChannelFilterFacts,
): boolean {
  switch (filter) {
    case "all":
      return true;
    case "unread":
      return facts.unreadCount(channel) > 0;
    case "private":
      return facts.isPrivate(channel);
  }
}
