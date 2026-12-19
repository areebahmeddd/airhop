// The native contract for the BLE mesh radios.
//
// Hand-maintained, NOT Codegen input: package.json declares no `codegenConfig`.
// The modules behind it are legacy bridge modules (RCT_EXTERN_REMAP_MODULE on
// iOS, ReactContextBaseJavaModule on Android) resolved through the New
// Architecture interop layer, which is what TurboModuleRegistry returns below.
// The spec shape is kept so a Codegen migration has a starting point and both
// platforms stay honest about exposing the same surface.
//
// Raw I/O only. Protocol logic belongs in core/.
import type { TurboModule } from "react-native";
import { TurboModuleRegistry } from "react-native";

export interface Spec extends TurboModule {
  // Peripheral role: make this device visible to scanners.
  //
  // Rejects rather than resolving when the radio cannot start (RADIO_OFF,
  // PERMISSION_DENIED, UNSUPPORTED). Accepting the call and doing nothing leaves
  // dead radios behind a UI that believes they are running.
  //
  // UNSUPPORTED is narrower on Android, meaning "no peripheral role" while
  // scanning still works, than on iOS, where it means no Bluetooth at all. The
  // radio controller latches it as never-advertise-again: correct for Android,
  // redundant on iOS where `supported` is already false.
  //
  // Asked mid-reset (CoreBluetooth `.resetting` or `.unknown`), iOS records the
  // intent, rejects, then starts once the adapter settles; Android only rejects.
  // So the controller can briefly believe advertising is off while it is on, and
  // the next reconcile corrects it. Kept because it recovers without a retry tick.
  startAdvertising(serviceUUID: string, localName: string): Promise<void>;
  stopAdvertising(): Promise<void>;

  // Central role: scan for other devices. Same rejection contract.
  startScanning(serviceUUIDs: string[]): Promise<void>;
  stopScanning(): Promise<void>;

  // Write raw bytes to a connected peer, base64-encoded for bridge safety.
  // Each link has its own FIFO queue in native, released as the radio takes
  // each write.
  //
  // `ttlMs` is how long the write may wait in that queue: greater than 0, it
  // is dropped unsent once it has waited longer, at the head or when a later
  // write is queued; 0 never expires.
  // TypeScript sets it from the packet type (core/mesh/links/write-deadline.ts),
  // so native never reads the bytes.
  //
  // Resolves on enqueue, not on transmit, with the number of writes on that
  // link not yet handed to the radio, this one included: 0 when it was handed
  // over at once. That depth is what a live stream paces itself by. Rejects
  // WRITE_BUSY only when that link's queue is full (Android 256 entries or
  // 1 MiB, iOS 128 entries); a link that is unknown or not ready rejects with
  // its own code.
  writeToLink(
    linkID: string,
    dataBase64: string,
    ttlMs: number,
  ): Promise<number>;

  // Whether a live stream is being sent or received here. While true, native
  // raises connection priority: Android
  // requestConnectionPriority(CONNECTION_PRIORITY_HIGH) on its central GATTs,
  // iOS peripheral setDesiredConnectionLatency(.low). False lowers it again.
  // A hint, so JS ignores a rejection.
  setLiveMediaActive(active: boolean): Promise<void>;

  // Everything the device will report about whether BLE can run right now.
  //
  // Needed at startup, since adapterStateChanged only fires on a change. Must
  // answer before any native manager exists, or a healthy phone reports
  // Bluetooth off on every cold launch.
  getRadioState(): Promise<{
    supported: boolean;
    poweredOn: boolean;
    // "unknown" means the platform has not answered yet, not that it refused.
    // Android reports the three Bluetooth runtime permissions together.
    authorization: "granted" | "denied" | "blocked" | "unknown";
    // 0 to 100, or -1 when unreported. Feeds services/power-policy.ts. Always -1
    // on iOS, which exposes no scan-rate control for it to inform.
    batteryPercent: number;
    charging: boolean;
    // Android Battery Saver, read live. Always false on iOS, for the same
    // reason as batteryPercent.
    powerSaveMode: boolean;
  }>;

  // How hard to run the radios: "performance", "balanced", "power-saver" or
  // "ultra-low-power".
  //
  // Android applies scan mode, advertise mode, TX power, RSSI poll interval and
  // duty cycle together, because they are one decision: a duty-cycled LOW_POWER
  // scan beside a LOW_LATENCY advertise saves nothing. iOS is a no-op, having no
  // equivalent knob and already throttling background BLE. Declared on both so
  // the reconciler has one code path.
  //
  // Applying a mode restarts the scan, so callers send it only on a real change.
  setPowerMode(mode: string): Promise<void>;

  // Ask the OS to enable Bluetooth, so the Mesh banner can offer a one-tap fix
  // rather than describing where to go. Android shows the system dialog; iOS has
  // no such API and resolves false, leaving the caller to open Settings.
  requestEnableBluetooth(): Promise<boolean>;

  // Hold the process up so BLE and the relay socket survive backgrounding.
  //
  // Deliberately not tied to advertising: driving it from startAdvertising would
  // break "Invisible", which stops advertising while still scanning and relaying.
  // Android runs a foreground service; iOS is a no-op, since background BLE comes
  // from UIBackgroundModes.
  //
  // What the service's notice says belongs to AirhopApp, beside the home
  // screen widget that shows the same count.
  setBackgroundServiceEnabled(enabled: boolean): Promise<void>;

  // Required by the NativeEventEmitter contract.
  addListener(eventName: string): void;
  removeListeners(count: number): void;
}

// Events emitted by native code:
//
//   AirhopBLE.packetReceived    { linkID, dataBase64 }
//   AirhopBLE.linkConnected     { linkID, role: 'central' | 'peripheral', rssi,
//                                 maxFrame? }
//   AirhopBLE.linkMaxFrameChanged { linkID, maxFrame }
//   AirhopBLE.linkDisconnected  { linkID }
//   AirhopBLE.rssiUpdated       { linkID, rssi }
//   AirhopBLE.adapterStateChanged { enabled }
//   AirhopBLE.scanFailed        { errorCode }         Android
//   AirhopBLE.advertiseFailed   { errorCode }         Android
//   AirhopBLE.powerStateChanged { batteryPercent, charging }  Android
//   AirhopBLE.meshStopRequested {}                    Android
//
// Five of them carry a constraint worth stating:
//
// linkConnected's maxFrame is the longest frame the link delivers whole, a raw
// number TypeScript sizes fragments by. A central link takes long writes, so at
// least 512; a peripheral link notifies, which cannot be a long write, so only
// its central's negotiated MTU less 3: often under 512, and 20 before any
// exchange. Android never reports past 512, since from API 33 its write and
// notify calls throw on a longer value; iOS reports what CoreBluetooth allows,
// which an MTU of 517 puts a little past 512, and only relayed fragments cut by
// a peer ever use that. A link reporting none is taken at 512.
//
// linkMaxFrameChanged amends a peripheral link's maxFrame when the MTU exchange
// lands after the subscription: Android's server callbacks run on binder
// threads in no guaranteed order, and CoreBluetooth tells a peripheral of no
// change at all, so iOS reads the limit again on each inbound write.
//
// adapterStateChanged fires on a real change only. Emitting it from every
// CBManager state callback reads as a radio change, which restarts the radios,
// which builds a new manager, which fires another callback.
//
// scanFailed is Android's ScanCallback.onScanFailed: the platform refusing a scan
// after startScan() returned cleanly. It is the one radio failure the reconciler
// cannot observe for itself, since it already believes it is scanning, so without
// the event `actual.scanning` stays true forever and nothing retries. errorCode 6
// is SCAN_FAILED_SCANNING_TOO_FREQUENTLY and needs a longer stand-down than the
// usual backoff ladder. advertiseFailed is the same for AdvertiseCallback's
// onStartFailure, minus ADVERTISE_FAILED_ALREADY_STARTED, which native keeps:
// the advertiser it names is running.
//
// powerStateChanged is coalesced to meaningful battery movement, charger changes
// and the Battery Saver switch, not the per-1% stream ACTION_BATTERY_CHANGED
// delivers. Native applies no policy, only deciding when the number is worth
// reporting.
//
// meshStopRequested is the "Stop mesh" button on the foreground-service
// notification. Native raises it rather than stopping the radios itself, so the
// decision goes through the same presence path as the in-app control and the two
// cannot disagree.

export default TurboModuleRegistry.getEnforcing<Spec>("AirhopBLE");
