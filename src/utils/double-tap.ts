const DOUBLE_TAP_GAP_MS = 300;

// Takes the touches' own timestamps, which a busy JS thread cannot skew. A
// keyboard or screen reader press has none, so it never counts.
export function isDoubleTap(
  firstMs: number | undefined,
  secondMs: number | undefined,
): boolean {
  if (firstMs === undefined || secondMs === undefined) return false;
  return secondMs - firstMs <= DOUBLE_TAP_GAP_MS;
}
