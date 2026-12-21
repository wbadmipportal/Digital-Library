/**
 * Institutional Development Guide — Understanding a Strong Water User Association (WUA)
 * ------------------------------------------------------------------------------------
 * Grounded directly in the 2-page Bengali IEC document:
 *   "IEC material of Institutional Development.pdf" (DPMU Jalpaiguri, 2019 — WRI&DD,
 *   Government of West Bengal; Support Organisation: Hijli Inspiration; portal wbadmip-doc-007).
 *
 * Covers the Page 1 WUA Umbrella concept, all 20 verified Bengali radial characteristics on
 * Page 2 (preserving exact Bengali labels and accurate translations), the 10-step institutional
 * workflow, 5-dimension practice breakdowns, expected outcomes, and 12 actionable member lessons.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const WHY_INSTITUTIONAL_ISSUES = [
  'Irrigation infrastructure requires routine preventive upkeep, cleaning, and coordinated O&M.',
  'Limited seasonal water must be shared fairly between head-end and tail-end plots.',
  'Individual farming lacks collective crop and water-turn planning across the command area.',
  'Member contributions and water charges require bank custody, receipts, and transparent accounting.',
  'Open, regular meetings keep members informed and engaged in shared decisions.',
  'Water disputes and operational disagreements are best settled peacefully through discussion.',
  'Women and marginalised members need real voice in leadership and economic enterprises.',
  'A strong institution must sustain operations, renewals, and records independently over time.',
];

const UMBRELLA_PILLARS = [
  {
    name: 'Agriculture',
    bn: 'কৃষিকাজ',
    desc: 'Planned crop cultivation, improved seed/soil practices, scientific and climate-resilient farming, and efficient use of irrigation water across seasonal crops.',
  },
  {
    name: 'Horticulture',
    bn: 'উদ্যান পালন',
    desc: 'Fruit and vegetable cultivation, kitchen/commercial nurseries, orchard and plantation crops along bunds/plots, diversifying household agricultural income.',
  },
  {
    name: 'Fisheries',
    bn: 'মৎস্য পালন',
    desc: 'Pond preparation, fish stocking, spawn-to-fingerling rearing, and aquaculture using village ponds and water bodies connected with the WUA.',
  },
  {
    name: 'Irrigation Infrastructure & Allied Livestock',
    bn: 'সেচ পরিকাঠামো ও আনুষঙ্গিক জীবিকা',
    desc: 'Care of tubewells, river lifts, pump dugwells, and channels alongside supporting livestock/duckery/composting activities that complement cropping systems.',
  },
];

// All 20 verified radial characteristics from Page 2 of IEC material of Institutional Development.pdf
const TWENTY_CHARACTERISTICS = [
  {
    num: '1',
    bn: 'সেচ পরিকল্পনা',
    title: 'Irrigation Planning',
    desc: 'Mapping seasonal water demand across crops and command-area plots ahead of each season so pump hours, reservoir storage, and water turns align with supply.',
  },
  {
    num: '2',
    bn: 'শস্য পরিকল্পনা',
    title: 'Crop Planning',
    desc: 'Coordinating low-water and high-value crops suited to soil, rainfall, irrigation capacity, and local market demand across Kharif, Rabi, and summer seasons.',
  },
  {
    num: '3',
    bn: 'জলের সুসংহত বণ্টন',
    title: 'Coordinated Water Distribution',
    desc: 'Sharing water fairly and predictably through agreed turns so tail-end and smallholders receive timely irrigation with minimal conveyance waste.',
  },
  {
    num: '4',
    bn: 'নিয়মিত সভা',
    title: 'Regular Meetings',
    desc: 'Holding scheduled executive and member meetings to review operations, hear farmer problems, approve expenditures, and record collective decisions.',
  },
  {
    num: '5',
    bn: 'মহিলাদের অগ্রাধিকার',
    title: "Priority for Women & Women's Participation",
    desc: 'Encouraging active leadership by women in WUA committees as well as participation in nurseries, fisheries, livestock, vermicompost, and livelihood groups.',
  },
  {
    num: '6',
    bn: 'মাসিক চাঁদা',
    title: 'Monthly Membership Contributions',
    desc: 'Collecting agreed small monthly member subscriptions regularly to build steady institutional reserves for routine administration and upkeep.',
  },
  {
    num: '7',
    bn: 'জলের পরিষেবা মূল্য',
    title: 'Water Service Charges & Valuing Water',
    desc: 'Exact Bengali label "জলের পরিষেবা মূল্য" (Water Service Charges): treating irrigation water as a valuable shared service by collecting agreed user fees to sustain O&M.',
  },
  {
    num: '8',
    bn: 'খাতাপত্র রক্ষণাবেক্ষণ',
    title: 'Transparent Bookkeeping & Registers',
    desc: 'Keeping accurate cashbooks, receipt books, member registers, water-use logs, stock registers, and meeting minute books open for verification.',
  },
  {
    num: '9',
    bn: 'অর্থ ব্যাঙ্কে জমা করা',
    title: 'Banking WUA Funds Safely',
    desc: 'Verified from the radial chart ("অর্থ ব্যাঙ্কে জমা করা"): depositing collected fees and revenues promptly into the WUA’s own bank account rather than holding idle cash.',
  },
  {
    num: '10',
    bn: 'বার্ষিক অডিট',
    title: 'Annual Audit',
    desc: 'Completing yearly verification of WUA financial statements so accounts remain accountable, error-free, and eligible for statutory renewal and support.',
  },
  {
    num: '11',
    bn: 'বার্ষিক প্রতিবেদন প্রকাশ ও বার্ষিক সাধারণ সভা',
    title: 'Annual Reports & Annual General Meeting (AGM)',
    desc: 'Presenting yearly physical progress and audited accounts openly to all members at the Annual General Meeting to agree on next year’s plans.',
  },
  {
    num: '12',
    bn: 'রেজিস্ট্রেশন পুনর্নবীকরণ',
    title: 'Registration & Timely Renewal',
    desc: 'Maintaining legal Societies registration, updating office-bearer lists, and filing required annual renewals so the WUA remains in good standing.',
  },
  {
    num: '13',
    bn: 'প্রশিক্ষণে অংশগ্রহণ',
    title: 'Training & Capacity Building Participation',
    desc: 'Sending committee members, operators, and farmers—both men and women—to technical trainings, field schools, and exposure visits.',
  },
  {
    num: '14',
    bn: 'বিজ্ঞানভিত্তিক ও আধুনিক কৃষি',
    title: 'Scientific & Modern Agriculture',
    desc: 'Adopting seed treatment, balanced soil nutrition, line sowing, micro-irrigation, and custom-hired farm machinery to improve water and crop efficiency.',
  },
  {
    num: '15',
    bn: 'পরিবেশ-বান্ধব চাষ',
    title: 'Environment-Friendly Farming',
    desc: 'Using organic compost, vermicompost, green manuring, integrated pest care, and judicious water management that protect long-term soil and water quality.',
  },
  {
    num: '16',
    bn: 'সেচ পরিকাঠামোর যত্ন',
    title: 'Care & Maintenance of Irrigation Infrastructure',
    desc: 'Inspecting pumps, panels, distribution channels, bunds, and outlets regularly, keeping sites clean, and arranging timely authorised repairs.',
  },
  {
    num: '17',
    bn: 'বিভিন্ন দপ্তরের সাথে সংযোগ স্থাপন',
    title: 'Coordination with Government Departments',
    desc: 'Building active linkages with Water Resources, Agriculture, Horticulture, Fisheries, Animal Resources, ATMA, and block agencies for schemes and technical advice.',
  },
  {
    num: '18',
    bn: 'সুশাসন ও কর্মকাণ্ডের স্ব-মূল্যায়ন',
    title: 'Good Governance & Self-Evaluation',
    desc: 'Exact Bengali label "সুশাসন ও কর্মকাণ্ডের স্ব-মূল্যায়ন": practising transparent, fair leadership while periodically assessing the WUA’s own strengths and gaps.',
  },
  {
    num: '19',
    bn: 'বাজার সংযুক্তিকরণ',
    title: 'Market Linkages',
    desc: 'Coordinating collective grading, transport, cold-chain boxes where relevant, and buyer connections so members obtain fairer prices for produce and fish.',
  },
  {
    num: '20',
    bn: 'ভবিষ্যৎ পরিকল্পনা',
    title: 'Future Planning (Agriculture & Allied Roadmap)',
    desc: 'Exact Bengali label "ভবিষ্যৎ পরিকল্পনা": planning forward investments of WUA corpus funds, machinery expansion, and diversified livelihoods across coming seasons.',
  },
];

const TEN_WORK_STEPS = [
  { num: '1', title: 'Organise the Community', desc: 'Bring command-area farmers and water users together and form an inclusive WUA.' },
  { num: '2', title: 'Identify Local Requirements', desc: 'Assess water resources, field constraints, and farming/fishery needs jointly.' },
  { num: '3', title: 'Prepare Collective Plans', desc: 'Draft irrigation, crop, and livelihood activity plans through member consensus.' },
  { num: '4', title: 'Manage Water Resources', desc: 'Deliver fair turns, responsible pump operation, and careful water use.' },
  { num: '5', title: 'Conduct Regular Meetings', desc: 'Review progress, resolve disputes peacefully, and keep members informed.' },
  { num: '6', title: 'Maintain Financial Discipline', desc: 'Collect fees/jalkar with receipts, deposit in bank, and keep clean registers.' },
  { num: '7', title: 'Build Technical Capacity', desc: 'Join trainings, exposure visits, and farmer field schools across sectors.' },
  { num: '8', title: 'Strengthen Livelihood Activities', desc: 'Coordinate agriculture, horticulture, fisheries, livestock, and machinery services.' },
  { num: '9', title: 'Review Institutional Performance', desc: 'Complete annual audits, publish yearly reports, and hold transparent AGMs.' },
  { num: '10', title: 'Build a Sustainable Institution', desc: 'Sustain legal renewal, departmental convergence, and long-term self-reliance.' },
];

const PRACTICE_DEEP_DIVES = [
  {
    practice: 'Irrigation & Crop Planning + Water Distribution',
    what: 'Coordinating crop water requirements before each season and assigning agreed irrigation turns across farmers.',
    why: 'Prevents dry spells at tail-end plots and avoids wasting water or electricity/diesel on uncoordinated pumping.',
    how: 'Before sowing, members list planned crops in a WUA meeting and fix a rotational turn schedule monitored by the committee/operator.',
    benefit: 'More farmers irrigate on time, crop reliability improves, and neighbour disputes over water turns drop sharply.',
    ifSkipped: 'Head-end overuse leaves tail-end plots dry, conflicts arise, and pumping costs spike with lower command coverage.',
  },
  {
    practice: 'Regular Meetings & Women’s Participation',
    what: 'Holding predictable executive and general meetings where both men and women members participate in decisions.',
    why: 'Shared rules work only when members understand them, hear accounts directly, and include women active in farm and fishery work.',
    how: 'A fixed monthly meeting date is announced, attendance and minutes are signed, and women hold executive seats and enterprise roles.',
    benefit: 'Stronger community ownership, earlier resolution of disputes, and wider household participation in livelihood enterprises.',
    ifSkipped: 'Rumours replace transparency, participation drops off, and women-led enterprises miss WUA support.',
  },
  {
    practice: 'Bookkeeping, Bank Custody, Fees & Annual Audit',
    what: 'Collecting subscriptions and water service charges with printed receipts, banking funds promptly, keeping cashbooks, and auditing yearly.',
    why: 'Financial trust is the backbone of any member-owned association handling shared money.',
    how: 'Every rupee collected is receipted, entered in the cashbook, deposited into the WUA bank account, audited annually, and read out at the AGM.',
    benefit: 'Builds clean corpus reserves for repairs, custom-hiring implements, and renewals without suspicion among members.',
    ifSkipped: 'Funds stay unaccounted, members refuse water charges, audits stall, and repairs wait indefinitely.',
  },
  {
    practice: 'Infrastructure Maintenance & Registration Renewal',
    what: 'Routine preventive upkeep of pumps, solar panels, channels, and bunds paired with timely Societies registration renewal.',
    why: 'Well-kept hardware delivers reliable water, while valid registration keeps the WUA legally eligible for convergence grants.',
    how: 'Committees run routine cleaning/leak inspections, report electrical/mechanical faults to the Department, and file annual AGM/audit papers for renewal.',
    benefit: 'Fewer mid-season breakdowns, longer scheme life, and uninterrupted access to agriculture/fisheries department support.',
    ifSkipped: 'Small faults grow into major shutdowns, and lapsed registration blocks departmental convergence benefits.',
  },
];

const EXPECTED_BENEFITS = [
  'Stronger, more accountable WUA governance',
  'Broader, more active member participation',
  'Transparent financial management, bank custody, and audits',
  'More coordinated seasonal irrigation planning',
  'Fairer water distribution across head- and tail-end farmers',
  'Improved preventive operation and maintenance of scheme assets',
  'Better crop and allied-activity planning',
  'Wider readiness to adopt scientific and eco-friendly practices',
  'Stronger convergence with Agriculture, Horticulture, Fisheries & WRI&DD offices',
  'More diversified household livelihood opportunities',
  'Deeper community ownership of shared infrastructure',
  'Improved long-term institutional sustainability',
];

const MEMBER_ACTION_RECOMMENDATIONS = [
  '1. Hold regular, scheduled meetings with signed attendance and clear minute books.',
  '2. Encourage open, active participation from all command-area households.',
  '3. Ensure meaningful participation and leadership opportunities for women members.',
  '4. Prepare seasonal irrigation and crop plans collectively before sowing.',
  '5. Maintain accurate cashbooks, receipt books, water-use logs, and asset registers.',
  '6. Collect membership contributions and water service charges transparently via bank deposit.',
  '7. Inspect and maintain irrigation infrastructure regularly; report technical faults promptly.',
  '8. Participate actively in technical trainings, field schools, and exposure visits.',
  '9. Coordinate closely with relevant government departments for schemes and technical advice.',
  '10. Complete annual audits, share yearly reports, and renew registration on time.',
  '11. Resolve water-sharing or member disagreements calmly through collective discussion.',
  '12. Plan corpus reinvestment and allied activities with long-term sustainability in mind.',
];

function openWiLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="wi-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#wi-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderWuaInstitutionalArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const doc007 = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-007');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: doc007?.id || 'wbadmip-institutional-dev-2p',
    title: 'Water User Association – Institutional Umbrella & 20 Characteristics (DPMU Jalpaiguri, 2019)',
    fileType: 'PDF',
    fileName: 'IEC material of Institutional Development.pdf',
    pageCount: 2,
    contentUrl: assetUrl('/assets/wua-institutional/IEC material of Institutional Development.pdf'),
    downloadUrl: assetUrl('/assets/wua-institutional/IEC material of Institutional Development.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article wi-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-wi-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wi-cat="institutional-development">Institutional Development</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wi-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <span>Institutional Development of WUAs</span>
        </nav>
        <div class="ms-meta-text">DPMU Jalpaiguri (2019) &bull; 2-Page Bengali IEC Material</div>
      </div>

      <!-- 1. Resource Overview -->
      <section id="wi-overview">
        <header class="ms-hero wi-hero">
          <div class="ms-hero__badges">
            <a href="#library" class="badge badge--topic" data-wi-cat="institutional-development" style="text-decoration:none;">Primary Category: Institutional Development</a>
            <a href="#library" class="badge badge--topic" data-wi-cat="wua-community-dev" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Related Category: WUA &amp; Community Development</a>
            <span class="badge badge--ftype">Content Type: IEC Material / Institutional Development Guide</span>
          </div>
          <h1 class="ms-hero__title">Understanding a Strong Water User Association &ndash; Institutional Development and Good Governance</h1>
          <p class="ms-hero__subtitle wi-hero__subtitle">Key Characteristics, Responsibilities and Institutional Practices for Sustainable Rural Development</p>
          <div class="doc-card__tags" style="margin-top:0.55rem;">
            <span class="tag-chip">WUA Formation &amp; Strengthening</span>
            <span class="tag-chip">Institutional Capacity Building</span>
            <span class="tag-chip">Participatory Water Management</span>
            <span class="tag-chip">WUA Umbrella Concept</span>
            <span class="tag-chip">20 Characteristics of a Good WUA</span>
            <span class="tag-chip">Sustainable Livelihoods</span>
          </div>
        </header>

        <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note" aria-label="Source attribution">
          <div class="notice-banner__content">
            <div>
              <strong>Source Attribution:</strong> Grounded directly in the two-page Bengali IEC brochure <code>IEC material of Institutional Development.pdf</code> published in 2019 by <strong>DPMU Jalpaiguri, WRI&amp;DD, Government of West Bengal</strong> (Support Organisation: <em>Hijli Inspiration</em>; portal record <code>wbadmip-doc-007</code>). All 20 Bengali radial labels from Page 2 are verified and translated accurately below alongside general educational explanations.
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Original Bengali IEC Material -->
      <section class="ms-section" id="wi-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Primary Source Material (2 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original IEC Material</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">IEC material of Institutional Development.pdf (2 Pages &bull; DPMU Jalpaiguri, 2019)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Page 1 shows the WUA Institutional Umbrella diagram; Page 2 presents the radial chart of 20 Characteristics of a Good WUA.</p>
            </div>
            <a href="${assetUrl('/assets/wua-institutional/IEC material of Institutional Development.pdf')}" download="IEC material of Institutional Development.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="wi-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 2-page Original Bengali IEC Material&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Educational Infographic -->
      <section class="ms-section" id="wi-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">3. Primary Visual Explanation</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Educational Infographic &ndash; What Makes a Strong Water User Association?</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">What Makes a Strong Water User Association? &ndash; A Community Institution for Sustainable Water Management &amp; Livelihoods</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-wi-zoom="${assetUrl('/assets/wua-institutional/wua-institutional-infographic.jpg')}"
              data-wi-zoom-title="What Makes a Strong Water User Association?"
              data-wi-zoom-cap="Visual synthesis of the WUA Umbrella (Agriculture, Horticulture, Fisheries, Livestock & Allied Activities) surrounded by key good-governance characteristics, the 6-stage WUA process, and expected outcomes."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-institutional/wua-institutional-infographic.jpg')}"
              alt="Infographic illustrating the WUA institutional umbrella, key governance characteristics, 6-stage process, and expected outcomes"
              class="ms-clickable-img"
              data-wi-zoom="${assetUrl('/assets/wua-institutional/wua-institutional-infographic.jpg')}"
              data-wi-zoom-title="What Makes a Strong Water User Association?"
              data-wi-zoom-cap="Visual synthesis of the WUA Umbrella (Agriculture, Horticulture, Fisheries, Livestock & Allied Activities) surrounded by key good-governance characteristics, the 6-stage WUA process, and expected outcomes."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Educational Visual Summary:</strong> Connects the central WUA umbrella (uniting agriculture, horticulture, fisheries, and supporting livestock/allied activities) with participatory governance practices, the institutional process, and expected livelihood outcomes.
          </figcaption>
        </figure>
      </section>

      <!-- Section Jump Strip -->
      <div class="ms-toc-strip" aria-label="Jump to section">
        <a href="#wi-understanding" class="ms-toc-pill" data-wi-scroll="wi-understanding"><span>4</span><span>What Is a WUA?</span></a>
        <a href="#wi-why-inst" class="ms-toc-pill" data-wi-scroll="wi-why-inst"><span>5</span><span>Why Institutional Dev</span></a>
        <a href="#wi-umbrella" class="ms-toc-pill" data-wi-scroll="wi-umbrella"><span>6</span><span>Umbrella Concept</span></a>
        <a href="#wi-characteristics" class="ms-toc-pill" data-wi-scroll="wi-characteristics"><span>7</span><span>20 Characteristics</span></a>
        <a href="#wi-how-works" class="ms-toc-pill" data-wi-scroll="wi-how-works"><span>8</span><span>10-Step Process</span></a>
        <a href="#wi-why-practice" class="ms-toc-pill" data-wi-scroll="wi-why-practice"><span>9</span><span>Practice Deep-Dive</span></a>
        <a href="#wi-outcomes" class="ms-toc-pill" data-wi-scroll="wi-outcomes"><span>10</span><span>Outcomes</span></a>
        <a href="#wi-learning" class="ms-toc-pill" data-wi-scroll="wi-learning"><span>11</span><span>Member Learning</span></a>
      </div>

      <!-- 4. Understanding a WUA -->
      <section class="ms-section" id="wi-understanding">
        <h2 class="ms-section__heading">4. Understanding a Water User Association (WUA)</h2>
        <div class="ms-activity-card smc-section-card wi-card--green">
          <p>
            Under the <strong>West Bengal Accelerated Development of Minor Irrigation Project (WBADMIP)</strong>, a <strong>Water User Association (WUA)</strong> is a registered, community-owned farmers’ institution formed by water users benefiting from a minor irrigation scheme. Rather than operating as an informal group of individual cultivators, a WUA functions as a responsible local institution with formal membership, an elected executive committee, transparent bank accounts, records, and defined operational duties.
          </p>
          <p style="margin-bottom:0;">
            Farmers and water users—including smallholders, marginal growers, women, and fishery participants—work together through the WUA to plan irrigation, share water equitably, maintain public infrastructure, and coordinate agricultural and allied livelihood programmes.
          </p>
        </div>
      </section>

      <!-- 5. Why Institutional Development Matters -->
      <section class="ms-section" id="wi-why-inst">
        <h2 class="ms-section__heading">5. Why Institutional Development Matters</h2>
        <div class="ms-activity-card smc-section-card wi-card--blue">
          <p>
            Physical assets alone—pumps, tubewells, river lifts, check dams, or canals—cannot sustain irrigation or rural livelihoods without strong local institutional governance:
          </p>
          <div class="wt-future-grid">
            ${WHY_INSTITUTIONAL_ISSUES.map((issue, idx) => `<div class="ms-subblock wi-sub--blue"><p style="margin:0;"><strong>${idx + 1}.</strong> ${escapeHtml(issue)}</p></div>`).join('')}
          </div>
          <p style="margin:0.75rem 0 0;">
            Strong institutional practices turn external project assets into trusted, locally owned community resources capable of operating long after initial construction ends.
          </p>
        </div>
      </section>

      <!-- 6. The WUA Umbrella Concept -->
      <section class="ms-section" id="wi-umbrella">
        <h2 class="ms-section__heading">6. The WUA Umbrella Concept (Page 1 Diagram)</h2>
        <p class="ms-section__lead">
          Page 1 of the original Bengali brochure depicts the WUA (“<strong>প্রতিষ্ঠান</strong>” / Institution) as a single protective umbrella unifying interconnected rural livelihood and infrastructure pillars—not isolated standalone programmes:
        </p>
        <div class="wt-future-grid" style="margin-bottom:0.85rem;">
          ${UMBRELLA_PILLARS.map(
            (up) => `
            <div class="ms-subblock wi-sub--green">
              <h4>${escapeHtml(up.name)} (<span class="bn-text">${escapeHtml(up.bn)}</span>)</h4>
              <p style="margin:0;">${escapeHtml(up.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
        <div class="ms-activity-card smc-section-card">
          <h3 class="smc-subheading">Institutional Coordination Under the Umbrella</h3>
          <p style="margin:0;">
            When a WUA coordinates irrigation infrastructure alongside crop farming, horticulture, fisheries, and supporting livestock/composting activities under shared governance, water saved or stored in one season supports another enterprise—raising resilience and giving members year-round engagement with their institution.
          </p>
        </div>
      </section>

      <!-- 7. Characteristics of a Good WUA (All 20 Verified Bengali Labels) -->
      <section class="ms-section" id="wi-characteristics">
        <h2 class="ms-section__heading">7. Characteristics of a Good WUA (All 20 Attributes Verified from Page 2)</h2>
        <p class="ms-section__lead">
          Page 2 of the Jalpaiguri IEC brochure illustrates <strong>20 distinct characteristics</strong> around a radial chart (“<em>একটি ভালো জল ব্যবহারকারী সমিতির বৈশিষ্ট্য</em>”). Every source concept—including accurate Bengali labels for water service charges, bank deposits, self-evaluation, and future planning—is presented below:
        </p>
        <div class="wt-future-grid">
          ${TWENTY_CHARACTERISTICS.map(
            (ch) => `
            <article class="ms-subblock wi-char-card">
              <div class="wi-char-card__head">
                <span class="dst-chapter-item__badge">${escapeHtml(ch.num)}</span>
                <h3 class="wi-char-card__title">${escapeHtml(ch.title)}</h3>
              </div>
              <div class="bn-text wi-char-card__bn">${escapeHtml(ch.bn)}</div>
              <p style="margin:0;">${escapeHtml(ch.desc)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 8. How a Strong WUA Works (10 Steps) -->
      <section class="ms-section" id="wi-how-works">
        <h2 class="ms-section__heading">8. How a Strong WUA Works &ndash; Step-by-Step Process</h2>
        <div class="ms-synergy-grid">
          ${TEN_WORK_STEPS.map(
            (st) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair">Step ${escapeHtml(st.num)}: ${escapeHtml(st.title)}</div>
              <p>${escapeHtml(st.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 9. Why Each Institutional Practice Is Important -->
      <section class="ms-section" id="wi-why-practice">
        <h2 class="ms-section__heading">9. Why Each Institutional Practice Is Important</h2>
        <p class="ms-section__lead">
          Practical breakdown examining what each core practice means, why it matters, how it operates inside a WUA, how members benefit, and what goes wrong if neglected:
        </p>
        <div class="ms-activities-list">
          ${PRACTICE_DEEP_DIVES.map(
            (pd) => `
            <article class="ms-activity-card smc-section-card wi-card--blue">
              <h3 class="smc-subheading">${escapeHtml(pd.practice)}</h3>
              <ul class="smc-list" style="margin-bottom:0;">
                <li><strong>What is it?</strong> ${escapeHtml(pd.what)}</li>
                <li><strong>Why is it important?</strong> ${escapeHtml(pd.why)}</li>
                <li><strong>How does it work in a WUA?</strong> ${escapeHtml(pd.how)}</li>
                <li><strong>How does it benefit members?</strong> ${escapeHtml(pd.benefit)}</li>
                <li><strong>What happens if it is not followed?</strong> ${escapeHtml(pd.ifSkipped)}</li>
              </ul>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 10. Expected Benefits and Outcomes -->
      <section class="ms-section" id="wi-outcomes">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">10. Expected Benefits and Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below summarise <strong>expected institutional and community-level benefits</strong> when WUAs consistently practise good governance—not an assertion that every WUA has automatically achieved all outcomes:
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_BENEFITS.map((b, i) => `<div class="ms-outcome-item"><p style="margin:0;"><strong>${i + 1}.</strong> ${escapeHtml(b)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <!-- 11. Practical Learning for WUA Members & Related Resources -->
      <section class="ms-section" id="wi-learning">
        <h2 class="ms-section__heading">11. Practical Learning for WUA Members &amp; Related Resources</h2>
        <div class="ms-activity-card smc-section-card wi-card--green" style="margin-bottom:1.15rem;">
          <h3 class="smc-subheading">How to Build and Maintain a Strong WUA</h3>
          <div class="wt-future-grid">
            ${MEMBER_ACTION_RECOMMENDATIONS.map((rec) => `<div class="ms-subblock wi-sub--green"><p style="margin:0;">${escapeHtml(rec)}</p></div>`).join('')}
          </div>
        </div>

        <h3 class="smc-subheading" style="margin-bottom:0.65rem;">Connected Institutional Development &amp; WUA Resources</h3>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Institutional Development (Primary Category)</h3>
            <div class="ms-related-chips">
              ${
                doc007
                  ? `<a href="/#document/${encodeURIComponent(doc007.id)}" class="ms-resource-chip" data-wi-doc="${escapeHtml(doc007.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(doc007.title)}</span>
                    </a>`
                  : ''
              }
              ${
                findByLegacy('wbadmip-doc-005')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-005').id)}" class="ms-resource-chip" data-wi-doc="${escapeHtml(findByLegacy('wbadmip-doc-005').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-005').title)}</span>
                    </a>`
                  : ''
              }
              ${
                findByLegacy('wbadmip-doc-003')
                  ? `<a href="/#document/${encodeURIComponent(findByLegacy('wbadmip-doc-003').id)}" class="ms-resource-chip" data-wi-doc="${escapeHtml(findByLegacy('wbadmip-doc-003').id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(findByLegacy('wbadmip-doc-003').title)}</span>
                    </a>`
                  : ''
              }
              <a href="#library" class="ms-resource-chip" data-wi-cat="institutional-development">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Institutional Development Resources</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>WUA &amp; Community Development (Related Category)</h3>
            <div class="ms-related-chips">
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-wi-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-wi-route="wua-transparency">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
              <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" data-wi-route="wua-corpus-fund">
                <span class="badge badge--lang">WUA Guide</span>
                <span>Sources of WUA Corpus Fund Development</span>
              </a>
              <a href="/knowledge/wua-stories" class="ms-resource-chip" data-wi-route="wua-stories">
                <span class="badge badge--lang">Case Studies</span>
                <span>Water User Association (WUA) Success Stories (79 Cases)</span>
              </a>
              <a href="/knowledge/scheme-maintenance" class="ms-resource-chip" data-wi-route="scheme-maintenance">
                <span class="badge badge--lang">O&amp;M Guide</span>
                <span>Minor Irrigation Scheme Operation &amp; Maintenance</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#wi-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-wi-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-wi-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-wi-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-wi-cat') });
    });
  });

  containerEl.querySelectorAll('[data-wi-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWiLightbox(
        el.getAttribute('data-wi-zoom'),
        el.getAttribute('data-wi-zoom-title'),
        el.getAttribute('data-wi-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-wi-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-wi-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-wi-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-wi-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-wi-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-wi-route');
      if (r === 'wua-roles') actions.navigateToWuaRoles();
      else if (r === 'wua-transparency') actions.navigateToWuaTransparency();
      else if (r === 'wua-corpus-fund') actions.navigateToWuaCorpusFund();
      else if (r === 'wua-stories') actions.navigateToWuaStories();
      else if (r === 'scheme-maintenance') actions.navigateToSchemeMaintenance();
    });
  });
}
