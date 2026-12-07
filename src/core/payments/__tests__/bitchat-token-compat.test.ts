// A token Airhop sends must render as money inside bitchat.
//
// bitchat has no wallet (it never contacts a mint) and no NIP-61, so
// `findNutzapTarget` falls through to the token rail for its users. Its
// `/pay <token>` sends the bare token as the message body, exactly as
// `deliverTokenToPeer` does, and bitchat decodes it only far enough to draw a
// chip (amount, unit, mint host, memo). So the contract is the token encoding.
// bitchat's own strict CBOR reader (definite lengths, bounded depth, `/pay`
// needs a positive amount) must be able to walk whatever cashu-ts emits, or
// payments become silent blobs there.
//
// `decodeLikeBitchat` is a literal port of bitchat-ios's V4 token decoder and
// its CBOR reader, kept diffable against the Swift. A failure here means Airhop
// and bitchat have diverged on payments, with no error on either side.

import { PRIVATE_MESSAGE_MAX_CONTENT_BYTES } from "@core/mesh/wire/noise-payload";
import { utf8ByteLength } from "@utils/utf8-budget";
import { buildToken } from "../cashu";
import type { StoredProof } from "../stored-proof";

const MINT = "https://mint.airhop.example";

function proof(amount: number, n: number): StoredProof {
  return {
    id: "00ad268c4d1f5826",
    amount,
    secret: `${String(n)}${"a".repeat(63)}`,
    C: "02" + "bb".repeat(32),
  };
}

type CBOR =
  | { k: "uint"; v: number }
  | { k: "text"; v: string }
  | { k: "array"; v: CBOR[] }
  | { k: "map"; v: [CBOR, CBOR][] }
  | { k: "opaque" };

const MAX_DEPTH = 16;
const MAX_CONTAINER = 10_000;

// Faithful to bitchat-ios's CBOR reader, including its refusal of
// indefinite-length items (info 31) and reserved heads (28-30).
class Reader {
  private i = 0;
  private budget = 50_000;
  constructor(private readonly b: Uint8Array) {}

  parse(depth: number): CBOR | null {
    if (depth >= MAX_DEPTH || this.budget <= 0) return null;
    this.budget--;
    const head = this.head();
    if (!head) return null;
    const [major, arg] = head;
    switch (major) {
      case 0:
        return { k: "uint", v: Number(arg) };
      case 1:
        return { k: "opaque" };
      case 2:
        return this.bytes(arg) ? { k: "opaque" } : null;
      case 3: {
        const raw = this.bytes(arg);
        if (!raw) return null;
        return { k: "text", v: new TextDecoder().decode(raw) };
      }
      case 4: {
        if (arg > MAX_CONTAINER) return null;
        const items: CBOR[] = [];
        for (let n = 0; n < Number(arg); n++) {
          const item = this.parse(depth + 1);
          if (!item) return null;
          items.push(item);
        }
        return { k: "array", v: items };
      }
      case 5: {
        if (arg > MAX_CONTAINER) return null;
        const pairs: [CBOR, CBOR][] = [];
        for (let n = 0; n < Number(arg); n++) {
          const key = this.parse(depth + 1);
          const value = key ? this.parse(depth + 1) : null;
          if (!key || !value) return null;
          pairs.push([key, value]);
        }
        return { k: "map", v: pairs };
      }
      case 6:
        return this.parse(depth + 1);
      case 7:
        return { k: "opaque" };
      default:
        return null;
    }
  }

  private head(): [number, bigint] | null {
    if (this.i >= this.b.length) return null;
    const head = this.b[this.i++];
    const major = head >> 5;
    const info = head & 0x1f;
    if (info <= 23) return [major, BigInt(info)];
    const width =
      info === 24 ? 1 : info === 25 ? 2 : info === 26 ? 4 : info === 27 ? 8 : 0;
    if (width === 0) return null; // 28-30 reserved, 31 indefinite: refused
    const v = this.uint(width);
    return v === null ? null : [major, v];
  }

  private uint(width: number): bigint | null {
    if (this.b.length - this.i < width) return null;
    let v = 0n;
    for (let n = 0; n < width; n++) v = (v << 8n) | BigInt(this.b[this.i++]);
    return v;
  }

  private bytes(count: bigint): Uint8Array | null {
    if (count > BigInt(this.b.length - this.i)) return null;
    const len = Number(count);
    const slice = this.b.slice(this.i, this.i + len);
    this.i += len;
    return slice;
  }
}

function base64UrlDecode(input: string): Uint8Array | null {
  // Normalizing to standard base64 then decoding, exactly as the Swift does.
  let s = input.replace(/-/g, "+").replace(/_/g, "/").replace(/=/g, "");
  const rem = s.length % 4;
  if (rem === 1) return null;
  if (rem > 0) s += "=".repeat(4 - rem);
  const binary = atob(s);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

const MAX_AMOUNT = 2_100_000_000_000_000;

// The display sanitizers. Swift counts graphemes where these count UTF-16 units
// or code points; the two agree on the ASCII every case here uses.
function sanitizedHost(mint: string): string | null {
  if (mint.length > 512) return null;
  let host: string;
  try {
    // Swift's URL.host carries no port; WHATWG's `host` does, `hostname` not.
    host = new URL(mint).hostname;
  } catch {
    return null;
  }
  return host.length === 0 ? null : host.toLowerCase().slice(0, 48);
}

// "omitted", the unit, or "invalid", which voids the amount.
function parseUnitText(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.length === 0) return "omitted";
  // CharacterSet.alphanumerics is the L, M and N categories.
  if (trimmed.length > 12) return "invalid";
  return /^[\p{L}\p{M}\p{N}]+$/u.test(trimmed) ? trimmed : "invalid";
}

function sanitizedMemo(memo: string): string | null {
  if (memo.length > 512) return null;
  // controlCharacters (Cc, Cf) and newlines (Cc plus Zl, Zp) out, then spaces
  // and tabs trimmed.
  const cleaned = memo
    .replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, "")
    .replace(/^[\p{Zs}\t]+|[\p{Zs}\t]+$/gu, "");
  if (cleaned.length === 0) return null;
  return Array.from(cleaned).slice(0, 80).join("");
}

interface Chip {
  version: string;
  amount: number | null;
  unit: string | null;
  mintHost: string | null;
  memo: string | null;
}

// bitchat-ios's token decoder on the V4 path, non-strict (a chat chip).
function decodeLikeBitchat(raw: string): Chip | null {
  const token = raw.trim();
  if (token.length < 12 || token.length > 60_000) return null;
  if (!token.startsWith("cashuA") && !token.startsWith("cashuB")) return null;
  if (!/^[A-Za-z0-9\-_+/=.]+$/.test(token)) return null;

  const version = token[5];
  const payload = base64UrlDecode(token.slice(6));
  if (!payload || payload.length === 0) return null;
  if (version !== "B") return null;

  const root = new Reader(payload).parse(0);
  if (!root || root.k !== "map") return null;

  let mintHost: string | null = null;
  let parsedUnit = "omitted";
  let memo: string | null = null;
  let total = 0;
  let sawAmount = false;
  let hasMalformedProof = false;
  const seenSecrets = new Set<string>();
  const field = (pairs: [CBOR, CBOR][], name: string): CBOR | undefined =>
    pairs.find(([k]) => k.k === "text" && k.v === name)?.[1];

  for (const [key, value] of root.v) {
    if (key.k !== "text") continue;
    if (key.v === "m" && value.k === "text") {
      mintHost = sanitizedHost(value.v);
    } else if (key.v === "u") {
      parsedUnit = value.k === "text" ? parseUnitText(value.v) : "invalid";
    } else if (key.v === "d" && value.k === "text") {
      memo = sanitizedMemo(value.v);
    } else if (key.v === "t" && value.k === "array") {
      for (const group of value.v) {
        const proofs = group.k === "map" ? field(group.v, "p") : undefined;
        if (proofs?.k !== "array" || proofs.v.length === 0) {
          hasMalformedProof = true;
          continue;
        }
        for (const p of proofs.v) {
          const amount = p.k === "map" ? field(p.v, "a") : undefined;
          if (
            p.k !== "map" ||
            amount?.k !== "uint" ||
            amount.v <= 0 ||
            amount.v > MAX_AMOUNT
          ) {
            hasMalformedProof = true;
            continue;
          }
          const secret = field(p.v, "s");
          if (secret?.k === "text" && secret.v.length > 0) {
            if (seenSecrets.has(secret.v)) {
              hasMalformedProof = true;
              continue;
            }
            seenSecrets.add(secret.v);
          }
          total += amount.v;
          if (total > MAX_AMOUNT) return null;
          sawAmount = true;
        }
      }
    }
  }
  const unitInvalid = parsedUnit === "invalid";
  return {
    version: "B",
    amount: sawAmount && !hasMalformedProof && !unitInvalid ? total : null,
    unit: unitInvalid || parsedUnit === "omitted" ? null : parsedUnit,
    mintHost,
    memo,
  };
}

describe("a token Airhop sends renders as money in bitchat", () => {
  it("decodes to the right amount, unit and mint under bitchat's reader", () => {
    const raw = buildToken(MINT, [proof(64, 1), proof(32, 2), proof(4, 3)]);
    const chip = decodeLikeBitchat(raw);

    expect(chip).not.toBeNull();
    // bitchat draws "100 sat" from exactly these three fields.
    expect(chip?.amount).toBe(100);
    expect(chip?.unit).toBe("sat");
    expect(chip?.mintHost).toBe("mint.airhop.example");
  });

  it("carries the memo bitchat shows on the chip", () => {
    const raw = buildToken(MINT, [proof(8, 1)], "sat", "coffee money");
    expect(decodeLikeBitchat(raw)?.memo).toBe("coffee money");
  });

  it("survives the single-proof and many-proof shapes", () => {
    // `/pay` refuses to relay a token that does not resolve to a positive
    // amount, so an unwalkable shape is a payment bitchat will not forward.
    const one = decodeLikeBitchat(buildToken(MINT, [proof(1, 1)]));
    expect(one?.amount).toBe(1);

    const many = Array.from({ length: 24 }, (_, n) => proof(2, n));
    expect(decodeLikeBitchat(buildToken(MINT, many))?.amount).toBe(48);
  });
});

// bitchat's private message frame is 255 bytes, which DLEQ proofs overrun
// even for one coin. Without them the same coin fits, as bitchat-ios's own
// tokens do, and still reads as the same money.
describe("a token for a bitchat private message", () => {
  const withDleq: StoredProof = {
    ...proof(8, 1),
    dleq: { e: "cc".repeat(32), s: "dd".repeat(32), r: "ee".repeat(32) },
  };

  it("fits one message without its DLEQ proofs, and not with them", () => {
    const full = buildToken(MINT, [withDleq]);
    const compact = buildToken(MINT, [withDleq], "sat", undefined, false);

    expect(utf8ByteLength(full)).toBeGreaterThan(
      PRIVATE_MESSAGE_MAX_CONTENT_BYTES,
    );
    expect(utf8ByteLength(compact)).toBeLessThanOrEqual(
      PRIVATE_MESSAGE_MAX_CONTENT_BYTES,
    );
    expect(decodeLikeBitchat(compact)?.amount).toBe(8);
  });
});
