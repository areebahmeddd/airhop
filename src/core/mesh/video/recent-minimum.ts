// The smallest value of the window being filled and the one before it: one to
// two windows of history for the cost of two numbers.

export class RecentMinimum {
  private windowStartMs: number | null = null;
  private current = Infinity;
  private previous = Infinity;

  constructor(private readonly windowMs: number) {}

  // Null before the first value.
  get value(): number | null {
    const min = Math.min(this.current, this.previous);
    return min === Infinity ? null : min;
  }

  add(value: number, nowMs: number): void {
    this.windowStartMs ??= nowMs;
    const age = nowMs - this.windowStartMs;
    if (age >= this.windowMs) {
      this.previous = age >= 2 * this.windowMs ? Infinity : this.current;
      this.current = Infinity;
      this.windowStartMs = nowMs;
    }
    this.current = Math.min(this.current, value);
  }
}
