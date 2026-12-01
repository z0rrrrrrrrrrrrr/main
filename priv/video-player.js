/* Local, click-to-play video players. No autoplay, hover playback or native bar.
   Shared by the portfolio and media-preview.html; no libraries or remote URLs. */
(() => {
  'use strict';
  const settingsById = window.PORTFOLIO_MEDIA || {};
  const players = [];
  const iconMarkup = '<span class="video-toggle-icon" aria-hidden="true">' +
    '<svg class="video-play-icon" viewBox="0 0 32 32" focusable="false"><path d="M11 6 L26 16 L11 26 Z" /></svg>' +
    '<svg class="video-pause-icon" viewBox="0 0 32 32" focusable="false"><path d="M9 6 H14 V26 H9 Z M19 6 H24 V26 H19 Z" /></svg>' +
    '</span>';

  function safeLocalPath(value) {
    return typeof value === 'string' && value.trim() !== '' &&
      !/^[a-z][a-z0-9+.-]*:|^\/\//i.test(value.trim());
  }

  function hideOverlay(player) {
    window.clearTimeout(player.overlayTimer);
    player.slot.classList.remove('show-video-control');
  }

  function updateButton(player) {
    const playing = !player.video.paused && !player.video.ended;
    player.slot.classList.toggle('is-playing', playing);
    player.button.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${player.title}`);
    if (!playing) hideOverlay(player);
  }

  function pausePlayer(player) {
    // Invalidate pending play() promises too, e.g. when scrolling away while loading.
    const wasPending = player.pending;
    player.requestId += 1;
    player.pending = false;
    // Calling pause() on an untouched video can initiate its resource load.
    if (!player.video.paused || wasPending) player.video.pause();
    updateButton(player);
  }

  function revealPause(player, event) {
    if (event.pointerType === 'touch' || player.video.paused) return;
    window.clearTimeout(player.overlayTimer);
    player.slot.classList.add('show-video-control');
    player.overlayTimer = window.setTimeout(() => hideOverlay(player), 1100);
  }

  document.querySelectorAll('[data-media]').forEach((slot) => {
    const settings = settingsById[slot.dataset.media];
    const video = slot.querySelector('video');
    const placeholder = slot.querySelector('.media-placeholder');
    if (!settings || !video || !placeholder || !safeLocalPath(settings.src)) return;

    const title = settings.title || 'Project video';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'video-toggle';
    button.innerHTML = iconMarkup;
    button.setAttribute('aria-label', `Play ${title}`);
    video.id = video.id || `video-${slot.dataset.media}`;
    button.setAttribute('aria-controls', video.id);

    const message = document.createElement('p');
    message.className = 'video-message';
    message.setAttribute('role', 'status');
    message.hidden = true;

    const player = {
      slot, video, button, message, title,
      pending: false, requestId: 0, overlayTimer: null, sourceAssigned: false
    };
    players.push(player);
    slot.append(button, message);
    // The real button is the only keyboard stop, not the surrounding figure/video.
    slot.removeAttribute('tabindex');
    video.tabIndex = -1;
    video.controls = false;
    video.removeAttribute('controls');
    video.autoplay = false;
    video.removeAttribute('autoplay');
    video.playsInline = true;
    video.preload = 'none';
    video.loop = settings.loop !== false;
    // A user click starts playback, so existing audio can be audible without a bar.
    video.defaultMuted = settings.muted === true;
    video.muted = settings.muted === true;
    if (safeLocalPath(settings.poster)) video.poster = settings.poster;
    video.hidden = false;
    placeholder.hidden = true;
    slot.classList.add('is-ready');
    if (slot.hasAttribute('aria-label')) slot.setAttribute('aria-label', title);

    button.addEventListener('click', () => {
      if (!video.paused || player.pending) {
        pausePlayer(player);
        return;
      }
      if (video.error) return;
      // Assign the MP4 only on explicit activation; untouched clips need no media load.
      if (!player.sourceAssigned) {
        video.src = settings.src;
        player.sourceAssigned = true;
      }
      // Only one clip plays at a time; original audio tracks are not stripped/muted.
      players.forEach((other) => { if (other !== player) pausePlayer(other); });
      hideOverlay(player);
      message.hidden = true;
      if (video.ended) video.currentTime = 0;
      player.pending = true;
      const requestId = ++player.requestId;
      try {
        const attempt = video.play();
        if (attempt && typeof attempt.then === 'function') {
          attempt.then(() => {
            if (requestId !== player.requestId) return;
            player.pending = false;
            if (document.hidden) pausePlayer(player);
          }).catch((error) => {
            if (requestId !== player.requestId) return;
            player.pending = false;
            updateButton(player);
            if (error.name === 'AbortError' || video.error) return;
            message.textContent = 'Playback could not start. Press play to try again.';
            message.hidden = false;
          });
        } else {
          player.pending = false;
        }
      } catch (error) {
        player.pending = false;
        updateButton(player);
        message.textContent = 'Playback could not start. Press play to try again.';
        message.hidden = false;
      }
    });

    video.addEventListener('play', () => {
      if (video.paused) return;
      if (document.hidden) { pausePlayer(player); return; }
      players.forEach((other) => { if (other !== player) pausePlayer(other); });
      hideOverlay(player);
      updateButton(player);
    });
    video.addEventListener('playing', () => {
      message.hidden = true;
      updateButton(player);
    });
    video.addEventListener('pause', () => {
      player.pending = false;
      updateButton(player);
    });
    video.addEventListener('ended', () => {
      player.pending = false;
      updateButton(player);
    });
    video.addEventListener('error', () => {
      pausePlayer(player);
      button.hidden = true;
      message.hidden = true;
      video.hidden = true;
      placeholder.hidden = false;
      placeholder.setAttribute('role', 'status');
      placeholder.setAttribute('aria-label', `${title}: video unavailable`);
      slot.classList.remove('is-ready', 'is-playing');
      const label = placeholder.querySelector('.media-label');
      const detail = placeholder.querySelector('.missing-label');
      if (label) label.textContent = 'Video unavailable';
      if (detail) detail.textContent = 'Check the local video file and reload.';
    });
    slot.addEventListener('pointerenter', (event) => revealPause(player, event));
    slot.addEventListener('pointermove', (event) => revealPause(player, event));
    slot.addEventListener('pointerleave', () => hideOverlay(player));
    // Focus outlines and keyboard-visible controls are provided by :focus-visible.
    button.addEventListener('blur', () => hideOverlay(player));
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.05) return;
        const player = players.find((item) => item.slot === entry.target);
        if (player && (!player.video.paused || player.pending)) pausePlayer(player);
      });
    }, { threshold: [0, 0.05] });
    players.forEach((player) => observer.observe(player.slot));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) players.forEach(pausePlayer);
  });
  window.addEventListener('pagehide', () => players.forEach(pausePlayer));
  // Returning on screen, hovering or revisiting a tab never starts/resumes a clip.
})();
