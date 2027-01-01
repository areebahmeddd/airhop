// The Bluetooth connection priority a live stream raises (setLiveMediaActive):
// up while one is sent or received here, down once none is. Left up, every
// Bluetooth link keeps the short connection interval and the battery cost
// that comes with it long after the stream ends.
//
// The video module is a stub with no camera, so a stream here is its START
// and its ending, which is all the priority follows.
//
// A stream started over Wi-Fi Aware keeps Wi-Fi's pace while any neighbor is
// still on it, and takes Bluetooth's for the rest of the stream once none is:
// past that, the queues the crowded skip holds near 24 never read as behind
// on Wi-Fi's marks.

jest.mock("react-native/Libraries/EventEmitter/RCTDeviceEventEmitter", () =>
  (
    require("../harness/event-router") as { routerModule: () => unknown }
  ).routerModule(),
);
jest.mock("@bridge/NativeAirhopBLE", () => {
  const shim = require("../../harness/bridge-shim") as { bleBridge: unknown };
  return { __esModule: true, default: shim.bleBridge };
});
jest.mock("@bridge/NativeAirhopWiFi", () => {
  const shim = require("../../harness/bridge-shim") as { wifiBridge: unknown };
  return { __esModule: true, default: shim.wifiBridge };
});
jest.mock("expo-file-system", () =>
  (
    require("../harness/media-fabric") as {
      createExpoFileSystemMock: () => unknown;
    }
  ).createExpoFileSystemMock(),
);
jest.mock("@bridge/NativeAirhopVideo", () => ({
  __esModule: true,
  default: {
    startRecording: () => Promise.resolve(),
    appendVideo: () => undefined,
    appendAudio: () => undefined,
    finishRecording: () => Promise.resolve(null),
    cancelRecording: () => undefined,
    decodeVideo: () => undefined,
    releaseDecoder: () => undefined,
    startEncoding: () => Promise.resolve(),
    stopEncoding: () => Promise.resolve(),
    setBitrate: () => undefined,
    requestKeyframe: () => undefined,
    addListener: () => undefined,
    removeListeners: () => undefined,
  },
}));

import {
  BLE_PACKET_BUDGET,
  LIVE_VIDEO_QUALITIES,
  WIFI_PACKET_BUDGET,
} from "@core/mesh/video/live-video-quality";
import type { LiveVideoSendSession } from "@services/live-video-sender";
import { SimDevice } from "../harness/device";
import { noCrashes } from "../harness/invariants";
import { RadioFabric } from "../harness/radio-fabric";
import { advanceFor, Scenario, waitFor } from "../harness/scenario";
import { WifiFabric } from "../harness/wifi-fabric";

jest.setTimeout(180_000);

let scenario: Scenario | null = null;

beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  scenario?.close();
  scenario = null;
  jest.clearAllTimers();
});

afterAll(() => {
  jest.useRealTimers();
});

const ROOM = "#bluetooth";

interface LiveMesh {
  startLiveVideo: (
    channel: string,
    quality: unknown,
    withAudio: boolean,
    onFailure: () => void,
  ) => Promise<LiveVideoSendSession | null>;
  stopLiveVideo: (canceled: boolean) => Promise<unknown>;
}

function live(device: SimDevice): LiveMesh {
  return device.mesh as unknown as LiveMesh;
}

function priority(device: SimDevice): boolean {
  return (device.native as unknown as { liveMediaActive: boolean })
    .liveMediaActive;
}

test("LM01 a stream raises the Bluetooth priority on both phones, and ending it lowers it", async () => {
  const s = (scenario = new Scenario({
    id: "LM01",
    title: "setLiveMediaActive follows a stream sent and received",
    seed: 1401,
  }));
  const radio = new RadioFabric(s.world);
  const alice = SimDevice.create(s.world, {
    id: "alice",
    platform: "android",
    seedByte: 11,
  });
  const bob = SimDevice.create(s.world, {
    id: "bob",
    platform: "ios",
    seedByte: 22,
  });
  radio.add(alice);
  radio.add(bob);
  s.track(alice, bob);
  alice.launch();
  bob.launch();
  s.check(
    "alice and bob hear each other",
    await waitFor(
      s.world,
      () =>
        alice.peers().includes(bob.peerID) &&
        bob.peers().includes(alice.peerID),
      20_000,
    ),
  );
  s.check(
    "neither has raised it before any stream",
    !priority(alice) && !priority(bob),
  );

  const started = await s.world.resolve(
    live(alice).startLiveVideo(
      ROOM,
      LIVE_VIDEO_QUALITIES.low,
      false,
      () => undefined,
    ),
  );
  s.check("alice went live in the room", started !== null);
  s.check(
    "alice raised it as her stream started",
    await waitFor(s.world, () => priority(alice), 2_000),
  );
  s.check(
    "bob raised it as her stream reached him",
    await waitFor(s.world, () => priority(bob), 5_000),
  );

  // What bob received comes back to her alone, signed and addressed.
  const heard = jest.spyOn(started!, "onReport");
  s.check(
    "bob's report on her stream reached alice",
    await waitFor(
      s.world,
      () => heard.mock.calls.some(([viewer]) => viewer === bob.peerID),
      5_000,
    ),
  );

  await advanceFor(s.world, 2_000);
  await s.world.resolve(live(alice).stopLiveVideo(true));
  s.check("alice lowered it once she stopped", !priority(alice));
  s.check(
    "and bob once her stream ended",
    await waitFor(s.world, () => !priority(bob), 10_000),
  );

  s.expectNone("process health", noCrashes([alice, bob]));
  s.assert();
});

test("LM02 a room stream on Wi-Fi takes Bluetooth's pace only once no neighbor is left on Wi-Fi", async () => {
  const s = (scenario = new Scenario({
    id: "LM02",
    title: "the route budget narrows when the last fast link drops",
    seed: 1402,
  }));
  const radio = new RadioFabric(s.world);
  const wifi = new WifiFabric(s.world);
  const [alice, bob, carol] = ["alice", "bob", "carol"].map((id, i) =>
    SimDevice.create(s.world, {
      id,
      platform: "android",
      seedByte: 31 + i * 13,
    }),
  );
  for (const d of [alice, bob, carol]) {
    radio.add(d);
    wifi.add(d);
  }
  radio.setTopology([["alice", "bob"]]);
  s.track(alice, bob, carol);
  for (const d of [alice, bob, carol]) d.launch();
  wifi.link("alice", "bob");
  s.check(
    "alice and bob hear each other",
    await waitFor(
      s.world,
      () =>
        alice.peers().includes(bob.peerID) &&
        bob.peers().includes(alice.peerID),
      30_000,
    ),
  );

  const session = await s.world.resolve(
    live(alice).startLiveVideo(
      ROOM,
      LIVE_VIDEO_QUALITIES.high,
      false,
      () => undefined,
    ),
  );
  s.check("alice went live in the room", session !== null);
  s.check(
    "paced to Wi-Fi while bob is on it",
    session?.summary().packetRate === WIFI_PACKET_BUDGET,
  );

  // A newcomer on Bluetooth alone is passed by when crowded, while the viewer
  // on Wi-Fi keeps the pace.
  radio.setTopology([
    ["alice", "bob"],
    ["alice", "carol"],
  ]);
  s.check(
    "carol joins alice over Bluetooth alone",
    await waitFor(s.world, () => alice.peers().includes(carol.peerID), 30_000),
  );
  await advanceFor(s.world, 2_000);
  s.check(
    "the stream keeps Wi-Fi's pace beside her",
    session?.summary().packetRate === WIFI_PACKET_BUDGET,
  );

  wifi.unlink("alice", "bob");
  s.check(
    "with Wi-Fi gone it takes Bluetooth's",
    await waitFor(
      s.world,
      () => session?.summary().packetRate === BLE_PACKET_BUDGET,
      2_000,
    ),
  );
  wifi.link("alice", "bob");
  await advanceFor(s.world, 5_000);
  s.check(
    "and keeps it once Wi-Fi is back",
    session?.summary().packetRate === BLE_PACKET_BUDGET,
  );

  await s.world.resolve(live(alice).stopLiveVideo(true));
  s.expectNone("process health", noCrashes([alice, bob, carol]));
  s.assert();
});
