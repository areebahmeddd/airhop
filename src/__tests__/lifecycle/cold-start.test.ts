// What happens between tapping the icon and having a mesh: permissions, the
// radios and the choices a launch restores, then what launch reads from the
// keychain and what it refuses to boot.
//
// Every check asserts what a CORRECT app does. The traces printed on failure
// say why, and are worth reading when one goes red.

jest.mock("expo-location", () => ({}));
jest.mock("@bridge/NativeAirhopBLE", () => ({
  __esModule: true,
  get default() {
    return require("../harness/bridge-shim").bleBridge;
  },
}));
jest.mock("@bridge/NativeAirhopWiFi", () => ({
  __esModule: true,
  get default() {
    return require("../harness/bridge-shim").wifiBridge;
  },
}));

const mockStartTor = jest.fn(() => Promise.resolve());
const mockHoldRoute = jest.fn(() => Promise.resolve());
jest.mock("@bridge/NativeAirhopTor", () => ({
  __esModule: true,
  default: {
    startTor: () => mockStartTor(),
    holdRoute: () => mockHoldRoute(),
    stopTor: () => Promise.resolve(),
    setAppForeground: () => Promise.resolve(),
    getTorStatus: () =>
      Promise.resolve({
        isReady: false,
        isStarting: false,
        port: 0,
        progress: 0,
        bootstrapSummary: "",
      }),
    awaitTorReady: () => Promise.resolve(false),
  },
  subscribeTorStatus: () => null,
}));

import {
  generateIdentity,
  type Identity,
  loadIdentity,
  saveIdentity,
} from "@core/crypto/identity";
import { KEYCHAIN_ITEMS, writeSecret } from "@core/crypto/keychain";
import { markInstallHadIdentity } from "@services/install-marker";
import {
  IDENTITY_LOAD_TIMEOUT_MS,
  planLaunch,
  readLaunchIdentity,
} from "@services/launch-identity";
import { getMeshService } from "@services/mesh-service";
import { panicWipe } from "@services/panic-wipe";
import { applyPresence } from "@services/presence-service";
import {
  clearCondemnedIdentity,
  isIdentityCondemned,
} from "@services/wipe-marker";
import { computeMeshBanners, useMeshStateStore } from "@store/mesh-state-store";
import * as mmkv from "@store/mmkv";
import { getStorage } from "@store/mmkv";
import { usePeerStore } from "@store/peer-store";
import { useSettingsStore } from "@store/settings-store";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { AndroidBleModule } from "../harness/android-native";
import { AppShell } from "../harness/app-shell";
import { installNativeBle, installNativeWifi } from "../harness/bridge-shim";
import { IosBleModule } from "../harness/ios-native";
import { installOfflineWebSocket } from "../harness/offline-socket";
import { DeviceOS } from "../harness/os";
import { resetMeshStores } from "../harness/reset-mesh-stores";
import { Verdict } from "../harness/verdict";

installOfflineWebSocket();

// How long a fresh grant takes to become effective in the Bluetooth stack (see
// permissionSettleMs in os.ts). bitchat-android waits a flat 1000ms for it;
// Airhop retries until the stack accepts instead, which is correct on a slow
// device and instant on a fast one.
const REAL_GRANT_SETTLE_MS = 600;

// A phone with working Wi-Fi Aware. Without one the shim answers as a phone
// that has none, so a scenario only gets the fast path by asking for it.
function installWorkingWifiAware(): void {
  installNativeWifi({
    startWiFi: async () => undefined,
    stopWiFi: async () => undefined,
    writeToWiFiLink: async () => undefined,
    addListener: () => undefined,
    removeListeners: () => undefined,
  });
}

// The banner the Mesh tab would be showing right now, if any.
function currentBlockerBanner(): { key: string; action?: string } | null {
  const s = useMeshStateStore.getState();
  const banners = computeMeshBanners({
    presenceStatus: s.presenceStatus,
    bleBlocker: s.bleBlocker,
    locationGranted: s.locationGranted,
    nostrConnected: s.nostrConnected,
    torActive: s.torActive,
    gatewayEnabled: useSettingsStore.getState().gatewayEnabled,
    bridgeActive: s.bridgeActive,
    bridgePeopleAcross: s.bridgePeopleAcross,
    internetEnabled: useSettingsStore.getState().internetEnabled,
    peerCount: usePeerStore.getState().peers.size,
  });
  const blocked = banners.find((b) => b.key.startsWith("ble-"));
  if (blocked === undefined) return null;
  return { key: blocked.key, action: blocked.action?.kind };
}

function androidDevice(os: DeviceOS): AndroidBleModule {
  const native = new AndroidBleModule(os);
  installNativeBle(native);
  // RN calls initialize() once the catalyst instance exists. Constructing the
  // module registers nothing on its own.
  native.initialize();
  return native;
}

describe("cold start and permissions", () => {
  let app: AppShell | null = null;
  let androidOS: { restore: () => void } | null = null;

  beforeEach(() => {
    jest.useFakeTimers();
    resetMeshStores();
  });

  afterEach(() => {
    app?.teardown();
    app = null;
    androidOS?.restore();
    androidOS = null;
    installNativeBle(null);
    installNativeWifi(null);
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  test("S01 first install, all permissions granted, real grant latency", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      permissionSettleMs: REAL_GRANT_SETTLE_MS,
    });
    const v = new Verdict(
      "S01",
      "first install, everything allowed, stack honors the grant 600ms later",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(5000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check("scanning is running after the grant settles", native.scanning);
    v.check(
      "advertising is running after the grant settles",
      native.advertising,
    );
    v.check(
      "no blocker banner over a working mesh",
      currentBlockerBanner() === null,
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      "the background service is up so the mesh survives backgrounding",
      os.foregroundServiceRunning,
    );
    v.assert();
  });

  // The return lands before the grant has reached the Bluetooth stack, so the
  // resume's first start is refused and only the retry brings the radios up.
  test("S02 first install, BLE denied once, granted later in Settings", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      permissionSettleMs: REAL_GRANT_SETTLE_MS,
    });
    const v = new Verdict(
      "S02",
      "denied once, granted in Settings, back before the grant settles",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os, answer: () => "denied" });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(500);

    v.check(
      "the banner names the missing permission and offers a way to fix it",
      currentBlockerBanner()?.key === "ble-permission" &&
        currentBlockerBanner()?.action === "open-app-settings",
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      "a re-askable denial does not also throw a modal at the user",
      app.alerts.length === 0,
      `${app.alerts.length} alert(s) shown on top of the banner`,
    );

    // User goes to Settings, grants everything, comes back.
    await app.setAppState("background");
    for (const p of [
      "android.permission.ACCESS_FINE_LOCATION",
      "android.permission.BLUETOOTH_SCAN",
      "android.permission.BLUETOOTH_ADVERTISE",
      "android.permission.BLUETOOTH_CONNECT",
    ] as const) {
      os.setPermission(p, "granted");
    }
    await os.advance(100);
    await app.setAppState("active");
    await os.advance(2000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "radios come up on resume without a relaunch",
      native.scanning && native.advertising,
    );
    v.check("the banner clears itself", currentBlockerBanner() === null);
    v.assert();
  });

  test("S03 first install, permission blocked forever", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict(
      "S03",
      "'Don't allow' twice, only Settings can fix it",
      os,
    );
    androidDevice(os);

    app = new AppShell({ os, answer: () => "blocked" });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(2000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the user is offered the only route that works (Settings)",
      currentBlockerBanner()?.key === "ble-permission-blocked" &&
        currentBlockerBanner()?.action === "open-app-settings",
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      "no foreground-service notification claiming an active mesh",
      !os.foregroundServiceRunning,
    );
    v.assert();
  });

  // Picking "Approximate" must not stop the mesh. The manifest gives
  // BLUETOOTH_SCAN the neverForLocation flag, so from API 31 the scanner is
  // outside location's reach; without it this is the worst first run the app
  // can have.
  test("S04 Android 12+ with location refused and the OS toggle off: the mesh is unaffected", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      locationServicesEnabled: false,
    });
    const v = new Verdict(
      "S04",
      "location refused on API 31+, where BLUETOOTH_SCAN asserts neverForLocation, so nothing about the mesh depends on it",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os });
    // Both kinds of location refusal at once: no location permission of any
    // accuracy, and the OS-wide toggle off (set above).
    os.setPermission("android.permission.ACCESS_FINE_LOCATION", "denied");
    os.setPermission("android.permission.ACCESS_COARSE_LOCATION", "denied");
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(2000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "no banner: location is not a mesh prerequisite on this API level",
      currentBlockerBanner() === null,
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check("both radios came up", native.scanning && native.advertising);
    v.check(
      "and the background service is holding the process up",
      os.foregroundServiceRunning,
    );
    v.assert();
  });

  test("S06 permission revoked in Settings, process killed, relaunch is clean", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict(
      "S06",
      "revoke kills the process; next launch must be clean",
      os,
    );
    let native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(500);

    app.killProcess();
    native.invalidate();
    for (const p of [
      "android.permission.BLUETOOTH_SCAN",
      "android.permission.BLUETOOTH_ADVERTISE",
      "android.permission.BLUETOOTH_CONNECT",
      "android.permission.ACCESS_FINE_LOCATION",
    ] as const) {
      os.setPermission(p, "denied");
    }

    // Cold relaunch.
    native = androidDevice(os);
    app = new AppShell({ os, answer: () => "granted" });
    app.bootJsRuntime();
    await app.mount();
    await os.advance(2000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "radios up after a clean relaunch",
      native.scanning && native.advertising,
    );
    v.assert();
  });

  test("S07 Bluetooth switched off before the app is even opened", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      adapter: "off",
    });
    const v = new Verdict("S07", "Bluetooth off at launch", os);
    const native = androidDevice(os);
    // Nothing else to carry the mesh: the shim's phone has no Wi-Fi Aware, and
    // LAN is off by default.

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(1000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the banner says Bluetooth is off AND offers to turn it on",
      currentBlockerBanner()?.key === "ble-adapter-off" &&
        currentBlockerBanner()?.action === "enable-bluetooth",
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      // A quick-settings toggle the OS hands back: the process stays, so the
      // mesh resumes when Bluetooth does, with the app off screen.
      "the background service holds on through Bluetooth being off",
      os.foregroundServiceRunning,
    );

    // The user taps the banner's button; Android shows the system dialog and
    // they accept.
    const enabled = await native.requestEnableBluetooth();
    await os.advance(3000);

    v.check("the in-app button actually turned Bluetooth on", enabled);
    v.check("radios follow", native.scanning && native.advertising);
    v.check("the banner clears", currentBlockerBanner() === null);
    v.assert();
  });

  // "Run in background" off: the mesh lives on screen only.
  test("S07c Background running off stands the radios down off screen", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict("S07c", "background running off", os);
    const native = androidDevice(os);
    useSettingsStore.getState().setBackgroundMeshEnabled(false);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(1000);
    v.check("the mesh runs on screen", native.scanning && native.advertising);
    v.check("with no background service", !os.foregroundServiceRunning);

    // The shell forwards every AppState edge to the mesh, as app.tsx does.
    await app.setAppState("background");
    await os.advance(500);
    v.check(
      "leaving the screen stands the radios down",
      !native.scanning && !native.advertising,
    );

    await app.setAppState("active");
    await os.advance(1000);
    v.check(
      "coming back brings them up",
      native.scanning && native.advertising,
    );
    v.assert();
  });

  // Wi-Fi Aware carries the mesh without Bluetooth, and dies with the process
  // if nothing holds it up off screen. Bluetooth is refused rather than
  // switched off, because a switched-off adapter keeps the service up by
  // itself (S07) and a refusal does not (S03): here only Wi-Fi can be the
  // reason the service runs.
  test("S07b Bluetooth refused with Wi-Fi Aware running keeps the mesh alive off screen", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict("S07b", "Bluetooth denied, Wi-Fi Aware up", os);
    const native = androidDevice(os);
    installWorkingWifiAware();

    app = new AppShell({ os, answer: () => "denied" });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(1000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check("Bluetooth is not running", !native.scanning, "precondition");
    v.check(
      "Wi-Fi Aware is carrying the mesh",
      useMeshStateStore.getState().wifiFastPath === "active",
      `wifiFastPath=${useMeshStateStore.getState().wifiFastPath}`,
    );
    v.check(
      "the background service holds the process up for it",
      os.foregroundServiceRunning,
    );

    // The user turns the mesh's background running off: the preference wins.
    useSettingsStore.getState().setBackgroundMeshEnabled(false);
    getMeshService()?.retryRadios();
    await os.advance(1000);
    v.check("the preference still decides", !os.foregroundServiceRunning);
    v.assert();
  });

  // API 30 on purpose: neverForLocation does not exist below 31, so this is the
  // highest level where the OS toggle still withholds scan results. minSdk is
  // 26, so these devices are supported. S04 covers the same settings on API 34,
  // where they must change nothing.
  test("S08 location SERVICES off on API 30, where a scan is still a location access", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 30,
      locationServicesEnabled: false,
    });
    const v = new Verdict(
      "S08",
      "permission granted, OS location toggle off, the one case that looks like an empty room",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(3000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the banner distinguishes 'location services off' from 'nobody nearby'",
      currentBlockerBanner()?.key === "ble-location-services",
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      "and offers to open the location settings",
      currentBlockerBanner()?.action === "open-location-settings",
    );
    v.check(
      "the radar is not claiming to scan",
      !native.scanning,
      "a scan that the OS withholds every result from is not a scan",
    );

    // The user turns location services on and comes back.
    os.locationServicesEnabled = true;
    await app.setAppState("active");
    await os.advance(2000);
    v.check("scanning starts once location services return", native.scanning);
    v.assert();
  });

  test("S09 device without a Bluetooth adapter", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      hasBluetooth: false,
    });
    const v = new Verdict("S09", "no Bluetooth radio on the device", os);

    const native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(3000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the app explains it calmly rather than alarming anyone",
      currentBlockerBanner()?.key === "ble-unsupported",
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.check(
      "and offers no action, since there is no radio to turn on",
      currentBlockerBanner()?.action === undefined,
    );
    v.check("nothing claims to scan", !native.scanning);
    v.check(
      "and no notification claims a mesh with no radio under it",
      !os.foregroundServiceRunning,
    );
    v.assert();
  });

  test("S10 foreground service killed by an aggressive OEM while backgrounded", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict(
      "S10",
      "OEM battery manager reaps the mesh service",
      os,
    );
    androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(500);
    v.check("the service was up to begin with", os.foregroundServiceRunning);

    await app.setAppState("background");
    // Xiaomi/Oppo/Samsung style: the service is reaped, the process lingers,
    // and there is no callback for it.
    os.stopForegroundService();
    await os.advance(5000);
    await app.setAppState("active");
    await os.advance(2000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "coming back to the foreground restores the background service",
      os.foregroundServiceRunning,
    );
    v.assert();
  });

  test("S11 the platform refuses a scan after accepting it", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    // An Android-only event, which the mesh subscribes to only there.
    androidOS = jest.replaceProperty(Platform, "OS", "android");
    const v = new Verdict(
      "S11",
      "onScanFailed arrives long after startScan resolved, the only radio failure the reconciler cannot see for itself",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(500);
    v.check("scanning to begin with", native.scanning);

    // Android allows about five scan starts per 30 second window and silently
    // refuses the rest. The duty cycle plus a couple of power-mode changes can
    // reach that, and without this event the app would go blind with the radar
    // still spinning.
    native.simulateScanFailure(6);
    await os.advance(1000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the app does not keep hammering the throttle window",
      !native.scanning,
      "a retry inside the window is refused again and costs another start",
    );

    // Past the 30 second stand-down, the reconciler tries again.
    await os.advance(31_000);
    v.check(
      "and recovers on its own once the window has passed",
      native.scanning,
    );
    v.assert();
  });

  test("S11b the platform refuses advertising after accepting it", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    androidOS = jest.replaceProperty(Platform, "OS", "android");
    const v = new Verdict(
      "S11b",
      "onStartFailure arrives after startAdvertising resolved: retried on bitchat-android's backoff, never in a tight loop",
      os,
    );
    const native = androidDevice(os);
    // Another app holds every advertising slot.
    native.advertiseRefusal = 2;

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(60_000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check("scanning runs regardless", native.scanning);
    v.check(
      "advertising was retried, 3 s longer each time",
      native.advertiseAttempts > 1 && native.advertiseAttempts <= 7,
      `startAdvertising called ${String(native.advertiseAttempts)} times in 60s`,
    );

    // The other app lets its slot go.
    native.advertiseRefusal = null;
    await os.advance(31_000);
    v.check("and advertising recovers on its own", native.advertising);
    v.check(
      "the phone is not marked as one that cannot advertise",
      !useMeshStateStore.getState().bleAdvertisingUnsupported,
    );
    v.assert();
  });

  // FEATURE_UNSUPPORTED through the callback is the UNSUPPORTED of S13, only
  // later: asked once, and told so.
  test("S13b a chipset that refuses advertising as unsupported is asked once", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    androidOS = jest.replaceProperty(Platform, "OS", "android");
    const v = new Verdict(
      "S13b",
      "ADVERTISE_FAILED_FEATURE_UNSUPPORTED latches as UNSUPPORTED does",
      os,
    );
    const native = androidDevice(os);
    native.advertiseRefusal = 5;

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(60_000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check("scanning runs regardless", native.scanning);
    v.check(
      "advertising was asked for once",
      native.advertiseAttempts === 1,
      `startAdvertising called ${String(native.advertiseAttempts)} times in 60s`,
    );
    v.check(
      "the Mesh tab says the phone cannot be discovered",
      useMeshStateStore.getState().bleAdvertisingUnsupported,
    );
    v.assert();
  });

  // A chipset that can scan but never advertise must be asked exactly once.
  //
  // Native answers UNSUPPORTED when bluetoothLeAdvertiser is null. Treated as a
  // transient refusal, it would have reconcileOnce retry on a backoff capped at
  // five seconds for as long as the mesh ran. The answer cannot change, so that
  // loop would produce nothing but battery and log spend, plus a user who could
  // see everyone and had no idea why nobody answered.
  test("S13 a device that cannot advertise is asked once, and told so", async () => {
    const os = new DeviceOS({
      platform: "android",
      apiLevel: 34,
      canAdvertise: false,
    });
    const v = new Verdict(
      "S13",
      "no BLE peripheral role: scan and relay still work, advertising is abandoned",
      os,
    );
    const native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    // Far longer than the 5s backoff cap, so a retry loop would be obvious.
    await os.advance(60_000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "scanning runs regardless: this half of the radio works",
      native.scanning,
    );
    v.check("advertising is not running", !native.advertising);
    v.check(
      "and was attempted exactly once, not on a five-second loop",
      native.advertiseAttempts === 1,
      `startAdvertising called ${String(native.advertiseAttempts)} times in 60s`,
    );
    v.check(
      "the Mesh tab says the phone cannot be discovered",
      useMeshStateStore.getState().bleAdvertisingUnsupported,
      "otherwise the user sees peers, gets no answers, and has nothing to read",
    );
    v.check(
      "no hard blocker: the mesh is working, one half is simply unavailable",
      currentBlockerBanner() === null,
      `banner: ${JSON.stringify(currentBlockerBanner())}`,
    );
    v.assert();
  });

  test("S14 a mesh started at boot still gets what rides on it once the app opens", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    os.setPermission("android.permission.BLUETOOTH_SCAN", "granted");
    os.setPermission("android.permission.BLUETOOTH_ADVERTISE", "granted");
    os.setPermission("android.permission.BLUETOOTH_CONNECT", "granted");
    const v = new Verdict("S14", "boot start, then the user opens the app", os);
    const native = androidDevice(os);
    app = new AppShell({ os });
    app.bootJsRuntime();

    // The reboot: a headless task, no Activity, nothing to prompt on.
    app.bootStart();
    await os.advance(1000);
    const bootMesh = getMeshService();
    v.check("the boot task brought the radios up", native.scanning);
    v.check(
      "nothing that needs the app ran with no app",
      app.dependentsRuns === 0,
    );

    // Hours later the user taps the icon. The mesh is theirs already, so it is
    // left alone, but the reachability watch, the wallet, the prompts and the
    // geo channels are still owed.
    await app.mount();
    await os.advance(1000);
    v.check(
      "opening the app runs the dependents for the boot mesh",
      app.dependentsRuns === 1,
      `runs=${app.dependentsRuns}`,
    );
    v.check(
      "the boot mesh was kept, not rebuilt",
      bootMesh !== null && getMeshService() === bootMesh,
    );

    await app.mount();
    v.check(
      "a second mount does not run them again",
      app.dependentsRuns === 1,
      `runs=${app.dependentsRuns}`,
    );
    v.assert();
  });

  // Invisible is a choice about who can see this phone, so it has to outlive
  // the process: a reopen, the language restart and a boot start must never
  // put the advertisement back on air behind the user's back.
  test("S35 Invisible survives a relaunch and a boot start without advertising", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    os.setPermission("android.permission.BLUETOOTH_SCAN", "granted");
    os.setPermission("android.permission.BLUETOOTH_ADVERTISE", "granted");
    os.setPermission("android.permission.BLUETOOTH_CONNECT", "granted");
    const v = new Verdict("S35", "Invisible, then relaunch, then reboot", os);
    let native = androidDevice(os);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(1000);
    applyPresence("invisible", "tester");
    await os.advance(1000);
    v.check("Invisible stopped advertising", !native.advertising);

    app.killProcess();
    native.invalidate();
    useMeshStateStore.setState({ presenceStatus: "online" });

    native = androidDevice(os);
    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.mount();
    await os.advance(2000);
    v.check("the relaunched mesh scans", native.scanning);
    v.check(
      "and never asked to advertise",
      native.advertiseAttempts === 0,
      `startAdvertising called ${String(native.advertiseAttempts)} times`,
    );
    v.check(
      "the status still says Invisible",
      useMeshStateStore.getState().presenceStatus === "invisible",
      `status: ${useMeshStateStore.getState().presenceStatus}`,
    );

    app.killProcess();
    native.invalidate();
    useMeshStateStore.setState({ presenceStatus: "online" });

    native = androidDevice(os);
    app = new AppShell({ os });
    app.bootJsRuntime();
    app.bootStart();
    await os.advance(2000);
    v.check("the boot mesh scans", native.scanning);
    v.check(
      "and never asked to advertise",
      native.advertiseAttempts === 0,
      `startAdvertising called ${String(native.advertiseAttempts)} times`,
    );
    v.check(
      "the status says Invisible when the app is opened",
      useMeshStateStore.getState().presenceStatus === "invisible",
      `status: ${useMeshStateStore.getState().presenceStatus}`,
    );
    v.assert();
  });

  // iOS variants of the launch path.

  // A Tor start that took the process down leaves its marker. The next launch
  // must neither start Tor again (the crash would replay on every launch) nor
  // quietly go direct (the leak the user turned Tor on to avoid).
  test("S34 a Tor start that died with the process: held, not retried, mesh unaffected", async () => {
    const os = new DeviceOS({ platform: "android", apiLevel: 34 });
    const v = new Verdict(
      "S34",
      "relaunch with Tor on and a start marker left behind",
      os,
    );
    const native = androidDevice(os);
    useSettingsStore.setState({
      torEnabled: true,
      torStartPending: true,
      internetEnabled: true,
    });
    mockStartTor.mockClear();
    mockHoldRoute.mockClear();

    try {
      app = new AppShell({ os });
      app.bootJsRuntime();
      // The shell primes Tor in the app's order: before the mesh builds its
      // first relay pool.
      await app.startMeshWithPermissions();
      await os.advance(5000);

      const mesh = useMeshStateStore.getState();
      const torBanner = computeMeshBanners({
        presenceStatus: mesh.presenceStatus,
        bleBlocker: mesh.bleBlocker,
        locationGranted: mesh.locationGranted,
        nostrConnected: mesh.nostrConnected,
        torActive: mesh.torActive,
        torBootstrap: mesh.torBootstrap,
        gatewayEnabled: false,
        bridgeActive: false,
        bridgePeopleAcross: 0,
        internetEnabled: true,
        peerCount: 0,
      }).find((b) => b.key === "tor-blocked");

      v.check("process survived", os.crashed === null, os.crashed ?? undefined);
      v.check("scanning is running", native.scanning);
      v.check("advertising is running", native.advertising);
      v.check(
        "native Tor was not started again",
        mockStartTor.mock.calls.length === 0,
      );
      v.check("the HTTP route is held", mockHoldRoute.mock.calls.length === 1);
      v.check("Tor stays on", useSettingsStore.getState().torEnabled);
      v.check("the relay pool is held", mesh.nostrBlockedByTor);
      v.check(
        "the Mesh banner leads to the Tor screen",
        torBanner?.action?.kind === "open-tor-settings",
        `banner: ${JSON.stringify(torBanner)}`,
      );
      v.assert();
    } finally {
      useSettingsStore.setState({ torEnabled: false, torStartPending: false });
      useMeshStateStore.getState().setNostrBlockedByTor(false);
      useMeshStateStore.getState().setTorBootstrap("idle");
    }
  });

  test("S17 iOS cold launch with a perfectly healthy radio", async () => {
    const os = new DeviceOS({ platform: "ios" });
    const v = new Verdict("S17", "iOS cold launch, Bluetooth healthy", os);
    const native = new IosBleModule(os);
    installNativeBle(native);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();

    // Sample the banner in the window a user actually sees on launch.
    await os.advance(20);
    const earlyBanner = currentBlockerBanner();
    await os.advance(3000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the launch banner never claims Bluetooth is off when it is on",
      earlyBanner === null || earlyBanner.key === "ble-starting",
      `banner during launch: ${JSON.stringify(earlyBanner)}`,
    );
    v.check("scanning starts", native.scanning);
    v.check("advertising starts", native.advertising);
    v.check("and settles with no banner", currentBlockerBanner() === null);
    v.assert();
  });

  test("S03i iOS user denies the Bluetooth prompt", async () => {
    const os = new DeviceOS({ platform: "ios" });
    const v = new Verdict("S03i", "iOS Bluetooth permission denied", os);
    const native = new IosBleModule(os);
    native.authorized = false;
    installNativeBle(native);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();
    await os.advance(3000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the banner reports a denied permission, not an absent radio",
      currentBlockerBanner()?.key === "ble-permission-blocked",
      `banner: ${JSON.stringify(currentBlockerBanner())}, iOS never re-prompts once denied, so Settings is the only route and the copy has to say so`,
    );
    v.assert();
  });

  // Away must reach an advertising start that native latched while JS took it
  // as refused.
  //
  // On iOS the first startAdvertising builds the CBPeripheralManager, which is
  // not poweredOn for a moment, so that call is refused while the Bluetooth
  // read already says all is well. JS records "not advertising"; native keeps
  // the intent and acts on it once the manager comes up. Away inside that
  // window sees no advertising to stop, so only the shutdown path's forced
  // stops clear the latch. Without them the manager coming up announces a user
  // who just chose to be invisible.
  test("S20 iOS stays invisible after Away lands on a latched start", async () => {
    const os = new DeviceOS({ platform: "ios" });
    const v = new Verdict(
      "S20",
      "Away inside the peripheral manager's start-up window, then a power cycle",
      os,
    );
    const native = new IosBleModule(os);
    installNativeBle(native);

    app = new AppShell({ os });
    app.bootJsRuntime();
    await app.startMeshWithPermissions();

    // The first startAdvertising is the one that builds the manager.
    const latched = (): boolean =>
      os.trace.some((e) => e.kind === "CBPeripheralManager_CREATED");
    for (let t = 0; t < 2000 && !latched(); t += 5) await os.advance(5);
    v.check("a start was refused and latched", latched(), "precondition");
    v.check("nothing is advertising yet", !native.advertising, "precondition");

    applyPresence("away", "tester");
    await os.advance(2000);
    v.check(
      "the manager coming up does NOT start advertising",
      !native.advertising,
      "Away means invisible; the latched intent from the refused start announced this device",
    );

    // Later, a power cycle. Nobody asked for the mesh again.
    os.setBluetooth(false);
    await os.advance(600);
    os.setBluetooth(true);
    await os.advance(3000);

    v.check("process survived", os.crashed === null, os.crashed ?? undefined);
    v.check(
      "the radio returning does not resurrect advertising",
      !native.advertising,
    );
    v.check("or scanning", !native.scanning);
    v.assert();
  });
});

// What launch reads from the keychain, and what it refuses to boot. The shell
// above models the transport lifecycle; these drive the real identity read,
// the real panic wipe and the in-memory keychain behind expo-secure-store.
describe("launch identity: absent, unreadable, condemned", () => {
  // The in-memory mock (src/__mocks__), mapped in by jest's config.
  const secureStore = SecureStore as unknown as {
    getItemAsync: jest.Mock;
    deleteItemAsync: jest.Mock;
    __reset: () => void;
  };

  beforeEach(() => {
    secureStore.__reset();
    clearCondemnedIdentity();
    getStorage("install-marker").clearAll();
    getStorage("chat-store").clearAll();
  });

  // As onboarding stores one: the install records that it has an identity.
  async function storedIdentity(): Promise<Identity> {
    const id = await generateIdentity();
    await saveIdentity(id);
    markInstallHadIdentity();
    return id;
  }

  // The keychain refuses to delete the identity, as a locked iPhone does, and
  // any other item named.
  function refuseIdentityDelete(...others: string[]): void {
    secureStore.deleteItemAsync.mockImplementation(async (key: string) => {
      if (key === KEYCHAIN_ITEMS.identity || others.includes(key)) {
        throw new Error("locked");
      }
    });
  }

  test("K01 a first install reads as absent and onboards", async () => {
    await expect(readLaunchIdentity()).resolves.toEqual({
      kind: "absent",
      keysRemain: false,
    });
  });

  test("K02 a stored identity boots", async () => {
    const id = await storedIdentity();
    const found = await readLaunchIdentity();
    expect(found.kind === "present" && found.identity.peerID).toBe(id.peerID);
  });

  test("K03 a keychain that refuses the read is unreadable, not absent", async () => {
    await storedIdentity();
    secureStore.getItemAsync.mockRejectedValue(new Error("interaction"));
    await expect(readLaunchIdentity()).resolves.toEqual({
      kind: "unreadable",
    });
  });

  test("K04 a keychain that never answers is unreadable once the deadline passes", async () => {
    jest.useFakeTimers();
    try {
      secureStore.getItemAsync.mockReturnValue(new Promise(() => undefined));
      const found = readLaunchIdentity();
      await jest.advanceTimersByTimeAsync(IDENTITY_LOAD_TIMEOUT_MS);
      await expect(found).resolves.toEqual({ kind: "unreadable" });
    } finally {
      jest.useRealTimers();
    }
  });

  test("K05 a stored item that will not parse is unreadable, and launch asks rather than onboarding or sweeping", async () => {
    await writeSecret(KEYCHAIN_ITEMS.identity, JSON.stringify({ x: 1 }));
    await expect(loadIdentity()).rejects.toThrow(/malformed/);
    const found = await readLaunchIdentity();
    expect(found).toEqual({ kind: "unreadable" });
    // No welcome, so no sweep of the wallet secrets beside it.
    expect(planLaunch(found, false)).toEqual({ kind: "ask" });
  });

  // iOS keeps the keychain when the app is deleted; the app's storage goes.
  test("K11 an identity a deleted install left behind is wiped, secrets and all", async () => {
    await saveIdentity(await generateIdentity());
    await writeSecret(KEYCHAIN_ITEMS.walletRecoveryPhrase, "abandon ability");

    await expect(readLaunchIdentity()).resolves.toEqual({
      kind: "absent",
      keysRemain: false,
    });
    await expect(loadIdentity()).resolves.toBeNull();
    await expect(
      SecureStore.getItemAsync(KEYCHAIN_ITEMS.walletRecoveryPhrase),
    ).resolves.toBeNull();
  });

  // An install with no record (its write failed) still has its stores, and
  // keeps its identity rather than being taken for a reinstall.
  test("K12 an identity with this install's data around it boots and is recorded", async () => {
    const id = await generateIdentity();
    await saveIdentity(id);
    getStorage("chat-store").set("chat-store", "{}");

    const found = await readLaunchIdentity();
    expect(found.kind === "present" && found.identity.peerID).toBe(id.peerID);
    getStorage("chat-store").clearAll();
    const again = await readLaunchIdentity();
    expect(again.kind).toBe("present");
  });

  // The launch waits on this answer, so a storage failure must still produce one.
  test("K13 a storage failure during the leftover check still answers", async () => {
    await storedIdentity();
    // Only the install record fails. Failing every partition would also fail
    // the condemned-identity check, which fails closed and deletes the
    // identity, so the leftover check's own answer would never be read.
    const real = mmkv.getStorage;
    const spy = jest.spyOn(mmkv, "getStorage").mockImplementation((id) => {
      if (id === "install-marker") throw new Error("storage unavailable");
      return real(id);
    });
    try {
      // The identity is in the keychain and only the record beside it is
      // unreachable, which must not cost the user their identity.
      const found = await readLaunchIdentity();
      expect(found.kind).toBe("present");
    } finally {
      spy.mockRestore();
    }
  });

  // What app.tsx does with each answer.
  test("K07 only a confirmed absence sweeps, and a surviving condemned identity raises the banner", () => {
    expect(planLaunch({ kind: "absent", keysRemain: false }, false)).toEqual({
      kind: "welcome",
      sweep: true,
      wipeIncomplete: false,
    });
    expect(planLaunch({ kind: "absent", keysRemain: true }, false)).toEqual({
      kind: "welcome",
      sweep: true,
      wipeIncomplete: true,
    });
  });

  test("K08 right after Erase, an unreadable keychain goes to welcome without a sweep", () => {
    // Asking again could reload an identity the wipe failed to delete.
    expect(planLaunch({ kind: "unreadable" }, true)).toEqual({
      kind: "welcome",
      sweep: false,
      wipeIncomplete: false,
    });
  });

  test("K09 a stored identity boots, whether or not a wipe came first", async () => {
    const id = await generateIdentity();
    for (const justWiped of [false, true]) {
      const plan = planLaunch({ kind: "present", identity: id }, justWiped);
      expect(plan.kind === "boot" && plan.identity.peerID).toBe(id.peerID);
    }
  });

  test("K06 once the keychain answers again, the same identity boots", async () => {
    const id = await storedIdentity();
    secureStore.getItemAsync.mockRejectedValueOnce(new Error("locked"));
    expect((await readLaunchIdentity()).kind).toBe("unreadable");
    const found = await readLaunchIdentity();
    expect(found.kind === "present" && found.identity.peerID).toBe(id.peerID);
  });

  test("C06b a wipe the keychain refused, then a kill before onboarding: the old identity never boots", async () => {
    await storedIdentity();
    // The old identity's one-time prekeys, which a new identity must never
    // go on to publish.
    await writeSecret(KEYCHAIN_ITEMS.localPrekeys, "old-prekeys");
    refuseIdentityDelete(KEYCHAIN_ITEMS.localPrekeys);
    const { keysDestroyed } = await panicWipe();
    expect(keysDestroyed).toBe(false);
    expect(isIdentityCondemned()).toBe(true);
    // Still refused at the next launch: welcome, with the banner.
    await expect(readLaunchIdentity()).resolves.toEqual({
      kind: "absent",
      keysRemain: true,
    });
    await expect(loadIdentity()).resolves.not.toBeNull();
    // A later launch, past the unlock: the delete goes through.
    secureStore.deleteItemAsync.mockImplementation(async () => undefined);
    secureStore.deleteItemAsync.mockClear();
    await expect(readLaunchIdentity()).resolves.toEqual({
      kind: "absent",
      keysRemain: false,
    });
    expect(secureStore.deleteItemAsync).toHaveBeenCalledWith(
      KEYCHAIN_ITEMS.identity,
      expect.anything(),
    );
    expect(secureStore.deleteItemAsync).toHaveBeenCalledWith(
      KEYCHAIN_ITEMS.localPrekeys,
      expect.anything(),
    );
    expect(isIdentityCondemned()).toBe(false);
  }, 20_000);

  test("C06c a new identity written after a refused wipe boots, and is never deleted", async () => {
    await storedIdentity();
    refuseIdentityDelete();
    await panicWipe();
    secureStore.deleteItemAsync.mockImplementation(async () => undefined);
    secureStore.deleteItemAsync.mockClear();
    // Onboarding's write: the new identity, then the flag goes.
    const fresh = await storedIdentity();
    clearCondemnedIdentity();
    const found = await readLaunchIdentity();
    expect(found.kind === "present" && found.identity.peerID).toBe(
      fresh.peerID,
    );
    expect(secureStore.deleteItemAsync).not.toHaveBeenCalled();
  }, 20_000);
});
