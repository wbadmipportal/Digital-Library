/**
 * WBADMIP Illustrated Knowledge Resource — What Does a Water User Association (WUA) Do?
 * ------------------------------------------------------------------------------------
 * Preserves the original Bengali poster (wbadmip-photo-002: জল ব্যবহারকারী সমিতি মানে ?,
 * DPMU Murshidabad / IMAGIN) alongside the supporting visual guide right at the start,
 * with structured explanations of all ten WUA roles and how they work together.
 *
 * Strictly avoids adding unsupported institutional powers or guaranteed outcomes.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const WUA_ROLES = [
  {
    num: '01',
    anchor: 'wr-role-01',
    accent: 'blue',
    title: 'Equitable Distribution of Irrigation Water',
    bengaliSource: 'জলের সুষম বণ্টন',
    whatItMeans:
      'Ensuring fair, agreed sharing of irrigation water across all member plots within the scheme command area—including both head-end and tail-end farms.',
    howItWorks:
      'Members plan rotational water-release turns, coordinate pump hours through trained operators, and review schedules openly in monthly meetings.',
    whyMattersBenefit:
      'Reduces tail-end water shortages and helps more farming families grow reliable crops from the same minor irrigation asset.',
  },
  {
    num: '02',
    anchor: 'wr-role-02',
    accent: 'teal',
    title: 'Operation and Regular Maintenance of Irrigation Infrastructure',
    bengaliSource: 'ক্ষুদ্র সেচ প্রকল্পের নিয়মিত রক্ষণাবেক্ষণ',
    whatItMeans:
      'Taking collective local responsibility for operating the handed-over scheme and carrying out timely routine upkeep.',
    howItWorks:
      'Inspect channels, pipes, gates, solar panels, or pump motors periodically and repair minor leaks before major breakdowns occur.',
    whyMattersBenefit:
      'Keeps minor irrigation structures running smoothly across cropping seasons and extends asset life.',
  },
  {
    num: '03',
    anchor: 'wr-role-03',
    accent: 'green',
    title: 'Corpus Fund Development',
    bengaliSource: 'তহবিল গঠন',
    whatItMeans:
      'Building a shared association reserve fund through water service charges, member subscriptions, equipment rental, and group activities.',
    howItWorks:
      'Channel collections into the official WUA bank account, issue written receipts, and disclose balances transparently at member meetings.',
    whyMattersBenefit:
      'Gives the WUA self-reliant funds to pay operating expenses and small repairs promptly without external delays.',
  },
  {
    num: '04',
    anchor: 'wr-role-04',
    accent: 'teal',
    title: 'Dispute Resolution',
    bengaliSource: 'বিবাদ নিরসন',
    whatItMeans:
      'Providing an accessible, fair village forum to settle disagreements over water timing, channel use, or shared responsibilities.',
    howItWorks:
      'Committee members and farmers discuss concerns openly using agreed association norms and rotational schedules rather than escalating conflict.',
    whyMattersBenefit:
      'Preserves social harmony inside the command area and keeps seasonal irrigation running peacefully.',
  },
  {
    num: '05',
    anchor: 'wr-role-05',
    accent: 'blue',
    title: 'Inclusive Participation, Especially of Women and Marginalised Groups',
    bengaliSource: 'সকলের অংশগ্রহণ – বিশেষ করে মহিলা এবং পিছিয়ে পড়া মানুষের অংশগ্রহণ',
    whatItMeans:
      'Making sure smallholders, women farmers, and marginalised households participate actively in meetings, planning, and livelihood benefits.',
    howItWorks:
      'Include diverse representation across the Executive Committee and activity sub-groups (upadal) so every section has a voice.',
    whyMattersBenefit:
      'Broad, inclusive participation makes WUA decisions fairer and strengthens community ownership.',
  },
  {
    num: '06',
    anchor: 'wr-role-06',
    accent: 'blue',
    title: 'Development of Irrigation Infrastructure',
    bengaliSource: 'সেচ পরিকাঠামোর উন্নয়ন',
    whatItMeans:
      'Working alongside technical teams to identify practical upgrades such as field channels, detention structures, or micro-irrigation outlets.',
    howItWorks:
      'Walk the command area jointly with members, prioritise missing delivery links, and maintain new improvements responsibly.',
    whyMattersBenefit:
      'Improves water reach to underserved plots and cuts conveyance losses between the source and fields.',
  },
  {
    num: '07',
    anchor: 'wr-role-07',
    accent: 'teal',
    title: 'More Crop Production with Less Water',
    bengaliSource: 'কম জলে বেশি চাষ',
    whatItMeans:
      'Promoting water-saving crop choices and efficient irrigation methods so limited seasonal supplies support higher total production.',
    howItWorks:
      'Encourage multi-crop calendars, pulses/oilseeds/vegetables alongside paddy, drip or sprinkler units, and timely moisture management.',
    whyMattersBenefit:
      'Helps communities adapt to dry seasons and expand cropped area without wasting groundwater or surface storage.',
  },
  {
    num: '08',
    anchor: 'wr-role-08',
    accent: 'green',
    title: 'Adoption of Modern Agricultural Technologies and Practices',
    bengaliSource: 'চাষের আধুনিক প্রযুক্তি ও পদ্ধতির অধিক গ্রহণযোগ্যতা',
    whatItMeans:
      'Serving as a community hub for learning and testing sound farming, horticulture, and pond aquaculture methods.',
    howItWorks:
      'Organise group demonstrations, seed-treatment and nursery practices, vermicompost units, and shared small agricultural implements.',
    whyMattersBenefit:
      'Lowers the barrier for individual small farmers to evaluate and adopt practical improvements confidently.',
  },
  {
    num: '09',
    anchor: 'wr-role-09',
    accent: 'teal',
    title: 'Collective Decision-Making and Income Generation',
    bengaliSource: 'যৌথ সিদ্ধান্ত ও আয় বৃদ্ধি',
    whatItMeans:
      'Taking shared group decisions on cropping, input pooling, pond fishery, or local enterprise initiatives to strengthen household incomes.',
    howItWorks:
      'Plan activities democratically in monthly and annual general meetings with clear sub-group duties and financial oversight.',
    whyMattersBenefit:
      'Strengthens collective bargaining and helps transform irrigation access into diversified rural livelihoods.',
  },
  {
    num: '10',
    anchor: 'wr-role-10',
    accent: 'blue',
    title: 'Social Development Initiatives',
    bengaliSource: 'বিভিন্ন সামাজিক উদ্যোগ',
    whatItMeans:
      'Contributing to wider village well-being, environmental stewardship, tree plantation, and community support beyond farm plots alone.',
    howItWorks:
      'Coordinate local plantation drives, water-conservation awareness, and clean shared community surroundings around scheme sites.',
    whyMattersBenefit:
      'Builds long-term civic cohesion and pride around sustainable local resource management.',
  },
];

const VERIFIED_ROLE_DOCS = [
  { legacy: 'wbadmip-photo-002', fallbackTitle: 'What is a Water User Association? (Original Poster)' },
  { legacy: 'wbadmip-doc-001', fallbackTitle: 'WUA Training Manual (Version-I, May 2025)' },
  { legacy: 'wbadmip-doc-005', fallbackTitle: 'Characteristics of a Strong Water User Association (Malda)' },
  { legacy: 'wbadmip-doc-006', fallbackTitle: 'About WBADMIP and Solar Minor Irrigation Scheme Maintenance' },
  { legacy: 'wbadmip-doc-007', fallbackTitle: 'Water User Association – Institutional Umbrella & 20 Characteristics' },
  { legacy: 'wbadmip-doc-002', fallbackTitle: 'Demonstrative WUA Success Stories Compilation' },
];

function openWuaRolesLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="wr-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#wr-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderWuaRolesArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  containerEl.innerHTML = `
    <article class="ms-article wr-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-wr-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wr-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>What Does a Water User Association (WUA) Do?</span>
        </nav>
        <div class="ms-meta-text">Source Credit: WBADMIP &bull; DPMU Murshidabad</div>
      </div>

      <header class="ms-hero wr-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: WUA &amp; Community Development</span>
          <span class="badge badge--ftype">Content Type: Illustrated Knowledge Resource</span>
          <span class="badge badge--lang">Original Source: Bengali &bull; Guide: English</span>
        </div>
        <h1 class="ms-hero__title">What Does a Water User Association (WUA) Do?</h1>
        <p class="ms-hero__subtitle wr-hero__subtitle">Key Roles and Responsibilities of a Water User Association</p>
        <p class="ms-hero__bn" lang="bn">জল ব্যবহারকারী সমিতি মানে ? &mdash; WBADMIP, DPMU Murshidabad</p>
      </header>

      <!-- VISUALS AT THE START: Original Source + Visual Guide -->
      <section class="ms-section" id="wr-visuals">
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
                data-wr-zoom="${assetUrl('/assets/wua-roles/original-source.jpg')}"
                data-wr-zoom-title="Original Source — জল ব্যবহারকারী সমিতি মানে ?"
                data-wr-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration showing the ten key functions of a Water User Association."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-roles/original-source.jpg')}"
                alt="Original Bengali illustration titled Jol Byaboharkari Samiti Mane showing ten functions of a Water User Association"
                class="ms-clickable-img"
                data-wr-zoom="${assetUrl('/assets/wua-roles/original-source.jpg')}"
                data-wr-zoom-title="Original Source — জল ব্যবহারকারী সমিতি মানে ?"
                data-wr-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration showing the ten key functions of a Water User Association."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unmodified from the official WBADMIP (DPMU Murshidabad) Bengali poster (<strong><span lang="bn">জল ব্যবহারকারী সমিতি মানে ?</span></strong>).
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
                data-wr-zoom="${assetUrl('/assets/wua-roles/visual-guide.png')}"
                data-wr-zoom-title="Visual Guide — What Does a Water User Association (WUA) Do?"
                data-wr-zoom-cap="Supporting English infographic highlighting the key roles and responsibilities of a Water User Association."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-roles/visual-guide.png')}"
                alt="Supporting English infographic presenting key roles and responsibilities of a Water User Association"
                class="ms-clickable-img"
                data-wr-zoom="${assetUrl('/assets/wua-roles/visual-guide.png')}"
                data-wr-zoom-title="Visual Guide — What Does a Water User Association (WUA) Do?"
                data-wr-zoom-cap="Supporting English infographic highlighting the key roles and responsibilities of a Water User Association."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English visual overview connecting WUA water governance, maintenance, financial transparency, agriculture, and social development. Click either image to view full size.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Understanding the Concept -->
      <section class="ms-section" id="wr-introduction">
        <h2 class="ms-section__heading">Understanding the Role of a Water User Association</h2>
        <div class="ms-intro-card">
          <p>
            A <strong>Water User Association (WUA)</strong> is a community-based organisation of local farmers who share access to a minor irrigation scheme.
          </p>
          <p style="margin-bottom:0;">
            Through participatory irrigation management, members work together to distribute water fairly, maintain shared assets, keep finances transparent, resolve local disputes, and adopt improved farming practices. Together, these ten interconnected roles turn an irrigation facility into a foundation for sustainable community livelihoods.
          </p>
        </div>
      </section>

      <!-- Ten Roles (Structured Cards) -->
      <section class="ms-section" id="wr-roles">
        <h2 class="ms-section__heading">Detailed Guide to the Ten WUA Roles &amp; Responsibilities</h2>
        <div class="ms-toc-strip" aria-label="Jump to WUA role">
          ${WUA_ROLES.map(
            (r) => `
            <a href="#${escapeHtml(r.anchor)}" class="ms-toc-pill" data-wr-scroll="${escapeHtml(r.anchor)}">
              <span>${escapeHtml(r.num)}</span>
              <span>${escapeHtml(r.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${WUA_ROLES.map(
            (role) => `
            <article class="ms-activity-card wr-role-card--${escapeHtml(role.accent)}" id="${escapeHtml(role.anchor)}">
              <header class="ms-activity-card__header">
                <span class="wr-role-num wr-role-num--${escapeHtml(role.accent)}">${escapeHtml(role.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(role.num)}. ${escapeHtml(role.title)}</h3>
                  <div class="wr-role-card__bn" lang="bn">${escapeHtml(role.bengaliSource)}</div>
                </div>
              </header>
              <div class="ms-activity-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
                <div class="ms-subblock">
                  <h4>What Does It Mean?</h4>
                  <p>${escapeHtml(role.whatItMeans)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>How Is It Practised?</h4>
                  <p>${escapeHtml(role.howItWorks)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>Why It Matters &amp; Expected Benefit</h4>
                  <p>${escapeHtml(role.whyMattersBenefit)}</p>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- How These Ten Roles Work Together -->
      <section class="ms-section" id="wr-together">
        <div class="ms-outcomes-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">How These Ten Roles Work Together</h2>
          <p class="ms-outcomes-panel__disclaimer">
            Equitable water distribution, dispute resolution, and inclusive participation strengthen member trust; trust makes corpus-fund collection and infrastructure upkeep dependable; and reliable water paired with modern agriculture and collective decisions supports stronger, more resilient village incomes.
          </p>
        </div>
      </section>

      <!-- Verified Related Knowledge Resources -->
      <section class="ms-section" id="wr-resources">
        <h2 class="ms-section__heading">Related WUA Knowledge Resources</h2>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Verified WUA Manuals &amp; Guides</h3>
            <div class="ms-related-chips">
              ${VERIFIED_ROLE_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-wr-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
              <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" id="wr-open-corpus-guide">
                <span class="badge badge--topic">Knowledge Guide</span>
                <span>Sources of WUA Corpus Fund Development</span>
              </a>
              <a href="/knowledge/wua-transparency" class="ms-resource-chip" id="wr-open-trans-guide">
                <span class="badge badge--topic">Knowledge Guide</span>
                <span>Transparency in Water User Associations</span>
              </a>
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Related WUA &amp; Irrigation Videos</h3>
            <div class="ms-related-chips">
              <a href="/media/youtube/j3k9qW3YCMI" class="ms-resource-chip ms-resource-chip--video" data-wr-vid="j3k9qW3YCMI">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Durlavpur Water User Association, 2nd Prize Winner, National Water Awards</span>
              </a>
              <a href="/media/youtube/RuqG8rA1wWM" class="ms-resource-chip ms-resource-chip--video" data-wr-vid="RuqG8rA1wWM">
                <span class="badge badge--topic">YouTube Video</span>
                <span>Irrigating Poor Rainfed Lands in India’s West Bengal</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-wr-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-wr-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-wr-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWuaRolesLightbox(
        el.getAttribute('data-wr-zoom'),
        el.getAttribute('data-wr-zoom-title'),
        el.getAttribute('data-wr-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-wr-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-wr-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-wr-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-wr-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-wr-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-wr-vid'));
    });
  });

  const corpusBtn = containerEl.querySelector('#wr-open-corpus-guide');
  if (corpusBtn) {
    corpusBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaCorpusFund();
    });
  }
  const transBtn = containerEl.querySelector('#wr-open-trans-guide');
  if (transBtn) {
    transBtn.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToWuaTransparency();
    });
  }
}
