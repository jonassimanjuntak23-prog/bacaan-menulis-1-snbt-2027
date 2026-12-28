import type {
  GroupSummary,
  IRTResult,
  Question,
  QuestionEvaluation,
  StimulusGroup,
} from '../types/exam';

/**
 * Normalizes a user response for grading.
 * - MCQ: upper-case letter A-E.
 * - Short numeric: trimmed digits only, stripping leading zeros (e.g. "02" -> "2").
 */
export function normalizeAnswer(type: Question['type'], raw: string | undefined): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';

  if (type === 'mcq') {
    return trimmed.toUpperCase();
  }

  // Short numeric: allow pure digits (or e.g. "02" -> "2"), reject non-numeric strings
  if (/^\d+$/.test(trimmed)) {
    return String(Number.parseInt(trimmed, 10));
  }
  return trimmed;
}

export function isQuestionAnswered(question: Question, rawAnswer: string | undefined): boolean {
  return normalizeAnswer(question.type, rawAnswer).length > 0;
}

export function isAnswerCorrect(question: Question, rawAnswer: string | undefined): boolean {
  const normalized = normalizeAnswer(question.type, rawAnswer);
  if (!normalized) return false;
  return normalized === normalizeAnswer(question.type, question.correctAnswer);
}

/** 2PL logistic probability: P(correct | theta, a, b) */
export function irtProbability(theta: number, a: number, b: number): number {
  const logit = a * (theta - b);
  // Clamp to avoid exp overflow
  if (logit > 35) return 1;
  if (logit < -35) return 0;
  return 1 / (1 + Math.exp(-logit));
}

/**
 * Estimates latent ability theta using Maximum A Posteriori (MAP) under a
 * 2-Parameter Logistic (2PL) IRT model with N(0, 1) prior via Newton-Raphson.
 *
 * Simulated item parameters (a = discrimination, b = difficulty) are calibrated
 * analytically because official SNPMB item calibration pools are proprietary.
 */
export function estimateThetaMAP(
  responses: Array<{ correct: boolean; a: number; b: number }>
): { theta: number; standardError: number } {
  if (responses.length === 0) {
    return { theta: 0, standardError: 1 };
  }

  let theta = 0;
  const maxIterations = 25;

  for (let i = 0; i < maxIterations; i++) {
    // Prior N(0, 1) gradient = -theta, hessian = -1
    let firstDeriv = -theta;
    let secondDeriv = -1;

    for (const item of responses) {
      const p = irtProbability(theta, item.a, item.b);
      const u = item.correct ? 1 : 0;
      firstDeriv += item.a * (u - p);
      secondDeriv -= item.a * item.a * p * (1 - p);
    }

    const step = firstDeriv / secondDeriv;
    theta -= step;

    if (theta > 3.2) theta = 3.2;
    if (theta < -3.2) theta = -3.2;

    if (Math.abs(step) < 1e-4) break;
  }

  let totalInfo = 1; // prior information
  for (const item of responses) {
    const p = irtProbability(theta, item.a, item.b);
    totalInfo += item.a * item.a * p * (1 - p);
  }
  const standardError = 1 / Math.sqrt(totalInfo);

  return {
    theta: Number(theta.toFixed(3)),
    standardError: Number(standardError.toFixed(3)),
  };
}

/**
 * Maps theta in [-3, +3] to the SNBT-like simulated scale [200, 800].
 * Anchor: theta = 0 -> 500, slope = 100 per SD, strictly clamped to [200, 800].
 * Unanswered items count as incorrect in simulated IRT scoring, while an
 * all-blank submission cleanly returns the floor score 200.
 */
export function thetaToSnbtScore(theta: number): number {
  const scaled = Math.round(500 + theta * 100);
  if (scaled < 200) return 200;
  if (scaled > 800) return 800;
  return scaled;
}

export function getAbilityTier(score: number): { label: string; description: string } {
  if (score >= 700) {
    return {
      label: 'Sangat Siap (Istimewa)',
      description:
        'Penguasaan EYD V, kalimat efektif, dan penalaran kohesi sangat kuat. Pertahankan ketelitian agar stabil di puncak.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Kompetitif Tinggi',
      description:
        'Fondasi literasi dan kaidah kebahasaan sudah solid untuk bersaing di PTN favorit. Perhalus analisis soal jebakan tingkat lanjut.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Cukup Baik (Berkembang)',
      description:
        'Pemahaman bacaan sudah berjalan baik, namun masih ada peluang lonjakan besar pada ketelitian ejaan, tanda koma, dan rujukan.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Perlu Penguatan',
      description:
        'Biasakan membaca klausa inti dan membedakan konjungsi intrakalimat vs antarkalimat melalui pembahasan formal dan cara cepat.',
    };
  }
  return {
    label: 'Fondasi Awal',
    description:
      'Mulai dari mengulang latihan per teks secara santai menggunakan pembahasan dan narator agar pola soal SNBT makin akrab.',
  };
}

export function evaluateExam(
  questions: Question[],
  groups: StimulusGroup[],
  answers: Record<number, string>
): IRTResult {
  const evaluations: QuestionEvaluation[] = questions.map((q) => {
    const raw = answers[q.id];
    const normalized = normalizeAnswer(q.type, raw);
    let status: QuestionEvaluation['status'];
    if (!normalized) {
      status = 'unanswered';
    } else if (normalized === normalizeAnswer(q.type, q.correctAnswer)) {
      status = 'correct';
    } else {
      status = 'incorrect';
    }

    return {
      questionId: q.id,
      userAnswer: normalized,
      correctAnswer: q.correctAnswer,
      status,
      difficulty: q.irtDifficulty,
      discrimination: q.irtDiscrimination,
      topic: q.topic,
      groupId: q.groupId,
    };
  });

  const correctCount = evaluations.filter((e) => e.status === 'correct').length;
  const incorrectCount = evaluations.filter((e) => e.status === 'incorrect').length;
  const unansweredCount = evaluations.filter((e) => e.status === 'unanswered').length;
  const totalQuestions = questions.length;
  const rawPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  let theta = -3;
  let standardError = 1;
  let score = 200;

  if (correctCount === 0) {
    // Handle all-wrong / all-blank cleanly at the lower bound of the 200-800 scale
    theta = -3;
    score = 200;
    const est = estimateThetaMAP(
      evaluations.map((e) => ({
        correct: false,
        a: e.discrimination,
        b: e.difficulty,
      }))
    );
    standardError = est.standardError;
  } else if (correctCount === totalQuestions) {
    // Full perfect score gets anchored near the upper end while reflecting item pool difficulty
    const est = estimateThetaMAP(
      evaluations.map((e) => ({
        correct: true,
        a: e.discrimination,
        b: e.difficulty,
      }))
    );
    theta = Math.max(est.theta, 2.75);
    standardError = est.standardError;
    score = Math.min(800, Math.max(775, thetaToSnbtScore(theta)));
  } else {
    // Standard 2PL IRT MAP estimation: unanswered counts as non-correct response (0)
    const est = estimateThetaMAP(
      evaluations.map((e) => ({
        correct: e.status === 'correct',
        a: e.discrimination,
        b: e.difficulty,
      }))
    );
    theta = est.theta;
    standardError = est.standardError;
    // Center simulated range cleanly across 200-800 (stretch slightly so 19/20 is ~740+, 1/20 is ~260)
    const stretchedTheta = theta * 1.18;
    score = thetaToSnbtScore(stretchedTheta);
  }

  const groupSummaries: GroupSummary[] = groups.map((group) => {
    const groupEvals = evaluations.filter((e) => e.groupId === group.id);
    const total = groupEvals.length;
    const correct = groupEvals.filter((e) => e.status === 'correct').length;
    const incorrect = groupEvals.filter((e) => e.status === 'incorrect').length;
    const unanswered = groupEvals.filter((e) => e.status === 'unanswered').length;
    return {
      groupId: group.id,
      label: group.label,
      title: group.title,
      total,
      correct,
      incorrect,
      unanswered,
      accuracyPct: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });

  const weakGroups = groupSummaries
    .filter((g) => g.accuracyPct < 65)
    .sort((a, b) => a.accuracyPct - b.accuracyPct);
  const recommendations: string[] = [];

  if (unansweredCount > 0) {
    recommendations.push(
      `Terdapat ${unansweredCount} soal kosong. Pada simulasi SNBT tanpa minus, usahakan seluruh nomor tetap terisi.`
    );
  }

  for (const wg of weakGroups.slice(0, 2)) {
    recommendations.push(
      `Ulangi kelompok ${wg.label} (${wg.title}) karena tingkat ketepatanmu masih ${wg.accuracyPct}%. Fokus pada tombol Pembahasan Formal dan Cara Cepat.`
    );
  }

  const missedDifficult = evaluations.filter((e) => e.status !== 'correct' && e.difficulty >= 0.45);
  if (missedDifficult.length > 0) {
    const topicSample = Array.from(new Set(missedDifficult.map((m) => m.topic))).slice(0, 2);
    recommendations.push(
      `Latih ulang topik tingkat lanjut berikut: ${topicSample.join(' dan ')}.`
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Hasilmu sangat konsisten di semua teks! Pertahankan kecepatan baca dan ulangi simulasi Try Out untuk menjaga ketahanan fokus.'
    );
  }

  const tier = getAbilityTier(score);

  return {
    score,
    theta,
    standardError,
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    rawPercent,
    tierLabel: tier.label,
    tierDescription: tier.description,
    evaluations,
    groupSummaries,
    recommendations,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
