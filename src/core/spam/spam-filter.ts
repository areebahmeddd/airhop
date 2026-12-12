// Decides whether an incoming public message is hidden. bitchat-android's
// filter with the same limits, so both hide the same messages, apart from
// replies and reactions.
//
// Each sender gets three token buckets (messages, characters, links) plus three
// repetition checks: a message that repeats itself internally, a near-copy of
// the sender's own recent messages, and a near-copy of what other senders
// posted recently, which catches one text spread over many identities. Hidden
// messages spend no tokens but do enter the repetition history, so a spammer
// cannot cycle one text. Purely local: the message is still relayed.
//
// A reply's quote header is judged apart from its body. Replies to one message
// share a header, so judged whole, a room answering one question reads as one
// text spread around, and neither bitchat client tells them apart. The header
// meets the same checks with a looser allowance, which still hides an advert
// carried in it.
//
// A reaction meets only its sender's message rate, as an attachment does.
// Several people sending the same one, or one person toggling it, is the
// point, and judged as text it would read as one text spread around.

import {
  isBoundedReaction,
  MAX_REPLY_SNIPPET_LENGTH,
  parseReply,
} from "../mesh/wire/message-interaction";
import { countLinks } from "./link-counter";
import {
  alignmentUpperBound,
  crossSimilarity,
  normalizeForComparison,
  positionsOf,
  selfSimilarityReaches,
  trigramOverlap,
  trigramsOf,
} from "./repetition-detector";
import {
  SPAM_FILTER_CONFIG as C,
  CHARACTER_BUCKET,
  LINK_BUCKET,
  maxBackdateSecondsFor,
  MESSAGE_BUCKET,
  SYNCED_HISTORY_AGE_SECONDS,
  SYNCED_HISTORY_BUCKET,
} from "./spam-filter-config";
import { TokenBucketSchedule } from "./token-bucket-schedule";

export type SpamVerdict =
  | "allowed"
  | "message-rate"
  | "character-rate"
  | "link-rate"
  | "repeated-message"
  | "repeated-across-users"
  | "repeated-characters";

interface Fingerprint {
  time: number;
  text: number[];
  trigrams: number[];
}

interface SenderState {
  rate: TokenBucketSchedule;
  history: Fingerprint[];
  quotes: Fingerprint[];
  lastActive: number;
  // SYNCED_HISTORY_BUCKET, on arrival time in seconds.
  syncedTokens: number;
  syncedRefilledAt: number;
}

interface SharedEntry {
  senderKey: string;
  fingerprint: Fingerprint;
}

// Work left for comparing one message against others. The trigram check is
// free; the diagonal bound spends a comparison and a full alignment spends an
// alignment.
interface ComparisonBudget {
  comparisons: number;
  alignments: number;
  positions: Map<number, number[]> | null;
}

// The header a reply quotes, apart from what it says, when the header is one
// a client could have written: a nickname (bitchat-ios allows 255 bytes, plus
// a "#abcd" suffix) and an 80-character snippet. Eight code points a character
// covers a family emoji. Anything longer is judged whole.
const MAX_QUOTED_SENDER_BYTES = 255 + 5;
const MAX_QUOTED_SNIPPET_CODE_POINTS = MAX_REPLY_SNIPPET_LENGTH * 8;
const utf8 = new TextEncoder();

function splitReply(content: string): { header: string; body: string } | null {
  const reply = parseReply(content);
  if (reply === null) return null;
  if (utf8.encode(reply.quotedSender).length > MAX_QUOTED_SENDER_BYTES) {
    return null;
  }
  if (Array.from(reply.quotedSnippet).length > MAX_QUOTED_SNIPPET_CODE_POINTS) {
    return null;
  }
  return {
    header: `${reply.quotedSender}: ${reply.quotedSnippet}`,
    body: reply.body,
  };
}

export class SpamFilter {
  enabled = true;
  private readonly senders = new Map<string, SenderState>();
  private activity = 0;
  private readonly texts = new SharedTexts();
  private readonly quotes = new SharedTexts();
  // Insertion-ordered, so the first key is the oldest verdict.
  private readonly verdicts = new Map<string, SpamVerdict>();

  constructor(private readonly nowMs: () => number = Date.now) {}

  // `senderKey` must name the author stably within a transport, and
  // `messageID` must be the same for every copy of one message.
  //
  // Give it every copy that arrives, including one already in the chat: the
  // filter starts empty on each launch, and a replay that left out what it had
  // admitted would judge the copies it hid against nothing, and show them.
  // Later copies cost nothing, since the first verdict is remembered.
  //
  // An attachment passes `isText` false, as bitchat-android judges media: one
  // message against the sender's rate, shared with their text, and nothing
  // else, so a flood of photos is hidden where both bitchats hide it.
  check(
    senderKey: string,
    messageID: string,
    content: string,
    timestampMs: number,
    isText = true,
  ): SpamVerdict {
    if (!this.enabled) return "allowed";
    const known = this.verdicts.get(messageID);
    if (known !== undefined) return known;

    const now = this.nowMs() / 1000;
    const oldestTrusted = now - maxBackdateSecondsFor(senderKey);
    const time = Math.min(Math.max(timestampMs / 1000, oldestTrusted), now);
    const state = this.senders.get(senderKey) ?? {
      rate: new TokenBucketSchedule([
        MESSAGE_BUCKET,
        CHARACTER_BUCKET,
        LINK_BUCKET,
      ]),
      history: [],
      quotes: [],
      lastActive: 0,
      syncedTokens: SYNCED_HISTORY_BUCKET.capacity,
      syncedRefilledAt: now,
    };
    this.senders.delete(senderKey);
    state.lastActive = ++this.activity;
    state.rate.prune(oldestTrusted);

    const verdict =
      isText && !isBoundedReaction(content)
        ? this.judgeText(senderKey, state, content, time, now)
        : admitRate(state, [1, 0, 0], time, now);
    this.senders.set(senderKey, state);
    this.evictSenders();
    this.verdicts.set(messageID, verdict);
    if (this.verdicts.size > C.maxRememberedVerdicts) {
      const oldest = this.verdicts.keys().next().value;
      if (oldest !== undefined) this.verdicts.delete(oldest);
    }
    return verdict;
  }

  // Forgets every sender and text, as on a toggle.
  reset(): void {
    this.senders.clear();
    this.activity = 0;
    this.texts.clear();
    this.quotes.clear();
    this.verdicts.clear();
  }

  // The repetition checks, then the rate, and the text joins the histories
  // either way. The rate counts the whole message, header included.
  private judgeText(
    senderKey: string,
    state: SenderState,
    content: string,
    time: number,
    now: number,
  ): SpamVerdict {
    const reply = splitReply(content);
    const text = normalizeForComparison(
      reply?.body ?? content,
      C.maxAnalyzedLength,
    );
    const fingerprint = fingerprintOf(text, time);
    const header =
      reply === null
        ? null
        : normalizeForComparison(reply.header, C.maxAnalyzedLength);
    const quote = header === null ? null : fingerprintOf(header, time);

    let verdict: SpamVerdict;
    if (
      text.length >= C.minRepeatedCharactersLength &&
      selfSimilarityReaches(text, C.repeatedCharactersThreshold)
    ) {
      verdict = "repeated-characters";
    } else if (
      repeatsHistory(state.history, text.length, fingerprint, C.allowedRepeats)
    ) {
      verdict = "repeated-message";
    } else if (
      this.texts.repeats(
        senderKey,
        text.length,
        fingerprint,
        C.crossUserAllowedRepeats,
      )
    ) {
      verdict = "repeated-across-users";
    } else if (
      header !== null &&
      quote !== null &&
      repeatsHistory(state.quotes, header.length, quote, C.allowedQuoteRepeats)
    ) {
      verdict = "repeated-message";
    } else if (
      header !== null &&
      quote !== null &&
      this.quotes.repeats(
        senderKey,
        header.length,
        quote,
        C.crossUserAllowedQuoteRepeats,
      )
    ) {
      verdict = "repeated-across-users";
    } else {
      verdict = admitRate(
        state,
        [1, Array.from(content).length, countLinks(content)],
        time,
        now,
      );
    }

    remember(state.history, fingerprint);
    if (text.length >= C.crossUserMinLength) {
      this.texts.remember({ senderKey, fingerprint });
    }
    if (header !== null && quote !== null) {
      remember(state.quotes, quote);
      if (header.length >= C.crossUserMinLength) {
        this.quotes.remember({ senderKey, fingerprint: quote });
      }
    }
    return verdict;
  }

  // Drops the least recently active senders once over the limit, in one pass
  // down to three quarters of it so the sort runs rarely.
  private evictSenders(): void {
    if (this.senders.size <= C.maxTrackedSenders) return;
    const keep = Math.max(1, Math.floor((C.maxTrackedSenders * 3) / 4));
    const byAge = [...this.senders].sort(
      (a, b) => a[1].lastActive - b[1].lastActive,
    );
    for (const [key] of byAge.slice(0, this.senders.size - keep)) {
      this.senders.delete(key);
    }
  }
}

// Recent texts from every sender, numbered in arrival order from `start`,
// with an index from trigram to the texts holding it, so a message only meets
// the texts it shares trigrams with.
class SharedTexts {
  private entries: SharedEntry[] = [];
  private start = 0;
  private readonly byTrigram = new Map<number, number[]>();

  // Newest first: copies come in bursts, so the budget goes where they are,
  // and running out leaves only the oldest texts unchecked.
  repeats(
    senderKey: string,
    length: number,
    message: Fingerprint,
    allowed: number,
  ): boolean {
    if (length < C.crossUserMinLength) return false;
    const shared = new Array<number>(this.entries.length).fill(0);
    for (const trigram of message.trigrams) {
      for (const sequence of this.byTrigram.get(trigram) ?? []) {
        shared[sequence - this.start]++;
      }
    }
    const budget: ComparisonBudget = {
      comparisons: C.crossUserMaxComparisons,
      alignments: C.crossUserMaxAlignments,
      positions: null,
    };
    let copies = 0;
    for (let i = shared.length - 1; i >= 0; i--) {
      if (shared[i] === 0 && C.minSharedTrigrams > 0) continue;
      const entry = this.entries[i];
      if (entry.senderKey === senderKey) continue;
      if (budget.comparisons <= 0 || budget.alignments <= 0) break;
      const larger = Math.max(
        entry.fingerprint.trigrams.length,
        message.trigrams.length,
      );
      const overlap = larger === 0 ? 1 : shared[i] / larger;
      if (!isNearCopy(entry.fingerprint, message, overlap, budget)) continue;
      if (++copies > allowed) return true;
    }
    return false;
  }

  remember(entry: SharedEntry): void {
    const sequence = this.start + this.entries.length;
    this.entries.push(entry);
    for (const trigram of entry.fingerprint.trigrams) {
      const list = this.byTrigram.get(trigram);
      if (list === undefined) this.byTrigram.set(trigram, [sequence]);
      else list.push(sequence);
    }
    while (this.entries.length > C.crossUserHistorySize) {
      const oldest = this.entries.shift() as SharedEntry;
      // The oldest text holds the smallest sequence in each of its lists.
      for (const trigram of oldest.fingerprint.trigrams) {
        const list = this.byTrigram.get(trigram);
        if (list === undefined) continue;
        list.shift();
        if (list.length === 0) this.byTrigram.delete(trigram);
      }
      this.start++;
    }
  }

  clear(): void {
    this.entries = [];
    this.start = 0;
    this.byTrigram.clear();
  }
}

function fingerprintOf(text: number[], time: number): Fingerprint {
  const compared = text.slice(0, C.maxComparedLength);
  return { time, text: compared, trigrams: trigramsOf(compared) };
}

function remember(history: Fingerprint[], fingerprint: Fingerprint): void {
  history.push(fingerprint);
  if (history.length > C.historySize) history.shift();
}

function repeatsHistory(
  history: readonly Fingerprint[],
  length: number,
  message: Fingerprint,
  allowed: number,
): boolean {
  if (length < C.minRepeatedMessageLength) return false;
  const budget: ComparisonBudget = {
    comparisons: Number.POSITIVE_INFINITY,
    alignments: Number.POSITIVE_INFINITY,
    positions: null,
  };
  const copies = history.filter((earlier) =>
    isNearCopy(
      earlier,
      message,
      trigramOverlap(earlier.trigrams, message.trigrams),
      budget,
    ),
  ).length;
  return copies > allowed;
}

function isNearCopy(
  earlier: Fingerprint,
  message: Fingerprint,
  sharedTrigrams: number,
  budget: ComparisonBudget,
): boolean {
  const shorter = Math.min(earlier.text.length, message.text.length);
  const longer = Math.max(earlier.text.length, message.text.length);
  // The similarity can never exceed shorter over longer.
  if (
    Math.abs(earlier.time - message.time) > C.historyWindowSeconds ||
    longer === 0 ||
    shorter / longer < C.repeatedMessageSimilarity ||
    sharedTrigrams < C.minSharedTrigrams
  ) {
    return false;
  }
  budget.comparisons--;
  budget.positions ??= positionsOf(message.text);
  const bound = alignmentUpperBound(
    earlier.text,
    message.text,
    budget.positions,
    C.maxAlignmentPeaks,
  );
  if (bound / longer < C.repeatedMessageSimilarity) return false;
  budget.alignments--;
  return (
    crossSimilarity(
      earlier.text,
      message.text,
      C.maxAlignmentPeaks,
      C.minPeakRun,
    ) >= C.repeatedMessageSimilarity
  );
}

// Costs are messages, characters and links, in bucket order. Characters are
// code points, as bitchat counts them.
function admitRate(
  state: SenderState,
  costs: readonly number[],
  time: number,
  now: number,
): SpamVerdict {
  const synced = now - time > SYNCED_HISTORY_AGE_SECONDS;
  if (synced) {
    const elapsed = now - state.syncedRefilledAt;
    if (elapsed > 0) {
      state.syncedTokens = Math.min(
        SYNCED_HISTORY_BUCKET.capacity,
        state.syncedTokens + elapsed * SYNCED_HISTORY_BUCKET.refillPerSecond,
      );
    }
    state.syncedRefilledAt = now;
    if (state.syncedTokens < 1) return "message-rate";
  }
  switch (state.rate.tryAdmit(time, costs)) {
    case null:
      if (synced) state.syncedTokens -= 1;
      return "allowed";
    case 0:
      return "message-rate";
    case 1:
      return "character-rate";
    default:
      return "link-rate";
  }
}
