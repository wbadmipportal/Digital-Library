/**
 * External Technical Training Resource — Soil & Moisture Conservation Works
 * Brushwood and Geobag Check Dams (Tripura ELEMENT Project Reference)
 * -------------------------------------------------------------------------
 * Based directly on the 59-page training manual:
 *   "Training Material: Soil and Moisture Conservation Works – Brushwood and
 *    Geobag Check Dams" (ELEMENT Project, World Bank, Tripura State; prepared
 *    for Tripura Forest Department officials by Vivek P. Kapadia, Civil
 *    Engineering Department, IIT Gandhinagar).
 *
 * Clearly distinguished as an external Tripura ELEMENT reference, NOT an
 * approved WBADMIP engineering design or activity. Renders the full 59-page
 * PDF via the portal's existing PDF.js viewer above the visual guide and text.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const COMPARISON_ROWS = [
  {
    feature: 'Suitable Gullies & Streams',
    brushwood: 'Small gullies and steep upper-valley streams up to ~3 m wide at the top; catchments up to ~5 ha; bed of soil or soft weathered rock where stakes can be driven >= 0.6 m.',
    geobag: 'Small streams and nallahs where stones are scarce but sand/sandy soil is available; stream width up to ~6 m; catchments up to ~50 ha; firm bed slope up to ~10%.',
  },
  {
    feature: 'Height & Flow Limits',
    brushwood: 'Maximum height 1.25 m above stream bed (lateral ties required above 0.75 m). Avoid fast, large floods or hard rock/boulder beds.',
    geobag: 'Maximum height 1.25 m above stream bed. Larger dams (> 1.25 m), catchments > 50 ha, or velocities > 2.5 m/s require separate engineer design (gabion/masonry).',
  },
  {
    feature: 'Primary Materials',
    brushwood: 'Fresh wooden or bamboo stakes (1.5–3.0 m), fresh flexible brushwood (1–2 m), bamboo lateral/cross ties (40–60 mm), cane/coir lashings, apron stones (150–300 mm), and live cuttings.',
    geobag: 'IS 16653 needle-punched nonwoven UV-stabilised PP geobags (Type A: 0.70 x 0.40 m, ~30–35 kg; Type B: 0.90 x 0.55 m, ~65–75 kg), gritty sand/sandy fill (75–80% full), 200 g/m2 separator geotextile, UV-stabilised sewing thread.',
  },
  {
    feature: 'Durability & Care',
    brushwood: 'Low-cost first treatment (~3–5 years useful life). Bamboo decays in 2–3 years unless live self-rooting cuttings sprout and form a living hedge.',
    geobag: 'Requires strict machine/hand stitching at site, 1V:1.5H upstream & 1V:1H downstream face slopes, and 50–100 mm soil/grass cover within 30 days to protect bags from UV sunlight.',
  },
  {
    feature: 'Main Limitations',
    brushwood: 'Cannot withstand big flash floods, cannot be driven into rocky beds, and rots quickly if dry/brittle brushwood or missing lateral ties are used.',
    geobag: 'Custom-size IS 16653 bags must be procured and lab-tested; over-filled hard bags, clay-only fill, un-stitched tied mouths, or steep faces lead to sliding and piping.',
  },
];

const CONSTRUCTION_STEPS = [
  {
    num: '1',
    title: 'Survey the Micro-Watershed & Pick Suitable Sites',
    detail: 'Walk from ridge to valley with community/JFMC members; select a narrow, straight throat with firm banks (>= 10 m straight alignment or 3x width), avoiding bends, stream junctions, slipping banks, or waterfalls.',
  },
  {
    num: '2',
    title: 'Assess Gully Dimensions, Banks, Slope & Catchment',
    detail: 'Measure bed width (b), top firm-bank width (T), gully depth (D), and 10 m bed slope (S) with level instruments; record GPS location and confirm landowner/community consent.',
  },
  {
    num: '3',
    title: 'Select Check Dam Type & Height/Spacing Limits',
    detail: 'Match structure type to catchment and bed; cap height H at <= 1.25 m, <= 2/3 gorge depth, and <= bank depth minus 0.3 m freeboard; keep spacing L >= H / S + B so downstream ponding never floods the upstream apron.',
  },
  {
    num: '4',
    title: 'Prepare Site, Trench & Verified Materials',
    detail: 'Build in dry season (Nov–Apr) before monsoon; clear roots/debris, cut bed trench (0.2–0.3 m brushwood; >= 0.30 m geobag + separator fabric) and bank keys >= 0.50 m into firm soil.',
  },
  {
    num: '5',
    title: 'Build Core Frame or Staggered Bag Courses',
    detail: 'Drive double-row staggered stakes with progressive bamboo lateral/cross ties and thin tightly packed brushwood; or lay 75–80% filled stitched geobags with mouths tucked upstream, staggered brickwork joints, and wooden-rammer compaction.',
  },
  {
    num: '6',
    title: 'Form Central Notch, Raised Ends & Downstream Apron',
    detail: 'Keep the middle spillway notch lower (0.15–0.20 m / ~1 bag deep, >= 1/3 gully width) with raised keyed ends, and build an energy-dissipating apron (1.0–1.5 m or 1.5 x H) below the notch.',
  },
  {
    num: '7',
    title: 'Add Vegetation & UV / Soil Protection',
    detail: 'Plant fresh self-rooting live cuttings inside brushwood dams (late dry season Apr–May) and cover geobag crests/downstream faces with 50–100 mm of soil and grass/vetiver within 30 days.',
  },
  {
    num: '8',
    title: 'Inspect Completed Structure & Install Gauge',
    detail: 'Check against field checklist (keys, notch, apron, ties/seams), fix a painted bamboo gauge staff (zero at bed level) and number plate (e.g., BW-03 / GB-02), and take baseline photo-point images.',
  },
];

const TECHNICAL_TERMS = [
  { term: 'Upstream / Downstream', meaning: 'Upstream is the uphill side water flows from; downstream is the downhill side water flows toward.' },
  { term: 'Crest', meaning: 'The top surface of the check dam across the stream.' },
  { term: 'Notch (Spillway)', meaning: 'The lowered middle section of the crest (>= 1/3 channel width) that guides overflow safely over the centre instead of around the banks.' },
  { term: 'Apron', meaning: 'A protective stone or Type B geobag floor built just downstream of the dam (length >= 1.5 H, min. 1.0 m) where falling water lands.' },
  { term: 'Bank Key', meaning: 'The ends of the dam anchored at least 0.5 m into trenches dug into firm side banks so water cannot bypass or outflank the dam.' },
  { term: 'Freeboard', meaning: 'Safety height kept on the side banks above the raised ends of the dam (at least 0.3 m) to prevent bank overtopping.' },
  { term: 'Scour', meaning: 'Erosion or digging out of the stream bed or banks caused by fast or falling water—prevented by the apron and gentle drop.' },
  { term: 'Seepage & Piping', meaning: 'Slow water leakage through or beneath a structure (seepage) that can gradually wash out fine soil particles until a tunnel forms and the structure fails (piping).' },
];

const MONITORING_PRACTICES = [
  {
    title: 'Bamboo Gauge Staff (Silt & Flood Tracking)',
    desc: 'A straight 2–2.5 m bamboo pole painted in alternating 10 cm bands, driven 0.6 m into the bed 2–3 m upstream with zero set at completion bed level to read trapped silt and peak flood marks.',
  },
  {
    title: 'Fixed Photo Points & ID Number Plates',
    desc: 'Each structure carries a painted ID stone/board (e.g., BW-03, GB-02) matching the register, photographed with date/GPS from a marked bank peg before monsoon, after the first big storm, and post-monsoon.',
  },
  {
    title: 'Community Monitoring Register & Ratings',
    desc: 'Maintained by a 3–5 member JFMC monitoring team (including at least one woman and one youth, led by a trained barefoot SMC technician) rating each structure as Good, Needs small repair, or Needs major repair.',
  },
  {
    title: 'Timely Inspection & Storm Repairs',
    desc: 'Checked pre-monsoon (Apr–May), within 2 days of every heavy storm, monthly during monsoon (Jun–Sep), and post-monsoon (Oct–Nov) to re-tie brushwood, re-seal seepage, patch aprons, or replace torn/sun-damaged geobags.',
  },
];

const TRAINING_DAYS = [
  {
    day: 'Day 1',
    focus: 'SMC Principles, Watershed Walk & Measurements',
    summary: 'Classroom sessions on why SMC is needed, the ridge-to-valley approach (Part A), vegetative bunds, contour trenches, check dam selection/height/spacing rules, followed by building a bamboo A-frame and conducting a ridge-to-valley field walk measuring slope and gully depth at three sites.',
  },
  {
    day: 'Day 2',
    focus: 'Brushwood Check Dam Construction & Checklist',
    summary: 'Part B review of natural materials, self-rooting live cuttings, lateral/cross ties, bank keys, notch and apron, followed by full field construction of one brushwood check dam per 5–6 member group (complete with bamboo gauge staff and photo point) and peer inspection.',
  },
  {
    day: 'Day 3',
    focus: 'Geobag Check Dams, Monitoring, Kits & Estimates',
    summary: 'Morning Part C sessions and field practice filling, machine/hand-stitching, and placing geobags at 1V:1.5H upstream and 1V:1H downstream slopes; afternoon Part D sessions covering Beat-level equipment kits, community monitoring teams, and working out estimates from Day 1 field measurements.',
  },
];

const EXPECTED_OUTCOMES = [
  'Reduced soil erosion and slowed gully expansion in treated drainage lines',
  'Slower surface runoff and moderated downstream flash-flow intensity',
  'Reduced silt load reaching streams, village ponds, and reservoirs',
  'Improved local soil moisture supporting plantations and natural regeneration',
  'Stronger ridge-to-valley watershed protection before downstream structures',
  'Active community and JFMC participation in inspection and maintenance',
  'More sustainable management of local land and water resources',
];

function openSmcLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="smc-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#smc-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderSmcCheckDamsArticleView(containerEl, state, actions) {
  const existingDoc = (state.documents || []).find(
    (d) => (d.legacyId || d.legacy_id) === 'wbadmip-pending-004'
  );

  // Use static reliable PDF asset URL so the 59-page PDF renders identically for all visitors,
  // while keeping original attribution and optional download intact.
  const pdfDocRecord = {
    id: existingDoc?.id || 'tripura-smc-training-59p',
    title: 'Training Material: Soil and Moisture Conservation Works – Brushwood and Geobag Check Dams (Tripura ELEMENT Project)',
    fileType: 'PDF',
    fileName: 'Training Material - SMC Works, Brushwood and Geobag Check Dams, Tripura.pdf',
    pageCount: 59,
    contentUrl: assetUrl('/assets/smc-works/tripura-smc-training-material.pdf'),
    downloadUrl: assetUrl('/assets/smc-works/tripura-smc-training-material.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article smc-article">
      <!-- Breadcrumb -->
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-smc-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-smc-hash="#library">Technical Resources</a>
          <span aria-hidden="true">/</span>
          <span>Soil &amp; Moisture Conservation Works</span>
        </nav>
        <div class="ms-meta-text">External Reference &bull; 59-Page Training Manual (Draft for Consultation)</div>
      </div>

      <!-- Hero Title Block -->
      <header class="ms-hero smc-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: Project &amp; Scheme Information</span>
          <span class="badge badge--ftype">Content Type: Technical Training Resource</span>
          <span class="badge badge--lang">External Attribution: Tripura ELEMENT Project (World Bank)</span>
        </div>
        <h1 class="ms-hero__title">Soil &amp; Moisture Conservation Works &ndash; Brushwood and Geobag Check Dams</h1>
        <p class="ms-hero__subtitle smc-hero__subtitle">Practical Methods for Watershed Protection, Runoff Control and Sustainable Water Conservation</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Soil &amp; Moisture Conservation</span>
          <span class="tag-chip">Watershed Management</span>
          <span class="tag-chip">Check Dams</span>
          <span class="tag-chip">Brushwood Structures</span>
          <span class="tag-chip">Geobag Structures</span>
          <span class="tag-chip">Community-Based Maintenance</span>
        </div>
      </header>

      <!-- Mandatory Source Attribution Clarification Banner -->
      <section class="ms-section" id="smc-attribution">
        <div class="pq-safety-banner" role="note" aria-label="Source attribution notice">
          <div class="pq-safety-banner__title">External Technical Reference Attribution (Tripura ELEMENT Project)</div>
          <p>
            <strong>Original Source:</strong> <em>ELEMENT Project, World Bank, Tripura State</em>. Prepared for training officials of the <em>Tripura Forest Department</em> (Range Officers, Deputy Rangers, Foresters, Forest Guards, and JFMC barefoot SMC technicians) by <strong>Vivek P. Kapadia</strong>, Civil Engineering Department, IIT Gandhinagar (noted as a consultation draft in the source manual).
          </p>
          <p style="margin-bottom:0;">
            <strong>Important Clarification:</strong> This is a Tripura ELEMENT Project training manual kept here as an external technical reference—not an officially approved WBADMIP engineering design or activity. Site-specific construction always requires field survey, local soil/slope checks, and qualified engineering supervision.
          </p>
        </div>
      </section>

      <!-- 1. ORIGINAL SOURCE DOCUMENT (Embedded PDF.js Viewer) -->
      <section class="ms-section" id="smc-pdf-section">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Section 1 &bull; Original Source PDF (59 Pages)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Source Document</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <h3 class="reading-section__label" style="margin:0;">Training Material &ndash; SMC Works, Brushwood and Geobag Check Dams, Tripura (PDF)</h3>
            <a href="${assetUrl('/assets/smc-works/tripura-smc-training-material.pdf')}" download="Training Material - SMC Works, Brushwood and Geobag Check Dams, Tripura.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="smc-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 59-page Tripura SMC Training Manual&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. VISUAL GUIDE (Supplementary Infographic) -->
      <section class="ms-section" id="smc-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Section 2 &bull; Supplementary Visual Explanation</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Visual Guide</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Soil &amp; Moisture Conservation &ndash; Brushwood and Geobag Check Dams</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-smc-zoom="${assetUrl('/assets/smc-works/smc-visual-guide.jpg')}"
              data-smc-zoom-title="Visual Guide — Soil & Moisture Conservation (Brushwood and Geobag Check Dams)"
              data-smc-zoom-cap="Supplementary overview infographic illustrating the ridge-to-valley sequence, key structural components of brushwood and geobag check dams, and the 6-step implementation cycle."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/smc-works/smc-visual-guide.jpg')}"
              alt="Visual Guide illustrating Soil and Moisture Conservation ridge-to-valley approach, brushwood check dam, geobag check dam, and six implementation steps"
              class="ms-clickable-img"
              data-smc-zoom="${assetUrl('/assets/smc-works/smc-visual-guide.jpg')}"
              data-smc-zoom-title="Visual Guide — Soil & Moisture Conservation (Brushwood and Geobag Check Dams)"
              data-smc-zoom-cap="Supplementary overview infographic illustrating the ridge-to-valley sequence, key structural components of brushwood and geobag check dams, and the 6-step implementation cycle."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            Supplementary visual overview of the ridge-to-valley sequence, structural anatomy, and field workflow. This diagram complements—but does not replace—the 59-page original training manual above. Click the image to inspect at full resolution.
          </figcaption>
        </figure>
      </section>

      <!-- 3. DETAILED EXPLANATION (Sections A to I) -->
      <section class="ms-section" id="smc-detailed-explanation">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Section 3 &bull; Complete Educational Guide (Derived from Pages 1–59)</span>
          <h2 class="ms-section__heading">Detailed Explanation</h2>
        </div>

        <div class="ms-toc-strip" aria-label="Jump to SMC section">
          <a href="#smc-a" class="ms-toc-pill" data-smc-scroll="smc-a"><span>A</span><span>What Is SMC?</span></a>
          <a href="#smc-b" class="ms-toc-pill" data-smc-scroll="smc-b"><span>B</span><span>Why Important?</span></a>
          <a href="#smc-c" class="ms-toc-pill" data-smc-scroll="smc-c"><span>C</span><span>Ridge to Valley</span></a>
          <a href="#smc-d" class="ms-toc-pill" data-smc-scroll="smc-d"><span>D</span><span>Check Dam Types</span></a>
          <a href="#smc-e" class="ms-toc-pill" data-smc-scroll="smc-e"><span>E</span><span>Planning &amp; Terms</span></a>
          <a href="#smc-f" class="ms-toc-pill" data-smc-scroll="smc-f"><span>F</span><span>Monitoring</span></a>
          <a href="#smc-g" class="ms-toc-pill" data-smc-scroll="smc-g"><span>G</span><span>Beneficiaries</span></a>
          <a href="#smc-h" class="ms-toc-pill" data-smc-scroll="smc-h"><span>H</span><span>Outcomes</span></a>
          <a href="#smc-i" class="ms-toc-pill" data-smc-scroll="smc-i"><span>I</span><span>3-Day Training</span></a>
        </div>

        <!-- A. What Is Soil & Moisture Conservation? -->
        <div class="ms-activity-card smc-section-card" id="smc-a">
          <h3 class="smc-subheading">A. What Is Soil &amp; Moisture Conservation?</h3>
          <p>
            As defined in Part A1 of the manual, <strong>Soil and Moisture Conservation (SMC)</strong> means keeping fertile topsoil in place and holding rainwater on the land long enough for it to soak into the ground.
          </p>
          <p style="margin-bottom:0;">
            Instead of relying on standalone concrete works, SMC combines simple physical structures (trenches, bunds, and low check dams) with living vegetation (grass strips, shrubs, live cuttings, and trees) under a <strong>“slow, spread and sink”</strong> principle—so runoff slows down, soil stays in place, and ground moisture lasts longer after the rains.
          </p>
        </div>

        <!-- B. Why Is It Important? -->
        <div class="ms-activity-card smc-section-card" id="smc-b">
          <h3 class="smc-subheading">B. Why Is It Important?</h3>
          <p>
            In high-rainfall hill and undulating terrains (the manual cites roughly <strong>2,000–2,500 mm annual monsoon rainfall</strong> mostly between May and October in Tripura), intense storms strike steep and cleared or fallow <em>jhum</em> slopes, creating six connected challenges:
          </p>
          <ul class="smc-list">
            <li><strong>Soil erosion and gully formation:</strong> Bare soil washes off quickly and carves deepening gullies across productive land.</li>
            <li><strong>Fast surface runoff and downstream flooding:</strong> Rapid water rush causes flash floods in lower valleys while leaving little moisture behind.</li>
            <li><strong>Loss of fertile topsoil:</strong> Nutrients and organic surface soil are stripped away before plantations or crops can establish.</li>
            <li><strong>Silt accumulation downstream:</strong> Eroded silt clogs streams, village ponds, and water storage reservoirs.</li>
            <li><strong>Groundwater recharge and dry-season springs:</strong> Letting water soak in uphill helps springs, wells, and baseflows keep flowing longer into dry months.</li>
            <li><strong>Support for plantations, crops and livelihoods:</strong> Higher root-zone moisture supports healthier forest regeneration, agroforestry, crops, fodder, and local wage work.</li>
          </ul>
        </div>

        <!-- C. How Does the Ridge-to-Valley Approach Work? -->
        <div class="ms-activity-card smc-section-card" id="smc-c">
          <h3 class="smc-subheading">C. How Does the Ridge-to-Valley Approach Work?</h3>
          <p>
            A core rule in Part A4–A5 is <strong>treat the micro-watershed from ridge to valley</strong>—working from the highest slopes downward so lower structures are not overwhelmed by uncontrolled storm runoff and heavy silt from bare slopes above:
          </p>
          <div class="smc-r2v-grid">
            <div class="smc-r2v-step">
              <span class="smc-r2v-zone">1. Ridge &amp; Upper Slopes</span>
              <strong>Contour Trenches (CCT &amp; SCT) &amp; Cover</strong>
              <p>Continuous Contour Trenches (with cross bunds every 5 m) and Staggered Contour Trenches (2–3 m trenches with gaps on 20–50% slopes; half-moon pits above 50%) trap rainwater where it falls alongside saplings and fire/grazing protection.</p>
            </div>
            <div class="smc-r2v-step">
              <span class="smc-r2v-zone">2. Middle Slopes</span>
              <strong>Vegetative Bunds &amp; Grass Strips</strong>
              <p>On slopes up to ~33%, contour bunds and dense grass hedgerows (such as vetiver, broom grass, hybrid Napier, or pineapple strips) break long slopes into short segments and build natural terraces over time.</p>
            </div>
            <div class="smc-r2v-step">
              <span class="smc-r2v-zone">3. Drainage Lines</span>
              <strong>Brushwood &amp; Geobag Check Dams</strong>
              <p>Low barriers (&lt;= 1.25 m high) placed sequentially along gullies and streams slow channel velocity, trap washed silt behind them, and halt head-ward gully deepening.</p>
            </div>
            <div class="smc-r2v-step">
              <span class="smc-r2v-zone">4. Valley &amp; Outlets</span>
              <strong>Water Storage &amp; Percolation</strong>
              <p>Farm ponds, percolation tanks, and spring-protection works at the outlet hold cleaner water safely after upstream silt and velocity have already been reduced.</p>
            </div>
          </div>
        </div>

        <!-- D. Understanding the Two Check Dam Types -->
        <div class="ms-activity-card smc-section-card" id="smc-d">
          <h3 class="smc-subheading">D. Understanding the Two Check Dam Types</h3>
          <p>
            Both brushwood and geobag check dams in the training manual are intentionally capped at <strong>1.25 m maximum height above the stream bed</strong>—because doubling dam height increases water pressure roughly fourfold and overturning force eightfold, while increasing scour hole depth and seepage/piping failure risks.
          </p>

          <div class="ms-activity-grid" style="margin-bottom:0.9rem;">
            <div class="ms-subblock smc-sub--brush">
              <h4>1. Brushwood Check Dam (Part B)</h4>
              <ul>
                <li><strong>Natural materials:</strong> Built from freshly cut stakes (1.5–3.0 m long, 75–125 mm thick), fresh flexible brushwood (1–2 m, non-brittle), bamboo runners/lashings, and apron stones—nothing needs factory purchase.</li>
                <li><strong>Double-row staggered stakes:</strong> Driven &gt;= 0.6 m deep (or &gt;= H above 0.75 m) in two rows spaced 0.5–0.6 m apart (stakes 0.3–0.4 m apart).</li>
                <li><strong>Lateral &amp; cross ties:</strong> Horizontal bamboo runners (40–60 mm) lashed at mid-height/one-third/two-thirds levels and tops with cross ties every 0.5–1.0 m so all stakes act as one rigid frame.</li>
                <li><strong>Notch, bank keys &amp; apron:</strong> Central spillway notch (0.15–0.20 m lower than ends, &gt;= 1/3 width), ends keyed &gt;= 0.5 m into firm banks, upstream base sealed with soil/stones, and a 1.0–1.5 m (or 1.5 x H) stone/pegged-brushwood apron.</li>
                <li><strong>Live self-rooting cuttings:</strong> Green cuttings of local sprouting species (such as <em>Gliricidia</em>, <em>Erythrina</em>, <em>Vitex negundo</em>—avoiding invasive <em>Ipomoea carnea</em>) planted late in dry season turn the dam into a living hedge before bamboo decays in 2–3 years.</li>
              </ul>
            </div>

            <div class="ms-subblock smc-sub--geo">
              <h4>2. Geobag Check Dam (Part C)</h4>
              <ul>
                <li><strong>Geotextile bags &amp; quality:</strong> Needle-punched nonwoven UV-stabilised polypropylene bags (IS 16653:2017; woven grain/cement bags disallowed). Type A (~30–35 kg filled) forms the dam body; heavy Type B (~65–75 kg) forms foundation, keys, crest/notch, and apron.</li>
                <li><strong>Filling &amp; site closing:</strong> Filled 75–80% with clean gritty sand or sandy loam (&lt;= 2% organic matter, stones &lt;= 50 mm; clay not used alone), closed by portable bag-closer or double-fold hand stitch (never tied with string) and checked via a 0.5 m drop test.</li>
                <li><strong>Placement &amp; face slopes:</strong> Foundation trench &gt;= 0.30 m deep lined with 200 g/m&sup2; separator fabric; staggered brickwork joints with closed mouths facing upstream; upstream face no steeper than <strong>1V:1.5H</strong> and downstream face no steeper than <strong>1V:1H</strong>.</li>
                <li><strong>Notch, keys &amp; apron:</strong> Crest at least 2 bags (0.60 m) wide with a central notch (~1 bag deep, &gt;= 1/3 width), keys &gt;= 0.50 m into banks and &gt;= 0.30 m above flood level, plus a two-layer Type B apron (1.5 x H, min. 1.0 m).</li>
                <li><strong>Soil &amp; grass cover:</strong> Exposed bags must be covered within <strong>30 days</strong> using 50–100 mm soil and local grass/vetiver to prevent UV sunlight degradation, and torn bags must be replaced promptly.</li>
              </ul>
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Comparison Aspect</th>
                  <th>Brushwood Check Dam</th>
                  <th>Geobag Check Dam</th>
                </tr>
              </thead>
              <tbody>
                ${COMPARISON_ROWS.map(
                  (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.feature)}</strong></td>
                    <td>${escapeHtml(r.brushwood)}</td>
                    <td>${escapeHtml(r.geobag)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- E. How Are These Structures Planned and Constructed? -->
        <div class="ms-activity-card smc-section-card" id="smc-e">
          <h3 class="smc-subheading">E. How Are These Structures Planned and Constructed?</h3>
          <p>
            Follow this 8-step field planning and construction sequence under qualified technical guidance (the spacing rule <code>L &gt;= H / S + B</code> ensures the downstream pond never submerges the upstream dam's foundation or apron):
          </p>
          <div class="vc-steps-grid" style="margin-bottom:0.95rem;">
            ${CONSTRUCTION_STEPS.map(
              (st) => `
              <div class="vc-step-card">
                <span class="vc-step-num">Step ${escapeHtml(st.num)}</span>
                <h4>${escapeHtml(st.title)}</h4>
                <p>${escapeHtml(st.detail)}</p>
              </div>
            `
            ).join('')}
          </div>

          <h4 style="margin:0 0 0.5rem; font-family:'Poppins',sans-serif; font-size:16px; color:#173F68;">Key Engineering Terms Explained Simply</h4>
          <div class="ms-synergy-grid">
            ${TECHNICAL_TERMS.map(
              (t) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(t.term)}</div>
                <p>${escapeHtml(t.meaning)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- F. Why Are Monitoring and Maintenance Important? -->
        <div class="ms-activity-card smc-section-card" id="smc-f">
          <h3 class="smc-subheading">F. Why Are Monitoring and Maintenance Important?</h3>
          <p>
            The manual stresses that <strong>“an unmaintained structure often fails in its second or third monsoon.”</strong> Part D defines practical, low-cost monitoring tools kept at village and Beat level (alongside locally built bamboo A-frames, water-tube levels, line levels, and measuring tapes):
          </p>
          <div class="ms-synergy-grid">
            ${MONITORING_PRACTICES.map(
              (mp) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(mp.title)}</div>
                <p>${escapeHtml(mp.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- G. Who Can Benefit? -->
        <div class="ms-activity-card smc-section-card" id="smc-g">
          <h3 class="smc-subheading">G. Who Can Benefit? (Roles &amp; Beneficiaries in the Source Manual)</h3>
          <ul class="smc-list">
            <li><strong>Local Communities &amp; Village Institutions:</strong> Know local drainage paths, help choose agreed dam sites without land disputes, and benefit from steadier water and reduced gully loss.</li>
            <li><strong>Joint Forest Management Committees (JFMCs):</strong> Participate in watershed walks, maintain the community monitoring register, and organise small monsoon repairs (e.g., via maintenance funds or convergence labour).</li>
            <li><strong>Trained Local Community Members (Barefoot SMC Technicians):</strong> Trained JFMC members who mark contours with A-frames, build works with villagers, read gauge staffs, and lead 3–5 member village monitoring teams.</li>
            <li><strong>Forest &amp; Field Officials:</strong> Range Officers, Deputy Rangers, Foresters, Forest Guards, and Beat Officers who plan estimates (from field measurements + Schedule of Rates), supervise quality, keep Beat kits, and review quarterly registers.</li>
            <li><strong>Farmers &amp; Rural Households:</strong> Benefit from conserved root-zone moisture, protected fields below treated gullies, fodder/grass bunds (such as broom grass), and local implementation wage opportunities.</li>
          </ul>
        </div>

        <!-- H. Expected Outcomes -->
        <div class="ms-activity-card smc-section-card" id="smc-h">
          <div class="ms-outcomes-panel">
            <h3 class="smc-subheading" style="margin-top:0;">H. Expected Outcomes</h3>
            <p class="ms-outcomes-panel__disclaimer">
              These reflect the intended conservation outcomes when works are properly sited, constructed with vegetation, and maintained—they are potential benefits rather than guaranteed field performance on every site:
            </p>
            <div class="ms-outcomes-grid">
              ${EXPECTED_OUTCOMES.map(
                (out) => `
                <div class="ms-outcome-item">
                  <p style="margin:0; font-weight:500; color:#173F68;">${escapeHtml(out)}</p>
                </div>
              `
              ).join('')}
            </div>
          </div>
        </div>

        <!-- I. Training and Practical Learning -->
        <div class="ms-activity-card smc-section-card" id="smc-i">
          <h3 class="smc-subheading">I. Training and Practical Learning (3-Day Field Programme)</h3>
          <p>
            The manual pairs short classroom sessions with hands-on field work in small 5–6 member groups (each including at least one JFMC member), with an option to condense field sessions into 2 days only if quantity-estimation exercises remain intact:
          </p>
          <div class="wt-future-grid">
            ${TRAINING_DAYS.map(
              (td) => `
              <div class="wt-future-item">
                <strong>${escapeHtml(td.day)}: ${escapeHtml(td.focus)}</strong>
                <span>${escapeHtml(td.summary)}</span>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 4. Related Verified Watershed & Irrigation Resources -->
      <section class="ms-section" id="smc-related">
        <h2 class="ms-section__heading">Related Water &amp; Watershed Resources in Portal</h2>
        <p class="ms-section__lead">
          The resources below are verified water-detention and surface-irrigation materials already in the portal (kept separate from Tripura ELEMENT specifications):
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Original Document Record</h3>
            <div class="ms-related-chips">
              ${
                existingDoc
                  ? `<a href="/#document/${encodeURIComponent(existingDoc.id)}" class="ms-resource-chip" data-smc-doc="${escapeHtml(existingDoc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(existingDoc.title)}</span>
                    </a>`
                  : ''
              }
              <a href="${assetUrl('/assets/smc-works/tripura-smc-training-material.pdf')}" download="Training Material - SMC Works, Brushwood and Geobag Check Dams, Tripura.pdf" class="ms-resource-chip">
                <span class="badge badge--ftype">Download PDF</span>
                <span>Tripura SMC Works Manual (59 Pages)</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>WBADMIP Surface Flow &amp; Water Detention Videos</h3>
            <div class="ms-related-chips">
              <a href="/media/youtube/bIbuCSZiOg8" class="ms-resource-chip ms-resource-chip--video" data-smc-vid="bIbuCSZiOg8">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Developing Old Creeks to Harness Rainwater for irrigation in the Sundarban</span>
              </a>
              <a href="/media/youtube/MYUvCb-wjOY" class="ms-resource-chip ms-resource-chip--video" data-smc-vid="MYUvCb-wjOY">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Water Detention Structures in 24 Paragana, South</span>
              </a>
              <a href="/media/youtube/159pH4HBjL8" class="ms-resource-chip ms-resource-chip--video" data-smc-vid="159pH4HBjL8">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Maltinijhora SFMIS Mirik Block Darjeeling</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Mount live PDF.js viewer cleanly into #smc-pdf-viewer-host
  const pdfHost = containerEl.querySelector('#smc-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfDocRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-smc-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-smc-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-smc-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openSmcLightbox(
        el.getAttribute('data-smc-zoom'),
        el.getAttribute('data-smc-zoom-title'),
        el.getAttribute('data-smc-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-smc-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-smc-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-smc-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-smc-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-smc-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-smc-vid'));
    });
  });
}
