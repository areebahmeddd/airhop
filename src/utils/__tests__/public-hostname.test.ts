import { isPublicHostname } from "../public-hostname";

describe("isPublicHostname", () => {
  it("accepts a public DNS name", () => {
    for (const host of [
      "blossom.primal.net",
      "nostr.download",
      "xn--bcher-kva.example",
      "relay.0xchat.com",
      `${"a".repeat(63)}.example.com`,
    ]) {
      expect(isPublicHostname(host)).toBe(true);
    }
  });

  it("refuses special-use names, IP literals and malformed labels", () => {
    for (const host of [
      "",
      "intranet",
      "localhost",
      "foo.localhost",
      "nas.local",
      "local",
      "svc.internal",
      "home.arpa",
      "router.home.arpa",
      "192.168.1.10",
      "0x7f.1",
      "0177.0.0.1",
      "example.0x1",
      "[::1]",
      "::1",
      "example.com.",
      "-bad.example.com",
      "bad-.example.com",
      "a..example.com",
      "Upper.Example.com",
      "réläy.example.com",
      `${"a".repeat(64)}.example.com`,
    ]) {
      expect(isPublicHostname(host)).toBe(false);
    }
  });
});
