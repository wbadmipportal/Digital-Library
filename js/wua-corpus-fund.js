/**
 * WBADMIP Illustrated Knowledge Resource — Sources of WUA Corpus Fund Development
 * -------------------------------------------------------------------------------
 * Preserves the original Bengali poster (wbadmip-photo-003: সমিতির তহবিল গঠনের উৎস,
 * DPMU Murshidabad) alongside the supporting visual guide right at the start,
 * with structured English explanations of all eight corpus-fund sources.
 *
 * Strictly avoids inventing fee amounts, financial rules, or grant conditions.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const CORPUS_FUND_SOURCES = [
  {
    num: '01',
    anchor: 'cf-src-01',
    title: 'Member Subscriptions and Admission Fees',
    bengaliSource: 'সদস্য / সদস্যাদের মাসিক চাঁদা, ভর্তি ফি ইত্যাদি',
    bengaliMeaning: 'Monthly subscriptions, admission fees, and similar dues from male and female members.',
    whatItMeans:
      'Periodic membership subscriptions and initial joining/admission fees contributed regularly by enrolled WUA members.',
    howItWorks:
      'Members agree upon transparent subscription routines, record every payment in the cashbook and member register, and issue official receipts.',
    whyMattersBenefit:
      'Builds steady baseline funds from the start while establishing active, accountable membership.',
  },
  {
    num: '02',
    anchor: 'cf-src-02',
    title: 'Water-Related Charges',
    bengaliSource: 'জল পরিষেবা মূল্য',
    bengaliMeaning: 'Verified Bengali meaning: "Water Service Charges" — fees collected for irrigation water service.',
    whatItMeans:
      'Service-linked charges paid by water users for receiving seasonal irrigation water from the WUA-managed scheme.',
    howItWorks:
      'Collected transparently per agreed local norms, deposited into the WUA bank account, and acknowledged with dated written receipts.',
    whyMattersBenefit:
      'Matches recurring pump/channel running costs directly with irrigation delivery so assets remain usable across crop seasons.',
  },
  {
    num: '03',
    anchor: 'cf-src-03',
    title: 'Donations and Financial Assistance',
    bengaliSource: 'দান / অর্থসাহায্য',
    bengaliMeaning: 'Voluntary donations and financial support.',
    whatItMeans:
      'Voluntary contributions or financial assistance offered by community well-wishers, local residents, or supporting institutions.',
    howItWorks:
      'All voluntary donations are formally documented in association registers, banked safely, and disclosed during monthly and annual meetings.',
    whyMattersBenefit:
      'Supplements routine collections cleanly when communities wish to accelerate shared improvements or reserve funds.',
  },
  {
    num: '04',
    anchor: 'cf-src-04',
    title: 'Government and Non-Government Project Support',
    bengaliSource: 'সরকারী / বেসরকারী সংস্থার সহযোগিতায় রূপায়িত প্রকল্পের মাধ্যমে',
    bengaliMeaning: 'Through projects implemented in collaboration with Government or Non-Government organisations.',
    whatItMeans:
      'Institutional grants, convergence works, or project support received through eligible programmes run with government departments or partner NGOs.',
    howItWorks:
      'The WUA prepares transparent work plans, maintains statutory registration/renewals and audit records, and manages approved project funds separately as required.',
    whyMattersBenefit:
      'Enables larger asset improvements, livelihood pilots, and capacity building beyond what small internal savings alone can fund.',
  },
  {
    num: '05',
    anchor: 'cf-src-05',
    title: 'Agricultural Equipment Rental',
    bengaliSource: 'কৃষিযন্ত্রপাতি ভাড়া দিয়ে',
    bengaliMeaning: 'By renting out agricultural equipment and machinery.',
    whatItMeans:
      'Income earned by hiring out WUA-owned farm tools or agricultural machinery to farmers on clear, fair rental terms.',
    howItWorks:
      'Maintain an equipment logbook recording bookings, fair member/non-member hiring charges, and routine servicing from a portion of rental receipts.',
    whyMattersBenefit:
      'Generates recurring seasonal revenue for the corpus fund while giving smallholders affordable access to farm implements.',
  },
  {
    num: '06',
    anchor: 'cf-src-06',
    title: 'Agricultural Activities',
    bengaliSource: 'কৃষিকাজের মাধ্যমে',
    bengaliMeaning: 'Through shared agricultural activities.',
    whatItMeans:
      'Surplus revenue generated through collective farming, seed production, nursery beds, or orchard/horticulture plots managed by the WUA.',
    howItWorks:
      'Allocated group sub-committees plan seasonal cultivation, keep clear input-and-harvest records, and transfer net group surpluses to the WUA fund.',
    whyMattersBenefit:
      'Links productive farm demonstration directly with strengthening the association’s shared financial reserve.',
  },
  {
    num: '07',
    anchor: 'cf-src-07',
    title: 'Income-Generating Activities',
    bengaliSource: 'বিভিন্ন আয় বৃদ্ধির কর্মসূচির দ্বারা',
    bengaliMeaning: 'Through various income-enhancing programmes.',
    whatItMeans:
      'Revenues from diversified community enterprises such as pond aquaculture, vermicompost production, input facilitation, or value-addition stalls.',
    howItWorks:
      'Approved livelihood activities operate under agreed sub-group accountability with open monthly income-and-expenditure reporting.',
    whyMattersBenefit:
      'Diversifies income streams year-round so the WUA’s financial health does not rest on a single crop or water fee alone.',
  },
  {
    num: '08',
    anchor: 'cf-src-08',
    title: 'Member Contributions',
    bengaliSource: 'সদস্য / সদস্যাদের অবদান',
    bengaliMeaning: 'Contributions from male and female members.',
    whatItMeans:
      'Special voluntary member contributions pooled to address urgent infrastructure repairs, shared emergencies, or specific village initiatives.',
    howItWorks:
      'Agreed openly in general meetings with clear recording of every contributing household and how the pooled resource is used.',
    whyMattersBenefit:
      'Demonstrates collective ownership and helps communities respond promptly to urgent maintenance needs without long delays.',
  },
];

const WHY_FUND_MATTERS = [
  {
    title: 'Institutional Management',
    desc: 'Supports day-to-day WUA administration, meeting documentation, recordkeeping, audit readiness, and active committee functioning.',
  },
  {
    title: 'Irrigation Asset Maintenance',
    desc: 'Provides timely reserves for routine servicing, channel upkeep, pump or solar-system maintenance, and minor repairs before breakdowns worsen.',
  },
  {
    title: 'Community Activities',
    desc: 'Enables the association to organise farmer trainings, demonstration plots, awareness drives, and shared livelihood initiatives.',
  },
  {
    title: 'Financial Sustainability',
    desc: 'Reduces long-term dependence on external emergency aid so the WUA can operate reliably across cropping seasons.',
  },
];

const VERIFIED_CORPUS_DOCS = [
  { legacy: 'wbadmip-photo-003', fallbackTitle: 'WUA Corpus Fund Development (Original Poster)' },
  { legacy: 'wbadmip-doc-001', fallbackTitle: 'WUA Training Manual (Version-I, May 2025)' },
  { legacy: 'wbadmip-doc-003', fallbackTitle: 'WUA Audit & Registration Renewal Guidelines (Malda)' },
  { legacy: 'wbadmip-doc-005', fallbackTitle: 'Characteristics of a Strong Water User Association (Malda)' },
  { legacy: 'wbadmip-doc-007', fallbackTitle: 'Water User Association – Institutional Umbrella & 20 Characteristics' },
];

function openCorpusLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `
      <a href="${escapeHtml(src)}" download class="btn btn--secondary">Download Image</a>
      <button type="button" class="btn btn--primary" id="cf-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#cf-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderWuaCorpusFundArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  containerEl.innerHTML = `
    <article class="ms-article cf-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-cf-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-cf-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Sources of WUA Corpus Fund Development</span>
        </nav>
        <div class="ms-meta-text">Source Credit: WBADMIP &bull; DPMU Murshidabad</div>
      </div>

      <header class="ms-hero cf-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: WUA &amp; Community Development</span>
          <span class="badge badge--ftype">Content Type: Illustrated Knowledge Resource</span>
          <span class="badge badge--lang">Original Source: Bengali &bull; Guide: English</span>
        </div>
        <h1 class="ms-hero__title">Sources of WUA Corpus Fund Development</h1>
        <p class="ms-hero__subtitle cf-hero__subtitle">Eight Potential Sources for Building a Strong and Sustainable WUA</p>
        <p class="ms-hero__bn" lang="bn">সমিতির তহবিল গঠনের উৎস (Corpus Fund Development) &mdash; DPMU Murshidabad</p>
      </header>

      <!-- VISUALS AT THE START: Original Source + Visual Guide -->
      <section class="ms-section" id="cf-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Bengali Illustration</span>
                <h2 class="ms-visual-card__title">Original Source</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-cf-zoom="${assetUrl('/assets/wua-corpus-fund/original-source.jpg')}"
                data-cf-zoom-title="Original Source — সমিতির তহবিল গঠনের উৎস (Corpus Fund Development)"
                data-cf-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration showing the eight potential sources for WUA corpus fund development."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-corpus-fund/original-source.jpg')}"
                alt="Original Bengali illustration showing eight sources of WUA corpus fund development"
                class="ms-clickable-img"
                data-cf-zoom="${assetUrl('/assets/wua-corpus-fund/original-source.jpg')}"
                data-cf-zoom-title="Original Source — সমিতির তহবিল গঠনের উৎস (Corpus Fund Development)"
                data-cf-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration showing the eight potential sources for WUA corpus fund development."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unchanged from the official WBADMIP (DPMU Murshidabad) Bengali illustration (<strong><span lang="bn">সমিতির তহবিল গঠনের উৎস</span></strong>).
            </figcaption>
          </figure>

          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Supporting Explanatory Infographic</span>
                <h2 class="ms-visual-card__title">Visual Guide</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-cf-zoom="${assetUrl('/assets/wua-corpus-fund/visual-guide.png')}"
                data-cf-zoom-title="Visual Guide — Sources for WUA Corpus Fund Development"
                data-cf-zoom-cap="Supporting English infographic illustrating the eight potential sources and institutional benefits of a stronger WUA corpus fund."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-corpus-fund/visual-guide.png')}"
                alt="Supporting English infographic showing eight sources for WUA corpus fund development and why a stronger fund matters"
                class="ms-clickable-img"
                data-cf-zoom="${assetUrl('/assets/wua-corpus-fund/visual-guide.png')}"
                data-cf-zoom-title="Visual Guide — Sources for WUA Corpus Fund Development"
                data-cf-zoom-cap="Supporting English infographic illustrating the eight potential sources and institutional benefits of a stronger WUA corpus fund."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English visual guide matching all eight Bengali sources and key outcomes. Click either image to inspect at full resolution.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Understanding the Concept -->
      <section class="ms-section" id="cf-introduction">
        <h2 class="ms-section__heading">Understanding WUA Corpus Fund Development</h2>
        <div class="ms-intro-card">
          <p>
            Developing a sustainable financial resource base is essential for a <strong>Water User Association (WUA)</strong> to operate independently and serve its members effectively over time.
          </p>
          <p style="margin-bottom:0;">
            A well-managed corpus fund enables an association to maintain minor irrigation assets, coordinate seasonal water services, and support community activities without relying solely on ad-hoc emergency collections. Combining regular member fees, water service charges, equipment rental, and group livelihood surpluses builds steady, accountable institutional resilience.
          </p>
        </div>
      </section>

      <!-- Eight Potential Sources (Structured Cards) -->
      <section class="ms-section" id="cf-sources">
        <h2 class="ms-section__heading">Detailed Guide to the Eight Potential Sources</h2>
        <div class="ms-toc-strip" aria-label="Jump to fund source">
          ${CORPUS_FUND_SOURCES.map(
            (src) => `
            <a href="#${escapeHtml(src.anchor)}" class="ms-toc-pill" data-cf-scroll="${escapeHtml(src.anchor)}">
              <span>${escapeHtml(src.num)}</span>
              <span>${escapeHtml(src.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${CORPUS_FUND_SOURCES.map(
            (src) => `
            <article class="ms-activity-card" id="${escapeHtml(src.anchor)}">
              <header class="ms-activity-card__header">
                <span class="cf-source-num">${escapeHtml(src.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(src.num)}. ${escapeHtml(src.title)}</h3>
                  <div class="cf-source-card__bn" lang="bn">${escapeHtml(src.bengaliSource)}</div>
                  <div class="cf-source-card__gloss">${escapeHtml(src.bengaliMeaning)}</div>
                </div>
              </header>
              <div class="ms-activity-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
                <div class="ms-subblock">
                  <h4>What Does It Mean?</h4>
                  <p>${escapeHtml(src.whatItMeans)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>How Is It Managed?</h4>
                  <p>${escapeHtml(src.howItWorks)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>Why It Matters &amp; Benefit</h4>
                  <p>${escapeHtml(src.whyMattersBenefit)}</p>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- Why a Strong Corpus Fund Matters -->
      <section class="ms-section" id="cf-why-matters">
        <div class="cf-matters-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">Why a Strong Corpus Fund Matters</h2>
          <p class="ms-outcomes-panel__disclaimer">
            A healthy, transparently managed corpus fund works hand-in-hand with strong WUA governance across four core operational areas:
          </p>
          <div class="cf-matters-grid">
            ${WHY_FUND_MATTERS.map(
              (item) => `
              <div class="cf-matter-item">
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Verified Related Knowledge Resources -->
      <section class="ms-section" id="cf-resources">
        <h2 class="ms-section__heading">Related WUA Knowledge Resources</h2>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Verified WUA Manuals &amp; Governance Resources</h3>
            <div class="ms-related-chips">
              ${VERIFIED_CORPUS_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-cf-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" id="cf-open-transparency-guide">
                <span class="badge badge--topic">Knowledge Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Related WUA Story Video</h3>
            <div class="ms-related-chips">
              <a href="/media/youtube/j3k9qW3YCMI" class="ms-resource-chip ms-resource-chip--video" data-cf-vid="j3k9qW3YCMI">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Durlavpur Water User Association, 2nd Prize Winner, National Water Awards</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-cf-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-cf-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-cf-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openCorpusLightbox(
        el.getAttribute('data-cf-zoom'),
        el.getAttribute('data-cf-zoom-title'),
        el.getAttribute('data-cf-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-cf-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-cf-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-cf-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-cf-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-cf-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-cf-vid'));
    });
  });

  const trBtn = containerEl.querySelector('#cf-open-transparency-guide');
  if (trBtn) {
    trBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaTransparency();
    });
  }
}
