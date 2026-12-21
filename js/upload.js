/**
 * Contributor Upload, My Submissions, Resubmission & Admin Edit Metadata Module
 * -----------------------------------------------------------------------------
 */

import {
  CONTENT_TYPES,
  detectFileTypeFromName,
  escapeHtml,
  formatBytes,
  formatDisplayDate,
  formatLanguageLabel,
} from './filters.js';
import {
  listMySubmissions,
  resubmitDocumentMultipart,
  saveDocument,
  uploadDocumentMultipart,
} from './storage.js';
import {
  hasFullContentAccess,
  isSuperAdminVerified,
} from './auth.js';

const LANGUAGE_OPTIONS = ['English', 'Bengali', 'Bilingual (English & Bengali)', 'Hindi', 'Unknown'];

function renderStatusBadge(status) {
  const map = {
    approved: ['Approved / Published', 'badge--confirmed'],
    pending: ['Pending Approval', 'badge--pending'],
    revision_required: ['Revision Required', 'badge--pending'],
    rejected: ['Rejected', 'badge--danger'],
    archived: ['Archived', 'badge--ftype'],
  };
  const [label, cls] = map[status] || [status || 'Unknown', 'badge--ftype'];
  return `<span class="badge ${cls}">${escapeHtml(label)}</span>`;
}

export async function renderSubmissionsView(containerEl, state, actions) {
  if (!isSuperAdminVerified(state.auth)) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Super Admin Authorization Required</h3>
        <p style="max-width:520px; margin:0.35rem auto 0.85rem;">
          Public visitors can read and download all published resources without logging in.
          Uploading and managing portal documents is restricted strictly to authorized Super Administrators.
        </p>
        <div style="display:flex; justify-content:center; gap:0.55rem; flex-wrap:wrap;">
          <button type="button" class="btn btn--primary btn--sm" id="sub-signin-btn">Super Admin Sign In</button>
          <a href="#library" class="btn btn--secondary btn--sm">Browse Public Library</a>
        </div>
      </div>
    `;
    containerEl.querySelector('#sub-signin-btn').addEventListener('click', () => actions.openLogin());
    return;
  }

  let submissions = [];
  try {
    submissions = await listMySubmissions();
  } catch (err) {
    submissions = [];
    actions.toast(err.message || 'Unable to load submission history.', true);
  }

  const { categories, contentTypes = [] } = state;
  const ctOptions = contentTypes.length > 0 ? contentTypes.map((c) => c.name) : CONTENT_TYPES;
  let selectedFiles = [];

  containerEl.innerHTML = `
    <div class="page-header">
      <div>
        <h1 class="page-header__title">Upload Resource &amp; My Submissions</h1>
        <p class="page-header__subtitle">
          Submit new documents safely into private storage. All uploads stay private under Pending Approval until reviewed by the Super Admin.
        </p>
      </div>
      ${
        isSuperAdminVerified(state.auth)
          ? `<div class="page-header__actions"><a href="#superadmin" class="btn btn--secondary btn--sm">Open Super Admin Console</a></div>`
          : ''
      }
    </div>

    <div class="notice-banner notice-banner--info">
      <div class="notice-banner__content">
        <span aria-hidden="true">&#128274;</span>
        <div>
          <strong>Private Server Storage &amp; Security Policy</strong>
          <span>Allowed formats: PDF, JPG/PNG/WebP/TIFF, DOCX, PPTX, XLSX, CSV, TXT, MP4, MP3 (max 50 MB). Files are validated server-side by signature/magic bytes and stored outside public directories.</span>
        </div>
      </div>
    </div>

    <div class="admin-grid">
      <section class="panel" aria-label="Upload new document">
        <div class="panel__header">
          <h2 class="panel__title">Submit New Document</h2>
          <span class="section-subtitle">Status starts as Pending Approval</span>
        </div>
        <div class="panel__body">
          <div class="dropzone" id="sub-dropzone" tabindex="0" role="button" aria-label="Select files to upload">
            <input
              type="file"
              id="sub-file-input"
              multiple
              accept=".pdf,.jpg,.jpeg,.png,.webp,.tif,.tiff,.docx,.xlsx,.pptx,.csv,.txt,.mp4,.mp3"
              hidden
            >
            <p class="dropzone__title">1. Select or Drop File(s)</p>
            <p class="dropzone__hint">Each file is validated and hashed (SHA-256) before entering the review queue.</p>
          </div>
          <div id="sub-file-list" style="margin-top:0.55rem;"></div>

          <form id="sub-upload-form" class="form-grid" style="margin-top:0.75rem;">
            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="sub-title">Document Title *</label>
                <input type="text" id="sub-title" class="input" required placeholder="Clear descriptive title">
              </div>
              <div class="form-group">
                <label class="field-label" for="sub-topic">Primary Topic *</label>
                <select id="sub-topic" class="select" required>
                  ${categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="sub-ctype">Content Type *</label>
                <select id="sub-ctype" class="select" required>
                  ${ctOptions.map((ct) => `<option value="${escapeHtml(ct)}">${escapeHtml(ct)}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="field-label" for="sub-lang">Language *</label>
                <select id="sub-lang" class="select" required>
                  ${LANGUAGE_OPTIONS.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(formatLanguageLabel(l))}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="sub-district">District / Location</label>
                <input type="text" id="sub-district" class="input" placeholder="Optional (e.g. Malda, Bankura)">
              </div>
              <div class="form-group">
                <label class="field-label" for="sub-source">Source / Project Office</label>
                <input type="text" id="sub-source" class="input" placeholder="e.g. WBADMIP DPMU">
              </div>
            </div>

            <div class="form-group">
              <label class="field-label" for="sub-tags">Tags (comma-separated)</label>
              <input type="text" id="sub-tags" class="input" placeholder="e.g. WUA, training, fisheries">
            </div>

            <div class="form-group">
              <label class="field-label" for="sub-desc">Description &amp; Context *</label>
              <textarea id="sub-desc" class="textarea" rows="3" required placeholder="Explain what this document contains..."></textarea>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="sub-orig-text">Extracted Original Text (Optional)</label>
                <textarea id="sub-orig-text" class="textarea" rows="2" placeholder="Optional verified transcription"></textarea>
              </div>
              <div class="form-group">
                <label class="field-label" for="sub-eng-text">English Notes / Translation (Optional)</label>
                <textarea id="sub-eng-text" class="textarea" rows="2" placeholder="Optional verified English summary or translation"></textarea>
              </div>
            </div>

            <div id="sub-upload-error" class="alert-inline alert-inline--error" hidden></div>

            <div>
              <button type="submit" class="btn btn--primary" id="sub-submit-btn">Upload &amp; Submit for Approval</button>
            </div>
          </form>
        </div>
      </section>

      <section class="panel" aria-label="My submitted documents">
        <div class="panel__header">
          <h2 class="panel__title">My Submitted Documents (${submissions.length})</h2>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Title &amp; Status</th>
                <th>Type / Language</th>
                <th>Submitted</th>
                <th>Feedback &amp; Actions</th>
              </tr>
            </thead>
            <tbody>
              ${
                submissions.length === 0
                  ? `<tr><td colspan="4" class="section-subtitle" style="padding:1rem;">You have not uploaded any documents yet.</td></tr>`
                  : submissions
                      .map(
                        (doc) => `
                <tr>
                  <td>
                    <div style="font-weight:600;">${escapeHtml(doc.englishTitle || doc.title)}</div>
                    <div style="margin-top:0.25rem;">${renderStatusBadge(doc.status)}</div>
                  </td>
                  <td>
                    <div>${escapeHtml(doc.fileType)} &bull; ${escapeHtml(doc.contentType)}</div>
                    <div class="section-subtitle">${escapeHtml(formatLanguageLabel(doc.language))} &bull; ${escapeHtml(formatBytes(doc.fileSizeBytes))}</div>
                  </td>
                  <td>${escapeHtml(formatDisplayDate(doc.uploadDate))}</td>
                  <td>
                    ${
                      doc.reviewFeedback
                        ? `<div style="font-size:0.82rem; color:var(--ink-secondary); margin-bottom:0.35rem;"><strong>Review Note:</strong> ${escapeHtml(doc.reviewFeedback)}</div>`
                        : ''
                    }
                    <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                      <a href="#document/${encodeURIComponent(doc.id)}" class="btn btn--secondary btn--sm">Preview</a>
                      ${
                        doc.status === 'revision_required'
                          ? `<button type="button" class="btn btn--primary btn--sm" data-resubmit-uuid="${escapeHtml(doc.uuid)}">Resubmit File</button>`
                          : ''
                      }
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
      </section>
    </div>
  `;

  const dropzone = containerEl.querySelector('#sub-dropzone');
  const fileInput = containerEl.querySelector('#sub-file-input');
  const fileListEl = containerEl.querySelector('#sub-file-list');
  const titleInput = containerEl.querySelector('#sub-title');
  const errBox = containerEl.querySelector('#sub-upload-error');
  const submitBtn = containerEl.querySelector('#sub-submit-btn');

  const renderSelectedFiles = () => {
    if (selectedFiles.length === 0) {
      fileListEl.innerHTML = '';
      return;
    }
    fileListEl.innerHTML = selectedFiles
      .map(
        (f, i) => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:0.35rem 0.55rem; background:var(--bg-subtle); border-radius:6px; margin-bottom:0.3rem; font-size:0.84rem;">
        <span><strong>${escapeHtml(f.name)}</strong> (${escapeHtml(detectFileTypeFromName(f.name))}, ${escapeHtml(formatBytes(f.size))})</span>
        <button type="button" class="btn btn--soft btn--sm" data-remove-file="${i}">Remove</button>
      </div>
    `
      )
      .join('');
    fileListEl.querySelectorAll('[data-remove-file]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedFiles.splice(parseInt(btn.getAttribute('data-remove-file'), 10), 1);
        renderSelectedFiles();
      });
    });
  };

  const addFiles = (files) => {
    Array.from(files || []).forEach((f) => selectedFiles.push(f));
    if (!titleInput.value.trim() && selectedFiles[0]) {
      titleInput.value = selectedFiles[0].name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
    }
    renderSelectedFiles();
  };

  dropzone.addEventListener('click', () => fileInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });
  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('is-dragover');
  });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('is-dragover'));
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('is-dragover');
    addFiles(e.dataTransfer.files);
  });
  fileInput.addEventListener('change', () => addFiles(fileInput.files));

  containerEl.querySelector('#sub-upload-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.hidden = true;
    if (selectedFiles.length === 0) {
      errBox.textContent = 'Please select at least one file to upload.';
      errBox.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Uploading...';
    const baseTitle = titleInput.value.trim();
    const tagsList = containerEl
      .querySelector('#sub-tags')
      .value.split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      for (let i = 0; i < selectedFiles.length; i += 1) {
        const file = selectedFiles[i];
        const fd = new FormData();
        fd.append('file', file);
        fd.append(
          'title',
          selectedFiles.length > 1 ? `${baseTitle} (${i + 1})` : baseTitle
        );
        fd.append('categoryId', containerEl.querySelector('#sub-topic').value);
        fd.append('contentType', containerEl.querySelector('#sub-ctype').value);
        fd.append('language', containerEl.querySelector('#sub-lang').value);
        fd.append('district', containerEl.querySelector('#sub-district').value.trim());
        fd.append('sourceProjectInfo', containerEl.querySelector('#sub-source').value.trim());
        fd.append('description', containerEl.querySelector('#sub-desc').value.trim());
        fd.append('tags', JSON.stringify(tagsList));
        fd.append('transcription', containerEl.querySelector('#sub-orig-text').value.trim());
        fd.append('englishTranslation', containerEl.querySelector('#sub-eng-text').value.trim());

        await uploadDocumentMultipart(fd);
      }

      actions.toast(`Uploaded ${selectedFiles.length} file(s) into Pending Approval queue.`);
      await actions.refreshData();
      await actions.renderCurrentRoute();
    } catch (err) {
      errBox.textContent = err.message || 'Upload failed validation.';
      errBox.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Upload & Submit for Approval';
    }
  });

  containerEl.querySelectorAll('[data-resubmit-uuid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const uuid = btn.getAttribute('data-resubmit-uuid');
      const doc = submissions.find((s) => s.uuid === uuid);
      if (!doc) return;
      actions.openModal({
        title: `Resubmit Revised Document: ${doc.englishTitle || doc.title}`,
        bodyHtml: `
          <form id="resubmit-form" class="form-grid">
            <div class="notice-banner notice-banner--amber">
              <div><strong>Reviewer Feedback:</strong> ${escapeHtml(doc.reviewFeedback || 'Please submit a revised version.')}</div>
            </div>
            <div class="form-group">
              <label class="field-label" for="resub-file">Revised File *</label>
              <input type="file" id="resub-file" class="input" required accept=".pdf,.jpg,.jpeg,.png,.webp,.tif,.tiff,.docx,.xlsx,.pptx,.csv,.txt,.mp4,.mp3">
            </div>
            <div class="form-group">
              <label class="field-label" for="resub-note">Summary of Revisions *</label>
              <textarea id="resub-note" class="textarea" rows="2" required placeholder="Explain what was corrected..."></textarea>
            </div>
            <div id="resub-error" class="alert-inline alert-inline--error" hidden></div>
          </form>
        `,
        footerHtml: `
          <button type="button" class="btn btn--secondary" id="resub-cancel">Cancel</button>
          <button type="submit" form="resubmit-form" class="btn btn--primary" id="resub-ok">Submit New Version</button>
        `,
        onBind: (modalEl) => {
          modalEl.querySelector('#resub-cancel').addEventListener('click', actions.closeModal);
          modalEl.querySelector('#resubmit-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const errEl = modalEl.querySelector('#resub-error');
            errEl.hidden = true;
            const fileEl = modalEl.querySelector('#resub-file');
            if (!fileEl.files || !fileEl.files[0]) {
              errEl.textContent = 'Select a revised file.';
              errEl.hidden = false;
              return;
            }
            const fd = new FormData();
            fd.append('file', fileEl.files[0]);
            fd.append('revision_note', modalEl.querySelector('#resub-note').value.trim());
            try {
              await resubmitDocumentMultipart(uuid, fd);
              actions.closeModal();
              actions.toast('Revised version submitted for re-approval (historical version preserved).');
              await actions.refreshData();
              await actions.renderCurrentRoute();
            } catch (err) {
              errEl.textContent = err.message || 'Resubmission failed.';
              errEl.hidden = false;
            }
          });
        },
      });
    });
  });
}

export async function renderAdminView(containerEl, state, actions) {
  return renderSubmissionsView(containerEl, state, actions);
}

export function showEditDocumentModal(docId, state, actions) {
  if (!isSuperAdminVerified(state.auth)) {
    actions.toast('Only 2FA-verified Super Administrators can edit document metadata.', true);
    return;
  }

  const doc = state.documents.find((d) => d.id === docId || d.uuid === docId);
  if (!doc) return;
  const overview = doc.overview || {};
  const { categories, contentTypes = [] } = state;
  const ctOptions = contentTypes.length > 0 ? contentTypes.map((c) => c.name) : CONTENT_TYPES;

  actions.openModal({
    title: `Edit Metadata: ${doc.englishTitle || doc.title}`,
    bodyHtml: `
      <form id="edit-doc-form" class="form-grid">
        <div class="form-row">
          <div class="form-group">
            <label class="field-label" for="ed-eng-title">English Title *</label>
            <input type="text" id="ed-eng-title" class="input" required value="${escapeHtml(doc.englishTitle || doc.title)}">
          </div>
          <div class="form-group">
            <label class="field-label" for="ed-orig-title">Original Title</label>
            <input type="text" id="ed-orig-title" class="input" value="${escapeHtml(doc.originalTitle || '')}">
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="field-label" for="ed-topic">Topic</label>
            <select id="ed-topic" class="select">
              ${categories
                .map((c) => `<option value="${escapeHtml(c.id)}" ${doc.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="field-label" for="ed-ctype">Content Type</label>
            <select id="ed-ctype" class="select">
              ${ctOptions
                .map((ct) => `<option value="${escapeHtml(ct)}" ${doc.contentType === ct ? 'selected' : ''}>${escapeHtml(ct)}</option>`)
                .join('')}
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="field-label" for="ed-lang">Language</label>
            <select id="ed-lang" class="select">
              ${LANGUAGE_OPTIONS.map((l) => `<option value="${escapeHtml(l)}" ${doc.language === l ? 'selected' : ''}>${escapeHtml(formatLanguageLabel(l))}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="field-label" for="ed-district">District / Source</label>
            <input type="text" id="ed-district" class="input" value="${escapeHtml(doc.district || '')}">
          </div>
        </div>
        <div class="form-group">
          <label class="field-label" for="ed-desc">Short Introduction</label>
          <textarea id="ed-desc" class="textarea" rows="3">${escapeHtml(doc.description || '')}</textarea>
        </div>
        <div class="form-group">
          <label class="field-label" for="ed-tags">Tags (comma-separated)</label>
          <input type="text" id="ed-tags" class="input" value="${escapeHtml((doc.tags || []).join(', '))}">
        </div>
        <div class="form-group">
          <label style="display:flex; align-items:center; gap:0.45rem; font-size:0.86rem;">
            <input type="checkbox" id="ed-allow-dl" ${doc.allowDownload !== false ? 'checked' : ''}>
            Allow authorized users to download original file
          </label>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="ed-cancel">Cancel</button>
      <button type="submit" form="edit-doc-form" class="btn btn--primary" id="ed-save">Save Changes</button>
    `,
    onBind: (modalEl) => {
      modalEl.querySelector('#ed-cancel').addEventListener('click', actions.closeModal);
      modalEl.querySelector('#edit-doc-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const engTitle = modalEl.querySelector('#ed-eng-title').value.trim();
        await saveDocument({
          uuid: doc.uuid || doc.id,
          id: doc.id,
          title: engTitle,
          englishTitle: engTitle,
          originalTitle: modalEl.querySelector('#ed-orig-title').value.trim(),
          categoryId: modalEl.querySelector('#ed-topic').value,
          contentType: modalEl.querySelector('#ed-ctype').value,
          language: modalEl.querySelector('#ed-lang').value,
          district: modalEl.querySelector('#ed-district').value.trim(),
          description: modalEl.querySelector('#ed-desc').value.trim(),
          tags: modalEl
            .querySelector('#ed-tags')
            .value.split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          overview: { ...overview, about: modalEl.querySelector('#ed-desc').value.trim() },
          allowDownload: modalEl.querySelector('#ed-allow-dl').checked,
        });
        await actions.refreshData();
        actions.closeModal();
        actions.toast('Metadata updated.');
        actions.renderCurrentRoute();
      });
    },
  });
}
