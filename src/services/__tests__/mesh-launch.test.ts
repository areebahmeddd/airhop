// The permission conversation can hold the mesh start for minutes, and a watch
// can wipe the phone while it does. The erased identity must not come back
// online when the prompt is answered.

const mockInitMeshService = jest.fn();
let mockAnswerPrompt: (answer: {
  granted: boolean;
  blockedForever: boolean;
}) => void = () => undefined;

jest.mock("@platform/ble-permissions", () => ({
  hasBlePermissions: () => Promise.resolve(true),
  ensureBlePermissions: () =>
    new Promise((resolve) => {
      mockAnswerPrompt = resolve;
    }),
}));
jest.mock("../mesh-service", () => ({
  getMeshService: () => null,
  initMeshService: (...args: unknown[]) => mockInitMeshService(...args),
}));
jest.mock("@bridge/NativeAirhopBLE", () => ({ __esModule: true, default: {} }));
jest.mock("../background-notice", () => ({}));
jest.mock("../boot-start", () => ({ syncBootStart: jest.fn() }));
jest.mock("../location-service", () => ({}));
jest.mock("../notification-actions", () => ({}));
jest.mock("../notification-pipeline", () => ({}));
jest.mock("../notification-service", () => ({}));
jest.mock("../payment-router", () => ({}));
jest.mock("../presence-service", () => ({ applyStartupPresence: jest.fn() }));
jest.mock("../reachability", () => ({}));
jest.mock("../tor-routing", () => ({ primeTorRoutingOnStartup: jest.fn() }));
jest.mock("../turn-on-location", () => ({}));
jest.mock("../wallet-service", () => ({}));

import type { Identity } from "@core/crypto/identity";
import { useMeshStateStore } from "@store/mesh-state-store";
import { startMeshWithPermissions } from "../mesh-launch";
import { bumpWipeGeneration } from "../wipe-generation";

const IDENTITY = { peerID: "a1b2c3d4e5f60718" } as Identity;
const DENIED = { granted: false, blockedForever: false };

const flush = async (): Promise<void> => {
  for (let i = 0; i < 10; i++) await Promise.resolve();
};

beforeEach(() => {
  mockInitMeshService.mockClear();
  useMeshStateStore.setState({ bleBlocker: "starting" });
});

test("starts the mesh once the prompt is answered, whatever the answer", async () => {
  const start = startMeshWithPermissions(IDENTITY, "tester");
  await flush();
  expect(mockInitMeshService).not.toHaveBeenCalled();
  mockAnswerPrompt(DENIED);
  await start;
  expect(mockInitMeshService).toHaveBeenCalledWith(IDENTITY, "tester");
});

test("starts nothing when a wipe ran while the prompt was up", async () => {
  const start = startMeshWithPermissions(IDENTITY, "tester");
  await flush();
  bumpWipeGeneration();
  mockAnswerPrompt(DENIED);
  await start;
  expect(mockInitMeshService).not.toHaveBeenCalled();
  expect(useMeshStateStore.getState().bleBlocker).toBe("starting");
});
