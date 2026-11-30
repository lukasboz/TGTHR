# MeetHalfway 0.4.1 — submission release

## Web and Firebase

Live app: https://meethalfway-2026-e43ca6.web.app/

Version 0.4.1/build 6 is deployed to project `meethalfway-2026-e43ca6` with anonymous/email Auth, Firestore rules/indexes, Remote Config and Hosting. Eight production files returned HTTP 200 and matched the local build’s SHA-256 hashes, including the Firebase local-AI bridge and Android app-link file. The user confirmed both a local Firebase AI Logic draft and a cloud draft with its model receipt in the deployed desktop app.

Firebase device AI uses Gemini Nano on supported desktop Chrome and Android devices in `ONLY_ON_DEVICE` mode. Portable Qwen/Gemma models remain a separate choice. The iPhone 13’s portable Qwen path is not Apple Foundation Models or Firebase local inference.

## Android direct install

- Signed APK: `artifacts/android/MeetHalfway-0.4.1+6.apk`.
- Signed Play bundle: `artifacts/android/MeetHalfway-0.4.1+6.aab`.
- Checksums, sizes and verified certificate: `artifacts/android/release.json`.
- Android 11+ on ARM64; application ID `app.meethalfway.mobile`.

The existing release key is preserved. No Android phone was connected; the user chose APK handoff for manual installation. Copy the APK to the phone and open it, allowing installation from that file source if Android asks. A same-key release install can update the preceding signed release. A development build may have a different signature; preserve live plans through an account before replacing it.

Spark Hosting does not host executable APKs. The APK is delivered as a local artifact. Store publication and tester invitations were not part of the chosen direct-install release.

## iPhone direct install

The matching Mac build is [run 46460419440](https://github.com/lukasboz/HybridAILarp/actions/runs/46460419440), source `f7c69b6a7ae167eb50996d585e5d15591d00e785`.

The Mac iOS job passed. Artifact `15398713410` was downloaded and its SHA-256 matched GitHub’s published digest (`25f41d796b600b8f772532400295ba9489e9de9d255764774970ac8d4f49fa4a`). The extracted app’s version is 0.4.1/build 6.

**Installed successfully on the connected iPhone 13 running iOS 26.5.** Apple initially returned a development-device registration conflict; a retry refreshed the registration and completed provisioning, signing, installation and on-device verification. Current app: `artifacts/ios/Runner.app` → `v0.4.1/Runner.app`. The earlier artifact remains preserved. Automated launch returned an iOS debugserver error; this does not invalidate the successful install, and manual launch is the remaining startup check. Installation metadata is in `artifacts/ios/release-0.4.1.json`.

The workflow preserves a `.app` archive for `scripts/install-ios.sh`. Its development App Check provider is accepted for submission testing; no debug token is committed. Apple credentials and signing keys remain local. Free-provisioning certificates may require renewal and developer trust on the phone. No TestFlight or App Store release was requested.

## Validation and recording

Flutter analysis has no issues. All 38 Flutter tests and all 13 emulator authorization tests pass. Signed Android and web builds succeed. All four clean-run CI jobs (verification/web, rules, Android and iOS) passed in the linked run. See [verification](VERIFICATION.md) for detailed evidence, and [recording guide](HACKATHON.md) for a 2:50 script, exact setup and submission checklist.

The official deadline is November 30, 2026 at **5 p.m. Eastern / 2 p.m. Pacific**. The video must be publicly visible on YouTube and at most three minutes. The public repository includes an MIT license. Submit the live URL and [matching public source on main](https://github.com/lukasboz/HybridAILarp).

## Rebuild

```sh
bash scripts/flutter.sh analyze
bash scripts/flutter.sh test
npm run test:rules
bash scripts/flutter.sh build apk --release --target-platform android-arm64
bash scripts/flutter.sh build appbundle --release --target-platform android-arm64
npm run build
npm run package:android
npx firebase-tools@latest deploy --only hosting,firestore,auth,remoteconfig --project meethalfway-2026-e43ca6
```

Background FCM functions remain optional and require billing/APNs/VAPID setup; the free live Updates feed works without them. No billing change is required for this submission release. Private signing and account credentials remain ignored.
