/**
 * Institutional Development Guide — Strengthening Water User Associations – 20 Characteristics of an Effective WUA
 * -----------------------------------------------------------------------------------------------------------------
 * Grounded directly in the single-page Bengali circular diagram:
 *   "WUA_Strength_Malda.pdf" (issued by DPMU Malda, Madhabnagar, West Bengal — Adarshi /
 *   WBADMIP, WRI&DD, Government of West Bengal; portal record wbadmip-doc-005).
 *
 * Linked cleanly under WUA & Community Development (Primary Category) and Institutional
 * Development (Related Category) — never inventing financial rates, deadlines, or claims.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const GROUP_PLANNING = [
  { num: '1', bn: 'ভবিষ্যৎ পরিকল্পনা', title: 'Future Planning', desc: 'Identifying long-term institutional, maintenance, machinery, and community livelihood priorities so the WUA develops steadily beyond single seasons.' },
  { num: '2', bn: 'শস্য পরিকল্পনা', title: 'Crop Planning', desc: 'Aligning crop selection across Kharif, Rabi, and summer seasons with available water volume, local soil suitability, and farmers’ livelihood needs.' },
  { num: '3', bn: 'সেচ পরিকল্পনা', title: 'Irrigation Planning', desc: 'Preparing realistic pumping and water-delivery schedules based on command-area requirements and seasonal water availability.' },
  { num: '4', bn: 'জলের সুসংহত বণ্টন', title: 'Efficient Water Distribution', desc: 'Operating agreed, transparent water-sharing arrangements so head-end and tail-end farmers access irrigation fairly with fewer disputes.' },
  { num: '5', bn: 'জলের পরিষেবা মূল্য', title: 'Valuing Water Resources (Water Service Charges)', desc: 'Original Bengali label "জলের পরিষেবা মূল্য" (Water Service Charges): treating irrigation water as a shared finite resource whose service requires responsible use and collective stewardship.' },
];

const GROUP_PARTICIPATION = [
  { num: '6', bn: 'নিয়মিত সভা', title: 'Regular Meetings', desc: 'Holding periodic member and committee meetings to review irrigation progress, solve local difficulties, approve plans, and keep decisions accountable.' },
  { num: '7', bn: 'মহিলাদের অগ্রাধিকার', title: "Women's Participation", desc: 'Encouraging meaningful involvement and priority for women in WUA leadership, meetings, bookkeeping, fisheries, horticulture, and allied livelihoods.' },
  { num: '8', bn: 'মাসিক চাঁদা', title: 'Monthly Membership Contributions', desc: 'Regular small member contributions support day-to-day institutional administration and shared obligations. Contribution rates always follow applicable WUA decisions and approved rules (no fixed rate is assumed here).' },
];

const GROUP_FINANCE = [
  { num: '9', bn: 'খাতাপত্র রক্ষণাবেক্ষণ', title: 'Maintaining Accounts and Records', desc: 'Keeping systematic membership lists, contribution registers, water-charge logs, printed receipts, expenditure vouchers, meeting minutes, and scheme maintenance books.' },
  { num: '10', bn: 'অর্থ ব্যাঙ্কে জমা করা', title: 'Depositing Funds in a Bank', desc: 'Handling institutional collections responsibly through the WUA’s designated bank account rather than unrecorded cash custody.' },
  { num: '11', bn: 'বার্ষিক অডিট', title: 'Annual Audit', desc: 'Conducting annual verification of WUA accounts to uphold transparency, catch errors early, and strengthen member trust.' },
  { num: '12', bn: 'বার্ষিক প্রতিবেদন প্রকাশ ও বার্ষিক সাধারণ সভা', title: 'Annual Reports and General Meetings', desc: 'Publishing the annual report and presenting audited accounts and activities at the Annual General Meeting so all members review performance and future priorities together.' },
  { num: '13', bn: 'রেজিস্ট্রেশন পুনর্নবীকরণ', title: 'Registration and Renewal', desc: 'Keeping formal institutional registration active and renewing applicable society records in line with relevant government rules.' },
];

const GROUP_AGRI = [
  { num: '14', bn: 'প্রশিক্ষণে অংশগ্রহণ', title: 'Participation in Training', desc: 'Attending institutional, technical, agricultural, and exposure trainings to build practical knowledge across committees and farmer members.' },
  { num: '15', bn: 'বিজ্ঞানভিত্তিক ও আধুনিক কৃষি', title: 'Scientific and Modern Agriculture', desc: 'Adopting improved cultivation methods—such as seed treatment, line sowing, balanced crop nutrition, and water-efficient farming—suited to local conditions.' },
  { num: '16', bn: 'পরিবেশ-বান্ধব চাষ', title: 'Environment-Friendly Farming', desc: 'Practising responsible soil management, organic manuring/vermicomposting, sensible water use, and eco-conscious pest management.' },
];

const GROUP_INFRA = [
  { num: '17', bn: 'সেচ পরিকাঠামোর যত্ন', title: 'Maintenance of Irrigation Infrastructure', desc: 'Organising routine inspection, channel/site cleaning, timely authorised repair, responsible operation, and shared custody of pumps and distribution networks.' },
  { num: '18', bn: 'বিভিন্ন দপ্তরের সাথে সংযোগ স্থাপন', title: 'Coordination with Different Departments', desc: 'Working proactively with WRI&DD, Agriculture, Horticulture, Fisheries, and rural development offices for guidance, demonstrations, and training.' },
  { num: '19', bn: 'সুশাসন ও কর্মকাণ্ডের স্ব-মূল্যায়ন', title: 'Good Governance and Self-Evaluation', desc: 'Practising transparent, inclusive leadership while reviewing the WUA’s own strengths and gaps to drive continuous improvement.' },
  { num: '20', bn: 'বাজার সংযুক্তিকরণ', title: 'Market Linkages', desc: 'Exploring better local and regional buyer linkages, collective marketing, and improved handling for farm, horticulture, and fishery outputs.' },
];

const INSTITUTIONAL_CYCLE = [
  { step: '1', title: 'Organise Members', desc: 'Form an inclusive farmer institution with clear membership and shared identity.' },
  { step: '2', title: 'Plan Together', desc: 'Align seasonal crops, irrigation schedules, and future goals through open meetings.' },
  { step: '3', title: 'Manage Water', desc: 'Operate infrastructure responsibly and share water equitably across all plots.' },
  { step: '4', title: 'Maintain Records & Assets', desc: 'Keep transparent cashbooks, bank deposits, audits, and well-kept physical schemes.' },
  { step: '5', title: 'Review Performance', desc: 'Use annual reports, general meetings, and self-evaluation to spot gaps early.' },
  { step: '6', title: 'Strengthen Livelihoods', desc: 'Connect training, modern farming, departmental convergence, and market linkages.' },
  { step: '7', title: 'Sustain the Institution', desc: 'Stronger trust, valid renewal, and accountable funds feed straight back into ongoing member unity.' },
];

const WHY_STRENGTH_MATTERS = [
  { num: '1', title: 'Collective Planning Improves Coordination', desc: 'Shared crop and water calendars reduce clashes at peak irrigation weeks.' },
  { num: '2', title: 'Regular Meetings Support Accountability', desc: 'Open forums keep committees answerable and turn individual complaints into joint action.' },
  { num: '3', title: 'Financial Transparency Builds Trust', desc: 'Printed receipts, bank accounts, and annual audits reassure members that contributions protect their scheme.' },
  { num: '4', title: "Women's Participation Strengthens Inclusion", desc: 'Priority for women broadens institutional leadership and diversifies household enterprises.' },
  { num: '5', title: 'Maintenance Protects Irrigation Assets', desc: 'Routine care keeps tubewells, lifts, pumps, and channels working reliably.' },
  { num: '6', title: 'Training Improves Institutional Capacity', desc: 'Continuous learning helps committees manage both engineering O&M and modern agronomy.' },
  { num: '7', title: 'Market Linkages Support Livelihoods', desc: 'Better buyer connections help farmers capture fairer value from diversified produce.' },
  { num: '8', title: 'Self-Evaluation Guides Continuous Improvement', desc: 'Honest periodic review lets WUAs catch governance or technical weaknesses before they stall.' },
];

const EXPECTED_OUTCOMES = [
  'Stronger, more accountable WUA governance',
  'Higher and more consistent member participation',
  'Better-coordinated seasonal irrigation planning',
  'More transparent financial management and banking',
  'Improved preventive maintenance of irrigation assets',
  'Greater member awareness of sustainable agricultural methods',
  'Stronger working linkages with relevant government departments',
  'Deeper community ownership of shared schemes',
  'Improved pathways for agricultural and allied livelihoods',
];

const SELF_ASSESSMENT_ITEMS = [
  'Are regular meetings being conducted and recorded in minute books?',
  'Are women participating actively in institutional meetings, committees, and activities?',
  'Are seasonal irrigation and crop plans prepared collectively ahead of sowing?',
  'Is irrigation water distributed through agreed, transparent arrangements?',
  'Are monthly membership contributions and water charges properly recorded with receipts?',
  'Are financial registers, cashbooks, and vouchers kept up to date?',
  'Are institutional funds deposited and managed transparently through a WUA bank account?',
  'Are annual reports, general meetings (AGMs), and audits completed where applicable?',
  'Are committee and general members participating in training and capacity-building programmes?',
  'Is irrigation infrastructure inspected, kept clean, and maintained regularly?',
  'Is the WUA actively coordinating with relevant government departments?',
  'Are members reviewing institutional performance and planning future improvements?',
];

function openWmLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="wm-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#wm-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

function renderCharacteristicCards(items, accentClass) {
  return `
    <div class="wt-future-grid">
      ${items
        .map(
          (c) => `
          <article class="ms-subblock ${accentClass}">
            <div class="wi-char-card__head">
              <span class="dst-chapter-item__badge">${escapeHtml(c.num)}</span>
              <h3 class="wi-char-card__title">${escapeHtml(c.title)}</h3>
            </div>
            <div class="bn-text wi-char-card__bn">${escapeHtml(c.bn)}</div>
            <p style="margin:0;">${escapeHtml(c.desc)}</p>
          </article>
        `
        )
        .join('')}
    </div>
  `;
}

export async function renderWuaMaldaArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc005 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-005');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc005?.id || 'wbadmip-malda-strength-1p',
    title: 'Characteristics of a Strong Water User Association – DPMU Malda (Adarshi Project)',
    fileType: 'PDF',
    fileName: 'WUA_Strength_Malda.pdf',
    pageCount: 1,
    contentUrl: assetUrl('/assets/wua-malda/WUA_Strength_Malda.pdf'),
    downloadUrl: assetUrl('/assets/wua-malda/WUA_Strength_Malda.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article wm-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-wm-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wm-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wm-cat="institutional-development">Institutional Development</a>
          <span aria-hidden="true">/</span>
          <span>Strengthening WUAs (Malda)</span>
        </nav>
        <div class="ms-meta-text">DPMU Malda, Madhabnagar &bull; Adarshi Project &bull; 1-Page Diagram</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="wm-overview">
        <header class="ms-hero wm-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-wm-cat="wua-community-dev" style="text-decoration:none;">Primary Category: WUA &amp; Community Development</a>
            <a href="#library" class="badge badge--topic" data-wm-cat="institutional-development" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Related Category: Institutional Development</a>
            <span class="badge badge--ftype">Content Type: IEC Material / Institutional Development Guide</span>
            <span class="badge badge--lang">Location: DPMU Malda, Madhabnagar, West Bengal</span>
          </div>
          <h1 class="ms-hero__title">Strengthening Water User Associations &ndash; 20 Characteristics of an Effective WUA</h1>
          <p class="ms-hero__subtitle wm-hero__subtitle">Community Participation, Good Governance and Sustainable Irrigation Management</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">DPMU Malda</span>
            <span class="tag-chip">Adarshi Project</span>
            <span class="tag-chip">WUA Strengthening</span>
            <span class="tag-chip">Institutional Capacity Building</span>
            <span class="tag-chip">20 Characteristics</span>
            <span class="tag-chip">Good Governance</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="DPMU Malda source attribution">
          <div class="notice-banner__content">
            <div>
              <strong>Source Attribution:</strong> Issued by <strong>DPMU Malda, Madhabnagar, West Bengal</strong> under the <strong>Adarshi &ndash; Accelerated Development of Minor Irrigation Projects</strong> (WRI&amp;DD, Government of West Bengal; portal record <code>wbadmip-doc-005</code>). All 20 Bengali labels from the original circular diagram are verified and explained below, distinguishing educational guidance from statutory obligations or fixed financial rates.
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Educational Infographic (placed near the top per Section 9) -->
      <section class="ms-section" id="wm-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Educational Visual Explanation (Not the Original Official Print Leaflet)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Educational Infographic &ndash; What Makes a Strong Water User Association?</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">What Makes a Strong Water User Association? &ndash; Adarshi Project | DPMU Malda, West Bengal</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-wm-zoom="${assetUrl('/assets/wua-malda/wua-malda-infographic.jpg')}"
              data-wm-zoom-title="What Makes a Strong Water User Association? (DPMU Malda Visual Guide)"
              data-wm-zoom-cap="Educational visual explanation mapping all 20 characteristics around a Strong WUA wheel, based on the original Bengali circular diagram from DPMU Malda, Madhabnagar."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-malda/wua-malda-infographic.jpg')}"
              alt="Educational 20-segment circular infographic explaining What Makes a Strong Water User Association for DPMU Malda"
              class="ms-clickable-img"
              data-wm-zoom="${assetUrl('/assets/wua-malda/wua-malda-infographic.jpg')}"
              data-wm-zoom-title="What Makes a Strong Water User Association? (DPMU Malda Visual Guide)"
              data-wm-zoom-cap="Educational visual explanation mapping all 20 characteristics around a Strong WUA wheel, based on the original Bengali circular diagram from DPMU Malda, Madhabnagar."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Guide:</strong> Translates the 20-segment circular chart from DPMU Malda into English so visitors, WUA members, and officers can scan planning, participation, finance, agriculture, and governance pillars together.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original Bengali IEC Material – Malda -->
      <section class="ms-section" id="wm-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Primary Bengali Diagram (1 Page Preserved Unchanged)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali IEC Material &ndash; Malda</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">WUA_Strength_Malda.pdf (1 Page &bull; DPMU Malda, Madhabnagar)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Preserves the original 20-segment Bengali circular chart and DPMU Malda attribution unchanged.</p>
            </div>
            <a href="${assetUrl('/assets/wua-malda/WUA_Strength_Malda.pdf')}" download="WUA_Strength_Malda.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="wm-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 1-page Original Bengali Circular Diagram&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Section Jump Strip -->
      <div class="ms-toc-strip" aria-label="Jump to section">
        <a href="#wm-understanding" class="ms-toc-pill" data-wm-scroll="wm-understanding"><span>4</span><span>Strong WUA</span></a>
        <a href="#wm-planning" class="ms-toc-pill" data-wm-scroll="wm-planning"><span>5</span><span>Planning &amp; Water</span></a>
        <a href="#wm-participation" class="ms-toc-pill" data-wm-scroll="wm-participation"><span>6</span><span>Meetings &amp; Women</span></a>
        <a href="#wm-finance" class="ms-toc-pill" data-wm-scroll="wm-finance"><span>7</span><span>Finance &amp; Audit</span></a>
        <a href="#wm-training" class="ms-toc-pill" data-wm-scroll="wm-training"><span>8</span><span>Training &amp; Agri</span></a>
        <a href="#wm-infra" class="ms-toc-pill" data-wm-scroll="wm-infra"><span>9</span><span>Infra &amp; Governance</span></a>
        <a href="#wm-cycle" class="ms-toc-pill" data-wm-scroll="wm-cycle"><span>10</span><span>Institutional Cycle</span></a>
        <a href="#wm-checklist" class="ms-toc-pill" data-wm-scroll="wm-checklist"><span>13</span><span>Self-Assessment</span></a>
      </div>

      <!-- 4. Understanding a Strong WUA -->
      <section class="ms-section" id="wm-understanding">
        <h2 class="ms-section__heading">4. Understanding a Strong Water User Association</h2>
        <div class="ms-activity-card smc-section-card wm-card--green">
          <p>
            Registration papers and a list of member names alone do not make a Water User Association effective. A <strong>strong WUA</strong> operates as an active community institution founded on collective responsibility, open member participation, transparent decision-making, fair water sharing, sound financial discipline, institutional accountability, and long-term self-reliance.
          </p>
          <p style="margin-bottom:0;">
            The 20 characteristics compiled by <strong>DPMU Malda</strong> provide a holistic picture showing how day-to-day water distribution, crop choices, transparent banking, preventive infrastructure care, and market linkages reinforce each other.
          </p>
        </div>
      </section>

      <!-- 5. Planning and Water Management (1–5) -->
      <section class="ms-section" id="wm-planning">
        <h2 class="ms-section__heading">5. Planning and Water Management (Characteristics 1&ndash;5)</h2>
        ${renderCharacteristicCards(GROUP_PLANNING, 'wm-sub--blue')}
      </section>

      <!-- 6. Meetings and Member Participation (6–8) -->
      <section class="ms-section" id="wm-participation">
        <h2 class="ms-section__heading">6. Meetings and Member Participation (Characteristics 6&ndash;8)</h2>
        ${renderCharacteristicCards(GROUP_PARTICIPATION, 'wm-sub--green')}
      </section>

      <!-- 7. Financial Management and Accountability (9–13) -->
      <section class="ms-section" id="wm-finance">
        <h2 class="ms-section__heading">7. Financial Management and Accountability (Characteristics 9&ndash;13)</h2>
        ${renderCharacteristicCards(GROUP_FINANCE, 'wm-sub--blue')}
      </section>

      <!-- 8. Training and Agricultural Development (14–16) -->
      <section class="ms-section" id="wm-training">
        <h2 class="ms-section__heading">8. Training and Agricultural Development (Characteristics 14&ndash;16)</h2>
        ${renderCharacteristicCards(GROUP_AGRI, 'wm-sub--green')}
      </section>

      <!-- 9. Infrastructure and Coordination (17–20) -->
      <section class="ms-section" id="wm-infra">
        <h2 class="ms-section__heading">9. Infrastructure and Institutional Coordination (Characteristics 17&ndash;20)</h2>
        ${renderCharacteristicCards(GROUP_INFRA, 'wm-sub--blue')}
      </section>

      <!-- 10. How the Characteristics Work Together -->
      <section class="ms-section" id="wm-cycle">
        <h2 class="ms-section__heading">10. How These Characteristics Work Together</h2>
        <div class="ms-activity-card smc-section-card">
          <p class="dst-chain-pill">
            <strong>Organise Members &rarr; Plan Together &rarr; Manage Water &rarr; Maintain Records and Assets &rarr; Review Performance &rarr; Strengthen Livelihoods &rarr; Sustain the Institution</strong>
          </p>
          <p>
            Rather than functioning as 20 separate items on a checklist, these traits operate as a continuous institutional cycle where each stage supports the next:
          </p>
          <div class="ms-synergy-grid">
            ${INSTITUTIONAL_CYCLE.map(
              (st) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(st.step)}. ${escapeHtml(st.title)}</div>
                <p>${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 11. Why Institutional Strength Matters -->
      <section class="ms-section" id="wm-why-matters">
        <h2 class="ms-section__heading">11. Why Institutional Strength Matters</h2>
        <div class="ms-outcomes-grid">
          ${WHY_STRENGTH_MATTERS.map(
            (pt) => `
            <div class="ms-outcome-item">
              <h4>${escapeHtml(pt.num)}. ${escapeHtml(pt.title)}</h4>
              <p>${escapeHtml(pt.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 12. Expected Outcomes -->
      <section class="ms-section" id="wm-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">12. Expected Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The outcomes below represent <strong>potential institutional and community benefits</strong> when WUAs apply these 20 characteristics—not verified universal achievements across every association:
          </p>
          <ul class="smc-list" style="margin-bottom:0;">
            ${EXPECTED_OUTCOMES.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- 13. Practical WUA Self-Assessment & Related Resources -->
      <section class="ms-section" id="wm-checklist">
        <h2 class="ms-section__heading">13. Practical WUA Self-Assessment &ndash; Is Our WUA Functioning Effectively?</h2>
        <div class="ms-activity-card smc-section-card wm-card--green" style="margin-bottom:1.15rem;">
          <p class="section-subtitle" style="margin:0 0 0.75rem;">
            <strong>Educational Self-Assessment Tool:</strong> Members and committees can use these 12 practical questions in WUA meetings to reflect on institutional strengths and priorities. This tool is for participatory learning—it is <em>not</em> an official statutory compliance audit or grading instrument.
          </p>
          <div class="wt-future-grid">
            ${SELF_ASSESSMENT_ITEMS.map(
              (q, i) => `
              <div class="ms-subblock wm-sub--green">
                <p style="margin:0;"><strong>&#9744; ${i + 1}.</strong> ${escapeHtml(q)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Related WUA Strengthening &amp; Institutional Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>WUA Strengthening &amp; Malda Source</h3>
            <div class="ms-related-chips">
              ${
                doc005
                  ? `<a href="/#document/${encodeURIComponent(doc005.id)}" class="ms-resource-chip" data-wm-doc="${escapeHtml(doc005.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc005.title)}</span>
                    </a>`
                  : ''
              }
              <a href="/knowledge/wua-institutional" class="ms-resource-chip" data-wm-route="wua-institutional">
                <span class="badge badge--lang">Institutional Guide</span>
                <span>Institutional Development of WUAs (Umbrella &amp; 20 Pillars)</span>
              </a>
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-wm-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-wm-route="wua-transparency">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Financial, O&amp;M &amp; Success Story Links</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" data-wm-route="wua-corpus-fund">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Sources of WUA Corpus Fund Development</span>
              </a>
              <a href="/knowledge/scheme-maintenance" class="ms-resource-chip" data-wm-route="scheme-maintenance">
                <span class="badge badge--lang">O&amp;M Guide</span>
                <span>Minor Irrigation Scheme Operation &amp; Maintenance</span>
              </a>
              <a href="/knowledge/wua-stories" class="ms-resource-chip" data-wm-route="wua-stories">
                <span class="badge badge--lang">Case Studies</span>
                <span>Water User Association (WUA) Success Stories (79 Cases)</span>
              </a>
              <a href="#library" class="ms-resource-chip" data-wm-cat="wua-community-dev">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All WUA &amp; Community Development Resources</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#wm-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-wm-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-wm-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-wm-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-wm-cat') });
    });
  });

  containerEl.querySelectorAll('[data-wm-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWmLightbox(
        el.getAttribute('data-wm-zoom'),
        el.getAttribute('data-wm-zoom-title'),
        el.getAttribute('data-wm-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-wm-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-wm-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-wm-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-wm-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-wm-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-wm-route');
      if (r === 'wua-institutional') actions.navigateToWuaInstitutional();
      else if (r === 'wua-roles') actions.navigateToWuaRoles();
      else if (r === 'wua-transparency') actions.navigateToWuaTransparency();
      else if (r === 'wua-corpus-fund') actions.navigateToWuaCorpusFund();
      else if (r === 'scheme-maintenance') actions.navigateToSchemeMaintenance();
      else if (r === 'wua-stories') actions.navigateToWuaStories();
    });
  });
}
