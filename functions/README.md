# Optional background notifications

The submission uses the live Updates feed. This optional package adds background FCM delivery and a private inbox and requires a Blaze billing account to deploy. The planner and Firebase AI Logic walkthrough work with the existing deployment. [Submission and testing guide](../docs/SUBMISSION.md)

After choosing to enable that service:

1. Run `npm ci --prefix functions`.
2. Deploy the repository’s Firestore rules, then run `firebase deploy --only functions:notifications` against your configured Firebase project.
3. Register the web VAPID public key and native APNs credentials in Firebase.
4. In ignored `web/firebase-config.local.json`, set `pushEnabled: true` and
   `webPushVapidKey` to the public VAPID key, then rebuild the apps.
5. For iOS, enable Push Notifications on the paid-team provisioning profile and
   use `app/ios/Flutter/Distribution.xcconfig` as described in the [platform guide](../docs/PLATFORMS.md#ios).

Messages contain generic activity descriptions and a room ID, never approved
cards or private notes. Device tokens are private to their user. Disabling push
or signing out removes this device's registration. Delivery is rate limited per
room/recipient and collapses superseded notifications. FCM delivery is best
effort; the live plan remains the source of truth.
