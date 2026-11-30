# Visual direction and sources

The shared Flutter UI takes its identity from the user-supplied TGTHR bird logo. White and pale lavender surfaces frame navy text, violet primary controls, navy/violet/magenta navigation gradients, cyan and pink accents, and green confirmation states. Participant bubbles use the feather palette. The bird replaces the old orb-only identity in the header and centre of the photo orbit.

The complete supplied logo and black wordmark are preserved for Android/iOS/PWA icons. A transparent bird variant prepared with the built-in imagegen tool is used within the interface. Source assets and the exact extraction prompt are in `web/assets/brand/README.md`; `scripts/render-icons.py` deterministically resizes the original into all install and launch assets. The photo-orbit composition and floating composer retain the project's earlier layout inspiration from Yumi's dashboard.

Primary text, secondary text, muted labels and white navigation text were checked against their backgrounds; the measured ratios for the selected critical pairs are at least 4.5:1. Bright cyan and pink remain decorative rather than white-text button backgrounds.

`app/lib/design.dart`, `orbit.dart`, `screens.dart` and `dialogs.dart` implement one interface. All targets use Inter, bundled Material icons, identical imagery and a fixed shared control theme. Glass is painted by Flutter; the app does not substitute iOS Liquid Glass, Android native forms or CSS controls. At equal logical viewport, text scale, data and animation state, these widgets share a visual baseline.

A sidebar appears at 760 logical pixels; narrower screens use floating bottom navigation. Desktop expands the group-room layout into orbit and shortlist columns. Fonts respond to text scaling, controls remain accessible and orb motion respects reduced-motion settings. System UI such as keyboards and share targets belongs to each platform.

`shared/design-tokens.json` and `shared/experience.json` remain canonical inputs. `scripts/sync-flutter-assets.py` bundles data, fonts and photographs. Golden tests cover 390×844 and 1440×1000 layouts; a 320×640 test exercises enlarged text. Native screenshot parity still needs actual device builds.

Activity photos are downloaded and bundled locally. They illustrate categories, not verified venue interiors. Photo attribution and source references:

| Asset | Source |
| --- | --- |
| `games.jpg` | [Konrad Koller — board game](https://unsplash.com/photos/a-close-up-of-a-board-game-with-dices-zY5m91eiCGQ) |
| `art.jpg` | [Alexander Skrypnikov — gallery interior](https://unsplash.com/photos/art-gallery-interior-with-paintings-and-seating-EzfHCR-0bGo) |
| `water.jpg` | [Janis Laubergs — Toronto waterfront](https://unsplash.com/photos/cn-tower-canada-jFJASxF3osU) |
| `park.jpg` | [Toronto waterfront park](https://unsplash.com/photos/a-view-of-a-city-from-a-park-PN0V6eGftWs) |
| `coffee.jpg` | [Unsplash coffee photograph](https://images.unsplash.com/photo-1495474472287-4d71bcdd2085) |
| `food.jpg` | [Unsplash dining photograph](https://images.unsplash.com/photo-1414235077428-338989a2e8c0) |
| `market.jpg` | [Toronto waterfront panorama](https://unsplash.com/es/fotos/foto-de-paisaje-de-la-ciudad-MI0lyrjy1IA) |

The photographs are provided under the [Unsplash License](https://unsplash.com/license), independently of the MIT license covering TGTHR’s original code. App icons use the supplied TGTHR logo.
