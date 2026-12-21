/**
 * Agricultural Technical Guide — Vermicompost Preparation: From Organic Waste to Nutrient-Rich Compost
 * ----------------------------------------------------------------------------------------------------
 * Educational resource grounded directly in the 2-page Bengali IEC sheet:
 *   "IEC Meterial of Vermin Compost.pdf" (DPMU Jalpaiguri, West Bengal — WBADMIP / portal wbadmip-doc-009).
 *
 * Linked to the existing Agriculture & Horticulture category and Organic Farming /
 * Vermicompost Demonstration resources (/knowledge/vermicompost and wbadmip-doc-009) without
 * duplicating categories or inventing statistics, yields, or beneficiary figures.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const MATERIALS_REQUIRED = [
  { name: 'Cow Dung', note: 'Primary organic starter and manure base (pre-decomposed before earthworm release).' },
  { name: 'Agricultural & Crop Residues', note: 'Paddy, wheat, or maize straw, sugarcane bagasse, rice husk, spent mushroom straw, and farm residues.' },
  { name: 'Dry Leaves & Plant Material', note: 'Dry leaves, dhaincha/subabul/leguminous foliage, azolla, water hyacinth, banana stems, and green grass.' },
  { name: 'Biodegradable Kitchen & Vegetable Waste', note: 'Vegetable scraps, fruit peels, and crushed eggshells sorted free of non-organic items.' },
  { name: 'Partially Decomposed Organic Matter', note: 'Organic mixtures and manure pre-composted in shade so initial heat subsides safely.' },
  { name: 'Earthworms', note: 'Suitable composting earthworms introduced after the bed layer cools and is moistened.' },
  { name: 'Clean Water', note: 'Applied gently and periodically to maintain even bed dampness without flooding.' },
];

const PREP_STEPS = [
  {
    num: '1',
    title: 'Step 1: Collection and Sorting',
    desc: 'Collect suitable biodegradable farm and kitchen materials and carefully separate plastics, glass, stones, broken terracotta, and metals. Sorting protects compost purity, prevents injury during handling, and keeps earthworm beds free of non-degradable debris. The Jalpaiguri sheet also advises excluding pungent crops (ginger, turmeric, onion, garlic), lemon, fresh neem leaves, parthenium, Ipomoea, and toxic chemicals.',
  },
  {
    num: '2',
    title: 'Step 2: Pre-decomposition',
    desc: 'Before introducing earthworms, mix suitable organic waste and cow dung (the Jalpaiguri leaflet mentions a 10:3 cow-dung-to-agro-waste ratio kept in shade) for an initial preparation period of approximately 10–20 days (noted as 15–20 days in the source sheet). Fresh, undecomposed organic waste heats up during early microbial breakdown and can harm or drive away earthworms if added directly.',
  },
  {
    num: '3',
    title: 'Step 3: Prepare the Compost Bed',
    desc: 'Select a shaded, well-drained location protected from direct sunlight and rainwater stagnation with proper aeration. The Bengali guide describes placing a basal bedding layer of leaves (about 15–20 cm thick in the source sheet) beneath a layered bed of partially decomposed organic material and cow dung (illustrated as a 6 × 2 ft bed layer in the source document). Follow local field dimensions suited to available space.',
  },
  {
    num: '4',
    title: 'Step 4: Introduce Earthworms',
    desc: 'Once the pre-decomposed organic bed is cool and moist, gently introduce suitable earthworms onto the upper layer and cover with old jute or gunny sacks. Earthworms consume softened organic fragments alongside microorganisms and turn them into dark, fine castings. Protecting beds from excessive heat and direct sun is essential so earthworms remain active inside the substrate.',
  },
  {
    num: '5',
    title: 'Step 5: Maintain Moisture',
    desc: 'Check moisture regularly by hand, sprinkle water gently when needed (the source notes maintaining roughly 60–65% moisture), keep protective shade and gunny-sack cover in place, ensure good aeration, and prevent waterlogging. Overly dry beds slow earthworm feeding, while standing water suffocates earthworms.',
  },
  {
    num: '6',
    title: 'Step 6: Maturation and Harvesting',
    desc: 'As decomposition progresses, the upper layer turns into dark, loose, granular compost. Under the conditions described in the Bengali source, preparation and maturation are indicated at approximately 45–50 days (presented here as a source-specific approximate timeframe, not a universal guarantee). Once mature, cease watering slightly if needed, harvest the upper castings, sieve gently to separate worms and coarse particles, and store in clean sacks away from direct sun.',
  },
];

const PRECAUTIONS_LIST = [
  'Do not introduce plastics, glass, stones, metal, or other non-biodegradable waste into the bed.',
  'Avoid excessive heat and direct sunlight; keep the compost bed under reliable shade and jute/gunny cover.',
  'Never allow the compost bed to become waterlogged; ensure runoff drainage away from the base.',
  'Maintain steady, moderate moisture (roughly 60–65% as indicated in the source) through gentle sprinkling.',
  'Avoid introducing chemical fertilizers, pesticides, toxic substances, or unsuitable pungent materials.',
  'Protect earthworms from predators and pests—such as using wire mesh/netting against shrews and birds, a white chalk ring against red ants, and avoiding sharp sticks that injure worms.',
  'Maintain proper drainage beneath the bed and adequate aeration throughout the composting period.',
  'Handle, sieve, and store finished vermicompost in cool, clean, covered conditions before field application.',
];

const BENEFITS_LIST = [
  { num: '1', title: 'Converts Waste into a Useful Farm Resource', desc: 'Transforms biodegradable crop residues, leaves, and livestock manure into nutrient-rich organic compost.' },
  { num: '2', title: 'Improves Soil Organic Matter', desc: 'Adds stabilised humus and organic carbon that help rebuild depleted agricultural topsoil.' },
  { num: '3', title: 'Supports Soil Structure & Biological Activity', desc: 'Granular castings improve soil aggregation, porosity, and beneficial microbial activity.' },
  { num: '4', title: 'Supports Balanced Nutrient Availability', desc: 'Supplies plant-usable nutrients gradually alongside improved moisture retention around crop roots.' },
  { num: '5', title: 'Promotes Sustainable & Organic Farming', desc: 'Fits naturally into low-external-input, nursery plug-tray, and integrated horticultural practices.' },
  { num: '6', title: 'Reduces Unmanaged Biodegradable Waste', desc: 'Keeps farm and kitchen organic waste out of open dumps or burning piles.' },
  { num: '7', title: 'Can Reduce Some External Amendment Dependence', desc: 'When integrated appropriately with soil testing and crop management, locally made compost can complement and reduce reliance on some purchased inputs.' },
];

const WHY_CHAIN = [
  { step: '1', label: 'Organic Waste', note: 'Sorted farm & kitchen biomass' },
  { step: '2', label: 'Pre-decomposition', note: 'Safe cooling in shade (~10–20 days)' },
  { step: '3', label: 'Compost Bed', note: 'Shaded, drained, layered bedding' },
  { step: '4', label: 'Earthworm Activity', note: 'Controlled moisture & aeration' },
  { step: '5', label: 'Mature Vermicompost', note: 'Dark granular sieved castings' },
  { step: '6', label: 'Improved Soil Management', note: 'Healthier long-term farm soils' },
];

const EXPECTED_OUTCOMES = [
  'Better on-farm utilisation of biodegradable agricultural and livestock waste',
  'Improved farmer awareness of practical organic composting steps and bed hygiene',
  'Greater local availability of farmer-prepared organic soil amendments',
  'Deeper community understanding of soil-health and moisture-conservation practices',
  'Wider readiness to adopt sustainable farming and nursery-bed methods',
  'Practical hands-on learning opportunities through WUA demonstrations and farmer training',
];

function openVpLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `
      <a href="${escapeHtml(src)}" download class="btn btn--secondary">Download Visual Guide</a>
      <button type="button" class="btn btn--primary" id="vp-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#vp-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderVermicompostPrepArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc009 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-009');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc009?.id || 'vermicompost-prep-iec-2p',
    title: 'Vermicompost Preparation & Bed Precautions Guide (DPMU Jalpaiguri)',
    fileType: 'PDF',
    fileName: 'IEC Meterial of Vermin Compost.pdf',
    pageCount: 2,
    contentUrl: assetUrl('/assets/vermicompost-prep/IEC Meterial of Vermin Compost.pdf'),
    downloadUrl: assetUrl('/assets/vermicompost-prep/IEC Meterial of Vermin Compost.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article vp-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-vp-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-vp-cat="agriculture-horticulture">Agriculture &amp; Horticulture</a>
          <span aria-hidden="true">/</span>
          <span>Vermicompost Preparation</span>
        </nav>
        <div class="ms-meta-text">DPMU Jalpaiguri, West Bengal &bull; 2-Page IEC Material</div>
      </div>

      <!-- Hero Title Block -->
      <header class="ms-hero vp-hero">
        <div class="ms-hero__badges">
          <a href="#library" class="badge badge--topic" data-vp-cat="agriculture-horticulture" style="text-decoration:none;">Primary Category: Agriculture &amp; Horticulture</a>
          <span class="badge badge--ftype">Content Type: IEC Material / Agricultural Technical Guide</span>
          <span class="badge badge--lang">Location: DPMU Jalpaiguri, West Bengal</span>
        </div>
        <h1 class="ms-hero__title">Vermicompost Preparation &ndash; From Organic Waste to Nutrient-Rich Compost</h1>
        <p class="ms-hero__subtitle vp-hero__subtitle">A Practical Guide to Organic Waste Management and Vermicompost Production</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Organic Farming</span>
          <span class="tag-chip">Vermicompost</span>
          <span class="tag-chip">Soil Health</span>
          <span class="tag-chip">Sustainable Agriculture</span>
          <span class="tag-chip">Organic Waste Management</span>
          <span class="tag-chip">Organic Farming &amp; Vermicompost Demonstration</span>
        </div>
      </header>

      <!-- Source Attribution & Educational Scope -->
      <section class="ms-section" id="vp-attribution">
        <div class="notice-banner notice-banner--info" role="note" aria-label="Source attribution and guidance notice">
          <div class="notice-banner__content">
            <div>
              <strong>Source &amp; Educational Scope:</strong> Linked to the existing <strong>Agriculture &amp; Horticulture</strong> activity (<em>Organic Farming and Vermicompost Demonstration</em>) and grounded in the two-page Bengali technical leaflet <code>IEC Meterial of Vermin Compost.pdf</code> from <strong>DPMU Jalpaiguri, West Bengal</strong> (<code>wbadmip-doc-009</code>). Approximate timelines and preparation conditions come from that source sheet and are not guaranteed across every climate or feedstock; the infographic below is an educational visual summary rather than an original print poster.
            </div>
          </div>
        </div>
      </section>

      <!-- 1. Visual Guide (Updated 6-Stage Educational Infographic) -->
      <section class="ms-section" id="vp-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">1. Educational Six-Stage Visual Summary</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Vermicompost Preparation &ndash; From Organic Waste to Nutrient-Rich Compost</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Six Stages of Vermicompost Preparation (Visual Guide)</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-vp-zoom="${assetUrl('/assets/vermicompost-prep/vermicompost-prep-infographic.jpg')}"
              data-vp-zoom-title="Vermicompost Preparation – Six-Stage Educational Infographic"
              data-vp-zoom-cap="Educational visual guide showing: (1) Sort Organic Waste, (2) Pre-decompose, (3) Prepare the Bed, (4) Add Earthworms, (5) Maintain Moisture, and (6) Mature & Harvest. Created as an educational illustration based on the DPMU Jalpaiguri Bengali IEC source."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/vermicompost-prep/vermicompost-prep-infographic.jpg')}"
              alt="Educational six-stage infographic explaining vermicompost preparation from sorting organic waste to harvesting mature compost"
              class="ms-clickable-img"
              data-vp-zoom="${assetUrl('/assets/vermicompost-prep/vermicompost-prep-infographic.jpg')}"
              data-vp-zoom-title="Vermicompost Preparation – Six-Stage Educational Infographic"
              data-vp-zoom-cap="Educational visual guide showing: (1) Sort Organic Waste, (2) Pre-decompose, (3) Prepare the Bed, (4) Add Earthworms, (5) Maintain Moisture, and (6) Mature & Harvest. Created as an educational illustration based on the DPMU Jalpaiguri Bengali IEC source."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Guide (Not an Official Original Poster):</strong> Summarises the six practical stages—Sort Organic Waste, Pre-decompose Organic Materials, Prepare the Compost Bed, Add Earthworms, Maintain Moisture and Suitable Conditions, and Allow Maturation &amp; Harvest.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali IEC Material (2-Page PDF preserved intact) -->
      <section class="ms-section" id="vp-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Primary Source PDF (2 Pages Preserved Unchanged)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali IEC Material</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">IEC Meterial of Vermin Compost.pdf (2 Pages &bull; DPMU Jalpaiguri)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Preserves original Bengali instructions on suitable feedstocks, sequential bed steps, and precautions.</p>
            </div>
            <a href="${assetUrl('/assets/vermicompost-prep/IEC Meterial of Vermin Compost.pdf')}" download="IEC Meterial of Vermin Compost.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="vp-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 2-page Original Bengali IEC Material&hellip;</p>
            </div>
          </div>
        </div>

        <details class="dst-chapter-item" style="margin-top:0.85rem;">
          <summary class="dst-chapter-item__summary">
            <span class="dst-chapter-item__badge">Source Text</span>
            <span class="dst-chapter-item__title">Verified Bengali Transcription &amp; English Translation (Pages 1&ndash;2)</span>
            <span class="dst-chapter-item__meta">From Portal Record wbadmip-doc-009</span>
          </summary>
          <div class="dst-chapter-item__body">
            <div class="wt-future-grid">
              <div class="ms-subblock vp-sub--earth">
                <h4>Original Bengali Source Summary (বাংলা পাঠ)</h4>
                <p class="bn-text" style="margin-bottom:0.4rem;"><strong>উপযোগী বস্তু:</strong> ধঞ্চে, সুবাবুল, শিম্বগোত্রীয় পাতা, কচুরীপানা, অ্যাজোলা, ঘাস/কলাগাছ, মাশরুমের পরিত্যক্ত খড়, গরু/ছাগল/হাঁস-মুরগীর মল, রান্নাঘরের জৈব বর্জ্য, ডিমের খোসা, খড়, তুষ, কাঠের গুঁড়ো ও নারকেলের ছিবড়ে। <strong>বর্জনীয়:</strong> আদা, হলুদ, পেঁয়াজ, রসুন, রাসায়নিক, পার্থেনিয়াম, বেড়াকলমি, লেবু ও কাঁচা নিম পাতা।</p>
                <p class="bn-text" style="margin-bottom:0;"><strong>পর্যায়ক্রমিক পদ্ধতি ও সতর্কতা:</strong> ১০:৩ অনুপাতে গোবর ও কৃষিজ বর্জ্য মিশিয়ে ছায়ায় ১৫–২০ দিন আংশিক পচন; ১৫–২০ সেমি পাতার স্তর ও ৬×২ ফুট আস্তরণে কেঁচো ছাড়া, চট দিয়ে ঢাকা ও নিয়মিত জল দেওয়া; ৬০–৬৫% আর্দ্রতা বজায় রাখা; প্লাস্টিক/কাঁচ/পাথর বাদ দেওয়া; ৪৫–৫০ দিনে প্রস্তুত হলে চেলে বস্তায় ভরা।</p>
              </div>
              <div class="ms-subblock vp-sub--green">
                <h4>English Reference Summary</h4>
                <p style="margin-bottom:0.4rem;"><strong>Feedstocks &amp; Exclusions:</strong> Lists crop residues, leaves, azolla, water hyacinth, livestock manure, kitchen organic waste, crushed eggshells, straw, husk, sawdust, and coir; excludes pungent crops (ginger, turmeric, onion, garlic), toxic chemicals, parthenium, Ipomoea, citrus, and fresh neem leaves.</p>
                <p style="margin-bottom:0;"><strong>Procedure &amp; Precautions:</strong> Mix cow dung and agro-waste (10:3) in shade for 15–20 days; lay 15–20 cm leaf bedding and a 6 &times; 2 ft decomposed bed layer; add earthworms, cover with old gunny sacks, sprinkle water (60–65% moisture), deter red ants with white chalk and pests with netting, avoid chemicals and sharp sticks, and sieve mature compost around 45–50 days.</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      <!-- 3. Detailed Educational Explanation -->
      <section class="ms-section" id="vp-explanation">
        <h2 class="ms-section__heading">3. Detailed Educational Explanation</h2>

        <div class="ms-toc-strip" aria-label="Jump to section">
          <a href="#vp-a" class="ms-toc-pill" data-vp-scroll="vp-a"><span>A</span><span>What Is It?</span></a>
          <a href="#vp-b" class="ms-toc-pill" data-vp-scroll="vp-b"><span>B</span><span>Materials</span></a>
          <a href="#vp-c" class="ms-toc-pill" data-vp-scroll="vp-c"><span>C</span><span>6 Prep Steps</span></a>
          <a href="#vp-d" class="ms-toc-pill" data-vp-scroll="vp-d"><span>D</span><span>Precautions</span></a>
          <a href="#vp-e" class="ms-toc-pill" data-vp-scroll="vp-e"><span>E</span><span>Benefits</span></a>
          <a href="#vp-f" class="ms-toc-pill" data-vp-scroll="vp-f"><span>F</span><span>Farm Use</span></a>
          <a href="#vp-why" class="ms-toc-pill" data-vp-scroll="vp-why"><span>4</span><span>Why It Matters</span></a>
        </div>

        <!-- A. What Is Vermicompost? -->
        <div class="ms-activity-card smc-section-card vp-card--green" id="vp-a">
          <h3 class="smc-subheading">A. What Is Vermicompost?</h3>
          <p>
            <strong>Vermicompost</strong> is a nutrient-rich organic soil amendment produced when earthworms and beneficial microorganisms break down suitable biodegradable organic materials under moist, shaded, well-aerated conditions.
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            <li><strong>Soil organic matter:</strong> Adds stabilised humus to agricultural topsoils.</li>
            <li><strong>Soil structure:</strong> Helps soil remain crumbly, porous, and receptive to moisture and root growth.</li>
            <li><strong>Nutrient availability:</strong> Supports gradual, plant-accessible nutrient cycling in cultivated soil.</li>
            <li><strong>Sustainable agriculture:</strong> Pairs naturally with integrated crop, horticulture, and nursery practices.</li>
            <li><strong>Organic waste recycling:</strong> Turns farm residues and biodegradable household waste into a productive on-farm input.</li>
          </ul>
        </div>

        <!-- B. Materials Required -->
        <div class="ms-activity-card smc-section-card vp-card--earth" id="vp-b">
          <h3 class="smc-subheading">B. Materials Required</h3>
          <p>
            Based on the Bengali IEC source, the following organic inputs and essential materials are gathered for vermicompost preparation:
          </p>
          <div class="wt-future-grid" style="margin-top:0.65rem;">
            ${MATERIALS_REQUIRED.map(
              (m) => `
              <div class="ms-subblock vp-sub--earth">
                <h4>${escapeHtml(m.name)}</h4>
                <p style="margin:0;">${escapeHtml(m.note)}</p>
              </div>
            `
            ).join('')}
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;font-size:0.88rem;">
            <strong>Mandatory Sorting Rule:</strong> Plastics, glass, stones, broken pottery, and all non-biodegradable items must be removed completely before preparation begins.
          </p>
        </div>

        <!-- C. Vermicompost Preparation – Step by Step -->
        <div class="ms-activity-card smc-section-card vp-card--green" id="vp-c">
          <h3 class="smc-subheading">C. Vermicompost Preparation &ndash; Step by Step</h3>
          <div class="ms-activities-list" style="gap:0.75rem;margin-top:0.55rem;">
            ${PREP_STEPS.map(
              (st) => `
              <div class="ms-subblock vp-sub--green">
                <h4>${escapeHtml(st.title)}</h4>
                <p style="margin:0;">${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- D. Important Precautions -->
        <div class="pq-safety-banner vp-precautions-box" id="vp-d" role="note" aria-label="Important precautions for vermicompost preparation">
          <div class="pq-safety-banner__title">D. Important Precautions</div>
          <p style="margin-bottom:0.5rem;">
            Earthworms are sensitive to heat, chemical contamination, waterlogging, and physical disturbance. Follow these safeguards highlighted in the educational guide and Bengali source sheet:
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${PRECAUTIONS_LIST.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}
          </ul>
        </div>

        <!-- E. Benefits of Vermicompost -->
        <div class="ms-activity-card smc-section-card vp-card--green" id="vp-e">
          <h3 class="smc-subheading">E. Benefits of Vermicompost</h3>
          <div class="ms-outcomes-grid">
            ${BENEFITS_LIST.map(
              (b) => `
              <div class="ms-outcome-item">
                <h4>${escapeHtml(b.num)}. ${escapeHtml(b.title)}</h4>
                <p>${escapeHtml(b.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- F. How Farmers Can Use It -->
        <div class="ms-activity-card smc-section-card vp-card--earth" id="vp-f">
          <h3 class="smc-subheading">F. How Farmers Can Use It</h3>
          <p>
            Once mature vermicompost has been sieved and stored properly in cool, covered conditions, farmers can incorporate it into field soils during land preparation, around horticultural crops, or mixed with cocopeat inside vegetable nursery plug trays.
          </p>
          <p style="margin-bottom:0;">
            Actual application quantities, timing, and placement methods should always match local crop requirements, existing soil conditions, and guidance from qualified agriculture or horticulture officers.
          </p>
        </div>
      </section>

      <!-- 4. Why This Activity Is Important -->
      <section class="ms-section" id="vp-why">
        <h2 class="ms-section__heading">4. Why This Activity Is Important</h2>
        <div class="ms-activity-card smc-section-card">
          <p class="dst-chain-pill vp-chain-pill">
            <strong>Organic Waste &rarr; Pre-decomposition &rarr; Compost Bed &rarr; Earthworm Activity &rarr; Mature Vermicompost &rarr; Improved Soil Management</strong>
          </p>
          <p>
            Sound organic waste management keeps crop residues and livestock manure productive on the farm instead of letting nutrients go unused. Through vermicomposting, farming households turn everyday biodegradable waste into an accessible soil-health input that supports sustainable agriculture and long-term topsoil productivity. Hands-on demonstration beds and farmer training help growers observe pre-decomposition, shading, moisture control, and earthworm protection before scaling the practice on their own plots.
          </p>
        </div>
      </section>

      <!-- 5. Expected Outcomes -->
      <section class="ms-section" id="vp-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">5. Expected Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below represent <strong>potential agricultural and community benefits</strong> rather than measured project yields, beneficiary totals, or guaranteed farm returns:
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${EXPECTED_OUTCOMES.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 6. Related Knowledge Resources -->
      <section class="ms-section" id="vp-resources">
        <h2 class="ms-section__heading">6. Related Knowledge Resources</h2>
        <p class="ms-section__lead">
          Connected under <strong>Agriculture &amp; Horticulture</strong> (<em>Organic Farming and Vermicompost Demonstration</em>):
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Vermicompost &amp; Organic Soil Health Guides</h3>
            <div class="ms-related-chips">
              ${
                doc009
                  ? `<a href="/#document/${encodeURIComponent(doc009.id)}" class="ms-resource-chip" data-vp-doc="${escapeHtml(doc009.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc009.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/vermicompost" class="ms-resource-chip" data-vp-route="vermicompost">
                <span class="badge badge--lang">Knowledge Article</span>
                <span>Benefits of Vermicompost (8 Benefits &amp; Soil Health)</span>
              </a>
              <a href="/knowledge/nursery-seedling" class="ms-resource-chip" data-vp-route="nursery-seedling">
                <span class="badge badge--lang">Knowledge Guide</span>
                <span>Nursery Seedling Production Method (Cocopeat &amp; Vermicompost)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Jalpaiguri Field &amp; Category Links</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-vp-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries (DPMU Jalpaiguri)</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-010')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-010').id)}" class="ms-resource-chip" data-vp-doc="${escapeHtml(findByLegacy('wbadmip-doc-010').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-010').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-vp-cat="agriculture-horticulture">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Agriculture &amp; Horticulture Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#vp-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-vp-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-vp-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-vp-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-vp-cat') });
    });
  });

  containerEl.querySelectorAll('[data-vp-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openVpLightbox(
        el.getAttribute('data-vp-zoom'),
        el.getAttribute('data-vp-zoom-title'),
        el.getAttribute('data-vp-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-vp-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-vp-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-vp-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-vp-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-vp-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-vp-route');
      if (r === 'vermicompost') actions.navigateToVermicompost();
      else if (r === 'nursery-seedling') actions.navigateToNurserySeedling();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
    });
  });
}
