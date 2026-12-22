---
description: >
  Reference for the boundary between TypeScript and native code. Read this
  before adding or modifying anything in android/, ios/, native/ or src/bridge/.
  Native code exposes raw bytes; all protocol logic lives in TypeScript. Putting
  routing, parsing or crypto decisions in Swift or Kotlin is an architectural
  violation.
---

# Native Boundary

What Swift and Kotlin may do, what they must leave to TypeScript, and the shape every native contract takes. The module inventory is in [ARCHITECTURE.md section 14](../../docs/spec/ARCHITECTURE.md#14-native-modules), and background execution in [section 4](../../docs/spec/ARCHITECTURE.md#4-running-in-the-background).

## Key Files

| Path                                                                                                    | Holds                                                                                                                                                                                                                                                                           |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/bridge/Native*.ts`                                                                                 | The hand-maintained contracts, one per module                                                                                                                                                                                                                                   |
| `ios/Airhop/`                                                                                           | Swift modules                                                                                                                                                                                                                                                                   |
| `android/app/src/main/java/org/onemindlabs/airhop/`                                                     | Kotlin modules, by radio: `ble/`, `wifi/`, `lan/`, `tor/`, `voice/`, `video/`, `app/`, `service/`, `widget/`, `transport/`                                                                                                                                                      |
| `native/arti/`, `native/iptproxy/`                                                                      | Embedded Tor client (Rust) and pluggable transports (Go)                                                                                                                                                                                                                        |
| `src/core/mesh/links/link-registry.ts`                                                                  | Which peer is on which link                                                                                                                                                                                                                                                     |
| `android/app/src/test/`, `ios/Tests/`                                                                   | Native unit tests: framing and frame reading, Aware dial rules, BLE write queues and long writes, LAN interface filter and IPv4 literals, voice playback bursts, video surface registry and transcoding, Tor proxy, status and start failures, bridge transports, widget states |
| [`bitchat/Services/BLE/`](https://github.com/permissionlesstech/bitchat/tree/main/bitchat/Services/BLE) | Reference BLE implementation                                                                                                                                                                                                                                                    |

## The Rule

Native code is a thin I/O driver. It advertises, scans, connects, writes bytes and reports bytes and state changes. Everything else is in `src/core/`.

Native does **not**:

- parse packet headers, or check TTL, flags or type;
- make routing decisions, or know what a peer ID is;
- encrypt, decrypt or sign;
- decide whom to dial.

LAN native reports mDNS names and opens the sockets it is told to (`lan-controller.ts`, `lan-dial-policy.ts`). `AirhopLANModule.localSubnets` reports interface addresses and judges nothing; `isOnLocalSubnet` in `src/core/move/local-subnet.ts` decides whether a transfer code's address may be dialed. `connectToAddress` dials an address a session peer handed over, chosen in `lan-direct-dial.ts`; native refuses only what is not an IPv4 literal, so nothing is looked up, and `lanPort` reports the listener's port.

The exceptions are `native/arti/` and `native/iptproxy/`: a Tor client and its pluggable transports, each owning a SOCKS5 listener and its own lifecycle. They still know nothing about packets, routing or encryption, and both platforms build the same sources.

## Contract Conventions

- **Hand-maintained, not Codegen input.** `package.json` declares no `codegenConfig`. The modules are legacy bridge modules resolved through the New Architecture interop layer; the spec shape is kept so both platforms expose one surface and a Codegen migration has a starting point. No business logic in these files.
- **Bytes cross as base64 strings.** Encode before calling, decode on receipt.
- **Stream framing** on Wi-Fi Aware and LAN is `[u32 BE length][bytes]`, applied by native, byte-identical on both. BLE writes are single ATT values, 512 bytes at most; fragmentation happens in TypeScript. Native reports each BLE link's frame limit as a raw number (`maxFrame` on `linkConnected`, and `linkMaxFrameChanged` when the central's MTU exchange lands after its subscription): a central link takes long writes, a peripheral link only the notification its central's MTU allows. Android caps both at 512, since its stack throws on a longer value; iOS can report a little more on a large MTU, which only a relayed fragment uses.
- **Refuse, never pretend.** A start that cannot run rejects with a `code` the caller branches on (`RADIO_OFF`, `PERMISSION_DENIED`, `UNSUPPORTED`, `LAN_UNAVAILABLE` and so on), rather than resolving and leaving a dead radio behind a UI that believes it runs.
- **Optional modules** use `TurboModuleRegistry.get` and callers optional-chain: a missing module is an answer (unsupported), not a crash. Only `AirhopBLE` is `getEnforcing`. `NativeAirhopRelaySocket.ts` is the exception: a classic `RCTEventEmitter` read from `NativeModules`, so callers gate on `isRelaySocketNativeAvailable()`.
- **Events** go through `NativeEventEmitter`, named `<Module>.<event>`, except `TorStatusChanged` and `RelaySocketEvent`. Only a spec whose module emits carries `addListener` / `removeListeners`. Subscribe through the emitting module (`nativeEvents(module)` in `src/services/native-events.ts`), never `DeviceEventEmitter` alone: an iOS `RCTEventEmitter` drops every event while its listener count is zero, and only the module's own `addListener` raises it. Removing the subscriptions on stop lowers the count, so iOS stops sending while the mesh is stopped. `src/__tests__/lifecycle/native-events.test.ts` fails on an Airhop event subscribed without its module, and the iOS harness models the gate. `AirhopBLE.meshStopRequested` is the exception: Android only, emitted with no gate, and kept on `DeviceEventEmitter` so it holds no iOS count.
- **`linkID` is opaque**, assigned by native, and names a connection, not a peer. The one exception is a LAN link dialed at an address (`connectToAddress`), whose ID TypeScript chooses so it knows the link before `linkConnected` names it: TypeScript writes nothing to it until its peer has announced, and native sends no heartbeat on a mesh link until the far end has sent a frame. TypeScript binds a peer to a link when that peer announces directly on it, and `LinkRegistry.peerOf` attributes later traffic. A packet's `senderID` is plaintext and forgeable, so it never decides who is on the far end.

## Modules

TurboModule specs are named `Native<Name>.ts` in `src/bridge/`, Codegen's convention and the only PascalCase file names in `src/`.

| Spec                         | Registered as         | Platforms | Purpose                                                                                                             |
| ---------------------------- | --------------------- | --------- | ------------------------------------------------------------------------------------------------------------------- |
| `NativeAirhopBLE.ts`         | `"AirhopBLE"`         | Both      | BLE peripheral and central I/O, radio state, power mode                                                             |
| `NativeAirhopWiFi.ts`        | `"AirhopWiFi"`        | Both      | Wi-Fi Aware I/O; same-platform only (Android 12+, iOS 26+)                                                          |
| `NativeAirhopWiFiPairing.ts` | `"AirhopWiFiPairing"` | iOS       | Wi-Fi Aware pairing sheet; absent on Android                                                                        |
| `NativeAirhopLAN.ts`         | `"AirhopLAN"`         | Both      | mDNS discovery and TCP links, and the device-transfer socket                                                        |
| `NativeAirhopVoice.ts`       | `"AirhopVoice"`       | Both      | AAC-LC capture and playback for live voice                                                                          |
| `NativeAirhopVideo.ts`       | `"AirhopVideo"`       | Both      | H.264 camera encode, decode onto a surface and MP4 recording for live video, and one transcode pass of a file       |
| `NativeAirhopTor.ts`         | `"AirhopTorModule"`   | Both      | Arti lifecycle                                                                                                      |
| `NativeAirhopRelaySocket.ts` | `"AirhopRelaySocket"` | iOS       | Every relay WebSocket, capped at 1 MiB, over Arti's SOCKS5 or direct; Android proxies OkHttp instead                |
| `NativeAirhopApp.ts`         | `"AirhopApp"`         | Both      | Recent log and the mesh snapshot on both; restart, boot start, APK share and ring alert on Android, rejected on iOS |
| `NativeAirhopWatch.ts`       | `"AirhopWatch"`       | Both      | The watch link over WatchConnectivity or the Wear OS Data Layer, and a watch's panic request held for JS            |

`transcodeVideo` runs one pass of the plan `core/mesh/video/transcode-plan.ts` makes (`video-prepare.ts` decides the budget and the retry), one pass at a time: AVAssetReader into AVAssetWriter on iOS, Media3 Transformer on Android, which is pinned to the Media3 version expo-video ships, since all Media3 modules must agree. Both write an upright H.264 + AAC MP4 at exactly the planned size, tone map HDR to BT.709 SDR, and carry none of the source's metadata over (Transformer copies the location otherwise, so its muxer gets an empty metadata provider). A pass starts at `startMs`, the part chosen on the caption sheet's trimmer, and its output starts at zero. `transcodeProgress` reports a pass's fraction; `cancelTranscode` and a failure both leave nothing at the output path before the promise settles. `extractFrames` grabs the trimmer's filmstrip: small upright JPEGs at the nearest keyframe to each time, skipping any it cannot grab.

`NativeAirhopVideoViews.ts` declares the two views live video draws into, `AirhopVideoSurface` and `AirhopCameraPreview`, legacy view managers resolved through the same interop layer. Every surface mounted under one stream key gets its units (`SurfaceRegistry` on both platforms), each from its own next keyframe, so a stream plays in its bubble and its full-screen viewer at once and neither takes the picture from the other. The camera keeps the screen on from `startCamera` to `stopCamera` (`isIdleTimerDisabled` on iOS, `FLAG_KEEP_SCREEN_ON` on Android), since auto-lock would background the app and end a stream. On Android, a start whose camera provider resolves after a stop does not bind, and `setFacing` rejects with `CAMERA_FAILED` on a device without the other camera (iOS falls back to the camera it has).

`AirhopForegroundService`, `AirhopBootReceiver`, `AirhopBootService`, `AirhopWatchListenerService`, `AirhopWatchTaskService` and `AirhopMeshWidget` (Kotlin) have no spec: `setBackgroundServiceEnabled` on the BLE module starts and stops the first, `setAutoStartOnBoot` on the App module arms the start after a reboot, `setMeshSnapshot` on the App module gives the notice and the widget one count to show, and the two watch services hand a panic request to `takePanicRequest` on the Watch module. On iOS `setMeshSnapshot` writes the App Group store the `AirhopWidget` extension (`ios/AirhopWidget/`) reads, and asks WidgetKit to reload; the extension has no bridge, and draws only what that store holds.

## One Module per Contract

There is one BLE module (`AirhopBLEModule`). Extend it; never add a second. The same holds for every radio: a new capability goes into the module that owns the radio, and a new spec exists only for a genuinely separate contract, as pairing (a precondition to having Wi-Fi links) and the relay socket (an iOS-only shim) are.

## BLE Contract

```typescript
startAdvertising(serviceUUID: string, localName: string): Promise<void>
stopAdvertising(): Promise<void>
startScanning(serviceUUIDs: string[]): Promise<void>
stopScanning(): Promise<void>
writeToLink(linkID: string, dataBase64: string, ttlMs: number): Promise<number>
setLiveMediaActive(active: boolean): Promise<void>
getRadioState(): Promise<{ supported, poweredOn, authorization, ... }>
setPowerMode(mode: string): Promise<void>        // no-op on iOS
setBackgroundServiceEnabled(enabled: boolean): Promise<void>
requestEnableBluetooth(): Promise<boolean>
```

| Event                           | Payload                                                        |
| ------------------------------- | -------------------------------------------------------------- |
| `AirhopBLE.packetReceived`      | `{ linkID, dataBase64 }`                                       |
| `AirhopBLE.linkConnected`       | `{ linkID, role: "central" \| "peripheral", rssi, maxFrame? }` |
| `AirhopBLE.linkMaxFrameChanged` | `{ linkID, maxFrame }`, a peripheral link's late MTU exchange  |
| `AirhopBLE.linkDisconnected`    | `{ linkID }`                                                   |
| `AirhopBLE.rssiUpdated`         | `{ linkID, rssi }`                                             |
| `AirhopBLE.adapterStateChanged` | `{ enabled }`, on a real change only                           |
| `AirhopBLE.scanFailed`          | `{ errorCode }`, Android                                       |
| `AirhopBLE.advertiseFailed`     | `{ errorCode }`, Android                                       |
| `AirhopBLE.powerStateChanged`   | `{ batteryPercent, charging }`, Android, coalesced             |
| `AirhopBLE.meshStopRequested`   | `{}`, Android notification button                              |

`localName` is Android's peer ID for scan-response service data; iOS accepts it for signature parity and advertises the service UUID alone.

`stopScanning` also disconnects every central-role link, pending dials included, and emits `linkDisconnected` for each, on both platforms (bitchat's `stopServices`). Duty cycling and power-mode changes go through the internal scan cycle and keep their links; `stopAdvertising` (Invisible) touches no central link.

**The write queue.** Every link has a FIFO queue in native, released by the radio's own readiness callbacks: Android `onCharacteristicWrite` (central) and `onNotificationSent` (peripheral), iOS `peripheralIsReady(toSendWriteWithoutResponse:)` and `didWriteValueFor` (central) and `peripheralManagerIsReady` (peripheral).

- **Deadline.** `ttlMs > 0` means native drops the entry once it has waited longer than that, at the head and whenever a new write is queued, so a dead frame never holds a slot; `0` never expires. TypeScript picks it from the packet type (`core/mesh/links/write-deadline.ts`: 1500 for `VOICE_FRAME` and `VIDEO_FRAME`, and for a DM's live voice and video frames), so native still never reads the bytes.
- **Depth.** `writeToLink` resolves on enqueue, not on transmit, with the number of writes on that link not yet handed to the radio, this one included (0 if handed over at once). A live stream paces itself by the median of these (`LinkRegistry.broadcastFastest`'s `queued`); the Wi-Fi Aware and LAN writers resolve 0.
- **Refusal.** `WRITE_BUSY` only when that link's queue is full: Android at 256 entries or 1 MiB, iOS at 128 entries. A refused `writeToLink` never closes a link.
- **Stuck stack (Android).** The radio refusing to take the head is retried. Past the retry limit (about 2 s) a live write is dropped and the next tried, but a write with no deadline is never skipped: the queue closes and the link is disconnected, so JS sees `linkDisconnected` rather than a file with a hole in it.
- **Lost callback (Android).** A head with the radio for over 2 s with no write or notify callback is taken as delivered and the next goes, checked on each new write and, while scanning, on the device monitor's tick. As a peripheral that is the end of it. As a central the stack may still hold the lost write as outstanding and refuse the next, which then ends as a stuck stack.

**Connection priority.** `setLiveMediaActive(true)` while a live stream is sent or received here, `false` once none is (`MeshService.syncLiveMedia`): Android `requestConnectionPriority(CONNECTION_PRIORITY_HIGH)` on its central GATTs, iOS peripheral `setDesiredConnectionLatency(.low)`. A hint; TypeScript ignores a rejection.

## Voice Contract

- **`startCapture` refuses, never pretends.** It resolves only once the microphone is really recording (Android: `AudioRecord` in `RECORDSTATE_RECORDING`, encoder configured) and rejects with `MIC_BUSY` or `CAPTURE_FAILED` (Android also `PERMISSION_DENIED`). Push-to-talk falls back to a voice note on `CAPTURE_FAILED` (not on `MIC_BUSY`, where a note would record silence too) and live video goes on silent, so a start that resolves early strands both. iOS reports a session a call outranks, and an input route at 0 Hz, as `MIC_BUSY`. A microphone lost later is `AirhopVoice.captureError`.
- **iOS playback category.** Playback runs under `.playback` with `.spokenAudio` and `.mixWithOthers` while nothing captures, and moves to `.playAndRecord` only for capture.

## Tor Contract

`startTor` rejects with a code the Tor screen names: `tor_bridge_rejected` (Arti refused the bridge lines), `tor_transport_failed` (the pluggable transports did not start), `tor_port_busy` (127.0.0.1:39050 already held, by bitchat for one) or `tor_start_failed`. `stopTor(keepHeld)` resolves only once Arti and its transports are down, on both platforms, so a start that follows cannot overlap it; `keepHeld` leaves Android's HTTP stack held rather than routed direct, for a bridge change that starts again straight after, and iOS, holding nothing natively, ignores it.

## BLE UUIDs

Both native modules hold these as constants and advertise, scan and serve on them. The `serviceUUID` arguments are part of the bridge shape and are not read; TypeScript passes the same values from [PROTOCOLS.md section 1](../../docs/spec/PROTOCOLS.md#1-ble-identifiers), so all three copies must agree.

| Identifier          | Value                                  |
| ------------------- | -------------------------------------- |
| Service UUID        | `F47B5E2D-4A9E-4C5A-9B3F-8E1D2C3A4B5C` |
| Characteristic UUID | `A1B2C3D4-E5F6-4A5B-8C9D-0E1F2A3B4C5D` |

## What Not to Do

- Parse, route, sign or encrypt in Swift or Kotlin. That includes reading a packet's type to expire or prioritize a write: the deadline comes down with the write (`ttlMs`).
- Dial, or choose whom to dial, in native.
- Resolve a start that did not happen, or crash on a missing optional module.
- Subscribe to a module's events through `DeviceEventEmitter` alone; iOS never sends them.
- Treat a `linkID` as a peer, or a `senderID` as proof of who is on a link.
- Change a UUID in one of its three places.
- Hand-edit a built binary under `ios/Frameworks/`, `android/app/src/main/jniLibs/` or `android/app/libs/`; rebuild and re-record with `node scripts/verify-vendored.js --write`.
