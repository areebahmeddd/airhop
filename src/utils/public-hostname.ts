// Whether a host names a server on the public internet: the bar for any host a
// peer or a directory hands this app to connect to (a relay, a Blossom server).
//
// A DNS name only, in lowercase ASCII (an international name arrives as
// punycode): at least two labels of 1 to 63 characters of [a-z0-9-] with no
// leading or trailing dash, and no special-use name (RFC 6761, RFC 8375). An IP
// literal is refused in every spelling. A WHATWG parser reads a host whose last
// label "ends in a number" (decimal, 0x hex or leading-zero octal) as IPv4, so
// 0x7f.1 is 127.0.0.1; no real TLD is numeric, so refusing those refuses
// nothing legitimate. bitchat-ios accepts a public IP literal; refusing all of
// them is stricter, and leaves no private range to classify.

const SPECIAL_USE = ["localhost", "local", "internal", "home.arpa"];

const LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;

const NUMERIC_LABEL = /^(?:0x[0-9a-f]*|[0-9]+)$/;

export function isPublicHostname(host: string): boolean {
  if (host.length === 0 || host.length > 253) return false;
  if (SPECIAL_USE.some((name) => host === name || host.endsWith(`.${name}`))) {
    return false;
  }
  const labels = host.split(".");
  if (labels.length < 2) return false;
  if (NUMERIC_LABEL.test(labels[labels.length - 1])) return false;
  return labels.every((label) => LABEL.test(label));
}
