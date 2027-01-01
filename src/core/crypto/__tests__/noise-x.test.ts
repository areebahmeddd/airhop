// One-way sealing for courier envelopes.
//
// A courier carries an envelope for somebody it cannot authenticate to, so the
// sender's identity travels encrypted inside it rather than in a handshake.
// Tampering must fail loudly: an envelope that opens with the wrong sender
// attributed would let a relay put words in someone's mouth.
import { ed25519, x25519 } from "@noble/curves/ed25519.js";
import { bytesToHex } from "@noble/hashes/utils.js";
import { noiseXOpen, noiseXSeal } from "../noise-x";

const P = new TextEncoder().encode("prologue");

function makeKeypair() {
  const priv = ed25519.utils.randomSecretKey();
  const pub = x25519.getPublicKey(priv);
  return { priv, pub };
}

describe("Noise X seal/open", () => {
  test("round-trip: open recovers plaintext and sender pubkey", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const plaintext = new TextEncoder().encode("courier message");

    const envelope = noiseXSeal(sender.priv, recipient.pub, plaintext, P);
    const { plaintext: recovered, senderStaticPubKey } = noiseXOpen(
      recipient.priv,
      envelope,
      P,
    );

    expect(new TextDecoder().decode(recovered)).toBe("courier message");
    expect(bytesToHex(senderStaticPubKey)).toBe(
      bytesToHex(x25519.getPublicKey(sender.priv)),
    );
  });

  test("envelope is exactly 32 e + 48 enc_s + payload + 16 tag bytes", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const plaintext = new Uint8Array(10);

    const envelope = noiseXSeal(sender.priv, recipient.pub, plaintext, P);
    expect(envelope.length).toBe(32 + 48 + 10 + 16);
  });

  test("tampered envelope bytes cause open to throw", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const envelope = noiseXSeal(
      sender.priv,
      recipient.pub,
      new TextEncoder().encode("secret"),
      P,
    );
    const tampered = new Uint8Array(envelope);
    tampered[envelope.length - 1] ^= 0xff;
    expect(() => noiseXOpen(recipient.priv, tampered, P)).toThrow();
  });

  test("wrong recipient key causes open to throw", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const wrong = makeKeypair();
    const envelope = noiseXSeal(
      sender.priv,
      recipient.pub,
      new Uint8Array(8),
      P,
    );
    expect(() => noiseXOpen(wrong.priv, envelope, P)).toThrow();
  });

  test("empty plaintext round-trip", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const envelope = noiseXSeal(
      sender.priv,
      recipient.pub,
      new Uint8Array(0),
      P,
    );
    const { plaintext } = noiseXOpen(recipient.priv, envelope, P);
    expect(plaintext.length).toBe(0);
  });

  test("sealing the same message twice produces different envelopes (ephemeral key randomness)", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const pt = new TextEncoder().encode("same");
    const e1 = noiseXSeal(sender.priv, recipient.pub, pt, P);
    const e2 = noiseXSeal(sender.priv, recipient.pub, pt, P);
    expect(bytesToHex(e1)).not.toBe(bytesToHex(e2));
  });

  // The courier prologues say who a seal is for, so opening under any other
  // must fail even with the right key.
  test("a seal opens only under the prologue it was made with", () => {
    const sender = makeKeypair();
    const recipient = makeKeypair();
    const envelope = noiseXSeal(
      sender.priv,
      recipient.pub,
      new Uint8Array(8),
      P,
    );
    const other = new TextEncoder().encode("another prologue");
    for (const prologue of [other, new Uint8Array(0)]) {
      expect(() => noiseXOpen(recipient.priv, envelope, prologue)).toThrow();
    }
  });
});
