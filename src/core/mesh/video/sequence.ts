// 16-bit wire counters, widened so they keep rising past the wrap.

// The unbounded value of a 16-bit wire counter closest to `reference`.
export function expandSequence(value: number, reference: number): number {
  let candidate = reference - (reference & 0xffff) + value;
  if (candidate - reference > 0x8000) candidate -= 0x10000;
  if (reference - candidate > 0x8000) candidate += 0x10000;
  return candidate;
}

// END counts units, not sequences: a count of N means sequences 0 to N - 1.
export function expandCount(count: number, reference: number): number {
  let candidate = reference - (reference & 0xffff) + count;
  if (candidate < reference - 0x8000) candidate += 0x10000;
  return candidate;
}
