# WBADMIP Digital Knowledge & Document Management Portal — Digital Library Viewer

Public read-only static deployment bundle of the **West Bengal Accelerated Development of Minor Irrigation Project (WBADMIP)** Digital Knowledge Portal, prepared for GitHub Pages publishing.

- **GitHub Owner:** `wbadmipportal`
- **Repository:** `https://github.com/wbadmipportal/Digital-Library` (Private source repository)
- **Published HTTPS Website URL:** `https://wbadmipportal.github.io/Digital-Library/`

---

## Architecture & Portability

Frontend configuration, API configuration, deployment mode, and document/asset path resolution are isolated inside [`js/config.js`](js/config.js):

- **`mode: 'static'`**: Active mode for GitHub Pages / static CDN hosting. Reads pre-exported public approved snapshots (`data/*.json`) and static portal assets (`assets/`, `vendor/`) with automatic base-path resolution (`/Digital-Library/` on GitHub Pages, `/` on root domains or Vercel).
- **`mode: 'django'`**: Portable mode for future migration to Vercel, Government of West Bengal infrastructure, VPS/cloud hosting, or a full Django + PostgreSQL + dedicated object storage deployment.

### Key Directories

| Path | Purpose |
| :--- | :--- |
| `index.html` & `404.html` | SPA entry point & GitHub Pages subpath deep-link redirect handler |
| `css/` | Responsive portal stylesheets |
| `js/` | Vanilla ES modules (Dashboard, 3s Loop Gallery, Library, Knowledge Articles, PDF/DOCX/PPTX Viewers, Search, Assistant, Multilingual UI) |
| `data/` | Exported approved public JSON datasets (`documents.json`, `categories.json`, `content-types.json`, `gallery.json`, `youtube.json`, `media-categories.json`, `social-channels.json`, `social-posts.json`) |
| `assets/` | Approved PDFs, infographics, official gallery photos (`assets/gallery-files/`), WBADMIP logo (`assets/brand/`), WUA case data, and offline NMT Bengali/Hindi translation corpora (`assets/i18n/`) |
| `vendor/` | Bundled open-source browser viewers (`PDF.js`, `Mammoth`, `JSZip`, `SheetJS`, `UTIF`, `Tesseract.js`) |
| `.github/workflows/deploy-pages.yml` | GitHub Actions workflow deploying `.` to GitHub Pages via HTTPS |

---

## Features Active on GitHub Pages (Read-Only)

- Topic-based Knowledge Library & search/filter controls
- In-browser PDF, Word (`.docx`), PowerPoint (`.pptx`), Spreadsheet, TIFF, and high-resolution image viewers & downloads for approved public documents
- All 25 interactive Knowledge Articles & Official WBADMIP Portal overview (`/wbadmip`)
- Dashboard Editorial Visual Knowledge Gallery (3s auto-loop), Official Photo Gallery, and ADMI Project YouTube Media Centre
- Full multilingual interface (`English`, `বাংলা`, `हिन्दी`) using pre-built static translation corpora
- Offline-capable Knowledge Assistant (`js/assistant.js`)

---

## Backend-Dependent Functionality (Disabled in Static Mode)

GitHub Pages serves static files only and cannot execute Python, Django, background workers, or relational databases. The following administrative/dynamic capabilities are **not active** on GitHub Pages and require deploying the Django + PostgreSQL backend:

1. **Authentication & Access Control**: Super Admin login, CSRF sessions, 2FA (TOTP), password resets, session revocation, and access request approvals.
2. **Content Management & Uploads**: Document uploads (`Upload & My Submissions`), review/approval workflows (`Pending Review`), category management, metadata editing, and deletion/archiving.
3. **Server-Side Processing**: Automated server-side OCR (`pytesseract`) and live Argos Translate / LibreTranslate job queues (pre-generated static Bengali/Hindi translations are shipped inside `data/documents.json` and `assets/i18n/`).
4. **Governance & Operations**: Server-side audit logs, SQLite/PostgreSQL database persistence, and automated encrypted database backups.

---

## Future Migration Guide

To migrate to **Vercel**, **Government NIC / State Hosting**, **VPS**, or a **Django + PostgreSQL** stack:

1. Host this static folder directly on Vercel or NGINX (`'/'` root — `js/config.js` auto-detects root vs `/Digital-Library/`).
2. When connecting to a live Django + PostgreSQL backend + dedicated object storage (`S3`/`GCS`/private media server):
   - Set `PORTAL_CONFIG.mode = 'django'` and `PORTAL_CONFIG.apiBaseUrl = '<backend-origin>'` inside `js/config.js`.
   - Configure allowed CORS/CSRF origins and serve protected `/api/` endpoints from the full backend repository.

---

## Security Notes

- No API keys, passwords, private `.env` files, local databases (`db.sqlite3`), audit logs, archived/pending documents, or backups are included in this repository.
- GitHub Actions uses OIDC (`pages: write`, `id-token: write`, `contents: read`) with zero stored deployment secrets.
- Remember: Public GitHub Pages content is publicly accessible even when the source repository (`wbadmipportal/Digital-Library`) is **Private**.
