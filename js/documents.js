/**
 * Document Library, Multilingual Reading Page, Pending Review & Topics
 * ------------------------------------------------------------------
 */

import {
  escapeHtml,
  filterDocuments,
  formatLanguageLabel,
  getContentTypeBadgeKind,
  getFileTypeBadgeKind,
  getUniqueContentTypes,
  getUniqueFileTypes,
  getUniqueLanguages,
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
  getTranslationStatusLabel,
  t,
} from './i18n.js';
import {
  adminReviewDocument,
  deleteCategory,
  deleteDocument,
  getDocumentById,
  manageDocumentTranslation,
  saveCategory,
  saveDocument,
} from './storage.js';
import {
  downloadDocument,
  extractLivePdfText,
  mountDocumentViewer,
  prepareOcrImageInput,
} from './viewer.js';
import { runBengaliEnglishOcr } from './ocr.js';
import {
  getTranslationConfig,
  translateBengaliToEnglish,
  validateTranslationQuality,
} from './translation.js';
import {
  hydrateCardThumbnails,
  isApprovedStatus,
  isPendingStatus,
  renderResourceCardHtml,
} from './dashboard.js';
import { hasFullContentAccess, isSuperAdminVerified } from './auth.js';

export function renderLibraryView(containerEl, state, actions) {
  const { documents, categories, libraryFilter, auth } = state;
  const canReadContent = hasFullContentAccess(auth);
  const isAdmin = isSuperAdminVerified(auth);
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));
  const confirmedDocs = documents.filter((d) => isApprovedStatus(d.status));

  const languages = getUniqueLanguages(confirmedDocs);
  const contentTypes = getUniqueContentTypes(confirmedDocs);
  const fileTypes = getUniqueFileTypes(confirmedDocs);

  const filtered = filterDocuments(
    confirmedDocs,
    {
      query: libraryFilter.query,
      categoryId: libraryFilter.categoryId,
      contentType: libraryFilter.contentType,
      contentTypes: libraryFilter.contentTypes,
      fileType: libraryFilter.fileType || 'all',
      language: libraryFilter.language,
      status: 'all',
    },
    categoryMap
  );

  const lang = getPortalLanguage();
  const sorted = sortDocuments(filtered, libraryFilter.sortBy);
  const activeTopic = libraryFilter.categoryId !== 'all' ? categoryMap[libraryFilter.categoryId] : null;
  const activeTopicTitle = activeTopic ? getLocalizedTopicName(activeTopic, lang) : '';
  const activeTopicDesc = activeTopic ? getLocalizedTopicDesc(activeTopic, lang) : '';

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">${
          activeTopic ? escapeHtml(activeTopicTitle) : escapeHtml(t('lib.title', lang))
        }</h1>
        <p class="page-header__subtitle">
          ${
            activeTopic
              ? escapeHtml(activeTopicDesc || t('lib.topicFallbackDesc', lang))
              : escapeHtml(t('lib.subtitle', lang))
          }
        </p>
      </div>
      <div class="page-header__actions">
        ${
          activeTopic
            ? `<button type="button" class="btn btn--secondary btn--sm" id="lib-show-all-topics">${escapeHtml(t('lib.allResourcesBtn', lang))}</button>`
            : ''
        }
        ${isAdmin ? `<a href="#submissions" class="btn btn--primary btn--sm">${escapeHtml(t('dash.uploadResource', lang))}</a>` : ''}
      </div>
    </div>

    <div class="filter-bar">
      <div class="filter-grid filter-grid--6">
        <div class="field-group">
          <label class="field-label" for="lib-search">${escapeHtml(t('lib.searchLabel', lang))}</label>
          <input
            type="search"
            id="lib-search"
            class="input"
            placeholder="${escapeHtml(t('lib.searchPlaceholder', lang))}"
            value="${escapeHtml(libraryFilter.query || '')}"
          >
        </div>

        <div class="field-group">
          <label class="field-label" for="lib-topic">${escapeHtml(t('lib.topicLabel', lang))}</label>
          <select id="lib-topic" class="select">
            <option value="all">${escapeHtml(t('lib.allTopics', lang))}</option>
            ${categories
              .map(
                (cat) =>
                  `<option value="${escapeHtml(cat.id)}" ${
                    libraryFilter.categoryId === cat.id ? 'selected' : ''
                  }>${escapeHtml(getLocalizedTopicName(cat, lang))}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="lib-ctype">${escapeHtml(t('lib.ctypeLabel', lang))}</label>
          <select id="lib-ctype" class="select">
            <option value="all">${escapeHtml(t('lib.allCtypes', lang))}</option>
            ${contentTypes
              .map(
                (ct) =>
                  `<option value="${escapeHtml(ct)}" ${
                    libraryFilter.contentType === ct ? 'selected' : ''
                  }>${escapeHtml(getLocalizedContentType(ct, lang))}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="lib-ftype">${escapeHtml(t('lib.ftypeLabel', lang))}</label>
          <select id="lib-ftype" class="select">
            <option value="all">${escapeHtml(t('lib.allFtypes', lang))}</option>
            ${fileTypes
              .map(
                (ft) =>
                  `<option value="${escapeHtml(ft)}" ${
                    libraryFilter.fileType === ft ? 'selected' : ''
                  }>${escapeHtml(getLocalizedFileType(ft, lang))}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="lib-lang">${escapeHtml(t('lib.langLabel', lang))}</label>
          <select id="lib-lang" class="select">
            <option value="all">${escapeHtml(t('lib.allLangs', lang))}</option>
            ${languages
              .map(
                (docLang) =>
                  `<option value="${escapeHtml(docLang)}" ${
                    libraryFilter.language === docLang ? 'selected' : ''
                  }>${escapeHtml(formatLanguageLabel(docLang))}</option>`
              )
              .join('')}
          </select>
        </div>

        <div class="field-group">
          <label class="field-label" for="lib-sort">${escapeHtml(t('lib.sortLabel', lang))}</label>
          <select id="lib-sort" class="select">
            <option value="date-desc" ${libraryFilter.sortBy === 'date-desc' ? 'selected' : ''}>${escapeHtml(t('lib.sortNewest', lang))}</option>
            <option value="date-asc" ${libraryFilter.sortBy === 'date-asc' ? 'selected' : ''}>${escapeHtml(t('lib.sortOldest', lang))}</option>
            <option value="name-asc" ${libraryFilter.sortBy === 'name-asc' ? 'selected' : ''}>${escapeHtml(t('lib.sortTitleAz', lang))}</option>
            <option value="name-desc" ${libraryFilter.sortBy === 'name-desc' ? 'selected' : ''}>${escapeHtml(t('lib.sortTitleZa', lang))}</option>
          </select>
        </div>

        <div>
          <button type="button" class="btn btn--secondary" id="lib-clear">${escapeHtml(t('lib.clear', lang))}</button>
        </div>
      </div>
    </div>

    <div class="results-meta">
      <div>
        ${escapeHtml(t('lib.showingPrefix', lang))} <strong>${sorted.length}</strong> ${escapeHtml(t('lib.of', lang))} <strong>${confirmedDocs.length}</strong> ${escapeHtml(t('lib.verifiedItems', lang))}
        ${
          Array.isArray(libraryFilter.contentTypes) && libraryFilter.contentTypes.length > 0
            ? `<span class="badge badge--ctype" style="margin-left:0.45rem;">${escapeHtml(
                libraryFilter.contentTypes.map((ct) => getLocalizedContentType(ct, lang)).join(' + ')
              )}</span>`
            : ''
        }
      </div>
      <div class="section-subtitle">
        ${
          isAdmin
            ? `<a href="#pending">${escapeHtml(t('lib.pendingReviewLink', lang))} (${documents.filter((d) => isPendingStatus(d.status)).length})</a>`
            : `<span>${escapeHtml(t('lib.publicLibraryNote', lang))}</span>`
        }
      </div>
    </div>

    ${
      sorted.length === 0
        ? `
        <div class="empty-state">
          <h3>${escapeHtml(t('lib.emptyTitle', lang))}</h3>
          <p>${escapeHtml(t('lib.emptyDesc', lang))}</p>
          <button type="button" class="btn btn--secondary btn--sm" id="lib-empty-reset" style="margin-top:0.55rem;">${escapeHtml(t('lib.resetFilters', lang))}</button>
        </div>
      `
        : `
        <div class="docs-grid" id="library-docs-grid">
          ${sorted.map((doc) => renderResourceCardHtml(doc, categoryMap, { canReadContent })).join('')}
        </div>
      `
    }
  `;

  hydrateCardThumbnails(containerEl, sorted, canReadContent, actions);
  const showAllBtn = containerEl.querySelector('#lib-show-all-topics');
  if (showAllBtn) {
    showAllBtn.addEventListener('click', () => {
      actions.navigateToLibrary({
        query: '',
        categoryId: 'all',
        contentType: 'all',
        contentTypes: null,
        fileType: 'all',
        language: 'all',
      });
    });
  }
  const libSignInBtn = containerEl.querySelector('#lib-signin-btn');
  if (libSignInBtn) libSignInBtn.addEventListener('click', () => actions.openLogin());

  const update = (patch) => actions.updateLibraryFilter(patch);

  containerEl.querySelector('#lib-search').addEventListener('input', (e) => update({ query: e.target.value }));
  containerEl.querySelector('#lib-topic').addEventListener('change', (e) => update({ categoryId: e.target.value }));
  containerEl
    .querySelector('#lib-ctype')
    .addEventListener('change', (e) => update({ contentType: e.target.value, contentTypes: null }));
  containerEl.querySelector('#lib-ftype').addEventListener('change', (e) => update({ fileType: e.target.value }));
  containerEl.querySelector('#lib-lang').addEventListener('change', (e) => update({ language: e.target.value }));
  containerEl.querySelector('#lib-sort').addEventListener('change', (e) => update({ sortBy: e.target.value }));

  const resetAll = () =>
    actions.updateLibraryFilter({
      query: '',
      categoryId: 'all',
      contentType: 'all',
      contentTypes: null,
      fileType: 'all',
      language: 'all',
      sortBy: 'date-desc',
    });

  containerEl.querySelector('#lib-clear').addEventListener('click', resetAll);
  const emptyReset = containerEl.querySelector('#lib-empty-reset');
  if (emptyReset) emptyReset.addEventListener('click', resetAll);

  containerEl.querySelectorAll('[data-download-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = documents.find((d) => d.id === btn.getAttribute('data-download-id'));
      if (doc) downloadDocument(doc, (msg) => actions.toast(msg, true));
    });
  });
}

/**
 * Universal Document Reading Page (English Default + Language Selector + Original Preview + OCR + Translation)
 */
export async function renderDocumentDetailView(containerEl, docId, state, actions) {
  const { documents, categories, auth } = state;
  const canReadContent = hasFullContentAccess(auth);
  const isAdmin = isSuperAdminVerified(auth);
  let doc = documents.find((d) => d.id === docId || d.uuid === docId);

  if (!doc) {
    try {
      doc = await getDocumentById(docId);
    } catch (_) {
      doc = null;
    }
  }

  const portalLang = getPortalLanguage();
  if (!doc) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>${escapeHtml(t('doc.notFoundTitle', portalLang))}</h3>
        <p>${escapeHtml(t('doc.notFoundDesc', portalLang))}</p>
        <a href="#library" class="btn btn--primary btn--sm" style="margin-top:0.65rem;">${escapeHtml(t('doc.returnLibrary', portalLang))}</a>
      </div>
    `;
    return;
  }

  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));
  const isPending = isPendingStatus(doc.status);
  const topicCat = categoryMap[doc.categoryId];
  const topicName = isPending ? t('nav.pending', portalLang) : (topicCat ? getLocalizedTopicName(topicCat, portalLang) : '');
  const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
  const stdTypeLabel = getLocalizedFileType(stdType, portalLang);
  const ctypeLabel = getLocalizedContentType(doc.contentType || stdType, portalLang);
  const langLabel = formatLanguageLabel(doc.language);
  const overview = doc.overview || {};
  const relatedDocs = (overview.relatedDocumentIds || [])
    .map((rid) => documents.find((d) => d.id === rid))
    .filter(Boolean);

  const isPdf = stdType === 'PDF';
  const isImage = stdType === 'Image' || stdType === 'Image (TIFF)' || stdType === 'Image (SVG)';
  const hasEnglishTranslation = Boolean((doc.englishTranslation || '').trim());
  const isEnglishOriginal = (doc.language || '').trim().toLowerCase() === 'english';
  const enMeta = getDocumentReadingMeta(doc, 'en');
  const bnMeta = getDocumentReadingMeta(doc, 'bn');
  const hiMeta = getDocumentReadingMeta(doc, 'hi');
  const activeMeta = getDocumentReadingMeta(doc, portalLang);
  const defaultTabKey = portalLang === 'bn' ? 'bengali' : portalLang === 'hi' ? 'hindi' : 'english';

  // Quality check on stored English translation
  const translationQuality = hasEnglishTranslation
    ? validateTranslationQuality(doc.englishTranslation)
    : null;

  const displayTitle = activeMeta.title || doc.englishTitle || doc.title;
  const displayDesc = activeMeta.description || doc.description || '';

  containerEl.innerHTML = `
    <div class="reading-shell">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#dashboard">${escapeHtml(t('nav.dashboard', portalLang))}</a>
        <span aria-hidden="true">/</span>
        <a href="${isPending ? '#pending' : '#library'}">${escapeHtml(isPending ? t('nav.pending', portalLang) : t('nav.library', portalLang))}</a>
        <span aria-hidden="true">/</span>
        <span>${escapeHtml(displayTitle)}</span>
      </nav>

      ${
        isPending && isAdmin
          ? `
        <div class="notice-banner notice-banner--amber">
          <div class="notice-banner__content">
            <span aria-hidden="true">&#9888;</span>
            <div>
              <strong>Pending Approval / Review</strong>
              <span>${escapeHtml(doc.reviewReason || doc.reviewFeedback || 'Confirm topic and WBADMIP relevance before publishing.')}</span>
            </div>
          </div>
          <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
            <select id="detail-approve-topic" class="select" style="width:auto; min-width:210px;">
              ${categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
            </select>
            <button type="button" class="btn btn--primary btn--sm" id="detail-approve-btn">Approve to Library</button>
          </div>
        </div>
      `
          : ''
      }

      <!-- 1. DOCUMENT TITLE & STRUCTURED METADATA -->
      <section class="reading-section">
        <div class="reading-hero">
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
            <div class="doc-card__badges">
              <span class="badge badge--ftype" data-badge-kind="${escapeHtml(getFileTypeBadgeKind(stdType))}">${escapeHtml(t('doc.fileType', portalLang))}: ${escapeHtml(stdTypeLabel)}</span>
              <span class="badge badge--topic">${escapeHtml(t('doc.topic', portalLang))}: ${escapeHtml(topicName)}</span>
              <span class="badge badge--ctype" data-badge-kind="${escapeHtml(getContentTypeBadgeKind(doc.contentType || stdType))}">${escapeHtml(t('doc.contentType', portalLang))}: ${escapeHtml(ctypeLabel)}</span>
              <span class="badge badge--lang">${escapeHtml(langLabel)}</span>
              ${doc.district ? `<span class="badge badge--district">${escapeHtml(doc.district)}</span>` : ''}
            </div>
            <div class="page-header__actions">
              ${
                isAdmin
                  ? `<button type="button" class="btn btn--secondary btn--sm" id="detail-edit-btn">${escapeHtml(t('doc.editDetails', portalLang))}</button>`
                  : ''
              }
              ${
                canReadContent && doc.allowDownload !== false
                  ? `<button type="button" class="btn btn--primary btn--sm" id="detail-download-btn">${escapeHtml(t('doc.downloadOriginal', portalLang))}</button>`
                  : ''
              }
            </div>
          </div>

          <h1 class="reading-hero__title">${escapeHtml(displayTitle)}</h1>
          ${
            doc.originalTitle && doc.originalTitle !== displayTitle
              ? `<div class="section-subtitle" style="margin-bottom:0.35rem;">${escapeHtml(t('doc.originalTitle', portalLang))}: ${escapeHtml(doc.originalTitle)}</div>`
              : ''
          }
          <p class="reading-hero__intro">${escapeHtml(displayDesc)}</p>

          <div class="reading-hero__context">
            ${doc.sourceProjectInfo ? `<span><strong>${escapeHtml(t('doc.source', portalLang))}:</strong> ${escapeHtml(doc.sourceProjectInfo)}</span>` : ''}
            ${doc.dateNote ? `<span><strong>${escapeHtml(t('doc.recordNote', portalLang))}:</strong> ${escapeHtml(doc.dateNote)}</span>` : ''}
          </div>

          ${
            Array.isArray(doc.tags) && doc.tags.length > 0
              ? `<div class="doc-card__tags" style="margin-top:0.55rem;">${doc.tags
                  .map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`)
                  .join('')}</div>`
              : ''
          }
        </div>
      </section>

      ${
        (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-008'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Complete Educational Knowledge Article Available:</strong>
              Read detailed structured explanations of all ten Model Village activities alongside the original illustration and explanatory infographics.
            </div>
          </div>
          <a href="/knowledge/matri-shakti" class="btn btn--primary btn--sm" id="doc-open-matri-shakti">Open Matri Shakti Article &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-007'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Illustrated Knowledge Resource Available:</strong>
              Read structured English explanations of all ten WUA transparency practices alongside the preserved Bengali illustration and English explanatory diagram.
            </div>
          </div>
          <a href="/knowledge/wua-transparency" class="btn btn--primary btn--sm" id="doc-open-wua-transparency">Open WUA Transparency Resource &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-006'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Technical Knowledge Guide Available:</strong>
              Read detailed English explanations, safety notices, and management measures for all four pond water quality problems alongside the original Bengali illustration.
            </div>
          </div>
          <a href="/knowledge/pond-water-quality" class="btn btn--primary btn--sm" id="doc-open-pond-quality">Open Fish Pond Water Quality Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-005'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Illustrated Knowledge Guide Available:</strong>
              Read structured English explanations of all eight vermicompost benefits, production stages, and safe farm application guidance alongside the original photograph.
            </div>
          </div>
          <a href="/knowledge/vermicompost" class="btn btn--primary btn--sm" id="doc-open-vermicompost">Open Benefits of Vermicompost Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-004'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Illustrated Step-by-Step Guide Available:</strong>
              Explore all six plug-tray nursery seedling production steps alongside the original Bengali poster and English visual guide.
            </div>
          </div>
          <a href="/knowledge/nursery-seedling" class="btn btn--primary btn--sm" id="doc-open-nursery-seedling">Open Nursery Seedling Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-003'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Illustrated Knowledge Resource Available:</strong>
              Read structured English explanations of all eight corpus-fund sources and why financial sustainability matters alongside the original Bengali diagram.
            </div>
          </div>
          <a href="/knowledge/wua-corpus-fund" class="btn btn--primary btn--sm" id="doc-open-corpus-fund">Open Corpus Fund Resource &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-photo-002'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Illustrated Knowledge Resource Available:</strong>
              Read concise English explanations of all ten WUA roles and responsibilities alongside the original Bengali illustration and English visual guide.
            </div>
          </div>
          <a href="/knowledge/wua-roles" class="btn btn--primary btn--sm" id="doc-open-wua-roles">Open WUA Roles Resource &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-pending-004'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Technical Training Resource Available:</strong>
              Explore the complete illustrated guide covering ridge-to-valley SMC, brushwood vs. geobag check dams, technical terms, monitoring, and the 3-day Tripura ELEMENT training syllabus alongside this PDF.
            </div>
          </div>
          <a href="/knowledge/smc-check-dams" class="btn btn--primary btn--sm" id="doc-open-smc-resource">Open SMC Technical Resource &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-001'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Complete 6-Module WUA Training Manual Guide Available:</strong>
              Explore the structured curriculum guide for <em>WUA Training Manual (Version I, May 2025)</em> featuring the six-module infographic, WUA structure hierarchy, training methodology, interactive learning checklist, and this 132-page PDF.
            </div>
          </div>
          <a href="/knowledge/wua-training-manual" class="btn btn--primary btn--sm" id="doc-open-wua-training-manual">Open Training Manual Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-002'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Interactive WUA Success Stories Resource Available:</strong>
              Explore the complete illustrated guide for <em>Water User Association (WUA) Success Stories</em> featuring the visual journey infographic, Before/After comparison, searchable index of all 79 district case studies with original field photographs, and this 185-page PDF.
            </div>
          </div>
          <a href="/knowledge/wua-stories" class="btn btn--primary btn--sm" id="doc-open-wua-stories">Explore 79 WUA Stories &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-007'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Institutional Development Guide Available:</strong>
              Explore the complete illustrated guide for <em>Understanding a Strong Water User Association</em> (WUA Umbrella infographic, all 20 verified characteristics from Page 2, 10-step process, deep-dive practices, and original Bengali PDF).
            </div>
          </div>
          <a href="/knowledge/wua-institutional" class="btn btn--primary btn--sm" id="doc-open-wua-institutional">Open Institutional Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-004'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Monthly Reporting Guide Available:</strong>
              Explore the complete illustrated guide for <em>WUA Monthly Progress Reporting</em> (4-domain infographic, detailed indicators across Institutional, Agriculture, Horticulture &amp; Fish Farming, supporting registers table, 15-item checklist, and this Bengali proforma).
            </div>
          </div>
          <a href="/knowledge/wua-monthly-progress" class="btn btn--primary btn--sm" id="doc-open-wua-monthly-progress">Open Reporting Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-005'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Malda WUA Strengthening Guide Available:</strong>
              Explore the complete illustrated guide for <em>Strengthening Water User Associations &ndash; 20 Characteristics of an Effective WUA</em> (circular wheel infographic, grouped explanations across all 20 Bengali labels, 7-stage institutional cycle, and 12-point self-assessment).
            </div>
          </div>
          <a href="/knowledge/wua-malda" class="btn btn--primary btn--sm" id="doc-open-wua-malda">Open Malda WUA Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-006'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Scheme Operation &amp; Maintenance Guide Available:</strong>
              Explore the complete illustrated guide for <em>Minor Irrigation Scheme Operation &amp; Maintenance</em> (6-area WUA infographic, LDTW/STW/Pump Dugwell 6-ha table, jalkar governance, literal 10 Do&rsquo;s / 7 Don&rsquo;ts, and original Bengali PDF).
            </div>
          </div>
          <a href="/knowledge/scheme-maintenance" class="btn btn--primary btn--sm" id="doc-open-scheme-maintenance">Open Scheme O&amp;M Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-008'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Pangasius Farming Guide Available:</strong>
              Explore the complete illustrated resource for <em>Pangasius Fish Culture &ndash; A Practical Pond-Based Farming Guide</em> (8-stage visual guide, pond preparation, verified stocking &amp; feeding schedules, health/water care, harvest marketing, and original 16-point Bengali PDF).
            </div>
          </div>
          <a href="/knowledge/pangasius-culture" class="btn btn--primary btn--sm" id="doc-open-pangasius-culture">Open Fisheries Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-009'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Vermicompost Preparation Guide Available:</strong>
              Explore the complete illustrated guide for <em>Vermicompost Preparation &ndash; From Organic Waste to Nutrient-Rich Compost</em> (6-stage infographic, required materials, step-by-step preparation, bed precautions, and original Bengali PDF).
            </div>
          </div>
          <a href="/knowledge/vermicompost-preparation" class="btn btn--primary btn--sm" id="doc-open-vermicompost-prep">Open Preparation Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-013'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Galda Chingri Cultivation Guide Available:</strong>
              Explore the complete illustrated guide for <em>Giant Freshwater Prawn Cultivation (Galda Chingri)</em> (2-stage cultivation infographic, 9 nursery prep steps, moulting shelter, verbatim aerated/non-aerated feeding tables, 12-item checklist, and Word preview).
            </div>
          </div>
          <a href="/knowledge/galda-chingri" class="btn btn--primary btn--sm" id="doc-open-galda-chingri">Open Galda Chingri Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-011'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Community Fish-Feed Guide Available:</strong>
              Explore the complete illustrated guide for <em>Home-Made Fish Feed: Preparation &amp; Pond Feeding</em> (5-stage training infographic, 10 kg batch formulation table, biomass feeding validation notice, 10-item checklist, and 14-slide presentation viewer).
            </div>
          </div>
          <a href="/knowledge/homemade-fish-feed" class="btn btn--primary btn--sm" id="doc-open-homemade-fish-feed">Open Fish-Feed Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-012'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Fisheries Field Guide Available:</strong>
              Explore the complete educational resource for <em>Fish Pond Farming &ndash; Key Success Factors and Good Management Practices</em> (educational infographic, 4 success factors, probiotics &amp; bio-preparation verification notices, 12-point farmer checklist, and upright Bengali field note).
            </div>
          </div>
          <a href="/knowledge/fish-pond-farming" class="btn btn--primary btn--sm" id="doc-open-fish-pond-farming">Open Fisheries Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-doc-010'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Activity Knowledge Guide Available:</strong>
              Explore the complete illustrated resource for <em>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries Development</em> (high-resolution visual infographic, farm machinery, Farmer Field Schools, WUA pond fisheries, role of WUAs, and original Bengali PDF).
            </div>
          </div>
          <a href="/knowledge/adarshi-ass" class="btn btn--primary btn--sm" id="doc-open-adarshi-ass">Open Agriculture &amp; Fisheries Guide &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-pending-001'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured Technical Reference Overview Available:</strong>
              Explore the complete illustrated guide to <em>Dam Safety: From Statute to Evacuation</em> (six knowledge areas, expandable chapter breakdown, supporting appendices, and conceptual infographic &mdash; Table of Contents only).
            </div>
          </div>
          <a href="/knowledge/dam-safety-toc" class="btn btn--primary btn--sm" id="doc-open-dam-safety-toc">Open Dam Safety Book Overview &rarr;</a>
        </div>
      `
          : (doc.legacyId || doc.legacy_id) === 'wbadmip-pending-002' ||
            (doc.legacyId || doc.legacy_id) === 'wbadmip-pending-003'
          ? `
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.85rem;">
          <div class="notice-banner__content">
            <div>
              <strong>Structured External Research Resource Available:</strong>
              Explore the complete interactive research breakdown covering multi-scenario dam-breach modelling, 15 Gujarat embankment dams, historical case validations (Derna, Teton, Sardoba), population exposure grids, and Emergency Action Plan considerations.
            </div>
          </div>
          <a href="/knowledge/dam-breach" class="btn btn--primary btn--sm" id="doc-open-dam-breach">Open Dam-Breach Research Resource &rarr;</a>
        </div>
      `
          : ''
      }

      <!-- 2. CONTENT OVERVIEW & MAIN TOPICS (English by Default) -->
      <section class="reading-section">
        <div class="reading-section__header">
          <h2 class="reading-section__label">Content Explanation &amp; Main Topics</h2>
        </div>
        <div class="reading-section__body">
          <p style="margin:0 0 0.7rem; font-size:0.92rem; color:var(--ink-secondary);">
            ${escapeHtml(overview.about || doc.description || 'Not documented yet.')}
          </p>
          ${
            Array.isArray(overview.mainTopics) && overview.mainTopics.length > 0
              ? `<ul class="overview-list">${overview.mainTopics.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`
              : ''
          }
          ${
            Array.isArray(overview.importantSections) && overview.importantSections.length > 0
              ? `
              <div style="margin-top:0.7rem; padding-top:0.65rem; border-top:1px solid var(--bg-subtle);">
                <div class="field-label" style="margin-bottom:0.25rem;">Important Sections / Instructions</div>
                <ul class="overview-list">${overview.importantSections.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
              </div>
            `
              : ''
          }
        </div>
      </section>

      <!-- 3. ORIGINAL DOCUMENT PREVIEW (Universal Viewer) -->
      <section class="reading-section" aria-label="${escapeHtml(t('doc.previewSection', portalLang))}">
        <div class="reading-section__header">
          <h2 class="reading-section__label">${escapeHtml(t('doc.previewSection', portalLang))} (${escapeHtml(stdTypeLabel)})</h2>
          <span class="section-subtitle">${escapeHtml(langLabel)} &bull; ${escapeHtml(t('doc.previewNote', portalLang))}</span>
        </div>
        <div id="document-viewer-mount"></div>
      </section>

      <!-- 4. MULTILINGUAL CONTENT: ENGLISH / BENGALI / HINDI / ORIGINAL + ADMIN REVIEW -->
      <section class="reading-section">
        <div class="reading-section__header">
          <div style="display:flex; align-items:center; gap:0.6rem; flex-wrap:wrap;">
            <h2 class="reading-section__label">${escapeHtml(t('doc.textSection', portalLang))}</h2>
            <div class="pill-tabs" role="tablist" aria-label="Reading language selector">
              <button type="button" class="pill-tab ${defaultTabKey === 'english' ? 'is-active' : ''}" data-read-tab="english">${escapeHtml(t('doc.tabEnglish', portalLang))}</button>
              <button type="button" class="pill-tab ${defaultTabKey === 'bengali' ? 'is-active' : ''}" data-read-tab="bengali" lang="bn">${escapeHtml(t('doc.tabBengali', portalLang))}</button>
              <button type="button" class="pill-tab ${defaultTabKey === 'hindi' ? 'is-active' : ''}" data-read-tab="hindi" lang="hi">${escapeHtml(t('doc.tabHindi', portalLang))}</button>
              <button type="button" class="pill-tab" data-read-tab="original">${escapeHtml(t('doc.tabOriginal', portalLang))}</button>
              <button type="button" class="pill-tab" data-read-tab="side-by-side">${escapeHtml(t('doc.tabSideBySide', portalLang))}</button>
            </div>
          </div>

          <div class="page-header__actions">
            ${
              canReadContent && isAdmin
                ? `
              ${isPdf ? `<button type="button" class="btn btn--secondary btn--sm" id="extract-pdf-text-btn">Extract PDF Text</button>` : ''}
              ${isPdf || isImage ? `<button type="button" class="btn btn--secondary btn--sm" id="run-local-ocr-btn">Run Bengali OCR (Tesseract)</button>` : ''}
              ${
                !isEnglishOriginal
                  ? `<button type="button" class="btn btn--secondary btn--sm" id="run-translate-btn">Translate to English</button>`
                  : ''
              }
              <button type="button" class="btn btn--soft btn--sm" id="toggle-edit-text-btn">Manage Translations</button>
            `
                : ''
            }
          </div>
        </div>

        <div class="reading-section__body">
          <!-- Status Badges for OCR & Translation Verification -->
          <div class="verification-strip" style="margin-bottom:0.65rem;">
            <span class="badge badge--lang">${escapeHtml(t('doc.ocrStatus', portalLang))}: ${escapeHtml(doc.ocrVerificationStatus || 'Pending Verification')}</span>
            <span class="badge ${
              activeMeta.status === 'original_available' || activeMeta.status === 'approved'
                ? 'badge--confirmed'
                : 'badge--pending'
            }">
              ${escapeHtml(t('doc.translationStatus', portalLang))}: ${escapeHtml(activeMeta.statusLabel)}
            </span>
          </div>

          ${
            translationQuality && !translationQuality.isComplete && !translationQuality.isEmpty
              ? `
            <div class="notice-banner notice-banner--amber" style="margin-bottom:0.65rem;">
              <div class="notice-banner__content">
                <span aria-hidden="true">&#9888;</span>
                <div>
                  <strong>Incomplete Translation Detected (${translationQuality.flaggedSections.length} line(s) contain untranslated Bengali script)</strong>
                  <span>Flagged lines: ${translationQuality.flaggedSections
                    .slice(0, 5)
                    .map((f) => `Line ${f.lineNumber} (${escapeHtml(f.fragments.join(', '))})`)
                    .join('; ')}</span>
                </div>
              </div>
            </div>
          `
              : ''
          }

          <div id="ocr-progress-box" class="notice-banner notice-banner--info" hidden style="margin-bottom:0.65rem;">
            <div class="notice-banner__content">
              <span id="ocr-progress-text">Processing...</span>
            </div>
          </div>

          <!-- Reading Panes -->
          <div id="pane-english" ${defaultTabKey === 'english' ? '' : 'hidden'}>
            ${
              enMeta.hasVerifiedContent
                ? `<pre class="transcription-pre">${escapeHtml(enMeta.text)}</pre>`
                : `
                <div class="notice-banner notice-banner--amber" style="margin-bottom:0.65rem;">
                  <div class="notice-banner__content"><div><strong>${escapeHtml(getTranslationStatusLabel(enMeta.status, portalLang))}</strong> — ${escapeHtml(t('doc.unavailableEn', portalLang))}</div></div>
                </div>
                <pre class="transcription-pre">${escapeHtml(doc.transcription || doc.description || '')}</pre>
              `
            }
          </div>

          <div id="pane-bengali" ${defaultTabKey === 'bengali' ? '' : 'hidden'}>
            ${
              bnMeta.hasVerifiedContent
                ? `<pre class="transcription-pre" lang="bn">${escapeHtml(bnMeta.text)}</pre>`
                : `
                <div class="notice-banner notice-banner--amber" style="margin-bottom:0.65rem;">
                  <div class="notice-banner__content"><div><strong>${escapeHtml(getTranslationStatusLabel(bnMeta.status, portalLang))}</strong> — ${escapeHtml(t('doc.unavailableBn', portalLang))}</div></div>
                </div>
                <pre class="transcription-pre">${escapeHtml(enMeta.text || doc.transcription || doc.description || '')}</pre>
              `
            }
          </div>

          <div id="pane-hindi" ${defaultTabKey === 'hindi' ? '' : 'hidden'}>
            ${
              hiMeta.hasVerifiedContent
                ? `<pre class="transcription-pre" lang="hi">${escapeHtml(hiMeta.text)}</pre>`
                : `
                <div class="notice-banner notice-banner--amber" style="margin-bottom:0.65rem;">
                  <div class="notice-banner__content"><div><strong>${escapeHtml(getTranslationStatusLabel(hiMeta.status, portalLang))}</strong> — ${escapeHtml(t('doc.unavailableHi', portalLang))}</div></div>
                </div>
                <pre class="transcription-pre">${escapeHtml(enMeta.text || doc.transcription || doc.description || '')}</pre>
              `
            }
          </div>

          <div id="pane-original" hidden>
            <pre class="transcription-pre">${escapeHtml(doc.transcription || doc.description || t('doc.unavailableEn', portalLang))}</pre>
          </div>

          <div id="pane-side-by-side" hidden>
            <div class="side-by-side-grid">
              <div>
                <div class="field-label" style="margin-bottom:0.3rem;">${escapeHtml(t('doc.tabOriginal', portalLang))} (${escapeHtml(doc.language || '')})</div>
                <pre class="transcription-pre">${escapeHtml(doc.transcription || doc.description || '')}</pre>
              </div>
              <div>
                <div class="field-label" style="margin-bottom:0.3rem;">${escapeHtml(t('doc.tabEnglish', portalLang))} (${escapeHtml(getTranslationStatusLabel(enMeta.status, portalLang))})</div>
                <pre class="transcription-pre">${escapeHtml(enMeta.text || t('doc.unavailableEn', portalLang))}</pre>
              </div>
            </div>
          </div>

          <!-- Editable Original OCR Text + Multilingual Translation Review Workspace (Super Admin) -->
          <form id="text-edit-form" style="margin-top:0.85rem; padding-top:0.85rem; border-top:1px solid var(--border-light);" hidden>
            <div class="form-grid">
              <div class="field-group">
                <label class="field-label" for="edit-original-text">Original Extracted / OCR Text (Preserved Source)</label>
                <textarea id="edit-original-text" class="textarea" rows="7">${escapeHtml(doc.transcription || '')}</textarea>
              </div>
              <div class="field-group">
                <label class="field-label" for="edit-english-text">Verified English Translation</label>
                <textarea id="edit-english-text" class="textarea" rows="7">${escapeHtml(doc.englishTranslation || '')}</textarea>
              </div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin:0.55rem 0 0.9rem; flex-wrap:wrap;">
              <span class="section-subtitle">Saving checks English translation for any remaining untranslated Bengali script.</span>
              <div style="display:flex; gap:0.45rem;">
                <button type="button" class="btn btn--secondary btn--sm" id="cancel-text-edit-btn">Cancel</button>
                <button type="submit" class="btn btn--primary btn--sm">Save Source &amp; English</button>
              </div>
            </div>

            <div style="border-top:1px dashed var(--border-medium); padding-top:0.8rem;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap; margin-bottom:0.6rem;">
                <strong>Multilingual Translation Record Manager (en / bn / hi)</strong>
                <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
                  <select id="admin-tr-lang" class="select" style="width:auto;">
                    <option value="hi">Hindi (हिन्दी)</option>
                    <option value="bn">Bengali (বাংলা)</option>
                    <option value="en">English</option>
                  </select>
                  <select id="admin-tr-status" class="select" style="width:auto;">
                    <option value="pending">Translation Pending</option>
                    <option value="under_review">Translation Under Review</option>
                    <option value="approved">Translation Approved (Publish)</option>
                  </select>
                  <button type="button" class="btn btn--secondary btn--sm" id="admin-tr-autodraft">Auto-Draft (LibreTranslate)</button>
                </div>
              </div>
              <div class="form-grid">
                <div class="field-group">
                  <label class="field-label" for="admin-tr-title">Translated Title</label>
                  <input type="text" id="admin-tr-title" class="input" placeholder="Localized title in selected language">
                </div>
                <div class="field-group">
                  <label class="field-label" for="admin-tr-desc">Translated Short Summary</label>
                  <input type="text" id="admin-tr-desc" class="input" placeholder="Localized short summary">
                </div>
                <div class="field-group form-span-full">
                  <label class="field-label" for="admin-tr-text">Translated Reading Content</label>
                  <textarea id="admin-tr-text" class="textarea" rows="6" placeholder="Verified translation text (saved separately from original files)"></textarea>
                </div>
              </div>
              <div style="display:flex; justify-content:flex-end; margin-top:0.5rem;">
                <button type="button" class="btn btn--primary btn--sm" id="admin-tr-save">Save / Publish Translation Record</button>
              </div>
            </div>
          </form>
        </div>
      </section>

      <!-- 5. RELATED RESOURCES -->
      <section class="reading-section">
        <div class="reading-section__header">
          <h2 class="reading-section__label">${escapeHtml(t('doc.relatedResources', portalLang))}</h2>
        </div>
        <div class="reading-section__body">
          ${
            Array.isArray(overview.relatedActivities) && overview.relatedActivities.length > 0
              ? `
              <div style="margin-bottom:0.75rem;">
                <div class="field-label" style="margin-bottom:0.25rem;">${escapeHtml(t('doc.relatedActivities', portalLang))}</div>
                <ul class="overview-list">${overview.relatedActivities.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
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
                    (rd) => `
                  <a href="#document/${encodeURIComponent(rd.id)}" class="related-card">
                    <span class="related-card__title">${escapeHtml(getDocumentReadingMeta(rd, portalLang).title || rd.englishTitle || rd.title)}</span>
                    <div class="doc-card__badges">
                      <span class="badge badge--ftype" data-badge-kind="${escapeHtml(getFileTypeBadgeKind(normalizeStandardFileType(rd.fileType, rd.fileName, rd.mimeType)))}">${escapeHtml(getLocalizedFileType(normalizeStandardFileType(rd.fileType, rd.fileName, rd.mimeType), portalLang))}</span>
                      <span class="badge badge--ctype" data-badge-kind="${escapeHtml(getContentTypeBadgeKind(rd.contentType || rd.fileType))}">${escapeHtml(getLocalizedContentType(rd.contentType || rd.fileType, portalLang))}</span>
                      <span class="badge badge--lang">${escapeHtml(formatLanguageLabel(rd.language))}</span>
                    </div>
                  </a>
                `
                  )
                  .join('')}
              </div>
            `
              : `<p class="section-subtitle" style="margin:0;">${escapeHtml(t('doc.noRelatedResources', portalLang))}</p>`
          }
        </div>
      </section>

      <!-- 6. RELATED VIDEOS (Administrator-Verified Links) -->
      <section class="reading-section">
        <div class="reading-section__header">
          <h2 class="reading-section__label">${escapeHtml(t('doc.relatedVideos', portalLang))}</h2>
          <a href="/media/youtube" class="btn btn--soft btn--sm" data-open-media-library>${escapeHtml(t('doc.openVideoLibrary', portalLang))}</a>
        </div>
        <div class="reading-section__body">
          ${
            Array.isArray(doc.relatedVideos) && doc.relatedVideos.length > 0
              ? `
              <div class="related-grid">
                ${doc.relatedVideos
                  .map(
                    (rv) => `
                  <a href="/media/youtube/${encodeURIComponent(rv.youtube_video_id)}" class="related-card" data-open-related-vid="${escapeHtml(rv.youtube_video_id)}">
                    <span class="related-card__title">${escapeHtml(rv.title)}</span>
                    <div class="doc-card__badges">
                      <span class="badge badge--topic">${escapeHtml(rv.categoryName || 'ADMI Project')}</span>
                      <span class="badge badge--lang">${escapeHtml(rv.channel_name || 'ADMI Project')}</span>
                    </div>
                  </a>
                `
                  )
                  .join('')}
              </div>
            `
              : `<p class="section-subtitle" style="margin:0;">${escapeHtml(t('doc.noRelatedVideos', portalLang))}</p>`
          }
        </div>
      </section>
    </div>
  `;

  containerEl.querySelectorAll('[data-open-related-vid]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(el.getAttribute('data-open-related-vid'));
    });
  });
  const openMediaLibBtn = containerEl.querySelector('[data-open-media-library]');
  if (openMediaLibBtn) {
    openMediaLibBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaGallery();
    });
  }
  const openMatriShaktiBtn = containerEl.querySelector('#doc-open-matri-shakti');
  if (openMatriShaktiBtn) {
    openMatriShaktiBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMatriShakti();
    });
  }
  const openWuaTransBtn = containerEl.querySelector('#doc-open-wua-transparency');
  if (openWuaTransBtn) {
    openWuaTransBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaTransparency();
    });
  }
  const openPondQualityBtn = containerEl.querySelector('#doc-open-pond-quality');
  if (openPondQualityBtn) {
    openPondQualityBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToPondWaterQuality();
    });
  }
  const openVermicompostBtn = containerEl.querySelector('#doc-open-vermicompost');
  if (openVermicompostBtn) {
    openVermicompostBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToVermicompost();
    });
  }
  const openNurseryBtn = containerEl.querySelector('#doc-open-nursery-seedling');
  if (openNurseryBtn) {
    openNurseryBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToNurserySeedling();
    });
  }
  const openCorpusBtn = containerEl.querySelector('#doc-open-corpus-fund');
  if (openCorpusBtn) {
    openCorpusBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaCorpusFund();
    });
  }
  const openWuaRolesBtn = containerEl.querySelector('#doc-open-wua-roles');
  if (openWuaRolesBtn) {
    openWuaRolesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaRoles();
    });
  }
  const openSmcBtn = containerEl.querySelector('#doc-open-smc-resource');
  if (openSmcBtn) {
    openSmcBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToSmcCheckDams();
    });
  }

  const openDamBreachBtn = containerEl.querySelector('#doc-open-dam-breach');
  if (openDamBreachBtn) {
    openDamBreachBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToDamBreach();
    });
  }

  const openDamSafetyTocBtn = containerEl.querySelector('#doc-open-dam-safety-toc');
  if (openDamSafetyTocBtn) {
    openDamSafetyTocBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToDamSafetyToc();
    });
  }

  const openAdarshiAssBtn = containerEl.querySelector('#doc-open-adarshi-ass');
  if (openAdarshiAssBtn) {
    openAdarshiAssBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToAdarshiAss();
    });
  }

  const openVermicompostPrepBtn = containerEl.querySelector('#doc-open-vermicompost-prep');
  if (openVermicompostPrepBtn) {
    openVermicompostPrepBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToVermicompostPrep();
    });
  }

  const openPangasiusCultureBtn = containerEl.querySelector('#doc-open-pangasius-culture');
  if (openPangasiusCultureBtn) {
    openPangasiusCultureBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToPangasiusCulture();
    });
  }

  const openSchemeMaintenanceBtn = containerEl.querySelector('#doc-open-scheme-maintenance');
  if (openSchemeMaintenanceBtn) {
    openSchemeMaintenanceBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToSchemeMaintenance();
    });
  }

  const openWuaStoriesBtn = containerEl.querySelector('#doc-open-wua-stories');
  if (openWuaStoriesBtn) {
    openWuaStoriesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaStories();
    });
  }

  const openWuaInstitutionalBtn = containerEl.querySelector('#doc-open-wua-institutional');
  if (openWuaInstitutionalBtn) {
    openWuaInstitutionalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaInstitutional();
    });
  }

  const openWuaMaldaBtn = containerEl.querySelector('#doc-open-wua-malda');
  if (openWuaMaldaBtn) {
    openWuaMaldaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaMalda();
    });
  }

  const openWuaTrainingManualBtn = containerEl.querySelector('#doc-open-wua-training-manual');
  if (openWuaTrainingManualBtn) {
    openWuaTrainingManualBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaTrainingManual();
    });
  }

  const openFishPondFarmingBtn = containerEl.querySelector('#doc-open-fish-pond-farming');
  if (openFishPondFarmingBtn) {
    openFishPondFarmingBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToFishPondFarming();
    });
  }

  const openWuaMonthlyProgressBtn = containerEl.querySelector('#doc-open-wua-monthly-progress');
  if (openWuaMonthlyProgressBtn) {
    openWuaMonthlyProgressBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaMonthlyProgress();
    });
  }

  const openGaldaChingriBtn = containerEl.querySelector('#doc-open-galda-chingri');
  if (openGaldaChingriBtn) {
    openGaldaChingriBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToGaldaChingri();
    });
  }

  const openHomemadeFishFeedBtn = containerEl.querySelector('#doc-open-homemade-fish-feed');
  if (openHomemadeFishFeedBtn) {
    openHomemadeFishFeedBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToHomemadeFishFeed();
    });
  }

  const detailDownloadBtn = containerEl.querySelector('#detail-download-btn');
  if (detailDownloadBtn) {
    detailDownloadBtn.addEventListener('click', () => {
      downloadDocument(doc, (msg) => actions.toast(msg, true));
    });
  }

  const detailEditBtn = containerEl.querySelector('#detail-edit-btn');
  if (detailEditBtn) {
    detailEditBtn.addEventListener('click', () => {
      actions.openEditDocumentModal(doc.id);
    });
  }

  const approveBtn = containerEl.querySelector('#detail-approve-btn');
  if (approveBtn) {
    approveBtn.addEventListener('click', async () => {
      const targetTopic = containerEl.querySelector('#detail-approve-topic').value;
      await adminReviewDocument(doc.uuid || doc.id, {
        action: 'approve',
        topic_id: targetTopic,
        reason: 'Approved from Document Detail Review',
      });
      await actions.refreshData();
      actions.toast(`Approved "${displayTitle}" into Library.`);
      actions.renderCurrentRoute();
    });
  }

  // Language Selector Tabs
  const panes = {
    english: containerEl.querySelector('#pane-english'),
    bengali: containerEl.querySelector('#pane-bengali'),
    hindi: containerEl.querySelector('#pane-hindi'),
    original: containerEl.querySelector('#pane-original'),
    'side-by-side': containerEl.querySelector('#pane-side-by-side'),
  };

  containerEl.querySelectorAll('[data-read-tab]').forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-read-tab');
      containerEl.querySelectorAll('[data-read-tab]').forEach((tb) => tb.classList.remove('is-active'));
      tab.classList.add('is-active');
      Object.entries(panes).forEach(([k, el]) => {
        if (el) el.hidden = k !== key;
      });
    });
  });

  // Transcription & Translation editing + OCR + Live PDF extraction
  const editForm = containerEl.querySelector('#text-edit-form');
  const origInput = containerEl.querySelector('#edit-original-text');
  const engInput = containerEl.querySelector('#edit-english-text');
  const progressBox = containerEl.querySelector('#ocr-progress-box');
  const progressText = containerEl.querySelector('#ocr-progress-text');

  const toggleEditTextBtn = containerEl.querySelector('#toggle-edit-text-btn');
  if (toggleEditTextBtn) {
    toggleEditTextBtn.addEventListener('click', () => {
      editForm.hidden = !editForm.hidden;
    });
  }
  containerEl.querySelector('#cancel-text-edit-btn').addEventListener('click', () => {
    editForm.hidden = true;
  });

  editForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nextOrig = origInput.value.trim();
    const nextEng = engInput.value.trim();

    let nextTransStatus = doc.translationVerificationStatus || 'Not Translated';
    if (!isEnglishOriginal && nextEng) {
      const q = validateTranslationQuality(nextEng);
      nextTransStatus = q.isComplete
        ? 'Verified Complete English Translation'
        : `Incomplete (${q.flaggedSections.length} line(s) contain Bengali script)`;
      if (!q.isComplete) {
        actions.toast('Saved, but untranslated Bengali script was detected in English translation.', true);
      } else {
        actions.toast('Saved verified text & complete English translation.');
      }
    } else {
      actions.toast('Saved verified text locally.');
    }

    await saveDocument({
      ...doc,
      transcription: nextOrig,
      englishTranslation: nextEng,
      ocrVerificationStatus: 'Manually Verified / Edited',
      translationVerificationStatus: nextTransStatus,
    });
    await actions.refreshData();
    actions.renderCurrentRoute();
  });

  const extractBtn = containerEl.querySelector('#extract-pdf-text-btn');
  if (extractBtn) {
    extractBtn.addEventListener('click', async () => {
      extractBtn.disabled = true;
      extractBtn.textContent = 'Extracting...';
      try {
        const text = await extractLivePdfText(doc);
        origInput.value = text;
        editForm.hidden = false;
        progressBox.hidden = false;
        progressText.textContent = 'Extracted embedded PDF text via PDF.js. Review carefully before saving.';
      } catch (err) {
        actions.toast(err.message || 'Could not extract PDF text.', true);
      } finally {
        extractBtn.disabled = false;
        extractBtn.textContent = 'Extract PDF Text';
      }
    });
  }

  const ocrBtn = containerEl.querySelector('#run-local-ocr-btn');
  if (ocrBtn) {
    ocrBtn.addEventListener('click', async () => {
      ocrBtn.disabled = true;
      progressBox.hidden = false;
      progressText.textContent = 'Preparing image & verifying Bengali (ben) + English (eng) OCR...';
      let prep = null;
      try {
        prep = await prepareOcrImageInput(doc, 1);
        const ocrRes = await runBengaliEnglishOcr(prep.imageInput, (msg) => {
          progressText.textContent = msg;
        });

        origInput.value = ocrRes.text;
        editForm.hidden = false;
        progressText.textContent = `OCR completed (Confidence: ${ocrRes.confidence}%, Bengali script detected: ${
          ocrRes.hasBengaliChars ? 'Yes' : 'No'
        }, Flagged low-confidence tokens: ${ocrRes.flaggedWords.length}). Review [?word] markers carefully before saving.`;
      } catch (err) {
        progressText.textContent = `OCR Error: ${err.message}`;
        actions.toast(err.message || 'Bengali OCR failed.', true);
      } finally {
        if (prep) prep.cleanup();
        ocrBtn.disabled = false;
      }
    });
  }

  const translateBtn = containerEl.querySelector('#run-translate-btn');
  if (translateBtn) {
    translateBtn.addEventListener('click', async () => {
      const sourceText = origInput.value.trim() || doc.transcription || '';
      if (!sourceText) {
        actions.toast('Extract or enter original Bengali text first before translating.', true);
        return;
      }
      translateBtn.disabled = true;
      progressBox.hidden = false;
      progressText.textContent = 'Starting configured Bengali -> English translation...';
      try {
        const res = await translateBengaliToEnglish(sourceText, (msg) => {
          progressText.textContent = msg;
        });
        engInput.value = res.translatedText;
        editForm.hidden = false;
        progressText.textContent = `Translation finished via ${res.providerUsed}. Quality Check: ${res.quality.status}.`;
        if (!res.quality.isComplete) {
          actions.toast('Warning: Some Bengali script remains untranslated. Please fix flagged lines.', true);
        }
      } catch (err) {
        progressText.textContent = err.message;
        actions.toast(err.message, true);
      } finally {
        translateBtn.disabled = false;
      }
    });
  }

  const viewerMountEl = containerEl.querySelector('#document-viewer-mount');
  await mountDocumentViewer(viewerMountEl, doc, {
    onPageCountDiscovered: () => actions.refreshData({ silent: true }),
  });

  // Super Admin Multilingual Record Manager (en / bn / hi)
  const trLangSel = containerEl.querySelector('#admin-tr-lang');
  const trStatusSel = containerEl.querySelector('#admin-tr-status');
  const trTitleIn = containerEl.querySelector('#admin-tr-title');
  const trDescIn = containerEl.querySelector('#admin-tr-desc');
  const trTextIn = containerEl.querySelector('#admin-tr-text');
  const trAutoBtn = containerEl.querySelector('#admin-tr-autodraft');
  const trSaveBtn = containerEl.querySelector('#admin-tr-save');

  const populateTrFields = (langCode) => {
    const rec = doc.translations?.[langCode] || {};
    if (trStatusSel) trStatusSel.value = rec.status === 'original_available' ? 'approved' : (rec.status || 'pending');
    if (trTitleIn) trTitleIn.value = rec.title || '';
    if (trDescIn) trDescIn.value = rec.description || '';
    if (trTextIn) trTextIn.value = rec.text || '';
  };
  if (trLangSel) {
    populateTrFields(trLangSel.value);
    trLangSel.addEventListener('change', () => populateTrFields(trLangSel.value));
  }
  if (trAutoBtn && doc.uuid) {
    trAutoBtn.addEventListener('click', async () => {
      const targetLang = trLangSel.value;
      trAutoBtn.disabled = true;
      progressBox.hidden = false;
      progressText.textContent = `Requesting open-source LibreTranslate draft for (${targetLang})...`;
      try {
        const res = await manageDocumentTranslation(doc.uuid, {
          action: 'auto_draft',
          target_lang: targetLang,
          force: true,
        });
        if (trTextIn) trTextIn.value = res?.translation?.text || '';
        if (trStatusSel) trStatusSel.value = 'under_review';
        progressText.textContent = res?.warnings?.length
          ? `Draft prepared (Review required): ${res.warnings.join(' ')}`
          : 'Draft prepared via LibreTranslate. Review carefully and choose Translation Approved to publish.';
        actions.toast('Translation draft generated and cached for review.');
      } catch (err) {
        progressText.textContent = err.message || 'Translation engine unavailable.';
        actions.toast(err.message || 'Translation engine unavailable.', true);
      } finally {
        trAutoBtn.disabled = false;
      }
    });
  }
  if (trSaveBtn && doc.uuid) {
    trSaveBtn.addEventListener('click', async () => {
      const targetLang = trLangSel.value;
      const nextStatus = trStatusSel.value;
      trSaveBtn.disabled = true;
      try {
        await manageDocumentTranslation(doc.uuid, {
          action: 'save_review',
          target_lang: targetLang,
          status: nextStatus,
          title: trTitleIn?.value || '',
          description: trDescIn?.value || '',
          translated_text: trTextIn?.value || '',
        });
        await actions.refreshData();
        actions.toast(`Saved (${targetLang}) translation record (${nextStatus}).`);
        actions.renderCurrentRoute({ preserveScroll: true });
      } catch (err) {
        actions.toast(err.message || 'Failed to save translation record.', true);
      } finally {
        trSaveBtn.disabled = false;
      }
    });
  }
}

export async function renderPendingReviewView(containerEl, state, actions) {
  if (!isSuperAdminVerified(state.auth)) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Super Admin Access Required</h3>
        <p>Pending and unverified records are restricted to 2FA-verified Super Administrators.</p>
        <a href="#dashboard" class="btn btn--secondary btn--sm" style="margin-top:0.5rem;">Back to Dashboard</a>
      </div>
    `;
    return;
  }

  const { documents, categories } = state;
  const pendingDocs = documents.filter((d) => isPendingStatus(d.status));

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">Pending Review (External / Unverified Records)</h1>
        <p class="page-header__subtitle">
          Contains only genuinely unverified external documents whose WBADMIP relevance has not yet been confirmed.
        </p>
      </div>
    </div>

    <div class="notice-banner notice-banner--info">
      <div class="notice-banner__content">
        <span aria-hidden="true">&#9432;</span>
        <div>
          <strong>Review Policy</strong>
          <span>The nine supplied WBADMIP posters and photographs have been verified and published to the main Library. Only external reference papers and Tripura SMC material remain here awaiting confirmation.</span>
        </div>
      </div>
    </div>

    ${
      pendingDocs.length === 0
        ? `
        <div class="empty-state">
          <h3>No Unverified Items Pending</h3>
          <p>All external documents have been reviewed or classified.</p>
        </div>
      `
        : `
        <div class="docs-grid">
          ${pendingDocs
            .map((doc) => {
              const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
              return `
              <article class="doc-card" data-pending-card="${escapeHtml(doc.id)}">
                <a href="#document/${encodeURIComponent(doc.id)}" class="doc-card__preview" aria-label="Preview ${escapeHtml(doc.title)}">
                  <img alt="${escapeHtml(doc.title)}" class="doc-card__thumb-canvas" data-pdf-thumb="${escapeHtml(doc.id)}" hidden>
                  <div class="doc-card__preview-placeholder">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#825208" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <strong>${escapeHtml(stdType)}</strong>
                    <span>${doc.pageCount ? `${escapeHtml(doc.pageCount)} pages` : ''}</span>
                  </div>
                  <span class="doc-card__preview-tag">${escapeHtml(stdType)}</span>
                </a>

                <div class="doc-card__body">
                  <div>
                    <div class="doc-card__badges">
                      <span class="badge badge--pending">Pending Review</span>
                      <span class="badge badge--ctype">${escapeHtml(doc.contentType || stdType)}</span>
                    </div>
                    <h2 class="doc-card__title">
                      <a href="#document/${encodeURIComponent(doc.id)}">${escapeHtml(doc.title)}</a>
                    </h2>
                    <div class="doc-card__lang-line">${escapeHtml(formatLanguageLabel(doc.language))}</div>
                    <p class="doc-card__desc">${escapeHtml(doc.reviewReason || doc.description)}</p>
                  </div>

                  <div>
                    <div class="pending-assign-row">
                      <select class="select" data-assign-topic="${escapeHtml(doc.id)}" aria-label="Assign topic for ${escapeHtml(doc.title)}">
                        ${categories
                          .map((cat) => `<option value="${escapeHtml(cat.id)}">${escapeHtml(cat.name)}</option>`)
                          .join('')}
                      </select>
                      <button type="button" class="btn btn--primary btn--sm" data-approve-id="${escapeHtml(doc.id)}">Approve</button>
                    </div>
                    <div class="doc-card__actions" style="margin-top:0.5rem;">
                      <a href="#document/${encodeURIComponent(doc.id)}" class="btn btn--secondary btn--sm">Read &amp; Preview</a>
                      <button type="button" class="btn btn--secondary btn--sm" data-edit-pending="${escapeHtml(doc.id)}">Edit</button>
                      <button type="button" class="btn btn--danger btn--sm" data-delete-pending="${escapeHtml(doc.id)}">Remove</button>
                    </div>
                  </div>
                </div>
              </article>
            `;
            })
            .join('')}
        </div>
      `
    }
  `;

  hydrateCardThumbnails(containerEl, pendingDocs, true);

  containerEl.querySelectorAll('[data-approve-id]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-approve-id');
      const doc = documents.find((d) => d.id === id || d.uuid === id);
      const selectEl = containerEl.querySelector(`[data-assign-topic="${id}"]`);
      if (!doc || !selectEl) return;

      await adminReviewDocument(doc.uuid || doc.id, {
        action: 'approve',
        topic_id: selectEl.value,
        reason: 'Approved from Pending Review queue',
      });
      await actions.refreshData();
      actions.toast(`Approved "${doc.englishTitle || doc.title}" into Library.`);
      actions.renderCurrentRoute();
    });
  });

  containerEl.querySelectorAll('[data-edit-pending]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openEditDocumentModal(btn.getAttribute('data-edit-pending')));
  });

  containerEl.querySelectorAll('[data-delete-pending]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const doc = documents.find((d) => d.id === btn.getAttribute('data-delete-pending'));
      if (!doc) return;
      actions.confirmAction({
        title: 'Reject Pending Record',
        message: `Mark "${doc.englishTitle || doc.title}" as Rejected and keep hidden from public view?`,
        confirmLabel: 'Reject Document',
        onConfirm: async () => {
          await adminReviewDocument(doc.uuid || doc.id, {
            action: 'reject',
            reason: 'Rejected from Pending Review queue',
          });
          await actions.refreshData();
          actions.toast(`Marked "${doc.englishTitle || doc.title}" as Rejected.`);
          actions.renderCurrentRoute();
        },
      });
    });
  });
}

export function renderCategoriesView(containerEl, state, actions) {
  const { categories, documents, auth } = state;
  const lang = getPortalLanguage();
  const isAdmin = isSuperAdminVerified(auth);
  const confirmed = documents.filter((d) => isApprovedStatus(d.status));
  const counts = {};
  confirmed.forEach((d) => {
    counts[d.categoryId] = (counts[d.categoryId] || 0) + 1;
  });

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">${escapeHtml(t('cat.title', lang))}</h1>
        <p class="page-header__subtitle">
          ${escapeHtml(isAdmin ? t('cat.subtitleAdmin', lang) : t('cat.subtitlePublic', lang))}
        </p>
      </div>
      <div class="page-header__actions">
        ${isAdmin ? `<button type="button" class="btn btn--primary btn--sm" id="cat-add-btn">${escapeHtml(t('cat.addTopic', lang))}</button>` : ''}
      </div>
    </div>

    <div class="panel">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width:65px;">${escapeHtml(t('cat.colOrder', lang))}</th>
              <th>${escapeHtml(t('cat.colName', lang))}</th>
              <th>${escapeHtml(t('cat.colDesc', lang))}</th>
              <th style="width:100px;">${escapeHtml(t('cat.colItems', lang))}</th>
              <th style="width:${isAdmin ? '250px' : '140px'};">${escapeHtml(t('cat.colActions', lang))}</th>
            </tr>
          </thead>
          <tbody>
            ${categories
              .map(
                (cat) => `
              <tr>
                <td><strong>${escapeHtml(cat.order)}</strong></td>
                <td><a href="#topic/${escapeHtml(encodeURIComponent(cat.id))}" data-cat-open="${escapeHtml(cat.id)}"><strong>${escapeHtml(getLocalizedTopicName(cat, lang))}</strong></a></td>
                <td style="color:var(--ink-secondary);">${escapeHtml(getLocalizedTopicDesc(cat, lang) || '—')}</td>
                <td><strong>${counts[cat.id] || 0}</strong></td>
                <td>
                  <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn--soft btn--sm" data-cat-open="${escapeHtml(cat.id)}">${escapeHtml(t('cat.openTopic', lang))}</button>
                    ${
                      isAdmin
                        ? `
                      <button type="button" class="btn btn--secondary btn--sm" data-cat-edit="${escapeHtml(cat.id)}">${escapeHtml(t('common.edit', lang))}</button>
                      <button
                        type="button"
                        class="btn btn--danger btn--sm"
                        data-cat-del="${escapeHtml(cat.id)}"
                        ${cat.id === 'project-scheme-info' ? 'disabled title="Fallback topic cannot be deleted"' : ''}
                      >${escapeHtml(t('common.delete', lang))}</button>
                    `
                        : ''
                    }
                  </div>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const catAddBtn = containerEl.querySelector('#cat-add-btn');
  if (catAddBtn) catAddBtn.addEventListener('click', () => actions.openCategoryModal(null));

  containerEl.querySelectorAll('[data-cat-open]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToTopic(el.getAttribute('data-cat-open'));
    });
  });

  containerEl.querySelectorAll('[data-cat-edit]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openCategoryModal(btn.getAttribute('data-cat-edit')));
  });

  containerEl.querySelectorAll('[data-cat-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const catId = btn.getAttribute('data-cat-del');
      const cat = categories.find((c) => c.id === catId);
      if (!cat) return;
      const docCount = counts[catId] || 0;
      actions.confirmAction({
        title: 'Delete Topic',
        message:
          docCount > 0
            ? `Delete "${cat.name}"? Its ${docCount} item(s) will move to "Project & Scheme Information".`
            : `Delete "${cat.name}"?`,
        confirmLabel: 'Delete Topic',
        onConfirm: async () => {
          await deleteCategory(catId, 'project-scheme-info');
          await actions.refreshData();
          actions.toast(`Deleted topic "${cat.name}".`);
          actions.renderCurrentRoute();
        },
      });
    });
  });
}

export function showCategoryModal(categoryId, state, actions) {
  const existing = categoryId ? state.categories.find((c) => c.id === categoryId) : null;
  const isNew = !existing;
  const nextOrder = state.categories.length + 1;

  const bodyHtml = `
    <form id="category-modal-form" class="form-grid">
      <div class="field-group">
        <label class="field-label" for="cat-name-input">Topic Name *</label>
        <input type="text" id="cat-name-input" class="input" required value="${escapeHtml(existing?.name || '')}">
      </div>
      <div class="field-group">
        <label class="field-label" for="cat-order-input">Display Order</label>
        <input type="number" id="cat-order-input" class="input" min="1" value="${escapeHtml(existing?.order || nextOrder)}">
      </div>
      <div class="field-group form-span-full">
        <label class="field-label" for="cat-desc-input">Description</label>
        <textarea id="cat-desc-input" class="textarea">${escapeHtml(existing?.description || '')}</textarea>
      </div>
    </form>
  `;

  actions.openModal({
    title: isNew ? 'Add New Topic' : `Edit Topic: ${existing.name}`,
    bodyHtml,
    footerHtml: `
      <button type="button" class="btn btn--secondary" data-modal-cancel>Cancel</button>
      <button type="submit" form="category-modal-form" class="btn btn--primary">${isNew ? 'Create Topic' : 'Save Changes'}</button>
    `,
    onBind: (modalEl) => {
      modalEl.querySelector('[data-modal-cancel]').addEventListener('click', actions.closeModal);
      modalEl.querySelector('#category-modal-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = modalEl.querySelector('#cat-name-input').value.trim();
        if (!name) return;
        const order = parseInt(modalEl.querySelector('#cat-order-input').value, 10) || nextOrder;
        const description = modalEl.querySelector('#cat-desc-input').value.trim();

        const slug =
          existing?.id ||
          `${name
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '')}-${Date.now().toString(36).slice(-4)}`;

        await saveCategory({
          id: slug,
          name,
          order,
          description,
          isNew,
        });

        await actions.refreshData();
        actions.closeModal();
        actions.toast(isNew ? `Created topic "${name}".` : `Updated topic "${name}".`);
        actions.renderCurrentRoute();
      });
    },
  });
}
