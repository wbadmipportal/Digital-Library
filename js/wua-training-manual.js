/**
 * Training Manual Knowledge Resource — WUA Training Manual (Version I – May 2025)
 * ----------------------------------------------------------------------------------
 * Grounded directly in the complete 132-page official manual:
 *   "WUA Training Manual Ver-I May2025.docx.pdf"
 *   (West Bengal Accelerated Development of Minor Irrigation Project – WBADMIP,
 *    Water Resources Investigation & Development Department, Government of West Bengal;
 *    portal record wbadmip-doc-001).
 *
 * Linked to WUA & Community Development (Primary Category) and Institutional Development,
 * Agriculture & Horticulture, Fisheries & Pond Management, and Project & Scheme Information
 * without duplicating categories or inventing policy/eligibility conditions.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const MANUAL_CHALLENGES = [
  'Unequal water distribution across the irrigation command area',
  'Deprivation of water at tail-end agricultural plots',
  'Poor scheme performance caused by deferred maintenance',
  'Sub-optimal crop yield from planting without water-budgeted planning',
  'Weak bookkeeping, receipts, and financial planning records',
  'Limited collective member participation in governance decisions',
];

const MODULE2_EIGHT_STEPS = [
  '1. Awareness campaign & community orientation',
  '2. Selection of minor irrigation (MI) schemes',
  '3. Formation of the Water User Association (WUA)',
  '4. Organisational development & Societies Registration Act, 1961 registration',
  '5. Capacity building of committee & farmer members',
  '6. Strengthening regular WUA functioning & bookkeeping',
  '7. Crop diversification, productivity enhancement & departmental convergence',
  '8. Long-term sustainability through federation & collective enterprise',
];

const MODULE2_PHASE_ROLES = [
  { phase: 'Pre-Planning', duties: 'Providing local field and landowner data to departments; participating in baseline surveys and social/resource mapping.' },
  { phase: 'Planning', duties: 'Supporting participatory site selection, PRA exercises, crop/water demand estimates, and preparation of the sub-project plan.' },
  { phase: 'Implementation', duties: 'Coordinating construction supervision with Support Organisations (SO) and DPMU, forming subcommittees, and opening the WUA bank account.' },
  { phase: 'Post-Implementation', duties: 'Managing water-turn distribution, preventive O&M, water-charge (jalkar) collection, bookkeeping, annual audits, AGMs, registration renewal, and conflict resolution.' },
];

const MI_SCHEMES_MODULE4 = [
  { name: 'Surface Flow Minor Irrigation (SFMIS / Jhora WMS)', purpose: 'Diverts perennial hill/stream flows (such as Jhora spring systems via weirs and GI/HDPE gravity pipes into storage tanks) for field distribution.' },
  { name: 'Check Dam', purpose: 'A solid weir-like barrier built across a stream channel to pond water upstream and support gravity or lifted irrigation and groundwater recharge.' },
  { name: 'Water Detention Structure (WDS)', purpose: 'Excavated or impounded surface water storage basin capturing runoff or stream inflows for supplemental crop and fisheries use.' },
  { name: 'Water Detention Structure with Canal', purpose: 'Combines detention storage with lined/unlined conveyance channels to distribute stored water efficiently across downstream command plots.' },
  { name: 'Tube Well (Solar / Electric — LDTW / MDTW / STW)', purpose: 'Taps groundwater aquifers through solar or electric pumping units requiring strict operator logs, priming, electrical checks, and panel cleaning.' },
  { name: 'Pump Dug Well (PDW)', purpose: 'Open dugwell fitted with a diesel or electric pump set supplying small-cluster irrigation where shallow groundwater is accessible.' },
];

const BOOKKEEPING_REGISTERS = [
  { name: 'Membership Register', desc: 'Records enrolled household members, landholdings in command area, membership fees, and member savings.' },
  { name: 'Collection Charges Register', desc: 'Tracks water-charge demand, seasonal collections, and outstanding balances by farmer.' },
  { name: 'General Cash Book (Cash-cum-Bank)', desc: 'Logs every cash receipt, payment, and bank transaction chronologically.' },
  { name: 'Duplicate Money Receipts', desc: 'Printed numbered receipts issued for all membership fees, water charges, and contributions.' },
  { name: 'Bank Pass Book & Reconciliation', desc: 'Maintained at a nationalised or cooperative bank branch; reconciled regularly with the cash book.' },
  { name: 'Payment Voucher File', desc: 'Bills, pay orders co-signed by Treasurer and Secretary/President, and verified expenditure support.' },
  { name: 'Resolution Register', desc: 'Signed attendance and minutes capturing all General Body, Governing Body, and subcommittee decisions.' },
  { name: 'Asset, Stock & Operator Logbooks', desc: 'Tracks pump operating hours, custom-hiring implements, physical assets, and annual financial statements.' },
];

const JOURNEY_LINKS = [
  { mod: 'Module 1', anchor: 'tm-mod-1', title: 'Project Awareness & PIM', desc: 'Builds foundational understanding of WBADMIP, participatory management, women’s voice, and PRA planning.' },
  { mod: 'Module 2', anchor: 'tm-mod-2', title: 'WUA Institution & Structure', desc: 'Establishes Governing Body, office bearers, 4 subcommittees, inclusive membership, and phase-wise governance.' },
  { mod: 'Module 3', anchor: 'tm-mod-3', title: 'Water Use & Productivity', desc: 'Aligns seasonal crop planning, water budgeting, efficiency, plantations, soil nutrients, and fisheries.' },
  { mod: 'Module 4', anchor: 'tm-mod-4', title: 'Scheme Supervision & O&M', desc: 'Builds technical oversight for surface and groundwater MI schemes, construction quality, and preventive care.' },
  { mod: 'Module 5', anchor: 'tm-mod-5', title: 'Finances, Budget & Audit', desc: 'Instils transparent water-charge setting, annual budgeting, 8 core registers, corpus funds, and yearly audits.' },
  { mod: 'Module 6', anchor: 'tm-mod-6', title: 'Agri-Marketing & Value Chain', desc: 'Connects collective input buying and produce aggregation/grading directly to stronger market incomes.' },
];

const TRAINING_METHODS = [
  'Interactive lectures & visual/PowerPoint presentations',
  'Real field case studies & ADMI story illustrations',
  'Participatory group discussions & brainstorming',
  'Participatory Rural Appraisal (PRA) & resource mapping',
  'Small-group exercises & water-budget calculations',
  'Question-and-answer clarification sessions',
  'Practical field demonstrations (scheme O&M & bookkeeping)',
  'Exposure visits to strong demonstrative WUAs',
];

const TRAINER_ROLES = [
  { role: 'WUA Members & Office Bearers', duty: 'Participate actively across sessions, share local constraints, practise registers/water budgets, and implement plans with their General Body.' },
  { role: 'Support Organisation (SO) Personnel', duty: 'Facilitate orientation, awareness campaigns, PRA exercises, Societies Act registration, bookkeeping handholding, and follow-up.' },
  { role: 'DPMU Representatives', duty: 'Provide project policy clarity, district coordination, financial/O&M oversight, and inter-departmental convergence support.' },
  { role: 'Subject Experts & Resource Persons', duty: 'Lead technical sessions on agronomy, micro-irrigation, scheme construction/O&M, aquaculture, auditing, and market linkages.' },
];

const EXPECTED_OUTCOMES = [
  'Stronger, legally active, and self-reliant Water User Associations',
  'Clear member understanding of rights, office-bearer duties, and subcommittees',
  'Greater inclusion of women, small/marginal farmers, and tribal communities',
  'Equitable rotational water distribution reaching tail-end farms',
  'Reliable preventive O&M and prompt defect reporting across MI schemes',
  'Water-budgeted crop calendars paired with plantation, nutrient care, and fisheries',
  'Transparent water-charge collection, updated registers, budgets, and annual audits',
  'Collective decision-making and peaceful local conflict resolution',
  'Diversified agriculture, horticulture, and allied livelihood income opportunities',
  'Stronger collective input procurement, grading, and market linkages',
  'Long-term institutional sustainability and convergence capacity',
];

const LEARNING_CHECKLIST = [
  'Members understand the purpose of WBADMIP.',
  'Members understand Participatory Irrigation Management (PIM).',
  'WUA General Body and Governing Body roles are understood.',
  'Required subcommittees (Works, Water Management, Financial, Monitoring) are formed and functional.',
  'Women and vulnerable groups participate meaningfully.',
  'WUA meetings and resolutions are documented.',
  'Water distribution planning is followed.',
  'Crop planning and water budgeting are discussed.',
  'Irrigation infrastructure is monitored and maintained.',
  'Water charges and financial records are maintained.',
  'Annual budget and audit processes are understood.',
  'Collective procurement and marketing opportunities are explored.',
  'WUA members identify future training requirements.',
];

const CHECKLIST_STORAGE_KEY = 'wbadmip_manual_learning_checklist_v1';

function openTmLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="tm-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#tm-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderWuaTrainingManualArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc001 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-001');

  const pdfRecord = {
    id: doc001?.id || 'wbadmip-training-manual-132p',
    title: 'WUA Training Manual – Version I (May 2025, Complete 132 Pages)',
    fileType: 'PDF',
    fileName: 'WUA Training Manual Ver-I May2025.docx.pdf',
    pageCount: 132,
    contentUrl: assetUrl('/assets/wua-training-manual/WUA Training Manual Ver-I May2025.docx.pdf'),
    downloadUrl: assetUrl('/assets/wua-training-manual/WUA Training Manual Ver-I May2025.docx.pdf'),
    allowDownload: true,
  };

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(window.localStorage.getItem(CHECKLIST_STORAGE_KEY) || '{}') || {};
  } catch (_) {
    savedChecks = {};
  }

  containerEl.innerHTML = `
    <article class="ms-article tm-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-tm-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-tm-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <span>WUA Training Manual (Ver-I, May 2025)</span>
        </nav>
        <div class="ms-meta-text">Version I &bull; May 2025 &bull; 132 Pages &bull; 6 Modules</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="tm-overview">
        <header class="ms-hero tm-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-tm-cat="wua-community-dev" style="text-decoration:none;">Primary Category: WUA &amp; Community Development</a>
            <a href="#library" class="badge badge--topic" data-tm-cat="institutional-development" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Institutional Development</a>
            <span class="badge badge--ftype">Content Type: Training Manual / Institutional Development Resource</span>
            <span class="badge badge--lang">Version I &ndash; May 2025 (WRI&amp;DD, Govt. of West Bengal)</span>
          </div>
          <h1 class="ms-hero__title">WUA Training Manual &ndash; A Complete Guide to Institutional Strengthening, Irrigation Management and Farmer Livelihood Development</h1>
          <p class="ms-hero__subtitle tm-hero__subtitle">A Practical Guide to Participatory Irrigation Management, Water Governance and Sustainable Farmer Livelihoods</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">WUA Formation</span>
            <span class="tag-chip">Institutional Strengthening</span>
            <span class="tag-chip">Training &amp; Capacity Building</span>
            <span class="tag-chip">Water Budgeting</span>
            <span class="tag-chip">MI Scheme O&amp;M</span>
            <span class="tag-chip">Bookkeeping &amp; Corpus</span>
            <span class="tag-chip">Agri-Marketing &amp; Value Chain</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Manual attribution and scope">
          <div class="notice-banner__content">
            <div>
              <strong>Official Source Attribution:</strong> Grounded directly in the 132-page <strong>Training Manual for Water User Association (WUA) – Version I (May 2025)</strong> prepared under <strong>WBADMIP, Water Resources Investigation &amp; Development Department (WRI&amp;DD), Government of West Bengal</strong> (<code>wbadmip-doc-001</code>). Prepared for orienting Support Organisation (SO) staff and training WUA members across all six core modules.
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Six-Module Infographic (Displayed near top per Section 3 & navigation-linked) -->
      <section class="ms-section" id="tm-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Six-Module Visual Framework</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">WUA Training &amp; Capacity Building Framework &ndash; Six Modules</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Six Modules for Sustainable Irrigation, Stronger Institutions &amp; Farmer Livelihoods</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-tm-zoom="${assetUrl('/assets/wua-training-manual/wua-training-manual-infographic.jpg')}"
              data-tm-zoom-title="WUA Training & Capacity Building Framework – Six Modules"
              data-tm-zoom-cap="Visual overview of Modules 1–6 in the May 2025 WUA Training Manual (WRI&DD, Government of West Bengal)."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-training-manual/wua-training-manual-infographic.jpg')}"
              alt="Six-module infographic outlining the WUA Training and Capacity Building Framework under WBADMIP"
              class="ms-clickable-img"
              data-tm-zoom="${assetUrl('/assets/wua-training-manual/wua-training-manual-infographic.jpg')}"
              data-tm-zoom-title="WUA Training & Capacity Building Framework – Six Modules"
              data-tm-zoom-cap="Visual overview of Modules 1–6 in the May 2025 WUA Training Manual (WRI&DD, Government of West Bengal)."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Click a Module Below to Jump to Its Detailed Section:</strong>
            <div class="ms-toc-strip" style="margin:0.5rem 0 0;" aria-label="Module quick navigation">
              <a href="#tm-mod-1" class="ms-toc-pill" data-tm-scroll="tm-mod-1"><span>M1</span><span>About ADMI Project</span></a>
              <a href="#tm-mod-2" class="ms-toc-pill" data-tm-scroll="tm-mod-2"><span>M2</span><span>WUA Formation</span></a>
              <a href="#tm-mod-3" class="ms-toc-pill" data-tm-scroll="tm-mod-3"><span>M3</span><span>Water Use &amp; Crops</span></a>
              <a href="#tm-mod-4" class="ms-toc-pill" data-tm-scroll="tm-mod-4"><span>M4</span><span>Scheme O&amp;M</span></a>
              <a href="#tm-mod-5" class="ms-toc-pill" data-tm-scroll="tm-mod-5"><span>M5</span><span>Finance &amp; Accounts</span></a>
              <a href="#tm-mod-6" class="ms-toc-pill" data-tm-scroll="tm-mod-6"><span>M6</span><span>Agri-Marketing</span></a>
              <a href="#tm-pdf" class="ms-toc-pill" data-tm-scroll="tm-pdf"><span>PDF</span><span>Full 132-Page Manual</span></a>
            </div>
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original WUA Training Manual – Version I (May 2025) (132 Pages Intact) -->
      <section class="ms-section" id="tm-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Complete Original Manual (132 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original WUA Training Manual &ndash; Version I (May 2025)</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">WUA Training Manual Ver-I May2025.docx.pdf (132 Pages &bull; WRI&amp;DD)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Includes Scope &amp; Abbreviations (pp. 1–2), Modules 1–6 (pp. 3–104), and Annexures 1–4 (pp. 105–132). Scroll continuously or navigate by page.</p>
            </div>
            <a href="${assetUrl('/assets/wua-training-manual/WUA Training Manual Ver-I May2025.docx.pdf')}" download="WUA Training Manual Ver-I May2025.docx.pdf" class="btn btn--secondary btn--sm">Download Original Manual PDF</a>
          </div>
          <div id="tm-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 132-page Original WUA Training Manual&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Understanding the Manual -->
      <section class="ms-section" id="tm-understanding">
        <h2 class="ms-section__heading">4. Understanding the WUA Training Manual</h2>
        <div class="ms-activity-card smc-section-card tm-card--green">
          <p>
            Prepared for orienting <strong>Support Organisation (SO) staff</strong> and training <strong>WUA members</strong>, the May 2025 Training Manual addresses how community institutions take responsibility for operating, maintaining, and managing Minor Irrigation (MI) schemes alongside sustainable agriculture and allied livelihoods.
          </p>
          <p><strong>Core Challenges Addressed in the Manual (Scope &amp; Background, p. 2):</strong></p>
          <div class="ms-outcomes-grid">
            ${MANUAL_CHALLENGES.map((c, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(c)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Module 1 – About ADMI Project -->
      <section class="ms-section" id="tm-mod-1">
        <div class="ms-activity-card smc-section-card tm-card--green">
          <span class="ms-visual-kicker">Module 1 &bull; Manual pp. 03&ndash;18 (2 Days / 4 Sessions)</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">5. Module 1 &ndash; About the ADMI Project</h2>
          <p><strong>Topic:</strong> Participatory Irrigation Management and WBADMIP Project Awareness.</p>
          <div class="wt-future-grid">
            <div class="ms-subblock tm-sub--green">
              <h4>1. Participatory Irrigation Management (PIM)</h4>
              <p style="margin:0;">Explains why government-built irrigation works need active community ownership, equitable distribution across head and tail plots, collective maintenance, performance monitoring, conflict resolution, and local accountability.</p>
            </div>
            <div class="ms-subblock tm-sub--green">
              <h4>2. Understanding the WBADMIP Project</h4>
              <p style="margin:0;">Covers project objectives targeting small and marginal farmers, minor irrigation creation, diversified agriculture/horticulture/fisheries livelihoods, and the institutional roles of WRI&amp;DD, SPMU, DPMU, DLIC, and Support Organisations (SOs).</p>
            </div>
            <div class="ms-subblock tm-sub--green">
              <h4>3. Women Participation</h4>
              <p style="margin:0;">Focuses on women’s meaningful representation in WUA Governing Bodies and subcommittees, leadership training, women SHGs, and women-led enterprises in nurseries, fisheries, vermicompost, and horticulture.</p>
            </div>
            <div class="ms-subblock tm-sub--green">
              <h4>4. PRA &amp; Sub-Project Planning</h4>
              <p style="margin:0;">Uses Participatory Rural Appraisal (social &amp; resource mapping, community consultations, historical irrigation review) to diagnose local needs and build a practical sub-project plan.</p>
            </div>
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;"><strong>Why Module 1 Is Important:</strong> Builds shared understanding of the project’s purpose, participatory roles, and collective duties before WUA structures and finances begin.</p>
        </div>
      </section>

      <!-- 6. Module 2 – Formation and Strengthening of WUAs -->
      <section class="ms-section" id="tm-mod-2">
        <div class="ms-activity-card smc-section-card tm-card--blue">
          <span class="ms-visual-kicker">Module 2 &bull; Manual pp. 19&ndash;38</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">6. Module 2 &ndash; Formation and Strengthening of Water User Associations</h2>
          <p><strong>Topic:</strong> WUA Formation, Governance, Membership and Institutional Development (facilitated under the Societies Registration Act, 1961).</p>

          <h3 style="font-size:0.96rem;margin:0.75rem 0 0.45rem;color:#173F68;">Eight Broad Steps of WUA Formation (Fields May Overlap According to Readiness)</h3>
          <div class="wt-future-grid" style="margin-bottom:0.9rem;">
            ${MODULE2_EIGHT_STEPS.map((st) => `<div class="ms-subblock tm-sub--blue"><p style="margin:0;">${escapeHtml(st)}</p></div>`).join('')}
          </div>

          <h3 style="font-size:0.96rem;margin:0.75rem 0 0.45rem;color:#173F68;">Organisational Hierarchy &amp; Four Subcommittees</h3>
          <div class="tm-org-diagram" aria-label="WUA Organisational Structure">
            <div class="tm-org-tier"><strong>General Body</strong> (All Enrolled Command-Area Farming Households &bull; Voting &amp; AGM Authority)</div>
            <div class="tm-org-arrow" aria-hidden="true">&darr;</div>
            <div class="tm-org-tier"><strong>Governing Body (Management Committee)</strong><br>Office Bearers: <em>President &bull; Vice President &bull; Secretary &bull; Joint Secretary &bull; Treasurer</em> (including Women &amp; SC/ST representation)</div>
            <div class="tm-org-arrow" aria-hidden="true">&darr;</div>
            <div class="tm-org-subgrid">
              <div class="tm-org-sub"><strong>Works Subcommittee</strong><br>Construction supervision &amp; scheme asset monitoring</div>
              <div class="tm-org-sub"><strong>Water Management Subcommittee</strong><br>Water distribution plan &amp; turn enforcement</div>
              <div class="tm-org-sub"><strong>Financial Subcommittee</strong><br>Budgets, fees, receipts, cashbook &amp; audit prep</div>
              <div class="tm-org-sub"><strong>Monitoring &amp; Evaluation Subcommittee</strong><br>Command area, production, conflicts &amp; asset tracking</div>
            </div>
          </div>

          <p style="margin-top:0.85rem;">
            <strong>Membership &amp; Inclusion:</strong> Open to eligible command-area households—promoting inclusive participation of small and marginal farmers, women farmers, tribal communities, and tenant/sharecropper cultivators subject to applicable project and registered Memorandum rules.
          </p>

          <div class="table-wrap" style="margin-top:0.65rem;">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Project Phase</th>
                  <th>WUA Roles &amp; Responsibilities (Manual Annexure-3)</th>
                </tr>
              </thead>
              <tbody>
                ${MODULE2_PHASE_ROLES.map((r) => `<tr><td><strong>${escapeHtml(r.phase)}</strong></td><td>${escapeHtml(r.duties)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;"><strong>Why Module 2 Is Important:</strong> Establishes clear leadership, inclusive rules, subcommittees, and accountable governance needed for durable community management.</p>
        </div>
      </section>

      <!-- 7. Module 3 – Water Use and Management -->
      <section class="ms-section" id="tm-mod-3">
        <div class="ms-activity-card smc-section-card tm-card--green">
          <span class="ms-visual-kicker">Module 3 &bull; Manual pp. 39&ndash;68</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">7. Module 3 &ndash; Water Use and Management</h2>
          <p><strong>Topic:</strong> Efficient Water Use and Agriculture-Based Livelihood Development across five subjects:</p>
          <div class="wt-future-grid">
            <div class="ms-subblock tm-sub--green"><h4>1. Crop Planning &amp; Water Budgeting</h4><p style="margin:0;">Assesses seasonal water availability and matches crop selections across command plots so water demand fits reliable supply.</p></div>
            <div class="ms-subblock tm-sub--green"><h4>2. Water Efficiency &amp; Management</h4><p style="margin:0;">Minimises conveyance and field losses using agreed water-turn schedules, drip/sprinkler/piped practices, and timely irrigation.</p></div>
            <div class="ms-subblock tm-sub--green"><h4>3. Plantation</h4><p style="margin:0;">Integrates orchards, bund plantations, and perennial horticulture to diversify farmer incomes across seasons.</p></div>
            <div class="ms-subblock tm-sub--green"><h4>4. Nutrient Management</h4><p style="margin:0;">Promotes balanced fertilisation, organic manuring, vermicompost, green manuring, and soil health practices.</p></div>
            <div class="ms-subblock tm-sub--green"><h4>5. Fishery (FIGs &amp; Pond Lease Options)</h4><p style="margin:0;">Supports Fishermen Interest Groups (FIGs) utilising project WDS/check dams or minimum 3-year leased ponds across spawn-to-fingerling and polyculture/monoculture systems.</p></div>
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;"><strong>Why Module 3 Is Important:</strong> Links water delivery directly to scientific crop scheduling, reduced wastage, and higher multi-sector farm income.</p>
        </div>
      </section>

      <!-- 8. Module 4 – Supervision, O&M of MI Schemes -->
      <section class="ms-section" id="tm-mod-4">
        <div class="ms-activity-card smc-section-card tm-card--blue">
          <span class="ms-visual-kicker">Module 4 &bull; Manual pp. 69&ndash;76</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">8. Module 4 &ndash; Supervision, Operation and Maintenance of Minor Irrigation Schemes</h2>
          <p><strong>Topic:</strong> Infrastructure Management and Sustainable Irrigation Services.</p>
          <div class="wt-future-grid" style="margin-bottom:0.85rem;">
            ${MI_SCHEMES_MODULE4.map((sc) => `<div class="ms-subblock tm-sub--blue"><h4>${escapeHtml(sc.name)}</h4><p style="margin:0;">${escapeHtml(sc.purpose)}</p></div>`).join('')}
          </div>
          <p style="margin-bottom:0.45rem;"><strong>Construction Supervision &amp; Preventive O&amp;M:</strong> Trains WUA committees and Works Subcommittees to understand scheme components, observe works transparently during construction with SO and DPMU engineers, run pumps safely (paying operators fair honoraria while avoiding conflict-of-interest appointments), keep canals/structures clean, and report technical faults formally.</p>
          <p class="section-subtitle" style="margin:0;"><strong>Why Module 4 Is Important:</strong> Protects public irrigation infrastructure, cuts mid-season downtime, and keeps irrigation dependable year after year.</p>
        </div>
      </section>

      <!-- 9. Module 5 – Water Charges, Annual Budget & Bookkeeping -->
      <section class="ms-section" id="tm-mod-5">
        <div class="ms-activity-card smc-section-card tm-card--green">
          <span class="ms-visual-kicker">Module 5 &bull; Manual pp. 77&ndash;92</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">9. Module 5 &ndash; Water Charges, Annual Budget and Bookkeeping of WUA</h2>
          <p><strong>Topic:</strong> Financial Management and Institutional Sustainability — setting realistic water charges, passing General Body annual budgets, building a WUA corpus fund, and completing annual statutory audits.</p>
          <div class="wt-future-grid">
            ${BOOKKEEPING_REGISTERS.map((b) => `<div class="ms-subblock tm-sub--green"><h4>${escapeHtml(b.name)}</h4><p style="margin:0;">${escapeHtml(b.desc)}</p></div>`).join('')}
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;"><strong>Why Module 5 Is Important:</strong> Sound bookkeeping, bank custody, corpus reserves, and audited accounts allow WUAs to fund O&amp;M and custom-hiring assets transparently.</p>
        </div>
      </section>

      <!-- 10. Module 6 – Agri-Marketing & Value Chain -->
      <section class="ms-section" id="tm-mod-6">
        <div class="ms-activity-card smc-section-card tm-card--blue">
          <span class="ms-visual-kicker">Module 6 &bull; Manual pp. 93&ndash;104</span>
          <h2 class="smc-subheading" style="margin-top:0.2rem;">10. Module 6 &ndash; Agri-Marketing and Value Chain Development at WUA</h2>
          <p><strong>Topic:</strong> Collective Agriculture Marketing and Income Enhancement.</p>
          <div class="wt-future-grid">
            <div class="ms-subblock tm-sub--blue"><h4>1. Collective Buying of Inputs</h4><p style="margin:0;">Consolidating member orders for quality seeds, fertilisers, and agricultural inputs improves bargaining strength and lowers per-unit transaction and transport costs.</p></div>
            <div class="ms-subblock tm-sub--blue"><h4>2. Collective Selling of Produce</h4><p style="margin:0;">Aggregating marketable surplus through the WUA helps small farmers reach larger buyers and avoid distress farm-gate sales.</p></div>
            <div class="ms-subblock tm-sub--blue"><h4>3. Value Chain Development</h4><p style="margin:0;">Follows the chain: <strong>Production &rarr; Aggregation &rarr; Sorting &amp; Grading &rarr; Storage &amp; Handling &rarr; Processing &amp; Value Addition &rarr; Market Linkage &rarr; Buyer-Seller Coordination</strong>.</p></div>
          </div>
          <p class="section-subtitle" style="margin:0.75rem 0 0;"><strong>Why Module 6 Is Important:</strong> Higher production requires strong input/output market linkages so farm households realise better value.</p>
        </div>
      </section>

      <!-- 11. WUA Capacity Building Journey -->
      <section class="ms-section" id="tm-journey">
        <h2 class="ms-section__heading">11. The WUA Capacity Building Journey (How Modules 1&ndash;6 Connect)</h2>
        <div class="ms-synergy-grid">
          ${JOURNEY_LINKS.map(
            (j) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair"><a href="#${escapeHtml(j.anchor)}" data-tm-scroll="${escapeHtml(j.anchor)}" style="color:inherit;text-decoration:none;">${escapeHtml(j.mod)}: ${escapeHtml(j.title)}</a></div>
              <p>${escapeHtml(j.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 12. Training Methodology -->
      <section class="ms-section" id="tm-methodology">
        <h2 class="ms-section__heading">12. Training Methodology and Implementation</h2>
        <div class="wt-future-grid">
          <div class="ms-activity-card smc-section-card">
            <h3 class="smc-subheading">Delivery Methods Used in the Manual</h3>
            <ul class="smc-list" style="margin-bottom:0;">
              ${TRAINING_METHODS.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
            </ul>
            <p class="section-subtitle" style="margin:0.6rem 0 0;font-size:0.85rem;">
              <em>Field Flexibility Note:</em> As noted in the manual, session timing, exercises, and duration may be adapted according to local training needs and WUA readiness.
            </p>
          </div>
          <div class="ms-activity-card smc-section-card">
            <h3 class="smc-subheading">Roles in Training Delivery</h3>
            <div class="ms-activities-list" style="gap:0.55rem;">
              ${TRAINER_ROLES.map((tr) => `<div class="ms-subblock tm-sub--green"><h4 style="margin-bottom:0.15rem;">${escapeHtml(tr.role)}</h4><p style="margin:0;">${escapeHtml(tr.duty)}</p></div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 13. Expected Outcomes -->
      <section class="ms-section" id="tm-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">13. Expected Outcomes of WUA Training</h2>
          <p class="ms-outcomes-panel__disclaimer">
            Expected institutional, operational, and livelihood benefits when Modules 1–6 are applied through sustained handholding—not automatic verified results across every scheme:
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_OUTCOMES.map((o, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(o)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 14. Practical Learning Checklist & Related Resources -->
      <section class="ms-section" id="tm-checklist">
        <h2 class="ms-section__heading">14. Practical Learning Checklist &amp; Related Resources</h2>
        <div class="ms-activity-card smc-section-card tm-card--green" style="margin-bottom:1.15rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
            <h3 class="smc-subheading" style="margin:0;">WUA Institutional Strengthening &ndash; Learning Checklist</h3>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span id="tm-check-progress" class="badge badge--lang">0 / ${LEARNING_CHECKLIST.length} checked</span>
              <button type="button" class="btn btn--secondary btn--sm" id="tm-check-reset">Reset</button>
            </div>
          </div>
          <p class="section-subtitle" style="margin:0 0 0.75rem;font-size:0.86rem;">
            Interactive self-learning checklist saved locally in your browser for WUA study and SO orientation—<em>not</em> an official government certification form.
          </p>
          <div class="tm-checklist-grid">
            ${LEARNING_CHECKLIST.map(
              (item, idx) => `
              <label class="tm-check-item">
                <input type="checkbox" class="tm-check-box" data-tm-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''}>
                <span>${escapeHtml(item)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Connected WBADMIP Knowledge Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>WUA Governance, O&amp;M &amp; Success Stories</h3>
            <div class="ms-related-chips">
              ${
                doc001
                  ? `<a href="/#document/${encodeURIComponent(doc001.id)}" class="ms-resource-chip" data-tm-doc="${escapeHtml(doc001.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc001.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/wua-institutional" class="ms-resource-chip" data-tm-route="wua-institutional">
                <span class="badge badge--lang">Institutional</span>
                <span>Institutional Development of WUAs (Umbrella &amp; 20 Pillars)</span>
              </a>
              <a href="/knowledge/wua-malda" class="ms-resource-chip" data-tm-route="wua-malda">
                <span class="badge badge--lang">Institutional</span>
                <span>Strengthening WUAs &ndash; 20 Characteristics (Malda)</span>
              </a>
              <a href="/knowledge/scheme-maintenance" class="ms-resource-chip" data-tm-route="scheme-maintenance">
                <span class="badge badge--lang">O&amp;M Guide</span>
                <span>Minor Irrigation Scheme Operation &amp; Maintenance</span>
              </a>
              <a href="/knowledge/wua-stories" class="ms-resource-chip" data-tm-route="wua-stories">
                <span class="badge badge--lang">Case Studies</span>
                <span>Water User Association (WUA) Success Stories (79 Cases)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Agriculture, Fisheries &amp; Category Links</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-tm-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              <a href="/knowledge/vermicompost-preparation" class="ms-resource-chip" data-tm-route="vermicompost-preparation">
                <span class="badge badge--lang">Agriculture</span>
                <span>Vermicompost Preparation Guide</span>
              </a>
              <a href="/knowledge/pangasius-culture" class="ms-resource-chip" data-tm-route="pangasius-culture">
                <span class="badge badge--lang">Fisheries</span>
                <span>Pangasius Fish Culture &ndash; Pond Farming Guide</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-tm-cat="wua-community-dev">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All WUA &amp; Community Development Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Checklist interactive state (browser-only study aid)
  const boxes = Array.from(containerEl.querySelectorAll('.tm-check-box'));
  const progressEl = containerEl.querySelector('#tm-check-progress');
  const updateProgress = () => {
    const doneCount = boxes.filter((b) => b.checked).length;
    if (progressEl) progressEl.textContent = `${doneCount} / ${boxes.length} checked`;
    const obj = {};
    boxes.forEach((b) => {
      if (b.checked) obj[b.getAttribute('data-tm-idx')] = true;
    });
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(obj));
    } catch (_) {
      // Ignore storage quota errors
    }
  };
  updateProgress();
  boxes.forEach((b) => b.addEventListener('change', updateProgress));

  const resetBtn = containerEl.querySelector('#tm-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((b) => {
        b.checked = false;
      });
      updateProgress();
    });
  }

  containerEl.querySelectorAll('[data-tm-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-tm-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-tm-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-tm-cat') });
    });
  });

  containerEl.querySelectorAll('[data-tm-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openTmLightbox(
        el.getAttribute('data-tm-zoom'),
        el.getAttribute('data-tm-zoom-title'),
        el.getAttribute('data-tm-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-tm-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-tm-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-tm-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-tm-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-tm-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-tm-route');
      if (r === 'wua-institutional') actions.navigateToWuaInstitutional();
      else if (r === 'wua-malda') actions.navigateToWuaMalda();
      else if (r === 'scheme-maintenance') actions.navigateToSchemeMaintenance();
      else if (r === 'wua-stories') actions.navigateToWuaStories();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
      else if (r === 'vermicompost-preparation') actions.navigateToVermicompostPrep();
      else if (r === 'pangasius-culture') actions.navigateToPangasiusCulture();
    });
  });

  const pdfHost = containerEl.querySelector('#tm-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }
}
