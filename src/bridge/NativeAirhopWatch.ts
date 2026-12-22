// The native contract for the watch companion: Apple Watch over
// WatchConnectivity, Wear OS over the Wearable Data Layer.
//
// Hand-maintained, not Codegen input. See NativeAirhopBLE.ts for why.
//
// Backed by AirhopWatchModule.kt (Android) and AirhopWatchModule.swift (iOS).
// Native carries the state and the panic request and judges neither;
// services/watch-link.ts does.
//
// Events emitted by native code:
//
//   AirhopWatch.panicRequested  {}   iOS: a request is waiting in
//                                    takePanicRequest. Android runs the
//                                    "Airhop.WatchPanic" headless task instead.
import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  // Replaces the watch's state. Delivered when the watch can be reached; only
  // the newest survives.
  //
  //   UNSUPPORTED   no watch link now (an iPad, or Android without Play
  //                 services or a Wear OS companion app)
  //   SEND_FAILED   the Data Layer refused the write (Android)
  setState(json: string): Promise<void>;
  // The waiting request's ID, cleared as it is read. Null once 90 s old, so a
  // stalled start never wipes long after the watch gave up.
  takePanicRequest(): Promise<string | null>;
  // Ends the background time iOS granted for the request. Resolves at once on
  // Android, whose headless task ends with the JS promise.
  endPanicRequest(): Promise<void>;

  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

export default TurboModuleRegistry.get<Spec>("AirhopWatch");
