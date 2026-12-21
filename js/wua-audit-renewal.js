/**
 * Institutional Compliance Guide — WUA Audit & Registration Renewal Guidelines (Malda)
 * -----------------------------------------------------------------------------------
 * Grounded directly in the official DPMU Malda Bengali leaflet:
 *   "Malda_WUA_Audit & Renewal_Leaflet.pdf" (WRI&DD, DPMU Madhabnagar, Malda —
 *   Adarshi / WBADMIP, portal record wbadmip-doc-003)
 * and paired with the user's "WUA Renewal Compliance Infographic.png".
 *
 * Preserves exact Bengali terms, document list (a)-(f), West Bengal eDistrict 2.0 / IFMS
 * workflow, and Rs. 25 / Rs. 1,000 late-fee note from the Malda leaflet with explicit notice
 * that fees and portal instructions must be verified against current official rules.
 */

import { assetUrl } from './config.js';
import { escapeHtml } from './filters.js';
import { mountDocumentViewer } from './viewer.js';

const COMPLIANCE_STAGES = [
  {
    step: '1',
    title: 'Annual Financial Audit',
    bn: 'বার্ষিক আয়-ব্যয়ের হিসাব নিরীক্ষা (অডিট)',
    desc: 'After every financial year (1 April – 31 March), have the WUA’s annual income, expenditure, and accounts audited by a Registered Chartered Accountant (CA) selected by the association.',
    bullets: [
      'Bank passbook in the association’s name',
      'Receipt book, Cash book, and Resolution register',
      'Asset register and supporting payment voucher files',
    ],
  },
  {
    step: '2',
    title: 'Audit Certificate & UDIN Preservation',
    bn: 'অডিট সার্টিফিকেট ও UDIN শংসাপত্র সংরক্ষণ',
    desc: 'Obtain the Annual Income & Expenditure Certificate along with the Chartered Accountant’s Unique Document Identification Number (UDIN) certificate—duly stamped, signed, and dated.',
    bullets: [
      'Verify CA registration number, official stamp, date, and signature',
      'File every year’s Audit Report + UDIN Certificate securely in the WUA office',
    ],
  },
  {
    step: '3',
    title: 'Annual Report Publication & AGM',
    bn: 'বার্ষিক প্রতিবেদন ও বার্ষিক সাধারণ সভা (AGM)',
    desc: 'The President, Secretary, and Treasurer prepare a written Annual Report covering the past year’s activities, next year’s plan, and estimated budget. Within one month of publishing the audit and report, convene the Annual General Meeting (AGM).',
    bullets: [
      'Elect Managing Committee members, office bearers, and auditor for the new year',
      'Record detailed resolutions, attendance, and member signatures in the AGM minutes register',
    ],
  },
  {
    step: '4',
    title: 'Prepare Six Mandatory Renewal Documents',
    bn: 'অনলাইন পুনর্নবীকরণের জন্য ৬টি আবশ্যিক নথি প্রস্তুতি',
    desc: 'Assemble the complete scanned document set required for society registration renewal under the West Bengal Societies Registration Act, 1961 before logging into the portal:',
    bullets: [
      '(a) Signed Annual Audit Certificate + UDIN (sealed and signed by President & Secretary)',
      '(b) Signed Written Annual Report (sealed and signed by President & Secretary)',
      '(c) Written AGM Minutes Register with member signatures, date, and President’s seal/signature',
      '(d) New Managing Committee list on WUA letterhead (role, occupation, address, all member signatures, Secretary seal/signature)',
      '(e) Duly filled Form VI on WUA letterhead (signed & sealed by President & Secretary)',
      '(f) Copy of the existing WUA Registration Certificate',
    ],
  },
  {
    step: '5',
    title: 'Online Submission via WB eDistrict 2.0 & IFMS',
    bn: 'West Bengal eDistrict 2.0 ও IFMS পোর্টালে জমা ও সার্টিফিকেট ডাউনলোড',
    desc: 'Upload all prepared papers accurately on the official West Bengal eDistrict 2.0 government portal following official instructions.',
    bullets: [
      'Track SMS status updates after online submission',
      'When fee payment is prompted, complete payment via the IFMS portal',
      'Leaflet note: renewed registration certificate becomes downloadable within 2 days of payment completion',
    ],
  },
];

const RENEWAL_CHECKLIST = [
  'Financial year (1 April – 31 March) Cash Book, Receipt Book, Asset Register, Resolution Book, Bank Passbook & Vouchers reconciled',
  'Audit completed by a Registered Chartered Accountant (CA) with signed & stamped Income/Expenditure Certificate + UDIN',
  'Annual Report prepared and signed with seals by President & Secretary',
  'Annual General Meeting (AGM) held within 1 month of audit/report publication and minutes signed by members & President',
  'New financial-year Managing Committee list prepared on WUA letterhead with designations, occupations, addresses & signatures',
  'Form VI completed on WUA letterhead with President & Secretary signatures and official seals',
  'Existing WUA Registration Certificate copy ready and uploaded with all PDFs on West Bengal eDistrict 2.0',
];

function openWarLightbox(src, title, caption, actions) {
  actions.openModal({
    title,
    bodyHtml: `
      <div class="ms-modal-img-wrap">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(title)}">
      </div>
      ${caption ? `<p class="section-subtitle" style="margin:0.65rem 0 0;">${escapeHtml(caption)}</p>` : ''}
    `,
    footerHtml: `<button type="button" class="btn btn--primary btn--sm" id="war-lb-close">Close</button>`,
    onBind: (dialog) => {
      dialog.querySelector('#war-lb-close').addEventListener('click', actions.closeModal);
    },
  });
}

export async function renderWuaAuditRenewalArticleView(containerEl, state, actions) {
  const docs = (state.documents || []).filter((d) => d.status === 'approved');
  const docRecord = docs.find((d) => (d.legacyId || d.legacy_id) === 'wbadmip-doc-003');

  const pdfRecord = {
    id: docRecord?.id || 'wbadmip-doc-003',
    title: 'Malda_WUA_Audit & Renewal_Leaflet.pdf',
    fileType: 'PDF',
    fileName: 'Malda_WUA_Audit & Renewal_Leaflet.pdf',
    contentUrl: assetUrl('/assets/wua-audit-renewal/Malda_WUA_Audit_Renewal_Leaflet.pdf'),
    downloadUrl: assetUrl('/assets/wua-audit-renewal/Malda_WUA_Audit_Renewal_Leaflet.pdf'),
    allowDownload: true,
  };

  containerEl.innerHTML = `
    <article class="ms-article wm-article">
      <div class="ms-article__topbar">
        <nav class="ms-breadcrumb" aria-label="Breadcrumb">
          <a href="#dashboard" data-war-hash="#dashboard">Dashboard</a>
          <span aria-hidden="true">/</span>
          <a href="#topic/institutional-development" data-war-cat="institutional-development">Institutional Development</a>
          <span aria-hidden="true">/</span>
          <span>WUA Audit &amp; Registration Renewal (Malda)</span>
        </nav>
        <div class="ms-meta-text">DPMU Madhabnagar, Malda &bull; WRI&amp;DD &bull; Societies Registration Act, 1961</div>
      </div>

      <header class="ms-hero wm-hero">
        <div class="ms-hero__badges">
          <a href="#topic/institutional-development" class="badge badge--topic" data-war-cat="institutional-development" style="text-decoration:none;">Primary Topic: Institutional Development</a>
          <span class="badge badge--ftype">Content Type: IEC Material / Compliance Guide</span>
          <span class="badge badge--lang">Original PDF: Bengali &bull; Guide: English</span>
        </div>
        <h1 class="ms-hero__title">WUA Audit &amp; Registration Renewal Guidelines (Malda)</h1>
        <p class="ms-hero__subtitle wm-hero__subtitle">Annual Audit, UDIN Certification, AGM Documentation &amp; Online Renewal under the West Bengal Societies Registration Act, 1961</p>
        <p class="ms-hero__bn" lang="bn">জল ব্যবহারকারী সমিতির নিবন্ধন পুনঃনবীকরণ সংক্রান্ত নিয়মাবলী &mdash; মালদা জেলা ডি.পি.এম.ইউ</p>
        <div class="doc-card__tags" style="margin-top:0.55rem;">
          <span class="tag-chip">Audit &amp; UDIN</span>
          <span class="tag-chip">Registration Renewal</span>
          <span class="tag-chip">West Bengal eDistrict 2.0</span>
          <span class="tag-chip">IFMS Portal</span>
          <span class="tag-chip">Societies Registration Act 1961</span>
          <span class="tag-chip">DPMU Malda</span>
        </div>
      </header>

      <div class="notice-banner notice-banner--amber" style="margin-top:1rem;" role="note">
        <div class="notice-banner__content">
          <div>
            <strong>Source &amp; Verification Notice:</strong> Issued by <strong>Malda District ADMI Project Management Unit (DPMU), Madhabnagar, Malda (WRI&amp;DD)</strong>. Statutory fee schedules, late-penalty terms (noted in the source leaflet as Rs. 25 timely fee vs. Rs. 1,000 late fine + Rs. 25), portal workflows, and Support Organisation contacts (TSRD reference in leaflet) must always be verified against current official government notifications before submission.
          </div>
        </div>
      </div>

      <!-- Visual Guide Infographic -->
      <section class="ms-section" id="war-visual">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">1. Step-by-Step Visual Compliance Infographic</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">WUA Registration Renewal &amp; Annual Compliance</h2>
        </div>
        <figure class="ms-visual-card">
          <div class="ms-visual-card__header">
            <div>
              <h3 class="ms-visual-card__title">WUA Registration Renewal &amp; Annual Compliance &ndash; Adarshi Project | DPMU Malda, West Bengal</h3>
            </div>
            <button
              type="button"
              class="btn btn--secondary btn--sm"
              data-war-zoom="${assetUrl('/assets/wua-audit-renewal/wua-renewal-infographic.png')}"
              data-war-zoom-title="WUA Registration Renewal & Annual Compliance (DPMU Malda Visual Guide)"
              data-war-zoom-cap="Five-step visual compliance guide covering Annual Audit, CA UDIN Certificate, Annual Report & AGM, 6 Renewal Documents, and WB e-District Submission."
            >View Full Size</button>
          </div>
          <div class="ms-visual-card__media">
            <img
              src="${assetUrl('/assets/wua-audit-renewal/wua-renewal-infographic.png')}"
              alt="WUA Registration Renewal and Annual Compliance visual guide from Annual Audit to online e-District submission"
              class="ms-clickable-img"
              data-war-zoom="${assetUrl('/assets/wua-audit-renewal/wua-renewal-infographic.png')}"
              data-war-zoom-title="WUA Registration Renewal & Annual Compliance (DPMU Malda Visual Guide)"
              data-war-zoom-cap="Five-step visual compliance guide covering Annual Audit, CA UDIN Certificate, Annual Report & AGM, 6 Renewal Documents, and WB e-District Submission."
            >
          </div>
          <figcaption class="ms-visual-card__caption">
            Visual compliance guide summarizing the annual audit, UDIN verification, AGM preparation, Form VI document packet, and West Bengal e-District online renewal process.
          </figcaption>
        </figure>
      </section>

      <!-- Original Bengali Leaflet PDF -->
      <section class="ms-section" id="war-pdf">
        <div class="smc-block-label">
          <span class="ms-visual-kicker">2. Original Bengali Compliance Leaflet (Preserved Intact)</span>
          <h2 class="ms-section__heading" style="margin-bottom:0.35rem;">Original Bengali Leaflet &ndash; DPMU Malda</h2>
        </div>
        <div class="reading-section">
          <div class="reading-section__header">
            <div>
              <h3 class="reading-section__label" style="margin:0;">Malda_WUA_Audit &amp; Renewal_Leaflet.pdf</h3>
              <p class="section-subtitle" style="margin:0.15rem 0 0;font-size:0.84rem;">Preserves the complete original Bengali compliance notice and checklist issued by DPMU Madhabnagar, Malda.</p>
            </div>
            <a href="${assetUrl('/assets/wua-audit-renewal/Malda_WUA_Audit_Renewal_Leaflet.pdf')}" download="Malda_WUA_Audit & Renewal_Leaflet.pdf" class="btn btn--secondary btn--sm">Download Original PDF</a>
          </div>
          <div id="war-pdf-viewer-host">
            <div class="loading-panel">
              <div class="spinner" aria-hidden="true"></div>
              <p>Loading Original Bengali Compliance Leaflet&hellip;</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Five Stages Detailed -->
      <section class="ms-section" id="war-stages">
        <h2 class="ms-section__heading">Five-Stage Annual Audit &amp; Renewal Procedure</h2>
        <div class="ms-activities-list">
          ${COMPLIANCE_STAGES.map(
            (st) => `
            <article class="ms-activity-card">
              <div class="ms-activity-card__head">
                <div class="ms-activity-card__num" aria-hidden="true">0${escapeHtml(st.step)}</div>
                <div>
                  <h3 class="ms-activity-card__title">${escapeHtml(st.title)}</h3>
                  <div class="ms-activity-card__bn" lang="bn">${escapeHtml(st.bn)}</div>
                </div>
              </div>
              <p style="margin:0.45rem 0 0.65rem;">${escapeHtml(st.desc)}</p>
              <ul class="ms-bullet-list">
                ${st.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
              </ul>
            </article>
          `
          ).join('')}
        </div>
      </section>

      <!-- Pre-Submission Checklist -->
      <section class="ms-section" id="war-checklist">
        <h2 class="ms-section__heading">WUA Pre-Submission Compliance Checklist</h2>
        <div class="ms-activity-card smc-section-card">
          <ul class="ms-bullet-list" style="margin:0;">
            ${RENEWAL_CHECKLIST.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- Related Links -->
      <section class="ms-section" id="war-related">
        <h2 class="ms-section__heading">Related Institutional Resources</h2>
        <div class="ms-related-chips">
          <a href="/knowledge/wua-malda" class="ms-resource-chip" data-war-route="wua-malda">
            <span class="badge badge--topic">Malda WUA</span>
            <span>Strengthening Water User Associations (Malda)</span>
          </a>
          <a href="/knowledge/wua-institutional" class="ms-resource-chip" data-war-route="wua-institutional">
            <span class="badge badge--topic">Institutional</span>
            <span>Institutional Development of Water User Associations</span>
          </a>
          <a href="/knowledge/wua-monthly-progress" class="ms-resource-chip" data-war-route="wua-monthly-progress">
            <span class="badge badge--topic">Reporting</span>
            <span>WUA Monthly Progress Reporting Format (Malda)</span>
          </a>
          <a href="/knowledge/wua-transparency" class="ms-resource-chip" data-war-route="wua-transparency">
            <span class="badge badge--topic">Accountability</span>
            <span>Transparency in Water User Associations</span>
          </a>
        </div>
      </section>
    </article>
  `;

  const pdfHost = containerEl.querySelector('#war-pdf-viewer-host');
  if (pdfHost) {
    await mountDocumentViewer(pdfHost, pdfRecord, { onPageCountDiscovered: () => {} });
  }

  containerEl.querySelectorAll('[data-war-zoom]').forEach((el) => {
    el.addEventListener('click', () => {
      openWarLightbox(
        el.getAttribute('data-war-zoom'),
        el.getAttribute('data-war-zoom-title'),
        el.getAttribute('data-war-zoom-cap'),
        actions
      );
    });
  });

  containerEl.querySelectorAll('[data-war-hash]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const __h = a.getAttribute('data-war-hash') || ''; if (__h === '#categories' && typeof actions.navigateToCategories === 'function') { actions.navigateToCategories(); } else if (typeof actions.navigateToDashboard === 'function') { actions.navigateToDashboard(); }
    });
  });

  containerEl.querySelectorAll('[data-war-cat]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToTopic(a.getAttribute('data-war-cat'));
    });
  });

  containerEl.querySelectorAll('[data-war-route]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToCanonicalResource(`/knowledge/${a.getAttribute('data-war-route')}`);
    });
  });
}
