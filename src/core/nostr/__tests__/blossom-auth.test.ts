// The BUD-02 upload header: a signed kind 24242 event, base64 behind "Nostr ".

import { verifyEvent, type Event } from "nostr-tools";

import { base64ToBytes } from "../../encoding/base64";
import { blossomUploadAuthorization } from "../blossom-auth";

const HASH = "ab".repeat(32);

function eventOf(header: string): Event {
  expect(header.startsWith("Nostr ")).toBe(true);
  return JSON.parse(
    new TextDecoder().decode(base64ToBytes(header.slice("Nostr ".length))),
  ) as Event;
}

describe("blossomUploadAuthorization", () => {
  it("signs an upload grant for one blob, expiring in five minutes", () => {
    const event = eventOf(blossomUploadAuthorization(HASH, 1_700_000_000));
    expect(verifyEvent(event)).toBe(true);
    expect(event.kind).toBe(24242);
    expect(event.created_at).toBe(1_700_000_000);
    expect(event.content).toBe("Upload blob");
    expect(event.tags).toEqual([
      ["t", "upload"],
      ["x", HASH],
      ["expiration", "1700000300"],
    ]);
  });

  it("signs every upload with a key of its own", () => {
    const a = eventOf(blossomUploadAuthorization(HASH, 1));
    const b = eventOf(blossomUploadAuthorization(HASH, 1));
    expect(a.pubkey).not.toBe(b.pubkey);
  });
});
