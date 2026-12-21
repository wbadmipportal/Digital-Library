/**
 * WBADMIP Illustrated Technical Knowledge Guide — Benefits of Vermicompost
 * ------------------------------------------------------------------------
 * Combines the authentic WBADMIP Bengali field board photograph
 * (wbadmip-photo-005: কেঁচো সারের উপকারিতা) with the supporting English
 * explanatory infographic right at the start of the article, followed by
 * farmer-friendly explanations of all eight benefits and production stages.
 *
 * Strictly avoids inventing cropped Bengali text, universal dosage rates,
 * guaranteed yield/disease claims, audio narration, or AI summaries.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const VERMICOMPOST_BENEFITS = [
  {
    num: '01',
    anchor: 'vc-ben-01',
    title: 'Helps Protect Soil and Crops',
    bengaliSource: '১. কেঁচো সার রাসায়নিক সার ও কীটনাশকের ক্ষতিকারক প্রভাব থেকে মাটি ও ফসলকে রক্ষা করে।',
    whatItMeans:
      'Long-term heavy reliance on synthetic chemicals alone can harden soils and stress beneficial soil life. Adding organic vermicompost buffers the root zone with stable organic humus.',
    howContributes:
      'Rich organic matter and diverse microbes help cushion rapid chemical concentration changes around roots and gradually support soil biological recovery.',
    whyMattersFarmers:
      'Farmers who include quality organic manure alongside balanced crop inputs can reduce soil exhaustion over repeated cropping seasons.',
    practicalConsiderations:
      'Apply mature vermicompost well mixed into topsoil or root zones rather than relying on it as a direct pesticide substitute.',
    expectedBenefits:
      'Can support healthier soil buffering and gradually reduce over-dependence on harsh chemical inputs when integrated into balanced farm management.',
  },
  {
    num: '02',
    anchor: 'vc-ben-02',
    title: 'Improves Soil Structure and Soil Health',
    bengaliSource: '২. মাটির গঠন ও গ্রথনের উন্নতি সাধন করে মাটির স্বাস্থ্য বজায় রাখে।',
    whatItMeans:
      'Soil structure refers to how mineral particles (sand, silt, clay) clump together into stable aggregates rather than compacting into hard crusts or loose dust.',
    howContributes:
      'Earthworm castings contain natural humic substances and mild biological binding agents that help bind fine soil particles into porous, crumbly aggregates.',
    whyMattersFarmers:
      'Better tilth makes ploughing easier, prevents surface crusting after rain or irrigation, and keeps topsoil productive across dry and wet seasons.',
    practicalConsiderations:
      'Incorporate evenly into the active root layer before sowing or around established plants; maintain soil cover to preserve structure.',
    expectedBenefits:
      'Supports looser, more workable soil texture and sustained biological soil health over time.',
  },
  {
    num: '03',
    anchor: 'vc-ben-03',
    title: 'Supports Soil Aeration and Water Retention',
    bengaliSource: '৩. মাটিতে বায়ু চলাচল যেমন বাড়ে মাটির জলধারণ ক্ষমতাও বেড়ে যায়।',
    whatItMeans:
      'Healthy soil needs tiny pore spaces that hold moisture for plant roots while still letting excess water drain and fresh oxygen reach underground tissues.',
    howContributes:
      'Spongy vermicompost humus absorbs and holds moisture like a micro-sponge while its granular structure keeps air channels open between soil aggregates.',
    whyMattersFarmers:
      'Helps light sandy soils hold irrigation moisture slightly longer and helps heavier soils stay better aerated without suffocating roots.',
    practicalConsiderations:
      'Especially helpful when paired with measured minor or micro irrigation schedules and surface mulching in dry spells.',
    expectedBenefits:
      'Can contribute to improved moisture availability between irrigations and healthier oxygen exchange around active roots.',
  },
  {
    num: '04',
    anchor: 'vc-ben-04',
    title: 'Can Support Plant Health and Resilience',
    bengaliSource: '৪. ফসলের রোগ প্রতিরোধ ক্ষমতা অনেক বেড়ে যায়।',
    whatItMeans:
      'Plants grown in biologically active, well-nourished soil generally handle seasonal heat, moisture swings, and field stress more steadily than stressed plants in depleted ground.',
    howContributes:
      'Gradual nutrient availability and beneficial rhizosphere microorganisms help support balanced plant vigour rather than sudden soft, water-logged vegetative flushes.',
    whyMattersFarmers:
      'Stronger baseline plant vigour helps crops cope better with day-to-day environmental fluctuations alongside timely field scouting.',
    practicalConsiderations:
      'Do not treat vermicompost as a guaranteed cure or replacement for sanitation, resistant varieties, or proper pest/disease management.',
    expectedBenefits:
      'Can support steadier plant resilience and vigorous growth, though disease outcomes always depend on overall field hygiene and weather.',
  },
  {
    num: '05',
    anchor: 'vc-ben-05',
    title: 'Helps Maintain Balanced Soil Conditions',
    bengaliSource: '৫. মাটির অম্ল ও ক্ষার মানের সমতা রক্ষা করে।',
    whatItMeans:
      'Extremes of soil acidity or alkalinity lock away essential plant nutrients even when fertilisers are applied.',
    howContributes:
      'Mature organic matter provides natural chemical buffering capacity that helps moderate sharp fluctuations around the root zone.',
    whyMattersFarmers:
      'Balanced root-zone conditions help existing soil nutrients and applied fertilisers stay accessible to growing crops.',
    practicalConsiderations:
      'Actual soil pH changes depend on native soil properties and feedstock; soils with strong acidity or salinity still require soil testing and targeted amendments such as lime or gypsum where advised.',
    expectedBenefits:
      'Supports moderate root-zone buffering as part of broader soil-health care.',
  },
  {
    num: '06',
    anchor: 'vc-ben-06',
    title: 'Supports Seed Germination',
    bengaliSource: '৬. কেঁচো সারের মাধ্যমে বীজ সহজে অঙ্কুরিত হয়।',
    whatItMeans:
      'Seeds need gentle moisture, air circulation, and soft surface contact without crusting or chemical burn to sprout evenly.',
    howContributes:
      'Well-sieved, mature vermicompost mixed into nursery trays or seedbeds keeps the sowing medium soft, moisture-retentive, and biologically supportive.',
    whyMattersFarmers:
      'Uniform germination in vegetable nurseries and field beds reduces seed wastage and produces even seedling stands.',
    practicalConsiderations:
      'Use only fully matured, cool, well-decomposed vermicompost for seedbeds; immature or hot compost can harm tender sprouts.',
    expectedBenefits:
      'Supports smoother emergence and sturdy young seedlings ready for transplanting.',
  },
  {
    num: '07',
    anchor: 'vc-ben-07',
    title: 'Supports Root Development',
    bengaliSource: '৭. গুটি কলম করার সময় এই সার ব্যবহার করলে দ্রুত শিকড় বের হয়।',
    whatItMeans:
      'Notice the original Bengali board specifically notes faster rooting during air-layering (guti kalam) as well as healthy early root branching in young plants.',
    howContributes:
      'Moist, airy organic media filled with earthworm-processed humus stays gentle against emerging root initials and supplies slow-release nutrients.',
    whyMattersFarmers:
      'Helpful both in horticultural propagation (such as fruit tree air-layering and nursery bags) and early establishment after field transplanting.',
    practicalConsiderations:
      'Blend clean, sieved vermicompost evenly into rooting media or nursery potting mixes according to local horticultural guidance.',
    expectedBenefits:
      'Can encourage denser, healthier feeder root systems and better establishment of young plants and grafts.',
  },
  {
    num: '08',
    anchor: 'vc-ben-08',
    title: 'Supports Soil Fertility and Crop Productivity',
    bengaliSource: '৮. জমিতে কেঁচো সার ব্যবহার করলে ফসলের উৎকর্ষতা, উজ্জ্বলতা ও সংরক্ষণ ক্ষমতা বাড়ে।',
    whatItMeans:
      'Beyond raw yield weight, the original field board highlights produce quality, healthy colour/appearance, and keeping quality.',
    howContributes:
      'Supplies slow-release macronutrients, micronutrients, and organic humus while improving water and nutrient retention in the root zone.',
    whyMattersFarmers:
      'Clean, well-formed vegetables, fruits, and field crops attract stronger buyer interest and store better during post-harvest handling.',
    practicalConsiderations:
      'Crop productivity and produce quality depend on variety, irrigation timing, balanced nutrition, and harvest care alongside organic inputs.',
    expectedBenefits:
      'Can contribute to sustained soil fertility, healthy produce quality, and dependable farm returns over multiple crop cycles.',
  },
];

const PRODUCTION_STEPS = [
  {
    step: '1',
    title: 'Collection of Suitable Biodegradable Organic Materials',
    detail: 'Gather clean, non-toxic farm residues such as crop straw, dry leaves, kitchen vegetable trimmings, and well-cured livestock dung, excluding plastics, glass, or chemically contaminated waste.',
  },
  {
    step: '2',
    title: 'Preparation of the Composting Bed',
    detail: 'Set up a shaded, well-drained vermicompost tank, ring, or raised bed protected from direct scorching sun, heavy rain flooding, ants, and predators.',
  },
  {
    step: '3',
    title: 'Introduction of Suitable Earthworms',
    detail: 'After partially cooling/pre-decomposing fresh organic materials so bed heat subsides, gently release suitable surface-feeding composting earthworms onto the moist bedding.',
  },
  {
    step: '4',
    title: 'Decomposition of Organic Material',
    detail: 'Maintain gentle moisture and shade while earthworms and beneficial microbes steadily digest the organic residues into dark, crumbly castings.',
  },
  {
    step: '5',
    title: 'Maturation of the Compost',
    detail: 'Allow decomposition to reach completion until the original plant residues are no longer visible and the material smells earthy rather than sour or ammonia-like.',
  },
  {
    step: '6',
    title: 'Separation and Collection of Finished Vermicompost',
    detail: 'Reduce watering briefly, gather finished dark castings carefully from upper/outer layers, and gently separate live earthworms and cocoons back into fresh bedding.',
  },
  {
    step: '7',
    title: 'Storage and Application',
    detail: 'Air-dry slightly in shade if needed (never sun-bake), sieve to remove coarse twigs, and store in cool, covered bags until field or nursery application.',
  },
];

const APPLICATION_POINTS = [
  'Use only mature, cool, earthy-smelling vermicompost; avoid fresh, hot, or partially decomposed batches.',
  'Incorporate smoothly into nursery beds, potting mixtures, planting pits, or topsoil around crop root zones.',
  'Consider specific crop stages (such as nursery raising, fruit planting, or vegetable beds) and existing soil fertility before applying.',
  'Avoid excessive or uneven dumping in one spot, which wastes material without improving root uptake.',
  'Combine organic amendments like vermicompost with balanced nutrient and irrigation management—referring to verified agricultural extension manuals rather than universal fixed rates.',
];

const IMPORTANT_CONSIDERATIONS = [
  'Vermicompost quality depends heavily on feedstock materials, moisture care, shade, and proper pre-decomposition.',
  'Immature compost or batches mixed with plastic, metal, fresh manure heat, or heavy pesticide residues should never be applied.',
  'Effects on soil pH are moderate and vary with native soil chemistry and compost ingredients.',
  'Disease suppression is not guaranteed; vermicompost supports general soil health alongside sound crop protection practices.',
  'Field crop response varies with weather, water availability, seed quality, and overall farm management.',
];

const VERIFIED_VERMICOMPOST_DOCS = [
  { legacy: 'wbadmip-photo-005', fallbackTitle: 'Benefits of Vermicompost (Original Field Board)' },
  { legacy: 'wbadmip-doc-009', fallbackTitle: 'Vermicompost Preparation & Bed Precautions Guide (Jalpaiguri)' },
  { legacy: 'wbadmip-photo-004', fallbackTitle: 'Nursery Seedling Production Method' },
  { legacy: 'wbadmip-doc-010', fallbackTitle: 'Agriculture & Fisheries Support Services under ADMI (Jalpaiguri)' },
];

const VERIFIED_VERMICOMPOST_VIDEOS = [
  { id: 'zcP7Y_Xeuxg', title: 'Seed Treatment' },
  { id: 'aMGWtsb_VSs', title: 'SRI in WBADMIP' },
];

function openVermicompostLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="vc-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#vc-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderVermicompostArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  containerEl.innerHTML = `
    <article class="ms-article vc-article">
      <!-- Breadcrumb -->
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-vc-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-vc-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Benefits of Vermicompost</span>
        </nav>
        <div class="ms-meta-text">Original Language: Bengali &bull; Display Language: English</div>
      </div>

      <!-- Article Title Header -->
      <header class="ms-hero vc-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: Agriculture &amp; Horticulture</span>
          <span class="badge badge--ftype">Content Type: Illustrated Technical Knowledge Guide</span>
          <span class="badge badge--lang">Original Language: Bengali &bull; Display: English</span>
        </div>
        <h1 class="ms-hero__title">Benefits of Vermicompost</h1>
        <p class="ms-hero__subtitle vc-hero__subtitle">Improving Soil Health, Supporting Plant Growth and Promoting Sustainable Agriculture</p>
        <p class="ms-hero__bn" lang="bn">কেঁচো সার-এর উপকারিতা &mdash; মাটির স্বাস্থ্য উন্নয়ন ও ফসল উৎপাদনে সহায়ক</p>
      </header>

      <!-- VISUAL RESOURCES AT THE VERY START -->
      <section class="ms-section" id="vc-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Source Field Material</span>
                <h2 class="ms-visual-card__title">Original Source Photograph</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-vc-zoom="${assetUrl('/assets/vermicompost/original-source-photo.jpg')}"
                data-vc-zoom-title="Original Source Photograph — Vermicompost Unit & Bengali Information Board"
                data-vc-zoom-cap="Unmodified field photograph of the WBADMIP shaded vermicompost production tank and painted Bengali board listing eight benefits."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/vermicompost/original-source-photo.jpg')}"
                alt="Original photograph showing the vermicompost production shed and Bengali information board listing eight benefits"
                class="ms-clickable-img"
                data-vc-zoom="${assetUrl('/assets/vermicompost/original-source-photo.jpg')}"
                data-vc-zoom-title="Original Source Photograph — Vermicompost Unit & Bengali Information Board"
                data-vc-zoom-cap="Unmodified field photograph of the WBADMIP shaded vermicompost production tank and painted Bengali board listing eight benefits."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Unmodified original field photograph showing the shaded vermicompost tank and Bengali board (<strong><span lang="bn">কেঁচো সারের উপকারিতা</span></strong>, Library Record: <em>Benefits of Vermicompost</em>).
            </figcaption>
          </figure>

          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Supporting Explanatory Visual</span>
                <h2 class="ms-visual-card__title">Understanding the Benefits of Vermicompost</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-vc-zoom="${assetUrl('/assets/vermicompost/vermicompost-explanatory-infographic.png')}"
                data-vc-zoom-title="Understanding the Benefits of Vermicompost — Bilingual Infographic"
                data-vc-zoom-cap="Supporting explanatory infographic illustrating all eight benefits and the three-stage vermicompost production overview."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/vermicompost/vermicompost-explanatory-infographic.png')}"
                alt="Explanatory infographic detailing eight benefits of vermicompost and the production cycle in English and Bengali"
                class="ms-clickable-img"
                data-vc-zoom="${assetUrl('/assets/vermicompost/vermicompost-explanatory-infographic.png')}"
                data-vc-zoom-title="Understanding the Benefits of Vermicompost — Bilingual Infographic"
                data-vc-zoom-cap="Supporting explanatory infographic illustrating all eight benefits and the three-stage vermicompost production overview."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English and Bengali visual guide illustrating the eight soil-and-crop benefits alongside the general production stages. Click either image to inspect at full resolution.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- Introduction -->
      <section class="ms-section" id="vc-introduction">
        <h2 class="ms-section__heading">Introduction</h2>
        <div class="ms-intro-card">
          <p>
            <strong>Vermicompost is an organic soil amendment produced through the decomposition of biodegradable organic materials with the help of earthworms and microorganisms.</strong>
          </p>
          <p>
            It contributes organic matter and nutrients to soil and can support improved soil structure, moisture management and plant growth.
          </p>
          <p>
            This guide explains the benefits of vermicompost presented in the original Bengali educational material and describes how it can contribute to sustainable soil management and agricultural practices.
          </p>
        </div>
      </section>

      <!-- Eight Benefits -->
      <section class="ms-section" id="vc-benefits">
        <h2 class="ms-section__heading">Eight Benefits of Vermicompost</h2>
        <div class="ms-toc-strip" aria-label="Jump to vermicompost benefit">
          ${VERMICOMPOST_BENEFITS.map(
            (b) => `
            <a href="#${escapeHtml(b.anchor)}" class="ms-toc-pill vc-toc-pill" data-vc-scroll="${escapeHtml(b.anchor)}">
              <span>${escapeHtml(b.num)}</span>
              <span>${escapeHtml(b.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${VERMICOMPOST_BENEFITS.map(
            (b) => `
            <article class="ms-activity-card" id="${escapeHtml(b.anchor)}">
              <header class="ms-activity-card__header">
                <span class="ms-activity-num vc-num">${escapeHtml(b.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title vc-benefit-title">${escapeHtml(b.num)}. ${escapeHtml(b.title)}</h3>
                  <div class="ms-activity-card__bn" lang="bn">Original Source Point: ${escapeHtml(b.bengaliSource)}</div>
                </div>
              </header>

              <div class="ms-activity-grid vc-grid">
                <div class="ms-subblock">
                  <h4>What Does It Mean?</h4>
                  <p>${escapeHtml(b.whatItMeans)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>How Does Vermicompost Contribute?</h4>
                  <p>${escapeHtml(b.howContributes)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>Why Is It Important for Farmers?</h4>
                  <p>${escapeHtml(b.whyMattersFarmers)}</p>
                </div>
                <div class="ms-subblock">
                  <h4>Practical Considerations &amp; Expected Benefits</h4>
                  <p><strong>Practical Application:</strong> ${escapeHtml(b.practicalConsiderations)}</p>
                  <p style="margin-top:0.4rem;"><strong>Expected Benefits:</strong> ${escapeHtml(b.expectedBenefits)}</p>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- How Vermicompost Is Produced -->
      <section class="ms-section" id="vc-production">
        <h2 class="ms-section__heading">How Vermicompost Is Produced</h2>
        <p class="ms-section__lead">
          The seven steps below describe the <strong>general educational production process</strong>. For specific bed dimensions, moisture precautions, and district training standards, consult WBADMIP’s official technical guide (linked below).
        </p>
        <div class="vc-steps-grid">
          ${PRODUCTION_STEPS.map(
            (st) => `
            <div class="vc-step-card">
              <span class="vc-step-num">Step ${escapeHtml(st.step)}</span>
              <h4>${escapeHtml(st.title)}</h4>
              <p>${escapeHtml(st.detail)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- Practical Farm Application & Important Considerations -->
      <section class="ms-section" id="vc-application">
        <div class="vc-two-col">
          <div class="vc-info-panel">
            <h2 class="ms-section__heading" style="margin-top:0;">Practical Farm Application</h2>
            <ul>
              ${APPLICATION_POINTS.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>
          </div>
          <div class="vc-caution-panel">
            <h2 class="ms-section__heading" style="margin-top:0;">Important Considerations</h2>
            <ul>
              ${IMPORTANT_CONSIDERATIONS.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- Related Verified Resources & Future Integration -->
      <section class="ms-section" id="vc-resources">
        <h2 class="ms-section__heading">Related Knowledge Resources &amp; Future Integration</h2>
        <div class="ms-resources-columns" style="margin-bottom:0.9rem;">
          <div class="ms-res-box">
            <h3>Verified Agriculture &amp; Vermicompost Documents</h3>
            <div class="ms-related-chips">
              ${VERIFIED_VERMICOMPOST_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-vc-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Verified Agronomy &amp; Cultivation Videos</h3>
            <div class="ms-related-chips">
              ${VERIFIED_VERMICOMPOST_VIDEOS.map(
                (v) => `
                <a href="/media/youtube/${encodeURIComponent(v.id)}" class="ms-resource-chip ms-resource-chip--video" data-vc-vid="${escapeHtml(v.id)}">
                  <span class="badge badge--topic">YouTube Video</span>
                  <span>${escapeHtml(v.title)}</span>
                </a>
              `
              ).join('')}
            </div>
          </div>
        </div>

        <div class="wt-future-box">
          <h3>Prepared Sections for Future Additions</h3>
          <div class="wt-future-grid">
            <div class="wt-future-item">
              <strong>Bengali &amp; English Audio Narration</strong>
              <span>Placeholder prepared for future verified farmer-friendly voice explanations (not implemented yet).</span>
            </div>
            <div class="wt-future-item">
              <strong>Vermicompost Production Photos &amp; Videos</strong>
              <span>Ready to link step-by-step demonstration photos and district field training clips.</span>
            </div>
            <div class="wt-future-item">
              <strong>Farmer Experiences &amp; Success Stories</strong>
              <span>Ready to connect verified WUA vermicompost adoption stories from the Project Blog and library.</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-vc-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-vc-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-vc-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openVermicompostLightbox(
        el.getAttribute('data-vc-zoom'),
        el.getAttribute('data-vc-zoom-title'),
        el.getAttribute('data-vc-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-vc-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-vc-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-vc-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-vc-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-vc-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-vc-vid'));
    });
  });
}
