import { PDF_META } from '../data/pbmData';
import type { ExamMode, UserSessionData } from '../types/exam';

const STORAGE_KEY = 'pbm-gacor-mister-jonas-1-session-v1';

export function createInitialSession(mode: ExamMode = 'latihan'): UserSessionData {
  return {
    mode,
    answers: {},
    flaggedIds: [],
    checkedIds: [],
    revealedExplanations: [],
    currentGroupIndex: 0,
    currentQuestionId: 1,
    tryoutRemainingSeconds: PDF_META.durationSeconds,
    tryoutStartedAt: mode === 'tryout' ? Date.now() : null,
    tryoutSubmitted: false,
    lastSubmittedAt: null,
  };
}

export function loadSession(): UserSessionData | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserSessionData>;
    if (!parsed || typeof parsed !== 'object') return null;

    const mode: ExamMode = parsed.mode === 'tryout' ? 'tryout' : 'latihan';
    return {
      mode,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flaggedIds: Array.isArray(parsed.flaggedIds) ? parsed.flaggedIds : [],
      checkedIds: Array.isArray(parsed.checkedIds) ? parsed.checkedIds : [],
      revealedExplanations: Array.isArray(parsed.revealedExplanations)
        ? parsed.revealedExplanations
        : [],
      currentGroupIndex:
        typeof parsed.currentGroupIndex === 'number' ? parsed.currentGroupIndex : 0,
      currentQuestionId:
        typeof parsed.currentQuestionId === 'number' ? parsed.currentQuestionId : 1,
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number'
          ? parsed.tryoutRemainingSeconds
          : PDF_META.durationSeconds,
      tryoutStartedAt:
        typeof parsed.tryoutStartedAt === 'number' ? parsed.tryoutStartedAt : null,
      tryoutSubmitted: Boolean(parsed.tryoutSubmitted),
      lastSubmittedAt:
        typeof parsed.lastSubmittedAt === 'number' ? parsed.lastSubmittedAt : null,
    };
  } catch {
    return null;
  }
}

export function saveSession(session: UserSessionData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota or private mode restrictions silently
  }
}

export function clearSession(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions
  }
}
