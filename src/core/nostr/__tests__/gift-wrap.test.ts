// NIP-17/59 gift-wrap round-trip tests.
// No network: pure crypto using @noble and nostr-tools.

import { ed25519 } from "@noble/curves/ed25519.js";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
import type { Event } from "nostr-tools";
import {
  finalizeEvent,
  generateSecretKey,
  getEventHash,
  getPublicKey,
  verifyEvent,
} from "nostr-tools";
import * as nip17 from "nostr-tools/nip17";
import * as nip44 from "nostr-tools/nip44";
import * as nip59 from "nostr-tools/nip59";
import { bitchatNip44Decrypt, bitchatNip44Encrypt } from "../bitchat-nip44";
import {
  deriveNostrPrivKey,
  giftWrapSince,
  unwrapDm,
  wrapDm,
  wrapPlainDm,
} from "../gift-wrap";

function makePair(): { priv: Uint8Array; pub: string } {
  const priv = generateSecretKey();
  const pub = getPublicKey(priv);
  return { priv, pub };
}

describe("wrapDm / unwrapDm", () => {
  it("round-trips plaintext content", () => {
    const sender = makePair();
    const recipient = makePair();

    const result = wrapDm("hello mesh", sender.priv, recipient.pub);
    const dm = unwrapDm(result.event, recipient.priv, Number.POSITIVE_INFINITY);

    expect(dm.content).toBe("hello mesh");
    expect(dm.senderPubkey).toBe(sender.pub);
  });

  it("round-trips multiline content with emoji", () => {
    const sender = makePair();
    const recipient = makePair();
    const text = "line one\nline two\n✓ done 🎉";

    const { event } = wrapDm(text, sender.priv, recipient.pub);
    const dm = unwrapDm(event, recipient.priv, Number.POSITIVE_INFINITY);

    expect(dm.content).toBe(text);
  });

  it("sets a timestamp within 15 minutes of now", () => {
    // bitchat's window, not NIP-59's two days: a wider blur would set our
    // events apart from bitchat's on a relay.
    const sender = makePair();
    const recipient = makePair();
    const jitter = 15 * 60;

    const before = Math.floor(Date.now() / 1000);
    const { event } = wrapDm("timing test", sender.priv, recipient.pub);
    const after = Math.floor(Date.now() / 1000);

    expect(event.created_at).toBeGreaterThanOrEqual(before - jitter);
    expect(event.created_at).toBeLessThanOrEqual(after + jitter);
  });

  it("produces a kind 1059 gift-wrap event", () => {
    const sender = makePair();
    const recipient = makePair();

    const { event } = wrapDm("kind check", sender.priv, recipient.pub);

    expect(event.kind).toBe(1059);
  });

  it("returns an event signed by the wrapper key", () => {
    const sender = makePair();
    const recipient = makePair();

    const { event, wrapperPubkey } = wrapDm(
      "sig check",
      sender.priv,
      recipient.pub,
    );

    expect(event.pubkey).toBe(wrapperPubkey);
    expect(verifyEvent(event)).toBe(true);
  });

  it("wraps the same message under a fresh ephemeral key each time", () => {
    const sender = makePair();
    const recipient = makePair();

    const { event: e1 } = wrapDm("same text", sender.priv, recipient.pub);
    const { event: e2 } = wrapDm("same text", sender.priv, recipient.pub);

    // The ephemeral key is fresh each time, so the outer pubkey and id differ.
    expect(e1.pubkey).not.toBe(e2.pubkey);
    expect(e1.id).not.toBe(e2.id);
  });
});

describe("unwrapDm error cases", () => {
  it("throws when the gift wrap is opened with the wrong recipient key", () => {
    const sender = makePair();
    const recipient = makePair();
    const wrongKey = makePair();

    const { event } = wrapDm("secret", sender.priv, recipient.pub);

    expect(() =>
      unwrapDm(event, wrongKey.priv, Number.POSITIVE_INFINITY),
    ).toThrow();
  });

  it("throws when gift-wrap content is tampered", () => {
    const sender = makePair();
    const recipient = makePair();

    const { event } = wrapDm("tamper me", sender.priv, recipient.pub);
    const tampered = { ...event, content: event.content.slice(0, -4) + "xxxx" };

    expect(() =>
      unwrapDm(tampered, recipient.priv, Number.POSITIVE_INFINITY),
    ).toThrow();
  });
});

// The rumor's created_at is the only claim about when a DM was sent, so an
// unchecked value lets a sender or a relay choose where it lands in a thread.
describe("rumor timestamp window", () => {
  // A rumor is built by wrapDm at the current time, so the only way to test the
  // bounds is to move the clock the check reads.
  function unwrapWithClockOffset(offsetSec: number, lookback: number): void {
    const sender = makePair();
    const recipient = makePair();
    const { event } = wrapDm("timestamped", sender.priv, recipient.pub);
    jest.useFakeTimers();
    try {
      jest.setSystemTime(Date.now() + offsetSec * 1000);
      unwrapDm(event, recipient.priv, lookback);
    } finally {
      jest.useRealTimers();
    }
  }

  it("accepts a rumor within ordinary clock skew", () => {
    // Ten minutes of drift either way is normal on real phones.
    expect(() => unwrapWithClockOffset(-10 * 60, 3600)).not.toThrow();
    expect(() => unwrapWithClockOffset(10 * 60, 3600)).not.toThrow();
  });

  // The harmful direction: a future-dated message pins itself to the bottom of
  // the conversation and stays there. The wrap is dated now, inside its own
  // window, so only the rumor's check can refuse it.
  it("rejects a rumor dated well into the future", () => {
    const sender = makePair();
    const recipient = makePair();
    const now = Math.floor(Date.now() / 1000);
    const rumor = {
      kind: 14,
      pubkey: sender.pub,
      created_at: now + 3600,
      tags: [],
      content: "hi",
    };
    const wrap = wrapRumor(rumor, sender, recipient.pub, now);
    expect(() => unwrapDm(wrap, recipient.priv, 3600)).toThrow(
      "Rumor timestamp outside the plausible window",
    );
  });

  it("rejects a rumor older than the subscription lookback", () => {
    // Beyond what the relay was asked for, so it cannot be a message we simply
    // had not collected yet.
    expect(() => unwrapWithClockOffset(3 * 3600, 3600)).toThrow();
  });

  it("accepts any age when there is no lookback to mirror", () => {
    // The mesh DM subscription has no `since`, so a relay may legitimately hold
    // a DM from while the recipient was away. Only the future bound applies.
    expect(() =>
      unwrapWithClockOffset(30 * 24 * 3600, Number.POSITIVE_INFINITY),
    ).not.toThrow();
  });
});

// Seals and wraps arbitrary rumor JSON as wrapDm would, at any outer time.
function wrapRumor(
  rumor: Record<string, unknown>,
  sender: { priv: Uint8Array; pub: string },
  recipientPub: string,
  wrapCreatedAt?: number,
): Event {
  const now = Math.floor(Date.now() / 1000);
  const recipientX = hexToBytes(recipientPub);
  const seal = finalizeEvent(
    {
      kind: 13,
      created_at: now,
      tags: [],
      content: bitchatNip44Encrypt(
        JSON.stringify(rumor),
        recipientX,
        sender.priv,
      ),
    },
    sender.priv,
  );
  const ephemeral = generateSecretKey();
  return finalizeEvent(
    {
      kind: 1059,
      created_at: wrapCreatedAt ?? now,
      tags: [["p", recipientPub]],
      content: bitchatNip44Encrypt(JSON.stringify(seal), recipientX, ephemeral),
    },
    ephemeral,
  );
}

// A wrap may be backdated two days; the rumor window stays exact.
describe("gift wrap timestamp window", () => {
  const HOUR = 3600;
  const DAY = 24 * HOUR;

  function unwrapAt(wrapAgeSec: number, rumorAgeSec = 0): string {
    const sender = makePair();
    const recipient = makePair();
    const now = Math.floor(Date.now() / 1000);
    const rumor = {
      kind: 14,
      pubkey: sender.pub,
      created_at: now - rumorAgeSec,
      tags: [],
      content: "hi",
    };
    const wrap = wrapRumor(rumor, sender, recipient.pub, now - wrapAgeSec);
    return unwrapDm(wrap, recipient.priv, DAY).content;
  }

  it("subscribes far enough back for a two-day backdate on a day-old message", () => {
    const now = Math.floor(Date.now() / 1000);
    expect(giftWrapSince(DAY)).toBeLessThanOrEqual(now - 3 * DAY);
  });

  it("accepts a fresh message in a wrap backdated 22 hours", () => {
    expect(unwrapAt(22 * HOUR)).toBe("hi");
  });

  it("accepts a day-old message in a wrap backdated two days", () => {
    expect(unwrapAt(3 * DAY, DAY - HOUR)).toBe("hi");
  });

  it("rejects a wrap older than the backdate plus the lookback", () => {
    expect(() => unwrapAt(3 * DAY + HOUR)).toThrow();
  });

  it("rejects a wrap dated beyond jitter and skew in the future", () => {
    expect(() => unwrapAt(-HOUR)).toThrow();
  });

  it("does not let a fresh wrap revive an old message", () => {
    expect(() => unwrapAt(0, 2 * DAY)).toThrow();
  });
});

// The rumor is unsigned, so its shape is checked by nothing but unwrapDm. A
// missing or string created_at would pass the window check (every comparison
// with it is false) and file the message at a NaN time.
describe("rumor shape", () => {
  function unwrapRumor(overrides: Record<string, unknown>): string {
    const sender = makePair();
    const recipient = makePair();
    const rumor = {
      kind: 14,
      pubkey: sender.pub,
      created_at: Math.floor(Date.now() / 1000),
      tags: [],
      content: "hi",
      ...overrides,
    };
    const wrap = wrapRumor(rumor, sender, recipient.pub);
    return unwrapDm(wrap, recipient.priv, 3600).content;
  }

  it("accepts a well-formed kind 14 rumor", () => {
    expect(unwrapRumor({})).toBe("hi");
  });

  it("rejects a rumor with no created_at", () => {
    expect(() => unwrapRumor({ created_at: undefined })).toThrow();
  });

  it("rejects a rumor whose created_at is a string", () => {
    const now = String(Math.floor(Date.now() / 1000));
    expect(() => unwrapRumor({ created_at: now })).toThrow();
  });

  it("rejects a rumor whose content is not a string", () => {
    expect(() => unwrapRumor({ content: { text: "hi" } })).toThrow();
  });

  it("rejects a rumor of any kind but 14", () => {
    expect(() => unwrapRumor({ kind: 1 })).toThrow();
  });
});

// bitchat speaks two ciphers and learns each npub's from what that
// npub sends. Airhop opens both and answers in one.
describe("standard NIP-44 v2 gift wraps", () => {
  type Pair = { priv: Uint8Array; pub: string };

  // A layer in the published NIP-44 v2, as a standard client writes it.
  function nip44Encrypt(data: unknown, priv: Uint8Array, pub: string): string {
    return nip44.encrypt(
      JSON.stringify(data),
      nip44.getConversationKey(priv, pub),
    );
  }

  // Seals and wraps `rumor` with NIP-44 v2, each layer open to tampering.
  function wrapNip44(
    rumor: Record<string, unknown>,
    sender: Pair,
    recipientPub: string,
    opts: {
      wrapTags?: string[][];
      sealTags?: string[][];
      sealContent?: string;
    } = {},
  ): Event {
    const now = Math.floor(Date.now() / 1000);
    const seal = finalizeEvent(
      {
        kind: 13,
        created_at: now,
        tags: opts.sealTags ?? [],
        content:
          opts.sealContent ?? nip44Encrypt(rumor, sender.priv, recipientPub),
      },
      sender.priv,
    );
    const ephemeral = generateSecretKey();
    return finalizeEvent(
      {
        kind: 1059,
        created_at: now,
        tags: opts.wrapTags ?? [["p", recipientPub]],
        content: nip44Encrypt(seal, ephemeral, recipientPub),
      },
      ephemeral,
    );
  }

  function rumorFrom(
    sender: Pair,
    recipientPub: string,
    content: string,
  ): Record<string, unknown> {
    return nip59.createRumor(
      { kind: 14, content, tags: [["p", recipientPub]] },
      sender.priv,
    );
  }

  it("opens a DM from a standard client, plain text and all", () => {
    const sender = makePair();
    const recipient = makePair();
    const wrap = nip17.wrapEvent(
      sender.priv,
      { publicKey: recipient.pub },
      "hello from amethyst",
    );
    const dm = unwrapDm(wrap, recipient.priv, Number.POSITIVE_INFINITY);
    expect(dm.content).toBe("hello from amethyst");
    expect(dm.senderPubkey).toBe(sender.pub);
    expect(dm.format).toBe("nip44");
  });

  it("reports the rumor's own id", () => {
    const sender = makePair();
    const recipient = makePair();
    const rumor = rumorFrom(sender, recipient.pub, "hi");
    const dm = unwrapDm(
      wrapNip44(rumor, sender, recipient.pub),
      recipient.priv,
      3600,
    );
    expect(dm.rumorId).toBe(rumor.id);
  });

  // bitchat's NIP-44 mode carries the same bitchat1: envelope inside.
  it("opens a bitchat1: envelope sent in NIP-44 mode", () => {
    const sender = makePair();
    const recipient = makePair();
    const rumor = rumorFrom(sender, recipient.pub, "bitchat1:AQID");
    const dm = unwrapDm(
      wrapNip44(rumor, sender, recipient.pub),
      recipient.priv,
      3600,
    );
    expect(dm.content).toBe("bitchat1:AQID");
    expect(dm.format).toBe("nip44");
  });

  it("accepts a rumor with no tags and no id", () => {
    const sender = makePair();
    const recipient = makePair();
    const rumor = {
      kind: 14,
      pubkey: sender.pub,
      created_at: Math.floor(Date.now() / 1000),
      tags: [],
      content: "hi",
    };
    const dm = unwrapDm(
      wrapNip44(rumor, sender, recipient.pub),
      recipient.priv,
      3600,
    );
    expect(dm.rumorId).toBe(getEventHash(rumor));
  });

  it("accepts an outer p tag with a relay hint", () => {
    const sender = makePair();
    const recipient = makePair();
    const wrap = wrapNip44(
      rumorFrom(sender, recipient.pub, "hi"),
      sender,
      recipient.pub,
      { wrapTags: [["p", recipient.pub, "wss://relay.example"]] },
    );
    expect(unwrapDm(wrap, recipient.priv, 3600).content).toBe("hi");
  });

  describe("refuses", () => {
    const sender = makePair();
    const recipient = makePair();
    const other = makePair();

    function attempt(
      rumor: Record<string, unknown>,
      opts?: Parameters<typeof wrapNip44>[3],
    ): () => void {
      const wrap = wrapNip44(rumor, sender, recipient.pub, opts);
      return () => unwrapDm(wrap, recipient.priv, 3600);
    }

    it("a wrap whose p tags also name someone else", () => {
      expect(
        attempt(rumorFrom(sender, recipient.pub, "hi"), {
          wrapTags: [
            ["p", recipient.pub],
            ["p", other.pub],
          ],
        }),
      ).toThrow("addressed to us alone");
    });

    it("a wrap with no p tag", () => {
      expect(
        attempt(rumorFrom(sender, recipient.pub, "hi"), { wrapTags: [] }),
      ).toThrow("addressed to us alone");
    });

    it("a seal carrying tags", () => {
      expect(
        attempt(rumorFrom(sender, recipient.pub, "hi"), {
          sealTags: [["p", recipient.pub]],
        }),
      ).toThrow("Seal carries tags");
    });

    // Each layer's cipher is read from its own content, so a mixed envelope
    // could otherwise pick the laxer checks for one layer.
    it("a legacy seal inside a NIP-44 wrap", () => {
      const rumor = rumorFrom(sender, recipient.pub, "hi");
      expect(
        attempt(rumor, {
          sealContent: bitchatNip44Encrypt(
            JSON.stringify(rumor),
            hexToBytes(recipient.pub),
            sender.priv,
          ),
        }),
      ).toThrow("Seal cipher differs");
    });

    it("a NIP-44 seal inside a legacy wrap", () => {
      const now = Math.floor(Date.now() / 1000);
      const seal = finalizeEvent(
        {
          kind: 13,
          created_at: now,
          tags: [],
          content: nip44Encrypt(
            rumorFrom(sender, recipient.pub, "hi"),
            sender.priv,
            recipient.pub,
          ),
        },
        sender.priv,
      );
      const ephemeral = generateSecretKey();
      const wrap = finalizeEvent(
        {
          kind: 1059,
          created_at: now,
          tags: [["p", recipient.pub]],
          content: bitchatNip44Encrypt(
            JSON.stringify(seal),
            hexToBytes(recipient.pub),
            ephemeral,
          ),
        },
        ephemeral,
      );
      expect(() => unwrapDm(wrap, recipient.priv, 3600)).toThrow(
        "Seal cipher differs",
      );
    });

    it("a rumor whose id is not its own", () => {
      const rumor = { ...rumorFrom(sender, recipient.pub, "hi") };
      rumor.id = "0".repeat(64);
      expect(attempt(rumor)).toThrow("NIP-17 DM");
    });

    it("a signed rumor", () => {
      const rumor = { ...rumorFrom(sender, recipient.pub, "hi") };
      rumor.sig = "0".repeat(128);
      expect(attempt(rumor)).toThrow("NIP-17 DM");
    });

    it("a rumor addressed to someone else", () => {
      expect(attempt(rumorFrom(sender, other.pub, "hi"))).toThrow("NIP-17 DM");
    });

    it("a rumor with tags but no p tag", () => {
      const rumor = nip59.createRumor(
        { kind: 14, content: "hi", tags: [["subject", "x"]] },
        sender.priv,
      );
      expect(attempt(rumor)).toThrow("NIP-17 DM");
    });

    it("a rumor of any kind but 14", () => {
      const rumor = nip59.createRumor(
        { kind: 15, content: "hi", tags: [["p", recipient.pub]] },
        sender.priv,
      );
      expect(attempt(rumor)).toThrow("well-formed DM");
    });

    // NIP-44 v2's ceiling is 65,535 bytes of plaintext. nostr-tools decodes
    // its extended padding past that; bitchat does not.
    it("a payload past NIP-44 v2's ceiling", () => {
      const rumor = rumorFrom(sender, recipient.pub, "x".repeat(70_000));
      expect(attempt(rumor)).toThrow("decrypt failed");
    });

    it("a NIP-44 wrap opened with the wrong key", () => {
      const wrap = wrapNip44(
        rumorFrom(sender, recipient.pub, "hi"),
        sender,
        recipient.pub,
      );
      expect(() => unwrapDm(wrap, other.priv, 3600)).toThrow();
    });
  });
});

// The risk: bitchat records the mode of whatever an npub
// sends it, and answers a NIP-44 sender in NIP-44, which would split the
// conversation from every legacy-only client. So whatever the content, and
// whatever a peer sent us, every layer wrapDm writes is the legacy cipher.
describe("wrapDm sends only bitchat's legacy envelope", () => {
  it.each([
    ["a bitchat1: envelope", "bitchat1:AQID"],
    ["an airhop1: envelope", "airhop1:AQID"],
    ["plain text", "hello"],
    ["an empty message", ""],
  ])("for %s", (_label, content) => {
    const sender = makePair();
    const recipient = makePair();
    const { event } = wrapDm(content, sender.priv, recipient.pub);

    expect(event.content.startsWith("v2:")).toBe(true);
    expect(event.tags).toEqual([["p", recipient.pub]]);
    const sealJson = bitchatNip44Decrypt(
      event.content,
      hexToBytes(event.pubkey),
      recipient.priv,
    );
    if (sealJson === null) throw new Error("legacy wrap must open");
    const seal = JSON.parse(sealJson) as Event;
    expect(seal.content.startsWith("v2:")).toBe(true);
    expect(seal.tags).toEqual([]);
    const rumorJson = bitchatNip44Decrypt(
      seal.content,
      hexToBytes(seal.pubkey),
      recipient.priv,
    );
    if (rumorJson === null) throw new Error("legacy seal must open");
    const rumor = JSON.parse(rumorJson) as Record<string, unknown>;
    expect(rumor.tags).toEqual([]);
    expect(rumor.id).toBeUndefined();
    expect(rumor.sig).toBeUndefined();

    const dm = unwrapDm(event, recipient.priv, 3600);
    expect(dm.format).toBe("legacy");
    expect(dm.content).toBe(content);
  });
});

// What a standard Nostr client sends and reads, checked against nostr-tools'
// own NIP-59 unwrap as that client would run it.
describe("wrapPlainDm", () => {
  it("opens in a standard client as a kind 14 naming its recipient", () => {
    const sender = makePair();
    const recipient = makePair();
    const sentAtMs = Date.now() - 5_000;
    const { event } = wrapPlainDm(
      "hi from airhop",
      sender.priv,
      recipient.pub,
      sentAtMs,
    );

    expect(event.kind).toBe(1059);
    expect(event.tags).toEqual([["p", recipient.pub]]);
    expect(event.content.startsWith("v2:")).toBe(false);
    const rumor = nip59.unwrapEvent(event, recipient.priv);
    expect(rumor).toMatchObject({
      kind: 14,
      pubkey: sender.pub,
      content: "hi from airhop",
      tags: [["p", recipient.pub]],
      created_at: Math.floor(sentAtMs / 1000),
    });
    expect(rumor.id).toBe(getEventHash(rumor));
    expect(rumor).not.toHaveProperty("sig");
  });

  it("opens here too, as the NIP-44 DM it is", () => {
    const sender = makePair();
    const recipient = makePair();
    const { event } = wrapPlainDm(
      "hello",
      sender.priv,
      recipient.pub,
      Date.now(),
    );
    const dm = unwrapDm(event, recipient.priv, 3600);
    expect(dm).toMatchObject({
      format: "nip44",
      content: "hello",
      senderPubkey: sender.pub,
    });
  });

  it("keeps the rumor id across retries of one message", () => {
    const sender = makePair();
    const recipient = makePair();
    const sentAtMs = Date.now() - 60_000;
    const first = wrapPlainDm("again", sender.priv, recipient.pub, sentAtMs);
    const retry = wrapPlainDm("again", sender.priv, recipient.pub, sentAtMs);

    expect(retry.event.id).not.toBe(first.event.id);
    expect(nip59.unwrapEvent(retry.event, recipient.priv).id).toBe(
      nip59.unwrapEvent(first.event, recipient.priv).id,
    );
  });

  it("backdates the seal and the wrap within NIP-59's two days", () => {
    const sender = makePair();
    const recipient = makePair();
    const { event } = wrapPlainDm("x", sender.priv, recipient.pub, Date.now());
    const seal = JSON.parse(
      nip44.decrypt(
        event.content,
        nip44.getConversationKey(recipient.priv, event.pubkey),
      ),
    ) as Event;
    const now = Math.floor(Date.now() / 1000);
    for (const createdAt of [event.created_at, seal.created_at]) {
      expect(createdAt).toBeLessThanOrEqual(now);
      expect(createdAt).toBeGreaterThanOrEqual(now - 2 * 24 * 60 * 60 - 1);
    }
    expect(seal.tags).toEqual([]);
    expect(verifyEvent(seal)).toBe(true);
  });
});

describe("deriveNostrPrivKey", () => {
  // Pinned from the current implementation: a change here moves every user to
  // a new Nostr identity.
  it("gives a pinned key for a fixed input", () => {
    expect(bytesToHex(deriveNostrPrivKey(new Uint8Array(32).fill(1)))).toBe(
      "6958e6a1db95283e89e23214f13980575bdd90d4c0fa23c491c6c44fe0ba0cde",
    );
  });

  it("produces different keys for different inputs", () => {
    const k1 = deriveNostrPrivKey(ed25519.utils.randomSecretKey());
    const k2 = deriveNostrPrivKey(ed25519.utils.randomSecretKey());

    expect(k1).not.toEqual(k2);
  });

  it("derives a key usable as a Nostr signing key", () => {
    const edPriv = ed25519.utils.randomSecretKey();
    const nostrPriv = deriveNostrPrivKey(edPriv);

    // If the derived key is valid, getPublicKey will not throw.
    const pub = getPublicKey(nostrPriv);
    expect(pub).toHaveLength(64); // hex pubkey
  });
});
