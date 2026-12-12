// How a launch brings the mesh up: the permission conversation, the mesh
// start, everything that rides on a started mesh, and the fixes a Mesh banner
// offers. No React, so the shell calls it and nothing here waits on a render.

import AirhopBLE from "@bridge/NativeAirhopBLE";
import type { Identity } from "@core/crypto/identity";
import { t } from "@i18n";
import { getBatterySettingsTargets } from "@platform/battery-optimization";
import {
  ensureBlePermissions,
  hasBlePermissions,
  type BlePermissionResult,
} from "@platform/ble-permissions";
import { succeeded } from "@platform/haptics";
import { showBlockedAlert } from "@platform/permissions";
import { showAlert } from "@store/alert-store";
import { useMeshStateStore, type BannerAction } from "@store/mesh-state-store";
import {
  acknowledgePermissionPrimer,
  showPermissionPrimer,
} from "@store/permission-primer-store";
import { useSettingsStore } from "@store/settings-store";
import { useWalletStore } from "@store/wallet-store";
import { amountParts } from "@utils/format";
import { peerIDToUsername } from "@utils/username";
import { settleOr } from "@utils/with-timeout";
import { AppState, Linking } from "react-native";
import { startBackgroundNotice } from "./background-notice";
import { syncBootStart } from "./boot-start";
import {
  hasLocationPermission,
  requestLocationPermission,
} from "./location-service";
import {
  getMeshService,
  initMeshService,
  type MeshService,
} from "./mesh-service";
import { handleQuickAction } from "./notification-actions";
import { startNotificationPipeline } from "./notification-pipeline";
import {
  isAppActive,
  notifyPaymentReceived,
  requestNotificationPermission,
} from "./notification-service";
import {
  rebindNutzapWatcher,
  setNutzapRebinder,
  setNutzapWatcher,
} from "./nutzap-watcher-handle";
import { startReclaimFollow } from "./payment-router";
import { applyStartupPresence, resumePresence } from "./presence-service";
import { startReachabilityWatch } from "./reachability";
import { primeTorRoutingOnStartup } from "./tor-routing";
import { turnOnLocation } from "./turn-on-location";
import {
  initWalletService,
  publishOwnNutzapInfo,
  reconcile,
  startNutzapWatcher,
} from "./wallet-service";
import {
  currentWipeGeneration,
  isCurrentWipeGeneration,
} from "./wipe-generation";

// The timeouts below are in launch order: show the primer, prompt for
// permissions, then check the grant (the identity read's is in
// launch-identity). Each is a backstop against a step that can hang
// rather than fail, which the app cannot detect from the inside.

// The primer is a sheet the user dismisses, so this is deliberately long enough
// to read it twice. It guards against the sheet never appearing at all, and is
// not a limit on how long someone may take.
const PRIMER_TIMEOUT_MS = 120_000;

// How long the permission conversation may hold the mesh start.
//
// `PermissionsAndroid.requestMultiple` settles when the user answers a dialog
// hosted by another process, so it can be orphaned by an Activity destroyed
// while the dialog is up, which is what an OEM that reaps the Activity behind a
// foreground service does. Past this deadline the mesh starts regardless and the
// radio controller reads the real grant off the device, as it would have anyway.
const PERMISSION_PROMPT_TIMEOUT_MS = 60_000;

// A `PermissionsAndroid.check` is a synchronous binder call behind a promise, so
// anything past this is the binder wedged rather than a slow answer.
const PERMISSION_CHECK_TIMEOUT_MS = 3_000;

// Request the BLE runtime permissions the OS requires, THEN start the mesh.
// Without the grant, native startScanning/startAdvertising throw and are
// swallowed: a silent, total discovery failure. A denial is surfaced rather
// than left quiet (see applyBlePermissionResult), and the service still starts
// so Nostr (internet) transport keeps working even when BLE is unavailable.
export async function startMeshWithPermissions(
  identity: Identity,
  nickname: string,
): Promise<void> {
  // Explain the ask before the OS makes it, once per install.
  //
  // Gated on the permission not already being held, so it never appears for a
  // returning user whose grant is settled, and on the flag, so a user who
  // declined does not get the lecture again on every launch. It resolves however
  // the sheet is dismissed, so nothing here can hang: a primer that failed to
  // resolve would hold BLE startup behind it forever, which is a far worse bug
  // than the one it exists to prevent.
  //
  // Android-only in practice, and correctly so: hasBlePermissions() resolves
  // true on iOS, where CoreBluetooth prompts on first use and carries Airhop's
  // NSBluetoothAlwaysUsageDescription string. That prompt IS the primer there.
  // The sheet still renders correctly on iOS if it is ever shown; it simply is
  // not needed.
  //
  // Both awaits below are time-boxed, and the deadline is the point of them
  // rather than a nicety. Everything from here to initMeshService() is a
  // conversation with the OS about permissions, and the mesh must not wait for it
  // to finish. It is not a conversation the app controls: the primer resolves on
  // a sheet the user has to dismiss, and `PermissionsAndroid.requestMultiple`
  // settles on a dialog hosted by another process, which an Activity teardown
  // can orphan. Either one going quiet would leave a running app with no mesh at
  // all and a Mesh tab reading "starting..." for the rest of the session, which
  // is indistinguishable from a broken radio.
  //
  // Missing the deadline costs nothing that matters. The radio controller reads
  // the real grant off the device on its first pass and publishes the true
  // blocker, so a permission answer that arrives late, or never, changes only
  // how quickly the banner is right, not whether the mesh exists.
  const settings = useSettingsStore.getState();
  if (
    !settings.permissionPrimerSeen &&
    !(await settleOr(hasBlePermissions(), PERMISSION_CHECK_TIMEOUT_MS, false))
  ) {
    settings.markPermissionPrimerSeen();
    await settleOr(showPermissionPrimer(), PRIMER_TIMEOUT_MS, undefined);
    // The sheet never came up, or came up and was never dismissed. Put the
    // store back in step so a later caller is not told a primer is on screen.
    acknowledgePermissionPrimer();
  }

  // `null` is "the OS never answered", which is different from every answer it
  // could have given and must not be rendered as one. Nothing is published for
  // it: the controller's own reading of the device is the better source, and
  // guessing here would put a red banner over a permission the user may well
  // have granted.
  const perm = await settleOr<BlePermissionResult | null>(
    ensureBlePermissions(),
    PERMISSION_PROMPT_TIMEOUT_MS,
    null,
  );
  if (perm !== null) applyBlePermissionResult(perm);

  // Apply the persisted Tor preference BEFORE the mesh starts, so the very first
  // relay pool is built on the right socket: the capped one on iOS, routed
  // through Tor for a Tor user, so the clear net never leaks.
  //
  // Guarded because it is the last thing standing between here and the mesh
  // existing. As a bare call, a throw here stops initMeshService on the next line
  // from running, and because this function is void-ed at both call sites the
  // failure is silent: a fully rendered app whose getMeshService() returns null
  // forever.
  try {
    primeTorRoutingOnStartup();
  } catch {
    // Tor is a preference, not a prerequisite. The pool comes up on the direct
    // socket and the Privacy screen reports Tor as off, which is true.
  }
  initMeshService(identity, nickname);
  // A new mesh assumes the foreground, and the mount effect's AppState report
  // reached no mesh. On an iOS relaunch into the background (Bluetooth state
  // restoration) that would run the radios and the location heartbeat as if on
  // screen until the first AppState change.
  getMeshService()?.setAppForeground(AppState.currentState !== "background");
  applyStartupPresence();
  // Re-syncs the native auto-start flag on every real launch, in case a
  // toggle's own write was ever missed.
  syncBootStart(useSettingsStore.getState());
  // The grant may have landed while the mesh was still being built, and the
  // controller stops retrying once it has published a permission blocker. This
  // is the nudge that turns "denied" into a running radio without a relaunch.
  getMeshService()?.retryRadios();
  startMeshDependents();
}

// Turn a permission answer into the one reason the mesh cannot run.
export function applyBlePermissionResult(perm: BlePermissionResult): void {
  // Record WHY the mesh cannot run, not merely that it cannot.
  //
  // A single "granted" boolean would collapse two situations that need
  // different responses: denied but re-askable, and denied for good. Only the
  // first is fixed by asking again, so rendering both as "Bluetooth permission
  // needed" sends half of them nowhere. The controller re-reads the device on
  // its first pass and corrects this either way; setting it here means the
  // banner is right during the very first frames rather than after the first
  // reconcile.
  const blocker = useMeshStateStore.getState().setBleBlocker;
  // Recorded separately, and BEFORE the mesh starts, so the controller's first
  // reconcile refines the platform's coarse "denied" into the permanent form
  // rather than offering a prompt that will never appear.
  useMeshStateStore.getState().setBlePermissionBlocked(perm.blockedForever);
  if (perm.granted) {
    blocker("starting");
  } else if (perm.blockedForever) {
    blocker("permission-blocked");
  } else {
    blocker("permission-denied");
  }
  if (!perm.granted && perm.blockedForever) {
    // The OS will not prompt again, so the only way out is Settings. Same
    // deep-linked dialog the camera and photo flows use, rather than a
    // dead-end box reciting a path to tap through.
    showBlockedAlert({
      label: t("permission.bluetooth.label"),
      purpose: t("permission.bluetooth.purpose"),
    });
  }
  // A denial that can still be re-asked gets no dialog. The Mesh banner already
  // says what is wrong and carries the button that fixes it, and stacking a
  // modal on top of that is two things to dismiss for one problem.
}

// The mesh startMeshDependents last ran for. See below.
let dependentsStartedFor: MeshService | null = null;

// Follows the mint list for NIP-61; replaced, never stacked, on a restart.
let stopMintFollow: (() => void) | null = null;

function mintSetKey(mints: Record<string, unknown>): string {
  return Object.keys(mints).sort().join(" ");
}

// Everything that rides on a started mesh: notifications, the wallet, and the
// permission prompts that are not the mesh's own.
//
// Separated from the mesh start so it is unmistakable that nothing here can
// prevent the mesh existing. Every branch is fire-and-forget by design.
//
// Once per mesh, whoever started it. A launch that finds a mesh already
// running (a boot start, or an Activity recreated under the foreground
// service) leaves the mesh alone but still owes it these, and a second call
// for the same mesh must not stack watchers or prompt twice. A new mesh, after
// a wipe re-onboards, gets its own run.
export function startMeshDependents(): void {
  const mesh = getMeshService();
  if (mesh === null || mesh === dependentsStartedFor) return;
  dependentsStartedFor = mesh;

  // Arrivals become notifications, bell entries and the badge. Idempotent:
  // a boot start may already have started it for this mesh.
  const nickname = peerIDToUsername(mesh.peerID);
  startNotificationPipeline(
    () => nickname,
    (channel) => getMeshService()?.mentionSuffixFor(channel) ?? null,
    handleQuickAction,
  );
  startBackgroundNotice();

  // A network coming back nudges relays, Tor, queued mail and the wallet.
  startReachabilityWatch();
  startReclaimFollow();

  // Open the encrypted ecash store and settle anything left in flight. Proofs
  // live in an AES-256 MMKV file whose key is in the Keychain/Keystore, so this
  // is async and must happen before the Wallet tab can spend. Failure leaves
  // the wallet locked rather than silently falling back to plaintext storage.
  //
  // `reconcile` then finishes the work a previous session could not: Lightning
  // deposits whose invoice was paid after the app was closed, and reserved
  // sends whose recipient has since redeemed them.
  void (async () => {
    // A panic wipe can land in any await gap below. Re-checked after each one so
    // startup cannot resurrect the identity it destroyed. See wipe-generation.ts.
    const generation = currentWipeGeneration();

    const unlocked = await initWalletService();
    if (!unlocked || !isCurrentWipeGeneration(generation)) return;

    // Settling leftovers is a background chore, not a prerequisite. It walks
    // every pending deposit and reserved send, one mint round trip at a time,
    // so on a bad network it can take minutes. Awaiting it here would hold the
    // nutzap watcher behind it and quietly drop incoming payments for that
    // whole window. Nothing below depends on its result.
    void reconcile().catch(() => {
      // Offline, or the mint is down. Retried on the next launch.
    });

    // Register how to (re)attach the nutzap watcher, then attach it.
    //
    // Registered rather than only called, because the watcher captures a
    // NostrClient and that instance dies with every transport rebuild, so without
    // rebinding, toggling Tor or internet fallback ends NIP-61 for the rest of the
    // session and silently stops redeeming incoming payments. The mesh service
    // calls the rebinder after it builds a transport, so the subscription follows
    // the client instead of outliving it.
    setNutzapRebinder(() => {
      const live = getMeshService()?.getNostrClient();
      const myPubkey = getMeshService()?.getNostrPubKeyHex();
      if (!live || !myPubkey) {
        // Internet is off, or the mesh is stopped. Drop the old subscription
        // rather than leaving it against a closed pool.
        setNutzapWatcher(null);
        return;
      }
      if (!isCurrentWipeGeneration(generation)) return;
      // setNutzapWatcher stops whatever it replaces, so this cannot stack.
      setNutzapWatcher(
        startNutzapWatcher({
          myPubkey,
          client: live,
          onRedeemed: (amount, unit, from) => {
            const parts = amountParts(amount, unit);
            const payer = from.slice(0, 12);
            // An alert would wait unseen while the app is away, so a
            // notification says it instead.
            if (!isAppActive()) {
              void notifyPaymentReceived(parts.amount, parts.unit, payer);
              return;
            }
            succeeded();
            showAlert(
              t("wallet.nutzap.received_title", parts),
              t("wallet.nutzap.received_body", { from: payer }),
            );
          },
        }),
      );
    });

    const client = getMeshService()?.getNostrClient();
    const privKey = getMeshService()?.getNostrPrivKey();
    if (!client || !privKey) return;
    // Tell the network how to pay us (NIP-61 kind 10019). A no-op without a
    // mint configured.
    await publishOwnNutzapInfo({
      client,
      privKey,
      relays: client.activeRelays,
    });
    if (!isCurrentWipeGeneration(generation)) return;
    rebindNutzapWatcher();

    // The 10019 and the watcher's `#u` filter follow the mint list. Keyed on
    // the set: records change on every keyset refresh.
    stopMintFollow?.();
    stopMintFollow = useWalletStore.subscribe((state, prev) => {
      if (mintSetKey(state.mints) === mintSetKey(prev.mints)) return;
      if (!isCurrentWipeGeneration(generation)) return;
      const live = getMeshService()?.getNostrClient();
      const key = getMeshService()?.getNostrPrivKey();
      if (live && key) {
        void publishOwnNutzapInfo({
          client: live,
          privKey: key,
          relays: live.activeRelays,
        });
      }
      rebindNutzapWatcher();
    });
  })();

  // Remaining permission prompts, sequenced one after another so the OS never
  // shows two at once (concurrent prompts race on a fresh install: the
  // notification prompt gets swallowed, and can crash). Runs after the
  // mesh has started so BLE is never held up waiting on any of them.
  //   1. Location powers the geohash public channels (#block...#region): without a
  //      position the app cannot resolve its cell, so they stay BLE-only and
  //      never show internet participants or bitchat traffic. Asked here on
  //      both platforms, since the Bluetooth grant above carries no location.
  //   2. Notifications, last, so it lands cleanly after the others.
  void (async () => {
    const granted =
      (await hasLocationPermission()) || (await requestLocationPermission());
    // Reflect the grant on the Mesh banner: without it the location channels
    // reach only people nearby, and saying so beats a quietly small room.
    useMeshStateStore.getState().setLocationGranted(granted);
    if (granted) getMeshService()?.refreshGeoChannels();
    await requestNotificationPermission();
  })();
}

// Carry out the fix a Mesh banner offers.
//
// The banner names an intent; this turns it into the platform call. Keeping the
// two apart means the store stays free of native imports and Linking, and the
// copy for a blocker lives next to the logic that decides the blocker applies.
//
// Every branch ends by re-reading the device rather than assuming the fix
// worked: the user may cancel the Bluetooth dialog, or wander out of Settings
// without changing anything, and a banner that clears itself optimistically is
// how you end up with a green UI over a dead radio.
//
// Not the Tor screen: that is in-app navigation, handled where the tab state
// lives.
export async function handleBannerAction(
  kind: Exclude<BannerAction, "open-tor-settings">,
  nickname: string,
): Promise<void> {
  switch (kind) {
    case "resume":
      resumePresence(nickname);
      return;

    case "enable-bluetooth": {
      // Android can show the system enable dialog in place. iOS cannot (Apple
      // provides no API to turn the radio on from inside an app), so it
      // resolves false and falls back to Settings rather than offering a
      // button that does nothing.
      const enabled = await AirhopBLE.requestEnableBluetooth().catch(
        () => false,
      );
      if (!enabled) await Linking.openSettings().catch(() => undefined);
      break;
    }

    case "open-app-settings":
      await Linking.openSettings().catch(() => undefined);
      break;

    // Shared with the banner inside a location channel, so the two cannot
    // disagree. It retries the radios itself on a grant.
    case "enable-location":
      await turnOnLocation();
      return;

    case "open-background-limits": {
      // Walk the ladder for this device and stop at the first screen that
      // opens: the OEM's own autostart list where one is known (Xiaomi's,
      // Oppo's, vivo's), then the standard battery-optimization list, which
      // exists everywhere and is where the whitelist actually lives. There is
      // no single Android surface for this, which is exactly why describing
      // where to tap does not work: the path differs on every skin.
      //
      // The two kinds dispatch differently and cannot be swapped: an ACTION
      // goes through sendIntent, which builds Intent(action) and pre-resolves
      // it, while a URL goes through openURL, which builds ACTION_VIEW on the
      // parsed URI. An action posted as an `intent:` URL resolves to nothing.
      //
      // Acknowledged either way. The whitelist itself is not readable back, so
      // "did it work" is unanswerable; taking the user to the right screen is
      // the whole of what the app can do, and repeating the advice afterwards
      // would be nagging someone who has already acted on it.
      useSettingsStore.getState().markBackgroundLimitsAcknowledged();
      let opened = false;
      for (const target of getBatterySettingsTargets()) {
        opened = await (
          target.kind === "intent"
            ? Linking.sendIntent(target.action)
            : Linking.openURL(target.uri)
        ).then(
          () => true,
          () => false,
        );
        if (opened) break;
      }
      // Nothing on the ladder resolved: an OEM that has moved its screens and a
      // stripped build with no battery settings activity. The app's own
      // settings page always exists and battery controls are reachable from it,
      // so it is a landing place rather than a dead end.
      if (!opened) await Linking.openSettings().catch(() => undefined);
      // Nothing about the radios changed, so there is nothing to re-read.
      return;
    }
  }
  getMeshService()?.retryRadios();
}
