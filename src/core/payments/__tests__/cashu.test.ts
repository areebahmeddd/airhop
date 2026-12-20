// Cashu core: detection, decoding and its bounds, fee-aware selection,
// serialization and the QR hand-off.
//
// Real tokens are built with cashu-ts and round-tripped, rather than hand-rolled
// fixtures, so the tests fail if the library's wire format moves under us.
// Nothing here touches a mint.

import { getEncodedToken, type Token } from "@cashu/cashu-ts";
import { bytesToBase64Url } from "@core/encoding/base64";
import { utf8ToBytes } from "@noble/hashes/utils.js";
import {
  bareToken,
  buildToken,
  canEncodeTokenQr,
  decodeToken,
  feeForProofs,
  findChatTokens,
  findTokensInText,
  isLikelyTestMint,
  mayContainToken,
  mintsOfUnresolvedTokens,
  pureTokenAmount,
  readToken,
  satsToBtc,
  selectProofsForAmount,
  TOKEN_QR_MAX_CHARS,
  tokenMintUrl,
  tokenQrPayload,
  toProofLike,
} from "../cashu";
import type { StoredProof } from "../stored-proof";

const MINT = "https://mint.example.com";
const KEYSET = "00ad268c4d1f5826";

function proofSet(amounts: number[]): StoredProof[] {
  return amounts.map((amount, i) => ({
    id: KEYSET,
    amount,
    secret: `secret-${String(i)}`,
    C: "02" + i.toString(16).padStart(2, "0").repeat(32),
  }));
}

// A genuinely encodable token, so decode assertions exercise the real codec.
function realToken(amounts: number[], memo?: string, unit = "sat"): string {
  return getEncodedToken({
    mint: MINT,
    unit,
    proofs: proofSet(amounts).map(toProofLike),
    ...(memo ? { memo } : {}),
  } as unknown as Token);
}

// The same, with the mint left to the caller, for the bound checks that turn on
// what the mint URL looks like.
function encodedToken(mint: string, amounts: number[]): string {
  return getEncodedToken({
    mint,
    unit: "sat",
    proofs: proofSet(amounts).map(toProofLike),
  } as unknown as Token);
}

// ---- Detection ----

describe("mayContainToken", () => {
  it("spots the cashuA, cashuB and URI forms", () => {
    expect(mayContainToken("payment: cashuAabcdef")).toBe(true);
    expect(mayContainToken("cashuBabcdef")).toBe(true);
    expect(mayContainToken("cashu:cashuAabcdef")).toBe(true);
  });

  it("returns false for plain text and empty input", () => {
    expect(mayContainToken("hello world")).toBe(false);
    expect(mayContainToken("")).toBe(false);
  });
});

describe("findTokensInText", () => {
  it("returns nothing for text with no token", () => {
    expect(findTokensInText("hello world")).toHaveLength(0);
  });

  it("finds a real token embedded in prose", () => {
    const token = realToken([2, 8], "coffee");
    const found = findTokensInText(`here you go\n${token}\nenjoy`);

    expect(found).toHaveLength(1);
    expect(found[0].raw).toBe(token);
    expect(found[0].info.amount).toBe(10);
    expect(found[0].info.memo).toBe("coffee");
    expect(found[0].offset).toBe("here you go\n".length);
  });

  it("yields one card for a token written in URI form", () => {
    // The `cashu:` wrapper and the bare token inside it are one match, not two.
    const token = realToken([4]);
    const found = findTokensInText(`cashu:${token}`);
    expect(found).toHaveLength(1);
    expect(found[0].raw).toBe(token);
  });

  it("deduplicates a token repeated in one message", () => {
    const token = realToken([16]);
    expect(findTokensInText(`${token} and again ${token}`)).toHaveLength(1);
  });

  it("finds several distinct tokens", () => {
    const a = realToken([1]);
    const b = realToken([2]);
    const found = findTokensInText(`${a} ${b}`);
    expect(found).toHaveLength(2);
  });

  // base64url ends about one token in 192 with "-", which no word boundary
  // can follow, so the token is found whole and the full stop after it left.
  it("finds a token ending in a dash whole, before a full stop", () => {
    // The memo closes the encoding: one ending in "~" (0x7e, low six bits 62)
    // and aligned to a whole base64 group ends the token in "-".
    let token = "";
    for (let pad = 0; pad < 3 && !token.endsWith("-"); pad++) {
      token = realToken([2], `${"x".repeat(pad)}~`);
    }
    expect(token.endsWith("-")).toBe(true);

    const found = findTokensInText(`here: ${token}. thanks`);
    expect(found).toHaveLength(1);
    expect(found[0].raw).toBe(token);
  });

  it("takes a padded token whole, so a lone one previews as its amount", () => {
    // The memo shifts the encoding until it is not a whole base64 group.
    let token = realToken([2]);
    for (let pad = 1; pad < 4 && (token.length - 6) % 4 === 0; pad++) {
      token = realToken([2], "x".repeat(pad));
    }
    const padded = token + "=".repeat(4 - ((token.length - 6) % 4));
    expect(padded).toMatch(/=$/);

    const found = findTokensInText(`pay ${padded} now`);
    expect(found).toHaveLength(1);
    expect(found[0].raw).toBe(padded);
    expect(pureTokenAmount(padded)).toEqual({ amount: 2, unit: "sat" });
  });

  it("drops token-shaped junk that does not decode", () => {
    expect(findTokensInText(`cashuA${"x".repeat(60)}`)).toHaveLength(0);
  });

  it("ignores a prefix that is too short to be a token", () => {
    expect(findTokensInText("cashuAshort")).toHaveLength(0);
  });
});

describe("bareToken", () => {
  it("strips cashu:// and cashu: wrappers", () => {
    const token = realToken([1]);
    expect(bareToken(`cashu://${token}`)).toBe(token);
    expect(bareToken(`cashu:${token}`)).toBe(token);
    expect(bareToken(`  ${token}  `)).toBe(token);
  });

  it("rejects non-token input", () => {
    expect(bareToken("hello")).toBeNull();
    expect(bareToken("cashuC" + "a".repeat(50))).toBeNull();
    expect(bareToken("cashuA!!!!" + "a".repeat(50))).toBeNull();
  });
});

// ---- Decode ----

describe("decodeToken", () => {
  it("reads amount, unit, mint and memo from a real token", () => {
    const info = decodeToken(realToken([2, 8], "lunch"));
    expect(info).not.toBeNull();
    expect(info?.amount).toBe(10);
    expect(info?.unit).toBe("sat");
    expect(info?.mintUrl).toBe(MINT);
    expect(info?.mintHost).toBe("mint.example.com");
    expect(info?.memo).toBe("lunch");
    expect(info?.proofCount).toBe(2);
    expect(info?.version).toBe("B");
  });

  it("reports whether every proof carries a DLEQ witness", () => {
    // Our fixtures have none, which is exactly the "cannot verify offline" case.
    expect(decodeToken(realToken([4]))?.hasDleq).toBe(false);
  });

  it("returns null for garbage", () => {
    expect(decodeToken("hello")).toBeNull();
    expect(decodeToken("cashuAnotbase64!!!")).toBeNull();
    expect(decodeToken("")).toBeNull();
  });

  it("strips controls, bidi overrides and line breaks from an attacker-supplied memo", () => {
    // U+202E would show the rest of the memo reversed on the chat card.
    const info = decodeToken(realToken([1], "line\none\u202E two\x00"));
    expect(info?.memo).toBe("line one two");
  });
});

// NUT-00: the unit label only names the currency of the token's keysets. A
// sender picks the label freely, so where the keyset is known it decides.
describe("a token's unit against its keysets", () => {
  const SAT_KEYSET = { id: KEYSET, unit: "sat" };

  it("refuses sat coins labeled as dollars", () => {
    const token = realToken([150], undefined, "usd");
    expect(decodeToken(token, [SAT_KEYSET])).toBeNull();
    expect(readToken(token, [SAT_KEYSET])).toEqual({
      ok: false,
      reason: "unit-mismatch",
      mintUrl: MINT,
      label: "usd",
      actual: "sat",
    });
  });

  it("refuses a token whose coins come from two units", () => {
    const usdKeyset = "00" + "cd".repeat(7);
    const token = getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: [
        ...proofSet([2]),
        { ...proofSet([4])[0]!, id: usdKeyset, secret: "usd-secret" },
      ].map(toProofLike),
    } as unknown as Token);
    const read = readToken(token, [SAT_KEYSET, { id: usdKeyset, unit: "usd" }]);
    expect(read.ok).toBe(false);
    expect(!read.ok && read.reason).toBe("unit-mismatch");
  });

  it("accepts a label its keysets agree with, in any case", () => {
    const token = realToken([4], undefined, "SAT");
    expect(decodeToken(token, [{ id: KEYSET, unit: "SAT" }])?.unit).toBe("sat");
  });

  it("keeps the label when no keyset of the token is known", () => {
    // A rotation not fetched yet: nothing to check against, and the mint
    // refuses a wrong label at swap time.
    expect(decodeToken(realToken([3], undefined, "usd"))?.unit).toBe("usd");
  });

  it("reports an unresolved short id apart from a malformed string", () => {
    const v2 = "01" + "ef".repeat(32);
    const token = getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: proofSet([4]).map((p) => toProofLike({ ...p, id: v2 })),
    } as unknown as Token);
    expect(readToken(token)).toMatchObject({
      ok: false,
      reason: "unresolved",
      mintUrl: MINT,
    });
    expect(readToken("hello")).toEqual({ ok: false, reason: "malformed" });
  });
});

// NUT-00 makes an omitted unit sat. One a sender did write but that is no unit
// code is malformed, never sats.
describe("an invalid unit", () => {
  const V2_KEYSET = "01" + "ab".repeat(32);
  function v2Token(unit: string, amounts = [4]): string {
    return getEncodedToken({
      mint: MINT,
      unit,
      proofs: proofSet(amounts).map((p) =>
        toProofLike({ ...p, id: V2_KEYSET }),
      ),
    } as unknown as Token);
  }

  it("reads an omitted, empty or blank unit as sat", () => {
    expect(decodeToken(realToken([3], undefined, ""))?.unit).toBe("sat");
    expect(decodeToken(realToken([3], undefined, "   "))?.unit).toBe("sat");
    expect(decodeToken(realToken([3], undefined, " usd "))?.unit).toBe("usd");
  });

  it("refuses a token whose unit is not an alphanumeric code", () => {
    for (const unit of ["usd!", "us d", "abcdefghijklm", "\u202Eusd"]) {
      const token = realToken([3], undefined, unit);
      expect(readToken(token)).toEqual({ ok: false, reason: "malformed" });
      expect(findChatTokens(token)).toEqual([]);
      expect(pureTokenAmount(token)).toBeNull();
    }
    expect(decodeToken(realToken([3], undefined, "abcdefghijkl"))?.unit).toBe(
      "abcdefghijkl",
    );
  });

  it("refuses one whose keyset is unresolved, rather than pricing it in sats", () => {
    const token = v2Token("usd!");
    expect(readToken(token)).toEqual({ ok: false, reason: "malformed" });
    expect(findChatTokens(`paid ${token}`)).toEqual([]);
    expect(mintsOfUnresolvedTokens(token)).toEqual([]);
    expect(pureTokenAmount(token)).toBeNull();
  });
});

// A token read only from metadata is refused on the same per-proof grounds as
// one decoded in full, so no part of a malformed token is priced.
describe("an unresolved token with one bad proof", () => {
  const V2_KEYSET = "01" + "ab".repeat(32);
  function v2Token(proofs: StoredProof[]): string {
    return getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: proofs.map((p) => toProofLike({ ...p, id: V2_KEYSET })),
    } as unknown as Token);
  }

  it("does not price a coin listed twice", () => {
    const [a, b] = proofSet([8, 2]);
    const token = v2Token([a!, b!, a!]);
    expect(findChatTokens(token)).toEqual([]);
    expect(pureTokenAmount(token)).toBeNull();
  });

  it("does not price a token with a zero-amount coin", () => {
    const token = v2Token(proofSet([8, 0]));
    expect(findChatTokens(token)).toEqual([]);
    expect(pureTokenAmount(token)).toBeNull();
  });

  it("prices one whose coins are all sound", () => {
    expect(pureTokenAmount(v2Token(proofSet([8, 2])))).toEqual({
      amount: 10,
      unit: "sat",
    });
  });
});

// A v2 keyset id travels as its first 8 bytes and only the mint's keyset list
// expands it, so a token under a keyset not fetched yet fails the full decode.
describe("mintsOfUnresolvedTokens", () => {
  const V2_KEYSET = "01" + "ab".repeat(32);
  const v2Token = getEncodedToken({
    mint: MINT,
    unit: "sat",
    proofs: proofSet([4]).map((p) => toProofLike({ ...p, id: V2_KEYSET })),
  } as unknown as Token);

  it("names the mint of a token its keyset list cannot expand", () => {
    expect(decodeToken(v2Token)).toBeNull();
    expect(mintsOfUnresolvedTokens(`paid ${v2Token}`)).toEqual([
      { mintUrl: MINT, unit: "sat" },
    ]);
  });

  it("names nothing once the keyset is known, or for a token that decodes", () => {
    expect(
      mintsOfUnresolvedTokens(v2Token, [{ id: V2_KEYSET, unit: "sat" }]),
    ).toEqual([]);
    expect(decodeToken(v2Token, [{ id: V2_KEYSET, unit: "sat" }])?.amount).toBe(
      4,
    );
    expect(mintsOfUnresolvedTokens(realToken([2]))).toEqual([]);
  });

  it("names nothing for text that is not a token", () => {
    expect(mintsOfUnresolvedTokens("cashuB" + "x".repeat(60))).toEqual([]);
  });
});

// A receiver who has never used the sender's mint cannot expand its keyset,
// and still has to see a payment rather than raw text.
describe("findChatTokens", () => {
  const V2_KEYSET = "01" + "cd".repeat(32);
  const v2Token = getEncodedToken({
    mint: MINT,
    unit: "sat",
    proofs: proofSet([8, 2]).map((p) => toProofLike({ ...p, id: V2_KEYSET })),
  } as unknown as Token);

  it("prices an unresolved token from its metadata", () => {
    const [card] = findChatTokens(`here you go ${v2Token}`);
    expect(card).toMatchObject({
      raw: v2Token,
      amount: 10,
      unit: "sat",
      mintUrl: MINT,
      mintHost: "mint.example.com",
    });
    expect(card !== undefined && "info" in card).toBe(false);
  });

  it("decodes it in full once the keyset is known", () => {
    const [card] = findChatTokens(v2Token, [{ id: V2_KEYSET, unit: "sat" }]);
    expect(card !== undefined && "info" in card && card.info.amount).toBe(10);
  });

  it("finds what findTokensInText finds, in order", () => {
    const decoded = realToken([4]);
    const cards = findChatTokens(`${decoded} and ${v2Token}`);
    expect(cards.map((c) => c.raw)).toEqual([decoded, v2Token]);
    expect("info" in cards[0]!).toBe(true);
  });

  it("drops text that is not a token", () => {
    expect(findChatTokens("cashuB" + "x".repeat(60))).toEqual([]);
    expect(findChatTokens(encodedToken(MINT, []))).toEqual([]);
  });
});

describe("tokenMintUrl", () => {
  it("names the mint with or without a keyset, URI or bare", () => {
    const v2Token = getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: proofSet([1]).map((p) =>
        toProofLike({ ...p, id: "01" + "ef".repeat(32) }),
      ),
    } as unknown as Token);
    expect(tokenMintUrl(v2Token)).toBe(MINT);
    expect(tokenMintUrl(`cashu:${realToken([2])}`)).toBe(MINT);
  });

  it("is null for anything that is not a token", () => {
    expect(tokenMintUrl("hello")).toBeNull();
    expect(tokenMintUrl("cashuB" + "x".repeat(60))).toBeNull();
  });
});

// What a preview says in place of a message that is only a token.
describe("pureTokenAmount", () => {
  it("reads the amount and unit of a message that is one token", () => {
    expect(pureTokenAmount(realToken([16, 4, 1]))).toEqual({
      amount: 21,
      unit: "sat",
    });
    // Surrounding whitespace, as a pasted token often has.
    expect(pureTokenAmount(`  ${realToken([150], undefined, "USD")} `)).toEqual(
      { amount: 150, unit: "usd" },
    );
  });

  it("reads a token whose v2 keyset this wallet has not fetched", () => {
    const v2Token = getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: proofSet([8]).map((p) =>
        toProofLike({ ...p, id: "01" + "ab".repeat(32) }),
      ),
    } as unknown as Token);
    expect(decodeToken(v2Token)).toBeNull();
    expect(pureTokenAmount(v2Token)).toEqual({ amount: 8, unit: "sat" });
  });

  it("is null for prose, a token with prose around it, or no token", () => {
    expect(pureTokenAmount("hello")).toBeNull();
    expect(pureTokenAmount(`thanks ${realToken([2])}`)).toBeNull();
    expect(pureTokenAmount("cashuB" + "x".repeat(60))).toBeNull();
    expect(pureTokenAmount(encodedToken(MINT, []))).toBeNull();
  });
});

// A stranger controls every field of a token, so each needs a ceiling. Every
// token here encodes cleanly, so each case reaches the bound it names.
describe("decodeToken bounds", () => {
  it("rejects a token carrying no proofs", () => {
    // Encodes fine and reads as a valid token, but is worth nothing. Without
    // the check it renders as a 0 sat card the recipient can try to redeem.
    expect(decodeToken(encodedToken(MINT, []))).toBeNull();
  });

  it("rejects a total above MAX_AMOUNT even when each proof is under it", () => {
    // The per-proof check cannot see a sum. Two proofs at 2e15 each pass
    // individually and total nearly twice the bitcoin supply.
    const each = 2_000_000_000_000_000;
    expect(decodeToken(encodedToken(MINT, [each, each]))).toBeNull();
    // One sat either side of the ceiling (2.1e15), so the bound is exactly
    // where it is meant to be.
    const rest = 2_100_000_000_000_000 - each;
    expect(decodeToken(encodedToken(MINT, [each, rest + 1]))).toBeNull();
    expect(decodeToken(encodedToken(MINT, [each, rest]))?.amount).toBe(
      2_100_000_000_000_000,
    );
  });

  // Offline, the stored balance dedupes the pair, so a card and receipt
  // reading double would be paid half.
  it("rejects a token listing one coin twice", () => {
    const [coin] = proofSet([8]).map(toProofLike);
    const doubled = getEncodedToken({
      mint: MINT,
      unit: "sat",
      proofs: [coin, coin],
    } as unknown as Token);
    expect(decodeToken(doubled)).toBeNull();
    expect(decodeToken(encodedToken(MINT, [8, 8]))?.amount).toBe(16);
  });

  // A proof amount is a u64 on the wire, past what a JS number holds exactly.
  // Anyone can post one in a room, so it must read as malformed, not throw
  // from a chat row's render.
  it("rejects a proof amount past the safe integer range without throwing", () => {
    const v3 = {
      token: [
        {
          mint: MINT,
          proofs: [
            {
              id: KEYSET,
              amount: "18446744073709551615",
              secret: "secret-0",
              C: "02" + "00".repeat(32),
            },
          ],
        },
      ],
      unit: "sat",
    };
    const raw = `cashuA${bytesToBase64Url(utf8ToBytes(JSON.stringify(v3)))}`;
    expect(readToken(raw)).toEqual({ ok: false, reason: "malformed" });
    expect(findChatTokens(`hi ${raw}`)).toEqual([]);
  });

  it("rejects a token with no mint to redeem against", () => {
    expect(decodeToken(encodedToken("", [4]))).toBeNull();
  });

  it("rejects an over-long mint URL", () => {
    // A mint URL is displayed and dialed, so an unbounded one is both a
    // layout problem and a request the user never intended.
    expect(
      decodeToken(encodedToken(`https://${"a".repeat(600)}.com`, [4])),
    ).toBeNull();
  });
});

describe("bareToken bounds", () => {
  it("rejects a token too short to be one", () => {
    expect(bareToken("cashuA")).toBeNull();
  });

  it("rejects a token past MAX_TOKEN_LENGTH", () => {
    // The ceiling is what stops a single pasted string costing an unbounded
    // decode. Exactly at it still passes the length gate.
    const atCeiling = `cashuA${"a".repeat(60_000 - "cashuA".length)}`;
    expect(bareToken(atCeiling)).toBe(atCeiling);
    expect(bareToken(`${atCeiling}a`)).toBeNull();
  });
});

// ---- Denomination display ----

describe("satsToBtc", () => {
  it("shifts the decimal point without rounding", () => {
    // A sat is exactly 1e-8 BTC, so every one of these is exact rather than
    // approximate. Dividing by 1e8 in floating point is what would introduce
    // error, and a balance that rounds up is a balance that lies.
    expect(satsToBtc(100_000_000)).toBe("1");
    expect(satsToBtc(21_500)).toBe("0.000215");
    expect(satsToBtc(1)).toBe("0.00000001");
    expect(satsToBtc(0)).toBe("0");
  });

  it("keeps large balances exact", () => {
    expect(satsToBtc(2_100_000_000_000_000)).toBe("21000000");
    expect(satsToBtc(123_456_789)).toBe("1.23456789");
  });

  it("trims trailing zeros but never significant digits", () => {
    expect(satsToBtc(150_000_000)).toBe("1.5");
    expect(satsToBtc(100_000_010)).toBe("1.0000001");
  });
});

// ---- QR hand-off ----

describe("token QR", () => {
  it("encodes the cashu: URI, once, whatever form it was given", () => {
    // A phone's camera app routes a URI to the wallet that claims its scheme;
    // bare text goes to whatever the camera offers for text.
    const token = realToken([8]);
    expect(tokenQrPayload(token)).toBe(`cashu:${token}`);
    expect(tokenQrPayload(`cashu:${token}`)).toBe(`cashu:${token}`);
    expect(tokenQrPayload(`cashu://${token}`)).toBe(`cashu:${token}`);
  });

  it("scans back to the same token", () => {
    const token = realToken([8]);
    expect(bareToken(tokenQrPayload(token))).toBe(token);
  });

  it("refuses a token past the QR capacity rather than throwing at render", () => {
    // The generator throws past its limit, which would take the sheet down
    // with it, so the check has to happen before anything is rendered.
    // Measured on the payload, scheme included.
    const room = TOKEN_QR_MAX_CHARS - "cashu:".length;
    expect(canEncodeTokenQr("c".repeat(room))).toBe(true);
    expect(canEncodeTokenQr("c".repeat(room + 1))).toBe(false);
  });

  it("refuses an empty string", () => {
    expect(canEncodeTokenQr("")).toBe(false);
  });
});

// ---- Fees ----

describe("feeForProofs", () => {
  it("sums per-keyset fees and rounds once at the end", () => {
    const fees = { [KEYSET]: 100 };
    expect(feeForProofs(proofSet([1, 2, 4]), fees)).toBe(1);
    expect(feeForProofs(proofSet([1, 2, 4]), undefined)).toBe(0);
  });
});

// ---- Selection ----

describe("selectProofsForAmount", () => {
  it("finds an exact subset from power-of-two denominations", () => {
    const result = selectProofsForAmount(proofSet([1, 2, 4, 8, 16, 32]), 10);
    expect(result?.exact).toBe(true);
    expect(result?.total).toBe(10);
    expect(result?.receivable).toBe(10);
  });

  it("does not overshoot when one large proof would cover the amount", () => {
    // A largest-first walk would spend the whole 64.
    const result = selectProofsForAmount(proofSet([64, 8, 2]), 10);
    expect(result?.total).toBe(10);
    expect(result?.selected.map((p) => p.amount).sort((a, b) => a - b)).toEqual(
      [2, 8],
    );
  });

  it("returns null when the balance cannot cover the amount", () => {
    expect(selectProofsForAmount(proofSet([1, 2]), 100)).toBeNull();
    expect(selectProofsForAmount([], 10)).toBeNull();
    expect(selectProofsForAmount(proofSet([8]), 0)).toBeNull();
  });

  it("flags an inexact selection instead of silently overpaying", () => {
    const result = selectProofsForAmount(proofSet([64]), 10);
    expect(result?.exact).toBe(false);
    expect(result?.total).toBe(64);
  });

  it("trims redundant proofs from an inexact covering set", () => {
    // 1 + 32 covers 10; the 1 is unnecessary once the 32 is in.
    const result = selectProofsForAmount(proofSet([1, 32]), 10);
    expect(result?.selected).toHaveLength(1);
    expect(result?.total).toBe(32);
  });

  it("covers the mint's input fee so the recipient nets the amount", () => {
    const fees = { [KEYSET]: 1000 }; // 1 sat per input proof
    const result = selectProofsForAmount(proofSet([1, 2, 4, 8, 16]), 10, fees);
    expect(result).not.toBeNull();
    // Whatever it picks, the recipient must end up with at least the target
    // after the mint takes its cut.
    expect(result!.receivable).toBeGreaterThanOrEqual(10);
    expect(result!.fee).toBe(result!.selected.length);
    expect(result!.total - result!.fee).toBe(result!.receivable);
  });

  it("spends confirmed proofs before unverified ones", () => {
    const proofs: StoredProof[] = [
      { ...proofSet([8])[0], secret: "confirmed", verified: true },
      { ...proofSet([8])[0], secret: "unconfirmed", verified: false },
    ];
    const result = selectProofsForAmount(proofs, 8);
    expect(result?.selected[0].secret).toBe("confirmed");
  });
});

// ---- Serialization ----

describe("buildToken", () => {
  it("round-trips through decodeToken", () => {
    const encoded = buildToken(MINT, proofSet([2, 8]), "sat", "thanks");
    const info = decodeToken(encoded);

    expect(info?.amount).toBe(10);
    expect(info?.mintUrl).toBe(MINT);
    expect(info?.memo).toBe("thanks");
    expect(info?.unit).toBe("sat");
  });

  it("emits a cashuB (V4) token, which bitchat's decoder also reads", () => {
    expect(buildToken(MINT, proofSet([1]))).toMatch(/^cashuB/);
  });

  it("omits the memo when none is given", () => {
    expect(decodeToken(buildToken(MINT, proofSet([1])))?.memo).toBeUndefined();
  });

  it("produces a token the message scanner then finds", () => {
    const encoded = buildToken(MINT, proofSet([32]));
    const found = findTokensInText(`for you: ${encoded}`);
    expect(found).toHaveLength(1);
    expect(found[0].info.amount).toBe(32);
  });
});

describe("isLikelyTestMint", () => {
  it("flags a mint that sets the NUT-06 demo flag, whatever its name", () => {
    expect(
      isLikelyTestMint({
        url: "https://mint.example.com",
        name: "Everyday Mint",
        demo: true,
      }),
    ).toBe(true);
    expect(
      isLikelyTestMint({ url: "https://mint.example.com", demo: false }),
    ).toBe(false);
  });

  it("flags a mint that describes itself as one", () => {
    expect(
      isLikelyTestMint({
        url: "https://testnut.cashu.space",
        name: "Testnut mint",
        description: "Mint for testing Cashu wallets",
      }),
    ).toBe(true);
  });

  // An ordinary hostname, so only the word match can pass these. The first
  // case would pass on its hostname alone.
  it("flags on the name alone, with an ordinary hostname", () => {
    expect(
      isLikelyTestMint({
        url: "https://mint.example.com",
        name: "Regtest Mint",
      }),
    ).toBe(true);
  });

  it("flags on the description alone, with an ordinary hostname", () => {
    expect(
      isLikelyTestMint({
        url: "https://mint.example.com",
        description: "A fakewallet mint, not for real value",
      }),
    ).toBe(true);
  });

  it("flags by hostname when the mint says nothing about itself", () => {
    expect(isLikelyTestMint({ url: "https://testnut.example.com" })).toBe(true);
  });

  it("leaves an ordinary mint alone", () => {
    expect(
      isLikelyTestMint({
        url: "https://mint.minibits.cash/Bitcoin",
        name: "Minibits",
        description: "A mint for everyday payments",
      }),
    ).toBe(false);
  });

  // "latest" contains "test" but is not a test mint. Substring matching would
  // get this wrong; the word boundaries are what make it safe.
  it("does not match a word that merely contains test", () => {
    expect(
      isLikelyTestMint({
        url: "https://mint.example.com",
        description: "Running the latest stable release",
      }),
    ).toBe(false);
  });

  // The hostname backstop wants a "test" label, not the letters anywhere.
  it("does not flag a hostname that merely contains test", () => {
    expect(isLikelyTestMint({ url: "https://mint.contest.cash" })).toBe(false);
    expect(isLikelyTestMint({ url: "https://test.mint.example.com" })).toBe(
      true,
    );
    for (const host of [
      "testnet.example.com",
      "test-mint.example.com",
      "mint.regtest.example.com",
      "nofees.testnut.cashu.space",
    ]) {
      expect(isLikelyTestMint({ url: `https://${host}` })).toBe(true);
    }
  });

  it("survives a malformed url", () => {
    expect(isLikelyTestMint({ url: "not a url" })).toBe(false);
  });
});

// The QR ceiling is a scannability budget, so it is checked against a real
// token's weight. A proof with a DLEQ witness is roughly 210 bytes before
// base64, far more than the toy proofs above.
describe("token QR sizing", () => {
  // Same shape a mint really returns: 64-hex secret, 33-byte C, DLEQ witness.
  function heavyProofs(count: number): StoredProof[] {
    return Array.from({ length: count }, (_, i) => ({
      id: KEYSET,
      amount: 2 ** i,
      secret: "a".repeat(64),
      C: "02" + "b".repeat(64),
      dleq: { e: "c".repeat(64), s: "d".repeat(64), r: "e".repeat(64) },
    })) as unknown as StoredProof[];
  }

  function heavyToken(count: number): string {
    return buildToken(MINT, heavyProofs(count));
  }

  it("fits an ordinary hand-off, DLEQ witnesses and all", () => {
    // A 10 sat send is two proofs (8 + 2), about 664 characters.
    for (const count of [1, 2, 3]) {
      expect(canEncodeTokenQr(heavyToken(count))).toBe(true);
    }
    // Four proofs (~1250) is past what stays readable at this size, so it takes
    // the copy / share / mesh route instead of rendering a code nobody can read.
    expect(canEncodeTokenQr(heavyToken(4))).toBe(false);
  });
});
