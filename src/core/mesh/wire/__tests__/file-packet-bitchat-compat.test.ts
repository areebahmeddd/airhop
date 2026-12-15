// An attachment Airhop sends must decode in bitchat.
//
// This is the closest thing to a cross-client field test that CI can run.
// `decodeLikeBitchat` below is a faithful port of bitchat's file packet
// decoder, kept literal so it can be diffed against the original. Airhop's real
// encoder is run through it.
//
// The failure this guards is silent on both ends. bitchat logs a decode failure
// to its own console and shows nothing; Airhop pages out every fragment, marks
// the bubble sent, and is never told. So the encoding contract is pinned here
// rather than discovered in the field.

import {
  encodeFilePacket,
  MAX_FILE_BYTES,
  wireFileName,
  wireMediaName,
} from "../file-packet";

interface Decoded {
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  content: Uint8Array;
}

// ---- Port of bitchat's decoder ----

const TLV_FILENAME = 0x01;
const TLV_FILESIZE = 0x02;
const TLV_MIMETYPE = 0x03;
const TLV_CONTENT = 0x04;
const KNOWN = new Set([TLV_FILENAME, TLV_FILESIZE, TLV_MIMETYPE, TLV_CONTENT]);

function be(data: Uint8Array, at: number, bytes: number): number | null {
  if (data.length - at < bytes) return null;
  let v = 0;
  for (let i = 0; i < bytes; i++) v = v * 256 + data[at + i];
  return v;
}

// bitchat: unknown tags hit `case nil: continue`, having already read a
// 2-byte length. Content prefers a 4-byte length and falls back to 2 bytes.
function decodeLikeBitchat(data: Uint8Array): Decoded | null {
  let cursor = 0;
  let fileName: string | undefined;
  let fileSize: number | undefined;
  let mimeType: string | undefined;
  const chunks: Uint8Array[] = [];

  while (cursor < data.length) {
    const type = data[cursor];
    cursor += 1;

    let length: number | null;
    if (type === TLV_CONTENT) {
      const snapshot = cursor;
      const canonical = be(data, cursor, 4);
      if (canonical !== null && canonical <= data.length - (cursor + 4)) {
        length = canonical;
        cursor += 4;
      } else {
        cursor = snapshot;
        length = be(data, cursor, 2);
        if (length !== null) cursor += 2;
      }
    } else {
      length = be(data, cursor, 2);
      if (length !== null) cursor += 2;
    }
    if (length === null || length < 0) return null;
    if (data.length - cursor < length) return null;

    const value = data.subarray(cursor, cursor + length);
    cursor += length;

    if (type === TLV_FILENAME) {
      fileName = new TextDecoder().decode(value);
    } else if (type === TLV_FILESIZE) {
      if (length === 4 || length === 8) {
        let size = 0;
        for (const b of value) size = size * 256 + b;
        if (size > MAX_FILE_BYTES) return null;
        fileSize = size;
      }
    } else if (type === TLV_MIMETYPE) {
      mimeType = new TextDecoder().decode(value);
    } else if (type === TLV_CONTENT) {
      chunks.push(value);
    } else if (KNOWN.has(type)) {
      return null; // unreachable, kept so the branch set matches the Swift
    }
    // Unknown tag: skipped, exactly as `case nil: continue` does.
  }

  const total = chunks.reduce((n, c) => n + c.length, 0);
  if (total === 0 || total > MAX_FILE_BYTES) return null;
  const content = new Uint8Array(total);
  let at = 0;
  for (const c of chunks) {
    content.set(c, at);
    at += c.length;
  }
  return { fileName, fileSize: fileSize ?? total, mimeType, content };
}

// ---- The contract ----

function bytes(n: number, fill = 0xab): Uint8Array {
  return new Uint8Array(n).fill(fill);
}

describe("an Airhop attachment decodes in bitchat", () => {
  it("carries a photo with its name, mime and bytes intact", () => {
    const content = bytes(4096);
    const wire = encodeFilePacket({
      fileName: wireMediaName("image", "jpg"),
      mimeType: "image/jpeg",
      content,
    });
    const out = decodeLikeBitchat(wire!);

    expect(out).not.toBeNull();
    expect(out?.content).toEqual(content);
    expect(out?.mimeType).toBe("image/jpeg");
    expect(out?.fileName).toMatch(/^img_[0-9a-f-]{36}\.jpg$/);
    expect(out?.fileSize).toBe(content.length);
  });

  it("survives every Airhop-only tag it does not understand", () => {
    // channel (0x05), duration (0x06) and caption (0x07) are ours. bitchat skips
    // each by reading a 2-byte length, so an encoder that used any other width
    // would desync the cursor and lose the whole file, not just the tag.
    const content = bytes(2048);
    const wire = encodeFilePacket({
      fileName: wireMediaName("voice", "m4a"),
      mimeType: "audio/mp4",
      content,
      channel: "#bluetooth",
      durationMs: 4200,
      caption: "the words that come with it",
    });
    const out = decodeLikeBitchat(wire!);

    expect(out?.content).toEqual(content);
    expect(out?.fileName).toMatch(/^voice_[0-9a-f-]{36}\.m4a$/);
  });

  it("names a file the sender left unnamed", () => {
    // Nothing named: the send path's wireFileName still produces one.
    const wire = encodeFilePacket({
      fileName: wireFileName("document", undefined, "application/pdf"),
      mimeType: "application/pdf",
      content: bytes(64),
    });
    expect(decodeLikeBitchat(wire!)?.fileName).toMatch(
      /^file_[0-9a-f-]{36}\.pdf$/,
    );
  });

  it("handles a document at the largest size Airhop will send", () => {
    const content = bytes(MAX_FILE_BYTES);
    const wire = encodeFilePacket({
      fileName: "big.bin",
      mimeType: "application/octet-stream",
      content,
    });
    const out = decodeLikeBitchat(wire!);
    expect(out?.content.length).toBe(MAX_FILE_BYTES);
    expect(out?.fileSize).toBe(MAX_FILE_BYTES);
  });

  it("handles a one-byte file without a length-width edge case", () => {
    const wire = encodeFilePacket({
      fileName: "x.txt",
      mimeType: "text/plain",
      content: bytes(1),
    });
    expect(decodeLikeBitchat(wire!)?.content.length).toBe(1);
  });

  // Lengths are UTF-8 byte counts, not characters: a character count would
  // truncate the name and desync the cursor past the caption bitchat skips.
  it("carries a unicode filename, and skips a unicode caption cleanly", () => {
    const content = bytes(32);
    const wire = encodeFilePacket({
      fileName: "café 東京.jpg",
      mimeType: "image/jpeg",
      content,
      caption: "café ☕ 東京",
    });
    const out = decodeLikeBitchat(wire!);
    expect(out?.fileName).toBe("café 東京.jpg");
    expect(out?.content).toEqual(content);
  });
});

// ---- Port of bitchat's finalized-voice-note matcher ----
//
// A live burst reaches its listeners twice: as the audio they hear while it is
// being spoken, and afterwards as an ordinary voice note carrying the same
// seconds of speech for anyone who was out of range. bitchat shows one row for
// both, and the ONLY thing that tells it they are the same thing is the note's
// file name: it pulls the burst ID out of the name and looks for a burst it
// already assembled under that ID.
//
// Miss, and nothing errors anywhere. The listener simply sees the burst they
// heard and then a second bubble repeating it, and the sender has no way to
// know.
//
// A port of how bitchat reads a burst ID out of a voice file name, kept literal
// so it can be diffed against the original.
function burstIDLikeBitchat(fileName: string): string | null {
  if (!fileName.startsWith("voice_")) return null;
  const afterPrefix = fileName.slice("voice_".length);
  const hex = afterPrefix.slice(0, 16);
  if (hex.length !== 16 || !/^[0-9a-fA-F]{16}$/.test(hex)) return null;
  return hex;
}

describe("a live burst and its recording are one message", () => {
  // What message-thread.sendLiveBurstAsNote builds, from what
  // mesh-service.stopVoiceBurst hands back.
  const noteName = (burstIDHex: string) => `voice_${burstIDHex}.aac`;
  const burstIDHex = "a3f10c92b47d5e60";

  it("bitchat recovers the burst ID from the note's name", () => {
    const name = wireFileName("voice", noteName(burstIDHex), "audio/aac");
    expect(name).toBe("voice_a3f10c92b47d5e60.aac");
    expect(burstIDLikeBitchat(name)).toBe(burstIDHex);
  });

  // Names Airhop could plausibly regress to. None errors; each just silently
  // stops matching, which is what makes this worth pinning.
  it("rejects the names that leave the listener with two bubbles", () => {
    for (const name of [
      "voice.aac", // no burst ID at all
      "voice_note.aac", // a word where the ID goes
      wireMediaName("voice", "m4a"), // voice_<uuid>: hyphens are not hex
      `${burstIDHex}.aac`, // ID without the prefix
    ]) {
      expect(burstIDLikeBitchat(name)).toBeNull();
    }
  });
});
