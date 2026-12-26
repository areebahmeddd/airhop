// Watching live video: the receiver against a real packetizer, with the
// native codec layer stubbed. What is checked is the row's life (live,
// reconnecting, a recording, the sender's file taking over, a cancel), that
// nothing reaches the screen or the speaker unasked, and that a recording a
// forward still shows is never deleted from under it.

import NativeAirhopVideo from "@bridge/NativeAirhopVideo";
import { LIVE_VIDEO_QUALITIES } from "@core/mesh/video/live-video-quality";
import {
  decodeVideoBurstPacket,
  type LiveVideoConfig,
} from "@core/mesh/video/video-burst-packet";
import { VideoStreamPacketizer } from "@core/mesh/video/video-stream-packetizer";
import { useChatStore } from "@store/chat-store";
import { useSettingsStore } from "@store/settings-store";
import { LiveVideoReceiver, liveVideoRowID } from "../live-video-receiver";

jest.mock("@bridge/NativeAirhopVideo", () => ({
  __esModule: true,
  default: {
    decodeVideo: jest.fn(),
    releaseDecoder: jest.fn(),
    startRecording: jest.fn(() => Promise.resolve()),
    appendVideo: jest.fn(),
    appendAudio: jest.fn(),
    finishRecording: jest.fn(() =>
      Promise.resolve({ durationMs: 3_000, sizeBytes: 40_000 }),
    ),
    cancelRecording: jest.fn(),
    transcodeOpus: jest.fn(),
    releaseOpus: jest.fn(),
  },
}));

jest.mock("expo-file-system", () => {
  class File {
    constructor(
      _dir: unknown,
      readonly name: string = String(_dir),
    ) {}
    get uri(): string {
      return this.name.startsWith("file://")
        ? this.name
        : `file:///cache/${this.name}`;
    }
    get exists(): boolean {
      return mockFiles.has(this.uri);
    }
    delete(): void {
      mockFiles.delete(this.uri);
    }
  }
  class Directory {
    get exists(): boolean {
      return mockCache.size > 0;
    }
    list(): unknown[] {
      return [...mockCache].map((name) =>
        Object.assign(new File(name), {
          delete: () => mockDeleted.push(name),
        }),
      );
    }
  }
  return { File, Directory, Paths: { cache: { uri: "file:///cache/" } } };
});

// What the cache directory lists, and what was deleted from it.
const mockCache = new Set<string>();
const mockDeleted: string[] = [];
// Files on disk by URI, for the ones a test needs to exist.
const mockFiles = new Set<string>();

const native = NativeAirhopVideo as unknown as Record<string, jest.Mock>;
const SENDER = "a1b2c3d4e5f60718";
const ROOM = "#bluetooth";

let now = 1_000_000;
let watching: string | null = null;

function setup() {
  const played: string[] = [];
  const stopped: string[] = [];
  const reports: { to: string; channel: string; needsKeyframe: boolean }[] = [];
  const receiver = new LiveVideoReceiver({
    resolveNickname: () => "alice",
    watchedChannel: () => watching,
    playAudio: (key) => played.push(key),
    stopAudio: (key) => stopped.push(key),
    sendReport: (to, channel, payload) => {
      const report = decodeVideoBurstPacket(payload);
      if (report?.kind !== "feedback") throw new Error("not a report");
      reports.push({ to, channel, needsKeyframe: report.needsKeyframe });
    },
    now: () => now,
  });
  return { receiver, played, stopped, reports };
}

const CONFIG: LiveVideoConfig = {
  videoCodec: "h264",
  width: 144,
  height: 192,
  fps: 8,
  bitrateKbps: 18,
  audioCodec: "aac",
  repairWindowMs: 800,
};

function stream(config = CONFIG) {
  const id = Uint8Array.from([1, 2, 3, 4, 5, 6, 7, 8]);
  const packetizer = new VideoStreamPacketizer(
    id,
    config,
    LIVE_VIDEO_QUALITIES.low.fec,
  );
  return { packetizer, streamID: "0102030405060708" };
}

const row = (id: string) =>
  useChatStore.getState().messages[ROOM]?.find((m) => m.id === id);

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  watching = null;
  now = 1_000_000;
  mockFiles.clear();
  useChatStore.getState().clearAll();
  useChatStore.getState().addChannel(ROOM);
  useSettingsStore.setState({ liveVideoEnabled: true });
});

afterEach(() => {
  jest.useRealTimers();
});

// Feeds `seconds` of 8 fps video with a keyframe every 2 s, plus audio, into
// `channel`.
function feed(
  receiver: LiveVideoReceiver,
  packetizer: VideoStreamPacketizer,
  seconds: number,
  startMs = 0,
  channel = ROOM,
): void {
  for (let t = startMs; t < startMs + seconds * 1000; t += 125) {
    const keyframe = t % 2000 === 0;
    const packets = [
      ...packetizer.add(
        {
          track: "video",
          ptsMs: t,
          keyframe,
          data: new Uint8Array(keyframe ? 900 : 150).fill(7),
        },
        t,
      ),
      ...packetizer.add(
        {
          track: "audio",
          ptsMs: t,
          keyframe: false,
          data: new Uint8Array(90).fill(3),
        },
        t,
      ),
      ...packetizer.tick(t),
    ];
    for (const p of packets) receiver.onPacket(SENDER, channel, p, now);
    now += 125;
    jest.advanceTimersByTime(125);
  }
}

// Long enough after END for the last moment to play and the recording to land.
async function playOut(): Promise<void> {
  now += 1_100;
  jest.advanceTimersByTime(1_100);
  for (let i = 0; i < 10; i++) await Promise.resolve();
}

describe("LiveVideoReceiver", () => {
  test("the first picture opens a live row, and END leaves the recording in it", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    const id = liveVideoRowID(SENDER, streamID);
    // START alone shows nothing: a stream with no picture leaves no row.
    expect(row(id)).toBeUndefined();
    feed(receiver, packetizer, 0.5);
    expect(row(id)?.liveVideo).toMatchObject({
      streamID,
      state: "live",
      width: 144,
      height: 192,
      hasAudio: true,
    });
    feed(receiver, packetizer, 2.5, 500);
    for (const p of packetizer.finish(3_000, 3_000)) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    await playOut();
    expect(native.startRecording).toHaveBeenCalledTimes(1);
    expect(native.appendVideo).toHaveBeenCalled();
    expect(native.appendAudio).toHaveBeenCalled();
    expect(row(id)?.liveVideo).toBeUndefined();
    expect(row(id)?.attachment).toMatchObject({
      type: "video",
      name: `video_${streamID}.mp4`,
      durationMs: 3_000,
    });
  });

  test("a stream plays to its last picture after END", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    watching = ROOM;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 3);
    for (const p of packetizer.finish(3_000, 3_000)) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    now += 300;
    jest.advanceTimersByTime(300);
    expect(row(liveVideoRowID(SENDER, streamID))?.liveVideo).toBeDefined();
    expect(native.decodeVideo.mock.calls.length).toBeLessThan(24);
    expect(native.releaseDecoder).not.toHaveBeenCalled();
    await playOut();
    expect(native.decodeVideo).toHaveBeenCalledTimes(24);
    expect(native.releaseDecoder).toHaveBeenCalledTimes(1);
    expect(receiver.streamCount).toBe(0);
  });

  // So the quota on received media never evicts it for a public file.
  test("a stream sealed to us records under the private prefix", () => {
    const { receiver } = setup();
    const { packetizer } = stream();
    const dm = `dm:${SENDER}`;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, dm, p, now);
    feed(receiver, packetizer, 0.5, 0, dm);
    expect(native.startRecording).toHaveBeenCalledTimes(1);
    expect(
      String(native.startRecording.mock.calls[0][1]).startsWith(
        "file:///cache/airhop_in_dm_",
      ),
    ).toBe(true);
  });

  test("nothing is decoded or heard unless the room is open and unmuted", () => {
    const { receiver, played } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 2);
    expect(native.decodeVideo).not.toHaveBeenCalled();

    watching = ROOM;
    feed(receiver, packetizer, 2, 2_000);
    expect(native.decodeVideo).toHaveBeenCalled();
    expect(played).toHaveLength(0);

    receiver.setAudible(liveVideoRowID(SENDER, streamID));
    feed(receiver, packetizer, 2, 4_000);
    expect(played.length).toBeGreaterThan(0);
  });

  // Otherwise the speaker sits open waiting for frames, keeping other apps
  // ducked until the stream ends.
  test("leaving the room with the sound on releases the speaker, and coming back resumes it", () => {
    const { receiver, played, stopped } = setup();
    const { packetizer, streamID } = stream();
    watching = ROOM;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    receiver.setAudible(liveVideoRowID(SENDER, streamID));
    feed(receiver, packetizer, 2);
    expect(stopped).toHaveLength(0);

    watching = null;
    feed(receiver, packetizer, 1, 2_000);
    expect(stopped.length).toBeGreaterThan(0);
    expect(receiver.audible).toBe(liveVideoRowID(SENDER, streamID));

    const heard = played.length;
    watching = ROOM;
    feed(receiver, packetizer, 1, 3_000);
    expect(played.length).toBeGreaterThan(heard);
  });

  test("a quiet stream says it is reconnecting, then picks up again", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    now += 5_000;
    jest.advanceTimersByTime(5_000);
    const id = liveVideoRowID(SENDER, streamID);
    expect(row(id)?.liveVideo?.state).toBe("reconnecting");
    // Still open, but no longer holding the radio's fast interval.
    expect(receiver.streamCount).toBe(1);
    expect(receiver.liveCount).toBe(0);
    feed(receiver, packetizer, 1, 6_000);
    expect(row(id)?.liveVideo?.state).toBe("live");
    expect(receiver.liveCount).toBe(1);
  });

  test("CANCELED takes the row away and keeps no recording", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    for (const p of packetizer.cancel())
      receiver.onPacket(SENDER, ROOM, p, now);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
    expect(native.cancelRecording).toHaveBeenCalled();
    // A late packet of the canceled stream opens nothing.
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
  });

  test("the sender's file takes the row over instead of showing twice", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    const attachment = {
      type: "video" as const,
      uri: "file:///cache/airhop_in_final.mp4",
      name: `video_${streamID}.mp4`,
    };
    expect(receiver.absorbFinalFile(SENDER, ROOM, streamID, attachment)).toBe(
      true,
    );
    const id = liveVideoRowID(SENDER, streamID);
    expect(row(id)?.liveVideo).toBeUndefined();
    expect(row(id)?.attachment?.uri).toBe(attachment.uri);
    expect(native.cancelRecording).toHaveBeenCalled();
    // A file for a stream this phone never saw is an ordinary video.
    expect(
      receiver.absorbFinalFile(SENDER, ROOM, "ffffffffffffffff", attachment),
    ).toBe(false);
  });

  test("a stream resumed after its silence close gets a row, and the file folds both into one", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    now += 91_000;
    jest.advanceTimersByTime(1_000);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    feed(receiver, packetizer, 1, 92_000);
    const rows = () =>
      (useChatStore.getState().messages[ROOM] ?? []).filter((m) =>
        m.id.startsWith(liveVideoRowID(SENDER, streamID)),
      );
    expect(rows()).toHaveLength(2);
    receiver.absorbFinalFile(SENDER, ROOM, streamID, {
      type: "video",
      uri: "file:///cache/airhop_in_final.mp4",
      name: `video_${streamID}.mp4`,
    });
    expect(rows()).toHaveLength(1);
    expect(rows()[0].attachment?.uri).toBe("file:///cache/airhop_in_final.mp4");
  });

  describe("a recording rebuilt here, when the sender's file takes over", () => {
    const FINAL = "file:///cache/airhop_in_final.mp4";

    // A stream watched to its END, so its row holds the recording rebuilt
    // here, which is on disk.
    async function rebuiltRecording(receiver: LiveVideoReceiver) {
      const { packetizer, streamID } = stream();
      for (const p of packetizer.start())
        receiver.onPacket(SENDER, ROOM, p, now);
      feed(receiver, packetizer, 1);
      for (const p of packetizer.finish(1_000, 1_000)) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
      await playOut();
      const attachment = row(liveVideoRowID(SENDER, streamID))?.attachment;
      if (attachment === undefined) throw new Error("no recording");
      mockFiles.add(attachment.uri);
      return { streamID, attachment };
    }

    function absorb(receiver: LiveVideoReceiver, streamID: string): void {
      receiver.absorbFinalFile(SENDER, ROOM, streamID, {
        type: "video",
        uri: FINAL,
        name: `video_${streamID}.mp4`,
      });
    }

    test("is deleted when nothing else shows it", async () => {
      const { receiver } = setup();
      const { streamID, attachment } = await rebuiltRecording(receiver);
      absorb(receiver, streamID);
      expect(row(liveVideoRowID(SENDER, streamID))?.attachment?.uri).toBe(
        FINAL,
      );
      expect(mockFiles.has(attachment.uri)).toBe(false);
    });

    test("stays while a forward of it still shows it", async () => {
      const { receiver } = setup();
      const { streamID, attachment } = await rebuiltRecording(receiver);
      useChatStore.getState().addMessage({
        id: "forward",
        channel: "#elsewhere",
        senderID: SENDER,
        senderNickname: "me",
        text: "",
        timestampMs: now,
        isMine: true,
        status: "sent",
        attachment,
      });
      absorb(receiver, streamID);
      expect(row(liveVideoRowID(SENDER, streamID))?.attachment?.uri).toBe(
        FINAL,
      );
      expect(mockFiles.has(attachment.uri)).toBe(true);
    });
  });

  test("a sender's next stream ends the last one, whose END went missing", async () => {
    const { receiver } = setup();
    const first = stream();
    for (const p of first.packetizer.start())
      receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, first.packetizer, 1);
    const next = new VideoStreamPacketizer(
      Uint8Array.from([9, 9, 9, 9, 9, 9, 9, 9]),
      CONFIG,
      LIVE_VIDEO_QUALITIES.low.fec,
    );
    for (const p of next.start()) receiver.onPacket(SENDER, ROOM, p, now);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    const old = row(liveVideoRowID(SENDER, first.streamID));
    expect(old?.liveVideo).toBeUndefined();
    expect(old?.attachment?.type).toBe("video");
    // The old stream stays over: a straggler from it opens nothing.
    for (const p of first.packetizer.tick(1_000)) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    expect(
      row(liveVideoRowID(SENDER, first.streamID))?.liveVideo,
    ).toBeUndefined();
  });

  test("a stream cut off by the mesh stopping picks up again when it restarts", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    receiver.stop();
    for (let i = 0; i < 10; i++) await Promise.resolve();
    feed(receiver, packetizer, 1, 2_000);
    const rows = (useChatStore.getState().messages[ROOM] ?? []).filter((m) =>
      m.id.startsWith(liveVideoRowID(SENDER, streamID)),
    );
    expect(rows).toHaveLength(2);
    expect(rows.some((m) => m.liveVideo?.state === "live")).toBe(true);
  });

  test("a stream with no picture gives its slot back, and its picture still opens it", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    // A sender sending sound only: no keyframe, so no picture to show.
    for (let i = 0; i < 12; i++) {
      for (const p of packetizer.start())
        receiver.onPacket(SENDER, ROOM, p, now);
      now += 1_000;
      jest.advanceTimersByTime(1_000);
    }
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
    expect(native.cancelRecording).toHaveBeenCalled();
    // Video returns: the stream is not shut out for having been quiet.
    feed(receiver, packetizer, 1, 12_000);
    expect(row(liveVideoRowID(SENDER, streamID))?.liveVideo?.state).toBe(
      "live",
    );
  });

  test("the tail of a stream never followed opens nothing", () => {
    const { receiver } = setup();
    const current = stream();
    for (const p of current.packetizer.start())
      receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, current.packetizer, 1);
    const earlier = new VideoStreamPacketizer(
      Uint8Array.from([9, 9, 9, 9, 9, 9, 9, 9]),
      CONFIG,
      LIVE_VIDEO_QUALITIES.low.fec,
    );
    for (const p of [...earlier.finish(3_000, 0), ...earlier.cancel()]) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    expect(receiver.streamCount).toBe(1);
    expect(
      row(liveVideoRowID(SENDER, current.streamID))?.liveVideo?.state,
    ).toBe("live");
  });

  test("CANCELED takes every segment's row away", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    now += 91_000;
    jest.advanceTimersByTime(1_000);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    feed(receiver, packetizer, 1, 92_000);
    for (const p of packetizer.cancel())
      receiver.onPacket(SENDER, ROOM, p, now);
    const rows = (useChatStore.getState().messages[ROOM] ?? []).filter((m) =>
      m.id.startsWith(liveVideoRowID(SENDER, streamID)),
    );
    expect(rows).toHaveLength(0);
  });

  test("a discard after a resumed segment was let go still takes the earlier rows", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    now += 91_000;
    jest.advanceTimersByTime(1_000);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    // Back with sound only, then quiet: the new segment is let go unseen.
    for (let i = 0; i < 10; i++) {
      for (const p of packetizer.start())
        receiver.onPacket(SENDER, ROOM, p, now);
      now += 1_000;
      jest.advanceTimersByTime(1_000);
    }
    expect(receiver.streamCount).toBe(0);
    for (const p of packetizer.cancel())
      receiver.onPacket(SENDER, ROOM, p, now);
    const rows = (useChatStore.getState().messages[ROOM] ?? []).filter((m) =>
      m.id.startsWith(liveVideoRowID(SENDER, streamID)),
    );
    expect(rows).toHaveLength(0);
  });

  test("a discard arriving after the mesh stopped still takes the rows away", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    receiver.stop();
    for (let i = 0; i < 10; i++) await Promise.resolve();
    expect(row(liveVideoRowID(SENDER, streamID))?.attachment).toBeDefined();
    for (const p of packetizer.cancel())
      receiver.onPacket(SENDER, ROOM, p, now);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
    expect(receiver.streamCount).toBe(0);
    // Over for good: a straggler opens nothing.
    feed(receiver, packetizer, 1, 2_000);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
  });

  test("the sender's file arriving before the first picture ends the stream", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    expect(
      receiver.absorbFinalFile(SENDER, ROOM, streamID, {
        type: "video",
        uri: "file:///cache/airhop_in_final.mp4",
        name: `video_${streamID}.mp4`,
      }),
    ).toBe(false);
    expect(receiver.streamCount).toBe(0);
    // Its late pictures do not add a second row beside the file's.
    feed(receiver, packetizer, 1);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
  });

  test("decoding picks up at a keyframe after the chat was away", () => {
    const { receiver } = setup();
    const { packetizer } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 1);
    expect(native.decodeVideo).not.toHaveBeenCalled();
    watching = ROOM;
    feed(receiver, packetizer, 2, 1_000);
    expect(native.decodeVideo).toHaveBeenCalled();
    // The first unit decoded is the keyframe at 2 s, never a delta before it.
    expect(native.decodeVideo.mock.calls[0][3]).toBe(true);
  });

  test("the sender hears about its packets, back in the chat they came from, until its END", () => {
    const { receiver, reports } = setup();
    const { packetizer } = stream();
    const dm = `dm:${SENDER}`;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, dm, p, now);
    feed(receiver, packetizer, 5, 0, dm);
    expect(reports.length).toBeGreaterThanOrEqual(4);
    expect(reports.every((r) => r.to === SENDER && r.channel === dm)).toBe(
      true,
    );
    expect(reports.some((r) => r.needsKeyframe)).toBe(false);

    for (const p of packetizer.finish(5_000, 5_000)) {
      receiver.onPacket(SENDER, dm, p, now);
    }
    const said = reports.length;
    now += 3_000;
    jest.advanceTimersByTime(3_000);
    expect(reports).toHaveLength(said);
  });

  test("a viewer whose START was lost asks for a keyframe, which brings one", () => {
    const { receiver, reports } = setup();
    const { packetizer, streamID } = stream();
    // Both copies: the stream's own and the one with its first keyframe.
    packetizer.start();
    const lossy = {
      onPacket: (sender: string, room: string, p: Uint8Array, at: number) => {
        if (decodeVideoBurstPacket(p)?.kind === "start") return;
        receiver.onPacket(sender, room, p, at);
      },
    } as LiveVideoReceiver;
    feed(lossy, packetizer, 1.5);
    const id = liveVideoRowID(SENDER, streamID);
    expect(row(id)).toBeUndefined();
    expect(reports.at(-1)?.needsKeyframe).toBe(true);
    feed(receiver, packetizer, 1, 1_500);
    expect(row(id)).toBeDefined();
    const asked = reports.length;
    feed(receiver, packetizer, 1.5, 2_500);
    expect(reports.slice(asked).some((r) => r.needsKeyframe)).toBe(false);
  });

  test("a report never opens a stream here", () => {
    const { receiver } = setup();
    const report = Uint8Array.from([
      1, 2, 3, 4, 5, 6, 7, 8, 0, 0, 5, 1, 0, 0, 0, 1, 0, 1,
    ]);
    expect(decodeVideoBurstPacket(report)?.kind).toBe("feedback");
    receiver.onPacket(SENDER, ROOM, report, now);
    expect(receiver.streamCount).toBe(0);
  });

  test("a surface opened mid-stream asks for a keyframe until one is on its way", () => {
    const { receiver, reports } = setup();
    const { packetizer, streamID } = stream();
    watching = ROOM;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 3.5);
    expect(reports.some((r) => r.needsKeyframe)).toBe(false);
    receiver.noteSurface(`${SENDER}:${streamID}`);
    feed(receiver, packetizer, 0.5, 3_500);
    expect(reports.at(-1)?.needsKeyframe).toBe(true);
    // One arrives, and waits its turn.
    feed(receiver, packetizer, 0.25, 4_000);
    const asked = reports.length;
    feed(receiver, packetizer, 1.5, 4_250);
    expect(reports.length).toBeGreaterThan(asked);
    expect(reports.slice(asked).some((r) => r.needsKeyframe)).toBe(false);
  });

  test("an HEVC stream is decoded and recorded as one, and a change of format is not written over it", () => {
    const { receiver } = setup();
    const config: LiveVideoConfig = { ...CONFIG, videoCodec: "hevc" };
    const { packetizer } = stream(config);
    watching = ROOM;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    feed(receiver, packetizer, 2);
    expect(native.startRecording.mock.calls[0][2]).toBe("hevc");
    expect(native.decodeVideo.mock.calls[0][1]).toBe("hevc");

    // The next START, which each keyframe carries.
    config.videoCodec = "h264";
    native.decodeVideo.mockClear();
    feed(receiver, packetizer, 2, 2_000);
    // Pictures in the old format were still waiting their turn.
    expect(native.decodeVideo.mock.calls[0][1]).toBe("hevc");
    const written = native.appendVideo.mock.calls.length;
    feed(receiver, packetizer, 2, 4_000);
    expect(native.decodeVideo.mock.calls.at(-1)?.[1]).toBe("h264");
    expect(native.appendVideo.mock.calls).toHaveLength(written);
    expect(native.startRecording).toHaveBeenCalledTimes(1);
  });

  // A unit of sound from an Opus sender: 6 packets of 20 ms.
  const opusUnit = Uint8Array.from(
    Array.from({ length: 6 }, () => [2, 0x48, 7]).flat(),
  );

  test("Opus sound is recorded and heard as the AAC native makes of it", async () => {
    const { receiver, played } = setup();
    const { packetizer, streamID } = stream({ ...CONFIG, audioCodec: "opus" });
    let finish: (frames: string[]) => void = () => undefined;
    native.transcodeOpus.mockResolvedValueOnce(["AQ==", "Ag=="]);
    native.transcodeOpus.mockReturnValueOnce(
      new Promise((resolve) => (finish = resolve)),
    );
    watching = ROOM;
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    const sendSound = (ptsMs: number): void => {
      const unit = { track: "audio" as const, keyframe: false, data: opusUnit };
      for (const p of [
        ...packetizer.add({ ...unit, ptsMs }, ptsMs),
        ...packetizer.tick(ptsMs + 200),
      ]) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
    };
    for (const p of packetizer.add(
      {
        track: "video",
        ptsMs: 0,
        keyframe: true,
        data: new Uint8Array(900).fill(7),
      },
      0,
    )) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    sendSound(0);
    await Promise.resolve();
    await Promise.resolve();
    const id = liveVideoRowID(SENDER, streamID);
    expect(native.transcodeOpus).toHaveBeenCalledWith(
      id,
      Array.from({ length: 6 }, () => "SAc="),
    );
    expect(native.appendAudio.mock.calls).toEqual([
      [id, "AQ==", 0],
      [id, "Ag==", 64],
    ]);
    receiver.setAudible(id);
    now += 1_100;
    jest.advanceTimersByTime(20);
    expect(played.length).toBeGreaterThan(0);

    // The last of it is still in native when the stream ends: the recording
    // waits for it.
    sendSound(120);
    for (const p of packetizer.finish(1_200, 1_200)) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    await playOut();
    expect(native.finishRecording).not.toHaveBeenCalled();
    finish(["Aw=="]);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    expect(native.appendAudio.mock.calls.at(-1)).toEqual([id, "Aw==", 128]);
    expect(native.finishRecording).toHaveBeenCalledTimes(1);
    expect(native.releaseOpus).toHaveBeenCalledWith(id);
  });

  test("more Opus than can play waits for one native call at a time, then is dropped", async () => {
    const { receiver } = setup();
    const { packetizer } = stream({ ...CONFIG, audioCodec: "opus" });
    let finish: (frames: string[]) => void = () => undefined;
    native.transcodeOpus.mockReturnValueOnce(
      new Promise((resolve) => (finish = resolve)),
    );
    native.transcodeOpus.mockResolvedValueOnce([]);
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    // 12 s of sound, all at once.
    for (let i = 0; i < 100; i++) {
      for (const p of packetizer.add(
        { track: "audio", ptsMs: i * 120, keyframe: false, data: opusUnit },
        i,
      )) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
    }
    expect(native.transcodeOpus).toHaveBeenCalledTimes(1);
    finish([]);
    for (let i = 0; i < 10; i++) await Promise.resolve();
    expect(native.transcodeOpus).toHaveBeenCalledTimes(2);
    const waited = native.transcodeOpus.mock.calls[1][1] as string[];
    expect(waited.length).toBeGreaterThanOrEqual(250);
    expect(waited.length).toBeLessThan(256);
  });

  test("a phone that cannot decode Opus still shows the picture", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream({ ...CONFIG, audioCodec: "opus" });
    native.transcodeOpus.mockRejectedValue(new Error("OPUS_UNAVAILABLE"));
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    for (let t = 0; t < 1_000; t += 125) {
      for (const p of packetizer.add(
        {
          track: "video",
          ptsMs: t,
          keyframe: t === 0,
          data: new Uint8Array(300).fill(7),
        },
        t,
      )) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
    }
    for (const p of packetizer.add(
      { track: "audio", ptsMs: 0, keyframe: false, data: opusUnit },
      0,
    )) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    for (const p of packetizer.finish(1_000, 1_000)) {
      receiver.onPacket(SENDER, ROOM, p, now);
    }
    await playOut();
    expect(native.transcodeOpus).toHaveBeenCalled();
    expect(native.appendAudio).not.toHaveBeenCalled();
    expect(row(liveVideoRowID(SENDER, streamID))?.attachment?.type).toBe(
      "video",
    );
    native.transcodeOpus.mockReset();
  });

  test("a stream past its byte budget is closed", () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    // 400 KB in one instant, far past 96 KB/s with 3 seconds of burst.
    for (let i = 0; i < 1_200; i++) {
      for (const p of packetizer.add(
        {
          track: "video",
          ptsMs: i,
          keyframe: i === 0,
          data: new Uint8Array(300).fill(1),
        },
        0,
      )) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
    }
    expect(native.releaseDecoder).toHaveBeenCalledWith(`${SENDER}:${streamID}`);
  });

  test("a stream past its byte rate stays ended", () => {
    const { receiver } = setup();
    const { packetizer } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    for (let i = 0; i < 1_200; i++) {
      for (const p of packetizer.add(
        {
          track: "video",
          ptsMs: i,
          keyframe: i === 0,
          data: new Uint8Array(300).fill(1),
        },
        0,
      )) {
        receiver.onPacket(SENDER, ROOM, p, now);
      }
    }
    expect(receiver.streamCount).toBe(0);
    feed(receiver, packetizer, 2, 2_000);
    expect(receiver.streamCount).toBe(0);
  });

  // High over Wi-Fi Aware or LAN is about 60 kB/s, inside the rate, and passes
  // a segment's 24 MiB in about 7 minutes while the sender is still live.
  test("a stream past one segment's total goes on in the next", async () => {
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    // About 80 kB/s, under the rate, so only the total can close it. A copy
    // of a packet counts against the budget as the first did, which spares
    // encoding 24 MiB of parity here.
    const UNIT_MS = 100;
    let t = 0;
    const segmentRows = () =>
      (useChatStore.getState().messages[ROOM] ?? []).filter((m) =>
        m.id.startsWith(liveVideoRowID(SENDER, streamID)),
      );
    while (segmentRows().length < 2 && t < 600_000) {
      const packets = [
        ...packetizer.add(
          {
            track: "video",
            ptsMs: t,
            keyframe: t % 2_000 === 0,
            data: new Uint8Array(600).fill(5),
          },
          t,
        ),
        ...packetizer.tick(t),
      ];
      let bytes = 0;
      for (const p of packets) {
        receiver.onPacket(SENDER, ROOM, p, now);
        bytes += p.length;
      }
      const last = packets.at(-1);
      while (last !== undefined && bytes < 8_000) {
        receiver.onPacket(SENDER, ROOM, last, now);
        bytes += last.length;
      }
      now += UNIT_MS;
      t += UNIT_MS;
      jest.advanceTimersByTime(UNIT_MS);
      await Promise.resolve();
    }
    expect(t).toBeGreaterThan(250_000);
    expect(segmentRows()).toHaveLength(2);
    expect(receiver.streamCount).toBe(1);
  });

  test("live video switched off shows nothing", () => {
    useSettingsStore.setState({ liveVideoEnabled: false });
    const { receiver } = setup();
    const { packetizer, streamID } = stream();
    for (const p of packetizer.start()) receiver.onPacket(SENDER, ROOM, p, now);
    expect(row(liveVideoRowID(SENDER, streamID))).toBeUndefined();
  });

  test("a row left live by a dead process is dropped at start", () => {
    useChatStore.getState().addMessage({
      id: "live-video-stale",
      channel: ROOM,
      senderID: SENDER,
      senderNickname: "alice",
      text: "",
      timestampMs: Date.now(),
      isMine: false,
      liveVideo: {
        streamID: "0102030405060708",
        state: "live",
        startedAtMs: 0,
        width: 144,
        height: 192,
        hasAudio: true,
      },
    });
    setup().receiver.dropStaleRows();
    expect(row("live-video-stale")).toBeUndefined();
  });

  test("partial recordings an earlier process left behind are deleted, and nothing else", () => {
    const earlier = Date.now() - 60_000;
    const later = Date.now() + 60_000;
    const kept = `airhop_in_${earlier}_video_0102030405060708.mp4`;
    useChatStore.getState().addMessage({
      id: "finished-recording",
      channel: ROOM,
      senderID: SENDER,
      senderNickname: "alice",
      text: "",
      timestampMs: Date.now(),
      isMine: false,
      attachment: {
        type: "video",
        uri: `file:///cache/${kept}`,
        name: "video_0102030405060708.mp4",
        mimeType: "video/mp4",
      },
    });
    const received = `airhop_in_${earlier}_video_1112131415161718.mp4`;
    const fromDm = `airhop_in_dm_${earlier}_video_4142434445464748.mp4`;
    const sent = `airhop_${earlier}_video_2122232425262728.mp4`;
    const thisProcess = `airhop_in_${later}_video_3132333435363738.mp4`;
    const photo = `airhop_in_${earlier}_photo.jpg`;
    for (const name of [kept, received, fromDm, sent, thisProcess, photo]) {
      mockCache.add(name);
    }
    try {
      setup().receiver.dropStaleRows();
      expect(mockDeleted.sort()).toEqual([received, fromDm, sent].sort());
    } finally {
      mockCache.clear();
      mockDeleted.length = 0;
    }
  });
});
