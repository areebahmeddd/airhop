// Noise payload 0x22, bitchat-ios's nostrRouteExchange: the string, its
// binding signature, and the checks a receiver makes before trusting it.

import { schnorr } from "@noble/curves/secp256k1.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { generateSecretKey, getPublicKey } from "nostr-tools";
import { npubEncode } from "nostr-tools/nip19";
import { bytesToBase64Url } from "../../../encoding/base64";
import {
  buildNostrRouteExchange,
  nostrRouteBindingDigest,
  parseNostrRouteExchange,
  parseNostrRouteExchangeText,
  verifyNostrRouteExchange,
  type NostrRouteExchange,
} from "../nostr-route-exchange";

const enc = new TextEncoder();
const dec = new TextDecoder();

function randomKey(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(32));
}

const b64url = bytesToBase64Url;

interface Sender {
  nostrPriv: Uint8Array;
  noise: Uint8Array;
  signing: Uint8Array;
}

function makeSender(): Sender {
  return {
    nostrPriv: generateSecretKey(),
    noise: randomKey(),
    signing: randomKey(),
  };
}

function built(sender: Sender): NostrRouteExchange {
  const parsed = parseNostrRouteExchange(
    buildNostrRouteExchange(sender.nostrPriv, sender.noise, sender.signing),
  );
  if (parsed === null) throw new Error("a built payload must parse");
  return parsed;
}

describe("nostrRouteBindingDigest", () => {
  // SHA-256("bitchat-invite-v1" || 0x01*32 || 0x02*32), computed with Node's
  // own SHA-256 rather than this module, so a change of domain or order shows.
  it("hashes the domain, then the Noise key, then the signing key", () => {
    const digest = nostrRouteBindingDigest(
      new Uint8Array(32).fill(1),
      new Uint8Array(32).fill(2),
    );
    expect(bytesToHex(digest)).toBe(
      "af9b199641f947715f6de60101073bc9849c9830d20a7e722e1c191d30007314",
    );
  });
});

describe("buildNostrRouteExchange", () => {
  it("writes bitchat-ios's [FAVORITED] string with unpadded base64url", () => {
    const sender = makeSender();
    sender.noise.fill(0xfb);
    const text = dec.decode(
      buildNostrRouteExchange(sender.nostrPriv, sender.noise, sender.signing),
    );
    const parts = text.split(":");
    expect(parts).toHaveLength(5);
    expect(parts[0]).toBe("[FAVORITED]");
    expect(parts[1]).toBe(npubEncode(getPublicKey(sender.nostrPriv)));
    // 0xfb bytes need both "-" and "_", so the alphabet is pinned too.
    expect(parts[2]).toBe("-_v7-_v7-_v7-_v7-_v7-_v7-_v7-_v7-_v7-_v7-_s");
    expect(parts[3]).toBe(b64url(sender.signing));
    expect(parts[4]).toHaveLength(86);
    expect(text).not.toContain("=");
  });

  it("signs the binding digest with the Nostr key, BIP-340", () => {
    const sender = makeSender();
    const route = built(sender);
    expect(
      schnorr.verify(
        route.signature,
        nostrRouteBindingDigest(sender.noise, sender.signing),
        schnorr.getPublicKey(sender.nostrPriv),
      ),
    ).toBe(true);
  });

  it("refuses a mesh key of the wrong size", () => {
    const sender = makeSender();
    expect(() =>
      buildNostrRouteExchange(
        sender.nostrPriv,
        new Uint8Array(33),
        sender.signing,
      ),
    ).toThrow();
  });
});

describe("parseNostrRouteExchange", () => {
  it("round-trips every field", () => {
    const sender = makeSender();
    const route = built(sender);
    const pub = getPublicKey(sender.nostrPriv);
    expect(route.npub).toBe(npubEncode(pub));
    expect(bytesToHex(route.nostrPubKey)).toBe(pub);
    expect(route.noisePubKey).toEqual(sender.noise);
    expect(route.signingPubKey).toEqual(sender.signing);
    expect(route.signature).toHaveLength(64);
  });

  // bitchat-ios's normalizer and base64url decoder, which accept more than
  // this node writes.
  describe("accepts what bitchat-ios accepts", () => {
    function rebuild(
      edit: (parts: string[]) => string[],
    ): NostrRouteExchange | null {
      const sender = makeSender();
      const text = dec.decode(
        buildNostrRouteExchange(sender.nostrPriv, sender.noise, sender.signing),
      );
      return parseNostrRouteExchangeText(edit(text.split(":")).join(":"));
    }

    it("a 64-character hex key in any case", () => {
      const sender = makeSender();
      const route = built(sender);
      const hex = getPublicKey(sender.nostrPriv).toUpperCase();
      const text =
        "[FAVORITED]:" +
        hex +
        ":" +
        b64url(route.noisePubKey) +
        ":" +
        b64url(route.signingPubKey) +
        ":" +
        b64url(route.signature);
      const parsed = parseNostrRouteExchangeText(text);
      expect(parsed?.npub).toBe(route.npub);
    });

    it("an uppercase npub with whitespace around it", () => {
      const parsed = rebuild((p) => [
        p[0],
        ` ${p[1].toUpperCase()} `,
        ...p.slice(2),
      ]);
      expect(parsed?.npub.startsWith("npub1")).toBe(true);
    });

    it("padded base64 and the standard alphabet", () => {
      const parsed = rebuild((p) => [
        ...p.slice(0, 2),
        p[2].replace(/-/g, "+").replace(/_/g, "/") + "=",
        p[3] + "=",
        p[4] + "==",
      ]);
      expect(parsed).not.toBeNull();
    });

    it("fields past the fifth", () => {
      expect(rebuild((p) => [...p, "extra", ""])).not.toBeNull();
    });
  });

  describe("refuses", () => {
    const sender = makeSender();
    const good = dec.decode(
      buildNostrRouteExchange(sender.nostrPriv, sender.noise, sender.signing),
    );
    const parts = good.split(":");

    function variant(index: number, value: string): string {
      const copy = [...parts];
      copy[index] = value;
      return copy.join(":");
    }

    it.each([
      ["a missing field", parts.slice(0, 4).join(":")],
      ["a bare [FAVORITED] notice", "[FAVORITED]"],
      ["the old one-field notice", `[FAVORITED]:${parts[1]}`],
      ["[UNFAVORITED]", good.replace("[FAVORITED]", "[UNFAVORITED]")],
      ["leading whitespace", ` ${good}`],
      ["an nsec", variant(1, "nsec1" + parts[1].slice(5))],
      ["a 63-character hex key", variant(1, "a".repeat(63))],
      ["a 31-byte Noise key", variant(2, b64url(new Uint8Array(31)))],
      ["a 33-byte signing key", variant(3, b64url(new Uint8Array(33)))],
      ["a 63-byte signature", variant(4, b64url(new Uint8Array(63)))],
      ["characters outside base64", variant(2, parts[2].slice(1) + "!")],
      ["an empty field", variant(3, "")],
    ])("%s", (_label, text) => {
      expect(parseNostrRouteExchangeText(text)).toBeNull();
    });

    it("bytes that are not UTF-8", () => {
      const bytes = enc.encode(good);
      const broken = new Uint8Array(bytes.length + 1);
      broken.set(bytes);
      broken[bytes.length] = 0xff;
      expect(parseNostrRouteExchange(broken)).toBeNull();
    });
  });
});

describe("verifyNostrRouteExchange", () => {
  it("accepts a binding for the session's own keys", () => {
    const sender = makeSender();
    expect(
      verifyNostrRouteExchange(built(sender), sender.noise, sender.signing),
    ).toBe(true);
  });

  // The signature binds an npub to the keys inside the string; only the
  // session says those keys are the sender's. A relayed copy of someone
  // else's binding must not attach their npub to this peer.
  it("refuses a valid binding for another peer's Noise key", () => {
    const sender = makeSender();
    expect(
      verifyNostrRouteExchange(built(sender), randomKey(), sender.signing),
    ).toBe(false);
  });

  it("refuses a valid binding for another signing key", () => {
    const sender = makeSender();
    expect(
      verifyNostrRouteExchange(built(sender), sender.noise, randomKey()),
    ).toBe(false);
  });

  // Pairing a victim's npub with your own keys: the signature cannot follow.
  it("refuses an npub swapped in from another binding", () => {
    const sender = makeSender();
    const victim = built(makeSender());
    const forged = { ...built(sender), nostrPubKey: victim.nostrPubKey };
    expect(verifyNostrRouteExchange(forged, sender.noise, sender.signing)).toBe(
      false,
    );
  });

  it("refuses a signature with one bit flipped", () => {
    const sender = makeSender();
    const route = built(sender);
    const signature = route.signature.slice();
    signature[10] ^= 0x01;
    expect(
      verifyNostrRouteExchange(
        { ...route, signature },
        sender.noise,
        sender.signing,
      ),
    ).toBe(false);
  });

  it("refuses an npub that is not a curve point", () => {
    const sender = makeSender();
    const route = built(sender);
    // x = 5 has no point on secp256k1.
    const offCurve = new Uint8Array(32);
    offCurve[31] = 5;
    expect(
      verifyNostrRouteExchange(
        { ...route, nostrPubKey: offCurve },
        sender.noise,
        sender.signing,
      ),
    ).toBe(false);
  });
});
