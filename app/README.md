# TGTHR Flutter app

This is the shared Flutter app for web, Android and iOS. The platform folders host the same UI implemented in `lib/`. For the submission walkthrough, use the live app in desktop Chrome. [Submission and testing guide](../docs/SUBMISSION.md)

From the repository root:

```sh
bash scripts/flutter.sh pub get
bash scripts/flutter.sh run -d web-server
bash scripts/flutter.sh test
bash scripts/flutter.sh analyze
bash scripts/flutter.sh build apk --debug --target-platform android-arm64
```

Open the URL printed by Flutter. The wrapper synchronizes shared assets and public Firebase client configuration. A clean clone supports manual and sample planning. The deployed app has the Firebase services needed to try device AI, cloud drafts and live collaboration. [Build commands and configuration](../README.md) · [Native setup](../docs/PLATFORMS.md)

The [Chrome bridge](web/firebase-local-ai.js) invokes Firebase device AI. The [cloud service](lib/firebase_service.dart) calls Firebase AI Logic after explicit consent and records the model that answered. The [preferences editor](lib/dialogs.dart) opens generated drafts for review before any save or share.
