// The header bounds bitchat-ios holds a received GIF or PNG to: 4096 px on an
// edge and 120 frames. Anything malformed answers no.

import { withinImageLimits } from "../image-limits";

const be32 = (n: number): number[] => [
  (n >>> 24) & 0xff,
  (n >>> 16) & 0xff,
  (n >>> 8) & 0xff,
  n & 0xff,
];
const le16 = (n: number): number[] => [n & 0xff, (n >>> 8) & 0xff];
const ascii = (s: string): number[] => [...s].map((c) => c.charCodeAt(0));

function chunk(type: string, data: number[]): number[] {
  return [...be32(data.length), ...ascii(type), ...data, 0, 0, 0, 0];
}

// An animated PNG declares `frames` in an acTL chunk before its first IDAT.
function png(width: number, height: number, frames?: number): Uint8Array {
  return Uint8Array.from([
    0x89,
    0x50,
    0x4e,
    0x47,
    0x0d,
    0x0a,
    0x1a,
    0x0a,
    ...chunk("IHDR", [...be32(width), ...be32(height), 8, 6, 0, 0, 0]),
    ...chunk("sRGB", [0]),
    ...(frames === undefined
      ? []
      : chunk("acTL", [...be32(frames), ...be32(0)])),
    ...chunk("IDAT", [0x78, 0x9c]),
    ...chunk("IEND", []),
  ]);
}

// Each frame carries a graphic control extension and a local color table, and
// its image data holds the bytes that introduce a frame and an extension, so a
// miscount of either shows.
function gif(width: number, height: number, frames: number): Uint8Array {
  const frame = [
    ...[0x21, 0xf9, 0x04, 0x00, 0x0a, 0x00, 0x00, 0x00],
    ...[0x2c, 0, 0, 0, 0, ...le16(1), ...le16(1), 0x80],
    ...[0, 0, 0, 0, 0, 0],
    ...[0x02, 0x04, 0x2c, 0x21, 0x3b, 0x2c, 0x00],
  ];
  return Uint8Array.from([
    ...ascii("GIF89a"),
    ...le16(width),
    ...le16(height),
    0x81,
    0,
    0,
    ...new Array<number>(12).fill(0),
    ...ascii("!"),
    0xff,
    0x02,
    0x2c,
    0x2c,
    0x00,
    ...Array.from({ length: frames }, () => frame).flat(),
    0x3b,
  ]);
}

describe("withinImageLimits", () => {
  it("passes a phone screenshot as a PNG", () => {
    expect(withinImageLimits("image/png", png(1170, 2532))).toBe(true);
  });

  it("holds a PNG to 4096 px on either edge", () => {
    expect(withinImageLimits("image/png", png(4096, 4096))).toBe(true);
    expect(withinImageLimits("image/png", png(4097, 10))).toBe(false);
    expect(withinImageLimits("image/png", png(10, 4097))).toBe(false);
    expect(withinImageLimits("image/png", png(0, 10))).toBe(false);
  });

  it("holds an animated PNG to 120 frames", () => {
    expect(withinImageLimits("image/png", png(64, 64, 120))).toBe(true);
    expect(withinImageLimits("image/png", png(64, 64, 121))).toBe(false);
  });

  it("holds a GIF to 4096 px on either edge", () => {
    expect(withinImageLimits("image/gif", gif(4096, 4096, 1))).toBe(true);
    expect(withinImageLimits("image/gif", gif(4097, 10, 1))).toBe(false);
    expect(withinImageLimits("image/gif", gif(10, 4097, 1))).toBe(false);
  });

  it("counts a GIF's frames past color tables, extensions and image data", () => {
    expect(withinImageLimits("image/gif", gif(64, 64, 120))).toBe(true);
    expect(withinImageLimits("image/gif", gif(64, 64, 121))).toBe(false);
  });

  it("counts the frames a GIF cut short still holds", () => {
    const whole = gif(64, 64, 121);
    expect(withinImageLimits("image/gif", whole.subarray(0, -1))).toBe(false);
    expect(withinImageLimits("image/gif", whole.subarray(0, 60))).toBe(true);
  });

  it("refuses a header it cannot read", () => {
    expect(withinImageLimits("image/png", png(64, 64).subarray(0, 20))).toBe(
      false,
    );
    const noIhdr = png(64, 64);
    noIhdr[12] = 0x58;
    expect(withinImageLimits("image/png", noIhdr)).toBe(false);
    expect(withinImageLimits("image/gif", gif(64, 64, 0))).toBe(false);
    const unknownBlock = gif(64, 64, 1);
    unknownBlock[unknownBlock.length - 1] = 0x99;
    expect(withinImageLimits("image/gif", unknownBlock)).toBe(false);
  });

  it("answers no for any other type", () => {
    expect(withinImageLimits("image/jpeg", png(64, 64))).toBe(false);
  });
});
