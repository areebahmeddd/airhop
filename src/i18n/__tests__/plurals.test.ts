// Checks every hand-written rule in `plurals.ts` against CLDR itself.
//
// Node ships full ICU, so `Intl.PluralRules` here IS the data a polyfill would
// have bundled. Hermes has neither, which is why plurals.ts exists; this is
// where the two are reconciled.

import type { LanguageCode } from "../languages";
import { PLURAL_CATEGORIES, selectPlural } from "../plurals";

const CODES = Object.keys(PLURAL_CATEGORIES) as LanguageCode[];

// ICU answers a language it lacks with the machine's default locale. Haitian
// Creole is the one such language, and its rule is English's by design.
const REFERENCE: Partial<Record<LanguageCode, string>> = { ht: "en" };

function cldr(code: LanguageCode): Intl.PluralRules {
  return new Intl.PluralRules(REFERENCE[code] ?? code);
}

// Every integer to 2000, then the round millions French and Spanish treat
// specially, and large numbers whose last digits land on the teen and hundred
// boundaries the rules test.
const COUNTS = [
  ...Array.from({ length: 2001 }, (_, n) => n),
  10_000,
  100_000,
  111_111,
  123_456,
  999_999,
  1_000_000,
  1_000_001,
  1_000_100,
  2_000_000,
  10_000_000,
  100_000_000,
  1_000_000_000,
];

describe("plural rules match CLDR", () => {
  it.each(CODES)("%s agrees with Intl.PluralRules", (code) => {
    const reference = cldr(code);
    const disagreements: string[] = [];
    for (const n of COUNTS) {
      const expected = reference.select(n);
      const actual = selectPlural(code, n);
      if (expected !== actual) {
        disagreements.push(`${String(n)}: CLDR ${expected}, got ${actual}`);
      }
    }
    expect(disagreements).toEqual([]);
  });

  it.each(CODES)("%s declares exactly the categories CLDR reports", (code) => {
    // PLURAL_CATEGORIES drives what a translator must supply, so a wrong entry
    // means a form nothing selects, or a missing form at runtime.
    const reference = cldr(code).resolvedOptions().pluralCategories;
    expect([...PLURAL_CATEGORIES[code]].sort()).toEqual([...reference].sort());
  });
});

describe("selectPlural", () => {
  it("treats a fraction as other", () => {
    // CLDR's fractional rules key off the number of visible decimal places,
    // which is a property of the formatting rather than the value. Nothing here
    // counts in fractions, and `other` exists in every language.
    expect(selectPlural("en", 1.5)).toBe("other");
    expect(selectPlural("en", 0.5)).toBe("other");
  });

  it("counts a negative by its magnitude", () => {
    expect(selectPlural("en", -1)).toBe(selectPlural("en", 1));
    expect(selectPlural("en", -7)).toBe(selectPlural("en", 7));
  });
});
