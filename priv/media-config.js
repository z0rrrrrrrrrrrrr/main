/* All 12 videos are local MP4s, with generated poster frames.
 * Playback starts only after clicking/tapping the central button or pressing
 * Enter/Space while it is focused. No autoplay or hover-triggered playback.
 * video-player.js enforces manual playback, regardless of an autoplay setting.
 * Existing audio is preserved and audible on play unless muted is set to true.
 * loop: true repeats an already-started video until it is paused.
 * src/poster must be relative local paths. No Readymag URL is used at runtime.
 */
window.PORTFOLIO_MEDIA = {
  "podcast-01": {
    "src": "assets/videos/podcast-01.mp4",
    "poster": "assets/videos/podcast-01.jpg",
    "title": "Podcast asset 01",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "podcast-02": {
    "src": "assets/videos/podcast-02.mp4",
    "poster": "assets/videos/podcast-02.jpg",
    "title": "Podcast asset 02",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "podcast-03": {
    "src": "assets/videos/podcast-03.mp4",
    "poster": "assets/videos/podcast-03.jpg",
    "title": "Podcast asset 03",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "podcast-05": {
    "src": "assets/videos/podcast-05.mp4",
    "poster": "assets/videos/podcast-05.jpg",
    "title": "Podcast asset 05",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "podcast-04": {
    "src": "assets/videos/podcast-04.mp4",
    "poster": "assets/videos/podcast-04.jpg",
    "title": "Podcast asset 04",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "editorial-02": {
    "src": "assets/videos/editorial-02.mp4",
    "poster": "assets/videos/editorial-02.jpg",
    "title": "Editorial motion 02",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "editorial-03": {
    "src": "assets/videos/editorial-03.mp4",
    "poster": "assets/videos/editorial-03.jpg",
    "title": "Editorial motion 03",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "editorial-04": {
    "src": "assets/videos/editorial-04.mp4",
    "poster": "assets/videos/editorial-04.jpg",
    "title": "Editorial motion 04",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "editorial-01": {
    "src": "assets/videos/editorial-01.mp4",
    "poster": "assets/videos/editorial-01.jpg",
    "title": "Editorial website showcase",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "social-02": {
    "src": "assets/videos/social-02.mp4",
    "poster": "assets/videos/social-02.jpg",
    "title": "Social media animation 02",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "social-01": {
    "src": "assets/videos/social-01.mp4",
    "poster": "assets/videos/social-01.jpg",
    "title": "Social media animation 01",
    "autoplay": false,
    "muted": false,
    "loop": true
  },
  "contact-motion": {
    "src": "assets/videos/contact-motion.mp4",
    "poster": "assets/videos/contact-motion.jpg",
    "title": "Contact animation",
    "autoplay": false,
    "muted": false,
    "loop": true
  }
};
