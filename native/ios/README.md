# Legacy TGTHR SwiftUI prototype

The submission’s iPhone app is the shared Flutter app in [app/](../../app/). Use the [iOS build and install guide](../../docs/PLATFORMS.md#ios) and the [release handoff](../../docs/RELEASE.md) for that build.

This directory preserves the earlier SwiftUI/SwiftPM prototype. On a configured xtool Linux host, open this directory and run:

```sh
xtool dev
```

From a source checkout, first run `npm ci` and `npm run build:legacy` from the repository
root to synchronize legacy resources. Use a Swift/Apple SDK toolchain that supports Firebase's iOS 26 API
(Swift 6.2.3+; follow current xtool toolchain requirements).

This prototype pins Firebase 12.19.3 for the iOS 26 hybrid API. Its system-model integration requires Apple Intelligence hardware. The installed Flutter release on iPhone 13 supports shared planning and offers an optional portable model.

The configured archive includes public Firebase client configuration in
`Resources/NativeConfig.plist`; the unconfigured source archive has an empty
template. For a source checkout, run the repository's Firebase setup helper
after signing in to retrieve native SDK identifiers. Its output is ignored by
Git. App Check debug tokens are generated privately by
debug builds and must be registered in Firebase App Check; never hardcode one.

xtool may prefix the signed bundle ID. Register that final identifier with
Firebase before relying on production App Check. The setup helper accepts
`--ios-bundle-id` for that purpose.

The device verification in the release handoff applies to the Flutter app.
