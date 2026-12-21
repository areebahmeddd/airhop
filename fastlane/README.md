# Store Metadata and Release

Store listings for Google Play, the App Store and Zapstore.

## Layout

```text
fastlane/
├── Appfile                  # bundle identifier
├── Fastfile                 # ios beta (TestFlight), ios metadata (listing)
├── screenshots/en-US/       # App Store, 1290x2796, from press/
└── metadata/
    ├── android/en-US/       # Google Play, Zapstore
    │   ├── title.txt                    # 30 characters
    │   ├── short_description.txt        # 80 characters
    │   ├── full_description.txt         # 4000 characters, plain text
    │   ├── images/                      # icon.png, phoneScreenshots/
    │   └── changelogs/<versionCode>.txt # 500 characters, one per release
    └── ios/
        ├── copyright.txt
        ├── primary_category.txt
        └── en-US/
            ├── name.txt                 # 30 characters
            ├── subtitle.txt             # 30 characters
            ├── description.txt          # 4000 characters, plain text
            ├── keywords.txt             # 100 characters, comma-separated
            ├── privacy_url.txt
            ├── support_url.txt
            └── marketing_url.txt
```

## Who Reads What

- **Google Play** reads nothing from the repository. Copy `android/en-US` into the Play Console by hand. The Wear OS app is the same listing: upload `airhop-wear.aab`, from the same `airhop-playstore-aab` artifact as the phone's bundle, to a Wear OS track, with at least one Wear OS screenshot.
- **Zapstore** reads `android/en-US` from GitHub on every publish.
- **App Store** gets `metadata/ios` and `screenshots/`, pushed by `fastlane ios metadata` after a final release's TestFlight upload. What's New comes from `android/en-US/changelogs/<versionCode>.txt`, so one changelog file serves both stores.

Screenshots and the Android images are rendered by `press/` on the `maintainer/press-kit` branch, not captured. After changing a panel there, run `node press/build.mjs --fastlane=./fastlane` on that branch to refresh both sets.

## Changelog Files

Named by the Android `versionCode`, which is also the iOS build number. `scripts/release.sh` computes it and stamps it into `app.json` and the iOS project:

```text
major * 1000000 + minor * 10000 + patch * 100 + 99
```

The last two digits are 99 for a final release and N for its release candidate `-rc.N`, so every candidate sorts below its final.

| Version  | File          |
| -------- | ------------- |
| `v1.1.0` | `1010099.txt` |
| `v1.2.3` | `1020399.txt` |
| `v2.5.1` | `2050199.txt` |

Add the file before tagging a final release. Without it, the release still builds and the App Store version is still created, but What's New is left blank. A release candidate needs none. `10000.txt` is v1.0.0's, numbered by an earlier scheme.

## iOS Release

`scripts/release.sh X.Y.Z` stamps the app, the widget extension and the watch app and its complication with `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION` before it commits and tags, so the tag already carries both. Pushing the tag `vX.Y.Z` runs `ios-release` in `.github/workflows/release.yml` on a macOS runner:

1. Check every secret below is set, so a missing one fails with its name rather than deep inside fastlane.
2. Decode the distribution certificate and the four App Store profiles, for the app, its widget extension, the watch app and the watch complication, from secrets.
3. `fastlane ios beta`: import them into a temporary keychain, sign all four targets for `APPLE_TEAM_ID`, archive, upload to TestFlight. The watch app ships inside the iPhone app's IPA.
4. Attest the IPA and keep it as a workflow artifact for 90 days.
5. `fastlane ios metadata`: create or update the App Store version, listing and screenshots. Skipped for a release candidate.

Submitting for review is done by hand in App Store Connect.

### Release Candidates

`scripts/release.sh X.Y.Z-rc.N` stamps version `X.Y.Z`, with a build number ending in `N`, on a commit off main and tags it `vX.Y.Z-rc.N`. Only the tag is pushed. The workflow publishes a GitHub pre-release with the signed APK, uploads the build to TestFlight and keeps the AAB as an artifact for the Play Console's closed testing track. The landing page and the App Store listing stay on the last final release, and Zapstore is not published for a candidate. A fix found in testing lands on main and goes out as `rc.N+1`. The final `vX.Y.Z` is tagged from main and installs over every candidate.

Pre-releases stay until deleted by hand. A TestFlight build expires on its own after 90 days.

> [!WARNING]
> Delete a pre-release but keep its tag. `scripts/release.sh` numbers the next candidate from the tags, and the stores refuse a build number they have seen.

### Secrets

| Secret                                         | Holds                                                         |
| ---------------------------------------------- | ------------------------------------------------------------- |
| `APP_STORE_CONNECT_KEY_ID`                     | API key ID                                                    |
| `APP_STORE_CONNECT_ISSUER_ID`                  | API key issuer                                                |
| `APP_STORE_CONNECT_KEY_P8`                     | base64 of the `.p8`                                           |
| `APPLE_TEAM_ID`                                | the 10-character team ID, under Membership details            |
| `IOS_CERTIFICATE_BASE64`                       | base64 of the Apple Distribution `.p12`                       |
| `IOS_CERTIFICATE_PASSWORD`                     | password set when the `.p12` was exported                     |
| `IOS_PROVISIONING_PROFILE_BASE64`              | base64 of the app's App Store `.mobileprovision`              |
| `IOS_WIDGET_PROVISIONING_PROFILE_BASE64`       | base64 of the widget's App Store `.mobileprovision`           |
| `IOS_WATCH_PROVISIONING_PROFILE_BASE64`        | base64 of the watch app's App Store `.mobileprovision`        |
| `IOS_WATCH_WIDGET_PROVISIONING_PROFILE_BASE64` | base64 of the watch complication's App Store `.mobileprovision` |

### Making the Certificate and Profiles

Once, on any machine with `openssl`. Nothing here needs a Mac.

```bash
openssl req -new -newkey rsa:2048 -nodes -keyout distribution.key -out distribution.csr -subj "/CN=Airhop Distribution"
```

Upload `distribution.csr` at developer.apple.com, Certificates, Apple Distribution, and download `distribution.cer`. Then:

```bash
openssl x509 -in distribution.cer -inform DER -out distribution.pem
openssl pkcs12 -export -inkey distribution.key -in distribution.pem -out airhop-distribution.p12
```

The export password becomes `IOS_CERTIFICATE_PASSWORD`.

The app embeds a widget extension and a watch app, which embeds its own complication. The app and its widget share an App Group, which is where the app leaves the mesh snapshot the widget draws; the watch app and its complication use the same group on the watch, for the phone's last unread count. Each target needs its own App ID and profile:

1. Under Identifiers, App Groups, register `group.org.onemindlabs.airhop`.
2. On the App ID `org.onemindlabs.airhop`, enable App Groups and select that group, beside the capabilities it already has.
3. Register the App IDs `org.onemindlabs.airhop.widget`, `org.onemindlabs.airhop.watchkitapp` and `org.onemindlabs.airhop.watchkitapp.widget`, each with App Groups enabled and the same group selected. They need nothing else.
4. Under Profiles, create an App Store Connect profile for each App ID with the distribution certificate, and download all four. The app's profile has to be made after step 2, so it carries the group.

base64 the certificate and the four profiles into the secrets:

```bash
base64 -w0 airhop-distribution.p12
base64 -w0 airhop.mobileprovision
base64 -w0 airhop-widget.mobileprovision
base64 -w0 airhop-watch.mobileprovision
base64 -w0 airhop-watch-widget.mobileprovision
```

All five expire, and the portal shows the dates. Regenerate a profile whenever a capability is added to its App ID, since the profile pins the entitlement set. The group ID is also written in `ios/Airhop/Airhop.entitlements`, `ios/AirhopWidget/AirhopWidget.entitlements` and `MeshWidgetState.swift`, and for the watch in `ios/AirhopWatch/AirhopWatch.entitlements`, `ios/AirhopWatchWidget/AirhopWatchWidget.entitlements` and `WatchState.swift`. Those and the portal must agree, or a widget reads an empty store.

## Adding a Language

Copy `en-US` under `android/` or `ios/` to the new locale and translate each file. Play and App Store locale codes differ, so check each console.

These files are store copy only. In-app strings live under `src/i18n/`.
