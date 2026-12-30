// LRU seen-set for packet deduplication.
//
// Tracks 16-byte packet keys. A packet whose key has been seen within the last
// 5 minutes is a duplicate and must be dropped before relay or display.
// The cache is bounded to 1000 entries; oldest entries are evicted on overflow.
// Both limits are per PROTOCOLS.md section 4, and are the defaults: a set for
// one class of traffic (live media) can be sized to that class. The key is
// packet-codec.computeSeenKey.

import { bytesToHex } from "@noble/hashes/utils.js";

const MAX_SIZE = 1000;
const EXPIRY_MS = 5 * 60 * 1000;

export class Deduplicator {
  // Map preserves insertion order, which is what we rely on for LRU eviction.
  private readonly seen: Map<string, number> = new Map();

  constructor(
    private readonly maxSize: number = MAX_SIZE,
    private readonly expiryMs: number = EXPIRY_MS,
  ) {}

  // Return true if the key has been seen within the expiry window.
  has(seenKey: Uint8Array): boolean {
    const key = bytesToHex(seenKey);
    const ts = this.seen.get(key);
    if (ts === undefined) return false;
    if (Date.now() - ts > this.expiryMs) {
      this.seen.delete(key);
      return false;
    }
    return true;
  }

  // Record a key as seen. Evicts the oldest entry if the cache is full.
  add(seenKey: Uint8Array): void {
    const key = bytesToHex(seenKey);
    if (this.seen.has(key)) {
      // Refresh timestamp by deleting and re-inserting (maintains LRU order).
      this.seen.delete(key);
    } else if (this.seen.size >= this.maxSize) {
      const oldest = this.seen.keys().next().value;
      if (oldest !== undefined) {
        this.seen.delete(oldest);
      }
    }
    this.seen.set(key, Date.now());
  }

  // Forget one key, so the next copy of that packet is handled as new.
  delete(seenKey: Uint8Array): void {
    this.seen.delete(bytesToHex(seenKey));
  }

  // Number of currently tracked entries (including potentially expired ones).
  get size(): number {
    return this.seen.size;
  }

  // Remove all entries older than the expiry window. Called periodically to
  // reclaim memory without waiting for the LRU cap to trigger eviction.
  purgeExpired(): void {
    const cutoff = Date.now() - this.expiryMs;
    for (const [key, ts] of this.seen) {
      if (ts < cutoff) {
        this.seen.delete(key);
      } else {
        // Map iteration is insertion-order, so once we see a fresh entry all
        // subsequent entries are also fresh.
        break;
      }
    }
  }

  reset(): void {
    this.seen.clear();
  }
}
