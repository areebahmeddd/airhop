// A transcription of ios/Airhop/AirhopBLEModule.swift, running against the OS
// model. Same contract as the Android transcription: branch for branch.
//
// Anchors, by Swift member:
//   ensureCentralManager / ensurePeripheralManager, created ONCE
//   applyState(), the reconciler every entry point funnels into
//   registerService()
//   startAdvertising, refuses per CBManagerState
//   startScanning, same
//   getRadioState, answers before any manager exists
//   centralManagerDidUpdateState, all six states
//   reportAdapterState, change-only
//   peripheralManagerDidUpdateState, all six states, real teardown

import { DeviceEventEmitter } from "react-native";
import type {
  BleNativeModule,
  RadioPort,
  RadioStateReport,
} from "./android-native";
import type { CBManagerState, DeviceOS } from "./os";

const EVT_LINK_CONNECTED = "AirhopBLE.linkConnected";
const EVT_LINK_DISCONNECTED = "AirhopBLE.linkDisconnected";
const EVT_LINK_MAX_FRAME_CHANGED = "AirhopBLE.linkMaxFrameChanged";
const EVT_ADAPTER_STATE = "AirhopBLE.adapterStateChanged";
const EVT_PACKET_RECEIVED = "AirhopBLE.packetReceived";
const EVT_RSSI_UPDATED = "AirhopBLE.rssiUpdated";

// How long CoreBluetooth takes to deliver the first didUpdateState after a
// manager is constructed.
const MANAGER_INIT_MS = 60;
// didAdd(service:) turnaround.
const SERVICE_ADD_MS = 10;

function rejectWith(code: string, message: string): Promise<never> {
  return Promise.reject(Object.assign(new Error(message), { code }));
}

export class IosBleModule implements BleNativeModule {
  private centralManager: { state: CBManagerState } | null = null;
  private peripheralManager: { state: CBManagerState } | null = null;
  // Written on service registration, cleared on a power cycle. Only read back
  // by the harness to confirm the service really was rebuilt.
  characteristic: object | null = null;

  private centralLinks = new Map<string, { generation: number }>();
  private readyCentralLinks = new Set<string>();
  private peripheralLinks = new Map<string, { generation: number }>();

  // Intent, separate from reality.
  private wantScanning = false;
  private wantAdvertising = false;
  private serviceRegistered = false;

  // Change-only reporting.
  private lastReportedEnabled: boolean | null = null;

  // Observables for the harness.
  centralManagersCreated = 0;
  peripheralManagersCreated = 0;
  advertising = false;
  scanning = false;

  authorized = true;

  constructor(private readonly os: DeviceOS) {
    os.onAdapterState(() => {
      if (this.centralManager !== null) {
        this.centralManager.state = this.os.cbState(this.authorized);
        this.os.runOnThread("bleQueue", () =>
          this.centralManagerDidUpdateState(),
        );
      }
      if (this.peripheralManager !== null) {
        this.peripheralManager.state = this.os.cbState(this.authorized);
        this.os.runOnThread("bleQueue", () =>
          this.peripheralManagerDidUpdateState(),
        );
      }
    });
  }

  // One manager each, for the life of the process.
  private ensureCentralManager(): { state: CBManagerState } {
    if (this.centralManager !== null) return this.centralManager;
    const manager: { state: CBManagerState } = { state: "unknown" };
    this.centralManager = manager;
    this.centralManagersCreated++;
    this.os.log(
      "native",
      "CBCentralManager_CREATED",
      `#${this.centralManagersCreated}`,
    );
    this.os.schedule(MANAGER_INIT_MS, () => {
      manager.state = this.os.cbState(this.authorized);
      this.centralManagerDidUpdateState();
    });
    return manager;
  }

  private ensurePeripheralManager(): { state: CBManagerState } {
    if (this.peripheralManager !== null) return this.peripheralManager;
    const manager: { state: CBManagerState } = { state: "unknown" };
    this.peripheralManager = manager;
    this.peripheralManagersCreated++;
    this.os.log(
      "native",
      "CBPeripheralManager_CREATED",
      `#${this.peripheralManagersCreated}`,
    );
    this.os.schedule(MANAGER_INIT_MS, () => {
      manager.state = this.os.cbState(this.authorized);
      this.peripheralManagerDidUpdateState();
    });
    return manager;
  }

  // The reconciler. Idempotent by construction.
  private applyState(): void {
    const before = `${this.scanning}/${this.advertising}`;
    this.applyStateInner();
    if (`${this.scanning}/${this.advertising}` !== before) {
      this.radioPort?.radiosChanged();
    }
  }

  private applyStateInner(): void {
    const centralReady = this.centralManager?.state === "poweredOn";
    const peripheralReady = this.peripheralManager?.state === "poweredOn";

    if (this.wantScanning && centralReady) {
      if (!this.scanning) {
        this.scanning = true;
        this.os.log("native", "SCANNING_STARTED");
      }
    } else if (this.scanning) {
      this.scanning = false;
      this.os.log("native", "SCANNING_STOPPED");
    }

    if (this.wantAdvertising && peripheralReady) {
      if (!this.serviceRegistered) {
        this.registerService();
      } else if (!this.advertising) {
        this.advertising = true;
        this.os.log("native", "ADVERTISING_STARTED");
      }
    } else if (this.advertising) {
      this.advertising = false;
      this.os.log("native", "ADVERTISING_STOPPED");
    }
  }

  private registerService(): void {
    this.characteristic = {};
    this.os.schedule(SERVICE_ADD_MS, () => {
      // didAdd(service:)
      this.serviceRegistered = true;
      this.applyState();
    });
  }

  private refusalFor(
    state: CBManagerState,
  ): { code: string; msg: string } | null {
    switch (state) {
      case "poweredOn":
        return null;
      case "unauthorized":
        return {
          code: "PERMISSION_DENIED",
          msg: "Bluetooth permission was denied",
        };
      case "unsupported":
        return {
          code: "UNSUPPORTED",
          msg: "This device does not support Bluetooth LE",
        };
      case "poweredOff":
        return { code: "RADIO_OFF", msg: "Bluetooth is switched off" };
      default:
        return { code: "RADIO_OFF", msg: "Bluetooth is not ready yet" };
    }
  }

  async startAdvertising(
    _serviceUUID: string,
    _localName: string,
  ): Promise<void> {
    this.wantAdvertising = true;
    const manager = this.ensurePeripheralManager();
    const refusal = this.refusalFor(manager.state);
    if (refusal !== null) return rejectWith(refusal.code, refusal.msg);
    this.applyState();
  }

  async stopAdvertising(): Promise<void> {
    this.wantAdvertising = false;
    this.applyState();
  }

  async startScanning(_serviceUUIDs: string[]): Promise<void> {
    this.wantScanning = true;
    const manager = this.ensureCentralManager();
    const refusal = this.refusalFor(manager.state);
    if (refusal !== null) return rejectWith(refusal.code, refusal.msg);
    this.applyState();
  }

  async stopScanning(): Promise<void> {
    this.wantScanning = false;
    this.applyState();
  }

  // Answers honestly before any manager exists, by building the
  // one shared manager here rather than reading a nil.
  async getRadioState(): Promise<RadioStateReport> {
    const manager = this.ensureCentralManager();
    let authorization: RadioStateReport["authorization"];
    if (!this.authorized) {
      // iOS never re-prompts once denied, so denial is permanent.
      authorization = "blocked";
    } else if (manager.state === "unknown") {
      authorization = "unknown";
    } else {
      authorization = "granted";
    }
    return {
      supported: manager.state !== "unsupported" && this.os.hasBluetooth,
      poweredOn: manager.state === "poweredOn",
      authorization,
      // Never gates BLE on iOS: CoreBluetooth has no location coupling to
      // assert away, so there is nothing for the blocker to consider.
      // CoreBluetooth exposes no scan-rate control, so a battery reading would
      // have nothing to drive.
      batteryPercent: -1,
      charging: false,
      powerSaveMode: false,
    };
  }

  // No such API on iOS; the caller falls back to Settings.
  async requestEnableBluetooth(): Promise<boolean> {
    return false;
  }

  // Background BLE comes from UIBackgroundModes, not from this module.
  async setBackgroundServiceEnabled(_enabled: boolean): Promise<void> {
    return;
  }

  // No-op: CoreBluetooth has no scan-rate knob and already throttles background
  // BLE on the app's behalf.
  async setPowerMode(_mode: string): Promise<void> {
    return;
  }

  // Every CBManagerState does its own work.
  private centralManagerDidUpdateState(): void {
    const state = this.centralManager?.state ?? "unknown";
    this.reportAdapterState(state === "poweredOn");

    switch (state) {
      case "poweredOn":
        this.applyState();
        break;
      case "poweredOff":
      case "unauthorized":
      case "resetting":
        this.retireAllCentralLinks();
        this.scanning = false;
        break;
      case "unsupported":
        this.scanning = false;
        break;
      case "unknown":
        break;
    }
    this.radioPort?.radiosChanged();
  }

  private reportAdapterState(enabled: boolean): void {
    if (this.lastReportedEnabled === enabled) return;
    this.lastReportedEnabled = enabled;
    this.emitEvent(EVT_ADAPTER_STATE, { enabled });
  }

  private retireAllCentralLinks(): void {
    for (const linkID of this.centralLinks.keys()) {
      this.emitEvent(EVT_LINK_DISCONNECTED, { linkID });
    }
    this.centralLinks.clear();
    this.readyCentralLinks.clear();
  }

  private retireAllCentralSubscribers(): void {
    for (const linkID of this.peripheralLinks.keys()) {
      this.emitEvent(EVT_LINK_DISCONNECTED, { linkID });
    }
    this.peripheralLinks.clear();
  }

  // The method that can leave an iPhone invisible.
  private peripheralManagerDidUpdateState(): void {
    const state = this.peripheralManager?.state ?? "unknown";
    switch (state) {
      case "poweredOn":
        // CoreBluetooth discards registered services across a power cycle.
        this.serviceRegistered = false;
        this.advertising = false;
        this.applyState();
        break;
      case "poweredOff":
      case "unauthorized":
      case "resetting":
        this.retireAllCentralSubscribers();
        this.serviceRegistered = false;
        this.advertising = false;
        this.characteristic = null;
        break;
      case "unsupported":
        this.advertising = false;
        break;
      case "unknown":
        break;
    }
    this.radioPort?.radiosChanged();
  }

  // RCTEventEmitter.sendEventWithName: dropped with no JS runtime, and dropped
  // while the module's listener count is zero. Only the module's own
  // addListener raises that count, which NativeEventEmitter calls and
  // DeviceEventEmitter never does, so a subscription that skips the module
  // hears nothing here, as on a phone. iOS has no equivalent of the Android
  // crash.
  private emitEvent(name: string, body: Record<string, unknown>): void {
    if (!this.os.jsRuntimeReady) {
      this.os.log("native", "EVENT_DROPPED_NO_JS", name);
      return;
    }
    if (this.listenerCount === 0) {
      this.os.log("native", "EVENT_DROPPED_NO_LISTENERS", name);
      return;
    }
    DeviceEventEmitter.emit(name, body);
  }

  // The radio model delivers every write at once, so nothing ever waits in
  // the link's queue: the depth is always 0 and no deadline can expire.
  async writeToLink(
    linkID: string,
    dataBase64: string,
    _ttlMs: number,
  ): Promise<number> {
    if (this.centralLinks.has(linkID)) {
      if (!this.readyCentralLinks.has(linkID)) {
        return rejectWith("NOT_READY", `Link ${linkID} is not notifying yet`);
      }
      const link = this.centralLinks.get(linkID);
      if (link !== undefined && link.generation !== this.os.gattGeneration) {
        return rejectWith("WRITE_BUSY", "stale link");
      }
      this.radioPort?.write(linkID, dataBase64);
      return 0;
    }
    if (this.peripheralLinks.has(linkID)) {
      this.radioPort?.write(linkID, dataBase64);
      return 0;
    }
    return rejectWith("UNKNOWN_LINK", `No active link with ID ${linkID}`);
  }

  // Connection priority while a stream runs. The radio model has no
  // connection latency, so this only records what was asked.
  liveMediaActive = false;

  async setLiveMediaActive(active: boolean): Promise<void> {
    this.liveMediaActive = active;
  }

  // RCTEventEmitter's addListener: / removeListeners:, one count for every
  // event the module raises.
  private listenerCount = 0;

  addListener(_eventName: string): void {
    this.listenerCount++;
  }

  removeListeners(count: number): void {
    this.listenerCount = Math.max(0, this.listenerCount - count);
  }

  // ---- shared radio medium ----

  radioPort: RadioPort | null = null;

  // The rule that costs iPhone-to-Android discovery: once the app leaves the
  // foreground CoreBluetooth moves the service UUID into the advertisement
  // overflow area and drops the local name, so only another iOS device scanning
  // for that exact UUID can still see it. Modeled here rather than in the
  // medium because it is a property of THIS radio, and the medium only has to
  // ask whether the far side is an iPhone.
  get discoverable(): boolean {
    return this.advertising;
  }

  get discoverableToAndroid(): boolean {
    return this.advertising && this.os.appForeground;
  }

  get canScan(): boolean {
    return this.scanning;
  }

  fabricLinkUp(
    linkID: string,
    role: "central" | "peripheral",
    rssi: number,
    maxFrame?: number,
  ): void {
    const generation = this.os.gattGeneration;
    if (role === "central") {
      this.centralLinks.set(linkID, { generation });
      this.readyCentralLinks.add(linkID);
    } else {
      this.peripheralLinks.set(linkID, { generation });
    }
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_LINK_CONNECTED, { linkID, role, rssi, maxFrame });
    });
  }

  // The central's MTU exchange landed after it subscribed, which iOS notices
  // on its next write.
  fabricMaxFrameChanged(linkID: string, maxFrame: number): void {
    if (!this.peripheralLinks.has(linkID)) return;
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_LINK_MAX_FRAME_CHANGED, { linkID, maxFrame });
    });
  }

  fabricLinkDown(linkID: string): void {
    const had =
      this.centralLinks.delete(linkID) || this.peripheralLinks.delete(linkID);
    this.readyCentralLinks.delete(linkID);
    if (!had) return;
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_LINK_DISCONNECTED, { linkID });
    });
  }

  fabricDeliver(linkID: string, dataBase64: string): void {
    if (!this.centralLinks.has(linkID) && !this.peripheralLinks.has(linkID)) {
      return;
    }
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_PACKET_RECEIVED, { linkID, dataBase64 });
    });
  }

  fabricRssi(linkID: string, rssi: number): void {
    if (!this.centralLinks.has(linkID) && !this.peripheralLinks.has(linkID)) {
      return;
    }
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_RSSI_UPDATED, { linkID, rssi });
    });
  }

  liveLinkIDs(): string[] {
    return [...this.centralLinks.keys(), ...this.peripheralLinks.keys()];
  }

  // ---- test affordances ----

  simulatePeerConnect(linkID: string): void {
    if (!this.scanning) return;
    this.centralLinks.set(linkID, { generation: this.os.gattGeneration });
    this.readyCentralLinks.add(linkID);
    this.os.runOnThread("bleQueue", () => {
      this.emitEvent(EVT_LINK_CONNECTED, {
        linkID,
        role: "central",
        rssi: -60,
      });
    });
  }
}

export { EVT_ADAPTER_STATE, EVT_LINK_CONNECTED, EVT_LINK_DISCONNECTED };
