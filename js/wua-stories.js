/**
 * Success Stories Knowledge Resource — Water User Association (WUA) Success Stories
 * ----------------------------------------------------------------------------------
 * Grounded directly across all 185 pages of "WUA story.pdf" (79 Demonstrative WUA
 * Success Stories spanning 20 districts of West Bengal — portal record wbadmip-doc-002).
 *
 * Combines the educational infographic, complete thematic analysis, before/after comparison,
 * a live searchable/filterable collection of all 79 verified WUA case studies with original
 * extracted PDF photographs and page references, exact source-attributed outcomes, and the
 * embedded 185-page PDF.js viewer.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const BEFORE_CHALLENGES = [
  'Dependence on rain-fed and single-crop cultivation',
  'Limited year-round or reliable irrigation facilities',
  'Low farm earnings and financial vulnerability',
  'Seasonal labour migration for household income',
  'Predominance of small and marginal landholdings',
  'Limited access to modern agricultural and fisheries knowledge',
  'Weak community unity and individual unorganised farming',
  'Water scarcity, droughts, waterlogging, or floods',
  'Limited direct market linkages and bargaining access',
  'Few non-crop or diversified rural livelihood options',
];

const CHANGE_STEPS = [
  { num: '1', title: 'Community Organisation', desc: 'Farmers and water users come together, form a formal Water User Association, and identify shared irrigation and livelihood priorities.' },
  { num: '2', title: 'Participatory Planning', desc: 'Members hold regular discussions on crop plans, water-turn schedules, pond/bund potential, and community priorities.' },
  { num: '3', title: 'Training & Capacity Building', desc: 'Farmers receive hands-on training, field schools, exposure visits, and departmental technical handholding.' },
  { num: '4', title: 'Irrigation Access & Water Management', desc: 'Minor irrigation structures (TW, LDTW, RLI, PDW, WDS, CD) improve water reliability paired with equitable water distribution.' },
  { num: '5', title: 'Integrated Farming', desc: 'Crops, vegetables, horticulture plantations, fisheries, nurseries, vermicomposting, and allied activities reinforce one another.' },
  { num: '6', title: 'Institutional & Financial Strengthening', desc: 'Membership fees, water charges (jalkar), updated bookkeeping, and transparent corpus-fund management build self-reliance.' },
  { num: '7', title: 'Sustainable Livelihood Development', desc: 'Diversified on-farm and allied enterprise creates local employment and reduces distress seasonal migration.' },
];

const KEY_CONCEPTS = [
  { title: "Women's Participation & Leadership", desc: 'Across the case studies, women participate in executive governance, nursery seedling raising, fish spawn-to-fingerling rearing, vermicomposting, and group savings—broadening household leadership and economic resilience.' },
  { title: 'Collective Decision-Making', desc: 'Regular WUA meetings, participatory discussions, and local conflict resolution build shared trust and keep distribution rules transparent.' },
  { title: 'Water Management', desc: 'Scheduled turns, timely pump operation, preventive O&M, and water-efficient crop planning help tail-end and marginal farmers share limited water fairly.' },
  { title: 'Integrated Farming', desc: 'Combining paddy/pulses/oilseeds with vegetables, orchards/betel-nut/banana plantations, pond fisheries, low-cost nurseries, and organic inputs spreads seasonal risk.' },
  { title: 'WUA Corpus Fund', desc: 'Accumulated through membership fees, water charges, and allied community revenues, a transparent corpus fund supports machinery custom hiring, input procurement, scheme upgrades, and member support.' },
  { title: 'Bookkeeping & Transparency', desc: 'Cashbooks, water-use logs, meeting minutes, receipts, and audits enable accountable stewardship and sustain member confidence.' },
  { title: 'Convergence with Government Departments', desc: 'Coordinating collectively allows WUAs to link with Agriculture, ATMA, Fisheries, Horticulture, Animal Resources, and block offices for sprayers, power tillers, seed drills, nets, saplings, and training.' },
];

const BEFORE_AFTER_ROWS = [
  ['Rain-fed or single-crop agriculture', 'Multiple cropping and crop diversification'],
  ['Limited irrigation access', 'Improved irrigation availability'],
  ['Low agricultural income', 'More diversified income opportunities'],
  ['Individual farming practices', 'Collective planning and action'],
  ['Limited technical knowledge', 'Adoption of improved agricultural practices'],
  ['Weak institutional coordination', 'Stronger WUA governance'],
  ['Limited livelihood options', 'Agriculture and allied activities (fisheries, horticulture, nursery)'],
  ["Limited women's participation", 'Greater participation in economic and institutional activities'],
];

const VERIFIED_OUTCOME_HIGHLIGHTS = [
  {
    wua: 'Natunpara Mahadeb Water User Association',
    loc: 'Alipurduar (Alipurduar I Block, Salkumar GP)',
    pages: 'Pages 1–2',
    detail: 'TW (Solar), 56 members (22 women, 34 men), CCA 36 Ha, Grade A. Reported transition from single-cropped to double-cropped area, cropping intensity rising from 100% to 190%, over 65% adopting betel-nut plantation, and Rs 2,60,000.00 surplus from water charges, fees, fishery, and agriculture.',
  },
  {
    wua: 'Pradhan Para Mahatma Gandhi Jal Baybaharkari (WUA)',
    loc: 'Alipurduar (Alipurduar I Block, Salkumar I GP)',
    pages: 'Pages 3–4',
    detail: 'TW (S), 56 members (13 women), CCA 36 Ha, Grade A. Reported transition to double cropping, over 60% adopting seed sorting/treatment, aromatic paddy (Kalonunia) & oilseeds, and Rs. 5 Lakh corpus fund with Rs. 3.5 Lakh reinvested in Agriculture Support Services.',
  },
  {
    wua: 'Umacharanpur Krishi Unnayan Water Users Association (WUA)',
    loc: 'Alipurduar (Falakata Block, Choto Salkumar GP)',
    pages: 'Pages 5–6',
    detail: 'Reported Rs. 5,47,876.67 accumulated corpus fund (Rs. 4.5 Lakh reinvested), conversion of diesel pump set PDW(D) to electric PDW(E) from WUA corpus, women-led spawn-to-fingerling fisheries, low-cost vegetable nursery, and departmental convergence (ADA, ATMA, Fishery).',
  },
  {
    wua: 'Delwarpur Water Users Association',
    loc: 'Uttar Dinajpur (Kaliyaganj Block, Baruna GP)',
    pages: 'Pages 183–185',
    detail: 'LDTW(E), 96 members (22 women), CCA 36 Ha, Grade A. Reported cropping intensity increasing from 100% to 180%, over 25% farmers adopting seasonal fisheries, Rs. 1,76,826.00 surplus, collective input procurement, and farm implements (mini power tiller/weeder, paddy reaper, foot sprayer).',
  },
];

const OUTCOME_THEMES = [
  'Transition from single cropping to double/multiple cropping',
  'Increased seasonal cropping intensity',
  'Adoption of seed treatment, organic manures, vermicompost, and line sowing',
  'Growth in pond fisheries, vegetable nurseries, and horticulture plantations',
  "Expanded women's participation in governance and allied enterprises",
  'Accumulation and reinvestment of WUA corpus funds',
  'Improved bookkeeping, registers, and transparent financial audits',
  'Local farm-based employment reducing distress seasonal migration',
  'Broader household livelihood diversification',
  'Stronger institutional convergence with line departments',
];

const WHY_STORIES_MATTER = [
  'Demonstrate how community-led institutions can anchor rural development beyond civil construction.',
  'Show practically how reliable minor irrigation enables cropping intensification and diversification.',
  'Offer peer-level field examples other developing WUAs across districts can adapt.',
  "Highlight the tangible governance and enterprise value of women's active leadership.",
  'Illustrate how transparent bookkeeping, water charges, and corpus funds create financial continuity.',
  'Confirm how targeted training, field schools, and convergence strengthen local institutions.',
  'Document sustainable, community-managed livelihood models grounded in local resources.',
];

const LEARNING_OUTCOMES = [
  '1. Understand the purpose, structure, and public role of a Water User Association.',
  '2. See how collective community organisation supports fair irrigation management.',
  '3. Recognise how WUAs facilitate improved agronomy, machinery access, and demonstrations.',
  "4. Appreciate why women's participation strengthens both governance and family incomes.",
  '5. Understand how integrated farming (crops, horticulture, fisheries, compost, nursery) diversifies livelihoods.',
  '6. Connect water-charge collection, transparent registers, and corpus reinvestment to institutional longevity.',
  '7. Draw transferable lessons across diverse districts without assuming identical outcomes everywhere.',
];

function openWsLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="ws-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#ws-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderWuaStoriesArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc002 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-002');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc002?.id || 'wbadmip-wua-stories-185p',
    title: 'Demonstrative WUA Success Stories Compilation (185 Pages)',
    fileType: 'PDF',
    fileName: 'WUA story.pdf',
    pageCount: 185,
    contentUrl: assetUrl('/assets/wua-stories/WUA story.pdf'),
    downloadUrl: assetUrl('/assets/wua-stories/WUA story.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article ws-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-ws-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-ws-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <span>WUA Success Stories</span>
        </nav>
        <div class="ms-meta-text">WBADMI Project &bull; 185 Pages &bull; 79 District Case Studies</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="ws-overview">
        <header class="ms-hero ws-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-ws-cat="wua-community-dev" style="text-decoration:none;">Primary Category: WUA &amp; Community Development</a>
            <span class="badge badge--ftype">Content Type: Success Stories / Case Studies</span>
            <span class="badge badge--lang">Activities: WUA Strengthening, Minor Irrigation &amp; Livelihoods</span>
          </div>
          <h1 class="ms-hero__title">Water User Association (WUA) Success Stories &ndash; From Collective Action to Sustainable Rural Livelihoods</h1>
          <p class="ms-hero__subtitle ws-hero__subtitle">Documenting 79 Demonstrative WUA Case Studies Across West Bengal Districts</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">WUA Strengthening</span>
            <span class="tag-chip">Community Mobilisation</span>
            <span class="tag-chip">Minor Irrigation Management</span>
            <span class="tag-chip">Integrated Farming</span>
            <span class="tag-chip">Women Leadership</span>
            <span class="tag-chip">WUA Corpus Fund</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Source compilation scope">
          <div class="notice-banner__content">
            <div>
              <strong>Source Scope &amp; Attribution:</strong> Grounded directly across all <strong>185 pages</strong> of <code>WUA story.pdf</code> (<code>wbadmip-doc-002</code>, WBADMI Project), indexing <strong>79 real WUA case studies across 20 West Bengal districts</strong> with original field photographs extracted from the document. Individual WUA figures belong strictly to the cited association and PDF page range—never combined into project-wide averages.
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Visual Introduction -->
      <section class="ms-section" id="ws-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Visual Introduction</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">WUA Success Story &ndash; From Collective Action to Sustainable Rural Livelihoods</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">The WUA Journey: Six Key Stages &amp; Before-to-After Transformation</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-ws-zoom="${assetUrl('/assets/wua-stories/wua-success-infographic.jpg')}"
              data-ws-zoom-title="WUA Success Story – From Collective Action to Sustainable Rural Livelihoods"
              data-ws-zoom-cap="Visual overview showing women's participation, collective decision-making, O&M, market linkages, corpus-fund reinvestment, the 6-stage WUA journey, and Before/After transformation."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-stories/wua-success-infographic.jpg')}"
              alt="Infographic explaining WUA Success Story journey across six stages, women's participation, corpus fund reinvestment, and Before vs After transformation"
              class="ms-clickable-img"
              data-ws-zoom="${assetUrl('/assets/wua-stories/wua-success-infographic.jpg')}"
              data-ws-zoom-title="WUA Success Story – From Collective Action to Sustainable Rural Livelihoods"
              data-ws-zoom-cap="Visual overview showing women's participation, collective decision-making, O&M, market linkages, corpus-fund reinvestment, the 6-stage WUA journey, and Before/After transformation."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Visual Introduction:</strong> Illustrates how community organisation, planning and training, minor irrigation access, integrated farming, transparent funds/governance, and corpus-fund reinvestment support sustainable rural livelihoods.
          </figcaption>
        </figure>
      </section>

      <!-- Section Jump Bar -->
      <div class="ms-toc-strip" aria-label="Jump to section">
        <a href="#ws-understanding" class="ms-toc-pill" data-ws-scroll="ws-understanding"><span>3</span><span>Understanding WUAs</span></a>
        <a href="#ws-challenges" class="ms-toc-pill" data-ws-scroll="ws-challenges"><span>4</span><span>Challenges</span></a>
        <a href="#ws-change" class="ms-toc-pill" data-ws-scroll="ws-change"><span>5</span><span>How WUAs Change</span></a>
        <a href="#ws-concepts" class="ms-toc-pill" data-ws-scroll="ws-concepts"><span>6</span><span>Key Concepts</span></a>
        <a href="#ws-before-after" class="ms-toc-pill" data-ws-scroll="ws-before-after"><span>7</span><span>Before vs After</span></a>
        <a href="#ws-cases" class="ms-toc-pill" data-ws-scroll="ws-cases"><span>8</span><span>79 WUA Cases</span></a>
        <a href="#ws-outcomes" class="ms-toc-pill" data-ws-scroll="ws-outcomes"><span>9</span><span>Outcomes</span></a>
        <a href="#ws-pdf" class="ms-toc-pill" data-ws-scroll="ws-pdf"><span>12</span><span>185-Page PDF</span></a>
      </div>

      <!-- 3. Understanding WUAs -->
      <section class="ms-section" id="ws-understanding">
        <h2 class="ms-section__heading">3. Understanding Water User Associations (WUAs)</h2>
        <div class="ms-activity-card smc-section-card ws-card--green">
          <p>
            A <strong>Water User Association (WUA)</strong> is a member-based farmer institution formed around a minor irrigation command area so water users can manage water infrastructure, agricultural planning, and shared community assets collectively rather than working in isolation.
          </p>
          <p style="margin-bottom:0;">
            Shared governance prevents tail-end shortages, supports preventive operation and maintenance (O&amp;M), builds transparent bookkeeping and corpus funds, and gives small and marginal farmers stronger collective voice when accessing technical training and government department support.
          </p>
        </div>
      </section>

      <!-- 4. Challenges Before Intervention -->
      <section class="ms-section" id="ws-challenges">
        <h2 class="ms-section__heading">4. Challenges Before Intervention</h2>
        <p class="ms-section__lead">Common baseline constraints documented repeatedly across the district stories in the 185-page compilation:</p>
        <div class="ms-outcomes-grid">
          ${BEFORE_CHALLENGES.map((c, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(c)}</p></div>`).join('')}
        </div>
      </section>

      <!-- 5. How WUAs Create Change -->
      <section class="ms-section" id="ws-change">
        <h2 class="ms-section__heading">5. How WUAs Create Change</h2>
        <div class="wt-future-grid">
          ${CHANGE_STEPS.map(
            (st) => `
            <div class="ms-subblock ws-sub--green">
              <h4>${escapeHtml(st.num)}. ${escapeHtml(st.title)}</h4>
              <p style="margin:0;">${escapeHtml(st.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 6. Key Concepts -->
      <section class="ms-section" id="ws-concepts">
        <h2 class="ms-section__heading">6. Key Concepts Explained in Detail</h2>
        <div class="ms-activities-list" style="gap:0.75rem;">
          ${KEY_CONCEPTS.map(
            (kc) => `
            <article class="ms-activity-card smc-section-card ws-card--blue">
              <h3 class="smc-subheading">${escapeHtml(kc.title)}</h3>
              <p style="margin:0;">${escapeHtml(kc.desc)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 7. Before vs After -->
      <section class="ms-section" id="ws-before-after">
        <h2 class="ms-section__heading">7. Before Intervention vs. After Intervention</h2>
        <p class="ms-section__lead">
          Observed themes contrasting baseline conditions with changes reported in field case studies. <strong>Note:</strong> Specific results vary substantially across districts, scheme types, and individual WUAs.
        </p>
        <div class="table-wrap">
          <table class="data-table smc-table">
            <thead>
              <tr>
                <th>Before Intervention</th>
                <th>Changes Reported in Success Stories</th>
              </tr>
            </thead>
            <tbody>
              ${BEFORE_AFTER_ROWS.map(
                ([b, a]) => `
                <tr>
                  <td>${escapeHtml(b)}</td>
                  <td><strong>${escapeHtml(a)}</strong></td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 8. Real WUA Case Studies (79 Cases from all 185 Pages) -->
      <section class="ms-section" id="ws-cases">
        <h2 class="ms-section__heading">8. WUA Case Studies Across West Bengal (All 79 Documented Stories)</h2>
        <p class="ms-section__lead">
          Browse every individual WUA profile extracted across pages 1–185 of <code>WUA story.pdf</code>, complete with original extracted field photographs, scheme metadata, and expandable case details:
        </p>

        <div class="ws-filter-bar" role="region" aria-label="Filter WUA case studies">
          <div class="ws-filter-bar__field">
            <label for="ws-case-search" class="form-label">Search WUA, Village, Block or Activity</label>
            <input type="search" id="ws-case-search" class="form-control" placeholder="e.g. Natunpara, Malpara, Betel nut, Fishery...">
          </div>
          <div class="ws-filter-bar__field">
            <label for="ws-case-district" class="form-label">District</label>
            <select id="ws-case-district" class="form-control">
              <option value="all">All Districts (20)</option>
            </select>
          </div>
          <div class="ws-filter-bar__field">
            <label for="ws-case-type" class="form-label">Scheme Type</label>
            <select id="ws-case-type" class="form-control">
              <option value="all">All Scheme Types</option>
            </select>
          </div>
        </div>

        <div id="ws-cases-status" class="section-subtitle" style="margin:0.55rem 0 0.85rem;">Loading all 79 WUA case studies&hellip;</div>
        <div id="ws-cases-grid" class="ws-cases-grid"></div>
        <div id="ws-cases-more-wrap" style="margin-top:1rem;text-align:center;"></div>
      </section>

      <!-- 9. Reported Outcomes -->
      <section class="ms-section" id="ws-outcomes">
        <h2 class="ms-section__heading">9. Reported Outcomes and Achievements</h2>
        <p class="ms-section__lead">
          Cross-cutting outcomes reported across the 79 case studies, followed by specific verified case examples (never generalised as project-wide averages):
        </p>
        <div class="wt-future-grid" style="margin-bottom:1rem;">
          ${OUTCOME_THEMES.map((t, i) => `<div class="ms-subblock ws-sub--green"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(t)}</p></div>`).join('')}
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Source-Verified Case Examples (Exact WUA &amp; PDF Page References)</h3>
        <div class="ms-activities-list" style="gap:0.7rem;">
          ${VERIFIED_OUTCOME_HIGHLIGHTS.map(
            (ex) => `
            <div class="ms-subblock ws-sub--blue">
              <h4>${escapeHtml(ex.wua)} &mdash; <span style="font-weight:500;">${escapeHtml(ex.loc)} (${escapeHtml(ex.pages)})</span></h4>
              <p style="margin:0;">${escapeHtml(ex.detail)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 10. Why These Stories Matter -->
      <section class="ms-section" id="ws-why-matters">
        <h2 class="ms-section__heading">10. Why These Success Stories Matter</h2>
        <div class="ms-outcomes-grid">
          ${WHY_STORIES_MATTER.map((w, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(w)}</p></div>`).join('')}
        </div>
      </section>

      <!-- 11. Expected Learning Outcomes & Related Resources -->
      <section class="ms-section" id="ws-learning">
        <div class="cf-matters-panel" style="margin-bottom:1.25rem;">
          <h2 class="ms-section__heading" style="margin-top:0;">11. Expected Learning Outcomes</h2>
          <ul class="smc-list" style="margin-bottom:0;">
            ${LEARNING_OUTCOMES.map((lo) => `<li>${escapeHtml(lo)}</li>`).join('')}
          </ul>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Related WUA Strengthening &amp; Livelihood Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>WUA Governance &amp; Irrigation O&amp;M</h3>
            <div class="ms-related-chips">
              ${
                doc002
                  ? `<a href="/#document/${encodeURIComponent(doc002.id)}" class="ms-resource-chip" data-ws-doc="${escapeHtml(doc002.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc002.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-ws-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
              <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" data-ws-route="wua-corpus-fund">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Sources of WUA Corpus Fund Development</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-ws-route="wua-transparency">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
              <a href="/knowledge/scheme-maintenance" class="ms-resource-chip" data-ws-route="scheme-maintenance">
                <span class="badge badge--lang">O&amp;M Guide</span>
                <span>Minor Irrigation Scheme Operation &amp; Maintenance</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Integrated Farming &amp; District Guides</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/matri-shakti" class="ms-resource-chip" data-ws-route="matri-shakti">
                <span class="badge badge--lang">Model Village</span>
                <span>Matri Shakti for Model Villages (10 Activities)</span>
              </a>
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-ws-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-001')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-001').id)}" class="ms-resource-chip" data-ws-doc="${escapeHtml(findByLegacy('wbadmip-doc-001').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-001').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-ws-cat="wua-community-dev">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All WUA &amp; Community Development Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 12. Original 185-Page PDF -->
      <section class="ms-section" id="ws-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">12. Complete Source Document (185 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original WUA Success Stories (185-Page PDF)</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">WUA story.pdf (185 Pages &bull; Original Case Studies, Tables &amp; Photographs)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Use page navigation or continuous scrolling to inspect any page referenced on the case-study cards above.</p>
            </div>
            <a href="${assetUrl('/assets/wua-stories/WUA story.pdf')}" download="WUA story.pdf" class="btn btn--secondary btn--sm">Download Original 185-Page PDF</a>
          </div>
          <div id="ws-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 185-page Original WUA Success Stories PDF&hellip;</p>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Bind static interactive controls immediately
  containerEl.querySelectorAll('[data-ws-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-ws-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-ws-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-ws-cat') });
    });
  });

  containerEl.querySelectorAll('[data-ws-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWsLightbox(
        el.getAttribute('data-ws-zoom'),
        el.getAttribute('data-ws-zoom-title'),
        el.getAttribute('data-ws-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-ws-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-ws-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-ws-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-ws-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-ws-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-ws-route');
      if (r === 'wua-roles') actions.navigateToWuaRoles();
      else if (r === 'wua-corpus-fund') actions.navigateToWuaCorpusFund();
      else if (r === 'wua-transparency') actions.navigateToWuaTransparency();
      else if (r === 'scheme-maintenance') actions.navigateToSchemeMaintenance();
      else if (r === 'matri-shakti') actions.navigateToMatriShakti();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
    });
  });

  // Load 79 parsed WUA case studies + mount 185-page PDF viewer
  const casesGridEl = containerEl.querySelector('#ws-cases-grid');
  const casesStatusEl = containerEl.querySelector('#ws-cases-status');
  const moreWrapEl = containerEl.querySelector('#ws-cases-more-wrap');
  const searchInput = containerEl.querySelector('#ws-case-search');
  const distSelect = containerEl.querySelector('#ws-case-district');
  const typeSelect = containerEl.querySelector('#ws-case-type');

  try {
    const resp = await fetch(assetUrl('/assets/wua-stories/wua-cases.json'));
    if (resp.ok) {
      const data = await resp.json();
      const allCases = data.cases || [];

      const districts = Array.from(new Set(allCases.map((c) => c.district).filter(Boolean))).sort();
      districts.forEach((d) => {
        const cnt = allCases.filter((c) => c.district === d).length;
        const opt = document.createElement('option');
        opt.value = d;
        opt.textContent = `${d} (${cnt})`;
        distSelect.appendChild(opt);
      });

      const types = Array.from(new Set(allCases.map((c) => (c.type || '').trim()).filter(Boolean))).sort();
      types.forEach((t) => {
        const opt = document.createElement('option');
        opt.value = t;
        opt.textContent = t;
        typeSelect.appendChild(opt);
      });

      let visibleLimit = 12;

      const renderFilteredCases = () => {
        const q = (searchInput.value || '').trim().toLowerCase();
        const distVal = distSelect.value;
        const typeVal = typeSelect.value;

        const filtered = allCases.filter((c) => {
          if (distVal !== 'all' && c.district !== distVal) return false;
          if (typeVal !== 'all' && (c.type || '').trim() !== typeVal) return false;
          if (!q) return true;
          const hay = [
            c.name,
            c.district,
            c.block,
            c.gp,
            c.village,
            c.type,
            ...(c.current || []),
            ...(c.impact || []),
            ...(c.specialty || []),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });

        casesStatusEl.textContent = `Showing ${Math.min(visibleLimit, filtered.length)} of ${filtered.length} matching WUA case studies (out of ${allCases.length} total documented across 185 pages).`;

        if (!filtered.length) {
          casesGridEl.innerHTML = `<div class="empty-state">No WUA case studies match your current search/filter. Try clearing filters.</div>`;
          moreWrapEl.innerHTML = '';
          return;
        }

        const slice = filtered.slice(0, visibleLimit);
        casesGridEl.innerHTML = slice
          .map((c) => {
            const firstPhoto = (c.photos && c.photos[0]) || '';
            const extraPhotos = (c.photos || []).slice(1);
            const pageLabel =
              c.startPage === c.endPage ? `Page ${c.startPage} of 185` : `Pages ${c.startPage}–${c.endPage} of 185`;

            const renderBullets = (title, items) => {
              if (!items || !items.length) return '';
              return `
                <div class="ws-detail-sec">
                  <strong>${escapeHtml(title)}:</strong>
                  <ul class="smc-list" style="margin:0.2rem 0 0.45rem;">
                    ${items.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}
                  </ul>
                </div>
              `;
            };

            return `
              <article class="ws-case-card">
                ${
                  firstPhoto
                    ? `<div class="ws-case-card__media">
                        <img
                          src="${escapeHtml(firstPhoto)}"
                          alt="Field photograph from ${escapeHtml(c.name)} (${escapeHtml(pageLabel)})"
                          loading="lazy"
                          class="ms-clickable-img"
                          data-ws-case-img="${escapeHtml(firstPhoto)}"
                          data-ws-case-title="${escapeHtml(c.name)}"
                          data-ws-case-cap="Original photograph from WUA story.pdf (${escapeHtml(pageLabel)}) — District: ${escapeHtml(c.district || 'West Bengal')}"
                        >
                        <span class="ws-case-card__page-pill">${escapeHtml(pageLabel)}</span>
                      </div>`
                    : ''
                }
                <div class="ws-case-card__body">
                  <div class="ws-case-card__badges">
                    <span class="badge badge--topic">${escapeHtml(c.district || 'West Bengal')}</span>
                    ${c.type ? `<span class="badge badge--ftype">${escapeHtml(c.type)}</span>` : ''}
                    ${c.grade ? `<span class="badge badge--lang">Grade ${escapeHtml(c.grade)}</span>` : ''}
                  </div>
                  <h3 class="ws-case-card__title">${escapeHtml(c.name)}</h3>
                  <dl class="ws-case-meta">
                    ${c.block ? `<div><dt>Block:</dt><dd>${escapeHtml(c.block)}</dd></div>` : ''}
                    ${c.gp ? `<div><dt>GP:</dt><dd>${escapeHtml(c.gp)}</dd></div>` : ''}
                    ${c.village ? `<div><dt>Village:</dt><dd>${escapeHtml(c.village)}</dd></div>` : ''}
                    ${c.members ? `<div><dt>Members:</dt><dd>${escapeHtml(c.members)}</dd></div>` : ''}
                    ${c.cca ? `<div><dt>CCA:</dt><dd>${escapeHtml(c.cca)}</dd></div>` : ''}
                    <div><dt>PDF Source:</dt><dd>${escapeHtml(pageLabel)}</dd></div>
                  </dl>

                  ${
                    c.current && c.current.length
                      ? `<p class="ws-case-card__highlight"><strong>Key Highlight:</strong> ${escapeHtml(c.current[0])}</p>`
                      : ''
                  }

                  <details class="dst-chapter-item ws-case-details">
                    <summary class="dst-chapter-item__summary" style="padding:0.55rem 0.75rem;font-size:0.86rem;">
                      <span>View Complete Case Study Details (${escapeHtml(pageLabel)})</span>
                    </summary>
                    <div class="dst-chapter-item__body" style="padding:0.7rem 0.85rem;font-size:0.86rem;">
                      ${renderBullets('Before Intervention', c.before)}
                      ${renderBullets('Challenges Faced', c.challenges)}
                      ${renderBullets('Current Status & Activities Undertaken', c.current)}
                      ${renderBullets('Reported Impact', c.impact)}
                      ${renderBullets('Demonstrative Specialty', c.specialty)}
                      ${renderBullets('Mindset Changes', c.mindset)}
                      ${renderBullets('Departmental Convergence', c.convergence)}
                      ${
                        extraPhotos.length
                          ? `<div style="margin-top:0.5rem;">
                              <strong>Additional Original Photographs:</strong>
                              <div class="ws-extra-thumbs">
                                ${extraPhotos
                                  .map(
                                    (ep, ei) => `
                                    <img
                                      src="${escapeHtml(ep)}"
                                      alt="Additional field photo ${ei + 2} for ${escapeHtml(c.name)}"
                                      loading="lazy"
                                      class="ms-clickable-img"
                                      data-ws-case-img="${escapeHtml(ep)}"
                                      data-ws-case-title="${escapeHtml(c.name)}"
                                      data-ws-case-cap="Original PDF photograph (${escapeHtml(pageLabel)})"
                                    >
                                  `
                                  )
                                  .join('')}
                              </div>
                            </div>`
                          : ''
                      }
                    </div>
                  </details>
                </div>
              </article>
            `;
          })
          .join('');

        casesGridEl.querySelectorAll('[data-ws-case-img]').forEach((imgEl) => {
          imgEl.addEventListener('click', () => {
            openWsLightbox(
              imgEl.getAttribute('data-ws-case-img'),
              imgEl.getAttribute('data-ws-case-title'),
              imgEl.getAttribute('data-ws-case-cap'),
              actions
            );
          });
        });

        if (filtered.length > visibleLimit) {
          moreWrapEl.innerHTML = `<button type="button" class="btn btn--secondary" id="ws-load-more-btn">Show More Case Studies (${filtered.length - visibleLimit} remaining)</button>`;
          moreWrapEl.querySelector('#ws-load-more-btn').addEventListener('click', () => {
            visibleLimit += 12;
            renderFilteredCases();
          });
        } else {
          moreWrapEl.innerHTML = '';
        }
      };

      const resetAndRender = () => {
        visibleLimit = 12;
        renderFilteredCases();
      };
      searchInput.addEventListener('input', resetAndRender);
      distSelect.addEventListener('change', resetAndRender);
      typeSelect.addEventListener('change', resetAndRender);
      renderFilteredCases();
    } else {
      casesStatusEl.textContent = 'Could not load WUA case-study index JSON; inspect the full 185-page PDF below.';
    }
  } catch (err) {
    casesStatusEl.textContent = `Unable to load WUA case-study index (${err.message}); inspect the 185-page PDF below.`;
  }

  const pdfHost = containerEl.querySelector('#ws-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }
}
