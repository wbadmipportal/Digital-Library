/**
 * WBADMIP Centralized Internationalization (i18n) & Multilingual Architecture
 * ----------------------------------------------------------------------------
 * Supported languages: English ('en', default), Bengali ('bn'), Hindi ('hi').
 * Architecture is dictionary-driven and extensible without rewriting pages.
 *
 * Strictly preserves original source documents and never fabricates fake or
 * unverified machine translations as authoritative portal text.
 */

import { BN_TRANSLATIONS } from './i18n-bn.js';
import { HI_TRANSLATIONS } from './i18n-hi.js';
import { assetUrl } from './config.js';

export const PORTAL_LANG_STORAGE_KEY = 'wbadmip_portal_language_v1';

export const SUPPORTED_PORTAL_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', shortLabel: 'English' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', shortLabel: 'বাংলা' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', shortLabel: 'हिन्दी' },
];

export const EN_TRANSLATIONS = {
  'gov.dept': 'Water Resources Investigation & Development Department • Government of West Bengal',
  'gov.publicPill': 'Public Library',
  'gov.adminPill': 'Super Admin',
  'gov.signin': 'Sign In',
  'gov.signout': 'Sign Out',

  'header.abbr': 'WBADMIP',
  'header.title': 'Digital Knowledge Portal',
  'header.searchPlaceholder': 'Search topics, manuals, posters, tags...',
  'header.searchBtn': 'Search',
  'header.langLabel': 'Language:',
  'header.navToggle': 'Toggle navigation menu',

  'nav.dashboard': 'Dashboard',
  'nav.library': 'Library',
  'nav.categories': 'Topics',
  'nav.wbadmip': 'WBADMIP',
  'nav.mediaCentre': 'Media Centre',
  'nav.gallery': 'Photo Gallery',
  'nav.youtube': 'YouTube Videos',
  'nav.blog': 'Project Blog',
  'nav.facebook': 'Facebook Updates',
  'nav.twitter': 'X / Twitter Updates',
  'nav.submissions': 'Upload & My Submissions',
  'nav.pending': 'Pending Review',
  'nav.superadmin': 'Super Admin Console',

  'footer.sub': 'West Bengal Accelerated Development of Minor Irrigation Project',
  'footer.desc': 'Digital knowledge repository for project resources, field guides, and community irrigation learning.',
  'footer.explore': 'Explore',
  'footer.topics': 'Topics',
  'footer.officialLinks': 'Official Links',
  'footer.officialGallery': 'Official Gallery',
  'footer.officialVideos': 'Official Videos',
  'footer.admiYoutube': 'ADMI YouTube',
  'footer.copyright': '© WBADMIP • WRI&DD, Government of West Bengal',

  'topic.project-scheme-info.name': 'Project & Scheme Information',
  'topic.project-scheme-info.desc': 'WBADMIP framework, minor irrigation scheme guidelines, and technical references.',
  'topic.wua-community-dev.name': 'WUA & Community Development',
  'topic.wua-community-dev.desc': 'Water User Association activities, governance, maintenance, and community participation.',
  'topic.agriculture-horticulture.name': 'Agriculture & Horticulture',
  'topic.agriculture-horticulture.desc': 'Improved cropping practices, nursery seedling raising, vermicompost, and sustainable farming.',
  'topic.fisheries-pond-mgmt.name': 'Fisheries & Pond Management',
  'topic.fisheries-pond-mgmt.desc': 'Pond preparation, water quality, fish & prawn culture, and practical feeding management.',
  'topic.institutional-development.name': 'Institutional Development',
  'topic.institutional-development.desc': 'Member organisation, record-keeping, audit, registration renewal, and transparent governance.',
  'topic.field-activities-villages.name': 'Field Activities & Model Villages',
  'topic.field-activities-villages.desc': 'Model village initiatives, community-led rural development, and field demonstrations.',

  'ctype.Training Manual': 'Training Manual',
  'ctype.IEC Material': 'IEC Material',
  'ctype.Report / Format': 'Report / Format',
  'ctype.Technical Guide': 'Technical Guide',
  'ctype.Success Story': 'Success Story',
  'ctype.Photograph': 'Photograph',
  'ctype.Presentation': 'Presentation',
  'ctype.Video / Media Reference': 'Video / Media Reference',

  'ftype.PDF': 'PDF',
  'ftype.Image': 'Image',
  'ftype.Word Document': 'Word Document',
  'ftype.Presentation': 'Presentation',
  'ftype.Spreadsheet': 'Spreadsheet',
  'ftype.CSV File': 'CSV File',
  'ftype.Text File': 'Text File',
  'ftype.Video': 'Video',
  'ftype.Audio': 'Audio',
  'ftype.Image (TIFF)': 'Image (TIFF)',
  'ftype.Image (SVG)': 'Image (SVG)',
  'ftype.Archive': 'Archive',

  'lang.prefix': 'Language',
  'lang.english': 'English',
  'lang.bengali': 'Bengali',
  'lang.hindi': 'Hindi',
  'lang.bilingual': 'Bilingual (English & Bengali)',
  'lang.unknown': 'Unknown',

  'dash.kicker': 'West Bengal Accelerated Development of Minor Irrigation Project',
  'dash.heroTitle': 'WBADMIP Digital Knowledge Library',
  'dash.heroDesc': 'Explore project knowledge, technical resources, field experiences and community development initiatives.',
  'dash.exploreLibrary': 'Explore Full Library',
  'dash.mediaCentre': 'Media Centre',
  'dash.uploadResource': '+ Upload Resource',
  'dash.kpi.all': 'Library Resources',
  'dash.kpi.allHint': 'Verified WBADMIP items',
  'dash.kpi.manuals': 'Manuals & Guides',
  'dash.kpi.manualsHint': 'Training & technical guides',
  'dash.kpi.iec': 'IEC Materials',
  'dash.kpi.iecHint': 'Posters, leaflets & charts',
  'dash.kpi.reports': 'Reports & Stories',
  'dash.kpi.reportsHint': 'Formats & success stories',
  'dash.kpi.media': 'Media & Decks',
  'dash.kpi.mediaHint': 'Presentations, photos & video',
  'dash.kpi.topics': 'Project Topics',
  'dash.kpi.topicsHint': 'Simplified topic groups',
  'dash.browseTopics': 'Browse by Topics',
  'dash.browseTopicsSub': 'Each resource belongs to one primary topic classification',
  'dash.topicNum': 'Topic',
  'dash.resourceSingular': 'resource',
  'dash.resourcePlural': 'resources',
  'dash.openTopic': 'Open Topic',
  'dash.featuredTitle': 'Featured Knowledge Resources',
  'dash.featuredSub': 'Curated guides, training manuals, and field resources from the canonical Library',
  'dash.openFullLibrary': 'Open Full Library',
  'dash.galleryTitle': 'WBADMIP Field Photo Gallery',
  'dash.galleryLoading': 'Loading verified official field photographs...',
  'dash.galleryLoaded': 'Verified photographs from WBADMIP field implementation — click any photograph to inspect full screen',
  'dash.galleryPrev': '‹ Prev',
  'dash.galleryNext': 'Next ›',
  'dash.galleryViewFull': 'View Full Photo Gallery →',
  'dash.mediaArchiveTitle': 'Media Centre & Visual Archives',
  'dash.mediaArchiveSub': 'Official field photographs, ADMI Project videos, and verified project updates',
  'dash.mediaYtTitle': 'YouTube Video Library',
  'dash.mediaYtDesc': 'Watch official ADMI Project training films, farmer testimonials, and WBADMIP scheme documentation inline inside the portal.',
  'dash.mediaYtBtn': 'Open Video Library →',
  'dash.mediaGalTitle': 'WBADMIP Photo Gallery',
  'dash.mediaGalDesc': 'Browse official field implementation photographs covering minor irrigation schemes, agriculture, fisheries, and WUA communities.',
  'dash.mediaGalBtn': 'Browse Photo Gallery →',
  'dash.mediaBlogTitle': 'Project Blog & Updates',
  'dash.mediaBlogDesc': 'Read verified updates from the official WBADMIP blog alongside public communication channels linked in the Media Centre.',
  'dash.mediaBlogBtn': 'Explore Media Updates →',
  'dash.hgg.title': 'WBADMIP Visual Knowledge Gallery',
  'dash.hgg.subtitle': 'Explore field activities, community initiatives, technical resources and project achievements across West Bengal.',
  'dash.hgg.open': 'Open Resource →',
  'dash.hgg.pause': 'Pause',
  'dash.hgg.resume': 'Resume',
  'dash.hgg.hint': 'Hover to pause • Drag or use controls to explore • Click any frame to open',
  'dash.hgg.loading': 'Loading visual knowledge gallery...',
  'dash.pg.subtitle': 'Explore project activities, community initiatives, technical resources and achievements across West Bengal.',
  'dash.pg.hint': 'Hover to pause • Click a side card to focus • Click the center card to open the resource',

  'card.readView': 'Read & View',
  'card.download': 'Download',
  'card.previewRestricted': 'Preview Restricted',
  'card.previewTag': 'Preview',
  'card.emptyPreview': 'No Preview',

  'lib.title': 'Document & Media Library',
  'lib.subtitle': 'Browse verified WBADMIP documents, posters, presentations, and technical guides by Topic, Content Type, File Type, or Language.',
  'lib.topicFallbackDesc': 'Verified canonical resources assigned to this topic.',
  'lib.allResourcesBtn': '← All Library Resources',
  'lib.searchLabel': 'Search Content',
  'lib.searchPlaceholder': 'Title, English/Bengali keywords, tags...',
  'lib.topicLabel': 'Topic',
  'lib.allTopics': 'All Topics',
  'lib.ctypeLabel': 'Content Type',
  'lib.allCtypes': 'All Content Types',
  'lib.ftypeLabel': 'File Type',
  'lib.allFtypes': 'All File Types',
  'lib.langLabel': 'Language',
  'lib.allLangs': 'All Languages',
  'lib.sortLabel': 'Sort',
  'lib.sortNewest': 'Newest first',
  'lib.sortOldest': 'Oldest first',
  'lib.sortTitleAz': 'Title (A–Z)',
  'lib.sortTitleZa': 'Title (Z–A)',
  'lib.clear': 'Clear',
  'lib.showingPrefix': 'Showing',
  'lib.of': 'of',
  'lib.verifiedItems': 'verified items',
  'lib.publicLibraryNote': 'Public Read-Only Knowledge Library',
  'lib.pendingReviewLink': 'Pending Review',
  'lib.emptyTitle': 'No matching resources found',
  'lib.emptyDesc': 'Try clearing your search or changing Topic, Content Type, File Type, or Language.',
  'lib.resetFilters': 'Reset Filters',

  'cat.title': 'Topic Management',
  'cat.subtitlePublic': 'Six simplified topic categories. Each resource is assigned to one primary topic.',
  'cat.subtitleAdmin': 'Edit names, descriptions, or order without duplicating documents.',
  'cat.addTopic': '+ Add Topic',
  'cat.colOrder': 'Order',
  'cat.colName': 'Topic Name',
  'cat.colDesc': 'Description',
  'cat.colItems': 'Items',
  'cat.colActions': 'Actions',
  'cat.openTopic': 'Open Topic',

  'doc.notFoundTitle': 'Resource Not Found',
  'doc.notFoundDesc': 'The requested item could not be found in the knowledge portal registry, or requires authorization.',
  'doc.returnLibrary': 'Return to Library',
  'doc.fileType': 'File Type',
  'doc.topic': 'Topic',
  'doc.contentType': 'Content Type',
  'doc.originalTitle': 'Original Title',
  'doc.source': 'Source',
  'doc.recordNote': 'Record note',
  'doc.downloadOriginal': 'Download Original',
  'doc.editDetails': 'Edit Details',
  'doc.previewSection': 'Original Source Document Preview',
  'doc.previewNote': 'Original uploaded file is preserved intact',
  'doc.textSection': 'Text, OCR & Translation',
  'doc.tabEnglish': 'English',
  'doc.tabBengali': 'বাংলা (Bengali)',
  'doc.tabHindi': 'हिन्दी (Hindi)',
  'doc.tabOriginal': 'Original Source',
  'doc.tabSideBySide': 'Side by Side',
  'doc.translationStatus': 'Translation Status',
  'doc.ocrStatus': 'OCR Status',
  'doc.relatedResources': 'Related Information, Posters & Documents',
  'doc.relatedActivities': 'Related Project Activities',
  'doc.noRelatedResources': 'No related resources linked yet.',
  'doc.relatedVideos': 'Related Videos',
  'doc.openVideoLibrary': 'Open Video Library',
  'doc.noRelatedVideos': 'No related videos have been linked to this document yet.',
  'doc.status.original_available': 'Original Available',
  'doc.status.pending': 'Translation Pending',
  'doc.status.under_review': 'Translation Under Review',
  'doc.status.approved': 'Translation Approved',
  'doc.unavailableBn': 'A verified Bengali translation is not yet available for this resource. Original verified content and downloadable files remain preserved below.',
  'doc.unavailableHi': 'A verified Hindi translation is not yet available for this resource. Original verified content and downloadable files remain preserved below.',
  'doc.unavailableEn': 'No English translation has been saved for this resource yet. Original source text remains available.',

  'article.readIn': 'Read in:',
  'article.origSourceLang': 'Original Source Language:',
  'article.backLibrary': '← Back to Library',
  'article.backDashboard': 'Dashboard',
  'article.bnVerifiedTitle': 'বাংলা মূল পাঠ ও যাচাইকৃত বিবরণ (Original Bengali Content)',
  'article.bnLabelsTitle': 'বাংলা প্রাসঙ্গিক শিরোনাম ও তথ্য',
  'article.hiVerifiedTitle': 'हिन्दी अनुवाद (Verified Hindi Translation)',
  'article.preservedNote': 'Original source visuals and downloadable documents remain preserved intact below.',
  'article.bnUnavailableTitle': 'Verified Bengali translation is not yet available for this English-language reference.',
  'article.bnUnavailableDesc': 'The complete verified English article and original source document remain displayed below.',
  'article.hiUnavailableTitle': 'Verified Hindi translation for this resource is not yet available.',
  'article.hiUnavailableDesc': 'Only verified and approved translations are published; you may switch to English or বাংলা above.',

  'gallery.title': 'WBADMIP Photo Gallery',
  'gallery.subtitle': 'Explore photographs of WBADMIP project activities, field implementation, farmers, irrigation infrastructure and community development.',
  'gallery.officialBtn': 'Official WBADMIP Gallery ↗',
  'gallery.showing': 'Showing',
  'gallery.of': 'of',
  'gallery.verifiedPhotos': 'verified official photographs',
  'gallery.clickHint': 'Click any photograph to open large view with Previous / Next navigation',
  'gallery.emptyTitle': 'No Photographs Loaded Yet',
  'gallery.photo': 'Photo',
  'gallery.close': 'Close ×',
  'gallery.officialSource': 'Official Source ↗',

  'media.ytTitle': 'WBADMIP YouTube Video Library',
  'media.ytSubtitle': 'Watch official ADMI Project training films, farmer testimonials, and WBADMIP field implementation stories inline inside the portal.',
  'media.playInline': 'Play Video',
  'media.hideDetails': 'Hide Details',
  'media.viewDetails': 'View Details',
  'media.watchYt': 'Watch on YouTube ↗',
  'media.channel': 'Channel',
  'media.published': 'Published',
  'media.duration': 'Duration',
  'media.category': 'Category',
  'media.searchLabel': 'Search Videos',
  'media.searchPlaceholder': 'Search title, description or topic...',
  'media.allCategories': 'All Categories',
  'media.sortLatest': 'Newest first',
  'media.sortOldest': 'Oldest first',
  'media.sortPopular': 'Most popular',
  'media.featuredOnly': 'Featured only',

  'ka.title': 'WBADMIP Knowledge Assistant',
  'ka.sub': 'Finds verified topics, guides, manuals & media inside the portal',
  'ka.close': 'Close Knowledge Assistant',
  'ka.openAria': 'Open Knowledge Assistant',
  'ka.welcome': 'Ask where to find any WBADMIP topic, training manual, technical guide, or video. Every link leads directly to verified public portal resources.',
  'ka.placeholder': 'e.g. Where are pond water quality guides?',
  'ka.askBtn': 'Ask',
  'ka.prompt1': 'Water User Associations',
  'ka.prompt2': 'Nursery seedling production',
  'ka.prompt3': 'WUA corpus fund',
  'ka.prompt4': 'Fish pond water quality',
  'ka.prompt5': 'Vermicompost preparation',
  'ka.noMatch': 'No exact published portal match was found for that phrase.',
  'ka.tryTopics': 'Try searching using one of the main topics or open the Library directly:',
  'ka.openFullSearch': 'Open Library search',
  'ka.leadTopic': 'Explore',
  'ka.leadResource': 'Here is the closest matching portal resource under',

  'common.loadingPortal': 'Loading WBADMIP Knowledge Portal…',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.edit': 'Edit',
  'common.delete': 'Delete',
  'common.close': 'Close',
  'common.confirm': 'Confirm',
};

const DICTIONARIES = {
  en: EN_TRANSLATIONS,
  bn: BN_TRANSLATIONS,
  hi: HI_TRANSLATIONS,
};

let currentLang = readStoredLanguage();
const listeners = new Set();

function readStoredLanguage() {
  try {
    const val = (localStorage.getItem(PORTAL_LANG_STORAGE_KEY) || 'en').trim().toLowerCase();
    return DICTIONARIES[val] ? val : 'en';
  } catch (_) {
    return 'en';
  }
}

export function getPortalLanguage() {
  return currentLang;
}

export function getLanguageMeta(code = currentLang) {
  return SUPPORTED_PORTAL_LANGUAGES.find((l) => l.code === code) || SUPPORTED_PORTAL_LANGUAGES[0];
}

export function t(key, lang = currentLang) {
  const dict = DICTIONARIES[lang] || EN_TRANSLATIONS;
  if (Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
  if (Object.prototype.hasOwnProperty.call(EN_TRANSLATIONS, key)) return EN_TRANSLATIONS[key];
  return key;
}

export function applyDocumentLanguageAttributes(lang = currentLang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang;
  if (document.body) {
    document.body.setAttribute('data-portal-lang', lang);
  }
}

export function applyDomTranslations(rootEl = document, lang = currentLang) {
  if (!rootEl || typeof rootEl.querySelectorAll !== 'function') return;
  applyDocumentLanguageAttributes(lang);

  rootEl.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key, lang);
  });

  rootEl.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key, lang));
  });

  rootEl.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) el.setAttribute('aria-label', t(key, lang));
  });

  rootEl.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key) el.setAttribute('title', t(key, lang));
  });

  const selectEl = document.getElementById('header-lang-select');
  if (selectEl && selectEl.value !== lang) {
    selectEl.value = lang;
  }
}

export function setPortalLanguage(nextLang, { notify = true } = {}) {
  const normalized = String(nextLang || 'en').trim().toLowerCase();
  const safe = DICTIONARIES[normalized] ? normalized : 'en';
  currentLang = safe;
  try {
    localStorage.setItem(PORTAL_LANG_STORAGE_KEY, safe);
  } catch (_) {
    // Ignore private mode storage restriction
  }
  applyDomTranslations(document, safe);
  if (notify) {
    listeners.forEach((cb) => {
      try {
        cb(safe);
      } catch (err) {
        console.error('Language listener error:', err);
      }
    });
  }
  return safe;
}

export function onPortalLanguageChange(callback) {
  if (typeof callback !== 'function') return () => {};
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function getLocalizedTopicName(cat, lang = currentLang) {
  if (!cat) return '';
  if (lang === 'en' || cat.is_custom) return cat.name || '';
  const key = `topic.${cat.id}.name`;
  const val = t(key, lang);
  return val !== key ? val : (cat.name || '');
}

export function getLocalizedTopicDesc(cat, lang = currentLang) {
  if (!cat) return '';
  if (lang === 'en' || cat.is_custom) return cat.description || '';
  const key = `topic.${cat.id}.desc`;
  const val = t(key, lang);
  return val !== key ? val : (cat.description || '');
}

export function getLocalizedContentType(contentType, lang = currentLang) {
  const raw = String(contentType || '').trim();
  if (!raw || lang === 'en') return raw;
  const key = `ctype.${raw}`;
  const val = t(key, lang);
  return val !== key ? val : raw;
}

export function getLocalizedFileType(fileType, lang = currentLang) {
  const raw = String(fileType || '').trim();
  if (!raw || lang === 'en') return raw;
  const key = `ftype.${raw}`;
  const val = t(key, lang);
  return val !== key ? val : raw;
}

export function getLocalizedLanguageBadge(docLanguage, lang = currentLang) {
  const raw = String(docLanguage || '').trim();
  const lower = raw.toLowerCase();
  const prefix = t('lang.prefix', lang);
  let name = raw || t('lang.unknown', lang);
  if (lower.includes('bilingual')) name = t('lang.bilingual', lang);
  else if (lower === 'english') name = t('lang.english', lang);
  else if (lower === 'bengali') name = t('lang.bengali', lang);
  else if (lower === 'hindi') name = t('lang.hindi', lang);
  else if (!raw || lower === 'unknown') name = t('lang.unknown', lang);
  return `${prefix}: ${name}`;
}

export function getTranslationStatusLabel(statusCode, lang = currentLang) {
  const code = String(statusCode || 'pending').trim().toLowerCase();
  const key = `doc.status.${code}`;
  const val = t(key, lang);
  return val !== key ? val : t('doc.status.pending', lang);
}

/**
 * Resolves verified reading metadata and text for a given document and target portal language.
 * Uses cached `doc.translations[lang]` first when approved or original_available.
 * Never invents unverified text; reports exact availability status honestly.
 */
export function getDocumentReadingMeta(doc, lang = currentLang) {
  if (!doc) {
    return {
      lang,
      title: '',
      description: '',
      text: '',
      status: 'pending',
      statusLabel: getTranslationStatusLabel('pending', lang),
      isOriginalSource: false,
      hasVerifiedContent: false,
    };
  }

  const record = doc.translations?.[lang] || null;
  const fallbackTitle = doc.englishTitle || doc.title || '';
  const fallbackDesc = doc.description || '';

  if (record && (record.status === 'original_available' || record.status === 'approved')) {
    const text = (record.text || '').trim();
    const title = (record.title || '').trim() || (lang === 'bn' && doc.originalTitle ? doc.originalTitle : fallbackTitle);
    const desc = (record.description || '').trim() || fallbackDesc;
    return {
      lang,
      title,
      description: desc,
      text,
      status: record.status,
      statusLabel: getTranslationStatusLabel(record.status, lang),
      isOriginalSource: Boolean(record.isOriginalSource),
      hasVerifiedContent: Boolean(text || record.hasApprovedContent),
    };
  }

  // Fallback compatibility if record lacks cached `translations` object
  if (lang === 'bn') {
    const origText = (doc.transcription || '').trim();
    const isBnOrig = String(doc.language || '').toLowerCase().includes('bengali');
    if (isBnOrig && origText) {
      return {
        lang: 'bn',
        title: doc.originalTitle || fallbackTitle,
        description: fallbackDesc,
        text: origText,
        status: 'original_available',
        statusLabel: getTranslationStatusLabel('original_available', 'bn'),
        isOriginalSource: true,
        hasVerifiedContent: true,
      };
    }
  } else if (lang === 'hi') {
    const hiText = (doc.hindiTranslation || '').trim();
    if (hiText) {
      return {
        lang: 'hi',
        title: fallbackTitle,
        description: fallbackDesc,
        text: hiText,
        status: 'approved',
        statusLabel: getTranslationStatusLabel('approved', 'hi'),
        isOriginalSource: false,
        hasVerifiedContent: true,
      };
    }
  } else if (lang === 'en') {
    const isEnOrig = String(doc.language || '').toLowerCase() === 'english';
    const text = isEnOrig ? (doc.transcription || doc.description || '') : (doc.englishTranslation || '');
    const st = isEnOrig ? 'original_available' : text ? 'approved' : 'pending';
    return {
      lang: 'en',
      title: fallbackTitle,
      description: fallbackDesc,
      text,
      status: st,
      statusLabel: getTranslationStatusLabel(st, 'en'),
      isOriginalSource: isEnOrig,
      hasVerifiedContent: Boolean(text.trim()),
    };
  }

  const st = record?.status || 'pending';
  return {
    lang,
    title: fallbackTitle,
    description: fallbackDesc,
    text: '',
    status: st,
    statusLabel: getTranslationStatusLabel(st, lang),
    isOriginalSource: false,
    hasVerifiedContent: false,
  };
}

const CORPUS_CACHE = { en: {}, bn: null, hi: null };
const CORPUS_PROMISES = {};
const CORPUS_VERSION = '20261221-p62';

function normalizeLookupText(text) {
  return String(text || '').replace(/\s+/g, ' ').trim();
}

export async function ensureTranslationCorpusLoaded(lang = currentLang) {
  const safe = DICTIONARIES[lang] ? lang : 'en';
  if (safe === 'en') return CORPUS_CACHE.en;
  if (CORPUS_CACHE[safe]) return CORPUS_CACHE[safe];
  if (CORPUS_PROMISES[safe]) return CORPUS_PROMISES[safe];

  CORPUS_PROMISES[safe] = (async () => {
    try {
      const resp = await fetch(assetUrl(`/assets/i18n/corpus-${safe}.json?v=${CORPUS_VERSION}`), {
        credentials: 'same-origin',
      });
      if (resp.ok) {
        const parsed = await resp.json();
        if (parsed && typeof parsed === 'object') {
          CORPUS_CACHE[safe] = parsed;
          return CORPUS_CACHE[safe];
        }
      }
    } catch (err) {
      console.warn(`Unable to load i18n corpus for ${safe}:`, err);
    }
    CORPUS_CACHE[safe] = {};
    return CORPUS_CACHE[safe];
  })();
  return CORPUS_PROMISES[safe];
}

function lookupCorpusTranslation(dict, raw) {
  const norm = normalizeLookupText(raw);
  if (!norm) return null;
  if (Object.prototype.hasOwnProperty.call(dict, norm) && dict[norm]) {
    return dict[norm];
  }
  if (norm.endsWith(':')) {
    const base = norm.slice(0, -1).trim();
    if (base && Object.prototype.hasOwnProperty.call(dict, base) && dict[base]) {
      return `${dict[base]}:`;
    }
  }
  return null;
}

export function translateCorpusText(text, lang = currentLang) {
  const safe = DICTIONARIES[lang] ? lang : 'en';
  const raw = String(text ?? '');
  if (safe === 'en' || !raw.trim()) return raw;
  const dict = CORPUS_CACHE[safe];
  if (!dict) return raw;
  const hit = lookupCorpusTranslation(dict, raw);
  if (!hit) return raw;
  const lead = raw.match(/^\s*/)?.[0] || '';
  const trail = raw.match(/\s*$/)?.[0] || '';
  return `${lead}${hit}${trail}`;
}

export function translateRenderedContainer(rootEl, lang = currentLang) {
  if (!rootEl || typeof document === 'undefined') return;
  const safe = DICTIONARIES[lang] ? lang : 'en';
  if (safe === 'en') return;

  const dict = CORPUS_CACHE[safe];
  if (!dict || typeof dict !== 'object') return;

  const skipSelector = 'script, style, noscript, pre, code, textarea, input, select, option, [data-no-i18n], [lang="bn"], [lang="hi"]';

  // Pass 1: Translate cohesive block prose containing only simple inline formatting (strong/em/b/i)
  const blockSkipChildSelector = 'a, button, input, select, textarea, pre, code, [lang="bn"], [lang="hi"], [data-no-i18n], svg, img, table, ul, ol, div, p, span[class*="badge"], span[class*="num"]';
  rootEl.querySelectorAll('p, li, dd, dt, figcaption, blockquote, summary').forEach((el) => {
    if (el.closest(skipSelector)) return;
    if (el.hasAttribute('data-i18n') || el.querySelector(blockSkipChildSelector)) return;
    const hit = lookupCorpusTranslation(dict, el.textContent);
    if (hit) {
      el.textContent = hit;
      el.dataset.i18nBlockDone = '1';
    }
  });

  // Pass 2: Walk remaining text nodes inside the container (headings, buttons, links, cards, labels)
  const walker = document.createTreeWalker(
    rootEl,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest(`${skipSelector}, [data-i18n-block-done="1"]`)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    }
  );

  const nodes = [];
  let cur = walker.nextNode();
  while (cur) {
    nodes.push(cur);
    cur = walker.nextNode();
  }

  for (const node of nodes) {
    const raw = node.nodeValue;
    const hit = lookupCorpusTranslation(dict, raw);
    if (hit) {
      const lead = raw.match(/^\s*/)?.[0] || '';
      const trail = raw.match(/\s*$/)?.[0] || '';
      node.nodeValue = `${lead}${hit}${trail}`;
    }
  }

  // Pass 3: Translate interactive element attributes where present
  rootEl.querySelectorAll('[title], [aria-label], [placeholder]').forEach((el) => {
    if (el.closest(skipSelector)) return;
    ['title', 'aria-label', 'placeholder'].forEach((attr) => {
      const val = el.getAttribute(attr);
      if (!val) return;
      const hit = lookupCorpusTranslation(dict, val);
      if (hit) el.setAttribute(attr, hit);
    });
  });
}
