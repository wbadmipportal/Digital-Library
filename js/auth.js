/**
 * Authentication, Account Request, Activation, and Super Admin 2FA UI Module
 * --------------------------------------------------------------------------
 * All security enforcement happens server-side via Django HttpOnly session cookies
 * and CSRF verification. No tokens or credentials are stored in localStorage.
 */

import { apiFetch } from './api.js';
import { escapeHtml } from './filters.js';

export function hasFullContentAccess() {
  // Published documents, PDFs, images, gallery photos, and YouTube videos
  // are publicly readable and downloadable without authentication.
  return true;
}

export function isSuperAdminVerified(authState) {
  return Boolean(
    authState &&
      authState.authenticated &&
      authState.user?.role === 'super_admin' &&
      !authState.two_factor_required
  );
}

export function showLoginModal(state, actions) {
  actions.openModal({
    title: 'Super Admin Sign In',
    bodyHtml: `
      <form id="auth-login-form" class="form-grid" novalidate>
        <div class="notice-banner notice-banner--info" style="margin-bottom:0.25rem;">
          <div class="notice-banner__content">
            <span aria-hidden="true">&#128274;</span>
            <div>
              <strong>Super Administrator Management Access</strong>
              <span>Public visitors do not need to log in to read, watch, or download published resources. Only authorized Super Admin accounts can sign in to manage content.</span>
            </div>
          </div>
        </div>
        <div class="form-group">
          <label class="field-label" for="login-user-id">Super Admin User ID</label>
          <input type="text" id="login-user-id" class="input" placeholder="Enter Super Admin User ID" autocomplete="username" required>
        </div>
        <div class="form-group">
          <label class="field-label" for="login-password">Password</label>
          <input type="password" id="login-password" class="input" autocomplete="current-password" required>
        </div>
        <div id="login-error-box" class="alert-inline alert-inline--error" hidden></div>
        <div style="display:flex; justify-content:flex-end; gap:0.5rem; margin-top:0.25rem;">
          <button type="button" class="btn btn--soft btn--sm" id="login-open-reset">Reset Password</button>
        </div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="login-cancel-btn">Cancel</button>
      <button type="submit" form="auth-login-form" class="btn btn--primary" id="login-submit-btn">Sign In</button>
    `,
    onBind: (modalEl) => {
      const form = modalEl.querySelector('#auth-login-form');
      const errBox = modalEl.querySelector('#login-error-box');
      const submitBtn = modalEl.querySelector('#login-submit-btn');

      modalEl.querySelector('#login-cancel-btn').addEventListener('click', actions.closeModal);
      modalEl.querySelector('#login-open-reset').addEventListener('click', () => showPasswordResetRequestModal(actions));

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errBox.hidden = true;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
        try {
          const userId = modalEl.querySelector('#login-user-id').value.trim();
          const password = modalEl.querySelector('#login-password').value;
          const res = await apiFetch('/api/auth/login/', {
            method: 'POST',
            body: { user_id: userId, password },
          });

          await actions.refreshAuth();
          actions.closeModal();

          if (res.two_factor_required) {
            actions.toast('Password verified. Complete Super Admin 2FA to unlock access.');
            show2faModal(state, actions, Boolean(res.totp_setup_required));
          } else {
            await actions.refreshData();
            await actions.renderCurrentRoute();
            actions.toast(`Signed in as ${res.user?.user_id || userId}.`);
          }
        } catch (err) {
          errBox.textContent = err.message || 'Unable to sign in.';
          errBox.hidden = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Sign In';
        }
      });
    },
  });
}

export async function show2faModal(state, actions, setupRequired = false) {
  let enrollment = null;
  if (setupRequired) {
    try {
      enrollment = await apiFetch('/api/auth/2fa/setup/');
    } catch (err) {
      actions.toast(err.message || 'Unable to initialize 2FA setup.', true);
      return;
    }
  }

  actions.openModal({
    title: setupRequired ? 'Super Admin Two-Factor Authentication Setup' : 'Super Admin 2FA Verification',
    bodyHtml: `
      <form id="auth-2fa-form" class="form-grid" novalidate>
        ${
          enrollment
            ? `
          <div class="notice-banner notice-banner--amber" style="margin-bottom:0.35rem;">
            <div class="notice-banner__content">
              <span aria-hidden="true">&#128272;</span>
              <div>
                <strong>Mandatory TOTP Authenticator Enrollment</strong>
                <span>Add this account to your authenticator app (FreeOTP, Aegis, Google/Microsoft Authenticator) using the QR or secret below, then enter the 6-digit code.</span>
              </div>
            </div>
          </div>
          ${
            enrollment.qr_svg
              ? `<div class="totp-qr-wrap" aria-label="Authenticator QR code">${enrollment.qr_svg}</div>`
              : ''
          }
          <div class="form-group">
            <label class="field-label">Manual Setup Secret (Base32)</label>
            <input type="text" class="input" readonly value="${escapeHtml(enrollment.secret_manual || enrollment.secret || '')}">
          </div>
        `
            : `
          <p style="margin:0; color:var(--ink-secondary);">
            Enter the current 6-digit code from your authenticator app or a single-use recovery code to unlock Super Admin access.
          </p>
        `
        }
        <div class="form-group">
          <label class="field-label" for="totp-code-input">6-Digit TOTP Code or Recovery Code</label>
          <input type="text" id="totp-code-input" class="input" placeholder="123456 or ABCD-EFGH" autocomplete="one-time-code" required>
        </div>
        <div id="totp-error-box" class="alert-inline alert-inline--error" hidden></div>
        <div id="totp-recovery-box" hidden></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="totp-signout-btn">Sign Out</button>
      <button type="submit" form="auth-2fa-form" class="btn btn--primary" id="totp-submit-btn">Verify 2FA</button>
    `,
    onBind: (modalEl) => {
      const form = modalEl.querySelector('#auth-2fa-form');
      const errBox = modalEl.querySelector('#totp-error-box');
      const recoveryBox = modalEl.querySelector('#totp-recovery-box');
      const submitBtn = modalEl.querySelector('#totp-submit-btn');

      modalEl.querySelector('#totp-signout-btn').addEventListener('click', async () => {
        await actions.logout();
        actions.closeModal();
      });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errBox.hidden = true;
        submitBtn.disabled = true;
        try {
          const code = modalEl.querySelector('#totp-code-input').value.trim();
          const endpoint = setupRequired ? '/api/auth/2fa/setup/' : '/api/auth/2fa/verify/';
          const res = await apiFetch(endpoint, {
            method: 'POST',
            body: { code },
          });

          const recoveryCodes = res.recovery_codes || enrollment?.recovery_codes;
          if (setupRequired && Array.isArray(recoveryCodes) && recoveryCodes.length > 0) {
            recoveryBox.hidden = false;
            recoveryBox.innerHTML = `
              <div class="notice-banner notice-banner--amber" style="flex-direction:column; align-items:flex-start;">
                <strong>Save Your Single-Use Recovery Codes Securely Now</strong>
                <span style="font-size:0.82rem;">These codes are displayed only once. Store them offline; each code works once if your authenticator is unavailable.</span>
                <pre class="recovery-codes-pre">${escapeHtml(recoveryCodes.join('\n'))}</pre>
                <button type="button" class="btn btn--primary btn--sm" id="totp-done-btn">I Have Saved My Recovery Codes — Continue</button>
              </div>
            `;
            submitBtn.hidden = true;
            modalEl.querySelector('#totp-done-btn').addEventListener('click', async () => {
              await actions.refreshAuth();
              await actions.refreshData();
              actions.closeModal();
              await actions.renderCurrentRoute();
              actions.toast('Super Admin 2FA activated and verified.');
            });
            return;
          }

          await actions.refreshAuth();
          await actions.refreshData();
          actions.closeModal();
          await actions.renderCurrentRoute();
          actions.toast('Super Admin 2FA verified.');
        } catch (err) {
          errBox.textContent = err.message || 'Verification failed.';
          errBox.hidden = false;
        } finally {
          submitBtn.disabled = false;
        }
      });
    },
  });
}

export function showRequestAccessModal(actions) {
  actions.openModal({
    title: 'Request Portal Account Access',
    bodyHtml: `
      <form id="access-request-form" class="form-grid" novalidate>
        <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">
          Self-registration is disabled. Submit your official details for Super Admin review. Upon approval, a unique User ID and single-use password setup link will be issued.
        </p>
        <div class="form-row">
          <div class="form-group">
            <label class="field-label" for="req-name">Full Name *</label>
            <input type="text" id="req-name" class="input" required>
          </div>
          <div class="form-group">
            <label class="field-label" for="req-email">Official Email *</label>
            <input type="email" id="req-email" class="input" required>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="field-label" for="req-org">Organization / Office *</label>
            <input type="text" id="req-org" class="input" placeholder="e.g. WBADMIP DPMU Malda" required>
          </div>
          <div class="form-group">
            <label class="field-label" for="req-desig">Designation *</label>
            <input type="text" id="req-desig" class="input" required>
          </div>
        </div>
        <div class="form-group">
          <label class="field-label" for="req-phone">Contact Number</label>
          <input type="text" id="req-phone" class="input" placeholder="Optional phone number">
        </div>
        <div class="form-group">
          <label class="field-label" for="req-reason">Reason for Requesting Access *</label>
          <textarea id="req-reason" class="textarea" rows="3" placeholder="Briefly describe why you need document reading/upload access (min 12 chars)" required></textarea>
        </div>
        <div id="req-error-box" class="alert-inline alert-inline--error" hidden></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="req-cancel-btn">Cancel</button>
      <button type="submit" form="access-request-form" class="btn btn--primary" id="req-submit-btn">Submit Access Request</button>
    `,
    onBind: (modalEl) => {
      const form = modalEl.querySelector('#access-request-form');
      const errBox = modalEl.querySelector('#req-error-box');
      const submitBtn = modalEl.querySelector('#req-submit-btn');

      modalEl.querySelector('#req-cancel-btn').addEventListener('click', actions.closeModal);
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        errBox.hidden = true;
        submitBtn.disabled = true;
        try {
          const payload = {
            full_name: modalEl.querySelector('#req-name').value.trim(),
            email: modalEl.querySelector('#req-email').value.trim(),
            organization: modalEl.querySelector('#req-org').value.trim(),
            designation: modalEl.querySelector('#req-desig').value.trim(),
            contact_number: modalEl.querySelector('#req-phone').value.trim(),
            reason: modalEl.querySelector('#req-reason').value.trim(),
          };
          const res = await apiFetch('/api/auth/access-requests/', { method: 'POST', body: payload });
          actions.closeModal();
          actions.toast(res.detail || 'Access request submitted for review.');
        } catch (err) {
          errBox.textContent = err.message || 'Unable to submit request.';
          errBox.hidden = false;
        } finally {
          submitBtn.disabled = false;
        }
      });
    },
  });
}

export function showPasswordResetRequestModal(actions) {
  actions.openModal({
    title: 'Request Password Reset',
    bodyHtml: `
      <form id="pw-reset-req-form" class="form-grid">
        <p style="margin:0; font-size:0.88rem; color:var(--ink-secondary);">
          Enter your User ID or official email. If eligible, a time-limited single-use reset token will be dispatched via the configured delivery channel (or local console output in development).
        </p>
        <div class="form-group">
          <label class="field-label" for="reset-identifier">User ID or Official Email</label>
          <input type="text" id="reset-identifier" class="input" required>
        </div>
        <div id="reset-req-error" class="alert-inline alert-inline--error" hidden></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="reset-cancel-btn">Cancel</button>
      <button type="submit" form="pw-reset-req-form" class="btn btn--primary" id="reset-submit-btn">Send Reset Request</button>
    `,
    onBind: (modalEl) => {
      modalEl.querySelector('#reset-cancel-btn').addEventListener('click', actions.closeModal);
      modalEl.querySelector('#pw-reset-req-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = modalEl.querySelector('#reset-req-error');
        errBox.hidden = true;
        try {
          const identifier = modalEl.querySelector('#reset-identifier').value.trim();
          const res = await apiFetch('/api/auth/password-reset/request/', {
            method: 'POST',
            body: { identifier },
          });
          actions.closeModal();
          actions.toast(res.detail || 'Password reset request processed.');
          window.location.hash = '#activate';
        } catch (err) {
          errBox.textContent = err.message;
          errBox.hidden = false;
        }
      });
    },
  });
}

export function showChangePasswordModal(actions) {
  actions.openModal({
    title: 'Change Account Password',
    bodyHtml: `
      <form id="change-pw-form" class="form-grid">
        <div class="form-group">
          <label class="field-label" for="cp-current">Current Password</label>
          <input type="password" id="cp-current" class="input" autocomplete="current-password" required>
        </div>
        <div class="form-group">
          <label class="field-label" for="cp-new">New Password (min 10 chars, upper/lower/number/symbol)</label>
          <input type="password" id="cp-new" class="input" autocomplete="new-password" required>
        </div>
        <div class="form-group">
          <label class="field-label" for="cp-confirm">Confirm New Password</label>
          <input type="password" id="cp-confirm" class="input" autocomplete="new-password" required>
        </div>
        <div id="cp-error" class="alert-inline alert-inline--error" hidden></div>
      </form>
    `,
    footerHtml: `
      <button type="button" class="btn btn--secondary" id="cp-cancel-btn">Cancel</button>
      <button type="submit" form="change-pw-form" class="btn btn--primary" id="cp-submit-btn">Update Password</button>
    `,
    onBind: (modalEl) => {
      modalEl.querySelector('#cp-cancel-btn').addEventListener('click', actions.closeModal);
      modalEl.querySelector('#change-pw-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const errBox = modalEl.querySelector('#cp-error');
        errBox.hidden = true;
        try {
          await apiFetch('/api/auth/change-password/', {
            method: 'POST',
            body: {
              current_password: modalEl.querySelector('#cp-current').value,
              new_password: modalEl.querySelector('#cp-new').value,
              confirm_password: modalEl.querySelector('#cp-confirm').value,
            },
          });
          actions.closeModal();
          actions.toast('Password changed successfully.');
        } catch (err) {
          errBox.textContent = err.message;
          errBox.hidden = false;
        }
      });
    },
  });
}

export function renderActivateTokenView(containerEl, initialToken = '', state, actions) {
  containerEl.innerHTML = `
    <div class="reading-layout">
      <div class="panel">
        <div class="panel__header">
          <h1 class="panel__title">Account Activation &amp; Password Setup</h1>
        </div>
        <div class="panel__body">
          <p class="section-subtitle" style="margin-bottom:0.85rem;">
            Paste the single-use activation or password-reset token issued by an administrator and choose a strong password (minimum 10 characters with uppercase, lowercase, digit, and symbol).
          </p>
          <form id="activate-token-form" class="form-grid">
            <div class="form-group">
              <label class="field-label" for="act-token">Single-Use Activation / Reset Token</label>
              <input type="text" id="act-token" class="input" value="${escapeHtml(initialToken)}" placeholder="Paste token" required>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="field-label" for="act-password">New Password</label>
                <input type="password" id="act-password" class="input" autocomplete="new-password" required>
              </div>
              <div class="form-group">
                <label class="field-label" for="act-confirm">Confirm New Password</label>
                <input type="password" id="act-confirm" class="input" autocomplete="new-password" required>
              </div>
            </div>
            <div id="act-result" hidden></div>
            <div>
              <button type="submit" class="btn btn--primary" id="act-submit-btn">Activate / Set Password</button>
              <a href="#dashboard" class="btn btn--secondary">Back to Portal</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  containerEl.querySelector('#activate-token-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const resBox = containerEl.querySelector('#act-result');
    resBox.hidden = true;
    try {
      const res = await apiFetch('/api/auth/token/confirm/', {
        method: 'POST',
        body: {
          token: containerEl.querySelector('#act-token').value.trim(),
          password: containerEl.querySelector('#act-password').value,
          confirm_password: containerEl.querySelector('#act-confirm').value,
        },
      });
      resBox.hidden = false;
      resBox.className = 'notice-banner notice-banner--info';
      resBox.innerHTML = `<div><strong>Success!</strong> User ID <code>${escapeHtml(res.user_id || '')}</code> is now ready. <button type="button" class="btn btn--primary btn--sm" id="act-open-login">Sign In Now</button></div>`;
      resBox.querySelector('#act-open-login').addEventListener('click', () => showLoginModal(state, actions));
    } catch (err) {
      resBox.hidden = false;
      resBox.className = 'alert-inline alert-inline--error';
      resBox.textContent = err.message || 'Activation failed.';
    }
  });
}
