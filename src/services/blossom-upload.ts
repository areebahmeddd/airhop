// Puts an opaque blob on a public Blossom server (BUD-02) and returns its URL.
//
// The servers are bitchat-ios's list for encrypted blobs, those it found to
// accept `application/octet-stream`. A server that fails is passed over for
// five minutes, so one that is down costs one upload a timeout, not every one.

import { isRemoteHttpsURL } from "@core/mesh/wire/message-interaction";
import { blossomUploadAuthorization } from "@core/nostr/blossom-auth";
import { remoteMediaNetworkBlock } from "./network-gate";

const SERVERS = [
  "https://nostr.download",
  "https://blossom.ditto.pub",
  "https://blossom.yakihonne.com",
  "https://blossom.data.haus",
] as const;

// bitchat-ios's figures: the request timeout, the cooldown on a failed server,
// and the most of a reply it reads.
const UPLOAD_TIMEOUT_MS = 45_000;
const FAILED_SERVER_COOLDOWN_MS = 5 * 60_000;
const MAX_RESPONSE_CHARS = 64 * 1024;

const cooldownUntil = new Map<string, number>();
const inFlight = new Set<AbortController>();
// Bumped by a cancel, so an upload it interrupted stops rather than moving on
// to the next server.
let generation = 0;

// The URL the blob now lives at, or null once every server has refused it.
export async function uploadBlossomBlob(
  blob: Uint8Array<ArrayBuffer>,
  sha256Hex: string,
): Promise<string | null> {
  const started = generation;
  // Servers cooling down go last rather than not at all: with every server
  // recently failed, trying one still beats refusing outright.
  const now = Date.now();
  const order = [...SERVERS].sort(
    (a, b) =>
      Number((cooldownUntil.get(a) ?? 0) > now) -
      Number((cooldownUntil.get(b) ?? 0) > now),
  );
  for (const server of order) {
    // Re-read before every attempt, as bitchat-ios does: the next server must
    // not be tried in the clear after the internet or Tor switch moved.
    if (started !== generation || remoteMediaNetworkBlock() !== null) {
      return null;
    }
    const controller = new AbortController();
    inFlight.add(controller);
    const timer = setTimeout(() => controller.abort(), UPLOAD_TIMEOUT_MS);
    try {
      const url = await put(server, blob, sha256Hex, controller.signal);
      if (url !== null) {
        cooldownUntil.delete(server);
        return url;
      }
    } catch {
      // Refused, unreachable or timed out.
    } finally {
      clearTimeout(timer);
      inFlight.delete(controller);
    }
    cooldownUntil.set(server, Date.now() + FAILED_SERVER_COOLDOWN_MS);
  }
  return null;
}

// For the panic wipe: whatever is mid-upload stops, and goes nowhere else.
export function cancelBlossomUploads(): void {
  generation += 1;
  for (const controller of inFlight) controller.abort();
  inFlight.clear();
}

async function put(
  server: string,
  blob: Uint8Array<ArrayBuffer>,
  sha256Hex: string,
  signal: AbortSignal,
): Promise<string | null> {
  const response = await fetch(`${server}/upload`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/octet-stream",
      Authorization: blossomUploadAuthorization(
        sha256Hex,
        Math.floor(Date.now() / 1000),
      ),
    },
    body: blob,
    signal,
  });
  if (!response.ok) return null;
  const text = await response.text();
  if (text.length > MAX_RESPONSE_CHARS) return null;
  const json: unknown = JSON.parse(text);
  if (typeof json !== "object" || json === null) return null;
  const { url, sha256 } = json as Record<string, unknown>;
  // The URL goes into a marker the recipient checks by the same host rule, so
  // one it would refuse is a failed upload here rather than a dead card there.
  if (typeof url !== "string" || !isRemoteHttpsURL(url)) return null;
  if (sha256 !== undefined && String(sha256).toLowerCase() !== sha256Hex) {
    return null;
  }
  return url;
}
