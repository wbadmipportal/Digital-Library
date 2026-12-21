/**
 * WBADMIP Local Knowledge Assistant
 * ---------------------------------
 * Data-driven, strictly grounded help & resource-finder built from public approved
 * topics, library resources, tags, descriptions, and media links.
 *
 * Strictly zero paid AI APIs, zero fabricated resources, zero pending/admin exposure.
 */

import { escapeHtml } from './filters.js';
import {
  getDocumentReadingMeta,
  getLocalizedContentType,
  getLocalizedFileType,
  getLocalizedTopicDesc,
  getLocalizedTopicName,
  getPortalLanguage,
  t,
} from './i18n.js';
import { listYouTubeVideos } from './storage.js';

let assistantStateRef = null;
let assistantActionsRef = null;
let cachedYouTubeVideos = null;
let drawerOpen = false;
let initialized = false;

const BILINGUAL_ALIASES = [
  ['জল', 'जल', 'water', 'irrigation', 'সেচ', 'सिंचाई'],
  ['সমিতি', 'संघ', 'wua', 'association'],
  ['নার্সারি', 'नर्सरी', 'nursery', 'seedling', 'চারা', 'पौध'],
  ['ভার্মিকম্পোস্ট', 'वर्मीकम्पोस्ट', 'vermicompost', 'কেঁচো', 'কेंचुआ', 'compost'],
  ['পুকুর', 'तालाब', 'pond', 'মাছ', 'मछली', 'মৎস্য', 'मत्स्य', 'fish', 'pangasius', 'chingri'],
  ['তহবিল', 'ফান্ড', 'फंड', 'corpus', 'fund'],
  ['নিরীক্ষা', 'ऑडिट', 'audit', 'স্বচ্ছতা', 'पारदर्शिता', 'transparency'],
  ['প্রশিক্ষণ', 'प्रशिक्षण', 'training', 'manual', 'সহায়িকা', 'पुस्तिका'],
  ['গুণমান', 'गुणवत्ता', 'quality'],
];

function getQuickPrompts(lang = getPortalLanguage()) {
  return [
    { label: t('ka.prompt1', lang), query: t('ka.prompt1', lang) },
    { label: t('ka.prompt2', lang), query: t('ka.prompt2', lang) },
    { label: t('ka.prompt3', lang), query: t('ka.prompt3', lang) },
    { label: t('ka.prompt4', lang), query: t('ka.prompt4', lang) },
    { label: t('ka.prompt5', lang), query: t('ka.prompt5', lang) },
  ];
}

function tokenize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !['the', 'and', 'for', 'are', 'with', 'how', 'can', 'what', 'where', 'show', 'about', 'find', 'me', 'is', 'in', 'to', 'of', 'a'].includes(w));
}

function buildPublicIndex(state) {
  const lang = getPortalLanguage();
  const categories = state?.categories || [];
  const approvedDocs = (state?.documents || []).filter((d) => d.status === 'approved');
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));

  const topicCounts = {};
  approvedDocs.forEach((d) => {
    topicCounts[d.categoryId] = (topicCounts[d.categoryId] || 0) + 1;
  });

  const countLabel = (n) => (n === 1 ? t('dash.resourceSingular', lang) : t('dash.resourcePlural', lang));

  const topicEntries = categories.map((cat) => {
    const locName = getLocalizedTopicName(cat, lang);
    const locDesc = getLocalizedTopicDesc(cat, lang);
    const count = topicCounts[cat.id] || 0;
    return {
      kind: t('lib.topicLabel', lang),
      isTopic: true,
      id: cat.id,
      title: locName,
      subtitle: `${count} ${countLabel(count)}`,
      summary: locDesc,
      routeType: 'topic',
      routeTarget: cat.id,
      linkLabel: `${t('dash.openTopic', lang)}: ${locName}`,
      searchText: `${cat.name} ${locName} ${cat.description || ''} ${locDesc} topic category`.toLowerCase(),
      tags: [cat.name, locName],
    };
  });

  const docEntries = approvedDocs.map((doc) => {
    const cat = categoryMap[doc.categoryId];
    const topicName = cat ? getLocalizedTopicName(cat, lang) : '';
    const canonicalRoute = (doc.canonicalRoute || doc.overview?.canonicalRoute || '').trim();
    const readingMeta = getDocumentReadingMeta(doc, lang);
    const displayTitle = readingMeta.title || doc.englishTitle || doc.title;
    const overviewTopics = Array.isArray(doc.overview?.mainTopics) ? doc.overview.mainTopics.join(' ') : '';
    return {
      kind: getLocalizedContentType(doc.contentType || 'Resource', lang),
      isTopic: false,
      id: doc.id,
      title: displayTitle,
      subtitle: `${topicName} • ${getLocalizedFileType(doc.fileType, lang)}`,
      summary: readingMeta.description || doc.description || '',
      routeType: canonicalRoute ? 'canonical' : 'doc',
      routeTarget: canonicalRoute || doc.id,
      linkLabel: `${t('card.readView', lang)}: ${displayTitle}`,
      tags: Array.isArray(doc.tags) ? doc.tags : [],
      searchText: [
        displayTitle,
        doc.title,
        doc.englishTitle || '',
        doc.originalTitle || '',
        doc.description || '',
        cat?.name || '',
        topicName,
        doc.contentType || '',
        doc.fileType || '',
        ...(Array.isArray(doc.tags) ? doc.tags : []),
        overviewTopics,
      ]
        .join(' ')
        .toLowerCase(),
    };
  });

  const videoEntries = (cachedYouTubeVideos || []).map((v) => ({
    kind: 'YouTube Video',
    id: v.youtube_video_id,
    title: v.title,
    subtitle: `ADMI Project YouTube • ${v.categoryName || 'Video Library'}`,
    summary: v.description || 'Official WBADMIP training or documentation video in Media Centre.',
    routeType: 'video',
    routeTarget: v.youtube_video_id,
    linkLabel: 'Watch in Media Centre',
    tags: [v.categoryName || 'YouTube', 'Video'],
    searchText: `${v.title} ${v.description || ''} ${v.categoryName || ''} youtube video`.toLowerCase(),
  }));

  return [...topicEntries, ...docEntries, ...videoEntries];
}

function searchIndex(query, state) {
  const cleanQ = String(query || '').trim().toLowerCase();
  const baseTokens = tokenize(cleanQ);
  if (!cleanQ || baseTokens.length === 0) return [];

  const expandedTokens = [...baseTokens];
  baseTokens.forEach((tok) => {
    BILINGUAL_ALIASES.forEach((group) => {
      if (group.some((alias) => tok.includes(alias) || alias.includes(tok))) {
        group.forEach((alias) => {
          if (!expandedTokens.includes(alias)) expandedTokens.push(alias);
        });
      }
    });
  });

  const entries = buildPublicIndex(state);
  const scored = [];

  for (const item of entries) {
    const titleLower = item.title.toLowerCase();
    const tagsLower = item.tags.map((t) => String(t).toLowerCase());
    let score = 0;

    if (titleLower === cleanQ) score += 45;
    else if (titleLower.includes(cleanQ)) score += 26;

    if (tagsLower.some((t) => t === cleanQ || t.includes(cleanQ))) score += 16;

    let tokenHits = 0;
    for (const tok of expandedTokens) {
      const isDirect = baseTokens.includes(tok);
      const mult = isDirect ? 1 : 0.6;
      if (titleLower.includes(tok)) {
        score += 10 * mult;
        tokenHits += 1;
      } else if (tagsLower.some((t) => t.includes(tok))) {
        score += 7 * mult;
        tokenHits += 1;
      } else if (item.searchText.includes(tok)) {
        score += 4 * mult;
        tokenHits += 1;
      }
    }

    if (tokenHits > 0) {
      if (item.isTopic && tokenHits >= baseTokens.length) score += 6;
      scored.push({ ...item, score });
    }
  }

  scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
  return scored.slice(0, 5);
}

function renderBotResponse(query, state) {
  const lang = getPortalLanguage();
  const matches = searchIndex(query, state);
  if (matches.length === 0) {
    return `
      <div>${escapeHtml(t('ka.noMatch', lang))} ${escapeHtml(t('ka.tryTopics', lang))}</div>
      <div class="ka-result-list">
        <div class="ka-result-item">
          <div class="ka-result-item__meta">${escapeHtml(t('nav.library', lang))}</div>
          <a href="#library" class="ka-result-item__link" data-ka-nav="search" data-ka-target="${escapeHtml(query)}">${escapeHtml(t('ka.openFullSearch', lang))}: "${escapeHtml(query)}" &rarr;</a>
        </div>
      </div>
    `;
  }

  const lead = matches[0];
  const intro = lead.isTopic
    ? `${escapeHtml(t('ka.leadTopic', lang))} <strong>${escapeHtml(lead.title)}</strong> (${escapeHtml(lead.subtitle)}). ${escapeHtml(lead.summary)}`
    : `${escapeHtml(t('ka.leadResource', lang))} <strong>${escapeHtml(lead.subtitle)}</strong>${lead.summary ? `: ${escapeHtml(lead.summary)}` : '.'}`;

  return `
    <div>${intro}</div>
    <div class="ka-result-list">
      ${matches
        .map(
          (m) => `
        <div class="ka-result-item">
          <div class="ka-result-item__meta">${escapeHtml(m.kind)} &bull; ${escapeHtml(m.subtitle)}</div>
          <div class="ka-result-item__title">${escapeHtml(m.title)}</div>
          <a href="#" class="ka-result-item__link" data-ka-nav="${escapeHtml(m.routeType)}" data-ka-target="${escapeHtml(m.routeTarget)}">${escapeHtml(m.linkLabel)} &rarr;</a>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

function navigateAssistantLink(type, target) {
  if (!assistantActionsRef) return;
  if (type === 'topic') {
    assistantActionsRef.navigateToTopic(target);
  } else if (type === 'canonical') {
    assistantActionsRef.navigateToCanonicalResource(target);
  } else if (type === 'doc') {
    if (typeof assistantActionsRef.navigateToDocument === 'function') {
      assistantActionsRef.navigateToDocument(target);
    }
  } else if (type === 'video') {
    assistantActionsRef.navigateToMediaVideo(target);
  } else if (type === 'search') {
    assistantActionsRef.navigateToLibrary({
      query: target,
      categoryId: 'all',
      contentType: 'all',
      contentTypes: null,
      fileType: 'all',
    });
  }
}

export function initKnowledgeAssistant(state, actions) {
  assistantStateRef = state;
  assistantActionsRef = actions;

  const root = document.getElementById('ka-root');
  if (!root || initialized) return;
  initialized = true;

  const lang = getPortalLanguage();
  const quickPrompts = getQuickPrompts(lang);

  root.innerHTML = `
    <button type="button" class="ka-fab" id="ka-fab" aria-expanded="false" aria-controls="ka-drawer" aria-label="${escapeHtml(t('ka.openAria', lang))}" title="${escapeHtml(t('ka.title', lang))}">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    </button>

    <section class="ka-drawer" id="ka-drawer" role="region" aria-label="${escapeHtml(t('ka.title', lang))}" hidden>
      <div class="ka-drawer__header">
        <div>
          <h2 class="ka-drawer__title" id="ka-drawer-title">${escapeHtml(t('ka.title', lang))}</h2>
          <div class="ka-drawer__sub" id="ka-drawer-sub">${escapeHtml(t('ka.sub', lang))}</div>
        </div>
        <button type="button" class="ka-drawer__close" id="ka-close" aria-label="${escapeHtml(t('ka.close', lang))}">&times;</button>
      </div>

      <div class="ka-messages" id="ka-messages" aria-live="polite">
        <div class="ka-msg ka-msg--bot" id="ka-welcome-msg">
          ${escapeHtml(t('ka.welcome', lang))}
        </div>
      </div>

      <div class="ka-suggestions" id="ka-suggestions">
        ${quickPrompts
          .map(
            (item) => `<button type="button" class="ka-chip" data-ka-prompt="${escapeHtml(item.query)}">${escapeHtml(item.label)}</button>`
          )
          .join('')}
      </div>

      <form class="ka-form" id="ka-form">
        <label class="sr-only" for="ka-input">${escapeHtml(t('ka.title', lang))}</label>
        <input type="text" id="ka-input" class="input" placeholder="${escapeHtml(t('ka.placeholder', lang))}" autocomplete="off">
        <button type="submit" class="btn btn--primary btn--sm" id="ka-ask-btn">${escapeHtml(t('ka.askBtn', lang))}</button>
      </form>
    </section>
  `;

  const fab = root.querySelector('#ka-fab');
  const drawer = root.querySelector('#ka-drawer');
  const closeBtn = root.querySelector('#ka-close');
  const messagesEl = root.querySelector('#ka-messages');
  const form = root.querySelector('#ka-form');
  const input = root.querySelector('#ka-input');

  const setOpen = (next) => {
    drawerOpen = next;
    drawer.hidden = !drawerOpen;
    fab.setAttribute('aria-expanded', String(drawerOpen));
    if (drawerOpen) {
      input.focus();
      if (cachedYouTubeVideos === null) {
        listYouTubeVideos({})
          .then((res) => {
            cachedYouTubeVideos = Array.isArray(res) ? res : res?.results || res?.videos || [];
          })
          .catch(() => {
            cachedYouTubeVideos = [];
          });
      }
    }
  };

  fab.addEventListener('click', () => setOpen(!drawerOpen));
  closeBtn.addEventListener('click', () => setOpen(false));

  const submitQuery = (q) => {
    const clean = String(q || '').trim();
    if (!clean) return;

    const userMsg = document.createElement('div');
    userMsg.className = 'ka-msg ka-msg--user';
    userMsg.textContent = clean;
    messagesEl.appendChild(userMsg);

    const botMsg = document.createElement('div');
    botMsg.className = 'ka-msg ka-msg--bot';
    botMsg.innerHTML = renderBotResponse(clean, assistantStateRef);
    messagesEl.appendChild(botMsg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    submitQuery(val);
  });

  root.querySelectorAll('[data-ka-prompt]').forEach((btn) => {
    btn.addEventListener('click', () => submitQuery(btn.getAttribute('data-ka-prompt')));
  });

  messagesEl.addEventListener('click', (e) => {
    const link = e.target.closest('[data-ka-nav]');
    if (!link) return;
    e.preventDefault();
    navigateAssistantLink(link.getAttribute('data-ka-nav'), link.getAttribute('data-ka-target'));
  });
}

export function refreshKnowledgeAssistantData(state) {
  assistantStateRef = state;
}

export function refreshKnowledgeAssistantLanguage() {
  const root = document.getElementById('ka-root');
  if (!root || !initialized) return;
  const lang = getPortalLanguage();
  const fab = root.querySelector('#ka-fab');
  if (fab) {
    fab.setAttribute('aria-label', t('ka.openAria', lang));
    fab.setAttribute('title', t('ka.title', lang));
  }
  const titleEl = root.querySelector('#ka-drawer-title');
  if (titleEl) titleEl.textContent = t('ka.title', lang);
  const subEl = root.querySelector('#ka-drawer-sub');
  if (subEl) subEl.textContent = t('ka.sub', lang);
  const closeEl = root.querySelector('#ka-close');
  if (closeEl) closeEl.setAttribute('aria-label', t('ka.close', lang));
  const welcomeEl = root.querySelector('#ka-welcome-msg');
  if (welcomeEl) welcomeEl.textContent = t('ka.welcome', lang);
  const inputEl = root.querySelector('#ka-input');
  if (inputEl) inputEl.setAttribute('placeholder', t('ka.placeholder', lang));
  const askBtn = root.querySelector('#ka-ask-btn');
  if (askBtn) askBtn.textContent = t('ka.askBtn', lang);

  const sugEl = root.querySelector('#ka-suggestions');
  const messagesEl = root.querySelector('#ka-messages');
  if (sugEl && messagesEl) {
    sugEl.innerHTML = getQuickPrompts(lang)
      .map(
        (item) => `<button type="button" class="ka-chip" data-ka-prompt="${escapeHtml(item.query)}">${escapeHtml(item.label)}</button>`
      )
      .join('');
    sugEl.querySelectorAll('[data-ka-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clean = btn.getAttribute('data-ka-prompt');
        if (!clean) return;
        const userMsg = document.createElement('div');
        userMsg.className = 'ka-msg ka-msg--user';
        userMsg.textContent = clean;
        messagesEl.appendChild(userMsg);
        const botMsg = document.createElement('div');
        botMsg.className = 'ka-msg ka-msg--bot';
        botMsg.innerHTML = renderBotResponse(clean, assistantStateRef);
        messagesEl.appendChild(botMsg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
      });
    });
  }
}
