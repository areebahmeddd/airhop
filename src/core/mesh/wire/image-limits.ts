// Whether a GIF or PNG is within the bounds bitchat-ios holds a received
// image to, judged from its header without decoding
// a pixel. It refuses one past them, so a file that would be is re-encoded
// before it is sent. Only these two formats are checked: they are the ones
// sent as they are, and a re-encoded JPEG is never past them.

// Both edges at most 4096 px, which also keeps the total within bitchat-ios's
// 16,777,216 px (4096 x 4096).
const MAX_EDGE_PX = 4096;
const MAX_FRAMES = 120;

interface ImageShape {
  width: number;
  height: number;
  frames: number;
}

// A malformed or truncated header answers no, so the file is re-encoded rather
// than sent for a bitchat-ios receiver to refuse.
export function withinImageLimits(mime: string, bytes: Uint8Array): boolean {
  const shape =
    mime === "image/png"
      ? pngShape(bytes)
      : mime === "image/gif"
        ? gifShape(bytes)
        : null;
  return (
    shape !== null &&
    shape.width > 0 &&
    shape.height > 0 &&
    shape.width <= MAX_EDGE_PX &&
    shape.height <= MAX_EDGE_PX &&
    shape.frames >= 1 &&
    shape.frames <= MAX_FRAMES
  );
}

// IHDR comes first by spec: after the 8-byte signature, its length at 8, its
// type at 12, then width and height big-endian at 16 and 20. An animated PNG
// declares its frame count in an acTL chunk, which must come before the first
// IDAT, so the walk stops there.
function pngShape(bytes: Uint8Array): ImageShape | null {
  if (bytes.length < 24 || chunkType(bytes, 12) !== "IHDR") return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const shape = {
    width: view.getUint32(16),
    height: view.getUint32(20),
    frames: 1,
  };
  // Each chunk: a 4-byte length, a 4-byte type, the data and a 4-byte CRC.
  for (let at = 8; at + 8 <= bytes.length;) {
    const type = chunkType(bytes, at + 4);
    if (type === "IDAT") break;
    if (type === "acTL" && at + 12 <= bytes.length) {
      shape.frames = view.getUint32(at + 8);
      break;
    }
    at += 12 + view.getUint32(at);
  }
  return shape;
}

function chunkType(bytes: Uint8Array, at: number): string {
  return String.fromCharCode(...bytes.subarray(at, at + 4));
}

// The logical screen size is little-endian at 6 and 8. Frames are counted as
// image descriptors in one pass over the blocks, skipping every data sub-block.
// A file cut short counts the frames it holds.
function gifShape(bytes: Uint8Array): ImageShape | null {
  if (bytes.length < 13) return null;
  const at = (i: number): number => bytes[i] ?? 0;
  const shape = {
    width: at(6) | (at(7) << 8),
    height: at(8) | (at(9) << 8),
    frames: 0,
  };
  // A color table holds 2^(n+1) RGB entries, n the low 3 bits of its flags.
  const colorTable = (flags: number): number =>
    flags & 0x80 ? 3 << ((flags & 0x07) + 1) : 0;
  let i = 13 + colorTable(at(10));
  while (i < bytes.length) {
    const introducer = at(i);
    if (introducer === 0x3b) break; // trailer
    if (introducer === 0x2c) {
      // Image descriptor: 9 bytes after the introducer, flags last, then a
      // local color table and the LZW minimum code size.
      shape.frames += 1;
      i += 10 + colorTable(at(i + 9)) + 1;
    } else if (introducer === 0x21) {
      i += 2; // extension introducer and label
    } else {
      return null;
    }
    while (i < bytes.length && at(i) !== 0) i += at(i) + 1;
    i += 1; // the empty sub-block that ends the run
  }
  return shape;
}
