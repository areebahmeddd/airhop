// The JS side of AirhopBootReceiver/AirhopBootService: registers the
// "Airhop.BootStartMesh" headless task Android runs with no Activity and no
// UI. Every step below is a check, never a request: unlike
// startMeshWithPermissions in mesh-launch, nothing here can prompt.
//
// The boot-start sync lives in ./boot-sync instead: this file pulls in
// mesh-service.ts, which loads the native BLE module at import, and callers
// that only need to mirror the setting (panic-wipe.ts, settings screens)
// must not drag that in.

import { loadIdentity } from "@core/crypto/identity";
import { hasBlePermissions } from "@platform/ble-permissions";
import { settleStaleSendsOnce } from "@store/chat-store";
import { useMeshStateStore } from "@store/mesh-state-store";
import { useSettingsStore } from "@store/settings-store";
import { peerIDToUsername } from "@utils/username";
import { sleep } from "@utils/with-timeout";
import { AppRegistry, Platform } from "react-native";
import { startBackgroundNotice } from "./background-notice";
import { getMeshService, initMeshService } from "./mesh-service";
import {
  notifyTorAppForeground,
  primeTorRoutingOnStartup,
} from "./tor-routing";

import { startAttachmentCleanup } from "./attachment-cache";
import { sweepMediaIfDue } from "./media-retention";
import { startMessageRetention } from "./message-retention";
import { readMoveMarker } from "./move-marker";
import { handleQuickAction } from "./notification-actions";
import { startNotificationPipeline } from "./notification-pipeline";
import { applyStartupPresence } from "./presence-service";
import { startReachabilityWatch } from "./reachability";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";
import { isPanicWipePending } from "./wipe-marker";

export { syncBootStart } from "./boot-sync";

// Time for the radio controller to start scanning and hand off to
// AirhopForegroundService before this task, and AirhopBootService holding
// the process up for it, resolve and stop.
const MESH_SETTLE_MS = 6_000;

async function bootStartMesh(): Promise<void> {
  const settings = useSettingsStore.getState();
  if (!settings.autoStartOnBoot) return;
  // backgroundMeshEnabled is what makes the radio controller keep
  // AirhopForegroundService up; without it, a stale autoStartOnBoot would
  // wake the JS runtime just for Android to kill it again moments later.
  if (!settings.backgroundMeshEnabled) return;
  // A wipe the last session did not finish. Its keys may be gone and its
  // messages not, and only the app finishes it (see ./wipe-marker), so booting
  // would advertise an identity the user asked to destroy. Checked before the
  // keychain read for the same reason.
  if (isPanicWipePending()) return;
  // An unresolved transfer is the person's question to answer (see
  // ./move-marker). A send that never finished its stream moved nothing.
  const marker = readMoveMarker();
  if (marker !== null && marker !== "sending") return;

  const generation = currentWipeGeneration();
  const identity = await loadIdentity();
  if (identity === null) return; // no onboarded identity to start as
  if (getMeshService()?.peerID === identity.peerID) return; // already running
  if (!(await hasBlePermissions())) return; // nothing to ask from here
  // A watch wiped the phone during the reads above.
  if (!isCurrentWipeGeneration(generation)) return;
  useMeshStateStore.getState().setHasIdentity(true);

  try {
    primeTorRoutingOnStartup();
  } catch {
    // Tor is a preference, not a prerequisite.
  }
  // Before the mesh carries anything, so the app's first mount later does not
  // fail what this headless run is still sending.
  settleStaleSendsOnce();
  const nickname = peerIDToUsername(identity.peerID);
  initMeshService(identity, nickname);
  applyStartupPresence();
  // No screen: the mesh and Tor start at their off-screen power, as a
  // backgrounded app does. Opening the app raises both through app.tsx.
  getMeshService()?.setAppForeground(false);
  notifyTorAppForeground(false);
  getMeshService()?.retryRadios();
  // The dependents that need no screen. The rest (wallet, permission prompts)
  // wait for the app to be opened, which runs them for this same mesh.
  startNotificationPipeline(
    () => nickname,
    (channel) => getMeshService()?.mentionSuffixFor(channel) ?? null,
    handleQuickAction,
  );
  startBackgroundNotice();
  startReachabilityWatch();
  sweepMediaIfDue();
  startAttachmentCleanup();
  startMessageRetention((ids) => getMeshService()?.forgetReadAcks(ids));

  await sleep(MESH_SETTLE_MS);
}

// Must match the taskKey AirhopBootService.getTaskConfig() passes natively.
const TASK_KEY = "Airhop.BootStartMesh";

export function registerBootStartTask(): void {
  if (Platform.OS !== "android") return;
  AppRegistry.registerHeadlessTask(TASK_KEY, () => bootStartMesh);
}
