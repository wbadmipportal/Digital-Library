/**
 * Semantic Keyword & Concept Highlighter
 * --------------------------------------
 * Safely applies subtle, consistent colour emphasis to verified WBADMIP
 * terms inside readable informational paragraphs and lists without altering
 * wording, links, headings, forms, code blocks, or Bengali source text.
 */

const KEYWORD_RULES = [
  { pattern: /\bWater User Associations?\s*\(WUAs?\)/g, cls: 'kw-hl kw-hl--green' },
  { pattern: /\bWater User Associations?\b/g, cls: 'kw-hl kw-hl--green' },
  { pattern: /\bExpected Outcomes?\b/g, cls: 'kw-hl kw-hl--green' },
  { pattern: /\bExpected Benefits?\b/g, cls: 'kw-hl kw-hl--green' },
  { pattern: /\bOperation\s*(?:&|and)\s*Maintenance\s*\(O&M\)/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bOperation\s*(?:&|and)\s*Maintenance\b/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bPotential Beneficiaries\b/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bIrrigation Infrastructure\b/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bParticipatory Irrigation Management\b/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bAnnual General Meeting\s*\(AGM\)/g, cls: 'kw-hl kw-hl--blue' },
  { pattern: /\bFinancial Transparency\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bCorpus Funds?\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bEquitable (?:Use|Distribution) of Irrigation Water\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bWater Quality\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bInstitutional Strengthening\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bSustainable Livelihoods?\b/g, cls: 'kw-hl kw-hl--teal' },
  { pattern: /\bRegistration Renewal\b/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bAnnual Audit\b/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bUDIN\b/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bForm VI\b/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bDam Safety Act,\s*2021\b/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bEmergency Action Plans?\s*\(EAPs?\)/g, cls: 'kw-hl kw-hl--amber' },
  { pattern: /\bEmergency Action Plans?\b/g, cls: 'kw-hl kw-hl--amber' },
];

const COMBINED_REGEX = new RegExp(
  KEYWORD_RULES.map((r, i) => `(?<k${i}>${r.pattern.source})`).join('|'),
  'g'
);

const SKIP_TAGS = new Set(['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'CODE', 'PRE', 'SCRIPT', 'STYLE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'TH']);

function shouldSkipNode(textNode) {
  let cur = textNode.parentElement;
  while (cur) {
    if (SKIP_TAGS.has(cur.tagName)) return true;
    if (
      cur.hasAttribute('lang') &&
      cur.getAttribute('lang') !== 'en'
    ) {
      return true;
    }
    if (
      cur.classList.contains('kw-hl') ||
      cur.classList.contains('badge') ||
      cur.classList.contains('tag-chip') ||
      cur.classList.contains('ms-hero__title') ||
      cur.classList.contains('btn')
    ) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

export function highlightPortalKeywords(rootEl) {
  if (!rootEl) return;
  const containers = rootEl.querySelectorAll(
    '.ms-article p, .ms-article li, .reading-section__body p, .reading-section__body li'
  );

  containers.forEach((el) => {
    if (el.dataset.kwDone === '1') return;
    el.dataset.kwDone = '1';

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.trim().length > 3 && !shouldSkipNode(n)) {
        nodes.push(n);
      }
    }

    nodes.forEach((textNode) => {
      const text = textNode.nodeValue;
      COMBINED_REGEX.lastIndex = 0;
      if (!COMBINED_REGEX.test(text)) return;

      COMBINED_REGEX.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0;
      let match;

      while ((match = COMBINED_REGEX.exec(text)) !== null) {
        if (match.index > lastIdx) {
          frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
        }
        const matchedIdx = KEYWORD_RULES.findIndex((_, i) => match.groups?.[`k${i}`] !== undefined);
        const cls = matchedIdx >= 0 ? KEYWORD_RULES[matchedIdx].cls : 'kw-hl kw-hl--green';
        const mark = document.createElement('mark');
        mark.className = cls;
        mark.textContent = match[0];
        frag.appendChild(mark);
        lastIdx = COMBINED_REGEX.lastIndex;
      }

      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode?.replaceChild(frag, textNode);
    });
  });
}
