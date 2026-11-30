#!/usr/bin/env python3
"""Prepare the Flutter web build for the existing Firebase Hosting target."""
from pathlib import Path
import shutil
import hashlib
import json

root = Path(__file__).resolve().parents[1]
source, target = root / 'app/build/web', root / 'dist'
if not (source / 'flutter_bootstrap.js').is_file():
    raise SystemExit('Build Flutter web before packaging.')
if target.exists():
    shutil.rmtree(target)
shutil.copytree(source, target)
# A cache name alone does not version the URLs loaded by a returning browser.
# Keep root files for compatibility, but boot the current app exclusively from
# content-addressed URLs, including fonts, images and the Flutter renderer.
files = sorted(p.relative_to(target).as_posix() for p in target.rglob('*')
               if p.is_file() and p.name not in ['sw.js', 'flutter_service_worker.js']
               and not p.name.endswith('.map') and '.well-known' not in p.parts)
digest = hashlib.sha256()
for name in files:
    digest.update(name.encode())
    digest.update((target / name).read_bytes())
release_id = digest.hexdigest()[:16]
release_base = 'releases/' + release_id + '/'
release = target / release_base
shutil.copytree(source, release, ignore=shutil.ignore_patterns(
    'index.html', 'sw.js', 'flutter_service_worker.js', '*.map'))
html = (target / 'index.html').read_text()
html = html.replace("window.tgthrReleaseBase = '';",
                    'window.tgthrReleaseBase = ' + json.dumps(release_base) + ';')
for name in ['edge-ai/cache_api.js', 'edge-ai/opfs_helper.js',
             'firebase-local-ai.js', 'flutter_bootstrap.js',
             'assets/assets/brand/tgthr-logo.jpg']:
    html = html.replace('src="' + name + '"', 'src="' + release_base + name + '"')
for name in ['favicon.png', 'icons/Icon-192.png', 'manifest.json']:
    html = html.replace('href="' + name + '"',
                        'href="' + name + '?v=' + release_id + '"')
(target / 'index.html').write_text(html)
# Precache one runtime copy, plus the small root shell. Do not touch model data.
files = sorted(p.relative_to(target).as_posix() for p in release.rglob('*')
               if p.is_file())
files += ['index.html', 'manifest.json', 'favicon.png', 'version.json',
          'icons/Icon-192.png', 'icons/Icon-512.png',
          'icons/Icon-maskable-192.png', 'icons/Icon-maskable-512.png']
worker = (root / 'app/web/sw.js').read_text()
worker = worker.replace("'meethalfway-shell-development'", repr('meethalfway-shell-' + release_id))
worker = worker.replace('const SHELL = [];', 'const SHELL = ' + json.dumps(files) + ';')
(target / 'sw.js').write_text(worker)
# Demo downloads are independent of the app runtime and its offline cache.
demo = root / 'web/demo'
if demo.is_dir():
    shutil.copytree(demo, target / 'demo', dirs_exist_ok=True)
print('Packaged Flutter web in dist/ for the existing Firebase Hosting configuration.')
print('Runtime release: ' + release_base)
