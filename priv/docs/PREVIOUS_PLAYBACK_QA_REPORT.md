# Quality assurance - all videos and manual playback update

## Inputs and media integrity

- Updated LucasLemuth_Standalone_Source_With_Videos.zip using LucasLemuth_Podcast_Streams.zip.
- Five podcast streams matched to their existing slot IDs and original widget IDs.
- All expected HLS segments exist and all five playlists end normally.
- All five new MP4s were created by stream copy, without video/audio re-encoding,
  and decoded in full with FFmpeg without errors.
- 7 prior MP4s, 7 prior video posters and 55 artwork/image files are byte-for-byte unchanged.
- All 12 video slots have local MP4s and posters. New posters are captured frames,
  not recovered original Readymag poster images.
- Four podcast clips include supplied audio; podcast-02 does not. The earlier
  editorial-02 audio is retained. No tracks were stripped or invented.

## Completed browser checks

The desktop behavior run completed 58 passing checks before a later full-section
screenshot operation reached the environment time limit. Its subsequent unfinished
checks are not counted. Separate touch, preview and final regression runs completed.

- All 12 videos play after a click, advance time, seek near their ends, and pause
  on a second click without a media error. Native controls are absent.
- The large central icon fades on playback, returns on pause, and briefly displays
  Pause on pointer movement. Keyboard focus keeps the control visible.
- All clips start paused. Hovering, scrolling into view, changing reduced-motion
  preferences or returning from a simulated hidden-tab event never starts playback.
- Starting another clip pauses the current one. Leaving the viewport pauses it;
  returning does not restart it.
- Space/Enter playback and manual playback with reduced motion were exercised.
- No horizontal overflow at 320, 390, 768, 900, 901, 1024, 1440 or 1920 pixels.
- Touch emulation at 390 x 844: tap starts and hides the icon; second tap pauses
  and restores it. All 12 posters rendered without missing-media placeholders.
- The final source defers assigning an MP4 until a visitor activates that player.
  A final check confirmed untouched clips remain unloaded while another clip plays.
- The updated 12-video preview uses the same manual player and playback works.
- A deliberately invalid test video shows a readable, accessible error fallback.
- The imprint dialog still opens. No JavaScript errors were observed in the final
  checks or the completed touch/preview run.
- Desktop client-project and final mobile viewport screenshots were reviewed.

## Static checks

- All 161 local HTML/configuration references resolve to included files.
- Exactly 12 complete media entries, all configured with autoplay disabled.
- No native controls/autoplay attributes remain in portfolio or preview HTML.
- Page-1 sequence placeholder, visible hint and Reset Layout button are removed.
- All 23 artwork positions, labels and attributes are unchanged.
- The standalone imprint is byte-for-byte unchanged.
- JavaScript syntax checks passed for all three scripts. No font binaries included.

## Environment and limits

Direct file:// navigation is blocked in this test environment. Tests therefore
used the actual local HTML/CSS/JavaScript in an in-memory Chromium page, with a
test-only relative-path-to-Blob resolver for supplied local files. That resolver
is not included in the delivered site. This verifies player behavior and decoding,
not real hosting configuration or operating-system local-file permissions.

Touch was emulated, not tested on a physical phone. Firefox, Safari, actual web
hosting and real tab-background scheduling were not directly tested. Hidden-tab
handling was exercised using a simulated visibilitychange event. A later large
section screenshot in the desktop run hit the execution limit; viewport screenshot
checks and the final interaction checks completed in separate runs.

No live website, DNS, Readymag account or hosting configuration was changed.
The original canvas-sequence frames remain unavailable; the placeholder was removed
at the user's request rather than replaced with invented content. Existing font,
texture, cursor, original mobile-layout and contact/imprint caveats remain in README.

## Detailed records

- media-browser-qa.json: completed browser behaviors, final checks and limits.
- static-qa.json: local reference, integrity and source-preservation checks.
- media-conversion-report.json: all media metadata and hashes.
- podcast-conversion-report.json: the five new remux and decode results.
- PREVIOUS_MEDIA_QA_REPORT.md and previous-media-browser-qa.json: historical results
  from the input ZIP, not the current autoplay or missing-media status.
