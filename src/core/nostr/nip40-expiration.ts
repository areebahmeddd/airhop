// A NIP-40 `expiration` tag value, read as the spec writes it: whole Unix
// seconds in decimal, the `created_at` format. Any other spelling ("1e9",
// "1700003600.5", padded, hex) is no expiry at all, rather than whatever
// `Number` or `parseInt` would make of it.

// Twelve digits reach the year 33658 and keep the milliseconds a safe integer.
const WHOLE_SECONDS = /^\d{1,12}$/;

export function parseNip40ExpirationMs(value: string): number | null {
  return WHOLE_SECONDS.test(value) ? Number(value) * 1000 : null;
}
