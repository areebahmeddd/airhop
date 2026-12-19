// The face value of a set of stored coins.

import { sumProofs } from "../stored-proof";

test("adds the face values, and an empty set is worth nothing", () => {
  expect(sumProofs([{ amount: 8 }, { amount: 2 }, { amount: 1 }])).toBe(11);
  expect(sumProofs([])).toBe(0);
});
