import { isDoubleTap } from "../double-tap";

describe("isDoubleTap", () => {
  it("joins two taps up to 300 ms apart", () => {
    expect(isDoubleTap(1_000, 1_150)).toBe(true);
    expect(isDoubleTap(1_000, 1_300)).toBe(true);
    expect(isDoubleTap(1_000, 1_301)).toBe(false);
  });

  it("never counts a press without a touch", () => {
    expect(isDoubleTap(undefined, 1_000)).toBe(false);
    expect(isDoubleTap(1_000, undefined)).toBe(false);
  });
});
