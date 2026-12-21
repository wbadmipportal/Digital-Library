/**
 * Institutional Monitoring Guide — WUA Monthly Progress Reporting
 * ---------------------------------------------------------------------------------
 * Grounded directly in the one-page Bengali proforma:
 *   "WUA _Monthly Progress Format_Malda.pdf" (DPMU Malda, WBADMIP — portal record wbadmip-doc-004).
 *
 * Preserves all four reporting sections (Institutional Development, Agriculture, Horticulture,
 * and Fish Farming), verifies the exact Bengali sign-off labels (President/Secretary & CDW /
 * "সি.ডি.ডব্লিউ"), links to supporting registers, and includes a 15-item study checklist.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const INSTITUTIONAL_BLOCKS = [
  {
    num: '1',
    title: 'WUA Meetings',
    points: [
      'Date of the monthly Managing/Governing Body meeting.',
      'Date of the monthly General Body meeting.',
      'Member attendance rate calculated from signatures in the meeting register.',
      'Recording dates and attendance verifies whether decisions are participatory rather than informal.',
    ],
  },
  {
    num: '2',
    title: 'Membership Contributions',
    points: [
      'Number of WUA members paying monthly subscriptions during the month (as per receipt book).',
      'Number of members paying water service charges (jalkar) or other agreed contributions.',
      'Receipt-book verification keeps member dues fair and auditable.',
    ],
  },
  {
    num: '3',
    title: 'Financial Collection and Expenditure',
    points: [
      'Total money collected during the month (matched against receipt book totals).',
      'Total expenditure incurred during the month (matched against payment vouchers).',
      'Confirming that all receipts and expenses are entered in the Cash Book and noting the latest updated entry date.',
    ],
  },
  {
    num: '4',
    title: 'Cash and Bank Position',
    points: [
      'Cash in hand on the reporting date (Rs.).',
      'Bank balance on the reporting date (Rs.).',
      'Comparing cash + bank balances against collections and vouchers detects errors early and reinforces member confidence.',
    ],
  },
];

const AGRI_ACTIVITIES = [
  {
    name: 'Seasonal Crop Cultivation Training',
    meaning: 'Number of farmers trained on improved cultivation practices for the active cropping season.',
    importance: 'Builds shared technical readiness before sowing begins.',
    evidence: 'Signed training attendance sheet and session date.',
    benefit: 'Equips farmers with timely practices tailored to local soils and water availability.',
  },
  {
    name: 'Adoption of New Cultivation Practices',
    meaning: 'Number of farmers planting crops using improved methods during the month.',
    importance: 'Distinguishes classroom attendance from real on-field practice change.',
    evidence: 'Field observation log and WUA plot roster.',
    benefit: 'Supports better crop establishment and water-use efficiency.',
  },
  {
    name: 'Seasonal Crop Planning',
    meaning: 'Number of farmers preparing structured seasonal crop plans for their plots.',
    importance: 'Coordinates crop choices with command-area irrigation capacity.',
    evidence: 'Crop-planning register or WUA meeting list.',
    benefit: 'Reduces peak-season irrigation clashes and tail-end water shortages.',
  },
  {
    name: 'Seed Treatment & Seed Preservation',
    meaning: 'Number of farmers undertaking seed treatment or safe seed storage initiatives.',
    importance: 'Healthy, treated seed improves germination and reduces early crop stress.',
    evidence: 'Demonstration register, input distribution log, or member count.',
    benefit: 'Supports stronger crop stands and lower re-sowing expense.',
  },
  {
    name: 'Organic Manure & Vermicompost Preparation',
    meaning: 'Number of farmers producing or initiating compost/vermicompost beds.',
    importance: 'Recycles farm waste into organic matter for soil health.',
    evidence: 'Vermicompost unit list and field verification notes.',
    benefit: 'Improves topsoil structure and supports sustainable soil management.',
  },
  {
    name: 'Soil Testing Initiatives',
    meaning: 'Number of farmers who completed soil sample testing.',
    importance: 'Reveals soil pH and nutrient conditions rather than relying on guesswork.',
    evidence: 'Sample register and Soil Health Card / lab receipt list.',
    benefit: 'Helps farmers apply soil amendments more accurately.',
  },
  {
    name: 'Contact with Agriculture Department',
    meaning: 'Number of farmers maintaining active communication with block/district agriculture staff.',
    importance: 'Strengthens convergence for technical advice, demonstrations, and schemes.',
    evidence: 'Contact register or departmental visit log.',
    benefit: 'Connects WUA members smoothly to public extension services.',
  },
  {
    name: 'Communication via "Krishikatha"',
    meaning: 'Number of farmers contacting the "Krishikatha" agricultural information service/helpline by phone.',
    importance: 'Tracks independent use of timely tele-advisory for crop and pest questions.',
    evidence: 'Self-reported farmer call count recorded in the WUA register.',
    benefit: 'Delivers fast expert guidance directly to remote farming households.',
  },
];

const HORTI_ITEMS = [
  { title: 'Horticulture Training', desc: 'Tracks how many farmers/members received practical horticulture training during the month.' },
  { title: 'Fruit, Vegetable & Leafy-Green Nurseries', desc: 'Counts members raising protected or low-cost nurseries for fruit saplings and vegetable seedlings.' },
  { title: 'Vegetable Cultivation Initiatives', desc: 'Records members initiating seasonal vegetable plots that utilise minor irrigation efficiently.' },
  { title: 'Planning & Establishing Flower / Fruit Gardens', desc: 'Captures both farmers preparing plans for orchards/flower beds and those actively planting them.' },
  { title: 'Beekeeping Initiatives', desc: 'Records members initiating apiculture alongside flowering horticulture and crop belts.' },
];

const FISHERY_ITEMS = [
  { title: 'Fish-Farming Training', desc: 'Number of members trained in pond-based aquaculture during the month.' },
  { title: 'Fish-Farming Plan Preparation', desc: 'Checks whether a pond fish-cultivation plan has been prepared and finalised.' },
  { title: 'Pond Stocking & Supervision', desc: 'Number of farmers releasing fingerlings or supervising pond upkeep.' },
  { title: 'Feed Quantity Planning & Implementation', desc: 'Tracks whether daily feed calculations are planned and carried out responsibly.' },
  { title: 'Fingerling Expenditure & Project Supply', desc: 'Records money spent on buying fish seed/fingerlings alongside project-supplied seed value.' },
  { title: 'Fish Feed & Material Records (Stock Book)', desc: 'Documents feed and material purchases/supplies tracked directly in the WUA Stock Book.' },
  { title: 'Monthly Netting Count in Pond / Canal', desc: 'Logs how many times fishing nets were dragged for growth checks, sampling, or harvest.' },
];

const WORKFLOW_STEPS = [
  { step: '1', title: 'Field Activities', desc: 'WUA members and farmers carry out institutional, agricultural, horticultural, and fisheries work across the month.' },
  { step: '2', title: 'Information Collection', desc: 'Committee members gather data from meeting logs, field visits, farmer updates, and pond/stock records.' },
  { step: '3', title: 'Verification Against Registers', desc: 'Every count and rupee figure is cross-checked against attendance sheets, receipt books, vouchers, stock books, and cash books.' },
  { step: '4', title: 'Monthly Reporting Entry', desc: 'Verified figures are filled cleanly into the four sections of the WUA monthly reporting proforma.' },
  { step: '5', title: 'Review & Sign-off', desc: 'The WUA President/Secretary and the Community Development Worker / field representative (সি.ডি.ডব্লিউ / CDW) sign off the form with remarks.' },
  { step: '6', title: 'Progress Monitoring & Follow-up', desc: 'The concerned project team reviews monthly trends to spot training needs, maintenance gaps, or accounting lags.' },
];

const RECORDS_TABLE = [
  ['Institutional', 'Meeting minutes book, attendance signature register, membership register'],
  ['Contributions', 'Printed duplicate money receipt book and collection register'],
  ['Financial Position', 'General Cash Book (cash-cum-bank), payment vouchers, bank passbook & reconciliation'],
  ['Agriculture', 'Training attendance sheets, seasonal crop plan register, field logs, Soil Health Card / advisory notes'],
  ['Horticulture', 'Horticulture training list, nursery logs, vegetable/orchard/beekeeping activity records'],
  ['Fisheries', 'Fishery training register, pond supervision log, Stock Book, fingerling & feed bills, netting count log'],
];

const WHY_IMPORTANT = [
  'Tracks whether the WUA meets regularly and functions as an active community institution.',
  'Measures actual member attendance and subscription participation month by month.',
  'Strengthens financial transparency by tying receipts, vouchers, cash, and bank balances together.',
  'Documents crop diversification, nursery expansion, and pond aquaculture in one place.',
  'Helps identify training gaps, unspent funds, or uncompleted plans early.',
  'Supports focused follow-up for horticulture and community fisheries enterprises.',
  'Gives project teams clear visibility into real field-level progress without guesswork.',
  'Builds an organised, permanent historical record of WUA growth and governance.',
  'Supports realistic monthly and seasonal follow-up planning—beyond passive form filling.',
];

const SUBMISSION_CHECKLIST = [
  'Reporting month and WUA name are entered.',
  'Governing Body meeting information is recorded.',
  'General Body meeting information is recorded.',
  'Member attendance information is verified.',
  'Monthly contributions are checked against receipt records.',
  'Water service charge collections are recorded.',
  'Total collection is verified.',
  'Expenditure is verified against vouchers.',
  'Cash book entries are updated.',
  'Cash-in-hand and bank balance are recorded.',
  'Agriculture activity figures are verified.',
  'Horticulture activity figures are verified.',
  'Fish-farming activity figures are verified.',
  'Supporting records (registers, stock book, passbook) are available.',
  'Required signatures (WUA President/Secretary and CDW) are completed.',
];

const MP_CHECKLIST_KEY = 'wbadmip_monthly_report_checklist_v1';

function openMpLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="mp-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#mp-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderWuaMonthlyProgressArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc004 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-004');

  const pdfRecord = {
    id: doc004?.id || 'wbadmip-monthly-progress-malda-1p',
    title: 'Original Bengali Document – WUA Monthly Progress Format (Malda)',
    fileType: 'PDF',
    fileName: 'WUA _Monthly Progress Format_Malda.pdf',
    pageCount: 1,
    contentUrl: assetUrl('/assets/wua-monthly-progress/WUA _Monthly Progress Format_Malda.pdf'),
    downloadUrl: assetUrl('/assets/wua-monthly-progress/WUA _Monthly Progress Format_Malda.pdf'),
    allowDownload: true,
  };

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(window.localStorage.getItem(MP_CHECKLIST_KEY) || '{}') || {};
  } catch (_) {
    savedChecks = {};
  }

  containerEl.innerHTML = `
    <article class="ms-article mp-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-mp-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-mp-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <span>WUA Monthly Progress Reporting</span>
        </nav>
        <div class="ms-meta-text">Source: WUA Monthly Progress Format &ndash; Malda &bull; 1-Page Bengali Format</div>
      </div>

      <!-- Resource Details -->
      <section id="mp-overview">
        <header class="ms-hero mp-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-mp-cat="wua-community-dev" style="text-decoration:none;">Primary Category: WUA &amp; Community Development</a>
            <a href="#library" class="badge badge--topic" data-mp-cat="institutional-development" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Institutional Development</a>
            <span class="badge badge--ftype">Content Type: Reporting Format / Institutional Monitoring Guide</span>
          </div>
          <h1 class="ms-hero__title">WUA Monthly Progress Reporting &ndash; Institutional, Agriculture, Horticulture &amp; Fisheries Activities</h1>
          <p class="ms-hero__subtitle mp-hero__subtitle">A Practical Guide to Monitoring, Recording and Reporting Monthly WUA Progress</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">WUA</span>
            <span class="tag-chip">Monthly Progress Report</span>
            <span class="tag-chip">Institutional Monitoring</span>
            <span class="tag-chip">Meeting Records</span>
            <span class="tag-chip">Financial Reporting</span>
            <span class="tag-chip">Agriculture</span>
            <span class="tag-chip">Horticulture</span>
            <span class="tag-chip">Fish Farming</span>
            <span class="tag-chip">WBADMIP</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Reporting format attribution">
          <div class="notice-banner__content">
            <div>
              <strong>Source Format Attribution:</strong> Grounded in the one-page Bengali monitoring format <code>WUA _Monthly Progress Format_Malda.pdf</code> (<code>wbadmip-doc-004</code>, WBADMIP), covering four monthly reporting domains: <strong>1. Institutional</strong>, <strong>2. Agriculture</strong>, <strong>3. Horticulture</strong>, and <strong>4. Fish Farming</strong>. Linked under WUA institutional monitoring and reporting without inventing external reporting fields or extra approval layers beyond the President/Secretary and CDW (<em>সি.ডি.ডব্লিউ</em>) sign-offs on the form.
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Educational Infographic (Placed below intro and before detailed explanation per Section 3) -->
      <section class="ms-section" id="mp-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Educational Visual Overview (Not a Replacement for the Official Form)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">WUA Monthly Progress Reporting &ndash; From Field Activities to Community Impact</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Four Reporting Domains &amp; Monthly Reporting Workflow</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-mp-zoom="${assetUrl('/assets/wua-monthly-progress/wua-monthly-progress-infographic.jpg')}"
              data-mp-zoom-title="WUA Monthly Progress Reporting – From Field Activities to Community Impact"
              data-mp-zoom-cap="Educational visual summary connecting Institutional Development, Agriculture, Horticulture, and Fish Farming to the monthly reporting workflow (Field Activities -> Records & Evidence -> Monthly WUA Report -> Review & Sign-Off)."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-monthly-progress/wua-monthly-progress-infographic.jpg')}"
              alt="Educational infographic illustrating the four WUA Monthly Progress Reporting sections and monthly workflow"
              class="ms-clickable-img"
              data-mp-zoom="${assetUrl('/assets/wua-monthly-progress/wua-monthly-progress-infographic.jpg')}"
              data-mp-zoom-title="WUA Monthly Progress Reporting – From Field Activities to Community Impact"
              data-mp-zoom-cap="Educational visual summary connecting Institutional Development, Agriculture, Horticulture, and Fish Farming to the monthly reporting workflow (Field Activities -> Records & Evidence -> Monthly WUA Report -> Review & Sign-Off)."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Overview:</strong> Connects all four sections of the Malda WUA monthly progress proforma with supporting registers and the monthly sign-off workflow.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali Document – WUA Monthly Progress Format (Malda) -->
      <section class="ms-section" id="mp-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Bengali Monthly Reporting Format (1 Page Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali Document &ndash; WUA Monthly Progress Format (Malda)</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">WUA _Monthly Progress Format_Malda.pdf (1 Page &bull; Language: Bengali)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Official Bengali reporting proforma with sections 1–4 and signature lines at the footer.</p>
            </div>
            <a href="${assetUrl('/assets/wua-monthly-progress/WUA _Monthly Progress Format_Malda.pdf')}" download="WUA _Monthly Progress Format_Malda.pdf" class="btn btn--secondary btn--sm">Download Original Format PDF</a>
          </div>
          <div id="mp-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 1-page Bengali WUA Monthly Progress Format&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Detailed Educational Article -->
      <section class="ms-section" id="mp-article">
        <h2 class="ms-section__heading">Understanding the WUA Monthly Progress Reporting System</h2>
        <div class="ms-activity-card smc-section-card mp-card--blue" style="margin-bottom:1rem;">
          <p>
            The <strong>WUA Monthly Progress Report</strong> is a structured one-page monitoring proforma maintained each month by a Water User Association (WUA) to capture both institutional health (meetings, attendance, dues, cash, and bank balances) and field-level livelihood progress across agriculture, horticulture, and fisheries. Information comes directly from WUA meeting minutes, receipt/cash books, farm/nursery updates, and pond stock records—giving both WUA members and supporting project teams a transparent monthly picture.
          </p>
        </div>

        <div class="ms-toc-strip" aria-label="Jump to reporting section">
          <a href="#mp-sec-a" class="ms-toc-pill" data-mp-scroll="mp-sec-a"><span>A</span><span>Institutional</span></a>
          <a href="#mp-sec-b" class="ms-toc-pill" data-mp-scroll="mp-sec-b"><span>B</span><span>Agriculture</span></a>
          <a href="#mp-sec-c" class="ms-toc-pill" data-mp-scroll="mp-sec-c"><span>C</span><span>Horticulture</span></a>
          <a href="#mp-sec-d" class="ms-toc-pill" data-mp-scroll="mp-sec-d"><span>D</span><span>Fish Farming</span></a>
          <a href="#mp-workflow" class="ms-toc-pill" data-mp-scroll="mp-workflow"><span>5</span><span>Workflow</span></a>
          <a href="#mp-records" class="ms-toc-pill" data-mp-scroll="mp-records"><span>6</span><span>Records Table</span></a>
          <a href="#mp-checklist" class="ms-toc-pill" data-mp-scroll="mp-checklist"><span>8</span><span>Checklist</span></a>
        </div>

        <!-- A. Institutional Development -->
        <article class="ms-activity-card smc-section-card mp-card--green" id="mp-sec-a" style="margin-bottom:1rem;">
          <span class="ms-visual-kicker">Section 1 of Source Form (প্রাতিষ্ঠানিক)</span>
          <h3 class="smc-subheading" style="margin-top:0.2rem;">A. Institutional Development</h3>
          <p>Tracks meeting regularity, member participation, dues collection, expenditure control, and reconciled closing balances:</p>
          <div class="wt-future-grid">
            ${INSTITUTIONAL_BLOCKS.map(
              (b) => `
              <div class="ms-subblock mp-sub--green">
                <h4>${escapeHtml(b.num)}. ${escapeHtml(b.title)}</h4>
                <ul class="smc-list" style="margin:0.3rem 0 0;">
                  ${b.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </div>
            `
            ).join('')}
          </div>
        </article>

        <!-- B. Agriculture -->
        <article class="ms-activity-card smc-section-card mp-card--blue" id="mp-sec-b" style="margin-bottom:1rem;">
          <span class="ms-visual-kicker">Section 2 of Source Form (কৃষি)</span>
          <h3 class="smc-subheading" style="margin-top:0.2rem;">B. Agriculture</h3>
          <p>Records farmer training, field adoption, seasonal planning, organic soil care, soil testing, and agricultural advisory links (including <strong>&ldquo;Krishikatha&rdquo;</strong>):</p>
          <div class="wt-future-grid">
            ${AGRI_ACTIVITIES.map(
              (a) => `
              <div class="ms-subblock mp-sub--blue">
                <h4>${escapeHtml(a.name)}</h4>
                <p style="margin:0.25rem 0;"><strong>What it means:</strong> ${escapeHtml(a.meaning)}</p>
                <p style="margin:0.25rem 0;"><strong>Why it matters:</strong> ${escapeHtml(a.importance)}</p>
                <p style="margin:0.25rem 0;"><strong>Field evidence:</strong> ${escapeHtml(a.evidence)}</p>
                <p style="margin:0;"><strong>Farmer benefit:</strong> ${escapeHtml(a.benefit)}</p>
              </div>
            `
            ).join('')}
          </div>
        </article>

        <!-- C. Horticulture -->
        <article class="ms-activity-card smc-section-card mp-card--green" id="mp-sec-c" style="margin-bottom:1rem;">
          <span class="ms-visual-kicker">Section 3 of Source Form (উদ্যানপালন)</span>
          <h3 class="smc-subheading" style="margin-top:0.2rem;">C. Horticulture</h3>
          <p>Tracks high-value crop diversification, local nurseries, vegetables, orchards/flower gardens, and beekeeping initiatives that expand seasonal livelihoods and household income:</p>
          <div class="wt-future-grid">
            ${HORTI_ITEMS.map((h) => `<div class="ms-subblock mp-sub--green"><h4>${escapeHtml(h.title)}</h4><p style="margin:0;">${escapeHtml(h.desc)}</p></div>`).join('')}
          </div>
        </article>

        <!-- D. Fish Farming -->
        <article class="ms-activity-card smc-section-card mp-card--blue" id="mp-sec-d">
          <span class="ms-visual-kicker">Section 4 of Source Form (মাছচাষ)</span>
          <h3 class="smc-subheading" style="margin-top:0.2rem;">D. Fish Farming</h3>
          <p>Monitors fisheries capacity, pond stocking/supervision, feed planning, input procurement (tracked via the Stock Book), and periodic netting:</p>
          <div class="wt-future-grid">
            ${FISHERY_ITEMS.map((f) => `<div class="ms-subblock mp-sub--blue"><h4>${escapeHtml(f.title)}</h4><p style="margin:0;">${escapeHtml(f.desc)}</p></div>`).join('')}
          </div>
        </article>
      </section>

      <!-- 5. How Monthly WUA Progress Reporting Works -->
      <section class="ms-section" id="mp-workflow">
        <h2 class="ms-section__heading">How Monthly WUA Progress Reporting Works</h2>
        <div class="ms-synergy-grid">
          ${WORKFLOW_STEPS.map(
            (w) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair">${escapeHtml(w.step)}. ${escapeHtml(w.title)}</div>
              <p>${escapeHtml(w.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 6. Supporting Records and Evidence -->
      <section class="ms-section" id="mp-records">
        <h2 class="ms-section__heading">Records Required for Accurate Monthly Reporting</h2>
        <p class="ms-section__lead">Every figure written on the monthly progress format should trace directly back to verified primary registers:</p>
        <div class="table-wrap">
          <table class="data-table smc-table">
            <thead>
              <tr>
                <th>Reporting Area</th>
                <th>Supporting Records / Evidence</th>
              </tr>
            </thead>
            <tbody>
              ${RECORDS_TABLE.map(([area, rec]) => `<tr><td><strong>${escapeHtml(area)}</strong></td><td>${escapeHtml(rec)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 7. Why Monthly Reporting Is Important -->
      <section class="ms-section" id="mp-why">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">Why Monthly Reporting Is Important</h2>
          <p class="ms-outcomes-panel__disclaimer">
            Monthly progress reporting is an active monitoring and institutional documentation tool—not merely a mechanical form-filling exercise:
          </p>
          <div class="ms-outcomes-grid">
            ${WHY_IMPORTANT.map((w, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(w)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 8. Practical Reporting Checklist & Related Resources -->
      <section class="ms-section" id="mp-checklist">
        <h2 class="ms-section__heading">Practical Reporting Checklist &amp; Related Resources</h2>
        <div class="ms-activity-card smc-section-card mp-card--green" style="margin-bottom:1.15rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
            <h3 class="smc-subheading" style="margin:0;">WUA Monthly Reporting &ndash; Before Submission</h3>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span id="mp-check-progress" class="badge badge--lang">0 / ${SUBMISSION_CHECKLIST.length} checked</span>
              <button type="button" class="btn btn--secondary btn--sm" id="mp-check-reset">Reset</button>
            </div>
          </div>
          <p class="section-subtitle" style="margin:0 0 0.75rem;font-size:0.86rem;">
            Educational verification checklist saved locally in your browser—does <em>not</em> replace the official WBADMIP reporting proforma.
          </p>
          <div class="tm-checklist-grid">
            ${SUBMISSION_CHECKLIST.map(
              (item, idx) => `
              <label class="tm-check-item">
                <input type="checkbox" class="mp-check-box tm-check-box" data-mp-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''}>
                <span>${escapeHtml(item)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Connected Monitoring, Institutional &amp; Livelihood Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Institutional Monitoring &amp; Governance</h3>
            <div class="ms-related-chips">
              ${
                doc004
                  ? `<a href="/#document/${encodeURIComponent(doc004.id)}" class="ms-resource-chip" data-mp-doc="${escapeHtml(doc004.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc004.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/wua-malda" class="ms-resource-chip" data-mp-route="wua-malda">
                <span class="badge badge--lang">Malda Guide</span>
                <span>Strengthening WUAs &ndash; 20 Characteristics (Malda)</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-mp-route="wua-transparency">
                <span class="badge badge--lang">Governance</span>
                <span>Transparency in Water User Associations</span>
              </a>
              <a href="/knowledge/wua-training-manual" class="ms-resource-chip" data-mp-route="wua-training-manual">
                <span class="badge badge--lang">Training Manual</span>
                <span>WUA Training Manual (Ver-I May 2025 &bull; Bookkeeping &amp; M&amp;E)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Connected Sector Guides</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-mp-route="adarshi-ass">
                <span class="badge badge--lang">Agriculture &amp; Fish</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              <a href="/knowledge/vermicompost-preparation" class="ms-resource-chip" data-mp-route="vermicompost-preparation">
                <span class="badge badge--lang">Agriculture</span>
                <span>Vermicompost Preparation Guide</span>
              </a>
              <a href="/knowledge/fish-pond-farming" class="ms-resource-chip" data-mp-route="fish-pond-farming">
                <span class="badge badge--lang">Fisheries</span>
                <span>Fish Pond Farming &ndash; Key Success Factors</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-mp-cat="wua-community-dev">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All WUA &amp; Community Development Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Interactive checklist state
  const boxes = Array.from(containerEl.querySelectorAll('.mp-check-box'));
  const progressEl = containerEl.querySelector('#mp-check-progress');
  const updateProgress = () => {
    const doneCount = boxes.filter((b) => b.checked).length;
    if (progressEl) progressEl.textContent = `${doneCount} / ${boxes.length} checked`;
    const obj = {};
    boxes.forEach((b) => {
      if (b.checked) obj[b.getAttribute('data-mp-idx')] = true;
    });
    try {
      window.localStorage.setItem(MP_CHECKLIST_KEY, JSON.stringify(obj));
    } catch (_) {
      // Ignore storage quota errors
    }
  };
  updateProgress();
  boxes.forEach((b) => b.addEventListener('change', updateProgress));

  const resetBtn = containerEl.querySelector('#mp-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((b) => {
        b.checked = false;
      });
      updateProgress();
    });
  }

  containerEl.querySelectorAll('[data-mp-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-mp-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-mp-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-mp-cat') });
    });
  });

  containerEl.querySelectorAll('[data-mp-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openMpLightbox(
        el.getAttribute('data-mp-zoom'),
        el.getAttribute('data-mp-zoom-title'),
        el.getAttribute('data-mp-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-mp-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-mp-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-mp-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-mp-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-mp-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-mp-route');
      if (r === 'wua-malda') actions.navigateToWuaMalda();
      else if (r === 'wua-transparency') actions.navigateToWuaTransparency();
      else if (r === 'wua-training-manual') actions.navigateToWuaTrainingManual();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
      else if (r === 'vermicompost-preparation') actions.navigateToVermicompostPrep();
      else if (r === 'fish-pond-farming') actions.navigateToFishPondFarming();
    });
  });

  const pdfHost = containerEl.querySelector('#mp-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }
}
