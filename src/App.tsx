import { useCallback, useEffect, useMemo, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverPage } from './components/CoverPage';
import { ResultsView } from './components/ResultsView';
import { WorkspaceView } from './components/WorkspaceView';
import { PDF_META, QUESTIONS, QUESTION_BY_ID, STIMULUS_GROUPS } from './data/pbmData';
import { useFullscreen } from './hooks/useFullscreen';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import type { AppView, ExamMode, UserSessionData } from './types/exam';
import { evaluateExam, isQuestionAnswered } from './utils/scoring';
import { clearSession, createInitialSession, loadSession, saveSession } from './utils/storage';

function resolveInitialViewAndSession(): { view: AppView; session: UserSessionData } {
  const saved = loadSession();
  const params =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const autostart = params?.get('autostart') === '1';
  const modeParam = params?.get('mode');

  if (modeParam === 'tryout') {
    return { view: 'workspace', session: createInitialSession('tryout') };
  }

  if (saved) {
    return {
      view: autostart ? 'workspace' : 'cover',
      session: saved,
    };
  }

  return {
    view: autostart ? 'workspace' : 'cover',
    session: createInitialSession('latihan'),
  };
}

export default function App() {
  const [initial] = useState(resolveInitialViewAndSession);
  const [view, setView] = useState<AppView>(initial.view);
  const [session, setSession] = useState<UserSessionData>(initial.session);
  const [hasSavedSession, setHasSavedSession] = useState<boolean>(
    () => typeof window !== 'undefined' && loadSession() !== null
  );
  const [showResetModal, setShowResetModal] = useState(false);
  const [showFinishModal, setShowFinishModal] = useState(false);

  const narrator = useSpeechNarrator();
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  // Persist session changes automatically to localStorage
  useEffect(() => {
    saveSession(session);
    setHasSavedSession(true);
  }, [session]);

  // Try Out countdown timer (runs only when actively taking Try Out in workspace)
  useEffect(() => {
    if (view !== 'workspace' || session.mode !== 'tryout' || session.tryoutSubmitted) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setSession((prev) => {
        if (prev.mode !== 'tryout' || prev.tryoutSubmitted) return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          narrator.stop();
          setView('results');
          return {
            ...prev,
            tryoutRemainingSeconds: 0,
            tryoutSubmitted: true,
            lastSubmittedAt: Date.now(),
          };
        }
        return {
          ...prev,
          tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [view, session.mode, session.tryoutSubmitted, narrator]);

  const stopNarratorAndUpdateQuestion = useCallback(
    (questionId: number) => {
      narrator.stop();
      const q = QUESTION_BY_ID[questionId];
      if (!q) return;
      const gIdx = Math.max(
        0,
        STIMULUS_GROUPS.findIndex((g) => g.id === q.groupId)
      );
      setSession((prev) => ({
        ...prev,
        currentQuestionId: questionId,
        currentGroupIndex: gIdx,
      }));
    },
    [narrator]
  );

  const handleStartPractice = () => {
    narrator.stop();
    setSession((prev) => ({
      ...prev,
      mode: 'latihan',
    }));
    setView('workspace');
  };

  const handleStartTryout = () => {
    narrator.stop();
    // Fresh simulated Try Out session with full 25:00 timer and locked explanations
    const fresh = createInitialSession('tryout');
    setSession(fresh);
    setView('workspace');
  };

  const handleSwitchMode = (targetMode: ExamMode) => {
    narrator.stop();
    if (targetMode === 'tryout' && session.mode !== 'tryout') {
      setSession(createInitialSession('tryout'));
    } else if (targetMode === 'latihan') {
      setSession((prev) => ({ ...prev, mode: 'latihan' }));
    }
  };

  const handleSelectAnswer = (questionId: number, value: string) => {
    setSession((prev) => {
      const nextAnswers = { ...prev.answers };
      if (!value.trim()) {
        delete nextAnswers[questionId];
      } else {
        nextAnswers[questionId] = value;
      }
      return {
        ...prev,
        answers: nextAnswers,
      };
    });
  };

  const handleToggleFlag = (questionId: number) => {
    setSession((prev) => {
      const exists = prev.flaggedIds.includes(questionId);
      return {
        ...prev,
        flaggedIds: exists
          ? prev.flaggedIds.filter((id) => id !== questionId)
          : [...prev.flaggedIds, questionId],
      };
    });
  };

  const handleToggleExplanation = (questionId: number) => {
    narrator.stop();
    setSession((prev) => {
      const exists = prev.revealedExplanations.includes(questionId);
      return {
        ...prev,
        revealedExplanations: exists
          ? prev.revealedExplanations.filter((id) => id !== questionId)
          : [...prev.revealedExplanations, questionId],
      };
    });
  };

  const handleConfirmReset = () => {
    narrator.stop();
    clearSession();
    const fresh = createInitialSession(session.mode);
    setSession(fresh);
    setShowResetModal(false);
    setHasSavedSession(false);
    if (view === 'results') {
      setView('workspace');
    }
  };

  const handleConfirmFinishTryout = () => {
    narrator.stop();
    setShowFinishModal(false);
    setSession((prev) => ({
      ...prev,
      tryoutSubmitted: true,
      lastSubmittedAt: Date.now(),
    }));
    setView('results');
  };

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => isQuestionAnswered(q, session.answers[q.id])).length,
    [session.answers]
  );

  const unansweredIds = useMemo(
    () => QUESTIONS.filter((q) => !isQuestionAnswered(q, session.answers[q.id])).map((q) => q.id),
    [session.answers]
  );

  const irtResult = useMemo(
    () => evaluateExam(QUESTIONS, STIMULUS_GROUPS, session.answers),
    [session.answers]
  );

  return (
    <>
      {view === 'cover' && (
        <CoverPage
          answeredCount={answeredCount}
          hasSavedSession={hasSavedSession}
          isFullscreen={isFullscreen}
          onStartPractice={handleStartPractice}
          onStartTryout={handleStartTryout}
          onToggleFullscreen={toggleFullscreen}
        />
      )}

      {view === 'workspace' && (
        <WorkspaceView
          mode={session.mode}
          answers={session.answers}
          flaggedIds={session.flaggedIds}
          revealedExplanations={session.revealedExplanations}
          currentQuestionId={session.currentQuestionId}
          tryoutRemainingSeconds={session.tryoutRemainingSeconds}
          tryoutSubmitted={session.tryoutSubmitted}
          isFullscreen={isFullscreen}
          narrator={narrator}
          onSelectQuestion={stopNarratorAndUpdateQuestion}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onToggleExplanation={handleToggleExplanation}
          onRequestReset={() => setShowResetModal(true)}
          onRequestFinish={() => setShowFinishModal(true)}
          onGoHome={() => {
            narrator.stop();
            setView('cover');
          }}
          onSwitchMode={handleSwitchMode}
          onToggleFullscreen={toggleFullscreen}
          onOpenResults={() => {
            narrator.stop();
            setView('results');
          }}
        />
      )}

      {view === 'results' && (
        <ResultsView
          result={irtResult}
          onBackToWorkspace={() => setView('workspace')}
          onGoHome={() => setView('cover')}
          onStartTryoutAgain={handleStartTryout}
          onRequestReset={() => setShowResetModal(true)}
          onJumpToQuestion={(id) => {
            stopNarratorAndUpdateQuestion(id);
            setView('workspace');
          }}
        />
      )}

      {/* Confirm Reset Progres Modal */}
      <ConfirmModal
        open={showResetModal}
        title="Reset seluruh progres belajar?"
        description="Semua jawaban yang tersimpan, tanda ragu-ragu, dan pembahasan yang sedang terbuka akan dihapus dan dikembalikan ke awal."
        confirmLabel="Ya, Reset Progres"
        tone="danger"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />

      {/* Confirm Finish Try Out Modal */}
      <ConfirmModal
        open={showFinishModal}
        title="Akhiri simulasi Try Out sekarang?"
        description={
          unansweredIds.length > 0
            ? `Kamu telah menjawab ${answeredCount} dari ${PDF_META.totalQuestions} soal. Masih ada ${unansweredIds.length} soal yang belum dijawab.`
            : `Mantap! Seluruh ${PDF_META.totalQuestions} soal telah terisi. Lanjutkan untuk melihat estimasi skor IRT dan membuka pembahasan lengkap.`
        }
        confirmLabel="Ya, Akhiri & Lihat Skor"
        tone="primary"
        onConfirm={handleConfirmFinishTryout}
        onCancel={() => setShowFinishModal(false)}
      >
        {unansweredIds.length > 0 && (
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5">
            <p className="text-xs font-medium text-amber-300 mb-2">
              Nomor belum dijawab (klik untuk melompat):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {unansweredIds.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setShowFinishModal(false);
                    stopNarratorAndUpdateQuestion(id);
                  }}
                  className="font-mono-num w-8 h-8 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700 hover:border-amber-400 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  {id}
                </button>
              ))}
            </div>
          </div>
        )}
      </ConfirmModal>
    </>
  );
}
