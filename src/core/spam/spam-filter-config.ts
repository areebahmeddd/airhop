// Limits for the public spam filter. Identical to the limits both bitchat
// clients ship, apart from the comparison caps, the mesh backdate and its
// history budget below, so a message they hide is hidden here too.

import { MAX_AGE_MESSAGE_MS } from "../mesh/sync/gossip-sync";

export interface TokenBucketConfig {
  capacity: number;
  refillPerSecond: number;
}

// Per sender: a burst of 6 messages then one every 10 s, 1200 characters a
// minute, 2 links a minute. The character capacity is also the longest public
// message the filter will show.
export const MESSAGE_BUCKET: TokenBucketConfig = {
  capacity: 6,
  refillPerSecond: 1 / 10,
};
export const CHARACTER_BUCKET: TokenBucketConfig = {
  capacity: 1200,
  refillPerSecond: 1200 / 60,
};
export const LINK_BUCKET: TokenBucketConfig = {
  capacity: 2,
  refillPerSecond: 2 / 60,
};

// Gossip sync serves public mesh messages as old as its window, so a mesh
// sender's timestamps are trusted that far back. Both bitchat clients clamp to
// an hour, where a sync of the afternoon's history reads as one sender's
// burst. A relay sender keeps the hour: its `created_at` is its own to pick,
// and every hour trusted is another hour of refill it can spread a flood over.
const MESH_MAX_BACKDATE_SECONDS = MAX_AGE_MESSAGE_MS / 1000;

// A message judged more than an hour back is synced history, and also spends
// from this per-sender budget, counted on arrival: a burst of 30, then 30
// every 10 minutes. Its time is the sender's to pick, so without the budget a
// mesh sender backdating a flood across the six hours would pass some 2,000
// posts at once. A real sync fits in it.
export const SYNCED_HISTORY_BUCKET: TokenBucketConfig = {
  capacity: 30,
  refillPerSecond: 30 / 600,
};
export const SYNCED_HISTORY_AGE_SECONDS = 60 * 60;

// By the sender key's transport: "mesh:<peer ID>" for the radio, anything
// else (the "nostr:" keys) for relays.
export function maxBackdateSecondsFor(senderKey: string): number {
  return senderKey.startsWith("mesh:")
    ? MESH_MAX_BACKDATE_SECONDS
    : SPAM_FILTER_CONFIG.maxBackdateSeconds;
}

export const SPAM_FILTER_CONFIG = {
  // Relay backfill (an hour of geohash history) and gossip sync deliver history
  // in bursts, so buckets run on message time, clamped to this window. A mesh
  // sender's is wider (maxBackdateSecondsFor).
  maxBackdateSeconds: 60 * 60,
  maxTrackedSenders: 1_000,
  // Verdicts by message ID, so one message arriving over several paths is
  // judged and counted once.
  maxRememberedVerdicts: 4_000,
  minRepeatedCharactersLength: 32,
  repeatedCharactersThreshold: 0.85,
  minRepeatedMessageLength: 10,
  repeatedMessageSimilarity: 0.8,
  // Near-copies a sender may post within the history window.
  allowedRepeats: 1,
  // Near-copies other senders may already have posted, which catches one text
  // spread over many throwaway identities.
  crossUserAllowedRepeats: 2,
  // The same for a reply's quote header, judged apart from its body: one
  // sender may answer a message four times in the window, and eight senders
  // may answer it before a ninth is hidden.
  allowedQuoteRepeats: 3,
  crossUserAllowedQuoteRepeats: 7,
  crossUserMinLength: 16,
  crossUserHistorySize: 200,
  // Caps on the work one message can cause against other senders' texts; a
  // flood built from a tiny alphabet passes the cheap checks. Airhop's own:
  // bitchat-android has no such cap.
  crossUserMaxComparisons: 64,
  crossUserMaxAlignments: 8,
  historySize: 10,
  historyWindowSeconds: 10 * 60,
  maxAnalyzedLength: 1_000,
  maxComparedLength: 280,
  maxAlignmentPeaks: 3,
  minPeakRun: 3,
  minSharedTrigrams: 0.25,
} as const;
