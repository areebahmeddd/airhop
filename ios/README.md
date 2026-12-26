# iOS

The Swift half of the native boundary. Every module here is a thin I/O driver that hands raw bytes to TypeScript and takes raw bytes back. Protocol logic, routing and crypto live in `src/core/`.

## Directory Layout

Sources are under `Airhop/`, one Swift file per module with an `.mm` beside it that exposes it to the React Native bridge.

| File                      | Holds                                                                   |
| ------------------------- | ----------------------------------------------------------------------- |
| `AirhopAppModule.swift`   | Process-level: recent log, widget snapshot; Android-only calls reject   |
| `AirhopBLEModule.swift`   | GATT server and central, the mesh's radio                               |
| `AirhopWiFiModule.swift`  | The Wi-Fi Aware fast path (iOS 26, paired devices only)                 |
| `AirhopWiFiPairing.swift` | The system pairing sheet that transport needs                           |
| `AirhopLANModule.swift`   | Bonjour discovery and TCP links on one network                          |
| `AirhopVoiceModule.swift` | AAC-LC capture and playback for push-to-talk                            |
| `AirhopVideoModule.swift` | Live video, recording and the transcode; codecs in `AirhopVideoMedia`   |
| `AirhopTorModule.swift`   | The bridge face of the embedded Tor client                              |
| `AirhopTorManager.swift`  | Boots Arti and owns its SOCKS5 proxy                                    |
| `AirhopWatchModule.swift` | WatchConnectivity, holding a watch's panic request for JS               |
| `AirhopRelaySocket.swift` | Capped WebSocket for every relay connection, via that proxy or direct   |
| `AirhopIPtProxy.swift`    | The pluggable transports Arti dials to reach a bridge                   |
| `AirhopLog.swift`         | One `os_log` category per module, read back into the export             |
| `*.lproj/`                | Permission and service strings, checked against `src/i18n/` in CI       |
| `Transport/`              | `Framing`, `AwareDial`, `LongWrite`, `LinkWriteQueue`, pure, under test |
| `VideoSurfaces/`          | Which surfaces a live stream draws on, pure and under test              |
| `VideoTranscode/`         | The pass that shrinks a video, and filmstrip stills, under test         |

The TypeScript side of every contract is in `src/bridge/`.

Elsewhere:

| Path                      | Holds                                                    |
| ------------------------- | -------------------------------------------------------- |
| `AirhopWidget/`           | The home screen widget extension, and its `State/`       |
| `AirhopWatch/`            | The Apple Watch app, and its `State/`                    |
| `AirhopWatchWidget/`      | The watch complication                                   |
| `Frameworks/`             | The Tor client and its transports, built under `native/` |
| `Podfile`, `Podfile.lock` | React Native and Expo pods; the lock is checked in CI    |
| `Package.swift`, `Tests/` | The Swift test harness, see below                        |

Both frameworks are pinned by hash. `native/README.md` covers rebuilding them.

## Building

macOS only.

```sh
bundle install                                  # the CocoaPods Gemfile.lock pins
bundle exec pod install --project-directory=ios
npm run ios                                     # debug build onto a device or simulator
```

Run these from the project root. Pod versions come from `node_modules`, so a dependency change regenerates `Podfile.lock`. CI fails on a stale lock, and on one written by any CocoaPods other than the pinned version.

## Tests

The pure pieces (`Transport/`, `VideoSurfaces/`, `VideoTranscode/` and both `State/` folders) compile twice: into the app, and into a Swift package rooted here (`Package.swift`) that exists only so they can be tested without a simulator or a scheme. Anything that touches a radio is covered by the simulator under `src/__tests__/` and by devices.

```sh
swift test --package-path ios
```

Keep new logic that needs no radio in a pure enum in one of those package directories, so it can be tested the same way.

## Formatting

swift-format, as shipped with Xcode, checked in CI.

```sh
swift format --in-place --recursive Airhop AirhopWidget AirhopWatch AirhopWatchWidget Tests Package.swift
git diff --exit-code -- .    # what CI checks: the formatter changed nothing
```

## Logging

The unified log redacts interpolated values in a release build. Mark `privacy: .public` only what cannot identify a peer, device or key. The categories in `AirhopLog` are what `AirhopAppModule` reads back for the diagnostics export.
