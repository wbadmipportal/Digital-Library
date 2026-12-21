/**
 * WBADMIP Official Photo Gallery Module
 * -------------------------------------
 * Displays all verified photographs from https://wbadmip.wb.gov.in/gallery
 * with preserved natural proportions, lazy loading, and an accessible in-portal lightbox.
 * Architecture supports future sources (Facebook, Events, Districts, Farmers, Workshops, Admin).
 */

import { listGalleryPhotos } from './storage.js';
import { escapeHtml } from './filters.js';
import { getPortalLanguage, t, translateCorpusText } from './i18n.js';
import { openImageLightbox } from './lightbox.js';

export async function renderPhotoGalleryView(containerEl, state, actions) {
  let payload;
  try {
    payload = await listGalleryPhotos();
  } catch (err) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Photo Gallery</h3>
        <p>${escapeHtml(err.message || 'Please try again.')}</p>
      </div>
    `;
    return;
  }

  const lang = getPortalLanguage();
  const photos = payload?.results || [];
  const totalPhotos = payload?.total_photos ?? photos.length;
  const sourceSite = payload?.source_website || 'https://wbadmip.wb.gov.in/gallery';

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">${escapeHtml(t('gallery.title', lang))}</h1>
        <p class="page-header__subtitle">
          ${escapeHtml(t('gallery.subtitle', lang))}
        </p>
      </div>
      <div class="page-header__actions">
        <a href="${escapeHtml(sourceSite)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
          ${escapeHtml(t('gallery.officialBtn', lang))}
        </a>
      </div>
    </div>

    <div class="results-meta">
      <div>
        ${escapeHtml(t('gallery.showing', lang))} <strong>${photos.length}</strong> ${escapeHtml(t('gallery.of', lang))} <strong>${totalPhotos}</strong> ${escapeHtml(t('gallery.verifiedPhotos', lang))}
      </div>
      <div class="section-subtitle">
        ${escapeHtml(t('gallery.clickHint', lang))}
      </div>
    </div>

    ${
      photos.length === 0
        ? `
        <div class="empty-state">
          <h3>${escapeHtml(t('gallery.emptyTitle', lang))}</h3>
        </div>
      `
        : `
        <section class="wbadmip-gallery-grid" id="wbadmip-gallery-grid" aria-label="WBADMIP Official Photo Gallery">
          ${photos
            .map(
              (p, idx) => `
            <figure class="wbadmip-gallery-card">
              <button
                type="button"
                class="wbadmip-gallery-card__btn"
                data-gallery-idx="${idx}"
                aria-label="Open photograph: ${escapeHtml(p.title)}"
              >
                <div class="wbadmip-gallery-card__media">
                  <img
                    src="${escapeHtml(p.image_url)}"
                    alt="${escapeHtml(p.caption || p.title)}"
                    loading="lazy"
                    decoding="async"
                    data-fallback-src="${escapeHtml(p.source_url)}"
                  >
                </div>
                <figcaption class="wbadmip-gallery-card__caption">
                  <span class="wbadmip-gallery-card__num">#${p.display_order}</span>
                  <span class="wbadmip-gallery-card__title">${escapeHtml(p.title)}</span>
                </figcaption>
              </button>
            </figure>
          `
            )
            .join('')}
        </section>
      `
    }

    <!-- Accessible In-Portal Lightbox -->
    <div class="wbadmip-lightbox" id="wbadmip-lightbox" hidden role="dialog" aria-modal="true" aria-labelledby="lb-title">
      <div class="wbadmip-lightbox__dialog">
        <div class="wbadmip-lightbox__header">
          <div>
            <span class="badge badge--topic" id="lb-counter">${escapeHtml(t('gallery.photo', lang))} 1 ${escapeHtml(t('gallery.of', lang))} ${photos.length}</span>
            <h2 class="wbadmip-lightbox__title" id="lb-title">${escapeHtml(t('gallery.photo', lang))}</h2>
          </div>
          <button type="button" class="btn btn--secondary btn--sm" id="lb-close" aria-label="${escapeHtml(t('gallery.close', lang))}">${escapeHtml(t('gallery.close', lang))}</button>
        </div>
        <div class="wbadmip-lightbox__stage">
          <button type="button" class="wbadmip-lightbox__nav wbadmip-lightbox__nav--prev" id="lb-prev" aria-label="Previous photograph">&#10094;</button>
          <img id="lb-img" src="" alt="">
          <button type="button" class="wbadmip-lightbox__nav wbadmip-lightbox__nav--next" id="lb-next" aria-label="Next photograph">&#10095;</button>
        </div>
        <div class="wbadmip-lightbox__footer">
          <span id="lb-meta" class="section-subtitle"></span>
          <a id="lb-source-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">${escapeHtml(t('gallery.officialSource', lang))}</a>
        </div>
      </div>
    </div>
  `;

  // Image load fallback (uses official source URL if local file missing, else clean message)
  containerEl.querySelectorAll('.wbadmip-gallery-card__media img').forEach((img) => {
    img.addEventListener('error', () => {
      const fb = img.getAttribute('data-fallback-src');
      if (fb && img.dataset.triedFallback !== '1') {
        img.dataset.triedFallback = '1';
        img.src = fb;
        return;
      }
      img.style.display = 'none';
      const parent = img.parentElement;
      if (parent && !parent.querySelector('.video-thumb-fallback')) {
        const msg = document.createElement('div');
        msg.className = 'video-thumb-fallback';
        msg.style.color = '#4a6254';
        msg.textContent = 'Image unavailable';
        parent.appendChild(msg);
      }
    });
  });

  if (photos.length === 0) return;

  const lightboxEl = containerEl.querySelector('#wbadmip-lightbox');
  const lbImg = containerEl.querySelector('#lb-img');
  const lbTitle = containerEl.querySelector('#lb-title');
  const lbCounter = containerEl.querySelector('#lb-counter');
  const lbMeta = containerEl.querySelector('#lb-meta');
  const lbSource = containerEl.querySelector('#lb-source-link');
  const lbPrev = containerEl.querySelector('#lb-prev');
  const lbNext = containerEl.querySelector('#lb-next');
  const lbClose = containerEl.querySelector('#lb-close');

  let currentIdx = 0;

  const showSlide = (index) => {
    currentIdx = (index + photos.length) % photos.length;
    const p = photos[currentIdx];
    const transTitle = translateCorpusText(p.title, lang);
    const transCaption = translateCorpusText(p.caption || '', lang);
    const transAlbum = translateCorpusText(p.album_name || '', lang);
    lbImg.src = p.image_url;
    lbImg.alt = transCaption || transTitle;
    lbTitle.textContent = transTitle;
    lbCounter.textContent = `${t('gallery.photo', lang)} ${currentIdx + 1} ${t('gallery.of', lang)} ${photos.length}`;
    const dims = p.width && p.height ? `${p.width} × ${p.height}px` : '';
    lbMeta.textContent = [transAlbum, dims].filter(Boolean).join(' • ');
    lbSource.href = p.source_url || sourceSite;
    lightboxEl.hidden = false;
  };

  const closeLightbox = () => {
    lightboxEl.hidden = true;
    lbImg.src = '';
  };

  containerEl.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const startIdx = parseInt(btn.getAttribute('data-gallery-idx'), 10) || 0;
      const galleryImages = photos.map((p) => {
        const dims = p.width && p.height ? `${p.width} × ${p.height}px` : '';
        return {
          src: p.image_url,
          title: translateCorpusText(p.title, lang),
          caption: [
            translateCorpusText(p.caption || '', lang),
            translateCorpusText(p.album_name || '', lang),
            dims,
          ]
            .filter(Boolean)
            .join(' • '),
        };
      });
      openImageLightbox({ images: galleryImages, initialIndex: startIdx });
    });
  });

  lbPrev.addEventListener('click', () => showSlide(currentIdx - 1));
  lbNext.addEventListener('click', () => showSlide(currentIdx + 1));
  lbClose.addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  const keyHandler = (e) => {
    if (lightboxEl.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') showSlide(currentIdx - 1);
    else if (e.key === 'ArrowRight') showSlide(currentIdx + 1);
  };
  document.addEventListener('keydown', keyHandler);
}
