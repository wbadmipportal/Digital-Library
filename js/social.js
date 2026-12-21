/**
 * WBADMIP Media Centre — Project Blog, Facebook Updates & X / Twitter Updates
 * ---------------------------------------------------------------------------
 * Displays ONLY verified public channels. Unverified platforms (e.g. Instagram,
 * LinkedIn) remain hidden until confirmed. Never bypasses third-party login or
 * privacy rules; always provides official embeds alongside clear fallback links.
 */

import { escapeHtml } from './filters.js';
import { getPortalLanguage, t } from './i18n.js';
import {
  listMediaCategories,
  listPublicSocialChannels,
  listPublicSocialPosts,
} from './storage.js';

const blogFilterState = {
  query: '',
  category: 'all',
  sort: 'latest',
};

function formatDate(isoStr) {
  if (!isoStr) return 'Date unavailable';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return 'Date unavailable';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function renderMediaSubnav(activeKey, channels, actions) {
  const lang = getPortalLanguage();
  const verifiedPlatforms = new Set((channels || []).map((c) => c.platform));
  const items = [
    { key: 'gallery', label: t('nav.gallery', lang), href: '/gallery', always: true },
    { key: 'youtube', label: t('nav.youtube', lang), href: '/media/youtube', always: true },
    { key: 'blog', label: t('nav.blog', lang), href: '/media/blog', platform: 'blog' },
    { key: 'facebook', label: t('nav.facebook', lang), href: '/media/facebook', platform: 'facebook' },
    { key: 'twitter', label: t('nav.twitter', lang), href: '/media/x', platform: 'twitter' },
  ].filter((item) => item.always || verifiedPlatforms.has(item.platform));

  return `
    <nav class="media-subnav" aria-label="Media Centre sections">
      ${items
        .map(
          (item) => `
        <a
          href="${escapeHtml(item.href)}"
          class="media-subnav__link ${activeKey === item.key ? 'is-active' : ''}"
          data-media-subnav="${escapeHtml(item.key)}"
        >${escapeHtml(item.label)}</a>
      `
        )
        .join('')}
    </nav>
  `;
}

function bindMediaSubnav(containerEl, actions) {
  containerEl.querySelectorAll('[data-media-subnav]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const key = link.getAttribute('data-media-subnav');
      if (key === 'gallery') actions.navigateToGallery();
      else if (key === 'youtube') actions.navigateToMediaGallery();
      else if (key === 'blog') actions.navigateToSocialChannel('blog');
      else if (key === 'facebook') actions.navigateToSocialChannel('facebook');
      else if (key === 'twitter') actions.navigateToSocialChannel('x');
    });
  });
}

function openBlogReaderModal(post, actions) {
  const paragraphs = (post.full_text || post.caption_or_excerpt || '')
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  const relDocs = Array.isArray(post.relatedDocuments) ? post.relatedDocuments : [];
  const relTopics = Array.isArray(post.relatedTopics) ? post.relatedTopics : [];
  const labels = Array.isArray(post.labels_json) ? post.labels_json : [];

  actions.openModal({
    title: post.title,
    bodyHtml: `
      <div class="blog-reader-meta">
        <span><strong>Source:</strong> ${escapeHtml(post.author_name || 'WBADMIP Official Blog')}</span>
        <span><strong>Published:</strong> ${escapeHtml(formatDate(post.published_at))}</span>
        ${post.categoryName ? `<span class="badge badge--green">${escapeHtml(post.categoryName)}</span>` : ''}
      </div>

      ${
        post.thumbnail_url
          ? `<div class="blog-reader-hero">
              <img src="${escapeHtml(post.thumbnail_url)}" alt="${escapeHtml(post.title)}" loading="lazy" referrerpolicy="no-referrer">
            </div>`
          : ''
      }

      <div class="blog-reader-body">
        ${
          paragraphs.length
            ? paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')
            : '<p class="section-subtitle">No full article body archived for this entry. Open the original official blog link below.</p>'
        }
      </div>

      ${
        labels.length
          ? `<div class="blog-reader-labels">
              ${labels.map((lbl) => `<span class="badge badge--neutral">${escapeHtml(lbl)}</span>`).join('')}
            </div>`
          : ''
      }

      ${
        relDocs.length || relTopics.length
          ? `<div class="blog-reader-related">
              <h4>Related Documents &amp; Topics</h4>
              <div class="social-related-links">
                ${relDocs
                  .map(
                    (d) =>
                      `<a href="#document/${encodeURIComponent(d.id)}" class="btn btn--soft btn--sm" data-blog-doc-link>${escapeHtml(d.title)}</a>`
                  )
                  .join('')}
                ${relTopics
                  .map((t) => `<span class="badge badge--green">${escapeHtml(t.name)}</span>`)
                  .join('')}
              </div>
            </div>`
          : ''
      }
    `,
    footerHtml: `
      <a href="${escapeHtml(post.post_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">Open Original Blog Post &#8599;</a>
      <button type="button" class="btn btn--primary" id="blog-modal-close-btn">Close</button>
    `,
    onBind: (dialog) => {
      dialog.querySelector('#blog-modal-close-btn').addEventListener('click', actions.closeModal);
      dialog.querySelectorAll('[data-blog-doc-link]').forEach((a) => {
        a.addEventListener('click', (e) => {
          e.preventDefault();
          const href = a.getAttribute('href') || '';
          actions.closeModal();
          if (href.startsWith('#document/') && typeof actions.navigateToDocument === 'function') {
            actions.navigateToDocument(decodeURIComponent(href.slice('#document/'.length)));
          }
        });
      });
    },
  });
}

export async function renderMediaBlogView(containerEl, state, actions) {
  containerEl.innerHTML = `<div class="loading-panel"><div class="spinner"></div><p>Loading WBADMIP Project Blog articles&hellip;</p></div>`;

  let channelsResp;
  let categories = [];
  let postsResp;
  try {
    [channelsResp, categories, postsResp] = await Promise.all([
      listPublicSocialChannels(),
      listMediaCategories(),
      listPublicSocialPosts({
        platform: 'blog',
        query: blogFilterState.query,
        category: blogFilterState.category,
        sort: blogFilterState.sort,
        limit: 100,
      }),
    ]);
  } catch (err) {
    containerEl.innerHTML = `
      <div class="empty-state">
        <h3>Unable to Load Project Blog</h3>
        <p>${escapeHtml(err.message)}</p>
      </div>
    `;
    return;
  }

  const channels = channelsResp?.channels || [];
  const blogChannel = channels.find((c) => c.platform === 'blog');
  if (!blogChannel) {
    containerEl.innerHTML = `
      ${renderMediaSubnav('blog', channels, actions)}
      <div class="empty-state">
        <h3>Project Blog Not Published</h3>
        <p>The Project Blog channel is currently hidden or awaiting verification.</p>
      </div>
    `;
    bindMediaSubnav(containerEl, actions);
    return;
  }

  const posts = postsResp?.results || [];
  const totalCount = postsResp?.count ?? posts.length;

  containerEl.innerHTML = `
    ${renderMediaSubnav('blog', channels, actions)}

    <section class="channel-banner">
      <div class="channel-banner__identity">
        <div class="channel-banner__badge" aria-hidden="true">BLOG</div>
        <div style="flex:1; min-width:220px;">
          <div class="channel-banner__title-row">
            <strong>WBADMIP Project Blog &amp; Field Stories</strong>
            <span class="badge badge--confirmed">Verified Official Source</span>
            <span class="badge badge--topic">${totalCount} Matching Articles</span>
          </div>
          <p class="channel-banner__desc">
            ${escapeHtml(blogChannel.description || 'Field stories, agricultural innovations, irrigation case studies, and community updates published by WBADMIP.')}
          </p>
        </div>
        <div style="display:flex; gap:0.45rem; align-items:center; flex-shrink:0;">
          <a href="${escapeHtml(blogChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
            Visit Official Blog &#8599;
          </a>
        </div>
      </div>
    </section>

    <div class="filter-bar" style="margin-bottom:0.85rem;">
      <div class="filter-grid media-filter-grid">
        <div class="field-group">
          <label class="field-label" for="blog-search-input">Search Articles</label>
          <input type="search" id="blog-search-input" class="input" placeholder="Search title, topic, district, or story content..." value="${escapeHtml(blogFilterState.query)}">
        </div>
        <div class="field-group">
          <label class="field-label" for="blog-category-select">Project Topic</label>
          <select id="blog-category-select" class="select">
            <option value="all">All Categories</option>
            ${(categories || [])
              .map(
                (c) =>
                  `<option value="${escapeHtml(c.id)}" ${blogFilterState.category === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`
              )
              .join('')}
          </select>
        </div>
        <div class="field-group">
          <label class="field-label" for="blog-sort-select">Sort By</label>
          <select id="blog-sort-select" class="select">
            <option value="latest" ${blogFilterState.sort === 'latest' ? 'selected' : ''}>Latest Articles</option>
            <option value="oldest" ${blogFilterState.sort === 'oldest' ? 'selected' : ''}>Oldest Articles</option>
            <option value="featured" ${blogFilterState.sort === 'featured' ? 'selected' : ''}>Featured First</option>
          </select>
        </div>
        <div class="field-group filter-grid__actions">
          <button type="button" class="btn btn--soft btn--sm" id="blog-clear-btn">Clear Filters</button>
        </div>
      </div>
    </div>

    ${
      posts.length === 0
        ? `<div class="empty-state"><h3>No Articles Found</h3><p>Try clearing filters or searching another keyword.</p></div>`
        : `<div class="blog-grid">
            ${posts
              .map(
                (post) => `
              <article class="blog-card ${post.featured ? 'blog-card--featured' : ''}">
                ${
                  post.thumbnail_url
                    ? `<div class="blog-card__thumb">
                        <img src="${escapeHtml(post.thumbnail_url)}" alt="${escapeHtml(post.title)}" loading="lazy" referrerpolicy="no-referrer">
                      </div>`
                    : `<div class="blog-card__thumb blog-card__thumb--placeholder">
                        <span>WBADMIP Field Story</span>
                      </div>`
                }
                <div class="blog-card__body">
                  <div class="blog-card__meta">
                    <span>${escapeHtml(formatDate(post.published_at))}</span>
                    ${post.featured ? `<span class="badge badge--amber">Featured</span>` : ''}
                    ${post.categoryName ? `<span class="badge badge--green">${escapeHtml(post.categoryName)}</span>` : ''}
                  </div>
                  <h2 class="blog-card__title">${escapeHtml(post.title)}</h2>
                  <p class="blog-card__excerpt">${escapeHtml(post.caption_or_excerpt || '')}</p>
                  ${
                    Array.isArray(post.labels_json) && post.labels_json.length
                      ? `<div class="blog-card__labels">
                          ${post.labels_json
                            .slice(0, 3)
                            .map((lbl) => `<span class="badge badge--neutral">${escapeHtml(lbl)}</span>`)
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
                <div class="blog-card__footer">
                  <button type="button" class="btn btn--primary btn--sm" data-read-blog="${escapeHtml(post.id)}">Read Full Article</button>
                  <a href="${escapeHtml(post.post_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">Original &#8599;</a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>`
    }
  `;

  bindMediaSubnav(containerEl, actions);

  const searchInput = containerEl.querySelector('#blog-search-input');
  let debounceTimer = null;
  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      blogFilterState.query = searchInput.value.trim();
      renderMediaBlogView(containerEl, state, actions);
    }, 300);
  });

  containerEl.querySelector('#blog-category-select').addEventListener('change', (e) => {
    blogFilterState.category = e.target.value;
    renderMediaBlogView(containerEl, state, actions);
  });

  containerEl.querySelector('#blog-sort-select').addEventListener('change', (e) => {
    blogFilterState.sort = e.target.value;
    renderMediaBlogView(containerEl, state, actions);
  });

  containerEl.querySelector('#blog-clear-btn').addEventListener('click', () => {
    blogFilterState.query = '';
    blogFilterState.category = 'all';
    blogFilterState.sort = 'latest';
    renderMediaBlogView(containerEl, state, actions);
  });

  containerEl.querySelectorAll('[data-read-blog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-read-blog');
      const post = posts.find((p) => p.id === id);
      if (post) openBlogReaderModal(post, actions);
    });
  });
}

function renderCuratedSocialCard(post, platformLabel, actions) {
  const relDocs = Array.isArray(post.relatedDocuments) ? post.relatedDocuments : [];
  return `
    <article class="social-embed-card ${post.featured ? 'social-embed-card--featured' : ''}">
      <div class="social-embed-card__header">
        <div>
          <div class="social-embed-card__badges">
            <span class="badge badge--green">${escapeHtml(platformLabel)}</span>
            ${post.featured ? `<span class="badge badge--amber">Featured</span>` : ''}
            ${post.categoryName ? `<span class="badge badge--neutral">${escapeHtml(post.categoryName)}</span>` : ''}
          </div>
          <h3 class="social-embed-card__title">${escapeHtml(post.title)}</h3>
          <div class="section-subtitle" style="margin:0.15rem 0 0;">
            ${post.published_at ? `Published: ${escapeHtml(formatDate(post.published_at))}` : 'Verified public update'}
          </div>
        </div>
        <a href="${escapeHtml(post.post_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">
          Open on ${escapeHtml(platformLabel)} &#8599;
        </a>
      </div>

      ${
        post.caption_or_excerpt
          ? `<p class="social-embed-card__caption">${escapeHtml(post.caption_or_excerpt)}</p>`
          : ''
      }

      ${
        post.embed_supported && post.embed_url
          ? `
        <div class="social-iframe-wrap ${post.platform === 'twitter' ? 'social-iframe-wrap--tweet' : ''}">
          <iframe
            src="${escapeHtml(post.embed_url)}"
            title="${escapeHtml(post.title)}"
            loading="lazy"
            allowfullscreen
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </div>
        <div class="social-fallback-note">
          <span>If this embedded post is blocked by browser tracking protection or requires platform sign-in, use the direct public link:</span>
          <a href="${escapeHtml(post.post_url)}" target="_blank" rel="noopener noreferrer">View Original Post &#8599;</a>
        </div>
      `
          : `
        <div class="social-fallback-box">
          <p>${escapeHtml(post.embed_note || 'Inline embedding is unavailable for this post URL.')}</p>
          <a href="${escapeHtml(post.post_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">View Public Post &#8599;</a>
        </div>
      `
      }

      ${
        relDocs.length
          ? `<div class="social-related-links" style="margin-top:0.55rem;">
              <span class="section-subtitle" style="margin:0;">Related Knowledge Docs:</span>
              ${relDocs
                .map(
                  (d) =>
                    `<a href="/#document/${encodeURIComponent(d.id)}" class="btn btn--soft btn--sm" data-soc-doc-link="${escapeHtml(d.id)}">${escapeHtml(d.title)}</a>`
                )
                .join('')}
            </div>`
          : ''
      }
    </article>
  `;
}

export async function renderMediaFacebookView(containerEl, state, actions) {
  containerEl.innerHTML = `<div class="loading-panel"><div class="spinner"></div><p>Loading Official Facebook Updates&hellip;</p></div>`;

  let channelsResp;
  let postsResp;
  try {
    [channelsResp, postsResp] = await Promise.all([
      listPublicSocialChannels(),
      listPublicSocialPosts({ platform: 'facebook', sort: 'latest', limit: 40 }),
    ]);
  } catch (err) {
    containerEl.innerHTML = `<div class="empty-state"><h3>Unable to Load Facebook Updates</h3><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }

  const channels = channelsResp?.channels || [];
  const fbChannel = channels.find((c) => c.platform === 'facebook');
  if (!fbChannel) {
    containerEl.innerHTML = `
      ${renderMediaSubnav('facebook', channels, actions)}
      <div class="empty-state">
        <h3>Facebook Updates Not Published</h3>
        <p>This channel is currently hidden until verified.</p>
      </div>
    `;
    bindMediaSubnav(containerEl, actions);
    return;
  }

  const posts = postsResp?.results || [];

  containerEl.innerHTML = `
    ${renderMediaSubnav('facebook', channels, actions)}

    <section class="channel-banner">
      <div class="channel-banner__identity">
        <div class="channel-banner__badge" aria-hidden="true">FB</div>
        <div style="flex:1; min-width:220px;">
          <div class="channel-banner__title-row">
            <strong>WBADMIP Official Facebook Updates</strong>
            <span class="badge badge--confirmed">Verified Official Page</span>
            <span class="badge badge--topic">${posts.length} Curated Posts</span>
          </div>
          <p class="channel-banner__desc">
            ${escapeHtml(fbChannel.description || 'Public Facebook timeline and official project posts from @wbadmip.')}
          </p>
        </div>
        <div style="display:flex; gap:0.45rem; align-items:center; flex-shrink:0;">
          <a href="${escapeHtml(fbChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
            Open Official Facebook Page &#8599;
          </a>
        </div>
      </div>
    </section>

    <div class="social-layout">
      <aside class="panel social-timeline-panel">
        <div class="panel__header">
          <h2 class="panel__title">Official Page Timeline</h2>
          <a href="${escapeHtml(fbChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--soft btn--sm">facebook.com/wbadmip &#8599;</a>
        </div>
        <div class="panel__body">
          ${
            fbChannel.embed_url
              ? `<div class="social-fb-page-wrap">
                  <iframe
                    src="${escapeHtml(fbChannel.embed_url)}"
                    title="WBADMIP Official Facebook Page Timeline"
                    loading="lazy"
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  ></iframe>
                </div>`
              : ''
          }
          <div class="social-fallback-note" style="margin-top:0.65rem;">
            <span>Facebook embeds rely on Meta's official Page Plugin. If your browser blocks third-party cookies or Meta asks you to log in to view posts, open the public page directly:</span>
            <a href="${escapeHtml(fbChannel.profile_url)}" target="_blank" rel="noopener noreferrer">Visit facebook.com/wbadmip &#8599;</a>
          </div>
        </div>
      </aside>

      <section class="social-posts-col">
        <div class="panel">
          <div class="panel__header">
            <h2 class="panel__title">Highlighted Public Facebook Posts, Photos &amp; Videos (${posts.length})</h2>
          </div>
          <div class="panel__body">
            ${
              posts.length === 0
                ? `<div class="social-fallback-box">
                    <p style="margin:0 0 0.5rem;">
                      No individual Facebook post URLs have been pinned yet. Use the official Facebook timeline alongside or sign in as Super Admin to embed specific public Facebook posts, photos, or reels directly here.
                    </p>
                    <a href="${escapeHtml(fbChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">Browse Official Page on Facebook &#8599;</a>
                  </div>`
                : `<div class="social-posts-list">
                    ${posts.map((p) => renderCuratedSocialCard(p, 'Facebook', actions)).join('')}
                  </div>`
            }
          </div>
        </div>
      </section>
    </div>
  `;

  bindMediaSubnav(containerEl, actions);
  containerEl.querySelectorAll('[data-soc-doc-link]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-soc-doc-link');
      if (typeof actions.navigateToDocument === 'function') {
        actions.navigateToDocument(docId);
      }
    });
  });
}

export async function renderMediaTwitterView(containerEl, state, actions) {
  containerEl.innerHTML = `<div class="loading-panel"><div class="spinner"></div><p>Loading Official X / Twitter Updates&hellip;</p></div>`;

  let channelsResp;
  let postsResp;
  try {
    [channelsResp, postsResp] = await Promise.all([
      listPublicSocialChannels(),
      listPublicSocialPosts({ platform: 'twitter', sort: 'latest', limit: 40 }),
    ]);
  } catch (err) {
    containerEl.innerHTML = `<div class="empty-state"><h3>Unable to Load X / Twitter Updates</h3><p>${escapeHtml(err.message)}</p></div>`;
    return;
  }

  const channels = channelsResp?.channels || [];
  const xChannel = channels.find((c) => c.platform === 'twitter');
  if (!xChannel) {
    containerEl.innerHTML = `
      ${renderMediaSubnav('twitter', channels, actions)}
      <div class="empty-state">
        <h3>X / Twitter Updates Not Published</h3>
        <p>This channel is currently hidden until verified.</p>
      </div>
    `;
    bindMediaSubnav(containerEl, actions);
    return;
  }

  const posts = postsResp?.results || [];

  containerEl.innerHTML = `
    ${renderMediaSubnav('twitter', channels, actions)}

    <section class="channel-banner">
      <div class="channel-banner__identity">
        <div class="channel-banner__badge" aria-hidden="true">X</div>
        <div style="flex:1; min-width:220px;">
          <div class="channel-banner__title-row">
            <strong>WBADMIP Official X (Twitter) Updates</strong>
            <span class="badge badge--confirmed">${escapeHtml(xChannel.handle_or_slug || '@wbadmip')}</span>
            <span class="badge badge--topic">${posts.length} Curated Posts</span>
          </div>
          <p class="channel-banner__desc">
            ${escapeHtml(xChannel.description || 'Official announcements and project updates from @wbadmip on X.')}
          </p>
        </div>
        <div style="display:flex; gap:0.45rem; align-items:center; flex-shrink:0;">
          <a href="${escapeHtml(xChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">
            Open @wbadmip on X &#8599;
          </a>
        </div>
      </div>
    </section>

    <div class="panel">
      <div class="panel__header">
        <h2 class="panel__title">Official X / Twitter Timeline &amp; Embedded Posts (${posts.length})</h2>
        <span class="section-subtitle" style="margin:0;">Privacy-friendly Tweet embeds (<code>dnt=true</code>)</span>
      </div>
      <div class="panel__body">
        ${
          posts.length === 0
            ? `<div class="social-fallback-box">
                <p style="margin:0 0 0.55rem;">
                  X (formerly Twitter) restricts unauthenticated automated timeline feeds from third-party websites. Individual public posts from <strong>${escapeHtml(xChannel.handle_or_slug || '@wbadmip')}</strong> added by a Super Admin will appear as embedded Tweets right here without requiring an X login.
                </p>
                <a href="${escapeHtml(xChannel.profile_url)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">View @wbadmip Public Profile on X &#8599;</a>
              </div>`
            : `<div class="social-posts-list social-posts-list--grid">
                ${posts.map((p) => renderCuratedSocialCard(p, 'X / Twitter', actions)).join('')}
              </div>`
        }
      </div>
    </div>
  `;

  bindMediaSubnav(containerEl, actions);
  containerEl.querySelectorAll('[data-soc-doc-link]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const docId = a.getAttribute('data-soc-doc-link');
      if (typeof actions.navigateToDocument === 'function') {
        actions.navigateToDocument(docId);
      }
    });
  });
}
