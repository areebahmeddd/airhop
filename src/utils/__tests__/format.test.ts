// Display formatters, in the app's language rather than the device's.

import type { TokenInfo } from "@core/payments/cashu";
import { initI18n, stripIsolates } from "@i18n";
import { useSettingsStore } from "@store/settings-store";
import { I18nManager } from "react-native";
import {
  amountParts,
  formatAgo,
  formatAmount,
  formatBytes,
  formatCellSize,
  formatClockTime,
  formatDateSeparator,
  formatDuration,
  formatFirmwareVersion,
  formatListTimestamp,
  formatNumber,
  formatPercent,
  formatTokenSummary,
  formatUnitAmount,
  parseUnitAmount,
  parseWholeNumber,
  sameCalendarDay,
  takesDecimals,
  unitLabel,
} from "../format";

// A fixed "now" so the calendar-distance branches are deterministic. Midday on
// purpose: a boundary hour would hide the very bug this module exists to avoid,
// where elapsed-milliseconds arithmetic calls 23:50 and 00:10 the same day.
const NOW = new Date(2026, 6, 30, 12, 0, 0);

function daysBefore(days: number, hour = 12): Date {
  return new Date(2026, 6, 30 - days, hour, 0, 0);
}

beforeEach(() => {
  jest.useFakeTimers().setSystemTime(NOW);
});

afterEach(() => {
  jest.useRealTimers();
});

describe("formatListTimestamp", () => {
  it("shows a clock time for today", () => {
    // Locale-dependent separator and 12/24h, so assert the shape not the string.
    expect(formatListTimestamp(daysBefore(0, 9).getTime())).toMatch(/\d/);
    expect(formatListTimestamp(daysBefore(0, 9).getTime())).toBe(
      formatClockTime(daysBefore(0, 9).getTime()),
    );
  });

  it("names yesterday rather than dating it", () => {
    expect(formatListTimestamp(daysBefore(1).getTime())).toBe("Yesterday");
  });

  it("counts calendar days, not elapsed time", () => {
    // 23:50 last night is twenty minutes ago but belongs to yesterday. This is
    // the case a `delta < 86400000` check gets wrong.
    jest.setSystemTime(new Date(2026, 6, 30, 0, 10, 0));
    expect(
      formatListTimestamp(new Date(2026, 6, 29, 23, 50, 0).getTime()),
    ).toBe("Yesterday");
  });

  it("uses a weekday inside the last week", () => {
    const label = formatListTimestamp(daysBefore(3).getTime());
    expect(label).not.toBe("Yesterday");
    // A short weekday name, never a number.
    expect(label).not.toMatch(/\d/);
  });

  it("drops the year for an older date in the same year", () => {
    expect(formatListTimestamp(daysBefore(60).getTime())).not.toContain("2026");
  });

  it("keeps the year once it is a different one", () => {
    expect(formatListTimestamp(new Date(2025, 2, 4, 12).getTime())).toContain(
      "2025",
    );
  });

  it("decides the year in the calendar the date is shown in", () => {
    // Persian renders Solar Hijri, whose year turns at Nowruz. 4 March 2026 is
    // in 1404 and NOW in 1405, though both are 2026: without its year the
    // date reads as this Persian year's Esfand, eleven months ahead.
    //
    // Booted right to left, since a left-to-right process defers Persian and
    // renders English.
    const frame = I18nManager as { isRTL: boolean };
    frame.isRTL = true;
    useSettingsStore.setState({ language: "fa" });
    initI18n();
    try {
      expect(formatListTimestamp(new Date(2026, 2, 4, 12).getTime())).toContain(
        "1404",
      );
      expect(
        formatListTimestamp(new Date(2026, 3, 1, 12).getTime()),
      ).not.toContain("1405");
    } finally {
      frame.isRTL = false;
      useSettingsStore.setState({ language: "system" });
      initI18n();
    }
  });
});

describe("formatAgo", () => {
  const now = Date.UTC(2026, 5, 15, 12);
  const MIN = 60_000;

  it.each([
    [0, "just now"],
    [59_000, "just now"],
    [MIN, "1 minute ago"],
    [5 * MIN, "5 minutes ago"],
    [60 * MIN, "1 hour ago"],
    [2 * 60 * MIN, "2 hours ago"],
    [3 * 24 * 60 * MIN, "3 days ago"],
  ])("reads %i ms as %s", (age, label) => {
    expect(stripIsolates(formatAgo(now - age, now))).toBe(label);
  });

  it("dates anything past a week", () => {
    const then = now - 8 * 24 * 60 * MIN;
    expect(formatAgo(then, now)).toBe(formatListTimestamp(then));
  });
});

describe("formatDateSeparator", () => {
  it("labels today and yesterday in words", () => {
    expect(formatDateSeparator(daysBefore(0).getTime())).toBe("Today");
    expect(formatDateSeparator(daysBefore(1).getTime())).toBe("Yesterday");
  });

  it("agrees with formatListTimestamp on which day it is", () => {
    // Both read the same calendar rule, so a thread opened just after midnight
    // can never label a message "Today" in one place and a weekday in the other.
    jest.setSystemTime(new Date(2026, 6, 30, 0, 5, 0));
    const lastNight = new Date(2026, 6, 29, 23, 59, 0).getTime();
    expect(formatDateSeparator(lastNight)).toBe("Yesterday");
    expect(formatListTimestamp(lastNight)).toBe("Yesterday");
  });
});

describe("sameCalendarDay", () => {
  it("splits at local midnight, not after 24 hours", () => {
    const lateNight = new Date(2026, 6, 29, 23, 59, 0).getTime();
    const justAfter = new Date(2026, 6, 30, 0, 1, 0).getTime();
    const morning = new Date(2026, 6, 30, 8, 0, 0).getTime();
    expect(sameCalendarDay(lateNight, justAfter)).toBe(false);
    expect(sameCalendarDay(justAfter, morning)).toBe(true);
  });

  it("tells the same date a year apart", () => {
    expect(
      sameCalendarDay(
        new Date(2025, 6, 30, 12).getTime(),
        new Date(2026, 6, 30, 12).getTime(),
      ),
    ).toBe(false);
  });
});

describe("formatBytes", () => {
  it("scales through the units", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(512)).toBe("512 B");
    expect(formatBytes(2048)).toBe("2 KiB");
    expect(formatBytes(1_500_000)).toBe("1.4 MiB");
  });

  it("switches unit exactly at the boundary", () => {
    expect(formatBytes(1023)).toBe("1023 B");
    expect(formatBytes(1024)).toBe("1 KiB");
    expect(formatBytes(1024 * 1024 - 1)).toContain("KiB");
    expect(formatBytes(1024 * 1024)).toBe("1.0 MiB");
  });

  it("rounds a size set against a limit up, so it never reads as equal", () => {
    const cap = 1024 * 1024;
    expect(formatBytes(cap + 20_000)).toBe(formatBytes(cap));
    expect(formatBytes(cap + 20_000, true)).toBe("1.1 MiB");
    expect(formatBytes(cap, true)).toBe("1.0 MiB");
  });
});

describe("formatFirmwareVersion", () => {
  it("unpacks major, minor and patch", () => {
    expect(formatFirmwareVersion(0x010000)).toBe("1.0.0");
    expect(formatFirmwareVersion(0x020a03)).toBe("2.10.3");
    expect(formatFirmwareVersion(0)).toBe("0.0.0");
  });

  it("keeps a major past 255 whole and never groups it", () => {
    expect(formatFirmwareVersion(0x80000001)).toBe("32768.0.1");
  });
});

describe("formatCellSize", () => {
  it("quotes each globe precision at a sensible grain", () => {
    expect(formatCellSize(5_000_000)).toBe("5,000 km");
    expect(formatCellSize(156_000)).toBe("156 km");
    expect(formatCellSize(4_890)).toBe("4.9 km");
    expect(formatCellSize(153)).toBe("153 m");
    expect(formatCellSize(4.77)).toBe("4.8 m");
    expect(formatCellSize(0.074)).toBe("0.07 m");
  });

  it("writes the decimal separator of the app's language", () => {
    const before = useSettingsStore.getState().language;
    useSettingsStore.setState({ language: "de" });
    try {
      expect(formatCellSize(1_220)).toBe("1,2 km");
    } finally {
      useSettingsStore.setState({ language: before });
    }
  });
});

describe("formatPercent", () => {
  it("places the sign as the app's language does", () => {
    expect(formatPercent(0.5)).toBe("50%");
    expect(formatPercent(0.01)).toBe("1%");
    const before = useSettingsStore.getState().language;
    useSettingsStore.setState({ language: "tr" });
    try {
      expect(formatPercent(0.5)).toBe("%50");
    } finally {
      useSettingsStore.setState({ language: before });
    }
  });
});

describe("formatDuration", () => {
  it("pads the seconds", () => {
    expect(formatDuration(0)).toBe("0:00");
    expect(formatDuration(9)).toBe("0:09");
    expect(formatDuration(75)).toBe("1:15");
    expect(formatDuration(600)).toBe("10:00");
  });

  it("never renders a negative or fractional time", () => {
    // A transfer ETA can go momentarily negative as the last fragment lands.
    expect(formatDuration(-4)).toBe("0:00");
    expect(formatDuration(30.6)).toBe("0:31");
  });
});

// ---- Money ----
//
// Formatted here rather than in core/payments: the protocol layer imports no
// display code, so it cannot know the app's language, and a bare
// `toLocaleString()` asks the device instead.

describe("formatAmount", () => {
  it("renders sats as a grouped integer in the app's language", () => {
    // Grouped through formatNumber, so the separator follows the app's language
    // rather than the phone's, and the digits stay Latin beside a Latin unit.
    expect(formatAmount(21_500, "sat", "sat")).toEqual({
      value: formatNumber(21_500),
      label: "sat",
    });
    expect(formatAmount(21_500, "sat", "sat").value).toBe("21,500");
  });

  it("renders sats as bitcoin when asked", () => {
    expect(formatAmount(21_500, "sat", "btc")).toEqual({
      value: "0.000215",
      label: "BTC",
    });
  });

  it("leaves a mint's own currency alone", () => {
    // A mint issuing usd is already quoting a currency. Reformatting it as
    // bitcoin would invent an exchange rate nobody supplied.
    expect(formatAmount(500, "usd", "btc")).toEqual({
      value: "5.00",
      label: "USD",
    });
  });

  it("shows a fiat unit in major units, since Cashu counts its cents", () => {
    // 150 in a usd keyset is a dollar fifty. Raw, it reads as 150 dollars.
    expect(formatAmount(150, "usd", "sat")).toEqual({
      value: "1.50",
      label: "USD",
    });
    expect(formatAmount(123_456, "eur", "sat").value).toBe("1,234.56");
    expect(formatAmount(7, "eur", "sat").value).toBe("0.07");
    // A currency with no minor unit is not divided.
    expect(formatAmount(500, "jpy", "sat")).toEqual({
      value: "500",
      label: "JPY",
    });
  });

  it("uses the app's language for the fiat separators", () => {
    const before = useSettingsStore.getState().language;
    useSettingsStore.setState({ language: "de" });
    try {
      expect(formatAmount(123_456, "eur", "sat").value).toBe("1.234,56");
    } finally {
      useSettingsStore.setState({ language: before });
    }
  });

  it("shows an empty wallet as 0, not 0.00000000", () => {
    expect(formatAmount(0, "sat", "btc").value).toBe("0");
  });
});

describe("formatTokenSummary", () => {
  // Only the three fields the summary reads. Decoding a real token is
  // decodeToken's test, not this one.
  const info = (amount: number, unit: string, memo?: string): TokenInfo =>
    ({ amount, unit, memo }) as TokenInfo;

  it("renders amount and unit, with the memo when present", () => {
    expect(formatTokenSummary(info(64, "sat"))).toBe("64 sat");
    expect(formatTokenSummary(info(64, "sat", "beer"))).toBe("64 sat · beer");
  });

  it("groups a large amount", () => {
    expect(formatTokenSummary(info(21_500, "sat"))).toBe("21,500 sat");
  });

  it("summarizes a fiat token in major units", () => {
    expect(formatTokenSummary(info(250, "usd"))).toBe("2.50 USD");
  });
});

// Every row and alert that names a unit, so a fiat amount never shows its cents
// as whole units there while the balance card gets it right.
describe("formatUnitAmount and amountParts", () => {
  it("keeps sat amounts as they were", () => {
    expect(formatUnitAmount(21_500, "sat")).toBe("21,500 sat");
    expect(amountParts(21_500, "sat")).toEqual({
      amount: "21,500",
      unit: "sat",
    });
  });

  it("shows a fiat unit in major units", () => {
    expect(formatUnitAmount(150, "usd")).toBe("1.50 USD");
    expect(amountParts(150, "usd")).toEqual({ amount: "1.50", unit: "USD" });
  });

  it("labels a unit shown apart from its amount the same way", () => {
    expect(unitLabel("sat")).toBe("sat");
    expect(unitLabel("usd")).toBe("USD");
  });
});

// A currency is typed as it is shown, so 5 in a USD wallet is five dollars,
// never five cents.
describe("parseUnitAmount", () => {
  it("reads a currency in major units", () => {
    expect(parseUnitAmount("5", "usd")).toBe(500);
    expect(parseUnitAmount("1.50", "usd")).toBe(150);
    expect(parseUnitAmount("1,5", "eur")).toBe(150);
    expect(parseUnitAmount(".25", "usd")).toBe(25);
    expect(parseUnitAmount("\u0661\u066B\u0665", "usd")).toBe(150);
  });

  it("refuses what it would have to round or guess", () => {
    expect(parseUnitAmount("1.505", "usd")).toBeNull();
    expect(parseUnitAmount("1,000.00", "usd")).toBeNull();
    expect(parseUnitAmount("0.00", "usd")).toBeNull();
    expect(parseUnitAmount(".", "usd")).toBeNull();
  });

  it("keeps sats, and a currency without cents, whole", () => {
    expect(parseUnitAmount("21", "sat")).toBe(21);
    expect(parseUnitAmount("1.5", "sat")).toBeNull();
    expect(parseUnitAmount("500", "jpy")).toBe(500);
    expect(takesDecimals("usd")).toBe(true);
    expect(takesDecimals("jpy")).toBe(false);
    expect(takesDecimals("sat")).toBe(false);
  });
});

// Output digits are pinned to Latin; input has to accept whatever the keyboard
// emits, or a Persian or Hindi user's Send button does nothing.
describe("parseWholeNumber", () => {
  it("reads Latin, Arabic-Indic, Persian, Devanagari, Bengali and fullwidth digits", () => {
    expect(parseWholeNumber("100")).toBe(100);
    expect(parseWholeNumber("١٠٠")).toBe(100);
    expect(parseWholeNumber("۱۲۳")).toBe(123);
    expect(parseWholeNumber("१५०")).toBe(150);
    expect(parseWholeNumber("২১")).toBe(21);
    expect(parseWholeNumber("２１")).toBe(21);
  });

  it("drops whitespace only", () => {
    expect(parseWholeNumber(" 42 ")).toBe(42);
    expect(parseWholeNumber("1 000")).toBe(1000);
  });

  // A separator is grouping in one locale and decimal in the next, so it is
  // refused rather than guessed at.
  it("refuses anything that is not a positive whole number", () => {
    expect(parseWholeNumber("")).toBeNull();
    expect(parseWholeNumber("0")).toBeNull();
    expect(parseWholeNumber("-5")).toBeNull();
    expect(parseWholeNumber("1.5")).toBeNull();
    expect(parseWholeNumber("1,000")).toBeNull();
    expect(parseWholeNumber("abc")).toBeNull();
    expect(parseWholeNumber("12a")).toBeNull();
  });
});
