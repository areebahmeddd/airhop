// bitchat's favorite notice travels as private-message text, so anything this
// misses lands in a thread as a bubble reading "[FAVORITED]:npub1...".

import { generateSecretKey } from "nostr-tools";
import { isFavoriteControl } from "../favorite-control";
import { buildNostrRouteExchange } from "../nostr-route-exchange";

describe("isFavoriteControl", () => {
  it("matches both notices, with or without the npub", () => {
    expect(isFavoriteControl("[FAVORITED]:npub1qqqqqqqq")).toBe(true);
    expect(isFavoriteControl("[UNFAVORITED]:npub1qqqqqqqq")).toBe(true);
    expect(isFavoriteControl("[FAVORITED]")).toBe(true);
    expect(isFavoriteControl("[UNFAVORITED]:")).toBe(true);
  });

  // bitchat sends the signed binding as DM text too.
  it("matches the signed binding Noise payload 0x22 also carries", () => {
    const sender = generateSecretKey();
    const text = new TextDecoder().decode(
      buildNostrRouteExchange(sender, new Uint8Array(32), new Uint8Array(32)),
    );
    expect(isFavoriteControl(text)).toBe(true);
  });

  it("matches after surrounding whitespace", () => {
    expect(isFavoriteControl("  [FAVORITED]:npub1qqqqqqqq\n")).toBe(true);
  });

  it("leaves ordinary messages alone", () => {
    expect(isFavoriteControl("I FAVORITED your post")).toBe(false);
    expect(isFavoriteControl("[favorited]")).toBe(false);
    expect(isFavoriteControl("see [FAVORITED] below")).toBe(false);
    expect(isFavoriteControl("")).toBe(false);
  });

  it("keeps a message that merely starts with a marker", () => {
    expect(isFavoriteControl("[FAVORITED] looks awesome")).toBe(false);
    expect(isFavoriteControl("[UNFAVORITED] is a label")).toBe(false);
    expect(isFavoriteControl("  [FAVORITED]ish\n")).toBe(false);
  });
});
