# Flutter migration

## Single UI implementation

`app/lib/` owns discovery, navigation, preferences, dialogs, planning, voting and privacy. All platforms draw the same widgets. Inter Regular/Medium/SemiBold and Material icons are bundled. The application uses one explicit Material control style, custom painted glass and a common scrolling policy. Avoid `.adaptive` controls or separate OS-specific screen trees when extending it.

Parity means matching app content at equal logical viewport size, device-pixel ratio, text scale, locale, data and animation time. System keyboards, permissions, status bars and share targets remain OS surfaces. The photo orbit, orb animation and typography use the same code on all targets. Golden tests compare both Android and iOS target-platform settings against one phone baseline; they do not replace screenshots from actual native builds.

## Build tools

Pin Flutter 3.50.1 / Dart 3.14.0. `scripts/flutter.sh` finds `.cache/flutter/bin/flutter` or the SDK on PATH, synchronizes assets, and uses cached Java/Android tools when installed. Set `ANDROID_HOME` and `JAVA_HOME` yourself to use other installations. Java must include `javac`, not only the runtime.

```sh
bash scripts/flutter.sh pub get
bash scripts/flutter.sh analyze
bash scripts/flutter.sh test
bash scripts/flutter.sh build web --release --no-web-resources-cdn
python3 scripts/package-flutter-web.py
bash scripts/flutter.sh build apk --debug --target-platform android-arm64
```

The wrapper copies the existing shared JSON, photos and fonts. Edit their canonical sources, not the generated copies in `app/assets/`. Commit synchronized non-secret assets. `app/assets/firebase.json` is generated and ignored.

## Native iOS

Use a Mac with Xcode and the Flutter iOS prerequisites, locally or through a hosted build service. On that machine:

```sh
bash scripts/flutter.sh pub get
bash scripts/flutter.sh build ios --release --no-codesign
```

The hosted macOS job has successfully compiled this app. For Linux device installation, download the `ios-development-unsigned-app` artifact and unpack `TGTHR-unsigned-app.tar.gz` into `artifacts/ios/`. Its tarball preserves framework symlinks and executable permissions. With a paired, unlocked iPhone connected:

```sh
bash scripts/install-ios.sh
```

The helper refreshes the compiled `.app`'s public Firebase JSON asset before `xtool install` signs and installs it over USB. Compilation happens on the Mac runner, and Apple credentials and signing keys stay on the signing machine. The free provisioning setup uses a development Firebase registration that matches its prefixed bundle identifier. The [release handoff](RELEASE.md#tgthr-043--bird-logo-design) records the installed 0.4.3 build and later web updates.

## Existing Firebase project

No new backend or Firebase project is required. Public client files are read from:

- `web/firebase-config.local.json`: `firebase` options, `appCheckSiteKey`, `cloudModel`, `publicWebUrl`, optional `emulator`.
- `native/android/app/google-services.json`: existing Android client with package `app.meethalfway.mobile`.
- `native/ios/Resources/GoogleService-Info.plist`: existing iOS client with bundle `app.meethalfway.mobile`.

The synchronizer translates these into platform-specific Flutter `FirebaseOptions`. A checkout without platform configuration supports manual and sample plans. The [live app](https://meethalfway-2026-e43ca6.web.app/) already has Firebase configured for judging.

For your own Firebase project, enable anonymous Auth, create Firestore, and set up Firebase AI Logic with the Gemini Developer API and App Check. Register the apps you plan to build. If the project has all three registrations, sign in with the Firebase CLI and run `node scripts/fetch-firebase-configs.mjs --project YOUR_PROJECT_ID --ios-bundle-id SIGNED_ID`. You can also fill the web JSON using [the example config](../web/firebase-config.example.json), or download only the native SDK config you need. Set `appCheckSiteKey` to the site key from your web App Check registration. Keep account credentials and App Check debug tokens private. [Firebase AI Logic setup](https://firebase.google.com/docs/ai-logic/get-started) · [Web App Check setup](https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider)

For a separate Hosting deployment, change `hosting.site` in `firebase.json` to your own Hosting site ID. Run the web build and deploy the relevant services to your project with the Firebase CLI. Firestore rules, indexes and Remote Config defaults ship in this repository.

The production web App Check key is domain-restricted. Test live web AI on an allowed HTTPS origin; local debug web builds can explicitly select `--dart-define=APP_CHECK_DEBUG=true`. Debug Android/iOS builds use SDK debug providers. Normal release builds use Play Integrity / App Attest; CI's locally signed development iOS artifact explicitly opts into the debug provider with `APP_CHECK_DEBUG=true`, since Flutter device builds need AOT compilation and the current Apple account uses free provisioning. Register debug tokens privately. Do not distribute these development artifacts as production releases.

The native SDK integration test uses independent Firebase apps against disposable local Auth/Firestore emulators. It skips production Remote Config and blocks cloud AI. With an Android emulator running:

```sh
bash scripts/test-flutter-firebase.sh
```

The default target is `emulator-5554`, with host `10.0.2.2`. Override `FLUTTER_TEST_DEVICE` / `FIREBASE_TEST_HOST` for another target. The wrapper starts and stops backend emulators; do not run it over an already-running emulator suite on the same ports. Android debug network policy permits cleartext only to local emulator addresses. The test passed on API 35 and wrote `app/build/integration_response_data.json`. It verifies anonymous identities, invitations, shared cards, host options, forged/stale vote rejection and unanimous confirmation. It does not establish production credentials, App Check attestation or model responses. Rebuild the normal app after testing before distributing an APK.

The v0.4 room protocol includes private profiles, devices and inboxes, bounded activity events, room and member lifecycle operations, venue provenance and duration, and two- or three-stop proposals. The service caps rooms at eight members and twelve option slots and checks votes against the current proposal revision. Auth, Firestore rules and indexes, and Remote Config are deployed. Run `npm run test:rules` for the Firestore authorization suite.

An additional native connection test is explicitly gated behind `RUN_FIREBASE_LIVE_TEST=true`. It uses the configured real project and requires `FIREBASE_TEST_DEBUG_TOKEN` from a privately registered App Check token. Supply both through an ignored, permission-restricted Dart define file:

```sh
bash scripts/flutter.sh drive --driver=test_driver/firebase_flow_driver.dart \
  --target=integration_test/firebase_live_test.dart -d emulator-5554 --no-dds \
  --dart-define-from-file=/absolute/path/to/private-test-defines.json
```

This test passed for Android anonymous Auth, a valid App Check token and server-backed approved-card writes/reads. Its optional `RUN_FIREBASE_AI_TEST=true` path also passed against `gemini-3.8-flash`, sending synthetic preferences and validating the returned draft. The report contains the temporary room, member and invite paths; remove those synthetic documents with authenticated administrative tooling after the test. Both verified runs' records were removed. Never package the test APK or its private defines; rebuild the normal application afterward. Ordinary unit tests and the demo emulator suite do not run this production test.

## AI consent and storage

Flutter supports Firebase device-only drafting on compatible desktop Chrome and Android devices, optional portable LiteRT models, and separately approved cloud drafts and shortlist explanations. A successful draft opens an editable review. Raw notes stay in the editor until drafting succeeds or the editor closes, and the app shares only the card the user approves. Cloud drafting sends the note to Google through Firebase AI Logic after the user approves the disclosure.

The primary `cloud_model` defaults to `gemini-3.5-flash-lite`. Temporary capacity or quota errors and timeouts can use the single `gemini-3.8-flash` fallback. The client bounds the Firebase connection and each model attempt, with a 30-second overall draft generation limit. Receipts identify the model that answered.

Approved cards, local rooms and feedback defaults use Flutter SharedPreferences under `meet.flutter.*`. They do not automatically import the previous HTML localStorage or native preferences. Existing Firestore live rooms use the same backend, but anonymous identities are platform-installation specific; rejoin with an invitation when necessary.

## Rollout and remaining product scope

`npm run build` packages Flutter into `dist/`, which the existing Firebase Hosting configuration already targets. The packaged worker versions the app shell and retires older shell caches, while preserving the inference library’s model cache. See RELEASE.md for the current Hosting deployment and signed Android artifacts. Flutter web assets need an initial network load, then the packaged shell is cached for offline use. The local browser engine/model must also have been loaded while online. Native apps bundle their sample catalogue and save local plans offline.

The legacy `web/` and `native/` sources remain as reference, with `*:legacy` npm commands. They are not parallel supported UI implementations. The bundled sample catalogue stays labelled. v0.4 adds free OSM discovery, account merging, sourced route ranking, People, private history/ratings and multi-stop flows. See STATUS.md for the current implementation and activation boundary.

## v0.4 activation and cost boundaries

The hosted app uses the existing Standard `(default)` instance. Email/password Auth, Firestore rules and indexes, and Remote Config are deployed separately from the build.

Local model downloads use pinned catalog revisions. Qwen3 0.6B is ~345 MB on
ARM64 Android/iOS; Gemma 4 E2B's browser export is ~2 GB. No Hugging Face token is
embedded or required by these selected public artifacts. WebGPU capability is
checked before offering the web runtime. A local generation timeout/cancellation
stops its session and the model is closed afterward.

The app's free Updates feed requires no Cloud Functions. Background push is
opt-in and disabled by default. Set `pushEnabled` and `webPushVapidKey` in ignored
`web/firebase-config.local.json` only after configuring the optional backend and
native credentials. See `functions/README.md`. Builds generate only public web
messaging configuration and copy browser storage helpers from the pinned package.

Overpass venue searches cache for 24 hours. Transitous checks are explicit and
cached for 15 minutes by location/mode/planning minute, with request pacing and a 100-request/device/day limit. These services receive no private notes
and require no API keys. Source links and community-service attribution are shown.
