/**
 * External Research Reference — Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped
 * -------------------------------------------------------------------------------------------------
 * Accessible technical synthesis of the 27-page primary research manuscript (`main.pdf`):
 *   "Single-scenario dam-breach plans leave proximal communities unmapped and under-warned"
 *   Authors: Udit Bhatia, Divya Upadhyay, and Vivek P. Kapadia
 *   (IIT Gandhinagar & AIResQ ClimSols, IIT Gandhinagar Research Park; record wbadmip-pending-002).
 *
 * Clearly framed as an External Research Reference (analyzing 15 earthen embankment dams in
 * semi-arid Gujarat alongside historical validations in Derna, Teton, and Sardoba) — never presented
 * as a WBADMIP implementation report or WBADMIP project outcome.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const PORTFOLIO_METRICS = [
  { label: 'Official Statutory Zone (GHSL 2025)', fairWeather: '72,604 people', designFlood: '196,078 people' },
  { label: 'Plausible Ensemble Zone (P_H3+ >= 0.10)', fairWeather: '82,904 people', designFlood: '230,285 people' },
  { label: 'Exposed People Outside Official Map (GHSL)', fairWeather: '+10,300 (+14.2%)', designFlood: '+34,207 (+17.4%)' },
  { label: 'Exposed People Outside Official Map (WorldPop)', fairWeather: '+10,329 (+10.2%)', designFlood: '+49,402 (+19.3%)' },
  { label: 'Share of Missed Exposure Within 25 km of Dam', fairWeather: '93.4%', designFlood: '90.8%' },
  { label: 'Population-Weighted Relative Density in Missed Margins', fairWeather: '4.32x baseline', designFlood: '1.46x baseline' },
  { label: '1975–2025 Matched Settlement Growth Ratio (G)', fairWeather: '0.830 (slower)', designFlood: '0.603 (slower)' },
  { label: 'Pooled Deprivation Sorting (Wagstaff W)', fairWeather: '-0.135 (P = 0.235)', designFlood: '-0.088 (P = 0.320)' },
  { label: 'Core People Reached <= 60 min (GHSL)', fairWeather: '7.1% (4,594 med. sum)', designFlood: '6.8% (12,128 med. sum)' },
];

const CORE_FINDINGS = [
  {
    num: '01',
    title: 'Single Deterministic Maps Miss 10–19% of Plausibly Exposed People',
    body: 'Across 1,151 GPU subgrid 2D hydrodynamic simulations spanning 15 earthen dams in Gujarat (0.9–405.6 Mm3), individual runs match accepted HEC-RAS 2D official peak discharge and high-hazard area closely (median area ratio 0.994). Yet propagating realistic uncertainty in breach geometry, formation time, floodplain roughness, and inflow shifts lateral flood margins so plausible zones (P_H3+ >= 0.10) reach 10–19% more residents outside official boundaries.',
  },
  {
    num: '02',
    title: 'A River-Margin Proximity Trap Within 25 km of Dams',
    body: 'Over 90% of unmapped residents (93.4% under fair-weather piping and 90.8% under conditional gates-closed design floods in GHSL) reside within 25 km of embankments along dense river-corridor margins—where settlement density exceeds adjacent lowest-elevation exterior ground by a median ratio of 4.32x in fair-weather simulations.',
  },
  {
    num: '03',
    title: 'Driven by Historic Corridor Settlement, Not a Post-Dam Growth Boom',
    body: 'Coarsened-exact-matched counterfactual tracking from 1975 to 2025 shows core hazard zones grew slower overall than comparable valley terrain (G = 0.830 fair-weather, 0.603 design flood; 0 of 15 dams meeting pre-registered boom criteria). Similarly, pooled village deprivation sorting across SHRUG indices is statistically null (Wagstaff W = -0.135, P = 0.235)—confirming that historic proximity to rivers rather than systematic social segregation drives exposure.',
  },
  {
    num: '04',
    title: 'Sub-Hour Physical Warning Ceilings in Steep & Proximal Valleys',
    body: 'Minute-resolved wave-front arrival tracking reveals that steep valleys or settlements within ~12 km median downstream distance leave minimal evacuation lead time. Linking the 15 Gujarat basins with open-data reconstructions defines three archetypes: steep flash canyons (Derna 2023: 93.9% reached <=30 min, 100% <=60 min; Gujarat Dholi: 39.3% <=60 min), moderate alluvial valleys (averaging ~7.1% <=60 min before expanding), and broad low-gradient steppes (Sardoba 2020: 0.1% <=60 min).',
  },
];

const THREE_REFORMS = [
  {
    title: '1. Embed Ensemble Exceedance Bands (P_H3+ >= 0.10) Within 25 km',
    desc: 'Supplement mandatory single deterministic Emergency Action Plan lines—especially under India’s Dam Safety Act, 2021—with conditional exceedance margins near embankments so unmapped river-margin clusters are included in preparedness.',
  },
  {
    title: '2. Growth-Triggered Five-Year Remapping',
    desc: 'Trigger targeted hazard and population updates during statutory five-year EAP reviews whenever local built-up or census growth exceeds threshold criteria inside plausible zones (such as post-commissioning growth observed at Ingorala, G = 1.359).',
  },
  {
    title: '3. Prioritize Telemetry, LiDAR & Sub-Hour Local Sirens',
    desc: 'Use fast portfolio screening ensembles alongside targeted LiDAR surveys, piezometric instrumentation, and community-level warning sirens where lateral unmapped exposure overlaps sub-hour flood arrival zones.',
  },
];

function openDbpLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `<button type="button" class="btn btn--primary btn--sm" id="dbp-lb-close">Close</button>`,
    onBind: (dialog) => {
      dialog.querySelector('#dbp-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderDamBreachPaperArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const mainDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-002');
  const suppDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-003');
  const tocDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-001');

  const pdfRecord = {
    id: mainDoc?.id || 'wbadmip-pending-002',
    title: 'Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped and Under-Warned (main.pdf)',
    fileType: 'PDF',
    fileName: 'main.pdf',
    pageCount: 27,
    contentUrl: assetUrl('/assets/dam-breach-paper/main.pdf'),
    downloadUrl: assetUrl('/assets/dam-breach-paper/main.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article db-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-dbp-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#topic/project-scheme-info" data-dbp-cat="project-scheme-info">Project &amp; Scheme Information (External References)</a>
          <span aria-hidden="true">/</span>
          <span>Single-Scenario Dam-Breach Study</span>
        </nav>
        <div class="ms-meta-text">External Research Manuscript &bull; 27 Pages</div>
      </div>

      <header class="ms-hero db-hero">
        <div class="ms-hero__badges">
          <a href="#topic/project-scheme-info" class="badge badge--topic" data-dbp-cat="project-scheme-info" style="text-decoration:none;">Category: External Research Reference</a>
          <span class="badge badge--ftype">Content Type: Research Manuscript (PDF &bull; 27 Pages)</span>
          <span class="badge badge--lang">Authors: Udit Bhatia, Divya Upadhyay &amp; Vivek P. Kapadia</span>
        </div>
        <h1 class="ms-hero__title">Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped and Under-Warned</h1>
        <p class="ms-hero__subtitle db-hero__subtitle">Probabilistic Multi-Scenario Dam-Breach Portfolio Analysis, Settlement Exposure &amp; Sub-Hour Early Warning Ceilings</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Dam Safety Act 2021</span>
          <span class="tag-chip">HEC-RAS 2D Parity</span>
          <span class="tag-chip">Flood Exposure</span>
          <span class="tag-chip">Emergency Action Plans</span>
          <span class="tag-chip">IIT Gandhinagar &amp; AIResQ ClimSols</span>
        </div>
      </header>

      <div class="notice-banner notice-banner--amber" style="margin-top:1rem;" role="note">
        <div class="notice-banner__content">
          <div>
            <strong>Classification Disclaimer (External Research Reference):</strong> This 27-page manuscript examines <strong>15 earthen embankment dams in Gujarat</strong> alongside historical reconstructions in <strong>Wadi Derna (Libya), Teton (USA), and Sardoba (Uzbekistan/Kazakhstan)</strong>. It is archived purely as an external dam-safety engineering reference and does <strong>not</strong> represent a WBADMIP project report or WBADMIP field outcome.
          </div>
        </div>
      </div>

      <!-- Visual Research Summary Infographic -->
      <section class="ms-section" id="dbp-visual">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">1. Research Overview Infographic</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Key Research Findings Across 1,151 Ensemble Simulations</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped &ndash; Research Summary</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-dbp-zoom="${assetUrl('/assets/dam-breach-paper/dam-breach-paper-infographic.jpg')}"
              data-dbp-zoom-title="Research Summary — Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped"
              data-dbp-zoom-cap="Visual overview of portfolio metrics from Table 1 across 15 Gujarat dams and historical validations (External Research Reference)."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/dam-breach-paper/dam-breach-paper-infographic.jpg')}"
              alt="Research infographic summarizing missed proximal population exposure, settlement growth ratios, and sub-hour flood warning ceilings"
              class="ms-clickable-img"
              data-dbp-zoom="${assetUrl('/assets/dam-breach-paper/dam-breach-paper-infographic.jpg')}"
              data-dbp-zoom-title="Research Summary — Single-Scenario Dam-Breach Plans Leave Proximal Communities Unmapped"
              data-dbp-zoom-cap="Visual overview of portfolio metrics from Table 1 across 15 Gujarat dams and historical validations (External Research Reference)."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            Editorial overview synthesizing verified Table 1 metrics from the 27-page study by Udit Bhatia, Divya Upadhyay, and Vivek P. Kapadia.
          </figcaption>
        </figure>
      </section>

      <!-- Original 27-Page Manuscript PDF -->
      <section class="ms-section" id="dbp-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Complete Research Manuscript (27 Pages Preserved Unchanged)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Manuscript &ndash; main.pdf</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">main.pdf (27 Pages &bull; Text, Figures 1&ndash;6, Table 1 &amp; References)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Read all 27 pages inline with continuous vertical scrolling, zoom, and download.</p>
            </div>
            <a href="${assetUrl('/assets/dam-breach-paper/main.pdf')}" download="Single-Scenario-Dam-Breach-Plans-main.pdf" class="btn btn--secondary btn--sm">Download Original PDF (27 pp.)</a>
          </div>
          <div id="dbp-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 27-page Research Manuscript&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Core Findings -->
      <section class="ms-section" id="dbp-findings">
        <h2 class="ms-section__heading">Four Core Research Findings</h2>
        <div class="ms-activities-list">
          ${CORE_FINDINGS.map(
            (f) => `
            <article class="ms-activity-card">
              <div class="ms-activity-card__head">
                <div class="ms-activity-card__num" aria-hidden="true">${escapeHtml(f.num)}</div>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(f.title)}</h3>
                </div>
              </div>
              <p style="margin:0.4rem 0 0;">${escapeHtml(f.body)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- Verified Portfolio Comparison Table -->
      <section class="ms-section" id="dbp-table">
        <h2 class="ms-section__heading">Verified Portfolio Summary Metrics (From Manuscript Table 1)</h2>
        <div class="panel">
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Portfolio Dimension / Metric</th>
                  <th>Fair-Weather Breach (Regime F)</th>
                  <th>Design-Flood Breach (Regime D)</th>
                </tr>
              </thead>
              <tbody>
                ${PORTFOLIO_METRICS.map(
                  (row) => `
                  <tr>
                    <td><strong>${escapeHtml(row.label)}</strong></td>
                    <td>${escapeHtml(row.fairWeather)}</td>
                    <td>${escapeHtml(row.designFlood)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Statutory & Planning Reforms -->
      <section class="ms-section" id="dbp-reforms">
        <h2 class="ms-section__heading">Recommended Emergency-Planning Reforms</h2>
        <div class="ms-synergy-grid">
          ${THREE_REFORMS.map(
            (r) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair">${escapeHtml(r.title)}</div>
              <p>${escapeHtml(r.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- Related External Reference Resources -->
      <section class="ms-section" id="dbp-related">
        <h2 class="ms-section__heading">Companion Research &amp; Dam-Safety References</h2>
        <div class="ms-related-chips">
          ${
            suppDoc
              ? `<a href="/knowledge/dam-breach" class="ms-resource-chip" data-dbp-route="dam-breach">
                  <span class="badge badge--topic">Supplementary Guide</span>
                  <span>Dam-Breach Risk Assessment &amp; Early Warning (Supplementary Information, 11 pp.)</span>
                </a>`
              : ''
          }
          ${
            tocDoc
              ? `<a href="/knowledge/dam-safety-toc" class="ms-resource-chip" data-dbp-route="dam-safety-toc">
                  <span class="badge badge--topic">Book Index</span>
                  <span>Dam Safety: From Statute to Evacuation (Table of Contents, 14 pp.)</span>
                </a>`
              : ''
          }
          <a href="/knowledge/smc-check-dams" class="ms-resource-chip" data-dbp-route="smc-check-dams">
            <span class="badge badge--topic">External Training</span>
            <span>Soil &amp; Moisture Conservation Works &ndash; Check Dams (Tripura ELEMENT)</span>
          </a>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#dbp-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, { onPageCountDiscovered: () => {} });
  }

  containerEl.querySelectorAll('[data-dbp-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openDbpLightbox(
        el.getAttribute('data-dbp-zoom'),
        el.getAttribute('data-dbp-zoom-title'),
        el.getAttribute('data-dbp-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-dbp-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const __h = a.getAttribute('data-dbp-hash') || ''; if (__h === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-dbp-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToTopic(a.getAttribute('data-dbp-cat'));
    });
  });

  containerEl.querySelectorAll('[data-dbp-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToCanonicalResource(`/knowledge/${a.getAttribute('data-dbp-route')}`);
    });
  });
}
