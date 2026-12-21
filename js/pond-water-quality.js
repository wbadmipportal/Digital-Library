/**
 * WBADMIP Technical Knowledge Guide — Fish Pond Water Quality Management
 * ------------------------------------------------------------------------
 * Explains all four pond water quality problems documented in the original
 * WBADMIP / IMAGIN (DPMU Murshidabad) Bengali educational poster (record
 * wbadmip-photo-006), preserving the authentic Bengali illustration and adding
 * a selectable English explanatory infographic.
 *
 * Safety rule: Never invent chemical dosages or publish raw chemical rates as
 * universal pond prescriptions. Always highlight when qualified fisheries
 * validation is required before applying treatments.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const SAFETY_NOTICE_TEXT =
  'Refer to the original technical material and consult a qualified fisheries professional before applying treatment.';

const POND_PROBLEMS = [
  {
    num: '01',
    anchor: 'pq-prob-01',
    urgent: false,
    title: 'Red Layer on the Water Surface',
    bengaliTitle: 'জলের উপরে লালস্তর',
    bengaliCause: 'কারণ: অতিরিক্ত লৌহের উপস্থিতি',
    bengaliRemedyNote:
      'মূল উৎসপত্রে উল্লিখিত উপায়: ধানের খড় বা কলাপাতা পেঁচিয়ে দড়ি তৈরি করে লালস্তর উঠানো; এছাড়া ইউরিয়া ও ফিটকিরি প্রয়োগের উল্লেখ রয়েছে (বিশেষজ্ঞের পরামর্শ সাপেক্ষ)।',
    photo: assetUrl('/assets/pond-water-quality/pond-01-red-layer.jpg'),
    photoAlt: 'Photograph showing a reddish-brown iron surface layer across a fish pond',
    whatItMeans:
      'A thin or patchy reddish, rust-coloured, or oily-looking brownish film forms across the surface of the pond water instead of clean, normal plankton tint. While some reddish blooms can occasionally discolour water, this authentic WBADMIP field source specifically flags excess dissolved iron precipitating on the surface as a primary cause in local ponds.',
    possibleCause:
      'Source-indicated cause: Excess iron (অতিরিক্ত লৌহের উপস্থিতি) entering from groundwater tube-well top-ups, iron-rich pond soils, or seepage. Distinguishing true iron precipitation from certain reddish algal films requires basic water inspection rather than guessing.',
    warningSigns: [
      'Rust-red, orange-brown, or metallic film floating near calm corners or spreading across the surface.',
      'Reddish staining on bamboo poles, pond margins, or feeding trays.',
      'Reduced surface light penetration and visible fish stress or sluggish feeding if heavy layers persist.',
    ],
    managementMeasures: [
      'Physical surface removal (source-described): Twist paddy straw (ধানের খড়) or banana leaves (কলাপাতা) into a long rope and gently drag it across the pond surface to collect and skim off the floating red layer.',
      'Investigate the water source: Check whether recent groundwater pumping or bund seepage is bringing high-iron water into the pond.',
      'Treatment materials mentioned in the original Bengali source: Urea and alum (ফিটকিরি) are noted alongside periodic intervals in the source chart, subject to pond area, water depth, and water-chemistry verification.',
    ],
    safetyNotice: `${SAFETY_NOTICE_TEXT} Exact urea or alum application rates depend on pond area, water depth, iron load, and alkalinity.`,
    whyEarlyMatters:
      'Removing surface iron film early and testing pond water prevents heavy iron deposits from clogging delicate fish gills, blocking sunlight needed for natural oxygen production, and depressing feed intake.',
  },
  {
    num: '02',
    anchor: 'pq-prob-02',
    urgent: false,
    title: 'Green Layer on the Water Surface',
    bengaliTitle: 'জলের উপরে সবুজ স্তর',
    bengaliCause: 'কারণ: অতিরিক্ত শ্যাওলা',
    bengaliRemedyNote:
      'মূল উৎসপত্রে উল্লিখিত উপায়: সার ও খাদ্য প্রয়োগ বন্ধ, আংশিক জল অদলবদল, সিলভার কার্প দ্বারা জৈবিক নিয়ন্ত্রণ; এবং ক্ষারত্ব ও গভীরতা যাচাই সাপেক্ষে কপার সালফেট, চুন বা একোয়াক্লিন ব্যবহারের উল্লেখ রয়েছে।',
    photo: assetUrl('/assets/pond-water-quality/pond-02-green-layer.jpg'),
    photoAlt: 'Photograph showing a dense green algal scum covering a fish pond surface',
    whatItMeans:
      'A dense, bright-green or pea-soup scum forms on top of the water due to an overgrowth of phytoplankton or surface algae (algal bloom). While moderate green plankton supports natural fish food, an uncontrolled surface mat upsets pond oxygen balance.',
    possibleCause:
      'Source-indicated cause: Excessive algae growth (অতিরিক্ত শ্যাওলা), commonly driven by excess nutrients from over-feeding, surplus organic/chemical fertilisers, stagnant water without partial exchange, and strong sunlight.',
    warningSigns: [
      'Thick green carpet or paint-like streaks accumulating along the windward side of the pond.',
      'Water looks dark green with very low transparency, often smelling grassy or musty.',
      'Sharp swings in fish behaviour between sunny afternoons and pre-dawn hours due to overnight dissolved oxygen drop.',
    ],
    managementMeasures: [
      'Pause nutrient inputs immediately: Stop supplementary feeding and fertiliser application (সার ও খাদ্য প্রয়োগ বন্ধ) until the bloom clears.',
      'Controlled partial water exchange: Carefully exchange surface water (about 10% as indicated in the source chart) with clean, oxygenated water where available.',
      'Biological management: Stocking appropriate numbers of phytoplankton-feeding fish such as Silver Carp (সিলভার কার্প) is highlighted in the source as a biological control option.',
      'Treatment materials mentioned in the original Bengali source: Copper sulphate (কপার সালফেট — explicitly subject to pond alkalinity checks), lime (চুন), and Aquaclean (একোয়াক্লিন) for severe blooms.',
    ],
    safetyNotice: `${SAFETY_NOTICE_TEXT} Copper sulphate and algicides can be toxic to fish or cause sudden oxygen crashes if pond alkalinity, depth, and water temperature are not verified by a specialist.`,
    whyEarlyMatters:
      'Excessive algae consume large amounts of dissolved oxygen at night and can die off suddenly in cloudy weather—triggering rapid oxygen depletion and serious fish mortality if left unchecked.',
  },
  {
    num: '03',
    anchor: 'pq-prob-03',
    urgent: false,
    title: 'Turbid or Muddy Pond Water',
    bengaliTitle: 'জলঘোলা',
    bengaliCause: 'কারণ: অতিরিক্ত কাদার উপস্থিতি',
    bengaliRemedyNote:
      'মূল উৎসপত্রে উল্লিখিত উপকরণ: পোড়া চুন, জিপসাম, ফিটকিরি, ইউরিয়া, এসএসপি ও গোবর ব্যবহারের উল্লেখ রয়েছে — প্রকৃত কারণ যাচাই ও বিশেষজ্ঞের পরামর্শ সাপেক্ষে প্রযোজ্য।',
    photo: assetUrl('/assets/pond-water-quality/pond-03-turbid-water.jpg'),
    photoAlt: 'Photograph showing cloudy muddy-brown pond water with high suspended clay or silt',
    whatItMeans:
      'The pond water turns persistently cloudy, muddy grey, or clay-brown because fine soil or silt particles stay suspended in the water column rather than settling cleanly to the pond bottom.',
    possibleCause:
      'Source-indicated cause: Excess suspended soil or mud (অতিরিক্ত কাদার উপস্থিতি). Common triggers include bare eroding pond embankments, muddy rainwater runoff washing into the pond during storms, newly excavated clay bottoms, or bottom-dwelling fish disturbing loose silt.',
    warningSigns: [
      'Opaque brown or muddy-grey water that remains cloudy even on calm, windless days.',
      'Visibility into the pond drops sharply, reducing natural plankton growth.',
      'Silty deposits along pond edges after rain or near inlet drains.',
    ],
    managementMeasures: [
      'Inspect banks and inflows first: Examine pond dykes for erosion, stabilise bare slopes with turf grass, and divert muddy rainwater runoff away from the pond before applying any water-clearing input.',
      'Confirm the cause before treatment: Distinguish clay turbidity from plankton colour (e.g., via a clear-glass settling check or Secchi/fisheries guidance) because muddy turbidity and algal turbidity need different actions.',
      'Treatment materials mentioned in the original Bengali source: Quicklime (পোড়া চুন), gypsum (জিপসাম), alum (ফিটকিরি), urea (ইউরিয়া), SSP (এসএসপি), and cow dung (গোবর) are referenced in the chart.',
    ],
    safetyNotice: `${SAFETY_NOTICE_TEXT} Applying flocculants or fertilisers without checking soil pH, depth, and cause can waste money or stress fish.`,
    whyEarlyMatters:
      'Persistent mud particles irritate fish gills, block sunlight needed for healthy natural plankton, and slow fish growth across the culture cycle.',
  },
  {
    num: '04',
    anchor: 'pq-prob-04',
    urgent: true,
    title: 'Fish Gasping at the Water Surface',
    bengaliTitle: 'খাবি খাওয়া',
    bengaliCause: 'লক্ষণ: মাছ জলের উপরি ভাগে ভেসে ওঠে ও হাঁ করে খাবি খায়',
    bengaliRemedyNote:
      'মূল উৎসপত্রে উল্লিখিত জরুরি প্রতিকার: সাঁতার কাটা, বাঁশ দিয়ে জল পিটানো, পাম্পের মাধ্যমে পুকুরের জল পুকুরে ফেলা; তীব্র সমস্যায় অক্সিজেন পাউডার প্রয়োগের উল্লেখ রয়েছে (বিশেষজ্ঞের পরামর্শ সাপেক্ষ)।',
    photo: assetUrl('/assets/pond-water-quality/pond-04-fish-gasping.jpg'),
    photoAlt: 'Photograph showing fish rising near the water surface due to low dissolved oxygen',
    whatItMeans:
      'Fish gather right below or at the pond surface, swimming sluggishly with mouths repeatedly opening and closing ("piping" or gasping, known in Bengali as খাবি খাওয়া) in an attempt to draw oxygen from the thin air-water boundary.',
    possibleCause:
      'Symptom vs. diagnosis: Surface gasping is an urgent warning symptom—not a single isolated cause. Critically low dissolved oxygen (DO) is the most common urgent cause (especially pre-dawn, after cloudy days, following algal crashes, or in overstocked/overfed ponds), though toxic bottom gases or gill parasites can produce similar distress and require technical verification.',
    warningSigns: [
      'Schools of fish coming up to the surface at dawn or dusk and gulping air repeatedly.',
      'Fish failing to dive quickly when approached, gathering near water inlets, or drifting weakly along pond edges.',
      'Rotten-egg odour near the bottom, dark water colour, or sudden loss of appetite prior to gasping.',
    ],
    managementMeasures: [
      'Act immediately on aeration & water movement (source-described): Splash water vigorously by swimming in the pond (সাঁতার কাটা), beating the water surface with bamboo poles (বাঁশ দিয়ে জল পিটানো), or using a pump to lift pond water and spray it back over the surface (পাম্পের মাধ্যমে পুকুরের জল পুকুরে ফেলা) to boost oxygen transfer.',
      'Stop feed and fertilisers immediately and check whether a decaying algal bloom or recent organic load triggered the oxygen crash.',
      'Emergency material mentioned in the original source: Commercial oxygen powder / oxygen-releasing tablets (অক্সিজেন পাউডার) for severe acute oxygen deficiency, strictly subject to product label verification and depth/area calculation.',
      'Seek immediate technical fisheries assistance if fish continue gasping after aeration, show pale/damaged gills, or begin dying.',
    ],
    safetyNotice: `${SAFETY_NOTICE_TEXT} Treat fish gasping as an emergency—start physical aeration right away while seeking qualified fisheries advice for water testing and safe emergency dosing.`,
    whyEarlyMatters:
      'Severe dissolved oxygen depletion can cause rapid, widespread fish mortality within hours—making early morning pond checks and immediate mechanical aeration critical.',
  },
];

const VERIFIED_FISHERIES_DOCS = [
  { legacy: 'wbadmip-photo-006', fallbackTitle: 'Fish Pond Water Quality Problems & Remedies (Original Poster)' },
  { legacy: 'wbadmip-doc-008', fallbackTitle: 'Pangas Monoculture & Pond Fisheries Guide (Jalpaiguri)' },
  { legacy: 'wbadmip-doc-010', fallbackTitle: 'Agriculture & Fisheries Support Services under ADMI (Jalpaiguri)' },
  { legacy: 'wbadmip-doc-011', fallbackTitle: 'Homemade Fish Feed Preparation Training (Paschim Medinipur)' },
  { legacy: 'wbadmip-doc-012', fallbackTitle: 'Organic Bio-Juice & Pond Health Notes (Paschim Medinipur)' },
  { legacy: 'wbadmip-doc-013', fallbackTitle: 'Giant Freshwater Prawn Cultivation (Galda Chingri)' },
];

const VERIFIED_FISHERIES_VIDEOS = [
  { id: 'v5_2HVpq92U', title: 'Transforming rural economy with promotion of scientific practice of inland aquaculture' },
  { id: 'WTvrG-hWXkY', title: 'Admi katha 2023' },
];

function openPondLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="pq-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#pq-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderPondWaterQualityArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  containerEl.innerHTML = `
    <article class="ms-article pq-article">
      <!-- Breadcrumb & Attribution -->
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-pq-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-pq-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Fish Pond Water Quality Management</span>
        </nav>
        <div class="ms-meta-text">Source Credit: IMAGIN &amp; WBADMIP &bull; DPMU Murshidabad</div>
      </div>

      <!-- Hero Header -->
      <header class="ms-hero pq-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: Fisheries &amp; Pond Management</span>
          <span class="badge badge--ftype">Content Type: Technical Knowledge Guide</span>
          <span class="badge badge--lang">Language: English, preserving original Bengali source</span>
        </div>
        <h1 class="ms-hero__title">Fish Pond Water Quality Management</h1>
        <p class="ms-hero__subtitle pq-hero__subtitle">Common Problems, Causes and Recommended Remedies</p>
        <p class="ms-hero__bn" lang="bn">মৎস্য চাষ পুকুরে জলের সমস্যা ও প্রতিকার (IMAGIN &amp; WBADMIP, DPMU Murshidabad)</p>
      </header>

      <!-- VISUALS AT THE VERY START -->
      <section class="ms-section" id="pq-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Bengali Material</span>
                <h2 class="ms-visual-card__title">Original Source Illustration</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-pq-zoom="${assetUrl('/assets/pond-water-quality/original-source-illustration.jpg')}"
                data-pq-zoom-title="Original Source Illustration — মৎস্য চাষ পুকুরে জলের সমস্যা ও প্রতিকার"
                data-pq-zoom-cap="Unmodified original IMAGIN & WBADMIP (DPMU Murshidabad) Bengali educational poster covering the four common pond water quality issues."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/pond-water-quality/original-source-illustration.jpg')}"
                alt="Original Bengali illustration showing four fish pond water quality problems and remedies: red layer, green layer, muddy water, and fish gasping"
                class="ms-clickable-img"
                data-pq-zoom="${assetUrl('/assets/pond-water-quality/original-source-illustration.jpg')}"
                data-pq-zoom-title="Original Source Illustration — মৎস্য চাষ পুকুরে জলের সমস্যা ও প্রতিকার"
                data-pq-zoom-cap="Unmodified original IMAGIN & WBADMIP (DPMU Murshidabad) Bengali educational poster covering the four common pond water quality issues."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unmodified from the official WBADMIP / IMAGIN (DPMU Murshidabad) Bengali material showing all four pond issues, including <strong>খাবি খাওয়া</strong> (Fish Gasping at Surface).
            </figcaption>
          </figure>

          <figure class="ms-visual-card" id="pq-english-infographic">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Supporting Visual Reference</span>
                <h2 class="ms-visual-card__title">Understanding Common Pond Water Issues</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-pq-zoom="${assetUrl('/assets/pond-water-quality/pond-quality-explanatory-infographic.png')}"
                data-pq-zoom-title="Understanding Common Pond Water Issues — Visual Guide"
                data-pq-zoom-cap="Supporting visual overview comparing visual indicators of common pond water issues. Always verify exact causes and chemical inputs with a fisheries specialist."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/pond-water-quality/pond-quality-explanatory-infographic.png')}"
                alt="Supporting visual infographic summarising common water quality problems in fish ponds"
                class="ms-clickable-img"
                data-pq-zoom="${assetUrl('/assets/pond-water-quality/pond-quality-explanatory-infographic.png')}"
                data-pq-zoom-title="Understanding Common Pond Water Issues — Visual Guide"
                data-pq-zoom-cap="Supporting visual overview comparing visual indicators of common pond water issues. Always verify exact causes and chemical inputs with a fisheries specialist."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English visual chart for comparing pond conditions alongside the original Bengali source. Refer strictly to the verified text sections below for exact causes (excess iron, algal bloom, suspended mud, and urgent fish gasping / low DO) and safety rules rather than unverified figures. Click either photo to view full size.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- 1. Introduction -->
      <section class="ms-section" id="pq-introduction">
        <h2 class="ms-section__heading">Introduction</h2>
        <div class="ms-intro-card">
          <p>
            <strong>Maintaining good pond water quality is essential for healthy fish growth and sustainable fish production.</strong>
          </p>
          <p>
            Changes in water colour, surface conditions, turbidity and fish behaviour can indicate potential water-quality problems.
          </p>
          <p>
            This guide explains four common problems presented in the original WBADMIP educational material, their possible causes and the management measures mentioned in the source.
          </p>
          <p>
            The purpose is to help farmers and pond managers recognise warning signs and understand when appropriate corrective action or technical guidance may be required.
          </p>
        </div>
      </section>

      <!-- 2. Technical Safety Banner -->
      <section class="ms-section" id="pq-safety">
        <div class="pq-safety-banner" role="note" aria-label="Technical safety notice on chemical treatments">
          <div class="pq-safety-banner__title">Important Technical Safety Guidance on Chemical Inputs</div>
          <p>
            The original Bengali educational poster lists specific treatment materials and local field ratios. Because safe application depends heavily on verified pond area, water depth, alkalinity, dissolved oxygen, and species stocking, <strong>dosage numbers are not published here as universal instructions</strong>.
          </p>
          <p style="margin-bottom:0;">
            <strong>Standard Guidance:</strong> ${escapeHtml(SAFETY_NOTICE_TEXT)}
          </p>
        </div>
      </section>

      <!-- 4. All Four Problems (7-part standard content structure each) -->
      <section class="ms-section" id="pq-problems">
        <h2 class="ms-section__heading">Detailed Guide to the Four Water-Quality Problems</h2>

        <div class="ms-toc-strip" aria-label="Jump to pond problem">
          ${POND_PROBLEMS.map(
            (p) => `
            <a href="#${escapeHtml(p.anchor)}" class="ms-toc-pill ${p.urgent ? 'pq-toc-pill--urgent' : ''}" data-pq-scroll="${escapeHtml(p.anchor)}">
              <span>${escapeHtml(p.num)}</span>
              <span>${escapeHtml(p.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${POND_PROBLEMS.map(
            (p) => `
            <article class="ms-activity-card pq-problem-card ${p.urgent ? 'pq-problem-card--urgent' : ''}" id="${escapeHtml(p.anchor)}">
              <header class="pq-problem-header">
                <div class="ms-activity-card__header" style="margin-bottom:0; flex:1;">
                  <span class="ms-activity-num ${p.urgent ? 'pq-num--urgent' : ''}">${escapeHtml(p.num)}</span>
                  <div>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
                      <h3 class="ms-activity-card__title pq-problem-title">${escapeHtml(p.num)}. ${escapeHtml(p.title)}</h3>
                      ${p.urgent ? `<span class="badge badge--danger">Urgent Dissolved Oxygen Warning</span>` : ''}
                    </div>
                    <div class="ms-activity-card__bn" lang="bn">${escapeHtml(p.bengaliTitle)} &mdash; ${escapeHtml(p.bengaliCause)}</div>
                  </div>
                </div>
                <figure class="pq-inline-photo">
                  <img
                    src="${escapeHtml(p.photo)}"
                    alt="${escapeHtml(p.photoAlt)}"
                    loading="lazy"
                    data-pq-zoom="${escapeHtml(p.photo)}"
                    data-pq-zoom-title="${escapeHtml(p.num + '. ' + p.title)} — Original Pond Photograph"
                    data-pq-zoom-cap="${escapeHtml(p.photoAlt)}"
                  >
                  <figcaption>Original Pond Photo</figcaption>
                </figure>
              </header>

              <div class="ms-activity-grid" style="margin-top:0.85rem;">
                <div class="ms-subblock pq-sub--id">
                  <h4><span class="pq-ind-dot pq-ind--blue"></span>What Does It Mean?</h4>
                  <p>${escapeHtml(p.whatItMeans)}</p>
                </div>

                <div class="ms-subblock pq-sub--cause">
                  <h4><span class="pq-ind-dot pq-ind--navy"></span>Possible Cause</h4>
                  <p>${escapeHtml(p.possibleCause)}</p>
                </div>

                <div class="ms-subblock pq-sub--warn">
                  <h4><span class="pq-ind-dot pq-ind--amber"></span>Visible Warning Signs</h4>
                  <ul>
                    ${p.warningSigns.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}
                  </ul>
                </div>

                <div class="ms-subblock pq-sub--mgmt">
                  <h4><span class="pq-ind-dot pq-ind--green"></span>Management Measures</h4>
                  <ul>
                    ${p.managementMeasures.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
                  </ul>
                </div>
              </div>

              <div class="pq-early-and-safety">
                <div class="pq-early-box">
                  <strong>Why Early Action Matters:</strong> ${escapeHtml(p.whyEarlyMatters)}
                </div>
                <div class="pq-warning-box" role="note">
                  <strong>Technical Safety Verification Required:</strong> ${escapeHtml(p.safetyNotice)}
                  <div class="pq-bn-source-note" lang="bn">${escapeHtml(p.bengaliRemedyNote)}</div>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 5. Related Verified Fisheries Resources -->
      <section class="ms-section" id="pq-resources">
        <h2 class="ms-section__heading">Related Fisheries Knowledge Resources</h2>
        <p class="ms-section__lead">
          Verified fisheries technical guides, pond management posters, training presentations, and ADMI Project videos currently available in the portal:
        </p>

        <div class="ms-resources-columns" style="margin-bottom:0.9rem;">
          <div class="ms-res-box">
            <h3>Verified Fisheries Guides &amp; Posters</h3>
            <div class="ms-related-chips">
              ${VERIFIED_FISHERIES_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-pq-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Relevant Aquaculture &amp; Project Videos</h3>
            <div class="ms-related-chips">
              ${VERIFIED_FISHERIES_VIDEOS.map(
                (v) => `
                <a href="/media/youtube/${encodeURIComponent(v.id)}" class="ms-resource-chip ms-resource-chip--video" data-pq-vid="${escapeHtml(v.id)}">
                  <span class="badge badge--topic">YouTube Video</span>
                  <span>${escapeHtml(v.title)}</span>
                </a>
              `
              ).join('')}
            </div>
          </div>
        </div>

        <div class="wt-future-box">
          <h3>Future Resource Linking Readiness</h3>
          <div class="wt-future-grid">
            <div class="wt-future-item">
              <strong>Verified Field Case Studies</strong>
              <span>Prepared slot for attaching district fisheries demonstration results and survival/yield records once verified.</span>
            </div>
            <div class="wt-future-item">
              <strong>Additional Pond Photographs</strong>
              <span>Supports linking regional water-testing and aeration field photos from the official Media Gallery.</span>
            </div>
            <div class="wt-future-item">
              <strong>Bengali &amp; English Audio Support</strong>
              <span>Prepared for future verified farmer-friendly voiceovers (not implemented in this task).</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-pq-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-pq-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-pq-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openPondLightbox(
        el.getAttribute('data-pq-zoom'),
        el.getAttribute('data-pq-zoom-title'),
        el.getAttribute('data-pq-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-pq-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-pq-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-pq-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-pq-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-pq-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-pq-vid'));
    });
  });
}
