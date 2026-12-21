/**
 * External Technical Reference — Dam Safety: From Statute to Evacuation (Table of Contents)
 * -----------------------------------------------------------------------------------------
 * Structured educational introduction grounded strictly in the uploaded 14-page Table of
 * Contents PDF: "Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf" (book ToC
 * pages xviii–xxxi).
 *
 * IMPORTANT SOURCE LIMITATION:
 * Only the 14-page Table of Contents is available; the full book is NOT provided. This module
 * uses only verified chapter headings, sub-sections, and appendix titles visible in the
 * uploaded PDF and explicitly avoids inventing authors, publisher, publication year,
 * study findings, numbers, or legal conclusions.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const SUBJECT_CHAIN = [
  { step: '1', label: 'Legal Framework', note: 'Statute, duties & accountability (Part I)' },
  { step: '2', label: 'Hydrological Assessment', note: 'Rainfall, catchment & inflow (Part II)' },
  { step: '3', label: 'Failure Scenarios', note: 'Mechanisms & breach parameters (Part III)' },
  { step: '4', label: 'Hydraulic Modelling', note: 'Terrain, 1D/2D flow & QA checks (Part IV)' },
  { step: '5', label: 'Hazard & Exposure', note: 'Depth, velocity, GIS & PCI (Part V)' },
  { step: '6', label: 'Emergency Action & Evacuation', note: 'Warning, routes & shelters (Part VI)' },
];

const PARTS_SUMMARY = [
  {
    part: 'Part I',
    title: 'Dam Safety Context and Public Purpose',
    chapters: 'Chapter 1 (pp. 1–32)',
    note: 'Dam safety as a public-safety system, Dam Safety Act 2021, historical failures, DBA–PCI–EAP roles, and tiered analysis.',
  },
  {
    part: 'Part II',
    title: 'Hydrological Loading',
    chapters: 'Chapter 2 (pp. 34–129)',
    note: 'Design rainfall to reservoir inflow, design-flood categories, catchment DEM mapping, SUH, verification, and climate stress testing.',
  },
  {
    part: 'Part III',
    title: 'Failure Physics and Scenario Design',
    chapters: 'Chapters 3–5 (pp. 135–276)',
    note: 'Dam systems and mechanisms, credible failure/release scenario design, and breach/structural-opening parameter estimation.',
  },
  {
    part: 'Part IV',
    title: 'Hydraulic Representation and Computation',
    chapters: 'Chapters 6–9 (pp. 278–397)',
    note: 'Terrain/roughness/spillways, 1D/2D hydraulic equations, model build/audit sequence, verification, sensitivity, and uncertainty.',
  },
  {
    part: 'Part V',
    title: 'Consequences and Classification',
    chapters: 'Chapters 10–11 (pp. 400–452)',
    note: 'Depth, velocity, arrival time, inundation mapping, exposure overlay, Potential Consequences Index (PCI), and hazard classification.',
  },
  {
    part: 'Part VI',
    title: 'Emergency Action and Integrated Practice',
    chapters: 'Chapters 12–13 (pp. 455–509)*',
    note: 'EAP warning, route screening, shelters, evacuation clearance (Ch. 12), integrated reporting & reproducibility (Ch. 13); followed in ToC by Ch. 14 Auditing and Ch. 15 GPU/Ensemble DBA.',
  },
];

const CHAPTER_DETAILS = [
  {
    code: 'Front Matter',
    title: 'Foreword, Preface, About This Book, Scope and Limits, Notation Conventions',
    pages: 'pp. i–xiii',
    part: 'Front Matter',
    topics: [
      'Foreword, Message from the President of ICOLD, and Preface.',
      'About This Book: Source use and attribution, How to use this book, Common evidence language, and The chain of reasoning.',
      'Scope and Limits, and Notation Conventions.',
    ],
  },
  {
    code: 'Chapter 1',
    title: 'Dam Safety as a Public-Safety System',
    pages: 'pp. 2–32',
    part: 'Part I',
    topics: [
      'Dam safety in public administration and engineering practice; from legal duty to protective action.',
      'Evolution of India’s dam-safety framework and purpose, scope, coverage, life-cycle obligations, institutions, and five-year duties under the Dam Safety Act, 2021.',
      'Lessons from historical failures, failure photographs, Indian and international mechanism records, and rules for statistical interpretation.',
      'How Dam-Break Analysis (DBA), Potential Consequences Index (PCI), and Emergency Action Plans (EAP) fit together (absolute vs. incremental consequences), tiered DBA, and connected evidence life cycle.',
    ],
  },
  {
    code: 'Chapter 2',
    title: 'From Design Rainfall to Reservoir Inflow',
    pages: 'pp. 35–129',
    part: 'Part II',
    topics: [
      'Physical chain from rainfall to inflow, Standard Project Flood (SPF), nomenclature/units, and source authority for inputs.',
      'Design-flood categories (small, intermediate, large) and CWC hazard-based selection.',
      'CWC–IMD Atlas grid, storm transposition, rainfall losses, baseflow, mini/micro and intercepted catchments.',
      'Catchment DEM mapping, equivalent stream slope, drainage maps, statistical PMP, 100-year frequency analysis, regional Synthetic Unit Hydrograph (SUH), verification/volume closure, SSP climate stress testing, and hydraulic-model boundary preparation.',
    ],
  },
  {
    code: 'Chapter 3',
    title: 'Dam Systems and How They Fail',
    pages: 'pp. 136–173',
    part: 'Part III',
    topics: [
      'Routing reservoir inflow into loading histories (hydrostatic pressure, seepage, pore pressure, uplift, sliding, overturning, slope response).',
      'Tracing causal stories across every water-retaining component before picking model geometry.',
      'Embankment failure mechanisms (overtopping erosion, internal erosion and piping, slope and foundation instability) vs. concrete/masonry mechanisms (sliding, overturning, foundation, gates/spillways/outlets).',
      'Composite dams, saddle dams, and auxiliary bunds.',
    ],
  },
  {
    code: 'Chapter 4',
    title: 'Building Credible Failure and Release Scenarios',
    pages: 'pp. 176–210',
    part: 'Part III',
    topics: [
      'Six-part scenario specification, fair-weather vs. extreme-flood loading conditions, minimum scenario set, and dynamic routing screen.',
      'No-failure comparators for isolating incremental failure effects.',
      'Scenario families by dam system (ungated/gated embankment, concrete/masonry, composite, saddle dams, cascading reservoirs).',
      'Single and multiple structural openings, prescribed vs. conditional triggers, stable identifiers, and complete scenario records.',
    ],
  },
  {
    code: 'Chapter 5',
    title: 'Breach and Structural-Opening Parameter Estimation',
    pages: 'pp. 213–276',
    part: 'Part III',
    topics: [
      'Trapezoidal breach anatomy, regression vs. physically based families, and CWC/CDSO screening relations (Froehlich 2017a/2017b).',
      'Independent comparison methods visible in ToC: Froehlich (2008), MacDonald & Langridge-Monopolis (1984), Von Thun & Gillette (1990), and Xu & Zhang (2009).',
      'Masonry whole-bay quantisation, composite dams, hydraulic coefficient documentation, and peak-discharge reasonableness checks.',
      'Magnitude of predictive uncertainty, sensitivity design, and comparative worked examples.',
    ],
  },
  {
    code: 'Chapter 6',
    title: 'Terrain, Roughness, Structures, and Computational Domain',
    pages: 'pp. 279–317',
    part: 'Part IV',
    topics: [
      'Coordinate reference systems, vertical datums, digital terrain/surface models, and hydraulic terrain conditioning.',
      'River, reservoir, and dam geometry; spatial roughness sensitivity and hazard-class invariance.',
      'Linear controls, gated/ungated spillway types, discharge coefficients, and rating-error propagation.',
      'Computational domain extent, boundaries, mesh resolution, breaklines, refinement, initial wetness, and spatial QA.',
    ],
  },
  {
    code: 'Chapter 7',
    title: 'Hydraulic Processes, Governing Equations, and Numerical Methods',
    pages: 'pp. 320–342',
    part: 'Part IV',
    topics: [
      'Depth-averaged flow equations, momentum conservation vs. diffusion-wave approximation, and 1D/2D representations.',
      'Finite-volume interpretation, Eulerian and Eulerian–Lagrangian advection, and Courant condition (joint grid/time-step testing).',
      'Wetting, drying, negative-value control, friction and turbulence, rapidly changing openings, and solver method-selection limits.',
    ],
  },
  {
    code: 'Chapter 8',
    title: 'Building, Running, and Inspecting the Hydraulic Model',
    pages: 'pp. 345–369',
    part: 'Part IV',
    topics: [
      'Eight-step model build sequence from source identity and spatial foundation to unsteady operational rules and computational plans.',
      'Auditing received models, identifying major vs. minor changes, pre-computation checks, and diagnostic short trial runs.',
      'Silent solver overrides/fallbacks, production execution, HEC-RAS 7.0 realisation, opening maps, and connection hydrographs.',
    ],
  },
  {
    code: 'Chapter 9',
    title: 'Computational Reliability, Verification, and Uncertainty',
    pages: 'pp. 372–397',
    part: 'Part IV',
    topics: [
      'Distinguishing verification, validation, and calibration, including verification without historical failure data.',
      'Run completion, recession closure, volume accounting, error tracking through time, and isolated-extreme diagnostics.',
      'Two-mesh and three-mesh grid/time-step sensitivity, parameter/model-form uncertainty, parallel reproducibility, and acceptance/rejection criteria.',
    ],
  },
  {
    code: 'Chapter 10',
    title: 'Hydraulic Outcomes, Hazard Mapping, and Exposure',
    pages: 'pp. 401–422',
    part: 'Part V',
    topics: [
      'Depth, elevation, flow velocity, international combined-hazard thresholds, arrival-time clock origin, duration, and recession.',
      'Cross-valley section hydrographs, critical-location discharge registers, downstream peaks, and non-simultaneity of maximum fields.',
      'No-failure baselines and incremental effects, GIS exposure overlay, threshold sensitivity reporting, map design/legends, and scenario ranking.',
    ],
  },
  {
    code: 'Chapter 11',
    title: 'Potential Consequences Index and Hazard Classification',
    pages: 'pp. 426–452',
    part: 'Part V',
    topics: [
      'Regulatory hierarchy, three classification concepts, scenario basis, and flood-hazard severity inputs.',
      'PCI structure: capital value (dam-height and project-benefits indices), potential loss of life (incremental-PAR and critical-arrival-time indices), property-damage index, and environmental/cultural impact.',
      'Statutory class assignment, bounded proxies when inputs are missing, and evidence/calculation sheets.',
    ],
  },
  {
    code: 'Chapter 12',
    title: 'Emergency Action Planning, Warning, and Evacuation',
    pages: 'pp. 456–481',
    part: 'Part VI',
    topics: [
      'Governing emergency-planning scenarios, progressive emergency levels, initiating conditions, and notification architecture.',
      'Warning time vs. flood-wave arrival time, evacuation demand, and empirical relationships between warning lead time and fatality risk.',
      'Depth-, velocity-, and time-aware route screening on road network graphs, destination admissibility, shelters/safe areas, and clearance time.',
      'Scenario-specific action tables, institutional roles and resources, periodic exercises, and accessible pre-emergency public engagement.',
    ],
  },
  {
    code: 'Chapter 13',
    title: 'Integrated Reporting, Review, and Reproducibility',
    pages: 'pp. 484–509',
    part: 'Part VI',
    topics: [
      'Unified scenario index, five data classes, report set alignment, common terminology, units, and map conventions.',
      'Portable model packages, versioning and immutable releases, errata/corrections, distribution control, and archival readability.',
      'Cross-report reconciliation, reproduction testing, and multi-dam portfolio QA controls (automated consistency checks and fail-fast builds).',
    ],
  },
  {
    code: 'Chapter 14',
    title: 'Auditing Dam Safety: A Guide and Checklist',
    pages: 'pp. 513–544',
    part: 'Part VI (ToC extension)',
    topics: [
      'Listed on ToC p. xxviii: audit purpose, statutory institutional roles under the Dam Safety Act 2021 (national bodies, State bodies, owners), and calendar of duties.',
      'Auditing design flood/revised hydrology, DBA, inundation maps, EAP, hazard classification, field site visits, satellite/GIS checks, and structured audit checklist.',
    ],
  },
  {
    code: 'Chapter 15',
    title: 'GPU-Accelerated and Ensemble-Scale Dam-Break Analysis',
    pages: 'pp. 575–596',
    part: 'Part VI (ToC extension)',
    topics: [
      'Listed on ToC p. xxix: multi-scenario uncertainty vs. deterministic single runs, GPU 2D shallow-water architecture, and regulatory solver parity/sanity gates.',
      'Real-failure hindcast benchmarks (Teton Dam 1976; Wadi Derna 2023), quasi-Monte Carlo ensembles, hazard-class flip risk, and probabilistic arrival/warning shortfall.',
    ],
  },
];

const APPENDICES_LIST = [
  {
    code: 'Appendix A',
    title: 'Minimum Data Dictionary and Evidence Fields',
    pages: 'pp. 599–601',
    desc: 'Defines minimum fields for common project information (A.1), hydrology (A.2), scenarios and breach parameters (A.3), and runs, outcomes, consequences, and EAPs (A.4).',
  },
  {
    code: 'Appendix B',
    title: 'Equation and Parameter Register',
    pages: 'pp. 603–613',
    desc: 'Documents standard notation and units (B.2), the parameter/equation register (B.3), and screening values used when project-specific data are absent (B.4).',
  },
  {
    code: 'Appendix C',
    title: 'Report, Table, Figure, and Map Specification',
    pages: 'pp. 616–618',
    desc: 'Standardises front matter, revised hydrology, DBA, PCI/HPC, and EAP reports, map and figure conventions, and machine-readable companion outputs.',
  },
  {
    code: 'Appendix D',
    title: 'End-to-End Review Checklist',
    pages: 'pp. 619–624',
    desc: 'Structured review gates covering intake and hydrology (D.1), scenario/breach definition (D.2), spatial/numerical model (D.3), run QA (D.4), outcomes/PCI/EAP (D.5), and release (D.6).',
  },
  {
    code: 'Appendix E',
    title: 'Abbreviations and Glossary',
    pages: 'pp. 626–629',
    desc: 'Standard abbreviations and Glossary of Technical Terms supporting consistent communication across engineering, regulatory, and disaster-management teams.',
  },
  {
    code: 'Appendix F',
    title: 'Worked Dam-Break Analysis',
    pages: 'pp. 635–647',
    desc: 'Step-by-step worked example from source facts and scenario index through breach calculation, masonry spillway branch, model smoke test, volume conservation, sensitivity, exposure, and release record.',
  },
  {
    code: 'Appendix G',
    title: 'Dam-Safety Report Templates',
    pages: 'pp. 649–664',
    desc: 'Standard templates for the source data package, DBA report, EAP report, hazard-potential/PCI report, calculation QA workbook, public-facing language rules, and publication QC checklist.',
  },
  {
    code: 'Appendix H',
    title: 'Back-Analysis of an Observed Failure',
    pages: 'pp. 666–673',
    desc: 'Also visible on ToC p. xxx: Teton back-analysis comparisons, fitted vs. derived reliability, peak outflow, formation-time notes, and ensemble checks across 23 verified failures.',
  },
];

const WHY_MATTERS_ITEMS = [
  { num: '1', title: 'Connecting Statutory Duties with Engineering Practice', desc: 'Shows how legal obligations under instruments such as India’s Dam Safety Act, 2021 link directly to technical studies, periodic reviews, and accountable documentation.' },
  { num: '2', title: 'Understanding Rainfall, Catchments & Reservoir Inflow', desc: 'Traces how meteorological design storms, catchment slopes, losses, and unit hydrographs combine into reservoir inflow loading.' },
  { num: '3', title: 'Identifying Plausible Failure Mechanisms & Scenarios', desc: 'Explains why dam components (embankments, concrete/masonry sections, spillways, gates, saddle bunds) require distinct failure-mode screening and no-failure baselines.' },
  { num: '4', title: 'Building, Verifying & Auditing Hydraulic Models', desc: 'Emphasises terrain conditioning, coordinate/datum consistency, volume accounting, grid/time-step checks, and documented acceptance or rejection gates.' },
  { num: '5', title: 'Translating Hydraulics into Flood Hazard & Exposure', desc: 'Distinguishes physical flood characteristics (depth, velocity, arrival time) from downstream settlement exposure and potential consequences via GIS.' },
  { num: '6', title: 'Connecting Technical Assessments to Emergency Action', desc: 'Links simulated wave arrival times, depth/velocity route screening, and safe shelter capacity directly to warning chains and evacuation clearance planning.' },
  { num: '7', title: 'Maintaining Evidence, Traceability & Reproducibility', desc: 'Reinforces consistent units, immutable releases, portable model packages, review checklists, and cross-report consistency for long-term institutional custody.' },
  { num: '8', title: 'Bridging Engineering Authorities & Emergency Responders', desc: 'Promotes shared terminology, public-facing clarity, and joint preparedness exercises between dam owners, regulators, and local disaster-management agencies.' },
];

function openDstLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="dst-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#dst-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderDamSafetyTocArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const tocDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-001');
  const mainPaperDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-002');
  const suppDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-003');

  const pdfRecord = {
    id: tocDoc?.id || 'external-dam-safety-toc-14p',
    title: 'Dam Safety: From Statute to Evacuation (Table of Contents Only – 14 Pages)',
    fileType: 'PDF',
    fileName: 'Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf',
    pageCount: 14,
    contentUrl: assetUrl('/assets/dam-safety-toc/Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf'),
    downloadUrl: assetUrl('/assets/dam-safety-toc/Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article dst-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-dst-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-dst-hash="#library">External Research &amp; References</a>
          <span aria-hidden="true">/</span>
          <span>Dam Safety: From Statute to Evacuation</span>
        </nav>
        <div class="ms-meta-text">Table of Contents Only &bull; 14 Pages</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="dst-overview">
        <header class="ms-hero dst-hero">
          <div class="ms-hero__badges">
            <span class="badge badge--topic">Category: External Research &amp; Technical References</span>
            <span class="badge badge--ftype">Content Type: Technical Reference &ndash; Book / Table of Contents</span>
            <span class="badge badge--lang">Source Status: Table of Contents Available &ndash; Full Book Not Provided</span>
          </div>
          <h1 class="ms-hero__title">Dam Safety: From Statute to Evacuation</h1>
          <p class="ms-hero__subtitle dst-hero__subtitle">Connecting Engineering Evidence, Public Safety and Emergency Preparedness</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Dam Safety</span>
            <span class="tag-chip">Dam Safety Act, 2021</span>
            <span class="tag-chip">Hydrological Assessment</span>
            <span class="tag-chip">Dam-Break Analysis</span>
            <span class="tag-chip">Failure Scenario Assessment</span>
            <span class="tag-chip">Hydraulic Modelling</span>
            <span class="tag-chip">Flood Hazard Mapping</span>
            <span class="tag-chip">GIS and Terrain Analysis</span>
            <span class="tag-chip">Population Exposure</span>
            <span class="tag-chip">Emergency Action Plans</span>
            <span class="tag-chip">Warning and Evacuation</span>
            <span class="tag-chip">Disaster Preparedness</span>
          </div>
        </header>

        <div class="pq-safety-banner" style="margin-top:1rem;" role="note" aria-label="Source availability and limitations">
          <div class="pq-safety-banner__title">1. Resource Overview &amp; Source Limitation Notice</div>
          <p>
            <strong>Source File:</strong> <code>Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf</code> &bull;
            <strong>Source Status:</strong> <strong>Table of Contents Available &ndash; Full Book Not Provided (14 Pages, ToC pp. xviii&ndash;xxxi).</strong>
          </p>
          <p>
            This resource introduces the scope, chapter structure, and technical workflow of the book based <strong>exclusively on its verified 14-page Table of Contents</strong>. The full manuscript is not uploaded in this portal; accordingly, this page does <em>not</em> present a complete book download, and no author names, publisher details, publication year, empirical study findings, or site-specific engineering recommendations have been assumed or invented.
          </p>
          <p style="margin-bottom:0;">
            <strong>Relationship with WBADMIP:</strong> Held strictly under <strong>External Research &amp; Technical References</strong> as background educational reference on dam safety, hydrology, GIS, and disaster preparedness. It was not produced under WBADMIP and does not represent official WBADMIP policy, implementation outcomes, or approved engineering standards.
          </p>
        </div>
      </section>

      <!-- 2. Original Table of Contents -->
      <section class="ms-section" id="dst-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Source Index Document (Table of Contents Only &ndash; Full Book Not Provided)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Table of Contents</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf (14 Pages)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Status: Index / Table of Contents only &bull; Use controls below to scroll continuously, zoom, navigate pages, open fullscreen, or download.</p>
            </div>
            <a href="${assetUrl('/assets/dam-safety-toc/Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf')}" download="Dam_Safety_From_Statute_to_Evacuation_Table_of_Contents.pdf" class="btn btn--secondary btn--sm">Download Table of Contents PDF</a>
          </div>
          <div id="dst-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 14-page Table of Contents PDF&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Visual Guide -->
      <section class="ms-section" id="dst-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Conceptual Educational Overview (Not an Official Assessment, Flood Map, or Evacuation Plan)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Dam Safety: From Statute to Evacuation &ndash; Connecting Engineering Evidence, Public Safety and Emergency Preparedness</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-dst-zoom="${assetUrl('/assets/dam-safety-toc/dam-safety-toc-infographic.jpg')}"
              data-dst-zoom-title="Visual Guide (Conceptual) — Dam Safety: From Statute to Evacuation"
              data-dst-zoom-cap="Conceptual overview of the book's six knowledge areas and supporting tools based strictly on its Table of Contents. It is an educational visual guide—not an official dam assessment, flood map, or evacuation plan."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/dam-safety-toc/dam-safety-toc-infographic.jpg')}"
              alt="Conceptual educational infographic introducing the six major knowledge areas and supporting tools in Dam Safety: From Statute to Evacuation"
              class="ms-clickable-img"
              data-dst-zoom="${assetUrl('/assets/dam-safety-toc/dam-safety-toc-infographic.jpg')}"
              data-dst-zoom-title="Visual Guide (Conceptual) — Dam Safety: From Statute to Evacuation"
              data-dst-zoom-cap="Conceptual overview of the book's six knowledge areas and supporting tools based strictly on its Table of Contents. It is an educational visual guide—not an official dam assessment, flood map, or evacuation plan."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Conceptual Overview Only:</strong> Summarises the six knowledge areas and supporting reference tools listed in the uploaded Table of Contents, showing the progression from source data and engineering analysis to hazard mapping, consequence assessment, Emergency Action Plans, and preparedness. It is not an official dam assessment, flood map, evacuation plan, or engineering output.
          </figcaption>
        </figure>
      </section>

      <!-- 4. Understanding the Subject -->
      <section class="ms-section" id="dst-subject">
        <h2 class="ms-section__heading">4. Understanding the Subject</h2>
        <div class="ms-activity-card smc-section-card">
          <p>
            Dam safety spans far more than structural design checks. As structured across the six parts of <em>Dam Safety: From Statute to Evacuation</em>, protecting downstream communities involves an end-to-end chain connecting statutory mandates, hydrological inputs, physical failure mechanics, hydraulic computation, consequence evaluation, and community evacuation planning:
          </p>
          <div class="ms-synergy-grid" style="margin:0.85rem 0;">
            ${SUBJECT_CHAIN.map(
              (s) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(s.step)}. ${escapeHtml(s.label)}</div>
                <p>${escapeHtml(s.note)}</p>
              </div>
            `
            ).join('')}
          </div>
          <p style="margin-bottom:0;">
            Notice in the Table of Contents that the Front Matter explicitly sets out a <em>Common evidence language</em> and <em>The chain of reasoning</em> (p. viii), while Chapter 1 closes with <em>A connected evidence life cycle</em> (p. 29). The explanatory notes below distinguish between general educational context and specific topics confirmed by the uploaded chapter headings, since the underlying book chapters are not attached.
          </p>
        </div>
      </section>

      <!-- 5. Six Knowledge Areas -->
      <section class="ms-section" id="dst-six-areas">
        <h2 class="ms-section__heading">5. Six Knowledge Areas</h2>
        <p class="ms-section__lead">
          Educational synthesis of the six core subject areas mapped across Parts I–VI of the uploaded Table of Contents:
        </p>

        <div class="ms-toc-strip" aria-label="Jump to knowledge area">
          <a href="#dst-area-1" class="ms-toc-pill" data-dst-scroll="dst-area-1"><span>01</span><span>Legal &amp; Institutional</span></a>
          <a href="#dst-area-2" class="ms-toc-pill" data-dst-scroll="dst-area-2"><span>02</span><span>Hydrology</span></a>
          <a href="#dst-area-3" class="ms-toc-pill" data-dst-scroll="dst-area-3"><span>03</span><span>Failure &amp; Scenarios</span></a>
          <a href="#dst-area-4" class="ms-toc-pill" data-dst-scroll="dst-area-4"><span>04</span><span>Hydraulic Modelling</span></a>
          <a href="#dst-area-5" class="ms-toc-pill" data-dst-scroll="dst-area-5"><span>05</span><span>Hazard &amp; Exposure</span></a>
          <a href="#dst-area-6" class="ms-toc-pill" data-dst-scroll="dst-area-6"><span>06</span><span>EAP &amp; Evacuation</span></a>
          <a href="#dst-book-structure" class="ms-toc-pill" data-dst-scroll="dst-book-structure"><span>Parts</span><span>Chapters &amp; Appendices</span></a>
        </div>

        <div class="ms-activities-list">
          <!-- Section 1 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--green" id="dst-area-1">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part I &ndash; Dam Safety Context and Public Purpose, Chapter 1</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 1: Legal and Institutional Framework</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Dam safety is framed as a public-safety system combining engineering practice with statutory accountability, documented responsibilities, regular review, and community protection—not merely a set of isolated structural calculations.
            </p>
            <ul class="smc-list">
              <li><strong>India’s statutory evolution &amp; Dam Safety Act, 2021:</strong> Chapter 1 headings cover the evolution of India’s dam-safety framework, the purpose, extent, commencement, coverage, and defined terms of the Dam Safety Act, 2021, life-cycle safety obligations, five-year duties, and connected institutions.</li>
              <li><strong>Historical failures as evidence:</strong> Examines why failure arises from a chain of conditions, how failure photographs preserve physical evidence, and rules for responsibly interpreting Indian and international failure records alongside satellite views.</li>
              <li><strong>DBA, PCI &amp; EAP linkage:</strong> Explains how Dam-Break Analysis (DBA), the Potential Consequences Index (PCI), and Emergency Action Plans (EAPs) fit together as <em>Three products, four questions</em>, distinguishing absolute vs. incremental consequences.</li>
              <li><strong>Tiered DBA &amp; evidence management:</strong> Introduces proportional analysis (what Tier 1 must still achieve, what distinguishes Tier 3, and when to upgrade) alongside a connected evidence life cycle.</li>
            </ul>
            <p class="section-subtitle" style="margin:0.5rem 0 0;font-size:0.86rem;">
              <em>Educational Note:</em> Summaries here describe topics listed in the Chapter 1 headings for general understanding and do not constitute legal advice or official statutory interpretation.
            </p>
          </article>

          <!-- Section 2 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--blue" id="dst-area-2">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part II &ndash; Hydrological Loading, Chapter 2</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 2: Hydrological Assessment</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Before evaluating dam stability or downstream risk, engineers must understand how extreme rainfall turns into river inflow entering a reservoir. Reliable hydrological inputs govern spillway adequacy and loading conditions across the entire downstream analysis chain:
            </p>
            <p class="dst-chain-pill">
              <strong>Rainfall &rarr; Catchment Runoff &rarr; River Inflow &rarr; Reservoir Response &rarr; Design Flood Assessment</strong>
            </p>
            <ul class="smc-list">
              <li><strong>Design flood classification &amp; rainfall estimation:</strong> Chapter 2 addresses small, intermediate, and large dam criteria, CWC hazard-based selection, Standard Project Flood (SPF), the CWC–IMD Atlas grid, Statistical Probable Maximum Precipitation (PMP), 100-year frequency analysis, and storm transposition criteria.</li>
              <li><strong>GIS catchment &amp; terrain analysis:</strong> Uses Digital Elevation Models (DEMs) and independent DEM comparisons to delineate catchment boundaries, map drainage networks, and compute equivalent stream slope and basin dimensions.</li>
              <li><strong>Runoff &amp; inflow hydrograph preparation:</strong> Covers rainfall-loss and baseflow methods, regional Synthetic Unit Hydrographs (SUH), 12-hour bell arrangements, mini/micro and intercepted catchments, and transferring inflow hydrographs into reservoir routing.</li>
              <li><strong>Verification &amp; climate stress testing:</strong> Highlights volume-closure checks, comparisons against observed floods, sensitivity checks, common calculation errors, and future-climate stress testing with Shared Socioeconomic Pathways (SSPs). <em>(Specific equations reside in the unavailable full book and are not reproduced here.)</em></li>
            </ul>
          </article>

          <!-- Section 3 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--orange" id="dst-area-3">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part III &ndash; Failure Physics and Scenario Design, Chapters 3&ndash;5</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 3: Failure Physics and Scenario Design</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Turning reservoir loading into downstream flood planning requires identifying how water-retaining components behave under stress, formulating documented hypothetical failure and no-failure scenarios, and bounding breach-opening dimensions transparently. Scenario design supports preparedness and engineering screening—hypothetical failure scenarios are <em>not</em> predictions that any real dam will fail.
            </p>
            <div class="wt-future-grid" style="margin-top:0.75rem;">
              <div class="ms-subblock dst-sub-block">
                <h4>A. Dam Systems &amp; Components (Ch. 3)</h4>
                <p>Identifies every structure capable of retaining or releasing water: embankment dams, concrete and masonry dams, composite dams with separate material segments, saddle dams, auxiliary bunds, spillways, gates, and outlet works.</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>B. Failure Mechanisms (Ch. 3)</h4>
                <p>Covers hydrostatic pressure, seepage/pore pressure, uplift/sliding/overturning, embankment overtopping erosion, internal erosion and piping, slope/foundation instability, structural sliding/overturning, and spillway/gate/outlet failures.</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>C. Failure &amp; Release Scenarios (Ch. 4)</h4>
                <p>Covers six-part scenario specifications across fair-weather and extreme-flood loading, dynamic routing screens, mandatory no-failure comparison baselines, scenario families by dam type (including cascading reservoirs), single vs. multiple openings, and documentation.</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>D. Breach Parameter Estimation (Ch. 5)</h4>
                <p>Covers trapezoidal breach geometry, width, depth, formation time, masonry whole-bay quantisation, peak-discharge reasonableness checks, uncertainty/sensitivity, and empirical methods named in the ToC (Froehlich 2008/2017a/2017b, MacDonald &amp; Langridge-Monopolis 1984, Von Thun &amp; Gillette 1990, Xu &amp; Zhang 2009).</p>
              </div>
            </div>
          </article>

          <!-- Section 4 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--blue" id="dst-area-4">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part IV &ndash; Hydraulic Representation and Computation, Chapters 6&ndash;9</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 4: Hydraulic Representation and Computation</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Hydraulic modelling translates reservoir release hydrographs into downstream water depths, flow speeds, and arrival times across river valleys. Because model outputs directly shape hazard maps and emergency planning, spatial inputs, numerical solvers, and convergence must be documented, verified, and checked before acceptance.
            </p>
            <div class="wt-future-grid" style="margin-top:0.75rem;">
              <div class="ms-subblock dst-sub-block">
                <h4>A. Terrain &amp; Spatial Data (Ch. 6)</h4>
                <p>Coordinate reference systems, vertical datums, digital terrain/surface models, hydraulic terrain conditioning, river/reservoir geometry, spatial roughness, spillways and linear controls, computational boundaries, mesh breaklines, and spatial QA.</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>B. Hydraulic Processes (Ch. 7)</h4>
                <p>1D and 2D depth-averaged flow, water depth and velocity, momentum conservation vs. diffusion-wave equations, finite-volume and Eulerian/Lagrangian numerical methods, wetting and drying, friction and turbulence, and coupled Courant time-step/grid resolution.</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>C. Hydraulic Model Development (Ch. 8)</h4>
                <p>8-step workflow from freezing conventions, building terrain/reservoir/roughness/structures/dam connections, and setting unsteady operational rules to running diagnostic trial checks, guarding against silent solver overrides, auditing received models, and inspecting outputs (including HEC-RAS 7.0).</p>
              </div>
              <div class="ms-subblock dst-sub-block">
                <h4>D. Verification &amp; Uncertainty (Ch. 9)</h4>
                <p>Distinguishing verification, validation, and calibration (even without failure observations), input consistency screens, run completion, volume accounting, two-/three-mesh grid and time-step sensitivity, parameter uncertainty, reproducibility, and clear acceptance/rejection criteria.</p>
              </div>
            </div>
          </article>

          <!-- Section 5 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--green" id="dst-area-5">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part V &ndash; Consequences and Classification, Chapters 10&ndash;11</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 5: Hazard and Exposure Assessment</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Raw hydraulic simulation results must be interpreted carefully using GIS overlays and consequence indices so authorities understand who and what lies in harm’s way, and how much extra impact a dam breach causes beyond natural no-failure flooding.
            </p>
            <div class="ms-synergy-grid" style="margin:0.75rem 0;">
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">Flood Hazard (Ch. 10)</div>
                <p>The physical characteristics of floodwater—depth, flow velocity, combined depth-velocity hazard, arrival time from clock origin, duration, recession, and inundation extent.</p>
              </div>
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">Exposure (Ch. 10)</div>
                <p>People, settlements, buildings, roads, infrastructure, and environmental or cultural assets located inside mapped inundation footprints, checked via GIS overlay and threshold sensitivity.</p>
              </div>
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">Consequences &amp; PCI (Ch. 11)</div>
                <p>Potential effects on exposed people, property, and the environment—structured via the Potential Consequences Index (PCI), potential loss of life, incremental-PAR, critical arrival time, capital value, property damage, and statutory class assignment.</p>
              </div>
            </div>
            <p style="margin-bottom:0;">
              Chapter 10 also highlights cross-valley section hydrographs, non-simultaneity of maximum flood fields, no-failure baselines to isolate incremental dam-breach effects, consistent map legends, and scenario ranking, while Chapter 11 details bounded proxies when specific input datasets are absent. <em>(No site-specific population figures, hazard classes, or real dam boundaries are invented here.)</em>
            </p>
          </article>

          <!-- Section 6 -->
          <article class="ms-activity-card smc-section-card dst-area-card dst-area--orange" id="dst-area-6">
            <div class="smc-block-label">
              <span class="ms-visual-kicker">Source Reference: Part VI &ndash; Emergency Action and Integrated Practice, Chapter 12</span>
              <h3 class="smc-subheading" style="margin-top:0.2rem;">Section 6: Emergency Action Planning, Warning and Evacuation</h3>
            </div>
            <p>
              <strong>What It Means &amp; Why It Matters:</strong> Technical assessments protect lives only when translated into timely, coordinated preparedness. An Emergency Action Plan (EAP) connects dam operators, government agencies, disaster-response teams, and downstream communities long before an emergency occurs.
            </p>
            <ul class="smc-list">
              <li><strong>Emergency levels &amp; notification architecture:</strong> Defines governing planning scenarios, progressive emergency levels, initiating conditions, notification chains, and institutional roles and resources.</li>
              <li><strong>Warning time &amp; flood-wave lead time:</strong> Links hydraulic arrival time to available warning time and evacuation demand, examining empirical relationships between warning lead time and fatality reduction.</li>
              <li><strong>Evacuation routes, shelters &amp; clearance time:</strong> Covers depth-, velocity-, and time-aware route assessment on road network graphs (two-pass route screening and its static limits), admissible shelters and safe areas, evacuation clearance times, and mitigation of clearance deficits.</li>
              <li><strong>Drills, accessibility &amp; community engagement:</strong> Addresses scenario-specific action tables, periodic exercises and EAP maintenance, accessible public warning communication, and community engagement prior to emergencies.</li>
            </ul>
            <p class="section-subtitle" style="margin:0.5rem 0 0;font-size:0.86rem;">
              <em>Safety Notice:</em> This overview introduces EAP concepts from Chapter 12 headings only and does <strong>not</strong> define real evacuation routes, shelter lists, or emergency instructions for any actual dam or village.
            </p>
          </article>
        </div>
      </section>

      <!-- 6. Book Structure and Chapters -->
      <section class="ms-section" id="dst-book-structure">
        <h2 class="ms-section__heading">6. Book Structure and Chapters</h2>
        <p class="ms-section__lead">
          Verified book organisation across Parts I–VI and Chapters visible in the uploaded 14-page Table of Contents (book ToC pp. xviii–xxxi):
        </p>

        <div class="table-wrap">
          <table class="data-table smc-table">
            <thead>
              <tr>
                <th>Part</th>
                <th>Verified Part Title</th>
                <th>Chapters</th>
                <th>Core Focus in Table of Contents</th>
              </tr>
            </thead>
            <tbody>
              ${PARTS_SUMMARY.map(
                (p) => `
                <tr>
                  <td><strong>${escapeHtml(p.part)}</strong></td>
                  <td><strong>${escapeHtml(p.title)}</strong></td>
                  <td>${escapeHtml(p.chapters)}</td>
                  <td>${escapeHtml(p.note)}</td>
                </tr>
              `
              ).join('')}
            </tbody>
          </table>
        </div>
        <p class="section-subtitle" style="margin:0.55rem 0 1rem;font-size:0.85rem;">
          * Note from the uploaded PDF (ToC pp. xxviii–xxix): Following Chapter 13 inside Part VI’s section before Appendix A, the Table of Contents also lists <strong>Chapter 14 (Auditing Dam Safety: A Guide and Checklist)</strong> and <strong>Chapter 15 (GPU-Accelerated and Ensemble-Scale Dam-Break Analysis)</strong>, plus <strong>Appendix H (Back-Analysis of an Observed Failure)</strong> on p. xxx and <em>References and Further Reading / Subject Index</em> on p. xxxi.
        </p>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Expandable Chapter-by-Chapter Topics (Verified from ToC)</h3>
        <div class="dst-accordion-list">
          ${CHAPTER_DETAILS.map(
            (ch, idx) => `
            <details class="dst-chapter-item"${idx === 1 ? ' open' : ''}>
              <summary class="dst-chapter-item__summary">
                <span class="dst-chapter-item__badge">${escapeHtml(ch.code)}</span>
                <span class="dst-chapter-item__title">${escapeHtml(ch.title)}</span>
                <span class="dst-chapter-item__meta">${escapeHtml(ch.part)} &bull; ${escapeHtml(ch.pages)}</span>
              </summary>
              <div class="dst-chapter-item__body">
                <ul class="smc-list" style="margin-bottom:0;">
                  ${ch.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>
            </details>
          `
          ).join('')}
        </div>
      </section>

      <!-- 7. Supporting Reference Tools (Chapter 13 & Appendices) -->
      <section class="ms-section" id="dst-supporting-tools">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Source Reference: Chapter 13 and Appendices A&ndash;H</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">7. Supporting Reference Tools</h2>
        </div>
        <p class="ms-section__lead">
          A central contribution visible in Chapter 13 and the book’s Appendices is institutional traceability—ensuring inputs, assumptions, models, maps, and emergency reports remain consistent, reviewable, and reproducible over years:
        </p>

        <div class="ms-activity-card smc-section-card" style="margin-bottom:1rem;">
          <h3 class="smc-subheading">Integrated Reporting, Review &amp; Reproducibility (Chapter 13)</h3>
          <ul class="smc-list" style="margin-bottom:0;">
            <li><strong>Common data &amp; report structure:</strong> Aligns one scenario index, five data classes, and standard report sets using common terminology, units, and cartographic map conventions.</li>
            <li><strong>Portable packages &amp; immutable releases:</strong> Covers portable model packages, versioning, immutable releases, documented corrections for issued reports, custody control, storage-sane reproducibility, and long-term archival readability.</li>
            <li><strong>Review, reproduction &amp; portfolio QA:</strong> Details reviewer response cycles, cross-report reconciliation, reproduction testing, and multi-dam portfolio controls (automated consistency checks, prohibitions on manual edits to generated outputs, explicit input bindings, and portfolio-wide defect tracking).</li>
          </ul>
        </div>

        <div class="wt-future-grid">
          ${APPENDICES_LIST.map(
            (ap) => `
            <div class="ms-subblock dst-sub-block">
              <div style="display:flex;justify-content:space-between;gap:0.5rem;align-items:baseline;margin-bottom:0.25rem;">
                <h4 style="margin:0;">${escapeHtml(ap.code)}: ${escapeHtml(ap.title)}</h4>
                <span class="tag-chip">${escapeHtml(ap.pages)}</span>
              </div>
              <p style="margin:0;">${escapeHtml(ap.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 8. Why This Resource Matters -->
      <section class="ms-section" id="dst-why-matters">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">8. Why This Resource Matters</h2>
          <p class="ms-outcomes-panel__disclaimer">
            <strong>Core Concept:</strong> Dam Safety is a connected process &ndash; from understanding the law and collecting engineering evidence to assessing consequences and preparing for emergency response.
          </p>
          <div class="ms-outcomes-grid">
            ${WHY_MATTERS_ITEMS.map(
              (item) => `
              <div class="ms-outcome-item">
                <h4>${escapeHtml(item.num)}. ${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 9. Related Knowledge Resources -->
      <section class="ms-section" id="dst-resources">
        <h2 class="ms-section__heading">9. Related Knowledge Resources</h2>
        <p class="ms-section__lead">
          Maintained in the portal’s <strong>External Research &amp; Technical References</strong> collection as complementary background knowledge—kept strictly separate from official WBADMIP project publications and activities:
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Dam-Safety &amp; External Research Collection</h3>
            <div class="ms-related-chips">
              ${
                tocDoc
                  ? `<a href="/#document/${encodeURIComponent(tocDoc.id)}" class="ms-resource-chip" data-dst-doc="${escapeHtml(tocDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(tocDoc.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/dam-breach" class="ms-resource-chip" id="dst-open-dam-breach">
                <span class="badge badge--topic">External Research</span>
                <span>Dam-Breach Risk Assessment &amp; Community Early Warning (IIT Gandhinagar)</span>
              </a>
              ${
                mainPaperDoc
                  ? `<a href="/#document/${encodeURIComponent(mainPaperDoc.id)}" class="ms-resource-chip" data-dst-doc="${escapeHtml(mainPaperDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(mainPaperDoc.title)}</span>
                    </a>`
                  : ''
              }
              ${
                suppDoc
                  ? `<a href="/#document/${encodeURIComponent(suppDoc.id)}" class="ms-resource-chip" data-dst-doc="${escapeHtml(suppDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(suppDoc.title)}</span>
                    </a>`
                  : ''
              }
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Watershed &amp; External Technical Reference</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/smc-check-dams" class="ms-resource-chip" id="dst-open-smc-link">
                <span class="badge badge--topic">External Technical</span>
                <span>Soil &amp; Moisture Conservation Works &ndash; Brushwood &amp; Geobag Check Dams (Tripura)</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-dst-hash="#library">
                <span class="badge badge--lang">Portal Library</span>
                <span>Browse WBADMIP Hydrology, GIS &amp; Water Management Documents</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#dst-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-dst-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-dst-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-dst-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openDstLightbox(
        el.getAttribute('data-dst-zoom'),
        el.getAttribute('data-dst-zoom-title'),
        el.getAttribute('data-dst-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-dst-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-dst-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-dst-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-dst-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  const dbLink = containerEl.querySelector('#dst-open-dam-breach');
  if (dbLink) {
    dbLink.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToDamBreach();
    });
  }

  const smcLink = containerEl.querySelector('#dst-open-smc-link');
  if (smcLink) {
    smcLink.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToSmcCheckDams();
    });
  }
}
