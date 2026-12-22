// How to tear down live Tor state, held where the panic wipe can reach it.
//
// tor-routing owns the native status subscription and the relay route, but it
// reaches the mesh service at import time, and panic-wipe.ts has to stay
// loadable without a native host. A module with no imports of its own sits
// between them, like nutzap-watcher-handle.
//
// Without this a wipe leaves the native status listener writing into the store
// the wipe has just reset, and the relay route on a Tor proxy that has stopped.

type TeardownFn = () => void;

let teardown: TeardownFn | null = null;

// Registered by tor-routing when it first installs a watcher.
export function setTorTeardown(next: TeardownFn | null): void {
  teardown = next;
}

// Drop the status subscription and reset the route and the Tor claim. Safe to
// call when nothing is installed.
export function teardownTorState(): void {
  try {
    teardown?.();
  } catch {
    // The subscription was already removed, or the native module has gone.
  }
}
