/**
 * Fisheries Technical Guide — Giant Freshwater Prawn Cultivation (Galda Chingri)
 * -------------------------------------------------------------------------------
 * Grounded directly in the 5-page bilingual Word source document:
 *   "Giant Freshwater Prawn Cultivation (Galda Chingri).docx" (originally "গলদা চিংড়ির চাষ-1.docx";
 *   portal record wbadmip-doc-013).
 *
 * Linked to Fisheries & Pond Management (Fishery Development and Pond-Based Livelihood Activities)
 * without duplicating categories, silently modifying table values, or recommending unverified doses.
 * Preserves BOTH day-wise nursery feeding tables (with aerator: Days 1–35; without aerator: Days 1–50)
 * verbatim from the DOCX XML, flagging Day 25 in Table 1 (listed as 8.4 kg amid +0.4 kg/day steps)
 * explicitly for technical verification.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const CULTURE_PATHWAY = [
  { step: '1', label: 'Hatchery Post-Larvae', note: 'Collected from hatchery or natural estuarine source (~15–20 mm).' },
  { step: '2', label: 'Nursery Pond', note: 'Reared ~2 months in smaller prepared nursery pond (200–500 sq m).' },
  { step: '3', label: 'Juveniles (~3–3.5 g)', note: 'Stronger, larger juveniles suited for survival in grow-out ponds.' },
  { step: '4', label: 'Grow-Out Pond', note: 'Cultivated in larger stocking pond with carp/polyculture & shelter.' },
  { step: '5', label: 'Market-Size Prawns', note: 'Harvested carefully once marketable size is reached.' },
];

const PREP_STEPS = [
  { num: '1', title: 'Step 1 – Dry the Pond Bottom', desc: 'Drain and sun-dry the pond bottom (the source mentions approximately 2–3 weeks) to oxidise bottom wastes.' },
  { num: '2', title: 'Step 2 – Remove Aquatic Weeds and Unwanted Fish', desc: 'Eradicate predatory/unwanted fish and clear dense aquatic weeds that attack post-larvae or compete for oxygen.' },
  { num: '3', title: 'Step 3 – Repair and Clean the Pond', desc: 'Repair embankments, plough the bottom to release harmful soil gases, level, and compact the soil.' },
  { num: '4', title: 'Step 4 – Fill the Pond with Water', desc: 'Fill cleanly through screened inlets to the source-referenced nursery depth (0.75–1.2 m).' },
  { num: '5', title: 'Step 5 – Pond Treatment', desc: 'The source refers to bleaching powder followed by a waiting period (3 days before aeration; 7–10 days before stocking) and liming. Treat strictly as source-specific notes—always follow verified local fisheries guidance for any chemical dose or waiting time.' },
  { num: '6', title: 'Step 6 – Aeration and Water Quality', desc: 'Aerate pond water (3 days post-bleaching mentioned in source to remove chlorine) and check pH, ammonia, nitrite, mineral levels, and water hardness before stocking.' },
  { num: '7', title: 'Step 7 – Fertilisation and Natural Food Preparation', desc: 'Develop natural plankton food (dark green/brownish pond colour noted in Bengali text) using locally validated fertilisation / bio-juice guidance.' },
  { num: '8', title: 'Step 8 – Remove Aquatic Insects', desc: 'Inspect and control predatory aquatic insects before releasing small post-larvae.' },
  { num: '9', title: 'Step 9 – Stock Healthy Post-Larvae', desc: 'Stock active, healthy post-larvae (source cites ~15–20 mm post-larvae and a reference figure of 1 lakh per hectare—present strictly as a source-specific reference requiring local technical validation before field use).' },
];

// Verbatim rows from DOCX XML Table 1: Nursery pond WITH aerator (Days 1–35)
const TABLE_AERATED = [
  ['1', '', '2', '0.3-0.4', ''],
  ['2', '0.2', '2.2', '0.3-0.4', ''],
  ['3', '', '2.4', '0.3-0.4', ''],
  ['4', '', '2.6', '0.3-0.4 & 0.8-0.9', ''],
  ['5', '', '2.8', '0.3-0.4 & 0.8-0.9', ''],
  ['6', '', '3', '0.3-0.4 & 0.8-0.9', ''],
  ['7', '', '3.2', '0.3-0.4 & 0.8-0.9', ''],
  ['8', '', '3.4', '0.3-0.4 & 0.8-0.9', ''],
  ['9', '', '3.6', '0.3-0.4 & 0.8-0.9', ''],
  ['10', '', '3.8', '0.3-0.4 & 0.8-0.9', ''],
  ['11', '0.3', '4.1', '0.8-0.9', ''],
  ['12', '', '4.4', '0.8-0.9', ''],
  ['13', '', '4.7', '0.8-0.9', ''],
  ['14', '', '5', '0.8-0.9', ''],
  ['15', '', '5.3', '0.8-0.9', ''],
  ['16', '', '5.6', '0.8-0.9', ''],
  ['17', '', '5.9', '0.8-0.9', ''],
  ['18', '', '6.2', '0.8-0.9 & 1.2-1.4', ''],
  ['19', '', '6.5', '0.8-0.9 & 1.2-1.4', ''],
  ['20', '', '6.8', '0.8-0.9 & 1.2-1.4', ''],
  ['21', '0.4', '7.2', '0.8-0.9 & 1.2-1.4', ''],
  ['22', '', '7.6', '0.8-0.9 & 1.2-1.4', ''],
  ['23', '', '8', '0.8-0.9 & 1.2-1.4', ''],
  ['24', '', '8.4', '0.8-0.9 & 1.2-1.4', ''],
  ['25', '', '8.4', '0.8-0.9 & 1.2-1.4', 'Source prints 8.4 kg despite +0.4 kg/day trend (Day 26 is 9.2 kg) — verify with fisheries officer.'],
  ['26', '', '9.2', '0.8-0.9 & 1.2-1.4', ''],
  ['27', '', '9.6', '0.8-0.9 & 1.2-1.4', ''],
  ['28', '', '10', '0.8-0.9 & 1.2-1.4', ''],
  ['29', '', '10.4', '0.8-0.9 & 1.2-1.4', ''],
  ['30', '', '10.8', '0.8-0.9 & 1.2-1.4', ''],
  ['31', '0', '10.8', '0.8-0.9 & 1.2-1.4', ''],
  ['32', '0', '10.8', '0.8-0.9 & 1.2-1.4', ''],
  ['33', '0', '10.8', '0.8-0.9 & 1.2-1.4', ''],
  ['34', '0', '10.8', '0.8-0.9 & 1.2-1.4', ''],
  ['35', '0', '10.8', '0.8-0.9 & 1.2-1.4', ''],
];

// Verbatim rows from DOCX XML Table 2: Nursery pond WITHOUT aerator (Days 1–50)
const TABLE_NO_AERATOR = [
  ['1–5', '1', '0.3-0.4', 'Daily rate printed individually for Days 1–5 as 1 kg/day'],
  ['6–10', '1.5', '0.3-0.4', 'Daily rate printed individually for Days 6–10 as 1.5 kg/day'],
  ['11–15', '2', '0.3-0.4', 'Daily rate printed individually for Days 11–15 as 2 kg/day'],
  ['16–20', '2.5', '0.8-0.9', 'Daily rate printed individually for Days 16–20 as 2.5 kg/day'],
  ['21–25', '3', '0.8-0.9', 'Daily rate printed individually for Days 21–25 as 3 kg/day'],
  ['26–30', '3.5', '0.8-0.9', 'Daily rate printed individually for Days 26–30 as 3.5 kg/day'],
  ['31–35', '3.5', '1.2-1.4', 'Feed size increases to 1.2-1.4 mm at unchanged 3.5 kg/day'],
  ['36–50', '4', '1.2-1.4', 'Source prints 4 kg/day across Days 36–50 at 1.2-1.4 mm'],
];

const RISK_TABLE = [
  ['Poor-quality post-larvae', 'Weak, sluggish, or damaged prawns', 'Obtain healthy, active post-larvae from reliable hatchery/sources'],
  ['Poor pond preparation', 'Predatory fish, aquatic insects, weeds, or soft foul sludge', 'Complete drying, cleaning, weed/insect removal, and soil prep beforehand'],
  ['Poor water quality', 'Abnormal prawn surfacing, stress, or altered water parameters', 'Test pH, ammonia, nitrite, hardness & DO and seek fisheries guidance'],
  ['Inadequate shelter', 'Loss or cannibalism during vulnerable moulting phases', 'Provide sufficient dry palm, coconut, or date palm leaf shelters'],
  ['Feeding problems', 'Uneaten feed on bed or uneven juvenile growth', 'Verify feed size, consumption, and aeration status with experts'],
  ['Transport stress', 'Lethargy or mortality shortly after arrival', 'Follow careful oxygenation, water temp control, and acclimatisation'],
  ['Inappropriate stocking', 'Crowding, slow growth, and heightened oxygen competition', 'Follow technically suitable stocking density for pond size & aeration'],
];

const EXPECTED_BENEFITS = [
  'Better organised two-stage nursery rearing before grow-out stocking',
  'Improved early-stage care of delicate post-larvae',
  'Potentially higher survival against predators once larger juveniles (~3–3.5 g) enter grow-out ponds',
  'More systematic, size-appropriate feeding matched to aeration status',
  'Closer attention to water quality, moulting shelter, and bottom cleanliness',
  'Clearer production planning from nursery to grow-out harvest',
  'Production of high-value marketable freshwater prawns',
  'Additional household livelihood opportunities alongside carp farming',
  'Broader diversification of WUA-managed community pond activities',
];

const FARMER_CHECKLIST = [
  'Suitable pond selected (checked against local area, depth & soil needs).',
  'Pond bottom inspected and dried/cleaned before filling.',
  'Aquatic weeds and unwanted/predatory fish managed.',
  'Pond embankments repaired and bottom prepared cleanly.',
  'Water conditions checked.',
  'Relevant water-quality parameters monitored (pH, ammonia, nitrite, hardness, minerals, DO).',
  'Healthy post-larvae selected from a dependable source.',
  'Stocking density reviewed with technical guidance.',
  'Transport and acclimatisation arrangements checked.',
  'Suitable shelter (dry palm, coconut, or date palm leaves) provided.',
  'Feeding schedule selected for the pond system (aerated vs. non-aerated).',
  'Feed quantity monitored against actual consumption and water quality.',
  'Prawn behaviour and moulting observed regularly.',
  'Pond water quality monitored continuously.',
  'Growth and stocking records maintained.',
  'Technical assistance obtained when required.',
];

const GC_CHECKLIST_KEY = 'wbadmip_galda_chingri_checklist_v1';

function openGcLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="gc-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#gc-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderGaldaChingriArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc013 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-013');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const docxRecord = {
    id: doc013?.id || 'wbadmip-galda-chingri-5p',
    title: 'Giant Freshwater Prawn Cultivation (Galda Chingri)',
    fileType: 'Word Document',
    fileName: 'Giant Freshwater Prawn Cultivation (Galda Chingri).docx',
    pageCount: 5,
    contentUrl: assetUrl('/assets/galda-chingri/Giant Freshwater Prawn Cultivation (Galda Chingri).docx'),
    downloadUrl: assetUrl('/assets/galda-chingri/Giant Freshwater Prawn Cultivation (Galda Chingri).docx'),
    allowDownload: true,
  };

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(window.localStorage.getItem(GC_CHECKLIST_KEY) || '{}') || {};
  } catch (_) {
    savedChecks = {};
  }

  containerEl.innerHTML = `
    <article class="ms-article gc-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-gc-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-gc-cat="fisheries-pond-mgmt">Fisheries &amp; Pond Management</a>
          <span aria-hidden="true">/</span>
          <span>Giant Freshwater Prawn (Galda Chingri)</span>
        </nav>
        <div class="ms-meta-text">Bilingual Bengali &amp; English Technical Guide &bull; 5 Pages</div>
      </div>

      <!-- 1. Resource Details -->
      <section id="gc-overview">
        <header class="ms-hero gc-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-gc-cat="fisheries-pond-mgmt" style="text-decoration:none;">Primary Category: Fisheries &amp; Pond Management</a>
            <span class="badge badge--ftype">Content Type: Fisheries Technical Guide / Aquaculture Training Resource</span>
            <span class="badge badge--lang">Activity: Fishery Development &amp; Pond-Based Livelihoods</span>
          </div>
          <h1 class="ms-hero__title">Giant Freshwater Prawn Cultivation (Galda Chingri) &ndash; From Nursery Rearing to Market Production</h1>
          <p class="ms-hero__subtitle gc-hero__subtitle">Practical Farming Guide: Nursery Rearing, Pond Preparation, Feeding Management and Grow-Out Practices</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Galda Chingri</span>
            <span class="tag-chip">Giant Freshwater Prawn</span>
            <span class="tag-chip">Macrobrachium rosenbergii</span>
            <span class="tag-chip">Freshwater Aquaculture</span>
            <span class="tag-chip">Nursery Pond</span>
            <span class="tag-chip">Pond Preparation</span>
            <span class="tag-chip">Feeding Management</span>
            <span class="tag-chip">Prawn Farming</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Source attribution">
          <div class="notice-banner__content">
            <div>
              <strong>Source Attribution:</strong> Grounded in the five-page bilingual (Bengali and English) Word document <code>Giant Freshwater Prawn Cultivation (Galda Chingri).docx</code> (<code>wbadmip-doc-013</code>, WBADMIP). Nursery dimensions, stocking rates, transport figures, and feeding schedules are presented strictly as source-referenced technical notes requiring local fisheries validation.
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Educational Infographic (Placed below intro per Section 3) -->
      <section class="ms-section" id="gc-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Educational Visual Overview (Not an Official Original WBADMIP Print Publication)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Giant Freshwater Prawn Cultivation &ndash; Nursery Rearing, Pond Preparation &amp; Feeding Management</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Visual Overview: Species Profile, Two-Stage Pathway, Preparation &amp; Feeding Comparison</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-gc-zoom="${assetUrl('/assets/galda-chingri/galda-chingri-infographic.jpg')}"
              data-gc-zoom-title="Giant Freshwater Prawn Cultivation – Educational Infographic"
              data-gc-zoom-cap="Educational visual overview summarising Macrobrachium rosenbergii biology, the 2-stage nursery and grow-out pathway, pond preparation, shelter, aerated vs. non-aerated feeding management, and expected benefits."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/galda-chingri/galda-chingri-infographic.jpg')}"
              alt="Educational infographic illustrating Giant Freshwater Prawn Cultivation from post-larvae to market-size prawns"
              class="ms-clickable-img"
              data-gc-zoom="${assetUrl('/assets/galda-chingri/galda-chingri-infographic.jpg')}"
              data-gc-zoom-title="Giant Freshwater Prawn Cultivation – Educational Infographic"
              data-gc-zoom-cap="Educational visual overview summarising Macrobrachium rosenbergii biology, the 2-stage nursery and grow-out pathway, pond preparation, shelter, aerated vs. non-aerated feeding management, and expected benefits."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Summary:</strong> Connects two-stage prawn cultivation with pre-stocking pond preparation, leaf-shelter moulting care, and aerated vs. non-aerated nursery feeding practices.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Source – Giant Freshwater Prawn Cultivation (Galda Chingri) -->
      <section class="ms-section" id="gc-docx">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Authoritative Bilingual Reference (5 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Source &ndash; Giant Freshwater Prawn Cultivation (Galda Chingri)</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">Giant Freshwater Prawn Cultivation (Galda Chingri).docx (5 Pages &bull; Bilingual Bengali &amp; English)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Rendered live in-browser via Mammoth.js preserving all Bengali explanations and both English feeding tables.</p>
            </div>
            <a href="${assetUrl('/assets/galda-chingri/Giant Freshwater Prawn Cultivation (Galda Chingri).docx')}" download="Giant Freshwater Prawn Cultivation (Galda Chingri).docx" class="btn btn--secondary btn--sm">Download Original Word Document</a>
          </div>
          <div id="gc-docx-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading Original 5-Page Bilingual Technical Document&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Detailed Educational Article -->
      <section class="ms-section" id="gc-article">
        <h2 class="ms-section__heading">Understanding Giant Freshwater Prawn Cultivation &ndash; From Post-Larvae to Market-Size Prawns</h2>

        <div class="ms-toc-strip" aria-label="Jump to section">
          <a href="#gc-a" class="ms-toc-pill" data-gc-scroll="gc-a"><span>A</span><span>Species Intro</span></a>
          <a href="#gc-b" class="ms-toc-pill" data-gc-scroll="gc-b"><span>B</span><span>2-Stage Culture</span></a>
          <a href="#gc-c" class="ms-toc-pill" data-gc-scroll="gc-c"><span>C</span><span>Nursery Pond</span></a>
          <a href="#gc-d" class="ms-toc-pill" data-gc-scroll="gc-d"><span>D</span><span>9 Prep Steps</span></a>
          <a href="#gc-e" class="ms-toc-pill" data-gc-scroll="gc-e"><span>E–F</span><span>Shelter &amp; Transport</span></a>
          <a href="#gc-g" class="ms-toc-pill" data-gc-scroll="gc-g"><span>G</span><span>2 Feeding Tables</span></a>
          <a href="#gc-h" class="ms-toc-pill" data-gc-scroll="gc-h"><span>H–I</span><span>Water &amp; Risks</span></a>
          <a href="#gc-checklist" class="ms-toc-pill" data-gc-scroll="gc-checklist"><span>Checklist</span><span>Farmer Review</span></a>
        </div>

        <!-- A. Introduction – Understanding Galda Chingri -->
        <div class="ms-activity-card smc-section-card gc-card--blue" id="gc-a">
          <h3 class="smc-subheading">A. Introduction &ndash; Understanding Galda Chingri</h3>
          <p>
            <strong>Galda Chingri</strong> (Giant Freshwater Prawn, scientifically <em>Macrobrachium rosenbergii</em>) is the most widely cultivated freshwater prawn species in India, well suited to tropical and subtropical climates. It is hardy, adapts across freshwater and low-salinity conditions, accepts formulated pellet feeds, and exhibits omnivorous feeding habits.
          </p>
          <p style="margin-bottom:0;">
            While adult prawns and grow-out farming take place in freshwater ponds (often alongside carp polyculture), natural breeding and larval development occur in brackish estuarine waters—making reliable hatchery post-larvae supply and careful nursery management vital for rural livelihood diversification.
          </p>
        </div>

        <!-- B. Two-Stage Cultivation System -->
        <div class="ms-activity-card smc-section-card gc-card--green" id="gc-b" style="margin-top:1rem;">
          <h3 class="smc-subheading">B. Two-Stage Cultivation System</h3>
          <p class="dst-chain-pill">
            <strong>Hatchery Post-Larvae &rarr; Nursery Pond &rarr; Juveniles &rarr; Grow-Out Pond &rarr; Market-Size Prawns</strong>
          </p>
          <div class="ms-synergy-grid" style="margin-bottom:0.85rem;">
            ${CULTURE_PATHWAY.map((c) => `<div class="ms-synergy-card"><div class="ms-synergy-card__pair">${escapeHtml(c.step)}. ${escapeHtml(c.label)}</div><p>${escapeHtml(c.note)}</p></div>`).join('')}
          </div>
          <div class="wt-future-grid">
            <div class="ms-subblock gc-sub--blue">
              <h4>Stage 1 &ndash; Nursery Rearing</h4>
              <p style="margin:0;">Post-larvae (PL) obtained from a hatchery or natural source are reared in a smaller seasonal nursery pond for approximately <strong>2 months</strong> until reaching around <strong>3–3.5 g</strong> juveniles. Raising stronger juveniles improves survival against predators in larger stocking ponds, simplifies feeding/care, and lets farmers stock wider areas efficiently.</p>
            </div>
            <div class="ms-subblock gc-sub--green">
              <h4>Stage 2 &ndash; Grow-Out Cultivation</h4>
              <p style="margin:0;">Healthy 3–3.5 g juveniles are transferred into larger grow-out ponds (often integrated with carp farming), where feeding, water quality, and moulting shelter are managed until prawns reach marketable harvest size.</p>
            </div>
          </div>
        </div>

        <!-- C. Nursery Pond Selection and Preparation -->
        <div class="ms-activity-card smc-section-card" id="gc-c" style="margin-top:1rem;">
          <h3 class="smc-subheading">C. Nursery Pond Selection and Preparation</h3>
          <p>
            <strong>Source-Referenced Nursery Pond Characteristics</strong> <em>(cited strictly from the Bengali source rather than universal mandates for every site)</em>: a rectangular pond covering approximately <strong>200–500 sq m</strong> (e.g., 20 m &times; 10 m to 50 m &times; 10 m) with <strong>0.75–1.2 m</strong> (~2–4 ft) water depth, free of foul soft mud, preferably with slightly sandy bottom soil and a gentle slope towards one side to aid netting and harvest.
          </p>
          <p style="margin-bottom:0;">
            Nursery management is organised across three operational phases: <strong>1. Pre-stocking management</strong> (pond preparation before seed arrival), <strong>2. Stocking-period management</strong> (transport, acclimatisation &amp; seed release), and <strong>3. Post-stocking management</strong> (shelter, feeding, water checks &amp; juvenile care).
          </p>
        </div>

        <!-- D. Pre-Stocking Pond Preparation – Step by Step -->
        <div class="ms-activity-card smc-section-card gc-card--green" id="gc-d" style="margin-top:1rem;">
          <h3 class="smc-subheading">D. Pre-Stocking Pond Preparation &ndash; Step by Step</h3>
          <div class="wt-future-grid">
            ${PREP_STEPS.map(
              (st) => `
              <div class="ms-subblock gc-sub--green">
                <h4>${escapeHtml(st.title)}</h4>
                <p style="margin:0;">${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- E & F. Shelter, Care & Transport -->
        <div class="wt-future-grid" id="gc-e" style="margin-top:1rem;">
          <article class="ms-activity-card smc-section-card gc-card--blue">
            <h3 class="smc-subheading">E. Nursery Pond Shelter and Prawn Care</h3>
            <p>
              Prawns grow by periodically shedding their hard shell (<strong>moulting</strong>), leaving them temporarily soft and vulnerable to predation and cannibalism. The Bengali source specifies placing dry leaves from <strong>palm trees, coconut trees, and date palm trees</strong> (<em>তাল / নারকেল / খেজুর গাছের শুকনো পাতা</em>) inside the nursery pond as protective shelter, paired with regular pond cleanliness, calm handling, and close observation of prawn behaviour.
            </p>
          </article>

          <article class="ms-activity-card smc-section-card gc-card--green" id="gc-f">
            <h3 class="smc-subheading">F. Post-Larvae Transportation and Stocking</h3>
            <p>
              Delicate post-larvae require oxygenated, temperature-stable transport without sudden shocks, followed by careful pond-side acclimatisation before release. While the Bengali source mentions transporting <strong>125–150 post-larvae per litre over a 16-hour journey</strong>, treat this strictly as a source-specific figure requiring verification against current temperature, dissolved oxygen, container type, and fisheries expert guidance—not a universal safe transport density.
            </p>
          </article>
        </div>

        <!-- G. Feeding Management (Two Separate Source Tables) -->
        <div class="ms-activity-card smc-section-card gc-card--blue" id="gc-g" style="margin-top:1rem;">
          <h3 class="smc-subheading">G. Feeding Management in Giant Freshwater Prawn Nursery Ponds</h3>
          <p>
            The source recommends dividing daily feed across <strong>4 feedings per day</strong>, increasing pellet diameter as prawns grow and adjusting total daily feed depending on whether the nursery pond is equipped with an aerator. Excessive feeding quickly spoils bottom water quality.
          </p>

          <div class="pq-safety-banner" style="margin:0.6rem 0 1rem;" role="note">
            <div class="pq-safety-banner__title">Feeding Schedule Source Notice</div>
            <p style="margin:0;">
              <strong>These feeding schedules are reproduced from the supplied technical reference. Actual feed quantity must be adjusted according to stocking density, prawn size, feed consumption, water quality and guidance from qualified fisheries personnel.</strong>
            </p>
          </div>

          <h4 style="color:#173F68;margin:0.5rem 0 0.45rem;">Source Schedule 1: High-Stocking Nursery Pond WITH Aerator (Verbatim Days 1&ndash;35, per 1 lakh seed)</h4>
          <div class="table-wrap" style="margin-bottom:1.15rem;">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Age (Day)</th>
                  <th>Feed Increase / Day (kg)</th>
                  <th>Total Feed / Day (kg for 1 lakh seed)</th>
                  <th>Size of Feed (mm)</th>
                  <th>Source Verification Note</th>
                </tr>
              </thead>
              <tbody>
                ${TABLE_AERATED.map(
                  ([age, inc, tot, sz, note]) => `
                  <tr${note ? ' style="background:#FFF8EB;"' : ''}>
                    <td><strong>Day ${escapeHtml(age)}</strong></td>
                    <td>${escapeHtml(inc || '—')}</td>
                    <td><strong>${escapeHtml(tot)} kg</strong></td>
                    <td>${escapeHtml(sz)} mm</td>
                    <td>${note ? `<span style="color:#9B1C1C;font-weight:600;">Verify:</span> ${escapeHtml(note)}` : '—'}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>

          <h4 style="color:#245C36;margin:0.5rem 0 0.45rem;">Source Schedule 2: Nursery Pond WITHOUT Aerator (Verbatim Days 1&ndash;50, per 1 lakh seed)</h4>
          <p class="section-subtitle" style="margin:0 0 0.45rem;font-size:0.85rem;">
            Conserved separately with exact source figures across all 50 printed daily rows (grouped by identical daily ration blocks for clean reading while preserving every value unchanged):
          </p>
          <div class="table-wrap">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Age (Days)</th>
                  <th>Total Feed / Day (kg for 1 lakh seed)</th>
                  <th>Size of Feed (mm)</th>
                  <th>Source Structure Note</th>
                </tr>
              </thead>
              <tbody>
                ${TABLE_NO_AERATOR.map(
                  ([days, tot, sz, note]) => `
                  <tr>
                    <td><strong>Days ${escapeHtml(days)}</strong></td>
                    <td><strong>${escapeHtml(tot)} kg</strong></td>
                    <td>${escapeHtml(sz)} mm</td>
                    <td>${escapeHtml(note)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- H. Water Quality & I. Common Management Risks -->
        <div class="ms-activity-card smc-section-card gc-card--green" id="gc-h" style="margin-top:1rem;">
          <h3 class="smc-subheading">H. Water Quality and Routine Monitoring</h3>
          <p style="margin-bottom:0;">
            Step 9 of the English source explicitly highlights checking <strong>pH, ammonia, nitrite, mineral level, and water hardness</strong> alongside aeration and pond cleanliness. Regular observation of dissolved oxygen, water colour, prawn moulting behaviour, and early stress signs helps prevent sudden crashes—and farmers should seek qualified fisheries assistance immediately when abnormal conditions appear rather than relying on unverified chemical targets.
          </p>
        </div>

        <div class="ms-activity-card smc-section-card" id="gc-i" style="margin-top:1rem;">
          <h3 class="smc-subheading">I. Common Management Risks</h3>
          <p class="section-subtitle" style="margin:0 0 0.65rem;">Routine operational risk review—not a disease diagnosis or treatment guide:</p>
          <div class="table-wrap">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Potential Issue</th>
                  <th>What Farmers Should Monitor</th>
                  <th>Management Consideration</th>
                </tr>
              </thead>
              <tbody>
                ${RISK_TABLE.map(([iss, mon, resp]) => `<tr><td><strong>${escapeHtml(iss)}</strong></td><td>${escapeHtml(mon)}</td><td>${escapeHtml(resp)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- 5. Why Nursery Rearing Is Important & 6. Expected Benefits -->
      <section class="ms-section" id="gc-nursery-benefits">
        <div class="wt-future-grid">
          <div class="ms-activity-card smc-section-card gc-card--blue">
            <h2 class="smc-subheading" style="margin-top:0;">5. Why Nursery Rearing Is Important</h2>
            <ul class="smc-list" style="margin-bottom:0;">
              <li>Protects tiny post-larvae from heavy predator losses in large perennial ponds.</li>
              <li>Supports close daily feeding, aeration, and water-quality observation in a compact pond.</li>
              <li>Produces larger, stronger ~3–3.5 g juveniles ready for better survival in grow-out ponds.</li>
              <li>Enables farmers to stock wider polyculture/grow-out areas from well-managed nurseries.</li>
            </ul>
          </div>

          <div class="cf-matters-panel">
            <h2 class="smc-subheading" style="margin-top:0;">6. Expected Benefits</h2>
            <p class="ms-outcomes-panel__disclaimer">Potential aquaculture and livelihood benefits—not guaranteed survival or income promises:</p>
            <ul class="smc-list" style="margin-bottom:0;">
              ${EXPECTED_BENEFITS.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 7. Practical Farmer Checklist & Related Resources -->
      <section class="ms-section" id="gc-checklist">
        <h2 class="ms-section__heading">7. Practical Farmer Checklist &amp; Related Resources</h2>
        <div class="ms-activity-card smc-section-card gc-card--green" style="margin-bottom:1.15rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
            <h3 class="smc-subheading" style="margin:0;">Galda Chingri Cultivation &ndash; Farm Management Checklist</h3>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span id="gc-check-progress" class="badge badge--lang">0 / ${FARMER_CHECKLIST.length} checked</span>
              <button type="button" class="btn btn--secondary btn--sm" id="gc-check-reset">Reset</button>
            </div>
          </div>
          <p class="section-subtitle" style="margin:0 0 0.75rem;font-size:0.86rem;">
            Educational self-review tool saved locally in your browser&mdash;<em>not</em> an official fisheries inspection or certification form.
          </p>
          <div class="tm-checklist-grid">
            ${FARMER_CHECKLIST.map(
              (item, idx) => `
              <label class="tm-check-item">
                <input type="checkbox" class="gc-check-box tm-check-box" data-gc-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''}>
                <span>${escapeHtml(item)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Connected Fisheries &amp; Pond-Based Livelihood Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Freshwater Prawn &amp; Fisheries Guides</h3>
            <div class="ms-related-chips">
              ${
                doc013
                  ? `<a href="/#document/${encodeURIComponent(doc013.id)}" class="ms-resource-chip" data-gc-doc="${escapeHtml(doc013.id)}">
                      <span class="badge badge--ftype">Word</span>
                      <span>${escapeHtml(doc013.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/pond-water-quality" class="ms-resource-chip" data-gc-route="pond-water-quality">
                <span class="badge badge--lang">Water Quality</span>
                <span>Fish Pond Water Quality Management</span>
              </a>
              <a href="/knowledge/fish-pond-farming" class="ms-resource-chip" data-gc-route="fish-pond-farming">
                <span class="badge badge--lang">Field Note</span>
                <span>Fish Pond Farming &ndash; Key Success Factors</span>
              </a>
              <a href="/knowledge/pangasius-culture" class="ms-resource-chip" data-gc-route="pangasius-culture">
                <span class="badge badge--lang">Pond Guide</span>
                <span>Pangasius Fish Culture &ndash; Pond Farming Guide</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Fisheries Category &amp; WUA Resources</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-gc-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-011')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-011').id)}" class="ms-resource-chip" data-gc-doc="${escapeHtml(findByLegacy('wbadmip-doc-011').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-011').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-gc-cat="fisheries-pond-mgmt">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Fisheries &amp; Pond Management Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Checklist interactive persistence
  const boxes = Array.from(containerEl.querySelectorAll('.gc-check-box'));
  const progressEl = containerEl.querySelector('#gc-check-progress');
  const updateProgress = () => {
    const doneCount = boxes.filter((b) => b.checked).length;
    if (progressEl) progressEl.textContent = `${doneCount} / ${boxes.length} checked`;
    const obj = {};
    boxes.forEach((b) => {
      if (b.checked) obj[b.getAttribute('data-gc-idx')] = true;
    });
    try {
      window.localStorage.setItem(GC_CHECKLIST_KEY, JSON.stringify(obj));
    } catch (_) {
      // Ignore storage quota errors
    }
  };
  updateProgress();
  boxes.forEach((b) => b.addEventListener('change', updateProgress));

  const resetBtn = containerEl.querySelector('#gc-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((b) => {
        b.checked = false;
      });
      updateProgress();
    });
  }

  containerEl.querySelectorAll('[data-gc-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-gc-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-gc-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-gc-cat') });
    });
  });

  containerEl.querySelectorAll('[data-gc-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openGcLightbox(
        el.getAttribute('data-gc-zoom'),
        el.getAttribute('data-gc-zoom-title'),
        el.getAttribute('data-gc-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-gc-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-gc-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-gc-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-gc-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-gc-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-gc-route');
      if (r === 'pond-water-quality') actions.navigateToPondWaterQuality();
      else if (r === 'fish-pond-farming') actions.navigateToFishPondFarming();
      else if (r === 'pangasius-culture') actions.navigateToPangasiusCulture();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
    });
  });

  const docxHost = containerEl.querySelector('#gc-docx-viewer-host');
  if (docxHost) {
    await mountDocumentViewer(docxHost, docxRecord, {});
  }
}
