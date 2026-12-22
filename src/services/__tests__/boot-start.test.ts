// The headless task Android runs after a reboot, with no Activity and no UI.
// It starts only when the user asked for it, only the identity the user still
// has, and has to bring up what a running mesh owes the user with nobody
// looking: notifications, and the media retention sweep.

const mockRegisterHeadlessTask = jest.fn();
const mockLoadIdentity = jest.fn();
const mockHasBlePermissions = jest.fn<Promise<boolean>, []>();
const mockInitMeshService = jest.fn();
const mockRetryRadios = jest.fn();
const mockSetAppForeground = jest.fn();
let mockMesh: {
  peerID: string;
  retryRadios: jest.Mock;
  setAppForeground: jest.Mock;
} | null = null;
const mockPrimeTor = jest.fn();
const mockNotifyTorForeground = jest.fn();
const mockStartPipeline = jest.fn();
const mockHandleQuickAction = jest.fn();
const mockStartReachability = jest.fn();
const mockStartNotice = jest.fn();
const mockSweepMedia = jest.fn();
const mockApplyStartupPresence = jest.fn();
const mockSettleStaleSends = jest.fn();
let mockWipePending = false;
let mockMoveMarker: string | null = null;
let mockSettings = { autoStartOnBoot: true, backgroundMeshEnabled: true };

jest.mock("react-native", () => ({
  Platform: { OS: "android" },
  AppRegistry: {
    registerHeadlessTask: (key: string, factory: () => unknown) =>
      mockRegisterHeadlessTask(key, factory),
  },
}));
jest.mock("@core/crypto/identity", () => ({
  loadIdentity: () => mockLoadIdentity(),
}));
jest.mock("@platform/ble-permissions", () => ({
  hasBlePermissions: () => mockHasBlePermissions(),
}));
jest.mock("../mesh-service", () => ({
  getMeshService: () => mockMesh,
  initMeshService: (identity: { peerID: string }, nickname: string) => {
    mockInitMeshService(identity, nickname);
    mockMesh = {
      peerID: identity.peerID,
      retryRadios: mockRetryRadios,
      setAppForeground: mockSetAppForeground,
    };
    return mockMesh;
  },
}));
jest.mock("../tor-routing", () => ({
  primeTorRoutingOnStartup: () => mockPrimeTor(),
  notifyTorAppForeground: (foreground: boolean) =>
    mockNotifyTorForeground(foreground),
}));
jest.mock("@store/chat-store", () => ({
  settleStaleSendsOnce: () => mockSettleStaleSends(),
}));
jest.mock("@store/settings-store", () => ({
  useSettingsStore: { getState: () => mockSettings },
}));
jest.mock("../boot-sync", () => ({ syncBootStart: jest.fn() }));
jest.mock("../notification-pipeline", () => ({
  startNotificationPipeline: (...args: unknown[]) => mockStartPipeline(...args),
}));
jest.mock("../notification-actions", () => ({
  handleQuickAction: (action: unknown) => mockHandleQuickAction(action),
}));
jest.mock("../background-notice", () => ({
  startBackgroundNotice: () => mockStartNotice(),
}));
jest.mock("../reachability", () => ({
  startReachabilityWatch: () => mockStartReachability(),
}));
jest.mock("../media-retention", () => ({
  sweepMediaIfDue: () => mockSweepMedia(),
}));
jest.mock("../attachment-cache", () => ({
  startAttachmentCleanup: jest.fn(),
}));
jest.mock("../message-retention", () => ({
  startMessageRetention: jest.fn(),
}));
jest.mock("../presence-service", () => ({
  applyStartupPresence: () => mockApplyStartupPresence(),
}));
jest.mock("../wipe-marker", () => ({
  isPanicWipePending: () => mockWipePending,
}));
jest.mock("../move-marker", () => ({
  readMoveMarker: () => mockMoveMarker,
}));

const mockSetHasIdentity = jest.fn();
jest.mock("@store/mesh-state-store", () => ({
  useMeshStateStore: {
    getState: () => ({ setHasIdentity: mockSetHasIdentity }),
  },
}));

import { registerBootStartTask } from "../boot-start";
import { bumpWipeGeneration } from "../wipe-generation";

const IDENTITY = { peerID: "a1b2c3d4e5f60718" };

// The task the native service would run, as registered.
function bootTask(): () => Promise<void> {
  mockRegisterHeadlessTask.mockClear();
  registerBootStartTask();
  const factory = mockRegisterHeadlessTask.mock
    .calls[0][1] as () => () => Promise<void>;
  return factory();
}

// The task holds the process up for the radios to settle; nothing asserted
// here depends on that wait.
async function runBoot(): Promise<void> {
  const run = bootTask()();
  await jest.runAllTimersAsync();
  await run;
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.clearAllMocks();
  mockMesh = null;
  mockWipePending = false;
  mockMoveMarker = null;
  mockSettings = { autoStartOnBoot: true, backgroundMeshEnabled: true };
  mockLoadIdentity.mockResolvedValue(IDENTITY);
  mockHasBlePermissions.mockResolvedValue(true);
});

afterEach(() => {
  jest.useRealTimers();
});

describe("bootStartMesh", () => {
  test("starts the mesh and the notification pipeline for the stored identity", async () => {
    await runBoot();

    expect(mockSetHasIdentity).toHaveBeenCalledWith(true);
    expect(mockInitMeshService).toHaveBeenCalledTimes(1);
    expect(mockStartPipeline).toHaveBeenCalledTimes(1);
    expect(mockStartReachability).toHaveBeenCalledTimes(1);
    expect(mockStartNotice).toHaveBeenCalledTimes(1);
    // A phone that is never opened still ages its attachments out.
    expect(mockSweepMedia).toHaveBeenCalledTimes(1);
    // The mention check reads the name the mesh announces.
    const nickname = mockStartPipeline.mock.calls[0][0] as () => string;
    expect(nickname()).toBe(mockInitMeshService.mock.calls[0][1]);
    // A reply typed into a card while no screen exists still goes out.
    const quickAction = mockStartPipeline.mock.calls[0][2] as (
      action: unknown,
    ) => void;
    quickAction({ kind: "read", channel: "dm:x" });
    expect(mockHandleQuickAction).toHaveBeenCalledWith({
      kind: "read",
      channel: "dm:x",
    });
  });

  // Settled here, before anything is sent, so the app's first mount later
  // does not fail what this headless run is still carrying.
  test("settles the last process's sends before the mesh starts", async () => {
    mockSettleStaleSends.mockImplementation(() => {
      expect(mockInitMeshService).not.toHaveBeenCalled();
    });
    await runBoot();
    expect(mockSettleStaleSends).toHaveBeenCalledTimes(1);
    expect(mockInitMeshService).toHaveBeenCalledTimes(1);
  });

  // No screen exists, so the mesh and Tor start at off-screen power rather
  // than the on-screen defaults a later foreground raises them to.
  test("starts the radios and Tor at background power", async () => {
    await runBoot();

    expect(mockSetAppForeground).toHaveBeenCalledWith(false);
    expect(mockNotifyTorForeground).toHaveBeenCalledWith(false);
  });

  test("restores a kept Invisible on the same tick as the start", async () => {
    await runBoot();

    // Before anything else can reach the radios, so a phone left Invisible
    // never advertises from a reboot.
    expect(mockApplyStartupPresence).toHaveBeenCalledTimes(1);
    const order = (m: jest.Mock): number => m.mock.invocationCallOrder[0];
    expect(order(mockApplyStartupPresence)).toBeGreaterThan(
      order(mockInitMeshService),
    );
    expect(order(mockApplyStartupPresence)).toBeLessThan(
      order(mockRetryRadios),
    );
  });

  test("starts nothing, keychain unread, while a panic wipe is unfinished", async () => {
    mockWipePending = true;

    await runBoot();

    expect(mockLoadIdentity).not.toHaveBeenCalled();
    expect(mockInitMeshService).not.toHaveBeenCalled();
    expect(mockPrimeTor).not.toHaveBeenCalled();
    expect(mockStartPipeline).not.toHaveBeenCalled();
  });

  test("starts nothing when a watch wipes the phone during its checks", async () => {
    mockHasBlePermissions.mockImplementation(() => {
      bumpWipeGeneration();
      return Promise.resolve(true);
    });

    await runBoot();

    expect(mockInitMeshService).not.toHaveBeenCalled();
    expect(mockSetHasIdentity).not.toHaveBeenCalled();
  });

  test("starts nothing when start-on-boot is off", async () => {
    mockSettings = { autoStartOnBoot: false, backgroundMeshEnabled: true };

    await runBoot();

    expect(mockLoadIdentity).not.toHaveBeenCalled();
    expect(mockInitMeshService).not.toHaveBeenCalled();
  });

  // Without the background mesh the foreground service never stays up, so
  // Android would kill the runtime moments after waking it.
  test("starts nothing when the background mesh is off", async () => {
    mockSettings = { autoStartOnBoot: true, backgroundMeshEnabled: false };

    await runBoot();

    expect(mockLoadIdentity).not.toHaveBeenCalled();
    expect(mockInitMeshService).not.toHaveBeenCalled();
  });

  // A transfer the person has yet to resolve is theirs to answer in the app;
  // only a send that never finished its stream moved nothing.
  test("waits for the app when a transfer is unresolved", async () => {
    mockMoveMarker = "receiving";
    await runBoot();
    expect(mockLoadIdentity).not.toHaveBeenCalled();
    expect(mockInitMeshService).not.toHaveBeenCalled();

    mockMoveMarker = "sending";
    await runBoot();
    expect(mockInitMeshService).toHaveBeenCalledTimes(1);
  });

  test("leaves a mesh already running for this identity alone", async () => {
    mockMesh = {
      peerID: IDENTITY.peerID,
      retryRadios: mockRetryRadios,
      setAppForeground: mockSetAppForeground,
    };

    await runBoot();

    expect(mockInitMeshService).not.toHaveBeenCalled();
  });

  test("never starts without the Bluetooth grant, since it cannot ask", async () => {
    mockHasBlePermissions.mockResolvedValue(false);

    await runBoot();

    expect(mockInitMeshService).not.toHaveBeenCalled();
    expect(mockStartPipeline).not.toHaveBeenCalled();
  });
});
