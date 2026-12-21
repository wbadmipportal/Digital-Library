/**
 * Adarshi Project – Integrated Agriculture & Fisheries Development (DPMU Jalpaiguri)
 * -----------------------------------------------------------------------------------
 * Grounded directly in the two-page Bengali IEC brochure "IEC Meterials on ASS.pdf"
 * (DPMU, Jalpaiguri, West Bengal — WBADMIP / ADMI Project; portal record wbadmip-doc-010).
 *
 * Linked to BOTH Agriculture & Horticulture (Primary Category) and Fisheries & Pond
 * Management (Secondary Category) without duplicating categories or inventing district-wide
 * statistics, budgets, dates, or yields.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const AGRI_MACHINERY = [
  {
    name: 'Power Tiller',
    role: 'Prepares soil efficiently across small and medium plots, reducing turnaround time between seasonal crops.',
  },
  {
    name: 'Zero-Tillage Machine',
    role: 'Enables direct sowing with minimal soil disturbance, helping conserve residual soil moisture and timely planting (such as wheat after paddy).',
  },
  {
    name: 'Seed Drill',
    role: 'Places seeds in uniform rows and depths to support even germination and more systematic crop management.',
  },
  {
    name: 'Cono Weeder',
    role: 'Assists in mechanical inter-row weeding and soil aeration, easing manual weeding effort especially in line-sown paddy.',
  },
  {
    name: 'Sprayer',
    role: 'Allows timely, controlled crop-protection or foliar applications when guided by appropriate technical advice.',
  },
];

const FISHERIES_COMPONENTS = [
  {
    num: '1',
    title: 'Pond Selection through WUAs',
    desc: 'Water User Associations participate in identifying and selecting suitable community or farmer ponds (the original IEC brochure mentions 26 selected ponds in Jalpaiguri district under WUA facilitation — attributed strictly to that source rather than claimed as a current count).',
  },
  {
    num: '2',
    title: 'Fishing Equipment Support',
    desc: 'Provision of drag/fishing nets and fish-holding containers (machh rakhar hari) helps WUA fishery groups manage sampling, stock transfer, and timely harvesting without relying solely on costly hired gear.',
  },
  {
    num: '3',
    title: 'Pond Excavation and Renovation',
    desc: 'Where existing water bodies have silted up or suitable ponds are unavailable, the project provides scope for pond excavation or renovation so water depth and bund stability support fish culture.',
  },
  {
    num: '4',
    title: 'Fish Marketing Support (Cold Boxes)',
    desc: 'Supplying bicycles fitted with insulated cold boxes helps cycle-based fish vendors preserve freshness during local transport and reach nearby markets for fairer selling prices.',
  },
  {
    num: '5',
    title: 'Fish Species Mentioned in the Source',
    desc: 'The IEC leaflet lists six cultivable species: Catla, Rohu, Mrigal, Silver Carp, Grass Carp, and American Rohu. Actual stocking combinations depend on local pond depth, water quality, feed availability, and qualified fisheries guidance.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '1',
    title: 'Minor Irrigation Support',
    desc: 'Irrigation schemes improve seasonal water availability and reliability for rural farming clusters.',
  },
  {
    step: '2',
    title: 'WUA Participation',
    desc: 'Farmers organise into Water User Associations to coordinate water distribution and shared project assets.',
  },
  {
    step: '3',
    title: 'Agricultural & Fisheries Support',
    desc: 'Integrated support spans improved crop/vegetable cultivation alongside WUA-managed pond fisheries.',
  },
  {
    step: '4',
    title: 'Training & Equipment',
    desc: 'Farm machinery, fishing gear, cold boxes, Farmer Field Schools, and demonstrations build local capability.',
  },
  {
    step: '5',
    title: 'Improved Livelihood Opportunities',
    desc: 'Stronger cultivation practices and pond-based activities broaden household livelihood options.',
  },
];

const IMPORTANCE_POINTS = [
  { num: '1', title: 'Better Use of Irrigation Infrastructure', desc: 'Pairs reliable irrigation access with crop planning and water-efficient cultivation so water assets deliver broader community value.' },
  { num: '2', title: 'Improved Agricultural Practices', desc: 'Encourages scientific cultivation across cereals, pulses, and high-demand vegetables rather than relying only on unimproved routines.' },
  { num: '3', title: 'Access to Suitable Farm Machinery', desc: 'Shared WUA machinery helps smallholders complete land preparation, sowing, and weeding on time with lower physical drudgery.' },
  { num: '4', title: 'Farmer Knowledge & Capacity Building', desc: 'Field schools, farmer days, exposure visits, and demonstrations translate technical guidance into practical field confidence.' },
  { num: '5', title: 'Diversification Through Fisheries', desc: 'Utilising suitable local ponds spreads rural livelihood activity beyond field crops alone.' },
  { num: '6', title: 'Improved Fish Handling & Market Access', desc: 'Insulated cold boxes mounted on bicycles help preserve fish quality and reduce distress sales at farm gates.' },
  { num: '7', title: 'Community Participation Through WUAs', desc: 'Collective governance strengthens transparent allocation of machinery, ponds, and training opportunities.' },
  { num: '8', title: 'Additional Household Livelihood Options', desc: 'Linking irrigation, crops, vermicomposting, and fisheries creates complementary seasonal income pathways.' },
];

const EXPECTED_OUTCOMES = [
  'Improved access to shared agricultural machinery through Water User Associations',
  'Greater farmer awareness of improved crop and vegetable cultivation methods',
  'Stronger farmer capability built through field schools, exposure visits, and demonstrations',
  'Expanded opportunities for community-linked pond fish cultivation',
  'Improved post-harvest fish handling and local marketing support via cold-box cycles',
  'Stronger participation and coordination role for Water User Associations',
  'More diversified rural livelihood opportunities alongside minor irrigation schemes',
];

const WUA_ROLES = [
  {
    title: 'Pond Selection & Local Identification',
    desc: 'WUAs help identify suitable village or command-area ponds and coordinate participating fishery groups transparently.',
  },
  {
    title: 'Coordinating Project-Supported Facilities',
    desc: 'WUAs serve as the community point for managing nets, holding containers, demonstration boards, and shared facilities.',
  },
  {
    title: 'Shared Access to Agricultural Machinery',
    desc: 'Developed WUAs receive and manage power tillers, zero-tillage machines, seed drills, cono weeders, and sprayers for member farmers.',
  },
  {
    title: 'Community Engagement & Training Mobilisation',
    desc: 'Associations mobilise farmers for Agricultural Field Schools, Farmer Days, exposure visits, and demonstration plots.',
  },
  {
    title: 'Sustaining Maintenance & Shared Stewardship',
    desc: 'Active community participation helps keep machinery serviced, ponds maintained, and project-supported resources usable over time.',
  },
];

function openAssLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="ass-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#ass-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderAdarshiAssArticleView(containerEl, state, actions) {
  const docs = state.documents || [];
  const assDoc = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-010');
  const findByLegacy = (lid) => docs.find((d) => (d.legacyId || d.legacy_id) === lid);

  const pdfRecord = {
    id: assDoc?.id || 'adarshi-ass-iec-2p',
    title: 'IEC Materials on Agriculture & Fisheries Support Services – Adarshi Project (DPMU Jalpaiguri)',
    fileType: 'PDF',
    fileName: 'IEC Meterials on ASS.pdf',
    pageCount: 2,
    contentUrl: assetUrl('/assets/adarshi-ass/IEC Meterials on ASS.pdf'),
    downloadUrl: assetUrl('/assets/adarshi-ass/IEC Meterials on ASS.pdf'),
    allowDownload: true,
  };

  const agriLinks = [
    { type: 'guide', label: 'Knowledge Guide', title: 'Benefits of Vermicompost', route: 'vermicompost' },
    { type: 'guide', label: 'Knowledge Guide', title: 'Nursery Seedling Production Method', route: 'nursery-seedling' },
    { doc: findByLegacy('wbadmip-doc-009'), fallbackTitle: 'Vermicompost Preparation & Bed Precautions Guide (Jalpaiguri)' },
    { doc: findByLegacy('wbadmip-doc-010'), fallbackTitle: 'Agriculture & Fisheries Support Services under ADMI (Jalpaiguri)' },
  ];

  const fishLinks = [
    { type: 'guide', label: 'Knowledge Guide', title: 'Fish Pond Water Quality Management', route: 'pond-water-quality' },
    { doc: findByLegacy('wbadmip-doc-008'), fallbackTitle: 'Pangas Monoculture & Pond Fisheries Guide (Jalpaiguri)' },
    { doc: findByLegacy('wbadmip-doc-011'), fallbackTitle: 'Homemade Fish Feed Preparation Training (Paschim Medinipur)' },
    { doc: findByLegacy('wbadmip-doc-012'), fallbackTitle: 'Organic Bio-Juice & Pond Health Notes (Paschim Medinipur)' },
    { doc: findByLegacy('wbadmip-doc-013'), fallbackTitle: 'Giant Freshwater Prawn Cultivation (Galda Chingri)' },
  ];

  containerEl.innerHTML = `
    <article class="ms-article ass-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-ass-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-ass-cat="agriculture-horticulture">Agriculture &amp; Horticulture</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-ass-cat="fisheries-pond-mgmt">Fisheries &amp; Pond Management</a>
          <span aria-hidden="true">/</span>
          <span>Adarshi Project: Agriculture &amp; Fisheries</span>
        </nav>
        <div class="ms-meta-text">DPMU &ndash; Jalpaiguri, West Bengal &bull; 2-Page IEC Material</div>
      </div>

      <!-- Hero Title Block -->
      <header class="ms-hero ass-hero">
        <div class="ms-hero__badges">
          <a href="#library" class="badge badge--topic" data-ass-cat="agriculture-horticulture" style="text-decoration:none;">Primary Category: Agriculture &amp; Horticulture</a>
          <a href="#library" class="badge badge--topic" data-ass-cat="fisheries-pond-mgmt" style="text-decoration:none;background:#E6F2F8;color:#173F68;border-color:#BBD6E8;">Secondary Category: Fisheries &amp; Pond Management</a>
          <span class="badge badge--ftype">Content Type: IEC Material / Project Activity Overview</span>
          <span class="badge badge--lang">Location: DPMU &ndash; Jalpaiguri, West Bengal</span>
        </div>
        <h1 class="ms-hero__title">Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries Development</h1>
        <p class="ms-hero__subtitle ass-hero__subtitle">Improving Agricultural Practices, Fisheries and Rural Livelihoods through Community Participation</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Adarshi / ADMI Project</span>
          <span class="tag-chip">DPMU Jalpaiguri</span>
          <span class="tag-chip">Integrated Agriculture Development</span>
          <span class="tag-chip">Community-Based Fisheries</span>
          <span class="tag-chip">Farm Mechanisation</span>
          <span class="tag-chip">Farmer Field Schools</span>
          <span class="tag-chip">Water User Associations (WUAs)</span>
        </div>
      </header>

      <!-- Attribution & Scope Notice -->
      <section class="ms-section" id="ass-attribution">
        <div class="notice-banner notice-banner--info" role="note" aria-label="Project location and source attribution">
          <div class="notice-banner__content">
            <div>
              <strong>Project Location &amp; Source Attribution:</strong> Adarshi &ndash; Accelerated Development of Minor Irrigation Projects (<code>IEC Meterials on ASS.pdf</code>), issued by <strong>DPMU &ndash; Jalpaiguri, West Bengal</strong>. Related Activity: Integrated Agriculture Development and Community-Based Fisheries Development through Water User Associations (WUAs). This resource reflects the Jalpaiguri IEC material and does not claim identical implementation across all districts or invent unverified dates, budgets, beneficiary totals, or yields.
            </div>
          </div>
        </div>
      </section>

      <!-- 1. Visual Guide (Generated High-Res Infographic near top) -->
      <section class="ms-section" id="ass-visual-guide">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">1. Integrated Visual Overview</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Adarshi Project &ndash; Integrated Agriculture &amp; Fisheries Development</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">Connected Agriculture &amp; Community-Based Fisheries Support under Adarshi (DPMU Jalpaiguri)</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-ass-zoom="${assetUrl('/assets/adarshi-ass/adarshi-ass-infographic.jpg')}"
              data-ass-zoom-title="Adarshi Project – Integrated Agriculture & Fisheries Development"
              data-ass-zoom-cap="Visual overview of Integrated Agriculture Development (crops, machinery through WUAs, Farmer Field Schools, demonstrations) and Community-Based Fisheries Development (WUA pond selection, nets, pond excavation/renovation, cold-box cycles, and six carp species) at DPMU Jalpaiguri."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/adarshi-ass/adarshi-ass-infographic.jpg')}"
              alt="Infographic explaining Adarshi Project Integrated Agriculture Development and Community-Based Fisheries Development at DPMU Jalpaiguri"
              class="ms-clickable-img"
              data-ass-zoom="${assetUrl('/assets/adarshi-ass/adarshi-ass-infographic.jpg')}"
              data-ass-zoom-title="Adarshi Project – Integrated Agriculture & Fisheries Development"
              data-ass-zoom-cap="Visual overview of Integrated Agriculture Development (crops, machinery through WUAs, Farmer Field Schools, demonstrations) and Community-Based Fisheries Development (WUA pond selection, nets, pond excavation/renovation, cold-box cycles, and six carp species) at DPMU Jalpaiguri."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            <strong>Visual Guide:</strong> Summarises the two connected field components from the Jalpaiguri IEC brochure—<strong>Integrated Agriculture Development</strong> (left) and <strong>Community-Based Fisheries Development</strong> (right)—together with the WUA implementation flow below.
          </figcaption>
        </figure>
      </section>

      <!-- 2. Original IEC Material (2-Page Bengali PDF preserved intact) -->
      <section class="ms-section" id="ass-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Primary Bengali Source Brochure (2 Pages Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original IEC Material</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">IEC Meterials on ASS.pdf (2 Pages &bull; Bengali Original &amp; Photographs)</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Page 1 covers Integrated Agriculture Support; Page 2 covers Community-Based Fisheries under DPMU Jalpaiguri.</p>
            </div>
            <a href="${assetUrl('/assets/adarshi-ass/IEC Meterials on ASS.pdf')}" download="IEC Meterials on ASS.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="ass-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading 2-page Original Bengali IEC Material&hellip;</p>
            </div>
          </div>
        </div>

        <details class="dst-chapter-item" style="margin-top:0.85rem;">
          <summary class="dst-chapter-item__summary">
            <span class="dst-chapter-item__badge">Source Text</span>
            <span class="dst-chapter-item__title">Verified Bengali Transcription &amp; English Translation (Pages 1&ndash;2)</span>
            <span class="dst-chapter-item__meta">From Portal Record wbadmip-doc-010</span>
          </summary>
          <div class="dst-chapter-item__body">
            <div class="wt-future-grid">
              <div class="ms-subblock">
                <h4>Original Bengali Summary (বাংলা পাঠ)</h4>
                <p class="bn-text" style="margin-bottom:0.45rem;"><strong>পৃষ্ঠা ১ — আদমি প্রকল্পের অবিচ্ছেদ্য অঙ্গ হচ্ছে কৃষিকাজ:</strong> উন্নত পদ্ধতিতে ধান, গম, ভুট্টা, মুসুর এবং বাঁধাকপি, ফুলকপি, বেগুন, লঙ্কা, ক্যাপসিকাম চাষ; উন্নত জল ব্যবহারকারী সমিতিদের পাওয়ার টিলার, জিরোটিলেজ মেশিন, সিডড্রিল, কোনোউইডার ও স্প্রেয়ার প্রদান; কৃষক প্রশিক্ষণ, কৃষিখামার পাঠশালা, কৃষি খামার দিবস, প্রশিক্ষণমূলক ভ্রমণ, কৃষি ও কেঁচো সারের প্রদর্শনী ক্ষেত্র।</p>
                <p class="bn-text" style="margin-bottom:0;"><strong>পৃষ্ঠা ২ — আদমি প্রকল্পের অধীনে মাছ চাষ:</strong> ডি.পি.এম.ইউ., জলপাইগুড়ির ব্যবস্থাপনায় বিশ্বব্যাঙ্কের সহায়তায় জল ব্যবহারকারী সমিতির (WUA) মাধ্যমে পুকুর নির্বাচন করে ২৬টি পুকুরে মাছ চাষ; টানা জাল ও মাছ রাখার হাড়ি প্রদান, নতুন পুকুর খনন/সংস্কার, শীতল বাক্স সহ সাইকেল প্রদান; চাষকৃত প্রজাতি: কাতলা, রুই, মৃগেল, সিলভার কার্প, গ্রাসকার্প, আমেরিকান রুই।</p>
              </div>
              <div class="ms-subblock">
                <h4>English Reference Summary</h4>
                <p style="margin-bottom:0.45rem;"><strong>Page 1 &ndash; Agriculture Component:</strong> Scientific cultivation of paddy, wheat, maize, lentil, and vegetables; farm machinery supplied to developed WUAs (power tiller, zero-tillage machine, seed drill, cono weeder, sprayer); capacity building via Farmer Field Schools, Field Days, exposure visits, and crop/vermicompost demonstration plots.</p>
                <p style="margin-bottom:0;"><strong>Page 2 &ndash; Fisheries Component:</strong> WUA-assisted pond selection across 26 ponds in Jalpaiguri district; drag nets and fish-holding equipment; pond excavation/renovation where needed; insulated cold boxes with bicycles for vendors; cultivation of Catla, Rohu, Mrigel, Silver Carp, Grass Carp, and American Rohu.</p>
              </div>
            </div>
          </div>
        </details>
      </section>

      <!-- 3. Detailed Educational Explanation -->
      <section class="ms-section" id="ass-explanation">
        <h2 class="ms-section__heading">3. Detailed Educational Explanation</h2>

        <div class="ms-toc-strip" aria-label="Jump to section">
          <a href="#ass-a" class="ms-toc-pill" data-ass-scroll="ass-a"><span>A</span><span>Adarshi Activity</span></a>
          <a href="#ass-b" class="ms-toc-pill" data-ass-scroll="ass-b"><span>B</span><span>Agriculture</span></a>
          <a href="#ass-c" class="ms-toc-pill" data-ass-scroll="ass-c"><span>C</span><span>Fisheries</span></a>
          <a href="#ass-d" class="ms-toc-pill" data-ass-scroll="ass-d"><span>D</span><span>How It Works</span></a>
          <a href="#ass-e" class="ms-toc-pill" data-ass-scroll="ass-e"><span>E</span><span>Why It Matters</span></a>
          <a href="#ass-f" class="ms-toc-pill" data-ass-scroll="ass-f"><span>F</span><span>Expected Outcomes</span></a>
          <a href="#ass-wua" class="ms-toc-pill" data-ass-scroll="ass-wua"><span>4</span><span>Role of WUAs</span></a>
        </div>

        <!-- A. Understanding the Adarshi Project Activity -->
        <div class="ms-activity-card smc-section-card" id="ass-a">
          <h3 class="smc-subheading">A. Understanding the Adarshi Project Activity</h3>
          <p>
            Minor irrigation schemes create reliable local water sources, yet irrigation infrastructure alone is not enough to improve rural livelihoods. Without improved crop planning, timely field operations, technical training, and opportunities to diversify beyond a single harvest, farmers cannot realise the full value of available water.
          </p>
          <p style="margin-bottom:0;">
            Under the <strong>Adarshi Project</strong> (Accelerated Development of Minor Irrigation Projects / ADMI), DPMU Jalpaiguri links minor irrigation infrastructure with two complementary support streams—<strong>Integrated Agriculture Development</strong> and <strong>Community-Based Fisheries Development</strong>. Local <strong>Water User Associations (WUAs)</strong> serve as the bridge connecting farming and fishing households with shared equipment, pond selection, demonstrations, and training programmes.
          </p>
        </div>

        <!-- B. Integrated Agriculture Development -->
        <div class="ms-activity-card smc-section-card ass-card--agri" id="ass-b">
          <h3 class="smc-subheading">B. Integrated Agriculture Development</h3>
          <p>
            Page 1 of the Jalpaiguri IEC material explains four connected pillars of agricultural support:
          </p>

          <div class="ms-activities-list" style="gap:0.75rem;margin-top:0.6rem;">
            <div class="ms-subblock ass-sub--green">
              <h4>1. Improved Agricultural Practices</h4>
              <p>
                Farmers receive guidance on improved, scientific cultivation of staple and high-value crops including <strong>rice, wheat, pulses</strong> (such as lentil), and seasonal <strong>vegetables</strong> such as <strong>cabbage, cauliflower, brinjal, pumpkin, and capsicum</strong> (alongside maize and chilli shown in the Bengali text). Adopting suitable crop varieties, spacing, and crop calendars helps farmers use available irrigation water more productively across seasons.
              </p>
            </div>

            <div class="ms-subblock ass-sub--green">
              <h4>2. Farm Machinery Support (Through WUAs)</h4>
              <p style="margin-bottom:0.5rem;">
                To help farmers prepare land, sow seeds, control weeds, and care for crops on time while reducing heavy manual labour, developed WUAs are supported with five key implements:
              </p>
              <div class="wt-future-grid">
                ${AGRI_MACHINERY.map(
                  (m) => `
                  <div class="ms-outcome-item" style="margin:0;">
                    <h4 style="margin-bottom:0.2rem;">${escapeHtml(m.name)}</h4>
                    <p style="margin:0;">${escapeHtml(m.role)}</p>
                  </div>
                `
                ).join('')}
              </div>
            </div>

            <div class="ms-subblock ass-sub--green">
              <h4>3. Farmer Training and Capacity Building</h4>
              <p>
                Equipment and inputs achieve lasting value only when farmers understand how and when to use them. The IEC brochure highlights four learning formats: structured <strong>farmer training programmes</strong>, hands-on <strong>Agricultural Field Schools (Krishi Khamar Pathshala)</strong>, <strong>Farmer Days (Krishi Khamar Dibas)</strong> for peer exchange, and guided <strong>exposure visits</strong> so farmers can learn directly from real field experiences.
              </p>
            </div>

            <div class="ms-subblock ass-sub--green">
              <h4>4. Demonstration Activities</h4>
              <p style="margin-bottom:0;">
                Visible <strong>crop demonstration plots</strong> and <strong>vermicompost demonstrations</strong> let neighbouring farmers inspect improved agronomic techniques and organic soil management in local soil and weather conditions before adopting them on their own holdings.
              </p>
            </div>
          </div>
        </div>

        <!-- C. Community-Based Fisheries Development -->
        <div class="ms-activity-card smc-section-card ass-card--fish" id="ass-c">
          <h3 class="smc-subheading">C. Community-Based Fisheries Development</h3>
          <p>
            Page 2 of the IEC brochure explains how Adarshi expands rural livelihood options through community-managed pond fish farming. The source brochure explicitly notes the selection of <strong>26 ponds in Jalpaiguri district</strong> through Water User Associations for fish cultivation <em>(this figure is cited directly from the original IEC brochure and is not presented as a current verified district inventory)</em>:
          </p>
          <div class="ms-activities-list" style="gap:0.75rem;margin-top:0.6rem;">
            ${FISHERIES_COMPONENTS.map(
              (fc) => `
              <div class="ms-subblock ass-sub--blue">
                <h4>${escapeHtml(fc.num)}. ${escapeHtml(fc.title)}</h4>
                <p style="margin:0;">${escapeHtml(fc.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- D. How the Activity Works -->
        <div class="ms-activity-card smc-section-card" id="ass-d">
          <h3 class="smc-subheading">D. How the Activity Works</h3>
          <p class="dst-chain-pill">
            <strong>Minor Irrigation Support &rarr; WUA Participation &rarr; Agricultural and Fisheries Support &rarr; Training and Equipment &rarr; Improved Livelihood Opportunities</strong>
          </p>
          <div class="ms-synergy-grid">
            ${WORKFLOW_STAGES.map(
              (st) => `
              <div class="ms-synergy-card">
                <div class="ms-synergy-card__pair">${escapeHtml(st.step)}. ${escapeHtml(st.title)}</div>
                <p>${escapeHtml(st.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- E. Why This Activity Is Important -->
        <div class="ms-activity-card smc-section-card" id="ass-e">
          <h3 class="smc-subheading">E. Why This Activity Is Important</h3>
          <div class="ms-outcomes-grid">
            ${IMPORTANCE_POINTS.map(
              (pt) => `
              <div class="ms-outcome-item">
                <h4>${escapeHtml(pt.num)}. ${escapeHtml(pt.title)}</h4>
                <p>${escapeHtml(pt.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <!-- F. Expected Outcomes -->
        <div class="ms-activity-card smc-section-card" id="ass-f">
          <div class="cf-matters-panel" style="margin:0;">
            <h3 class="smc-subheading" style="margin-top:0;">F. Expected Outcomes</h3>
            <p class="ms-outcomes-panel__disclaimer">
              The points below describe <strong>expected benefits</strong> of linking agriculture and fisheries support with WUAs, based on the activities shown in the IEC material—not measured production, income, or employment statistics:
            </p>
            <ul class="smc-list" style="margin-bottom:0;">
              ${EXPECTED_OUTCOMES.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 4. Role of Water User Associations -->
      <section class="ms-section" id="ass-wua">
        <h2 class="ms-section__heading">4. Role of Water User Associations</h2>
        <p class="ms-section__lead">
          Water User Associations act as the local institutional anchor turning individual project inputs into sustained community benefits:
        </p>
        <div class="wt-future-grid">
          ${WUA_ROLES.map(
            (r) => `
            <div class="ms-subblock ass-sub--green">
              <h4>${escapeHtml(r.title)}</h4>
              <p style="margin:0;">${escapeHtml(r.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 5. Location, Categories & Related Knowledge Resources -->
      <section class="ms-section" id="ass-resources">
        <h2 class="ms-section__heading">5. Project Location &amp; Related Knowledge Resources</h2>
        <p class="ms-section__lead">
          <strong>Location:</strong> DPMU &ndash; Jalpaiguri, West Bengal &bull;
          <strong>Related Activity:</strong> Linked across both <strong>Agriculture &amp; Horticulture</strong> and <strong>Fisheries &amp; Pond Management</strong>:
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Agriculture &amp; Horticulture (Primary Category)</h3>
            <div class="ms-related-chips">
              <a href="#library" class="ms-resource-chip" data-ass-cat="agriculture-horticulture">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Agriculture &amp; Horticulture Resources</span>
              </a>
              ${agriLinks
                .map((item) => {
                  if (item.type === 'guide') {
                    return `<a href="/knowledge/${escapeHtml(item.route)}" class="ms-resource-chip" data-ass-route="${escapeHtml(item.route)}">
                      <span class="badge badge--lang">${escapeHtml(item.label)}</span>
                      <span>${escapeHtml(item.title)}</span>
                    </a>`;
                  }
                  if (item.doc) {
                    return `<a href="/#document/${encodeURIComponent(item.doc.id)}" class="ms-resource-chip" data-ass-doc="${escapeHtml(item.doc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(item.doc.title)}</span>
                    </a>`;
                  }
                  return '';
                })
                .join('')}
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Fisheries &amp; Pond Management (Secondary Category) &amp; WUAs</h3>
            <div class="ms-related-chips">
              <a href="#library" class="ms-resource-chip" data-ass-cat="fisheries-pond-mgmt">
                <span class="badge badge--topic">Category Filter</span>
                <span>Browse All Fisheries &amp; Pond Management Resources</span>
              </a>
              ${fishLinks
                .map((item) => {
                  if (item.type === 'guide') {
                    return `<a href="/knowledge/${escapeHtml(item.route)}" class="ms-resource-chip" data-ass-route="${escapeHtml(item.route)}">
                      <span class="badge badge--lang">${escapeHtml(item.label)}</span>
                      <span>${escapeHtml(item.title)}</span>
                    </a>`;
                  }
                  if (item.doc) {
                    return `<a href="/#document/${encodeURIComponent(item.doc.id)}" class="ms-resource-chip" data-ass-doc="${escapeHtml(item.doc.id)}">
                      <span class="badge badge--ftype">PDF</span>
                      <span>${escapeHtml(item.doc.title)}</span>
                    </a>`;
                  }
                  return '';
                })
                .join('')}
              <a href="/knowledge/wua-roles" class="ms-resource-chip" data-ass-route="wua-roles">
                <span class="badge badge--lang">WUA Guide</span>
                <span>What Does a Water User Association (WUA) Do?</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#ass-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, {
      onPageCountDiscovered: () => {},
    });
  }

  containerEl.querySelectorAll('[data-ass-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-ass-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-ass-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToLibrary({ categoryId: a.getAttribute('data-ass-cat') });
    });
  });

  containerEl.querySelectorAll('[data-ass-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openAssLightbox(
        el.getAttribute('data-ass-zoom'),
        el.getAttribute('data-ass-zoom-title'),
        el.getAttribute('data-ass-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-ass-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-ass-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-ass-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-ass-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-ass-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const r = a.getAttribute('data-ass-route');
      if (r === 'vermicompost') actions.navigateToVermicompost();
      else if (r === 'nursery-seedling') actions.navigateToNurserySeedling();
      else if (r === 'pond-water-quality') actions.navigateToPondWaterQuality();
      else if (r === 'wua-roles') actions.navigateToWuaRoles();
    });
  });
}
