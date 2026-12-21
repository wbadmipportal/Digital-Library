/**
 * Community Training Resource — Home-Made Fish Feed: Preparation & Pond Feeding
 * -----------------------------------------------------------------------------
 * Grounded directly in the 14-slide Bengali training presentation:
 *   "Home made fish feed training.pptx" (presented by Fisheries Specialist Sourav Maity,
 *   ADMI Project, Paschim Medinipur, West Bengal; portal record wbadmip-doc-011).
 *
 * Clearly separates training-presentation examples (~10 kg batch recipe, ~22–28% / 25–28%
 * protein context, and 3–4 kg per 100 kg fish biomass reference) as source-specific training
 * guidance requiring qualified fisheries expert validation before pond application.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const INGREDIENTS_TABLE = [
  ['Dry Fish Powder', 'শুটকি মাছের গুঁড়ো', '700 g', 'Slide 4 (protein component)'],
  ['Mustard Oilcake', 'সর্ষের খোল', '2.5 kg (2 kg 500 g)', 'Slide 5 (plant protein & lipid base)'],
  ['Groundnut Oilcake', 'বাদাম খোল', '1.5 kg (1 kg 500 g)', 'Slide 5 (plant protein source)'],
  ['Rice Bran (Fine)', 'ধানের কুঁড়া', '5 kg', 'Slide 5 (energy & carbohydrate base)'],
  ['Vitamin / Mineral Premix', 'ভিটামিন', '200 g', 'Slide 4 (micronutrient premix)'],
  ['Salt', 'লবণ', '100 g', 'Slide 4 (mineral balance & palatability)'],
  ['Wheat Flour (Binder)', 'আটা', '1 kg', 'Slide 6 (helps bind feed cakes in water)'],
  ['Boiled Rice Starch / Gruel', 'ভাতের ফ্যান', '1–2 litres', 'Slide 6 (moisture & natural kneading binder; or clean water as appropriate)'],
];

const PREP_STEPS = [
  { num: '1', title: 'Arrange the Ingredients', desc: 'Keep all measured dry and liquid ingredients ready in clean, dry, pest-free containers (free of rancid or mouldy oilcakes).' },
  { num: '2', title: 'Measure & Mix Dry Ingredients', desc: 'Weigh each dry item cleanly (dried fish powder, oilcakes, rice bran, wheat flour, vitamin/mineral premix, salt) and mix thoroughly in a large, clean basin.' },
  { num: '3', title: 'Add Rice Gruel & Knead', desc: 'Gradually add boiled rice gruel (approx. 1–2 litres as shown in the training, or clean water) while kneading thoroughly until a uniform, compact, moist dough forms.' },
  { num: '4', title: 'Make Feed Balls / Cakes', desc: 'Shape the kneaded dough into firm, convenient-sized feed balls or cakes so nutrients bind together rather than dispersing immediately in water.' },
  { num: '5', title: 'Feed in the Pond & Observe', desc: 'Place measured feed in the pond at designated feeding areas/times, watch active fish feeding behaviour, and check whether feed is consumed cleanly.' },
];

const WHY_LOCAL_FEED = [
  { num: '1', title: 'Potentially Helps Control Feed Costs', desc: 'Training slides note that commercial 25–28% protein feed can cost Rs. 55–60/kg (at the time of presentation); local formulation offers an option to manage input expenses.' },
  { num: '2', title: 'Uses Locally Available Agro-Byproducts', desc: 'Makes practical use of mustard oilcake, groundnut oilcake, rice bran, wheat flour, and rice gruel available in rural markets.' },
  { num: '3', title: 'Encourages Collective WUA & Farmer Participation', desc: 'Hands-on feed-making demonstrations bring WUA members and fishery groups together around shared equipment and bulk ingredient sourcing.' },
  { num: '4', title: 'Builds Practical Aquaculture Nutrition Skills', desc: 'Helps fish farmers understand protein/binder balance and biomass-based rationing instead of random tossing.' },
];

const RESPONSIBLE_FEEDING = [
  'Adjust daily feed quantities strictly against estimated fish biomass, species mix, fish size, and active appetite.',
  'Avoid overfeeding—uneaten moist dough decays rapidly, lowering dissolved oxygen and spoiling water quality.',
  'Inspect feeding trays/spots regularly for leftover feed and reduce portions immediately if appetite drops or weather turns cloudy.',
  'Monitor pond water colour, smell, and fish surfacing behaviour alongside feed uptake.',
  'Store oilcakes, bran, and prepared dry/moist feed cleanly away from dampness and fungal spoilage; seek fisheries expert guidance whenever unsure.',
];

const EXPECTED_BENEFITS = [
  'Better farmer understanding of local aquaculture feed ingredients and binder roles',
  'Practical skills for mixing, kneading, and shaping feed balls cleanly',
  'Closer alignment of daily pond feeding with estimated fish biomass',
  'Potentially lower feed-cost pressure when quality local ingredients are sourced safely',
  'Stronger WUA and FIG teamwork in collective aquaculture training',
  'Fewer water-quality problems caused by unmeasured overfeeding',
];

const FEED_CHECKLIST = [
  'All oilcakes, rice bran, and dry fish powder inspected to confirm they are dry, fresh, and free of mould.',
  'Containers and mixing basin cleaned before preparation.',
  'Ingredients weighed cleanly against verified local fisheries guidance.',
  'Dough kneaded uniformly with appropriate binder so feed balls hold shape in water.',
  'Pond fish biomass estimated before calculating daily feed quantity.',
  'Daily feed divided responsibly and checked against actual consumption.',
  'No excess feed left decaying on the pond bed.',
  'Water quality and fish feeding behaviour observed daily.',
  'Input quantities and feeding logs recorded in the pond/WUA Stock Book.',
  'Fisheries specialist / DPMU advice sought before changing formulations for young fry or specific species.',
];

const HF_CHECKLIST_KEY = 'wbadmip_homemade_feed_checklist_v1';

function openHfLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `
      <a href="${escapeHtml(src)}" download class="btn btn--secondary">Download Infographic</a>
      <button type="button" class="btn btn--primary" id="hf-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#hf-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderHomemadeFishFeedArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc011 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-011');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pptxRecord = {
    id: doc011?.id || 'wbadmip-homemade-feed-14s',
    title: 'Homemade Fish Feed Preparation Training (ADMI Project, Paschim Medinipur)',
    fileType: 'Presentation',
    fileName: 'Home made fish feed training.pptx',
    pageCount: 14,
    contentUrl: assetUrl('/assets/homemade-fish-feed/Home made fish feed training.pptx'),
    downloadUrl: assetUrl('/assets/homemade-fish-feed/Home made fish feed training.pptx'),
    previewPdfPath: doc011?.previewPdfPath || doc011?.preview_pdf_path || '',
    allowDownload: true,
  };

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(window.localStorage.getItem(HF_CHECKLIST_KEY) || '{}') || {};
  } catch (_) {
    savedChecks = {};
  }

  containerEl.innerHTML = `
    <article class="ms-article hf-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-hf-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-hf-cat="fisheries-pond-mgmt">Fisheries &amp; Pond Management</a>
          <span aria-hidden="true">/</span>
          <span>Home-Made Fish Feed Training</span>
        </nav>
        <div class="ms-meta-text">ADMI Project, Paschim Medinipur &bull; 14-Slide Training Presentation</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="hf-overview">
        <header class="ms-hero hf-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-hf-cat="fisheries-pond-mgmt" style="text-decoration:none;">Primary Category: Fisheries &amp; Pond Management</a>
            <span class="badge badge--ftype">Content Type: Community Training Demonstration / Presentation</span>
            <span class="badge badge--lang">Location: Paschim Medinipur, West Bengal</span>
          </div>
          <h1 class="ms-hero__title">Home-Made Fish Feed: Preparation &amp; Pond Feeding</h1>
          <p class="ms-hero__subtitle hf-hero__subtitle">A Practical Community Training Demonstration under ADMI Project (Paschim Medinipur)</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Fish Nutrition</span>
            <span class="tag-chip">Homemade Fish Feed</span>
            <span class="tag-chip">Community Training</span>
            <span class="tag-chip">Paschim Medinipur</span>
            <span class="tag-chip">Pond Feeding</span>
            <span class="tag-chip">Aquaculture Management</span>
          </div>
        </header>

        <div class="pq-safety-banner" style="margin-top:1rem;" role="note" aria-label="Training source attribution and verification warning">
          <div class="pq-safety-banner__title">Training Source &amp; Technical Validation Notice</div>
          <p>
            <strong>Source Attribution:</strong> Based directly on the 14-slide Bengali training deck <code>Home made fish feed training.pptx</code> prepared by <strong>Sourav Maity, Fisheries Specialist, ADMI Project, Paschim Medinipur</strong> (<code>wbadmip-doc-011</code>).
          </p>
          <p style="margin-bottom:0;">
            <strong>Important Caution:</strong> Batch quantities, protein estimates (~22–28% / 25–28% context), and the example feeding rate (3–4 kg feed per 100 kg fish biomass) are source-training references from that presentation and must be validated and adjusted by qualified fisheries experts according to pond conditions, species, fish size, and ingredient quality.
          </p>
        </div>
      </section>

      <!-- 2. Educational Infographic -->
      <section class="ms-section" id="hf-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Educational Visual Summary (Not an Official Original Print Poster)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide &ndash; Home-Made Fish Feed: Preparation &amp; Pond Feeding</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Five Preparation Stages, Local Benefits &amp; Responsible Feeding</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-hf-zoom="${assetUrl('/assets/homemade-fish-feed/homemade-fish-feed-infographic.jpg')}"
              data-hf-zoom-title="Home-Made Fish Feed: Preparation & Pond Feeding"
              data-hf-zoom-cap="Educational visual guide illustrating the 5 preparation stages (Arrange Ingredients, Mix Dry Ingredients, Add Rice Gruel & Knead, Make Feed Balls/Cakes, Feed & Observe), local cost/participation benefits, and key training figures requiring expert validation."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/homemade-fish-feed/homemade-fish-feed-infographic.jpg')}"
              alt="Infographic illustrating 5 steps for home-made fish feed preparation, ingredients for a 10 kg training batch, and responsible pond feeding"
              class="ms-clickable-img"
              data-hf-zoom="${assetUrl('/assets/homemade-fish-feed/homemade-fish-feed-infographic.jpg')}"
              data-hf-zoom-title="Home-Made Fish Feed: Preparation & Pond Feeding"
              data-hf-zoom-cap="Educational visual guide illustrating the 5 preparation stages (Arrange Ingredients, Mix Dry Ingredients, Add Rice Gruel & Knead, Make Feed Balls/Cakes, Feed & Observe), local cost/participation benefits, and key training figures requiring expert validation."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Summary:</strong> Walks through the 5 field demonstration steps shown in the Paschim Medinipur presentation, keeping source-specific quantities clearly marked for expert adjustment.
          </figcaption>
        </figure>
      </section>

      <!-- 3. Original 14-Slide Training Presentation -->
      <section class="ms-section" id="hf-pptx">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Authoritative Training Deck (14 Slides Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali Training Presentation</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">Home made fish feed training.pptx (14 Slides &bull; Sourav Maity, ADMI Paschim Medinipur)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Includes Bengali formulation slides (Slides 1–6), demonstration photographs (Slides 7–12), and pond dosage reference (Slides 13–14).</p>
            </div>
            <a href="${assetUrl('/assets/homemade-fish-feed/Home made fish feed training.pptx')}" download="Home made fish feed training.pptx" class="btn btn--secondary btn--sm">Download Original Presentation</a>
          </div>
          <div id="hf-pptx-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 14-slide Training Presentation&hellip;</p>
            </div>
          </div>
        </div>

        <details class="dst-chapter-item" style="margin-top:0.85rem;">
          <summary class="dst-chapter-item__summary">
            <span class="dst-chapter-item__badge">Slide Text</span>
            <span class="dst-chapter-item__title">Verified Bengali &amp; English Summary of Slides 1&ndash;14</span>
            <span class="dst-chapter-item__meta">From Portal Record wbadmip-doc-011</span>
          </summary>
          <div class="dst-chapter-item__body">
            <div class="wt-future-grid">
              <div class="ms-subblock hf-sub--blue">
                <h4>Bengali Slides Summary (বাংলা পাঠ)</h4>
                <p class="bn-text" style="margin-bottom:0;"><strong>স্লাইড ১–৬ (১০ কেজি খাবারের উপকরণ):</strong> ২৫–২৮% প্রোটিন বাণিজ্যিক খাবারের দাম ৫৫–৬০ টাকা। ঘরোয়া উপকরণ: শুটকি মাছের গুঁড়ো ৭০০ গ্রাম, ভিটামিন ২০০ গ্রাম, লবণ ১০০ গ্রাম, সর্ষের খোল ২.৫ কেজি, বাদাম খোল ১.৫ কেজি, ধানের কুঁড়া ৫ কেজি, আটা ১ কেজি ও ভাতের ফ্যান ১–২ লিটার। <strong>স্লাইড ৭–১২:</strong> প্রস্তুতির ধাপভিত্তিক ছবি। <strong>স্লাইড ১৩–১৪:</strong> পুকুরে ১ কুইন্টাল (১০০ কেজি) মাছ থাকলে ৩–৪ কেজি খাবার দেওয়ার উদাহরণ; সৌরভ মাইতি (মৎস্য বিশেষজ্ঞ, আদমী প্রকল্প, পশ্চিম মেদিনীপুর)।</p>
              </div>
              <div class="ms-subblock hf-sub--green">
                <h4>English Reference Summary</h4>
                <p style="margin-bottom:0;"><strong>Slides 1–6 (10 kg Training Batch):</strong> Notes commercial 25–28% protein feed at Rs. 55–60/kg and lists dry fish powder (700 g), vitamins (200 g), salt (100 g), mustard oilcake (2.5 kg), groundnut oilcake (1.5 kg), rice bran (5 kg), wheat flour (1 kg), and boiled rice starch/phan (1–2 L). <strong>Slides 7–12:</strong> Demonstration sequence photos. <strong>Slides 13–14:</strong> Reference example of 3–4 kg feed per 1 quintal (100 kg) fish biomass.</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      <!-- 4. Detailed Training Breakdown -->
      <section class="ms-section" id="hf-article">
        <h2 class="ms-section__heading">Detailed Guide: Formulation, Preparation &amp; Responsible Pond Feeding</h2>

        <!-- Why Prepare Locally -->
        <div class="ms-activity-card smc-section-card hf-card--green" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">A. Why Prepare Fish Feed Locally?</h3>
          <div class="ms-outcomes-grid">
            ${WHY_LOCAL_FEED.map((w) => `<div class="ms-outcome-item"><h4>${escapeHtml(w.num)}. ${escapeHtml(w.title)}</h4><p>${escapeHtml(w.desc)}</p></div>`).join('')}
          </div>
        </div>

        <!-- Ingredients Table (10 kg Batch Reference) -->
        <div class="ms-activity-card smc-section-card hf-card--blue" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">B. Source Training Ingredients (Example 10 kg Batch Reference, Slides 4&ndash;6)</h3>
          <p class="section-subtitle" style="margin:0 0 0.65rem;">
            Notice: totals match the exact Bengali slide items (approx. 22–28% protein formulation note in visual guide); always verify ingredient freshness, moisture, and suitability with fisheries personnel.
          </p>
          <div class="table-wrap">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Ingredient</th>
                  <th>Bengali Slide Label</th>
                  <th>Source Training Quantity</th>
                  <th>Role in Formulation</th>
                </tr>
              </thead>
              <tbody>
                ${INGREDIENTS_TABLE.map(
                  ([ing, bn, qty, role]) => `
                  <tr>
                    <td><strong>${escapeHtml(ing)}</strong></td>
                    <td class="bn-text">${escapeHtml(bn)}</td>
                    <td><strong>${escapeHtml(qty)}</strong></td>
                    <td>${escapeHtml(role)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- 5 Preparation Steps -->
        <div class="ms-activity-card smc-section-card hf-card--green" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">C. Step-by-Step Preparation &amp; Pond Feeding Process</h3>
          <div class="wt-future-grid">
            ${PREP_STEPS.map(
              (st) => `
              <div class="ms-subblock hf-sub--green">
                <h4>${escapeHtml(st.num)}. ${escapeHtml(st.title)}</h4>
                <p style="margin:0;">${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- Pond Feeding Rate & Responsible Feeding -->
        <div class="ms-activity-card smc-section-card hf-card--blue" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">D. Biomass Feeding Reference &amp; Responsible Feeding Practices</h3>
          <p class="dst-chain-pill">
            <strong>Slide 13 Training Reference:</strong> Approximately <strong>3–4 kg of feed per 100 kg (1 quintal) of fish biomass</strong> present in the pond &mdash; adjust dynamically with fisheries expert advice.
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${RESPONSIBLE_FEEDING.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>

        <!-- Expected Benefits -->
        <div class="cf-matters-panel">
          <h3 class="smc-subheading" style="margin-top:0;">E. Expected Training Benefits</h3>
          <p class="ms-outcomes-panel__disclaimer">
            Potential community benefits from local feed-making training—outcomes vary with ingredient quality, species, and pond care:
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_BENEFITS.map((b, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(b)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Practical Checklist & Related Resources -->
      <section class="ms-section" id="hf-checklist">
        <h2 class="ms-section__heading">Practical Feed-Preparation Checklist &amp; Related Resources</h2>
        <div class="ms-activity-card smc-section-card hf-card--green" style="margin-bottom:1.15rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
            <h3 class="smc-subheading" style="margin:0;">Home-Made Fish Feed &ndash; Community Training Checklist</h3>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span id="hf-check-progress" class="badge badge--lang">0 / ${FEED_CHECKLIST.length} checked</span>
              <button type="button" class="btn btn--secondary btn--sm" id="hf-check-reset">Reset</button>
            </div>
          </div>
          <div class="tm-checklist-grid">
            ${FEED_CHECKLIST.map(
              (item, idx) => `
              <label class="tm-check-item">
                <input type="checkbox" class="hf-check-box tm-check-box" data-hf-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''}>
                <span>${escapeHtml(item)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Connected Fisheries &amp; Pond Management Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Fisheries Nutrition &amp; Farming Guides</h3>
            <div class="ms-related-chips">
              ${
                doc011
                  ? `<a href="/#document/${encodeURIComponent(doc011.id)}" class="ms-resource-chip" data-hf-doc="${escapeHtml(doc011.id)}">
                      <span class="badge badge--ftype">Presentation</span>
                      <span>${escapeHtml(doc011.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/pangasius-culture" class="ms-resource-chip" data-hf-route="pangasius-culture">
                <span class="badge badge--lang">Farming Guide</span>
                <span>Pangasius Fish Culture &ndash; Pond Farming Guide</span>
              </a>
              <a href="/knowledge/fish-pond-farming" class="ms-resource-chip" data-hf-route="fish-pond-farming">
                <span class="badge badge--lang">Field Note</span>
                <span>Fish Pond Farming &ndash; Key Success Factors</span>
              </a>
              <a href="/knowledge/galda-chingri" class="ms-resource-chip" data-hf-route="galda-chingri">
                <span class="badge badge--lang">Prawn Culture</span>
                <span>Giant Freshwater Prawn Cultivation (Galda Chingri)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Water Quality &amp; Category Links</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/pond-water-quality" class="ms-resource-chip" data-hf-route="pond-water-quality">
                <span class="badge badge--lang">Water Quality</span>
                <span>Fish Pond Water Quality Management</span>
              </a>
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-hf-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-008')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-008').id)}" class="ms-resource-chip" data-hf-doc="${escapeHtml(findByLegacy('wbadmip-doc-008').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-008').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-hf-cat="fisheries-pond-mgmt">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Fisheries &amp; Pond Management Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Checklist state
  const boxes = Array.from(containerEl.querySelectorAll('.hf-check-box'));
  const progressEl = containerEl.querySelector('#hf-check-progress');
  const updateProgress = () => {
    const doneCount = boxes.filter((b) => b.checked).length;
    if (progressEl) progressEl.textContent = `${doneCount} / ${boxes.length} checked`;
    const obj = {};
    boxes.forEach((b) => {
      if (b.checked) obj[b.getAttribute('data-hf-idx')] = true;
    });
    try {
      window.localStorage.setItem(HF_CHECKLIST_KEY, JSON.stringify(obj));
    } catch (_) {
      // Ignore storage errors
    }
  };
  updateProgress();
  boxes.forEach((b) => b.addEventListener('change', updateProgress));

  const resetBtn = containerEl.querySelector('#hf-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((b) => {
        b.checked = false;
      });
      updateProgress();
    });
  }

  containerEl.querySelectorAll('[data-hf-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-hf-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-hf-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-hf-cat') });
    });
  });

  containerEl.querySelectorAll('[data-hf-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openHfLightbox(
        el.getAttribute('data-hf-zoom'),
        el.getAttribute('data-hf-zoom-title'),
        el.getAttribute('data-hf-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-hf-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-hf-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-hf-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-hf-route');
      if (r === 'pangasius-culture') actions.navigateToPangasiusCulture();
      else if (r === 'fish-pond-farming') actions.navigateToFishPondFarming();
      else if (r === 'galda-chingri') actions.navigateToGaldaChingri();
      else if (r === 'pond-water-quality') actions.navigateToPondWaterQuality();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
    });
  });

  const pptxHost = containerEl.querySelector('#hf-pptx-viewer-host');
  if (pptxHost) {
    await mountDocumentViewer(pptxHost, pptxRecord, {});
  }
}
