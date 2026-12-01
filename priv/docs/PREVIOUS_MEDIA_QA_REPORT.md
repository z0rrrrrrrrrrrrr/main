# Quality assurance - recovered-media update

## Inputs and media integrity

- Source: HOME_files.zip, the previous standalone source ZIP, vid1.mp4, and LucasLemuth_Recovered_Streams.zip.
- Seven MP4s included: the original uploaded MP4 plus six remuxed HLS recoveries.
- All six recovered playlists have an end marker and every listed segment is present.
- All seven full files decoded successfully with FFmpeg using error-level checking.
- The six stream recoveries were copied into MP4 without video/audio re-encoding.
- The uploaded vid1.mp4 is retained byte-for-byte as editorial-01.mp4. It already has front-loaded metadata.
- The sole supplied audio stream, in editorial-02.mp4, is retained. The other six supplied files contain no audio stream.
- Generated JPG posters are frame captures, not the original Readymag poster images.
- Detailed source IDs, resolutions, durations and SHA-256 hashes are in media-conversion-report.json.

## Completed browser checks

- PASS - Review page loaded in the in-memory browser harness
- PASS - Seven playable videos in the review page
- PASS - All seven videos played, advanced their playback time, and sought near their end without a browser media error
- PASS - Seven connected slots and six remaining placeholders
- PASS - Website-showcase autoplay while visible, initially muted
- PASS - Several visible muted clips played concurrently
- PASS - Manual pause remained paused
- PASS - Offscreen videos paused
- PASS - Contact clip waited for desktop hover, played on hover, and paused after hover
- PASS - Contact accessible label updated
- PASS - Reduced-motion preference disabled automatic playback while allowing manual playback
- PASS - No horizontal overflow at widths 320, 390, 768, 900, 901, 1024, 1440 and 1920
- PASS - Imprint dialog still opened
- PASS - Page-2 redirect target was checked statically
- PASS - No external runtime requests in the harness
- PASS - No JavaScript errors during completed checks

## Static checks

- PASS - 155 local HTML/configuration file references resolved to included files.
- PASS - Exactly seven source paths are connected; the other six media entries remain empty.
- PASS - Website layout stylesheet and standalone imprint are unchanged from the supplied source ZIP.
- PASS - JavaScript syntax checked with node --check.
- PASS - No font binaries included.

## Scope and limits

Browser navigation is restricted in this environment. Testing therefore used an
in-memory harness: the supplied local media was exposed as Blob URLs, and the same
HTML/CSS/JavaScript playback logic was exercised in Chromium. A test-only property
adapter resolved the source's relative video/poster paths to those Blob URLs.
The adapter is not part of the delivered website. Native file:// navigation,
actual web hosting, Firefox and Safari were not tested.

The initial 32 checks completed successfully; an additional touch-emulation setup
exceeded the test process limit. No claim is made for that uncompleted test or for
physical mobile-device playback. Responsive layout was checked at mobile widths.

These checks do not establish parity with original Readymag animations or mobile
layout. The five podcast clips and the personal-project image sequence are still
missing. Font, texture and cursor limitations remain as documented in README.md.
No live site, hosting, DNS, account, contact text or legal text was changed.

The earlier no-video QA is retained in INITIAL_BUILD_QA_REPORT.md and
initial-build-qa-results.json for provenance; it is not the current media status.
