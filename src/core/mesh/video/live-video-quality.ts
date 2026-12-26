// The sender's presets and the limits around a live stream. The numbers are
// LIVE_VIDEO_V1's, so a stream costs the mesh the same airtime from either
// client.
//
// Dimensions are portrait and multiples of 16, so every hardware H.264 encoder
// takes them without cropping, and the frame rates give evenly spaced pictures
// from a 30 fps camera. Low is about the airtime of a live voice burst and fits
// Bluetooth's budget of 24 packets a second. High needs about 180, so only
// Wi-Fi Aware or the local network carries it. The spec's Medium needs about
// 38, too many for Bluetooth and no better than High over Wi-Fi, so it is not
// sent.

import type { LiveVideoFecPolicy } from "./video-stream-packetizer";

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

// Far apart, since a keyframe costs 10 pictures' airtime: a viewer who joins
// late or loses one asks for its own (live-video-report.ts).
export const KEYFRAME_INTERVAL_SECONDS = 8;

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
    fec: {
      parityRatio: 0.2,
      keyframeParityRatio: 0.3,
      maxSourceShards: 16,
      shardFlushMs: 150,
      blockWindowMs: 600,
    },
  },
  high: {
    name: "high",
    width: 480,
    height: 640,
    fps: 30,
    videoBitrate: 360_000,
    audioBitrate: 24_000,
    fec: {
      parityRatio: 0.15,
      keyframeParityRatio: 0.25,
      maxSourceShards: 32,
      shardFlushMs: 60,
      blockWindowMs: 350,
    },
  },
};

// Packets a second a stream starts at: what the route carries before queues
// build up out of sight, until viewers' reports say otherwise
// (live-video-congestion.ts). Any Bluetooth hop ahead makes it Bluetooth's.
export const BLE_PACKET_BUDGET = 24;
export const WIFI_PACKET_BUDGET = 300;

// The preset for a route: Low with a Bluetooth hop ahead, High without one.
export function liveVideoQualityFor(overBluetooth: boolean): LiveVideoQuality {
  return LIVE_VIDEO_QUALITIES[overBluetooth ? "low" : "high"];
}

// A stream shorter than this is a slip of the thumb: it is canceled, not
// ended, and nothing is recorded.
export const MIN_LIVE_VIDEO_MS = 1_000;
