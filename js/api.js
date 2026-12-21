/**
 * Secure Django REST API Client (Session + CSRF, No localStorage Secrets)
 * ------------------------------------------------------------------------
 */

import { apiUrl, isStaticMode } from './config.js';

export function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split(';') : [];
  for (let i = 0; i < cookies.length; i += 1) {
    const part = cookies[i].trim();
    if (part.startsWith(`${name}=`)) {
      return decodeURIComponent(part.slice(name.length + 1));
    }
  }
  return '';
}

export async function ensureCsrfToken() {
  if (isStaticMode()) return '';
  let token = getCookie('csrftoken');
  if (!token) {
    const resp = await fetch(apiUrl('/api/auth/csrf/'), { credentials: 'same-origin' });
    if (resp.ok) {
      const data = await resp.json().catch(() => ({}));
      token = data.csrfToken || getCookie('csrftoken');
    }
  }
  return token;
}

export async function apiFetch(url, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  if (isStaticMode() && String(url || '').startsWith('/api/')) {
    throw new Error('This portal is running as a read-only static GitHub Pages library. Live Django backend APIs are disabled.');
  }
  const targetUrl = String(url || '').startsWith('/api/') ? apiUrl(url) : url;
  const headers = { ...(options.headers || {}) };
  let body = options.body;

  if (body && !(body instanceof FormData) && typeof body === 'object') {
    if (!headers['Content-Type']) {
      headers['Content-Type'] = 'application/json';
    }
    body = JSON.stringify(body);
  }

  if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
    const csrf = await ensureCsrfToken();
    if (csrf) {
      headers['X-CSRFToken'] = csrf;
    }
  }

  const response = await fetch(targetUrl, {
    ...options,
    method,
    headers,
    body,
    credentials: 'same-origin',
    cache: 'no-store',
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = (response.headers.get('Content-Type') || '').toLowerCase();
  let payload = null;
  if (contentType.includes('application/json')) {
    payload = await response.json().catch(() => null);
  } else {
    const text = await response.text().catch(() => '');
    payload = text ? { detail: text } : null;
  }

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    if (payload) {
      if (typeof payload.detail === 'string' && payload.detail) {
        message = payload.detail;
      } else if (typeof payload === 'object') {
        const firstVal = Object.values(payload)[0];
        if (Array.isArray(firstVal) && firstVal[0]) {
          message = String(firstVal[0]);
        } else if (typeof firstVal === 'string') {
          message = firstVal;
        }
      }
    }
    const err = new Error(message);
    err.status = response.status;
    err.data = payload;
    throw err;
  }

  return payload;
}
