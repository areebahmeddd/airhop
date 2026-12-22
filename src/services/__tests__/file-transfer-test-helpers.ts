// What the file-transfer suites share: this node's identity, a stand-in for the
// Noise seal, a file big enough to fragment, a service over a scripted
// transport, and a pacer tick.

import { PacketType, type Packet } from "@core/mesh/wire/packet-codec";
import { hexToBytes } from "@noble/hashes/utils.js";
import { FileTransferService } from "../file-transfer-service";

export const IDENTITY = {
  peerID: "aabbccdd00112233",
  signingPrivKey: new Uint8Array(32).fill(7),
};

// Stands in for the Noise seal: a DM attachment only ever leaves sealed.
export const SEAL = (recipientPeerID: string, tlv: Uint8Array): Packet => ({
  type: PacketType.NOISE_ENCRYPTED,
  ttl: 7,
  flags: 0,
  senderID: hexToBytes(IDENTITY.peerID),
  recipientID: hexToBytes(recipientPeerID),
  timestamp: Date.now(),
  signature: new Uint8Array(64),
  payload: tlv,
});

export const META = {
  type: "image" as const,
  name: "photo.jpg",
  mimeType: "image/jpeg",
  durationMs: 0,
};

// Big enough to exceed one full-frame fragment several times over. High-entropy
// fill so the codec's raw-DEFLATE compression can't shrink it into one frame
// (an all-one-byte file would compress away and never fragment).
export const FILE = (() => {
  const f = new Uint8Array(4000);
  for (let i = 0; i < f.length; i++) f[i] = (i * 167 + 13) & 0xff;
  return f;
})();

// The transport answers whether it ACCEPTED the packet, and the pacer waits for
// that answer before offering the next fragment. `accepted` lets a test play a
// radio that is refusing writes, the case where a file can be lost.
export function makeService(accepted = true, usesBleRadio?: () => boolean) {
  const broadcast = jest.fn().mockResolvedValue(accepted);
  const unicast = jest.fn().mockResolvedValue(accepted);
  const service = new FileTransferService(
    IDENTITY,
    broadcast,
    unicast,
    (peerID) => peerID,
    SEAL,
    usesBleRadio,
  );
  return { service, broadcast, unicast };
}

// Fire the pacer's timer, then let the awaited transport answer settle so the
// next tick is scheduled. Advancing fake timers alone only does the first half.
//
// The default clears the widest fragment spacing (30 ms, the broadcast one), so
// it fires whichever of the two the service scheduled. Callers waiting on a
// refusal pass the longer backoff explicitly.
export async function tick(times = 1, ms = 30): Promise<void> {
  for (let i = 0; i < times; i++) {
    jest.advanceTimersByTime(ms);
    await Promise.resolve();
    await Promise.resolve();
  }
}
