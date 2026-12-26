# Crownvale artwork

| File | Intended use | Verified export |
| --- | --- | --- |
| [icon.png](icon.png) | Google Play listing | 512 x 512, 32-bit RGBA PNG, sRGB, 474,152 bytes |
| [feature.png](feature.png) | Google Play feature graphic | 1024 x 500, 24-bit RGB PNG, sRGB, 868,024 bytes |
| [web/icon.png](../web/icon.png) | Web manifest | Same bytes as the store icon |
| [web/small.png](../web/small.png) | Web manifest | 192 x 192, 32-bit RGBA PNG, sRGB, 88,108 bytes |

The knight's visor reflects Highkeep. The panorama shows the same red towers from across the river. The wordmark, scenery and portrait use original vector paths with no external fonts or images.

## Rebuild and verify

From the project root with Node.js 24 and Sharp 0.35.6, run `node store/render.cjs` to regenerate the exports. Sharp can be installed under the project or alongside the bundled Node runtime. Edit [icon.svg](icon.svg) for the portrait and [landscape.cjs](landscape.cjs) for the [generated panorama](feature.svg).

`node store/render.cjs --check` passed for all five generated files. It checks SVG references, image dimensions, PNG channel formats, sRGB profiles, icon opacity and size, and byte equality after rendering again. Different native rasterizer versions can change file hashes. The portrait was also reviewed at 32px and the feature at phone width.

## Google Play guidance

- [Icon specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) set a 1,024 KB limit. The square artwork fills every corner so Play can apply its own mask and shadow.
- [Store listing artwork requirements](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en) allow an opaque RGB PNG feature graphic. The main title and keep are inset from the edges. The image carries no pricing, performance claims or store badges.

These checks are local. Publication and Play Console review are separate.

