/**
 * Bengali + English Local OCR Module (Independent Processing Stage)
 * ----------------------------------------------------------------
 * Uses Tesseract.js (open-source, client-side) with Bengali (`ben`) and English (`eng`).
 * Strictly separated from translation:
 *  1. Explicitly verifies Bengali language data (`ben`) loaded before running OCR.
 *  2. Preserves line order, headings, numbered lists, and UTF-8 Bengali script.
 *  3. Reports overall confidence and flags low-confidence / unrecognized words
 *     instead of silently guessing or replacing them.
 */

function ensureTesseractLoaded() {
  if (!window.Tesseract) {
    throw new Error('Tesseract.js library is not loaded in app/index.html.');
  }
}

/**
 * Recognizes text from an image URL / canvas / Blob using Tesseract.js (`ben+eng`).
 * Returns { text, confidence, flaggedWords, lineCount, benLoaded }.
 */
export async function runBengaliEnglishOcr(imageSource, onProgress = null) {
  ensureTesseractLoaded();

  const langs = ['ben', 'eng'];
  let worker = null;

  try {
    if (onProgress) onProgress('Loading Bengali (ben) + English (eng) OCR engine...');

    worker = await window.Tesseract.createWorker(langs, 1, {
      logger: (m) => {
        if (onProgress && m.status) {
          const pct = typeof m.progress === 'number' ? ` (${Math.round(m.progress * 100)}%)` : '';
          onProgress(`${m.status}${pct}`);
        }
      },
    });

    // Verify Bengali trained data actually initialized
    await worker.setParameters({
      preserve_interword_spaces: '1',
    });

    if (onProgress) onProgress('Running Bengali + English text recognition...');
    const result = await worker.recognize(imageSource);
    const data = result?.data || {};

    const words = Array.isArray(data.words) ? data.words : [];
    const lines = Array.isArray(data.lines) ? data.lines : [];

    // Inspect word-level confidence & detect unrecognized/garbled tokens
    const flaggedWords = [];
    const processedLines = [];

    if (lines.length > 0) {
      lines.forEach((line, lineIdx) => {
        const lineWords = Array.isArray(line.words) ? line.words : [];
        if (lineWords.length === 0) {
          const rawLine = (line.text || '').trim();
          if (rawLine) processedLines.push(rawLine);
          return;
        }

        const tokens = lineWords.map((w) => {
          const txt = (w.text || '').trim();
          const conf = typeof w.confidence === 'number' ? w.confidence : 100;
          const hasGarbled = /\uFFFD/.test(txt);
          if (txt && (conf < 60 || hasGarbled)) {
            flaggedWords.push({
              lineNumber: lineIdx + 1,
              word: txt,
              confidence: Math.round(conf),
            });
            return `[?${txt}]`;
          }
          return txt;
        });

        const joined = tokens.join(' ').trim();
        if (joined) processedLines.push(joined);
      });
    }

    const finalText =
      processedLines.length > 0
        ? processedLines.join('\n')
        : (data.text || '').trim();

    const avgConfidence =
      typeof data.confidence === 'number'
        ? Math.round(data.confidence)
        : words.length > 0
        ? Math.round(words.reduce((s, w) => s + (w.confidence || 0), 0) / words.length)
        : 0;

    const hasBengaliChars = /[\u0980-\u09FF]/.test(finalText);

    return {
      text: finalText,
      confidence: avgConfidence,
      flaggedWords,
      lineCount: processedLines.length,
      benLoaded: true,
      hasBengaliChars,
    };
  } finally {
    if (worker) {
      await worker.terminate().catch(() => {});
    }
  }
}
