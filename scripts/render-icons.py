"""Resize the supplied TGTHR logo into every platform's icon and launch asset."""
from pathlib import Path
from PIL import Image, ImageOps
import base64
import json

root = Path(__file__).resolve().parents[1]
source = root / 'web/assets/brand/tgthr-logo.jpg'
# Preserve the supplied bird, colours and wordmark exactly. This is a normal
# build-time resize, with white padding to keep wing tips inside launcher masks.
image = Image.new('RGB', (2048, 2048), 'white')
logo = ImageOps.contain(Image.open(source).convert('RGB'), (1840, 1840), Image.Resampling.LANCZOS)
image.paste(logo, ((2048 - logo.width) // 2, (2048 - logo.height) // 2))

def save(path, size):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.resize((size, size), Image.Resampling.LANCZOS).save(path)

for size in (192, 512):
    save(root / f'web/assets/icon-{size}.png', size)
encoded = base64.b64encode(source.read_bytes()).decode()
(root / 'web/assets/mark.svg').write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 740 740" role="img" aria-label="TGTHR">'
    '<rect width="740" height="740" fill="white"/>'
    f'<image x="37" y="37" width="666" height="666" href="data:image/jpeg;base64,{encoded}"/></svg>\n')
save(root / 'native/ios/Resources/AppIcon.png', 1024)
save(root / 'native/android/app/src/main/res/drawable-nodpi/tgthr_logo.png', 512)
flutter = root / 'app'
icons = flutter / 'ios/Runner/Assets.xcassets/AppIcon.appiconset'
for entry in json.loads((icons / 'Contents.json').read_text())['images']:
    size = round(float(entry['size'].split('x')[0]) * float(entry['scale'].rstrip('x')))
    save(icons / entry['filename'], size)
for density, size in [('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)]:
    save(flutter / f'android/app/src/main/res/mipmap-{density}/ic_launcher.png', size)
for name, size in [('Icon-192.png', 192), ('Icon-maskable-192.png', 192), ('Icon-512.png', 512), ('Icon-maskable-512.png', 512)]:
    save(flutter / 'web/icons' / name, size)
save(flutter / 'web/favicon.png', 192)
for suffix, scale in [('', 1), ('@2x', 2), ('@3x', 3)]:
    save(flutter / f'ios/Runner/Assets.xcassets/LaunchImage.imageset/LaunchImage{suffix}.png', 168 * scale)
print('Rendered the supplied full-colour TGTHR logo into web, Android, iOS and launch assets.')
