// The sender's presets and the limits around a live stream. The numbers are
// LIVE_VIDEO_V1's, so a stream costs the mesh the same airtime from either
// client.
//
// Dimensions are portrait and multiples of 16, so every hardware H.264 encoder
// takes them without cropping. Low is about the airtime of a live voice burst
// and fits Bluetooth's budget of 24 packets a second. High needs about 180, so
// only Wi-Fi Aware or the local network carries it. The spec's Medium needs
// about 38, too many for Bluetooth and no better than High over Wi-Fi, so it is
// not sent.

import { fecPolicy, type LiveVideoFecPolicy } from "./video-stream-packetizer";

export type LiveVideoQualityName = "low" | "high";

export interface LiveVideoQuality {
  name: LiveVideoQualityName;
  width: number;
  height: number;
  fps: number;
  // Bits per second.
  videoBitrate: number;
  audioBitrate: number;
  fec: LiveVideoFecPolicy;
}

// The longest a late viewer waits for a picture, and the longest a loss
// freezes one.
export const KEYFRAME_INTERVAL_SECONDS = 2;

export const LIVE_VIDEO_QUALITIES: Record<
  LiveVideoQualityName,
  LiveVideoQuality
> = {
  low: {
    name: "low",
    width: 144,
    height: 192,
    fps: 8,
    videoBitrate: 18_000,
    audioBitrate: 12_000,
    fec: { ...fecPolicy(0.2, 0.4), blockWindowMs: 600 },
  },
  high: {
    name: "high",
    width: 480,
    height: 640,
    fps: 24,
    videoBitrate: 360_000,
    audioBitrate: 24_000,
    fec: { ...fecPolicy(0.15, 0.3), maxSourceShards: 32 },
  },
};

// Packets a second a route carries before queues build up out of sight. The
// sender paces to the lower of this and what the preset needs. A stream with
// any Bluetooth hop ahead of it is held to Bluetooth's.
export const BLE_PACKET_BUDGET = 24;
export const WIFI_PACKET_BUDGET = 300;

// The preset for a route: Low with a Bluetooth hop ahead, High without one.
export function liveVideoQualityFor(overBluetooth: boolean): LiveVideoQuality {
  return LIVE_VIDEO_QUALITIES[overBluetooth ? "low" : "high"];
}

// A stream shorter than this is a slip of the thumb: it is canceled, not
// ended, and nothing is recorded.
export const MIN_LIVE_VIDEO_MS = 1_000;
