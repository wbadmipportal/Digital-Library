/**
 * WBADMIP Illustrated Knowledge Resource — Strengthening of Water User Associations (WUA) and Irrigation Infrastructure
 * ---------------------------------------------------------------------------------------------------------------------
 * Preserves the original Bengali cycle diagram from DPMU Murshidabad
 * ("জল ব্যবহারকারী সমিতি এবং ক্ষুদ্র সেচ প্রকল্পের স্থায়িত্ব", portal record wbadmip-photo-001)
 * alongside the enhanced bilingual Visual Guide and concise explanations of all eight activities.
 *
 * Preserves the original eight concepts without inventing unsupported project responsibilities
 * or guaranteed outcomes.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const ACTIVITIES = [
  {
    num: '01',
    accent: 'green',
    title: 'Efficient and Equitable Use of Irrigation Water',
    bn: 'সেচের জলের সুষম বণ্টন',
    explanation:
      'Water User Associations help distribute irrigation water fairly among member farmers across head-end, middle, and tail-end plots within the command area. Using shared rotational turns and avoiding unnecessary wastage helps more farming households access water reliably during peak crop seasons.',
  },
  {
    num: '02',
    accent: 'purple',
    title: 'Capacity Building and Market Linkage',
    bn: 'ক্ষমতা বৃদ্ধি ও বাজারজাতকরণ (যৌথ সিদ্ধান্ত)',
    explanation:
      'Through collective decision-making, farmer training, and peer learning, members strengthen both technical and organisational skills. Connecting WUA agricultural, horticultural, and fisheries produce with local and regional markets also helps farming families obtain fairer value for their harvest.',
  },
  {
    num: '03',
    accent: 'blue',
    title: 'Support and Coordination with Government and Non-Government Institutions',
    bn: 'সরকারী ও বেসরকারী সংস্থার সাথে সংযোগস্থাপন, সহযোগিতা ও উন্নয়ন',
    explanation:
      'Effective WUAs build working links with WRI&DD, Agriculture, Horticulture, Fisheries, Support Organisations, and local agencies for technical guidance and demonstrations. Regular coordination helps communities access relevant departmental training and convergence support.',
  },
  {
    num: '04',
    accent: 'purple',
    title: 'Dispute Resolution',
    bn: 'বিবাদ নিরসন',
    explanation:
      'Disagreements can occasionally arise over irrigation timing, field-channel sharing, or shared duties among water users. An active WUA provides a peaceful, transparent village forum to settle minor disputes locally using agreed community norms so irrigation operations continue smoothly.',
  },
  {
    num: '05',
    accent: 'green',
    title: 'Development of Irrigation Infrastructure',
    bn: 'সেচ পরিকাঠামোর উন্নয়ন',
    explanation:
      'Strengthening minor irrigation infrastructure involves developing and improving field channels, distribution outlets, water-saving conveyance, and ancillary structures. Well-planned infrastructure upgrades help reduce water loss between the source and farmers’ fields.',
  },
  {
    num: '06',
    accent: 'blue',
    title: 'Improved Irrigation Planning and Water Management',
    bn: 'শস্য পরিকল্পনা ও জল ব্যবস্থাপনা',
    explanation:
      'WUAs coordinate crop planning and irrigation scheduling before each season so sowing choices match expected water availability. Practical planning across Kharif, Rabi, and summer seasons helps farmers conserve water and avoid overlapping shortages.',
  },
  {
    num: '07',
    accent: 'green',
    title: 'Implementation and Maintenance of Project Activities',
    bn: 'নিয়মিত প্রকল্পের রক্ষণাবেক্ষণ',
    explanation:
      'Routine inspection and preventive upkeep of pumps, motors, solar arrays, canals, and control structures keep minor irrigation schemes serviceable across seasons. Shared local responsibility helps prevent minor wear from turning into costly breakdowns.',
  },
  {
    num: '08',
    accent: 'purple',
    title: 'Asset Creation and Sustainable Corpus Fund Development',
    bn: 'সম্পদ আহরণ (নিজস্ব তহবিল বৃদ্ধি)',
    explanation:
      'Mobilising internal resources—such as agreed water-service charges, member contributions, and group asset hire—builds a steady WUA corpus fund. Maintaining transparent financial reserves enables the association to cover regular operating expenses and minor asset care.',
  },
];

function openWsLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `<button type="button" class="btn btn--primary btn--sm" id="ws-lb-close">Close</button>`,
    onBind: (dialog) => {
      dialog.querySelector('#ws-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderWuaSustainabilityArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  containerEl.innerHTML = `
    <article class="ms-article ws-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-ws-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#topic/wua-community-dev" data-ws-cat="wua-community-dev">WUA &amp; Community Development</a>
          <span aria-hidden="true">/</span>
          <span>Strengthening WUA &amp; Irrigation Infrastructure</span>
        </nav>
        <div class="ms-meta-text">Source Credit: WBADMIP / ADMIP &bull; DPMU Murshidabad</div>
      </div>

      <header class="ms-hero ws-hero">
        <div class="ms-hero__badges">
          <a href="#topic/wua-community-dev" class="badge badge--topic" data-ws-cat="wua-community-dev" style="text-decoration:none;">Category: WUA &amp; Community Development</a>
          <span class="badge badge--ftype">Content Type: Illustrated Knowledge Resource</span>
          <span class="badge badge--lang">Original Source: Bengali &bull; Bilingual Visual Guide</span>
        </div>
        <h1 class="ms-hero__title">Strengthening of Water User Associations (WUA) and Irrigation Infrastructure</h1>
        <p class="ms-hero__subtitle ws-hero__subtitle">Key Activities for Sustainable Irrigation Management and Community Development</p>
        <p class="ms-hero__bn" lang="bn">জল ব্যবহারকারী সমিতি এবং ক্ষুদ্র সেচ প্রকল্পের স্থায়িত্ব &mdash; DPMU Murshidabad</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">WUA Strengthening</span>
          <span class="tag-chip">Irrigation Infrastructure</span>
          <span class="tag-chip">Corpus Fund</span>
          <span class="tag-chip">DPMU Murshidabad</span>
          <span class="tag-chip">Illustrated Knowledge Resource</span>
        </div>
      </header>

      <!-- Visuals: Original Source + Visual Guide (Vertical Stacked Layout) -->
      <section class="ms-section" id="ws-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Bengali Illustration (Preserved Unchanged)</span>
                <h2 class="ms-visual-card__title">Original Source</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ws-zoom="${assetUrl('/assets/wua-sustainability/original-source.jpg')}"
                data-ws-zoom-title="Original Source — জল ব্যবহারকারী সমিতি এবং ক্ষুদ্র সেচ প্রকল্পের স্থায়িত্ব"
                data-ws-zoom-cap="Original unmodified WBADMIP DPMU Murshidabad Bengali illustration showing the eight connected activities for WUA and minor irrigation sustainability."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-sustainability/original-source.jpg')}"
                alt="Original Bengali WBADMIP DPMU Murshidabad diagram titled Jol Byaboharkari Samiti Ebong Khudra Sech Prokolper Sthayitwa"
                class="ms-clickable-img"
                data-ws-zoom="${assetUrl('/assets/wua-sustainability/original-source.jpg')}"
                data-ws-zoom-title="Original Source — জল ব্যবহারকারী সমিতি এবং ক্ষুদ্র সেচ প্রকল্পের স্থায়িত্ব"
                data-ws-zoom-cap="Original unmodified WBADMIP DPMU Murshidabad Bengali illustration showing the eight connected activities for WUA and minor irrigation sustainability."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unmodified from the official WBADMIP (DPMU Murshidabad) Bengali illustration (<span lang="bn">জল ব্যবহারকারী সমিতি এবং ক্ষুদ্র সেচ প্রকল্পের স্থায়িত্ব</span>).
            </figcaption>
          </figure>

          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Enhanced Bilingual Diagram (Preserved Unchanged)</span>
                <h2 class="ms-visual-card__title">Visual Guide</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ws-zoom="${assetUrl('/assets/wua-sustainability/visual-guide.jpg')}"
                data-ws-zoom-title="Visual Guide — Strengthening of Water User Association (WUA) and Irrigation Infrastructure"
                data-ws-zoom-cap="Enhanced bilingual infographic illustrating all eight activities linking Water User Association strengthening and irrigation infrastructure sustainability."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-sustainability/visual-guide.jpg')}"
                alt="Bilingual Visual Guide showing Strengthening of Water User Association (WUA) and Irrigation Infrastructure across eight interconnected activities"
                class="ms-clickable-img"
                data-ws-zoom="${assetUrl('/assets/wua-sustainability/visual-guide.jpg')}"
                data-ws-zoom-title="Visual Guide — Strengthening of Water User Association (WUA) and Irrigation Infrastructure"
                data-ws-zoom-cap="Enhanced bilingual infographic illustrating all eight activities linking Water User Association strengthening and irrigation infrastructure sustainability."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Bilingual explanatory infographic pairing English concepts with their original Bengali labels around the central theme: Strengthening of Water User Association (WUA) and Irrigation Infrastructure.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Introduction & Concept Explanation -->
      <section class="ms-section" id="ws-intro">
        <h2 class="ms-section__heading">Understanding the Concept: Connecting WUA Governance &amp; Infrastructure</h2>
        <div class="ms-intro-card ws-intro-card">
          <p>
            Minor irrigation assets—such as tubewells, river-lift systems, solar pumps, and field channels—cannot remain productive through physical construction alone. Sustainable minor irrigation depends equally on <strong>strengthening Water User Associations (WUAs)</strong> as active, community-owned institutions alongside maintaining and upgrading <strong>irrigation infrastructure</strong>.
          </p>
          <p>
            As illustrated by the continuous arrows linking the eight activities around the centre, institutional practices and technical upkeep reinforce one another in a virtuous cycle: fair water sharing and dispute resolution build member trust; trust encourages collective planning, asset creation, and corpus-fund growth; and sound reserves support regular scheme maintenance, external institutional convergence, and better market linkages for farmers.
          </p>
        </div>
      </section>

      <!-- Eight Key Activities -->
      <section class="ms-section" id="ws-activities">
        <h2 class="ms-section__heading">Eight Key Activities for Sustainable Irrigation Management</h2>
        <div class="ws-grid">
          ${ACTIVITIES.map(
            (act) => `
            <article class="ws-card ws-card--${escapeHtml(act.accent)}">
              <div class="ws-card__head">
                <span class="ws-card__num" aria-hidden="true">${escapeHtml(act.num)}</span>
                <div>
                  <h3 class="ws-card__title">${escapeHtml(act.title)}</h3>
                  <div class="ws-card__bn" lang="bn">${escapeHtml(act.bn)}</div>
                </div>
              </div>
              <p class="ws-card__body">${escapeHtml(act.explanation)}</p>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- Related Resources -->
      <section class="ms-section" id="ws-related">
        <h2 class="ms-section__heading">Related WBADMIP WUA Knowledge Resources</h2>
        <div class="ms-related-chips">
          <a href="/knowledge/wua-roles" class="ms-resource-chip" data-ws-route="wua-roles">
            <span class="badge badge--topic">WUA Roles</span>
            <span>What Does a Water User Association (WUA) Do?</span>
          </a>
          <a href="/knowledge/scheme-maintenance" class="ms-resource-chip" data-ws-route="scheme-maintenance">
            <span class="badge badge--topic">O&amp;M Guide</span>
            <span>Minor Irrigation Scheme Operation &amp; Maintenance</span>
          </a>
          <a href="/knowledge/wua-corpus-fund" class="ms-resource-chip" data-ws-route="wua-corpus-fund">
            <span class="badge badge--topic">Corpus Fund</span>
            <span>Sources of WUA Corpus Fund Development</span>
          </a>
          <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-ws-route="wua-transparency">
            <span class="badge badge--topic">Transparency</span>
            <span>Transparency in Water User Associations</span>
          </a>
          ${
            findByLegacy('wbadmip-photo-001')
              ? `<a href="/api/documents/wbadmip-photo-001/download/" class="ms-resource-chip" target="_blank" rel="noopener">
                  <span class="badge badge--ftype">Image</span>
                  <span>Download Original Bengali Poster (${escapeHtml(findByLegacy('wbadmip-photo-001').fileName || 'Source JPEG')})</span>
                </a>`
              : ''
          }
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-ws-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWsLightbox(
        el.getAttribute('data-ws-zoom'),
        el.getAttribute('data-ws-zoom-title'),
        el.getAttribute('data-ws-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-ws-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const __h = a.getAttribute('data-ws-hash') || ''; if (__h === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-ws-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToTopic(a.getAttribute('data-ws-cat'));
    });
  });

  containerEl.querySelectorAll('[data-ws-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToCanonicalResource(`/knowledge/${a.getAttribute('data-ws-route')}`);
    });
  });
}
