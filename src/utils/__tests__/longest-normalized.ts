// What a check costs on text built to be slow: NFC reorders a run of combining
// marks in quadratic time, so the length it normalizes is the cost.

// The longest string `run` NFC-normalizes along the way.
export function longestNormalized(run: () => void): number {
  const normalize = String.prototype.normalize;
  let longest = 0;
  const spy = jest
    .spyOn(String.prototype, "normalize")
    .mockImplementation(function (this: string, form?: string) {
      longest = Math.max(longest, this.length);
      return normalize.call(this, form);
    });
  try {
    run();
  } finally {
    spy.mockRestore();
  }
  return longest;
}
