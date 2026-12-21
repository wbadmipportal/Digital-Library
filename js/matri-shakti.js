/**
 * WBADMIP Knowledge Article — Matri Shakti for Model Villages
 * --------------------------------------------------------------------------
 * Structured educational resource explaining the Model Village illustration
 * and its ten interconnected activities, combining original source visuals,
 * an interactive HTML/SVG concept diagram, and verified portal resources.
 *
 * Strictly avoids fabricating scheme entitlements, financial amounts, targets,
 * AI summaries, unverified Bengali/Hindi text, or audio narration.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

let activeLanguageView = 'en-bn';

const ACTIVITIES = [
  {
    num: '01',
    anchor: 'ms-act-01',
    title: 'Strong Water User Association',
    bengaliTitle: 'শক্তিশালী জল ব্যবহারকারী সমিতি (WUA)',
    bengaliNote: 'জলের সুষ্ঠু ব্যবস্থাপনা ও টেকসই ব্যবহারের জন্য সংগঠিত জল ব্যবহারকারী সমিতি গঠন।',
    shortIntro:
      'A Water User Association (WUA) is a community-based organisation of farmers and local water users formed to manage, operate, and sustain minor irrigation schemes together.',
    meaning:
      'Rather than treating an irrigation asset solely as a government structure, a Strong WUA brings beneficiary households together under shared rules, democratic leadership, record keeping, and collective accountability. In the Matri Shakti visual, this sits beside the irrigation source because institutional strength is the social foundation for fair water use.',
    importance: [
      'Helps prevent water-use conflicts between head-end and tail-end farmers through agreed scheduling.',
      'Builds collective responsibility for keeping canals, pump houses, solar arrays, or check-dam gates operational over the long term.',
      'Strengthens institutional sustainability through regular meetings, financial transparency, corpus-fund planning, and statutory audit/renewal.',
    ],
    howItWorks: [
      'Beneficiary farmers within the command area enrol as WUA members and elect an Executive Committee.',
      'Members agree on cropping plans, water-distribution turns, and service user charges or corpus-fund contributions.',
      'Trained office-bearers and pump operators maintain registers (logbooks, cashbooks, monthly progress reports) and coordinate minor repairs.',
      'Periodic capacity-building workshops and exposure visits strengthen governance and social inclusion.',
    ],
    whoBenefits:
      'Small and marginal farmers, sharecroppers, women members in irrigation command areas, and village communities relying on shared surface or groundwater schemes.',
    expectedOutcomes:
      'More equitable irrigation scheduling, healthier operation and maintenance (O&M) reserves, stronger local self-governance, and longer functional life of minor irrigation infrastructure.',
    docRefs: ['wbadmip-doc-001', 'wbadmip-doc-005', 'wbadmip-doc-007', 'wbadmip-photo-002', 'wbadmip-photo-003', 'wbadmip-photo-007'],
    videoRefs: [
      { id: 'j3k9qW3YCMI', title: 'Durlavpur Water User Association, 2nd Prize Winner, National Water Awards' },
    ],
  },
  {
    num: '02',
    anchor: 'ms-act-02',
    title: 'Model Pond with Integrated Horticulture and Duckery',
    bengaliTitle: 'সমন্বিত উদ্যানপালন ও হাঁস পালনসহ মডেল পুকুর',
    bengaliNote: 'মাছ, উদ্যানপালন ও হাঁস পালনের সমন্বয়ে বহু-উদ্দেশ্য পুকুর, যা জীবিকার সুযোগ বাড়ায়।',
    shortIntro:
      'An integrated pond model combines water storage and aquaculture inside the pond with fruit/vegetable cultivation on the embankments and duck rearing alongside the waterbody.',
    meaning:
      'Instead of using a village pond for a single seasonal purpose, integrated pond-based farming makes productive use of the water column, the pond dyke, and the surface ecosystem together within one coordinated site.',
    importance: [
      'Diversifies rural household livelihoods so farmers do not depend on a single crop or harvest cycle.',
      'Makes efficient use of scarce village land and water space by turning pond bunds into productive vegetable or fruit-tree plots.',
      'Supports natural nutrient cycling when planned and managed carefully with appropriate stocking ratios and shelter hygiene.',
    ],
    howItWorks: [
      'Pond bunds are shaped and stabilised to support horticulture crops such as banana, papaya, vegetables, or creeper trellises.',
      'Clean duck shelters are set along the embankment where ducks forage around the pond margins while avoiding excessive water fouling.',
      'Scheduled feeding, periodic water quality observation, and balanced crop harvesting across bund and pond generate staggered income across seasons.',
    ],
    whoBenefits:
      'Pond-owning farming families, Women Self-Help Groups (SHGs), leaseholder groups, and smallholders seeking year-round nutrition and supplementary farm income.',
    expectedOutcomes:
      'Diversified food and income streams from fish, eggs/ducks, and horticulture produce, alongside improved utilisation of community or household pond assets.',
    docRefs: ['wbadmip-doc-010'],
    videoRefs: [
      { id: '2Rd2UCc3beM', title: 'Mix Fruit Plantation under WBADMIP at Ghughumari WUA, Coochbehar' },
    ],
  },
  {
    num: '03',
    anchor: 'ms-act-03',
    title: 'Model Fishery',
    bengaliTitle: 'মডেল মৎস্যচাষ',
    bengaliNote: 'বৈজ্ঞানিক ও উৎপাদনশীল মৎস্যচাষের মাধ্যমে অধিক আয়।',
    shortIntro:
      'Model Fishery promotes scientific, planned inland aquaculture in village ponds and water-detention structures for healthier fish growth and reliable returns.',
    meaning:
      'Moving beyond unplanned wild stocking, scientific fishery manages pond preparation, water quality, balanced nutrition, fish health, and timely harvesting in a systematic cycle.',
    importance: [
      'Improves survival rates and weight gain by addressing common pond issues such as dissolved-oxygen depletion, algal blooms, and pH imbalance.',
      'Reduces unnecessary feed waste when farmers learn pond-specific feeding rates and locally prepared feed options.',
      'Creates skilled aquaculture livelihoods for rural youth, WUA fishery groups, and women collectives.',
    ],
    howItWorks: [
      'Pre-stocking pond preparation clears unwanted predators/weeds, repairs bunds, and applies liming/manuring as locally advised.',
      'Fingerlings of suitable compatible species (or monoculture / freshwater prawn where suited) are stocked at appropriate densities.',
      'Regular monitoring tracks water colour, dissolved oxygen, and fish behaviour; homemade or commercial feed and preventive pond-health care follow a schedule.',
      'Partial and final harvesting are timed around market demand and pond water levels.',
    ],
    whoBenefits:
      'Inland fish farmers, WUA-managed community tank committees, women aquaculture groups, and rural households needing protein-rich local nutrition.',
    expectedOutcomes:
      'Higher pond productivity, reduced fish mortality from water-quality problems, more predictable seasonal earnings, and stronger technical confidence among rural fish growers.',
    docRefs: ['wbadmip-photo-006', 'wbadmip-doc-008', 'wbadmip-doc-011', 'wbadmip-doc-012', 'wbadmip-doc-013'],
    videoRefs: [
      { id: 'v5_2HVpq92U', title: 'Transforming rural economy with promotion of scientific practice of inland aquaculture' },
    ],
  },
  {
    num: '04',
    anchor: 'ms-act-04',
    title: 'Model Farms',
    bengaliTitle: 'মডেল কৃষি খামার',
    bengaliNote: 'উন্নত কৃষি পদ্ধতির মাধ্যমে অধিক উৎপাদন ও উন্নত আয়।',
    shortIntro:
      'Model Farms demonstrate improved agronomic practices, balanced crop planning, soil health care, and disciplined farm management right at the village level.',
    meaning:
      'A Model Farm serves as a practical demonstration plot where farmers apply sound techniques—such as quality seed treatment, healthy nursery seedlings, vermicompost application, System of Rice Intensification (SRI), or timely mechanisation—instead of relying purely on habit.',
    importance: [
      'Encourages crop diversification beyond single-season paddy when minor irrigation water becomes reliably available.',
      'Protects long-term soil fertility by promoting organic amendments like vermicompost alongside balanced nutrition.',
      'Provides peer-to-peer learning so neighbouring farmers can see field methods before adopting them.',
    ],
    howItWorks: [
      'Farmers plan Kharif, Rabi, and Pre-Kharif crop calendars suited to local soil, water availability, and market cycles.',
      'Healthy seedlings are raised in managed nursery beds, seeds are treated prior to sowing, and organic manure/vermicompost supports root growth.',
      'Line transplanting, proper spacing, integrated pest monitoring, and small farm machinery help lower drudgery and improve field uniformity.',
    ],
    whoBenefits:
      'Cultivators in WUA command areas, marginal landholders transitioning from single-crop rainfed plots to multi-crop farming, and farmer field schools.',
    expectedOutcomes:
      'More resilient crop yields, lower soil degradation, better water-to-crop conversion, and practical farmer confidence in improved cultivation methods.',
    docRefs: ['wbadmip-photo-004', 'wbadmip-photo-005', 'wbadmip-doc-009'],
    videoRefs: [
      { id: 'aMGWtsb_VSs', title: 'SRI in WBADMIP' },
      { id: 'zcP7Y_Xeuxg', title: 'Seed Treatment' },
      { id: 'ZBoB_Nyk72Q', title: 'Increasing farm worker productivity through Mechanised farming' },
    ],
  },
  {
    num: '05',
    anchor: 'ms-act-05',
    title: 'Model Micro Irrigation',
    bengaliTitle: 'মডেল ক্ষুদ্র সেচ',
    bengaliNote: 'জল সাশ্রয় ও অধিক ফলনের জন্য কার্যকর ক্ষুদ্র সেচ ব্যবস্থা (যেমন ড্রিপ/স্প্রিঙ্কলার)।',
    shortIntro:
      'Model Micro Irrigation applies water directly and efficiently to crop root zones using drip and sprinkler networks rather than open flood irrigation.',
    meaning:
      'While minor irrigation structures store and lift water, micro-irrigation networks ensure every drop reaching the field is metered accurately to match crop requirements.',
    importance: [
      'Significantly reduces evaporation, runoff, and conveyance losses compared to traditional field flooding.',
      'Allows scarce dry-season or hilly spring water to cover more farmland and support higher-value horticultural and vegetable crops.',
      'Reduces weed pressure between crop rows and supports more uniform plant growth.',
    ],
    howItWorks: [
      'Water from a minor irrigation outlet, solar pump, or elevated storage tank passes through filtration units into main and sub-main pipes.',
      'Drip emitters deliver slow drops directly near plant roots (well suited for row vegetables, orchards, and polyhouses), while sprinklers spray gentle rain-like droplets over leafy or close-spaced crops.',
      'Farmers clean filters periodically and flush lateral lines to keep flow uniform across plots.',
    ],
    whoBenefits:
      'Vegetable and orchard growers, farmers in water-scarce lateritic or hilly zones, and WUA command areas looking to stretch limited water across more plots.',
    expectedOutcomes:
      'Improved water-use efficiency, potential savings in pumping energy and labour, healthier crops under dry spells, and expanded irrigated coverage per unit of water.',
    docRefs: ['wbadmip-photo-001', 'wbadmip-doc-006'],
    videoRefs: [
      { id: 'RuqG8rA1wWM', title: 'Irrigating Poor Rainfed Lands in India’s West Bengal' },
      { id: 'jcthzIS0WdQ', title: 'ADMI Project- Redefining Irrigation(With English Subtitles)' },
    ],
  },
  {
    num: '06',
    anchor: 'ms-act-06',
    title: 'Model High-Tech Polyhouse',
    bengaliTitle: 'মডেল উচ্চ প্রযুক্তির পলি হাউস',
    bengaliNote: 'আধুনিক পলি হাউস প্রযুক্তির মাধ্যমে সুরক্ষিত চাষাবাদ, উন্নত মান ও অধিক আয়।',
    shortIntro:
      'A Model High-Tech Polyhouse uses a protective covered frame structure to shield high-value crops and seedlings from harsh rain, hail, wind, and pest pressure.',
    meaning:
      'Protected cultivation modifies the immediate growing micro-climate so sensitive seedlings, off-season vegetables, or floriculture crops can grow under more stable conditions than open fields.',
    importance: [
      'Protects delicate seedlings and high-value crops during heavy monsoon storms, hail, or sudden temperature swings.',
      'Supports uniform, clean produce with fewer external weather blemishes—useful for both nursery raising and market-oriented horticulture.',
      'Pairs effectively with drip irrigation and small elevated water storage tanks for precise water and nutrient scheduling.',
    ],
    howItWorks: [
      'A galvanised structural frame covered with UV-stabilised polythene sheet and insect-proof side netting encloses raised beds or seedling trays.',
      'Micro-drip or fogger lines deliver controlled moisture inside the structure while side vents regulate airflow and temperature.',
      'Trained growers inspect crops regularly for ventilation needs, nursery hygiene, and timely harvest grading.',
    ],
    whoBenefits:
      'Progressive smallholders, rural youth agri-entrepreneurs, women producer groups, and farmers in hilly or climate-exposed blocks growing high-value flowers or vegetables.',
    expectedOutcomes:
      'More reliable nursery seedling survival, improved quality of high-value horticultural produce, and expanded potential for off-season cultivation.',
    docRefs: [],
    videoRefs: [],
    noteWithoutLocalDoc:
      'No polyhouse-specific manual is currently stored in the Document Library; field context on WBADMIP Kalimpong floriculture polyhouses is documented in the Project Blog (/media/blog).',
  },
  {
    num: '07',
    anchor: 'ms-act-07',
    title: 'Model Value Addition Centre',
    bengaliTitle: 'মডেল মূল্য সংযোজন কেন্দ্র',
    bengaliNote: 'স্থানীয় কৃষিপণ্যের প্রক্রিয়াকরণ, প্যাকেজিং ও মূল্য সংযোজনের মাধ্যমে উন্নত জীবিকা।',
    shortIntro:
      'A Model Value Addition Centre equips local producer groups and SHGs to clean, sort, grade, process, and package farm and pond produce before selling.',
    meaning:
      'Selling raw produce immediately at harvest often exposes farmers to distress prices and spoilage. Value addition captures more of the final retail value inside the village through safe food handling, simple processing, and clean packaging.',
    importance: [
      'Reduces post-harvest losses of perishable vegetables, fruits, spices, or aquaculture products.',
      'Creates local off-farm employment—especially for rural women and youth collectives—within the village itself.',
      'Improves hygiene, shelf life, and buyer confidence through consistent grading and labelled packaging.',
    ],
    howItWorks: [
      'Harvested local crops are brought to a clean shared facility for washing, sorting, drying, milling, pickling, or primary processing.',
      'Trained members weigh, grade by size/quality, and pack finished goods into clean, moisture-safe containers or pouches.',
      'Completed batches move onward to local collection centres, institutional buyers, or regional fairs.',
    ],
    whoBenefits:
      'Women Self-Help Groups, Farmer Producer Organisations (FPOs), WUA livelihood sub-committees, and smallholder growers of surplus horticultural or processed products.',
    expectedOutcomes:
      'Lower post-harvest wastage, diversified non-field income opportunities, stronger local enterprise skills, and improved market readiness of village produce.',
    docRefs: ['wbadmip-doc-002'],
    videoRefs: [],
  },
  {
    num: '08',
    anchor: 'ms-act-08',
    title: 'Model Village Amenities',
    bengaliTitle: 'মডেল গ্রাম্য সুবিধা',
    bengaliNote: 'পরিষ্কার, সবুজ, নিরাপদ ও স্বাস্থ্যসম্মত গ্রামের জন্য প্রয়োজনীয় অবকাঠামো।',
    shortIntro:
      'Model Village Amenities represent essential local infrastructure—such as clean drinking water access, solar street lighting, sanitation, and tidy community spaces.',
    meaning:
      'As shown on the original illustration ("Clean, Green, Safe, Healthy Village"), agricultural growth becomes truly sustainable when everyday living conditions, public hygiene, and community safety improve alongside farm income.',
    importance: [
      'Supports better community health by promoting clean water points, safer drainage, and hygienic surroundings.',
      'Extends safe evening movement and community activity through solar street lighting and maintained common areas.',
      'Encourages environmental stewardship, tree plantation, and clean village pride alongside productive irrigation assets.',
    ],
    howItWorks: [
      'Community institutions coordinate with local governance bodies to identify priority gaps such as water standposts, solar lamps, waste handling, or shaded meeting spaces.',
      'Simple local maintenance routines keep shared amenities clean, safe, and usable for all households.',
      'Awareness drives reinforce clean-village habits around ponds, canals, and market yards.',
    ],
    whoBenefits:
      'All village residents—especially children, elderly residents, women, and farm households living around irrigation and agricultural zones.',
    expectedOutcomes:
      'Cleaner and healthier village environments, safer public pathways, better community morale, and stronger social support around shared natural resources.',
    docRefs: ['wbadmip-doc-006'],
    videoRefs: [],
  },
  {
    num: '09',
    anchor: 'ms-act-09',
    title: 'Model Road-side Village Market-cum Collection Centre',
    bengaliTitle: 'মডেল রাস্তার ধারের গ্রাম্য বাজার ও সংগ্রহ কেন্দ্র',
    bengaliNote: 'উৎপাদককে উত্তম বাজারের সঙ্গে যুক্ত করতে গ্রামের রাস্তার ধারের বাজার ও সংগ্রহ কেন্দ্র।',
    shortIntro:
      'A Model Road-side Village Market-cum Collection Centre provides an accessible aggregation point where farmers can gather, sort, weigh, and sell produce cleanly near transport routes.',
    meaning:
      'Small farmers producing modest quantities individually often struggle to negotiate fair transport or reach distant buyers. A shared roadside market and collection shed bridges local farms and broader markets.',
    importance: [
      'Cuts individual transport hurdles by pooling village produce at one accessible roadside location.',
      'Provides basic shelter, display space, and sorting areas so perishable goods remain fresher during trade.',
      'Improves direct contact between producers, local consumers, and regional traders.',
    ],
    howItWorks: [
      'Farmers and SHG processors bring harvested vegetables, fish, fruits, or value-added items to a covered village stall or collection point.',
      'Basic weighing, sorting, and crate aggregation prepare bulk lots for visiting buyers while also serving walk-in neighbourhood shoppers.',
      'Transparent display of produce quality and shared management rules keep market operations orderly.',
    ],
    whoBenefits:
      'Small and marginal farmers, women vendors, WUA farmer groups, and local buyers seeking fresh, locally grown produce.',
    expectedOutcomes:
      'Better local market connectivity, reduced distress travel for small growers, lower handling damage, and stronger visibility for village produce.',
    docRefs: ['wbadmip-doc-002'],
    videoRefs: [
      { id: 'KxoMEMWQ5H4', title: 'What our beneficiary says- 1' },
    ],
  },
  {
    num: '10',
    anchor: 'ms-act-10',
    title: 'Local Innovation',
    bengaliTitle: 'স্থানীয় উদ্ভাবন',
    bengaliNote: 'গ্রামীণ উন্নয়নের জন্য স্থানীয়, কার্যকর ও স্বল্পমূল্যের উদ্ভাবনের প্রসার।',
    shortIntro:
      'Local Innovation encourages practical, affordable, community-led problem solving that adapts tools, water conservation ideas, and farm techniques to each village’s own terrain and resources.',
    meaning:
      'No two villages share identical soil, water depth, slope, or cropping challenges. Local Innovation recognises that farmers, mechanics, and WUAs often invent smart, low-cost adaptations using locally available materials.',
    importance: [
      'Keeps solutions affordable, repairable locally, and well suited to real village constraints.',
      'Transforms farmers from passive recipients into active problem-solvers who test and refine ideas.',
      'Helps communities respond flexibly to seasonal dry spells, salinity, hilly runoff, or small-tool needs.',
    ],
    howItWorks: [
      'Community members identify day-to-day bottlenecks—such as water lifting, tool ergonomics, crop protection, or low-cost soil moisture conservation.',
      'Simple prototypes are tested using accessible local hardware, repaired with local skills, and refined through practical feedback.',
      'Effective innovations are shared across neighbouring WUAs through peer demonstrations and field stories.',
    ],
    whoBenefits:
      'Farmer-innovators, rural mechanics and youth, local WUAs facing terrain-specific constraints, and wider farming clusters adopting tested ideas.',
    expectedOutcomes:
      'Greater local self-reliance, practical low-cost field adaptations, and continuous community-driven improvement across all other village activities.',
    docRefs: [],
    videoRefs: [
      { id: 'bIbuCSZiOg8', title: 'Developing Old Creeks to Harness Rainwater for irrigation in the Sundarban' },
      { id: 'MYUvCb-wjOY', title: 'Water Detention Structures in 24 Paragana, South' },
      { id: '159pH4HBjL8', title: 'Maltinijhora SFMIS Mirik Block Darjeeling' },
    ],
  },
];

const INTEGRATED_RELATIONSHIPS = [
  {
    pair: '01 Strong WUA + 05 Micro Irrigation',
    detail:
      'Strong Water User Associations can organise equitable schedules and routine upkeep, helping micro-irrigation systems deliver reliable water across shared farmer plots.',
  },
  {
    pair: '05 Micro Irrigation + 04 Model Farms & 06 Polyhouse',
    detail:
      'Controlled drip and sprinkler delivery complements improved crop calendars, nursery management, and protected polyhouse cultivation.',
  },
  {
    pair: '02 Integrated Pond + 03 Model Fishery',
    detail:
      'Multi-purpose pond planning connects scientific fish farming on the water side with bund horticulture and careful duckery integration along the margins.',
  },
  {
    pair: '04 Model Farms & 03 Fishery + 07 Value Addition Centre',
    detail:
      'Cleaning, grading, primary processing, and packaging at a Value Addition Centre can help prepare surplus farm, horticulture, and pond produce for sale.',
  },
  {
    pair: '07 Value Addition Centre + 09 Village Market-cum Collection Centre',
    detail:
      'Prepared and graded goods can move smoothly into roadside collection sheds that connect small local producers with regular buyers.',
  },
  {
    pair: '10 Local Innovation across All Activities',
    detail:
      'Farmer-led low-cost adaptations can support every component—from water conservation structures and farm tools to packaging and pond care.',
  },
  {
    pair: '08 Village Amenities + Community Well-Being',
    detail:
      'Clean water, sanitation, and solar lighting contribute to a healthier, safer living environment in which rural households can sustain productive livelihoods.',
  },
];

const EXPECTED_OUTCOMES_LIST = [
  { title: 'Stronger Community Institutions', desc: 'Active, accountable Water User Associations and producer collectives managing shared village assets.' },
  { title: 'Improved Water Management', desc: 'More orderly water conservation, distribution, and scheme maintenance around minor irrigation sources.' },
  { title: 'More Efficient Agricultural Practices', desc: 'Improved seed, nursery, soil-health, crop-diversification, and water-saving methods across farms.' },
  { title: 'Diversified Livelihood Opportunities', desc: 'Balanced household earning potential spanning crops, horticulture, aquaculture, duckery, and value addition.' },
  { title: 'Better Utilisation of Local Resources', desc: 'Productive use of village ponds, bunds, seasonal springs, organic waste, and local skills.' },
  { title: 'Improved Market Connectivity', desc: 'Cleaner grading, aggregation, and roadside market points bridging rural producers and buyers.' },
  { title: 'Stronger Rural Infrastructure', desc: 'Supportive farm structures alongside cleaner, safer village amenities.' },
  { title: 'Community-Led Innovation', desc: 'Practical, affordable local solutions adapted to village-level agro-ecological conditions.' },
  { title: 'More Resilient & Sustainable Villages', desc: 'Coordinated rural development linking people, water, livelihoods, and environmental care.' },
];

function openImageLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="ms-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#ms-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

function renderRelatedItemsHtml(act, docsByLegacy) {
  const docs = (act.docRefs || [])
    .map((leg) => docsByLegacy[leg])
    .filter(Boolean);
  const videos = act.videoRefs || [];

  if (docs.length === 0 && videos.length === 0) {
    return `
      <div class="ms-related-empty">
        ${escapeHtml(
          act.noteWithoutLocalDoc ||
            'No standalone document is currently linked for this specific activity in the Document Library.'
        )}
        ${
          act.noteWithoutLocalDoc
            ? ` <a href="/media/blog" data-ms-route-blog>Browse Project Blog &rarr;</a>`
            : ''
        }
      </div>
    `;
  }

  return `
    <div class="ms-related-chips">
      ${docs
        .map(
          (d) => `
        <a href="/#document/${encodeURIComponent(d.id)}" class="ms-resource-chip" data-ms-doc="${escapeHtml(d.id)}">
          <span class="badge badge--ftype">${escapeHtml(d.fileType || 'Doc')}</span>
          <span>${escapeHtml(d.title)}</span>
        </a>
      `
        )
        .join('')}
      ${videos
        .map(
          (v) => `
        <a href="/media/youtube/${encodeURIComponent(v.id)}" class="ms-resource-chip ms-resource-chip--video" data-ms-vid="${escapeHtml(v.id)}">
          <span class="badge badge--topic">YouTube Video</span>
          <span>${escapeHtml(v.title)}</span>
        </a>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderMatriShaktiArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  // Deduplicated verified resources summary across all 10 activities
  const seenDocIds = new Set();
  const allLinkedDocs = [];
  const seenVidIds = new Set();
  const allLinkedVids = [];

  ACTIVITIES.forEach((act) => {
    (act.docRefs || []).forEach((leg) => {
      const d = docsByLegacy[leg];
      if (d && !seenDocIds.has(d.id)) {
        seenDocIds.add(d.id);
        allLinkedDocs.push(d);
      }
    });
    (act.videoRefs || []).forEach((v) => {
      if (!seenVidIds.has(v.id)) {
        seenVidIds.add(v.id);
        allLinkedVids.push(v);
      }
    });
  });

  const showBnFocus = activeLanguageView === 'bn-source';

  containerEl.innerHTML = `
    <article class="ms-article">
      <!-- Breadcrumb & Metadata Header -->
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-ms-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-ms-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Matri Shakti for Model Villages</span>
        </nav>
        <div class="ms-lang-toolbar" role="group" aria-label="Content language view">
          <span class="ms-meta-text">Language Support:</span>
          <button type="button" class="btn btn--sm ${activeLanguageView === 'en-bn' ? 'btn--primary' : 'btn--soft'}" data-ms-lang="en-bn">English &amp; Bengali Source</button>
          <button type="button" class="btn btn--sm ${activeLanguageView === 'bn-source' ? 'btn--primary' : 'btn--soft'}" data-ms-lang="bn-source">Original Bengali Labels Focus</button>
          <button type="button" class="btn btn--sm ${activeLanguageView === 'hi-future' ? 'btn--primary' : 'btn--soft'}" data-ms-lang="hi-future">Hindi (Future Ready)</button>
        </div>
      </div>

      ${
        activeLanguageView === 'hi-future'
          ? `<div class="notice-banner notice-banner--info" style="margin-bottom:0.9rem;">
              <div>
                <strong>Hindi Translation Readiness:</strong> Verified Hindi content has not yet been uploaded for this article. Below is the verified English explanation alongside preserved Bengali labels from the official visual source.
              </div>
            </div>`
          : ''
      }

      <!-- Hero Title Block -->
      <header class="ms-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Topic: Field Activities &amp; Model Villages</span>
          <span class="badge badge--ftype">Knowledge &amp; Communication Article</span>
          <span class="badge badge--lang">Languages: English &amp; Bengali (Source Preserved)</span>
        </div>
        <h1 class="ms-hero__title">Matri Shakti for Model Villages</h1>
        <p class="ms-hero__subtitle">Ten Activities for a Prosperous and Resilient Rural Bengal</p>
        <p class="ms-hero__bn" lang="bn">সমৃদ্ধ বাংলার জন্য মডেল গ্রামের মাতৃ শক্তি &bull; দশটি কার্যক্রম, দশটি হাত, আরও শক্তিশালী গ্রামীণ আগামী</p>
        <p class="ms-hero__tagline">
          Water Empowers People, Nourishes Nature, Builds the Future &mdash;
          <span lang="bn">জল মানুষকে শক্তি দেয়, প্রকৃতিকে পুষ্ট করে, ভবিষ্যৎ গড়ে তোলে</span>
        </p>
      </header>

      <!-- VISUALS AT THE START (Original Source + Detailed Visual Overview) -->
      <section class="ms-section" id="ms-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Illustration</span>
                <h2 class="ms-visual-card__title">Original Source Illustration</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ms-zoom="${assetUrl('/assets/matri-shakti/original-source-illustration.jpg')}"
                data-ms-zoom-title="Original Source Illustration — Model Village (Matri Shakti)"
                data-ms-zoom-cap="Original WBADMIP poster illustration showing the Model Minor Irrigation Structure as Source of Matri Shakti, surrounded by the ten numbered village development activities."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/matri-shakti/original-source-illustration.jpg')}"
                alt="Original Source Illustration of Matri Shakti for Model Villages showing Model Minor Irrigation Structure and ten numbered activities"
                class="ms-clickable-img"
                data-ms-zoom="${assetUrl('/assets/matri-shakti/original-source-illustration.jpg')}"
                data-ms-zoom-title="Original Source Illustration — Model Village (Matri Shakti)"
                data-ms-zoom-cap="Original WBADMIP poster illustration showing the Model Minor Irrigation Structure as Source of Matri Shakti, surrounded by the ten numbered village development activities."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unchanged from the original illustration (<em>Model Village &ndash; Matri Shakti: Ten Development Activities</em>). Centred on the <strong>Model Minor Irrigation Structure (Source of Matri Shakti)</strong> feeding water to the ten village development arms.
            </figcaption>
          </figure>

          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Explanatory Visual Guide</span>
                <h2 class="ms-visual-card__title">Understanding the Ten Activities</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-ms-zoom="${assetUrl('/assets/matri-shakti/ten-activities-infographic.png')}"
                data-ms-zoom-title="Understanding the Ten Activities — Bilingual Visual Guide"
                data-ms-zoom-cap="Bilingual (English & Bengali) explanatory overview illustrating all ten interconnected Model Village activities."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/matri-shakti/ten-activities-infographic.png')}"
                alt="Understanding the Ten Activities bilingual infographic presenting all ten Model Village components in English and Bengali"
                class="ms-clickable-img"
                data-ms-zoom="${assetUrl('/assets/matri-shakti/ten-activities-infographic.png')}"
                data-ms-zoom-title="Understanding the Ten Activities — Bilingual Visual Guide"
                data-ms-zoom-cap="Bilingual (English & Bengali) explanatory overview illustrating all ten interconnected Model Village activities."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Bilingual English &amp; Bengali explanatory guide clarifying all ten activities side-by-side with the original concept. Click either image to open at full resolution.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Introduction -->
      <section class="ms-section" id="ms-introduction">
        <h2 class="ms-section__heading">Understanding the Matri Shakti Model Village Concept</h2>
        <div class="ms-intro-card">
          <p>
            The <strong>Matri Shakti for Model Villages</strong> concept presents an integrated approach to strengthening rural communities through <strong>ten interconnected development activities</strong>.
          </p>
          <p>
            It brings together community-based water management, agriculture, fisheries, horticulture, irrigation, rural infrastructure, value addition, local markets, and community-led innovation.
          </p>
          <p>
            The central idea is to connect essential village development activities so that communities can improve agricultural productivity, strengthen local livelihoods, use natural resources more efficiently, and build more resilient villages. Rather than acting as isolated interventions, each of the ten activities can reinforce and complement the others around a dependable village minor irrigation structure.
          </p>
        </div>
      </section>

      <!-- 3. Quick Activity Directory -->
      <section class="ms-section" id="ms-directory">
        <h2 class="ms-section__heading">Detailed Explanation of the Ten Activities</h2>
        <div class="ms-toc-strip" aria-label="Jump to an activity">
          ${ACTIVITIES.map(
            (a) => `
            <a href="#${escapeHtml(a.anchor)}" class="ms-toc-pill" data-ms-scroll="${escapeHtml(a.anchor)}">
              <span>${escapeHtml(a.num)}</span>
              <span>${escapeHtml(a.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${ACTIVITIES.map(
            (act) => `
            <article class="ms-activity-card" id="${escapeHtml(act.anchor)}">
              <header class="ms-activity-card__header">
                <span class="ms-activity-num">${escapeHtml(act.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(act.num)}. ${escapeHtml(act.title)}</h3>
                  <div class="ms-activity-card__bn ${showBnFocus ? 'is-emphasized' : ''}" lang="bn">
                    ${escapeHtml(act.bengaliTitle)}
                    <span class="ms-activity-card__bn-note">&mdash; ${escapeHtml(act.bengaliNote)}</span>
                  </div>
                </div>
              </header>

              <p class="ms-activity-intro">${escapeHtml(act.shortIntro)}</p>

              <div class="ms-activity-grid">
                <div class="ms-subblock">
                  <h4>What Does It Mean?</h4>
                  <p>${escapeHtml(act.meaning)}</p>
                </div>

                <div class="ms-subblock">
                  <h4>Why Is It Important?</h4>
                  <ul>
                    ${act.importance.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                  </ul>
                </div>

                <div class="ms-subblock">
                  <h4>How Does It Work?</h4>
                  <ul>
                    ${act.howItWorks.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
                  </ul>
                </div>

                <div class="ms-subblock">
                  <h4>Who Can Benefit? &amp; Expected Outcomes</h4>
                  <p><strong>Potential Beneficiaries:</strong> ${escapeHtml(act.whoBenefits)}</p>
                  <p style="margin-top:0.45rem;"><strong>Expected Outcomes:</strong> ${escapeHtml(act.expectedOutcomes)}</p>
                </div>
              </div>

              <footer class="ms-activity-related">
                <div class="ms-activity-related__label">Related Verified Knowledge Resources</div>
                ${renderRelatedItemsHtml(act, docsByLegacy)}
              </footer>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 4. How the Ten Activities Work Together -->
      <section class="ms-section" id="ms-integrated">
        <h2 class="ms-section__heading">How the Ten Activities Work Together</h2>
        <p class="ms-section__lead">
          <strong>An Integrated Approach to Model Village Development:</strong> The ten activities are intended as complementary building blocks rather than rigid, mandatory dependencies. Communities can adopt them in phases based on local water availability, land patterns, and farmer readiness:
        </p>
        <div class="ms-synergy-grid">
          ${INTEGRATED_RELATIONSHIPS.map(
            (rel) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair">${escapeHtml(rel.pair)}</div>
              <p>${escapeHtml(rel.detail)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 5. Expected Outcomes -->
      <section class="ms-section" id="ms-outcomes">
        <div class="ms-outcomes-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">Expected Outcomes</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below summarise the broader rural development objectives envisioned under the Matri Shakti Model Village framework. They are intended developmental goals rather than guaranteed targets or uniform verified field results across every village.
          </p>
          <div class="ms-outcomes-grid">
            ${EXPECTED_OUTCOMES_LIST.map(
              (o) => `
              <div class="ms-outcome-item">
                <h4>${escapeHtml(o.title)}</h4>
                <p>${escapeHtml(o.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 6. Consolidated Related Knowledge Resources -->
      <section class="ms-section" id="ms-resources">
        <h2 class="ms-section__heading">Related Knowledge Resources in WBADMIP Portal</h2>
        <p class="ms-section__lead">
          Verified manuals, technical guides, IEC posters, and official ADMI Project videos currently available in the portal that support the activities above:
        </p>
        <div class="ms-resources-columns">
          <div class="ms-res-box">
            <h3>Verified Documents &amp; IEC Posters (${allLinkedDocs.length})</h3>
            <div class="ms-related-chips">
              ${allLinkedDocs
                .map(
                  (d) => `
                <a href="/#document/${encodeURIComponent(d.id)}" class="ms-resource-chip" data-ms-doc="${escapeHtml(d.id)}">
                  <span class="badge badge--ftype">${escapeHtml(d.fileType || 'Doc')}</span>
                  <span>${escapeHtml(d.title)}</span>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
          <div class="ms-res-box">
            <h3>Verified ADMI Project YouTube Videos (${allLinkedVids.length})</h3>
            <div class="ms-related-chips">
              ${allLinkedVids
                .map(
                  (v) => `
                <a href="/media/youtube/${encodeURIComponent(v.id)}" class="ms-resource-chip ms-resource-chip--video" data-ms-vid="${escapeHtml(v.id)}">
                  <span class="badge badge--topic">Video</span>
                  <span>${escapeHtml(v.title)}</span>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  // Bind navigation, language toggle, smooth scrolling, zoom modals, and resource links
  containerEl.querySelectorAll('[data-ms-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-ms-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-ms-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeLanguageView = btn.getAttribute('data-ms-lang');
      renderMatriShaktiArticleView(containerEl, state, actions);
    });
  });

  containerEl.querySelectorAll('[data-ms-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openImageLightbox(
        btn.getAttribute('data-ms-zoom'),
        btn.getAttribute('data-ms-zoom-title'),
        btn.getAttribute('data-ms-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-ms-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-ms-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-ms-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-ms-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-ms-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-ms-vid'));
    });
  });

  const blogLink = containerEl.querySelector('[data-ms-route-blog]');
  if (blogLink) {
    blogLink.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToSocialChannel('blog');
    });
  }
}
