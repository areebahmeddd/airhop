// The stale fee note on a send priced from an old keyset cache.

import { KEYSET_TTL_MS, staleFeeDays } from "../keyset-age";

test("a live or fresh price carries no note", () => {
  expect(staleFeeDays(undefined)).toBeNull();
  expect(staleFeeDays(KEYSET_TTL_MS - 1)).toBeNull();
});

test("a price past the cache's trust counts whole days", () => {
  expect(staleFeeDays(KEYSET_TTL_MS)).toBe(1);
  expect(staleFeeDays(3 * KEYSET_TTL_MS - 1)).toBe(2);
});
