/**
 * Fisheries Technical Note — Fish Pond Farming: Key Success Factors and Good Management Practices
 * -----------------------------------------------------------------------------------------------
 * Grounded in the scanned one-page Bengali field note "Organic Juice.PDF" (misnamed filename;
 * actual source: ADMIP Project – DPMU Paschim Medinipur Fish Farming Notes; portal record wbadmip-doc-012).
 *
 * Strictly distinguishes verified general principles (seed quality, nutritious feed, healthy
 * pond environment, balanced stocking & biological balance) from unclear scanned names,
 * probiotics, or bio-related preparation recipes marked "Requires Source Verification".
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const FOUR_FACTORS = [
  {
    num: '1',
    title: 'Quality Fish Seed',
    accent: 'fp-sub--blue',
    points: [
      'Choose active, visibly healthy, uniform-sized fingerlings suited to local pond conditions.',
      'Check seed vigour before stocking and avoid visibly weak, injured, or diseased fish.',
      'Handle and acclimatise seed gently during transport and release.',
      'Poor-quality seed weakens survival, slows growth, and limits overall pond productivity.',
    ],
  },
  {
    num: '2',
    title: 'Quality and Nutritious Fish Feed',
    accent: 'fp-sub--green',
    points: [
      'Fish require clean, balanced nutrition appropriate to species and life stage.',
      'Match feed quantity and feeding intervals to fish size and active appetite—not guesswork.',
      'Observe fish closely while feeding and avoid excess feed.',
      'Uneaten feed decays on the pond floor, depleting oxygen and degrading water quality. (Exact rations depend on verified local technical advice.)',
    ],
  },
  {
    num: '3',
    title: 'Healthy Pond Environment',
    accent: 'fp-sub--blue',
    points: [
      'Prepare the pond properly before stocking so soil and water start in good condition.',
      'Monitor dissolved oxygen, pH, temperature, water colour, and unusual odours.',
      'Avoid excessive organic waste buildup or nutrient overload.',
      'Watch fish behaviour closely and seek qualified fisheries advice whenever signs of poor water quality appear.',
    ],
  },
  {
    num: '4',
    title: 'Balanced Stocking and Pond Biological Conditions',
    accent: 'fp-sub--green',
    points: [
      'Keep stocking density matched to pond size, depth, water availability, species mix, and management capacity.',
      'Overstocking triggers crowding, oxygen stress, slow growth, and higher disease vulnerability.',
      'Support healthy biological balance and natural pond productivity rather than chasing excessive numbers.',
      'Stocking rates should always be determined with qualified local fisheries technical guidance.',
    ],
  },
];

const MANAGEMENT_STEPS = [
  { num: '1', title: 'Assess Pond Suitability', desc: 'Confirm reliable water retention, soil condition, sunlight access, and embankment safety.' },
  { num: '2', title: 'Inspect Pond Condition & Water Availability', desc: 'Check depth, inlet/outlet screens, silt load, and surrounding runoff risks.' },
  { num: '3', title: 'Prepare the Pond Properly', desc: 'Clean weeds and unwanted fish, prepare soil/bunds, and follow locally advised pre-stocking practices.' },
  { num: '4', title: 'Monitor Water Quality Before Stocking', desc: 'Verify colour, clarity, temperature, and water stability before releasing any fingerlings.' },
  { num: '5', title: 'Select Healthy Fish Seed', desc: 'Source vigorous, disease-free fingerlings from dependable hatcheries/nurseries.' },
  { num: '6', title: 'Stock at Expert-Recommended Density', desc: 'Adapt numbers and species strictly to pond area, water quality, and aeration capacity.' },
  { num: '7', title: 'Provide Balanced Feed', desc: 'Give clean, quality feed stored dry off the ground and adjusted to active feeding behaviour.' },
  { num: '8', title: 'Monitor Behaviour, Growth & Pond Conditions', desc: 'Watch daily feeding response, surface movement, water colour, and periodic sample growth.' },
  { num: '9', title: 'Spot Warning Signs Early', desc: 'Notice surface gasping, sluggishness, foul pond odours, or mortality promptly and consult experts.' },
  { num: '10', title: 'Maintain Pond Records', desc: 'Log stocking dates/counts, feed use, water observations, mortalities, and harvests consistently.' },
];

const PREVENTIVE_TABLE = [
  ['Poor-quality fish seed', 'Weak, injured, or inactive fingerlings', 'Obtain healthy, active seed from a reliable source'],
  ['Poor feeding practices', 'Uneaten feed floating/rotting or slow growth', 'Review feed quality, storage, and feeding routine'],
  ['Poor water quality', 'Unusual water colour, foul smell, or fish gasping at surface', 'Check water conditions and seek fisheries technical guidance'],
  ['Excessive stocking', 'Crowding, intense competition, and stress', 'Follow suitable stocking recommendations based on pond capacity'],
  ['Fish health concerns', 'Abnormal swimming, lesions, or unexpected mortality', 'Seek qualified fisheries expert support promptly'],
  ['Poor record keeping', 'Missing stocking, feeding, or observation history', 'Maintain simple, regular pond management logs'],
];

const EXPECTED_BENEFITS = [
  'Improved fish survival, vigour, and pond health',
  'More informed decisions on seed selection, stocking, and feeding',
  'Better daily pond hygiene and water-quality awareness',
  'Fewer avoidable losses from overfeeding or overcrowding',
  'Consistent pond monitoring and simple recordkeeping habits',
  'Potential support for stronger pond fish output and farm livelihoods',
  'Higher capability among WUA members managing community ponds',
];

const PRACTICAL_CHECKLIST = [
  'Pond suitability has been assessed.',
  'Pond condition has been inspected.',
  'Water quality is being monitored.',
  'Healthy fish seed has been selected.',
  'Stocking density has been determined using appropriate technical guidance.',
  'Suitable fish feed is being used.',
  'Feeding practices are monitored.',
  'Fish behaviour and health are observed regularly.',
  'Pond conditions are checked for unusual changes.',
  'Probiotic or other pond inputs are used only when appropriate and according to verified guidance.',
  'Stocking and feeding records are maintained.',
  'Technical support is sought when problems arise.',
];

const FP_CHECKLIST_KEY = 'wbadmip_fish_pond_checklist_v1';

function openFpLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="fp-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#fp-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderFishPondFarmingArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc012 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-012');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc012?.id || 'wbadmip-paschim-medinipur-fish-note-1p',
    title: 'Original Bengali Field Note – Fish Farming (ADMIP DPMU Paschim Medinipur)',
    fileType: 'PDF',
    fileName: 'Organic Juice.PDF',
    pageCount: 1,
    contentUrl: assetUrl('/assets/fish-pond-farming/Organic Juice.PDF'),
    downloadUrl: assetUrl('/assets/fish-pond-farming/Organic Juice.PDF'),
    allowDownload: true,
  };

  let savedChecks = {};
  try {
    savedChecks = JSON.parse(window.localStorage.getItem(FP_CHECKLIST_KEY) || '{}') || {};
  } catch (_) {
    savedChecks = {};
  }

  containerEl.innerHTML = `
    <article class="ms-article fp-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-fp-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-fp-cat="fisheries-pond-mgmt">Fisheries &amp; Pond Management</a>
          <span aria-hidden="true">/</span>
          <span>Fish Pond Farming Fundamentals</span>
        </nav>
        <div class="ms-meta-text">Language: Bengali (Source Note) &bull; ADMIP DPMU Paschim Medinipur &bull; 1 Page</div>
      </div>

      <!-- Resource Identification & Classification -->
      <section id="fp-overview">
        <header class="ms-hero fp-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-fp-cat="fisheries-pond-mgmt" style="text-decoration:none;">Primary Category: Fisheries &amp; Pond Management</a>
            <span class="badge badge--ftype">Content Type: Fisheries Technical Note / Practical Field Guide</span>
            <span class="badge badge--lang">Language: Bengali (Original Source)</span>
          </div>
          <h1 class="ms-hero__title">Fish Pond Farming &ndash; Key Success Factors and Good Management Practices</h1>
          <p class="ms-hero__subtitle fp-hero__subtitle">Understanding Fish Seed, Feed, Pond Environment and Pond Management</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">Fish Farming</span>
            <span class="tag-chip">Pond Management</span>
            <span class="tag-chip">Fish Seed</span>
            <span class="tag-chip">Fish Feed</span>
            <span class="tag-chip">Water Quality</span>
            <span class="tag-chip">Probiotics</span>
            <span class="tag-chip">Bio-Based Pond Management</span>
            <span class="tag-chip">Aquaculture</span>
            <span class="tag-chip">Farmer Livelihoods</span>
            <span class="tag-chip">WBADMIP</span>
          </div>
        </header>

        <div class="pq-safety-banner" style="margin-top:1rem;" role="note" aria-label="Source clarification and verification notice">
          <div class="pq-safety-banner__title">Source Clarification &amp; Verification Notice</div>
          <p>
            <strong>Source Reference:</strong> <strong>ADMIP Project &ndash; DPMU Paschim Medinipur Fish Farming Notes</strong> (1-page scanned Bengali notebook excerpt; original file named <code>Organic Juice.PDF</code>, portal record <code>wbadmip-doc-012</code>). <strong>Note:</strong> Despite the misleading filename, the scan is a fisheries field note—it is <em>not</em> about organic fruit juice and is <em>not</em> a complete manual.
          </p>
          <p style="margin-bottom:0;">
            <strong>Editorial Accuracy Rule:</strong> Uncertain handwriting, commercial product names, and bio-related preparation quantities in the scan are marked <strong>Requires Source Verification</strong> below and are not published as verified recipes or treatment dosages.
          </p>
        </div>
      </section>

      <!-- 3. Educational Infographic (Prominent Near Top) -->
      <section class="ms-section" id="fp-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Educational Illustration (Prepared to Explain the Topic &ndash; Not an Official WBADMIP Publication)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Fish Pond Farming Fundamentals &ndash; Key Success Factors, Pond Management and Good Practices</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Visual Overview: Four Core Factors, Key Practices &amp; Supportive Pond Care</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-fp-zoom="${assetUrl('/assets/fish-pond-farming/fish-pond-farming-infographic.jpg')}"
              data-fp-zoom-title="Fish Pond Farming Fundamentals – Educational Infographic"
              data-fp-zoom-cap="Educational visual summary illustrating Quality Fish Seed, Nutritious Fish Feed, Healthy Pond Environment, Balanced Stocking & Pond Biology, plus supportive management practices. Not an official WBADMIP print publication; consult local fisheries experts before applying pond inputs."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/fish-pond-farming/fish-pond-farming-infographic.jpg')}"
              alt="Educational infographic presenting Fish Pond Farming Fundamentals: Quality Fish Seed, Nutritious Fish Feed, Healthy Pond Environment, Balanced Stocking, and supportive practices"
              class="ms-clickable-img"
              data-fp-zoom="${assetUrl('/assets/fish-pond-farming/fish-pond-farming-infographic.jpg')}"
              data-fp-zoom-title="Fish Pond Farming Fundamentals – Educational Infographic"
              data-fp-zoom-cap="Educational visual summary illustrating Quality Fish Seed, Nutritious Fish Feed, Healthy Pond Environment, Balanced Stocking & Pond Biology, plus supportive management practices. Not an official WBADMIP print publication; consult local fisheries experts before applying pond inputs."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Overview:</strong> Designed to clarify the core themes in the Paschim Medinipur field note while emphasising that bio-based pond preparation and probiotics require verified local technical guidance.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali Field Note – Fish Farming -->
      <section class="ms-section" id="fp-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">Language: Bengali &bull; One-Page Scanned Field Note (Preserved Unchanged)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali Field Note &ndash; Fish Farming</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">Organic Juice.PDF (1 Page &bull; ADMIP DPMU Paschim Medinipur &bull; Language: Bengali)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Displayed upright respecting the PDF&rsquo;s native page orientation, with rotate, zoom, fullscreen, and download controls.</p>
            </div>
            <a href="${assetUrl('/assets/fish-pond-farming/Organic Juice.PDF')}" download="Organic Juice.PDF" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="fp-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 1-page Original Bengali Field Note&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Detailed Educational Explanation -->
      <section class="ms-section" id="fp-article">
        <h2 class="ms-section__heading">Understanding Fish Pond Farming: Key Success Factors and Good Management Practices</h2>

        <div class="ms-toc-strip" aria-label="Jump to section">
          <a href="#fp-a" class="ms-toc-pill" data-fp-scroll="fp-a"><span>A</span><span>Introduction</span></a>
          <a href="#fp-b" class="ms-toc-pill" data-fp-scroll="fp-b"><span>B</span><span>4 Success Factors</span></a>
          <a href="#fp-c" class="ms-toc-pill" data-fp-scroll="fp-c"><span>C</span><span>10-Step Process</span></a>
          <a href="#fp-d" class="ms-toc-pill" data-fp-scroll="fp-d"><span>D</span><span>Probiotics</span></a>
          <a href="#fp-e" class="ms-toc-pill" data-fp-scroll="fp-e"><span>E</span><span>Bio Preparation</span></a>
          <a href="#fp-f" class="ms-toc-pill" data-fp-scroll="fp-f"><span>F</span><span>Problems Table</span></a>
          <a href="#fp-checklist" class="ms-toc-pill" data-fp-scroll="fp-checklist"><span>Checklist</span><span>12-Point Review</span></a>
        </div>

        <!-- A. Introduction -->
        <div class="ms-activity-card smc-section-card fp-card--blue" id="fp-a">
          <h3 class="smc-subheading">A. Introduction &ndash; Why Proper Fish Pond Management Matters</h3>
          <p>
            Pond-based fish farming plays an important role in rural livelihoods by converting village water bodies into dependable sources of household nutrition and supplementary income alongside field crops. Under WBADMIP and Water User Association (WUA) initiatives, aquaculture naturally complements irrigation-supported agriculture and horticulture.
          </p>
          <p style="margin-bottom:0;">
            Successful fish farming requires far more than simply releasing fingerlings into standing water. Growth, survival, and pond stability depend on connecting <strong>quality fish seed</strong>, <strong>balanced nutritious feed</strong>, <strong>clean pond water conditions</strong>, and <strong>regular observation and record keeping</strong> throughout the culture cycle.
          </p>
        </div>

        <!-- B. Four Important Factors -->
        <div class="ms-activity-card smc-section-card fp-card--green" id="fp-b" style="margin-top:1rem;">
          <h3 class="smc-subheading">B. Four Important Factors for Successful Fish Farming</h3>
          <div class="wt-future-grid">
            ${FOUR_FACTORS.map(
              (f) => `
              <article class="ms-subblock ${f.accent}">
                <h4>${escapeHtml(f.num)}. ${escapeHtml(f.title)}</h4>
                <ul class="smc-list" style="margin:0.35rem 0 0;">
                  ${f.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                </ul>
              </article>
            `
            ).join('')}
          </div>
        </div>

        <!-- C. Pond Preparation and Management Process -->
        <div class="ms-activity-card smc-section-card" id="fp-c" style="margin-top:1rem;">
          <h3 class="smc-subheading">C. Pond Preparation and Management Process (10 Steps)</h3>
          <div class="wt-future-grid">
            ${MANAGEMENT_STEPS.map(
              (st) => `
              <div class="ms-subblock fp-sub--blue">
                <h4>${escapeHtml(st.num)}. ${escapeHtml(st.title)}</h4>
                <p style="margin:0;">${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- D. Understanding Probiotics in Fish Pond Management -->
        <div class="ms-activity-card smc-section-card fp-card--blue" id="fp-d" style="margin-top:1rem;">
          <h3 class="smc-subheading">D. Understanding Probiotics in Fish Pond Management</h3>
          <p>
            <strong>General Educational Overview:</strong> In aquaculture, probiotics refer to beneficial microbial preparations studied or used under technical guidance to support pond biological balance and help break down accumulated organic matter. They are supportive pond inputs—not substitutes for clean water management, aeration, sensible stocking density, or avoiding excess feed.
          </p>
          <p style="margin-bottom:0;">
            <strong>Source Note (<span style="color:#9B1C1C;font-weight:600;">Requires Source Verification</span>):</strong> The scanned Paschim Medinipur notebook mentions commercial probiotic/bio-input names near the top of the page. Because the scan quality and intended brand specifications require formal verification, specific commercial product names, dosages, and treatment intervals are intentionally omitted here. Always rely on verified product labels and qualified fisheries guidance.
          </p>
        </div>

        <!-- E. Bio-Based Pond Preparation – Technical Reference Pending Verification -->
        <div class="ms-activity-card smc-section-card" id="fp-e" style="margin-top:1rem;border-left:4px solid #D97706;">
          <h3 class="smc-subheading">E. Bio-Based Pond Preparation &ndash; Technical Reference Pending Verification</h3>
          <div class="pq-safety-banner" style="margin:0.5rem 0 0.75rem;" role="note">
            <div class="pq-safety-banner__title">Editorial Verification Notice</div>
            <p style="margin:0;">
              <strong>The preparation details and quantities in the scanned Bengali source require verification before being presented as an operational recommendation.</strong>
            </p>
          </div>
          <p style="margin-bottom:0;">
            At a general educational level, bio-based pond preparation methods aim to support beneficial microbial activity and organic nutrient conditioning in pond water before or during culture. Because microbial balances, water temperature, pond depth, and aeration vary widely across sites, any specific preparation recipe, fermentation period, or ingredient quantity must be verified from authoritative technical documentation and confirmed with a qualified fisheries specialist before field application.
          </p>
        </div>

        <!-- F. Common Problems and Preventive Practices -->
        <div class="ms-activity-card smc-section-card" id="fp-f" style="margin-top:1rem;">
          <h3 class="smc-subheading">F. Common Problems and Preventive Practices</h3>
          <p class="section-subtitle" style="margin:0 0 0.65rem;">General observation and prevention reference—not a veterinary diagnosis or chemical treatment manual:</p>
          <div class="table-wrap">
            <table class="data-table smc-table">
              <thead>
                <tr>
                  <th>Potential Problem</th>
                  <th>What Farmers Should Observe</th>
                  <th>Recommended Response</th>
                </tr>
              </thead>
              <tbody>
                ${PREVENTIVE_TABLE.map(
                  ([prob, obs, resp]) => `
                  <tr>
                    <td><strong>${escapeHtml(prob)}</strong></td>
                    <td>${escapeHtml(obs)}</td>
                    <td>${escapeHtml(resp)}</td>
                  </tr>
                `
                ).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- G. Expected Benefits -->
        <div class="cf-matters-panel" id="fp-g" style="margin-top:1rem;">
          <h3 class="smc-subheading" style="margin-top:0;">G. Expected Benefits</h3>
          <p class="ms-outcomes-panel__disclaimer">
            Potential benefits of following sound pond management practices (outcomes vary with local pond conditions and management—no guaranteed production or income figures are claimed):
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_BENEFITS.map((b, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(b)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Practical Fish Pond Management Checklist -->
      <section class="ms-section" id="fp-checklist">
        <h2 class="ms-section__heading">Practical Fish Pond Management Checklist</h2>
        <div class="ms-activity-card smc-section-card fp-card--green" style="margin-bottom:1.15rem;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.55rem;">
            <h3 class="smc-subheading" style="margin:0;">Fish Pond Management &ndash; Farmer&rsquo;s Practical Checklist</h3>
            <div style="display:flex;align-items:center;gap:0.65rem;">
              <span id="fp-check-progress" class="badge badge--lang">0 / ${PRACTICAL_CHECKLIST.length} checked</span>
              <button type="button" class="btn btn--secondary btn--sm" id="fp-check-reset">Reset</button>
            </div>
          </div>
          <p class="section-subtitle" style="margin:0 0 0.75rem;font-size:0.86rem;">
            Educational self-review tool saved locally in your browser—<em>not</em> an official government inspection or certification form.
          </p>
          <div class="tm-checklist-grid">
            ${PRACTICAL_CHECKLIST.map(
              (item, idx) => `
              <label class="tm-check-item">
                <input type="checkbox" class="fp-check-box tm-check-box" data-fp-idx="${idx}" ${savedChecks[idx] ? 'checked' : ''}>
                <span>${escapeHtml(item)}</span>
              </label>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Related Fisheries &amp; Pond-Based Livelihood Resources</h3>
        <div class="ms-resources-columns" id="fp-resources">
          <div class="ms-res-box">
            <h3>Fisheries &amp; Pond Management Guides</h3>
            <div class="ms-related-chips">
              ${
                doc012
                  ? `<a href="/#document/${encodeURIComponent(doc012.id)}" class="ms-resource-chip" data-fp-doc="${escapeHtml(doc012.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc012.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/pond-water-quality" class="ms-resource-chip" data-fp-route="pond-water-quality">
                <span class="badge badge--lang">Technical Guide</span>
                <span>Fish Pond Water Quality Management</span>
              </a>
              <a href="/knowledge/pangasius-culture" class="ms-resource-chip" data-fp-route="pangasius-culture">
                <span class="badge badge--lang">Farming Guide</span>
                <span>Pangasius Fish Culture &ndash; Pond Farming Guide</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-011')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-011').id)}" class="ms-resource-chip" data-fp-doc="${escapeHtml(findByLegacy('wbadmip-doc-011').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-011').title)}</span>
                    </a>`
                  : ''
              }
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Community Fisheries &amp; Category Links</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/adarshi-ass" class="ms-resource-chip" data-fp-route="adarshi-ass">
                <span class="badge badge--lang">Activity Guide</span>
                <span>Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries</span>
              </a>
              ${
                findByLegacy('wbadmip-doc-013')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-013').id)}" class="ms-resource-chip" data-fp-doc="${escapeHtml(findByLegacy('wbadmip-doc-013').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-013').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-fp-cat="fisheries-pond-mgmt">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Fisheries &amp; Pond Management Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Interactive checklist state
  const boxes = Array.from(containerEl.querySelectorAll('.fp-check-box'));
  const progressEl = containerEl.querySelector('#fp-check-progress');
  const updateProgress = () => {
    const doneCount = boxes.filter((b) => b.checked).length;
    if (progressEl) progressEl.textContent = `${doneCount} / ${boxes.length} checked`;
    const obj = {};
    boxes.forEach((b) => {
      if (b.checked) obj[b.getAttribute('data-fp-idx')] = true;
    });
    try {
      window.localStorage.setItem(FP_CHECKLIST_KEY, JSON.stringify(obj));
    } catch (_) {
      // Ignore storage quota errors
    }
  };
  updateProgress();
  boxes.forEach((b) => b.addEventListener('change', updateProgress));

  const resetBtn = containerEl.querySelector('#fp-check-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      boxes.forEach((b) => {
        b.checked = false;
      });
      updateProgress();
    });
  }

  containerEl.querySelectorAll('[data-fp-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-fp-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-fp-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-fp-cat') });
    });
  });

  containerEl.querySelectorAll('[data-fp-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openFpLightbox(
        el.getAttribute('data-fp-zoom'),
        el.getAttribute('data-fp-zoom-title'),
        el.getAttribute('data-fp-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-fp-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-fp-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-fp-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-fp-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-fp-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-fp-route');
      if (r === 'pond-water-quality') actions.navigateToPondWaterQuality();
      else if (r === 'pangasius-culture') actions.navigateToPangasiusCulture();
      else if (r === 'adarshi-ass') actions.navigateToAdarshiAss();
    });
  });

  const pdfHost = containerEl.querySelector('#fp-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }
}
