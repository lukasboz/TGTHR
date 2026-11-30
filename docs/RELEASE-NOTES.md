MeetHalfway 0.4.1 (build 6)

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

Release checks include Flutter analysis, 38 Flutter tests and 13 Firestore authorization tests. Model inference still requires compatible hardware and a prepared model. No reservations or payments are made by this app.
