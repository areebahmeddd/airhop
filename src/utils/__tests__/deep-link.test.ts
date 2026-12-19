// What an airhop:// link is allowed to mean.
//
// A link arrives from outside the app, so it is attacker-controlled input that
// ends in a join, a contact card, or a channel key. Parsing has to be total:
// every malformed shape resolves to nothing rather than a half-built target,
// and the builders round-trip so a link this app hands out is one it can read
// back.
import { channelInviteLink, isMeshLink, parseAirhopLink } from "../deep-link";

describe("parseAirhopLink: channels", () => {
  it("parses a channel link and prefixes #", () => {
    expect(parseAirhopLink("airhop://channel/test23")).toEqual({
      kind: "channel",
      channel: "#test23",
      overNostr: false,
    });
  });

  it("tolerates a leading # and url-encoding", () => {
    expect(parseAirhopLink("airhop://channel/%23city")).toEqual({
      kind: "channel",
      channel: "#city",
      overNostr: false,
    });
  });

  it("rejects empty, whitespace, or overlong names", () => {
    expect(parseAirhopLink("airhop://channel/")).toBeNull();
    expect(parseAirhopLink("airhop://channel/a%20b")).toBeNull();
    expect(parseAirhopLink(`airhop://channel/${"x".repeat(40)}`)).toBeNull();
  });

  it("rejects a control character in a name", () => {
    expect(parseAirhopLink("airhop://channel/a%01b")).toBeNull();
    expect(parseAirhopLink("airhop://channel/a%7Fb")).toBeNull();
  });
});

describe("parseAirhopLink: peers", () => {
  it("parses a valid 16-hex peer id", () => {
    expect(parseAirhopLink("airhop://peer/aabbccdd00112233")).toEqual({
      kind: "peer",
      peerID: "aabbccdd00112233",
    });
  });

  it("rejects a malformed peer id", () => {
    expect(parseAirhopLink("airhop://peer/nothex")).toBeNull();
    expect(parseAirhopLink("airhop://peer/aabb")).toBeNull();
  });
});

// Copied out of right-to-left text, a link often carries a direction mark or
// an isolate at either end.
describe("parseAirhopLink: direction formatting", () => {
  it("ignores marks and isolates around and inside a link", () => {
    expect(
      parseAirhopLink("\u200Fairhop://channel/secret?k=AbC-_123\u200E"),
    ).toEqual({
      kind: "channel",
      channel: "#secret",
      key: "AbC-_123",
      overNostr: false,
    });
    expect(
      parseAirhopLink("\u2067airhop://peer/0123456789abcdef\u2069"),
    ).toEqual({ kind: "peer", peerID: "0123456789abcdef" });
  });
});

describe("parseAirhopLink: private channel key + reach", () => {
  it("extracts the key from ?k=", () => {
    expect(parseAirhopLink("airhop://channel/secret?k=AbC-_123")).toEqual({
      kind: "channel",
      channel: "#secret",
      key: "AbC-_123",
      overNostr: false,
    });
  });

  it("reads n=1 as ble+nostr reach", () => {
    expect(parseAirhopLink("airhop://channel/secret?k=abc&n=1")).toEqual({
      kind: "channel",
      channel: "#secret",
      key: "abc",
      overNostr: true,
    });
  });

  it("channelInviteLink round-trips a key and reach", () => {
    expect(
      parseAirhopLink(channelInviteLink("#secret", "AbC-_123", true)),
    ).toEqual({
      kind: "channel",
      channel: "#secret",
      key: "AbC-_123",
      overNostr: true,
    });
  });
});

describe("parseAirhopLink: contact card", () => {
  it("recognizes a v1 card and hands it back for decoding", () => {
    expect(parseAirhopLink("airhop:v1/SGVsbG8")).toEqual({
      kind: "card",
      card: "airhop:v1/SGVsbG8",
    });
  });
});

describe("parseAirhopLink: junk", () => {
  it("returns null for non-Airhop or unknown links", () => {
    expect(parseAirhopLink("https://example.com")).toBeNull();
    expect(parseAirhopLink("airhop://wat/x")).toBeNull();
    expect(parseAirhopLink("")).toBeNull();
  });
});

describe("link builders round-trip", () => {
  it("channel link parses back to the same channel", () => {
    const link = channelInviteLink("#test23");
    expect(parseAirhopLink(link)).toEqual({
      kind: "channel",
      channel: "#test23",
      overNostr: false,
    });
  });
});

describe("isMeshLink", () => {
  it("matches the widget's link and nothing longer", () => {
    expect(isMeshLink("airhop://mesh")).toBe(true);
    expect(isMeshLink(" AIRHOP://Mesh/ ")).toBe(true);
    expect(isMeshLink("airhop:mesh")).toBe(true);
    expect(isMeshLink("airhop://mesh/x")).toBe(false);
    expect(isMeshLink("airhop://mesh?k=1")).toBe(false);
    expect(isMeshLink("airhop://meshy")).toBe(false);
    expect(isMeshLink("https://mesh")).toBe(false);
  });

  it("is not a link anything else acts on", () => {
    // A tab switch only: it must never reach the Join sheet.
    expect(parseAirhopLink("airhop://mesh")).toBeNull();
  });
});
