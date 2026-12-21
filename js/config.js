/**
 * Portable Deployment & Environment Configuration
 * -----------------------------------------------
 * Separates frontend deployment mode, project base path, API base URL,
 * and document/asset resolution so the same UI runs cleanly on:
 *   - GitHub Pages (https://wbadmipportal.github.io/Digital-Library/)
 *   - Vercel / Static CDN root ('/')
 *   - Future Django + PostgreSQL + dedicated object storage backend
 */

export const PORTAL_CONFIG = {
  // 'static' = read-only GitHub Pages / CDN deployment reading exported JSON snapshots
  // 'django' = full live Django REST backend with authentication, uploads, and audit logs
  mode: 'static',
  githubPagesSlug: 'Digital-Library',
  apiBaseUrl: '',
  dataDir: 'data',
  assetsDir: 'assets',
  vendorDir: 'vendor',
  migrationTargets: ['GitHub Pages (current)', 'Vercel', 'Government NIC/State Hosting', 'Django + PostgreSQL + Object Storage'],
};

let cachedBasePath = null;

export function detectBasePath() {
  if (cachedBasePath !== null) return cachedBasePath;
  if (typeof window === 'undefined') {
    cachedBasePath = '/';
    return cachedBasePath;
  }

  const host = (window.location.hostname || '').toLowerCase();
  const pathname = window.location.pathname || '/';
  const slugPrefix = `/${PORTAL_CONFIG.githubPagesSlug}`;

  if (
    host.endsWith('.github.io') ||
    pathname === slugPrefix ||
    pathname.startsWith(`${slugPrefix}/`)
  ) {
    cachedBasePath = `${slugPrefix}/`;
    return cachedBasePath;
  }

  cachedBasePath = '/';
  return cachedBasePath;
}

export function isStaticMode() {
  return PORTAL_CONFIG.mode === 'static';
}

export function stripBasePath(pathname = '/') {
  const base = detectBasePath().replace(/\/+$/, '');
  let clean = (pathname || '/').replace(/\/+$/, '') || '/';
  if (base && (clean === base || clean.startsWith(`${base}/`))) {
    clean = clean.slice(base.length) || '/';
  }
  return clean;
}

export function routeUrl(routePath = '/') {
  const base = detectBasePath().replace(/\/+$/, '');
  const raw = String(routePath || '/');
  if (raw.startsWith('#')) {
    return `${base || ''}/${raw}`;
  }
  const normalized = raw.startsWith('/') ? raw : `/${raw}`;
  if (normalized === '/') return `${base}/` || '/';
  return `${base}${normalized}`;
}

export function assetUrl(url) {
  const raw = String(url ?? '').trim();
  if (!raw) return '';
  if (
    raw.startsWith('http://') ||
    raw.startsWith('https://') ||
    raw.startsWith('blob:') ||
    raw.startsWith('data:')
  ) {
    return raw;
  }
  const base = detectBasePath();
  if (base !== '/' && raw.startsWith(base)) {
    return raw;
  }
  const cleanRel = raw.replace(/^\.?\//, '');
  return `${base}${cleanRel}`;
}

export function apiUrl(path) {
  const raw = String(path || '');
  if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
  const prefix = (PORTAL_CONFIG.apiBaseUrl || '').replace(/\/+$/, '');
  return `${prefix}${raw.startsWith('/') ? raw : `/${raw}`}`;
}

/**
 * Restores SPA clean routes when GitHub Pages 404.html redirects `?p=/subpath`.
 */
export function restoreSpaRedirect() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search || '');
  const target = params.get('p');
  if (!target) return;

  const extraQuery = params.get('q');
  const cleanTarget = target.startsWith('/') ? target : `/${target}`;
  const fullUrl =
    routeUrl(cleanTarget) +
    (extraQuery ? `?${extraQuery}` : '') +
    (window.location.hash || '');

  window.history.replaceState(null, '', fullUrl);
}
