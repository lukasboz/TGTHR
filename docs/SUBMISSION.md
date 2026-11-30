# TGTHR · #BuildHybridAI 2026

| Devpost field | Value |
| --- | --- |
| Project name | TGTHR |
| Primary platform | Web (Chrome) |
| Try it | [Live TGTHR web app](https://meethalfway-2026-e43ca6.web.app/) |
| Source | [Public GitHub repository](https://github.com/lukasboz/TGTHR) |
| Open source license | [MIT](../LICENSE) |
| Demo video | Add the public YouTube URL for the finished walkthrough to the Devpost form. |

The finished demo should show the app working in Chrome, run for at most three minutes, and use English narration or subtitles. If you submit as a team, add every member to the Devpost project. The event lists November 30, 2026 at 2 p.m. Pacific (5 p.m. Eastern) as the deadline. [Official rules](https://firebasehybridaihackathon.devpost.com/rules)

## Project description

Making plans with friends gets harder when everyone has different budgets, travel limits, schedules, and interests. TGTHR helps a group find an activity everyone can actually join. Each person writes a note or fills in a preference card, checks what it says, and chooses what to share. TGTHR filters out activities that miss a hard limit and ranks the remaining options for the group. A host proposes an option, each person votes, and the group can export the confirmed plan to a calendar.

Firebase AI Logic uses Chrome’s Gemini Nano to turn notes into editable cards on the device. The app requests device-only inference and checks where the response was generated. When a person explicitly chooses cloud AI, Firebase AI Logic can draft a card from their note or explain an eligible shortlist from approved cards and activity data. The planner enforces the same constraints regardless of what the model says. The Privacy screen lists receipts identifying the inference path and model.

TGTHR is built with Flutter for web, Android and iOS. Firebase Authentication gives participants separate guest identities, Firestore syncs shared plans and votes, App Check protects cloud AI requests, Remote Config selects the cloud models, and Firebase Hosting serves the live web app.

## What we built during the submission period

The first commit in this repository, dated November 19, 2026, contains the early planning prototype. During the contest, the team built the shared Flutter app, added Firebase AI Logic device and cloud paths with consent and receipts, and implemented live shared rooms, invitation links, preference review, ranked shortlists, voting and calendar export. The submission also added account and room management, optional sourced venue and travel information, the TGTHR visual identity, and tested web and native builds. [Initial source revision](https://github.com/lukasboz/TGTHR/commit/16da313)

## Judge walkthrough

1. Open the [live app](https://meethalfway-2026-e43ca6.web.app/) in compatible desktop Chrome. In **Preferences**, select **Set up local AI**, keep **Use Firebase device AI** selected, and choose **Prepare device AI**. Chrome manages the on-device model download and availability. [Chrome Prompt API requirements](https://developer.chrome.com/docs/ai/prompt-api)
2. Enter a synthetic note such as “I’m near the Annex, can spend up to $20, can travel 30 minutes by transit, and prefer art or coffee between 2 and 6.” Choose **Draft on this device**. Review the returned card, then see the device receipt in **Privacy → AI in this session**.
3. Enter a note again and choose **Draft with cloud AI → Send and draft**. The card opens for review. The same Privacy screen shows a cloud receipt with the responding model.
4. For a quick planner test, choose **Discover → Explore a sample group**. Open an eligible activity as the host and choose **Put this to the group**. Switch sample participants, vote **I’m in** for each, then return to the host and choose **Everyone’s in. Make it happen.** The confirmed plan offers **Add to calendar** and exports a `.ics` file. The Toronto catalogue is labelled as sample data.
5. To test live collaboration, create a plan with **Invite people on other devices** enabled. Share the invitation with another browser profile or device. Each participant shares an approved card and votes from their own session. In the eligible shortlist, **Explain this shortlist** shows the cloud disclosure before sending approved data.

Chrome is the demonstrated Firebase on-device platform. Android has a Firebase device bridge for supported Gemini Nano devices. The installed iPhone 13 can demonstrate shared planning and voting, and its optional local inference uses a portable LiteRT model. See the [platform instructions](PLATFORMS.md) for build and hardware details.

## Runtime source and reproducibility

| Path | What runs |
| --- | --- |
| [Chrome Firebase bridge](../app/web/firebase-local-ai.js) | Imports the Firebase AI SDK, prepares the browser model, calls `generateContent` in `ONLY_ON_DEVICE` mode, and verifies the inference source. |
| [Local drafting controller](../app/lib/local_ai.dart) | Calls the bridge from Flutter, validates the returned preferences and records the local receipt. |
| [Cloud Firebase service](../app/lib/firebase_service.dart) | Calls `FirebaseAI.googleAI().generativeModel(...).generateContent(...)` and validates cloud results. Remote Config selects Flash-Lite first, with one bounded fallback for temporary failures. |
| [Consent dialog](../app/lib/actions.dart) and [preference editor](../app/lib/dialogs.dart) | Show the disclosure and require approval before sending a note to cloud AI. Show the returned card before saving or sharing it. |
| [Android Firebase bridge](../app/android/app/src/main/kotlin/app/meethalfway/meet_halfway/MainActivity.kt) | Invokes Firebase AI Logic with the native device-only setting on supported Android hardware. |

The [README](../README.md#run) has clean-clone run, build and test commands. The hosted app is configured for the live Firebase paths. The clean-clone build includes the full planner, sample catalogue and UI assets, and starts in local mode until public client configuration is supplied. [Backend configuration](FLUTTER.md#existing-firebase-project) · [Verification](VERIFICATION.md) · [Demo recording guide](HACKATHON.md)
