// The Noise handshake throttle: what each budget counts, and whose it is.
import {
  HandshakeRateLimiter,
  handshakeSource,
} from "../handshake-rate-limiter";

describe("HandshakeRateLimiter", () => {
  test("10 of our own starts per peer per minute", () => {
    const l = new HandshakeRateLimiter();
    for (let i = 0; i < 10; i++) expect(l.allowStart("p", i)).toBe(true);
    expect(l.allowStart("p", 11)).toBe(false);
    expect(l.allowStart("p", 60_001)).toBe(true);
  });

  test("10 inbound per source per minute, whoever they claim to be", () => {
    const l = new HandshakeRateLimiter();
    for (let i = 0; i < 10; i++) {
      expect(l.allowInitiation("noisy", i)).toBe(true);
    }
    expect(l.allowInitiation("noisy", 11)).toBe(false);
    expect(l.allowReply("noisy", 11)).toBe(false);
    expect(l.allowInitiation("quiet", 12)).toBe(true);
    expect(l.allowReply("quiet", 12)).toBe(true);
    expect(l.allowInitiation("noisy", 60_001)).toBe(true);
  });

  test("a reply costs its source only when it fails", () => {
    const l = new HandshakeRateLimiter();
    for (let i = 0; i < 20; i++) expect(l.allowReply("link", i)).toBe(true);
    for (let i = 0; i < 10; i++) l.noteFailedReply("link", 20 + i);
    expect(l.allowReply("link", 40)).toBe(false);
  });

  test("msg1 share 30 per minute over every source", () => {
    const l = new HandshakeRateLimiter();
    for (let i = 0; i < 30; i++) {
      expect(l.allowInitiation(`link-${i}`, i)).toBe(true);
    }
    expect(l.allowInitiation("another", 31)).toBe(false);
    expect(l.allowInitiation("another", 60_001)).toBe(true);
  });

  test("a refusal by the source's budget spends none of the shared one", () => {
    const l = new HandshakeRateLimiter();
    for (let i = 0; i < 50; i++) l.allowInitiation("noisy", i);
    for (let i = 0; i < 20; i++) {
      expect(l.allowInitiation(`link-${i}`, 100 + i)).toBe(true);
    }
  });

  test("a link's own peer is counted apart from what it relays", () => {
    const own = handshakeSource("link", "alice", "alice");
    expect(handshakeSource("link", "alice", "mallory")).not.toBe(own);
    expect(handshakeSource("other", "alice", "alice")).not.toBe(own);
    // A link no announce has bound yet vouches for nobody.
    expect(handshakeSource("link", undefined, "alice")).not.toBe(own);
  });
});
