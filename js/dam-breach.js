/**
 * External Research & Technical Reference — Dam-Breach Risk Assessment & Community Early Warning
 * -----------------------------------------------------------------------------------------------
 * Accessible educational synthesis of the 11-page Supplementary Information for:
 *   "Single-scenario dam-breach plans leave proximal communities unmapped and under-warned"
 * Authors: Udit Bhatia, Divya Upadhyay, and Vivek P. Kapadia
 *          (IIT Gandhinagar & AIResQ ClimSols, IIT Gandhinagar Research Park)
 *
 * Strictly preserved as an External Research Reference (discussing 15 Gujarat earthen
 * embankment dams and historical cases in Derna, Teton, and Sardoba) — never presented as a
 * WBADMIP implementation report or WBADMIP project outcome.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const RISK_PILLARS = [
  { term: 'Hazard', meaning: 'The physical flood threat itself—including simulated flood depth, flow velocity, arrival speed, and geographic inundation extent.' },
  { term: 'Exposure', meaning: 'People, homes, roads, agricultural lands, and community assets situated inside areas that floodwater could reach.' },
  { term: 'Vulnerability', meaning: 'Social, physical, or economic conditions (such as housing type, limited mobility, or lack of timely alerts) that affect how severely people or assets could be harmed.' },
  { term: 'Risk', meaning: 'The combined potential consequence arising where physical flood hazard overlaps with exposed populations and underlying vulnerability.' },
];

const HISTORICAL_CASES = [
  {
    event: 'Derna, Libya (September 2023)',
    setup: 'Site-uncalibrated cascade propagation across Abu Mansour and Al-Bilad reservoirs using 3 published inflow families (Armon, Midway, Nemnem; n = 16 breach runs per family).',
    evidence: 'Central Midway cascade reproduced 23 high-water marks (median exact-cell NSE 0.62, within-one-cell 0.64, RMSE 2.62 m), Copernicus EMSR696 extent CSI 0.458, and 88.7% wet fraction across 876 destroyed buildings (100% wave arrival <= 60 min).',
  },
  {
    event: 'Teton Dam, United States (5 June 1976)',
    setup: '7 mesh-resolution and Manning roughness sensitivity runs (30–90 m, n = 0.030–0.040) tracked across the 16.6 km valley from Teton Canyon Mouth (8 km) to Rexburg (24.6 km from dam).',
    evidence: 'Simulated wave fronts matched eyewitness times at Rexburg within 0 to +5 min in the 30 m baseline run (-20 to +30 min across all 7 runs); extent CSI reached 0.737–0.756 and observed hit rate 0.827–0.859 across six USGS atlas sheets (565–570).',
  },
  {
    event: 'Sardoba, Uzbekistan & Kazakhstan (May 2020)',
    setup: 'Cross-border steppe flat-terrain evaluation comparing the 96.0 h model snapshot against the 96.5 h Sentinel-1 satellite acquisition across soil-infiltration volumes from 0 to 222.3 Mm3.',
    evidence: 'Pre-registered SoilGrids infiltration (52.7 Mm3) over-predicted dispersed flat-steppe wetness (570.8 km2 modelled vs. 334.1 km2 All-S1 -> CSI 0.269, hit rate 0.574, FAR 0.664), while post-hoc >= 1 km2 flood-body restriction yielded 0.971 hit rate (CSI 0.261, FAR 0.737).',
  },
];

const GIS_ROLES = [
  'Digital Elevation Model (DEM) and valley terrain analysis to trace slopes, depressions, and embankments.',
  'River, tributary, and drainage-network mapping downstream of storage structures.',
  'Spatial inundation mapping showing depth, flow velocity, and extent across multiple breach scenarios.',
  'Overlaying settlements, buildings, and gridded population datasets (such as GHSL and WorldPop) onto hazard zones.',
  'Mapping potentially exposed roads, public facilities, and rural infrastructure.',
  'Comparing alternative scenario footprints side-by-side against statutory hazard maps.',
  'Visualising flood-wave arrival-time contours (under 30 min, 60 min, 2 h, and 3 h).',
  'Spotting proximal or valley-edge communities lying just outside single-scenario boundaries.',
];

const WHY_RESEARCH_MATTERS = [
  'A single official hazard map may not capture every plausible dam-breach or inflow condition.',
  'Nearby downstream or valley-margin settlements can fall outside single-scenario boundaries and remain unmapped.',
  'Flood depth and velocity maps become far more actionable when combined directly with demographic and settlement data.',
  'Warning lead time can differ sharply from one community to another—even at similar distances—depending on valley geometry and inflow regime.',
  'Ensemble scenarios help pinpoint critical gaps in monitoring and communication before an emergency occurs.',
  'Pairing hydraulic modelling with GIS datasets supports evidence-based dam-safety planning—while remembering that models improve risk assessment rather than guaranteeing perfect prediction.',
];

const PRACTICAL_BENEFITS = [
  { num: '1', title: 'More Comprehensive Flood-Risk Understanding', desc: 'Shows a realistic spread of flood depths, speeds, and extents rather than one fixed line on a map.' },
  { num: '2', title: 'Better Identification of Exposed Settlements', desc: 'Highlights inhabited clusters inside and outside current statutory emergency boundaries.' },
  { num: '3', title: 'Awareness of Differences Across Scenarios', desc: 'Clarifies how fair-weather piping breaches compare against severe design-flood overtopping regimes.' },
  { num: '4', title: 'More Informed Warning & Preparedness Planning', desc: 'Helps technical teams recognise sub-hour arrival zones where rapid warning mechanisms matter most.' },
  { num: '5', title: 'Stronger Integration of Hydraulics & GIS', desc: 'Connects open-source/regulatory hydraulic physics with modern settlement grids such as GHSL and WorldPop.' },
  { num: '6', title: 'More Evidence-Based Emergency Action Plans', desc: 'Provides clearer inputs for reviewing and updating EAP coverage without claiming one scenario covers all futures.' },
  { num: '7', title: 'Improved Agency-to-Community Communication', desc: 'Translates technical inundation metrics into spatial visuals local disaster teams can use in planning discussions.' },
];

function openDbLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `
      <a href="${escapeHtml(src)}" download class="btn btn--secondary">Download Conceptual Infographic</a>
      <button type="button" class="btn btn--primary" id="db-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#db-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderDamBreachArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const suppDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-003');
  const mainPaperDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-002');
  const tocDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-001');

  const pdfRecord = {
    id: suppDoc?.id || 'external-dam-breach-supplementary',
    title: 'Supplementary Information – Single-scenario dam-breach plans leave proximal communities unmapped and under-warned',
    fileType: 'PDF',
    fileName: 'supplementary.pdf',
    pageCount: 11,
    contentUrl: assetUrl('/assets/dam-breach/supplementary.pdf'),
    downloadUrl: assetUrl('/assets/dam-breach/supplementary.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article db-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-db-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-db-hash="#library">External Research &amp; References</a>
          <span aria-hidden="true">/</span>
          <span>Dam-Breach Risk Assessment</span>
        </nav>
        <div class="ms-meta-text">External Research Supplement &bull; 11 Pages</div>
      </div>

      <!-- Hero Title Block -->
      <header class="ms-hero db-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: External Research &amp; Technical References</span>
          <span class="badge badge--ftype">Content Type: Research Paper &ndash; Supplementary Information</span>
          <span class="badge badge--lang">Authors: IIT Gandhinagar &amp; AIResQ ClimSols</span>
        </div>
        <h1 class="ms-hero__title">Dam-Breach Risk Assessment and Community Early Warning</h1>
        <p class="ms-hero__subtitle db-hero__subtitle">Understanding Multiple Flood Scenarios, Population Exposure and Emergency Action Planning</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Dam Safety</span>
          <span class="tag-chip">Dam-Breach Modelling</span>
          <span class="tag-chip">Flood Risk Assessment</span>
          <span class="tag-chip">Hydraulic Modelling</span>
          <span class="tag-chip">GIS-Based Flood Mapping</span>
          <span class="tag-chip">Population Exposure Assessment</span>
          <span class="tag-chip">Emergency Action Plans (EAPs)</span>
          <span class="tag-chip">Community Early Warning</span>
          <span class="tag-chip">Disaster Risk Reduction</span>
        </div>
      </header>

      <!-- Mandatory Classification & Scope Clarification -->
      <section class="ms-section" id="db-attribution">
        <div class="pq-safety-banner" role="note" aria-label="External research attribution and scope notice">
          <div class="pq-safety-banner__title">External Research Reference &ndash; Scope &amp; Attribution</div>
          <p>
            <strong>Source Document:</strong> <em>Supplementary Information &ndash; Single-scenario dam-breach plans leave proximal communities unmapped and under-warned</em>, by <strong>Udit Bhatia, Divya Upadhyay, and Vivek P. Kapadia</strong> (IIT Gandhinagar &amp; AIResQ ClimSols, IIT Gandhinagar Research Park).
          </p>
          <p style="margin-bottom:0;">
            <strong>Classification Warning:</strong> This 11-page supplementary technical paper studies <strong>15 earthen embankment dams in Gujarat</strong> alongside historical disaster validations in <strong>Derna (Libya), Teton (United States), and Sardoba (Uzbekistan &amp; Kazakhstan)</strong>. It is NOT a WBADMIP implementation report, NOT evidence of WBADMIP field outcomes, and does not contain the full methods or conclusions of the separate main research paper.
          </p>
        </div>
      </section>

      <!-- 1. Original Supplementary Research Document (PDF Viewer) -->
      <section class="ms-section" id="db-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">1. Primary Source PDF (11 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Supplementary Research Document</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <h3 class="reading-section__label" style="margin:0;">Supplementary Information (supplementary.pdf &bull; 11 Pages)</h3>
            <a href="${assetUrl('/assets/dam-breach/supplementary.pdf')}" download="supplementary.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="db-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 11-page Supplementary Research Document&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Visual Guide (Conceptual Educational Infographic) -->
      <section class="ms-section" id="db-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Conceptual Educational Interpretation (Not an Official GIS Output)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Dam-Breach Risk Assessment &amp; Community Early Warning &ndash; Why One Flood Scenario Is Not Enough</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-db-zoom="${assetUrl('/assets/dam-breach/dam-breach-infographic.jpg')}"
              data-db-zoom-title="Visual Guide (Conceptual) — Why One Flood Scenario Is Not Enough"
              data-db-zoom-cap="Conceptual visual summary illustrating multiple breach scenarios, model validation, settlement mapping, flood-wave lead time, and improved Emergency Action Plans. This is an educational illustration, not an official GIS hazard map of any real dam or village."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/dam-breach/dam-breach-infographic.jpg')}"
              alt="Conceptual educational infographic illustrating multiple dam-breach flood scenarios, model validation, settlement mapping, arrival timing, and Emergency Action Plans"
              class="ms-clickable-img"
              data-db-zoom="${assetUrl('/assets/dam-breach/dam-breach-infographic.jpg')}"
              data-db-zoom-title="Visual Guide (Conceptual) — Why One Flood Scenario Is Not Enough"
              data-db-zoom-cap="Conceptual visual summary illustrating multiple breach scenarios, model validation, settlement mapping, flood-wave lead time, and improved Emergency Action Plans. This is an educational illustration, not an official GIS hazard map of any real dam or village."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Conceptual Diagram Only:</strong> Illustrates multi-scenario breach modelling, validation against reference models and historical disasters, demographic mapping, lead-time estimation, and EAP strengthening. It is an educational visual guide—not an official hazard map of any specific dam or settlement.
          </figcaption>
        </figure>
      </section>

      <!-- 3. Understanding the Research (Sections A to H) -->
      <section class="ms-section" id="db-understanding">
        <h2 class="ms-section__heading">3. Understanding the Research</h2>

        <div class="ms-toc-strip" aria-label="Jump to research topic">
          <a href="#db-a" class="ms-toc-pill" data-db-scroll="db-a"><span>A</span><span>Risk Basics</span></a>
          <a href="#db-b" class="ms-toc-pill" data-db-scroll="db-b"><span>B</span><span>Why Multiple Scenarios</span></a>
          <a href="#db-c" class="ms-toc-pill" data-db-scroll="db-c"><span>C</span><span>Hydraulic Modelling</span></a>
          <a href="#db-d" class="ms-toc-pill" data-db-scroll="db-d"><span>D</span><span>Model Validation</span></a>
          <a href="#db-e" class="ms-toc-pill" data-db-scroll="db-e"><span>E</span><span>Population Mapping</span></a>
          <a href="#db-f" class="ms-toc-pill" data-db-scroll="db-f"><span>F</span><span>Arrival &amp; Lead Time</span></a>
          <a href="#db-g" class="ms-toc-pill" data-db-scroll="db-g"><span>G</span><span>Emergency Plans</span></a>
          <a href="#db-h" class="ms-toc-pill" data-db-scroll="db-h"><span>H</span><span>Role of GIS</span></a>
          <a href="#db-evidence" class="ms-toc-pill" data-db-scroll="db-evidence"><span>4</span><span>Evidence &amp; Tables</span></a>
        </div>

        <!-- A. What Is Dam-Breach Risk Assessment? -->
        <div class="ms-activity-card smc-section-card" id="db-a">
          <h3 class="smc-subheading">A. What Is Dam-Breach Risk Assessment?</h3>
          <p>
            An <strong>earthen embankment dam</strong> holds back reservoir water using compacted soil, clay, and rockfill. If an embankment suffers structural failure—such as internal soil erosion (piping) during normal weather or overtopping during an extreme inflow flood—a breach opens and releases stored reservoir water downstream.
          </p>
          <p>
            Evaluating <strong>dam-breach risk</strong> requires examining four characteristics together: how deep floodwater could rise (<strong>depth</strong>), how fast it moves (<strong>flow velocity</strong>), how wide an area it covers (<strong>flood extent</strong>), and how quickly the flood wave reaches each community (<strong>arrival time</strong>). Downstream settlements and infrastructure must be mapped alongside floodwaters because risk depends on four distinct elements:
          </p>
          <div class="ms-synergy-grid">
            ${RISK_PILLARS.map(
              (rp) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(rp.term)}</div>
                <p>${escapeHtml(rp.meaning)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- B. Why Is a Single Flood Scenario Not Enough? -->
        <div class="ms-activity-card smc-section-card" id="db-b">
          <h3 class="smc-subheading">B. Why Is a Single Flood Scenario Not Enough?</h3>
          <p>
            Statutory dam-safety plans often rely on a single deterministic scenario (for example, one assumed breach size under fair-weather storage or one inflow hydrograph). The research explains why relying on one assumed curve leaves blind spots:
          </p>
          <ul class="smc-list">
            <li><strong>Different breach &amp; inflow conditions change extents:</strong> Fair-weather failures vs. severe flood-induced breaches produce substantially different downstream inundation footprints.</li>
            <li><strong>Depth and speed vary locally:</strong> Water depth and high-hazard velocity combinations shift across alluvial plains and foothills depending on how rapidly a breach develops.</li>
            <li><strong>Communities outside official maps:</strong> Settlements sitting immediately downstream or on valley flanks outside one official scenario line may stay unmapped in preparedness rosters.</li>
            <li><strong>Warning lead times diverge sharply:</strong> Sub-hour flood-wave arrival can jump substantially between a calm-weather breach and a design-flood breach in shallow-storage valleys.</li>
            <li><strong>Inclusive planning needs scenario ensembles:</strong> Examining a range of plausible scenarios avoids mistaking one simulated boundary for every physically possible flood impact.</li>
          </ul>
        </div>

        <!-- C. Understanding Hydraulic and Flood Modelling -->
        <div class="ms-activity-card smc-section-card" id="db-c">
          <h3 class="smc-subheading">C. Understanding Hydraulic and Flood Modelling</h3>
          <p>
            Two-dimensional (2D) hydraulic models mathematically route water from a simulated dam breach across digital terrain and river valleys, computing water depth, flow speed, and wet extent over time based on valley geometry, ground roughness, and inflow conditions.
          </p>
          <p style="margin-bottom:0;">
            To test whether their GPU-accelerated subgrid solver behaves consistently with established regulatory engineering tools, the authors re-simulated the statutory fair-weather Emergency Action Plans for all <strong>15 earthen embankment dams in Gujarat</strong> (originally built with <strong>HEC-RAS 2D</strong>). Across all 15 valleys—spanning alluvial plains (Dholi, Goma, Munjiyasar) and piedmont terrain (SH Chimanabai)—the two models matched closely: median <strong>Critical Success Index (CSI) of 0.980</strong> (meaning flooded/dry cells overlapped almost identically), median <strong>high-hazard (H3+) agreement of 98.6%</strong>, depth-velocity hazard-class agreement of <strong>93.3%</strong>, and median peak water-surface elevation difference (MAE) of just <strong>0.025 m</strong>. Defining the baseline inside the same solver removes software discrepancies when comparing multi-scenario ensembles.
          </p>
        </div>

        <!-- D. Why Is Model Validation Important? -->
        <div class="ms-activity-card smc-section-card" id="db-d">
          <h3 class="smc-subheading">D. Why Is Model Validation Important?</h3>
          <p>
            A visually clean flood map does not automatically prove physical accuracy. Models should be stress-tested against independent tools, recorded disaster marks, satellite flood footprints, eyewitness timing, and parameter sensitivity (such as mesh size, roughness, inflow, or soil infiltration). Supplementary Note 2 and Table 2 evaluate <strong>three separate, site-uncalibrated historical disasters</strong> (these are distinct real-world cases—not a shared event, and their outcomes cannot be copied mechanically onto another dam without local data):
          </p>
          <div class="ms-activities-list" style="gap:0.75rem;">
            ${HISTORICAL_CASES.map(
              (hc) => `
              <div class="ms-subblock" style="border-left:4px solid #278DB5;">
                <h4>${escapeHtml(hc.event)}</h4>
                <p><strong>Setup:</strong> ${escapeHtml(hc.setup)}</p>
                <p style="margin-top:0.35rem;"><strong>Observed Evidence:</strong> ${escapeHtml(hc.evidence)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- E. Population and Settlement Exposure Mapping -->
        <div class="ms-activity-card smc-section-card" id="db-e">
          <h3 class="smc-subheading">E. Population and Settlement Exposure Mapping</h3>
          <p>
            Flood maps alone show water—not people. Combining inundation footprints with gridded demographic and settlement datasets reveals who lives inside or just outside mapped hazard zones and how communities grow over decades:
          </p>
          <ul class="smc-list">
            <li><strong>Official vs. missed exposure:</strong> Overlaying plausible multi-scenario footprints against statutory maps highlights population clusters outside official emergency maps.</li>
            <li><strong>Cross-checking demographic datasets:</strong> The supplementary analysis compares two independent global population grids—<strong>GHSL R2023A (2025)</strong> and constrained <strong>WorldPop R2025A</strong>—to verify that exposure findings are not artefacts of a single dataset.</li>
            <li><strong>Tracking settlement growth (1975–2025):</strong> Coarsened-exact-matched counterfactual comparisons (Supplementary Fig. 3b &amp; Table 4) assess whether built-up areas and populations inside core hazard zones grew differently from comparable nearby terrain outside the hazard footprint.</li>
          </ul>
        </div>

        <!-- F. Flood-Wave Arrival Time and Warning Lead Time -->
        <div class="ms-activity-card smc-section-card" id="db-f">
          <h3 class="smc-subheading">F. Understanding Flood-Wave Arrival Time and Warning Lead Time</h3>
          <p>
            <strong>Flood-wave arrival time</strong> measures how quickly floodwater reaches a downstream location after a breach initiates. Straight-line distance alone does not dictate arrival time: steep valley slopes, narrow gorges, initial water volume, and whether a breach happens in calm weather or during a large inflow flood strongly govern wave speed.
          </p>
          <p style="margin-bottom:0;">
            Some proximal communities face arrival windows under 30 or 60 minutes, while others sit several hours downstream. Knowing which settlements fall inside sub-hour zones helps emergency planners prioritise rapid alert mechanisms—while always keeping in mind that actual local evacuation plans require dedicated site-specific engineering and disaster-management authority review.
          </p>
        </div>

        <!-- G. What Is an Emergency Action Plan (EAP)? -->
        <div class="ms-activity-card smc-section-card" id="db-g">
          <h3 class="smc-subheading">G. What Is an Emergency Action Plan (EAP)?</h3>
          <p>
            An <strong>Emergency Action Plan (EAP)</strong> is a formal preparedness and response plan prepared for a dam to protect downstream life and property. Key components include identifying potentially affected settlements, keeping updated hazard and population-exposure data, defining clear multi-agency communication and early-warning chains, assigning responsibilities across local authorities, planning for more than one plausible breach/inflow scenario, and reviewing maps periodically as downstream settlements and datasets evolve.
          </p>
        </div>

        <!-- H. How Can GIS and Remote Sensing Support This Work? -->
        <div class="ms-activity-card smc-section-card" id="db-h">
          <h3 class="smc-subheading">H. How Can GIS and Remote Sensing Support This Work?</h3>
          <p>
            Geographic Information Systems (GIS) and satellite remote sensing provide essential spatial inputs connecting engineering hydraulics with community preparedness:
          </p>
          <ul class="smc-list">
            ${GIS_ROLES.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 4. Key Findings and Evidence -->
      <section class="ms-section" id="db-evidence">
        <h2 class="ms-section__heading">4. Key Findings and Evidence in This Supplementary Document</h2>
        <p class="ms-section__lead">
          All metrics below are tied strictly to the supplementary document's studied portfolio (15 Gujarat embankment dams, three historical validation events, and GHSL/WorldPop demographic grids under stated breach assumptions):
        </p>

        <div class="ms-activities-list">
          <article class="ms-activity-card">
            <h3 class="smc-subheading">4.1 Hydraulic Model Agreement (Page 5 &amp; Supplementary Table 1)</h3>
            <p>
              Across the 15 Gujarat dams (fair-weather statutory volumes from Bela <strong>0.9 Mm&sup3;</strong> to Wanakbori <strong>405.6 Mm&sup3;</strong>; <strong>1,151</strong> total ensemble runs F/D), the GPU subgrid solver matched regulatory HEC-RAS 2D runs closely:
            </p>
            <div class="wt-future-grid">
              <div class="wt-future-item"><strong>Median Extent CSI: 0.980</strong><span>Range across 15 dams: 0.946 (Dijio) to 0.996 (Wodisang).</span></div>
              <div class="wt-future-item"><strong>Median H3+ Agreement: 98.6%</strong><span>High-hazard cell agreement ranged from 96.4% to 99.2%.</span></div>
              <div class="wt-future-item"><strong>Peak Elevation MAE: 0.025 m</strong><span>Median absolute water-level difference of 2.5 cm across valleys.</span></div>
            </div>
          </article>

          <article class="ms-activity-card">
            <h3 class="smc-subheading">4.2 Historical Disaster Validation (Page 6 &amp; Supplementary Table 2)</h3>
            <p style="margin-bottom:0;">
              Without local calibration, multi-inflow and parameter ensembles reproduced observed flood marks and satellite extents reasonably while showing sensitivity to hydrological inflow (Derna exact-cell flood-mark median NSE 0.62 in Midway vs. 0.435 Armon / 0.72 Nemnem), resolution/roughness (Teton wave arrival within -20 to +30 min at 24.6 km Rexburg; CSI 0.737–0.756), and steppe soil infiltration (Sardoba Sentinel-1 coherent body hit rate 0.971 at 52.7 Mm3 with 0.737 FAR).
            </p>
          </article>

          <article class="ms-activity-card">
            <h3 class="smc-subheading">4.3 Official vs. Plausible Missed Exposure (Pages 7, 9–10 &amp; Supplementary Table 3)</h3>
            <p>
              Pooled across the 15 Gujarat valleys, substantial populations lie in plausible breach zones outside existing statutory single-scenario maps:
            </p>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Breach Regime (15 Gujarat Dams)</th>
                    <th>Official Map Exposed (GHSL)</th>
                    <th>Plausible Missed Exposed (GHSL)</th>
                    <th>Relative Density Multiplier</th>
                    <th>Missed Exposed (WorldPop)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Fair-Weather Breach</strong></td>
                    <td>72,604</td>
                    <td>10,300</td>
                    <td>4.32 &times;</td>
                    <td>10,329</td>
                  </tr>
                  <tr>
                    <td><strong>Design-Flood Breach</strong></td>
                    <td>196,078</td>
                    <td>34,207</td>
                    <td>1.46 &times;</td>
                    <td>49,402</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>

          <article class="ms-activity-card">
            <h3 class="smc-subheading">4.4 Robustness Checks (Page 8 &amp; Supplementary Fig. 4 / Table 4)</h3>
            <ul class="smc-list">
              <li><strong>Inequality metrics:</strong> Normalized Wagstaff (<em>W</em>) and absolute Erreygers (<em>E</em>) indices matched in sign across 100% of evaluable valleys (Spearman <em>&rho;</em> = 0.89), while pooled deprivation sorting failed spatial permutation nulls (<em>P</em> &ge; 0.22).</li>
              <li><strong>Demographic datasets:</strong> GHSL R2023A (2025) and constrained WorldPop R2025A aligned closely around the 1:1 diagonal for missed exposure across both breach regimes.</li>
              <li><strong>Settlement growth &amp; regimes:</strong> Counterfactual 1975–2025 growth ratios (<em>G</em>; pooled 2.37&times; in core vs. 2.86&times; exterior controls) remained consistent across fair-weather and design-flood footprints (<em>&rho;</em> = 0.81).</li>
            </ul>
          </article>

          <article class="ms-activity-card">
            <h3 class="smc-subheading">4.5 Flood-Wave Arrival Time Distribution (Page 11 &amp; Supplementary Table 5)</h3>
            <p style="margin-bottom:0;">
              Across the pooled 15-dam GHSL core exposure zone, <strong>2.6%</strong> of people are reached within &le; 30 min (fair-weather) and <strong>7.1%</strong> (<strong>4,594</strong> people) within &le; 60 min under fair-weather breaches versus <strong>6.8%</strong> (<strong>12,128</strong> people across a larger exposed total) under design-flood breaches. Individual shallow-storage valleys exhibit sharp sub-hour jumps under design floods—for example <strong>Ingorala</strong> rises from <strong>8.7% (143 people) to 46.0% (2,636 people)</strong> within 60 minutes, and small-base <strong>Bela</strong> rises from <strong>7.1% (2 people) to 68.2% (22 people)</strong>.
            </p>
          </article>
        </div>
      </section>

      <!-- 5. Why This Research Matters -->
      <section class="ms-section" id="db-why-matters">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">5. Why This Research Matters</h2>
          <p class="ms-outcomes-panel__disclaimer">
            This research demonstrates methodological reasons to move beyond single-scenario emergency mapping—not a promise that any model can predict every future flood perfectly:
          </p>
          <ul class="smc-list">
            ${WHY_RESEARCH_MATTERS.map((w) => `<li>${escapeHtml(w)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 6. Practical Benefits -->
      <section class="ms-section" id="db-benefits">
        <h2 class="ms-section__heading">6. Practical Benefits (Potential Applications Distinguished from Study Results)</h2>
        <p class="ms-section__lead">
          While the supplementary paper itself reports analytical evidence for 15 Gujarat dams and three historical benchmarks, applying multi-scenario and population-aware assessment methods offers seven potential planning benefits:
        </p>
        <div class="ms-outcomes-grid">
          ${PRACTICAL_BENEFITS.map(
            (b) => `
            <div class="ms-outcome-item">
              <h4>${escapeHtml(b.num)}. ${escapeHtml(b.title)}</h4>
              <p>${escapeHtml(b.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 7. Related Knowledge Resources -->
      <section class="ms-section" id="db-resources">
        <h2 class="ms-section__heading">7. Related Knowledge Resources (External Reference Collection)</h2>
        <p class="ms-section__lead">
          Related external dam-safety and research documents held separately for reference (distinct from WBADMIP field activities):
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>External Research &amp; Dam-Safety References</h3>
            <div class="ms-related-chips">
              ${
                suppDoc
                  ? `<a href="/#document/${encodeURIComponent(suppDoc.id)}" class="ms-resource-chip" data-db-doc="${escapeHtml(suppDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(suppDoc.title)}</span>
                    </a>`
                  : ''
              }
              ${
                mainPaperDoc
                  ? `<a href="/#document/${encodeURIComponent(mainPaperDoc.id)}" class="ms-resource-chip" data-db-doc="${escapeHtml(mainPaperDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(mainPaperDoc.title)}</span>
                    </a>`
                  : ''
              }
              ${
                tocDoc
                  ? `<a href="/#document/${encodeURIComponent(tocDoc.id)}" class="ms-resource-chip" data-db-doc="${escapeHtml(tocDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(tocDoc.title)}</span>
                    </a>`
                  : ''
              }
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Other External Technical Resource</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/smc-check-dams" class="ms-resource-chip" id="db-open-smc-link">
                <span class="badge badge--topic">External Reference</span>
                <span>Soil &amp; Moisture Conservation Works &ndash; Brushwood &amp; Geobag Check Dams (Tripura)</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#db-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-db-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-db-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-db-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openDbLightbox(
        el.getAttribute('data-db-zoom'),
        el.getAttribute('data-db-zoom-title'),
        el.getAttribute('data-db-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-db-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-db-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-db-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-db-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  const smcLink = containerEl.querySelector('#db-open-smc-link');
  if (smcLink) {
    smcLink.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToSmcCheckDams();
    });
  }
}
