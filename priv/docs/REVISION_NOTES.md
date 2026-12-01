# Revision notes - 1 December 2026

## Requested changes

Square off the rounded laptop video corners and revisit the WORKED WITH behavior.
Basis: the supplied screenshot and LucasLemuth_Standalone_Updated_All_Videos.zip.

## Media corners

The supplied editorial-02.jpg and the decoded editorial-02.mp4 frames contain
white rounded corners. The old player already had a rectangular wrapper: changing
border-radius alone would not have removed those white pixels.

video-player.css now explicitly gives media frames square corners and applies
object-fit: cover plus transform: scale(1.05) only to editorial-02. Overflow stays
clipped by its existing rectangular wrapper. This removes approximately 2.38%
from each source edge in the square layout; the visible frame dimensions and the
central playback control do not change. Both poster and playback use this rule,
as does media-preview.html. Every supplied media/image file remains byte-identical.

## WORKED WITH

The old implementation placed the list below a sticky heading with a large
width-based top margin. Its IntersectionObserver emphasized every name within
a broad viewport band, often several names simultaneously.

styles.css now uses a two-column grid with viewport-based entry/exit spacing and
a sticky desktop heading. Small equal list insets align the first and last client
with the heading's reading line. script.js highlights the closest name only,
using a passive scroll listener and requestAnimationFrame; it also responds to
resize, restored pages and font/layout changes. All 12 names are unchanged and
remain in order. There is no wheel interception or auto-scrolling.

The supplied stacked mobile layout is retained, using viewport-center emphasis.
Reduced-motion preferences and disabled JavaScript leave all names dark/readable.

## Reference limitation

An attempt to inspect the live portfolio at lucaslemuth.com exposed only its HOME
page title, not the Readymag animation. The supplied ZIP does not contain the
original Readymag animation/runtime or its timing parameters. Therefore the
experience change is a corrected standalone reconstruction, not confirmed exact
parity with the original. No live website, hosting or account was modified.

## Changed application files

- styles.css
- script.js
- video-player.css

README and QA documents were updated. The previous playback report is archived as
docs/PREVIOUS_PLAYBACK_QA_REPORT.md. Original MP4s, posters, artwork, content,
media-config.js and video-player.js remain unchanged.
