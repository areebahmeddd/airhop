// How long a mint's cached keysets, and the input fees they carry, are trusted.

// How long a cached keyset is trusted online. Mints rotate rarely; a day keeps
// fees and keys current without a round trip per send.
export const KEYSET_TTL_MS = 24 * 60 * 60 * 1000;

// Whole days a send was priced from a fee schedule past `KEYSET_TTL_MS`, the
// age at which it is no longer trusted online, or null while fresh. Every
// screen that confirms a send says so: a mint that raised its input fee since
// takes more than the quote said.
export function staleFeeDays(
  pricedFromCacheAgeMs: number | undefined,
): number | null {
  if (pricedFromCacheAgeMs === undefined) return null;
  if (pricedFromCacheAgeMs < KEYSET_TTL_MS) return null;
  return Math.floor(pricedFromCacheAgeMs / KEYSET_TTL_MS);
}
