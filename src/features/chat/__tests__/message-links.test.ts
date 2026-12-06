// The links a screen reader is offered are the links the bubble draws.

import {
  findMessageLinks,
  linkHost,
  linkHref,
  trimLink,
} from "../message-links";

describe("findMessageLinks", () => {
  it("finds links in reading order, without sentence punctuation", () => {
    expect(
      findMessageLinks("see https://x.com/a. and (www.y.org/b)", 3),
    ).toEqual(["https://x.com/a", "www.y.org/b"]);
  });

  it("stops at the limit and skips repeats", () => {
    const text = "https://a.io https://a.io https://b.io https://c.io";
    expect(findMessageLinks(text, 2)).toEqual(["https://a.io", "https://b.io"]);
  });

  it("leaves code spans alone, as the bubble does", () => {
    expect(findMessageLinks("`https://hidden.io` https://shown.io", 3)).toEqual(
      ["https://shown.io"],
    );
  });

  it("treats a mention as a mention, not a link", () => {
    expect(findMessageLinks("hi @www.example", 3)).toEqual([]);
  });

  it("finds a link inside a formatting span", () => {
    expect(findMessageLinks("*https://bold.io*", 3)).toEqual([
      "https://bold.io",
    ]);
  });
});

describe("linkHref", () => {
  it("gives a bare www link a scheme", () => {
    expect(linkHref(trimLink("www.x.com,"))).toBe("https://www.x.com");
    expect(linkHref("http://x.com")).toBe("http://x.com");
  });

  it("takes a capitalized scheme or www, and opens it lowercased", () => {
    expect(findMessageLinks("See Www.x.com and HTTPS://y.com/A", 5)).toEqual([
      "Www.x.com",
      "HTTPS://y.com/A",
    ]);
    expect(linkHref("Www.x.com")).toBe("https://Www.x.com");
    expect(linkHref("HTTPS://y.com/A")).toBe("https://y.com/A");
  });
});

describe("linkHost", () => {
  it("names the host, lowercased, without port, path or query", () => {
    expect(linkHost("https://Example.COM:8443/a?b=1#c")).toBe("example.com");
    expect(linkHost(linkHref("www.x.org/path"))).toBe("www.x.org");
  });

  it("names the site that loads, not a user part made to look like one", () => {
    expect(linkHost("https://bank.example@evil.example/login")).toBe(
      "evil.example",
    );
    expect(linkHost("https://a@b@evil.example")).toBe("evil.example");
  });

  it("ends the host at a backslash, as a browser does", () => {
    expect(linkHost("https://evil.example\\@bank.example")).toBe(
      "evil.example",
    );
  });

  it("drops a bidi override that would draw the host backwards", () => {
    expect(linkHost("https://\u202Eelpmaxe.live")).toBe("elpmaxe.live");
  });

  it("keeps a bracketed IPv6 host whole", () => {
    expect(linkHost("http://[::1]:8080/")).toBe("[::1]");
  });
});
