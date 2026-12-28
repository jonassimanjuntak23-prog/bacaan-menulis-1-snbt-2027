import type { Question, RichRun, SpeechLang, StimulusGroup } from '../types/exam';

export interface SpeechChunk {
  text: string;
  lang: SpeechLang;
}

const ENGLISH_PHRASES = [
  'brain-drain',
  'brain drain',
  'visceral',
  'JAMA Network Open',
  'sport medicine and tourism',
  'Try Out',
];

/**
 * Strips non-spoken visual markers (blank brackets, superscript sentence markers,
 * redundant symbols, URLs) so Web Speech narration sounds smooth and natural.
 */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/\[\.\.\.\]/g, ' titik-titik ')
    .replace(/\.{3,}/g, ', ')
    .replace(/[“”"]/g, ' ')
    .replace(/—/g, ', ')
    .replace(/#/g, 'tagar ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/(\d+)\s*%/g, '$1 persen')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Converts structured RichRun[] into sequential language-tagged speech chunks,
 * skipping superscript sentence numbers and auto-switching to en-US for English runs.
 */
export function buildSpeechChunksFromRuns(runs: RichRun[], fallbackLang: SpeechLang = 'id-ID'): SpeechChunk[] {
  const rawChunks: SpeechChunk[] = [];

  for (const run of runs) {
    if (run.sup) continue; // skip superscript sentence markers for natural listening
    const cleaned = cleanTextForSpeech(run.text);
    if (!cleaned) continue;

    if (run.lang) {
      rawChunks.push({ text: cleaned, lang: run.lang });
    } else {
      rawChunks.push(...splitInlineEnglishPhrases(cleaned, fallbackLang));
    }
  }

  return mergeAdjacentChunks(rawChunks);
}

/**
 * Splits plain text into Indonesian and English chunks when known English phrases appear.
 */
export function splitInlineEnglishPhrases(text: string, defaultLang: SpeechLang = 'id-ID'): SpeechChunk[] {
  const escaped = ENGLISH_PHRASES.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`(${escaped})`, 'gi');
  const parts = text.split(regex);
  const chunks: SpeechChunk[] = [];

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const isEnglish = ENGLISH_PHRASES.some(
      (phrase) => phrase.toLowerCase() === trimmed.toLowerCase()
    );
    chunks.push({
      text: trimmed,
      lang: isEnglish ? 'en-US' : defaultLang,
    });
  }

  return mergeAdjacentChunks(chunks);
}

function mergeAdjacentChunks(chunks: SpeechChunk[]): SpeechChunk[] {
  const merged: SpeechChunk[] = [];
  for (const chunk of chunks) {
    const prev = merged[merged.length - 1];
    if (prev && prev.lang === chunk.lang) {
      prev.text = `${prev.text} ${chunk.text}`.replace(/\s+/g, ' ').trim();
    } else {
      merged.push({ ...chunk });
    }
  }
  return merged;
}

export function buildStimulusSpeechChunks(group: StimulusGroup): SpeechChunk[] {
  const chunks: SpeechChunk[] = [
    { text: `${group.label}. ${group.title}.`, lang: 'id-ID' },
  ];
  for (const para of group.paragraphs) {
    chunks.push(...buildSpeechChunksFromRuns(para.runs, 'id-ID'));
  }
  return mergeAdjacentChunks(chunks);
}

export function buildQuestionSpeechChunks(question: Question): SpeechChunk[] {
  const chunks: SpeechChunk[] = [
    { text: `Soal nomor ${question.id}.`, lang: 'id-ID' },
  ];
  chunks.push(...buildSpeechChunksFromRuns(question.promptRuns, 'id-ID'));
  if (question.highlightRuns) {
    chunks.push(...buildSpeechChunksFromRuns(question.highlightRuns, 'id-ID'));
  }
  if (question.afterHighlightRuns) {
    chunks.push(...buildSpeechChunksFromRuns(question.afterHighlightRuns, 'id-ID'));
  }
  if (question.type === 'short_numeric') {
    chunks.push({ text: 'Tuliskan jawaban Anda dengan angka.', lang: 'id-ID' });
  } else if (question.options) {
    for (const opt of question.options) {
      chunks.push({ text: `Pilihan ${opt.key}.`, lang: 'id-ID' });
      chunks.push(...buildSpeechChunksFromRuns(opt.runs, 'id-ID'));
    }
  }
  return mergeAdjacentChunks(chunks);
}

export function buildExplanationSpeechChunks(question: Question): SpeechChunk[] {
  const { explanation } = question;
  const chunks: SpeechChunk[] = [
    { text: `Pembahasan soal nomor ${question.id}. Kunci jawaban: ${question.correctAnswer}.`, lang: 'id-ID' },
    { text: 'Pembahasan formal.', lang: 'id-ID' },
    ...splitInlineEnglishPhrases(cleanTextForSpeech(explanation.formalIntro)),
  ];
  for (const pt of explanation.formalPoints) {
    chunks.push(...splitInlineEnglishPhrases(cleanTextForSpeech(pt)));
  }
  chunks.push({ text: `Cara cepat. ${explanation.fastStrategyTitle}.`, lang: 'id-ID' });
  for (const step of explanation.fastSteps) {
    chunks.push(...splitInlineEnglishPhrases(cleanTextForSpeech(step)));
  }
  chunks.push({
    text: `Waspadai jebakan. ${cleanTextForSpeech(explanation.trapWarning)}`,
    lang: 'id-ID',
  });
  return mergeAdjacentChunks(chunks);
}

/**
 * Picks the most natural available browser SpeechSynthesisVoice for a target language.
 */
export function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: SpeechLang
): SpeechSynthesisVoice | null {
  const prefix = lang === 'id-ID' ? 'id' : 'en';
  const candidates = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  if (candidates.length === 0) return null;

  // Prefer natural/Google/Microsoft online voices if present
  const preferred = candidates.find((v) =>
    /google|natural|neural|gadis|ardi|damayanti|samantha|aria|jenny/i.test(v.name)
  );
  return preferred ?? candidates[0];
}
