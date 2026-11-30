TGTHR 0.4.3 (build 8)

- Redesigned the shared interface around the supplied bird logo: navy, violet, magenta, cyan, teal and green on white/lavender surfaces.
- Added the bird to the app header and home hero, vivid gradient navigation and green confirmation cards.
- Replaced all app, PWA and launch icons with the original full logo and wordmark.
- Reviewed phone/desktop screenshots and text contrast. Accounts, plans and app identities are preserved.
- Shipped versioned web assets, faster cloud drafts with a bounded wait, an immediate draft review, and a downloadable demo intro in web updates after the native builds.
- Published the [submission and judging guide](SUBMISSION.md) with links to the live app, AI runtime code and build instructions.

Previous release notes follow.

TGTHR 0.4.2 (build 7)

- Renamed the app to TGTHR across the interface, native labels, web install metadata, invitations, notifications and exports.
- Replaced the former MH app icon with a T mark and refreshed screenshot baselines.
- Existing app identifiers, Firebase project, account data and signing identity are preserved for in-place updates.

Previous release notes follow.

TGTHR 0.4.1 (build 6)

- Firebase AI Logic device-only drafting through Gemini Nano on supported desktop Chrome and Android devices.
- Explicit portable-model choice for other devices; private prompts never automatically fall back to cloud.
- Repaired cloud-consent UI checks, platform test mocks and reviewed phone/desktop visual baselines.

- Optional downloaded local AI for preference drafting, with explicit model download, cancellation and removal.
- Email/password accounts, guest linking and verified migration into an existing account.
- Host/member lifecycle controls, editable activities and revocable invitation links.
- Free OSM place discovery with source-reported venue details for host review.
- Explicit sourced-travel ranking and transfer timing through Transitous, with freshness and request limits.
- People, friendship links and direct invitations to shared plans.
- Private confirmed-plan history, calendar export and personal ratings.
- Two/three-stop proposals with cumulative limits and revision-bound unanimous agreement.
- Offline web shell, connectivity notices and live Updates. Background push requires separate activation.

Android requires Android 11+ on ARM64. The small native model is a separate opt-in download of about 345 MB. Web local AI needs a secure WebGPU browser and its separate larger model. Manual planning is available without a model.

Release checks for 0.4.1 included Flutter analysis, 38 Flutter tests and 13 Firestore authorization tests. See the [final verification](VERIFICATION.md) for the current test and runtime results.
