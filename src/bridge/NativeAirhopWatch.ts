// The native contract for the watch companion: Apple Watch over
// WatchConnectivity, Wear OS over the Wearable Data Layer.
//
// Hand-maintained, not Codegen input. See NativeAirhopBLE.ts for why.
//
// Backed by AirhopWatchModule.swift (iOS) and AirhopWatchModule.kt (Android).
// Native carries a state string down to the watch and a panic request up from
// it, and judges neither: what the state holds, whether a request is honored
// and the wipe itself are services/watch-link.ts.
//
// Events emitted by native code:
//
//   AirhopWatch.panicRequested  {}   iOS: a request is waiting in
//                                    takePanicRequest. Android runs the
//                                    "Airhop.WatchPanic" headless task instead.
import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  // The latest state for the watch, replacing the one before. A mailbox write,
  // not a delivery: the watch receives it when it can, and only the newest
  // survives (application context on iOS, an urgent DataItem on Android).
  //
  //   UNSUPPORTED   no watch link on this phone: iOS without WatchConnectivity
  //                 support, Android without Google Play services
  //   SEND_FAILED   Android: the Data Layer refused the write, as it does with
  //                 no Wear OS app on the phone
  setState(json: string): Promise<void>;
  // The ID of the panic request the watch sent, or null, cleared as it is
  // read so a request is answered once.
  takePanicRequest(): Promise<string | null>;
  // The request is answered. Ends the background time iOS granted for it;
  // resolves at once on Android, whose headless task ends with the JS promise.
  endPanicRequest(): Promise<void>;

  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

// `get`, not `getEnforcing`: a missing module is an answer, not a crash.
export default TurboModuleRegistry.get<Spec>("AirhopWatch");
