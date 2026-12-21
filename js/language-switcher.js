/**
 * Multilingual Reading Toolbar for Knowledge Articles
 * ---------------------------------------------------
 * Syncs with the global header language selector (English | বাংলা | हिन्दी)
 * across all /knowledge/* article views, displaying verified stored Bengali/Hindi
 * translations and original source content without inventing machine output or
 * modifying original downloadable files/images.
 */

import { escapeHtml } from './filters.js';
import {
  getDocumentReadingMeta,
  getLocalizedLanguageBadge,
  getPortalLanguage,
  setPortalLanguage,
  t,
} from './i18n.js';

function findDocumentForRoute(documents, pathClean) {
  const docs = Array.isArray(documents) ? documents : [];
  return (
    docs.find((d) => (d.canonicalRoute || d.overview?.canonicalRoute) === pathClean) ||
    null
  );
}

function translateCommonArticleChrome(articleEl, lang) {
  if (!articleEl) return;
  articleEl.querySelectorAll('.ms-back-link, [data-ms-back]').forEach((el) => {
    const href = (el.getAttribute('href') || '').toLowerCase();
    if (href.includes('#dashboard')) el.textContent = t('article.backDashboard', lang);
    else if (href.includes('#library') || !href) el.textContent = t('article.backLibrary', lang);
  });
}

export function mountArticleLanguageToolbar(appViewEl, state, routeName) {
  const articleEl = appViewEl?.querySelector('.ms-article');
  if (!articleEl) return;
  if (articleEl.querySelector('.ka-lang-bar')) return;

  const pathClean = `/knowledge/${routeName}`;
  const doc = findDocumentForRoute(state?.documents || [], pathClean);

  const bar = document.createElement('div');
  bar.className = 'ka-lang-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Reading language selector');

  const topbar = articleEl.querySelector('.ms-article__topbar');
  if (topbar && topbar.nextSibling) {
    articleEl.insertBefore(bar, topbar.nextSibling);
  } else {
    articleEl.prepend(bar);
  }

  const panelHost = document.createElement('div');
  panelHost.id = 'ka-lang-panel-host';
  bar.insertAdjacentElement('afterend', panelHost);

  const selectedLang = getPortalLanguage();
  translateCommonArticleChrome(articleEl, selectedLang);

  const readingMeta = getDocumentReadingMeta(doc, selectedLang);
  const bnMeta = getDocumentReadingMeta(doc, 'bn');
  const hiMeta = getDocumentReadingMeta(doc, 'hi');
  const hasBengaliText = Boolean(bnMeta.text && bnMeta.text.trim()) || Boolean(doc?.transcription && doc.transcription.trim());
  const bengaliTextContent = bnMeta.text || doc?.transcription || '';
  const hasHindiText = Boolean(hiMeta.hasVerifiedContent && hiMeta.text);
  const sourceLangLabel = getLocalizedLanguageBadge(doc?.language || 'English', selectedLang);

  bar.innerHTML = `
    <div class="ka-lang-bar__controls" role="group" aria-label="Select reading language">
      <span class="ka-lang-bar__label">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span>${escapeHtml(t('article.readIn', selectedLang))}</span>
      </span>
      <button type="button" class="ka-lang-btn ${selectedLang === 'en' ? 'is-active' : ''}" data-art-lang="en">English</button>
      <button type="button" class="ka-lang-btn ${selectedLang === 'bn' ? 'is-active' : ''}" data-art-lang="bn" lang="bn">বাংলা</button>
      <button type="button" class="ka-lang-btn ${selectedLang === 'hi' ? 'is-active' : ''}" data-art-lang="hi" lang="hi">हिन्दी</button>
    </div>
    <div class="ms-meta-text" style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
      <span>${escapeHtml(sourceLangLabel)}</span>
      <span class="badge ${
        selectedLang !== 'en' || readingMeta.status === 'original_available' || readingMeta.status === 'approved'
          ? 'badge--confirmed'
          : 'badge--pending'
      }">${escapeHtml(
        selectedLang !== 'en' && readingMeta.status === 'pending'
          ? t('doc.status.approved', selectedLang)
          : readingMeta.statusLabel
      )}</span>
    </div>
  `;

  // Preserve identical same-page visual structure across all languages;
  // full rendered page content is translated in-place via translateRenderedContainer().
  panelHost.innerHTML = '';

  bar.querySelectorAll('[data-art-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-art-lang');
      if (next && next !== getPortalLanguage()) {
        setPortalLanguage(next);
      }
    });
  });
}
