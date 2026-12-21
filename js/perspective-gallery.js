/**
 * WBADMIP Editorial Knowledge Gallery (Topic-Wise Sequential Showcase)
 * --------------------------------------------------------------------
 * Clean, flat, high-clarity editorial showcase integrated into the Dashboard.
 * Preserves full aspect ratio with zero 3D tilt/distortion or cropping:
 *  - Left stage: crisp light mat displaying full photograph / infographic / PDF p.1 / PPTX slide 1
 *  - Right editorial panel: Topic indicator, format & content badges, title, summary,
 *    interactive topic item strip, playback controls, and Open Resource CTA
 *  - Strict canonical topic sequence (Topic 01 -> Topic 06), looping cleanly
 */

import { escapeHtml, getContentTypeBadgeKind, getFileTypeBadgeKind, normalizeStandardFileType } from './filters.js';
import {
  getDocumentReadingMeta,
  getLocalizedContentType,
  getLocalizedFileType,
  getLocalizedTopicName,
  getPortalLanguage,
  t,
  translateCorpusText,
} from './i18n.js';
import { generateDocumentThumbnailDataUrl } from './viewer.js';

const CANONICAL_TOPIC_ORDER = [
  'project-scheme-info',
  'wua-community-dev',
  'agriculture-horticulture',
  'fisheries-pond-mgmt',
  'institutional-development',
  'field-activities-villages',
];

let activeGalleryCleanup = null;

export function destroyPerspectiveGallery() {
  if (typeof activeGalleryCleanup === 'function') {
    try {
      activeGalleryCleanup();
    } catch (_) {
      // Ignore cleanup errors
    }
    activeGalleryCleanup = null;
  }
}

function buildTopicWiseGroups(documents, categories, canReadContent, lang) {
  const approvedDocs = (documents || []).filter((d) => d.status === 'approved' || d.status === 'confirmed');
  const categoryMap = Object.fromEntries((categories || []).map((c) => [c.id, c]));

  const buckets = new Map();
  approvedDocs.forEach((doc) => {
    const cid = doc.categoryId || 'project-scheme-info';
    if (!buckets.has(cid)) buckets.set(cid, []);
    buckets.get(cid).push(doc);
  });

  buckets.forEach((list) => {
    list.sort((a, b) => {
      const aHasImg = Boolean((a.thumbnailUrl || a.overview?.thumbnailUrl || '').trim()) ? 1 : 0;
      const bHasImg = Boolean((b.thumbnailUrl || b.overview?.thumbnailUrl || '').trim()) ? 1 : 0;
      if (bHasImg !== aHasImg) return bHasImg - aHasImg;
      const feat = (b.isFeatured || b.overview?.isFeatured ? 1 : 0) - (a.isFeatured || a.overview?.isFeatured ? 1 : 0);
      if (feat !== 0) return feat;
      return Date.parse(b.uploadDate || 0) - Date.parse(a.uploadDate || 0);
    });
  });

  const orderedIds = [
    ...CANONICAL_TOPIC_ORDER.filter((id) => buckets.has(id)),
    ...(categories || []).map((c) => c.id).filter((id) => !CANONICAL_TOPIC_ORDER.includes(id) && buckets.has(id)),
  ];

  return orderedIds
    .map((topicId) => {
      const cat = categoryMap[topicId];
      const topicNumber = CANONICAL_TOPIC_ORDER.includes(topicId)
        ? CANONICAL_TOPIC_ORDER.indexOf(topicId) + 1
        : CANONICAL_TOPIC_ORDER.length + 1;
      const topicName = cat ? getLocalizedTopicName(cat, lang) : topicId;

      const items = (buckets.get(topicId) || []).map((doc) => {
        const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
        const readingMeta = getDocumentReadingMeta(doc, lang);
        const staticThumb = (doc.thumbnailUrl || doc.overview?.thumbnailUrl || '').trim();
        const isDirectImage = canReadContent && (stdType === 'Image' || stdType === 'Image (SVG)');
        const directImgUrl = staticThumb || (isDirectImage ? doc.contentUrl || '' : '');
        const canonicalRoute = (doc.canonicalRoute || doc.overview?.canonicalRoute || '').trim();

        return {
          id: doc.id,
          doc,
          title:
            readingMeta.title ||
            translateCorpusText(doc.englishTitle || doc.title || 'WBADMIP Resource', lang),
          description:
            readingMeta.description ||
            translateCorpusText(doc.description || '', lang),
          topicId,
          topicName,
          stdType,
          fileTypeLabel: getLocalizedFileType(stdType, lang),
          fileTypeBadgeKind: getFileTypeBadgeKind(stdType),
          contentTypeLabel: getLocalizedContentType(doc.contentType || stdType, lang),
          contentTypeBadgeKind: getContentTypeBadgeKind(doc.contentType || stdType),
          directImgUrl,
          needsGeneratedThumb: !directImgUrl && canReadContent && (stdType === 'PDF' || stdType === 'Presentation'),
          pageCount: doc.pageCount || null,
          canonicalRoute,
        };
      });

      return { topicId, topicNumber, topicName, items };
    })
    .filter((group) => group.items.length > 0);
}

export function mountPerspectiveGallery(sectionEl, { documents, categories, canReadContent, actions }) {
  destroyPerspectiveGallery();
  if (!sectionEl) return;

  const lang = getPortalLanguage();
  const groups = buildTopicWiseGroups(documents, categories, canReadContent, lang);

  if (groups.length === 0) {
    sectionEl.hidden = true;
    return;
  }
  sectionEl.hidden = false;

  const topicPillEl = sectionEl.querySelector('#pg-topic-pill');
  const livePillEl = sectionEl.querySelector('#pg-live-pill');
  const liveTextEl = sectionEl.querySelector('#pg-live-text');
  const detailsCopyEl = sectionEl.querySelector('#pg-details-copy');
  const timerFillEl = sectionEl.querySelector('#pg-timer-fill');
  const topicTabsEl = sectionEl.querySelector('#pg-topic-tabs');
  const mainImgEl = sectionEl.querySelector('#pg-main-img');
  const mainFallbackEl = sectionEl.querySelector('#pg-main-fallback');
  const mainFallbackBadgeEl = sectionEl.querySelector('#pg-main-fallback-badge');
  const mainFallbackTitleEl = sectionEl.querySelector('#pg-main-fallback-title');
  const mainVisualBtn = sectionEl.querySelector('#pg-visual-btn');
  const badgeTopicEl = sectionEl.querySelector('#pg-badge-topic');
  const badgeCtypeEl = sectionEl.querySelector('#pg-badge-ctype');
  const badgeFtypeEl = sectionEl.querySelector('#pg-badge-ftype');
  const activeTitleEl = sectionEl.querySelector('#pg-active-title');
  const activeDescEl = sectionEl.querySelector('#pg-active-desc');
  const thumbsStripEl = sectionEl.querySelector('#pg-thumbs-strip');
  const progressBarEl = sectionEl.querySelector('#pg-progress-fill');
  const prevBtn = sectionEl.querySelector('#pg-prev-btn');
  const pauseBtn = sectionEl.querySelector('#pg-pause-btn');
  const nextBtn = sectionEl.querySelector('#pg-next-btn');
  const counterEl = sectionEl.querySelector('#pg-counter');
  const openBtn = sectionEl.querySelector('#pg-open-btn');

  if (!mainVisualBtn || !thumbsStripEl) return;

  const AUTO_INTERVAL_MS = 3000;
  let disposed = false;
  let topicIndex = 0;
  let activeIndex = 0;
  let manualPaused = false;
  let inViewport = true;
  let autoTimer = 0;
  let activeRenderToken = 0;

  const thumbCache = new Map();

  const triggerEntrance = (el) => {
    if (!el) return;
    el.classList.remove('is-entering');
    void el.offsetWidth;
    el.classList.add('is-entering');
  };

  const restartCountdownBar = () => {
    if (!timerFillEl) return;
    timerFillEl.classList.remove('is-running', 'is-paused');
    void timerFillEl.offsetWidth;
    if (manualPaused || !inViewport || document.hidden) {
      timerFillEl.classList.add('is-paused');
    } else {
      timerFillEl.classList.add('is-running');
    }
  };

  const openResource = (item) => {
    if (!item) return;
    if (item.canonicalRoute && typeof actions.navigateToCanonicalResource === 'function') {
      actions.navigateToCanonicalResource(item.canonicalRoute);
    } else {
      window.history.pushState({}, '', `/#document/${encodeURIComponent(item.id)}`);
      actions.renderCurrentRoute();
    }
  };

  const resolveThumbForItem = async (item, width = 760) => {
    if (!item) return '';
    if (item.directImgUrl) return item.directImgUrl;
    if (thumbCache.has(item.id)) return thumbCache.get(item.id);
    if (!item.needsGeneratedThumb) return '';
    const dataUrl = await generateDocumentThumbnailDataUrl(item.doc, width);
    if (dataUrl && !disposed) {
      thumbCache.set(item.id, dataUrl);
    }
    return dataUrl || '';
  };

  const renderTopicTabs = () => {
    if (!topicTabsEl) return;
    topicTabsEl.innerHTML = groups
      .map(
        (g, gi) => `
      <button
        type="button"
        class="pg-topic-tab ${gi === topicIndex ? 'is-active' : ''}"
        data-pg-topic-idx="${gi}"
        aria-pressed="${gi === topicIndex ? 'true' : 'false'}"
      >
        <span class="pg-topic-tab__num">${String(g.topicNumber).padStart(2, '0')}</span>
        <span>${escapeHtml(g.topicName)}</span>
        <span class="pg-topic-tab__count">${g.items.length}</span>
      </button>
    `
      )
      .join('');

    topicTabsEl.querySelectorAll('[data-pg-topic-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-pg-topic-idx') || 0);
        switchTopic(idx, 0);
        syncTimer();
      });
    });
  };

  const renderThumbStrip = () => {
    const items = groups[topicIndex]?.items || [];
    thumbsStripEl.innerHTML = items
      .map(
        (item, idx) => `
      <button
        type="button"
        class="eg-thumb-btn ${idx === activeIndex ? 'is-active' : ''}"
        data-eg-thumb-idx="${idx}"
        aria-label="${escapeHtml(item.title)}"
        aria-current="${idx === activeIndex ? 'true' : 'false'}"
      >
        <div class="eg-thumb-btn__media">
          ${
            item.directImgUrl
              ? `<img src="${escapeHtml(item.directImgUrl)}" alt="" loading="lazy">`
              : `<img data-eg-gen-thumb="${escapeHtml(item.id)}" alt="" hidden><span class="eg-thumb-btn__code">${escapeHtml(item.stdType === 'Presentation' ? 'PPT' : item.stdType === 'PDF' ? 'PDF' : 'DOC')}</span>`
          }
        </div>
        <span class="eg-thumb-btn__label">${escapeHtml(item.title)}</span>
      </button>
    `
      )
      .join('');

    thumbsStripEl.querySelectorAll('[data-eg-thumb-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-eg-thumb-idx') || 0);
        setActiveItem(idx);
        syncTimer();
      });
    });

    // Lazily populate generated PDF/PPTX thumbnails in the strip
    items.forEach((item) => {
      if (item.directImgUrl || !item.needsGeneratedThumb) return;
      const imgEl = thumbsStripEl.querySelector(`[data-eg-gen-thumb="${item.id}"]`);
      if (!imgEl) return;
      resolveThumbForItem(item, 320).then((url) => {
        if (disposed || !url || !document.body.contains(imgEl)) return;
        imgEl.src = url;
        imgEl.hidden = false;
        const codeSpan = imgEl.parentElement?.querySelector('.eg-thumb-btn__code');
        if (codeSpan) codeSpan.hidden = true;
      });
    });
  };

  const renderActiveSlide = async () => {
    const group = groups[topicIndex];
    const items = group?.items || [];
    const item = items[activeIndex];
    if (!group || !item) return;

    const token = ++activeRenderToken;

    if (topicPillEl) {
      topicPillEl.textContent = `${t('dash.topicNum', lang)} ${String(group.topicNumber).padStart(2, '0')} — ${group.topicName}`;
    }
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    }
    if (progressBarEl && items.length > 0) {
      progressBarEl.style.width = `${Math.round(((activeIndex + 1) / items.length) * 100)}%`;
    }
    if (badgeTopicEl) badgeTopicEl.textContent = item.topicName;
    if (badgeCtypeEl) {
      badgeCtypeEl.textContent = item.contentTypeLabel;
      badgeCtypeEl.setAttribute('data-badge-kind', item.contentTypeBadgeKind);
    }
    if (badgeFtypeEl) {
      badgeFtypeEl.textContent = item.fileTypeLabel;
      badgeFtypeEl.setAttribute('data-badge-kind', item.fileTypeBadgeKind);
    }
    if (activeTitleEl) activeTitleEl.textContent = item.title;
    if (activeDescEl) activeDescEl.textContent = item.description || `${item.contentTypeLabel} • ${item.fileTypeLabel}`;
    triggerEntrance(detailsCopyEl);
    restartCountdownBar();

    thumbsStripEl.querySelectorAll('.eg-thumb-btn').forEach((btn, idx) => {
      const isCur = idx === activeIndex;
      btn.classList.toggle('is-active', isCur);
      btn.setAttribute('aria-current', isCur ? 'true' : 'false');
      if (isCur && thumbsStripEl.scrollWidth > thumbsStripEl.clientWidth) {
        const targetScroll = btn.offsetLeft - thumbsStripEl.clientWidth / 2 + btn.clientWidth / 2;
        thumbsStripEl.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });
      }
    });

    if (mainFallbackBadgeEl) {
      mainFallbackBadgeEl.textContent = item.fileTypeLabel;
      mainFallbackBadgeEl.setAttribute('data-badge-kind', item.fileTypeBadgeKind);
    }
    if (mainFallbackTitleEl) mainFallbackTitleEl.textContent = item.title;

    if (mainImgEl && mainFallbackEl) {
      mainImgEl.hidden = true;
      mainImgEl.removeAttribute('src');
      mainFallbackEl.hidden = false;

      const url = await resolveThumbForItem(item, 760);
      if (disposed || token !== activeRenderToken) return;
      if (url) {
        mainImgEl.src = url;
        mainImgEl.alt = item.title;
        mainImgEl.hidden = false;
        mainFallbackEl.hidden = true;
        triggerEntrance(mainImgEl);
      }
    }

    // Preload next slide and next-topic opening slide so 3s loop switches instantly
    const nextIdx = (activeIndex + 1) % items.length;
    if (nextIdx !== activeIndex && items[nextIdx]) {
      resolveThumbForItem(items[nextIdx], 760).catch(() => {});
    } else if (groups.length > 1) {
      const nextGroupFirst = groups[(topicIndex + 1) % groups.length]?.items?.[0];
      if (nextGroupFirst) resolveThumbForItem(nextGroupFirst, 760).catch(() => {});
    }
  };

  function setActiveItem(nextIdx) {
    const items = groups[topicIndex]?.items || [];
    if (items.length === 0) return;
    activeIndex = Math.max(0, Math.min(items.length - 1, nextIdx));
    renderActiveSlide();
  }

  function switchTopic(nextTopicIdx, startItemIdx = 0) {
    topicIndex = ((nextTopicIdx % groups.length) + groups.length) % groups.length;
    const nextItems = groups[topicIndex]?.items || [];
    activeIndex = Math.max(0, Math.min(nextItems.length - 1, startItemIdx));
    renderTopicTabs();
    renderThumbStrip();
    renderActiveSlide();
  }

  const goNext = () => {
    const items = groups[topicIndex]?.items || [];
    if (activeIndex + 1 < items.length) {
      setActiveItem(activeIndex + 1);
    } else {
      switchTopic((topicIndex + 1) % groups.length, 0);
    }
  };

  const goPrev = () => {
    if (activeIndex > 0) {
      setActiveItem(activeIndex - 1);
    } else {
      const prevTopicIdx = (topicIndex - 1 + groups.length) % groups.length;
      const prevItems = groups[prevTopicIdx]?.items || [];
      switchTopic(prevTopicIdx, Math.max(0, prevItems.length - 1));
    }
  };

  const syncTimer = () => {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = 0;
    }
    const isRunning = !disposed && !manualPaused && inViewport && !document.hidden;
    if (livePillEl) livePillEl.classList.toggle('is-paused', !isRunning);
    if (liveTextEl) liveTextEl.textContent = manualPaused ? t('dash.hgg.pause', lang) : '3s Loop';
    restartCountdownBar();
    if (!isRunning) return;
    autoTimer = window.setInterval(goNext, AUTO_INTERVAL_MS);
  };

  if (mainImgEl && mainFallbackEl) {
    mainImgEl.addEventListener('error', () => {
      mainImgEl.hidden = true;
      mainFallbackEl.hidden = false;
    });
  }

  mainVisualBtn.addEventListener('click', () => {
    openResource(groups[topicIndex]?.items?.[activeIndex]);
  });

  if (openBtn) {
    openBtn.addEventListener('click', () => {
      openResource(groups[topicIndex]?.items?.[activeIndex]);
    });
  }
  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goPrev();
      syncTimer();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goNext();
      syncTimer();
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      manualPaused = !manualPaused;
      pauseBtn.textContent = manualPaused ? t('dash.hgg.resume', lang) : t('dash.hgg.pause', lang);
      pauseBtn.setAttribute('aria-pressed', String(manualPaused));
      syncTimer();
    });
  }

  const onVisibilityChange = () => syncTimer();
  document.addEventListener('visibilitychange', onVisibilityChange);

  let swipeStartX = 0;
  let swipeTracking = false;
  const onDown = (e) => {
    swipeTracking = true;
    swipeStartX = e.clientX;
  };
  const onUp = (e) => {
    if (!swipeTracking) return;
    swipeTracking = false;
    const dx = e.clientX - swipeStartX;
    if (Math.abs(dx) >= 44) {
      if (dx < 0) goNext();
      else goPrev();
      syncTimer();
    }
  };
  mainVisualBtn.addEventListener('pointerdown', onDown);
  mainVisualBtn.addEventListener('pointerup', onUp);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
      syncTimer();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
      syncTimer();
    }
  };
  sectionEl.addEventListener('keydown', onKeyDown);

  const io = new IntersectionObserver(([entry]) => {
    inViewport = Boolean(entry?.isIntersecting);
    syncTimer();
  });
  io.observe(sectionEl);

  switchTopic(0, 0);
  syncTimer();

  activeGalleryCleanup = () => {
    disposed = true;
    if (autoTimer) window.clearInterval(autoTimer);
    io.disconnect();
    document.removeEventListener('visibilitychange', onVisibilityChange);
    sectionEl.removeEventListener('keydown', onKeyDown);
    mainVisualBtn.removeEventListener('pointerdown', onDown);
    mainVisualBtn.removeEventListener('pointerup', onUp);
    thumbCache.clear();
  };
}
