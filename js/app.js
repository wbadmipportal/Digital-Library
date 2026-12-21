/**
 * WBADMIP Digital Knowledge Portal – Application Entry, Auth Session & Router
 * ---------------------------------------------------------------------------
 */

import { apiFetch, ensureCsrfToken } from './api.js';
import { isStaticMode, restoreSpaRedirect, routeUrl, stripBasePath } from './config.js';
import {
  hasFullContentAccess,
  isSuperAdminVerified,
  renderActivateTokenView,
  show2faModal,
  showChangePasswordModal,
  showLoginModal,
  showRequestAccessModal,
} from './auth.js';
import {
  fetchSessionState,
  initStorage,
  listCategories,
  listContentTypes,
  listDocuments,
  listPublicSocialChannels,
} from './storage.js';
import { isPendingStatus, renderDashboardView } from './dashboard.js';
import {
  renderCategoriesView,
  renderDocumentDetailView,
  renderLibraryView,
  renderPendingReviewView,
  showCategoryModal,
} from './documents.js';
import { renderSubmissionsView, showEditDocumentModal } from './upload.js';
import { renderSuperAdminView } from './superadmin.js';
import { renderMediaYouTubeGalleryView, renderMediaYouTubePlayerView } from './media.js';
import { renderMediaBlogView, renderMediaFacebookView, renderMediaTwitterView } from './social.js';
import { renderWbadmipOfficialView } from './wbadmip-official.js';
import { renderMatriShaktiArticleView } from './matri-shakti.js';
import { renderWuaTransparencyArticleView } from './wua-transparency.js';
import { renderPondWaterQualityArticleView } from './pond-water-quality.js';
import { renderVermicompostArticleView } from './vermicompost.js';
import { renderNurserySeedlingArticleView } from './nursery-seedling.js';
import { renderWuaCorpusFundArticleView } from './wua-corpus-fund.js';
import { renderWuaRolesArticleView } from './wua-roles.js';
import { renderSmcCheckDamsArticleView } from './smc-check-dams.js';
import { renderDamBreachArticleView } from './dam-breach.js';
import { renderDamSafetyTocArticleView } from './dam-safety-toc.js';
import { renderAdarshiAssArticleView } from './adarshi-ass.js';
import { renderVermicompostPrepArticleView } from './vermicompost-prep.js';
import { renderPangasiusCultureArticleView } from './pangasius-culture.js';
import { renderSchemeMaintenanceArticleView } from './scheme-maintenance.js';
import { renderWuaStoriesArticleView } from './wua-stories.js';
import { renderWuaInstitutionalArticleView } from './wua-institutional.js';
import { renderWuaMaldaArticleView } from './wua-malda.js';
import { renderWuaTrainingManualArticleView } from './wua-training-manual.js';
import { renderFishPondFarmingArticleView } from './fish-pond-farming.js';
import { renderWuaMonthlyProgressArticleView } from './wua-monthly-progress.js';
import { renderGaldaChingriArticleView } from './galda-chingri.js';
import { renderHomemadeFishFeedArticleView } from './homemade-fish-feed.js';
import { renderWuaSustainabilityArticleView } from './wua-sustainability.js';
import { renderWuaAuditRenewalArticleView } from './wua-audit-renewal.js';
import { renderDamBreachPaperArticleView } from './dam-breach-paper.js';
import { renderPhotoGalleryView } from './gallery.js';
import { collectArticleImages, openImageLightbox } from './lightbox.js';
import { mountArticleLanguageToolbar } from './language-switcher.js';
import { initKnowledgeAssistant, refreshKnowledgeAssistantData, refreshKnowledgeAssistantLanguage } from './assistant.js';
import { highlightPortalKeywords } from './highlighter.js';
import { destroyPerspectiveGallery } from './perspective-gallery.js';
import { destroyActiveViewer } from './viewer.js';
import { escapeHtml } from './filters.js';
import {
  applyDomTranslations,
  ensureTranslationCorpusLoaded,
  getPortalLanguage,
  onPortalLanguageChange,
  setPortalLanguage,
  t,
  translateRenderedContainer,
} from './i18n.js';

const appViewEl = document.getElementById('app-view');
const govAuthBarEl = document.getElementById('gov-auth-bar');
const pendingBadgeEl = document.getElementById('nav-pending-badge');
const navSubmissionsEl = document.getElementById('nav-submissions-link');
const navPendingEl = document.getElementById('nav-pending-link');
const navSuperAdminEl = document.getElementById('nav-superadmin-link');
const headerSearchForm = document.getElementById('header-search-form');
const headerSearchInput = document.getElementById('header-search-input');
const navToggleBtn = document.getElementById('nav-toggle');
const primaryNavEl = document.getElementById('primary-nav');

const modalBackdropEl = document.getElementById('modal-backdrop');
const modalDialogEl = document.getElementById('modal-dialog');
const modalTitleEl = document.getElementById('modal-title');
const modalBodyEl = document.getElementById('modal-body');
const modalFooterEl = document.getElementById('modal-footer');
const modalCloseBtn = document.getElementById('modal-close');
const toastRegionEl = document.getElementById('toast-region');

let activeModalCloseHook = null;

const state = {
  auth: {
    authenticated: false,
    user: null,
    two_factor_required: false,
    totp_setup_required: false,
    two_factor_verified: false,
  },
  documents: [],
  categories: [],
  contentTypes: [],
  libraryFilter: {
    query: '',
    categoryId: 'all',
    contentType: 'all',
    contentTypes: null,
    fileType: 'all',
    language: 'all',
    sortBy: 'date-desc',
  },
};

function showToast(message, isError = false) {
  const toast = document.createElement('div');
  toast.className = `toast ${isError ? 'toast--error' : ''}`;
  toast.textContent = message;
  toastRegionEl.appendChild(toast);
  setTimeout(() => toast.remove(), 4200);
}

function openModal({ title, bodyHtml, footerHtml = '', onBind = null, onClose = null }) {
  const modalTmp = document.createElement('div');
  modalTmp.innerHTML = bodyHtml || '';
  const modalImg = modalTmp.querySelector('.ms-modal-img-wrap img');
  if (modalImg && modalImg.getAttribute('src')) {
    const clickedSrc = modalImg.getAttribute('src');
    const articleImgs = collectArticleImages(appViewEl);
    const caption = modalTmp.querySelector('p')?.textContent?.trim() || '';
    const idx = articleImgs.findIndex((x) => x.src === clickedSrc);
    const images =
      idx >= 0
        ? articleImgs
        : [{ src: clickedSrc, title: title || modalImg.getAttribute('alt') || 'Image Preview', caption }];
    openImageLightbox({ images, initialIndex: Math.max(0, idx) });
    return;
  }

  modalTitleEl.textContent = title;
  modalBodyEl.innerHTML = bodyHtml;
  modalFooterEl.innerHTML = footerHtml;
  activeModalCloseHook = onClose;
  modalBackdropEl.hidden = false;
  if (onBind) onBind(modalDialogEl);
}

function closeModal() {
  modalBackdropEl.hidden = true;
  if (typeof activeModalCloseHook === 'function') {
    activeModalCloseHook();
    activeModalCloseHook = null;
  }
  modalBodyEl.innerHTML = '';
  modalFooterEl.innerHTML = '';
}

function confirmAction({ title, message, confirmLabel = 'Confirm', onConfirm }) {
  openModal({
    title,
    bodyHtml: `<p style="margin:0; color:var(--ink-secondary);">${escapeHtml(message)}</p>`,
    footerHtml: `
      <button type="button" class="btn btn--secondary" data-confirm-cancel>Cancel</button>
      <button type="button" class="btn btn--danger" data-confirm-ok>${escapeHtml(confirmLabel)}</button>
    `,
    onBind: (modalEl) => {
      modalEl.querySelector('[data-confirm-cancel]').addEventListener('click', closeModal);
      modalEl.querySelector('[data-confirm-ok]').addEventListener('click', async () => {
        closeModal();
        await onConfirm();
      });
    },
  });
}

function renderAuthHeaderBar() {
  const auth = state.auth;
  const isAdmin = isSuperAdminVerified(auth);
  const lang = getPortalLanguage();

  if (navSubmissionsEl) navSubmissionsEl.hidden = !isAdmin;
  if (navPendingEl) navPendingEl.hidden = !isAdmin;
  if (navSuperAdminEl) navSuperAdminEl.hidden = !isAdmin;

  if (!govAuthBarEl) return;

  if (auth.staticReadOnly || isStaticMode()) {
    govAuthBarEl.innerHTML = `
      <span class="phase-pill">${escapeHtml(t('gov.publicPill', lang))}</span>
    `;
    return;
  }

  if (auth.authenticated && auth.user && auth.user.role === 'super_admin') {
    govAuthBarEl.innerHTML = `
      <span class="phase-pill">${escapeHtml(t('gov.adminPill', lang))}: ${escapeHtml(auth.user.user_id)}</span>
      ${
        auth.two_factor_required
          ? `<button type="button" class="auth-chip-btn auth-chip-btn--primary" id="hdr-2fa-btn">Complete 2FA</button>`
          : ''
      }
      <button type="button" class="auth-chip-btn" id="hdr-pw-btn">Change Password</button>
      <button type="button" class="auth-chip-btn" id="hdr-logout-btn">${escapeHtml(t('gov.signout', lang))}</button>
    `;
    const btn2fa = govAuthBarEl.querySelector('#hdr-2fa-btn');
    if (btn2fa) {
      btn2fa.addEventListener('click', () => show2faModal(state, actions, Boolean(auth.totp_setup_required)));
    }
    govAuthBarEl.querySelector('#hdr-pw-btn').addEventListener('click', () => showChangePasswordModal(actions));
    govAuthBarEl.querySelector('#hdr-logout-btn').addEventListener('click', () => actions.logout());
  } else {
    govAuthBarEl.innerHTML = `
      <span class="phase-pill">${escapeHtml(t('gov.publicPill', lang))}</span>
      <button type="button" class="auth-chip-btn auth-chip-btn--primary" id="hdr-signin-btn">${escapeHtml(t('gov.signin', lang))}</button>
    `;
    govAuthBarEl.querySelector('#hdr-signin-btn').addEventListener('click', () => showLoginModal(state, actions));
  }
}

async function refreshAuth() {
  state.auth = await fetchSessionState();
  renderAuthHeaderBar();
  return state.auth;
}

async function refreshData() {
  const [docs, cats, cts] = await Promise.all([
    listDocuments(state.auth),
    listCategories(),
    listContentTypes().catch(() => []),
  ]);
  state.documents = docs;
  state.categories = cats;
  state.contentTypes = cts;

  const pendingCount = isSuperAdminVerified(state.auth)
    ? docs.filter((d) => isPendingStatus(d.status)).length
    : 0;
  pendingBadgeEl.textContent = String(pendingCount);
  pendingBadgeEl.style.display = pendingCount > 0 ? 'inline-flex' : 'none';
  refreshKnowledgeAssistantData(state);
}

function parseRoute() {
  const pathClean = stripBasePath(window.location.pathname || '/');
  const rawHash = window.location.hash.replace(/^#/, '');

  if (pathClean && pathClean !== '/' && pathClean !== '/dashboard') {
    if (pathClean === '/library') {
      return { name: 'library' };
    }
    if (pathClean === '/categories' || pathClean === '/topics') {
      return { name: 'categories' };
    }
    if (pathClean.startsWith('/topic/')) {
      const topicSlug = decodeURIComponent(pathClean.slice('/topic/'.length));
      return { name: 'topic', categoryId: topicSlug || 'all' };
    }
    if (pathClean.startsWith('/document/')) {
      return { name: 'document', docId: decodeURIComponent(pathClean.slice('/document/'.length)) };
    }
    if (pathClean === '/pending' || pathClean === '/submissions' || pathClean === '/superadmin') {
      return { name: pathClean.slice(1) };
    }
    if (pathClean === '/activate') {
      const params = new URLSearchParams(window.location.search || '');
      return { name: 'activate', token: params.get('token') || '' };
    }
    if (pathClean === '/wbadmip') {
      return { name: 'wbadmip' };
    }
    if (pathClean === '/gallery') {
      return { name: 'gallery' };
    }
    if (pathClean === '/media/youtube') {
      return { name: 'media-youtube' };
    }
    if (pathClean.startsWith('/media/youtube/')) {
      const vid = decodeURIComponent(pathClean.slice('/media/youtube/'.length));
      if (vid) return { name: 'media-youtube-player', videoId: vid };
    }
    if (pathClean === '/media/blog') {
      return { name: 'media-blog' };
    }
    if (pathClean === '/media/facebook') {
      return { name: 'media-facebook' };
    }
    if (pathClean === '/media/x' || pathClean === '/media/twitter') {
      return { name: 'media-x' };
    }
    if (pathClean === '/knowledge/matri-shakti') {
      return { name: 'matri-shakti' };
    }
    if (pathClean === '/knowledge/wua-transparency') {
      return { name: 'wua-transparency' };
    }
    if (pathClean === '/knowledge/pond-water-quality') {
      return { name: 'pond-water-quality' };
    }
    if (pathClean === '/knowledge/vermicompost') {
      return { name: 'vermicompost' };
    }
    if (pathClean === '/knowledge/nursery-seedling') {
      return { name: 'nursery-seedling' };
    }
    if (pathClean === '/knowledge/wua-corpus-fund') {
      return { name: 'wua-corpus-fund' };
    }
    if (pathClean === '/knowledge/wua-roles') {
      return { name: 'wua-roles' };
    }
    if (pathClean === '/knowledge/smc-check-dams') {
      return { name: 'smc-check-dams' };
    }
    if (pathClean === '/knowledge/dam-breach') {
      return { name: 'dam-breach' };
    }
    if (pathClean === '/knowledge/dam-safety-toc') {
      return { name: 'dam-safety-toc' };
    }
    if (pathClean === '/knowledge/adarshi-ass') {
      return { name: 'adarshi-ass' };
    }
    if (pathClean === '/knowledge/vermicompost-preparation') {
      return { name: 'vermicompost-preparation' };
    }
    if (pathClean === '/knowledge/pangasius-culture') {
      return { name: 'pangasius-culture' };
    }
    if (pathClean === '/knowledge/scheme-maintenance') {
      return { name: 'scheme-maintenance' };
    }
    if (pathClean === '/knowledge/wua-stories') {
      return { name: 'wua-stories' };
    }
    if (pathClean === '/knowledge/wua-institutional') {
      return { name: 'wua-institutional' };
    }
    if (pathClean === '/knowledge/wua-malda') {
      return { name: 'wua-malda' };
    }
    if (pathClean === '/knowledge/wua-training-manual') {
      return { name: 'wua-training-manual' };
    }
    if (pathClean === '/knowledge/fish-pond-farming') {
      return { name: 'fish-pond-farming' };
    }
    if (pathClean === '/knowledge/wua-monthly-progress') {
      return { name: 'wua-monthly-progress' };
    }
    if (pathClean === '/knowledge/galda-chingri') {
      return { name: 'galda-chingri' };
    }
    if (pathClean === '/knowledge/homemade-fish-feed') {
      return { name: 'homemade-fish-feed' };
    }
    if (pathClean === '/knowledge/wua-sustainability') {
      return { name: 'wua-sustainability' };
    }
    if (pathClean === '/knowledge/wua-audit-renewal') {
      return { name: 'wua-audit-renewal' };
    }
    if (pathClean === '/knowledge/dam-breach-paper') {
      return { name: 'dam-breach-paper' };
    }
  }

  const raw = rawHash || 'dashboard';
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');

  if (pathPart === 'gallery') {
    return { name: 'gallery' };
  }
  if (pathPart === 'wbadmip') {
    return { name: 'wbadmip' };
  }
  if (pathPart === 'knowledge/matri-shakti') {
    return { name: 'matri-shakti' };
  }
  if (pathPart === 'knowledge/wua-transparency') {
    return { name: 'wua-transparency' };
  }
  if (pathPart === 'knowledge/pond-water-quality') {
    return { name: 'pond-water-quality' };
  }
  if (pathPart === 'knowledge/vermicompost') {
    return { name: 'vermicompost' };
  }
  if (pathPart === 'knowledge/nursery-seedling') {
    return { name: 'nursery-seedling' };
  }
  if (pathPart === 'knowledge/wua-corpus-fund') {
    return { name: 'wua-corpus-fund' };
  }
  if (pathPart === 'knowledge/wua-roles') {
    return { name: 'wua-roles' };
  }
  if (pathPart === 'knowledge/smc-check-dams') {
    return { name: 'smc-check-dams' };
  }
  if (pathPart === 'knowledge/dam-breach') {
    return { name: 'dam-breach' };
  }
  if (pathPart === 'knowledge/dam-safety-toc') {
    return { name: 'dam-safety-toc' };
  }
  if (pathPart === 'knowledge/adarshi-ass') {
    return { name: 'adarshi-ass' };
  }
  if (pathPart === 'knowledge/vermicompost-preparation') {
    return { name: 'vermicompost-preparation' };
  }
  if (pathPart === 'knowledge/pangasius-culture') {
    return { name: 'pangasius-culture' };
  }
  if (pathPart === 'knowledge/scheme-maintenance') {
    return { name: 'scheme-maintenance' };
  }
  if (pathPart === 'knowledge/wua-stories') {
    return { name: 'wua-stories' };
  }
  if (pathPart === 'knowledge/wua-institutional') {
    return { name: 'wua-institutional' };
  }
  if (pathPart === 'knowledge/wua-malda') {
    return { name: 'wua-malda' };
  }
  if (pathPart === 'knowledge/wua-training-manual') {
    return { name: 'wua-training-manual' };
  }
  if (pathPart === 'knowledge/fish-pond-farming') {
    return { name: 'fish-pond-farming' };
  }
  if (pathPart === 'knowledge/wua-monthly-progress') {
    return { name: 'wua-monthly-progress' };
  }
  if (pathPart === 'knowledge/galda-chingri') {
    return { name: 'galda-chingri' };
  }
  if (pathPart === 'knowledge/homemade-fish-feed') {
    return { name: 'homemade-fish-feed' };
  }
  if (pathPart === 'knowledge/wua-sustainability') {
    return { name: 'wua-sustainability' };
  }
  if (pathPart === 'knowledge/wua-audit-renewal') {
    return { name: 'wua-audit-renewal' };
  }
  if (pathPart === 'knowledge/dam-breach-paper') {
    return { name: 'dam-breach-paper' };
  }
  if (pathPart === 'media/youtube') {
    return { name: 'media-youtube' };
  }
  if (pathPart.startsWith('media/youtube/')) {
    return { name: 'media-youtube-player', videoId: decodeURIComponent(pathPart.slice('media/youtube/'.length)) };
  }
  if (pathPart === 'media/blog') {
    return { name: 'media-blog' };
  }
  if (pathPart === 'media/facebook') {
    return { name: 'media-facebook' };
  }
  if (pathPart === 'media/x' || pathPart === 'media/twitter') {
    return { name: 'media-x' };
  }
  if (pathPart.startsWith('topic/')) {
    const topicSlug = decodeURIComponent(pathPart.slice('topic/'.length));
    return { name: 'topic', categoryId: topicSlug || 'all' };
  }
  if (pathPart.startsWith('document/')) {
    return { name: 'document', docId: decodeURIComponent(pathPart.slice('document/'.length)) };
  }
  if (pathPart === 'activate') {
    return { name: 'activate', token: params.get('token') || '' };
  }
  if (pathPart === 'admin') {
    return { name: isSuperAdminVerified(state.auth) ? 'superadmin' : 'submissions' };
  }
  if (
    ['dashboard', 'library', 'categories', 'pending', 'submissions', 'superadmin'].includes(
      pathPart
    )
  ) {
    return { name: pathPart };
  }
  return { name: 'dashboard' };
}

function updateActiveNav(routeName) {
  const isMediaRoute = [
    'gallery',
    'media-youtube',
    'media-youtube-player',
    'media-blog',
    'media-facebook',
    'media-x',
  ].includes(routeName);
  document.querySelectorAll('.primary-nav .nav-link').forEach((link) => {
    const target = link.getAttribute('data-route');
    const isActive =
      target === routeName ||
      ((routeName === 'document' ||
        routeName === 'topic' ||
        routeName === 'matri-shakti' ||
        routeName === 'wua-transparency' ||
        routeName === 'pond-water-quality' ||
        routeName === 'vermicompost' ||
        routeName === 'nursery-seedling' ||
        routeName === 'wua-corpus-fund' ||
        routeName === 'wua-roles' ||
        routeName === 'smc-check-dams' ||
        routeName === 'dam-breach' ||
        routeName === 'dam-safety-toc' ||
        routeName === 'adarshi-ass' ||
        routeName === 'vermicompost-preparation' ||
        routeName === 'pangasius-culture' ||
        routeName === 'scheme-maintenance' ||
        routeName === 'wua-stories' ||
        routeName === 'wua-institutional' ||
        routeName === 'wua-malda' ||
        routeName === 'wua-training-manual' ||
        routeName === 'fish-pond-farming' ||
        routeName === 'wua-monthly-progress' ||
        routeName === 'galda-chingri' ||
        routeName === 'homemade-fish-feed' ||
        routeName === 'wua-sustainability' ||
        routeName === 'wua-audit-renewal' ||
        routeName === 'dam-breach-paper') &&
        target === 'library') ||
      (target === 'media-centre' && isMediaRoute);
    link.classList.toggle('is-active', isActive);
  });
  const mediaMenu = document.getElementById('nav-media-menu');
  const mediaToggle = document.getElementById('nav-media-toggle');
  if (mediaMenu) mediaMenu.hidden = true;
  if (mediaToggle) mediaToggle.setAttribute('aria-expanded', 'false');
  primaryNavEl.classList.remove('is-open');
  navToggleBtn.setAttribute('aria-expanded', 'false');
}

const actions = {
  refreshAuth,
  refreshData,
  toast: showToast,
  openModal,
  closeModal,
  confirmAction,
  renderCurrentRoute,
  openLogin: () => showLoginModal(state, actions),
  openRequestAccess: () => showRequestAccessModal(actions),
  logout: async () => {
    try {
      await apiFetch('/api/auth/logout/', { method: 'POST' });
    } catch (_) {
      // Ignore
    }
    await refreshAuth();
    await refreshData();
    initKnowledgeAssistant(state, actions);
    await renderCurrentRoute();
    showToast('Signed out securely.');
  },
  navigateToDashboard: () => {
    const dest = routeUrl('/');
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToCategories: () => {
    const dest = routeUrl('/topics');
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToDocument: (docId) => {
    if (!docId) return;
    const dest = routeUrl(`/document/${encodeURIComponent(docId)}`);
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToLibrary: (patch = {}) => {
    state.libraryFilter = {
      ...state.libraryFilter,
      query: '',
      language: 'all',
      fileType: 'all',
      ...patch,
    };
    const dest = routeUrl('/library');
    if (window.location.pathname === dest && !window.location.hash) {
      renderCurrentRoute();
    } else {
      window.history.pushState({}, '', dest);
      renderCurrentRoute();
    }
  },
  navigateToTopic: (categoryId) => {
    state.libraryFilter = {
      ...state.libraryFilter,
      query: '',
      categoryId: categoryId || 'all',
      contentType: 'all',
      contentTypes: null,
      fileType: 'all',
      language: 'all',
    };
    const nextPath = categoryId && categoryId !== 'all' ? `/topic/${encodeURIComponent(categoryId)}` : '/library';
    const dest = routeUrl(nextPath);
    if (window.location.pathname === dest && !window.location.hash) {
      renderCurrentRoute();
    } else {
      window.history.pushState({}, '', dest);
      renderCurrentRoute();
    }
  },
  navigateToCanonicalResource: (canonicalPath) => {
    if (!canonicalPath) return;
    const dest = routeUrl(canonicalPath);
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  updateLibraryFilter: (patch) => {
    state.libraryFilter = { ...state.libraryFilter, ...patch };
    if (stripBasePath(window.location.pathname).startsWith('/topic/') || window.location.hash.startsWith('#topic/')) {
      window.history.replaceState({}, '', routeUrl('/library'));
    }
    renderCurrentRoute();
  },
  navigateToGallery: () => {
    const dest = routeUrl('/gallery');
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToMediaGallery: () => {
    const dest = routeUrl('/media/youtube');
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToMediaVideo: (videoId) => {
    const dest = routeUrl(`/media/youtube/${encodeURIComponent(videoId)}`);
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToSocialChannel: (slug) => {
    const clean = slug === 'twitter' ? 'x' : slug;
    const dest = routeUrl(`/media/${encodeURIComponent(clean)}`);
    if (window.location.pathname !== dest || window.location.hash) {
      window.history.pushState({}, '', dest);
    }
    renderCurrentRoute();
  },
  navigateToMatriShakti: () => actions.navigateToCanonicalResource('/knowledge/matri-shakti'),
  navigateToWuaTransparency: () => actions.navigateToCanonicalResource('/knowledge/wua-transparency'),
  navigateToPondWaterQuality: () => actions.navigateToCanonicalResource('/knowledge/pond-water-quality'),
  navigateToVermicompost: () => actions.navigateToCanonicalResource('/knowledge/vermicompost'),
  navigateToNurserySeedling: () => actions.navigateToCanonicalResource('/knowledge/nursery-seedling'),
  navigateToWuaCorpusFund: () => actions.navigateToCanonicalResource('/knowledge/wua-corpus-fund'),
  navigateToWuaRoles: () => actions.navigateToCanonicalResource('/knowledge/wua-roles'),
  navigateToSmcCheckDams: () => actions.navigateToCanonicalResource('/knowledge/smc-check-dams'),
  navigateToDamBreach: () => actions.navigateToCanonicalResource('/knowledge/dam-breach'),
  navigateToDamSafetyToc: () => actions.navigateToCanonicalResource('/knowledge/dam-safety-toc'),
  navigateToAdarshiAss: () => actions.navigateToCanonicalResource('/knowledge/adarshi-ass'),
  navigateToVermicompostPrep: () => actions.navigateToCanonicalResource('/knowledge/vermicompost-preparation'),
  navigateToPangasiusCulture: () => actions.navigateToCanonicalResource('/knowledge/pangasius-culture'),
  navigateToSchemeMaintenance: () => actions.navigateToCanonicalResource('/knowledge/scheme-maintenance'),
  navigateToWuaStories: () => actions.navigateToCanonicalResource('/knowledge/wua-stories'),
  navigateToWuaInstitutional: () => actions.navigateToCanonicalResource('/knowledge/wua-institutional'),
  navigateToWuaMalda: () => actions.navigateToCanonicalResource('/knowledge/wua-malda'),
  navigateToWuaTrainingManual: () => actions.navigateToCanonicalResource('/knowledge/wua-training-manual'),
  navigateToFishPondFarming: () => actions.navigateToCanonicalResource('/knowledge/fish-pond-farming'),
  navigateToWuaMonthlyProgress: () => actions.navigateToCanonicalResource('/knowledge/wua-monthly-progress'),
  navigateToGaldaChingri: () => actions.navigateToCanonicalResource('/knowledge/galda-chingri'),
  navigateToHomemadeFishFeed: () => actions.navigateToCanonicalResource('/knowledge/homemade-fish-feed'),
  navigateToWbadmip: () => actions.navigateToCanonicalResource('/wbadmip'),
  openCategoryModal: (categoryId) => showCategoryModal(categoryId, state, actions),
  openEditDocumentModal: (docId) => showEditDocumentModal(docId, state, actions),
};

async function renderCurrentRoute(options = {}) {
  destroyActiveViewer();
  destroyPerspectiveGallery();
  state.language = getPortalLanguage();
  if (state.language !== 'en') {
    await ensureTranslationCorpusLoaded(state.language);
  }
  const route = parseRoute();
  updateActiveNav(route.name);

  if (route.name === 'dashboard') {
    renderDashboardView(appViewEl, state, actions);
  } else if (route.name === 'wbadmip') {
    renderWbadmipOfficialView(appViewEl, state, actions);
  } else if (route.name === 'library') {
    renderLibraryView(appViewEl, state, actions);
  } else if (route.name === 'topic') {
    state.libraryFilter = {
      ...state.libraryFilter,
      query: '',
      categoryId: route.categoryId || 'all',
      contentType: 'all',
      contentTypes: null,
      fileType: 'all',
      language: 'all',
    };
    renderLibraryView(appViewEl, state, actions);
  } else if (route.name === 'categories') {
    renderCategoriesView(appViewEl, state, actions);
  } else if (route.name === 'gallery') {
    await renderPhotoGalleryView(appViewEl, state, actions);
  } else if (route.name === 'media-youtube') {
    await renderMediaYouTubeGalleryView(appViewEl, state, actions);
  } else if (route.name === 'media-youtube-player') {
    await renderMediaYouTubePlayerView(appViewEl, route.videoId, state, actions);
  } else if (route.name === 'media-blog') {
    await renderMediaBlogView(appViewEl, state, actions);
  } else if (route.name === 'media-facebook') {
    await renderMediaFacebookView(appViewEl, state, actions);
  } else if (route.name === 'media-x') {
    await renderMediaTwitterView(appViewEl, state, actions);
  } else if (route.name === 'matri-shakti') {
    renderMatriShaktiArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-transparency') {
    renderWuaTransparencyArticleView(appViewEl, state, actions);
  } else if (route.name === 'pond-water-quality') {
    renderPondWaterQualityArticleView(appViewEl, state, actions);
  } else if (route.name === 'vermicompost') {
    renderVermicompostArticleView(appViewEl, state, actions);
  } else if (route.name === 'nursery-seedling') {
    renderNurserySeedlingArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-corpus-fund') {
    renderWuaCorpusFundArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-roles') {
    renderWuaRolesArticleView(appViewEl, state, actions);
  } else if (route.name === 'smc-check-dams') {
    await renderSmcCheckDamsArticleView(appViewEl, state, actions);
  } else if (route.name === 'dam-breach') {
    await renderDamBreachArticleView(appViewEl, state, actions);
  } else if (route.name === 'dam-safety-toc') {
    await renderDamSafetyTocArticleView(appViewEl, state, actions);
  } else if (route.name === 'adarshi-ass') {
    await renderAdarshiAssArticleView(appViewEl, state, actions);
  } else if (route.name === 'vermicompost-preparation') {
    await renderVermicompostPrepArticleView(appViewEl, state, actions);
  } else if (route.name === 'pangasius-culture') {
    await renderPangasiusCultureArticleView(appViewEl, state, actions);
  } else if (route.name === 'scheme-maintenance') {
    await renderSchemeMaintenanceArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-stories') {
    await renderWuaStoriesArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-institutional') {
    await renderWuaInstitutionalArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-malda') {
    await renderWuaMaldaArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-training-manual') {
    await renderWuaTrainingManualArticleView(appViewEl, state, actions);
  } else if (route.name === 'fish-pond-farming') {
    await renderFishPondFarmingArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-monthly-progress') {
    await renderWuaMonthlyProgressArticleView(appViewEl, state, actions);
  } else if (route.name === 'galda-chingri') {
    await renderGaldaChingriArticleView(appViewEl, state, actions);
  } else if (route.name === 'homemade-fish-feed') {
    await renderHomemadeFishFeedArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-sustainability') {
    renderWuaSustainabilityArticleView(appViewEl, state, actions);
  } else if (route.name === 'wua-audit-renewal') {
    await renderWuaAuditRenewalArticleView(appViewEl, state, actions);
  } else if (route.name === 'dam-breach-paper') {
    await renderDamBreachPaperArticleView(appViewEl, state, actions);
  } else if (route.name === 'pending' || route.name === 'submissions' || route.name === 'superadmin' || route.name === 'activate') {
    if (isStaticMode()) {
      appViewEl.innerHTML = `
        <div class="empty-state">
          <h3>Read-Only Static Digital Library</h3>
          <p>Document uploads, approval workflows, Super Admin console, and 2FA authentication require a live Django + PostgreSQL backend.</p>
          <a href="#library" class="btn btn--primary" style="margin-top:0.75rem;">Browse Public Library</a>
        </div>
      `;
    } else if (route.name === 'pending') {
      await renderPendingReviewView(appViewEl, state, actions);
    } else if (route.name === 'submissions') {
      await renderSubmissionsView(appViewEl, state, actions);
    } else if (route.name === 'superadmin') {
      await renderSuperAdminView(appViewEl, state, actions);
    } else {
      renderActivateTokenView(appViewEl, route.token, state, actions);
    }
  } else if (route.name === 'document') {
    await renderDocumentDetailView(appViewEl, route.docId, state, actions);
  }

  if (state.language !== 'en') {
    translateRenderedContainer(appViewEl, state.language);
  }
  mountArticleLanguageToolbar(appViewEl, state, route.name);
  highlightPortalKeywords(appViewEl);

  if (route.name !== 'media-youtube' && !options?.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function hydrateShellRouteLinks() {
  const brandLink = document.querySelector('.brand');
  if (brandLink) brandLink.setAttribute('href', routeUrl('/'));
  const routeMap = {
    dashboard: '/',
    library: '/library',
    categories: '/topics',
    wbadmip: '/wbadmip',
    submissions: '/submissions',
    pending: '/pending',
    superadmin: '/superadmin',
  };
  document.querySelectorAll('.primary-nav a[data-route]').forEach((a) => {
    const r = a.getAttribute('data-route');
    if (routeMap[r]) a.setAttribute('href', routeUrl(routeMap[r]));
  });
  document.querySelectorAll('[data-media-nav]').forEach((a) => {
    const m = a.getAttribute('data-media-nav');
    if (m === 'gallery') a.setAttribute('href', routeUrl('/gallery'));
    else if (m) a.setAttribute('href', routeUrl(`/media/${m === 'twitter' ? 'x' : m}`));
  });
  document.querySelectorAll('[data-footer-route]').forEach((a) => {
    const r = a.getAttribute('data-footer-route');
    if (r) a.setAttribute('href', routeUrl(r));
  });
  document.querySelectorAll('[data-footer-topic]').forEach((a) => {
    const tId = a.getAttribute('data-footer-topic');
    if (tId) a.setAttribute('href', routeUrl(`/topic/${encodeURIComponent(tId)}`));
  });
}

function bindGlobalEvents() {
  hydrateShellRouteLinks();
  window.addEventListener('hashchange', renderCurrentRoute);
  window.addEventListener('popstate', renderCurrentRoute);

  const headerLangSelect = document.getElementById('header-lang-select');
  if (headerLangSelect) {
    headerLangSelect.value = getPortalLanguage();
    headerLangSelect.addEventListener('change', (e) => {
      setPortalLanguage(e.target.value);
    });
  }

  onPortalLanguageChange(() => {
    renderAuthHeaderBar();
    refreshKnowledgeAssistantLanguage();
    renderCurrentRoute({ preserveScroll: true });
  });

  const mediaToggle = document.getElementById('nav-media-toggle');
  const mediaMenu = document.getElementById('nav-media-menu');
  if (mediaToggle && mediaMenu) {
    mediaToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = mediaMenu.hidden;
      mediaMenu.hidden = !willOpen;
      mediaToggle.setAttribute('aria-expanded', String(willOpen));
    });
    const galLink = mediaMenu.querySelector('[data-media-nav="gallery"]');
    if (galLink) {
      galLink.addEventListener('click', (e) => {
        e.preventDefault();
        actions.navigateToGallery();
      });
    }
    const ytLink = mediaMenu.querySelector('[data-media-nav="youtube"]');
    if (ytLink) {
      ytLink.addEventListener('click', (e) => {
        e.preventDefault();
        actions.navigateToMediaGallery();
      });
    }
    mediaMenu.querySelectorAll('[data-social-platform]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        actions.navigateToSocialChannel(link.getAttribute('data-media-nav'));
      });
    });
    // Hide any unverified / admin-hidden social platforms from the public Media Centre menu
    listPublicSocialChannels()
      .then((resp) => {
        const visible = new Set((resp?.channels || []).map((c) => c.platform));
        mediaMenu.querySelectorAll('[data-social-platform]').forEach((el) => {
          const pf = el.getAttribute('data-social-platform');
          el.hidden = !visible.has(pf);
        });
      })
      .catch(() => {});
    document.addEventListener('click', (e) => {
      if (!mediaMenu.hidden && !mediaToggle.contains(e.target) && !mediaMenu.contains(e.target)) {
        mediaMenu.hidden = true;
        mediaToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const navWbadmipLink = document.getElementById('nav-wbadmip-link');
  if (navWbadmipLink) {
    navWbadmipLink.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWbadmip();
    });
  }

  // Global SPA clean-slash router interceptor (converts any #hash or subpath click into /route URLs)
  document.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.hasAttribute('download') || a.getAttribute('target') === '_blank') return;

    const rawHref = (a.getAttribute('href') || '').trim();
    if (!rawHref || rawHref.startsWith('http://') || rawHref.startsWith('https://') || rawHref.startsWith('mailto:')) {
      return;
    }

    let sub = '';
    if (rawHref.startsWith('#')) {
      sub = '/' + rawHref.slice(1);
    } else if (rawHref.startsWith('/#')) {
      sub = '/' + rawHref.slice(2);
    } else if (rawHref === './' || rawHref === '/') {
      sub = '/';
    } else if (rawHref.startsWith('./')) {
      sub = '/' + rawHref.slice(2);
    } else if (rawHref.startsWith('/')) {
      sub = stripBasePath(rawHref);
    } else {
      return;
    }

    const cleanSub = sub.replace(/\/+$/, '') || '/';
    if (cleanSub === '/' || cleanSub === '/dashboard') {
      e.preventDefault();
      actions.navigateToDashboard();
    } else if (cleanSub === '/library') {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: 'all', contentType: 'all', contentTypes: null, fileType: 'all' });
    } else if (cleanSub === '/categories' || cleanSub === '/topics') {
      e.preventDefault();
      actions.navigateToCategories();
    } else if (cleanSub.startsWith('/topic/')) {
      e.preventDefault();
      actions.navigateToTopic(decodeURIComponent(cleanSub.slice('/topic/'.length)));
    } else if (cleanSub.startsWith('/document/')) {
      e.preventDefault();
      actions.navigateToDocument(decodeURIComponent(cleanSub.slice('/document/'.length)));
    } else if (cleanSub === '/wbadmip') {
      e.preventDefault();
      actions.navigateToWbadmip();
    } else if (cleanSub === '/gallery') {
      e.preventDefault();
      actions.navigateToGallery();
    } else if (cleanSub === '/media/youtube') {
      e.preventDefault();
      actions.navigateToMediaGallery();
    } else if (cleanSub.startsWith('/media/youtube/')) {
      e.preventDefault();
      actions.navigateToMediaVideo(decodeURIComponent(cleanSub.slice('/media/youtube/'.length)));
    } else if (cleanSub.startsWith('/media/')) {
      e.preventDefault();
      actions.navigateToSocialChannel(cleanSub.slice('/media/'.length));
    } else if (cleanSub.startsWith('/knowledge/')) {
      e.preventDefault();
      actions.navigateToCanonicalResource(cleanSub);
    }
  });

  headerSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    actions.navigateToLibrary({
      query: headerSearchInput.value.trim(),
      categoryId: 'all',
      contentType: 'all',
      contentTypes: null,
      fileType: 'all',
    });
  });

  navToggleBtn.addEventListener('click', () => {
    const isOpen = primaryNavEl.classList.toggle('is-open');
    navToggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Footer navigation helpers
  document.querySelectorAll('[data-footer-topic]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToTopic(a.getAttribute('data-footer-topic'));
    });
  });

  document.querySelectorAll('[data-footer-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const target = a.getAttribute('data-footer-route');
      if (target === '/') actions.navigateToDashboard();
      else if (target === '/library') actions.navigateToLibrary();
      else if (target === '/topics') actions.navigateToCategories();
      else if (target === '/gallery') actions.navigateToGallery();
      else if (target === '/media/youtube') actions.navigateToMediaGallery();
      else if (target === '/wbadmip') actions.navigateToWbadmip();
    });
  });

  document.querySelectorAll('[data-footer-scroll]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
    const targetId = a.getAttribute('data-footer-scroll');
      window.history.replaceState({}, '', routeUrl('/'));
      renderCurrentRoute().then(() => {
        const target = document.getElementById(targetId);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdropEl.addEventListener('click', (e) => {
    if (e.target === modalBackdropEl) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdropEl.hidden) closeModal();
  });
}

async function bootstrap() {
  try {
    restoreSpaRedirect();
    applyDomTranslations(document);
    bindGlobalEvents();
    const initialLang = getPortalLanguage();
    await Promise.all([
      ensureCsrfToken(),
      initStorage(),
      initialLang !== 'en' ? ensureTranslationCorpusLoaded(initialLang) : Promise.resolve(),
    ]);
    await refreshAuth();
    await refreshData();
    initKnowledgeAssistant(state, actions);
    await renderCurrentRoute();

    if (state.auth.authenticated && state.auth.two_factor_required) {
      show2faModal(state, actions, Boolean(state.auth.totp_setup_required));
    }
  } catch (err) {
    console.error('Portal initialization failed:', err);
    appViewEl.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Start WBADMIP Portal</h3>
        <p>${escapeHtml(err.message)}</p>
        <p class="section-subtitle" style="margin-top:0.5rem;">
          ${
            isStaticMode()
              ? 'Check your network connection and verify that the static library JSON files in <code>data/</code> are accessible.'
              : 'Start the Django backend server via <code>Start-WBADMIP-Portal.bat</code> or <code>python manage.py runserver</code>.'
          }
        </p>
      </div>
    `;
  }
}

bootstrap();
