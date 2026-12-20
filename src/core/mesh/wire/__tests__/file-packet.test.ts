// The file-transfer TLV: round trips, the MIME allow-list, the size caps and
// the file names put on the wire. That the bytes
// decode in bitchat is pinned in file-packet-bitchat-compat.test.ts.
import {
  decodeFilePacket,
  encodeFilePacket,
  ensureFileExtension,
  isAllowedMime,
  isVideoNoteName,
  liveVideoFileName,
  liveVideoStreamOf,
  MAX_FILE_BYTES,
  MAX_IMAGE_BYTES,
  MAX_VOICE_BYTES,
  maxBytesForType,
  mimeMatchesMagic,
  receivedFileName,
  resolveMimeType,
  typeFromMime,
  videoNoteName,
  wireFileName,
} from "../file-packet";

const PNG = new Uint8Array([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3,
]);

describe("file-packet", () => {
  describe("TLV encode/decode", () => {
    it("round-trips a file's name, type, channel and content", () => {
      const p = {
        fileName: "photo.png",
        mimeType: "image/png",
        content: PNG,
        channel: "#region",
        durationMs: 0,
      };
      const dec = decodeFilePacket(encodeFilePacket(p)!)!;
      expect(dec.fileName).toBe("photo.png");
      expect(dec.mimeType).toBe("image/png");
      expect(dec.channel).toBe("#region");
      expect(Array.from(dec.content)).toEqual(Array.from(PNG));
    });

    it("round-trips a voice note with a duration", () => {
      const content = new Uint8Array(200).fill(7);
      const dec = decodeFilePacket(
        encodeFilePacket({
          mimeType: "audio/m4a",
          content,
          durationMs: 3400,
        })!,
      )!;
      expect(dec.durationMs).toBe(3400);
      expect(dec.mimeType).toBe("audio/m4a");
    });

    // The TLV is an unsigned u32, so its top bit is a large value, not a sign.
    it("drops a duration longer than any capped file could play", () => {
      const decode = (durationMs: number) =>
        decodeFilePacket(
          encodeFilePacket({
            mimeType: "audio/m4a",
            content: new Uint8Array(8),
            durationMs,
          })!,
        )!.durationMs;
      expect(decode(0x8000_0000)).toBeUndefined();
      expect(decode(2 * 60 * 60 * 1000)).toBeUndefined();
      expect(decode(20 * 60 * 1000)).toBe(20 * 60 * 1000);
    });

    it("round-trips an attachment caption (Airhop extension)", () => {
      const content = new Uint8Array(64).fill(9);
      const dec = decodeFilePacket(
        encodeFilePacket({
          fileName: "photo.jpg",
          mimeType: "image/jpeg",
          content,
          caption: "sunset at the pier 🌅",
        })!,
      )!;
      expect(dec.caption).toBe("sunset at the pier 🌅");
      // The file itself still decodes correctly alongside the caption.
      expect(dec.fileName).toBe("photo.jpg");
      expect(dec.content).toEqual(content);
    });

    it("omits the caption tag when there is no caption", () => {
      const enc = encodeFilePacket({
        mimeType: "image/jpeg",
        content: new Uint8Array(16).fill(1),
      })!;
      // 0x07 is the caption tag; it must not appear when unused, so a plain
      // file frame stays byte-for-byte what bitchat would produce.
      expect([...enc]).not.toContain(0x07);
      expect(decodeFilePacket(enc)!.caption).toBeUndefined();
    });

    // bitchat rejects an empty file and enforces the same 1 MiB
    // ceiling, so Airhop refuses to encode either rather than send a frame that
    // decodes nowhere.
    it("rejects empty content", () => {
      expect(encodeFilePacket({ content: new Uint8Array(0) })).toBeNull();
    });

    it("rejects content over 1 MiB", () => {
      expect(
        encodeFilePacket({ content: new Uint8Array(MAX_FILE_BYTES + 1) }),
      ).toBeNull();
    });

    it("skips unknown TLV tags (forward compatible)", () => {
      // An unknown 0x09 tag (u16 len) ahead of a valid packet.
      const enc = encodeFilePacket({ mimeType: "image/png", content: PNG })!;
      const withUnknown = new Uint8Array([
        0x09,
        0,
        2,
        0xaa,
        0xbb, // unknown tag, u16 len 2
        ...enc,
      ]);
      const dec = decodeFilePacket(withUnknown)!;
      expect(Array.from(dec.content)).toEqual(Array.from(PNG));
    });

    it("returns null on truncated content", () => {
      expect(
        decodeFilePacket(new Uint8Array([0x04, 0, 0, 0, 100, 1, 2])),
      ).toBeNull();
    });
  });

  describe("MIME allow-list and validation", () => {
    it("allows bitchat's set plus video (Airhop)", () => {
      expect(isAllowedMime("image/png")).toBe(true);
      expect(isAllowedMime("audio/m4a")).toBe(true);
      expect(isAllowedMime("application/pdf")).toBe(true);
      expect(isAllowedMime("video/mp4")).toBe(true); // Airhop extension
      expect(isAllowedMime("application/x-msdownload")).toBe(false);
    });

    it("validates magic bytes for known types", () => {
      expect(mimeMatchesMagic("image/png", PNG)).toBe(true);
      expect(
        mimeMatchesMagic("image/png", new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8])),
      ).toBe(false);
      expect(
        mimeMatchesMagic("image/jpeg", new Uint8Array([0xff, 0xd8, 0xff])),
      ).toBe(true);
    });

    it("is lenient for octet-stream", () => {
      expect(
        mimeMatchesMagic("application/octet-stream", new Uint8Array([1])),
      ).toBe(true);
    });

    // A video goes to the OS player, so its label is checked like an image's.
    it("accepts only MP4 and QuickTime video, and only with a box header", () => {
      const box = (type: string): Uint8Array =>
        new Uint8Array([0, 0, 0, 0x20, ...new TextEncoder().encode(type), 0]);
      expect(isAllowedMime("video/webm")).toBe(false);
      expect(isAllowedMime("video/x-anything")).toBe(false);
      expect(isAllowedMime("video/quicktime")).toBe(true);
      expect(mimeMatchesMagic("video/mp4", box("ftyp"))).toBe(true);
      expect(mimeMatchesMagic("video/quicktime", box("moov"))).toBe(true);
      expect(mimeMatchesMagic("video/mp4", box("xxxx"))).toBe(false);
      expect(mimeMatchesMagic("video/mp4", new Uint8Array([1, 2, 3]))).toBe(
        false,
      );
    });

    it("names a received file by its validated type, not the sender's word", () => {
      expect(receivedFileName("photo.exe", "image/jpeg")).toBe("photo.jpg");
      expect(receivedFileName("clip", "video/quicktime")).toBe("clip.mov");
      // Octet-stream keeps the sender's, or a .docx would open in nothing.
      expect(receivedFileName("notes.docx", "application/octet-stream")).toBe(
        "notes.docx",
      );
      expect(receivedFileName("notes", "application/octet-stream")).toBe(
        "notes.bin",
      );
    });

    it("derives the attachment type from MIME", () => {
      expect(typeFromMime("image/png")).toBe("image");
      expect(typeFromMime("audio/m4a")).toBe("voice");
      expect(typeFromMime("video/mp4")).toBe("video");
      expect(typeFromMime("application/pdf")).toBe("document");
    });
  });
});

describe("resolveMimeType", () => {
  it("keeps a type the far side will accept", () => {
    expect(resolveMimeType("image/jpeg", "photo.jpg")).toBe("image/jpeg");
  });

  it("never returns an empty type", () => {
    // A picker that returns no type must not put "" on the wire: it is not on
    // the allow-list, so the file would be dropped on arrival while reporting a
    // completed send here.
    expect(resolveMimeType(undefined, "photo.jpg")).toBe("image/jpeg");
    expect(resolveMimeType("", "clip.m4a")).toBe("audio/mp4");
    expect(resolveMimeType("   ", "notes.pdf")).toBe("application/pdf");
  });

  it("falls back to octet-stream, which bitchat accepts", () => {
    expect(resolveMimeType(undefined, "notes.xyz")).toBe(
      "application/octet-stream",
    );
    expect(resolveMimeType(undefined, undefined)).toBe(
      "application/octet-stream",
    );
    // A real type that is not on the allow-list is still better sent as bytes
    // than dropped.
    expect(resolveMimeType("text/plain", "readme.txt")).toBe(
      "application/octet-stream",
    );
  });

  it("resolves to something the allow-list admits, whatever the input", () => {
    for (const [mime, name] of [
      ["", ""],
      ["text/csv", "rows.csv"],
      [undefined, "a.jpeg"],
      ["AUDIO/MP4", "voice.m4a"],
    ] as [string | undefined, string | undefined][]) {
      expect(isAllowedMime(resolveMimeType(mime, name))).toBe(true);
    }
  });

  it("accepts the m4a spelling Android recorders use", () => {
    // We send audio/mp4; some recorders say x-m4a.
    expect(isAllowedMime("audio/x-m4a")).toBe(true);
    expect(typeFromMime("audio/x-m4a")).toBe("voice");
  });
});

describe("maxBytesForType", () => {
  it("caps photos and voice notes tighter than files", () => {
    expect(maxBytesForType("image")).toBe(MAX_IMAGE_BYTES);
    expect(maxBytesForType("voice")).toBe(MAX_VOICE_BYTES);
    expect(maxBytesForType("document")).toBe(MAX_FILE_BYTES);
    expect(maxBytesForType("video")).toBe(MAX_FILE_BYTES);
  });
});

describe("large payloads", () => {
  it("encodes a photo-sized file without blowing the call stack", () => {
    // Spreading the content into Array.push passes every byte as a function
    // argument, and anything past a few tens of KB throws a RangeError from
    // inside the encoder, so an attachment big enough to matter would never
    // make it onto the wire at all.
    const big = new Uint8Array(400 * 1024);
    big.set(PNG, 0);
    for (let i = PNG.length; i < big.length; i++) big[i] = i & 0xff;

    const encoded = encodeFilePacket({
      fileName: "photo.png",
      mimeType: "image/png",
      content: big,
    });
    expect(encoded).not.toBeNull();

    const decoded = decodeFilePacket(encoded as Uint8Array);
    expect(decoded?.content.length).toBe(big.length);
    expect(decoded?.content[big.length - 1]).toBe(big[big.length - 1]);
    expect(decoded?.fileName).toBe("photo.png");
  });
});

// The name decides whether a file can be used at all: the receiver writes it to
// disk, and the photo library and the audio player read the type off the
// extension rather than the MIME beside it. iOS rejects a save outright when
// there is none (expo-media-library EmptyFileExtensionException).
describe("wireFileName", () => {
  it("generates the stable-ID shape when nothing was named", () => {
    expect(wireFileName("image", undefined, "image/jpeg")).toMatch(
      /^img_[0-9a-f-]{36}\.jpg$/,
    );
    expect(wireFileName("voice", undefined, "audio/mp4")).toMatch(
      /^voice_[0-9a-f-]{36}\.m4a$/,
    );
  });

  it("never returns a name without an extension", () => {
    const cases: [Parameters<typeof wireFileName>[0], string][] = [
      ["image", "image/jpeg"],
      ["voice", "audio/mp4"],
      ["video", "video/mp4"],
      ["document", "application/pdf"],
      ["document", "application/octet-stream"],
    ];
    for (const [kind, mime] of cases) {
      for (const provided of [undefined, "", "   ", "Photo", "Voice note"]) {
        expect(wireFileName(kind, provided, mime)).toMatch(/\.[a-z0-9]+$/);
      }
    }
  });

  it("keeps a name the user already knows the file by", () => {
    expect(wireFileName("document", "quarterly.pdf", "application/pdf")).toBe(
      "quarterly.pdf",
    );
  });

  // The bytes decide the extension. A live-voice burst finalizes as ADTS AAC,
  // so calling it .m4a to win the stable ID would promise a container that is
  // not there.
  it("does not rename a burst's AAC into an m4a", () => {
    expect(wireFileName("voice", undefined, "audio/aac")).toMatch(
      /^voice_[0-9a-f-]{36}\.aac$/,
    );
  });
});

describe("ensureFileExtension", () => {
  it("adds one derived from the mime when there is none", () => {
    expect(ensureFileExtension("Photo", "image/jpeg")).toBe("Photo.jpg");
    expect(ensureFileExtension("clip", "audio/mp4")).toBe("clip.m4a");
  });

  it("leaves an existing extension alone", () => {
    expect(ensureFileExtension("a.jpg", "image/jpeg")).toBe("a.jpg");
    expect(ensureFileExtension("archive.tar.gz", "application/pdf")).toBe(
      "archive.tar.gz",
    );
  });

  it("treats a leading dot as a hidden file, not an extension", () => {
    expect(ensureFileExtension(".secret", "application/pdf")).toBe(
      ".secret.pdf",
    );
  });

  it("falls back to .bin rather than leaving a file unopenable", () => {
    expect(ensureFileExtension("blob", "application/octet-stream")).toBe(
      "blob.bin",
    );
  });
});

// A video note is an ordinary video file marked by its name alone.
describe("video note names", () => {
  it("a fresh name reads as a note and survives the wire name", () => {
    const name = videoNoteName();
    expect(isVideoNoteName(name)).toBe(true);
    expect(wireFileName("video", name, "video/mp4")).toBe(name);
  });

  it("a repeat arrival's suffix still reads as a note", () => {
    const stem = videoNoteName().replace(/\.mp4$/, "");
    expect(isVideoNoteName(`${stem} (1).mp4`)).toBe(true);
  });

  // bitchat's finished live stream is `video_<16 hex>.mp4`; a clip is clip_*.
  it("other videos are not notes", () => {
    for (const name of [
      undefined,
      "video_0102030405060708.mp4",
      "clip_123.mp4",
      "note.mp4",
      "note_abc.mp4",
    ]) {
      expect(isVideoNoteName(name)).toBe(false);
    }
  });
});

describe("live video file names", () => {
  it("a stream's file names it, and only it", () => {
    const name = liveVideoFileName("0102030405060708");
    expect(name).toBe("video_0102030405060708.mp4");
    expect(liveVideoStreamOf(name)).toBe("0102030405060708");
    expect(liveVideoStreamOf("video_0102030405060708 (1).mp4")).toBe(
      "0102030405060708",
    );
    expect(liveVideoStreamOf("VIDEO_0102030405060A0B.MP4")).toBe(
      "0102030405060a0b",
    );
    expect(isVideoNoteName(name)).toBe(false);
    for (const other of [
      undefined,
      "video_01020304.mp4",
      "video_0102030405060708.mov",
      "clip_0102030405060708.mp4",
      videoNoteName(),
    ]) {
      expect(liveVideoStreamOf(other)).toBeNull();
    }
  });
});
