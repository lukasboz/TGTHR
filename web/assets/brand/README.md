# TGTHR logo assets

This directory contains the source logo and bird mark. The Flutter build wrapper copies them into `app/assets/brand/`. Run `python3 scripts/render-icons.py` from the repository root to regenerate the icons and launch assets from the full logo.

- `tgthr-logo.jpg`: the user-supplied original, preserved unchanged. All app icons are deterministic resized versions of this complete logo, with white safe-area padding.
- `tgthr-bird.png`: a transparent bird variant prepared using the built-in imagegen tool for the in-app header and hero.

The shared palette follows its navy, violet, magenta, cyan, teal and green feathers. Text uses dark navy or accessible violet; bright feather colours are decorative accents.

## Extraction prompt

Use case: background-extraction. Asset type: TGTHR app's transparent brand mark. Edit target: supplied TGTHR logo reference image. Extract ONLY the existing multicolour geometric flying bird, remove the white background and remove the black TGTHR. wordmark underneath. Keep the bird's exact silhouette, orientation facing right, individual feather shapes, facet edges, original navy/violet/magenta/cyan/teal/green/yellow gradients, and original proportions. Do not redraw, reinterpret, simplify, add, or change any part of the bird. No text, no shadows, no frame, no additional elements. Tightly frame the complete bird without cutting off any wing or tail tip; provide actual transparent alpha outside the bird. The original full supplied image will remain the app icon; this extracted asset is for small in-app brand marks.
