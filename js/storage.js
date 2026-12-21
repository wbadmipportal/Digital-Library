/**
 * WBADMIP Dual-Mode Data Repository (Static GitHub Pages + Django REST API)
 * ---------------------------------------------------------------------------
 * In 'static' mode (GitHub Pages / CDN), serves exported read-only approved
 * public snapshots from `data/*.json` and approved public assets cleanly.
 * In 'django' mode, routes through Django REST APIs with authentication and CSRF.
 */

import { apiFetch } from './api.js';
import { assetUrl, isStaticMode } from './config.js';

export const CURRENT_SEED_VERSION = '2026-12-21-digital-library-static-v1';

const READ_ONLY_MSG =
  'This portal is deployed as a public read-only Digital Library on GitHub Pages. Upload, editing, authentication, and admin actions require the Django + PostgreSQL backend.';

let cachedAuthState = {
  authenticated: false,
  user: null,
  two_factor_required: false,
  two_factor_verified: false,
  staticReadOnly: isStaticMode(),
};

const staticJsonCache = new Map();

async function fetchStaticJson(relPath) {
  if (staticJsonCache.has(relPath)) {
    return staticJsonCache.get(relPath);
  }
  const resp = await fetch(assetUrl(relPath), { credentials: 'same-origin' });
  if (!resp.ok) {
    throw new Error(`Unable to load static library dataset: ${relPath} (${resp.status})`);
  }
  const parsed = await resp.json();
  staticJsonCache.set(relPath, parsed);
  return parsed;
}

export async function fetchSessionState() {
  if (isStaticMode()) {
    cachedAuthState = {
      authenticated: false,
      user: null,
      two_factor_required: false,
      two_factor_verified: false,
      staticReadOnly: true,
    };
    return cachedAuthState;
  }
  try {
    const me = await apiFetch('/api/auth/me/');
    cachedAuthState = me || { authenticated: false, user: null };
    return cachedAuthState;
  } catch (_) {
    cachedAuthState = { authenticated: false, user: null };
    return cachedAuthState;
  }
}

export async function initStorage() {
  await fetchSessionState();
  return { migrated: false, version: CURRENT_SEED_VERSION };
}

export async function listCategories() {
  if (isStaticMode()) {
    return fetchStaticJson('/data/categories.json');
  }
  return apiFetch('/api/public/categories/');
}

export async function listContentTypes() {
  if (isStaticMode()) {
    return fetchStaticJson('/data/content-types.json');
  }
  return apiFetch('/api/public/content-types/');
}

function hydrateStaticDocument(doc) {
  if (!doc || typeof doc !== 'object') return doc;
  const overview = doc.overview && typeof doc.overview === 'object' ? { ...doc.overview } : {};
  const thumb = doc.thumbnailUrl || overview.thumbnailUrl || '';
  const hydratedThumb = thumb ? assetUrl(thumb) : '';
  if (hydratedThumb) overview.thumbnailUrl = hydratedThumb;
  return {
    ...doc,
    overview,
    thumbnailUrl: hydratedThumb,
    contentUrl: doc.contentUrl ? assetUrl(doc.contentUrl) : '',
    downloadUrl: doc.downloadUrl ? assetUrl(doc.downloadUrl) : '',
  };
}

export async function listDocuments(authState = cachedAuthState) {
  if (isStaticMode()) {
    const raw = await fetchStaticJson('/data/documents.json');
    const items = Array.isArray(raw) ? raw : raw?.results || [];
    return items.map(hydrateStaticDocument);
  }
  const isAdmin =
    authState &&
    authState.authenticated &&
    authState.user?.role === 'super_admin' &&
    authState.two_factor_verified === true;

  if (isAdmin) {
    const data = await apiFetch('/api/admin/documents/?status=all');
    return Array.isArray(data) ? data : data?.results || [];
  }
  const data = await apiFetch('/api/public/documents/');
  return Array.isArray(data) ? data : data?.results || [];
}

export async function listMySubmissions() {
  if (isStaticMode()) return [];
  const data = await apiFetch('/api/documents/my-submissions/');
  return Array.isArray(data) ? data : data?.results || [];
}

export async function getDocumentById(id) {
  if (isStaticMode()) {
    const docs = await listDocuments();
    const target = decodeURIComponent(String(id || ''));
    const found = docs.find((d) => String(d.id) === target || String(d.uuid) === target);
    if (!found) {
      throw new Error('Requested document was not found in the public Digital Library.');
    }
    return found;
  }
  return apiFetch(`/api/public/documents/${encodeURIComponent(id)}/`);
}

export async function listGalleryPhotos() {
  if (isStaticMode()) {
    const payload = await fetchStaticJson('/data/gallery.json');
    const results = (payload?.results || []).map((p) => ({
      ...p,
      image_url: p.image_url ? assetUrl(p.image_url) : p.source_url || '',
    }));
    return {
      source_website: payload?.source_website || 'https://wbadmip.wb.gov.in/gallery',
      total_photos: results.length,
      results,
    };
  }
  return apiFetch('/api/gallery/');
}

function rejectStaticMutation() {
  throw new Error(READ_ONLY_MSG);
}

export async function uploadDocumentMultipart(formData) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/documents/upload/', { method: 'POST', body: formData });
}

export async function resubmitDocumentMultipart(docRef, formData) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/documents/${encodeURIComponent(docRef)}/resubmit/`, { method: 'POST', body: formData });
}

export async function saveDocument(doc) {
  if (isStaticMode()) rejectStaticMutation();
  const targetUuid = doc.uuid || doc.id;
  return apiFetch(`/api/admin/documents/${encodeURIComponent(targetUuid)}/`, { method: 'PATCH', body: doc });
}

export async function manageDocumentTranslation(docUuid, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/documents/${encodeURIComponent(docUuid)}/translations/`, { method: 'POST', body: payload });
}

export async function deleteDocument(docUuid, reason = 'Deleted by Super Admin') {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/documents/${encodeURIComponent(docUuid)}/`, {
    method: 'DELETE',
    body: { confirm: true, reason },
  });
}

export async function saveCategory(cat) {
  if (isStaticMode()) rejectStaticMutation();
  if (cat.isNew) {
    return apiFetch('/api/admin/categories/', {
      method: 'POST',
      body: { id: cat.id, name: cat.name, order: cat.order || 99, description: cat.description || '' },
    });
  }
  return apiFetch(`/api/admin/categories/${encodeURIComponent(cat.id)}/`, {
    method: 'PATCH',
    body: { name: cat.name, order: cat.order, description: cat.description || '' },
  });
}

export async function deleteCategory(categoryId) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/categories/${encodeURIComponent(categoryId)}/`, { method: 'DELETE' });
}

export async function adminCreateContentType(name, order = 99) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/content-types/', { method: 'POST', body: { name, order } });
}

// Legacy no-op compatibility shims
export async function saveFileBlob() {
  return null;
}

export async function getFileBlob() {
  return null;
}

// Super Admin API Helpers (Django backend only)
export async function adminGetOverview() {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/overview/');
}

export async function adminReviewDocument(docUuid, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/documents/${encodeURIComponent(docUuid)}/review/`, { method: 'POST', body: payload });
}

export async function adminListAccessRequests(statusFilter = '') {
  if (isStaticMode()) rejectStaticMutation();
  const qs = statusFilter ? `?status=${encodeURIComponent(statusFilter)}` : '';
  const data = await apiFetch(`/api/admin/accounts/access-requests/${qs}`);
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminApproveAccessRequest(reqId, role = 'viewer_contributor', reviewNote = '') {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/access-requests/${encodeURIComponent(reqId)}/approve/`, {
    method: 'POST',
    body: { role, review_note: reviewNote },
  });
}

export async function adminRejectAccessRequest(reqId, reviewNote) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/access-requests/${encodeURIComponent(reqId)}/reject/`, {
    method: 'POST',
    body: { review_note: reviewNote },
  });
}

export async function adminListUsers() {
  if (isStaticMode()) rejectStaticMutation();
  const data = await apiFetch('/api/admin/accounts/users/');
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminCreateUser(payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/accounts/users/', { method: 'POST', body: payload });
}

export async function adminToggleUserActive(userUuid, isActive) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/users/${encodeURIComponent(userUuid)}/toggle-active/`, {
    method: 'POST',
    body: { is_active: isActive },
  });
}

export async function adminUpdateUserRole(userUuid, role) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/users/${encodeURIComponent(userUuid)}/role/`, {
    method: 'POST',
    body: { role },
  });
}

export async function adminResetUserPassword(userUuid) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/users/${encodeURIComponent(userUuid)}/reset-password/`, { method: 'POST' });
}

export async function adminRevokeUserSessions(userUuid) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/accounts/users/${encodeURIComponent(userUuid)}/revoke-sessions/`, { method: 'POST' });
}

export async function adminListAuditLogs(filters = {}) {
  if (isStaticMode()) rejectStaticMutation();
  const params = new URLSearchParams();
  if (filters.action) params.set('action', filters.action);
  if (filters.result) params.set('result', filters.result);
  if (filters.actor) params.set('actor', filters.actor);
  const qs = params.toString() ? `?${params.toString()}` : '';
  const data = await apiFetch(`/api/admin/audit/${qs}`);
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminListBackups() {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/backups/');
}

export async function adminCreateBackup(notes = '') {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/backups/', { method: 'POST', body: { notes } });
}

export async function adminVerifyBackup(backupId) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/backups/${encodeURIComponent(backupId)}/verify/`, { method: 'POST' });
}

// Media Centre / YouTube API Helpers
export async function listMediaCategories() {
  if (isStaticMode()) {
    return fetchStaticJson('/data/media-categories.json');
  }
  return apiFetch('/api/media/categories/');
}

export async function listYouTubeVideos(filters = {}) {
  if (isStaticMode()) {
    const payload = await fetchStaticJson('/data/youtube.json');
    let list = [...(payload?.results || [])];
    const q = (filters.query || '').trim().toLowerCase();
    if (q) {
      list = list.filter((v) =>
        [v.title, v.description, v.channel_name, v.categoryName, v.scheme_or_activity]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
    if (filters.category && filters.category !== 'all') {
      list = list.filter((v) => v.category_id === filters.category || v.category === filters.category);
    }
    if (filters.featuredOnly) {
      list = list.filter((v) => Boolean(v.featured));
    }
    const sortBy = (filters.sort || 'latest').toLowerCase();
    list.sort((a, b) => {
      if (sortBy === 'oldest') return Date.parse(a.published_at || 0) - Date.parse(b.published_at || 0);
      if (sortBy === 'views') return (b.view_count || 0) - (a.view_count || 0);
      if (sortBy === 'likes') return (b.like_count || 0) - (a.like_count || 0);
      if (sortBy === 'featured') return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      return Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0);
    });
    return {
      channel: payload?.channel || {},
      results: list,
    };
  }
  const params = new URLSearchParams();
  if (filters.query) params.set('q', filters.query);
  if (filters.category && filters.category !== 'all') params.set('category', filters.category);
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.featuredOnly) params.set('featured', 'true');
  const qs = params.toString() ? `?${params.toString()}` : '';
  return apiFetch(`/api/media/youtube/${qs}`);
}

export async function getYouTubeVideo(videoId) {
  if (isStaticMode()) {
    const payload = await fetchStaticJson('/data/youtube.json');
    const found = (payload?.results || []).find((v) => v.youtube_video_id === videoId);
    if (!found) throw new Error('Video not found in static library.');
    return found;
  }
  return apiFetch(`/api/media/youtube/${encodeURIComponent(videoId)}/`);
}

export async function adminListYouTubeVideos(statusFilter = 'all') {
  if (isStaticMode()) rejectStaticMutation();
  const qs = statusFilter && statusFilter !== 'all' ? `?status=${encodeURIComponent(statusFilter)}` : '';
  const data = await apiFetch(`/api/admin/media/youtube/${qs}`);
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminLookupYouTubeVideo(urlOrId) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/media/youtube/preview-lookup/', { method: 'POST', body: { url_or_id: urlOrId } });
}

export async function adminCreateYouTubeVideo(payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/media/youtube/', { method: 'POST', body: payload });
}

export async function adminUpdateYouTubeVideo(videoUuid, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/media/youtube/${encodeURIComponent(videoUuid)}/`, { method: 'PATCH', body: payload });
}

export async function adminDeleteYouTubeVideo(videoUuid) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/media/youtube/${encodeURIComponent(videoUuid)}/`, { method: 'DELETE' });
}

export async function adminListGalleryPhotos() {
  if (isStaticMode()) rejectStaticMutation();
  const data = await apiFetch('/api/admin/gallery/');
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminUploadGalleryPhoto(formData) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/gallery/', { method: 'POST', body: formData });
}

export async function adminUpdateGalleryPhoto(photoId, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/gallery/${encodeURIComponent(photoId)}/`, { method: 'PATCH', body: payload });
}

export async function adminDeleteGalleryPhoto(photoId) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/gallery/${encodeURIComponent(photoId)}/`, { method: 'DELETE' });
}

// Media Centre / Verified Social Channels & Public Blog/Social Posts
export async function listPublicSocialChannels() {
  if (isStaticMode()) {
    return fetchStaticJson('/data/social-channels.json');
  }
  return apiFetch('/api/media/social/channels/');
}

export async function listPublicSocialPosts(filters = {}) {
  if (isStaticMode()) {
    const payload = await fetchStaticJson('/data/social-posts.json');
    let list = [...(payload?.results || [])];
    if (filters.platform) {
      list = list.filter((sp) => sp.platform === filters.platform);
    }
    const q = (filters.query || '').trim().toLowerCase();
    if (q) {
      list = list.filter((sp) =>
        [sp.title, sp.caption_or_excerpt, sp.full_text, sp.author_name]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
    if (filters.featuredOnly) {
      list = list.filter((sp) => Boolean(sp.featured));
    }
    if (filters.sort === 'oldest') {
      list.sort((a, b) => Date.parse(a.published_at || 0) - Date.parse(b.published_at || 0));
    } else {
      list.sort((a, b) => Date.parse(b.published_at || 0) - Date.parse(a.published_at || 0));
    }
    if (filters.limit && Number(filters.limit) > 0) {
      list = list.slice(0, Number(filters.limit));
    }
    return {
      channels: payload?.channels || [],
      results: list,
    };
  }
  const params = new URLSearchParams();
  if (filters.platform) params.set('platform', filters.platform);
  if (filters.query) params.set('q', filters.query);
  if (filters.category && filters.category !== 'all') params.set('category', filters.category);
  if (filters.sort) params.set('sort', filters.sort);
  if (filters.featuredOnly) params.set('featured', 'true');
  if (filters.limit) params.set('limit', String(filters.limit));
  const qs = params.toString() ? `?${params.toString()}` : '';
  return apiFetch(`/api/media/social/posts/${qs}`);
}

export async function adminListSocialChannels() {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/media/social/channels/');
}

export async function adminUpdateSocialChannel(platform, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/media/social/channels/${encodeURIComponent(platform)}/`, { method: 'PATCH', body: payload });
}

export async function adminListSocialPosts(filters = {}) {
  if (isStaticMode()) rejectStaticMutation();
  const params = new URLSearchParams();
  if (filters.platform && filters.platform !== 'all') params.set('platform', filters.platform);
  if (filters.status && filters.status !== 'all') params.set('status', filters.status);
  if (filters.query) params.set('q', filters.query);
  const qs = params.toString() ? `?${params.toString()}` : '';
  const data = await apiFetch(`/api/admin/media/social/posts/${qs}`);
  return Array.isArray(data) ? data : data?.results || [];
}

export async function adminCreateSocialPost(payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch('/api/admin/media/social/posts/', { method: 'POST', body: payload });
}

export async function adminUpdateSocialPost(postId, payload) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/media/social/posts/${encodeURIComponent(postId)}/`, { method: 'PATCH', body: payload });
}

export async function adminDeleteSocialPost(postId) {
  if (isStaticMode()) rejectStaticMutation();
  return apiFetch(`/api/admin/media/social/posts/${encodeURIComponent(postId)}/`, { method: 'DELETE' });
}
