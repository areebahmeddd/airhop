// The world every simulated phone lives in: one clock, one timeline, one set of
// fabrics.
//
// The one clock is Jest's fake timers. Every device's OS model, every native
// module, the real mesh-service's own setTimeouts and every fabric schedule
// onto it. Two clocks would let the simulation invent an interleaving that
// hardware cannot produce, and no failure could then be believed.
//
// The timeline is merged because a multi-device bug is not explained by one
// device's log: every device writes into one ordered trace tagged with who it
// was.
//
// A world also pins the two inputs a schedule depends on that nothing above
// would otherwise fix: the wall clock starts at SIM_EPOCH_MS, and Math.random
// (the announce and relay jitter) draws from the seed. What stays random is the
// CSPRNG behind keys, nonces and handshake ephemerals, which no harness may
// replace, so two runs of one seed share a schedule but not their ciphertext.
// Anything keyed on ciphertext (a packet ID, a gossip filter's false positive)
// can still differ between them.

import type { TraceEvent } from "../../harness/os";
import { eventRouter } from "./event-router";
import { Prng } from "./prng";

export interface WorldEvent extends TraceEvent {
  who: string;
}

// The wall clock every world starts at. Any instant would do, so long as it
// never moves.
export const SIM_EPOCH_MS = Date.UTC(2026, 0, 1);

// Modern fake timers hang their clock off the patched setTimeout. Checked
// rather than assumed, because a fabric self-test builds a world under real
// timers, where setting the system time is an error.
function fakeTimersInstalled(): boolean {
  return (
    typeof (globalThis.setTimeout as unknown as { clock?: unknown }).clock ===
    "object"
  );
}

export interface WorldOptions {
  seed?: number;
  // Printed with a failure.
  name?: string;
}

export class World {
  readonly rng: Prng;
  readonly seed: number;
  readonly name: string;
  readonly events: WorldEvent[] = [];

  private nowMs = 0;
  // Things that must be torn down when the scenario ends, newest first.
  private readonly closers: (() => void)[] = [];
  // Frames a fabric has put on a medium and not yet handed over, and how many
  // it has ever scheduled. settle() reads both: a frame in the air is the
  // network still talking, though it writes no trace line until it lands.
  private inFlight = 0;
  private carried = 0;
  private readonly randomSpy: jest.SpyInstance<number, []>;

  constructor(opts: WorldOptions = {}) {
    this.seed = opts.seed ?? 1;
    this.name = opts.name ?? "world";
    this.rng = new Prng(this.seed);
    if (fakeTimersInstalled()) jest.setSystemTime(SIM_EPOCH_MS);
    // A sub-stream of its own, so a scenario drawing from `rng` does not shift
    // every jitter the app draws, and the other way around.
    const jitter = this.rng.fork("math-random");
    this.randomSpy = jest
      .spyOn(Math, "random")
      .mockImplementation(() => jitter.float());
  }

  get now(): number {
    return this.nowMs;
  }

  // A device's OS model reads the time through this rather than counting its
  // own milliseconds.
  readonly clock = (): number => this.nowMs;

  // Epoch milliseconds, which is what a packet timestamp field carries.
  //
  // Distinct from `now`, which is elapsed simulated time and starts at 0. A
  // hand-forged packet stamped with `now` looks decades stale to the receiver's
  // freshness window, so it is dropped for being old and the test passes for
  // the wrong reason. Anything building a packet by hand stamps it with this;
  // app code already does, via Date.now() under the same fake timers.
  readonly wallClock = (): number => Date.now();

  record(who: string, event: TraceEvent): void {
    this.events.push({ ...event, who });
  }

  // A line from the harness itself rather than from a device, so a scenario can
  // narrate what it is doing between steps.
  say(kind: string, detail?: string): void {
    this.events.push({
      atMs: this.nowMs,
      who: "world",
      source: "user",
      kind,
      detail,
    });
  }

  onClose(fn: () => void): void {
    this.closers.push(fn);
  }

  // Hand a frame to the far side after `delayMs`, the way every fabric
  // delivers. Counted here so settle() cannot call a network quiet while a
  // frame is still crossing it.
  carry(delayMs: number, deliver: () => void): void {
    this.inFlight++;
    this.carried++;
    setTimeout(() => {
      this.inFlight--;
      deliver();
    }, delayMs);
  }

  // Step forward, flushing microtasks between steps so promise continuations
  // (every native call is a Promise) land in a realistic order relative to
  // timers rather than all at once at the end.
  //
  // The step size is a trade. Too coarse, and two events a device would have
  // seen milliseconds apart arrive in the same tick, hiding orderings. Too
  // fine, and a long scenario takes too many iterations. 5 ms sits under the
  // shortest thing Airhop schedules, the 8 ms voice relay jitter floor.
  async advance(ms: number, stepMs = 5): Promise<void> {
    let remaining = ms;
    while (remaining > 0) {
      const chunk = Math.min(stepMs, remaining);
      this.nowMs += chunk;
      jest.advanceTimersByTime(chunk);
      await Promise.resolve();
      await Promise.resolve();
      remaining -= chunk;
    }
  }

  // Advance until nothing is left to do, or the budget runs out.
  //
  // "Quiet" means no new trace lines and no frame on any medium. Airhop always
  // has pending timers (announce, gossip, outbox sweep), so waiting for an
  // empty timer queue would never return. Frames count because a delivery
  // writes no trace line: a relay hop or a sync answer would otherwise land
  // after settle() had already called the room converged.
  //
  // The step here is coarser than a precise advance() on purpose.
  // jest.advanceTimersByTime runs every timer due inside the window in the
  // right order either way. The only fidelity given up is the interleaving of
  // promise continuations against timers within one 25 ms slice, which no
  // scenario asserts on, and a crowded room finishes in seconds instead of
  // minutes.
  async settle(budgetMs = 30_000, quietMs = 500): Promise<void> {
    let quietFor = 0;
    let lastCount = this.events.length;
    let lastCarried = this.carried;
    let spent = 0;
    while (spent < budgetMs) {
      await this.advance(50, 25);
      spent += 50;
      const silent =
        this.events.length === lastCount &&
        this.carried === lastCarried &&
        this.inFlight === 0;
      if (silent) {
        quietFor += 50;
        if (quietFor >= quietMs) return;
      } else {
        quietFor = 0;
        lastCount = this.events.length;
        lastCarried = this.carried;
      }
    }
  }

  // Await a promise that can only settle if time passes.
  //
  // Under fake timers a bare `await` on anything that schedules a timeout (a
  // mint round trip, store hydration, a retry backoff) deadlocks: the promise
  // waits for a clock that only advances when somebody asks it to.
  async resolve<T>(promise: Promise<T>, budgetMs = 60_000): Promise<T> {
    let settled = false;
    let value: T | undefined;
    let error: unknown;
    let rejected = false;
    void promise.then(
      (v) => {
        value = v;
        settled = true;
      },
      (e: unknown) => {
        error = e;
        rejected = true;
        settled = true;
      },
    );
    let spent = 0;
    while (!settled && spent < budgetMs) {
      await this.advance(25, 25);
      spent += 25;
    }
    if (!settled) {
      throw new Error(
        `promise did not settle within ${String(budgetMs)}ms of simulated time`,
      );
    }
    if (rejected) throw error;
    return value as T;
  }

  formatTimeline(filter?: (e: WorldEvent) => boolean): string {
    const rows = filter ? this.events.filter(filter) : this.events;
    return rows
      .map((e) => {
        const t = String(e.atMs).padStart(6, " ");
        const who = e.who.padEnd(10, " ");
        const src = e.source.padEnd(7, " ");
        const detail = e.detail !== undefined ? `, ${e.detail}` : "";
        return `${t}ms ${who} ${src} ${e.kind}${detail}`;
      })
      .join("\n");
  }

  // The last N lines, for a soak failure whose timeline runs to tens of
  // thousands of rows.
  formatTail(n = 120): string {
    const rows = this.events.slice(-n);
    return rows
      .map((e) => {
        const t = String(e.atMs).padStart(6, " ");
        const who = e.who.padEnd(10, " ");
        const detail = e.detail !== undefined ? `, ${e.detail}` : "";
        return `${t}ms ${who} ${e.kind}${detail}`;
      })
      .join("\n");
  }

  close(): void {
    for (const fn of this.closers.reverse()) {
      try {
        fn();
      } catch {
        // A teardown that throws must not stop the teardowns after it.
      }
    }
    this.closers.length = 0;
    this.randomSpy.mockRestore();
    // The event router is process-wide (see event-router.ts), so it outlives
    // this world. Clear it, or the next scenario inherits these phones'
    // subscriptions under the same device ids.
    eventRouter().reset();
  }
}
