# Lucas Lemuth - standalone portfolio, square video and revised experience section

This is the updated editable HTML/CSS/JavaScript website based on
LucasLemuth_Standalone_Updated_All_Videos.zip. All 12 supplied local videos are
included. It is not a Readymag export and contains no Readymag viewer code.
The original live website has not been changed.

## Open the updated site

Extract the entire ZIP, then open `index.html` in your browser. Keep the files and
folders together. No installation, build step, command line, package manager or
batch file is required. `START_HERE.html` also links to the portfolio and preview.

Use `media-preview.html` to check all 12 videos together. Any earlier standalone
preview or source ZIP is an older version; use this folder for the current site.
For hosting, upload its contents to a static web host, with `index.html` at the root.

## Changes in this version - 1 December 2026

- The laptop video (editorial-02) and its poster now display with square corners.
  The white rounded corners were encoded in the media itself, so this uses a 5%
  display zoom inside a rectangular frame, trimming about 2.4% from each edge.
  Its MP4, audio and poster files are unchanged; the other 11 videos are not zoomed.
  The same correction applies to the separate media preview.
- Reworked the desktop "WORKED WITH" section: the heading and list occupy the same
  grid row, the heading remains pinned while names pass it, and one name nearest
  the heading is emphasized. The state follows scrolling in either direction.
- Replaced width-based blank spacing with viewport-based entrance/exit spacing.
  All 12 names retain their supplied order. Native scrolling is not intercepted.
- Narrow screens keep the existing stacked layout, with emphasis at the middle
  of the viewport. Reduced-motion mode and the no-JavaScript fallback show all
  names in the normal dark text color.

The live Readymag animation could not be inspected in this environment. This
section is a corrected reconstruction of the supplied standalone source, not a
verified reproduction of the original animation or its timing.

## Retained playback and page-1 changes

- Added all five podcast videos and poster frames in their existing page-2 slots.
- All 12 videos wait for a click/tap or keyboard activation. Hovering, scrolling
  into view and returning to a tab never start or resume playback.
- Replaced native controls with a large central play/pause button. The button
  fades out on playback; moving the mouse over the video briefly reveals Pause.
  Clicking/tapping anywhere on the video pauses it and restores the Play button.
  Enter and Space work on the focused button; keyboard focus keeps it visible.
- Starting a new clip pauses the previous one. Leaving the viewport or hiding the
  tab pauses playback; returning does not restart it.
- Original audio is preserved and audible when playing. Device volume controls
  sound level. Clips that had no supplied audio remain silent.
- Removed the entire page-1 "Frames not included" image-sequence placeholder,
  the visible instruction at the bottom, and the Reset Layout button.
- Updated the separate video preview to use the same playback interaction.

The original videos already looped, and this is retained after a visitor starts
a clip. Set `loop: false` in `media-config.js` to stop it at its end instead.
The animated logo and unrelated artwork hover effects are unchanged.

## What remains intact

Four sections: personal projects, client projects, experience and contact. All
23 personal-project artworks retain their saved desktop positions, mouse dragging,
stacking order, keyboard movement and image viewer. Contact/social links, the
imprint dialog, `imprint.html`, and the `/1/` through `/4/` entry files are retained.
The supplied responsive layout, artwork images and all seven earlier MP4s are
unchanged except for the requested video interface, removed UI elements, laptop
display crop and the revised experience-section layout and scroll emphasis.

No third-party font service, Readymag runtime, analytics, cookies, CMS, contact
backend or build dependency is added. The contact link opens the email application.

## Editable files

| File | Purpose |
| --- | --- |
| `index.html` | Portfolio content, artwork positions and links |
| `styles.css` | Original portfolio typography, layout and responsive adaptation |
| `script.js` | Artwork dragging, viewer, dialogs and single-client scroll emphasis |
| `media-config.js` | All 12 local MP4/poster paths, titles, mute and looping settings |
| `video-player.js` | Manual playback, central control, audio and pause behavior |
| `video-player.css` | Shared central controls, square frames and laptop display crop |
| `media-preview.html` | All 12 videos using the same click-to-play controls |
| `imprint.html` | Standalone imprint; keep consistent with the popup |
| `assets/images/` | Original supplied artwork, logo and diagram |
| `assets/videos/` | 12 MP4s, poster images and media notes |
| `docs/asset-manifest.json` | Media/artwork source mapping and removed sequence record |
| `docs/media-conversion-report.json` | Metadata, source IDs, hashes and decode results |
| `docs/QA_REPORT.md` | Checks for this version and testing limitations |

## Change an artwork or video

Artwork buttons retain `--x`, `--y`, `--w`, `--h` and `--z` coordinates in the
original 1024px-wide desktop artboard. `--mx`, `--my`, `--mw` and `--mh` describe
the supplied 320px-wide mobile adaptation. Keep image paths, dimensions, `srcset`,
`data-full` and alternative text consistent when replacing an artwork.

Dragging is temporary. Reloading/resizing restores the saved design; Escape or
Home resets a focused artwork. A visitor's rearrangement never edits the source.

To replace a video, put the new MP4 and poster in `assets/videos/` and edit the
matching entry in `media-config.js`. Keep paths relative and local. The player
shows an error placeholder when a file fails to load. Autoplay is intentionally
not supported by the new player, even if an old autoplay option is set to true.

## Media integrity

The five new podcast streams were copied into MP4 containers without video/audio
re-encoding, retaining their 1440 x 1440 resolution and supplied audio tracks.
The seven older MP4s and their posters are unchanged. New podcast posters are
captures from 0.5 seconds into the clips, not recovered original Readymag posters.

Audio was supplied for `podcast-01`, `podcast-03`, `podcast-04`, `podcast-05` and
`editorial-02`. `podcast-02` and the remaining six clips have no audio stream.
No absent sound has been invented or removed. The separate canvas-sequence frames
are still unavailable; its placeholder was removed rather than reconstructed.

## Existing limitations before publishing

The exact original mobile layout, background texture, cursor graphics and favicon
were not captured. The mobile layout remains an adaptation. Scrolling uses normal
document scrolling, not Readymag's page-sliding runtime. The background falls back
to the captured solid color and standard browser/grab cursors are used.

No font files are included. CSS uses installed Inter or Arial/Helvetica/system
sans-serif. Text metrics can differ between devices. The existing commented
`@font-face` example is retained for your own appropriately licensed font file.

The main contact link is `lucaslemuth@gmail.com`, while the supplied imprint uses
`lucaslemuth@yahoo.de`. Both remain unchanged. Review those details and the legal
text before publication; no legal review or independent verification is claimed.

Test the new copy on your desktop and phone before replacing hosting or changing
DNS. Nothing in this ZIP changes your Readymag project, domain, account or live site.
