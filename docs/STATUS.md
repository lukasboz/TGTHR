# Project status

_As of November 30, 2026 · version 0.4.3 (build 8)_

The canonical Flutter app is `app/`. The implementation is published on
[`main`](https://github.com/lukasboz/HybridAILarp).
The web app is deployed at https://meethalfway-2026-e43ca6.web.app/.

Cloud drafting now uses the verified faster `gemini-3.5-flash-lite` model first. The deployed web client bounds connection/model waits, preserves unsent notes on failure, and shows a persistent retryable error. A successful draft immediately opens a review of all generated preferences, with explicit edit/save actions and a retained draft preview in the editor. Browser QA verified real generation and recovery from deliberately stalled requests. Flutter analysis and all 45 tests pass. See [release details](RELEASE.md).

Web runtime files now use content-addressed release URLs, so a returning browser cannot substitute an older cached script, font or logo. The stale-cache upgrade and offline reload were verified in Chromium while retaining account-storage and model-cache fixtures. Desktop and phone-sized web renders match the shared application design.

## Current design

The supplied bird logo defines the new navy/violet/magenta/cyan/green palette. The original full logo is used for platform icons; an extracted transparent bird appears in the header and photo orbit. Active navigation uses a vivid gradient, surfaces are white/lavender, and confirmations are green. Phone and desktop baselines and small-screen/enlarged-text checks pass.

## Implemented

| Area | Current behavior |
| --- | --- |
| Local AI | Firebase AI Logic device-only Gemini Nano drafting on supported desktop Chrome and Android. Explicit portable alternative: opt-in Qwen3 0.6B download (~345 MB) on ARM64 Android/iOS through LiteRT-LM; dedicated Gemma 4 E2B browser model (~2 GB) through WebGPU. Download progress, cancellation/removal, capability messages, strict card validation and local receipts. No automatic cloud fallback. |
| Cloud AI | Separately consented Firebase AI Logic drafting and shortlist explanations, bounded primary/fallback requests and model receipts. Manual controls work independently. |
| Accounts | Anonymous participation, email/password linking, existing-account login/recovery, proof of both identities before guest membership migration, private profile sync, export and deletion of private/social data. |
| Lifecycle | Edit title/date/options/name, leave/remove members, transfer host, revoke invitation links, resume interrupted room deletion and reopen decisions after shared changes. |
| Discovery | Explicit OSM/Overpass searches around Toronto neighbourhoods; bounded cached results, real coordinates, source URLs/retrieval times and source-reported hours/fees/access. Host review supplies plan-specific facts. |
| Sourced travel | Explicit host opt-in to Transitous routes for every participant. Fresh, input-bound results drive ranking and itinerary transfers. Missing/expired/mismatched routes fail eligibility. Requests are cached, paced and limited to 100 uncached requests per device/day. |
| People | Friendship links, revocation, saved two-person relationships, name updates, removal and direct shared-plan invitations. Friendship grants no room/card access by itself. |
| Private history | Confirmed snapshots, calendar export, personal star ratings and “again” feedback. Account sync and local-only storage; deleted cloud entries have tombstones to prevent accidental re-archiving. |
| Multi-stop | Ordered two/three-stop plans, activity duration, cumulative budget/travel, windows/settings/access checks, sourced transfer timing, exact-revision unanimous voting and full-itinerary sharing/calendar export. |
| Updates/offline | Live room activity, private invitations, connectivity/cache notices, optional push registration/backend and versioned offline web shell. Downloaded models have their own cache. |
| Distribution | Signed ARM64 Android APK/AAB, local private signing configuration, registered certificate, deployed Android app-link document, native deep links and iOS distribution setup. |

## Deployed and built

Email/password Auth, Firestore rules/indexes, Remote Config and Flutter Hosting
are deployed. Twelve hosted release files, including both supplied-logo assets, the new icon and compiled design, were read back and matched the local release. The original logo source is preserved byte for byte. The Android label, version and signing identity were verified.

Signed Android artifacts are in `artifacts/android/`. Spark Hosting rejects APK
files, so installable binaries are kept outside Hosting. App Distribution upload
is prepared but requires the owner's initial console onboarding.

All four clean-run CI jobs passed. The TGTHR 0.4.3/build 8 Mac artifact was checksum-verified, signed locally and successfully installed/verified on the connected iPhone 13. Firebase project/app display names and account-email sender names also read back as TGTHR. Details are recorded in [release handoff](RELEASE.md). The user confirmed successful Firebase device and cloud AI drafts on the deployed desktop app. The connected iPhone 13 uses the portable local option; it does not support Apple Intelligence.

## Human-only activation

- Open App Distribution in the Firebase console and select **Get started** for
  the registered Android app. Then `npm run upload:android` uploads the build
  without adding recipients. Tester selection/invitations remain owner choices.
- Back up `.cache/signing/` and `app/android/key.properties` securely. These
  private files are ignored and never uploaded through source control.
- The connected iPhone has been updated. Future free-provisioned installs need the paired device and may need certificate/profile renewal. TestFlight/App Store, universal links and APNs need the matching distribution team/profile.
- Complete store enrollment, production attestation/provider requirements and
  any required terms. For background push only, opt into billing, provision
  credentials, deploy the optional backend and enable its client flag.
- Source and clean-run status are linked from the release handoff. The final code is public. Use the matching release when following the recording guide.

## Scope and verification boundary

Flutter static analysis, all 38 Flutter tests and all 13 authorization tests pass. UI plugin mocks and cloud-consent selectors were repaired, and desktop/phone baselines were visually reviewed and compared successfully. Private-field rejection, invalid input and cancelled Firebase local drafts have focused regression checks. Eight live Hosting files matched the release exactly. See [verification](VERIFICATION.md) for evidence and the [recording guide](HACKATHON.md) for the three-minute submission.

The user confirmed real Firebase local and cloud drafts in the deployed desktop app. Compilation does not establish behavior on unsupported or unconnected hardware.
The region remains Toronto. Independent venue verification, commercial provider
contracts, bookings, payments, contact imports and chat are separate product
choices, not unfinished dependencies of this planning experience.
