/**
 * WBADMIP Official Project & Resource Centre (/wbadmip)
 * ----------------------------------------------------
 * Integrates verified publicly accessible resources from https://wbadmip.wb.gov.in/
 * using safe external image/chart references (lazy-loaded with fallbacks) and
 * direct official PDF/report links—avoiding full-site mirroring, duplicate storage,
 * or unsupported iframes (wbadmip.wb.gov.in sets X-Frame-Options: DENY).
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { openImageLightbox } from './lightbox.js';

const OFFICIAL_BASE = 'https://wbadmip.wb.gov.in';

const OVERVIEW_METRICS = [
  { label: 'Minor Irrigation Schemes', value: '2,065', note: 'Scheme progress (May 2026)', url: `${OFFICIAL_BASE}/documents/monthly_prog/scheme_prog_may_26.pdf` },
  { label: 'Water User Associations', value: '2,652', note: 'Registered / active WUAs', url: `${OFFICIAL_BASE}/documents/WUA.pdf` },
  { label: 'WUA Beneficiaries', value: '1,44,609', note: 'Farm families engaged', url: `${OFFICIAL_BASE}/documents/monthly_prog/WUA_may_26.pdf` },
  { label: 'Irrigation Potential Created', value: '75,148 Ha', note: 'Command area coverage', url: `${OFFICIAL_BASE}/documents/CCA-IP.pdf` },
  { label: 'Krishikatha Advisories', value: '97,90,553', note: 'Mobile farmer advisories delivered', url: `${OFFICIAL_BASE}/documents/krishikatha_update.pdf` },
  { label: 'Lighthouse WUAs', value: '53', note: 'Model community institutions', url: `${OFFICIAL_BASE}/documents/Lighthouse_WUA.pdf` },
];

const PROJECT_COMPONENTS = [
  {
    code: 'Component A',
    title: 'Strengthening Community-Based Institutions (WUAs)',
    desc: 'Organising and empowering Water User Associations to operate and maintain minor irrigation schemes sustainably and inclusively.',
    pdfUrl: `${OFFICIAL_BASE}/documents/Strengthening_Community_based_Institutions_WUAs.pdf`,
    internalHash: '#topic/wua-community-dev',
    internalLabel: 'Explore Local WUA Guides',
  },
  {
    code: 'Component B',
    title: 'Construction & Development of Minor Irrigation Schemes',
    desc: 'Developing check dams, water detention structures, tubewells, dugwells, solar schemes, and river lift irrigation systems.',
    pdfUrl: `${OFFICIAL_BASE}/documents/Irrigation_system_Development.pdf`,
    internalHash: '#topic/project-scheme-info',
    internalLabel: 'View Scheme Resources',
  },
  {
    code: 'Component C1',
    title: 'Agriculture Support Services',
    desc: 'Promoting water-budgeted crop planning, mobile agricultural advisories (Krishikatha), farm mechanisation, and modern cultivation practices.',
    pdfUrl: `${OFFICIAL_BASE}/documents/Agriculture_Support_services.pdf`,
    internalHash: '#topic/agriculture-horticulture',
    internalLabel: 'Open Agriculture Library',
  },
  {
    code: 'Component C2',
    title: 'Horticulture Support Services',
    desc: 'Supporting mixed fruit orchards, intercropping, protected cultivation, organic inputs, and productive use of private wasteland through WUAs.',
    pdfUrl: `${OFFICIAL_BASE}/documents/hss.pdf`,
    internalHash: '#topic/agriculture-horticulture',
    internalLabel: 'Open Horticulture Guides',
  },
  {
    code: 'Component C3',
    title: 'Fisheries Support Services',
    desc: 'Demonstrating locally adapted fish culture models, fingerling rearing, and community pond management as a resilient rural enterprise.',
    pdfUrl: `${OFFICIAL_BASE}/documents/Fishery_Support_services.pdf`,
    internalHash: '#topic/fisheries-pond-mgmt',
    internalLabel: 'Open Fisheries Guides',
  },
  {
    code: 'Component D',
    title: 'Project Documentation & Management (GIS & Phase II)',
    desc: 'Using in-house GIS planning, quality assurance, and World Bank-aligned implementation frameworks across project districts.',
    pdfUrl: `${OFFICIAL_BASE}/documents/GIS.pdf`,
    internalHash: '#topic/institutional-development',
    internalLabel: 'Institutional Resources',
  },
];

const OFFICIAL_REPORTS = [
  {
    category: 'Phase II Core Planning',
    title: 'Project Implementation Plan (PIP) – WBADMIP Phase II (June 2024)',
    url: `${OFFICIAL_BASE}/documents/phaseII/PIP_June_2024.pdf`,
    note: 'Official Phase II implementation framework (Dec 2023 – June 2029).',
  },
  {
    category: 'Phase II Core Planning',
    title: 'PIP Attachments & Annexures – WBADMIP Phase II (June 2024)',
    url: `${OFFICIAL_BASE}/documents/phaseII/PIP_atch_June_2024.pdf`,
    note: 'Technical attachments supplementing the Phase II Project Implementation Plan.',
  },
  {
    category: 'Safeguards & Governance',
    title: 'Stakeholder Engagement Plan (SEP)',
    url: `${OFFICIAL_BASE}/documents/phaseII/SEP.pdf`,
    note: 'Participatory stakeholder engagement procedures for Phase II implementation.',
  },
  {
    category: 'Safeguards & Governance',
    title: 'Environmental and Social Commitment Plan (ESCP)',
    url: `${OFFICIAL_BASE}/documents/phaseII/ESCP.pdf`,
    note: 'Time-bound environmental and social commitments agreed for Phase II.',
  },
  {
    category: 'Safeguards & Governance',
    title: 'Environment & Social Management Framework (Vol. I & II)',
    url: `${OFFICIAL_BASE}/documents/phaseII/ESMF_Vol-I.pdf`,
    secondaryUrl: `${OFFICIAL_BASE}/documents/phaseII/ESMF_Vol-II.pdf`,
    note: 'Complete framework (Vol. I) and annexures (Vol. II) for safeguard compliance.',
  },
  {
    category: 'Safeguards & Governance',
    title: 'Labour Management Procedures (LMP)',
    url: `${OFFICIAL_BASE}/documents/phaseII/LMP.pdf`,
    note: 'Working conditions and labour compliance standards across project works.',
  },
  {
    category: 'Impact Studies & Case Reports',
    title: 'IWMI Study on Community-Managed Minor Irrigation',
    url: `${OFFICIAL_BASE}/documents/IWMI_Case_Study.pdf`,
    note: 'Independent evaluation by International Water Management Institute (IWMI).',
  },
  {
    category: 'Impact Studies & Case Reports',
    title: 'Field Case Studies Compiled by the Project Team',
    url: `${OFFICIAL_BASE}/documents/Case_studies_by_team.pdf`,
    note: 'Verified field experiences across minor irrigation schemes and WUA enterprises.',
  },
  {
    category: 'Special Initiatives',
    title: 'Solar Schemes Monthly Progress & Krishikatha Brochure',
    url: `${OFFICIAL_BASE}/documents/monthly_prog/solar_may_26.pdf`,
    secondaryUrl: `${OFFICIAL_BASE}/documents/Krishikatha_Brochure_2022.pdf`,
    note: 'Clean-energy solar irrigation expansion in remote clusters and mobile advisory overview.',
  },
];

const VISUAL_MAPS_AND_CHARTS = [
  {
    group: 'Project Overview',
    title: 'WBADMIP Integrated Project Components',
    caption: 'Official diagram illustrating how minor irrigation, institutional building, agriculture, horticulture, and fisheries fit together.',
    imgUrl: `${OFFICIAL_BASE}/images/Components.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Spatial Maps',
    title: 'Project Area Coverage Map across West Bengal',
    caption: 'District and block distribution covered under WBADMIP implementation.',
    imgUrl: `${OFFICIAL_BASE}/images/maps/Project_Area_Coverage.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Spatial Maps',
    title: 'Minor Irrigation Scheme Types Distribution Map',
    caption: 'Geographic spread of shallow tubewells, river lifts, check dams, water detention structures, and dugwells.',
    imgUrl: `${OFFICIAL_BASE}/images/maps/SchemeType.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Spatial Maps',
    title: 'Physical Progress Map',
    caption: 'Spatial summary of completed and active minor irrigation assets.',
    imgUrl: `${OFFICIAL_BASE}/images/maps/PhysicalProgress.png`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Spatial Maps',
    title: 'Critical Groundwater Blocks in WBADMIP Coverage',
    caption: 'Critical blocks targeted for sustainable water conservation and regulated pumping.',
    imgUrl: `${OFFICIAL_BASE}/images/maps/critical_blocks_WBADMIP.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Progress Charts',
    title: 'Minor Irrigation Schemes Progress Chart',
    caption: 'Official scheme progress chart published on the WBADMIP portal.',
    imgUrl: `${OFFICIAL_BASE}/images/graph/schemes_graph_may_26.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Progress Charts',
    title: 'Water User Association (WUA) Formation & Progress Chart',
    caption: 'Growth of community-led WUAs across participating blocks and districts.',
    imgUrl: `${OFFICIAL_BASE}/images/graph/WUA_graph_may_26.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Progress Charts',
    title: 'Irrigation Potential (IP) & Beneficiaries Progress Chart',
    caption: 'Official beneficiary reach and irrigation potential trend chart.',
    imgUrl: `${OFFICIAL_BASE}/images/graph/IP_Beneficiaries_graph_may_26.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
  {
    group: 'Progress Charts',
    title: 'Component-Wise Expenditure Overview',
    caption: 'Summary chart of component-wise expenditure across project activities.',
    imgUrl: `${OFFICIAL_BASE}/images/Expenditure_Component_wise.jpg`,
    sourcePage: `${OFFICIAL_BASE}/`,
  },
];

export function renderWbadmipOfficialView(containerEl, state, actions) {
  containerEl.innerHTML = `
    <article class="ms-article wbo-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-wbo-nav="dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <span>WBADMIP Official Reference</span>
        </nav>
        <div class="ms-meta-text">Source: wbadmip.wb.gov.in &bull; WRI&amp;DD, Government of West Bengal</div>
      </div>

      <!-- 1. Hero & Introduction -->
      <section class="ms-hero" id="wbo-overview">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:1.25rem; flex-wrap:wrap;">
          <div style="flex:1 1 560px;">
            <div class="ms-hero__badges">
              <span class="badge badge--topic">Official Portal Integration</span>
              <span class="badge badge--confirmed">Verified Public Sources</span>
              <span class="badge badge--ftype">WRI&amp;DD &bull; World Bank Assisted</span>
            </div>
            <h1 class="ms-hero__title">WBADMIP – West Bengal Accelerated Development of Minor Irrigation Project</h1>
            <p class="ms-hero__subtitle">
              Integrated Minor Irrigation, Community-Led Water User Associations (WUAs), Agriculture, Horticulture &amp; Fisheries Development in West Bengal
            </p>
          </div>
          <div style="background:#FFFFFF; border:1px solid var(--border-subtle); border-radius:14px; padding:0.75rem 1rem; display:flex; flex-direction:column; align-items:center; gap:0.4rem;">
            <img src="${assetUrl('/assets/brand/wbadmip-logo.png')}" alt="WBADMIP Official Project Logo" style="height:64px; width:auto; object-fit:contain;">
            <a href="https://wbadmip.wb.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">
              Visit Official Website &#8599;
            </a>
          </div>
        </div>
      </section>

      <!-- Source Attribution & Safe Integration Note -->
      <div class="notice-banner notice-banner--info" style="margin-top:1rem;" role="note">
        <div class="notice-banner__content">
          <div>
            <strong>Source Attribution &amp; Safe Linking:</strong> Information, statistics, maps, charts, and PDF publications curated below originate directly from the official WBADMIP portal (<a href="https://wbadmip.wb.gov.in/" target="_blank" rel="noopener noreferrer">wbadmip.wb.gov.in</a>), Water Resources Investigation &amp; Development Department (WRI&amp;DD), Government of West Bengal. Because the official portal sets <code>X-Frame-Options: DENY</code>, direct interactive framing is blocked by source security policy; accordingly, this page displays verified direct chart images lazily and links safely to the original official PDFs without mirroring duplicate content.
          </div>
        </div>
      </div>

      <!-- 2. Project Purpose & Key Figures -->
      <section class="ms-section" id="wbo-metrics">
        <div class="ms-section__head">
          <h2 class="ms-section__heading">1. Project Overview &amp; Verified Programme Indicators</h2>
          <p class="section-subtitle">Phase I (2012–2019, continued with State Funds 2020–2023) and Phase II (Dec 2023 – June 2029) with World Bank support.</p>
        </div>

        <div class="ms-grid-2" style="margin-bottom:1rem;">
          <div class="ms-subblock ms-accent-green">
            <h3 style="margin:0 0 0.4rem; color:var(--green-900);">Phase I &amp; State Continuation Summary</h3>
            <p style="margin:0 0 0.5rem;">
              Implemented by WRI&amp;DD across rainfed, single-cropped regions of West Bengal with World Bank assistance to increase agricultural production among small and marginal farmers, combining assured irrigation with community-managed Water User Associations, agriculture, horticulture, and fisheries under a single-window delivery approach.
            </p>
            <ul class="ms-bullet-list" style="margin:0;">
              <li><strong>Timeline:</strong> Jan 2012 – Dec 2019 (Phase I) &amp; Jan 2020 – Dec 2023 (State Fund)</li>
              <li><strong>Coverage (Phase I):</strong> 22 Districts &bull; 226 Blocks &bull; 2,348 Villages</li>
              <li><strong>Project Cost:</strong> US\$ 205 million (World Bank US\$ 155M, State Share US\$ 50M)</li>
            </ul>
          </div>

          <div class="ms-subblock ms-accent-blue">
            <h3 style="margin:0 0 0.4rem; color:var(--green-900);">WBADMIP Phase II Expansion (2023–2029)</h3>
            <p style="margin:0 0 0.5rem;">
              Designed to augment water availability and strengthen Water User Associations (WUAs) for improved irrigated agriculture, climate resilience, cropping intensity, and inclusive rural livelihoods across West Bengal.
            </p>
            <ul class="ms-bullet-list" style="margin:0;">
              <li><strong>Timeline:</strong> Dec 2023 – June 2029 (Phase II)</li>
              <li><strong>Coverage (Phase II):</strong> 22 Districts &bull; 234 Blocks &bull; 2,522 Villages</li>
              <li><strong>Project Cost:</strong> US\$ 211 million (World Bank US\$ 148M, State Share US\$ 63M)</li>
            </ul>
          </div>
        </div>

        <div class="stats-grid">
          ${OVERVIEW_METRICS.map(
            (m) => `
            <div class="stat-card">
              <div class="stat-card__value">${escapeHtml(m.value)}</div>
              <div class="stat-card__label">${escapeHtml(m.label)}</div>
              <div class="section-subtitle" style="margin-top:0.25rem; font-size:0.78rem;">${escapeHtml(m.note)}</div>
              <a href="${escapeHtml(m.url)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm" style="margin-top:0.45rem;">
                Official Report &#8599;
              </a>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 3. Six Core Project Components -->
      <section class="ms-section" id="wbo-components">
        <div class="ms-section__head">
          <h2 class="ms-section__heading">2. Core Project Components &amp; Portal Knowledge Links</h2>
          <p class="section-subtitle">Official component notes linked directly to wbadmip.wb.gov.in PDFs alongside existing curated guides in our portal.</p>
        </div>

        <div class="ms-grid-2">
          ${PROJECT_COMPONENTS.map(
            (c) => `
            <article class="ms-subblock">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; margin-bottom:0.35rem;">
                <span class="badge badge--topic">${escapeHtml(c.code)}</span>
              </div>
              <h3 style="margin:0 0 0.4rem; color:var(--green-900); font-size:1.03rem;">${escapeHtml(c.title)}</h3>
              <p style="margin:0 0 0.75rem; color:var(--ink-secondary);">${escapeHtml(c.desc)}</p>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <a href="${escapeHtml(c.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
                  Official Note (PDF) &#8599;
                </a>
                <a href="${escapeHtml(c.internalHash)}" class="btn btn--secondary btn--sm">
                  ${escapeHtml(c.internalLabel)}
                </a>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 4. Official Maps, Progress Charts & Infographics (Lazy External Embeds with Fallbacks) -->
      <section class="ms-section" id="wbo-charts">
        <div class="ms-section__head" style="display:flex; align-items:flex-end; justify-content:space-between; gap:1rem; flex-wrap:wrap;">
          <div>
            <h2 class="ms-section__heading">3. Official Maps, Component Diagrams &amp; Progress Charts</h2>
            <p class="section-subtitle">
              Displayed via lazy-loaded external image references from <code>wbadmip.wb.gov.in</code> (not duplicated into local storage). Click any chart to inspect full size.
            </p>
          </div>
          <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
            <button type="button" class="btn btn--primary btn--sm" data-wbo-filter="all">All Visuals (${VISUAL_MAPS_AND_CHARTS.length})</button>
            <button type="button" class="btn btn--secondary btn--sm" data-wbo-filter="Spatial Maps">Spatial Maps</button>
            <button type="button" class="btn btn--secondary btn--sm" data-wbo-filter="Progress Charts">Progress Charts</button>
          </div>
        </div>

        <div class="ms-grid-2" id="wbo-charts-grid">
          ${VISUAL_MAPS_AND_CHARTS.map(
            (v, idx) => `
            <figure class="ms-visual-card" data-wbo-group="${escapeHtml(v.group)}" style="margin:0;">
              <div class="ms-visual-card__header">
                <div>
                  <span class="badge badge--topic" style="margin-bottom:0.25rem;">${escapeHtml(v.group)}</span>
                  <h3 class="ms-visual-card__title">${escapeHtml(v.title)}</h3>
                </div>
                <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                  <button type="button" class="btn btn--secondary btn--sm" data-wbo-zoom-idx="${idx}">View Full Size</button>
                  <a href="${escapeHtml(v.imgUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">Original &#8599;</a>
                </div>
              </div>
              <div class="ms-visual-card__media" style="background:#FFFFFF; min-height:210px; display:flex; align-items:center; justify-content:center;">
                <img
                  src="${escapeHtml(v.imgUrl)}"
                  alt="${escapeHtml(v.title)}"
                  loading="lazy"
                  decoding="async"
                  data-wbo-external-img
                  data-wbo-fallback-url="${escapeHtml(v.imgUrl)}"
                  style="max-height:360px; width:100%; object-fit:contain;"
                >
              </div>
              <figcaption style="padding:0.75rem 1rem; font-size:0.88rem; color:var(--ink-secondary); border-top:1px solid var(--border-subtle);">
                ${escapeHtml(v.caption)}
              </figcaption>
            </figure>
          `
          ).join('')}
        </div>
      </section>

      <!-- 5. Official Reports, Phase II Frameworks & Case Studies -->
      <section class="ms-section" id="wbo-reports">
        <div class="ms-section__head">
          <h2 class="ms-section__heading">4. Official Reports, Phase II Safeguards &amp; Publications</h2>
          <p class="section-subtitle">Direct links to authoritative PDF publications hosted on the official WBADMIP portal.</p>
        </div>

        <div class="ms-grid-2">
          ${OFFICIAL_REPORTS.map(
            (r) => `
            <article class="ms-subblock">
              <span class="badge badge--ftype" style="margin-bottom:0.35rem;">${escapeHtml(r.category)}</span>
              <h3 style="margin:0 0 0.35rem; font-size:1rem; color:var(--green-900);">${escapeHtml(r.title)}</h3>
              <p style="margin:0 0 0.7rem; color:var(--ink-secondary);">${escapeHtml(r.note)}</p>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">
                  Open Original PDF &#8599;
                </a>
                ${
                  r.secondaryUrl
                    ? `<a href="${escapeHtml(r.secondaryUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Companion PDF &#8599;</a>`
                    : ''
                }
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 6. Integrated Multimedia & Related Portal Channels -->
      <section class="ms-section" id="wbo-multimedia">
        <div class="ms-section__head">
          <h2 class="ms-section__heading">5. Related Media &amp; Portal Collections (Already Integrated)</h2>
          <p class="section-subtitle">Explore field photographs, official project videos, and community updates already integrated inside this portal without duplication.</p>
        </div>

        <div class="ms-grid-3">
          <div class="ms-subblock ms-accent-green">
            <h3 style="margin:0 0 0.35rem; color:var(--green-900);">Official WBADMIP Photo Gallery</h3>
            <p style="margin:0 0 0.75rem; color:var(--ink-secondary);">Browse verified project photographs imported from wbadmip.wb.gov.in/gallery in natural resolution.</p>
            <button type="button" class="btn btn--primary btn--sm" data-wbo-action="gallery">Open Photo Gallery</button>
          </div>
          <div class="ms-subblock ms-accent-blue">
            <h3 style="margin:0 0 0.35rem; color:var(--green-900);">ADMI Project YouTube Videos</h3>
            <p style="margin:0 0 0.75rem; color:var(--ink-secondary);">Watch the 20 verified ADMI Project / WBADMIP training and farmer success videos inline within the portal.</p>
            <button type="button" class="btn btn--primary btn--sm" data-wbo-action="youtube">Open Video Library</button>
          </div>
          <div class="ms-subblock">
            <h3 style="margin:0 0 0.35rem; color:var(--green-900);">Recognitions &amp; Official Portal</h3>
            <p style="margin:0 0 0.75rem; color:var(--ink-secondary);">Winner of National Water Award 2019 (3rd Best Prize – Best WUAs) and GIS Impact Assessment initiatives.</p>
            <a href="https://wbadmip.wb.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
              Open wbadmip.wb.gov.in &#8599;
            </a>
          </div>
        </div>
      </section>
    </article>
  `;

  // Graceful fallback if external official website image is unreachable or offline
  containerEl.querySelectorAll('[data-wbo-external-img]').forEach((img) => {
    img.addEventListener('error', () => {
      const wrap = img.parentElement;
      const extUrl = img.getAttribute('data-wbo-fallback-url') || OFFICIAL_BASE;
      img.style.display = 'none';
      if (wrap && !wrap.querySelector('.wbo-img-fallback')) {
        const fb = document.createElement('div');
        fb.className = 'wbo-img-fallback';
        fb.style.cssText = 'padding:1.25rem; text-align:center; color:var(--ink-secondary); font-size:0.88rem;';
        fb.innerHTML = `
          <p style="margin:0 0 0.5rem;">External image preview is currently unavailable from the official server.</p>
          <a href="${escapeHtml(extUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Open Official Image &#8599;</a>
        `;
        wrap.appendChild(fb);
      }
    });
  });

  // Chart category filter buttons
  const filterBtns = containerEl.querySelectorAll('[data-wbo-filter]');
  const chartCards = containerEl.querySelectorAll('#wbo-charts-grid > figure');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetGroup = btn.getAttribute('data-wbo-filter');
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('btn--primary', active);
        b.classList.toggle('btn--secondary', !active);
      });
      chartCards.forEach((card) => {
        card.style.display = targetGroup === 'all' || card.getAttribute('data-wbo-group') === targetGroup ? '' : 'none';
      });
    });
  });

  // In-portal lightbox zoom for verified official maps/charts
  containerEl.querySelectorAll('[data-wbo-zoom-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-wbo-zoom-idx'), 10) || 0;
      const items = VISUAL_MAPS_AND_CHARTS.map((v) => ({
        src: v.imgUrl,
        title: v.title,
        caption: v.caption,
      }));
      openImageLightbox({ images: items, initialIndex: idx });
    });
  });

  containerEl.querySelectorAll('[data-wbo-nav="dashboard"]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToDashboard();
    });
  });

  containerEl.querySelector('[data-wbo-action="gallery"]')?.addEventListener('click', () => {
    actions.navigateToGallery();
  });

  containerEl.querySelector('[data-wbo-action="youtube"]')?.addEventListener('click', () => {
    actions.navigateToMediaGallery();
  });
}
