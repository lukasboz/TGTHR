# TGTHR

**Find a plan your whole group can agree to.**

TGTHR helps friends choose an activity that respects everyone’s budget, travel limit, availability and interests. Write a private note, review the preference card it produces, and share only the card you approve. TGTHR filters out activities that miss anyone’s hard limits, ranks the remaining choices, and confirms a plan once everyone accepts it.

[Open the live app](https://meethalfway-2026-e43ca6.web.app/) · [Submission text and judging guide](docs/SUBMISSION.md) · [MIT license](LICENSE)

## Try the submission

**#BuildHybridAI 2026 platform: Web (Chrome).** Use a compatible desktop Chrome browser for Firebase’s device model. **Discover → Explore a sample group** lets you try the planner, voting and calendar export immediately. For the AI flow, open **Preferences → Set up local AI → Prepare device AI**, then **Draft on this device** and review the generated card. For the cloud path, choose **Draft with cloud AI → Send and draft**. Check **Privacy → AI in this session** for the receipt.

The [Chrome bridge](app/web/firebase-local-ai.js) imports Firebase AI Logic, sets `ONLY_ON_DEVICE`, calls `generateContent`, and checks that the response came from the device. The [shared Flutter service](app/lib/firebase_service.dart) calls Firebase AI Logic for approved cloud drafts and explanations. [What we built during the contest](docs/SUBMISSION.md#what-we-built-during-the-submission-period) lists the work and how to verify it.

The shared Flutter app also builds for Android and iOS. The [release handoff](docs/RELEASE.md) records direct-install builds and device verification. The [recording guide](docs/HACKATHON.md) covers the full demo and the separate [five-second intro](https://meethalfway-2026-e43ca6.web.app/demo/intro/).

## Run

Use Flutter **3.50.1** (Dart 3.14) and Python 3. For Android, install Java 21 and the Android SDK. For the Node commands, use Node.js **24.12 or later**. The wrapper uses the SDK on PATH or a local SDK in `.cache/`.

```sh
bash scripts/flutter.sh pub get
bash scripts/flutter.sh run -d web-server --web-hostname 0.0.0.0 --web-port 4173
```

Open http://127.0.0.1:4173. Manual preferences, the sample group and local plans work from a clean clone without Firebase credentials. Use the hosted app for Firebase AI and shared plans, or configure your own Firebase project using the instructions below.

```sh
bash scripts/flutter.sh analyze
bash scripts/flutter.sh test
bash scripts/flutter.sh build web --release --no-web-resources-cdn
python3 scripts/package-flutter-web.py
bash scripts/flutter.sh build apk --debug --target-platform android-arm64
```

Run `npm ci` and `npm run test:rules` with Java 21 to exercise Firestore authorization in the emulator. Run `node --test tests/web-cache.test.mjs` for the web caching checks.

The web build is packaged in `dist/`, retaining the existing Firebase Hosting target. The APK is `app/build/app/outputs/flutter-apk/app-debug.apk`. Root `npm run dev`, `build`, `check`, `test` and `build:android` invoke these Flutter workflows. `npm run preview` serves a packaged build on port 4173.

## What is implemented

- One responsive Flutter UI on web, Android and iOS, with sample and local plans.
- Reviewed preference cards, deterministic hard-limit filtering, fair ranking,
  revision-bound voting and unanimous confirmation.
- Live Firestore rooms, expiring/revocable invitation links, host transfer,
  leave/remove/delete flows, display-name changes and editable host activities.
- **Firebase device AI**: Gemini Nano through Firebase AI Logic on supported desktop Chrome and Android, with a device-only mode and explicit setup.
- Optional portable **on-device note drafting**: downloadable Qwen3 0.6B on ARM64 Android
  and iOS; a Gemma 4 E2B web build on capable WebGPU browsers. Download progress,
  cancellation, removal and capability messages are included. Notes never fall
  back to cloud automatically. Manual preferences remain available.
- Separately approved Firebase cloud drafting and shortlist explanations.
- Free nearby-place lookup through OpenStreetMap/Overpass, with source and
  retrieval details. A host reviews cost, hours, setting and access before import.
- On-demand sourced transit/walking/cycling routes through Transitous, with a host-approved mode that uses fresh group routes for ranking and itinerary transfers.
- Email/password account creation and recovery, guest linking that preserves the
  UID, verified migration into existing accounts, private preference sync, data export and account deletion.
- Friendship links, saved people, direct plan invitations, private confirmed-plan history and ratings.
- Live Updates, connectivity notices, and an optional FCM background notification
  backend. The latter requires billing/credentials before activation.
- Two- or three-stop itinerary proposals with cumulative budget/travel and
  schedule checks, shared revision-bound votes, calendar export and sharing.
- Offline web app-shell caching after the first packaged load; native local plans
  and downloaded models remain available offline.
- Release-signing configuration, native invitation handling and a generator for
  verified app-link documents. A signed Android APK/AAB and Android verification file are packaged locally.

The bundled twelve Toronto activities remain **sample data**. Place search is
real OSM data; prices, opening windows, quietness and access are host-reviewed,
not live commercial availability. The host explicitly chooses estimates or fresh sourced travel. Automatic bookings and payments are outside this product.

The submission is **v0.4.3 (build 8)**. The web release includes the latest cloud draft, review dialog, caching and demo-intro updates. The signed Android and installed iPhone builds were produced from the earlier bird-logo source revision. Flutter analysis, 45 Flutter tests, 13 Firestore authorization tests and 5 web cache tests pass. See [verification](docs/VERIFICATION.md) for runtime and build evidence.
See [current status](docs/STATUS.md) and [platform setup](docs/PLATFORMS.md).

## Firebase

`scripts/sync-flutter-assets.py` bundles public client configuration from the existing ignored web JSON, Android `google-services.json`, and iOS `GoogleService-Info.plist`. It generates ignored `app/assets/firebase.json`; source archives and CI builds without these files retain local/sample functionality.

To run against your own backend, register your Firebase apps, enable anonymous Auth (and email/password for account features), provision Firestore and Firebase AI Logic with the Gemini Developer API, and register your web domain and apps with App Check. The repo includes Firestore rules, indexes and Remote Config defaults. For a project you can administer with all three app registrations, sign in to the Firebase CLI and use `node scripts/fetch-firebase-configs.mjs --project YOUR_PROJECT_ID --ios-bundle-id SIGNED_ID` to fetch their public SDK configs. Set `appCheckSiteKey` in the generated web config to your web registration’s reCAPTCHA Enterprise site key. See [Flutter configuration and migration](docs/FLUTTER.md#existing-firebase-project).

App Check’s production web key excludes localhost. Live AI on localhost needs a properly registered debug provider or a permitted HTTPS domain. Native debug App Check tokens must be registered privately. Never commit tokens or service-account credentials. No deployment or Firebase project changes are performed by the build.

## iPhone from Linux

Flutter’s native iOS compilation requires **macOS and Xcode**, supplied by the hosted Mac runner. The current build result and artifact are recorded in [release handoff](docs/RELEASE.md). The workflow preserves an unsigned development `.app` tarball for local signing.

Download and unpack it to `artifacts/ios/`, connect and unlock a paired iPhone, then run `bash scripts/install-ios.sh`. The helper refreshes its public Firebase data asset and `xtool` signs locally; Apple credentials stay off the hosted runner. The development artifact uses App Check’s debug provider, whose device token needs private registration for protected services. Production distribution needs the matching Apple team/provisioning and production attestation setup. Older phone observations are retained only as historical evidence in [verification](docs/VERIFICATION.md).

## Repository layout

- `app/lib/`: canonical Flutter app, planner, state and Firebase adapters.
- `app/android/`, `app/ios/`, `app/web/`: platform runners for that same UI.
- `shared/`: source catalogue, design tokens and language-independent planner fixtures.
- `scripts/flutter.sh`: asset synchronization and Flutter command wrapper.
- `web/assets/`, `web/demo/`: source media shared with Flutter and the hosted recording intro. The legacy HTML, SwiftUI and Compose references live under `web/` and `native/`.
- `app/test/`, `tests/`: Flutter, Firestore authorization, web caching and legacy contract tests.

[Project status](docs/STATUS.md) · [Architecture](docs/ARCHITECTURE.md) · [Build platforms](docs/PLATFORMS.md) · [Verification](docs/VERIFICATION.md) · [Design sources](docs/DESIGN.md)
