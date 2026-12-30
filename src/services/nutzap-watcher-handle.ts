// The live NIP-61 nutzap subscription, held where both the startup path and the
// panic wipe can reach it.
//
// A module with no imports of its own, and therefore no cycle. A panic wipe
// destroys the mesh, the keys and every store. A subscription left running
// against the wiped identity would hold its Nostr private key alive in a
// closure for the rest of the process.

type StopFn = () => void;

let stop: StopFn | null = null;

// Install the current watcher, replacing (and stopping) any previous one. Pass
// null to clear without starting a new one.
export function setNutzapWatcher(next: StopFn | null): void {
  if (stop !== null && stop !== next) {
    try {
      stop();
    } catch {
      // A watcher whose relay pool is already closed. Nothing to do.
    }
  }
  stop = next;
}

// Tear the watcher down and forget it. Safe to call when none is running.
export function stopNutzapWatcher(): void {
  setNutzapWatcher(null);
}

// How to build a watcher against whatever Nostr client is current.
//
// The watcher captures a NostrClient instance, which does not survive a
// transport rebuild (toggling Tor or internet fallback), so it has to be
// rebuilt with the client or incoming nutzaps stop being redeemed.
//
// Registered by the startup path, which owns the wallet keys and the alert it
// raises, and called by the mesh service after it builds a transport. The
// indirection is what keeps mesh-service from importing the wallet layer.
type RebindFn = () => void;

let rebind: RebindFn | null = null;

export function setNutzapRebinder(next: RebindFn | null): void {
  rebind = next;
}

// Re-establish the watcher against the current client. A no-op before the
// startup path has registered one, and after a panic wipe clears it.
export function rebindNutzapWatcher(): void {
  try {
    rebind?.();
  } catch {
    // The wallet is locked, or there is no mint configured. Payments over the
    // radio are unaffected, and only the internet-side watcher is missing.
  }
}
