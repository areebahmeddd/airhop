// Opus sound in a live stream: a unit is 1 to 6 packets of 20 ms, each behind
// its length byte.
//
// The speaker and the recording take AAC, so native turns the packets into AAC
// frames as one unbroken run. Encoders hold some sound back and senders leave
// silence out, so the moment each frame belongs to is worked out here.

const MAX_PACKETS = 6;
const PACKET_MS = 20;
// One AAC-LC frame: 1024 samples at 16 kHz.
const FRAME_MS = 64;

// Null for a malformed unit, whose packet boundaries cannot be trusted.
export function opusPackets(unit: Uint8Array): Uint8Array[] | null {
  const packets: Uint8Array[] = [];
  let cursor = 0;
  while (cursor < unit.length) {
    const start = cursor + 1;
    const end = start + unit[cursor];
    if (end === start || end > unit.length) return null;
    packets.push(unit.subarray(start, end));
    cursor = end;
  }
  return packets.length >= 1 && packets.length <= MAX_PACKETS ? packets : null;
}

// Stamps the AAC frames that come out with stream time.
export class OpusSoundTimeline {
  // Sound handed to native, and AAC frames taken back, both in order.
  private fedMs = 0;
  private frames = 0;
  // From `fedMs` on, stream time runs `offsetMs` ahead of the sound fed.
  private runs: { fedMs: number; offsetMs: number }[] = [];

  // `packets` of sound captured from `ptsMs` on were handed to native.
  feed(ptsMs: number, packets: number): void {
    const offsetMs = ptsMs - this.fedMs;
    const run = this.runs.at(-1);
    // Less than half a frame off is rounding between units, not silence.
    if (run === undefined || Math.abs(offsetMs - run.offsetMs) > FRAME_MS / 2) {
      this.runs.push({ fedMs: this.fedMs, offsetMs });
    }
    this.fedMs += packets * PACKET_MS;
  }

  // The stream time of the next frame native gave back.
  next(): number {
    const at = this.frames * FRAME_MS;
    this.frames++;
    // A frame belongs to the run its middle falls in.
    while (this.runs.length > 1 && this.runs[1].fedMs <= at + FRAME_MS / 2) {
      this.runs.shift();
    }
    return Math.max(0, at + (this.runs[0]?.offsetMs ?? 0));
  }
}
