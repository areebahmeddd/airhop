// PKCS#7-style privacy padding, byte-identical to bitchat-ios's MessagePadding.
//
// Every pad byte equals the pad length, so the length lives in the last byte
// and every decoder strips it the same way whichever block rule the sender
// used. Two block rules coexist and must not be swapped:
//
//   - optimalBlockSize, the wire rule, as bitchat-ios pads: the frame grows to
//     the next multiple of 256 up to 2048, so every frame up to 2048 bytes
//     needs 0 to 255 pad bytes and none goes out at its true length.
//   - signingBlockSize, the signing rule both bitchat clients sign under:
//     256, 512, 1024 or 2048 with 16 bytes of headroom. The Ed25519 signature
//     covers the unsigned encoding padded this way, so a single byte of
//     difference means no bitchat node verifies an Airhop packet, or the
//     reverse.

// Every multiple of 256 up to 2048: the gap between two blocks never exceeds
// the 255 bytes a single-byte pad length can express.
const WIRE_BLOCK_SIZES = [256, 512, 768, 1024, 1280, 1536, 1792, 2048];

const SIGNING_BLOCK_SIZES = [256, 512, 1024, 2048];

// The AEAD tag headroom the signing rule budgets for.
const SIGNING_HEADROOM = 16;

// Smallest wire block a frame of `dataSize` fits into. Returns `dataSize`
// unchanged past the biggest block (it will be fragmented anyway), which makes
// pad() a no-op.
export function optimalBlockSize(dataSize: number): number {
  for (const block of WIRE_BLOCK_SIZES) {
    if (dataSize <= block) return block;
  }
  return dataSize;
}

// Block size for the signing preimage. Where the jump to the next block is
// over 255 bytes (unsigned encodings of 241 to 256, 497 to 768 and 1009 to
// 1792 bytes) pad() refuses, and the preimage is the bare encoding.
export function signingBlockSize(dataSize: number): number {
  const totalSize = dataSize + SIGNING_HEADROOM;
  for (const block of SIGNING_BLOCK_SIZES) {
    if (totalSize <= block) return block;
  }
  return dataSize;
}

// Append PKCS#7 padding to reach targetSize. No-op when data already meets or
// exceeds the target, or when more than 255 pad bytes would be needed (the pad
// length must fit in the single trailing marker byte).
export function pad(data: Uint8Array, targetSize: number): Uint8Array {
  if (data.length >= targetSize) return data;
  const paddingNeeded = targetSize - data.length;
  if (paddingNeeded <= 0 || paddingNeeded > 255) return data;
  const out = new Uint8Array(data.length + paddingNeeded);
  out.set(data, 0);
  out.fill(paddingNeeded, data.length);
  return out;
}

// Strip PKCS#7 padding. Returns the input unchanged when the trailing bytes are
// not valid padding (so it is safe to call on an unpadded frame).
export function unpad(data: Uint8Array): Uint8Array {
  if (data.length === 0) return data;
  const paddingLength = data[data.length - 1];
  if (paddingLength <= 0 || paddingLength > data.length) return data;
  const start = data.length - paddingLength;
  for (let i = start; i < data.length; i++) {
    if (data[i] !== paddingLength) return data;
  }
  return data.slice(0, start);
}
