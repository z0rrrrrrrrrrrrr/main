/* Standalone interactions. This file does not use Readymag, a framework,
   cookies, analytics, localStorage, or a network API. */
(() => {
  'use strict';
  document.documentElement.classList.add('enhanced');
  const collage = document.querySelector('.collage');
  const artwork = Array.from(document.querySelectorAll('.artwork'));
  const status = document.getElementById('status-message');
  const lightbox = document.getElementById('artwork-dialog');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const gallery = Array.from(document.querySelectorAll('[data-full]'));
  const positions = new Map();
  let galleryIndex = 0;
  let topLayer = 600;
  let opener = null;

  function announce(message) { if (status) status.textContent = message; }
  function getPosition(element) {
    if (!positions.has(element)) positions.set(element, { x: 0, y: 0 });
    return positions.get(element);
  }
  function setPosition(element, x, y) {
    const value = getPosition(element);
    // offsetLeft/Top are the original CSS layout, not the translated location.
    const maxX = Math.max(0, collage.clientWidth - element.offsetWidth);
    const maxY = Math.max(0, collage.clientHeight - element.offsetHeight);
    value.x = Math.min(maxX - element.offsetLeft, Math.max(-element.offsetLeft, x));
    value.y = Math.min(maxY - element.offsetTop, Math.max(-element.offsetTop, y));
    element.style.transform = `translate(${value.x}px, ${value.y}px)`;
  }
  function resetArtwork(element) {
    positions.delete(element);
    element.style.removeProperty('transform');
    element.style.removeProperty('z-index');
  }
  function resetAll() {
    artwork.forEach(resetArtwork);
    topLayer = 600;
  }

  artwork.forEach((element) => {
    let drag = null;
    let suppressClickUntil = 0;
    element.addEventListener('pointerdown', (event) => {
      // Do not steal touch scrolling. Touch users tap the image to view it.
      if (event.pointerType === 'touch' || event.button !== 0 || !event.isPrimary) return;
      const current = getPosition(element);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: current.x, dy: current.y, moved: false };
      element.setPointerCapture(event.pointerId);
    });
    element.addEventListener('pointermove', (event) => {
      if (!drag || drag.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      if (!drag.moved) {
        drag.moved = true;
        element.style.zIndex = String(++topLayer);
        element.classList.add('is-dragging');
      }
      setPosition(element, drag.dx + dx, drag.dy + dy);
    });
    function finishDrag(event) {
      if (!drag || drag.id !== event.pointerId) return;
      if (drag.moved) suppressClickUntil = performance.now() + 350;
      element.classList.remove('is-dragging');
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
      drag = null;
    }
    element.addEventListener('pointerup', finishDrag);
    element.addEventListener('pointercancel', finishDrag);
    element.addEventListener('lostpointercapture', () => { element.classList.remove('is-dragging'); drag = null; });
    element.addEventListener('click', (event) => {
      if (performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    });
    element.addEventListener('keydown', (event) => {
      if (event.key === 'Home' || event.key === 'Escape') {
        event.preventDefault();
        resetArtwork(element);
        announce('Artwork position reset.');
        return;
      }
      const direction = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] }[event.key];
      if (!direction) return;
      event.preventDefault();
      const current = getPosition(element);
      const step = event.shiftKey ? 40 : 10;
      element.style.zIndex = String(++topLayer);
      setPosition(element, current.x + direction[0] * step, current.y + direction[1] * step);
    });
  });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resetAll, 150);
  });

  function updateGallery() {
    const element = gallery[galleryIndex];
    lightboxImage.src = element.dataset.full;
    lightboxImage.alt = element.querySelector('img')?.alt || element.dataset.caption || 'Portfolio artwork';
    lightboxCaption.textContent = `${element.dataset.caption || 'Artwork'} / ${galleryIndex + 1} of ${gallery.length}`;
  }
  function openDialog(dialog, trigger) {
    opener = trigger;
    if (typeof dialog.showModal !== 'function') return false;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    return true;
  }
  gallery.forEach((element, index) => {
    element.addEventListener('click', () => {
      galleryIndex = index;
      updateGallery();
      if (!openDialog(lightbox, element)) window.location.href = element.dataset.full;
    });
  });
  function stepGallery(amount) {
    galleryIndex = (galleryIndex + amount + gallery.length) % gallery.length;
    updateGallery();
  }
  document.querySelector('.lightbox-prev')?.addEventListener('click', () => stepGallery(-1));
  document.querySelector('.lightbox-next')?.addEventListener('click', () => stepGallery(1));
  lightbox?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      stepGallery(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      const box = dialog.getBoundingClientRect();
      if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    });
  });
  document.querySelector('[data-open-imprint]')?.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (openDialog(document.getElementById('imprint-dialog'), event.currentTarget)) event.preventDefault();
  });

  // One client at the heading's reading line, rather than a broad visibility band.
  // Native scrolling remains intact: no wheel interception or scroll-jacking.
  const experience = document.getElementById('experience');
  const experienceHeading = document.getElementById('experience-heading');
  const clients = Array.from(document.querySelectorAll('.client-list li'));
  if (experience && experienceHeading && clients.length) {
    let scheduledFrame = 0;
    let activeIndex = -1;

    function updateExperience() {
      scheduledFrame = 0;
      const sectionBox = experience.getBoundingClientRect();
      if (sectionBox.bottom < 0 || sectionBox.top > window.innerHeight) return;
      const headingBox = experienceHeading.getBoundingClientRect();
      // Small screens retain the supplied readable, stacked layout.
      const pinned = getComputedStyle(experienceHeading).position === 'sticky';
      const readingLine = pinned
        ? headingBox.top + headingBox.height / 2
        : window.innerHeight / 2;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      clients.forEach((item, index) => {
        const box = item.getBoundingClientRect();
        const distance = Math.abs(box.top + box.height / 2 - readingLine);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      if (nearestIndex === activeIndex) return;
      activeIndex = nearestIndex;
      clients.forEach((item, index) => item.classList.toggle('is-active', index === activeIndex));
    }

    function scheduleExperienceUpdate() {
      if (!scheduledFrame) scheduledFrame = window.requestAnimationFrame(updateExperience);
    }

    document.documentElement.classList.add('experience-enhanced');
    clients[0].classList.add('is-active');
    window.addEventListener('scroll', scheduleExperienceUpdate, { passive: true });
    window.addEventListener('resize', scheduleExperienceUpdate, { passive: true });
    window.addEventListener('pageshow', scheduleExperienceUpdate);
    if ('ResizeObserver' in window) {
      const experienceResize = new ResizeObserver(scheduleExperienceUpdate);
      experienceResize.observe(experience);
      experienceResize.observe(experienceHeading);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleExperienceUpdate);
    scheduleExperienceUpdate();
  }
})();
