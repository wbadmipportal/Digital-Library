/**
 * Universal Document Viewer Module
 * --------------------------------
 * Automatically selects the proper browser renderer based on standard `fileType`:
 *  - PDF: Continuous vertical PDF.js viewer (lazy IntersectionObserver, zoom, page jump, rotate, fullscreen)
 *  - Image / Image (SVG): Direct uncropped viewer (zoom, rotate, fullscreen, caption)
 *  - Image (TIFF): Decoded onto <canvas> via UTIF.js
 *  - Word Document (.docx): Semantic HTML rendering via Mammoth.js (headings, paragraphs, lists, tables, images)
 *  - Presentation (.pptx): Pre-converted LibreOffice PDF if present, otherwise full JSZip slide renderer
 *    with embedded images + text + slide navigation + Slide 1 thumbnail
 *  - Spreadsheet (.xlsx / .xls): Multi-sheet table preview via SheetJS
 *  - CSV File: Searchable interactive table
 *  - Text File (.txt / .md): UTF-8 text preview
 *  - Video / Audio: Native HTML5 players
 *  - Archive (.zip): Entry & size listing via JSZip
 *  - Unsupported formats: Honest format/size info + original download
 */

import { getFileBlob, saveDocument } from './storage.js';
import { assetUrl } from './config.js';
import { escapeHtml, formatBytes, normalizeStandardFileType } from './filters.js';

let activeCleanups = [];
const thumbCache = new Map();

function ensurePdfWorkerConfigured() {
  if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = assetUrl('/vendor/pdfjs/pdf.worker.min.js');
  }
}

export async function resolveDocumentSourceUrl(doc, fallbackFile = null) {
  if (fallbackFile instanceof Blob) {
    return { url: URL.createObjectURL(fallbackFile), isObjectUrl: true, blob: fallbackFile };
  }

  if (doc.contentUrl) {
    return {
      url: assetUrl(doc.contentUrl),
      downloadUrl: assetUrl(doc.downloadUrl || doc.contentUrl),
      isObjectUrl: false,
      blob: null,
    };
  }

  if (doc.storageMode === 'indexeddb') {
    const blob = await getFileBlob(doc.fileId || doc.id);
    if (!blob) {
      throw new Error('Uploaded file data could not be found.');
    }
    return { url: URL.createObjectURL(blob), isObjectUrl: true, blob };
  }

  const relPath = (doc.filePath || doc.fileName || '')
    .split('/')
    .map((seg) => (seg === '..' || seg === '.' ? seg : encodeURIComponent(seg)))
    .join('/');

  return {
    url: relPath,
    isObjectUrl: false,
    blob: null,
  };
}

async function loadArrayBuffer(source, previewFile) {
  if (previewFile instanceof Blob) return previewFile.arrayBuffer();
  if (source.blob instanceof Blob) return source.blob.arrayBuffer();
  const resp = await fetch(source.url, { credentials: 'same-origin' });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.arrayBuffer();
}

export async function downloadDocument(doc, onError) {
  if (doc.allowDownload === false) {
    if (onError) onError('Downloading is restricted for this document.');
    return;
  }
  let objUrl = null;
  try {
    const targetUrl = doc.downloadUrl || (await resolveDocumentSourceUrl(doc)).url;
    const resp = await fetch(targetUrl, { credentials: 'same-origin' });
    if (!resp.ok) {
      const errData = await resp.json().catch(() => null);
      throw new Error(errData?.detail || `Download not permitted (${resp.status})`);
    }
    const blob = await resp.blob();
    const cd = resp.headers.get('Content-Disposition') || '';
    const match = cd.match(/filename\*?=(?:UTF-8'')?"?([^";\n]+)"?/i);
    const downloadName = match ? decodeURIComponent(match[1]) : doc.fileName || `${doc.englishTitle || doc.title || 'document'}`;
    objUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (err) {
    if (onError) onError(err.message || 'Unable to download original file.');
  } finally {
    if (objUrl) {
      setTimeout(() => URL.revokeObjectURL(objUrl), 1500);
    }
  }
}

export function destroyActiveViewer() {
  activeCleanups.forEach((fn) => {
    try {
      fn();
    } catch (_) {
      // Ignore
    }
  });
  activeCleanups = [];
}

/**
 * Parses a PPTX ArrayBuffer into structured slides: [{ slideNumber, paragraphs, imageUrls[] }].
 */
async function parsePptxSlides(arrayBuffer) {
  if (!window.JSZip) throw new Error('JSZip library not loaded.');
  const zip = await window.JSZip.loadAsync(arrayBuffer);

  const slideNames = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/slide(\d+)\.xml/i)[1], 10);
      const nb = parseInt(b.match(/slide(\d+)\.xml/i)[1], 10);
      return na - nb;
    });

  const parser = new DOMParser();
  const slides = [];
  const createdUrls = [];

  for (const slideName of slideNames) {
    const slideNum = parseInt(slideName.match(/slide(\d+)\.xml/i)[1], 10);
    const xmlStr = await zip.files[slideName].async('text');
    const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');

    const paragraphs = Array.from(xmlDoc.getElementsByTagName('a:p'))
      .map((p) =>
        Array.from(p.getElementsByTagName('a:t'))
          .map((t) => t.textContent)
          .join('')
          .trim()
      )
      .filter(Boolean);

    // Resolve embedded slide images via slideN.xml.rels
    const relPath = `ppt/slides/_rels/slide${slideNum}.xml.rels`;
    const imageUrls = [];
    if (zip.files[relPath]) {
      const relStr = await zip.files[relPath].async('text');
      const relDoc = parser.parseFromString(relStr, 'application/xml');
      const rels = Array.from(relDoc.getElementsByTagName('Relationship'));
      for (const rel of rels) {
        const typeAttr = rel.getAttribute('Type') || '';
        const target = rel.getAttribute('Target') || '';
        if (typeAttr.includes('/image') && target) {
          const normalizedPath = target.replace(/^\.\.\//, 'ppt/');
          const zipEntry = zip.files[normalizedPath];
          if (zipEntry) {
            const blob = await zipEntry.async('blob');
            const imgUrl = URL.createObjectURL(blob);
            createdUrls.push(imgUrl);
            imageUrls.push(imgUrl);
          }
        }
      }
    }

    slides.push({ slideNumber: slideNum, paragraphs, imageUrls });
  }

  return {
    slides,
    cleanup: () => createdUrls.forEach((u) => URL.revokeObjectURL(u)),
  };
}

/**
 * Generates and caches a Page-1 PDF or Slide-1 PPTX JPEG data URL thumbnail.
 * Reused by Dashboard/Library cards and the 3D Hanging Glass Knowledge Gallery.
 */
export async function generateDocumentThumbnailDataUrl(doc, maxWidth = 420) {
  if (!doc) return '';
  const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
  const cacheKey = `${doc.id}:${maxWidth}`;
  if (thumbCache.has(cacheKey)) return thumbCache.get(cacheKey);
  if (thumbCache.has(doc.id) && maxWidth <= 340) return thumbCache.get(doc.id);

  ensurePdfWorkerConfigured();
  let source = null;
  try {
    source = await resolveDocumentSourceUrl(doc);
    if (stdType === 'PDF' && window.pdfjsLib) {
      const pdf = await window.pdfjsLib.getDocument({ url: source.url, withCredentials: true }).promise;
      const page = await pdf.getPage(1);
      const baseVp = page.getViewport({ scale: 1 });
      const scale = Math.min(maxWidth / baseVp.width, 1.5);
      const vp = page.getViewport({ scale });

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
      pdf.destroy();
      thumbCache.set(cacheKey, dataUrl);
      thumbCache.set(doc.id, dataUrl);
      return dataUrl;
    }

    if (stdType === 'Presentation' && window.JSZip) {
      const buf = await loadArrayBuffer(source, null);
      const parsed = await parsePptxSlides(buf);
      const slide1 = parsed.slides[0];
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 360;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#f5f9f6';
      ctx.fillRect(0, 0, 640, 360);
      ctx.fillStyle = '#17613e';
      ctx.fillRect(0, 0, 640, 44);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 17px sans-serif';
      ctx.fillText(`Slide 1 of ${parsed.slides.length} — Presentation`, 18, 28);

      if (slide1?.imageUrls?.length > 0) {
        const img = new Image();
        img.src = slide1.imageUrls[0];
        await new Promise((res) => {
          img.onload = res;
          img.onerror = res;
        });
        ctx.drawImage(img, 18, 62, 210, 168);
      }

      ctx.fillStyle = '#17231c';
      ctx.font = 'bold 19px sans-serif';
      const textX = slide1?.imageUrls?.length > 0 ? 248 : 22;
      let y = 92;
      (slide1?.paragraphs || []).slice(0, 6).forEach((line) => {
        ctx.fillText(line.slice(0, 38), textX, y);
        y += 34;
      });

      parsed.cleanup();
      const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
      thumbCache.set(cacheKey, dataUrl);
      thumbCache.set(doc.id, dataUrl);
      return dataUrl;
    }
  } catch (_) {
    return '';
  } finally {
    if (source && source.isObjectUrl) URL.revokeObjectURL(source.url);
  }
  return '';
}

/**
 * Lazy-renders Page 1 thumbnails for PDF cards and Slide 1 thumbnails for PPTX cards.
 */
export function observeCardThumbnails(rootEl, documents) {
  ensurePdfWorkerConfigured();
  const docMap = new Map(documents.map((d) => [d.id, d]));

  const pdfTargets = Array.from(rootEl.querySelectorAll('[data-pdf-thumb]'));
  const pptxTargets = Array.from(rootEl.querySelectorAll('[data-pptx-thumb]'));
  const allTargets = [...pdfTargets, ...pptxTargets];
  if (allTargets.length === 0) return;

  const loadThumb = async (imgEl) => {
    const isPdf = imgEl.hasAttribute('data-pdf-thumb');
    const docId = imgEl.getAttribute(isPdf ? 'data-pdf-thumb' : 'data-pptx-thumb');
    const doc = docMap.get(docId);
    if (!doc || imgEl.dataset.loaded === '1') return;
    imgEl.dataset.loaded = '1';

    imgEl.addEventListener(
      'error',
      () => {
        imgEl.hidden = true;
        const ph = imgEl.parentElement?.querySelector('.doc-card__preview-placeholder');
        if (ph) ph.hidden = false;
      },
      { once: true }
    );

    const dataUrl = await generateDocumentThumbnailDataUrl(doc, 340);
    if (dataUrl) {
      imgEl.src = dataUrl;
      imgEl.hidden = false;
      const ph = imgEl.parentElement?.querySelector('.doc-card__preview-placeholder');
      if (ph) ph.hidden = true;
    }
  };

  if (!('IntersectionObserver' in window)) {
    allTargets.slice(0, 8).forEach(loadThumb);
    return;
  }

  // Observe visible parent `.doc-card__preview` boxes (since child <img> starts with `hidden` / display:none)
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const box = entry.target;
          observer.unobserve(box);
          const imgEl = box.querySelector('[data-pdf-thumb], [data-pptx-thumb]');
          if (imgEl) loadThumb(imgEl);
        }
      });
    },
    { rootMargin: '180px' }
  );

  allTargets.forEach((imgEl) => {
    const box = imgEl.closest('.doc-card__preview') || imgEl.parentElement;
    if (box) {
      const rect = box.getBoundingClientRect();
      if (rect.top < window.innerHeight + 180 && rect.bottom > -180) {
        loadThumb(imgEl);
      } else {
        observer.observe(box);
      }
    }
  });
  activeCleanups.push(() => observer.disconnect());
}

export async function mountDocumentViewer(containerEl, doc, options = {}) {
  const { previewFile = null, onPageCountDiscovered = null } = options;
  const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);

  let source;
  try {
    source = await resolveDocumentSourceUrl(doc, previewFile);
  } catch (err) {
    containerEl.innerHTML = renderUnsupportedPanel(
      'Source File Unavailable',
      err.message || 'Could not resolve the document source.',
      doc,
      false
    );
    return;
  }

  if (source.isObjectUrl) {
    activeCleanups.push(() => URL.revokeObjectURL(source.url));
  }

  if (stdType === 'PDF') {
    await mountContinuousPdfViewer(containerEl, doc, source.url, {
      onPageCountDiscovered,
      onDownload: () => downloadDocument(doc),
    });
    return;
  }

  if (stdType === 'Image' || stdType === 'Image (SVG)') {
    mountDirectImageViewer(containerEl, doc, source.url, stdType);
    return;
  }

  if (stdType === 'Image (TIFF)') {
    await mountTiffViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'Word Document') {
    await mountDocxViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'Presentation') {
    await mountPresentationViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'Spreadsheet') {
    await mountSpreadsheetViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'CSV File') {
    await mountCsvViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'Text File') {
    await mountTextViewer(containerEl, doc, source, previewFile);
    return;
  }

  if (stdType === 'Video') {
    mountMediaPlayer(containerEl, doc, source.url, 'video');
    return;
  }

  if (stdType === 'Audio') {
    mountMediaPlayer(containerEl, doc, source.url, 'audio');
    return;
  }

  if (stdType === 'Archive') {
    await mountZipViewer(containerEl, doc, source, previewFile);
    return;
  }

  containerEl.innerHTML = renderUnsupportedPanel(
    `Preview Not Available for ${stdType}`,
    'Direct browser rendering is not supported for this file format. Download the original file to view it.',
    doc,
    true
  );
  const dlBtn = containerEl.querySelector('[data-action="viewer-download"]');
  if (dlBtn) dlBtn.addEventListener('click', () => downloadDocument(doc));
}

function renderUnsupportedPanel(heading, message, doc, showDownload) {
  return `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">${escapeHtml(normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType))}</span>
        </div>
        ${
          showDownload
            ? `<button type="button" class="btn btn--primary btn--sm" data-action="viewer-download">Download Original</button>`
            : ''
        }
      </div>
      <div class="viewer-stage" style="justify-content:center;">
        <div class="panel" style="max-width:520px; width:100%;">
          <div class="panel__body" style="text-align:center;">
            <h3 style="margin:0 0 0.4rem;">${escapeHtml(heading)}</h3>
            <p class="section-subtitle">${escapeHtml(message)}</p>
            <p style="font-size:0.84rem; color:var(--ink-secondary); margin:0.75rem 0;">
              <strong>File Type:</strong> ${escapeHtml(normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType))}<br>
              <strong>Size:</strong> ${escapeHtml(formatBytes(doc.fileSizeBytes))}
            </p>
            ${
              showDownload
                ? `<button type="button" class="btn btn--primary btn--sm" data-action="viewer-download">Download Original</button>`
                : ''
            }
          </div>
        </div>
      </div>
    </div>
  `;
}

function mountDirectImageViewer(containerEl, doc, srcUrl, stdType) {
  let zoom = 1;
  let rotation = 0;

  containerEl.innerHTML = `
    <div class="viewer-wrap" id="viewer-fullscreen-root">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">${escapeHtml(stdType)}</span>
          <button type="button" class="btn btn--secondary btn--sm" data-img="zoom-out" title="Zoom out">−</button>
          <span class="section-subtitle" data-img="zoom-label">100%</span>
          <button type="button" class="btn btn--secondary btn--sm" data-img="zoom-in" title="Zoom in">+</button>
          <button type="button" class="btn btn--secondary btn--sm" data-img="reset">Reset</button>
          <button type="button" class="btn btn--secondary btn--sm" data-img="rotate">Rotate 90&deg;</button>
          <button type="button" class="btn btn--secondary btn--sm" data-img="fullscreen">Full Screen</button>
        </div>
        <div class="viewer-controls">
          <a href="${escapeHtml(srcUrl)}" download="${escapeHtml(doc.fileName || 'image')}" class="btn btn--primary btn--sm">Download Original</a>
        </div>
      </div>
      <div class="viewer-stage" style="max-height:none; min-height:260px;">
        <div class="viewer-image-frame">
          <img src="${escapeHtml(srcUrl)}" alt="${escapeHtml(doc.title)}" class="viewer-image" id="viewer-image-el">
        </div>
      </div>
      <div class="image-caption-bar">
        <strong>${escapeHtml(doc.title)}</strong> — ${escapeHtml(doc.description || '')}
      </div>
    </div>
  `;

  const wrapEl = containerEl.querySelector('#viewer-fullscreen-root');
  const imgEl = containerEl.querySelector('#viewer-image-el');
  const zoomLabel = containerEl.querySelector('[data-img="zoom-label"]');

  function applyTransform() {
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    imgEl.style.transform = `scale(${zoom}) rotate(${rotation}deg)`;
  }

  containerEl.querySelector('[data-img="zoom-in"]').addEventListener('click', () => {
    zoom = Math.min(2.5, Number((zoom + 0.2).toFixed(2)));
    applyTransform();
  });
  containerEl.querySelector('[data-img="zoom-out"]').addEventListener('click', () => {
    zoom = Math.max(0.5, Number((zoom - 0.2).toFixed(2)));
    applyTransform();
  });
  containerEl.querySelector('[data-img="reset"]').addEventListener('click', () => {
    zoom = 1;
    rotation = 0;
    applyTransform();
  });
  containerEl.querySelector('[data-img="rotate"]').addEventListener('click', () => {
    rotation = (rotation + 90) % 360;
    applyTransform();
  });
  containerEl.querySelector('[data-img="fullscreen"]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else wrapEl.requestFullscreen?.().catch(() => {});
  });
}

async function mountTiffViewer(containerEl, doc, source, previewFile) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls"><span class="badge badge--ftype">Image (TIFF)</span></div>
        <button type="button" class="btn btn--primary btn--sm" data-tiff-dl>Download Original</button>
      </div>
      <div class="viewer-stage" id="tiff-stage">
        <div class="loading-panel" style="border:none; background:transparent;">
          <div class="spinner"></div>
          <p>Converting TIFF image for browser display&hellip;</p>
        </div>
      </div>
    </div>
  `;
  containerEl.querySelector('[data-tiff-dl]').addEventListener('click', () => downloadDocument(doc));
  const stageEl = containerEl.querySelector('#tiff-stage');

  try {
    if (!window.UTIF) throw new Error('UTIF TIFF decoder not loaded.');
    const buf = await loadArrayBuffer(source, previewFile);
    const ifds = window.UTIF.decode(buf);
    if (!ifds || ifds.length === 0) throw new Error('No TIFF frames found.');
    window.UTIF.decodeImage(buf, ifds[0]);
    const rgba = window.UTIF.toRGBA8(ifds[0]);
    const canvas = document.createElement('canvas');
    canvas.width = ifds[0].width;
    canvas.height = ifds[0].height;
    canvas.className = 'viewer-image';
    const ctx = canvas.getContext('2d');
    const imgData = ctx.createImageData(ifds[0].width, ifds[0].height);
    imgData.data.set(rgba);
    ctx.putImageData(imgData, 0, 0);
    stageEl.innerHTML = '';
    stageEl.appendChild(canvas);
  } catch (err) {
    stageEl.innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)} Use Download Original.</p>`;
  }
}

async function mountContinuousPdfViewer(containerEl, doc, pdfUrl, callbacks = {}) {
  ensurePdfWorkerConfigured();

  containerEl.innerHTML = `
    <div class="viewer-wrap" id="viewer-fullscreen-root">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="prev" disabled>Prev</button>
          <span style="font-size:0.82rem;">
            Page <input type="number" min="1" value="1" class="viewer-page-input" data-pdf="page-input" aria-label="Jump to page">
            of <strong data-pdf="total-pages">&hellip;</strong>
          </span>
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="next" disabled>Next</button>
        </div>
        <div class="viewer-controls">
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="zoom-out" title="Zoom out">−</button>
          <span class="section-subtitle" data-pdf="zoom-label">100%</span>
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="zoom-in" title="Zoom in">+</button>
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="fit">Fit Width</button>
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="rotate" title="Rotate 90 degrees">Rotate</button>
          <button type="button" class="btn btn--secondary btn--sm" data-pdf="fullscreen">Full Screen</button>
          <button type="button" class="btn btn--primary btn--sm" data-pdf="download">Download Original</button>
        </div>
      </div>
      <div class="viewer-stage" id="pdf-continuous-stage">
        <div class="loading-panel" id="pdf-loading" style="border:none; background:transparent;">
          <div class="spinner"></div>
          <p>Loading continuous PDF pages&hellip;</p>
        </div>
      </div>
    </div>
  `;

  const wrapEl = containerEl.querySelector('#viewer-fullscreen-root');
  const stageEl = containerEl.querySelector('#pdf-continuous-stage');
  const loadingEl = containerEl.querySelector('#pdf-loading');
  const prevBtn = containerEl.querySelector('[data-pdf="prev"]');
  const nextBtn = containerEl.querySelector('[data-pdf="next"]');
  const pageInput = containerEl.querySelector('[data-pdf="page-input"]');
  const totalPagesEl = containerEl.querySelector('[data-pdf="total-pages"]');
  const zoomLabel = containerEl.querySelector('[data-pdf="zoom-label"]');

  if (!window.pdfjsLib) {
    loadingEl.innerHTML = `<p>PDF.js unavailable. Use Download Original instead.</p>`;
    return;
  }

  let pdfDoc = null;
  let scale = 1.0;
  let rotation = Number(callbacks.initialRotation || 0) % 360;
  let currentPage = 1;
  let pageSlots = [];
  let pageObserver = null;
  let renderEpoch = 0;
  let isDestroyed = false;

  activeCleanups.push(() => {
    isDestroyed = true;
    if (pageObserver) pageObserver.disconnect();
    if (pdfDoc) pdfDoc.destroy?.();
  });

  async function renderSlot(slotObj, epoch) {
    if (isDestroyed || !pdfDoc || epoch !== renderEpoch || slotObj.renderedEpoch === epoch) return;
    slotObj.renderedEpoch = epoch;
    try {
      const page = await pdfDoc.getPage(slotObj.pageNum);
      if (isDestroyed || epoch !== renderEpoch) return;
      const vp = page.getViewport({ scale, rotation: ((page.rotate || 0) + rotation) % 360 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const canvas = slotObj.canvas;
      canvas.width = Math.floor(vp.width * dpr);
      canvas.height = Math.floor(vp.height * dpr);
      canvas.style.width = `${Math.floor(vp.width)}px`;
      canvas.style.height = `${Math.floor(vp.height)}px`;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
    } catch (err) {
      if (err && err.name !== 'RenderingCancelledException') {
        console.error(`PDF page ${slotObj.pageNum} render error:`, err);
        slotObj.badge.textContent = `Page ${slotObj.pageNum} — Render error: ${err.message || err}`;
      }
    }
  }

  async function buildPageSlots() {
    if (isDestroyed || !pdfDoc) return;
    renderEpoch += 1;
    const myEpoch = renderEpoch;
    if (pageObserver) pageObserver.disconnect();

    const firstPage = await pdfDoc.getPage(1);
    if (isDestroyed) return;
    const baseVp = firstPage.getViewport({ scale, rotation: ((firstPage.rotate || 0) + rotation) % 360 });
    stageEl.innerHTML = '';
    pageSlots = [];
    zoomLabel.textContent = `${Math.round(scale * 100)}%`;

    for (let p = 1; p <= pdfDoc.numPages; p += 1) {
      const slot = document.createElement('div');
      slot.className = 'pdf-page-slot';
      slot.dataset.page = String(p);

      const badge = document.createElement('div');
      badge.className = 'pdf-page-slot__badge';
      badge.textContent = `Page ${p} of ${pdfDoc.numPages}`;

      const canvas = document.createElement('canvas');
      canvas.style.width = `${Math.floor(baseVp.width)}px`;
      canvas.style.height = `${Math.floor(baseVp.height)}px`;
      slot.appendChild(badge);
      slot.appendChild(canvas);
      stageEl.appendChild(slot);
      pageSlots.push({ pageNum: p, slot, badge, canvas, renderedEpoch: -1 });
    }

    pageObserver = new IntersectionObserver(
      (entries) => {
        const visiblePages = [];
        entries.forEach((entry) => {
          const p = Number(entry.target.dataset.page);
          if (entry.isIntersecting) {
            visiblePages.push(p);
            [p - 1, p, p + 1].forEach((idx) => {
              if (idx >= 1 && idx <= pageSlots.length) renderSlot(pageSlots[idx - 1], myEpoch);
            });
          }
        });
        if (visiblePages.length > 0) {
          const topVisible = Math.min(...visiblePages);
          currentPage = topVisible;
          pageInput.value = String(topVisible);
          prevBtn.disabled = topVisible <= 1;
          nextBtn.disabled = topVisible >= pdfDoc.numPages;
        }
      },
      { root: stageEl, rootMargin: '280px 0px', threshold: 0.05 }
    );

    pageSlots.forEach((item) => pageObserver.observe(item.slot));
    // Render Page 1 and Page 2 immediately so initial reading is instant
    if (pageSlots.length > 0) await renderSlot(pageSlots[0], myEpoch);
    if (pageSlots.length > 1) renderSlot(pageSlots[1], myEpoch);
  }

  function jumpToPage(pNum) {
    const target = Math.min(Math.max(1, pNum), pdfDoc.numPages);
    const slotObj = pageSlots[target - 1];
    if (slotObj) {
      slotObj.slot.scrollIntoView({ behavior: 'smooth', block: 'start' });
      currentPage = target;
      pageInput.value = String(target);
      prevBtn.disabled = target <= 1;
      nextBtn.disabled = target >= pdfDoc.numPages;
      renderSlot(slotObj, renderEpoch);
    }
  }

  async function computeFitScale() {
    const page = await pdfDoc.getPage(1);
    const unscaled = page.getViewport({ scale: 1, rotation: ((page.rotate || 0) + rotation) % 360 });
    const available = Math.max(stageEl.clientWidth - 48, 300);
    return Math.min(Math.max(available / unscaled.width, 0.55), 1.6);
  }

  try {
    pdfDoc = await window.pdfjsLib.getDocument({ url: pdfUrl, withCredentials: true }).promise;
    if (isDestroyed) {
      pdfDoc.destroy?.();
      return;
    }
    totalPagesEl.textContent = String(pdfDoc.numPages);
    pageInput.max = String(pdfDoc.numPages);
    nextBtn.disabled = pdfDoc.numPages <= 1;

    if (doc.uuid && !doc.pageCount && pdfDoc.numPages > 0) {
      if (callbacks.onPageCountDiscovered) callbacks.onPageCountDiscovered(pdfDoc.numPages);
    }

    scale = await computeFitScale();
    await buildPageSlots();
  } catch (err) {
    console.error('PDF Viewer initialization error:', err);
    stageEl.innerHTML = `
      <div class="panel" style="max-width:540px; margin:auto;">
        <div class="panel__body" style="text-align:center;">
          <h3 style="margin:0 0 0.4rem; color:var(--red-ink);">Unable to Render PDF Document</h3>
          <p class="section-subtitle">${escapeHtml(err.message || String(err))}</p>
          <button type="button" class="btn btn--primary btn--sm" id="pdf-error-dl" style="margin-top:0.65rem;">Download Original PDF</button>
        </div>
      </div>
    `;
    const errDl = stageEl.querySelector('#pdf-error-dl');
    if (errDl && callbacks.onDownload) errDl.addEventListener('click', callbacks.onDownload);
    return;
  }

  prevBtn.addEventListener('click', () => jumpToPage(currentPage - 1));
  nextBtn.addEventListener('click', () => jumpToPage(currentPage + 1));
  pageInput.addEventListener('change', () => {
    const val = parseInt(pageInput.value, 10);
    if (!Number.isNaN(val)) jumpToPage(val);
  });
  containerEl.querySelector('[data-pdf="zoom-in"]').addEventListener('click', async () => {
    scale = Math.min(2.4, Number((scale + 0.15).toFixed(2)));
    await buildPageSlots();
    jumpToPage(currentPage);
  });
  containerEl.querySelector('[data-pdf="zoom-out"]').addEventListener('click', async () => {
    scale = Math.max(0.5, Number((scale - 0.15).toFixed(2)));
    await buildPageSlots();
    jumpToPage(currentPage);
  });
  containerEl.querySelector('[data-pdf="fit"]').addEventListener('click', async () => {
    scale = await computeFitScale();
    await buildPageSlots();
    jumpToPage(currentPage);
  });
  containerEl.querySelector('[data-pdf="rotate"]').addEventListener('click', async () => {
    rotation = (rotation + 90) % 360;
    await buildPageSlots();
    jumpToPage(currentPage);
  });
  containerEl.querySelector('[data-pdf="fullscreen"]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else wrapEl.requestFullscreen?.().catch(() => {});
  });
  containerEl.querySelector('[data-pdf="download"]').addEventListener('click', () => {
    if (callbacks.onDownload) callbacks.onDownload();
  });
}

async function mountDocxViewer(containerEl, doc, source, previewFile) {
  const isLegacyDoc = (doc.fileName || '').toLowerCase().endsWith('.doc');
  if (isLegacyDoc) {
    containerEl.innerHTML = renderUnsupportedPanel(
      'Legacy .doc Format Cannot Be Rendered Directly',
      'Browser HTML conversion via Mammoth.js supports modern .docx Word Documents. Please download this legacy .doc file to open it in Microsoft Word or LibreOffice.',
      doc,
      true
    );
    const dl = containerEl.querySelector('[data-action="viewer-download"]');
    if (dl) dl.addEventListener('click', () => downloadDocument(doc));
    return;
  }

  containerEl.innerHTML = `
    <div class="viewer-wrap" id="viewer-fullscreen-root">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">Word Document</span>
          <span class="section-subtitle">HTML preview via Mammoth.js (headings, paragraphs, lists, tables &amp; images)</span>
        </div>
        <div class="viewer-controls">
          <button type="button" class="btn btn--secondary btn--sm" data-docx-fs>Full Screen</button>
          <button type="button" class="btn btn--primary btn--sm" data-docx-dl>Download Original</button>
        </div>
      </div>
      <div class="viewer-stage" id="docx-stage" style="max-height:74vh;">
        <div class="loading-panel" style="border:none; background:transparent;">
          <div class="spinner"></div>
          <p>Converting Word document&hellip;</p>
        </div>
      </div>
    </div>
  `;

  const wrapEl = containerEl.querySelector('#viewer-fullscreen-root');
  containerEl.querySelector('[data-docx-dl]').addEventListener('click', () => downloadDocument(doc));
  containerEl.querySelector('[data-docx-fs]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else wrapEl.requestFullscreen?.().catch(() => {});
  });
  const stageEl = containerEl.querySelector('#docx-stage');

  try {
    if (!window.mammoth) throw new Error('Mammoth.js library not loaded.');
    const arrayBuffer = await loadArrayBuffer(source, previewFile);
    const result = await window.mammoth.convertToHtml({ arrayBuffer });
    stageEl.innerHTML = `<article class="docx-reader">${result.value || '<p>Empty document.</p>'}</article>`;
  } catch (err) {
    stageEl.innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)}. Download the original file instead.</p>`;
  }
}

async function mountPresentationViewer(containerEl, doc, source, previewFile) {
  // If a LibreOffice-converted PDF preview exists, render it via continuous PDF.js!
  if (doc.previewPdfPath) {
    const pdfUrl = doc.previewPdfPath
      .split('/')
      .map((s) => (s === '..' || s === '.' ? s : encodeURIComponent(s)))
      .join('/');
    await mountContinuousPdfViewer(containerEl, doc, pdfUrl, {
      onDownload: () => downloadDocument(doc),
    });
    return;
  }

  const isLegacyPpt = (doc.fileName || '').toLowerCase().endsWith('.ppt');
  if (isLegacyPpt) {
    containerEl.innerHTML = renderUnsupportedPanel(
      'Legacy .ppt Format Cannot Be Rendered Directly',
      'LibreOffice headless conversion is not active on this server, and legacy binary .ppt files require LibreOffice or PowerPoint. Download the original presentation below.',
      doc,
      true
    );
    const dl = containerEl.querySelector('[data-action="viewer-download"]');
    if (dl) dl.addEventListener('click', () => downloadDocument(doc));
    return;
  }

  containerEl.innerHTML = `
    <div class="viewer-wrap" id="viewer-fullscreen-root">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">Presentation</span>
          <button type="button" class="btn btn--secondary btn--sm" data-ppt="prev" disabled>Prev Slide</button>
          <span style="font-size:0.82rem;">
            Slide <strong data-ppt="cur">1</strong> of <strong data-ppt="tot">&hellip;</strong>
          </span>
          <button type="button" class="btn btn--secondary btn--sm" data-ppt="next" disabled>Next Slide</button>
          <button type="button" class="btn btn--soft btn--sm" data-ppt="mode">Show All Slides</button>
        </div>
        <div class="viewer-controls">
          <button type="button" class="btn btn--secondary btn--sm" data-ppt="fs">Full Screen</button>
          <button type="button" class="btn btn--primary btn--sm" data-ppt="dl">Download Original</button>
        </div>
      </div>
      <div class="viewer-stage" id="pptx-stage" style="max-height:76vh;">
        <div class="loading-panel" style="border:none; background:transparent;">
          <div class="spinner"></div>
          <p>Extracting slides and embedded slide images&hellip;</p>
        </div>
      </div>
      <div class="image-caption-bar">
        <strong>Presentation Preview Note:</strong> Showing extracted slide text and embedded slide photos directly from the .pptx package. (LibreOffice headless PDF conversion is not installed on this machine; complex vector shapes or animations require PowerPoint / LibreOffice.)
      </div>
    </div>
  `;

  const wrapEl = containerEl.querySelector('#viewer-fullscreen-root');
  const stageEl = containerEl.querySelector('#pptx-stage');
  const prevBtn = containerEl.querySelector('[data-ppt="prev"]');
  const nextBtn = containerEl.querySelector('[data-ppt="next"]');
  const modeBtn = containerEl.querySelector('[data-ppt="mode"]');
  const curEl = containerEl.querySelector('[data-ppt="cur"]');
  const totEl = containerEl.querySelector('[data-ppt="tot"]');

  containerEl.querySelector('[data-ppt="dl"]').addEventListener('click', () => downloadDocument(doc));
  containerEl.querySelector('[data-ppt="fs"]').addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else wrapEl.requestFullscreen?.().catch(() => {});
  });

  try {
    const arrayBuffer = await loadArrayBuffer(source, previewFile);
    const parsed = await parsePptxSlides(arrayBuffer);
    activeCleanups.push(parsed.cleanup);

    const slides = parsed.slides;
    if (slides.length === 0) {
      stageEl.innerHTML = `<p class="section-subtitle">No slides found. Use Download Original.</p>`;
      return;
    }

    let currentIdx = 0;
    let showAll = false;
    totEl.textContent = String(slides.length);

    const renderSlideCard = (s) => `
      <div class="pptx-slide-card">
        <div class="pptx-slide-card__num">Slide ${s.slideNumber} of ${slides.length}</div>
        ${
          s.paragraphs.length > 0
            ? `<div class="pptx-slide-card__text">${s.paragraphs
                .map((line) => `<p>${escapeHtml(line)}</p>`)
                .join('')}</div>`
            : ''
        }
        ${
          s.imageUrls.length > 0
            ? `<div class="pptx-slide-images">${s.imageUrls
                .map((u) => `<img src="${escapeHtml(u)}" alt="Slide ${s.slideNumber} visual">`)
                .join('')}</div>`
            : ''
        }
        ${
          s.paragraphs.length === 0 && s.imageUrls.length === 0
            ? `<p class="section-subtitle" style="margin:0;">Empty slide or vector-only graphics — download original .pptx to inspect.</p>`
            : ''
        }
      </div>
    `;

    const draw = () => {
      curEl.textContent = String(currentIdx + 1);
      prevBtn.disabled = showAll || currentIdx <= 0;
      nextBtn.disabled = showAll || currentIdx >= slides.length - 1;
      modeBtn.textContent = showAll ? 'Single Slide View' : 'Show All Slides';

      stageEl.innerHTML = showAll
        ? `<div class="pptx-slides-list">${slides.map(renderSlideCard).join('')}</div>`
        : `<div class="pptx-slides-list">${renderSlideCard(slides[currentIdx])}</div>`;
    };

    prevBtn.addEventListener('click', () => {
      if (currentIdx > 0) {
        currentIdx -= 1;
        draw();
      }
    });
    nextBtn.addEventListener('click', () => {
      if (currentIdx < slides.length - 1) {
        currentIdx += 1;
        draw();
      }
    });
    modeBtn.addEventListener('click', () => {
      showAll = !showAll;
      draw();
    });

    draw();
  } catch (err) {
    stageEl.innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)}. Download the original presentation instead.</p>`;
  }
}

async function mountSpreadsheetViewer(containerEl, doc, source, previewFile) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">Spreadsheet</span>
          <select id="xlsx-sheet-select" class="select" style="width:auto;"></select>
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-xlsx-dl>Download Original</button>
      </div>
      <div class="viewer-stage" id="xlsx-stage" style="align-items:stretch;">
        <div class="loading-panel" style="border:none; background:transparent;">
          <div class="spinner"></div>
          <p>Loading spreadsheet&hellip;</p>
        </div>
      </div>
    </div>
  `;
  containerEl.querySelector('[data-xlsx-dl]').addEventListener('click', () => downloadDocument(doc));
  const stageEl = containerEl.querySelector('#xlsx-stage');
  const sheetSelect = containerEl.querySelector('#xlsx-sheet-select');

  try {
    if (!window.XLSX) throw new Error('SheetJS library not loaded.');
    const buf = await loadArrayBuffer(source, previewFile);
    const wb = window.XLSX.read(buf, { type: 'array' });
    sheetSelect.innerHTML = wb.SheetNames.map((n) => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');

    const renderSheet = (name) => {
      const sheet = wb.Sheets[name];
      const rows = window.XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
      if (rows.length === 0) {
        stageEl.innerHTML = `<p class="section-subtitle">Sheet "${escapeHtml(name)}" is empty.</p>`;
        return;
      }
      const header = rows[0];
      const body = rows.slice(1, 301);
      stageEl.innerHTML = `
        <div class="table-wrap" style="background:#fff; border-radius:6px;">
          <table class="data-table">
            <thead><tr>${header.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
            <tbody>${body.map((r) => `<tr>${header.map((_, i) => `<td>${escapeHtml(r[i] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      `;
    };

    sheetSelect.addEventListener('change', () => renderSheet(sheetSelect.value));
    renderSheet(wb.SheetNames[0]);
  } catch (err) {
    stageEl.innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)} Download the original spreadsheet instead.</p>`;
  }
}

function parseCsvRows(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell);
      if (row.some((c) => c !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell);
  if (row.some((c) => c !== '')) rows.push(row);
  return rows;
}

async function mountCsvViewer(containerEl, doc, source, previewFile) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls">
          <span class="badge badge--ftype">CSV File</span>
          <input type="search" id="csv-filter" class="input" placeholder="Search table rows..." style="width:220px;">
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-csv-dl>Download Original</button>
      </div>
      <div class="viewer-stage" id="csv-stage" style="align-items:stretch;"></div>
    </div>
  `;
  containerEl.querySelector('[data-csv-dl]').addEventListener('click', () => downloadDocument(doc));
  const stageEl = containerEl.querySelector('#csv-stage');

  try {
    const buf = await loadArrayBuffer(source, previewFile);
    const text = new TextDecoder('utf-8').decode(buf);
    const rows = parseCsvRows(text);
    if (rows.length === 0) {
      stageEl.innerHTML = `<p class="section-subtitle">CSV file is empty.</p>`;
      return;
    }
    const header = rows[0];
    const dataRows = rows.slice(1);

    const draw = (q = '') => {
      const needle = q.trim().toLowerCase();
      const filtered = needle
        ? dataRows.filter((r) => r.join(' ').toLowerCase().includes(needle))
        : dataRows;
      stageEl.innerHTML = `
        <div class="table-wrap" style="background:#fff; border-radius:6px;">
          <table class="data-table">
            <thead><tr>${header.map((c) => `<th>${escapeHtml(c)}</th>`).join('')}</tr></thead>
            <tbody>${filtered.slice(0, 300).map((r) => `<tr>${header.map((_, i) => `<td>${escapeHtml(r[i] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      `;
    };

    containerEl.querySelector('#csv-filter').addEventListener('input', (e) => draw(e.target.value));
    draw();
  } catch (err) {
    stageEl.innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)}</p>`;
  }
}

async function mountTextViewer(containerEl, doc, source, previewFile) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls"><span class="badge badge--ftype">Text File</span></div>
        <button type="button" class="btn btn--primary btn--sm" data-txt-dl>Download Original</button>
      </div>
      <div class="viewer-stage" id="txt-stage" style="align-items:stretch;"></div>
    </div>
  `;
  containerEl.querySelector('[data-txt-dl]').addEventListener('click', () => downloadDocument(doc));
  try {
    const buf = await loadArrayBuffer(source, previewFile);
    const text = new TextDecoder('utf-8').decode(buf);
    containerEl.querySelector('#txt-stage').innerHTML = `<pre class="transcription-pre">${escapeHtml(text)}</pre>`;
  } catch (err) {
    containerEl.querySelector('#txt-stage').innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)}</p>`;
  }
}

function mountMediaPlayer(containerEl, doc, srcUrl, kind) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls"><span class="badge badge--ftype">${kind === 'video' ? 'Video' : 'Audio'}</span></div>
        <a href="${escapeHtml(srcUrl)}" download="${escapeHtml(doc.fileName || kind)}" class="btn btn--primary btn--sm">Download Original</a>
      </div>
      <div class="viewer-stage" style="justify-content:center;">
        ${
          kind === 'video'
            ? `<video controls style="max-width:100%; max-height:70vh; border-radius:6px; background:#000;" src="${escapeHtml(srcUrl)}"></video>`
            : `<audio controls style="width:100%; max-width:540px;" src="${escapeHtml(srcUrl)}"></audio>`
        }
      </div>
    </div>
  `;
}

async function mountZipViewer(containerEl, doc, source, previewFile) {
  containerEl.innerHTML = `
    <div class="viewer-wrap">
      <div class="viewer-toolbar">
        <div class="viewer-controls"><span class="badge badge--ftype">Archive</span></div>
        <button type="button" class="btn btn--primary btn--sm" data-zip-dl>Download Original</button>
      </div>
      <div class="viewer-stage" id="zip-stage" style="align-items:stretch;"></div>
    </div>
  `;
  containerEl.querySelector('[data-zip-dl]').addEventListener('click', () => downloadDocument(doc));
  try {
    if (!window.JSZip) throw new Error('JSZip not loaded.');
    const buf = await loadArrayBuffer(source, previewFile);
    const zip = await window.JSZip.loadAsync(buf);
    const entries = Object.values(zip.files).filter((f) => !f.dir);
    containerEl.querySelector('#zip-stage').innerHTML = `
      <div class="table-wrap" style="background:#fff; border-radius:6px;">
        <table class="data-table">
          <thead><tr><th>Entry Path</th><th>Uncompressed Size</th></tr></thead>
          <tbody>
            ${entries
              .map((e) => `<tr><td style="font-family:var(--font-mono);">${escapeHtml(e.name)}</td><td>${escapeHtml(formatBytes(e._data?.uncompressedSize))}</td></tr>`)
              .join('')}
          </tbody>
        </table>
      </div>
    `;
  } catch (err) {
    containerEl.querySelector('#zip-stage').innerHTML = `<p class="section-subtitle">${escapeHtml(err.message)}</p>`;
  }
}

/**
 * Extracts embedded text directly from a text-based PDF using PDF.js.
 */
export async function extractLivePdfText(doc, maxPages = 15) {
  ensurePdfWorkerConfigured();
  if (!window.pdfjsLib) throw new Error('PDF.js not available.');
  const source = await resolveDocumentSourceUrl(doc);
  try {
    const pdf = await window.pdfjsLib.getDocument({ url: source.url, withCredentials: true }).promise;
    const limit = Math.min(pdf.numPages, maxPages);
    const chunks = [];
    for (let p = 1; p <= limit; p += 1) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const text = tc.items.map((it) => it.str).join(' ').replace(/\s+/g, ' ').trim();
      chunks.push(`--- Page ${p} ---\n${text || '[No embedded Unicode text on this page — use Bengali OCR]'}`);
    }
    if (pdf.numPages > limit) {
      chunks.push(`\n[Showing first ${limit} of ${pdf.numPages} pages.]`);
    }
    pdf.destroy?.();
    return chunks.join('\n\n');
  } finally {
    if (source.isObjectUrl) URL.revokeObjectURL(source.url);
  }
}

/**
 * Prepares an image URL (converting PDF page to high-DPI PNG canvas if needed) for OCR.
 */
export async function prepareOcrImageInput(doc, pageNumber = 1) {
  const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
  const source = await resolveDocumentSourceUrl(doc);

  try {
    if (stdType === 'PDF') {
      ensurePdfWorkerConfigured();
      const pdf = await window.pdfjsLib.getDocument({ url: source.url, withCredentials: true }).promise;
      const targetPage = Math.min(Math.max(1, pageNumber), pdf.numPages);
      const page = await pdf.getPage(targetPage);
      const vp = page.getViewport({ scale: 2.0 });
      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
      const dataUrl = canvas.toDataURL('image/png');
      pdf.destroy?.();
      return { imageInput: dataUrl, cleanup: () => {} };
    }

    if (stdType === 'Image (TIFF)' && window.UTIF) {
      const buf = await loadArrayBuffer(source, null);
      const ifds = window.UTIF.decode(buf);
      window.UTIF.decodeImage(buf, ifds[0]);
      const rgba = window.UTIF.toRGBA8(ifds[0]);
      const canvas = document.createElement('canvas');
      canvas.width = ifds[0].width;
      canvas.height = ifds[0].height;
      const ctx = canvas.getContext('2d');
      const imgData = ctx.createImageData(ifds[0].width, ifds[0].height);
      imgData.data.set(rgba);
      ctx.putImageData(imgData, 0, 0);
      return { imageInput: canvas.toDataURL('image/png'), cleanup: () => {} };
    }

    return {
      imageInput: source.url,
      cleanup: () => {
        if (source.isObjectUrl) URL.revokeObjectURL(source.url);
      },
    };
  } catch (err) {
    if (source.isObjectUrl) URL.revokeObjectURL(source.url);
    throw err;
  }
}
