// FileTransferService receiving a file: the attachments it refuses, and what it
// writes to the cache. Sending is file-transfer-service-send.test.ts; retention
// and the cache clears are attachment-cache-retention.test.ts.

import { encodeFilePacket } from "@core/mesh/wire/file-packet";
import {
  computePacketId,
  PacketType,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { privateVideoStableID } from "@core/mesh/wire/private-video-id";
import { bytesToHex } from "@noble/hashes/utils.js";
import { useChatStore } from "@store/chat-store";
import { useTransferStore } from "@store/transfer-store";
import {
  CACHE_FILE_PREFIX,
  enforceIncomingQuota,
  INCOMING_FILE_PREFIX,
  INCOMING_PRIVATE_FILE_PREFIX,
} from "../attachment-cache";
import { FileTransferService } from "../file-transfer-service";
import { sweepMediaIfDue } from "../media-retention";
import { IDENTITY, makeService } from "./file-transfer-test-helpers";

// When the sweep is due is media-retention.test.ts; here only that a received
// file asks.
jest.mock("../media-retention", () => ({ sweepMediaIfDue: jest.fn() }));

// The service only touches expo-file-system on the RECEIVE path: one flat
// in-memory cache directory, named files, and a switch to make writes fail.
// On globalThis because jest.mock factories are hoisted above module bindings.
interface DiskEntry {
  bytes: Uint8Array;
  lastModified: number | null;
}
declare global {
  var __cache: Map<string, DiskEntry>;
  var __writeFails: boolean;
}
globalThis.__cache = new Map();
globalThis.__writeFails = false;

jest.mock("expo-file-system", () => {
  class File {
    readonly name: string;
    constructor(_dir: unknown, name: string) {
      this.name = name;
    }
    get uri(): string {
      return `file:///cache/${this.name}`;
    }
    get exists(): boolean {
      return globalThis.__cache.has(this.name);
    }
    get size(): number {
      return globalThis.__cache.get(this.name)?.bytes.length ?? 0;
    }
    get lastModified(): number | null {
      return globalThis.__cache.get(this.name)?.lastModified ?? null;
    }
    get creationTime(): number | null {
      return null;
    }
    create(): void {
      globalThis.__cache.set(this.name, {
        bytes: new Uint8Array(0),
        lastModified: Date.now(),
      });
    }
    writeSync(bytes: Uint8Array): void {
      if (globalThis.__writeFails) throw new Error("ENOSPC");
      globalThis.__cache.set(this.name, {
        bytes,
        lastModified: Date.now(),
      });
    }
    delete(): void {
      if (!globalThis.__cache.delete(this.name)) throw new Error("ENOENT");
    }
  }
  class Directory {
    get exists(): boolean {
      return true;
    }
    list(): File[] {
      return [...globalThis.__cache.keys()].map((n) => new File(null, n));
    }
  }
  return { File, Directory, Paths: { cache: {} } };
});

beforeEach(() => {
  jest.useFakeTimers();
  useTransferStore.getState().clearAll();
});

afterEach(() => {
  jest.useRealTimers();
});

// The receive path drops a bad attachment in four places, all of them silently.
// From the outside that is identical to the file never being sent, which is the
// hardest kind of bug to get a report about. These pin where the resulting
// system line may and may not appear, because the line is a surface anyone in
// radio range can reach and the "may not" half is the security-relevant one.
describe("an attachment that cannot be read", () => {
  const SENDER = "1122334455667788";
  const SENDER_BYTES = new Uint8Array([
    0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88,
  ]);
  const ME_BYTES = new Uint8Array([
    0xaa, 0xbb, 0xcc, 0xdd, 0x00, 0x11, 0x22, 0x33,
  ]);
  const DM = `dm:${SENDER}`;

  // Garbage in place of a BitchatFilePacket TLV, so decodeFilePacket refuses it.
  const JUNK = new Uint8Array([0xff, 0xff, 0xff, 0xff, 0xff, 0xff]);

  function packet(recipientID: Uint8Array, hasRecipient: boolean): Packet {
    return {
      type: PacketType.FILE_TRANSFER,
      ttl: 7,
      flags: hasRecipient ? 0x01 : 0x00,
      senderID: SENDER_BYTES,
      recipientID,
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload: JUNK,
    };
  }

  function systemLines(): string[] {
    return (useChatStore.getState().messages[DM] ?? [])
      .filter((m) => m.isSystem)
      .map((m) => m.text);
  }

  beforeEach(() => {
    useChatStore.getState().clearAll();
  });

  it("says so in a direct message thread that already exists", async () => {
    const { service } = makeService();
    useChatStore.getState().addChannel(DM);

    service.onFileTransfer(packet(ME_BYTES, true));
    await Promise.resolve();

    expect(systemLines()).toHaveLength(1);
  });

  it("stays silent for a packet merely passing through us", async () => {
    // FILE_TRANSFER floods, so a DM attachment between two other people crosses
    // this device. Their failure is not ours to report, and reporting it would
    // leak that we can see their traffic.
    const { service } = makeService();
    useChatStore.getState().addChannel(DM);

    const someoneElse = new Uint8Array(8).fill(0x99);
    service.onFileTransfer(packet(someoneElse, true));
    await Promise.resolve();

    expect(systemLines()).toEqual([]);
  });

  it("stays silent on a broadcast attachment", async () => {
    // Anyone in range can put a malformed broadcast on the air. A line per bad
    // packet would be a spam channel wearing a helpful face.
    const { service } = makeService();
    useChatStore.getState().addChannel(DM);

    service.onFileTransfer(packet(new Uint8Array(8), false));
    await Promise.resolve();

    expect(systemLines()).toEqual([]);
  });

  it("never conjures a thread that does not exist yet", async () => {
    // Otherwise a stranger creates a conversation in someone's list out of pure
    // garbage: the same "attacker creates UI state" shape the channel-tag check
    // exists to close.
    const { service } = makeService();

    service.onFileTransfer(packet(ME_BYTES, true));
    await Promise.resolve();

    expect(useChatStore.getState().channels).not.toContain(DM);
    expect(useChatStore.getState().messages[DM]).toBeUndefined();
  });

  it("posts one line for a burst, not one per packet", async () => {
    const { service } = makeService();
    useChatStore.getState().addChannel(DM);

    for (let i = 0; i < 10; i++) {
      service.onFileTransfer(packet(ME_BYTES, true));
      await Promise.resolve();
    }

    expect(systemLines()).toHaveLength(1);
  });
});

// What a received file may leave on disk, and where it may land.
describe("receiving a file", () => {
  const SENDER_BYTES = new Uint8Array([
    0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77, 0x88,
  ]);
  const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3, 4, 5, 6]);

  function broadcast(payload: Uint8Array): Packet {
    return {
      type: PacketType.FILE_TRANSFER,
      ttl: 7,
      flags: 0,
      senderID: SENDER_BYTES,
      recipientID: new Uint8Array(8),
      timestamp: Date.now(),
      signature: new Uint8Array(64),
      payload,
    };
  }

  function photo(): Uint8Array {
    const tlv = encodeFilePacket({
      fileName: "photo.jpg",
      mimeType: "image/jpeg",
      content: JPEG,
    });
    if (tlv === null) throw new Error("no TLV");
    return tlv;
  }

  // The receive path is async inside a void call.
  async function settle(): Promise<void> {
    for (let i = 0; i < 5; i++) await Promise.resolve();
  }

  function put(name: string, bytes: number, lastModified: number | null): void {
    globalThis.__cache.set(name, {
      bytes: new Uint8Array(bytes),
      lastModified,
    });
  }

  beforeEach(() => {
    jest.useRealTimers();
    globalThis.__cache.clear();
    globalThis.__writeFails = false;
    useChatStore.getState().clearAll();
  });

  it("stores a received file under the incoming prefix", async () => {
    useChatStore.getState().addChannel("#bluetooth");
    makeService().service.onFileTransfer(broadcast(photo()));
    await settle();
    const names = [...globalThis.__cache.keys()];
    expect(names).toHaveLength(1);
    expect(names[0].startsWith(INCOMING_FILE_PREFIX)).toBe(true);
    expect(names[0].startsWith(INCOMING_PRIVATE_FILE_PREFIX)).toBe(false);
    expect(useChatStore.getState().messages["#bluetooth"]).toHaveLength(1);
  });

  it("stores a file sealed to us under the private prefix", async () => {
    makeService().service.onSealedFile("1122334455667788", photo());
    await settle();
    const names = [...globalThis.__cache.keys()];
    expect(names).toHaveLength(1);
    expect(names[0].startsWith(INCOMING_PRIVATE_FILE_PREFIX)).toBe(true);
  });

  // A phone receiving in the background for weeks never returns to the app,
  // where the retention sweep otherwise runs.
  it("asks for the retention sweep as a received file is stored", async () => {
    (sweepMediaIfDue as jest.Mock).mockClear();
    useChatStore.getState().addChannel("#bluetooth");
    makeService().service.onFileTransfer(broadcast(photo()));
    await settle();
    expect(sweepMediaIfDue).toHaveBeenCalledTimes(1);
  });

  // The shown name is the sender's word; nothing in it may disguise what it is.
  it("stores a received name without its bidi controls, under the validated type", async () => {
    const tlv = encodeFilePacket({
      fileName: "invoice\u202Efdp.exe",
      mimeType: "IMAGE/JPEG",
      content: JPEG,
    });
    if (tlv === null) throw new Error("no TLV");
    useChatStore.getState().addChannel("#bluetooth");
    makeService().service.onFileTransfer(broadcast(tlv));
    await settle();
    const [message] = useChatStore.getState().messages["#bluetooth"] ?? [];
    expect(message?.attachment?.name).toBe("invoicefdp.exe");
    expect(message?.attachment?.mimeType).toBe("image/jpeg");
    // On disk it is what its bytes are, whatever the sender called it.
    expect([...globalThis.__cache.keys()][0]?.endsWith(".jpg")).toBe(true);
  });

  it("drops a public file the spam filter hides, before writing it", async () => {
    useChatStore.getState().addChannel("#bluetooth");
    const { service } = makeService();
    const judged: string[] = [];
    service.hidesAsSpam = (sender, id) => {
      judged.push(`${sender} ${id}`);
      return true;
    };
    const packet = broadcast(photo());
    service.onFileTransfer(packet);
    service.onFileTransfer(packet);
    await settle();
    expect(useChatStore.getState().messages["#bluetooth"] ?? []).toEqual([]);
    expect(globalThis.__cache.size).toBe(0);
    // One ID for every copy, so the filter counts it once.
    expect(new Set(judged)).toEqual(
      new Set([`1122334455667788 file-${bytesToHex(computePacketId(packet))}`]),
    );
  });

  it("never asks the spam filter about a sealed file", async () => {
    const { service } = makeService();
    service.hidesAsSpam = () => true;
    service.onSealedFile("1122334455667788", photo());
    await settle();
    expect(
      useChatStore.getState().messages["dm:1122334455667788"],
    ).toHaveLength(1);
  });

  it("does not put back a public room the person left, nor keep the file", async () => {
    useChatStore.getState().removeChannel("#bluetooth");
    expect(useChatStore.getState().channels).not.toContain("#bluetooth");
    makeService().service.onFileTransfer(broadcast(photo()));
    await settle();
    expect(useChatStore.getState().channels).not.toContain("#bluetooth");
    expect(globalThis.__cache.size).toBe(0);
  });

  // A DM is addressed by recipient ID and never tagged, so a tag naming one is
  // a forgery: it would put the file in that contact's thread, unlabeled.
  it("refuses a public file tagged with a direct message thread", async () => {
    const contact = "dm:99aa99aa99aa99aa";
    useChatStore.getState().addChannel(contact);
    const tlv = encodeFilePacket({
      fileName: "photo.jpg",
      mimeType: "image/jpeg",
      content: JPEG,
      channel: contact,
    });
    if (tlv === null) throw new Error("no TLV");
    const { service } = makeService();
    service.onFileTransfer(broadcast(tlv));
    service.onSealedFile("1122334455667788", tlv);
    await settle();
    expect(useChatStore.getState().messages[contact] ?? []).toEqual([]);
    expect(globalThis.__cache.size).toBe(0);
  });

  // bitchat's private media receipt: the row takes the stable ID both ends
  // derive, and the sender hears it back as a DELIVERED.
  describe("a sealed photo under bitchat's stable-ID name", () => {
    const SENDER = "1122334455667788";
    const NAME = "img_1cc2760d-76aa-40c3-8013-c7faa6c2ef99.jpg";
    const STABLE_ID = privateMediaStableID(SENDER, IDENTITY.peerID, NAME);

    function stablePhoto(fileName = NAME): Uint8Array {
      const tlv = encodeFilePacket({
        fileName,
        mimeType: "image/jpeg",
        content: JPEG,
      });
      if (tlv === null) throw new Error("no TLV");
      return tlv;
    }

    function receiver(): { service: FileTransferService; ack: jest.Mock } {
      const ack = jest.fn();
      const service = new FileTransferService(
        IDENTITY,
        jest.fn().mockResolvedValue(true),
        jest.fn().mockResolvedValue(true),
        (peerID) => peerID,
        undefined,
        undefined,
        undefined,
        undefined,
        ack,
      );
      return { service, ack };
    }

    it("keys the row by the stable ID and acknowledges it", async () => {
      const { service, ack } = receiver();
      service.onSealedFile(SENDER, stablePhoto());
      await settle();
      const rows = useChatStore.getState().messages[`dm:${SENDER}`] ?? [];
      expect(STABLE_ID).not.toBeNull();
      expect(rows.map((m) => m.id)).toEqual([STABLE_ID]);
      expect(ack).toHaveBeenCalledWith(SENDER, STABLE_ID);
    });

    it("answers a repeat again without storing it twice", async () => {
      const { service, ack } = receiver();
      service.onSealedFile(SENDER, stablePhoto());
      await settle();
      service.onSealedFile(SENDER, stablePhoto());
      await settle();
      expect(useChatStore.getState().messages[`dm:${SENDER}`]).toHaveLength(1);
      expect(globalThis.__cache.size).toBe(1);
      expect(ack).toHaveBeenCalledTimes(2);
    });

    it("acknowledges nothing for a name outside bitchat's shapes", async () => {
      const { service, ack } = receiver();
      service.onSealedFile(SENDER, stablePhoto("photo.jpg"));
      await settle();
      expect(useChatStore.getState().messages[`dm:${SENDER}`]).toHaveLength(1);
      expect(ack).not.toHaveBeenCalled();
    });

    it("acknowledges nothing the disk refused", async () => {
      const { service, ack } = receiver();
      globalThis.__writeFails = true;
      service.onSealedFile(SENDER, stablePhoto());
      await settle();
      expect(ack).not.toHaveBeenCalled();
    });
  });

  // bitchat gives video no stable ID, so two Airhop phones derive their own
  // for the UUID names Airhop writes. bitchat's own 8-hex clip names must stay
  // on the legacy path: deduplicating on 32 bits would drop a distinct clip.
  describe("a sealed video under Airhop's stable-ID name", () => {
    const SENDER = "1122334455667788";
    // An ISO BMFF file type box, which is all the MIME check reads.
    const MP4 = new Uint8Array([
      0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0, 0, 0, 0,
    ]);

    function sealedVideo(fileName: string): Uint8Array {
      const tlv = encodeFilePacket({
        fileName,
        mimeType: "video/mp4",
        content: MP4,
      });
      if (tlv === null) throw new Error("no TLV");
      return tlv;
    }

    function receiver(): { service: FileTransferService; ack: jest.Mock } {
      const ack = jest.fn();
      const service = new FileTransferService(
        IDENTITY,
        jest.fn().mockResolvedValue(true),
        jest.fn().mockResolvedValue(true),
        (peerID) => peerID,
        undefined,
        undefined,
        undefined,
        undefined,
        ack,
      );
      return { service, ack };
    }

    it.each([
      "note_9f8e7d6c-5b4a-4938-8271-6f5e4d3c2b1a.mp4",
      "clip_9f8e7d6c-5b4a-4938-8271-6f5e4d3c2b1a.mp4",
    ])(
      "keys %s by its ID, acknowledges it, and stores a repeat once",
      async (name) => {
        const id = privateVideoStableID(SENDER, IDENTITY.peerID, name);
        const { service, ack } = receiver();
        service.onSealedFile(SENDER, sealedVideo(name));
        await settle();
        service.onSealedFile(SENDER, sealedVideo(name));
        await settle();
        const rows = useChatStore.getState().messages[`dm:${SENDER}`] ?? [];
        expect(id).not.toBeNull();
        expect(rows.map((m) => m.id)).toEqual([id]);
        expect(ack).toHaveBeenCalledTimes(2);
        expect(ack).toHaveBeenCalledWith(SENDER, id);
      },
    );

    it("leaves bitchat's 8-hex clip on the legacy path, unacknowledged", async () => {
      const { service, ack } = receiver();
      service.onSealedFile(SENDER, sealedVideo("clip_1a2b3c4d.mp4"));
      await settle();
      const rows = useChatStore.getState().messages[`dm:${SENDER}`] ?? [];
      expect(rows).toHaveLength(1);
      expect(rows[0].id.startsWith("ft-")).toBe(true);
      expect(ack).not.toHaveBeenCalled();
    });
  });

  it("leaves no half-written file when the disk refuses it", async () => {
    useChatStore.getState().addChannel("#bluetooth");
    globalThis.__writeFails = true;
    makeService().service.onFileTransfer(broadcast(photo()));
    await settle();
    expect(globalThis.__cache.size).toBe(0);
  });

  // The eviction order. That it runs before a received file is written is
  // simulation scenario M13 (scenarios/media.test.ts), end to end.
  describe("the 100 MiB quota on received media", () => {
    const MiB = 1024 * 1024;

    it("evicts the oldest received files first, just enough to fit", () => {
      put(`${INCOMING_FILE_PREFIX}1_old.jpg`, 40 * MiB, 1_000);
      put(`${INCOMING_FILE_PREFIX}2_mid.jpg`, 40 * MiB, 2_000);
      put(`${INCOMING_FILE_PREFIX}3_new.jpg`, 19 * MiB, 3_000);
      enforceIncomingQuota(2 * MiB, false);
      const left = [...globalThis.__cache.keys()];
      expect(left).not.toContain(`${INCOMING_FILE_PREFIX}1_old.jpg`);
      expect(left).toContain(`${INCOMING_FILE_PREFIX}2_mid.jpg`);
      expect(left).toContain(`${INCOMING_FILE_PREFIX}3_new.jpg`);
    });

    it("never touches a file this phone sent, however large", () => {
      put(`${CACHE_FILE_PREFIX}sent.mp4`, 200 * MiB, 1);
      put(`${INCOMING_FILE_PREFIX}1_in.jpg`, 1 * MiB, 5);
      enforceIncomingQuota(1 * MiB, false);
      expect(globalThis.__cache.has(`${CACHE_FILE_PREFIX}sent.mp4`)).toBe(true);
      expect(globalThis.__cache.has(`${INCOMING_FILE_PREFIX}1_in.jpg`)).toBe(
        true,
      );
    });

    it("counts a file with no readable age as the oldest", () => {
      put(`${INCOMING_FILE_PREFIX}1_dated.jpg`, 60 * MiB, 1_000);
      put(`${INCOMING_FILE_PREFIX}2_undated.jpg`, 40 * MiB, null);
      enforceIncomingQuota(1 * MiB, false);
      expect(
        globalThis.__cache.has(`${INCOMING_FILE_PREFIX}2_undated.jpg`),
      ).toBe(false);
      expect(globalThis.__cache.has(`${INCOMING_FILE_PREFIX}1_dated.jpg`)).toBe(
        true,
      );
    });

    it("makes room for a public file from public files alone", () => {
      put(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`, 40 * MiB, 1_000);
      put(`${INCOMING_FILE_PREFIX}2_room.jpg`, 40 * MiB, 2_000);
      put(`${INCOMING_FILE_PREFIX}3_room.jpg`, 19 * MiB, 3_000);
      enforceIncomingQuota(2 * MiB, false);
      const left = [...globalThis.__cache.keys()];
      expect(left).toContain(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`);
      expect(left).not.toContain(`${INCOMING_FILE_PREFIX}2_room.jpg`);
      expect(left).toContain(`${INCOMING_FILE_PREFIX}3_room.jpg`);
    });

    // The next public arrival evicts it, so the overrun is one file.
    it("evicts no private file for a public one, even when only they are left", () => {
      put(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`, 60 * MiB, 1_000);
      put(`${INCOMING_PRIVATE_FILE_PREFIX}2_dm.jpg`, 40 * MiB, 2_000);
      enforceIncomingQuota(1 * MiB, false);
      expect(globalThis.__cache.size).toBe(2);
    });

    it("makes room for a private file from public files first, however new", () => {
      put(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`, 40 * MiB, 1_000);
      put(`${INCOMING_PRIVATE_FILE_PREFIX}2_dm.jpg`, 40 * MiB, 2_000);
      put(`${INCOMING_FILE_PREFIX}3_room.jpg`, 19 * MiB, 3_000);
      enforceIncomingQuota(2 * MiB, true);
      const left = [...globalThis.__cache.keys()];
      expect(left).not.toContain(`${INCOMING_FILE_PREFIX}3_room.jpg`);
      expect(left).toContain(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`);
      expect(left).toContain(`${INCOMING_PRIVATE_FILE_PREFIX}2_dm.jpg`);
    });

    it("then the oldest private file, when the public ones are not enough", () => {
      put(`${INCOMING_PRIVATE_FILE_PREFIX}1_dm.jpg`, 40 * MiB, 1_000);
      put(`${INCOMING_PRIVATE_FILE_PREFIX}2_dm.jpg`, 40 * MiB, 2_000);
      put(`${INCOMING_FILE_PREFIX}3_room.jpg`, 1 * MiB, 3_000);
      enforceIncomingQuota(30 * MiB, true);
      const left = [...globalThis.__cache.keys()];
      expect(left).toEqual([`${INCOMING_PRIVATE_FILE_PREFIX}2_dm.jpg`]);
    });
  });
});
