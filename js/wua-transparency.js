/**
 * WBADMIP Illustrated Knowledge Resource — Transparency in Water User Associations
 * ---------------------------------------------------------------------------------
 * Preserves the original Bengali illustration (স্বচ্ছতার ১০ দিক — স্বচ্ছ জল ব্যবহারকারী
 * সমিতি, WBADMIP DPMU Murshidabad, record wbadmip-photo-007) alongside a clean,
 * selectable English explanatory infographic and detailed practical sections.
 *
 * Strictly adheres to the ten original transparency practices without introducing
 * any unrelated 10-day programme, invented rules, or AI/audio features.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';

const TRANSPARENCY_PRACTICES = [
  {
    num: '01',
    anchor: 'wt-prac-01',
    title: 'Regular Monthly Meetings',
    bengaliSource: 'নিয়মিত মাসিক সভার আয়োজন, সকলের অংশগ্রহণ সুনিশ্চিত করা।',
    infographicSummary: 'Organise regular monthly WUA meetings and ensure open member participation.',
    whatItMeans:
      'Holding a predictable monthly meeting where general members, office-bearers, and sub-group representatives sit together to review scheme status, upcoming seasonal tasks, and member concerns.',
    howPractised: [
      'Fix a recurring monthly date, time, and accessible village meeting spot known to all members in advance.',
      'Encourage inclusive attendance across head-end, middle-reach, and tail-end farmers as well as women members.',
      'Follow a simple open agenda covering irrigation schedules, maintenance updates, receipts/expenses, and member questions.',
      'Record key decisions clearly in the meeting proceedings register.',
    ],
    whyItMatters:
      'When meetings happen regularly and openly, rumours decrease and members hear facts first-hand rather than relying on informal hearsay.',
    expectedBenefit:
      'Stronger shared ownership, timely resolution of field-level irrigation issues, and steadier member attendance across seasons.',
  },
  {
    num: '02',
    anchor: 'wt-prac-02',
    title: 'Participatory Annual Planning',
    bengaliSource: 'সকলের অংশগ্রহণের মাধ্যমে বার্ষিক পরিকল্পনা রচনা ও রূপায়ণ।',
    infographicSummary: 'Prepare and carry out the annual WUA work and crop plan with collective member input.',
    whatItMeans:
      'Drafting and carrying out the association’s yearly agricultural, irrigation, fishery, and maintenance plan jointly with members instead of deciding behind closed doors.',
    howPractised: [
      'Review the previous year’s water availability, cropping pattern, and scheme upkeep needs in a general discussion.',
      'Invite practical suggestions from member households on upcoming Kharif, Rabi, and Pre-Kharif crop priorities and repairs.',
      'Note prioritised activities, estimated responsibilities, and seasonal timelines in the annual work plan.',
      'Track implementation progress periodically during monthly meetings.',
    ],
    whyItMatters:
      'Members are far more willing to follow water turns, contribute labour or fees, and protect community structures when they helped shape the yearly plan.',
    expectedBenefit:
      'More realistic seasonal schedules, alignment between crop water needs and scheme capacity, and broader consensus during implementation.',
  },
  {
    num: '03',
    anchor: 'wt-prac-03',
    title: 'Public Display of Important Information',
    bengaliSource: 'দেওয়াল লিখনের মাধ্যমে সমিতির সমস্ত প্রয়োজনীয় তথ্য জানানোর ব্যবস্থা।',
    infographicSummary: 'Use wall writing and public notice boards so every villager can read core association details.',
    whatItMeans:
      'Presenting essential association details—such as WUA name, office-bearer list, activity or pond details, planned work, estimated budgets, and water-rate notices—on visible community walls or notice boards.',
    howPractised: [
      'Paint neat, legible wall writings (dewal likhan) or maintain an outdoor weather-safe display board near the pump house, scheme site, or WUA office.',
      'Show clear details of ongoing works (scheme name, work description, area/unit, estimated cost, and expected timeline) as seen on the source illustration.',
      'Update key notices whenever committees change, new seasonal activities begin, or annual summaries are finalised.',
    ],
    whyItMatters:
      'Publicly visible information ensures transparency even for members who could not attend a meeting or who prefer reading notices while passing through the village.',
    expectedBenefit:
      'Open community visibility, reduced misunderstandings about scheme budgets or work scope, and easy reference for visiting reviewers and members alike.',
  },
  {
    num: '04',
    anchor: 'wt-prac-04',
    title: 'Clear Distribution of Responsibilities',
    bengaliSource: 'সদস্যদের মধ্যে দায়িত্ব বণ্টন ও রূপায়ণ ও তদারকি (উপদল ভিত্তিক)।',
    infographicSummary: 'Delegate work and supervision across members through focused sub-committees (upadal).',
    whatItMeans:
      'Sharing operational duties, execution, and monitoring among members through organised sub-groups (upadal) rather than leaving every task on one or two individuals.',
    howPractised: [
      'Form small activity-based sub-groups—for example covering water distribution, minor repairs, agriculture support, fishery care, or recordkeeping.',
      'Define clearly what each sub-group looks after and who coordinates updates back to the monthly meeting.',
      'Encourage shared supervision (tadarki) so members support one another in carrying out agreed tasks fairly.',
    ],
    whyItMatters:
      'Distributing roles builds broader leadership capability inside the WUA, reduces burnout on office-bearers, and creates natural mutual checks.',
    expectedBenefit:
      'Faster completion of field tasks, stronger practical skills among wider members, and less concentration of control in a single hand.',
  },
  {
    num: '05',
    anchor: 'wt-prac-05',
    title: 'Transparent Financial Transactions',
    bengaliSource: 'সমস্ত আর্থিক লেনদেন ব্যাঙ্কের মাধ্যমে করা; জল পরিষেবা মূল্য সহ অন্যান্য আদায়ের রসিদ সদস্যদের প্রদান।',
    infographicSummary: 'Route funds through bank accounts and issue proper receipts for water service charges and fees.',
    whatItMeans:
      'Conducting association financial transactions through the WUA bank account and promptly issuing written receipts to members whenever water service charges or other contributions are collected.',
    howPractised: [
      'Deposit collected service fees, membership dues, or grants into the association’s official bank account without keeping prolonged cash-in-hand.',
      'Process payments above petty cash through verifiable banking channels signed by authorised signatories as per association norms.',
      'Give a dated printed/numbered receipt immediately to every member paying irrigation water charges or other collections.',
    ],
    whyItMatters:
      'Clear banking trails and immediate member receipts protect both paying farmers and office-bearers from confusion or disputes over whether payments were received.',
    expectedBenefit:
      'Higher member confidence when paying user charges, verifiable bank statements for audit, and safer protection of WUA funds.',
  },
  {
    num: '06',
    anchor: 'wt-prac-06',
    title: 'Regular Updates Through WhatsApp Groups',
    bengaliSource: 'WhatsApp Group-এর মাধ্যমে নিয়মিত তথ্য আদান প্রদান।',
    infographicSummary: 'Maintain an active WUA WhatsApp group to share notices, photos, and timely field alerts.',
    whatItMeans:
      'Using an official WUA WhatsApp group as an accessible everyday channel to circulate meeting reminders, irrigation schedules, training notices, and photos of field activities.',
    howPractised: [
      'Add willing members and household representatives to a dedicated WUA information group with polite, topic-focused posting guidelines.',
      'Share clear voice or text updates about pump operation timings, canal maintenance schedules, or meeting dates.',
      'Post photographs of completed repairs, demonstration plots, or notice sheets so busy farmers stay connected in real time.',
    ],
    whyItMatters:
      'Instant group messaging reaches scattered fields and households quickly when weather shifts, water schedules change, or urgent repairs are needed.',
    expectedBenefit:
      'Faster coordination between operators and farmers, stronger peer engagement, and fewer missed meetings or irrigation turns.',
  },
  {
    num: '07',
    anchor: 'wt-prac-07',
    title: 'Updated Cashbooks and Registers',
    bengaliSource: 'ক্যাশবুক সহ অন্যান্য খাতাপত্র হালনাগাদ (নিয়মিত নবীকরণ সহ)।',
    infographicSummary: 'Keep cashbooks, logbooks, registers, and periodic renewals accurate and up to date.',
    whatItMeans:
      'Maintaining complete, legible, and current financial cashbooks, receipt books, member registers, pump logbooks, and renewal records on an ongoing basis.',
    howPractised: [
      'Enter every receipt, bank deposit, and expenditure item promptly in the cashbook with supporting bills or vouchers.',
      'Keep key non-financial books—such as attendance registers, minute books, asset registers, and irrigation logbooks—neat and verifiable.',
      'Track annual society/association registration renewal checklists in advance so documentation remains active.',
    ],
    whyItMatters:
      'Memory fades quickly over cropping seasons; disciplined written registers provide an objective record that survives leadership transitions.',
    expectedBenefit:
      'Smooth readiness for monthly reviews and annual audits, fewer ledger discrepancies, and institutional continuity across committee terms.',
  },
  {
    num: '08',
    anchor: 'wt-prac-08',
    title: 'Disclosure of Meeting, Expenditure and Activity Information',
    bengaliSource: 'মাসিক সভায় আয়-ব্যয় সহ অন্যান্য কাজের তথ্য পরিবেশন।',
    infographicSummary: 'Present income, expenditure, and completed activity reports openly during monthly meetings.',
    whatItMeans:
      'Deliberately presenting the month’s income, expenses, remaining balance, and work progress aloud for open member review at every monthly meeting.',
    howPractised: [
      'Prepare a simple one-page monthly summary of receipts, category-wise expenses, and bank balance before the meeting.',
      'Read out the figures clearly in local language during the monthly meeting and invite member questions or clarifications.',
      'Share updates on physical activities—such as repairs completed, training attended, or pond/crop interventions—alongside financial figures.',
    ],
    whyItMatters:
      'Even well-kept registers do not build trust if they stay closed inside a cupboard; open presentation at monthly meetings turns records into shared accountability.',
    expectedBenefit:
      'Fewer financial misunderstandings, constructive questioning in open forums, and stronger confidence in committee stewardship.',
  },
  {
    num: '09',
    anchor: 'wt-prac-09',
    title: 'Annual Audit Reporting and Public Communication',
    bengaliSource: 'বার্ষিক সাধারণ সভায় অডিট রিপোর্ট পেশ এবং প্রচারপত্র বিলি।',
    infographicSummary: 'Present the audited annual report at the Annual General Meeting (AGM) and share summary leaflets.',
    whatItMeans:
      'Completing annual audit verification, presenting the audited financial and activity report before members at the Annual General Meeting (AGM), and distributing concise printed leaflets.',
    howPractised: [
      'Compile complete annual accounts and registers in time for independent audit review as applicable.',
      'Place the audit findings and yearly activity overview openly before the full membership at the Annual General Meeting.',
      'Distribute short, easy-to-read summary leaflets or information sheets (pracharpotra) so every member household receives a written copy.',
    ],
    whyItMatters:
      'Formal annual presentation backed by distributed summary leaflets gives every member a clear annual scorecard of how community funds and assets were handled.',
    expectedBenefit:
      'Stronger institutional credibility with both farmers and partner departments, transparent annual closure, and documented lessons for the coming year.',
  },
  {
    num: '10',
    anchor: 'wt-prac-10',
    title: 'Sharing Financial and Other Updates Through Mobile Messages',
    bengaliSource: 'মোবাইলে মেসেজের মাধ্যমে আর্থিক ও অন্যান্য তথ্য সরবরাহ।',
    infographicSummary: 'Send direct mobile SMS/messages covering balances, fee receipts, and key notices to members.',
    whatItMeans:
      'Using simple mobile phone messages (SMS or direct text alerts) to share financial summaries, water-charge confirmations, or meeting alerts directly with beneficiaries—even those without smartphones.',
    howPractised: [
      'Maintain an updated contact register of member phone numbers alongside household names.',
      'Send brief, clear mobile messages confirming key financial milestones, bank balance updates, or individual payment/schedule alerts.',
      'Combine smartphone group alerts (#06) with basic SMS/phone outreach so feature-phone users are never left behind.',
    ],
    whyItMatters:
      'Not every farmer uses WhatsApp or attends every gathering; plain mobile messaging closes the communication gap across literacy and device divides.',
    expectedBenefit:
      'More inclusive member reach, timely confirmation of financial and operational updates, and wider everyday trust.',
  },
];

const WHY_TRANSPARENCY_POINTS = [
  {
    title: 'Trust Among WUA Members',
    desc: 'Open records, visible notices, and bank-linked transactions help reduce suspicion and build day-to-day confidence among farmers.',
  },
  {
    title: 'Better Participation in Meetings',
    desc: 'Predictable monthly meetings and participatory annual planning encourage wider households to attend and voice field priorities.',
  },
  {
    title: 'Informed Decision-Making',
    desc: 'When expenditure, water status, and work updates are disclosed regularly, members can make practical collective choices based on real figures.',
  },
  {
    title: 'Clear Responsibility Allocation',
    desc: 'Sub-group duty sharing prevents overload on a few individuals and clarifies who executes and monitors each activity.',
  },
  {
    title: 'Better Financial Accountability',
    desc: 'Routing money through banks, issuing receipts, and reviewing audit reports at AGMs safeguard community water funds.',
  },
  {
    title: 'Improved Recordkeeping',
    desc: 'Regular updating of cashbooks, registers, and renewal records preserves institutional memory across committee changes.',
  },
  {
    title: 'Effective Communication',
    desc: 'Combining wall writing, printed leaflets, WhatsApp updates, and basic mobile messages ensures messages reach every type of phone user.',
  },
  {
    title: 'Stronger Institutional Management',
    desc: 'Together, disciplined administration and open communication help a WUA mature into a reliable, self-sustaining community institution.',
  },
];

const CONNECTED_FRAMEWORK = [
  {
    from: '01 Meetings & 02 Annual Planning',
    to: 'Participation & Shared Priorities',
    desc: 'Regular monthly meetings create the open space where members join participatory annual planning and set shared yearly priorities together.',
  },
  {
    from: '03 Public Information & 04 Sub-Group Roles',
    to: 'Visible Action & Implementation',
    desc: 'Wall writing makes key goals and budgets visible to everyone while clear responsibility distribution helps sub-groups carry out and monitor tasks.',
  },
  {
    from: '05 Banking/Receipts & 07 Updated Registers',
    to: 'Verifiable Financial Accountability',
    desc: 'Bank-based transactions and member receipts feed directly into updated cashbooks and registers, keeping financial records reliable.',
  },
  {
    from: '06 WhatsApp & 10 Mobile Messages',
    to: 'Inclusive Member Updates',
    desc: 'Both smartphone groups and plain mobile text alerts keep members informed between meetings about schedules, receipts, and notices.',
  },
  {
    from: '08 Monthly Disclosure & 09 Annual Audits',
    to: 'Continuous Institutional Oversight',
    desc: 'Monthly income-expenditure disclosure and AGM audit reporting with summary leaflets close the feedback loop and reinforce long-term oversight.',
  },
];

const VERIFIED_RELATED_DOCS = [
  { legacy: 'wbadmip-photo-007', fallbackTitle: 'WUA Operational Practices – 10 Key Points (Original Poster)' },
  { legacy: 'wbadmip-doc-001', fallbackTitle: 'WUA Training Manual (Version-I, May 2025)' },
  { legacy: 'wbadmip-doc-003', fallbackTitle: 'WUA Audit & Registration Renewal Guidelines (Malda)' },
  { legacy: 'wbadmip-doc-004', fallbackTitle: 'WUA Monthly Progress Report Format (Malda)' },
  { legacy: 'wbadmip-doc-005', fallbackTitle: 'Characteristics of a Strong Water User Association (Malda)' },
  { legacy: 'wbadmip-doc-007', fallbackTitle: 'Water User Association – Institutional Umbrella & 20 Characteristics' },
  { legacy: 'wbadmip-photo-002', fallbackTitle: 'What is a Water User Association?' },
  { legacy: 'wbadmip-photo-003', fallbackTitle: 'WUA Corpus Fund Development' },
];

const VERIFIED_RELATED_VIDEOS = [
  { id: 'j3k9qW3YCMI', title: 'Durlavpur Water User Association, 2nd Prize Winner, National Water Awards' },
  { id: 'WTvrG-hWXkY', title: 'Admi katha 2023' },
  { id: 'Ewe7azYksFA', title: 'Dr Yorro Sidibe, World Bank on WBADMIP Project' },
];

function openSourceLightbox(src, title, caption, actions) {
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
      <button type="button" class="btn btn--primary" id="wt-lb-close">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#wt-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export function renderWuaTransparencyArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docsByLegacy = Object.fromEntries(
    docs.map((d) => [d.legacyId || d.legacy_id || d.id, d])
  );

  const leftPractices = TRANSPARENCY_PRACTICES.slice(0, 5);
  const rightPractices = TRANSPARENCY_PRACTICES.slice(5, 10);

  containerEl.innerHTML = `
    <article class="ms-article wt-article">
      <!-- Top Breadcrumb -->
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-wt-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#library" data-wt-hash="#library">Knowledge Library</a>
          <span aria-hidden="true">/</span>
          <span>Transparency in Water User Associations</span>
        </nav>
        <div class="ms-meta-text">Source Credit: WBADMIP &bull; DPMU Murshidabad</div>
      </div>

      <!-- Hero Title Block -->
      <header class="ms-hero">
        <div class="ms-hero__badges">
          <span class="badge badge--topic">Category: WUA &amp; Community Development</span>
          <span class="badge badge--ftype">Content Type: Illustrated Knowledge Resource</span>
          <span class="badge badge--lang">Language: English (with original Bengali source preserved)</span>
        </div>
        <h1 class="ms-hero__title">Transparency in Water User Associations</h1>
        <p class="ms-hero__subtitle">Ten Practices for Strengthening Accountability, Participation and Financial Transparency</p>
        <p class="ms-hero__bn" lang="bn">স্বচ্ছতার ১০ দিক &mdash; স্বচ্ছ জল ব্যবহারকারী সমিতি (WBADMIP, DPMU Murshidabad)</p>
      </header>

      <!-- 1. VISUAL SOURCE & EXPLANATORY INFOGRAPHIC AT THE START -->
      <section class="ms-section" id="wt-visuals">
        <div class="ms-visual-pair-grid">
          <figure class="ms-visual-card">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Primary Bengali Source</span>
                <h2 class="ms-visual-card__title">Original Source Illustration</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-wt-zoom="${assetUrl('/assets/wua-transparency/original-source-illustration.jpg')}"
                data-wt-zoom-title="Original Source Illustration — স্বচ্ছতার ১০ দিক (Clean & Transparent WUA)"
                data-wt-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration presenting the ten transparency practices around a Clean Water User Association."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-transparency/original-source-illustration.jpg')}"
                alt="Original Bengali illustration titled Swachchatar 10 Dik showing ten practices for a Clean and Transparent Water User Association"
                class="ms-clickable-img"
                data-wt-zoom="${assetUrl('/assets/wua-transparency/original-source-illustration.jpg')}"
                data-wt-zoom-title="Original Source Illustration — স্বচ্ছতার ১০ দিক (Clean & Transparent WUA)"
                data-wt-zoom-cap="Unmodified original WBADMIP DPMU Murshidabad Bengali illustration presenting the ten transparency practices around a Clean Water User Association."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Preserved unchanged from the official Bengali illustration (<strong><span lang="bn">স্বচ্ছতার ১০ দিক &mdash; স্বচ্ছ জল ব্যবহারকারী সমিতি</span></strong>, WBADMIP DPMU Murshidabad).
            </figcaption>
          </figure>

          <figure class="ms-visual-card" id="wt-english-infographic">
            <div class="ms-visual-card__header">
              <div>
                <span class="ms-visual-kicker">Supporting Visual Guide</span>
                <h2 class="ms-visual-card__title">Structured Visual Explanation &mdash; Clean &amp; Transparent WUA</h2>
              </div>
              <button
                type="button"
                class="btn btn--secondary btn--sm"
                data-wt-zoom="${assetUrl('/assets/wua-transparency/transparency-explanatory-infographic.png')}"
                data-wt-zoom-title="Structured Visual Explanation — Clean & Transparent WUA"
                data-wt-zoom-cap="Supporting visual summary presenting key WUA governance, financial clarity, recordkeeping, and communication practices."
              >View Full Size</button>
            </div>
            <div class="ms-visual-card__media">
              <img
                src="${assetUrl('/assets/wua-transparency/transparency-explanatory-infographic.png')}"
                alt="Supporting bilingual infographic illustrating Clean and Transparent Water User Association governance, financial clarity, and communication practices"
                class="ms-clickable-img"
                data-wt-zoom="${assetUrl('/assets/wua-transparency/transparency-explanatory-infographic.png')}"
                data-wt-zoom-title="Structured Visual Explanation — Clean & Transparent WUA"
                data-wt-zoom-cap="Supporting visual summary presenting key WUA governance, financial clarity, recordkeeping, and communication practices."
              >
            </div>
            <figcaption class="ms-visual-card__caption">
              Supporting English and Bengali visual guide highlighting WUA governance, recordkeeping, and digital communication practices. Note: The authoritative ten ongoing operational transparency practices are detailed in full English text below (independent of any 10-day timeline framing). Click either photo to open full size.
            </figcaption>
          </figure>
        </div>
      </section>

      <!-- 2. Introduction -->
      <section class="ms-section" id="wt-introduction">
        <h2 class="ms-section__heading">Introduction</h2>
        <div class="ms-intro-card">
          <p>
            <strong>Transparency is essential for building trust, participation and accountability within a Water User Association (WUA).</strong>
          </p>
          <p>
            A transparent WUA keeps its members informed about meetings, decisions, responsibilities, financial transactions, records and project activities.
          </p>
          <p>
            The ten practices presented in this illustration highlight practical ways to improve communication, strengthen institutional management and ensure that members remain informed and involved in the functioning of their association.
          </p>
        </div>
      </section>

      <!-- 3. All Ten Practices -->
      <section class="ms-section" id="wt-practices">
        <h2 class="ms-section__heading">Detailed Guide to All Ten Transparency Practices</h2>

        <div class="ms-toc-strip" aria-label="Jump to transparency practice">
          ${TRANSPARENCY_PRACTICES.map(
            (p) => `
            <a href="#${escapeHtml(p.anchor)}" class="ms-toc-pill" data-wt-scroll="${escapeHtml(p.anchor)}">
              <span>${escapeHtml(p.num)}</span>
              <span>${escapeHtml(p.title)}</span>
            </a>
          `
          ).join('')}
        </div>

        <div class="ms-activities-list">
          ${TRANSPARENCY_PRACTICES.map(
            (p) => `
            <article class="ms-activity-card" id="${escapeHtml(p.anchor)}">
              <header class="ms-activity-card__header">
                <span class="ms-activity-num">${escapeHtml(p.num)}</span>
                <div>
                  <h3 class="ms-activity-card__title wt-activity-heading">${escapeHtml(p.num)}. ${escapeHtml(p.title)}</h3>
                  <div class="ms-activity-card__bn" lang="bn">Original Source Point: ${escapeHtml(p.bengaliSource)}</div>
                </div>
              </header>

              <div class="ms-activity-grid">
                <div class="ms-subblock">
                  <h4>What It Means</h4>
                  <p>${escapeHtml(p.whatItMeans)}</p>
                </div>

                <div class="ms-subblock">
                  <h4>How It Can Be Practised</h4>
                  <ul>
                    ${p.howPractised.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                  </ul>
                </div>

                <div class="ms-subblock">
                  <h4>Why It Matters</h4>
                  <p>${escapeHtml(p.whyItMatters)}</p>
                </div>

                <div class="ms-subblock">
                  <h4>Expected Benefit</h4>
                  <p>${escapeHtml(p.expectedBenefit)}</p>
                </div>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- 4. Why Transparency Matters -->
      <section class="ms-section" id="wt-why-matters">
        <div class="ms-outcomes-panel">
          <h2 class="ms-section__heading" style="margin-top:0;">Why Transparency Matters</h2>
          <p class="ms-outcomes-panel__disclaimer">
            The points below describe the intended institutional benefits of practising open governance within a Water User Association. They represent expected organisational improvements rather than uniform verified project outcomes across all schemes.
          </p>
          <div class="ms-outcomes-grid wt-benefits-grid">
            ${WHY_TRANSPARENCY_POINTS.map(
              (item) => `
              <div class="ms-outcome-item">
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.desc)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- 5. How These Practices Connect -->
      <section class="ms-section" id="wt-how-connect">
        <h2 class="ms-section__heading">How These Practices Connect</h2>
        <p class="ms-section__lead">
          Rather than working as disconnected checklists, the ten practices form an <strong>interconnected transparency framework</strong> where regular communication, participatory planning, clean financial routines, and public accountability reinforce one another:
        </p>
        <div class="ms-synergy-grid">
          ${CONNECTED_FRAMEWORK.map(
            (link) => `
            <div class="ms-synergy-card">
              <div class="ms-synergy-card__pair">${escapeHtml(link.from)} &rarr; ${escapeHtml(link.to)}</div>
              <p>${escapeHtml(link.desc)}</p>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- 6. Verified Resources & Future Resource Support -->
      <section class="ms-section" id="wt-resources">
        <h2 class="ms-section__heading">Related Knowledge Resources &amp; Future Support</h2>

        <div class="ms-resources-columns" style="margin-bottom:0.95rem;">
          <div class="ms-res-box">
            <h3>Verified WUA Manuals, Posters &amp; Formats</h3>
            <div class="ms-related-chips">
              ${VERIFIED_RELATED_DOCS.map((item) => {
                const found = docsByLegacy[item.legacy];
                if (!found) return '';
                return `
                  <a href="/#document/${encodeURIComponent(found.id)}" class="ms-resource-chip" data-wt-doc="${escapeHtml(found.id)}">
                    <span class="badge badge--ftype">${escapeHtml(found.fileType || 'Doc')}</span>
                    <span>${escapeHtml(found.title)}</span>
                  </a>
                `;
              }).join('')}
            </div>
          </div>

          <div class="ms-res-box">
            <h3>Relevant Official ADMI Project Videos</h3>
            <div class="ms-related-chips">
              ${VERIFIED_RELATED_VIDEOS.map(
                (v) => `
                <a href="/media/youtube/${encodeURIComponent(v.id)}" class="ms-resource-chip ms-resource-chip--video" data-wt-vid="${escapeHtml(v.id)}">
                  <span class="badge badge--topic">YouTube Video</span>
                  <span>${escapeHtml(v.title)}</span>
                </a>
              `
              ).join('')}
            </div>
          </div>
        </div>

        <div class="wt-future-box">
          <h3>Prepared Sections for Future Resource Additions</h3>
          <div class="wt-future-grid">
            <div class="wt-future-item">
              <strong>Bengali &amp; English Audio Narration</strong>
              <span>Placeholder ready for future verified human voiceovers (not implemented in this phase).</span>
            </div>
            <div class="wt-future-item">
              <strong>Downloadable Educational Booklet</strong>
              <span>Prepared slot for future printable English/Bengali WUA handout PDFs alongside the original source image download.</span>
            </div>
            <div class="wt-future-item">
              <strong>Field Demonstration Photographs</strong>
              <span>Compatible with linking future district WUA wall-writing, register, and AGM photographs from the Media Gallery.</span>
            </div>
          </div>
        </div>
      </section>
    </article>
  `;

  containerEl.querySelectorAll('[data-wt-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const targetHash = a.getAttribute('data-wt-hash');
      if (targetHash === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-wt-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openSourceLightbox(
        btn.getAttribute('data-wt-zoom'),
        btn.getAttribute('data-wt-zoom-title'),
        btn.getAttribute('data-wt-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-wt-scroll]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(link.getAttribute('data-wt-scroll'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  containerEl.querySelectorAll('[data-wt-doc]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-wt-doc');
      if (typeof actions.navigateToDocument === 'function') { actions.navigateToDocument(docId); }
    });
  });

  containerEl.querySelectorAll('[data-wt-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-wt-vid'));
    });
  });
}
