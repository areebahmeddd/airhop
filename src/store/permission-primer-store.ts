// Backing store for the one-time permission primer.
//
// The primer explains why a chat app is about to ask for Bluetooth and
// Location, shown once, immediately before the OS dialog.
//
// It is a store, like alert-store, because startMeshWithPermissions() has to
// await it: a module-level async function with no access to React state.
//
// Not a gate. It resolves whether the user reads it or not, it is shown at most
// once per install (see settings-store.permissionPrimerSeen), and nothing
// downstream branches on it. It is there because a denial at the OS prompt is
// expensive: after two refusals Android blocks the permission for good, leaving
// Settings as the only way back.

import { create } from "zustand";

interface PrimerState {
  visible: boolean;
  show: () => void;
  hide: () => void;
}

export const usePermissionPrimerStore = create<PrimerState>((set) => ({
  visible: false,
  show() {
    set({ visible: true });
  },
  hide() {
    set({ visible: false });
  },
}));

// Resolved when the user dismisses the primer. Held at module scope so a second
// caller cannot strand the first one's promise.
let pending: (() => void) | null = null;

// Show the primer and resolve once it has been acknowledged.
//
// Never rejects and never hangs: if the primer is already up, this resolves
// immediately rather than queueing behind it, because the caller is startup.
export function showPermissionPrimer(): Promise<void> {
  if (usePermissionPrimerStore.getState().visible) return Promise.resolve();
  return new Promise<void>((resolve) => {
    pending = resolve;
    usePermissionPrimerStore.getState().show();
  });
}

// Called by the primer screen's single button, and by anything that tears the
// screen down. Safe to call when nothing is waiting.
export function acknowledgePermissionPrimer(): void {
  usePermissionPrimerStore.getState().hide();
  const resolve = pending;
  pending = null;
  resolve?.();
}
