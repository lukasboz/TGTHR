# TGTHR 0.4.3 — bird-logo design

Live app: https://meethalfway-2026-e43ca6.web.app/

The [submission guide](SUBMISSION.md) provides the Devpost description, public repo and judge walkthrough. The [hosted demo intro](https://meethalfway-2026-e43ca6.web.app/demo/intro/) provides playback and MP4 and ZIP downloads for editing.

## Visible preference drafts

Successful cloud or on-device drafting now immediately opens **Your preference draft**, showing the generated area, spending/travel limits, availability, interests and setting requirements. **Edit draft** returns to the controls; **Save my preferences** or **Share this card** still requires explicit approval. Closing the review leaves a visible draft summary with **Review draft** and **Edit draft** actions in the editor. Area and travel-mode controls are keyed to their generated values so they cannot keep displaying an earlier selection.

Web release `76f58716d2d21931` is deployed. All 45 Flutter tests pass, including automatic visibility, editing, reopening and explicit saving at 320×640, 390×844 and 1440×1000. Live browser screenshots of the generated review and retained preview were visually checked at desktop and phone sizes. Seven hosted files matched the packaged release. Native installed binaries are unchanged; the shared UI change is included in the next native build.

## Cloud drafting repair

The deployed cloud draft flow was reproduced with a synthetic note. `gemini-3.8-flash` returned HTTP 500/high demand, followed by a successful `gemini-3.5-flash-lite` draft after about 41 seconds. Remote Config version 4 now selects Flash-Lite first, with Flash as the bounded fallback. Bundled defaults match, and the updated web client checks configuration again after one minute rather than one hour.

Firebase connection setup now has an eight-second deadline, each model attempt has at most twelve seconds, and the draft generation shares a thirty-second total deadline. Low thinking reduces latency for this extraction task. Failures leave an inline error, restore the draft button, and preserve the unsent note. Web App Check errors now correctly identify device verification rather than appearing as generic model-response errors.

Release `74cac53d62c2dde9` is deployed. Browser QA returned a real Flash-Lite draft in 3.34 seconds; the model receipt reported 2867 ms. Deliberately stalled model requests ended in 25.42 seconds, with the original note and a persistent retryable error. Seven live files matched the packaged build. Flutter analysis, all 42 Flutter tests, and five web-cache checks pass. Automated cloud QA used an isolated temporary registered App Check debug credential, subsequently revoked; production App Check enforcement and risk thresholds were preserved. The native installed binaries remain 0.4.3/build 8; these client deadline and error-display changes ship with their next native build.

## Web update fix

The web shell now loads its Flutter runtime, images and fonts from content-addressed release URLs. Previously a returning browser could combine the current HTML with an older cached `main.dart.js` or brand asset at the same URL. Mutable Hosting files now require revalidation; immutable release assets have their own URLs. The service worker reads only its current shell cache, refreshes navigation documents, and preserves model caches when removing older app shells.

Verified with a real Chromium session: seeded an obsolete cached script, reproduced its reuse, upgraded without clearing storage, and confirmed the current runtime loaded. An account-storage marker and a model-cache fixture survived; offline reload also passed. Desktop and phone-sized screenshots were reviewed against the shared Flutter design. Five automated cache regression checks pass. CI packages the same versioned web output used for Hosting. This changes web delivery only; the installed 0.4.3/build 8 native apps remain the matching application release.

The shared app now follows the supplied TGTHR bird logo: navy text, violet primary controls, navy/violet/magenta navigation, white/lavender cards, cyan and pink participant accents, and green confirmation states. The bird appears in the header and home hero. App, PWA, favicon and launch icons use the original complete logo and wordmark, deterministically resized with white safe-area padding. No original logo pixels were retouched. A separate transparent bird was prepared with the built-in imagegen tool for the interface; asset paths and its exact extraction prompt are documented in `web/assets/brand/README.md`.

The web release is deployed. Twelve live files, including both logo assets and the updated app icon, match the local release's SHA-256 hashes. The original full logo source matches the user-supplied file byte for byte.

Signed Android files are `artifacts/android/TGTHR-0.4.3+8.apk` and `artifacts/android/TGTHR-0.4.3+8.aab`. Signature details and checksums are in `artifacts/android/release.json`; the package still uses the original app ID and signing identity.

The matching [clean-run workflow](https://github.com/lukasboz/HybridAILarp/actions/runs/46478765445) builds the iPhone release from `c50b01e098a4248a4afa50268ba8e32940bc45e9`. All four CI jobs passed. Artifact `15407277213` matched GitHub’s published SHA-256 (`69dba3302042c51220835441de064e57dc46a3dc33bba47e8af61b9f84ebea58`). Version 0.4.3/build 8 and the bundled original logo were verified in the app package. **The redesigned 0.4.3/build 8 app was signed locally and installed/verified successfully on the connected iPhone 13.** Current app: `artifacts/ios/Runner.app` → `v0.4.3/Runner.app`. Previous versions are preserved; installation metadata is in `artifacts/ios/release-0.4.3.json`.

Flutter analysis, all 38 Flutter tests and 17 legacy domain/interface checks pass. Phone and desktop screenshots were visually reviewed; the checked text/background pairs meet at least 4.5:1. App identities, accounts, plans and installed models are preserved. The [demo recording guide](HACKATHON.md) continues to apply to this release.

Earlier release handoffs follow.

---

# TGTHR 0.4.2 — renamed release

Live app: https://meethalfway-2026-e43ca6.web.app/

Version 0.4.2/build 7 is released on Hosting. Ten production files, including the TGTHR manifest, app icon, shell, compiled interface and Android release metadata, were read back with HTTP 200 and exact SHA-256 matches. The Firebase project and all four registered app display names now use TGTHR. Password reset, email verification, email-change and second-factor email sender names also read back as TGTHR.

Android direct-install files:

- `artifacts/android/TGTHR-0.4.2+7.apk`.
- `artifacts/android/TGTHR-0.4.2+7.aab`.
- `artifacts/android/release.json` contains verified signatures, sizes and checksums. The APK manifest reports label TGTHR, version 0.4.2/build 7 and the original application ID.

All four jobs in the [matching clean-run workflow](https://github.com/lukasboz/HybridAILarp/actions/runs/46473118087) passed. iOS artifact `15403499639` matched GitHub’s SHA-256 (`83e0587f8e5be10fe7d30d75513ca5aec57169f53e142fd922869e0804102d39`). Its `Info.plist` reports display name and bundle name **TGTHR**, version **0.4.2/build 7**, with the original app ID. **TGTHR 0.4.2/build 7 was signed locally and successfully installed and verified on the connected iPhone 13.** Current app: `artifacts/ios/Runner.app` → `v0.4.2/Runner.app`; previous artifacts remain preserved. Installation metadata is in `artifacts/ios/release-0.4.2.json`. The previous 0.4.1 iPhone app opened successfully, confirmed by the user after trusting the developer.

The rename covers the Flutter interface, header/wordmark, launch/install labels, PWA metadata, icons, sample venue name, privacy/consent text, invitations, exported filenames and calendar product name, optional notification title, legacy native/web interfaces and documentation. Remaining legacy strings are registered IDs, links, data/cache keys, native bridge names and historical artifact paths. These preserve existing accounts, saved plans, signing and updates; no new Firebase project or app identity was created.

Flutter analysis, all 38 Flutter tests and 17 legacy domain/interface checks pass; screenshots were reviewed at phone and desktop sizes. The local Android APK/AAB and web release compile. See [recording guide](HACKATHON.md), updated to use TGTHR throughout.

The following sections preserve the earlier release handoff.

---

# Previous 0.4.1 submission release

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
