/**
 * Custom Super Admin Dashboard (2FA Verified Only)
 * ------------------------------------------------
 * Manage documents (approve/revision/reject/archive/delete), access requests,
 * user accounts/roles/sessions, topics & content types, immutable audit logs,
 * and consistent verified SQLite + file backups.
 */

import { isSuperAdminVerified, show2faModal } from './auth.js';
import { escapeHtml, formatBytes, formatLanguageLabel } from './filters.js';
import {
  adminApproveAccessRequest,
  adminCreateBackup,
  adminCreateContentType,
  adminCreateSocialPost,
  adminCreateUser,
  adminCreateYouTubeVideo,
  adminDeleteGalleryPhoto,
  adminDeleteSocialPost,
  adminDeleteYouTubeVideo,
  adminGetOverview,
  adminListAccessRequests,
  adminListAuditLogs,
  adminListBackups,
  adminListGalleryPhotos,
  adminListSocialChannels,
  adminListSocialPosts,
  adminListUsers,
  adminListYouTubeVideos,
  adminLookupYouTubeVideo,
  adminRejectAccessRequest,
  adminResetUserPassword,
  adminReviewDocument,
  adminRevokeUserSessions,
  adminToggleUserActive,
  adminUpdateGalleryPhoto,
  adminUpdateSocialChannel,
  adminUpdateSocialPost,
  adminUpdateUserRole,
  adminUpdateYouTubeVideo,
  adminUploadGalleryPhoto,
  adminVerifyBackup,
  deleteDocument,
  listMediaCategories,
} from './storage.js';

let activeTab = 'documents';
let docStatusFilter = 'pending';
let socialAdminPlatformFilter = 'all';
let socialAdminStatusFilter = 'all';

function formatIso(isoStr) {
  if (!isoStr) return '—';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
}

function showIssuedTokenModal(actions, title, result) {
  const tokenLine = result.activation_token || result.reset_token || '';
  const pathLine = result.dev_activation_path || (tokenLine ? `/#activate?token=${tokenLine}` : '');
  actions.openModal({
    title,
    bodyHtml: `
      <div class="form-grid">
        <div class="notice-banner notice-banner--info">
          <div>
            <strong>${escapeHtml(result.detail || 'Single-use token generated.')}</strong>
            ${result.user_id ? `<div>Issued User ID: <code>${escapeHtml(result.user_id)}</code></div>` : ''}
          </div>
        </div>
        ${
          tokenLine
            ? `
          <div class="form-group">
            <label class="field-label">Single-Use Activation / Reset Token (Local Handoff)</label>
            <input type="text" class="input" readonly value="${escapeHtml(tokenLine)}">
          </div>
          <div class="form-group">
            <label class="field-label">Direct Local Activation Path</label>
            <input type="text" class="input" readonly value="${escapeHtml(pathLine)}">
          </div>
          <p class="section-subtitle" style="margin:0;">
            In local deployment without SMTP, share this single-use token securely with the user so they can set their own password at <code>#activate</code>. The server never stores passwords in plaintext or shows tokens again.
          </p>
        `
            : `
          <p class="section-subtitle" style="margin:0;">
            Production email delivery mode is active; token was dispatched via configured email backend.
          </p>
        `
        }
      </div>
    `,
    footerHtml: `<button type="button" class="btn btn--primary" id="tok-ok-btn">Close</button>`,
    onBind: (m) => m.querySelector('#tok-ok-btn').addEventListener('click', actions.closeModal),
  });
}

export async function renderSuperAdminView(containerEl, state, actions) {
  const { auth } = state;

  if (!auth || !auth.authenticated) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Super Administrator Sign-In Required</h3>
        <p>Please sign in with an authorized Super Admin User ID and verify Two-Factor Authentication.</p>
        <button type="button" class="btn btn--primary btn--sm" id="sa-login-btn" style="margin-top:0.5rem;">Sign In</button>
      </div>
    `;
    containerEl.querySelector('#sa-login-btn').addEventListener('click', () => actions.openLogin());
    return;
  }

  if (auth.user?.role !== 'super_admin') {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Access Denied (403)</h3>
        <p>Super Administrator privileges are required to access the management console.</p>
        <a href="#dashboard" class="btn btn--secondary btn--sm" style="margin-top:0.5rem;">Return to Dashboard</a>
      </div>
    `;
    return;
  }

  if (!isSuperAdminVerified(auth)) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Two-Factor Authentication Verification Required</h3>
        <p>Verify your TOTP authenticator code to unlock Super Admin controls.</p>
        <button type="button" class="btn btn--primary btn--sm" id="sa-2fa-btn" style="margin-top:0.5rem;">Complete 2FA Verification</button>
      </div>
    `;
    containerEl
      .querySelector('#sa-2fa-btn')
      .addEventListener('click', () => show2faModal(state, actions, Boolean(auth.totp_setup_required)));
    return;
  }

  let overview;
  try {
    overview = await adminGetOverview();
  } catch (err) {
    containerEl.innerHTML = `<div class="empty-state"><h3>Unable to Load Admin Overview</h3><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">Super Admin Security &amp; Governance Console</h1>
        <p class="page-header__subtitle">
          2FA Verified Session (${escapeHtml(auth.user.user_id)}) &bull; Document Approvals, Access Control, Audit Logs &amp; Backups
        </p>
      </div>
      <div class="page-header__actions">
        <a href="#submissions" class="btn btn--secondary btn--sm">+ Upload Document</a>
        <a href="#categories" class="btn btn--secondary btn--sm">Manage Topics</a>
      </div>
    </div>

    <div class="stats-grid" style="margin-bottom:0.9rem;">
      <article class="stat-card">
        <div class="stat-card__top"><span class="stat-card__label">Pending Approvals</span></div>
        <div class="stat-card__value">${overview.pending_approvals}</div>
        <div class="stat-card__hint">Total docs: ${overview.total_documents}</div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span class="stat-card__label">Published Docs</span></div>
        <div class="stat-card__value">${overview.published_documents}</div>
        <div class="stat-card__hint">Revisions req: ${overview.revision_requests}</div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span class="stat-card__label">Pending Access Req</span></div>
        <div class="stat-card__value">${overview.pending_access_requests}</div>
        <div class="stat-card__hint">Total users: ${overview.total_registered_users}</div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span class="stat-card__label">Private Storage</span></div>
        <div class="stat-card__value">${escapeHtml(formatBytes(overview.storage_usage_bytes))}</div>
        <div class="stat-card__hint">Rejected: ${overview.rejected_documents} &bull; Archived: ${overview.archived_documents}</div>
      </article>
      <article class="stat-card">
        <div class="stat-card__top"><span class="stat-card__label">Latest Backup</span></div>
        <div class="stat-card__value" style="font-size:1rem;">${overview.latest_backup ? (overview.latest_backup.verified ? 'Verified' : 'Check') : 'None'}</div>
        <div class="stat-card__hint">${overview.latest_backup ? escapeHtml(formatIso(overview.latest_backup.created_at)) : 'Run backup below'}</div>
      </article>
    </div>

    <div class="pill-tabs" role="tablist" style="margin-bottom:0.85rem;">
      <button type="button" class="pill-tab ${activeTab === 'documents' ? 'is-active' : ''}" data-sa-tab="documents">Documents &amp; Approvals (${overview.pending_approvals})</button>
      <button type="button" class="pill-tab ${activeTab === 'videos' ? 'is-active' : ''}" data-sa-tab="videos">YouTube Videos</button>
      <button type="button" class="pill-tab ${activeTab === 'social' ? 'is-active' : ''}" data-sa-tab="social">Social Media &amp; Blog</button>
      <button type="button" class="pill-tab ${activeTab === 'gallery' ? 'is-active' : ''}" data-sa-tab="gallery">Gallery Photos</button>
      <button type="button" class="pill-tab ${activeTab === 'requests' ? 'is-active' : ''}" data-sa-tab="requests">Access Requests (${overview.pending_access_requests})</button>
      <button type="button" class="pill-tab ${activeTab === 'users' ? 'is-active' : ''}" data-sa-tab="users">Users &amp; Sessions (${overview.total_registered_users})</button>
      <button type="button" class="pill-tab ${activeTab === 'taxonomies' ? 'is-active' : ''}" data-sa-tab="taxonomies">Content Types</button>
      <button type="button" class="pill-tab ${activeTab === 'audit' ? 'is-active' : ''}" data-sa-tab="audit">Audit Logs</button>
      <button type="button" class="pill-tab ${activeTab === 'backups' ? 'is-active' : ''}" data-sa-tab="backups">Backups &amp; Integrity</button>
    </div>

    <div id="sa-tab-body"></div>
  `;

  containerEl.querySelectorAll('[data-sa-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-sa-tab');
      renderSuperAdminView(containerEl, state, actions);
    });
  });

  const tabBody = containerEl.querySelector('#sa-tab-body');
  if (activeTab === 'documents') {
    await renderSaDocumentsTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'videos') {
    await renderSaVideosTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'social') {
    await renderSaSocialTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'gallery') {
    await renderSaGalleryTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'requests') {
    await renderSaRequestsTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'users') {
    await renderSaUsersTab(tabBody, containerEl, state, actions);
  } else if (activeTab === 'taxonomies') {
    renderSaTaxonomiesTab(tabBody, state, actions);
  } else if (activeTab === 'audit') {
    await renderSaAuditTab(tabBody);
  } else if (activeTab === 'backups') {
    await renderSaBackupsTab(tabBody, containerEl, state, actions);
  }
}

async function renderSaDocumentsTab(tabBody, parentEl, state, actions) {
  const { documents, categories } = state;
  const filtered = docStatusFilter === 'all' ? documents : documents.filter((d) => d.status === docStatusFilter);

  tabBody.innerHTML = `
    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Document Lifecycle &amp; Approval Queue</h2>
        <div style="display:flex; gap:0.45rem; align-items:center;">
          <label class="field-label" for="sa-doc-status" style="margin:0;">Filter Status:</label>
          <select id="sa-doc-status" class="select" style="width:auto;">
            <option value="pending" ${docStatusFilter === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="revision_required" ${docStatusFilter === 'revision_required' ? 'selected' : ''}>Revision Required</option>
            <option value="approved" ${docStatusFilter === 'approved' ? 'selected' : ''}>Approved / Published</option>
            <option value="rejected" ${docStatusFilter === 'rejected' ? 'selected' : ''}>Rejected</option>
            <option value="archived" ${docStatusFilter === 'archived' ? 'selected' : ''}>Archived</option>
            <option value="all" ${docStatusFilter === 'all' ? 'selected' : ''}>All Documents</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Document &amp; Submitter</th>
              <th>Format / Scan / SHA-256</th>
              <th>Status &amp; Topic</th>
              <th>Review &amp; Controls</th>
            </tr>
          </thead>
          <tbody>
            ${
              filtered.length === 0
                ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">No documents match status "${escapeHtml(docStatusFilter)}".</td></tr>`
                : filtered
                    .map(
                      (d) => `
              <tr>
                <td>
                  <div style="font-weight:600;"><a href="#document/${encodeURIComponent(d.id)}">${escapeHtml(d.englishTitle || d.title)}</a></div>
                  <div class="section-subtitle">Submitted by: ${escapeHtml(d.submittedByUserId || 'System Seed')} &bull; Ver ${escapeHtml(d.versionNumber || 1)}</div>
                  ${d.fileName ? `<div class="section-subtitle">Orig file: ${escapeHtml(d.fileName)}</div>` : ''}
                </td>
                <td>
                  <div>${escapeHtml(d.fileType)} &bull; ${escapeHtml(formatBytes(d.fileSizeBytes))}</div>
                  <div class="section-subtitle">${escapeHtml(formatLanguageLabel(d.language))} &bull; Scan: ${escapeHtml(d.scanStatus || 'not_scanned')}</div>
                </td>
                <td>
                  <div><span class="badge ${d.status === 'approved' ? 'badge--confirmed' : 'badge--pending'}">${escapeHtml(d.status)}</span></div>
                  <select class="select" data-sa-topic="${escapeHtml(d.uuid)}" style="margin-top:0.35rem; min-width:175px;">
                    ${categories.map((c) => `<option value="${escapeHtml(c.id)}" ${d.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                  </select>
                </td>
                <td>
                  <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                    <a href="#document/${encodeURIComponent(d.id)}" class="btn btn--secondary btn--sm">Preview</a>
                    <button type="button" class="btn btn--primary btn--sm" data-sa-act="approve" data-sa-uuid="${escapeHtml(d.uuid)}">Approve</button>
                    <button type="button" class="btn btn--secondary btn--sm" data-sa-act="request_revision" data-sa-uuid="${escapeHtml(d.uuid)}">Revision</button>
                    <button type="button" class="btn btn--danger btn--sm" data-sa-act="reject" data-sa-uuid="${escapeHtml(d.uuid)}">Reject</button>
                    <button type="button" class="btn btn--soft btn--sm" data-sa-edit="${escapeHtml(d.id)}">Edit</button>
                    <button type="button" class="btn btn--soft btn--sm" data-sa-act="archive" data-sa-uuid="${escapeHtml(d.uuid)}">Archive</button>
                    <button type="button" class="btn btn--danger btn--sm" data-sa-del="${escapeHtml(d.uuid)}">Delete</button>
                  </div>
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-doc-status').addEventListener('change', (e) => {
    docStatusFilter = e.target.value;
    renderSaDocumentsTab(tabBody, parentEl, state, actions);
  });

  tabBody.querySelectorAll('[data-sa-edit]').forEach((btn) => {
    btn.addEventListener('click', () => actions.openEditDocumentModal(btn.getAttribute('data-sa-edit')));
  });

  tabBody.querySelectorAll('[data-sa-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const uuid = btn.getAttribute('data-sa-uuid');
      const action = btn.getAttribute('data-sa-act');
      const doc = documents.find((d) => d.uuid === uuid);
      const topicSelect = tabBody.querySelector(`[data-sa-topic="${uuid}"]`);
      const topicId = topicSelect ? topicSelect.value : '';

      if (action === 'approve' || action === 'archive') {
        await adminReviewDocument(uuid, {
          action,
          topic_id: topicId,
          reason: action === 'approve' ? 'Approved by Super Admin' : 'Archived by Super Admin',
        });
        await actions.refreshData();
        actions.toast(`Document ${action}d successfully.`);
        await renderSuperAdminView(parentEl, state, actions);
        return;
      }

      actions.openModal({
        title: action === 'reject' ? `Reject Document: ${doc?.englishTitle || ''}` : `Request Revision: ${doc?.englishTitle || ''}`,
        bodyHtml: `
          <form id="sa-reason-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="sa-rev-reason">Mandatory Feedback / Reason *</label>
              <textarea id="sa-rev-reason" class="textarea" rows="3" required placeholder="Explain what is rejected or needs revision..."></textarea>
            </div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="sa-r-cancel">Cancel</button>
          <button type="submit" form="sa-reason-form" class="btn btn--danger" id="sa-r-submit">Confirm</button>
        `,
        onBind: (m) => {
          m.querySelector('#sa-r-cancel').addEventListener('click', actions.closeModal);
          m.querySelector('#sa-reason-form').addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const reason = m.querySelector('#sa-rev-reason').value.trim();
            if (!reason) return;
            await adminReviewDocument(uuid, { action, reason, topic_id: topicId });
            actions.closeModal();
            await actions.refreshData();
            actions.toast('Review decision saved and audited.');
            await renderSuperAdminView(parentEl, state, actions);
          });
        },
      });
    });
  });

  tabBody.querySelectorAll('[data-sa-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uuid = btn.getAttribute('data-sa-del');
      const doc = documents.find((d) => d.uuid === uuid);
      actions.openModal({
        title: `Controlled Deletion: ${doc?.englishTitle || uuid}`,
        bodyHtml: `
          <form id="sa-del-form" class="form-grid">
            <div class="notice-banner notice-banner--amber">
              <div><strong>Permanent Removal:</strong> Deletes the database record and stored private file versions after audit logging.</div>
            </div>
            <div class="form-group">
              <label class="field-label" for="sa-del-reason">Mandatory Deletion Reason *</label>
              <input type="text" id="sa-del-reason" class="input" required placeholder="e.g. Duplicate upload or superseded invalid record">
            </div>
            <label style="display:flex; gap:0.45rem; align-items:center; font-size:0.86rem;">
              <input type="checkbox" id="sa-del-chk" required>
              I confirm permanent deletion of this document and its stored binaries.
            </label>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="sa-d-cancel">Cancel</button>
          <button type="submit" form="sa-del-form" class="btn btn--danger" id="sa-d-ok">Delete Permanently</button>
        `,
        onBind: (m) => {
          m.querySelector('#sa-d-cancel').addEventListener('click', actions.closeModal);
          m.querySelector('#sa-del-form').addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const reason = m.querySelector('#sa-del-reason').value.trim();
            if (!reason || !m.querySelector('#sa-del-chk').checked) return;
            await deleteDocument(uuid, reason);
            actions.closeModal();
            await actions.refreshData();
            actions.toast('Document permanently deleted and recorded in audit log.');
            await renderSuperAdminView(parentEl, state, actions);
          });
        },
      });
    });
  });
}

async function renderSaRequestsTab(tabBody, parentEl, state, actions) {
  const requests = await adminListAccessRequests();

  tabBody.innerHTML = `
    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Account Access Requests (${requests.length})</h2>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Applicant</th>
              <th>Organization &amp; Designation</th>
              <th>Reason &amp; Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              requests.length === 0
                ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">No access requests submitted.</td></tr>`
                : requests
                    .map(
                      (r) => `
              <tr>
                <td>
                  <div style="font-weight:600;">${escapeHtml(r.full_name)}</div>
                  <div class="section-subtitle">${escapeHtml(r.email)}${r.contact_number ? ` &bull; ${escapeHtml(r.contact_number)}` : ''}</div>
                </td>
                <td>
                  <div>${escapeHtml(r.organization)}</div>
                  <div class="section-subtitle">${escapeHtml(r.designation)}</div>
                </td>
                <td>
                  <div><span class="badge ${r.status === 'approved' ? 'badge--confirmed' : r.status === 'rejected' ? 'badge--danger' : 'badge--pending'}">${escapeHtml(r.status)}</span></div>
                  <p style="margin:0.25rem 0 0; font-size:0.82rem; color:var(--ink-secondary);">${escapeHtml(r.reason)}</p>
                  ${r.created_user_id ? `<div class="section-subtitle">User ID: <code>${escapeHtml(r.created_user_id)}</code></div>` : ''}
                </td>
                <td>
                  ${
                    r.status === 'pending'
                      ? `
                    <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                      <button type="button" class="btn btn--primary btn--sm" data-req-approve="${escapeHtml(r.id)}">Approve</button>
                      <button type="button" class="btn btn--danger btn--sm" data-req-reject="${escapeHtml(r.id)}">Reject</button>
                    </div>
                  `
                      : `<span class="section-subtitle">Reviewed by ${escapeHtml(r.reviewed_by_user_id || '—')}</span>`
                  }
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelectorAll('[data-req-approve]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-req-approve');
      actions.openModal({
        title: 'Approve Access Request',
        bodyHtml: `
          <form id="app-req-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="app-role">Assign Role</label>
              <select id="app-role" class="select">
                <option value="viewer_contributor">Registered Viewer / Contributor</option>
                <option value="super_admin">Super Admin (Requires 2FA on First Login)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="field-label" for="app-note">Approval Note (Optional)</label>
              <input type="text" id="app-note" class="input" placeholder="Verified official request">
            </div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="app-cancel">Cancel</button>
          <button type="submit" form="app-req-form" class="btn btn--primary" id="app-ok">Issue User ID &amp; Activation Token</button>
        `,
        onBind: (m) => {
          m.querySelector('#app-cancel').addEventListener('click', actions.closeModal);
          m.querySelector('#app-req-form').addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const res = await adminApproveAccessRequest(
              id,
              m.querySelector('#app-role').value,
              m.querySelector('#app-note').value.trim()
            );
            actions.closeModal();
            showIssuedTokenModal(actions, 'Account Created — Activation Token Issued', res);
            await renderSuperAdminView(parentEl, state, actions);
          });
        },
      });
    });
  });

  tabBody.querySelectorAll('[data-req-reject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-req-reject');
      actions.openModal({
        title: 'Reject Access Request',
        bodyHtml: `
          <form id="rej-req-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="rej-note">Rejection Reason *</label>
              <textarea id="rej-note" class="textarea" rows="2" required></textarea>
            </div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="rej-cancel">Cancel</button>
          <button type="submit" form="rej-req-form" class="btn btn--danger" id="rej-ok">Reject Request</button>
        `,
        onBind: (m) => {
          m.querySelector('#rej-cancel').addEventListener('click', actions.closeModal);
          m.querySelector('#rej-req-form').addEventListener('submit', async (ev) => {
            ev.preventDefault();
            await adminRejectAccessRequest(id, m.querySelector('#rej-note').value.trim());
            actions.closeModal();
            actions.toast('Access request rejected.');
            await renderSuperAdminView(parentEl, state, actions);
          });
        },
      });
    });
  });
}

async function renderSaUsersTab(tabBody, parentEl, state, actions) {
  const users = await adminListUsers();

  tabBody.innerHTML = `
    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Registered Users &amp; Session Controls (${users.length})</h2>
        <button type="button" class="btn btn--primary btn--sm" id="sa-new-user-btn">+ Create User Account</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>User ID &amp; Name</th>
              <th>Role &amp; 2FA</th>
              <th>Status &amp; Last Login</th>
              <th>Admin Actions</th>
            </tr>
          </thead>
          <tbody>
            ${users
              .map(
                (u) => `
              <tr>
                <td>
                  <div><code>${escapeHtml(u.user_id)}</code> &mdash; <strong>${escapeHtml(u.full_name)}</strong></div>
                  <div class="section-subtitle">${escapeHtml(u.email)} &bull; ${escapeHtml(u.organization || '—')}</div>
                </td>
                <td>
                  <div>${escapeHtml(u.role === 'super_admin' ? 'Super Admin' : 'Viewer / Contributor')}</div>
                  <div class="section-subtitle">2FA: ${u.totp_enabled ? 'Enabled' : 'Not enrolled'}</div>
                </td>
                <td>
                  <div><span class="badge ${u.is_active ? 'badge--confirmed' : 'badge--danger'}">${u.is_active ? 'Active' : 'Inactive / Pending Activation'}</span></div>
                  <div class="section-subtitle">Last login: ${escapeHtml(formatIso(u.last_login))}</div>
                </td>
                <td>
                  <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn--secondary btn--sm" data-u-toggle="${escapeHtml(u.id)}" data-u-next="${!u.is_active}">${u.is_active ? 'Deactivate' : 'Reactivate'}</button>
                    <button type="button" class="btn btn--secondary btn--sm" data-u-role="${escapeHtml(u.id)}" data-u-next-role="${u.role === 'super_admin' ? 'viewer_contributor' : 'super_admin'}">
                      Make ${u.role === 'super_admin' ? 'Contributor' : 'Super Admin'}
                    </button>
                    <button type="button" class="btn btn--secondary btn--sm" data-u-reset="${escapeHtml(u.id)}">Reset Password</button>
                    <button type="button" class="btn btn--danger btn--sm" data-u-revoke="${escapeHtml(u.id)}">Revoke Sessions</button>
                  </div>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-new-user-btn').addEventListener('click', () => {
    actions.openModal({
      title: 'Create Official User Account',
      bodyHtml: `
        <form id="sa-create-user-form" class="form-grid">
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="cu-name">Full Name *</label>
              <input type="text" id="cu-name" class="input" required>
            </div>
            <div class="form-group">
              <label class="field-label" for="cu-email">Official Email *</label>
              <input type="email" id="cu-email" class="input" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="cu-org">Organization</label>
              <input type="text" id="cu-org" class="input">
            </div>
            <div class="form-group">
              <label class="field-label" for="cu-role">Role *</label>
              <select id="cu-role" class="select">
                <option value="viewer_contributor">Registered Viewer / Contributor</option>
                <option value="super_admin">Super Admin</option>
              </select>
            </div>
          </div>
          <div id="cu-err" class="alert-inline alert-inline--error" hidden></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn--secondary" id="cu-cancel">Cancel</button>
        <button type="submit" form="sa-create-user-form" class="btn btn--primary" id="cu-submit">Create User</button>
      `,
      onBind: (m) => {
        m.querySelector('#cu-cancel').addEventListener('click', actions.closeModal);
        m.querySelector('#sa-create-user-form').addEventListener('submit', async (ev) => {
          ev.preventDefault();
          try {
            const res = await adminCreateUser({
              full_name: m.querySelector('#cu-name').value.trim(),
              email: m.querySelector('#cu-email').value.trim(),
              organization: m.querySelector('#cu-org').value.trim(),
              role: m.querySelector('#cu-role').value,
            });
            actions.closeModal();
            showIssuedTokenModal(actions, 'User Account Created', res);
            await renderSuperAdminView(parentEl, state, actions);
          } catch (err) {
            const errEl = m.querySelector('#cu-err');
            errEl.textContent = err.message;
            errEl.hidden = false;
          }
        });
      },
    });
  });

  tabBody.querySelectorAll('[data-u-toggle]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await adminToggleUserActive(btn.getAttribute('data-u-toggle'), btn.getAttribute('data-u-next') === 'true');
        actions.toast('Account status updated.');
        await renderSuperAdminView(parentEl, state, actions);
      } catch (err) {
        actions.toast(err.message, true);
      }
    });
  });

  tabBody.querySelectorAll('[data-u-role]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await adminUpdateUserRole(btn.getAttribute('data-u-role'), btn.getAttribute('data-u-next-role'));
        actions.toast('User role updated.');
        await renderSuperAdminView(parentEl, state, actions);
      } catch (err) {
        actions.toast(err.message, true);
      }
    });
  });

  tabBody.querySelectorAll('[data-u-reset]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await adminResetUserPassword(btn.getAttribute('data-u-reset'));
      showIssuedTokenModal(actions, 'Single-Use Password Reset Token Issued', res);
    });
  });

  tabBody.querySelectorAll('[data-u-revoke]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await adminRevokeUserSessions(btn.getAttribute('data-u-revoke'));
      actions.toast(res.detail || 'Sessions revoked.');
    });
  });
}

function renderSaTaxonomiesTab(tabBody, state, actions) {
  const cts = state.contentTypes || [];
  tabBody.innerHTML = `
    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Content Types (${cts.length})</h2>
        <a href="#categories" class="btn btn--secondary btn--sm">Manage Topics (${state.categories.length})</a>
      </div>
      <div class="panel__body">
        <div class="doc-card__tags" style="margin-bottom:0.85rem;">
          ${cts.map((ct) => `<span class="badge badge--ctype">${escapeHtml(ct.name)}</span>`).join('')}
        </div>
        <form id="sa-add-ct-form" style="display:flex; gap:0.5rem; align-items:center; flex-wrap:wrap;">
          <input type="text" id="sa-ct-name" class="input" style="max-width:280px;" placeholder="New content type name" required>
          <button type="submit" class="btn btn--primary btn--sm">+ Add Content Type</button>
        </form>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-add-ct-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = tabBody.querySelector('#sa-ct-name').value.trim();
    if (!name) return;
    await adminCreateContentType(name);
    await actions.refreshData();
    actions.toast(`Added content type "${name}".`);
    await actions.renderCurrentRoute();
  });
}

async function renderSaAuditTab(tabBody) {
  const events = await adminListAuditLogs();
  tabBody.innerHTML = `
    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Append-Only Security &amp; Activity Audit Log</h2>
        <span class="section-subtitle">Latest ${events.length} events (passwords, tokens &amp; session IDs redacted)</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Target</th>
              <th>Result</th>
              <th>IP</th>
            </tr>
          </thead>
          <tbody>
            ${
              events.length === 0
                ? `<tr><td colspan="6" class="section-subtitle" style="padding:1rem;">No audit events logged yet.</td></tr>`
                : events
                    .map(
                      (ev) => `
              <tr>
                <td style="white-space:nowrap;">${escapeHtml(formatIso(ev.created_at))}</td>
                <td><code>${escapeHtml(ev.actor_identifier || 'anonymous')}</code></td>
                <td><strong>${escapeHtml(ev.action)}</strong></td>
                <td>${escapeHtml(ev.target_type)}: ${escapeHtml(ev.target_id || '—')}</td>
                <td><span class="badge ${ev.result === 'success' ? 'badge--confirmed' : 'badge--danger'}">${escapeHtml(ev.result)}</span></td>
                <td>${escapeHtml(ev.ip_address || '—')}</td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;
}

async function renderSaBackupsTab(tabBody, parentEl, state, actions) {
  const data = await adminListBackups();
  const records = data.results || [];
  const sync = data.storage_sync || {};

  tabBody.innerHTML = `
    <div class="panel" style="margin-bottom:0.9rem;">
      <div class="panel__header">
        <h2 class="panel__title">Private Storage Synchronization Check</h2>
        <span class="badge ${sync.is_clean ? 'badge--confirmed' : 'badge--danger'}">${sync.is_clean ? 'Synchronized' : 'Mismatch Detected'}</span>
      </div>
      <div class="panel__body">
        <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">
          Checked <strong>${sync.checked_versions || 0}</strong> database file version(s):
          <strong>${sync.missing_files_count || 0}</strong> missing binary file(s),
          <strong>${sync.orphaned_files_count || 0}</strong> orphaned storage file(s).
        </p>
      </div>
    </div>

    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Consistent Verified Backups (${records.length})</h2>
        <button type="button" class="btn btn--primary btn--sm" id="sa-create-bk-btn">+ Create &amp; Verify Backup Now</button>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Backup Name</th>
              <th>Created At</th>
              <th>Size / Docs</th>
              <th>SHA-256 &amp; Integrity</th>
              <th>Verify</th>
            </tr>
          </thead>
          <tbody>
            ${
              records.length === 0
                ? `<tr><td colspan="5" class="section-subtitle" style="padding:1rem;">No backups recorded yet.</td></tr>`
                : records
                    .map(
                      (b) => `
              <tr>
                <td><strong>${escapeHtml(b.backup_name)}</strong></td>
                <td>${escapeHtml(formatIso(b.created_at))}</td>
                <td>${escapeHtml(formatBytes(b.size_bytes))} &bull; ${b.document_count} docs / ${b.file_count} files</td>
                <td>
                  <span class="badge ${b.integrity_status === 'verified' ? 'badge--confirmed' : 'badge--danger'}">${escapeHtml(b.integrity_status)}</span>
                  <div class="section-subtitle"><code>${escapeHtml((b.sha256_checksum || '').slice(0, 18))}...</code></div>
                </td>
                <td>
                  <button type="button" class="btn btn--secondary btn--sm" data-bk-verify="${escapeHtml(b.id)}">Re-Verify</button>
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-create-bk-btn').addEventListener('click', async () => {
    const btn = tabBody.querySelector('#sa-create-bk-btn');
    btn.disabled = true;
    btn.textContent = 'Creating Verified Backup...';
    try {
      const rec = await adminCreateBackup('Created from Super Admin Console');
      actions.toast(`Verified backup created: ${rec.backup_name}`);
      await renderSuperAdminView(parentEl, state, actions);
    } catch (err) {
      actions.toast(err.message || 'Backup creation failed.', true);
      btn.disabled = false;
      btn.textContent = '+ Create & Verify Backup Now';
    }
  });

  tabBody.querySelectorAll('[data-bk-verify]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const res = await adminVerifyBackup(btn.getAttribute('data-bk-verify'));
      actions.toast(`Backup integrity status: ${res.record?.integrity_status || 'checked'}`);
      await renderSuperAdminView(parentEl, state, actions);
    });
  });
}

let videoAdminStatusFilter = 'all';

async function renderSaVideosTab(tabBody, parentEl, state, actions) {
  const [videos, vCats] = await Promise.all([
    adminListYouTubeVideos(videoAdminStatusFilter),
    listMediaCategories(),
  ]);
  const approvedDocs = (state.documents || []).filter((d) => d.status === 'approved');
  const topics = state.categories || [];
  let previewData = null;

  tabBody.innerHTML = `
    <div class="panel" style="margin-bottom:0.9rem;">
      <div class="panel__header">
        <h2 class="panel__title">Add Official YouTube Video (URL or Video ID)</h2>
        <span class="section-subtitle">Validates YouTube URL/ID, prevents duplicates, and fetches oEmbed metadata before saving</span>
      </div>
      <div class="panel__body">
        <form id="sa-yt-add-form" class="form-grid">
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="sa-yt-url">YouTube Watch URL / Share URL / Video ID *</label>
              <div style="display:flex; gap:0.45rem;">
                <input type="text" id="sa-yt-url" class="input" placeholder="https://www.youtube.com/watch?v=..." required>
                <button type="button" class="btn btn--secondary btn--sm" id="sa-yt-lookup-btn" style="white-space:nowrap;">Verify &amp; Preview</button>
              </div>
            </div>
            <div class="form-group">
              <label class="field-label" for="sa-yt-cat">Category</label>
              <select id="sa-yt-cat" class="select">
                ${vCats.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="sa-yt-preview-box" hidden class="notice-banner notice-banner--info" style="align-items:flex-start;"></div>

          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="sa-yt-desc">Description (Optional)</label>
              <textarea id="sa-yt-desc" class="textarea" rows="2" placeholder="Official video description (or leave blank to keep fetched metadata)"></textarea>
            </div>
            <div class="form-group" style="justify-content:center;">
              <label style="display:flex; gap:0.45rem; align-items:center; font-size:0.86rem; margin-bottom:0.4rem;">
                <input type="checkbox" id="sa-yt-featured">
                Mark as Featured Video
              </label>
              <div>
                <button type="submit" class="btn btn--primary btn--sm" id="sa-yt-save-btn">Add Verified Video to Library</button>
              </div>
            </div>
          </div>
          <div id="sa-yt-err" class="alert-inline alert-inline--error" hidden></div>
        </form>
      </div>
    </div>

    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">YouTube Video Inventory (${videos.length})</h2>
        <div style="display:flex; gap:0.45rem; align-items:center;">
          <label class="field-label" for="sa-yt-status" style="margin:0;">Filter:</label>
          <select id="sa-yt-status" class="select" style="width:auto;">
            <option value="all" ${videoAdminStatusFilter === 'all' ? 'selected' : ''}>All (${videos.length})</option>
            <option value="published" ${videoAdminStatusFilter === 'published' ? 'selected' : ''}>Published</option>
            <option value="pending_verification" ${videoAdminStatusFilter === 'pending_verification' ? 'selected' : ''}>Pending Verification</option>
            <option value="unavailable" ${videoAdminStatusFilter === 'unavailable' ? 'selected' : ''}>Unavailable / Restricted</option>
            <option value="draft" ${videoAdminStatusFilter === 'draft' ? 'selected' : ''}>Draft / Unpublished</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Preview &amp; Title</th>
              <th>Channel &amp; Metrics</th>
              <th>Category &amp; Links</th>
              <th>Controls</th>
            </tr>
          </thead>
          <tbody>
            ${
              videos.length === 0
                ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">No videos match filter "${escapeHtml(videoAdminStatusFilter)}".</td></tr>`
                : videos
                    .map(
                      (v) => `
              <tr>
                <td>
                  <div style="display:flex; gap:0.6rem; align-items:flex-start;">
                    <img src="${escapeHtml(v.thumbnail_url)}" alt="" style="width:88px; height:50px; object-fit:cover; border-radius:4px; background:#102418; flex-shrink:0;">
                    <div>
                      <div style="font-weight:600;"><a href="/media/youtube/${encodeURIComponent(v.youtube_video_id)}" data-sa-open-vid="${escapeHtml(v.youtube_video_id)}">${escapeHtml(v.title)}</a></div>
                      <div class="section-subtitle">ID: <code>${escapeHtml(v.youtube_video_id)}</code></div>
                    </div>
                  </div>
                </td>
                <td>
                  <div>${escapeHtml(v.channel_name)}</div>
                  <div class="section-subtitle">
                    ${v.published_at ? escapeHtml(formatIso(v.published_at)) : 'Date unavailable'}
                    ${v.view_count !== null && v.view_count !== undefined ? ` &bull; ${escapeHtml(String(v.view_count))} views` : ''}
                  </div>
                  <div>
                    <span class="badge ${v.status === 'published' ? 'badge--confirmed' : 'badge--pending'}">${escapeHtml(v.status)}</span>
                    ${v.featured ? `<span class="badge badge--topic">Featured</span>` : ''}
                  </div>
                </td>
                <td>
                  <div><strong>${escapeHtml(v.categoryName)}</strong></div>
                  <div class="section-subtitle">${v.category_provisional ? 'Provisional' : 'Confirmed'} &bull; Docs: ${(v.relatedDocuments || []).length}</div>
                </td>
                <td>
                  <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn--secondary btn--sm" data-vid-edit="${escapeHtml(v.id)}">Edit / Link Docs</button>
                    <button type="button" class="btn btn--soft btn--sm" data-vid-feat="${escapeHtml(v.id)}" data-vid-next="${!v.featured}">${v.featured ? 'Unfeature' : 'Feature'}</button>
                    <button type="button" class="btn btn--soft btn--sm" data-vid-pub="${escapeHtml(v.id)}" data-vid-next="${v.status === 'published' ? 'draft' : 'published'}">${v.status === 'published' ? 'Unpublish' : 'Publish'}</button>
                    <button type="button" class="btn btn--danger btn--sm" data-vid-del="${escapeHtml(v.id)}">Remove</button>
                  </div>
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  const lookupBtn = tabBody.querySelector('#sa-yt-lookup-btn');
  const previewBox = tabBody.querySelector('#sa-yt-preview-box');
  const errBox = tabBody.querySelector('#sa-yt-err');

  lookupBtn.addEventListener('click', async () => {
    errBox.hidden = true;
    const raw = tabBody.querySelector('#sa-yt-url').value.trim();
    if (!raw) return;
    lookupBtn.disabled = true;
    lookupBtn.textContent = 'Checking...';
    try {
      previewData = await adminLookupYouTubeVideo(raw);
      previewBox.hidden = false;
      previewBox.innerHTML = `
        <img src="${escapeHtml(previewData.thumbnail_url)}" alt="" style="width:120px; height:68px; object-fit:cover; border-radius:6px; flex-shrink:0;">
        <div>
          <div><strong>${escapeHtml(previewData.title)}</strong></div>
          <div class="section-subtitle">Channel: ${escapeHtml(previewData.channel_name)} &bull; Embeddable: ${previewData.embeddable ? 'Yes' : 'Restricted'} &bull; Source: ${escapeHtml(previewData.source)}</div>
          ${previewData.duplicate_exists ? `<div style="color:#b42318; font-weight:600; margin-top:0.2rem;">Warning: Video ID ${escapeHtml(previewData.youtube_video_id)} already exists in inventory.</div>` : ''}
        </div>
      `;
      if (previewData.suggested_category_id) {
        tabBody.querySelector('#sa-yt-cat').value = previewData.suggested_category_id;
      }
      if (previewData.description && !tabBody.querySelector('#sa-yt-desc').value.trim()) {
        tabBody.querySelector('#sa-yt-desc').value = previewData.description;
      }
    } catch (err) {
      errBox.textContent = err.message;
      errBox.hidden = false;
    } finally {
      lookupBtn.disabled = false;
      lookupBtn.textContent = 'Verify & Preview';
    }
  });

  tabBody.querySelector('#sa-yt-add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.hidden = true;
    try {
      await adminCreateYouTubeVideo({
        url_or_id: tabBody.querySelector('#sa-yt-url').value.trim(),
        category_id: tabBody.querySelector('#sa-yt-cat').value,
        description: tabBody.querySelector('#sa-yt-desc').value.trim(),
        featured: tabBody.querySelector('#sa-yt-featured').checked,
        verify_metadata: true,
      });
      actions.toast('YouTube video verified and added to Media Library.');
      await renderSaVideosTab(tabBody, parentEl, state, actions);
    } catch (err) {
      errBox.textContent = err.message;
      errBox.hidden = false;
    }
  });

  tabBody.querySelector('#sa-yt-status').addEventListener('change', (e) => {
    videoAdminStatusFilter = e.target.value;
    renderSaVideosTab(tabBody, parentEl, state, actions);
  });

  tabBody.querySelectorAll('[data-sa-open-vid]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      actions.navigateToMediaVideo(a.getAttribute('data-sa-open-vid'));
    });
  });

  tabBody.querySelectorAll('[data-vid-feat]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await adminUpdateYouTubeVideo(btn.getAttribute('data-vid-feat'), {
        featured: btn.getAttribute('data-vid-next') === 'true',
      });
      actions.toast('Updated featured flag.');
      await renderSaVideosTab(tabBody, parentEl, state, actions);
    });
  });

  tabBody.querySelectorAll('[data-vid-pub]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await adminUpdateYouTubeVideo(btn.getAttribute('data-vid-pub'), {
        status: btn.getAttribute('data-vid-next'),
      });
      actions.toast('Updated publication status.');
      await renderSaVideosTab(tabBody, parentEl, state, actions);
    });
  });

  tabBody.querySelectorAll('[data-vid-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-vid-del');
      const v = videos.find((x) => x.id === id);
      actions.confirmAction({
        title: 'Remove YouTube Video',
        message: `Remove "${v?.title || id}" from the portal Video Library?`,
        confirmLabel: 'Remove Video',
        onConfirm: async () => {
          await adminDeleteYouTubeVideo(id);
          actions.toast('Video removed from Media Library.');
          await renderSaVideosTab(tabBody, parentEl, state, actions);
        },
      });
    });
  });

  tabBody.querySelectorAll('[data-vid-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = videos.find((x) => x.id === btn.getAttribute('data-vid-edit'));
      if (!v) return;
      const linkedDocIds = new Set((v.relatedDocuments || []).map((d) => String(d.uuid || d.id)));
      const linkedTopicIds = new Set((v.relatedTopics || []).map((t) => t.id));

      actions.openModal({
        title: `Edit Video & Knowledge Links: ${v.youtube_video_id}`,
        bodyHtml: `
          <form id="sa-vid-edit-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="ve-title">Verified Title *</label>
              <input type="text" id="ve-title" class="input" required value="${escapeHtml(v.title)}">
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="ve-cat">Confirmed Category</label>
                <select id="ve-cat" class="select">
                  ${vCats.map((c) => `<option value="${escapeHtml(c.id)}" ${v.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="field-label" for="ve-dur">Duration (if verified)</label>
                <input type="text" id="ve-dur" class="input" placeholder="e.g. 4:32" value="${escapeHtml(v.duration || '')}">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="ve-comp">Project Component (Optional)</label>
                <input type="text" id="ve-comp" class="input" value="${escapeHtml(v.project_component || '')}">
              </div>
              <div class="form-group">
                <label class="field-label" for="ve-scheme">Scheme / Activity (Optional)</label>
                <input type="text" id="ve-scheme" class="input" value="${escapeHtml(v.scheme_or_activity || '')}">
              </div>
            </div>
            <div class="form-group">
              <label class="field-label" for="ve-desc">Description</label>
              <textarea id="ve-desc" class="textarea" rows="3">${escapeHtml(v.description || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="field-label">Link Related Knowledge Topics</label>
              <div style="display:flex; gap:0.65rem; flex-wrap:wrap; padding:0.4rem; border:1px solid var(--border-light); border-radius:6px;">
                ${topics
                  .map(
                    (t) => `<label style="display:flex; gap:0.3rem; align-items:center; font-size:0.82rem;">
                  <input type="checkbox" class="ve-topic-chk" value="${escapeHtml(t.id)}" ${linkedTopicIds.has(t.id) ? 'checked' : ''}>
                  ${escapeHtml(t.name)}
                </label>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="field-label">Link Related Knowledge Library Documents (Approved)</label>
              <div style="max-height:160px; overflow:auto; border:1px solid var(--border-light); border-radius:6px; padding:0.45rem; display:grid; gap:0.25rem;">
                ${approvedDocs
                  .map(
                    (d) => `<label style="display:flex; gap:0.4rem; align-items:center; font-size:0.82rem;">
                  <input type="checkbox" class="ve-doc-chk" value="${escapeHtml(d.uuid || d.id)}" ${linkedDocIds.has(String(d.uuid || d.id)) ? 'checked' : ''}>
                  ${escapeHtml(d.englishTitle || d.title)}
                </label>`
                  )
                  .join('')}
              </div>
            </div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="ve-cancel">Cancel</button>
          <button type="submit" form="sa-vid-edit-form" class="btn btn--primary" id="ve-save">Save Changes</button>
        `,
        onBind: (m) => {
          m.querySelector('#ve-cancel').addEventListener('click', actions.closeModal);
          m.querySelector('#sa-vid-edit-form').addEventListener('submit', async (ev) => {
            ev.preventDefault();
            const docIds = Array.from(m.querySelectorAll('.ve-doc-chk:checked')).map((el) => el.value);
            const topicIds = Array.from(m.querySelectorAll('.ve-topic-chk:checked')).map((el) => el.value);
            await adminUpdateYouTubeVideo(v.id, {
              title: m.querySelector('#ve-title').value.trim(),
              category_id: m.querySelector('#ve-cat').value,
              category_provisional: false,
              needs_admin_verification: false,
              duration: m.querySelector('#ve-dur').value.trim(),
              project_component: m.querySelector('#ve-comp').value.trim(),
              scheme_or_activity: m.querySelector('#ve-scheme').value.trim(),
              description: m.querySelector('#ve-desc').value.trim(),
              related_document_ids: docIds,
              related_topic_ids: topicIds,
            });
            actions.closeModal();
            await actions.refreshData();
            actions.toast('Video metadata and library links updated.');
            await renderSaVideosTab(tabBody, parentEl, state, actions);
          });
        },
      });
    });
  });
}

async function renderSaGalleryTab(tabBody, parentEl, state, actions) {
  const photos = await adminListGalleryPhotos();

  tabBody.innerHTML = `
    <div class="panel" style="margin-bottom:0.9rem;">
      <div class="panel__header">
        <h2 class="panel__title">Upload Photograph to Official Gallery</h2>
        <span class="section-subtitle">Accepts JPG, JPEG, PNG, or WebP; validated with Pillow &amp; SHA-256 deduplicated</span>
      </div>
      <div class="panel__body">
        <form id="sa-gal-upload-form" class="form-grid">
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="gal-file">Photograph File *</label>
              <input type="file" id="gal-file" class="input" accept=".jpg,.jpeg,.png,.webp" required>
            </div>
            <div class="form-group">
              <label class="field-label" for="gal-title">Photograph Title *</label>
              <input type="text" id="gal-title" class="input" placeholder="e.g. Check Dam Field Implementation" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="gal-album">Album / Source Category</label>
              <select id="gal-source-type" class="select">
                <option value="admin_upload">Administrator Upload</option>
                <option value="project_event">Project Event</option>
                <option value="district">District Photograph</option>
                <option value="farmer_activity">Farmer Activity</option>
                <option value="training_workshop">Training &amp; Workshop</option>
                <option value="official_website">Official WBADMIP Website</option>
              </select>
            </div>
            <div class="form-group">
              <label class="field-label" for="gal-district">District (Optional)</label>
              <input type="text" id="gal-district" class="input" placeholder="e.g. Bankura, Malda">
            </div>
          </div>
          <div class="form-group">
            <label class="field-label" for="gal-caption">Caption / Notes (Optional)</label>
            <input type="text" id="gal-caption" class="input" placeholder="Optional caption">
          </div>
          <div id="gal-err" class="alert-inline alert-inline--error" hidden></div>
          <div>
            <button type="submit" class="btn btn--primary btn--sm" id="gal-upload-btn">Upload Photograph to Gallery</button>
          </div>
        </form>
      </div>
    </div>

    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Managed Photographs (${photos.length})</h2>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Preview &amp; Title</th>
              <th>Source / Album</th>
              <th>Dimensions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              photos.length === 0
                ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">No photographs in gallery yet.</td></tr>`
                : photos
                    .map(
                      (p) => `
              <tr>
                <td>
                  <div style="display:flex; gap:0.6rem; align-items:center;">
                    <img src="${escapeHtml(p.image_url)}" alt="" style="width:72px; height:52px; object-fit:contain; background:#f5f9f6; border:1px solid var(--border-light); border-radius:4px; flex-shrink:0;">
                    <div>
                      <div style="font-weight:600;">#${p.display_order} ${escapeHtml(p.title)}</div>
                      <div class="section-subtitle">${escapeHtml(p.original_filename)}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div>${escapeHtml(p.album_name || p.source_type)}</div>
                  ${p.district ? `<div class="section-subtitle">${escapeHtml(p.district)}</div>` : ''}
                </td>
                <td>${p.width && p.height ? `${p.width} &times; ${p.height}px` : '—'}</td>
                <td>
                  <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn--danger btn--sm" data-gal-del="${escapeHtml(p.id)}">Remove</button>
                  </div>
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-gal-upload-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = tabBody.querySelector('#gal-err');
    errEl.hidden = true;
    const fileEl = tabBody.querySelector('#gal-file');
    if (!fileEl.files || !fileEl.files[0]) return;
    const fd = new FormData();
    fd.append('file', fileEl.files[0]);
    fd.append('title', tabBody.querySelector('#gal-title').value.trim());
    fd.append('source_type', tabBody.querySelector('#gal-source-type').value);
    fd.append('district', tabBody.querySelector('#gal-district').value.trim());
    fd.append('caption', tabBody.querySelector('#gal-caption').value.trim());
    try {
      await adminUploadGalleryPhoto(fd);
      actions.toast('Photograph uploaded and published to Gallery.');
      await renderSaGalleryTab(tabBody, parentEl, state, actions);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });

  tabBody.querySelectorAll('[data-gal-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-gal-del');
      const p = photos.find((x) => x.id === id);
      actions.confirmAction({
        title: 'Remove Gallery Photograph',
        message: `Remove "${p?.title || id}" from the WBADMIP Photo Gallery?`,
        confirmLabel: 'Remove',
        onConfirm: async () => {
          await adminDeleteGalleryPhoto(id);
          actions.toast('Photograph removed.');
          await renderSaGalleryTab(tabBody, parentEl, state, actions);
        },
      });
    });
  });
}

async function renderSaSocialTab(tabBody, parentEl, state, actions) {
  tabBody.innerHTML = `<div class="loading-panel"><div class="spinner"></div><p>Loading Social Media &amp; Blog administration&hellip;</p></div>`;

  const [channelsResp, posts, vCats] = await Promise.all([
    adminListSocialChannels(),
    adminListSocialPosts({
      platform: socialAdminPlatformFilter,
      status: socialAdminStatusFilter,
    }),
    listMediaCategories(),
  ]);

  const channels = channelsResp?.channels || [];
  const approvedDocs = (state.documents || []).filter((d) => d.status === 'approved');
  const topics = state.categories || [];
  const platformLabels = {
    blog: 'Project Blog',
    facebook: 'Facebook',
    twitter: 'X / Twitter',
    instagram: 'Instagram',
    linkedin: 'LinkedIn',
  };

  tabBody.innerHTML = `
    <div class="panel" style="margin-bottom:0.85rem;">
      <div class="panel__header">
        <h2 class="panel__title">Official Social &amp; Blog Channel Verification</h2>
        <span class="section-subtitle" style="margin:0;">Unverified channels stay hidden from visitors until marked Verified &amp; Visible.</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Platform</th>
              <th>Handle &amp; Official URL</th>
              <th>Public Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${channels
              .map(
                (ch) => `
              <tr>
                <td>
                  <strong>${escapeHtml(ch.display_name)}</strong>
                  <div class="section-subtitle">${ch.total_posts || 0} saved entries</div>
                </td>
                <td>
                  <div>${escapeHtml(ch.handle_or_slug || 'Not confirmed')}</div>
                  ${
                    ch.profile_url
                      ? `<div class="section-subtitle"><a href="${escapeHtml(ch.profile_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ch.profile_url)}</a></div>`
                      : `<div class="section-subtitle">${escapeHtml(ch.verification_note || 'No official URL verified yet')}</div>`
                  }
                </td>
                <td>
                  <span class="badge ${ch.is_verified && ch.is_visible_public ? 'badge--confirmed' : 'badge--neutral'}">
                    ${ch.is_verified && ch.is_visible_public ? 'Verified &amp; Public' : 'Hidden (Unverified)'}
                  </span>
                </td>
                <td>
                  <button type="button" class="btn btn--secondary btn--sm" data-ch-edit="${escapeHtml(ch.platform)}">Configure</button>
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel" style="margin-bottom:0.85rem;">
      <div class="panel__header">
        <h2 class="panel__title">Add Official Social Post or Blog Article</h2>
      </div>
      <div class="panel__body">
        <form id="sa-social-add-form" class="form-grid">
          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="sa-soc-platform">Platform *</label>
              <select id="sa-soc-platform" class="select">
                <option value="facebook">Facebook Updates (facebook.com/wbadmip)</option>
                <option value="twitter">X / Twitter Updates (@wbadmip)</option>
                <option value="blog">Project Blog (wbadmip.blogspot.com)</option>
                <option value="instagram">Instagram (Requires Verified Channel)</option>
                <option value="linkedin">LinkedIn (Requires Verified Channel)</option>
              </select>
            </div>
            <div class="form-group">
              <label class="field-label" for="sa-soc-media-type">Entry Type</label>
              <select id="sa-soc-media-type" class="select">
                <option value="post">Social Post / Update</option>
                <option value="photo">Photograph Post</option>
                <option value="video">Video Post / Reel</option>
                <option value="article">Blog Article</option>
              </select>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="sa-soc-url">Official Public Post URL *</label>
              <input type="url" id="sa-soc-url" class="input" required placeholder="e.g. https://www.facebook.com/wbadmip/posts/... or https://x.com/wbadmip/status/...">
            </div>
            <div class="form-group">
              <label class="field-label" for="sa-soc-title">Title / Headline *</label>
              <input type="text" id="sa-soc-title" class="input" required placeholder="Clear, factual headline for this update">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="field-label" for="sa-soc-cat">Project Category</label>
              <select id="sa-soc-cat" class="select">
                ${vCats.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="field-label" for="sa-soc-date">Publication Date (Optional)</label>
              <input type="datetime-local" id="sa-soc-date" class="input">
            </div>
          </div>

          <div class="form-group">
            <label class="field-label" for="sa-soc-caption">Description / Caption</label>
            <textarea id="sa-soc-caption" class="textarea" rows="2" placeholder="Official summary or post caption shown alongside embed and fallback card"></textarea>
          </div>

          <div style="display:flex; gap:1rem; align-items:center; flex-wrap:wrap;">
            <label style="display:flex; gap:0.4rem; align-items:center; font-size:0.86rem;">
              <input type="checkbox" id="sa-soc-featured">
              Mark as Featured
            </label>
            <label style="display:flex; gap:0.4rem; align-items:center; font-size:0.86rem;">
              <input type="checkbox" id="sa-soc-publish" checked>
              Publish Immediately (for verified platforms)
            </label>
            <button type="submit" class="btn btn--primary btn--sm" style="margin-left:auto;">Save Social Post</button>
          </div>
          <div id="sa-soc-err" class="alert-inline alert-inline--error" hidden></div>
        </form>
      </div>
    </div>

    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Managed Social &amp; Blog Entries (${posts.length})</h2>
        <div style="display:flex; gap:0.45rem; flex-wrap:wrap; align-items:center;">
          <select id="sa-soc-filter-platform" class="select" style="width:auto;">
            <option value="all" ${socialAdminPlatformFilter === 'all' ? 'selected' : ''}>All Platforms</option>
            <option value="blog" ${socialAdminPlatformFilter === 'blog' ? 'selected' : ''}>Project Blog</option>
            <option value="facebook" ${socialAdminPlatformFilter === 'facebook' ? 'selected' : ''}>Facebook</option>
            <option value="twitter" ${socialAdminPlatformFilter === 'twitter' ? 'selected' : ''}>X / Twitter</option>
            <option value="instagram" ${socialAdminPlatformFilter === 'instagram' ? 'selected' : ''}>Instagram</option>
            <option value="linkedin" ${socialAdminPlatformFilter === 'linkedin' ? 'selected' : ''}>LinkedIn</option>
          </select>
          <select id="sa-soc-filter-status" class="select" style="width:auto;">
            <option value="all" ${socialAdminStatusFilter === 'all' ? 'selected' : ''}>All Statuses</option>
            <option value="published" ${socialAdminStatusFilter === 'published' ? 'selected' : ''}>Published</option>
            <option value="draft" ${socialAdminStatusFilter === 'draft' ? 'selected' : ''}>Draft / Unpublished</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Platform &amp; Title</th>
              <th>Category &amp; Date</th>
              <th>Embed &amp; Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${
              posts.length === 0
                ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">No entries match the current filters.</td></tr>`
                : posts
                    .map(
                      (p) => `
              <tr>
                <td>
                  <span class="badge badge--green">${escapeHtml(platformLabels[p.platform] || p.platform)}</span>
                  <div style="font-weight:600; margin-top:0.2rem;">${escapeHtml(p.title)}</div>
                  <div class="section-subtitle"><a href="${escapeHtml(p.post_url)}" target="_blank" rel="noopener noreferrer">Source Link &#8599;</a></div>
                </td>
                <td>
                  <div>${escapeHtml(p.categoryName || 'Unassigned')}</div>
                  <div class="section-subtitle">${p.published_at ? escapeHtml(formatIso(p.published_at)) : 'Date unavailable'}</div>
                  <div class="section-subtitle">Docs linked: ${(p.relatedDocuments || []).length}</div>
                </td>
                <td>
                  <span class="badge ${p.status === 'published' ? 'badge--confirmed' : 'badge--pending'}">${escapeHtml(p.status)}</span>
                  ${p.featured ? `<span class="badge badge--topic">Featured</span>` : ''}
                  <div class="section-subtitle">${p.embed_supported ? 'Embed Ready' : 'Fallback Card'}</div>
                </td>
                <td>
                  <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn--secondary btn--sm" data-soc-edit="${escapeHtml(p.id)}">Edit / Link Docs</button>
                    <button type="button" class="btn btn--soft btn--sm" data-soc-feat="${escapeHtml(p.id)}" data-soc-next="${!p.featured}">${p.featured ? 'Unfeature' : 'Feature'}</button>
                    <button type="button" class="btn btn--soft btn--sm" data-soc-pub="${escapeHtml(p.id)}" data-soc-next="${p.status === 'published' ? 'draft' : 'published'}">${p.status === 'published' ? 'Unpublish' : 'Publish'}</button>
                    <button type="button" class="btn btn--danger btn--sm" data-soc-del="${escapeHtml(p.id)}">Remove</button>
                  </div>
                </td>
              </tr>
            `
                    )
                    .join('')
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  tabBody.querySelector('#sa-social-add-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = tabBody.querySelector('#sa-soc-err');
    errEl.hidden = true;
    const rawDate = tabBody.querySelector('#sa-soc-date').value;
    try {
      await adminCreateSocialPost({
        platform: tabBody.querySelector('#sa-soc-platform').value,
        media_type: tabBody.querySelector('#sa-soc-media-type').value,
        post_url: tabBody.querySelector('#sa-soc-url').value.trim(),
        title: tabBody.querySelector('#sa-soc-title').value.trim(),
        category_id: tabBody.querySelector('#sa-soc-cat').value,
        published_at: rawDate ? new Date(rawDate).toISOString() : null,
        caption_or_excerpt: tabBody.querySelector('#sa-soc-caption').value.trim(),
        featured: tabBody.querySelector('#sa-soc-featured').checked,
        status: tabBody.querySelector('#sa-soc-publish').checked ? 'published' : 'draft',
      });
      actions.toast('Social / blog entry saved.');
      await renderSaSocialTab(tabBody, parentEl, state, actions);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
    }
  });

  tabBody.querySelector('#sa-soc-filter-platform').addEventListener('change', (e) => {
    socialAdminPlatformFilter = e.target.value;
    renderSaSocialTab(tabBody, parentEl, state, actions);
  });

  tabBody.querySelector('#sa-soc-filter-status').addEventListener('change', (e) => {
    socialAdminStatusFilter = e.target.value;
    renderSaSocialTab(tabBody, parentEl, state, actions);
  });

  tabBody.querySelectorAll('[data-ch-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = channels.find((c) => c.platform === btn.getAttribute('data-ch-edit'));
      if (!ch) return;
      actions.openModal({
        title: `Configure Channel: ${ch.display_name}`,
        bodyHtml: `
          <form id="sa-ch-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="ch-handle">Official Handle / Slug</label>
              <input type="text" id="ch-handle" class="input" value="${escapeHtml(ch.handle_or_slug || '')}">
            </div>
            <div class="form-group">
              <label class="field-label" for="ch-url">Official Profile / Page URL</label>
              <input type="url" id="ch-url" class="input" value="${escapeHtml(ch.profile_url || '')}" placeholder="https://...">
            </div>
            <div class="form-group">
              <label class="field-label" for="ch-desc">Description</label>
              <textarea id="ch-desc" class="textarea" rows="2">${escapeHtml(ch.description || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="field-label" for="ch-note">Verification Source Note</label>
              <input type="text" id="ch-note" class="input" value="${escapeHtml(ch.verification_note || '')}">
            </div>
            <div style="display:flex; gap:1rem; flex-wrap:wrap;">
              <label style="display:flex; gap:0.4rem; align-items:center; font-size:0.86rem;">
                <input type="checkbox" id="ch-verified" ${ch.is_verified ? 'checked' : ''}>
                Verified Official WBADMIP Account
              </label>
              <label style="display:flex; gap:0.4rem; align-items:center; font-size:0.86rem;">
                <input type="checkbox" id="ch-public" ${ch.is_visible_public ? 'checked' : ''}>
                Visible in Public Media Centre
              </label>
            </div>
            <div id="ch-err" class="alert-inline alert-inline--error" hidden></div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="ch-cancel-btn">Cancel</button>
          <button type="button" class="btn btn--primary" id="ch-save-btn">Save Channel</button>
        `,
        onBind: (m) => {
          m.querySelector('#ch-cancel-btn').addEventListener('click', actions.closeModal);
          m.querySelector('#ch-save-btn').addEventListener('click', async () => {
            try {
              await adminUpdateSocialChannel(ch.platform, {
                handle_or_slug: m.querySelector('#ch-handle').value.trim(),
                profile_url: m.querySelector('#ch-url').value.trim(),
                description: m.querySelector('#ch-desc').value.trim(),
                verification_note: m.querySelector('#ch-note').value.trim(),
                is_verified: m.querySelector('#ch-verified').checked,
                is_visible_public: m.querySelector('#ch-public').checked,
              });
              actions.closeModal();
              actions.toast('Social channel updated.');
              await renderSaSocialTab(tabBody, parentEl, state, actions);
            } catch (err) {
              const errEl = m.querySelector('#ch-err');
              errEl.textContent = err.message;
              errEl.hidden = false;
            }
          });
        },
      });
    });
  });

  tabBody.querySelectorAll('[data-soc-feat]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await adminUpdateSocialPost(btn.getAttribute('data-soc-feat'), {
        featured: btn.getAttribute('data-soc-next') === 'true',
      });
      actions.toast('Updated featured flag.');
      await renderSaSocialTab(tabBody, parentEl, state, actions);
    });
  });

  tabBody.querySelectorAll('[data-soc-pub]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await adminUpdateSocialPost(btn.getAttribute('data-soc-pub'), {
        status: btn.getAttribute('data-soc-next'),
      });
      actions.toast('Updated publication status.');
      await renderSaSocialTab(tabBody, parentEl, state, actions);
    });
  });

  tabBody.querySelectorAll('[data-soc-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-soc-del');
      const p = posts.find((x) => x.id === id);
      actions.confirmAction({
        title: 'Remove Social / Blog Entry',
        message: `Remove "${p?.title || id}" from Media Centre?`,
        confirmLabel: 'Remove',
        onConfirm: async () => {
          await adminDeleteSocialPost(id);
          actions.toast('Entry removed.');
          await renderSaSocialTab(tabBody, parentEl, state, actions);
        },
      });
    });
  });

  tabBody.querySelectorAll('[data-soc-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const p = posts.find((x) => x.id === btn.getAttribute('data-soc-edit'));
      if (!p) return;
      const linkedDocIds = new Set((p.relatedDocuments || []).map((d) => String(d.uuid || d.id)));
      const linkedTopicIds = new Set((p.relatedTopics || []).map((t) => t.id));

      actions.openModal({
        title: `Edit Entry & Link Documents`,
        bodyHtml: `
          <form id="sa-soc-edit-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="se-title">Title *</label>
              <input type="text" id="se-title" class="input" required value="${escapeHtml(p.title)}">
            </div>
            <div class="form-group">
              <label class="field-label" for="se-cat">Category</label>
              <select id="se-cat" class="select">
                ${vCats.map((c) => `<option value="${escapeHtml(c.id)}" ${p.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="field-label" for="se-caption">Excerpt / Caption</label>
              <textarea id="se-caption" class="textarea" rows="2">${escapeHtml(p.caption_or_excerpt || '')}</textarea>
            </div>
            <div class="form-group">
              <label class="field-label">Link Related Knowledge Topics</label>
              <div style="display:flex; gap:0.65rem; flex-wrap:wrap; padding:0.4rem; border:1px solid var(--border-light); border-radius:6px;">
                ${topics
                  .map(
                    (t) => `<label style="display:flex; gap:0.3rem; align-items:center; font-size:0.82rem;">
                  <input type="checkbox" class="se-topic-chk" value="${escapeHtml(t.id)}" ${linkedTopicIds.has(t.id) ? 'checked' : ''}>
                  ${escapeHtml(t.name)}
                </label>`
                  )
                  .join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="field-label">Link Related Knowledge Documents (Approved)</label>
              <div style="max-height:160px; overflow:auto; border:1px solid var(--border-light); border-radius:6px; padding:0.45rem; display:grid; gap:0.25rem;">
                ${approvedDocs
                  .map(
                    (d) => `<label style="display:flex; gap:0.35rem; align-items:center; font-size:0.82rem;">
                  <input type="checkbox" class="se-doc-chk" value="${escapeHtml(d.uuid || d.id)}" ${linkedDocIds.has(String(d.uuid || d.id)) ? 'checked' : ''}>
                  <span>${escapeHtml(d.title)}</span>
                </label>`
                  )
                  .join('')}
              </div>
            </div>
            <div id="se-err" class="alert-inline alert-inline--error" hidden></div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="se-cancel-btn">Cancel</button>
          <button type="button" class="btn btn--primary" id="se-save-btn">Save Changes</button>
        `,
        onBind: (m) => {
          m.querySelector('#se-cancel-btn').addEventListener('click', actions.closeModal);
          m.querySelector('#se-save-btn').addEventListener('click', async () => {
            try {
              const selectedDocs = Array.from(m.querySelectorAll('.se-doc-chk:checked')).map((c) => c.value);
              const selectedTopics = Array.from(m.querySelectorAll('.se-topic-chk:checked')).map((c) => c.value);
              await adminUpdateSocialPost(p.id, {
                title: m.querySelector('#se-title').value.trim(),
                category_id: m.querySelector('#se-cat').value,
                caption_or_excerpt: m.querySelector('#se-caption').value.trim(),
                related_document_ids: selectedDocs,
                related_topic_ids: selectedTopics,
              });
              actions.closeModal();
              actions.toast('Social entry & knowledge links updated.');
              await renderSaSocialTab(tabBody, parentEl, state, actions);
            } catch (err) {
              const errEl = m.querySelector('#se-err');
              errEl.textContent = err.message;
              errEl.hidden = false;
            }
          });
        },
      });
    });
  });
}
