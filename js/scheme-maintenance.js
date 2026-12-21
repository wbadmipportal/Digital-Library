/**
 * Operational & Maintenance Guide — Minor Irrigation Scheme Operation & Maintenance
 * ----------------------------------------------------------------------------------
 * Grounded directly in the 2-page Bengali IEC handbook:
 *   "About WBADMIP and Scheme Maintenece.pdf" (served cleanly as
 *   "About WBADMIP and Scheme Maintenance.pdf"; issued by the Executive Engineer,
 *   Jalpaiguri (Agri-Irrigation) Division, WRI&DD — portal record wbadmip-doc-006).
 *
 * Linked to existing WUA & Community Development (Primary Category) and Project & Scheme
 * Information (Secondary Category) without creating duplicate categories or activities.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const SCHEME_TYPES_CARDS = [
  {
    name: '1. Shallow Tubewell (STW)',
    bnLabel: 'অগভীর নলকূপ (STW)',
    capacity: '6 hectares (source-specific figure)',
    desc: 'Accesses shallow groundwater aquifers through a tubewell and delivers water for field irrigation using a suitable pumping unit (such as the solar pumping arrangement highlighted on Page 1 of the Bengali leaflet).',
  },
  {
    name: '2. Light Duty Tube Well Cluster (LDTW) / Low-Lift Context',
    bnLabel: 'স্বল্প ক্ষমতার নলকূপ-গুচ্ছাকার (LDTW)',
    capacity: '6 hectares (source-specific figure)',
    desc: 'Verified from Page 2 of the Bengali table as LDTW (Light Duty Tube Well Cluster, "স্বল্প ক্ষমতার নলকূপ-গুচ্ছাকার"). Where schemes draw from nearby rivers, streams, or surface water (as illustrated conceptually under Low Lift / River Lift Schemes in the infographic), surface pumping delivers water to nearby command plots.',
  },
  {
    name: '3. Pump Dugwell',
    bnLabel: 'পাম্প চালিত পাতকুয়া (Pump Dugwell)',
    capacity: '6 hectares (source-specific figure)',
    desc: 'Uses an open dugwell paired with a pump unit to lift water for crop irrigation in areas suited to dugwell storage.',
  },
];

const CAPACITY_TABLE_ROWS = [
  { bnName: 'স্বল্প ক্ষমতার নলকূপ-গুচ্ছাকার', enName: 'Light Duty Tube Well Cluster (LDTW)', area: '6 hectares (৬ হেক্টর)' },
  { bnName: 'অগভীর নলকূপ', enName: 'Shallow Tube Well (STW)', area: '6 hectares (৬ হেক্টর)' },
  { bnName: 'পাম্প চালিত পাতকুয়া', enName: 'Pump Dugwell', area: '6 hectares (৬ হেক্টর)' },
];

const WUA_ROLES = [
  'Collective farmer participation in day-to-day scheme stewardship once assets are handed over.',
  'Discussing seasonal crop and irrigation needs together prior to pumping cycles.',
  'Defining clear operator and committee responsibilities.',
  'Coordinating fair water-turn scheduling and equitable distribution.',
  'Organising routine cleaning, weed/silt clearance, and preventive upkeep.',
  'Maintaining water-use registers, asset logs, and meeting minutes.',
  'Collecting water charges (jalkar) into the WUA bank account, spending strictly on scheme O&M/development, and conducting mandatory audit.',
  'Reporting mechanical or electrical faults promptly in writing to the Department.',
  'Encouraging fair, inclusive participation across all command-area members.',
];

const OPERATION_STEPS = [
  {
    num: '1',
    title: 'Step 1: Plan Together (Planning & Coordination)',
    desc: 'Before seasonal pumping begins, WUA members review crop choices, water availability, operating hours, and maintenance duties so every member understands roles and schedules.',
  },
  {
    num: '2',
    title: 'Step 2: Operate the System Responsibly',
    desc: 'Run pumps, solar panels, and control gear strictly according to departmental operating instructions—including priming when required, wearing rubber footwear, avoiding dry runs, and running the solar pump briefly (10 minutes every alternate day as noted in the source) so seals and motors stay active.',
  },
  {
    num: '3',
    title: 'Step 3: Share Water Fairly (Fair Water Distribution)',
    desc: 'Agree transparently on rotational water turns across plots, communicate schedules openly to every household, record agreed turns, and avoid unauthorised diversions or disputes.',
  },
  {
    num: '4',
    title: 'Step 4: Maintain Regularly (Inspection & Cleaning)',
    desc: 'Keep the pump house and channels clean; clean solar panels weekly with a wet cloth and pole; inspect pumps, motors, inlet/outlet structures, pipes, leaks, silt, weeds, and loose connections routinely so minor defects are caught early.',
  },
  {
    num: '5',
    title: 'Step 5: Keep Records & Funds Transparently',
    desc: 'Maintain updated water-use logs, maintenance registers, water-charge (jalkar) collection receipts, bank passbooks, expense records, repair history, and WUA meeting minutes to strengthen member trust and audit readiness.',
  },
  {
    num: '6',
    title: 'Step 6: Report & Arrange Authorised Repairs',
    desc: 'Report any mechanical defect, voltage/leakage warning, or abnormal operation promptly in writing to the concerned department authority. Never let untrained persons open pumps, motors, or VFD units without authorisation.',
  },
];

const VERIFIED_DOS = [
  'Clean solar panels at least once a week using a wet cloth and pole.',
  'Wear rubber footwear/slippers whenever operating the solar pump.',
  'Periodically inspect for any loose electrical connections.',
  'Prime the motor whenever required before running.',
  'Check periodically for electrical leakage using a line tester.',
  'Keep the scheme premises neat and clean at all times.',
  'Change solar panel tilt/orientation only with at least three persons together.',
  'Submit a written application to the Department if work quality needs improvement.',
  'Take precautions to protect scheme equipment against theft.',
  'Run the solar pump for at least 10 minutes every alternate day even if irrigation is not required.',
];

const GENERAL_WUA_DOS = [
  'Maintain proper water-use, maintenance, and jalkar expense registers.',
  'Coordinate routine inspection, minor upkeep, and clean channels through the WUA.',
  'Communicate water-turn schedules clearly to all command-area members.',
];

const VERIFIED_DONTS = [
  'Never operate the pump barefoot.',
  'Never block sunlight or cast shade over the solar panels.',
  'Do not stay near the scheme during thunderstorms or lightning.',
  'Never run the pump dry without water.',
  'Never allow an untrained person to operate the pump.',
  'Do not touch or open internal parts of the pump or VFD without departmental permission.',
  'Never attempt unauthorised repairs; report any mechanical fault in writing to the Department.',
];

const GENERAL_WUA_DONTS = [
  'Do not create water-distribution disputes through unauthorised diversions.',
  'Do not divert collected water-charge funds to unrelated non-scheme expenses.',
  'Do not ignore minor leaks, silt blockages, or unusual operating sounds.',
];

const WHY_MAINTENANCE_POINTS = [
  { num: '1', title: 'Protecting Public Irrigation Assets', desc: 'Prevents premature deterioration of government-constructed schemes handed over to communities.' },
  { num: '2', title: 'Sustaining Reliable Water Supply', desc: 'Keeps pumps, pipes, and channels dependable during critical sowing and crop-growth periods.' },
  { num: '3', title: 'Reducing Avoidable Breakdowns', desc: 'Routine checks catch loose wires, silt, and seal wear before costly stoppages occur.' },
  { num: '4', title: 'Extending Useful Equipment Life', desc: 'Proper priming, alternate-day running, and shade-free panels preserve pumps and controllers.' },
  { num: '5', title: 'Supporting Fair Water Distribution', desc: 'Well-maintained channels deliver water evenly to tail-end and head-end farmers alike.' },
  { num: '6', title: 'Strengthening Community Ownership', desc: 'Turns participatory principles (contribution, shared responsibility, and ownership) into daily practice.' },
  { num: '7', title: 'Improving Financial Transparency', desc: 'Dedicated WUA bank accounts, registers, and audits build member confidence.' },
  { num: '8', title: 'Supporting Sustainable Agriculture', desc: 'Dependable minor irrigation supports multiple seasonal crops, horticulture, and allied livelihoods.' },
];

const EXPECTED_OUTCOMES = [
  'More reliable, safe day-to-day scheme operation',
  'Organised preventive inspection and cleaner irrigation premises',
  'Stronger coordination and trust among WUA members',
  'Transparent water-use, jalkar, and maintenance recordkeeping',
  'Prompt written reporting of electrical or mechanical faults',
  'Lower risk of avoidable dry-run or untrained-handling damage',
  'More equitable water-turn sharing across the command area',
  'Greater long-term sustainability of minor irrigation assets',
];

function openSmLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="sm-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#sm-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderSchemeMaintenanceArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc006 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-006');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc006?.id || 'wbadmip-scheme-maintenance-2p',
    title: 'About WBADMIP and Solar Minor Irrigation Scheme Maintenance (Jalpaiguri Division)',
    fileType: 'PDF',
    fileName: 'About WBADMIP and Scheme Maintenance.pdf',
    pageCount: 2,
    contentUrl: assetUrl('/assets/scheme-maintenance/About WBADMIP and Scheme Maintenance.pdf'),
    downloadUrl: assetUrl('/assets/scheme-maintenance/About WBADMIP and Scheme Maintenance.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article sm-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-sm-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-sm-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-sm-cat="project-scheme-info">Project &amp; Scheme Information</a>
          <span aria-hidden="true">/</span>
          <span>Minor Irrigation Scheme O&amp;M</span>
        </nav>
        <div class="ms-meta-text">WBADMIP Jalpaiguri (Agri-Irrigation) Division &bull; 2-Page IEC Material</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="sm-overview">
        <header class="ms-hero sm-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-sm-cat="wua-community-dev" style="text-decoration:none;">Primary Category: WUA &amp; Community Development</a>
            <a href="#library" class="badge badge--topic" data-sm-cat="project-scheme-info" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Secondary Category: Project &amp; Scheme Information</a>
            <span class="badge badge--ftype">Content Type: IEC Material / Operational &amp; Maintenance Guide</span>
            <span class="badge badge--lang">Activity: WUA Strengthening &amp; Scheme O&amp;M</span>
          </div>
          <h1 class="ms-hero__title">Minor Irrigation Scheme Operation &amp; Maintenance &ndash; A Practical Guide for Water User Associations</h1>
          <p class="ms-hero__subtitle sm-hero__subtitle">Understanding Water User Associations, Irrigation Systems and Sustainable Scheme Management</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Minor Irrigation</span>
            <span class="tag-chip">Water User Associations</span>
            <span class="tag-chip">Scheme Maintenance</span>
            <span class="tag-chip">Water Distribution</span>
            <span class="tag-chip">Pump Operation</span>
            <span class="tag-chip">Community Participation</span>
            <span class="tag-chip">Irrigation Management</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Source attribution and scope">
          <div class="notice-banner__content">
            <div>
              <strong>Source Attribution &amp; Scope:</strong> Grounded in the two-page Bengali IEC handbook issued by the <strong>Executive Engineer, Jalpaiguri (Agri-Irrigation) Division, WRI&amp;DD</strong> (<code>wbadmip-doc-006</code>). Scheme capacity figures (6 hectares) and solar-pump safety steps are preserved verbatim from this source rather than presented as universal engineering standards across every district; the infographic below is an educational visual guide, not an official print poster.
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Visual Guide (placed near top per Section 6) -->
      <section class="ms-section" id="sm-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Educational Visual Summary (Not an Official Original Publication)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide &ndash; Minor Irrigation Scheme Operation &amp; Maintenance</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Minor Irrigation Scheme Operation &amp; Maintenance &ndash; A Practical Guide for Water User Associations (WUAs)</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-sm-zoom="${assetUrl('/assets/scheme-maintenance/scheme-maintenance-infographic.jpg')}"
              data-sm-zoom-title="Minor Irrigation Scheme Operation & Maintenance – Visual Guide for WUAs"
              data-sm-zoom-cap="Educational visual summary covering six practical areas (Plan Together, Operate the System, Share Water Fairly, Maintain Regularly, Keep Records & Funds, Report & Repair) alongside shallow tubewell, low-lift/river lift, and pump dugwell illustrations. Follow approved technical instructions and departmental guidance for operation, repairs, and safety."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/scheme-maintenance/scheme-maintenance-infographic.jpg')}"
              alt="Educational infographic illustrating six practical O&M areas for Water User Associations and three minor irrigation scheme types"
              class="ms-clickable-img"
              data-sm-zoom="${assetUrl('/assets/scheme-maintenance/scheme-maintenance-infographic.jpg')}"
              data-sm-zoom-title="Minor Irrigation Scheme Operation & Maintenance – Visual Guide for WUAs"
              data-sm-zoom-cap="Educational visual summary covering six practical areas (Plan Together, Operate the System, Share Water Fairly, Maintain Regularly, Keep Records & Funds, Report & Repair) alongside shallow tubewell, low-lift/river lift, and pump dugwell illustrations. Follow approved technical instructions and departmental guidance for operation, repairs, and safety."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Summary:</strong> Highlights the six core WUA O&amp;M practices and scheme types. Note: the Bengali PDF table specifically expands <em>LDTW</em> as <em>Light Duty Tube Well Cluster</em> (৬ হেক্টর), while the visual illustration includes surface low-lift / river lift context alongside STWs and Pump Dugwells.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali IEC Material -->
      <section class="ms-section" id="sm-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Primary Source PDF (2 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali IEC Material</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">About WBADMIP and Scheme Maintenance.pdf (2 Pages &bull; Jalpaiguri Agri-Irrigation Division)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Page 1 presents the 10 Solar Pump Do&rsquo;s and 7 Don&rsquo;ts; Page 2 details participatory management, 6-hectare scheme capacities, asset handover, and jalkar rules.</p>
            </div>
            <a href="${assetUrl('/assets/scheme-maintenance/About WBADMIP and Scheme Maintenance.pdf')}" download="About WBADMIP and Scheme Maintenance.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="sm-pdf-viewer-host">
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
            <span class="dst-chapter-item__meta">From Portal Record wbadmip-doc-006</span>
          </summary>
          <div class="dst-chapter-item__body">
            <div class="wt-future-grid">
              <div class="ms-subblock sm-sub--green">
                <h4>Original Bengali Summary (বাংলা পাঠ)</h4>
                <p class="bn-text" style="margin-bottom:0.4rem;"><strong>পৃষ্ঠা ১ (সোলার পাম্প):</strong> ১০টি করণীয় (সপ্তাহে অন্তত একদিন ভেজা কাপড় ও লাঠিতে প্যানেল পরিষ্কার, রবারের চটি পরিধান, লুজ কানেকশন ও লাইন টেস্টার পরীক্ষা, প্রাইমার, আশপাশ পরিষ্কার, ৩ জনে প্যানেলের দিক বদল, একদিন অন্তর ১০ মিনিট চালানো) ও ৭টি বর্জনীয় (খালি পায়ে না চালানো, ছায়া না ফেলা, বজ্র-বিদ্যুতে দূরে থাকা, শুকনো না চালানো, আনাড়ি লোক দিয়ে না চালানো, অনুমতি ছাড়া পাম্প/ভিএফডি না খোলা, লিখিতভাবে ত্রুটি জানানো)।</p>
                <p class="bn-text" style="margin-bottom:0;"><strong>পৃষ্ঠা ২ (সমিতি ও প্রকল্প):</strong> সহভাগী অর্থ: অংশগ্রহণ, অংশীদারী ও মালিকানা বোধ। প্রকার ও ক্ষমতা: ১) স্বল্প ক্ষমতার নলকূপ-গুচ্ছাকার (LDTW) – ৬ হেক্টর, ২) অগভীর নলকূপ (STW) – ৬ হেক্টর, ৩) পাম্প চালিত পাতকুয়া (Pump Dugwell) – ৬ হেক্টর। জলকর অর্থ সমিতির ব্যাঙ্ক অ্যাকাউন্টে জমা রেখে কেবল প্রকল্পের রক্ষণাবেক্ষণ ও উন্নয়নে ব্যয় এবং হিসাব পরীক্ষা বাধ্যতামূলক।</p>
              </div>
              <div class="ms-subblock sm-sub--blue">
                <h4>English Reference Summary</h4>
                <p style="margin-bottom:0.4rem;"><strong>Page 1 &ndash; Solar Pump O&amp;M:</strong> Covers 10 mandatory Do&rsquo;s (weekly panel cleaning, rubber footwear, wire/leak checks, motor priming, site cleanliness, 3-person panel tilt adjustment, alternate-day 10-min run) and 7 Don&rsquo;ts (no barefoot use, no shading, avoid lightning, no dry run, no untrained operator, no unauthorised pump/VFD tampering, written fault reporting).</p>
                <p style="margin-bottom:0;"><strong>Page 2 &ndash; Participatory Irrigation &amp; Governance:</strong> Defines participatory management (contribution, partnership, ownership), lists three 6-hectare minor irrigation types (LDTW Cluster, STW, Pump Dugwell), and outlines WUA handover, dedicated bank deposit of water charges (<em>jalkar</em>), strict O&amp;M spending, and mandatory audit.</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      <!-- 4. Understanding Minor Irrigation Schemes -->
      <section class="ms-section" id="sm-understanding">
        <h2 class="ms-section__heading">4. Understanding Minor Irrigation Schemes</h2>
        <div class="ms-activity-card smc-section-card sm-card--green">
          <p>
            A <strong>minor irrigation scheme</strong> uses small-scale water-lifting and conveyance assets (such as tubewells, dugwells, pumps, and distribution channels) to bring dependable irrigation water to local farm clusters. Reliable water access lets farmers move from single rainfed harvests toward diversified multi-cropping, horticulture, and allied livelihoods.
          </p>
          <p style="margin-bottom:0;">
            However, public infrastructure remains productive only when paired with disciplined <strong>operation, maintenance, and community ownership</strong>. As Page 2 of the Jalpaiguri leaflet explains, participatory management rests on three pillars: <strong>Contribution (অংশগ্রহণ)</strong>, <strong>Shared Partnership (অংশীদারী)</strong>, and a <strong>Sense of Ownership (মালিকানা বোধ)</strong> among Water User Association members.
          </p>
        </div>
      </section>

      <!-- 5. Types of Schemes -->
      <section class="ms-section" id="sm-types">
        <h2 class="ms-section__heading">5. Types of Schemes</h2>
        <p class="ms-section__lead">
          Minor irrigation scheme types and source-specific command areas verified from Page 2 of the Bengali IEC material (explicitly presented as source figures, not universal design standards):
        </p>
        <div class="wt-future-grid" style="margin-bottom:1rem;">
          ${SCHEME_TYPES_CARDS.map(
            (sc) => `
            <div class="ms-subblock sm-sub--blue">
              <h4>${escapeHtml(sc.name)}</h4>
              <p class="bn-text" style="font-size:0.86rem;color:#245C36;margin-bottom:0.35rem;"><strong>Bengali Source Term:</strong> ${escapeHtml(sc.bnLabel)} &bull; <strong>Listed Capacity:</strong> ${escapeHtml(sc.capacity)}</p>
              <p style="margin:0;">${escapeHtml(sc.desc)}</p>
            </div>
          `
          ).join('')}
        </div>

        <div class="table-wrap">
          <table class="data-table smc-table">
            <thead>
              <tr>
                <th>Verified Bengali Entry (Page 2)</th>
                <th>Technical Expansion / Scheme Type</th>
                <th>Source-Listed Capacity</th>
              </tr>
            </thead>
            <tbody>
              ${CAPACITY_TABLE_ROWS.map(
                (r) => `
                <tr>
                  <td class="bn-text">${escapeHtml(r.bnName)}</td>
                  <td><strong>${escapeHtml(r.enName)}</strong></td>
                  <td>${escapeHtml(r.area)}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 6. Role of Water User Associations -->
      <section class="ms-section" id="sm-wua-role">
        <h2 class="ms-section__heading">6. Role of Water User Associations</h2>
        <div class="ms-activity-card smc-section-card sm-card--blue">
          <p>
            Under WBADMIP’s handover rules described in the Bengali source, government minor irrigation assets are entrusted to the registered Water User Association for operation, maintenance, and day-to-day governance:
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${WUA_ROLES.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 7. Scheme Operation – Step by Step -->
      <section class="ms-section" id="sm-steps">
        <h2 class="ms-section__heading">7. Scheme Operation &ndash; Step by Step</h2>
        <div class="ms-activities-list">
          ${OPERATION_STEPS.map(
            (st) => `
            <article class="ms-activity-card smc-section-card sm-card--green">
              <h3 class="smc-subheading">${escapeHtml(st.title)}</h3>
              <p style="margin:0;">${escapeHtml(st.desc)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 8. Do's and Don'ts -->
      <section class="ms-section" id="sm-dos-donts">
        <h2 class="ms-section__heading">8. Do&rsquo;s and Don&rsquo;ts for Scheme Maintenance</h2>
        <p class="ms-section__lead">
          Separated cleanly between direct translations of the 10 Do&rsquo;s &amp; 7 Don&rsquo;ts printed on Page 1 of the Bengali solar-pump leaflet and complementary WUA governance practices:
        </p>
        <div class="wt-future-grid">
          <div class="ms-activity-card smc-section-card" style="border-left:4px solid #2E7D32;">
            <h3 class="smc-subheading" style="color:#245C36;">Do&rsquo;s (কি করবেন)</h3>
            <p style="font-size:0.85rem;font-weight:600;color:#245C36;margin-bottom:0.4rem;">Direct from Bengali Page 1 (Solar Pump &amp; Site Care):</p>
            <ol class="smc-list" style="margin-bottom:0.75rem;">
              ${VERIFIED_DOS.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ol>
            <p style="font-size:0.85rem;font-weight:600;color:#173F68;margin-bottom:0.4rem;">WUA Governance Coordination (Page 2 Context):</p>
            <ul class="smc-list" style="margin-bottom:0;">
              ${GENERAL_WUA_DOS.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>

          <div class="ms-activity-card smc-section-card" style="border-left:4px solid #C62828;background:#FFFDFD;">
            <h3 class="smc-subheading" style="color:#9B1C1C;">Don&rsquo;ts (কি করবেন না)</h3>
            <p style="font-size:0.85rem;font-weight:600;color:#9B1C1C;margin-bottom:0.4rem;">Direct from Bengali Page 1 (Solar Pump &amp; Safety):</p>
            <ol class="smc-list" style="margin-bottom:0.75rem;">
              ${VERIFIED_DONTS.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ol>
            <p style="font-size:0.85rem;font-weight:600;color:#173F68;margin-bottom:0.4rem;">WUA Governance Safeguards (Page 2 Context):</p>
            <ul class="smc-list" style="margin-bottom:0;">
              ${GENERAL_WUA_DONTS.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 9. Why Maintenance Matters & Community Participation -->
      <section class="ms-section" id="sm-why-matters">
        <h2 class="ms-section__heading">9. Why Maintenance Matters</h2>
        <div class="ms-outcomes-grid" style="margin-bottom:1.1rem;">
          ${WHY_MAINTENANCE_POINTS.map(
            (pt) => `
            <div class="ms-outcome-item">
              <h4>${escapeHtml(pt.num)}. ${escapeHtml(pt.title)}</h4>
              <p>${escapeHtml(pt.desc)}</p>
            </div>
          `
          ).join('')}
        </div>

        <div class="ms-activity-card smc-section-card sm-card--blue" id="sm-community-participation">
          <h3 class="smc-subheading">Community Participation and Shared Responsibility</h3>
          <p class="dst-chain-pill">
            <strong>Central Message:</strong> A minor irrigation scheme is sustainable when infrastructure, responsible operation and community participation work together.
          </p>
          <p style="margin-bottom:0;">
            Through active Water User Associations, farmers share decisions over seasonal crop planning, pump operating schedules, water-turn equity, routine cleaning and maintenance checks, transparent <em>jalkar</em> contributions, prompt fault reporting, and joint oversight—keeping shared irrigation infrastructure dependable year after year.
          </p>
        </div>
      </section>

      <!-- 10. Expected Outcomes -->
      <section class="ms-section" id="sm-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">10. Expected Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below represent <strong>potential operational and governance benefits</strong> rather than measured scheme-by-scheme performance statistics:
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${EXPECTED_OUTCOMES.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 11. Related Knowledge Resources -->
      <section class="ms-section" id="sm-resources">
        <h2 class="ms-section__heading">11. Related Knowledge Resources</h2>
        <p class="ms-section__lead">
          Connected under existing <strong>WUA &amp; Community Development</strong> and <strong>Project &amp; Scheme Information</strong> activities:
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Scheme O&amp;M &amp; Project Information</h3>
            <div class="ms-related-chips">
              ${
                doc006
                  ? `<a href="/#document/${encodeURIComponent(doc006.id)}" class="ms-resource-chip" data-sm-doc="${escapeHtml(doc006.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc006.title)}</span>
                    </a>`
                  : ''
              }
              ${
                findByLegacy('wbadmip-doc-001')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-001').id)}" class="ms-resource-chip" data-sm-doc="${escapeHtml(findByLegacy('wbadmip-doc-001').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-001').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-sm-cat="project-scheme-info">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Project &amp; Scheme Information Resources</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>WUA &amp; Community Development Guides</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-sm-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
              <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" data-sm-route="wua-corpus-fund">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Sources of WUA Corpus Fund Development</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-sm-route="wua-transparency">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-sm-cat="wua-community-dev">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All WUA &amp; Community Development Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#sm-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-sm-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-sm-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-sm-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-sm-cat') });
    });
  });

  containerEl.querySelectorAll('[data-sm-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openSmLightbox(
        el.getAttribute('data-sm-zoom'),
        el.getAttribute('data-sm-zoom-title'),
        el.getAttribute('data-sm-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-sm-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-sm-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-sm-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-sm-route');
      if (r === 'wua-roles') actions.navigateToWuaRoles();
      else if (r === 'wua-corpus-fund') actions.navigateToWuaCorpusFund();
      else if (r === 'wua-transparency') actions.navigateToWuaTransparency();
    });
  });
}
