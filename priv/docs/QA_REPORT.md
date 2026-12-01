# Revision quality assurance - 1 December 2026

30 checks passed; 0 failed. Detailed results: revision-browser-qa.json.

## Verified

- All 12 players start paused, without autoplay or native control bars.
- Hovering/scrolling does not start playback.
- Laptop poster and playing video have square visible corners; the overlay stays
  centered and the provided audio remains enabled on user activation.
- Clicking pauses and restores Play; starting another visible video pauses the
  previous video. Keyboard Space and touch-emulated taps toggle playback.
- The separate media preview uses the same corner correction and manual playback.
- All 12 client names become active individually, in order, in both scroll
  directions. The desktop heading stayed at exactly y=387px throughout the
  measured reading positions at a 1440 x 900 viewport.
- No horizontal overflow/clipped client names at 320 x 740, 390 x 844, 481 x 800,
  700 x 400, 768 x 1024, 900 x 900, 901 x 900, 1024 x 768, 1440 x 900 and 1920 x 1080.
- Mobile retains the supplied stacked layout.
- Reduced-motion and no-JavaScript modes keep all client names dark/readable.
- The removed page-1 Frames not included/Reset Layout interface remains absent.
- No JavaScript errors occurred in the tested interactions.
- All original supplied MP4, JPG, WebP and GIF files are byte-identical.

Screenshots of paused/playing laptop media and desktop/mobile experience layouts
were inspected. JavaScript syntax was checked with node --check.

## Test environment and limits

Headless Chromium, including touch emulation. This environment blocks direct
file:// and HTTP page navigation. Tests therefore used an offline inline harness
with the same application CSS/JavaScript, embedded images/posters and selected
MP4s provided as local in-memory blobs. The touch test used lightweight artwork
placeholders to reduce harness memory use; it tested the real laptop video and
player code. Local paths in the deliverable were separately checked for existence.
No test harness or browser dependency is needed or included in the website.

Firefox, Safari, physical phones and actual production hosting were not tested.
The live Readymag animation was not accessible for exact comparison. No exact
match to its original animation/timing is claimed. See REVISION_NOTES.md and
README.md for scope and existing font/mobile-layout limitations.
