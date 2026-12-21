/**
 * Dashboard Module
 * ----------------
 * Displays compact statistics, 6 simplified topics, pending review notice,
 * and visual library cards using standard File Type labels and "Language: ..." formatting.
 */

import {
  escapeHtml,
  formatLanguageLabel,
  getContentTypeBadgeKind,
  getFileTypeBadgeKind,
  normalizeStandardFileType,
  sortDocuments,
} from './filters.js';
import {
  getDocumentReadingMeta,
  getLocalizedContentType,
  getLocalizedFileType,
  getLocalizedTopicDesc,
  getLocalizedTopicName,
  getPortalLanguage,
  t,
} from './i18n.js';
import { mountPerspectiveGallery } from './perspective-gallery.js';
import { downloadDocument, observeCardThumbnails, resolveDocumentSourceUrl } from './viewer.js';
import { hasFullContentAccess, isSuperAdminVerified } from './auth.js';

const KPI_ICONS = {
  all: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  manuals: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  iec: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>`,
  reports: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  media: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>`,
  topics: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
};

export function isApprovedStatus(status) {
  return status === 'approved' || status === 'confirmed';
}

export function isPendingStatus(status) {
  return status === 'pending' || status === 'pending_review';
}

export function computeDashboardStats(documents, categories) {
  const confirmed = documents.filter((d) => isApprovedStatus(d.status));
  const pending = documents.filter((d) => isPendingStatus(d.status));

  const manualsAndGuides = confirmed.filter((d) =>
    ['Training Manual', 'Technical Guide'].includes(d.contentType)
  ).length;
  const iecMaterials = confirmed.filter((d) => d.contentType === 'IEC Material').length;
  const reportsAndStories = confirmed.filter((d) =>
    ['Report / Format', 'Success Story'].includes(d.contentType)
  ).length;
  const mediaAndPresentations = confirmed.filter((d) =>
    ['Presentation', 'Video / Media Reference', 'Photograph'].includes(d.contentType)
  ).length;

  return {
    totalConfirmed: confirmed.length,
    manualsAndGuides,
    iecMaterials,
    reportsAndStories,
    mediaAndPresentations,
    totalTopics: categories.length,
    pendingReviewCount: pending.length,
  };
}

const TOPIC_ICONS = {
  'project-scheme-info': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  'wua-community-dev': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'agriculture-horticulture': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
  'fisheries-pond-mgmt': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"/><path d="M18 12v.5"/><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86"/><path d="M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"/></svg>`,
  'institutional-development': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4 8 4v14"/><path d="M9 11h1"/><path d="M9 15h1"/><path d="M14 11h1"/><path d="M14 15h1"/></svg>`,
  'field-activities-villages': `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
};

export function renderResourceCardHtml(doc, categoryMap, options = {}) {
  const lang = getPortalLanguage();
  const canRead = Boolean(options.canReadContent);
  const cat = categoryMap[doc.categoryId];
  const topicName = cat ? getLocalizedTopicName(cat, lang) : '';
  const tags = Array.isArray(doc.tags) ? doc.tags.slice(0, 3) : [];
  const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
  const stdTypeLabel = getLocalizedFileType(stdType, lang);
  const ctypeLabel = getLocalizedContentType(doc.contentType || stdType, lang);
  const langLabel = formatLanguageLabel(doc.language);
  const readingMeta = getDocumentReadingMeta(doc, lang);
  const isImage = stdType === 'Image' || stdType === 'Image (SVG)';
  const isPdf = stdType === 'PDF';
  const isPptx = stdType === 'Presentation';
  const staticImgSrc =
    canRead && isImage
      ? doc.contentUrl || (doc.storageMode === 'static' ? encodeURI(doc.filePath || '') : '')
      : '';
  const thumbnailUrl = (doc.thumbnailUrl || doc.overview?.thumbnailUrl || '').trim();
  const canonicalRoute = (doc.canonicalRoute || doc.overview?.canonicalRoute || '').trim();
  const targetHref = canonicalRoute || `#document/${encodeURIComponent(doc.id)}`;
  const routeAttr = canonicalRoute ? ` data-canonical-route="${escapeHtml(canonicalRoute)}"` : '';
  const displayTitle = readingMeta.title || doc.englishTitle || doc.title;
  const displayDesc = readingMeta.description || doc.description || '';

  const fallbackPlaceholder = (isHidden = false) => `
    <div class="doc-card__preview-placeholder"${isHidden ? ' hidden' : ''}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1b5e3a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <strong>${escapeHtml(stdTypeLabel)}</strong>
      <span>${doc.pageCount ? `${escapeHtml(doc.pageCount)} ${escapeHtml(doc.pageLabel || 'pages')}` : escapeHtml(ctypeLabel)}</span>
    </div>
  `;

  return `
    <article class="doc-card" data-doc-card="${escapeHtml(doc.id)}" data-topic-accent="${escapeHtml(doc.categoryId || '')}">
      <a href="${escapeHtml(targetHref)}"${routeAttr} class="doc-card__preview" aria-label="${escapeHtml(t('card.readView', lang))}: ${escapeHtml(displayTitle)}">
        ${
          thumbnailUrl
            ? `
              <img src="${escapeHtml(thumbnailUrl)}" alt="${escapeHtml(displayTitle)}" loading="lazy" data-static-thumb="${escapeHtml(doc.id)}">
              ${fallbackPlaceholder(true)}
            `
            : canRead && isImage && staticImgSrc
            ? `
              <img src="${escapeHtml(staticImgSrc)}" alt="${escapeHtml(displayTitle)}" loading="lazy" class="${doc.contentType === 'Photograph' ? 'doc-card__thumb--photo' : ''}" data-img-thumb="${escapeHtml(doc.id)}">
              ${fallbackPlaceholder(true)}
            `
            : canRead && isPdf
            ? `
              <img alt="${escapeHtml(displayTitle)}" class="doc-card__thumb-canvas" data-pdf-thumb="${escapeHtml(doc.id)}" hidden>
              <div class="doc-card__preview-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1b5e3a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                <strong>${escapeHtml(stdTypeLabel)}</strong>
                <span>${doc.pageCount ? `${escapeHtml(doc.pageCount)} pages` : escapeHtml(stdTypeLabel)}</span>
              </div>
            `
            : canRead && isPptx
            ? `
              <img alt="${escapeHtml(displayTitle)}" class="doc-card__thumb-canvas" data-pptx-thumb="${escapeHtml(doc.id)}" hidden>
              <div class="doc-card__preview-placeholder">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1b5e3a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                <strong>${escapeHtml(stdTypeLabel)}</strong>
                <span>${doc.pageCount ? `${escapeHtml(doc.pageCount)} slides` : escapeHtml(stdTypeLabel)}</span>
              </div>
            `
            : fallbackPlaceholder(false)
        }
        <span class="doc-card__preview-tag">${escapeHtml(stdTypeLabel)}</span>
      </a>

      <div class="doc-card__body">
        <div>
          <div class="doc-card__badges">
            ${topicName ? `<span class="badge badge--topic">${escapeHtml(topicName)}</span>` : ''}
            <span class="badge badge--ctype" data-badge-kind="${escapeHtml(getContentTypeBadgeKind(doc.contentType || stdType))}">${escapeHtml(ctypeLabel)}</span>
            <span class="badge badge--ftype" data-badge-kind="${escapeHtml(getFileTypeBadgeKind(stdType))}">${escapeHtml(stdTypeLabel)}</span>
          </div>
          <h3 class="doc-card__title">
            <a href="${escapeHtml(targetHref)}"${routeAttr}>${escapeHtml(displayTitle)}</a>
          </h3>
          <div class="doc-card__lang-line">${escapeHtml(langLabel)}</div>
          <p class="doc-card__desc">${escapeHtml(displayDesc)}</p>
        </div>

        <div>
          ${
            tags.length > 0
              ? `<div class="doc-card__tags" style="margin-bottom:0.45rem;">${tags
                  .map((tag) => `<span class="tag-chip">${escapeHtml(tag)}</span>`)
                  .join('')}</div>`
              : ''
          }
          <div class="doc-card__actions">
            <a href="${escapeHtml(targetHref)}"${routeAttr} class="btn btn--primary btn--sm">${escapeHtml(t('card.readView', lang))}</a>
            ${
              canRead && doc.allowDownload !== false
                ? `<button type="button" class="btn btn--secondary btn--sm" data-download-id="${escapeHtml(doc.id)}">${escapeHtml(t('card.download', lang))}</button>`
                : ''
            }
          </div>
        </div>
      </div>
    </article>
  `;
}

export function hydrateCardThumbnails(rootEl, documents, canReadContent = false, actions = null) {
  rootEl.querySelectorAll('[data-static-thumb], [data-img-thumb]').forEach((imgEl) => {
    const showFallback = () => {
      imgEl.hidden = true;
      const ph = imgEl.parentElement?.querySelector('.doc-card__preview-placeholder');
      if (ph) ph.hidden = false;
    };
    if (imgEl.complete && imgEl.naturalWidth === 0 && imgEl.getAttribute('src')) {
      showFallback();
    } else {
      imgEl.addEventListener('error', showFallback, { once: true });
    }
  });

  if (actions && typeof actions.navigateToCanonicalResource === 'function') {
    rootEl.querySelectorAll('[data-canonical-route]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        actions.navigateToCanonicalResource(el.getAttribute('data-canonical-route'));
      });
    });
  }

  if (!canReadContent) return;
  observeCardThumbnails(rootEl, documents);
  documents.forEach((doc) => {
    const thumbnailUrl = (doc.thumbnailUrl || doc.overview?.thumbnailUrl || '').trim();
    if (thumbnailUrl) return;
    const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
    if ((stdType === 'Image' || stdType === 'Image (SVG)') && doc.storageMode === 'indexeddb') {
      const img = rootEl.querySelector(`[data-img-thumb="${doc.id}"]`);
      if (img) {
        resolveDocumentSourceUrl(doc)
          .then(({ url }) => {
            img.src = url;
          })
          .catch(() => {
            img.hidden = true;
            const ph = img.parentElement?.querySelector('.doc-card__preview-placeholder');
            if (ph) ph.hidden = false;
          });
      }
    }
  });
}

export function renderDashboardView(containerEl, state, actions) {
  const { documents, categories, auth } = state;
  const lang = getPortalLanguage();
  const canReadContent = hasFullContentAccess(auth);
  const isAdmin = isSuperAdminVerified(auth);
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));
  const stats = computeDashboardStats(documents, categories);

  const confirmedDocs = documents.filter((d) => isApprovedStatus(d.status));
  const topicCounts = {};
  confirmedDocs.forEach((doc) => {
    topicCounts[doc.categoryId] = (topicCounts[doc.categoryId] || 0) + 1;
  });

  const flaggedFeatured = confirmedDocs.filter((d) => d.isFeatured || d.overview?.isFeatured);
  const featuredDocs =
    flaggedFeatured.length > 0
      ? sortDocuments(flaggedFeatured, 'date-desc')
      : sortDocuments(confirmedDocs, 'date-desc').slice(0, 8);

  containerEl.innerHTML = `
    <section class="portal-strip">
      <div class="portal-strip__lead">
        <div class="portal-strip__kicker">${escapeHtml(t('dash.kicker', lang))}</div>
        <h1 class="portal-strip__title">${escapeHtml(t('dash.heroTitle', lang))}</h1>
        <p class="portal-strip__desc">
          ${escapeHtml(t('dash.heroDesc', lang))}
        </p>
      </div>
      <div class="page-header__actions">
        <a href="#library" class="btn btn--primary">${escapeHtml(t('dash.exploreLibrary', lang))} (${stats.totalConfirmed})</a>
        <a href="/media/youtube" class="btn btn--secondary" data-dash-media="/media/youtube">${escapeHtml(t('dash.mediaCentre', lang))}</a>
        ${
          isAdmin
            ? `<a href="#submissions" class="btn btn--soft">${escapeHtml(t('dash.uploadResource', lang))}</a>`
            : ''
        }
      </div>
    </section>

    <section class="section-block" aria-label="Library statistics">
      <div class="stats-grid">
        <article class="stat-card stat-card--clickable" data-kpi="all" data-stat-action="all" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.all', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.all}</span>
          </div>
          <div class="stat-card__value">${stats.totalConfirmed}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.allHint', lang))}</div>
        </article>

        <article class="stat-card stat-card--clickable" data-kpi="manuals" data-stat-action="manuals" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.manuals', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.manuals}</span>
          </div>
          <div class="stat-card__value">${stats.manualsAndGuides}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.manualsHint', lang))}</div>
        </article>

        <article class="stat-card stat-card--clickable" data-kpi="iec" data-stat-action="iec" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.iec', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.iec}</span>
          </div>
          <div class="stat-card__value">${stats.iecMaterials}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.iecHint', lang))}</div>
        </article>

        <article class="stat-card stat-card--clickable" data-kpi="reports" data-stat-action="reports" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.reports', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.reports}</span>
          </div>
          <div class="stat-card__value">${stats.reportsAndStories}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.reportsHint', lang))}</div>
        </article>

        <article class="stat-card stat-card--clickable" data-kpi="media" data-stat-action="media" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.media', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.media}</span>
          </div>
          <div class="stat-card__value">${stats.mediaAndPresentations}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.mediaHint', lang))}</div>
        </article>

        <article class="stat-card stat-card--clickable" data-kpi="topics" data-stat-action="topics" tabindex="0">
          <div class="stat-card__top">
            <span class="stat-card__label">${escapeHtml(t('dash.kpi.topics', lang))}</span>
            <span class="stat-card__icon" aria-hidden="true">${KPI_ICONS.topics}</span>
          </div>
          <div class="stat-card__value">${stats.totalTopics}</div>
          <div class="stat-card__hint">${escapeHtml(t('dash.kpi.topicsHint', lang))}</div>
        </article>
      </div>
    </section>

    ${
      isAdmin && stats.pendingReviewCount > 0
        ? `
      <div class="notice-banner notice-banner--amber">
        <div class="notice-banner__content">
          <span aria-hidden="true">&#9888;</span>
          <div>
            <strong>${stats.pendingReviewCount} document(s) in Pending Review</strong>
            <span>Pending uploads and external reference files awaiting Super Admin approval before publication.</span>
          </div>
        </div>
        <a href="#superadmin" class="btn btn--secondary btn--sm">Review Queue (${stats.pendingReviewCount})</a>
      </div>
    `
        : ''
    }

    <section class="section-block">
      <div class="section-header">
        <div>
          <h2 class="section-title">${escapeHtml(t('dash.browseTopics', lang))}</h2>
          <span class="section-subtitle">${escapeHtml(t('dash.browseTopicsSub', lang))}</span>
        </div>
        ${isAdmin ? `<a href="#categories" class="btn btn--secondary btn--sm">${escapeHtml(t('common.edit', lang))}</a>` : ''}
      </div>

      <div class="topics-grid">
        ${categories
          .map((cat, idx) => {
            const count = topicCounts[cat.id] || 0;
            const topicTitle = getLocalizedTopicName(cat, lang);
            const topicDesc = getLocalizedTopicDesc(cat, lang);
            const iconSvg =
              TOPIC_ICONS[cat.id] ||
              `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`;
            return `
              <article class="topic-card" data-topic-accent="${escapeHtml(cat.id)}">
                <div>
                  <div class="topic-card__top">
                    <span class="topic-card__icon-wrap">
                      <span class="topic-card__icon" aria-hidden="true">${iconSvg}</span>
                      <span class="topic-card__num">${escapeHtml(t('dash.topicNum', lang))} ${idx + 1}</span>
                    </span>
                    <span class="topic-card__count">${count} ${escapeHtml(count === 1 ? t('dash.resourceSingular', lang) : t('dash.resourcePlural', lang))}</span>
                  </div>
                  <h3 class="topic-card__title">${escapeHtml(topicTitle)}</h3>
                  <p class="topic-card__desc">${escapeHtml(topicDesc)}</p>
                </div>
                <div class="topic-card__actions">
                  <button type="button" class="btn btn--soft btn--sm" data-open-topic="${escapeHtml(cat.id)}">
                    ${escapeHtml(t('dash.openTopic', lang))} &rarr;
                  </button>
                  ${
                    isAdmin
                      ? `<button type="button" class="btn btn--secondary btn--sm" data-edit-topic="${escapeHtml(cat.id)}">${escapeHtml(t('common.edit', lang))}</button>`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="section-block" id="dashboard-featured-section">
      <div class="section-header">
        <div>
          <h2 class="section-title">${escapeHtml(t('dash.featuredTitle', lang))}</h2>
          <span class="section-subtitle">${escapeHtml(t('dash.featuredSub', lang))} (${featuredDocs.length})</span>
        </div>
        <a href="#library" class="btn btn--secondary btn--sm">${escapeHtml(t('dash.openFullLibrary', lang))}</a>
      </div>

      <div class="docs-grid" id="dashboard-featured-grid">
        ${featuredDocs.map((doc) => renderResourceCardHtml(doc, categoryMap, { canReadContent })).join('')}
      </div>
    </section>

    <section
      class="section-block pg-showcase-section"
      id="wbadmip-pg-section"
      aria-roledescription="carousel"
      aria-label="${escapeHtml(t('dash.hgg.title', lang))}"
      tabindex="0"
    >
      <div class="pg-panel">
        <div class="pg-header">
          <div>
            <h2 class="pg-title">${escapeHtml(t('dash.hgg.title', lang))}</h2>
            <p class="pg-subtitle">${escapeHtml(t('dash.pg.subtitle', lang))}</p>
          </div>
          <div class="pg-header-badges">
            <span class="eg-live-pill" id="pg-live-pill" title="Auto-looping every 3 seconds">
              <span class="eg-live-dot" aria-hidden="true"></span>
              <span id="pg-live-text">3s Loop</span>
            </span>
            <span class="pg-topic-pill" id="pg-topic-pill" aria-live="polite">
              ${escapeHtml(t('dash.topicNum', lang))} 01
            </span>
          </div>
        </div>

        <div class="pg-topic-tabs" id="pg-topic-tabs" role="tablist" aria-label="${escapeHtml(t('dash.browseTopics', lang))}"></div>

        <div class="pg-progress-track" aria-hidden="true">
          <div class="pg-progress-fill" id="pg-progress-fill"></div>
        </div>

        <div class="eg-split">
          <button type="button" class="eg-visual-btn" id="pg-visual-btn" aria-label="${escapeHtml(t('dash.hgg.open', lang))}">
            <img class="eg-visual-img" id="pg-main-img" alt="" hidden>
            <div class="eg-visual-fallback" id="pg-main-fallback">
              <span class="badge badge--ftype" id="pg-main-fallback-badge">Document</span>
              <strong class="eg-visual-fallback__title" id="pg-main-fallback-title">${escapeHtml(t('dash.hgg.loading', lang))}</strong>
            </div>
            <span class="eg-visual-hint" aria-hidden="true">${escapeHtml(t('dash.hgg.open', lang))} &#8594;</span>
          </button>

          <div class="eg-details">
            <div class="eg-details-copy" id="pg-details-copy">
              <div class="eg-badges">
                <span class="badge badge--topic" id="pg-badge-topic">WBADMIP</span>
                <span class="badge badge--ctype" id="pg-badge-ctype">Resource</span>
                <span class="badge badge--ftype" id="pg-badge-ftype">File</span>
              </div>
              <h3 class="eg-active-title" id="pg-active-title">${escapeHtml(t('dash.hgg.loading', lang))}</h3>
              <p class="eg-active-desc" id="pg-active-desc">${escapeHtml(t('dash.pg.subtitle', lang))}</p>
            </div>

            <div class="eg-thumbs-wrap">
              <div class="eg-thumbs-strip" id="pg-thumbs-strip" role="list"></div>
              <div class="eg-timer-track" aria-hidden="true">
                <div class="eg-timer-fill" id="pg-timer-fill"></div>
              </div>
            </div>

            <div class="eg-actions-bar">
              <div class="pg-controls">
                <button type="button" class="btn btn--secondary btn--sm" id="pg-prev-btn" aria-label="Previous resource">${escapeHtml(t('dash.galleryPrev', lang))}</button>
                <button type="button" class="btn btn--secondary btn--sm" id="pg-pause-btn" aria-pressed="false">${escapeHtml(t('dash.hgg.pause', lang))}</button>
                <button type="button" class="btn btn--secondary btn--sm" id="pg-next-btn" aria-label="Next resource">${escapeHtml(t('dash.galleryNext', lang))}</button>
                <span class="pg-counter" id="pg-counter" aria-live="polite">01 / 01</span>
              </div>
              <button type="button" class="btn btn--primary btn--sm" id="pg-open-btn">${escapeHtml(t('dash.hgg.open', lang))}</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section-block" aria-label="${escapeHtml(t('dash.mediaArchiveTitle', lang))}">
      <div class="section-header">
        <div>
          <h2 class="section-title">${escapeHtml(t('dash.mediaArchiveTitle', lang))}</h2>
          <span class="section-subtitle">${escapeHtml(t('dash.mediaArchiveSub', lang))}</span>
        </div>
      </div>
      <div class="dash-media-grid">
        <article class="dash-media-card" data-media-theme="youtube">
          <div>
            <div class="dash-media-card__head">
              <span class="dash-media-card__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
              </span>
              <h3 class="dash-media-card__title">${escapeHtml(t('dash.mediaYtTitle', lang))}</h3>
            </div>
            <p class="dash-media-card__desc" style="margin-top:0.45rem;">
              ${escapeHtml(t('dash.mediaYtDesc', lang))}
            </p>
          </div>
          <div>
            <a href="/media/youtube" class="btn btn--soft-blue btn--sm" data-dash-media="/media/youtube">${escapeHtml(t('dash.mediaYtBtn', lang))}</a>
          </div>
        </article>

        <article class="dash-media-card" data-media-theme="gallery">
          <div>
            <div class="dash-media-card__head">
              <span class="dash-media-card__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              </span>
              <h3 class="dash-media-card__title">${escapeHtml(t('dash.mediaGalTitle', lang))}</h3>
            </div>
            <p class="dash-media-card__desc" style="margin-top:0.45rem;">
              ${escapeHtml(t('dash.mediaGalDesc', lang))}
            </p>
          </div>
          <div>
            <a href="/gallery" class="btn btn--soft btn--sm" data-dash-media="/gallery">${escapeHtml(t('dash.mediaGalBtn', lang))}</a>
          </div>
        </article>

        <article class="dash-media-card" data-media-theme="blog">
          <div>
            <div class="dash-media-card__head">
              <span class="dash-media-card__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              </span>
              <h3 class="dash-media-card__title">${escapeHtml(t('dash.mediaBlogTitle', lang))}</h3>
            </div>
            <p class="dash-media-card__desc" style="margin-top:0.45rem;">
              ${escapeHtml(t('dash.mediaBlogDesc', lang))}
            </p>
          </div>
          <div>
            <a href="/media/blog" class="btn btn--soft-blue btn--sm" data-dash-media="/media/blog">${escapeHtml(t('dash.mediaBlogBtn', lang))}</a>
          </div>
        </article>
      </div>
    </section>
  `;

  hydrateCardThumbnails(containerEl, featuredDocs, canReadContent, actions);
  mountPerspectiveGallery(containerEl.querySelector('#wbadmip-pg-section'), {
    documents,
    categories,
    canReadContent,
    actions,
  });

  containerEl.querySelectorAll('[data-dash-media]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const target = el.getAttribute('data-dash-media');
      if (target === '/gallery') actions.navigateToGallery();
      else if (target === '/media/youtube') actions.navigateToMediaGallery();
      else if (target === '/media/blog') actions.navigateToSocialChannel('blog');
    });
  });

  const reqBtn = containerEl.querySelector('#dash-request-access-btn');
  if (reqBtn) reqBtn.addEventListener('click', () => actions.openRequestAccess());
  const signInBtn = containerEl.querySelector('#dash-signin-btn');
  if (signInBtn) signInBtn.addEventListener('click', () => actions.openLogin());

  containerEl.querySelectorAll('[data-stat-action]').forEach((el) => {
    const go = () => {
      const action = el.getAttribute('data-stat-action');
      if (action === 'topics') {
        if (typeof actions.navigateToCategories === 'function') {
          actions.navigateToCategories();
        }
      } else if (action === 'all') {
        actions.navigateToLibrary({ categoryId: 'all', contentType: 'all', contentTypes: null, fileType: 'all' });
      } else if (action === 'manuals') {
        actions.navigateToLibrary({
          categoryId: 'all',
          contentType: 'all',
          contentTypes: ['Training Manual', 'Technical Guide'],
          fileType: 'all',
        });
      } else if (action === 'iec') {
        actions.navigateToLibrary({
          categoryId: 'all',
          contentType: 'IEC Material',
          contentTypes: null,
          fileType: 'all',
        });
      } else if (action === 'reports') {
        actions.navigateToLibrary({
          categoryId: 'all',
          contentType: 'all',
          contentTypes: ['Report / Format', 'Success Story'],
          fileType: 'all',
        });
      } else if (action === 'media') {
        actions.navigateToLibrary({
          categoryId: 'all',
          contentType: 'all',
          contentTypes: ['Presentation', 'Video / Media Reference', 'Photograph'],
          fileType: 'all',
        });
      }
    };
    el.addEventListener('click', go);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

  containerEl.querySelectorAll('[data-open-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      actions.navigateToTopic(btn.getAttribute('data-open-topic'));
    });
  });

  containerEl.querySelectorAll('[data-edit-topic]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openCategoryModal(btn.getAttribute('data-edit-topic')));
  });

  containerEl.querySelectorAll('[data-download-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = documents.find((d) => d.id === btn.getAttribute('data-download-id'));
      if (doc) downloadDocument(doc, (msg) => actions.toast(msg, true));
    });
  });
}
