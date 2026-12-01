# Archived initial-build report (before videos were supplied)

# Quality assurance report

Basis: HOME_files.zip supplied in this conversation. Tests were run in headless Chromium at viewport widths 320, 390, 700, 768, 900, 901, 1024 and 1920 pixels.

## Checks

- PASS - 23 artworks, 13 media slots, 12 client names
- PASS - All local image assets render
- PASS - Mouse drag moves an artwork without opening viewer
- PASS - Reset restores original positions
- PASS - Keyboard arrow moves artwork
- PASS - Keyboard Home resets artwork
- PASS - Artwork viewer opens
- PASS - Artwork viewer next-image navigation
- PASS - Escape closes viewer and restores focus
- PASS - Imprint popup includes original email and address
- PASS - Contact anchor targets the correct section
- PASS - Contact artwork reveals on hover
- PASS - No CDN or remote runtime requests
- PASS - No horizontal overflow at 1920px
- PASS - No horizontal overflow at 1024px
- PASS - No horizontal overflow at 901px
- PASS - No horizontal overflow at 900px
- PASS - No horizontal overflow at 768px
- PASS - No horizontal overflow at 700px
- PASS - No horizontal overflow at 390px
- PASS - No horizontal overflow at 320px
- PASS - Reduced-motion logo switches to still image
- PASS - No JavaScript errors
- PASS - All source-local URLs resolve to included files
- PASS - Imprint wording matches uploaded source after whitespace normalization
- PASS - No font binaries included

## Scope and limits

The browser environment blocks direct file and localhost navigation. Visual and interaction tests therefore used an inlined harness containing the same HTML, CSS and JavaScript, with the local images embedded. Relative references in the actual source folder were separately checked for file existence. Native file:// navigation itself was not tested in this environment.

The tests cover the rebuilt interface, not visual parity with the live site. Readymag-hosted missing assets and the live mobile layout were not accessible.

No original video file was supplied, so original playback, sound, streaming, poster fidelity and codec compatibility remain unverified. The canvas sequence cannot be verified without its frames.

The artwork viewer, reset control and keyboard handling are new implementations. Exact original animation timing, custom cursor behavior and Readymag page-slide transitions are not claimed.

Firefox, Safari, physical touch devices, production hosting and DNS have not been tested or changed. Legal text and contact details have not been reviewed for publication.

Font rendering in the screenshots uses the test environment. Visitors without installed Inter will see a fallback font. No font files are included.