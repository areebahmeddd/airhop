// The structural rules a carried Nostr event meets before anyone spends a
// signature check on it.

import type { Event as NostrEvent } from "nostr-tools";
import {
  BRIDGE_DOWNLINK_KINDS,
  carriedEventFits,
  CARRIER_MAX_EVENT_AGE_SECONDS,
  GATEWAY_CARRIED_KINDS,
  isFreshCarriedEvent,
  parseCarriedEvent,
} from "../carried-event";

const NOW_MS = 1_800_000_000_000;

function event(over: Partial<NostrEvent> = {}): NostrEvent {
  return {
    id: "e".repeat(64),
    pubkey: "p".repeat(64),
    created_at: NOW_MS / 1000,
    kind: 20000,
    tags: [["g", "u4pruy"]],
    content: "hi",
    sig: "s".repeat(128),
    ...over,
  };
}

describe("parseCarriedEvent", () => {
  it("parses the carried JSON", () => {
    const bytes = new TextEncoder().encode(JSON.stringify(event()));
    expect(parseCarriedEvent(bytes)?.kind).toBe(20000);
  });

  it("answers null for bytes that are not JSON", () => {
    expect(parseCarriedEvent(new TextEncoder().encode("{not json"))).toBe(null);
  });
});

describe("isFreshCarriedEvent", () => {
  it("takes an event inside the window either side of now", () => {
    const edge = CARRIER_MAX_EVENT_AGE_SECONDS;
    expect(
      isFreshCarriedEvent(event({ created_at: NOW_MS / 1000 - edge }), NOW_MS),
    ).toBe(true);
    expect(
      isFreshCarriedEvent(event({ created_at: NOW_MS / 1000 + edge }), NOW_MS),
    ).toBe(true);
  });

  it("refuses one past it", () => {
    const past = NOW_MS / 1000 - CARRIER_MAX_EVENT_AGE_SECONDS - 1;
    expect(isFreshCarriedEvent(event({ created_at: past }), NOW_MS)).toBe(
      false,
    );
  });
});

describe("carriedEventFits", () => {
  it("takes a fresh event of a carried kind tagged for the cell", () => {
    expect(
      carriedEventFits(event(), GATEWAY_CARRIED_KINDS, "g", "u4pruy", NOW_MS),
    ).toBe(true);
  });

  it("refuses another cell, another tag or a kind the direction does not carry", () => {
    expect(
      carriedEventFits(event(), GATEWAY_CARRIED_KINDS, "g", "u4pruz", NOW_MS),
    ).toBe(false);
    expect(
      carriedEventFits(event(), GATEWAY_CARRIED_KINDS, "r", "u4pruy", NOW_MS),
    ).toBe(false);
    expect(
      carriedEventFits(
        event({ kind: 4 }),
        GATEWAY_CARRIED_KINDS,
        "g",
        "u4pruy",
        NOW_MS,
      ),
    ).toBe(false);
  });

  it("carries presence from a bridge but not through a gateway", () => {
    const presence = event({ kind: 20001, tags: [["r", "u4pruy"]] });
    expect(
      carriedEventFits(presence, BRIDGE_DOWNLINK_KINDS, "r", "u4pruy", NOW_MS),
    ).toBe(true);
    expect(
      carriedEventFits(presence, GATEWAY_CARRIED_KINDS, "r", "u4pruy", NOW_MS),
    ).toBe(false);
  });

  it("refuses tags that are not a list rather than throwing", () => {
    const malformed = { ...event(), tags: "g" } as unknown as NostrEvent;
    expect(
      carriedEventFits(malformed, GATEWAY_CARRIED_KINDS, "g", "u4pruy", NOW_MS),
    ).toBe(false);
  });
});
