// FileTransferService sending a file: how it is paced onto the radio, the
// BitchatFilePacket it sends, and a send that cannot finish. Receiving is
// file-transfer-service-receive.test.ts; retention and the cache clears are
// attachment-cache-retention.test.ts.
//
// Pacing is the half whose failure is invisible on one device: dispatching
// every fragment in a tight loop "works" locally (the callbacks all fire) and
// only fails on the far side of a real radio, where the transport silently
// drops everything past its queue depth and the transfer never reassembles. So
// those assertions are about WHEN packets are handed to the transport, not just
// that they are.

import { decodeFilePacket } from "@core/mesh/wire/file-packet";
import { PacketType, type Packet } from "@core/mesh/wire/packet-codec";
import { useTransferStore } from "@store/transfer-store";
import { FileTransferService } from "../file-transfer-service";
import {
  FILE,
  IDENTITY,
  makeService,
  META,
  SEAL,
  tick,
} from "./file-transfer-test-helpers";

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

// Fragments are cut once, for the links there when the file starts. When only
// links too narrow for them are left, no amount of backing off gets one
// through, and retrying holds the shared queue for everyone else.
describe("a file no remaining link can carry", () => {
  const DM = "dm:1122334455667788";
  const fits182 = (frameLength: number): boolean => frameLength <= 182;

  function makeNarrowService(
    isReachable?: (peerID: string, frameLength: number) => boolean,
    hasFanoutLink?: (frameLength: number) => boolean,
  ) {
    const service = new FileTransferService(
      IDENTITY,
      jest.fn().mockResolvedValue(false),
      jest.fn().mockResolvedValue(false),
      (peerID) => peerID,
      SEAL,
      undefined,
      isReachable,
      undefined,
      undefined,
      undefined,
      hasFanoutLink,
      () => 512,
    );
    return service;
  }

  it("fails a DM on the first refusal once its peer's links are too narrow", async () => {
    const isReachable = jest.fn((_peerID: string, n: number) => fits182(n));
    const service = makeNarrowService(isReachable);
    const outcome = jest.fn();
    service.sendBytes(FILE, META, DM, outcome);
    await tick(1, 60);
    expect(isReachable).toHaveBeenCalledWith("1122334455667788", 512);
    expect(outcome).toHaveBeenCalledWith(false);
    expect(service.pendingCount).toBe(0);
  });

  it("fails a room file on the first refusal once every link is too narrow", async () => {
    const hasFanoutLink = jest.fn(fits182);
    const service = makeNarrowService(undefined, hasFanoutLink);
    const outcome = jest.fn();
    service.sendBytes(FILE, META, "#bluetooth", outcome);
    await tick(1, 60);
    expect(hasFanoutLink).toHaveBeenCalledWith(512);
    expect(outcome).toHaveBeenCalledWith(false);
  });

  it("keeps backing off while a link able to carry it is still there", async () => {
    const service = makeNarrowService(undefined, () => true);
    const outcome = jest.fn();
    service.sendBytes(FILE, META, "#bluetooth", outcome);
    await tick(5, 60);
    expect(outcome).not.toHaveBeenCalled();
  });
});

// A receiver drops an assembly still incomplete five minutes after its first
// fragment, so a paced Bluetooth send is never cut for a link so narrow it
// would take more than half of that. The floor goes to the budget, which in a
// room leaves narrower neighbors out, and a budget under it is refused.
describe("a paced send longer than a receiver holds the assembly", () => {
  const PHOTO = (() => {
    const f = new Uint8Array(400_000);
    for (let i = 0; i < f.length; i++) f[i] = (i * 167 + 13) & 0xff;
    return f;
  })();

  function makeFramedService(
    frame: number | undefined | ((floor: number) => number | undefined),
    usesBleRadio = true,
  ) {
    const broadcast = jest.fn().mockResolvedValue(true);
    const frameFor = jest.fn(
      (_peerID: string, _isDM: boolean, floor: number) =>
        typeof frame === "function" ? frame(floor) : frame,
    );
    const service = new FileTransferService(
      IDENTITY,
      broadcast,
      jest.fn().mockResolvedValue(true),
      (peerID) => peerID,
      SEAL,
      () => usesBleRadio,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      frameFor,
    );
    return { service, broadcast, frameFor };
  }

  // 400 KB at 30 ms fits 5,000 fragments in 150 s: 81 data bytes each, a
  // 129-byte frame with the envelope.
  it("asks for a budget no narrower than it can finish at", () => {
    const { service, frameFor } = makeFramedService(512);
    service.sendBytes(PHOTO, META, "#bluetooth");
    const floor = frameFor.mock.calls[0][2];
    expect(floor).toBeGreaterThanOrEqual(129);
    expect(floor).toBeLessThanOrEqual(130);
  });

  // 400 KB in 64-byte fragments is 6,250 of them, over three minutes at 30 ms.
  it("is refused before it starts", () => {
    const { service, broadcast } = makeFramedService(112);
    const outcome = jest.fn();
    service.sendBytes(PHOTO, META, "#bluetooth", outcome);
    expect(outcome).toHaveBeenCalledWith(false);
    expect(service.pendingCount).toBe(0);
    expect(broadcast).not.toHaveBeenCalled();
    expect(Object.keys(useTransferStore.getState().transfers)).toHaveLength(0);
  });

  // A room whose every Bluetooth neighbor is under the floor.
  it("is refused when no link clears the floor", () => {
    const { service, broadcast } = makeFramedService(undefined);
    const outcome = jest.fn();
    service.sendBytes(PHOTO, META, "#bluetooth", outcome);
    expect(outcome).toHaveBeenCalledWith(false);
    expect(broadcast).not.toHaveBeenCalled();
  });

  // Every write carries the budget, so the fanout leaves out a neighbor the
  // budget left out.
  it("hands each write the frame it was cut for", async () => {
    const { service, broadcast } = makeFramedService(512);
    service.sendBytes(PHOTO, META, "#bluetooth");
    await tick();
    expect(broadcast).toHaveBeenCalledWith(expect.anything(), 512);
  });

  it("goes when the fragments are larger", () => {
    const { service } = makeFramedService(182);
    const outcome = jest.fn();
    service.sendBytes(PHOTO, META, "#bluetooth", outcome);
    expect(outcome).not.toHaveBeenCalled();
    expect(service.pendingCount).toBeGreaterThan(0);
  });

  // Unpaced, nothing on the path is Bluetooth and the same fragments take
  // no time at all.
  it("goes when nothing on the path paces it", () => {
    const { service } = makeFramedService(112, false);
    const outcome = jest.fn();
    service.sendBytes(PHOTO, META, "#bluetooth", outcome);
    expect(outcome).not.toHaveBeenCalled();
    expect(service.pendingCount).toBeGreaterThan(0);
  });
});
