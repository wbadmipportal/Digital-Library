/**
 * WBADMIP Illustrated Knowledge Guide — Nursery Seedling Production Method
 * ----------------------------------------------------------------------
 * Explains plug-tray nursery seedling production using cocopeat and vermicompost,
 * pairing the original Bengali poster (wbadmip-photo-004: নার্সারীতে চারা উৎপাদন
 * পদ্ধতি, DPMU Murshidabad) with its supporting English/Bengali visual guide.
 *
 * Strictly avoids adding unverified ratios, soaking durations, chemical rates,
 * or unsupported technical prescriptions.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const NURSERY_STEPS = [
  {
    num: '01',
    anchor: 'ns-step-01',
    title: 'Clean the Plug Tray',
    bengaliSource: 'প্রথম ধাপ: প্লাগ ট্রে ভালো করে পরিষ্কার করতে হবে।',
    whatItMeans:
      'Washing and clearing every reused or dusty plug tray thoroughly before filling it with fresh seedling media.',
    howItWorks:
      'Brush or rinse out dried organic dust, root fragments, and dirt from each individual plug cell and allow excess rinse water to drain.',
    whyMattersBenefit:
      'A clean tray removes residue from earlier batches and gives newly sown seeds a cleaner, more hygienic growing environment.',
  },
  {
    num: '02',
    anchor: 'ns-step-02',
    title: 'Prepare the Cocopeat',
    bengaliSource: 'দ্বিতীয় ধাপ: বীজ দেওয়ার আগে কোকো পিটকে ভালো করে জলে ভিজিয়ে রাখতে হবে।',
    whatItMeans:
      'Soaking compressed or dry cocopeat properly in clean water prior to sowing so it expands and absorbs moisture evenly.',
    howItWorks:
      'Place cocopeat in clean water until dry blocks loosen completely into a soft, spongy, moist fibrous bed ready for mixing.',
    whyMattersBenefit:
      'Moistened cocopeat stays airy and holds steady moisture around germinating seeds without drying out rapidly into hard lumps.',
  },
  {
    num: '03',
    anchor: 'ns-step-03',
    title: 'Mix Cocopeat and Vermicompost',
    bengaliSource: 'তৃতীয় ধাপ: কেঁচো সার আর কোকোপিটকে একসাথে ভালো করে মিশিয়ে নিতে হবে।',
    whatItMeans:
      'Blending moistened cocopeat and mature, sieved vermicompost together until both components form a uniform growing mixture.',
    howItWorks:
      'Turn and mix both organic materials thoroughly by hand on a clean surface so nutrients and moisture-holding fibres are distributed evenly.',
    whyMattersBenefit:
      'Combining soft moisture-retaining cocopeat with gentle organic vermicompost supports delicate emerging roots during early nursery growth.',
  },
  {
    num: '04',
    anchor: 'ns-step-04',
    title: 'Fill the Plug Tray Cells',
    bengaliSource: 'চতুর্থ ধাপ: কোকোপিট আর কেঁচো সারের মিশ্রণটা প্লাগ ট্রের প্রত্যেকটা ফাঁকা জায়গায় হালকাভাবে ভরে দিতে হবে।',
    whatItMeans:
      'Placing the prepared cocopeat-vermicompost mixture lightly into every cell cavity of the cleaned plug tray.',
    howItWorks:
      'Spread the mixture across the tray and fill each hollow cell gently without packing or compressing it too tightly.',
    whyMattersBenefit:
      'Light, uncompacted filling keeps essential air spaces open so tiny roots can breathe and spread cleanly inside each plug.',
  },
  {
    num: '05',
    anchor: 'ns-step-05',
    title: 'Sow the Seeds',
    bengaliSource: 'পঞ্চম ধাপ: প্লাগ ট্রেতে যে কোকোপিট দেওয়া হলো ঠিক তার মাঝে হালকা করে একটা বীজ ঢুকিয়ে দিতে হবে।',
    whatItMeans:
      'Placing one clean seed gently into the centre of each filled plug-tray cell rather than scattering multiple seeds together.',
    howItWorks:
      'Press a shallow finger-tip hollow at the centre of each cell, place a single seed gently inside, and cover it lightly with soft media.',
    whyMattersBenefit:
      'One seed per cell avoids crowding, lowers seed wastage, and lets each seedling form an intact root plug for low-shock transplanting.',
  },
  {
    num: '06',
    anchor: 'ns-step-06',
    title: 'Water and Raise Seedlings',
    bengaliSource: 'ষষ্ঠ ধাপ: মাঝে মাঝে কয়েক দিন পর জল দিতে হবে, কিছু দিন পর সম্পূর্ণ চারা তৈরী হয়ে যাবে।',
    whatItMeans:
      'Providing gentle, periodic watering and basic care as seedlings emerge and mature inside their individual plug cells.',
    howItWorks:
      'Sprinkle water lightly whenever surface moisture drops, avoiding harsh splashes that could wash exposed seeds out of shallow cells.',
    whyMattersBenefit:
      'Steady moisture care supports uniform sprouting and sturdy young seedlings ready to lift out with intact root balls for field planting.',
  },
];

const VERIFIED_NURSERY_DOCS = [
  { legacy: 'wbadmip-photo-004', fallbackTitle: 'Nursery Seedling Production Method (Original Poster)' },
  { legacy: 'wbadmip-photo-005', fallbackTitle: 'Benefits of Vermicompost' },
  { legacy: 'wbadmip-doc-009', fallbackTitle: 'Vermicompost Preparation & Bed Precautions Guide (Jalpaiguri)' },
  { legacy: 'wbadmip-doc-010', fallbackTitle: 'Agriculture & Fisheries Support Services under ADMI (Jalpaiguri)' },
];

function openNurseryLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `
      <a href="${escapeHtml(src)}" download class="btn btn--secondary">Download Image</a>
      <button type="button" class="btn btn--primary" id="ns-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#ns-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderNurserySeedlingArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  containerEl.innerHTML = `
    <article class="ms-article ns-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-ns-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-ns-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Nursery Seedling Production Method</span>
        </nav>
        <div class="ms-meta-text">Source Credit: WBADMIP &bull; ADMI Project, DPMU Murshidabad</div>
      </div>

      <header class="ms-hero ns-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: Agriculture &amp; Horticulture</span>
          <span class="badge badge--ftype">Content Type: Illustrated Knowledge Guide</span>
          <span class="badge badge--lang">Original Language: Bengali &bull; Display: English</span>
        </div>
        <h1 class="ms-hero__title">Nursery Seedling Production Method</h1>
        <p class="ms-hero__subtitle ns-hero__subtitle">A Step-by-Step Guide to Raising Healthy Seedlings</p>
        <p class="ms-hero__bn" lang="bn">নার্সারীতে চারা উৎপাদন পদ্ধতি &mdash; আদমি প্রকল্প, DPMU Murshidabad</p>
      </header>

      <!-- VISUALS AT THE START: Original Source + Visual Guide -->
      <section class="ms-section" id="ns-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Material</span>
                <h2 class="ms-visual-card__title">Original Source</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ns-zoom="${assetUrl('/assets/nursery-seedling/original-source.jpg')}"
                data-ns-zoom-title="Original Source — নার্সারীতে চারা উৎপাদন পদ্ধতি"
                data-ns-zoom-cap="Unmodified original WBADMIP Bengali six-step poster on nursery seedling production using plug trays, cocopeat, and vermicompost."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/nursery-seedling/original-source.jpg')}"
                alt="Original Bengali poster illustrating six steps of nursery seedling production in plug trays"
                class="ms-clickable-img"
                data-ns-zoom="${assetUrl('/assets/nursery-seedling/original-source.jpg')}"
                data-ns-zoom-title="Original Source — নার্সারীতে চারা উৎপাদন পদ্ধতি"
                data-ns-zoom-cap="Unmodified original WBADMIP Bengali six-step poster on nursery seedling production using plug trays, cocopeat, and vermicompost."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unmodified from the original WBADMIP / ADMI Project (DPMU Murshidabad) Bengali six-step poster (<strong><span lang="bn">নার্সারীতে চারা উৎপাদন পদ্ধতি</span></strong>).
            </figcaption>
          </figure>

          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Supporting Explanatory Infographic</span>
                <h2 class="ms-visual-card__title">Visual Guide</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ns-zoom="${assetUrl('/assets/nursery-seedling/visual-guide.png')}"
                data-ns-zoom-title="Visual Guide — Nursery Seedling Production Method"
                data-ns-zoom-cap="Bilingual English and Bengali step-by-step visual guide illustrating plug-tray cleaning, cocopeat preparation, mixing, filling, sowing, and watering."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/nursery-seedling/visual-guide.png')}"
                alt="Bilingual English and Bengali visual guide showing the six plug-tray nursery seedling production steps"
                class="ms-clickable-img"
                data-ns-zoom="${assetUrl('/assets/nursery-seedling/visual-guide.png')}"
                data-ns-zoom-title="Visual Guide — Nursery Seedling Production Method"
                data-ns-zoom-cap="Bilingual English and Bengali step-by-step visual guide illustrating plug-tray cleaning, cocopeat preparation, mixing, filling, sowing, and watering."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English and Bengali visual guide presenting all six stages and the process flow at a glance. Click either image to view full size.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Understanding the Concept -->
      <section class="ms-section" id="ns-introduction">
        <h2 class="ms-section__heading">Understanding Plug-Tray Nursery Seedling Production</h2>
        <div class="ms-intro-card">
          <p>
            This educational resource demonstrates <strong>nursery seedling production using plug trays, cocopeat and vermicompost</strong>, based on the six practical steps illustrated in the original WBADMIP field material.
          </p>
          <p style="margin-bottom:0;">
            Instead of sowing vegetable or horticulture seeds densely into uneven open ground beds, raising one seedling per plug-tray cell in a clean, light cocopeat-and-vermicompost medium helps protect delicate young roots, keeps moisture even, and supports uniform seedlings ready for careful field transplanting.
          </p>
        </div>
      </section>

      <!-- Six Detailed Step Cards -->
      <section class="ms-section" id="ns-steps">
        <h2 class="ms-section__heading">Detailed Breakdown of All Six Steps</h2>
        <div class="ms-toc-strip" aria-label="Jump to nursery step">
          ${NURSERY_STEPS.map(
            (st) => `
            <a href="#${escapeHtml(st.anchor)}" class="ms-toc-pill" data-ns-scroll="${escapeHtml(st.anchor)}">
              <span>${escapeHtml(st.num)}</span>
              <span>${escapeHtml(st.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${NURSERY_STEPS.map(
            (st) => `
            <article class="ms-activity-card" id="${escapeHtml(st.anchor)}">
              <header class="ms-activity-card__header">
                <span class="ns-step-badge">${escapeHtml(st.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(st.num)}. ${escapeHtml(st.title)}</h3>
                  <div class="ms-activity-card__bn" lang="bn">${escapeHtml(st.bengaliSource)}</div>
                </div>
              </header>
              <div class="ms-activity-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
                <div class="ms-subblock">
                  <h4>What Does It Mean?</h4>
                  <p>${escapeHtml(st.whatItMeans)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>How Is It Practised?</h4>
                  <p>${escapeHtml(st.howItWorks)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>Why It Matters &amp; Expected Benefit</h4>
                  <p>${escapeHtml(st.whyMattersBenefit)}</p>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- How the Six Steps Work Together -->
      <section class="ms-section" id="ns-together">
        <div class="ms-outcomes-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">How the Six Steps Work Together</h2>
          <p class="ms-outcomes-panel__disclaimer">
            Each stage prepares the way for the next—clean trays prevent carry-over dirt, pre-soaked cocopeat supplies steady moisture, vermicompost enriches the medium, loose filling preserves air pores, single-seed placement avoids crowding, and gentle watering supports uniform healthy seedlings without inventing unverified ratios or chemical inputs.
          </p>
        </div>
      </section>

      <!-- Verified Related Knowledge Resources -->
      <section class="ms-section" id="ns-resources">
        <h2 class="ms-section__heading">Related Knowledge Resources</h2>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Verified Nursery &amp; Vermicompost Materials</h3>
            <div class="ms-related-chips">
              ${VERIFIED_NURSERY_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-ns-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
              <a href="/knowledge/vermicompost" class="ms-resource-chip" id="ns-open-vermicompost-guide">
                <span class="badge badge--topic">Knowledge Guide</span>
                <span>Benefits of Vermicompost (Full Guide)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Related Cultivation Video</h3>
            <div class="ms-related-chips">
              <a href="/media/youtube/zcP7Y_Xeuxg" class="ms-resource-chip ms-resource-chip--video" data-ns-vid="zcP7Y_Xeuxg">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Seed Treatment</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-ns-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-ns-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-ns-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openNurseryLightbox(
        el.getAttribute('data-ns-zoom'),
        el.getAttribute('data-ns-zoom-title'),
        el.getAttribute('data-ns-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-ns-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-ns-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-ns-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-ns-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-ns-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-ns-vid'));
    });
  });

  const vcGuideBtn = containerEl.querySelector('#ns-open-vermicompost-guide');
  if (vcGuideBtn) {
    vcGuideBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToVermicompost();
    });
  }
}
