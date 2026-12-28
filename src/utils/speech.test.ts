import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS } from '../data/pbmData';
import {
  buildQuestionSpeechChunks,
  buildStimulusSpeechChunks,
  cleanTextForSpeech,
  splitInlineEnglishPhrases,
} from './speech';

test('cleanTextForSpeech strips visual symbols and normalizes spoken Indonesian terms', () => {
  const cleaned = cleanTextForSpeech('Kondisi ini [...], #KaburAjaDulu berisiko 20% — lihat https://example.com');
  assert.ok(cleaned.includes('titik-titik'));
  assert.ok(cleaned.includes('tagar KaburAjaDulu'));
  assert.ok(cleaned.includes('20 persen'));
  assert.ok(!cleaned.includes('https://'));
  assert.ok(!cleaned.includes('[...]'));
});

test('splitInlineEnglishPhrases tags English terms as en-US while keeping Indonesian as id-ID', () => {
  const chunks = splitInlineEnglishPhrases(
    'Penelitian oleh JAMA Network Open tentang lemak visceral sangat penting.'
  );
  assert.ok(chunks.some((c) => c.lang === 'en-US' && c.text.includes('JAMA Network Open')));
  assert.ok(chunks.some((c) => c.lang === 'en-US' && c.text.includes('visceral')));
  assert.ok(chunks.some((c) => c.lang === 'id-ID' && c.text.includes('Penelitian')));
});

test('buildStimulusSpeechChunks skips superscript digits and detects brain-drain as English', () => {
  const teks2 = STIMULUS_GROUPS.find((g) => g.id === 'teks-2')!;
  const chunks = buildStimulusSpeechChunks(teks2);
  assert.ok(chunks.some((c) => c.lang === 'en-US' && c.text.toLowerCase().includes('brain-drain')));
  assert.ok(chunks.every((c) => !/^1\s/.test(c.text)));
});

test('buildQuestionSpeechChunks includes options for MCQ and instruction for short numeric', () => {
  const q1 = QUESTIONS.find((q) => q.id === 1)!;
  const q1Chunks = buildQuestionSpeechChunks(q1);
  const fullQ1 = q1Chunks.map((c) => c.text).join(' ');
  assert.ok(fullQ1.includes('Soal nomor 1'));
  assert.ok(fullQ1.includes('Pilihan A'));
  assert.ok(fullQ1.includes('Pilihan E'));

  const q3 = QUESTIONS.find((q) => q.id === 3)!;
  const q3Chunks = buildQuestionSpeechChunks(q3);
  const fullQ3 = q3Chunks.map((c) => c.text).join(' ');
  assert.ok(fullQ3.includes('Tuliskan jawaban Anda dengan angka'));
});
