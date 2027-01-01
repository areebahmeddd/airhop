// One event emitter per phone.
//
// `mesh-service.ts` subscribes to native events through React Native's global
// `DeviceEventEmitter`, and the native modules emit through the same one. That
// is correct for an app, where there is one phone. In a simulation every phone
// needs its own, or each one receives every other one's native events.
//
// `jest.isolateModules` does not deliver that. Stores, mesh-service and the
// native harness modules are isolated per sandbox, but `react-native` is pinned
// by the jest-expo preset before any test code runs and survives
// `jest.resetModules()`. Swapping the emitter between sandbox builds does not
// help either: Babel compiles `DeviceEventEmitter.addListener(...)` into a
// property read at call time, so every phone reads whatever was installed last.
//
// The failure is silent. Every phone registers links it is not party to and
// receives every packet delivered to anyone, so a 4-hop relay chain
// "succeeds" with nothing having relayed anything.
//
// So one router replaces the shared emitter and is told which phone is
// executing: `DeviceOS.runOnThread` wraps every native-to-JS callback, and
// `SimDevice.launch` wraps subscription. Subscriptions are filed under that
// phone, and emissions are delivered only to it.
//
// smoke.test.ts asserts this holds. If that test goes red, nothing else in this
// directory means anything.

type Listener = (body: unknown) => void;

interface Subscription {
  remove: () => void;
}

class DeviceEventRouter {
  // deviceID -> event name -> listeners
  private readonly byDevice = new Map<string, Map<string, Set<Listener>>>();
  // Anything subscribed outside a device context. Nothing in the simulation
  // should land here, but it is kept so a stray subscriber cannot throw.
  private readonly unowned = new Map<string, Set<Listener>>();
  private current: string | null = null;

  // Run `fn` as `deviceID`. Re-entrant: a device's callback can call into code
  // that runs as the same device without losing the outer frame.
  runAs<T>(deviceID: string, fn: () => T): T {
    const previous = this.current;
    this.current = deviceID;
    try {
      return fn();
    } finally {
      this.current = previous;
    }
  }

  private bucket(deviceID: string | null): Map<string, Set<Listener>> {
    if (deviceID === null) return this.unowned;
    let map = this.byDevice.get(deviceID);
    if (map === undefined) {
      map = new Map();
      this.byDevice.set(deviceID, map);
    }
    return map;
  }

  addListener(eventType: string, listener: Listener): Subscription {
    const owner = this.current;
    const events = this.bucket(owner);
    let set = events.get(eventType);
    if (set === undefined) {
      set = new Set();
      events.set(eventType, set);
    }
    set.add(listener);
    return {
      remove: () => {
        set?.delete(listener);
      },
    };
  }

  emit(eventType: string, body?: unknown): void {
    // An emission with no device context is a harness bug, and reaches only the
    // unowned bucket rather than every phone.
    const events = this.bucket(this.current);
    const set = events.get(eventType);
    if (set === undefined) return;
    for (const listener of [...set]) listener(body);
  }

  // Drop everything a phone subscribed, for teardown.
  forget(deviceID: string): void {
    this.byDevice.delete(deviceID);
  }

  // Listeners registered with no device context, which is always a harness bug:
  // no phone's events would reach them.
  unownedCount(): number {
    let n = 0;
    for (const set of this.unowned.values()) n += set.size;
    return n;
  }

  eventNamesFor(deviceID: string): string[] {
    return [...(this.byDevice.get(deviceID)?.keys() ?? [])];
  }

  // Between scenarios. The router outlives any one world (it is process-wide by
  // necessity), so a scenario that reuses a device id would otherwise inherit
  // the previous scenario's listeners.
  reset(): void {
    this.byDevice.clear();
    this.unowned.clear();
    this.current = null;
  }
}

// One router for the process, parked on globalThis, the one namespace no module
// registry can duplicate.
//
// A module-scope `const router` is not enough. Jest evaluates a `jest.mock`
// factory in whichever registry first requires the mocked module, which for a
// sandboxed phone is that phone's isolated registry. The factory's
// `require("./event-router")` and this harness's own import would resolve to
// different copies of this file. mesh-service would subscribe on one while
// `runAs` set the current device on the other, every listener would fall into
// the unowned bucket, and every phone would receive every other phone's native
// events.
const ROUTER_KEY = "__airhopSimEventRouter";

function sharedRouter(): DeviceEventRouter {
  const g = globalThis as Record<string, unknown>;
  let existing = g[ROUTER_KEY] as DeviceEventRouter | undefined;
  if (existing === undefined) {
    existing = new DeviceEventRouter();
    g[ROUTER_KEY] = existing;
  }
  return existing;
}

export function eventRouter(): DeviceEventRouter {
  return sharedRouter();
}

// The module body a test file installs in place of RCTDeviceEventEmitter.
//
// `jest.mock` intercepts at RESOLUTION, so every path that reaches the emitter
// (react-native's index getter, a direct require, whatever the jest-expo preset
// captured at setup) gets the router. Patching the emitter object after the
// fact is not reliable: the emitter is reachable as more than one object, and
// assigning to the wrong one fails silently.
export function routerModule(): {
  __esModule: true;
  default: DeviceEventRouter;
} {
  return { __esModule: true, default: sharedRouter() };
}

export type { DeviceEventRouter };
