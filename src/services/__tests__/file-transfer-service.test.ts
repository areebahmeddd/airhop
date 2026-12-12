// FileTransferService: how a file is paced onto the radio, the
// BitchatFilePacket it sends, and what the receive path writes to the cache.
// Retention and the cache clears are attachment-cache-retention.test.ts.
//
// Pacing is the half whose failure is invisible on one device: dispatching
// every fragment in a tight loop "works" locally (the callbacks all fire) and
// only fails on the far side of a real radio, where the transport silently
// drops everything past its queue depth and the transfer never reassembles. So
// those assertions are about WHEN packets are handed to the transport, not just
// that they are.

import {
  decodeFilePacket,
  encodeFilePacket,
} from "@core/mesh/wire/file-packet";
import {
  computePacketId,
  PacketType,
  type Packet,
} from "@core/mesh/wire/packet-codec";
import { privateMediaStableID } from "@core/mesh/wire/private-media-id";
import { privateVideoStableID } from "@core/mesh/wire/private-video-id";
import { bytesToHex, hexToBytes } from "@noble/hashes/utils.js";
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

const IDENTITY = {
  peerID: "aabbccdd00112233",
  signingPrivKey: new Uint8Array(32).fill(7),
};

// Stands in for the Noise seal: a DM attachment only ever leaves sealed.
const SEAL = (recipientPeerID: string, tlv: Uint8Array): Packet => ({
  type: PacketType.NOISE_ENCRYPTED,
  ttl: 7,
  flags: 0,
  senderID: hexToBytes(IDENTITY.peerID),
  recipientID: hexToBytes(recipientPeerID),
  timestamp: Date.now(),
  signature: new Uint8Array(64),
  payload: tlv,
});

const META = {
  type: "image" as const,
  name: "photo.jpg",
  mimeType: "image/jpeg",
  durationMs: 0,
};

// Big enough to exceed one 469-byte fragment several times over. High-entropy
// fill so the codec's raw-DEFLATE compression can't shrink it into one frame
// (an all-one-byte file would compress away and never fragment).
const FILE = (() => {
  const f = new Uint8Array(4000);
  for (let i = 0; i < f.length; i++) f[i] = (i * 167 + 13) & 0xff;
  return f;
})();

// The transport answers whether it ACCEPTED the packet, and the pacer waits for
// that answer before offering the next fragment. `accepted` lets a test play a
// radio that is refusing writes, the case where a file can be lost.
function makeService(accepted = true, usesBleRadio?: () => boolean) {
  const broadcast = jest.fn().mockResolvedValue(accepted);
  const unicast = jest.fn().mockResolvedValue(accepted);
  const service = new FileTransferService(
    IDENTITY,
    broadcast,
    unicast,
    (peerID) => peerID,
    SEAL,
    usesBleRadio,
  );
  return { service, broadcast, unicast };
}

// Fire the pacer's timer, then let the awaited transport answer settle so the
// next tick is scheduled. Advancing fake timers alone only does the first half.
//
// The default clears the widest fragment spacing (30ms, the broadcast one), so
// it fires whichever of the two the service scheduled. Callers waiting on a
// refusal pass the longer backoff explicitly.
async function tick(times = 1, ms = 30): Promise<void> {
  for (let i = 0; i < times; i++) {
    jest.advanceTimersByTime(ms);
    await Promise.resolve();
    await Promise.resolve();
  }
}

beforeEach(() => {
  jest.useFakeTimers();
  useTransferStore.getState().clearAll();
});

afterEach(() => {
  jest.useRealTimers();
});

describe("outbound pacing", () => {
  // A second transfer starting while the first is mid-write must not open a
  // parallel drain loop: `drainTimer` is cleared before the transport is
  // awaited, so a fresh timer could be set in that window. Two loops on one
  // queue hand the radio fragments at twice the spacing, which is exactly the
  // loss the spacing prevents.
  it("does not open a second drain while one is with the transport", async () => {
    // Collected in an array rather than a single binding: TypeScript cannot see
    // that a promise executor runs synchronously, so a plain `let` narrows to
    // never at the call below.
    const pending: ((accepted: boolean) => void)[] = [];
    const unicast = jest.fn(
      () =>
        new Promise<boolean>((resolve) => {
          pending.push(resolve);
        }),
    );
    const broadcast = jest.fn().mockResolvedValue(true);
    const service = new FileTransferService(
      IDENTITY,
      broadcast,
      unicast,
      (peerID) => peerID,
      SEAL,
    );

    service.sendBytes(FILE, META, "dm:1111222233334444");
    await tick();
    expect(unicast).toHaveBeenCalledTimes(1);

    // A second transfer arrives while the first fragment is still in flight.
    service.sendBytes(FILE, META, "dm:5555666677778888");
    await tick(3);

    // Still exactly one write outstanding: the queue grew, the loop did not.
    expect(unicast).toHaveBeenCalledTimes(1);

    // And the queue resumes once the transport answers, so nothing stalls.
    pending[0](true);
    await tick(2);
    expect(unicast.mock.calls.length).toBeGreaterThan(1);
  });

  // Fragment spacing exists for the Bluetooth radio, which drops writes handed
  // over faster than it can make them. A link that is not a radio needs no gap,
  // and pacing one anyway would make the WiFi fast path no faster than
  // Bluetooth.
  describe("pacing by transport", () => {
    it("waits the Bluetooth gap when the path is Bluetooth", async () => {
      const { service, unicast } = makeService(true, () => true);

      service.sendBytes(FILE, META, "dm:1111222233334444");

      await tick(1, 24);
      expect(unicast).not.toHaveBeenCalled();

      await tick(1, 1);
      expect(unicast).toHaveBeenCalledTimes(1);
    });

    it("waits no gap when nothing on the path is Bluetooth", async () => {
      const { service, unicast } = makeService(true, () => false);

      service.sendBytes(FILE, META, "dm:1111222233334444");

      await tick(1, 0);
      expect(unicast).toHaveBeenCalledTimes(1);

      await tick(1, 0);
      expect(unicast).toHaveBeenCalledTimes(2);
    });

    it("stays on the Bluetooth gap when the caller does not say", async () => {
      const { service, unicast } = makeService();

      service.sendBytes(FILE, META, "dm:1111222233334444");

      await tick(1, 24);
      expect(unicast).not.toHaveBeenCalled();

      await tick(1, 1);
      expect(unicast).toHaveBeenCalledTimes(1);
    });
  });

  it("does not dispatch the whole file synchronously", () => {
    const { service, broadcast } = makeService();

    service.sendBytes(FILE, META, "#test");

    // No burst: nothing should have hit the transport yet.
    expect(broadcast).not.toHaveBeenCalled();
    expect(service.pendingCount).toBeGreaterThan(1);
  });

  it("drains one packet per tick and eventually sends all of them", async () => {
    const { service, broadcast } = makeService();

    service.sendBytes(FILE, META, "#test");
    const queued = service.pendingCount;
    expect(queued).toBeGreaterThan(1);

    await tick();
    expect(broadcast).toHaveBeenCalledTimes(1);

    await tick();
    expect(broadcast).toHaveBeenCalledTimes(2);

    // Drain the rest.
    await tick(queued + 2);
    expect(broadcast).toHaveBeenCalledTimes(queued);
    expect(service.pendingCount).toBe(0);
  });

  it("unicasts to the peer for a DM channel instead of broadcasting", async () => {
    const { service, broadcast, unicast } = makeService();

    service.sendBytes(FILE, META, "dm:9f8e7d6c5b4a3210");
    await tick(500);

    expect(broadcast).not.toHaveBeenCalled();
    expect(unicast).toHaveBeenCalled();
    expect(unicast.mock.calls[0][0]).toBe("9f8e7d6c5b4a3210");
  });

  it("preserves fragment order through the queue", async () => {
    const { service, broadcast } = makeService();

    service.sendBytes(FILE, META, "#test");
    await tick(500);

    // Every dispatched packet is a FRAGMENT of the original chunk, and the
    // receiver reassembles by index, but ordering still matters for the
    // assembler's memory profile, so assert the queue is FIFO.
    const indices = broadcast.mock.calls.map((call) => {
      const pkt = call[0] as Packet;
      expect(pkt.type).toBe(PacketType.FRAGMENT);
      // Fragment payload: [8-byte streamID][2-byte index BE][2-byte total BE]...
      return (pkt.payload[8] << 8) | pkt.payload[9];
    });
    expect(indices).toEqual([...indices].sort((a, b) => a - b));
  });

  it("rejects a photo over the image cap before queueing anything", () => {
    // A photo's send budget is 512 KiB, below the 1 MiB file ceiling, as
    // bitchat's is. Past it the send fails here, before anything is queued.
    const { service, broadcast } = makeService();
    const tooBig = new Uint8Array(512 * 1024 + 1);

    expect(() => service.sendBytes(tooBig, META, "#test")).toThrow(
      /over the .512 KiB. limit/i,
    );
    expect(service.pendingCount).toBe(0);
    expect(broadcast).not.toHaveBeenCalled();
  });

  it("lets a document run to the 1 MiB file ceiling", () => {
    const { service, broadcast } = makeService();
    const doc = { ...META, type: "document" as const, name: "notes.pdf" };

    expect(() =>
      service.sendBytes(new Uint8Array(512 * 1024 + 1), doc, "#test"),
    ).not.toThrow();
    expect(broadcast).not.toHaveBeenCalled(); // paced, nothing drained yet
    expect(service.pendingCount).toBeGreaterThan(0);

    expect(() =>
      service.sendBytes(new Uint8Array(1024 * 1024 + 1), doc, "#test"),
    ).toThrow(/over the .1\.0 MiB. limit/i);
  });
});

// Two phones sending a photo to each other at the same time. The fragment
// spacing already sits at what BLE carries one-way, so the second direction
// fills the stack's write queue and it starts refusing. A refusal that is
// dropped is a fragment the receiver can never ask for, so its stream stalls
// at a couple of percent and dies on the idle timeout, while the sender
// marches to 100% and reports "sent". Nothing on this wire acknowledges a
// fragment, so holding on to a refused one is the only thing that can save it.
describe("radio backpressure", () => {
  it("keeps a refused fragment instead of counting it as sent", async () => {
    const { service, broadcast } = makeService(false);

    service.sendBytes(FILE, META, "#test");
    const queued = service.pendingCount;

    await tick(3, 60);

    // It was offered, and it is still ours to offer again.
    expect(broadcast).toHaveBeenCalled();
    expect(service.pendingCount).toBe(queued);
  });

  it("re-offers the SAME fragment, so the stream keeps its order", async () => {
    const { service, broadcast } = makeService(false);

    service.sendBytes(FILE, META, "#test");
    await tick(3, 60);

    const indexOf = (call: unknown[]) => {
      const pkt = call[0] as Packet;
      return (pkt.payload[8] << 8) | pkt.payload[9];
    };
    const offered = broadcast.mock.calls.map(indexOf);
    expect(offered.every((i) => i === offered[0])).toBe(true);
  });

  it("resumes from where it stalled once the radio takes writes again", async () => {
    const { service, broadcast } = makeService(false);

    service.sendBytes(FILE, META, "#test");
    const queued = service.pendingCount;
    await tick(3, 60);
    expect(service.pendingCount).toBe(queued);

    broadcast.mockResolvedValue(true);
    await tick(queued + 2);

    expect(service.pendingCount).toBe(0);
  });

  it("gives up honestly on a link that never recovers", async () => {
    const { service } = makeService(false);
    const outcome = jest.fn();

    service.sendBytes(FILE, META, "#test", outcome);
    // Past REFUSAL_LIMIT (250) consecutive refusals.
    await tick(260, 60);

    expect(outcome).toHaveBeenCalledWith(false);
    expect(service.pendingCount).toBe(0);
  });

  it("reports the outcome once the whole file is away", async () => {
    const { service } = makeService();
    const outcome = jest.fn();

    service.sendBytes(FILE, META, "#test", outcome);
    await tick(service.pendingCount + 2);

    expect(outcome).toHaveBeenCalledWith(true);
  });

  it("does not resurrect a transfer canceled mid-flight", async () => {
    const { service } = makeService(false);
    const outcome = jest.fn();

    service.sendBytes(FILE, META, "#test", outcome);
    await tick(1, 60);

    // Cancel while a refused fragment is on its way back to the queue.
    const [id] = Object.keys(useTransferStore.getState().transfers);
    service.cancel(id);
    await tick(3, 60);

    expect(service.pendingCount).toBe(0);
    expect(outcome).toHaveBeenCalledWith(false);
  });

  // Blocking someone stops a file to them mid-send, and only that file.
  it("cancels the files still going to one peer, and nothing else", async () => {
    const { service } = makeService(false);
    const toPeer = jest.fn();
    const toRoom = jest.fn();

    service.sendBytes(FILE, META, "dm:1122334455667788", toPeer);
    service.sendBytes(FILE, META, "#test", toRoom);
    service.cancelTransfersTo("1122334455667788");
    await tick(1, 60);

    expect(toPeer).toHaveBeenCalledWith(false);
    expect(toRoom).not.toHaveBeenCalled();
    expect(service.pendingCount).toBeGreaterThan(0);
  });
});

describe("wire format (BitchatFilePacket)", () => {
  const PNG = new Uint8Array([
    0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4, 5,
  ]);
  const IMG_META = {
    type: "image" as const,
    name: "pic.png",
    mimeType: "image/png",
    durationMs: 0,
  };

  it("sends a small DM file sealed, carrying the file", async () => {
    const { service, unicast } = makeService();
    service.sendBytes(PNG, IMG_META, "dm:1122334455667788");
    await tick(2);

    expect(unicast).toHaveBeenCalledTimes(1);
    const pkt = unicast.mock.calls[0][1] as Packet;
    expect(pkt.type).toBe(PacketType.NOISE_ENCRYPTED);
    const fp = decodeFilePacket(pkt.payload)!;
    expect(fp.fileName).toBe("pic.png");
    expect(fp.mimeType).toBe("image/png");
    expect(Array.from(fp.content)).toEqual(Array.from(PNG));
    // A DM carries no channel tag; it is routed by the recipient ID.
    expect(fp.channel).toBeUndefined();
  });

  it("never sends a DM file in the clear when it cannot be sealed", async () => {
    const unicast = jest.fn().mockResolvedValue(true);
    const service = new FileTransferService(
      IDENTITY,
      jest.fn().mockResolvedValue(true),
      unicast,
      (peerID) => peerID,
      () => null,
    );
    const outcome = jest.fn();
    service.sendBytes(PNG, IMG_META, "dm:1122334455667788", outcome);
    await tick(2);

    expect(outcome).toHaveBeenCalledWith(false);
    expect(unicast).not.toHaveBeenCalled();
  });

  it("tags a channel attachment with its channel for routing", async () => {
    const { service, broadcast } = makeService();
    service.sendBytes(PNG, IMG_META, "#region");
    await tick(2);

    const pkt = broadcast.mock.calls[0][0] as Packet;
    expect(decodeFilePacket(pkt.payload)!.channel).toBe("#region");
  });
});

// ---- Refused attachments ----
//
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

// A send waiting behind another in the shared queue has moved no bytes because
// it has not had a turn, not because its peer is gone.
describe("a send queued behind another", () => {
  it("is not declared failed while it waits", () => {
    const { service } = makeService(false);
    service.sendBytes(FILE, META, "#test");
    service.sendBytes(FILE, META, "#test");
    const ids = Object.keys(useTransferStore.getState().transfers);
    expect(ids).toHaveLength(2);

    // Long past the stall-fail window with the radio refusing the first send.
    jest.setSystemTime(Date.now() + 60_000);
    useTransferStore.getState().reconcile();
    expect(useTransferStore.getState().transfers[ids[1]].status).toBe("active");
  });

  it("starts its stall clock when its turn comes", async () => {
    const { service } = makeService();
    service.sendBytes(FILE, META, "#test");
    const [id] = Object.keys(useTransferStore.getState().transfers);
    expect(useTransferStore.getState().transfers[id].queued).toBe(true);
    await tick(1);
    expect(useTransferStore.getState().transfers[id].queued).toBe(false);
  });
});

describe("a DM to a peer who has left", () => {
  it("fails on the first refusal instead of holding the queue", async () => {
    const unicast = jest.fn().mockResolvedValue(false);
    const broadcast = jest.fn().mockResolvedValue(true);
    const service = new FileTransferService(
      IDENTITY,
      broadcast,
      unicast,
      (peerID) => peerID,
      SEAL,
      undefined,
      () => false,
    );
    const gone = jest.fn();
    const room = jest.fn();
    service.sendBytes(FILE, META, "dm:1122334455667788", gone);
    service.sendBytes(FILE, META, "#test", room);

    await tick(1, 60);
    expect(gone).toHaveBeenCalledWith(false);
    await tick(service.pendingCount + 2);
    expect(room).toHaveBeenCalledWith(true);
  });

  it("keeps backing off for a busy radio when the peer is still linked", async () => {
    const unicast = jest.fn().mockResolvedValue(false);
    const service = new FileTransferService(
      IDENTITY,
      jest.fn().mockResolvedValue(true),
      unicast,
      (peerID) => peerID,
      SEAL,
      undefined,
      () => true,
    );
    const outcome = jest.fn();
    service.sendBytes(FILE, META, "dm:1122334455667788", outcome);
    await tick(5, 60);
    expect(outcome).not.toHaveBeenCalled();
  });
});

// A Bluetooth write resolves once the native queue holds it, not once the radio
// sends it, and a disconnect discards that queue. So the last fragment being
// accepted is not the file being sent: it is sent once the queue has had time
// to drain, and lost if the link goes first.
describe("a file still in a Bluetooth queue", () => {
  const DM = "dm:1122334455667788";
  const DEPTH = 40;
  // DEPTH writes at the directed spacing (25 ms), plus the 500 ms margin.
  const DRAIN_MS = DEPTH * 25 + 500;

  function makeQueuedService(
    queues: () => { linkID: string; depth: number }[],
    hasFanoutLink?: () => boolean,
  ) {
    const unicast = jest.fn().mockResolvedValue(true);
    const service = new FileTransferService(
      IDENTITY,
      jest.fn().mockResolvedValue(true),
      unicast,
      (peerID) => peerID,
      SEAL,
      undefined,
      undefined,
      undefined,
      undefined,
      queues,
      hasFanoutLink,
    );
    return { service, unicast };
  }

  // Sends FILE and hands every fragment over, returning the transfer's id.
  async function sendAll(
    service: FileTransferService,
    outcome: jest.Mock,
  ): Promise<string> {
    service.sendBytes(FILE, META, DM, outcome);
    const [id] = Object.keys(useTransferStore.getState().transfers);
    await tick(service.pendingCount);
    expect(service.pendingCount).toBe(0);
    return id;
  }

  it("fails the transfer when its link drops before the queue drains", async () => {
    const { service } = makeQueuedService(() => [
      { linkID: "c:A", depth: DEPTH },
    ]);
    const outcome = jest.fn();
    const id = await sendAll(service, outcome);

    // Every fragment is queued: the card is full, the bubble not yet sent.
    const card = useTransferStore.getState().transfers[id];
    expect(card.transferredBytes).toBe(card.totalBytes);
    expect(card.status).toBe("active");
    expect(outcome).not.toHaveBeenCalled();

    service.onLinkGone("c:A");

    expect(outcome).toHaveBeenCalledTimes(1);
    expect(outcome).toHaveBeenCalledWith(false);
    expect(useTransferStore.getState().transfers[id].status).toBe("failed");
    // Nor does it come back as sent once the drain would have passed.
    jest.advanceTimersByTime(DRAIN_MS);
    expect(outcome).toHaveBeenCalledTimes(1);
  });

  it("reports sent once the queue has had time to drain", async () => {
    const { service } = makeQueuedService(() => [
      { linkID: "c:A", depth: DEPTH },
    ]);
    const outcome = jest.fn();
    const id = await sendAll(service, outcome);

    // Another link going says nothing about this file.
    service.onLinkGone("c:B");
    jest.advanceTimersByTime(DRAIN_MS - 5);
    expect(outcome).not.toHaveBeenCalled();

    jest.advanceTimersByTime(10);
    expect(outcome).toHaveBeenCalledWith(true);
    expect(useTransferStore.getState().transfers[id].status).toBe("done");

    // Its link going after it drained fails nothing.
    service.onLinkGone("c:A");
    expect(outcome).toHaveBeenCalledTimes(1);
  });

  it("fails a transfer whose link drops mid-send", async () => {
    const { service, unicast } = makeQueuedService(() => [
      { linkID: "c:A", depth: 3 },
    ]);
    const outcome = jest.fn();
    service.sendBytes(FILE, META, DM, outcome);
    await tick(2);

    service.onLinkGone("c:A");

    expect(outcome).toHaveBeenCalledWith(false);
    expect(service.pendingCount).toBe(0);
    const written = unicast.mock.calls.length;
    await tick(5);
    expect(unicast).toHaveBeenCalledTimes(written);
  });

  it("is settled once by a cancel during the drain", async () => {
    const { service } = makeQueuedService(() => [
      { linkID: "c:A", depth: DEPTH },
    ]);
    const outcome = jest.fn();
    const id = await sendAll(service, outcome);

    service.cancel(id);
    jest.advanceTimersByTime(DRAIN_MS);

    expect(outcome).toHaveBeenCalledTimes(1);
    expect(outcome).toHaveBeenCalledWith(false);
  });

  // A room file reaches every neighbor: one walking away mid-send costs only
  // their copy, and the file fails only once no link is left carrying it.
  it("fails a room file only when its last link drops", async () => {
    const { service } = makeQueuedService(
      () => [
        { linkID: "c:A", depth: DEPTH },
        { linkID: "c:B", depth: DEPTH },
      ],
      () => false,
    );
    const outcome = jest.fn();
    service.sendBytes(FILE, META, "#bluetooth", outcome);
    await tick(service.pendingCount);

    service.onLinkGone("c:A");
    expect(outcome).not.toHaveBeenCalled();
    service.onLinkGone("c:B");
    expect(outcome).toHaveBeenCalledWith(false);
  });

  // The LAN neighbor's copy needs no Bluetooth queue, and failing the file
  // would drop the fragments still owed to it.
  it("keeps a room file going for a LAN neighbor once the last Bluetooth one leaves", async () => {
    const broadcast = jest.fn().mockResolvedValue(true);
    let queues = [{ linkID: "c:A", depth: 3 }];
    const service = new FileTransferService(
      IDENTITY,
      broadcast,
      jest.fn().mockResolvedValue(true),
      (peerID) => peerID,
      SEAL,
      undefined,
      undefined,
      undefined,
      undefined,
      () => queues,
      () => true,
    );
    const outcome = jest.fn();
    service.sendBytes(FILE, META, "#bluetooth", outcome);
    await tick(2);

    service.onLinkGone("c:A");
    queues = [];
    expect(outcome).not.toHaveBeenCalled();
    expect(service.pendingCount).toBeGreaterThan(0);
    await tick(service.pendingCount);
    expect(service.pendingCount).toBe(0);
    expect(outcome).toHaveBeenCalledWith(true);
  });

  // Wi-Fi Aware and LAN write to a socket with no queue to lose, so the
  // caller reports no Bluetooth link and the file is sent with its last write.
  it("reports a Wi-Fi or LAN transfer sent at once", async () => {
    const { service } = makeQueuedService(() => []);
    const outcome = jest.fn();
    const id = await sendAll(service, outcome);

    expect(outcome).toHaveBeenCalledWith(true);
    expect(useTransferStore.getState().transfers[id].status).toBe("done");
    service.onLinkGone("wifi-1");
    expect(outcome).toHaveBeenCalledTimes(1);
  });
});

describe("a file the codec cannot carry", () => {
  it("settles the bubble instead of leaving it on sending", () => {
    const { service } = makeService();
    const outcome = jest.fn();
    service.sendBytes(new Uint8Array(0), META, "#test", outcome);
    expect(outcome).toHaveBeenCalledWith(false);
    expect(service.pendingCount).toBe(0);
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
