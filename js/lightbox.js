/**
 * Interactive Full-Screen Image Lightbox & High-Magnification Inspector
 * ---------------------------------------------------------------------
 * Supports zooming in/out, fit-to-screen, 100% reset, fullscreen,
 * previous/next navigation, mouse wheel zoom, drag/pan, click-to-zoom,
 * touch pinch-zoom, and Escape / Arrow keyboard shortcuts.
 */

import { escapeHtml } from './filters.js';

let activeLightboxCleanup = null;

export function closeImageLightbox() {
  if (typeof activeLightboxCleanup === 'function') {
    activeLightboxCleanup();
    activeLightboxCleanup = null;
  }
}

export function collectArticleImages(rootEl) {
  if (!rootEl) return [];
  const seen = new Set();
  const list = [];
  rootEl.querySelectorAll('.ms-visual-card__media img, .ms-clickable-img, .reading-stage-img').forEach((img) => {
    const src = img.getAttribute('src');
    if (!src || seen.has(src)) return;
    seen.add(src);
    const card = img.closest('.ms-visual-card, figure');
    const title =
      img.getAttribute('data-zoom-title') ||
      card?.querySelector('.ms-visual-card__title, h2, h3')?.textContent?.trim() ||
      img.getAttribute('alt') ||
      'Knowledge Resource Visual';
    const caption =
      img.getAttribute('data-zoom-cap') ||
      card?.querySelector('.ms-visual-card__caption, figcaption')?.textContent?.trim() ||
      '';
    list.push({ src, title, caption });
  });
  return list;
}

export function openImageLightbox({ images = [], initialIndex = 0 } = {}) {
  if (!Array.isArray(images) || images.length === 0) return;
  closeImageLightbox();

  let currentIndex = Math.max(0, Math.min(initialIndex, images.length - 1));
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let dragging = false;
  let draggedDistance = 0;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragOriginX = 0;
  let dragOriginY = 0;
  let pinchStartDist = 0;
  let pinchStartScale = 1;
  const pointers = new Map();

  const overlay = document.createElement('div');
  overlay.className = 'ilb-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Full-screen image viewer');
  overlay.innerHTML = `
    <div class="ilb-toolbar">
      <div class="ilb-title" id="ilb-title"></div>
      <div class="ilb-controls">
        <button type="button" class="ilb-btn" id="ilb-prev" aria-label="Previous image">&larr; Prev</button>
        <button type="button" class="ilb-btn" id="ilb-next" aria-label="Next image">Next &rarr;</button>
        <button type="button" class="ilb-btn" id="ilb-zoom-out" aria-label="Zoom out">&minus;</button>
        <span class="ilb-zoom-readout" id="ilb-zoom-readout">100%</span>
        <button type="button" class="ilb-btn" id="ilb-zoom-in" aria-label="Zoom in">+</button>
        <button type="button" class="ilb-btn" id="ilb-fit" aria-label="Fit image to screen">Fit</button>
        <button type="button" class="ilb-btn" id="ilb-reset" aria-label="Reset zoom to 100%">100%</button>
        <button type="button" class="ilb-btn" id="ilb-fs" aria-label="Toggle fullscreen">Fullscreen</button>
        <button type="button" class="ilb-btn" id="ilb-close" aria-label="Close image viewer">Close &times;</button>
      </div>
    </div>
    <div class="ilb-stage" id="ilb-stage">
      <img class="ilb-img" id="ilb-img" alt="" draggable="false">
    </div>
    <div class="ilb-caption">
      <span id="ilb-cap-text"></span>
      <span id="ilb-counter"></span>
    </div>
  `;

  document.body.appendChild(overlay);
  const prevOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const titleEl = overlay.querySelector('#ilb-title');
  const stageEl = overlay.querySelector('#ilb-stage');
  const imgEl = overlay.querySelector('#ilb-img');
  const capEl = overlay.querySelector('#ilb-cap-text');
  const counterEl = overlay.querySelector('#ilb-counter');
  const readoutEl = overlay.querySelector('#ilb-zoom-readout');
  const prevBtn = overlay.querySelector('#ilb-prev');
  const nextBtn = overlay.querySelector('#ilb-next');

  const applyTransform = () => {
    imgEl.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
    readoutEl.textContent = `${Math.round(scale * 100)}%`;
    stageEl.classList.toggle('is-zoomed', scale > 1.02);
  };

  const resetView = () => {
    scale = 1;
    tx = 0;
    ty = 0;
    applyTransform();
  };

  const clampScale = (next) => Math.max(0.5, Math.min(5.0, next));

  const setZoom = (nextScale) => {
    scale = clampScale(nextScale);
    if (scale <= 1.01) {
      tx = 0;
      ty = 0;
    }
    applyTransform();
  };

  const renderSlide = () => {
    const item = images[currentIndex];
    titleEl.textContent = item.title || 'Image Preview';
    imgEl.src = item.src;
    imgEl.alt = item.title || 'Portal visual';
    capEl.textContent = item.caption || 'Scroll or click to zoom; drag to inspect fine Bengali or technical text.';
    const hasMulti = images.length > 1;
    prevBtn.hidden = !hasMulti;
    nextBtn.hidden = !hasMulti;
    counterEl.textContent = hasMulti ? `Image ${currentIndex + 1} of ${images.length}` : 'Use wheel or + / - to zoom';
    resetView();
  };

  const stepSlide = (delta) => {
    if (images.length <= 1) return;
    currentIndex = (currentIndex + delta + images.length) % images.length;
    renderSlide();
  };

  prevBtn.addEventListener('click', () => stepSlide(-1));
  nextBtn.addEventListener('click', () => stepSlide(1));
  overlay.querySelector('#ilb-zoom-in').addEventListener('click', () => setZoom(scale + 0.35));
  overlay.querySelector('#ilb-zoom-out').addEventListener('click', () => setZoom(scale - 0.35));
  overlay.querySelector('#ilb-fit').addEventListener('click', resetView);
  overlay.querySelector('#ilb-reset').addEventListener('click', () => {
    tx = 0;
    ty = 0;
    setZoom(1.5);
  });
  overlay.querySelector('#ilb-fs').addEventListener('click', () => {
    if (!document.fullscreenElement) {
      overlay.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });
  overlay.querySelector('#ilb-close').addEventListener('click', closeImageLightbox);

  stageEl.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoom(scale + delta);
    },
    { passive: false }
  );

  stageEl.addEventListener('pointerdown', (e) => {
    if (e.target !== stageEl && e.target !== imgEl) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stageEl.setPointerCapture?.(e.pointerId);

    if (pointers.size === 2) {
      const [p1, p2] = Array.from(pointers.values());
      pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      pinchStartScale = scale;
      dragging = false;
      return;
    }

    dragging = true;
    draggedDistance = 0;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragOriginX = tx;
    dragOriginY = ty;
    if (scale > 1.02) stageEl.classList.add('is-dragging');
  });

  stageEl.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2 && pinchStartDist > 0) {
      const [p1, p2] = Array.from(pointers.values());
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      setZoom(pinchStartScale * (dist / pinchStartDist));
      return;
    }

    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    draggedDistance = Math.max(draggedDistance, Math.hypot(dx, dy));
    if (scale > 1.02) {
      tx = dragOriginX + dx;
      ty = dragOriginY + dy;
      applyTransform();
    }
  });

  const endPointer = (e) => {
    pointers.delete(e.pointerId);
    stageEl.classList.remove('is-dragging');
    if (pointers.size < 2) pinchStartDist = 0;
    if (dragging && draggedDistance < 6 && (e.target === imgEl || e.target === stageEl)) {
      if (e.target === stageEl && scale <= 1.02) {
        closeImageLightbox();
      } else if (e.target === imgEl) {
        setZoom(scale > 1.25 ? 1 : 2.1);
      }
    }
    dragging = false;
  };

  stageEl.addEventListener('pointerup', endPointer);
  stageEl.addEventListener('pointercancel', endPointer);

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeImageLightbox();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoom(scale + 0.3);
    } else if (e.key === '-') {
      e.preventDefault();
      setZoom(scale - 0.3);
    } else if (e.key === '0') {
      e.preventDefault();
      resetView();
    }
  };

  document.addEventListener('keydown', onKeyDown);
  renderSlide();
  overlay.querySelector('#ilb-close').focus();

  activeLightboxCleanup = () => {
    document.removeEventListener('keydown', onKeyDown);
    if (document.fullscreenElement === overlay) {
      document.exitFullscreen?.().catch(() => {});
    }
    overlay.remove();
    document.body.style.overflow = prevOverflow;
  };
}
