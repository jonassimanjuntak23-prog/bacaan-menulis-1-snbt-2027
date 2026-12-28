import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS } from '../data/pbmData';
import {
  evaluateExam,
  formatCountdown,
  isAnswerCorrect,
  normalizeAnswer,
  thetaToSnbtScore,
} from './scoring';

test('dataset maintains exact PDF integrity: 20 questions across 5 groups (4 stimulus + mandiri)', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);
  const ids = QUESTIONS.map((q) => q.id);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );
  // Teks 2 MUST keep Soal 10 grouped with Teks 2
  assert.deepEqual(STIMULUS_GROUPS[1].questionIds, [6, 7, 8, 9, 10]);
  // Teks 4 MUST keep Soal 18 grouped with Teks 4
  assert.deepEqual(STIMULUS_GROUPS[3].questionIds, [16, 17, 18]);
  // Mandiri keeps 19 and 20
  assert.deepEqual(STIMULUS_GROUPS[4].questionIds, [19, 20]);
  // Every question must have formal & fast explanations
  for (const q of QUESTIONS) {
    assert.ok(q.explanation.formalIntro.length > 10);
    assert.ok(q.explanation.formalPoints.length >= 1);
    assert.ok(q.explanation.fastSteps.length >= 2);
  }
});

test('normalizeAnswer & isAnswerCorrect handle MCQ and short numeric cleanly', () => {
  assert.equal(normalizeAnswer('mcq', ' d '), 'D');
  assert.equal(normalizeAnswer('short_numeric', '02'), '2');
  assert.equal(normalizeAnswer('short_numeric', ' 7 '), '7');

  const q3 = QUESTIONS.find((q) => q.id === 3)!;
  assert.equal(q3.type, 'short_numeric');
  assert.equal(isAnswerCorrect(q3, '2'), true);
  assert.equal(isAnswerCorrect(q3, '02'), true);
  assert.equal(isAnswerCorrect(q3, '1'), false);
  assert.equal(isAnswerCorrect(q3, ''), false);

  const q10 = QUESTIONS.find((q) => q.id === 10)!;
  assert.equal(q10.type, 'short_numeric');
  assert.equal(isAnswerCorrect(q10, '7'), true);
  assert.equal(isAnswerCorrect(q10, '9'), false);
});

test('IRT 200-800 scoring obeys monotonicity, difficulty weighting, and strict bounds', () => {
  const allBlank = evaluateExam(QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(allBlank.score, 200);
  assert.equal(allBlank.unansweredCount, 20);
  assert.equal(allBlank.correctCount, 0);

  const allCorrectAnswers = Object.fromEntries(QUESTIONS.map((q) => [q.id, q.correctAnswer]));
  const allCorrect = evaluateExam(QUESTIONS, STIMULUS_GROUPS, allCorrectAnswers);
  assert.ok(allCorrect.score >= 775 && allCorrect.score <= 800);
  assert.equal(allCorrect.correctCount, 20);
  assert.equal(allCorrect.incorrectCount, 0);

  // Answering 3 hard questions yields a strictly higher simulated IRT score than 3 easy questions
  const hardSorted = [...QUESTIONS].sort((a, b) => b.irtDifficulty - a.irtDifficulty);
  const easySorted = [...QUESTIONS].sort((a, b) => a.irtDifficulty - b.irtDifficulty);

  const hardOnly: Record<number, string> = {};
  const easyOnly: Record<number, string> = {};
  for (let i = 0; i < 6; i++) {
    hardOnly[hardSorted[i].id] = hardSorted[i].correctAnswer;
    easyOnly[easySorted[i].id] = easySorted[i].correctAnswer;
  }

  const hardEval = evaluateExam(QUESTIONS, STIMULUS_GROUPS, hardOnly);
  const easyEval = evaluateExam(QUESTIONS, STIMULUS_GROUPS, easyOnly);
  assert.equal(hardEval.correctCount, easyEval.correctCount);
  assert.ok(
    hardEval.score > easyEval.score,
    `Expected hard (${hardEval.score}) > easy (${easyEval.score})`
  );

  // Bounds check
  assert.equal(thetaToSnbtScore(-10), 200);
  assert.equal(thetaToSnbtScore(10), 800);
});

test('formatCountdown renders mm:ss with zero padding and floors negatives', () => {
  assert.equal(formatCountdown(1500), '25:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(0), '00:00');
  assert.equal(formatCountdown(-12), '00:00');
});
