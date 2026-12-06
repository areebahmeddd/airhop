// The receive side of push-to-talk: the VoicePlayer's jitter buffer, who holds
// the floor, and the inbound caps, all against a mock AudioPlaybackBackend.

import type { Packet } from "../../wire/packet-codec";
import { Flags, PacketType } from "../../wire/packet-codec";
import {
  encodeBurstCanceled,
  encodeBurstData,
  encodeBurstEnd,
  encodeBurstStart,
  VoiceCodec,
} from "../voice-capture";
import { VoicePlayer, type AudioPlaybackBackend } from "../voice-player";

// Every VoicePlayer a test builds is tracked and closed afterwards.
//
// A VoiceSession holds two live timers (the jitter-buffer flush and the session
// timeout). Left open they outlive the test, and Jest reports "a worker process
// has failed to exit gracefully" for this whole directory.
const openPlayers: { close: () => void }[] = [];

function track<T extends { close: () => void }>(player: T): T {
  openPlayers.push(player);
  return player;
}

afterEach(() => {
  for (const player of openPlayers) player.close();
  openPlayers.length = 0;
});

// burstID seeded from a small integer for deterministic test sessions.
function burstID(seed: number): Uint8Array {
  return new Uint8Array(8).fill(seed);
}

function makeStartPacket(seed: number): Packet {
  return {
    type: PacketType.VOICE_FRAME,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: new Uint8Array(8),
    recipientID: new Uint8Array(8),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: encodeBurstStart(burstID(seed), VoiceCodec.AAC_LC_16KHZ_MONO),
  };
}

function makeCanceledPacket(seed: number): Packet {
  return {
    type: PacketType.VOICE_FRAME,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: new Uint8Array(8),
    recipientID: new Uint8Array(8),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: encodeBurstCanceled(burstID(seed), 9),
  };
}

function makeEndPacket(seed: number, seq: number): Packet {
  return {
    type: PacketType.VOICE_FRAME,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: new Uint8Array(8),
    recipientID: new Uint8Array(8),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: encodeBurstEnd(burstID(seed), seq, seq - 1, (seq - 1) * 64),
  };
}

function makeDataPacket(seed: number, seq: number, data?: Uint8Array): Packet {
  const frames = [data ?? new Uint8Array([seq & 0xff])];
  return {
    type: PacketType.VOICE_FRAME,
    ttl: 7,
    flags: Flags.SIGNED,
    senderID: new Uint8Array(8),
    recipientID: new Uint8Array(8),
    timestamp: Date.now(),
    signature: new Uint8Array(64),
    payload: encodeBurstData(burstID(seed), seq, frames),
  };
}

// A talker who walks out of range mid-sentence sends no END and no CANCELED:
// the packets simply stop. Nothing arrives to notice that by, so the player's
// own timeout is the only thing that ends the burst, and it has to say so, or
// the screen keeps naming somebody who stopped talking seconds ago. The timeout
// matches bitchat's so both give up together.
describe("a talker who stops without saying so", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("is dropped on the player's own clock, and the floor is reported free", () => {
    const changes: number[] = [];
    const player = track(
      new VoicePlayer(
        {
          playFrames: () => Promise.resolve(),
          finishSession: () => undefined,
          stopSession: () => undefined,
        },
        () => changes.push(player.activeSessions.length),
      ),
    );

    player.handlePacket(makeStartPacket(1), "peer1");
    player.handlePacket(makeDataPacket(1, 1), "peer1");
    jest.advanceTimersByTime(400); // past the jitter buffer, still talking
    expect(player.activeSessions).toHaveLength(1);
    expect(changes).toHaveLength(0);

    // They walk off. No END, no CANCELED, just silence.
    jest.advanceTimersByTime(3_000);
    expect(player.activeSessions).toHaveLength(0);
    // And somebody was told, rather than the burst quietly disappearing from a
    // list nothing re-reads.
    expect(changes).toEqual([0]);
  });
});

describe("VoicePlayer", () => {
  let playedFrames: Uint8Array[][];
  let backend: AudioPlaybackBackend;

  beforeEach(() => {
    playedFrames = [];
    backend = {
      playFrames: async (_burstIDHex, _codec, frames) => {
        playedFrames.push(frames);
      },
      finishSession: () => undefined,
      stopSession: () => undefined,
    };
  });

  it("creates a session on first (START) packet", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "peerA");
    expect(player.activeSessions).toHaveLength(1);
    expect(player.activeSessions[0].senderPeerID).toBe("peerA");
    player.close();
  });

  it("creates separate sessions for different senders", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "peerA");
    player.handlePacket(makeStartPacket(2), "peerB");
    expect(player.activeSessions).toHaveLength(2);
    player.close();
  });

  it("opens a session from DATA when the START was missed", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeDataPacket(1, 1), "peerA");
    expect(player.activeSessions).toHaveLength(1);
    player.close();
  });

  it("ignores packets with invalid payload", () => {
    const player = track(new VoicePlayer(backend));
    const badPkt: Packet = {
      type: PacketType.VOICE_FRAME,
      ttl: 7,
      flags: Flags.SIGNED,
      senderID: new Uint8Array(8),
      recipientID: new Uint8Array(8),
      timestamp: 0,
      signature: new Uint8Array(64),
      payload: new Uint8Array(3), // too short
    };
    expect(() => player.handlePacket(badPkt, "peerX")).not.toThrow();
    expect(player.activeSessions).toHaveLength(0);
    player.close();
  });

  it("closes all sessions on player.close()", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "peerA");
    player.handlePacket(makeStartPacket(2), "peerB");
    expect(player.activeSessions).toHaveLength(2);
    player.close();
    expect(player.activeSessions).toHaveLength(0);
  });

  it("does not create a new session for the same sender+burstID", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(42), "peerA");
    player.handlePacket(makeDataPacket(42, 1), "peerA");
    player.handlePacket(makeDataPacket(42, 2), "peerA");
    expect(player.activeSessions).toHaveLength(1);
    player.close();
  });
});

describe("VoicePlayer resource caps", () => {
  // A room where a lot of people talk at once must not grow a jitter buffer per
  // talker without limit. Only one burst can be making sound anyway.
  it("evicts the oldest burst past the concurrency cap", () => {
    const player = track(
      new VoicePlayer({
        playFrames: () => Promise.resolve(),
        finishSession: () => undefined,
        stopSession: () => undefined,
      }),
    );

    for (let i = 0; i < 12; i++) {
      const burstID = new Uint8Array(8).fill(i + 1);
      player.handlePacket(
        {
          type: PacketType.VOICE_FRAME,
          ttl: 7,
          flags: Flags.SIGNED,
          senderID: new Uint8Array(8).fill(i + 1),
          recipientID: new Uint8Array(8),
          timestamp: Date.now(),
          signature: new Uint8Array(64),
          payload: encodeBurstStart(burstID, VoiceCodec.AAC_LC_16KHZ_MONO),
        },
        `peer${String(i)}`,
      );
    }

    // Twelve talkers against a cap of 8: the first four are gone.
    expect(player.activeSessions.map((s) => s.senderPeerID)).toEqual(
      Array.from({ length: 8 }, (_, i) => `peer${String(i + 4)}`),
    );
    player.close();
  });
});

// The inbound ceilings that stop one talker holding the floor indefinitely,
// bitchat's limits.
describe("VoicePlayer inbound burst caps", () => {
  function makeBackend(): AudioPlaybackBackend {
    return {
      playFrames: async () => {
        // Discarded: these tests assert session lifecycle, not audio.
      },
      finishSession: () => {
        // No-op.
      },
      stopSession: () => {
        // No-op.
      },
    };
  }

  it("cuts off a burst that exceeds the per-second rate", () => {
    const player = track(new VoicePlayer(makeBackend()));
    player.handlePacket(makeStartPacket(1), "aabbccdd00112233");
    expect(player.activeSessions).toHaveLength(1);

    // 6 kB/s with 2 s of startup slack means about 12 kB is the most a brand-new
    // burst may deliver. Firing 30 kB of well-formed packets back to back is
    // not speech, it is someone holding the floor.
    for (let seq = 1; seq <= 200; seq++) {
      player.handlePacket(
        makeDataPacket(1, seq, new Uint8Array(150)),
        "aabbccdd00112233",
      );
    }

    expect(player.activeSessions).toHaveLength(0);
  });

  it("keeps a burst arriving at a plausible speech rate", () => {
    const player = track(new VoicePlayer(makeBackend()));
    player.handlePacket(makeStartPacket(2), "aabbccdd00112233");

    // Real speech is about 2 kB/s; a few hundred bytes per packet is normal.
    for (let seq = 1; seq <= 10; seq++) {
      player.handlePacket(
        makeDataPacket(2, seq, new Uint8Array(200)),
        "aabbccdd00112233",
      );
    }

    expect(player.activeSessions).toHaveLength(1);
  });

  it("does not hand a cut-off burst a fresh budget", () => {
    // Tearing the session down frees the slot. If the NEXT packet of the same
    // flood could open a replacement with its byte count back at zero, a peer
    // could stream forever, one cap at a time.
    const player = track(new VoicePlayer(makeBackend()));
    player.handlePacket(makeStartPacket(3), "aabbccdd00112233");
    for (let seq = 1; seq <= 200; seq++) {
      player.handlePacket(
        makeDataPacket(3, seq, new Uint8Array(150)),
        "aabbccdd00112233",
      );
    }
    expect(player.activeSessions).toHaveLength(0);

    // More of the same burst must NOT reopen it.
    for (let seq = 201; seq <= 260; seq++) {
      player.handlePacket(
        makeDataPacket(3, seq, new Uint8Array(150)),
        "aabbccdd00112233",
      );
    }
    expect(player.activeSessions).toHaveLength(0);

    // A genuinely new burst from the same peer is unaffected: a burst is
    // identified by 8 random bytes, so this is a different conversation.
    player.handlePacket(makeStartPacket(4), "aabbccdd00112233");
    expect(player.activeSessions).toHaveLength(1);
  });
});

// Three people in a room, two of them talking. There is one speaker, so only
// one of them can be heard; the question is whether the third person hears one
// voice cleanly or two voices shredding each other.
describe("two people talking at once", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  function playerWithLog(): {
    player: VoicePlayer;
    played: string[];
    finished: string[];
    stopped: string[];
  } {
    const played: string[] = [];
    const finished: string[] = [];
    const stopped: string[] = [];
    const player = track(
      new VoicePlayer({
        playFrames: (burstIDHex) => {
          played.push(burstIDHex);
          return Promise.resolve();
        },
        finishSession: (burstIDHex) => {
          finished.push(burstIDHex);
        },
        stopSession: (burstIDHex) => {
          stopped.push(burstIDHex);
        },
      }),
    );
    return { player, played, finished, stopped };
  }

  // The hex spelling of burstID(seed): eight copies of the same byte.
  const hex = (seed: number): string =>
    seed.toString(16).padStart(2, "0").repeat(8);

  it("plays only the first talker, and keeps counting both", () => {
    const { player, played } = playerWithLog();

    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(400);

    // Bob keys up while Alice still has the floor.
    player.handlePacket(makeStartPacket(2), "bob");
    for (let seq = 1; seq <= 5; seq++) {
      player.handlePacket(makeDataPacket(2, seq), "bob");
      player.handlePacket(makeDataPacket(1, seq + 1), "alice");
      jest.advanceTimersByTime(400);
    }

    // Every batch that reached the speaker was Alice's. Bob never took it away
    // from her mid-sentence, which would make both unintelligible.
    expect(played.length).toBeGreaterThan(0);
    expect(new Set(played)).toEqual(new Set([hex(1)]));
    // Both are still talkers: the banner says two people are speaking, and
    // Bob's voice note still arrives afterwards.
    expect(player.activeSessions).toHaveLength(2);
  });

  it("hands the floor to whoever is still talking when the first stops", () => {
    const { player, played } = playerWithLog();

    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    player.handlePacket(makeStartPacket(2), "bob");
    player.handlePacket(makeDataPacket(2, 1), "bob");
    jest.advanceTimersByTime(400);
    expect(new Set(played)).toEqual(new Set([hex(1)]));

    // Alice stops. Bob talks through her silence, so his session stays open
    // while hers ages out on the idle timeout.
    let bobSeq = 2;
    for (let i = 0; i < 10; i++) {
      player.handlePacket(makeDataPacket(2, bobSeq++), "bob");
      jest.advanceTimersByTime(400);
    }

    expect(player.activeSessions).toHaveLength(1);
    expect(played).toContain(hex(2));
  });

  it("silences a retracted burst instead of letting its tail play out", () => {
    const { player, finished, stopped } = playerWithLog();

    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(400);

    player.handlePacket(makeCanceledPacket(1), "alice");
    // Up to two seconds of what she took back can still be queued in the audio
    // pipeline; stopping the session is what stops it being heard.
    expect(stopped).toEqual([hex(1)]);
    expect(finished).toEqual([]);
    expect(player.activeSessions).toHaveLength(0);
  });

  it("lets an ended burst's tail play out rather than cutting it off", () => {
    // The speaker trails arrival by about the jitter window, and the talker's
    // last DATA and END leave together, so when END lands the last syllable is
    // still queued. Stopping there loses it on every burst.
    const log: string[] = [];
    const player = track(
      new VoicePlayer({
        playFrames: (_burstIDHex, _codec, frames) => {
          log.push(`play ${String(frames[0][0])}`);
          return Promise.resolve();
        },
        finishSession: () => log.push("finish"),
        stopSession: () => log.push("stop"),
      }),
    );

    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(400);
    player.handlePacket(makeDataPacket(1, 2), "alice");
    player.handlePacket(makeEndPacket(1, 3), "alice");

    expect(log).toEqual(["play 1", "play 2", "finish"]);
    expect(player.activeSessions).toHaveLength(0);
  });

  it("lets a burst that went quiet play out too", () => {
    const { player, finished, stopped } = playerWithLog();

    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(3_500);

    expect(finished).toEqual([hex(1)]);
    expect(stopped).toEqual([]);
  });
});

// Live audio has to keep flowing through the ordinary losses of a mesh: one
// dropped packet, or somebody walking into range mid-sentence.
describe("live playback through gaps", () => {
  let played: number[][];
  let backend: AudioPlaybackBackend;

  beforeEach(() => {
    jest.useFakeTimers();
    played = [];
    backend = {
      playFrames: (_burstIDHex, _codec, frames) => {
        played.push(frames.map((f) => f[0]));
        return Promise.resolve();
      },
      finishSession: () => undefined,
      stopSession: () => undefined,
    };
  });
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("skips a lost packet after one jitter window instead of stalling", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "peerA");
    player.handlePacket(makeDataPacket(1, 1), "peerA");
    player.handlePacket(makeDataPacket(1, 2), "peerA");
    jest.advanceTimersByTime(400);
    expect(played.flat()).toEqual([1, 2]);

    // Seq 3 is lost; 4 and 5 arrive and are held for a window, then played.
    player.handlePacket(makeDataPacket(1, 4), "peerA");
    player.handlePacket(makeDataPacket(1, 5), "peerA");
    jest.advanceTimersByTime(100);
    expect(played.flat()).toEqual([1, 2]);
    jest.advanceTimersByTime(300);
    expect(played.flat()).toEqual([1, 2, 4, 5]);

    // The straggler is behind the playhead now, so it is dropped rather than
    // played out of order.
    player.handlePacket(makeDataPacket(1, 3), "peerA");
    jest.advanceTimersByTime(400);
    expect(played.flat()).toEqual([1, 2, 4, 5]);
    expect(player.activeSessions).toHaveLength(1);
  });

  it("plays a burst joined mid-sentence, in order", () => {
    const player = track(new VoicePlayer(backend));
    // No START, and the first packet heard is seq 41, with 40 reordered behind.
    player.handlePacket(makeDataPacket(1, 41), "peerA");
    player.handlePacket(makeDataPacket(1, 40), "peerA");
    jest.advanceTimersByTime(400);
    expect(played.flat()).toEqual([40, 41]);

    player.handlePacket(makeDataPacket(1, 42), "peerA");
    jest.advanceTimersByTime(10);
    expect(played.flat()).toEqual([40, 41, 42]);
  });

  it("orders across the 16-bit sequence wrap", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeDataPacket(1, 0x0000), "peerA");
    player.handlePacket(makeDataPacket(1, 0xffff), "peerA");
    jest.advanceTimersByTime(400);
    expect(played.flat()).toEqual([0xff, 0x00]);
    player.handlePacket(makeDataPacket(1, 0x0001), "peerA");
    jest.advanceTimersByTime(10);
    expect(played.flat()).toEqual([0xff, 0x00, 0x01]);
  });
});

// The talker's last DATA and END leave in one tick, and every relay hop
// jitters each packet on its own, so END often lands first. And CANCELED is
// repeated, so stray copies of a retracted burst keep arriving after it.
describe("packets after a burst is closed", () => {
  let log: string[];
  let backend: AudioPlaybackBackend;

  beforeEach(() => {
    jest.useFakeTimers();
    log = [];
    backend = {
      playFrames: (_burstIDHex, _codec, frames) => {
        log.push(`play ${frames.map((f) => String(f[0])).join(",")}`);
        return Promise.resolve();
      },
      finishSession: () => log.push("finish"),
      stopSession: () => log.push("stop"),
    };
  });
  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it("waits for the DATA an early END counts, then finishes with it", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    player.handlePacket(makeDataPacket(1, 2), "alice");
    jest.advanceTimersByTime(400);
    expect(log).toEqual(["play 1,2"]);

    // END counts three DATA packets; the third is still on its way.
    player.handlePacket(makeEndPacket(1, 4), "alice");
    expect(log).toEqual(["play 1,2"]);
    expect(player.activeSessions).toHaveLength(1);

    player.handlePacket(makeDataPacket(1, 3), "alice");
    expect(log).toEqual(["play 1,2", "play 3", "finish"]);
    expect(player.activeSessions).toHaveLength(0);

    // Nothing reopens it, and no talker comes back.
    jest.advanceTimersByTime(3_500);
    expect(log).toEqual(["play 1,2", "play 3", "finish"]);
    expect(player.activeSessions).toHaveLength(0);
  });

  it("gives up on a missing DATA after the grace, and a later copy opens nothing", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    player.handlePacket(makeDataPacket(1, 2), "alice");
    jest.advanceTimersByTime(400);
    player.handlePacket(makeEndPacket(1, 4), "alice");

    jest.advanceTimersByTime(499);
    expect(log).toEqual(["play 1,2"]);
    jest.advanceTimersByTime(1);
    expect(log).toEqual(["play 1,2", "finish"]);
    expect(player.activeSessions).toHaveLength(0);

    player.handlePacket(makeDataPacket(1, 3), "alice");
    jest.advanceTimersByTime(400);
    expect(log).toEqual(["play 1,2", "finish"]);
    expect(player.activeSessions).toHaveLength(0);
  });

  it("never plays DATA that arrives after CANCELED", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeStartPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(400);
    player.handlePacket(makeCanceledPacket(1), "alice");
    expect(log).toEqual(["play 1", "stop"]);

    // A straggler of the retracted burst, and a repeat of its CANCELED.
    player.handlePacket(makeDataPacket(1, 2), "alice");
    player.handlePacket(makeCanceledPacket(1), "alice");
    jest.advanceTimersByTime(400);
    expect(log).toEqual(["play 1", "stop"]);
    expect(player.activeSessions).toHaveLength(0);
  });

  it("never plays DATA of a burst whose CANCELED came first", () => {
    const player = track(new VoicePlayer(backend));
    player.handlePacket(makeCanceledPacket(1), "alice");
    player.handlePacket(makeDataPacket(1, 1), "alice");
    jest.advanceTimersByTime(400);
    expect(log).toEqual([]);
    expect(player.activeSessions).toHaveLength(0);
  });
});

// A group burst rides a member's Noise session, never a public VOICE_FRAME.
// bitchat-ios drops one that arrives broadcast, and so does the player.
describe("group-scoped bursts", () => {
  const groupID = new Uint8Array(16).fill(0x5a);
  const backend: AudioPlaybackBackend = {
    playFrames: () => Promise.resolve(),
    finishSession: () => undefined,
    stopSession: () => undefined,
  };

  it("are refused on the public path", () => {
    const player = track(new VoicePlayer(backend));
    const packet = makeStartPacket(1);
    packet.payload = encodeBurstStart(
      burstID(1),
      VoiceCodec.AAC_LC_16KHZ_MONO,
      groupID,
    );
    player.handlePacket(packet, "peer1");
    expect(player.activeSessions).toHaveLength(0);
  });

  it("open a session when handed over sealed", () => {
    const player = track(new VoicePlayer(backend));
    player.handleBurstPayload(
      encodeBurstStart(burstID(1), VoiceCodec.AAC_LC_16KHZ_MONO, groupID),
      "peer1",
    );
    expect(player.activeSessions).toHaveLength(1);
  });
});
