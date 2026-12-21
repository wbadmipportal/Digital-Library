/**
 * Media Centre Module — ADMI Project YouTube Video Library & Inline Card Player
 * -----------------------------------------------------------------------------
 * Plays videos INLINE inside the selected gallery card or featured highlight slot
 * using privacy-enhanced YouTube embeds (`https://www.youtube-nocookie.com/embed/VIDEO_ID`),
 * keeping URL & gallery scroll position unchanged and loading only one player at a time.
 */

import { escapeHtml } from './filters.js';
import { getPortalLanguage, t, translateCorpusText, translateRenderedContainer } from './i18n.js';
import { getYouTubeVideo, listMediaCategories, listYouTubeVideos } from './storage.js';

let savedGalleryScrollY = 0;
let mediaGalleryState = {
  query: '',
  category: 'all',
  sort: 'latest',
  featuredOnly: false,
};

function formatVideoDate(isoStr) {
  if (!isoStr) return 'Date unavailable';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return 'Date unavailable';
  return d.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatNumber(n) {
  if (n === null || n === undefined || Number.isNaN(Number(n))) return '';
  return Number(n).toLocaleString('en-IN');
}

function isValidVideoId(vid) {
  return /^[A-Za-z0-9_-]{11}$/.test(String(vid || '').trim());
}

function renderThumbnailSlotHtml(v, isLarge = false) {
  return `
    <img
      src="${escapeHtml(v.thumbnail_url)}"
      alt="${escapeHtml(v.title)}"
      loading="lazy"
      decoding="async"
    >
    <div class="video-card__play" aria-hidden="true">
      <svg width="${isLarge ? 28 : 22}" height="${isLarge ? 28 : 22}" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="8 5 19 12 8 19 8 5"></polygon>
      </svg>
    </div>
    ${v.duration ? `<span class="video-card__duration">${escapeHtml(v.duration)}</span>` : ''}
    ${
      !v.embeddable
        ? `<span class="video-card__status-tag">Embed Restricted</span>`
        : v.featured
        ? `<span class="video-card__featured-tag">${isLarge ? 'Featured Highlight' : 'Featured'}</span>`
        : ''
    }
  `;
}

function renderExpandedDetailsHtml(v) {
  const relatedDocs = Array.isArray(v.relatedDocuments) ? v.relatedDocuments : [];
  const relatedTopics = Array.isArray(v.relatedTopics) ? v.relatedTopics : [];
  const dateLabel = formatVideoDate(v.published_at);

  return `
    <div class="video-card__details-inner">
      <div class="video-card__details-meta">
        <span><strong>Channel:</strong> ${escapeHtml(v.channel_name)}</span>
        <span><strong>Published:</strong> ${escapeHtml(dateLabel)}</span>
        ${v.duration ? `<span><strong>Duration:</strong> ${escapeHtml(v.duration)}</span>` : ''}
        ${
          v.view_count !== null && v.view_count !== undefined
            ? `<span><strong>Views:</strong> ${escapeHtml(formatNumber(v.view_count))}</span>`
            : ''
        }
        <span><strong>Category:</strong> ${escapeHtml(v.categoryName || 'General Project Videos')}</span>
      </div>

      <p class="video-card__details-desc">
        ${escapeHtml(v.description || 'No description provided on YouTube.')}
      </p>

      ${
        v.project_component || v.scheme_or_activity
          ? `
        <div class="video-card__details-meta">
          ${v.project_component ? `<span><strong>Component:</strong> ${escapeHtml(v.project_component)}</span>` : ''}
          ${v.scheme_or_activity ? `<span><strong>Scheme / Activity:</strong> ${escapeHtml(v.scheme_or_activity)}</span>` : ''}
        </div>
      `
          : ''
      }

      ${
        relatedTopics.length > 0
          ? `
        <div class="doc-card__badges" style="margin-top:0.4rem;">
          ${relatedTopics.map((t) => `<span class="badge badge--topic">${escapeHtml(t.name)}</span>`).join('')}
        </div>
      `
          : ''
      }

      ${
        relatedDocs.length > 0
          ? `
        <div style="margin-top:0.45rem;">
          <div class="field-label" style="margin-bottom:0.2rem;">Related Documents</div>
          <div style="display:flex; flex-direction:column; gap:0.2rem;">
            ${relatedDocs
              .map(
                (d) =>
                  `<a href="#document/${encodeURIComponent(d.id)}" style="font-size:0.8rem; color:var(--brand-primary); font-weight:500;">&bull; ${escapeHtml(
                    d.englishTitle || d.title
                  )}</a>`
              )
              .join('')}
          </div>
        </div>
      `
          : ''
      }

      <div class="video-card__details-footer">
        <span class="section-subtitle">${escapeHtml(v.source || 'Official YouTube oEmbed')}</span>
        <a href="${escapeHtml(v.original_url)}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem;">Watch on YouTube &#8599;</a>
      </div>
    </div>
  `;
}

function renderVideoCardHtml(v) {
  const slotKey = `card-${v.youtube_video_id}`;
  const dateLabel = formatVideoDate(v.published_at);
  const viewsText = v.view_count !== null && v.view_count !== undefined ? `${formatNumber(v.view_count)} views` : '';

  return `
    <article class="video-card" data-video-card="${escapeHtml(slotKey)}" data-video-id="${escapeHtml(v.youtube_video_id)}">
      <div
        class="video-card__thumb"
        role="button"
        tabindex="0"
        data-player-slot="${escapeHtml(slotKey)}"
        data-inline-play="${escapeHtml(v.youtube_video_id)}"
        aria-label="Play ${escapeHtml(v.title)} inline"
      >
        ${renderThumbnailSlotHtml(v, false)}
      </div>

      <div class="video-card__body">
        <div class="doc-card__badges" style="margin-bottom:0.4rem;">
          <span class="badge badge--topic">${escapeHtml(v.categoryName || 'General Project Videos')}</span>
          ${v.channel_name !== 'ADMI Project' ? `<span class="badge badge--ctype">${escapeHtml(v.channel_name)}</span>` : ''}
        </div>

        <h3 class="video-card__title">
          <button
            type="button"
            class="video-card__title-btn"
            data-inline-play="${escapeHtml(v.youtube_video_id)}"
            data-target-slot="${escapeHtml(slotKey)}"
          >${escapeHtml(v.title)}</button>
        </h3>

        <div class="video-card__meta">
          <span class="video-card__channel">${escapeHtml(v.channel_name)}</span>
          <span aria-hidden="true">&bull;</span>
          <span>${escapeHtml(dateLabel)}</span>
          ${viewsText ? `<span aria-hidden="true">&bull;</span><span>${escapeHtml(viewsText)}</span>` : ''}
        </div>

        ${
          v.description
            ? `<p class="video-card__desc">${escapeHtml(v.description)}</p>`
            : ''
        }

        <div class="video-card__actions">
          <button
            type="button"
            class="btn btn--primary btn--sm"
            data-inline-play="${escapeHtml(v.youtube_video_id)}"
            data-target-slot="${escapeHtml(slotKey)}"
            data-play-btn="${escapeHtml(slotKey)}"
          >
            ${v.embeddable ? escapeHtml(t('media.playInline', getPortalLanguage())) : 'Check Status'}
          </button>
          <button
            type="button"
            class="btn btn--soft btn--sm"
            data-close-player="${escapeHtml(slotKey)}"
            hidden
          >
            Close Player
          </button>
          <button
            type="button"
            class="btn btn--secondary btn--sm"
            data-toggle-details="${escapeHtml(slotKey)}"
            aria-expanded="false"
          >
            Info
          </button>
        </div>

        <div class="video-card__details" data-card-details="${escapeHtml(slotKey)}" hidden>
          ${renderExpandedDetailsHtml(v)}
        </div>
      </div>
    </article>
  `;
}

export async function renderMediaYouTubeGalleryView(containerEl, state, actions) {
  let categories = [];
  let payload = { channel: {}, results: [] };

  try {
    const [cats, listRes] = await Promise.all([
      listMediaCategories(),
      listYouTubeVideos(mediaGalleryState),
    ]);
    categories = Array.isArray(cats) ? cats : cats?.results || [];
    payload = listRes || { channel: {}, results: [] };
  } catch (err) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Video Library</h3>
        <p>${escapeHtml(err.message || 'Please try again.')}</p>
      </div>
    `;
    return;
  }

  const channel = payload.channel || {};
  const videos = payload.results || [];
  const videoById = new Map(videos.map((v) => [v.youtube_video_id, v]));
  const featuredVideos = videos.filter((v) => v.featured);
  const showFeaturedSpotlight =
    featuredVideos.length > 0 &&
    !mediaGalleryState.query &&
    mediaGalleryState.category === 'all' &&
    !mediaGalleryState.featuredOnly;
  const heroVideo = showFeaturedSpotlight ? featuredVideos[0] : null;
  const heroSlotKey = heroVideo ? `hero-${heroVideo.youtube_video_id}` : '';

  const lang = getPortalLanguage();
  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">${escapeHtml(t('media.ytTitle', lang))}</h1>
        <p class="page-header__subtitle">
          ${escapeHtml(t('media.ytSubtitle', lang))}
        </p>
      </div>
      <div class="page-header__actions">
        <a href="${escapeHtml(channel.channel_url || 'https://www.youtube.com/@admiproject4949')}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          Official YouTube Channel &#8599;
        </a>
        <a href="${escapeHtml(channel.official_portal_videos_url || 'https://wbadmip.wb.gov.in/videos')}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">
          WBADMIP Website Videos &#8599;
        </a>
      </div>
    </div>

    <!-- Official Channel Identity Strip -->
    <section class="channel-banner" aria-label="Official ADMI Project Channel Information">
      <div class="channel-banner__identity">
        <div class="channel-banner__badge" aria-hidden="true">YT</div>
        <div>
          <div class="channel-banner__title-row">
            <strong>${escapeHtml(channel.name || 'ADMI Project')}</strong>
            <span class="badge badge--confirmed">${escapeHtml(channel.handle || '@admiproject4949')}</span>
            <span class="badge badge--topic">${escapeHtml(String(channel.total_videos ?? videos.length))}</span>
          </div>
          <p class="channel-banner__desc">
            ${escapeHtml(
              channel.verified_description || t('media.ytSubtitle', lang)
            )}
          </p>
        </div>
      </div>
    </section>

    <!-- Search & Filter Bar -->
    <div class="filter-bar">
      <div class="filter-grid media-filter-grid">
        <div class="field-group">
          <label class="field-label" for="media-search-input">${escapeHtml(t('media.searchLabel', lang))}</label>
          <input
            type="search"
            id="media-search-input"
            class="input"
            placeholder="${escapeHtml(t('media.searchPlaceholder', lang))}"
            value="${escapeHtml(mediaGalleryState.query)}"
          >
        </div>

        <div class="field-group">
          <label class="field-label" for="media-category-select">${escapeHtml(t('media.category', lang))}</label>
          <select id="media-category-select" class="select">
            <option value="all">${escapeHtml(t('media.allCategories', lang))}</option>
            ${categories
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.id)}" ${mediaGalleryState.category === c.id ? 'selected' : ''}>${escapeHtml(c.name)} (${escapeHtml(String(c.video_count ?? 0))})</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="media-sort-select">${escapeHtml(t('lib.sortLabel', lang))}</label>
          <select id="media-sort-select" class="select">
            <option value="latest" ${mediaGalleryState.sort === 'latest' ? 'selected' : ''}>${escapeHtml(t('media.sortLatest', lang))}</option>
            <option value="oldest" ${mediaGalleryState.sort === 'oldest' ? 'selected' : ''}>${escapeHtml(t('media.sortOldest', lang))}</option>
            <option value="featured" ${mediaGalleryState.sort === 'featured' ? 'selected' : ''}>${escapeHtml(t('media.featuredOnly', lang))}</option>
            ${
              channel.has_view_metrics
                ? `<option value="views" ${mediaGalleryState.sort === 'views' ? 'selected' : ''}>${escapeHtml(t('media.sortPopular', lang))}</option>`
                : ''
            }
            ${
              channel.has_like_metrics
                ? `<option value="likes" ${mediaGalleryState.sort === 'likes' ? 'selected' : ''}>${escapeHtml(t('media.sortPopular', lang))}</option>`
                : ''
            }
          </select>
        </div>

        <div style="display:flex; gap:0.4rem;">
          <button type="button" class="btn btn--secondary" id="media-clear-btn">${escapeHtml(t('lib.clear', lang))}</button>
        </div>
      </div>
    </div>

    ${
      heroVideo
        ? `
      <section class="featured-video-card" data-video-card="${escapeHtml(heroSlotKey)}" data-video-id="${escapeHtml(heroVideo.youtube_video_id)}" aria-label="Featured Video">
        <div
          class="featured-video-card__thumb"
          role="button"
          tabindex="0"
          data-player-slot="${escapeHtml(heroSlotKey)}"
          data-inline-play="${escapeHtml(heroVideo.youtube_video_id)}"
          data-target-slot="${escapeHtml(heroSlotKey)}"
          aria-label="Play featured video ${escapeHtml(heroVideo.title)} inline"
        >
          ${renderThumbnailSlotHtml(heroVideo, true)}
        </div>
        <div class="featured-video-card__body">
          <div class="doc-card__badges">
            <span class="badge badge--topic">${escapeHtml(heroVideo.categoryName)}</span>
            <span class="badge badge--lang">${escapeHtml(heroVideo.channel_name)}</span>
          </div>
          <h2 class="featured-video-card__title">${escapeHtml(heroVideo.title)}</h2>
          <p class="featured-video-card__desc">${escapeHtml(heroVideo.description || 'Official WBADMIP project film. Click Watch Inline to play right here with optional fullscreen.')}</p>
          <div class="video-card__meta" style="margin-bottom:0.65rem;">
            <span>Published: ${escapeHtml(formatVideoDate(heroVideo.published_at))}</span>
            ${heroVideo.view_count !== null && heroVideo.view_count !== undefined ? `<span>&bull; ${escapeHtml(formatNumber(heroVideo.view_count))} views</span>` : ''}
            ${heroVideo.duration ? `<span>&bull; Duration: ${escapeHtml(heroVideo.duration)}</span>` : ''}
          </div>
          <div class="video-card__actions" style="margin-top:0;">
            <button
              type="button"
              class="btn btn--primary btn--sm"
              data-inline-play="${escapeHtml(heroVideo.youtube_video_id)}"
              data-target-slot="${escapeHtml(heroSlotKey)}"
              data-play-btn="${escapeHtml(heroSlotKey)}"
            >Watch Inline</button>
            <button
              type="button"
              class="btn btn--soft btn--sm"
              data-close-player="${escapeHtml(heroSlotKey)}"
              hidden
            >Close Player</button>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-toggle-details="${escapeHtml(heroSlotKey)}"
              aria-expanded="false"
            >Info</button>
          </div>
          <div class="video-card__details" data-card-details="${escapeHtml(heroSlotKey)}" hidden>
            ${renderExpandedDetailsHtml(heroVideo)}
          </div>
        </div>
      </section>
    `
        : ''
    }

    <div class="results-meta">
      <div>Showing <strong>${videos.length}</strong> of <strong>${escapeHtml(String(channel.total_videos ?? videos.length))}</strong> verified videos (select any video to play inline inside its card)</div>
      <div class="section-subtitle">Sorted by verified dates first; undated entries appear after dated items</div>
    </div>

    ${
      videos.length === 0
        ? `
        <div class="empty-state">
          <h3>No matching videos found</h3>
          <p>Try clearing the search query or selecting All Categories.</p>
          <button type="button" class="btn btn--secondary btn--sm" id="media-empty-reset" style="margin-top:0.5rem;">Reset Filters</button>
        </div>
      `
        : `
        <section class="video-grid" id="media-video-grid" aria-label="YouTube Video Gallery">
          ${videos.map(renderVideoCardHtml).join('')}
        </section>
      `
    }
  `;

  let activeSlotKey = null;

  const bindThumbFallback = (scopeEl) => {
    scopeEl.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        const parent = img.parentElement;
        if (parent && !parent.querySelector('.video-thumb-fallback')) {
          const fb = document.createElement('div');
          fb.className = 'video-thumb-fallback';
          fb.textContent = 'Thumbnail unavailable';
          parent.appendChild(fb);
        }
      });
    });
  };
  bindThumbFallback(containerEl.querySelector('#media-video-grid') || containerEl);
  const featThumb = containerEl.querySelector('.featured-video-card__thumb');
  if (featThumb) bindThumbFallback(featThumb);

  const restoreSlot = (slotKey) => {
    if (!slotKey) return;
    const cardEl = containerEl.querySelector(`[data-video-card="${slotKey}"]`);
    const slotEl = containerEl.querySelector(`[data-player-slot="${slotKey}"]`);
    if (!cardEl || !slotEl) return;

    const vid = cardEl.getAttribute('data-video-id');
    const v = videoById.get(vid);
    const isLarge = slotKey.startsWith('hero-');

    cardEl.classList.remove('is-playing');
    slotEl.classList.remove('is-iframe-active');
    if (v) {
      slotEl.innerHTML = renderThumbnailSlotHtml(v, isLarge);
      translateRenderedContainer(slotEl, getPortalLanguage());
      bindThumbFallback(slotEl);
    }

    const playBtn = containerEl.querySelector(`[data-play-btn="${slotKey}"]`);
    const closeBtn = containerEl.querySelector(`[data-close-player="${slotKey}"]`);
    if (playBtn) playBtn.hidden = false;
    if (closeBtn) closeBtn.hidden = true;
    if (activeSlotKey === slotKey) activeSlotKey = null;
  };

  const setDetailsExpanded = (slotKey, expand) => {
    const detailsEl = containerEl.querySelector(`[data-card-details="${slotKey}"]`);
    const toggleBtn = containerEl.querySelector(`[data-toggle-details="${slotKey}"]`);
    if (!detailsEl || !toggleBtn) return;
    detailsEl.hidden = !expand;
    toggleBtn.setAttribute('aria-expanded', String(expand));
    const toggleLabel = expand ? translateCorpusText('Hide Info', getPortalLanguage()) : translateCorpusText('Info', getPortalLanguage());
    toggleBtn.textContent = toggleLabel;
  };

  const playInlineInSlot = (videoId, slotKey) => {
    if (!isValidVideoId(videoId)) return;
    const v = videoById.get(videoId);
    if (!v) return;

    if (activeSlotKey && activeSlotKey !== slotKey) {
      restoreSlot(activeSlotKey);
    }

    const cardEl = containerEl.querySelector(`[data-video-card="${slotKey}"]`);
    const slotEl = containerEl.querySelector(`[data-player-slot="${slotKey}"]`);
    if (!cardEl || !slotEl) return;

    // Expand info panel so viewer can read description/date/category right on the same card
    setDetailsExpanded(slotKey, true);

    if (!v.embeddable) {
      slotEl.classList.add('is-iframe-active');
      slotEl.innerHTML = `
        <div class="video-inline-restricted">
          <strong>Embedded Playback Unavailable</strong>
          <span>${escapeHtml(v.availability_note || 'Embedding is disabled by the uploader on YouTube.')}</span>
        </div>
      `;
      activeSlotKey = slotKey;
      cardEl.classList.add('is-playing');
      return;
    }

    const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube_video_id)}?autoplay=1&rel=0&modestbranding=1`;
    slotEl.classList.add('is-iframe-active');
    slotEl.innerHTML = `
      <iframe
        class="video-card__iframe"
        src="${escapeHtml(embedSrc)}"
        title="${escapeHtml(v.title)}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    `;
    cardEl.classList.add('is-playing');
    activeSlotKey = slotKey;

    const playBtn = containerEl.querySelector(`[data-play-btn="${slotKey}"]`);
    const closeBtn = containerEl.querySelector(`[data-close-player="${slotKey}"]`);
    if (playBtn) playBtn.hidden = true;
    if (closeBtn) closeBtn.hidden = false;
  };

  // Delegate clicks inside gallery cleanly without navigating away
  containerEl.addEventListener('click', (e) => {
    const closeEl = e.target.closest('[data-close-player]');
    if (closeEl) {
      e.preventDefault();
      e.stopPropagation();
      restoreSlot(closeEl.getAttribute('data-close-player'));
      return;
    }

    const toggleEl = e.target.closest('[data-toggle-details]');
    if (toggleEl) {
      e.preventDefault();
      e.stopPropagation();
      const slotKey = toggleEl.getAttribute('data-toggle-details');
      const detailsEl = containerEl.querySelector(`[data-card-details="${slotKey}"]`);
      if (detailsEl) setDetailsExpanded(slotKey, detailsEl.hidden);
      return;
    }

    const playEl = e.target.closest('[data-inline-play]');
    if (playEl) {
      // Do not intercept if user clicked directly on an active iframe
      if (playEl.classList.contains('is-iframe-active')) return;
      e.preventDefault();
      const vid = playEl.getAttribute('data-inline-play');
      const slotKey = playEl.getAttribute('data-target-slot') || playEl.getAttribute('data-player-slot');
      if (vid && slotKey) playInlineInSlot(vid, slotKey);
    }
  });

  // Keyboard activation (Enter/Space) on thumbnail containers
  containerEl.querySelectorAll('[data-player-slot]').forEach((slotEl) => {
    slotEl.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !slotEl.classList.contains('is-iframe-active')) {
        e.preventDefault();
        playInlineInSlot(
          slotEl.getAttribute('data-inline-play'),
          slotEl.getAttribute('data-player-slot')
        );
      }
    });
  });

  let searchTimer = null;
  containerEl.querySelector('#media-search-input').addEventListener('input', (e) => {
    mediaGalleryState.query = e.target.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => renderMediaYouTubeGalleryView(containerEl, state, actions), 240);
  });

  containerEl.querySelector('#media-category-select').addEventListener('change', (e) => {
    mediaGalleryState.category = e.target.value;
    renderMediaYouTubeGalleryView(containerEl, state, actions);
  });

  containerEl.querySelector('#media-sort-select').addEventListener('change', (e) => {
    mediaGalleryState.sort = e.target.value;
    renderMediaYouTubeGalleryView(containerEl, state, actions);
  });

  const clearFn = () => {
    mediaGalleryState = { query: '', category: 'all', sort: 'latest', featuredOnly: false };
    renderMediaYouTubeGalleryView(containerEl, state, actions);
  };
  containerEl.querySelector('#media-clear-btn').addEventListener('click', clearFn);
  const emptyReset = containerEl.querySelector('#media-empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', clearFn);

  if (savedGalleryScrollY > 0) {
    requestAnimationFrame(() => {
      window.scrollTo({ top: savedGalleryScrollY, behavior: 'auto' });
      savedGalleryScrollY = 0;
    });
  }
}

export async function renderMediaYouTubePlayerView(containerEl, videoId, state, actions) {
  if (!isValidVideoId(videoId)) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Invalid YouTube Video ID</h3>
        <p>The requested video identifier is malformed or untrusted.</p>
        <button type="button" class="btn btn--primary btn--sm" id="vid-back-invalid" style="margin-top:0.5rem;">Back to Video Library</button>
      </div>
    `;
    containerEl.querySelector('#vid-back-invalid').addEventListener('click', () => actions.navigateToMediaGallery());
    return;
  }

  let video;
  try {
    video = await getYouTubeVideo(videoId);
  } catch (err) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Video Not Found</h3>
        <p>${escapeHtml(err.message || 'This video is unavailable or has not been published.')}</p>
        <button type="button" class="btn btn--primary btn--sm" id="vid-back-missing" style="margin-top:0.5rem;">Back to Video Library</button>
      </div>
    `;
    containerEl.querySelector('#vid-back-missing').addEventListener('click', () => actions.navigateToMediaGallery());
    return;
  }

  const embedSrc = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtube_video_id)}?rel=0&modestbranding=1`;
  const relatedDocs = Array.isArray(video.relatedDocuments) ? video.relatedDocuments : [];
  const relatedTopics = Array.isArray(video.relatedTopics) ? video.relatedTopics : [];

  containerEl.innerHTML = `
    <div class="reading-shell">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-bottom:0.75rem;">
        <nav class="breadcrumb" aria-label="Breadcrumb" style="margin:0;">
          <a href="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="/media/youtube" id="vid-bc-gallery">Media Centre &bull; YouTube Videos</a>
          <span aria-hidden="true">/</span>
          <span>${escapeHtml(video.title)}</span>
        </nav>
        <button type="button" class="btn btn--secondary btn--sm" id="vid-back-gallery-btn">&larr; Back to Video Library</button>
      </div>

      <section class="reading-section" aria-label="Embedded Video Player">
        ${
          video.embeddable
            ? `
          <div class="video-player-frame-wrap">
            <iframe
              class="video-player-frame"
              src="${escapeHtml(embedSrc)}"
              title="${escapeHtml(video.title)}"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowfullscreen
              referrerpolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        `
            : `
          <div class="empty-state" style="border:none; border-radius:0;">
            <h3>Embedded Playback Unavailable</h3>
            <p>${escapeHtml(video.availability_note || 'Embedding is disabled by the uploader or this video is currently restricted on YouTube.')}</p>
            <a href="${escapeHtml(video.original_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm" style="margin-top:0.5rem;">View Status on Official YouTube Link &#8599;</a>
          </div>
        `
        }
      </section>

      <section class="reading-section">
        <div class="reading-hero">
          <div class="doc-card__badges">
            <span class="badge badge--topic">${escapeHtml(video.categoryName || 'General Project Videos')}</span>
            <span class="badge badge--lang">Channel: ${escapeHtml(video.channel_name)}</span>
            ${video.featured ? `<span class="badge badge--confirmed">Featured Video</span>` : ''}
          </div>
          <h1 class="reading-hero__title">${escapeHtml(video.title)}</h1>
          <div class="reading-hero__context" style="margin-bottom:0.65rem;">
            <span><strong>Published:</strong> ${escapeHtml(formatVideoDate(video.published_at))}</span>
            ${video.duration ? `<span><strong>Duration:</strong> ${escapeHtml(video.duration)}</span>` : ''}
            ${video.view_count !== null && video.view_count !== undefined ? `<span><strong>Views:</strong> ${escapeHtml(formatNumber(video.view_count))}</span>` : ''}
            <span><strong>Video ID:</strong> <code>${escapeHtml(video.youtube_video_id)}</code></span>
          </div>
          <p class="reading-hero__intro">${escapeHtml(video.description || 'No description provided on YouTube.')}</p>
        </div>
      </section>

      <section class="reading-section">
        <div class="reading-section__header">
          <h2 class="reading-section__label">Related Documents &amp; Resources</h2>
        </div>
        <div class="reading-section__body">
          ${
            relatedTopics.length > 0
              ? `
            <div style="margin-bottom:0.75rem;">
              <div class="field-label" style="margin-bottom:0.35rem;">Related Knowledge Topics</div>
              <div class="doc-card__badges">
                ${relatedTopics.map((t) => `<span class="badge badge--topic">${escapeHtml(t.name)}</span>`).join('')}
              </div>
            </div>
          `
              : ''
          }
          ${
            relatedDocs.length > 0
              ? `
            <div class="related-grid">
              ${relatedDocs
                .map(
                  (d) => `
                <a href="#document/${encodeURIComponent(d.id)}" class="related-card">
                  <div class="doc-card__badges">
                    <span class="badge badge--ftype">${escapeHtml(d.file_type)}</span>
                    <span class="badge badge--lang">${escapeHtml(d.language)}</span>
                  </div>
                  <div class="related-card__title">${escapeHtml(d.englishTitle || d.title)}</div>
                </a>
              `
                )
                .join('')}
            </div>
          `
              : `<p class="section-subtitle" style="margin:0;">No Knowledge Library documents have been linked to this video by an administrator yet.</p>`
          }
        </div>
      </section>
    </div>
  `;

  const goBack = (e) => {
    e.preventDefault();
    actions.navigateToMediaGallery();
  };
  containerEl.querySelector('#vid-back-gallery-btn').addEventListener('click', goBack);
  containerEl.querySelector('#vid-bc-gallery').addEventListener('click', goBack);
}
