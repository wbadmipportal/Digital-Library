/**
 * Fisheries Technical Guide — Pangasius Fish Culture: A Practical Pond-Based Farming Guide
 * ----------------------------------------------------------------------------------------
 * Grounded directly in the 2-page Bengali IEC extension sheet:
 *   "IEC Meterial of Fisheries.pdf" (DPMU Jalpaiguri, West Bengal — Adarshi / WBADMIP,
 *   portal record wbadmip-doc-008).
 *
 * Linked cleanly to Fisheries & Pond Management (Community-Based Fisheries Development) without
 * duplicating categories, inventing densities/yields, or prescribing unverified medicines.
 * Note on stocking quantity: verified directly from the original Bengali leaflet text as
 * 1,600 fingerlings/bigha (১৬০০টি পাঙ্গাস চারা, 15–20 g or 10–22 cm) under source conditions.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const POND_SELECTION_POINTS = [
  { title: 'Year-Round Water Depth (1.5–2 m)', desc: 'The source recommends a rectangular pond maintaining 1.5–2 m of water depth throughout the year so fish have stable living space across seasons.' },
  { title: 'Clean Inlet & Outlet Channels', desc: 'Properly screened water inlet and outlet channels help regulate fresh water exchange while keeping unwanted wild fish out and cultured stock in.' },
  { title: 'Sunlight & Pond Exposure', desc: 'Open access to natural sunlight supports beneficial plankton productivity and warmer surface layers favourable for growth.' },
  { title: 'Accessibility for Daily Care', desc: 'Easy bank access is important for twice-daily feeding, drag-net health checks, aeration, and hygienic harvest handling.' },
];

const PREP_STEPS = [
  { num: '1', title: 'Begin 1–2 Months Before Stocking (Pre-Monsoon)', desc: 'Allow adequate preparation time (1–2 months prior to monsoon stocking in the source leaflet) so pond soil, lime, and water stabilise safely.' },
  { num: '2', title: 'Remove Aquatic Weeds & Unwanted Fish', desc: 'Clear dense aquatic weeds and eradicate predatory or unwanted fish species that compete for oxygen and feed or prey on fingerlings.' },
  { num: '3', title: 'De-silt, Clean & Plough the Pond Bed', desc: 'Remove excess decaying bottom sludge (pacha pank) and plough the pond bottom where dry to expose soil and release trapped gases.' },
  { num: '4', title: 'Apply Lime & Organic Manure (Source Guidance)', desc: 'Under Jalpaiguri source conditions: apply 500–750 kg/bigha of cow dung manure and 8–10 kg/bigha of lime. Adjust dosages only after soil/water checks and local fisheries advice.' },
  { num: '5', title: 'Prepare Water & Let Conditions Stabilise', desc: 'Fill or allow clean water accumulation before stocking so pH, natural plankton, and dissolved oxygen reach balanced levels.' },
  { num: '6', title: 'Inspect Inlet, Outlet & Screens', desc: 'Repair bund breaches and place fine mesh screens across inlet/outlet structures prior to monsoon inflows.' },
];

const FEED_SCHEDULE_ROWS = [
  {
    stage: 'Fingerling to Grow-out Stage (up to 250 g fish weight)',
    rate: '10% of total fish body weight per day',
    timing: 'Morning and evening (divided portions)',
    note: 'Use suitable 30–35% protein feed pellets or locally prepared mash as described in the source.',
  },
  {
    stage: 'Larger Grow-out Stage (above 250 g fish weight)',
    rate: '4–5% of total fish body weight per day',
    timing: 'Morning and evening at fixed feeding times',
    note: 'Verify average body weight via periodic sampling; reduce or skip feed immediately if fish lose appetite or oxygen drops.',
  },
];

const WUA_FISHERIES_ROLES = [
  { title: 'Identifying Suitable Ponds', desc: 'Helping communities identify ponds with dependable water depth, bank condition, and shared access.' },
  { title: 'Coordinating Pond Preparation', desc: 'Mobilising group members for pre-stocking cleaning, weed removal, inlet screening, and bund upkeep.' },
  { title: 'Supporting Access to Technical Guidance', desc: 'Connecting pond farmers with DPMU/block fisheries officers and helplines for soil, water, and health checks.' },
  { title: 'Organising Community Participation', desc: 'Coordinating shared responsibilities across WUA fishery groups for scheduled feeding, netting, and watch.' },
  { title: 'Coordinating Fish-Culture Activities', desc: 'Maintaining shared drag nets, holding vessels, and sampling schedules across member ponds.' },
  { title: 'Harvesting & Marketing Coordination', desc: 'Facilitating coordinated harvest timing, clean-water holding, and insulated vendor transport where available.' },
];

const EXPECTED_OUTCOMES = [
  '1. Better farmer understanding of systematic pond preparation before stocking',
  '2. Improved fish-stock selection and density awareness adapted to local pond capacity',
  '3. More informed feeding schedules linked to biomass sampling instead of guesswork',
  '4. Stronger awareness of dissolved oxygen, aeration, and cautious manure/fertiliser use',
  '5. Regular fish-health observation and timely consultation when abnormal behaviour appears',
  '6. Improved harvest timing around market size and clean-water conditioning',
  '7. Better post-harvest hygiene and cold-box handling for local fish marketing',
  '8. Potentially stronger community-based fisheries participation through Water User Associations',
];

function openPgLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="pg-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#pg-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderPangasiusCultureArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc008 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-008');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc008?.id || 'pangasius-fisheries-iec-2p',
    title: 'Pangasius Monoculture & Pond Fisheries Guide (DPMU Jalpaiguri)',
    fileType: 'PDF',
    fileName: 'IEC Meterial of Fisheries.pdf',
    pageCount: 2,
    contentUrl: assetUrl('/assets/pangasius-culture/IEC Meterial of Fisheries.pdf'),
    downloadUrl: assetUrl('/assets/pangasius-culture/IEC Meterial of Fisheries.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article pg-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-pg-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-pg-cat="fisheries-pond-mgmt">Fisheries &amp; Pond Management</a>
          <span aria-hidden="true">/</span>
          <span>Pangasius Fish Culture</span>
        </nav>
        <div class="ms-meta-text">DPMU Jalpaiguri, West Bengal &bull; 2-Page Bengali Fisheries Guide</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="pg-overview">
        <header class="ms-hero pg-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-pg-cat="fisheries-pond-mgmt" style="text-decoration:none;">Primary Category: Fisheries &amp; Pond Management</a>
            <span class="badge badge--ftype">Content Type: IEC Material / Fisheries Technical Guide</span>
            <span class="badge badge--lang">Location: DPMU Jalpaiguri, West Bengal</span>
          </div>
          <h1 class="ms-hero__title">Pangasius Fish Culture &ndash; A Practical Pond-Based Farming Guide</h1>
          <p class="ms-hero__subtitle pg-hero__subtitle">Pond Preparation, Fish Stocking, Feeding, Health Monitoring and Harvest Management</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Pangasius Culture</span>
            <span class="tag-chip">Pond Preparation</span>
            <span class="tag-chip">Fish Stocking</span>
            <span class="tag-chip">Fish Nutrition</span>
            <span class="tag-chip">Water Quality</span>
            <span class="tag-chip">Fish Health</span>
            <span class="tag-chip">Aquaculture Management</span>
            <span class="tag-chip">Community-Based Fisheries Development</span>
          </div>
        </header>

        <div class="pq-safety-banner" style="margin-top:1rem;" role="note" aria-label="Technical disclaimer and source attribution">
          <div class="pq-safety-banner__title">1. Resource Overview &amp; Technical Guidance Notice</div>
          <p>
            <strong>Project Attribution:</strong> Issued by <strong>DPMU Jalpaiguri, West Bengal</strong> under <strong>Adarshi &ndash; Accelerated Development of Minor Irrigation Projects (ADMI / WBADMIP)</strong> as a 16-point Bengali extension sheet (<code>IEC Meterial of Fisheries.pdf</code>, portal record <code>wbadmip-doc-008</code>) connected to <strong>Community-Based Fisheries Development</strong>.
          </p>
          <p style="margin-bottom:0;">
            <strong>Important Source &amp; Dosage Scope:</strong> Figures below (such as per-bigha lime, manure, fertiliser, stocking rate, or feed ratios) are verified directly from the original Jalpaiguri Bengali leaflet as <strong>source-specific guidance</strong>, not universal prescriptions. Pond soil pH, water depth, aeration capacity, and local market conditions vary—always consult a qualified fisheries professional before applying chemical treatments, prophylactic dips, or stocking densities.
          </p>
        </div>
      </section>

      <!-- 3. Visual Guide (placed near the top per Section 8) -->
      <section class="ms-section" id="pg-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Eight-Stage Visual Explanation (Educational Guide, Not an Original Print Poster)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide &ndash; Pangasius Fish Culture</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Pangasius Fish Culture &ndash; A Practical Pond-Based Farming Guide</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-pg-zoom="${assetUrl('/assets/pangasius-culture/pangasius-infographic.jpg')}"
              data-pg-zoom-title="Pangasius Fish Culture – A Practical Pond-Based Farming Guide"
              data-pg-zoom-cap="Educational visual summary covering 8 steps: (1) Select the Pond, (2) Prepare the Pond, (3) Prepare Water & Stock, (4) Feed Regularly, (5) Monitor Fish Health, (6) Maintain Water Quality, (7) Sample & Grade Fish, and (8) Harvest & Market. Always follow local fisheries technical guidance for stocking densities, lime/fertiliser doses, feed rates, and water treatments."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/pangasius-culture/pangasius-infographic.jpg')}"
              alt="Educational eight-stage infographic explaining pond-based Pangasius fish culture from pond selection through harvest and marketing"
              class="ms-clickable-img"
              data-pg-zoom="${assetUrl('/assets/pangasius-culture/pangasius-infographic.jpg')}"
              data-pg-zoom-title="Pangasius Fish Culture – A Practical Pond-Based Farming Guide"
              data-pg-zoom-cap="Educational visual summary covering 8 steps: (1) Select the Pond, (2) Prepare the Pond, (3) Prepare Water & Stock, (4) Feed Regularly, (5) Monitor Fish Health, (6) Maintain Water Quality, (7) Sample & Grade Fish, and (8) Harvest & Market. Always follow local fisheries technical guidance for stocking densities, lime/fertiliser doses, feed rates, and water treatments."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Summary:</strong> Walks through the eight stages from pond selection and preparation through stocking, feeding, health monitoring, water quality, sampling, and harvest marketing. Keep local fisheries guidance in view for all numerical inputs.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali IEC Material -->
      <section class="ms-section" id="pg-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Authoritative Bengali Source (16-Point Guide Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali IEC Material (Original Bengali Fisheries Guide)</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">IEC Meterial of Fisheries.pdf (2 Pages &bull; DPMU Jalpaiguri)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Preserves the complete 16-point Bengali Pangasius monoculture guide plus feed preparation notes and Jalpaiguri helpline numbers.</p>
            </div>
            <a href="${assetUrl('/assets/pangasius-culture/IEC Meterial of Fisheries.pdf')}" download="IEC Meterial of Fisheries.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="pg-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 2-page Original Bengali Fisheries Guide&hellip;</p>
            </div>
          </div>
        </div>

        <details class="dst-chapter-item" style="margin-top:0.85rem;">
          <summary class="dst-chapter-item__summary">
            <span class="dst-chapter-item__badge">Source Text</span>
            <span class="dst-chapter-item__title">Verified 16-Point Bengali Transcription &amp; English Translation (Pages 1&ndash;2)</span>
            <span class="dst-chapter-item__meta">From Portal Record wbadmip-doc-008</span>
          </summary>
          <div class="dst-chapter-item__body">
            <div class="wt-future-grid">
              <div class="ms-subblock pg-sub--blue">
                <h4>Original Bengali 16-Point Guide (বাংলা পাঠ)</h4>
                <p class="bn-text" style="margin-bottom:0.4rem;"><strong>পৃষ্ঠা ১ (১–৯):</strong> আয়তাকার পুকুর (সারা বছর ১.৫–২ মিটার জল); বর্ষার ১–২ মাস আগে পচা পাঁক তোলা, লাঙল, গোবর সার (৫০০–৭৫০ কেজি/বিঘা) ও চুন (৮–১০ কেজি/বিঘা); বর্ষায় বিঘাপ্রতি ১৬০০টি পাঙ্গাস চারা (১৫–২০ গ্রাম / ১০–২২ সেমি) মজুদ; ২৫০ গ্রাম পর্যন্ত ১০% ও পরে ৪–৫% হারে সকাল-বিকেলে খাবার; ছাড়ার আগে ৪% পটাশিয়াম পারম্যাঙ্গানেট বা ২% লবণ জলে স্নান; মাসে ১–২ বার জাল টেনে স্বাস্থ্য ও ওজন পরীক্ষা (শীতকালে বাদে)।</p>
                <p class="bn-text" style="margin-bottom:0;"><strong>পৃষ্ঠা ২ (১০–১৬ ও খাদ্য):</strong> ১–২ মাস অন্তর ৪–৫ কুইন্টাল কাঁচা গোবর/পোল্ট্রি মল ও ৩–৪ দিন পর ৫–৮ কেজি/বিঘা চুন; প্রয়োজনে এসএসপি (২–৩ কেজি/বিঘা) বা ইউরিয়া (২.৫–৩.৫ কেজি) — মেঘলা দিনে সার নয়; ফোয়ারা বা বাঁশ দিয়ে জল আলোড়ন; ৮০০–১০০০ গ্রাম ওজনে (সম্ভাব্য ৮–১০ কুইন্টাল/বিঘা) বিক্রির ৭–৮ দিন আগে পরিষ্কার জলে স্থানান্তর। খাদ্য: ৩০–৩৫% প্রোটিন প্যালেট বা ভাঙা মটর ডাল, আটা, মিহি তুষ ও সর্ষের খৈল সমপরিমাণ মিশ্রণ।</p>
              </div>
              <div class="ms-subblock pg-sub--green">
                <h4>English Reference Summary</h4>
                <p style="margin-bottom:0.4rem;"><strong>Points 1–9:</strong> Select a rectangular pond (1.5–2 m year-round water); prepare 1–2 months before monsoon (de-silt, plough, 500–750 kg/bigha cow dung, 8–10 kg/bigha lime, remove predatory fish/weeds, screen inlet/outlet); stock 1,600 Pangas fingerlings/bigha (15–20 g / 10–22 cm) after prophylactic 4% KMnO4 or 2% salt bath; feed twice daily at 10% body weight up to 250 g and 4–5% thereafter; sample monthly (skipping winter).</p>
                <p style="margin-bottom:0;"><strong>Points 10–16 &amp; Feed:</strong> Apply 4–5 quintals cow dung/poultry manure every 1–2 months followed by 5–8 kg/bigha lime after 3–4 days; use SSP (2–3 kg/bigha) or Urea (2.5–3.5 kg/bigha) only when plankton is deficient and never on cloudy days; aerate by water splashing; harvest around 800–1,000 g (8–10 quintals/bigha stated in leaflet), holding fish in clean water 7–8 days before sale.</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      <!-- 4. Understanding Pangasius Fish Culture -->
      <section class="ms-section" id="pg-understanding">
        <h2 class="ms-section__heading">4. Understanding Pangasius Fish Culture</h2>
        <div class="ms-activity-card smc-section-card pg-card--blue">
          <p>
            <strong>Pangasius</strong> (<em>Pangas</em>) is a fast-growing freshwater catfish commonly cultured in managed earthen ponds—either individually (<em>single-species monoculture</em>, as outlined in the DPMU Jalpaiguri leaflet) or within structured pond management programmes. Because Pangasius feeds actively on formulated diets and responds well to consistent water depth and oxygenation, well-managed pond culture can convert suitable perennial water bodies into productive local food and livelihood assets.
          </p>
          <p style="margin-bottom:0;">
            Successful Pangasius culture depends on treating pond preparation, seed quality, measured feeding, health checks, and water-quality maintenance as a single connected routine rather than isolated steps.
          </p>
        </div>
      </section>

      <!-- 5. Pond Selection and Preparation -->
      <section class="ms-section" id="pg-pond-prep">
        <h2 class="ms-section__heading">5. Pond Selection and Preparation</h2>
        <div class="ms-activities-list">
          <article class="ms-activity-card smc-section-card pg-card--blue">
            <h3 class="smc-subheading">B. Pond Selection Guidance</h3>
            <p>Pond suitability directly shapes survival, water stability, and ease of harvest throughout the culture cycle:</p>
            <div class="wt-future-grid">
              ${POND_SELECTION_POINTS.map(
                (p) => `
                <div class="ms-subblock pg-sub--blue">
                  <h4>${escapeHtml(p.title)}</h4>
                  <p style="margin:0;">${escapeHtml(p.desc)}</p>
                </div>
              `
              ).join('')}
            </div>
          </article>

          <article class="ms-activity-card smc-section-card pg-card--green">
            <h3 class="smc-subheading">C. Pond Preparation Before Stocking</h3>
            <div class="ms-activities-list" style="gap:0.65rem;">
              ${PREP_STEPS.map(
                (s) => `
                <div class="ms-subblock pg-sub--green">
                  <h4>${escapeHtml(s.num)}. ${escapeHtml(s.title)}</h4>
                  <p style="margin:0;">${escapeHtml(s.desc)}</p>
                </div>
              `
              ).join('')}
            </div>
          </article>
        </div>
      </section>

      <!-- 6. Fish Stocking and Feeding -->
      <section class="ms-section" id="pg-stocking-feeding">
        <h2 class="ms-section__heading">6. Fish Stocking and Feeding</h2>
        <div class="ms-activities-list">
          <article class="ms-activity-card smc-section-card pg-card--blue">
            <h3 class="smc-subheading">D. Fish Seed Selection and Stocking</h3>
            <p>
              <strong>Verified Source Stocking Figures:</strong> Checking the original Bengali text directly (Point 3) confirms a source-specific stocking rate of <strong>1,600 Pangas fingerlings per bigha</strong> (<em>15–20 g body weight or 10–22 cm length</em>) once monsoon water fills the prepared pond. Always verify unit definitions (1 bigha vs. local pond area), water depth, and aeration capacity with a local fisheries officer rather than applying any blanket number.
            </p>
            <ul class="smc-list" style="margin-bottom:0;">
              <li><strong>Healthy, uniform fingerlings:</strong> Choose active, uniform-sized seed free from external injury, fin rot, or lethargy.</li>
              <li><strong>Stock only after full preparation:</strong> Never release seed into freshly limed, muddy, or predator-infested water.</li>
              <li><strong>Source prophylactic dip note:</strong> Point 7 mentions dipping seed briefly in 4% potassium permanganate or 2% salt solution prior to release; carry out any prophylactic bath strictly under qualified fisheries supervision.</li>
            </ul>
          </article>

          <article class="ms-activity-card smc-section-card pg-card--green">
            <h3 class="smc-subheading">E. Feeding and Fish Nutrition</h3>
            <p>
              Points 4–6 and the supplementary feed note on Page 2 describe regular, biomass-adjusted feeding and clean storage:
            </p>
            <div class="table-wrap" style="margin-bottom:0.8rem;">
              <table class="data-table smc-table">
                <thead>
                  <tr>
                    <th>Growth Stage</th>
                    <th>Source Daily Ration</th>
                    <th>Feeding Frequency</th>
                    <th>Observation Rule</th>
                  </tr>
                </thead>
                <tbody>
                  ${FEED_SCHEDULE_ROWS.map(
                    (row) => `
                    <tr>
                      <td><strong>${escapeHtml(row.stage)}</strong></td>
                      <td>${escapeHtml(row.rate)}</td>
                      <td>${escapeHtml(row.timing)}</td>
                      <td>${escapeHtml(row.note)}</td>
                    </tr>
                  `
                  ).join('')}
                </tbody>
              </table>
            </div>
            <ul class="smc-list" style="margin-bottom:0;">
              <li><strong>Feed formulation options in the source:</strong> Floating/balanced pellets containing <strong>30–35% protein</strong>, OR a locally prepared equal-part mash of <strong>boiled split peas, wheat flour, fine rice bran, and mustard oilcake</strong> (<em>ভাঙা মটর ডাল, আটা, চালের মিহি তুষ ও সর্ষের খৈল সমপরিমাণ</em>).</li>
              <li><strong>Good feeding discipline:</strong> Feed at regular fixed hours in measured portions, watch fish feeding response, store bags dry off the floor, and avoid excess feed that spoils bottom water quality.</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 7. Fish Health and Water Quality -->
      <section class="ms-section" id="pg-health-water">
        <h2 class="ms-section__heading">7. Fish Health and Water Quality</h2>
        <div class="wt-future-grid">
          <article class="ms-activity-card smc-section-card pg-card--blue">
            <h3 class="smc-subheading">F. Fish Health Monitoring</h3>
            <ul class="smc-list" style="margin-bottom:0;">
              <li><strong>Observe daily activity:</strong> Watch swimming posture, appetite during feeding, and any repeated surface gasping.</li>
              <li><strong>Monthly health checks:</strong> Points 8–9 recommend drag-netting 1–2 times per month (avoiding cold winter months) to check external condition and weight gain.</li>
              <li><strong>Record mortality &amp; seek expert advice:</strong> Maintain a simple pond log of unusual deaths or lesions and contact local fisheries specialists (including the Jalpaiguri helplines printed on the leaflet) before applying any medicine or antibiotic.</li>
            </ul>
          </article>

          <article class="ms-activity-card smc-section-card pg-card--green">
            <h3 class="smc-subheading">G. Water Quality Management</h3>
            <ul class="smc-list" style="margin-bottom:0;">
              <li><strong>Dissolved oxygen &amp; aeration:</strong> Maintain oxygen by preventing overfeeding/waste buildup and aerating through fountain pumping or bamboo water splashing when needed.</li>
              <li><strong>Plankton &amp; pH maintenance (source-specific):</strong> The source cites periodic manure (4–5 quintals/bigha every 1–2 months) followed by soaked lime (5–8 kg/bigha after 3–4 days), or SSP (2–3 kg/bigha) / Urea (2.5–3.5 kg/bigha) only for plankton deficiency—<strong>strictly avoiding fertiliser/manure on cloudy days</strong>.</li>
              <li><strong>Verify before treating:</strong> Match any water exchange or treatment to actual water colour, odour, temperature, and qualified fisheries guidance.</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 8. Sampling, Harvest and Marketing -->
      <section class="ms-section" id="pg-harvest-marketing">
        <h2 class="ms-section__heading">8. Sampling, Harvest and Marketing</h2>
        <div class="wt-future-grid">
          <article class="ms-activity-card smc-section-card">
            <h3 class="smc-subheading">H. Sampling, Growth Assessment &amp; Harvest</h3>
            <ul class="smc-list" style="margin-bottom:0;">
              <li>Periodically collect representative fish samples by drag net to measure average weight and check growth across months.</li>
              <li>Recalculate daily feed rations strictly against updated sample biomass so fish are neither underfed nor overfed.</li>
              <li>Points 15–16 indicate harvesting when fish reach <strong>800–1,000 g</strong> market size (the leaflet notes 8–10 quintals/bigha as source expectation—dependent on local management), transferring market fish into clean water <strong>7–8 days before sale</strong> to improve flesh quality.</li>
            </ul>
          </article>

          <article class="ms-activity-card smc-section-card">
            <h3 class="smc-subheading">I. Fish Marketing &amp; Post-Harvest Handling</h3>
            <ul class="smc-list" style="margin-bottom:0;">
              <li>Check nearby market demand and prevailing buyer sizes before scheduling partial or final netting.</li>
              <li>Handle harvested fish gently using clean crates, holding pots, and insulated ice/cold boxes where available (as also supported for cycle vendors under Adarshi Jalpaiguri fisheries).</li>
              <li>Minimise delays and warm exposure during transport to preserve freshness and support fair local returns.</li>
            </ul>
          </article>
        </div>
      </section>

      <!-- 9. Why This Activity Matters & Role of WUAs -->
      <section class="ms-section" id="pg-why-matters">
        <h2 class="ms-section__heading">9. Why This Activity Matters &amp; Role of WUAs</h2>
        <div class="ms-activity-card smc-section-card" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">Why Pangasius Culture Matters</h3>
          <p>
            Managed pond-based Pangasius culture enables rural households and fishery groups to put perennial village ponds to productive use, diversify livelihoods alongside crop cultivation, and supply nutritious fish to nearby markets—provided regular training, water-quality checks, and disciplined feeding are followed. <em>(No guaranteed income or production figures are claimed.)</em>
          </p>
        </div>

        <div class="ms-activity-card smc-section-card">
          <h3 class="smc-subheading">Role of WUAs &amp; Community Participation</h3>
          <div class="wt-future-grid">
            ${WUA_FISHERIES_ROLES.map(
              (r) => `
              <div class="ms-subblock pg-sub--blue">
                <h4>${escapeHtml(r.title)}</h4>
                <p style="margin:0;">${escapeHtml(r.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 10. Expected Outcomes -->
      <section class="ms-section" id="pg-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">10. Expected Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below represent <strong>potential learning and pond-management benefits</strong>—not verified project yield measurements:
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_OUTCOMES.map((o) => `<div class="ms-outcome-item"><p style="margin:0;font-weight:500;">${escapeHtml(o)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 11. Related Knowledge Resources -->
      <section class="ms-section" id="pg-resources">
        <h2 class="ms-section__heading">11. Related Knowledge Resources</h2>
        <p class="ms-section__lead">
          Connected under <strong>Fisheries &amp; Pond Management</strong> (<em>Community-Based Fisheries Development</em>):
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Fisheries &amp; Pond Management Guides</h3>
            <div class="ms-related-chips">
              ${
                doc008
                  ? `<a href="/#document/${encodeURIComponent(doc008.id)}" class="ms-resource-chip" data-pg-doc="${escapeHtml(doc008.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc008.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/pond-water-quality" class="ms-resource-chip" data-pg-route="pond-water-quality">
                <span class="badge badge--lang">Technical Guide</span>
                <span>Fish Pond Water Quality Management (Problems &amp; Remedies)</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-011')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-011').id)}" class="ms-resource-chip" data-pg-doc="${escapeHtml(findByLegacy('wbadmip-doc-011').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-011').title)}</span>
                    </a>`
                  : ''
              }
              ${
                findByLegacy('wbadmip-doc-012')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-012').id)}" class="ms-resource-chip" data-pg-doc="${escapeHtml(findByLegacy('wbadmip-doc-012').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-012').title)}</span>
                    </a>`
                  : ''
              }
              ${
                findByLegacy('wbadmip-doc-013')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-013').id)}" class="ms-resource-chip" data-pg-doc="${escapeHtml(findByLegacy('wbadmip-doc-013').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-013').title)}</span>
                    </a>`
                  : ''
              }
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Jalpaiguri Activity &amp; WUA Participation</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-pg-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries (DPMU Jalpaiguri)</span>
              </a>
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-pg-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-pg-cat="fisheries-pond-mgmt">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Fisheries &amp; Pond Management Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#pg-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-pg-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-pg-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-pg-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-pg-cat') });
    });
  });

  containerEl.querySelectorAll('[data-pg-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openPgLightbox(
        el.getAttribute('data-pg-zoom'),
        el.getAttribute('data-pg-zoom-title'),
        el.getAttribute('data-pg-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-pg-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-pg-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-pg-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-pg-route');
      if (r === 'pond-water-quality') actions.navigateToPondWaterQuality();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
      else if (r === 'wua-roles') actions.navigateToWuaRoles();
    });
  });
}
