/**
 * Filtering, Sorting, Standard File Type & Language Display Helpers
 * -----------------------------------------------------------------
 * Enforces standard File Type labels (Image, PDF, Word Document, Presentation,
 * Spreadsheet, CSV File, Text File, Video, Audio, Image (TIFF), Image (SVG), Archive)
 * separately from Content Type (IEC Material, Technical Guide, etc.)
 * and explicit "Language: <Name>" display.
 */

import { getLocalizedLanguageBadge } from './i18n.js';

export const CONTENT_TYPES = [
  'Training Manual',
  'IEC Material',
  'Report / Format',
  'Technical Guide',
  'Success Story',
  'Photograph',
  'Presentation',
  'Video / Media Reference',
];

export const STANDARD_FILE_TYPES = [
  'PDF',
  'Image',
  'Word Document',
  'Presentation',
  'Spreadsheet',
  'CSV File',
  'Text File',
  'Video',
  'Audio',
  'Image (TIFF)',
  'Image (SVG)',
  'Archive',
];

export function escapeHtml(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatBytes(bytes) {
  if (bytes === null || bytes === undefined || Number.isNaN(Number(bytes))) {
    return 'Unknown size';
  }
  const num = Number(bytes);
  if (num < 1024) return `${num} B`;
  if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
  return `${(num / (1024 * 1024)).toFixed(2)} MB`;
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return 'Date not recorded';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Normalizes any extension, MIME type, or legacy file-type string to the standard UI label.
 */
export function normalizeStandardFileType(rawType = '', fileName = '', mimeType = '') {
  const lowerName = (fileName || '').toLowerCase();
  const lowerMime = (mimeType || '').toLowerCase();
  const upperRaw = (rawType || '').toUpperCase().trim();

  if (lowerName.endsWith('.tiff') || lowerName.endsWith('.tif') || lowerMime === 'image/tiff' || upperRaw === 'IMAGE (TIFF)' || upperRaw === 'TIFF') {
    return 'Image (TIFF)';
  }
  if (lowerName.endsWith('.svg') || lowerMime === 'image/svg+xml' || upperRaw === 'IMAGE (SVG)' || upperRaw === 'SVG') {
    return 'Image (SVG)';
  }
  if (/\.(jpe?g|png|webp|gif|bmp)$/i.test(lowerName) || lowerMime.startsWith('image/') || upperRaw === 'IMAGE') {
    return 'Image';
  }
  if (lowerName.endsWith('.pdf') || lowerMime === 'application/pdf' || upperRaw === 'PDF') {
    return 'PDF';
  }
  if (/\.(docx?)$/i.test(lowerName) || lowerMime.includes('wordprocessingml') || lowerMime === 'application/msword' || upperRaw === 'DOCX' || upperRaw === 'DOC' || upperRaw === 'WORD DOCUMENT') {
    return 'Word Document';
  }
  if (/\.(pptx?)$/i.test(lowerName) || lowerMime.includes('presentationml') || lowerMime === 'application/vnd.ms-powerpoint' || upperRaw === 'PPTX' || upperRaw === 'PPT' || upperRaw === 'PRESENTATION') {
    return 'Presentation';
  }
  if (/\.(xlsx?)$/i.test(lowerName) || lowerMime.includes('spreadsheetml') || lowerMime === 'application/vnd.ms-excel' || upperRaw === 'XLSX' || upperRaw === 'XLS' || upperRaw === 'SPREADSHEET') {
    return 'Spreadsheet';
  }
  if (lowerName.endsWith('.csv') || lowerMime === 'text/csv' || upperRaw === 'CSV' || upperRaw === 'CSV FILE') {
    return 'CSV File';
  }
  if (/\.(txt|md|log)$/i.test(lowerName) || lowerMime === 'text/plain' || lowerMime === 'text/markdown' || upperRaw === 'TXT' || upperRaw === 'MD' || upperRaw === 'TEXT FILE') {
    return 'Text File';
  }
  if (/\.(mp4|mov|webm|mkv)$/i.test(lowerName) || lowerMime.startsWith('video/') || upperRaw === 'VIDEO') {
    return 'Video';
  }
  if (/\.(mp3|wav|ogg|m4a)$/i.test(lowerName) || lowerMime.startsWith('audio/') || upperRaw === 'AUDIO') {
    return 'Audio';
  }
  if (lowerName.endsWith('.zip') || lowerMime === 'application/zip' || upperRaw === 'ZIP' || upperRaw === 'ARCHIVE') {
    return 'Archive';
  }
  return rawType || 'Document';
}

export function detectFileTypeFromName(fileName = '', mimeType = '') {
  return normalizeStandardFileType('', fileName, mimeType);
}

/**
 * Always formats language metadata with the explicit prefix `Language: ...`.
 */
export function formatLanguageLabel(language) {
  return getLocalizedLanguageBadge(language);
}

export function getUniqueLanguages(documents) {
  const set = new Set();
  documents.forEach((doc) => {
    if (doc.language) set.add(doc.language);
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function getUniqueContentTypes(documents) {
  const set = new Set(documents.map((d) => d.contentType).filter(Boolean));
  return CONTENT_TYPES.filter((ct) => set.has(ct)).concat(
    Array.from(set).filter((ct) => !CONTENT_TYPES.includes(ct))
  );
}

export function getUniqueFileTypes(documents) {
  const set = new Set(
    documents.map((d) => normalizeStandardFileType(d.fileType, d.fileName, d.mimeType)).filter(Boolean)
  );
  return STANDARD_FILE_TYPES.filter((ft) => set.has(ft)).concat(
    Array.from(set).filter((ft) => !STANDARD_FILE_TYPES.includes(ft))
  );
}

export function filterDocuments(documents, criteria = {}, categoryMap = {}) {
  const {
    query = '',
    categoryId = 'all',
    contentType = 'all',
    contentTypes = null,
    fileType = 'all',
    language = 'all',
    status = 'confirmed',
  } = criteria;

  const q = query.trim().toLowerCase();

  return documents.filter((doc) => {
    const stdType = normalizeStandardFileType(doc.fileType, doc.fileName, doc.mimeType);
    if (status !== 'all' && doc.status !== status) return false;
    if (categoryId !== 'all' && doc.categoryId !== categoryId) return false;
    if (contentType !== 'all' && doc.contentType !== contentType) return false;
    if (Array.isArray(contentTypes) && contentTypes.length > 0 && !contentTypes.includes(doc.contentType)) {
      return false;
    }
    if (fileType !== 'all' && stdType !== fileType) return false;
    if (language !== 'all' && doc.language !== language) return false;

    if (!q) return true;

    const topicName = categoryMap[doc.categoryId]?.name || '';
    const searchable = [
      doc.title,
      doc.englishTitle || '',
      doc.originalTitle || '',
      doc.description,
      doc.contentType,
      stdType,
      doc.language,
      doc.district || '',
      doc.sourceProjectInfo || '',
      topicName,
      ...(Array.isArray(doc.tags) ? doc.tags : []),
      doc.overview?.about || '',
      ...(Array.isArray(doc.overview?.mainTopics) ? doc.overview.mainTopics : []),
      doc.transcription || '',
      doc.englishTranslation || '',
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(q);
  });
}

export function sortDocuments(documents, sortBy = 'date-desc') {
  const copy = [...documents];

  copy.sort((a, b) => {
    if (sortBy === 'name-asc') {
      return (a.title || '').localeCompare(b.title || '');
    }
    if (sortBy === 'name-desc') {
      return (b.title || '').localeCompare(a.title || '');
    }

    const da = a.uploadDate ? Date.parse(a.uploadDate) : 0;
    const db = b.uploadDate ? Date.parse(b.uploadDate) : 0;

    if (sortBy === 'date-asc') {
      if (da === 0 && db === 0) return (a.title || '').localeCompare(b.title || '');
      if (da === 0) return 1;
      if (db === 0) return -1;
      return da - db;
    }

    if (da === 0 && db === 0) return (a.title || '').localeCompare(b.title || '');
    if (da === 0) return 1;
    if (db === 0) return -1;
    return db - da;
  });

  return copy;
}

export function generateDocumentId(prefix = 'wbadmip-doc') {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 6);
  return `${prefix}-${stamp}-${rand}`;
}

export function getFileTypeBadgeKind(stdType = '') {
  const t = String(stdType).toLowerCase();
  if (t.includes('pdf')) return 'pdf';
  if (t.includes('image')) return 'image';
  if (t.includes('presentation')) return 'presentation';
  if (t.includes('video')) return 'video';
  if (t.includes('word') || t.includes('spreadsheet') || t.includes('csv') || t.includes('text')) return 'manual';
  return 'report';
}

export function getContentTypeBadgeKind(contentType = '') {
  const c = String(contentType).toLowerCase();
  if (c.includes('manual') || c.includes('guide')) return 'manual';
  if (c.includes('iec')) return 'iec';
  if (c.includes('report') || c.includes('success') || c.includes('format')) return 'report';
  if (c.includes('presentation')) return 'presentation';
  if (c.includes('video') || c.includes('media')) return 'video';
  if (c.includes('photo') || c.includes('image')) return 'image';
  return 'manual';
}
