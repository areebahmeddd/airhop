// Orchestrated panic wipe: clears all keys and message data in one call.
//
// This is the single entry point for the "triple-tap logo" wipe gesture and
// any other UI surface that needs to destroy user data. In order, matching the
// step numbers below:
//   0. Silences a live ring, records the intent, then stops everything that
//      could write this identity back to disk.
//   1. Starts removing every private key from the OS keychain, awaited after 3.
//   2. Clears every MMKV partition and the wallet file.
//   3. Resets in-memory state.
//   4. Empties the cache directory (photos, videos, voice notes), which is not
//      in MMKV and would otherwise survive.
//   Then the slow native steps (the notification tray, the widget, the
//   clipboard, Tor's state), and 5. clears the intent.
//
// The data goes before anything slow: a keychain or native call that stalls
// must not hold messages on disk for its deadline, in a gesture whose threat
// model is a phone being taken.
//
// This takes real time on a device with real data on it, and two rules follow
// from that: every step that can stall is time-boxed, and the sequence is
// resumable if the process dies partway through (see ./wipe-marker).
//
// After this call the app is left in an empty, first-run state, and the next
// identity comes from onboarding.

import NativeAirhopTor from "@bridge/NativeAirhopTor";
import { wipeAllSecrets } from "@core/crypto/keychain";
import { dropPendingProcessedEvents } from "@core/nostr/processed-events";
import { clearClipboard } from "@platform/clipboard";
import { useActivityStore } from "@store/activity-store";
import { useBlockedStore } from "@store/blocked-store";
import { useBoardStore } from "@store/board-store";
import { useChannelMembersStore } from "@store/channel-members-store";
import { dropPendingChatPersistence, useChatStore } from "@store/chat-store";
import { clearDrafts } from "@store/composer-drafts";
import { useContactsStore } from "@store/contacts-store";
import { useGeohashBookmarksStore } from "@store/geohash-bookmarks-store";
import { clearOwedGroupStates } from "@store/group-invite-outbox";
import { useGroupStore } from "@store/group-store";
import { useIncomingRingStore } from "@store/incoming-ring-store";
import { useLocationNotesStore } from "@store/location-notes-store";
import { useMeshStateStore } from "@store/mesh-state-store";
import { getStorage } from "@store/mmkv";
import { useNostrKeysStore } from "@store/nostr-keys-store";
import { useOutboxStore } from "@store/outbox-store";
import { usePeerStore } from "@store/peer-store";
import { usePlaceNamesStore } from "@store/place-names-store";
import { useRingStore } from "@store/ring-store";
import { useSettingsStore } from "@store/settings-store";
import { useTransferStore } from "@store/transfer-store";
import {
  resetWalletStorage,
  useWalletStore,
  wipeWalletStorage,
} from "@store/wallet-store";
import { settleOr, withTimeout } from "@utils/with-timeout";
import { wipeCacheDirectory } from "./attachment-cache";
import {
  clearBackgroundNotice,
  stopBackgroundNotice,
} from "./background-notice";
import { cancelBlossomUploads } from "./blossom-upload";
import { resetBoardAlerts } from "./board-alerts";
import { syncAutoStartOnBoot } from "./boot-sync";
import { settleLiveVideoWork } from "./live-video-work";
import { clearLocationCache } from "./location-service";
import { stopNotificationPipeline } from "./notification-pipeline";
import { dismissAllNotifications } from "./notification-service";
import { setNutzapRebinder, stopNutzapWatcher } from "./nutzap-watcher-handle";
import { cancelRemoteMediaDownloads } from "./remote-media-fetch";
import { teardownTorState } from "./tor-teardown-handle";
import { cancelAllVideoPreparation } from "./video-prepare";
import { resetWalletService } from "./wallet-service";
import { bumpWipeGeneration } from "./wipe-generation";
import { beginPanicWipe, condemnIdentity, endPanicWipe } from "./wipe-marker";

// Ceiling on the two best-effort steps that run after the data is destroyed.
// Long enough for a normal native round trip, short enough that the confirm
// sheet never looks stuck on the one gesture that has to feel instant.
const BEST_EFFORT_TIMEOUT_MS = 2_000;

// Ceiling on the keychain wipe, the one step everything else waits behind.
//
// A Keystore that stalls does not reject, it never answers, so only a deadline
// separates it from one about to succeed. `keysDestroyed: false` already carries
// that answer to the alert, the wipeIncomplete banner and the next launch's
// retry. Generous, because a healthy delete is a few milliseconds: past this the
// binder is wedged rather than the device slow.
const KEY_WIPE_TIMEOUT_MS = 5_000;

// The IDs used by all MMKV storage instances in src/store/ and src/core/.
// peer-store is intentionally absent: it uses in-memory Zustand with no MMKV
// persistence, so it resets automatically when the process restarts.
// wallet-store is absent here on purpose: it is encrypted, so it is destroyed
// by wipeWalletStorage below rather than cleared through this list.
// blocked-store records who this identity has blocked, which is tied to this
// identity's relationships, same as chat data, so it goes too.
// If a new persisted store is added, add its MMKV ID here.
// One exception, and it is not an oversight: the wipe marker's partition
// (services/wipe-marker) must never appear here. It records that this wipe is
// running, so clearing it halfway through destroys the only thing that could
// finish the job after a crash.
// outbox-store holds undelivered plaintext DMs awaiting a route, exactly the
// kind of content a panic wipe exists to destroy, so it must be cleared too.
// contacts-store holds who this identity knows, plus their public keys, the
// social graph a panic wipe is meant to erase.
// activity-store holds the notification feed: message previews and sender
// names, exactly the plaintext content a panic wipe must destroy.
// settings-store holds only device preferences (theme, quality), but a wipe is
// meant to leave a clean first-run state, so it is reset too.
export const MMKV_STORE_IDS = [
  "chat-store",
  "blocked-store",
  "outbox-store",
  "contacts-store",
  "activity-store",
  "settings-store",
  // board-store holds signed public bulletin-board posts tied to this identity's
  // signing key; a wipe erases them along with the rest of this identity's data.
  "board-store",
  // prekey-store holds peers' prekey bundles and internet DM prekeys, which say
  // who this identity talks to. Our own prekey private keys are keychain items.
  "prekey-store",
  // courier-store holds sealed envelopes carried for other people. Unreadable
  // here (each is Noise X to a key this device does not hold), but a bag of a
  // neighbor's mail is evidence this phone stood next to whoever deposited it,
  // and a recipient tag names who it is for to anyone who heard that person
  // announce.
  "courier-store",
  // group-store holds private-group epoch keys, which decrypt every group
  // message; destroy them on panic like any other conversation key material.
  "group-store",
  // group-invite-outbox holds signed group states owed to members who were not
  // reachable yet, each carrying the same epoch key. Same reasoning as above.
  "group-invite-outbox",
  // geohash-bookmarks-store holds cells the user saved; a bookmark reveals a
  // place they care about, so it is erased with the rest of their data.
  "geohash-bookmarks-store",
  // place-names-store caches geocoded names for cells the user has opened, which
  // trace the places they have been active in; cleared on panic.
  "place-names-store",
  // ring-store holds who rang whom and when, and any active snooze: the
  // same relationship and timing metadata activity-store is here for.
  "ring-store",
  // move-marker records a transfer in progress. Unlike the wipe marker it
  // belongs here: an erased phone has no transfer left to recover.
  "move-marker",
  // nostr-processed-events lists the gift wraps and courier mail this
  // identity opened, which says who writes to it, and the DMs disappearing
  // messages removed (store/expired-messages).
  "nostr-processed-events",
  // nostr-keys-store pairs the npubs that wrote to this identity with the mesh
  // peers they claim to be, the same who-talks-to-whom the inbox IDs reveal.
  "nostr-keys-store",
  // held-quick-actions holds replies typed into notifications and not sent
  // yet: message content, like the conversations above.
  "held-quick-actions",
  // dm-relay-list holds a digest of the account's published relay list,
  // which names the account.
  "dm-relay-list",
] as const;

// What the wipe managed to do. Only the one claim the caller must not make
// falsely: everything else is best-effort and its failure changes nothing the
// user needs to decide about.
export interface PanicWipeResult {
  // False when the OS refused to release the keys: a locked Keychain on a
  // device that has booted but not been unlocked, which is precisely the
  // seizure case. Everything else is still destroyed; the secrets are not.
  keysDestroyed: boolean;
}

export async function panicWipe(): Promise<PanicWipeResult> {
  // Silence a live Ring alert first: emptying this store stops
  // ring-alert-sheet's loop and its overlay before the rest of the sequence
  // starts. The tray copy goes with every other notification near the end.
  useIncomingRingStore.getState().clearAll();

  // 0. Record the intent BEFORE anything is destroyed. Everything below is a
  //    sequence, not a transaction, and the process can die anywhere in it.
  //    See ./wipe-marker.
  beginPanicWipe();

  // 0a. Invalidate startup work still in flight. Stopping the watcher below
  //     only reaches one already installed; a startup mid-relay-publish would
  //     install its replacement afterwards. See wipe-generation.ts.
  bumpWipeGeneration();

  // 0b. Stop the live NIP-61 nutzap subscription. It holds this identity's
  //     Nostr private key in a closure and a relay subscription under its
  //     pubkey, so leaving it running would keep the two things a wipe most
  //     needs gone alive for the rest of the process.
  stopNutzapWatcher();
  // And forget HOW to rebuild it. The rebinder closes over this identity's wipe
  // generation and its wallet keys, and the mesh calls it on every transport
  // rebuild, so leaving it registered would let a later rebuild resurrect a
  // subscription under keys that no longer exist.
  setNutzapRebinder(null);

  // 0c. Stop turning arrivals into notifications. A packet still in flight
  //     would otherwise write a bell entry, a tray card and a badge for the
  //     identity being destroyed, in between the steps that clear them.
  stopNotificationPipeline();
  // And stop counting peers for the notice and the widget. Left running, its
  // next recount would write a fresh reading after the widget is cleared
  // below, and a wiped phone would read "nobody in range" for an identity
  // that no longer exists rather than "Open Airhop".
  stopBackgroundNotice();

  // 0d. Cancel any chat write still inside its throttle window, before
  //     anything is cleared. A pending write holds a plaintext snapshot of
  //     every thread and is armed to put it back on disk. Canceled rather than
  //     flushed: these bytes must not reach disk again.
  dropPendingChatPersistence();
  // The same for the inbox IDs waiting to be written, which say who writes to
  // this identity, and for anything an inbox still running records later.
  dropPendingProcessedEvents();

  // 1. Destroy all private keys from the OS secure enclave. This also removes
  //    the wallet store's AES key, making step 2's ciphertext unrecoverable.
  //
  //    Guarded, and the wipe continues either way. This is the step most likely
  //    to fail: the Keychain is unreadable on a device that has booted but not
  //    been unlocked, which is exactly the seizure scenario the panic wipe
  //    exists for. A throw that abandoned everything below would leave every
  //    MMKV partition, the wallet file and the media cache on disk behind a
  //    confirmation haptic.
  //
  //    Continuing is strictly better: the data goes even if the keys resist, and
  //    `keysDestroyed` is returned so the UI can tell the user the one thing
  //    they must not be lied to about.
  //
  //    wipeAllSecrets walks the item registry (expo-secure-store has no
  //    clear-all), attempting each even after one fails and throwing only if
  //    something was left behind.
  //
  //    Time-boxed as well as guarded: the try/catch covers a keychain that
  //    refuses, the deadline one that goes quiet. See KEY_WIPE_TIMEOUT_MS.
  //
  //    Issued here and awaited after step 3: a stalled Keystore would otherwise
  //    hold every message partition on disk for the whole deadline.
  const keysWiped = withTimeout(
    wipeAllSecrets().then(() => true),
    KEY_WIPE_TIMEOUT_MS,
    false,
  ).catch(() => false);

  // 2. Clear every MMKV partition, through the one handle each is persisted
  //    through. See store/mmkv for why a second handle is fatal.
  for (const id of MMKV_STORE_IDS) {
    getStorage(id).clearAll();
  }
  // The wallet is encrypted and asynchronously persisted, so it destroys
  // itself through the handle it owns rather than being deleted from here.
  // See wipeWalletStorage.
  wipeWalletStorage();

  // 3. Reset Zustand in-memory state so stale data does not appear after wipe.
  //    MMKV clearing above only affects persistence; live store state is separate.
  useChatStore.getState().clearAll();
  useWalletStore.getState().clearAll();
  usePeerStore.getState().clearAll();
  useOutboxStore.getState().clearAll();
  useContactsStore.getState().clearAll();
  useTransferStore.getState().clearAll();
  useActivityStore.getState().clearAll();
  useBoardStore.getState().clearAll();
  resetBoardAlerts();
  clearDrafts();
  useGroupStore.getState().clearAll();
  clearOwedGroupStates();
  useLocationNotesStore.getState().clearAll();
  useChannelMembersStore.getState().clearAll();
  useGeohashBookmarksStore.getState().clearAll();
  usePlaceNamesStore.getState().clearAll();
  useRingStore.getState().clearAll();
  useNostrKeysStore.getState().clearAll();
  useSettingsStore.getState().reset();
  // Lives outside every store this wipe clears (AirhopBootReceiver reads it
  // with no JS up), so a wiped identity would still auto-start into nothing.
  syncAutoStartOnBoot(false);
  useBlockedStore.setState({ blockedPeerIDs: [], blockedAliases: {} });
  // Transport health is live device state, not user data, but a wipe is meant
  // to leave a clean first-run state and the mesh is gone by this point. Left
  // as-is, the Mesh tab would keep showing the last identity's presence.
  useMeshStateStore.setState({
    bleBlocker: "starting",
    blePermissionBlocked: false,
    presenceStatus: "online",
    nostrConnected: false,
    // Tor is reset because it is a privacy *claim*, not just cosmetic state.
    // The wipe tears the transport down, but this flag drives the "Tor on ·
    // internet traffic routed" banner, so left set, the UI would keep
    // promising onion routing that is no longer running. A security indicator
    // that over-claims is worse than none.
    torActive: false,
    torBootstrap: "idle",
    // The gate holding the Nostr transport down while Tor is wanted and no
    // circuit can carry it. The wipe turns Tor off, so a gate left shut would
    // leave a fresh install with no internet half and a banner about a Tor
    // nobody asked for. teardownTorState clears it too; this covers either
    // ordering.
    nostrBlockedByTor: false,
    bridgeActive: false,
    bridgePeopleAcross: 0,
    // Also a claim rather than cosmetic state, drawn from traffic that no
    // longer exists. A first-run state should not open by diagnosing a mesh the
    // user has just destroyed.
    clockSkewed: false,
    // About an identity this wipe just destroyed.
    identityElsewhere: false,
    // Same rule, and no risk of disagreeing with the controller that publishes
    // it: destroyMeshService() ran before this, so the WiFiController holding
    // the last reading is already gone and the next one starts from "unknown"
    // too. Left set, a wipe on a phone with WiFi off would open the fresh
    // install on a note about a transport it has not tried yet.
    wifiFastPath: "unknown",
    // Same rule for the LAN transport, which a wipe has just switched off along
    // with every other setting. Left set, the Network screen would keep
    // describing a network this phone is no longer publishing on.
    lanState: "off",
    // Which cells we were listening in is a record of where the user was. It
    // goes with the mesh that was just destroyed, and null is the honest value
    // for a device that is no longer listening anywhere.
    liveGeoCells: null,
    // Cleared, not set, and the caller raises it a moment later if the keychain
    // actually refused something. A wipe that works must not leave the warning
    // from the one before it standing.
    wipeIncomplete: false,
  });

  // Drop the cached Cashu Wallet instances too: they hold the previous
  // identity's loaded keysets and a handle on the now-deleted store.
  resetWalletService();
  // And the wallet STORAGE bootstrap, which resetWalletService does not reach.
  //
  // deleteMMKV unlinks the file, but the JS handle and the resolved `ready`
  // promise are module scope and survive it. Left alone, the wallet would
  // report itself unlocked against a partition that no longer exists (an
  // empty-but-working Wallet tab rather than a first-run one), a later write
  // would recreate the file under the AES key whose keychain copy was just
  // destroyed (ciphertext no launch can open), and re-onboarding in the same
  // process would write the new identity's proofs under that dead key.
  resetWalletStorage();

  // The keychain's answer to step 1.
  const keysDestroyed = await keysWiped;
  // Recorded outside every partition cleared above (./wipe-marker), so a
  // relaunch before the user re-onboards cannot boot the identity that
  // survived. Set whichever item refused: both paths that write a new identity
  // clear it.
  if (!keysDestroyed) condemnIdentity();

  // 4. Empty the cache directory, not just the prefixed attachments: a
  //    picker's copy of something never sent, the saved QR card and, on iOS,
  //    tmp live under other names. See wipeCacheDirectory. Best-effort: a
  //    failure here must not abort the wipe, the keys and stores are already
  //    gone.
  //
  //    Before the tray, widget and Tor steps below: photos, voice notes and
  //    video are message content, and those steps are native round trips that
  //    can each take their full deadline.
  //
  //    Awaited: it yields between batches rather than holding the thread, and
  //    awaiting it is what keeps step 5 honest.
  //
  //    Video work and downloads first: a recording the stopped mesh is still
  //    finishing, a video still being shrunk, or a shared file still arriving
  //    would otherwise land in the cache just after it was emptied.
  cancelRemoteMediaDownloads();
  // Writes nothing, but would still send a file the wipe has just erased.
  cancelBlossomUploads();
  await settleOr(
    Promise.all([settleLiveVideoWork(), cancelAllVideoPreparation()]).then(
      () => undefined,
    ),
    BEST_EFFORT_TIMEOUT_MS,
    undefined,
  );
  try {
    await wipeCacheDirectory();
  } catch {
    // Cache directory missing or unreadable: nothing to clear.
  }

  // Tray and Tor, LAST on purpose.
  //
  // Neither runs before the keys, stores and cache are gone, because both are
  // slow: dismissing the shade is a native round trip, and wiping Arti polls
  // for its process to exit before deleting a directory tree. For a gesture
  // whose threat model is a phone being taken, running them first would spend
  // the seconds that matter on the notification shade and a Tor consensus
  // cache while the keys and the messages are still on disk. Neither depends on
  // the keys existing, so both belong after the data is gone.
  //
  // Time-boxed: both are best-effort, but the caller holds the confirm sheet
  // until this resolves.
  //
  // Dismiss every notification already in the shade. Each carries a sender
  // nickname and a message preview and survives the process, so a wipe that
  // left the lock screen showing the last conversations has not done what the
  // user asked.
  await settleOr(dismissAllNotifications(), BEST_EFFORT_TIMEOUT_MS, undefined);
  // The home screen widget is the same kind of surface: back to "Open Airhop",
  // with the count and its time gone, and the notice's count back to zero.
  await settleOr(clearBackgroundNotice(), BEST_EFFORT_TIMEOUT_MS, undefined);
  // The clipboard may still hold a copied token, recovery phrase or message.
  await settleOr(clearClipboard(), BEST_EFFORT_TIMEOUT_MS, false);

  // Stop Arti and destroy its data directory, on both platforms.
  //
  // Two things would otherwise survive the wipe. Arti keeps running, holding
  // live circuits for an identity that no longer exists. And its state lives
  // outside the media cache (Application Support on iOS, the files directory
  // on Android), so the media sweep above never reaches it: a cached
  // consensus, the guard nodes this device chose, directory data and
  // timestamps. That is on-disk evidence of the shape "this device used Tor,
  // around here, around then", which is exactly the inference a panic wipe
  // exists to destroy.
  //
  // The module rather than tor-routing, deliberately: tor-routing pulls in the
  // BLE native module at import, and this file has to stay loadable without a
  // native host. Best-effort, like every other step here. The JS side goes
  // first: the native status listener writes into the very store this wipe
  // reset above, and the module-level routing flag would otherwise stay true
  // while the store said false.
  teardownTorState();
  try {
    await settleOr(
      NativeAirhopTor?.wipeTorState() ?? Promise.resolve(),
      BEST_EFFORT_TIMEOUT_MS,
      undefined,
    );
  } catch {
    // The native module is absent from this build, or the directory was
    // already gone.
  }

  // Module state with a 5-minute TTL, and the wipe does not restart the
  // process: the next geohash channel would otherwise resolve from the position
  // the old identity observed.
  clearLocationCache();

  // 5. The sequence finished, so the next launch has nothing to resume.
  //
  //    Not in a `finally`, and not conditional on `keysDestroyed`: a throw on
  //    the way here means it did NOT finish, and the marker surviving is what
  //    makes the next launch pick it up. See endPanicWipe.
  endPanicWipe();

  // Whether the secrets themselves actually went. Everything else above is
  // best-effort and reported as done; this one the caller has to be able to tell
  // the user about, because "your keys are destroyed" is the single claim a
  // panic wipe must never make falsely.
  return { keysDestroyed };
}
