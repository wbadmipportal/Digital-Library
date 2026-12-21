/**
 * Configurable Translation Architecture (Independent of OCR)
 * --------------------------------------------------------
 * Supported providers:
 *  - 'none' (Disabled by default — zero external or paid API calls)
 *  - 'libretranslate' (Self-hosted, open-source, no subscription)
 *  - 'google-cloud-basic' (Google Cloud Translation Basic API via BACKEND PROXY only;
 *    never embeds API keys in frontend JavaScript and tracks monthly free-tier limits)
 *
 * Strictly prohibits web-scraping consumer translation websites or unofficial endpoints.
 */

const CONFIG_STORAGE_KEY = 'wbadmip_translation_config_v1';

export const DEFAULT_TRANSLATION_CONFIG = {
  provider: 'none', // 'none' | 'libretranslate' | 'google-cloud-basic'
  libreTranslateEndpoint: 'http://localhost:5000/translate',
  googleProxyEndpoint: '', // Backend proxy endpoint (e.g. '/api/translate/') — NO API keys in frontend
  monthlyCharLimit: 450000, // Conservative default below Google's 500,000 chars/month free tier
  charsUsedThisMonth: 0,
  usageMonth: new Date().toISOString().slice(0, 7),
};

export function getTranslationConfig() {
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_TRANSLATION_CONFIG };
    const parsed = JSON.parse(raw);
    const currentMonth = new Date().toISOString().slice(0, 7);
    const resetUsage = parsed.usageMonth !== currentMonth;
    return {
      ...DEFAULT_TRANSLATION_CONFIG,
      ...parsed,
      usageMonth: currentMonth,
      charsUsedThisMonth: resetUsage ? 0 : Number(parsed.charsUsedThisMonth || 0),
    };
  } catch (_) {
    return { ...DEFAULT_TRANSLATION_CONFIG };
  }
}

export function saveTranslationConfig(nextConfig) {
  const safe = {
    ...DEFAULT_TRANSLATION_CONFIG,
    ...nextConfig,
    // Security guardrail: strip any accidental API key field from frontend storage
    apiKey: undefined,
  };
  delete safe.apiKey;
  localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(safe));
  return safe;
}

/**
 * Splits long Bengali documents into ordered paragraph chunks (<= maxChars)
 * preserving paragraph sequence, numbering, and figures.
 */
export function chunkTextForTranslation(text, maxChars = 1400) {
  const paragraphs = String(text || '').split(/\n+/);
  const chunks = [];
  let buffer = '';

  for (const rawPara of paragraphs) {
    const para = rawPara.trim();
    if (!para) continue;

    if ((buffer + '\n' + para).length <= maxChars) {
      buffer = buffer ? `${buffer}\n${para}` : para;
    } else {
      if (buffer) chunks.push(buffer);
      if (para.length <= maxChars) {
        buffer = para;
      } else {
        // Split very long paragraph on sentence boundaries (danda or period)
        const sentences = para.split(/(?<=[।.!?])\s+/);
        let sub = '';
        for (const s of sentences) {
          if ((sub + ' ' + s).length <= maxChars) {
            sub = sub ? `${sub} ${s}` : s;
          } else {
            if (sub) chunks.push(sub);
            sub = s;
          }
        }
        buffer = sub;
      }
    }
  }
  if (buffer) chunks.push(buffer);
  return chunks;
}

/**
 * Translation Quality Check:
 * Detects any remaining Bengali Unicode script (\u0980-\u09FF) inside English output.
 * Flags exact line numbers and untranslated fragments so incomplete translation is
 * NEVER silently marked as successful.
 */
export function validateTranslationQuality(englishText) {
  const text = String(englishText || '');
  const lines = text.split('\n');
  const flaggedSections = [];
  const bnPattern = /[\u0980-\u09FF]+(?:\s+[\u0980-\u09FF]+)*/g;

  lines.forEach((line, idx) => {
    const matches = line.match(bnPattern);
    if (matches && matches.length > 0) {
      flaggedSections.push({
        lineNumber: idx + 1,
        fragments: matches,
        linePreview: line.slice(0, 120),
      });
    }
  });

  const isEmpty = text.trim().length === 0;
  return {
    isComplete: !isEmpty && flaggedSections.length === 0,
    isEmpty,
    flaggedSections,
    status: isEmpty
      ? 'Not Translated'
      : flaggedSections.length === 0
      ? 'Verified Complete (0 Bengali fragments remaining)'
      : `Incomplete — ${flaggedSections.length} line(s) still contain untranslated Bengali script`,
  };
}

/**
 * Translates Bengali text to English via the configured provider only.
 * Refuses to run when provider === 'none' or when monthly limit is reached.
 */
export async function translateBengaliToEnglish(sourceText, onProgress = null) {
  const config = getTranslationConfig();

  if (config.provider === 'none') {
    throw new Error(
      'Live translation is disabled by default. Configure LibreTranslate (self-hosted) or a Google Cloud Translation backend proxy in Upload & Manage -> Translation Settings.'
    );
  }

  const trimmed = String(sourceText || '').trim();
  if (!trimmed) {
    throw new Error('No source text available to translate.');
  }

  if (
    config.provider === 'google-cloud-basic' &&
    config.charsUsedThisMonth + trimmed.length > config.monthlyCharLimit
  ) {
    throw new Error(
      `Monthly usage cap reached (${config.charsUsedThisMonth}/${config.monthlyCharLimit} characters). Translation halted to stay within the free allowance.`
    );
  }

  const chunks = chunkTextForTranslation(trimmed, 1400);
  const translatedChunks = [];

  for (let i = 0; i < chunks.length; i += 1) {
    if (onProgress) onProgress(`Translating chunk ${i + 1} of ${chunks.length}...`);
    const chunk = chunks[i];

    let translatedChunk = '';
    if (config.provider === 'libretranslate') {
      if (!config.libreTranslateEndpoint) {
        throw new Error('LibreTranslate server URL is not configured.');
      }
      const resp = await fetch(config.libreTranslateEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          q: chunk,
          source: 'bn',
          target: 'en',
          format: 'text',
        }),
      });
      if (resp.status === 429) {
        throw new Error('LibreTranslate rate/quota limit reached (HTTP 429).');
      }
      if (!resp.ok) {
        throw new Error(`LibreTranslate request failed (HTTP ${resp.status}).`);
      }
      const data = await resp.json();
      translatedChunk = data.translatedText || '';
    } else if (config.provider === 'google-cloud-basic') {
      if (!config.googleProxyEndpoint) {
        throw new Error(
          'Google Cloud Translation backend proxy URL is not configured. API keys must never be placed in frontend JavaScript.'
        );
      }
      const resp = await fetch(config.googleProxyEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          q: chunk,
          source: 'bn',
          target: 'en',
          format: 'text',
        }),
      });
      if (resp.status === 429 || resp.status === 403) {
        throw new Error(`Google Cloud Translation quota or permission error (HTTP ${resp.status}).`);
      }
      if (!resp.ok) {
        throw new Error(`Translation proxy failed (HTTP ${resp.status}).`);
      }
      const data = await resp.json();
      translatedChunk =
        data.translatedText ||
        data.data?.translations?.[0]?.translatedText ||
        '';
    }

    translatedChunks.push(translatedChunk.trim());
  }

  // Update monthly character usage counter
  saveTranslationConfig({
    ...config,
    charsUsedThisMonth: config.charsUsedThisMonth + trimmed.length,
  });

  const combined = translatedChunks.join('\n\n');
  const quality = validateTranslationQuality(combined);

  return {
    translatedText: combined,
    quality,
    providerUsed: config.provider,
  };
}
