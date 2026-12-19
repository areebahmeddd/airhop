import { parseNip40ExpirationMs } from "../nip40-expiration";

describe("parseNip40ExpirationMs", () => {
  it("reads whole decimal seconds", () => {
    expect(parseNip40ExpirationMs("1700003600")).toBe(1_700_003_600_000);
    expect(parseNip40ExpirationMs("0")).toBe(0);
  });

  it("refuses every other spelling of a number", () => {
    for (const value of [
      "1700003600.5",
      "1700003600.0",
      "1e9",
      "0x1p31",
      "0x10",
      " 1700003600",
      "1700003600 ",
      "-1",
      "+1700003600",
      "NaN",
      "Infinity",
      "",
      "1".repeat(13),
    ]) {
      expect(parseNip40ExpirationMs(value)).toBeNull();
    }
  });
});
