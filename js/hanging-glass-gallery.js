/**
 * WBADMIP Visual Knowledge Gallery — 3D Hanging Glass Showcase
 * ------------------------------------------------------------
 * Adapted for the WBADMIP Government Knowledge Portal (Vanilla ES Modules + Three.js):
 *  - Uses crystal-clear 3D hanging acrylic frames with studio Rim/PMREM reflections (RoomEnvironment)
 *  - Glass-breaking/cracking/shattering completely removed; frames stay intact & authoritative
 *  - Dynamically sourced from approved library documents (images, PDFs, PPTX slides, documents)
 *    plus verified WBADMIP Photo Gallery photographs, balanced for topic & format diversity
 *  - Preserves original image aspect ratios cleanly inside each acrylic frame without cropping
 *  - Continuous seamless horizontal cycling across ALL available resources (10, 25, 50+)
 *  - Pauses on hover / reduced-motion / offscreen IntersectionObserver, supports keyboard + static fallback
 */

import * as THREE from '../vendor/three/three.module.js';
import { RoomEnvironment } from '../vendor/three/examples/jsm/environments/RoomEnvironment.js';

import { listGalleryPhotos } from './storage.js';
import { escapeHtml, normalizeStandardFileType } from './filters.js';
import {
  getDocumentReadingMeta,
  getLocalizedFileType,
  getLocalizedTopicName,
  getPortalLanguage,
  t,
} from './i18n.js';
import { openImageLightbox } from './lightbox.js';
import { generateDocumentThumbnailDataUrl } from './viewer.js';

const FRAME_SLOTS = [
  { x: 0, y: 0.06, z: 0.15, s: 1.0 },
  { x: 3.4, y: 0.56, z: -2.25, s: 0.66 },
  { x: 6.5, y: -0.14, z: -0.85, s: 0.88 },
  { x: 9.7, y: 0.48, z: -2.85, s: 0.6 },
  { x: 12.6, y: 0.02, z: -0.4, s: 0.94 },
  { x: 15.8, y: 0.5, z: -1.9, s: 0.72 },
];

const SPAN = 19.2;
const PANE = { w: 2.55, h: 2.6, d: 0.22, rim: 0.14, round: 0.13 };

let activeGalleryCleanup = null;

export function destroyHangingGlassGallery() {
  if (typeof activeGalleryCleanup === 'function') {
    try {
      activeGalleryCleanup();
    } catch (_) {
      // Ignore cleanup errors on rapid route changes
    }
    activeGalleryCleanup = null;
  }
}

function roundedRect(w, h, r, path = new THREE.Shape()) {
  const x = -w / 2;
  const y = -h / 2;
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}

/**
 * Builds a balanced, non-duplicate gallery feed mixing topics and formats
 * (Images, PDFs, Presentations, Docs, and verified Gallery field photographs).
 */
function buildBalancedGalleryFeed(documents, categories, galleryPhotos, canReadContent) {
  const lang = getPortalLanguage();
  const categoryMap = Object.fromEntries((categories || []).map((c) => [c.id, c]));
  const approvedDocs = (documents || []).filter((d) => d.status === 'approved' || d.status === 'confirmed');

  // Sort docs newest first, prioritizing visual / featured resources
  const sortedDocs = [...approvedDocs].sort((a, b) => {
    const featDiff = (b.isFeatured || b.overview?.isFeatured ? 1 : 0) - (a.isFeatured || a.overview?.isFeatured ? 1 : 0);
    if (featDiff !== 0) return featDiff;
    return Date.parse(b.uploadDate || 0) - Date.parse(a.uploadDate || 0);
  });

  // Group docs by topic and interleave round-robin for diversity
  const buckets = new Map();
  sortedDocs.forEach((doc) => {
    const key = doc.categoryId || 'other';
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(doc);
  });

  const interleavedDocs = [];
  let added = true;
  while (added) {
    added = false;
    buckets.forEach((list) => {
      if (list.length > 0) {
        interleavedDocs.push(list.shift());
        added = true;
      }
    });
  }

  const seenUrls = new Set();
  const feed = [];

  interleavedDocs.forEach((doc) => {
    const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
    const readingMeta = getDocumentReadingMeta(doc, lang);
    const cat = categoryMap[doc.categoryId];
    const topicName = cat ? getLocalizedTopicName(cat, lang) : '';
    const thumb = (doc.thumbnailUrl || doc.overview?.thumbnailUrl || '').trim();
    const isDirectImage = canReadContent && (stdType === 'Image' || stdType === 'Image (SVG)');
    const imageUrl = thumb || (isDirectImage ? (doc.contentUrl || '') : '');
    if (imageUrl) seenUrls.add(imageUrl);

    feed.push({
      kind: 'document',
      id: doc.id,
      doc,
      title: readingMeta.title || doc.englishTitle || doc.title || 'WBADMIP Resource',
      categoryName: topicName || 'WBADMIP Library',
      stdType,
      typeLabel: getLocalizedFileType(stdType, lang),
      imageUrl,
      aspectHint: stdType === 'Presentation' ? 16 / 9 : stdType === 'PDF' ? 0.78 : 1.15,
    });
  });

  // Interleave verified field gallery photographs cleanly after the first few documents
  const galleryItems = (galleryPhotos || [])
    .filter((p) => p.image_url && !seenUrls.has(p.image_url))
    .slice(0, 24)
    .map((p, idx) => ({
      kind: 'gallery',
      id: `gallery-photo-${p.id || idx}`,
      photo: p,
      galleryIndex: galleryPhotos.indexOf(p),
      title: p.title || p.caption || `WBADMIP Field Photo #${p.display_order || idx + 1}`,
      categoryName: t('nav.gallery', lang),
      stdType: 'Image',
      typeLabel: getLocalizedFileType('Image', lang),
      imageUrl: p.image_url,
      fallbackUrl: p.source_url || '',
      aspectHint: p.width && p.height ? p.width / p.height : 1.33,
    }));

  // Blend field photographs in cleanly between diverse document items
  const blended = [];
  let gCursor = 0;
  for (let i = 0; i < feed.length; i += 1) {
    blended.push(feed[i]);
    if (gCursor < galleryItems.length && (i === 0 || i % 2 === 1)) {
      blended.push(galleryItems[gCursor]);
      gCursor += 1;
    }
  }
  while (gCursor < galleryItems.length) {
    blended.push(galleryItems[gCursor]);
    gCursor += 1;
  }

  return blended;
}

/**
 * Generates an editorial WBADMIP preview card texture onto a high-DPI HTMLCanvas
 * for non-image formats (Word Document, Spreadsheet, CSV, fallback PDF/PPTX).
 */
function buildEditorialCardTexture(item, badgeColor = '#17613e') {
  const canvas = document.createElement('canvas');
  canvas.width = 620;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Subtle cream-white card background
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(1, '#f2f7f4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Header band
  ctx.fillStyle = '#124b32';
  ctx.fillRect(0, 0, canvas.width, 96);
  ctx.fillStyle = '#d6a84b';
  ctx.fillRect(0, 96, canvas.width, 6);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 21px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
  ctx.fillText('WBADMIP KNOWLEDGE ARCHIVE', 32, 42);

  ctx.fillStyle = '#cde8d7';
  ctx.font = '600 17px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
  ctx.fillText((item.categoryName || '').slice(0, 44), 32, 74);

  // Format Badge Pill
  const badgeText = (item.typeLabel || item.stdType || 'RESOURCE').toUpperCase();
  ctx.font = '700 18px Inter, sans-serif';
  const bw = Math.min(340, ctx.measureText(badgeText).width + 38);
  ctx.fillStyle = badgeColor;
  ctx.beginPath();
  ctx.roundRect(32, 132, bw, 38, 8);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(badgeText, 50, 157);

  // Wrapped Title
  ctx.fillStyle = '#14291e';
  ctx.font = '700 31px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
  const words = String(item.title || '').split(/\s+/);
  let line = '';
  let y = 230;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > 550 && line) {
      ctx.fillText(line, 32, y);
      line = words[i];
      y += 42;
      if (y > 460) break;
    } else {
      line = test;
    }
  }
  if (line && y <= 490) ctx.fillText(line, 32, y);

  // Footer rule
  ctx.strokeStyle = '#d3e3da';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(32, 540);
  ctx.lineTo(588, 540);
  ctx.stroke();

  ctx.fillStyle = '#17613e';
  ctx.font = '600 19px Inter, "Noto Sans Bengali", "Noto Sans Devanagari", sans-serif';
  ctx.fillText('West Bengal Accelerated Development of Minor Irrigation Project', 32, 582);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return { texture: tex, aspect: canvas.width / canvas.height };
}

function drawBitmapPreserveAspectToTexture(imgEl, maxAnisotropy) {
  const nw = imgEl.naturalWidth || imgEl.width || 640;
  const nh = imgEl.naturalHeight || imgEl.height || 480;
  const tex = new THREE.Texture(imgEl);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return { texture: tex, aspect: nw / nh };
}

function renderStaticFallback(mountEl, feed, onOpenItem, lang) {
  const visibleItems = feed.slice(0, 8);
  mountEl.innerHTML = `
    <div class="hgg-fallback-grid">
      ${visibleItems
        .map(
          (item, idx) => `
        <button type="button" class="hgg-fallback-card" data-hgg-static-idx="${idx}">
          <div class="hgg-fallback-card__media">
            ${
              item.imageUrl
                ? `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" loading="lazy">`
                : `<div class="hgg-fallback-card__badge">${escapeHtml(item.typeLabel)}</div>`
            }
          </div>
          <div class="hgg-fallback-card__body">
            <span class="hgg-fallback-card__cat">${escapeHtml(item.categoryName)}</span>
            <strong class="hgg-fallback-card__title">${escapeHtml(item.title)}</strong>
          </div>
        </button>
      `
        )
        .join('')}
    </div>
  `;
  mountEl.querySelectorAll('[data-hgg-static-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-hgg-static-idx') || 0);
      if (visibleItems[idx]) onOpenItem(visibleItems[idx]);
    });
  });
}

export async function mountHangingGlassGallery(sectionEl, { documents, categories, canReadContent, actions }) {
  destroyHangingGlassGallery();
  if (!sectionEl) return;

  const lang = getPortalLanguage();
  const stageEl = sectionEl.querySelector('#hgg-stage');
  const hudCatEl = sectionEl.querySelector('#hgg-hud-cat');
  const hudTypeEl = sectionEl.querySelector('#hgg-hud-type');
  const hudTitleEl = sectionEl.querySelector('#hgg-hud-title');
  const hudCountEl = sectionEl.querySelector('#hgg-hud-count');
  const hudOpenBtn = sectionEl.querySelector('#hgg-hud-open');
  const prevBtn = sectionEl.querySelector('#hgg-ctrl-prev');
  const pauseBtn = sectionEl.querySelector('#hgg-ctrl-pause');
  const nextBtn = sectionEl.querySelector('#hgg-ctrl-next');
  if (!stageEl) return;

  // Fetch verified gallery photos cleanly to enrich the feed alongside approved documents
  let galleryPhotos = [];
  try {
    const payload = await listGalleryPhotos();
    galleryPhotos = payload?.results || [];
  } catch (_) {
    galleryPhotos = [];
  }

  if (!document.body.contains(sectionEl)) return;

  const feed = buildBalancedGalleryFeed(documents, categories, galleryPhotos, canReadContent);
  if (feed.length === 0) {
    if (hudTitleEl) hudTitleEl.textContent = t('lib.emptyTitle', lang);
    return;
  }

  const allLightboxImages = galleryPhotos.map((p) => ({
    src: p.image_url,
    title: p.title || 'WBADMIP Field Photograph',
    caption: p.caption || (p.district ? `District: ${p.district}` : 'Official WBADMIP Photo Gallery'),
  }));

  const openResource = (item) => {
    if (!item) return;
    if (item.kind === 'gallery') {
      if (allLightboxImages.length > 0 && item.galleryIndex >= 0) {
        openImageLightbox({ images: allLightboxImages, initialIndex: item.galleryIndex });
      } else {
        actions.navigateToGallery();
      }
      return;
    }
    const doc = item.doc;
    const canonicalRoute = (doc.canonicalRoute || doc.overview?.canonicalRoute || '').trim();
    if (canonicalRoute && typeof actions.navigateToCanonicalResource === 'function') {
      actions.navigateToCanonicalResource(canonicalRoute);
    } else {
      window.history.pushState({}, '', `/#document/${encodeURIComponent(doc.id)}`);
      actions.renderCurrentRoute();
    }
  };

  // Check WebGL availability cleanly before initializing Three.js
  const canvas = document.createElement('canvas');
  canvas.className = 'hgg-canvas';
  canvas.setAttribute('aria-label', t('dash.hgg.title', lang));
  stageEl.innerHTML = '';
  stageEl.appendChild(canvas);

  let gl;
  try {
    gl = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (_) {
    renderStaticFallback(stageEl, feed, openResource, lang);
    return;
  }

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let disposed = false;
  let userPaused = false;

  gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  gl.outputColorSpace = THREE.SRGBColorSpace;
  gl.setClearColor(0x000000, 0);
  gl.toneMapping = THREE.ACESFilmicToneMapping;
  gl.toneMappingExposure = 1.06;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0c2419, 9, 20);

  const pmrem = new THREE.PMREMGenerator(gl);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 60);
  camera.position.set(0, 0.06, 6.2);

  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(-3, 5, 6);
  scene.add(keyLight);

  const disposables = [];
  const keep = (obj) => {
    disposables.push(obj);
    return obj;
  };

  // Base 1x1 normalized acrylic block geometries scaled per frame's real aspect ratio
  const ringShape = roundedRect(PANE.w + PANE.rim * 2, PANE.h + PANE.rim * 2, PANE.round);
  ringShape.holes.push(roundedRect(PANE.w, PANE.h, 0.025, new THREE.Path()));
  const ringGeo = keep(
    new THREE.ExtrudeGeometry(ringShape, {
      depth: PANE.d,
      bevelEnabled: true,
      bevelSize: 0.032,
      bevelThickness: 0.032,
      bevelSegments: 3,
      curveSegments: 6,
    })
  );
  ringGeo.translate(0, 0, -PANE.d / 2);

  const ringMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0.04,
      transparent: true,
      opacity: 0.19,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.9,
      depthWrite: false,
    })
  );
  const rimGeo = keep(new THREE.EdgesGeometry(ringGeo, 28));
  const rimMat = keep(new THREE.LineBasicMaterial({ color: 0xe6f5ed, transparent: true, opacity: 0.56 }));
  const sheetGeo = keep(new THREE.ShapeGeometry(roundedRect(PANE.w + PANE.rim * 2, PANE.h + PANE.rim * 2, PANE.round), 6));
  const sheetMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0.02,
      transparent: true,
      opacity: 0.07,
      clearcoat: 1,
      envMapIntensity: 2.1,
      depthWrite: false,
    })
  );
  const photoGeo = keep(new THREE.PlaneGeometry(PANE.w, PANE.h));
  const clampGeo = keep(new THREE.BoxGeometry(0.28, 0.34, PANE.d + 0.14));
  const clampMat = keep(
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.05,
      transparent: true,
      opacity: 0.32,
      clearcoat: 1,
      envMapIntensity: 2.5,
      depthWrite: false,
    })
  );
  const clampEdgeGeo = keep(new THREE.EdgesGeometry(clampGeo));
  const wireMat = keep(new THREE.LineBasicMaterial({ color: 0xbdd4c7, transparent: true, opacity: 0.34 }));

  const texCache = new Map();
  const maxAniso = Math.min(8, gl.capabilities.getMaxAnisotropy());

  const resolveItemVisual = async (item) => {
    if (texCache.has(item.id)) return texCache.get(item.id);

    const applyImageUrl = (url, fallbackUrl = '') =>
      new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(drawBitmapPreserveAspectToTexture(img, maxAniso));
        img.onerror = () => {
          if (fallbackUrl && img.dataset.fbTried !== '1') {
            img.dataset.fbTried = '1';
            img.src = fallbackUrl;
            return;
          }
          resolve(null);
        };
        img.src = url;
      });

    let resolved = null;
    if (item.imageUrl) {
      resolved = await applyImageUrl(item.imageUrl, item.fallbackUrl);
    } else if (item.doc && (item.stdType === 'PDF' || item.stdType === 'Presentation')) {
      const dataUrl = await generateDocumentThumbnailDataUrl(item.doc, 460);
      if (dataUrl) {
        resolved = await applyImageUrl(dataUrl);
      }
    }

    if (!resolved) {
      const badgeHex =
        item.stdType === 'PDF'
          ? '#a12020'
          : item.stdType === 'Presentation'
          ? '#5b3191'
          : item.stdType === 'Image'
          ? '#145b91'
          : '#17613e';
      resolved = buildEditorialCardTexture(item, badgeHex);
    }

    if (disposed) {
      resolved.texture.dispose();
      return null;
    }

    texCache.set(item.id, resolved);
    return resolved;
  };

  const applyFrameAspectAndTexture = (slot, visual) => {
    if (!visual || disposed) return;
    slot.photoMat.map = visual.texture;
    slot.photoMat.needsUpdate = true;

    // Preserve natural image proportions inside the acrylic frame without cropping
    const clampedAspect = Math.max(0.62, Math.min(1.65, visual.aspect || 1));
    let scaleX = 1;
    let scaleY = 1;
    if (clampedAspect >= 1) {
      scaleX = Math.min(1.25, Math.sqrt(clampedAspect));
      scaleY = scaleX / clampedAspect;
    } else {
      scaleY = Math.min(1.2, 1 / Math.sqrt(clampedAspect));
      scaleX = scaleY * clampedAspect;
    }
    slot.frameBody.scale.set(scaleX, scaleY, 1);
    slot.hardware.position.y = ((PANE.h + PANE.rim * 2) * scaleY) / 2;
  };

  let feedCursor = 0;
  const slots = FRAME_SLOTS.map((f, i) => {
    const group = new THREE.Group();
    group.scale.setScalar(f.s);

    const frameBody = new THREE.Group();
    const itemIdx = i % feed.length;
    feedCursor = i;

    const initialVisual = buildEditorialCardTexture(feed[itemIdx]);
    const photoMat = keep(new THREE.MeshBasicMaterial({ map: initialVisual.texture }));
    const photo = new THREE.Mesh(photoGeo, photoMat);
    photo.userData.slotIndex = i;
    frameBody.add(photo);

    const glass = new THREE.Group();
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.renderOrder = 2;
    glass.add(ring);
    glass.add(new THREE.LineSegments(rimGeo, rimMat));
    for (const z of [PANE.d / 2 + 0.03, -PANE.d / 2 - 0.03]) {
      const sheet = new THREE.Mesh(sheetGeo, sheetMat);
      sheet.position.z = z;
      sheet.renderOrder = 3;
      glass.add(sheet);
    }
    frameBody.add(glass);
    group.add(frameBody);

    const hardware = new THREE.Group();
    hardware.position.y = (PANE.h + PANE.rim * 2) / 2;
    for (const sx of [-1, 1]) {
      const x = sx * PANE.w * 0.34;
      const clamp = new THREE.Mesh(clampGeo, clampMat);
      clamp.position.set(x, -0.05, 0);
      hardware.add(clamp);
      const clampEdges = new THREE.LineSegments(clampEdgeGeo, rimMat);
      clampEdges.position.copy(clamp.position);
      hardware.add(clampEdges);
      const wg = keep(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(x, 0.12, 0),
          new THREE.Vector3(x * 0.55, 36, 0),
        ])
      );
      hardware.add(new THREE.Line(wg, wireMat));
    }
    group.add(hardware);
    scene.add(group);

    const slot = {
      group,
      frameBody,
      hardware,
      photo,
      photoMat,
      itemIdx,
      sway: i * 1.45,
      lean: 0,
      lastWrapLap: 0,
      loadingToken: 0,
    };

    const token = ++slot.loadingToken;
    resolveItemVisual(feed[itemIdx]).then((vis) => {
      if (vis && slot.loadingToken === token) {
        applyFrameAspectAndTexture(slot, vis);
      }
    });

    return slot;
  });

  let W = 1;
  let H = 1;
  const ro = new ResizeObserver(([entry]) => {
    if (!entry || disposed) return;
    W = Math.max(1, entry.contentRect.width);
    H = Math.max(1, entry.contentRect.height);
    gl.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = camera.aspect < 0.85 ? 54 : 40;
    camera.position.z = camera.aspect < 0.85 ? 8.3 : camera.aspect < 1.25 ? 7.2 : 6.1;
    camera.updateProjectionMatrix();
  });
  ro.observe(canvas);

  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(9, 9);
  const st = {
    pan: 0,
    vel: 0,
    drag: false,
    isHovered: false,
    lastX: 0,
    moved: 0,
    hoverSlot: -1,
    px: 0,
    py: 0,
    cx: 0,
    cy: 0,
    activeIdx: 0,
  };

  const updateHud = (idx) => {
    const safeIdx = ((idx % feed.length) + feed.length) % feed.length;
    st.activeIdx = safeIdx;
    const item = feed[safeIdx];
    if (!item) return;
    if (hudCatEl) hudCatEl.textContent = item.categoryName;
    if (hudTypeEl) hudTypeEl.textContent = item.typeLabel;
    if (hudTitleEl) hudTitleEl.textContent = item.title;
    if (hudCountEl) hudCountEl.textContent = `${String(safeIdx + 1).padStart(2, '0')} / ${String(feed.length).padStart(2, '0')}`;
  };

  updateHud(0);

  const pickSlot = (x, y) => {
    ndc.set((x / W) * 2 - 1, -(y / H) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hits = ray.intersectObjects(slots.map((s) => s.photo), false);
    return hits.length ? hits[0].object.userData.slotIndex : -1;
  };

  const onEnter = () => { st.isHovered = true; };
  const onLeave = () => { st.isHovered = false; st.hoverSlot = -1; };
  const onDown = (e) => {
    st.drag = true;
    st.lastX = e.clientX;
    st.moved = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
  };
  const onMove = (e) => {
    st.hoverSlot = pickSlot(e.offsetX, e.offsetY);
    st.px = (e.offsetX / W) * 2 - 1;
    st.py = (e.offsetY / H) * 2 - 1;
    canvas.style.cursor = st.hoverSlot >= 0 && !st.drag ? 'pointer' : st.drag ? 'grabbing' : 'grab';
    if (!st.drag) return;
    const dx = e.clientX - st.lastX;
    st.lastX = e.clientX;
    st.moved += Math.abs(dx);
    st.pan -= dx * 0.011;
    st.vel = -dx * 0.55;
  };
  const onUp = (e) => {
    st.drag = false;
    if (st.moved < 6) {
      const hitSlot = pickSlot(e.offsetX, e.offsetY);
      if (hitSlot >= 0) {
        openResource(feed[slots[hitSlot].itemIdx]);
      }
    }
  };

  sectionEl.addEventListener('pointerenter', onEnter);
  sectionEl.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      st.vel -= 1.85;
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      st.vel += 1.85;
    });
  }
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      pauseBtn.textContent = userPaused ? t('dash.hgg.resume', lang) : t('dash.hgg.pause', lang);
      pauseBtn.setAttribute('aria-pressed', String(userPaused));
    });
  }
  if (hudOpenBtn) {
    hudOpenBtn.addEventListener('click', () => openResource(feed[st.activeIdx]));
  }

  let clock = 0;
  let last = performance.now();
  let raf = 0;
  let visible = true;

  const animate = () => {
    if (disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;

    const reduce = reduceMotionQuery.matches;
    const paused = reduce || userPaused || st.isHovered;

    if (!st.drag) {
      st.vel *= Math.exp(-dt * 3.0);
      const autoDrift = paused ? 0 : 0.088;
      st.pan += autoDrift * dt + st.vel * dt * 0.025;
    }

    st.cx += ((reduce ? 0 : st.px) - st.cx) * Math.min(1, dt * 3);
    st.cy += ((reduce ? 0 : st.py) - st.cy) * Math.min(1, dt * 3);
    camera.position.x = st.cx * 0.28;
    camera.position.y = 0.06 - st.cy * 0.14;
    camera.lookAt(camera.position.x * 0.45, 0.06, -1.8);

    let frontSlot = 0;
    let frontDist = Infinity;

    slots.forEach((slot, i) => {
      const f = FRAME_SLOTS[i];
      const shifted = f.x - st.pan * 2.8 + SPAN * 1.5;
      const lap = Math.floor(shifted / SPAN);

      // Cycle cleanly to the next approved resource whenever a slot wraps around the track
      if (lap !== slot.lastWrapLap && feed.length > FRAME_SLOTS.length) {
        slot.lastWrapLap = lap;
        feedCursor = (feedCursor + 1) % feed.length;
        slot.itemIdx = feedCursor;
        const token = ++slot.loadingToken;
        resolveItemVisual(feed[slot.itemIdx]).then((vis) => {
          if (vis && slot.loadingToken === token) {
            applyFrameAspectAndTexture(slot, vis);
          }
        });
      }

      const x = ((shifted % SPAN) + SPAN) % SPAN - SPAN / 2;
      const sway = reduce ? 0 : Math.sin(clock * 0.65 + slot.sway);
      slot.lean += ((st.hoverSlot === i ? 1 : 0) - slot.lean) * Math.min(1, dt * 7);
      const yaw = (-0.4 + x * -0.036 + sway * 0.045) * (1 - slot.lean * 0.88);

      slot.group.position.set(x, f.y + sway * 0.032, f.z + slot.lean * 0.45);
      slot.group.rotation.set(0.032 * sway, yaw, 0.015 * sway * (1 - slot.lean));

      const dist = Math.abs(x) + Math.abs(f.z) * 0.55;
      if (dist < frontDist) {
        frontDist = dist;
        frontSlot = i;
      }
    });

    const targetIdx = st.hoverSlot >= 0 ? slots[st.hoverSlot].itemIdx : slots[frontSlot].itemIdx;
    if (targetIdx !== st.activeIdx) {
      updateHud(targetIdx);
    }

    gl.render(scene, camera);
    raf = visible ? requestAnimationFrame(animate) : 0;
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible && !raf && !disposed) {
      last = performance.now();
      raf = requestAnimationFrame(animate);
    }
  });
  io.observe(canvas);
  raf = requestAnimationFrame(animate);

  activeGalleryCleanup = () => {
    disposed = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    sectionEl.removeEventListener('pointerenter', onEnter);
    sectionEl.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    disposables.forEach((d) => d.dispose());
    texCache.forEach((entry) => entry.texture.dispose());
    texCache.clear();
    envTex.dispose();
    pmrem.dispose();
    gl.dispose();
  };
}
