{{flutter_js}}
{{flutter_build_config}}
// Hosting packages every runtime file under the same content-addressed release.
// Older service workers cannot substitute a cached script, font or logo for it.
const releaseBase = window.tgthrReleaseBase;
_flutter.loader.load({
  config: releaseBase ? {
    entrypointBaseUrl: releaseBase,
    assetBase: releaseBase,
    canvasKitBaseUrl: `${releaseBase}canvaskit/`,
  } : {},
});
