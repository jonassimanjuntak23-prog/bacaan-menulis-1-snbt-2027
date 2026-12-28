import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Flag,
  Home,
  LayoutGrid,
  Maximize2,
  Minimize2,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { FALLBACK_MOTIVATION, SLIDE_MOTIVATIONS } from '../data/motivations';
import { PDF_META, QUESTIONS, QUESTION_BY_ID, STIMULUS_GROUPS } from '../data/pbmData';
import type { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';
import type { ExamMode, Question, StimulusGroup } from '../types/exam';
import {
  formatCountdown,
  isAnswerCorrect,
  isQuestionAnswered,
  normalizeAnswer,
} from '../utils/scoring';
import {
  buildExplanationSpeechChunks,
  buildQuestionSpeechChunks,
  buildStimulusSpeechChunks,
  type SpeechChunk,
} from '../utils/speech';
import { EnergyFrame } from './EnergyFrame';
import { ExplanationPanel } from './ExplanationPanel';
import { NarratorBar } from './NarratorBar';
import { RichText } from './RichText';

interface WorkspaceViewProps {
  mode: ExamMode;
  answers: Record<number, string>;
  flaggedIds: number[];
  revealedExplanations: number[];
  currentQuestionId: number;
  tryoutRemainingSeconds: number;
  tryoutSubmitted: boolean;
  isFullscreen: boolean;
  narrator: {
    supported: boolean;
    status: NarratorStatus;
    activeTarget: NarratorTarget;
    activeLang: 'id-ID' | 'en-US';
    rate: number;
    setRate: (r: number) => void;
    play: (chunks: SpeechChunk[], target: NarratorTarget) => void;
    pause: () => void;
    resume: () => void;
    stop: () => void;
  };
  onSelectQuestion: (questionId: number) => void;
  onSelectAnswer: (questionId: number, value: string) => void;
  onToggleFlag: (questionId: number) => void;
  onToggleExplanation: (questionId: number) => void;
  onRequestReset: () => void;
  onRequestFinish: () => void;
  onGoHome: () => void;
  onSwitchMode: (mode: ExamMode) => void;
  onToggleFullscreen: () => void;
  onOpenResults: () => void;
}

export function WorkspaceView({
  mode,
  answers,
  flaggedIds,
  revealedExplanations,
  currentQuestionId,
  tryoutRemainingSeconds,
  tryoutSubmitted,
  isFullscreen,
  narrator,
  onSelectQuestion,
  onSelectAnswer,
  onToggleFlag,
  onToggleExplanation,
  onRequestReset,
  onRequestFinish,
  onGoHome,
  onSwitchMode,
  onToggleFullscreen,
  onOpenResults,
}: WorkspaceViewProps) {
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const currentQuestion: Question = QUESTION_BY_ID[currentQuestionId] ?? QUESTIONS[0];
  const currentGroup: StimulusGroup =
    STIMULUS_GROUPS.find((g) => g.id === currentQuestion.groupId) ?? STIMULUS_GROUPS[0];
  const hasStimulus = currentGroup.paragraphs.length > 0;
  const motivation = SLIDE_MOTIVATIONS[currentQuestion.id] ?? FALLBACK_MOTIVATION;

  const currentIndex = QUESTIONS.findIndex((q) => q.id === currentQuestion.id);
  const prevQuestion = currentIndex > 0 ? QUESTIONS[currentIndex - 1] : null;
  const nextQuestion = currentIndex < QUESTIONS.length - 1 ? QUESTIONS[currentIndex + 1] : null;

  const answeredCount = QUESTIONS.filter((q) => isQuestionAnswered(q, answers[q.id])).length;
  const currentRawAnswer = answers[currentQuestion.id] ?? '';
  const currentAnswered = isQuestionAnswered(currentQuestion, currentRawAnswer);
  const currentCorrect = isAnswerCorrect(currentQuestion, currentRawAnswer);
  const isFlagged = flaggedIds.includes(currentQuestion.id);

  const canRevealExplanation = mode === 'latihan' || tryoutSubmitted;
  const isExplanationOpen =
    canRevealExplanation && revealedExplanations.includes(currentQuestion.id);

  // In Latihan mode show correctness badge once answered & revealed (or immediately after selecting an MCQ)
  const showInstantFeedback =
    (mode === 'latihan' || tryoutSubmitted) &&
    currentAnswered &&
    (currentQuestion.type === 'mcq' || isExplanationOpen);

  const timerUrgent = mode === 'tryout' && !tryoutSubmitted && tryoutRemainingSeconds <= 300;

  const stimulusFontClass =
    fontScale === 'sm'
      ? 'text-[14.5px] leading-[1.75]'
      : fontScale === 'lg'
        ? 'text-[17.5px] leading-[1.85]'
        : 'text-[15.5px] sm:text-[16px] leading-[1.82]';

  const handlePlayTarget = (target: Exclude<NarratorTarget, null>) => {
    if (target === 'stimulus' && hasStimulus) {
      narrator.play(buildStimulusSpeechChunks(currentGroup), 'stimulus');
    } else if (target === 'question') {
      narrator.play(buildQuestionSpeechChunks(currentQuestion), 'question');
    } else if (target === 'explanation' && canRevealExplanation) {
      narrator.play(buildExplanationSpeechChunks(currentQuestion), 'explanation');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Workspace Header */}
      <header className="sticky top-0 z-30 bg-[#090f1d]/92 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          {/* Left: Home & App Title */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onGoHome}
              aria-label="Kembali ke halaman cover"
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              <Home className="w-4.5 h-4.5" />
            </button>
            <div className="min-w-0">
              <div className="font-display font-bold text-sm sm:text-base text-white truncate">
                PBM Gacor Mister Jonas 1
              </div>
              <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 font-mono-num">
                <span>{mode === 'tryout' ? 'Mode Try Out' : 'Mode Latihan'}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {answeredCount}/{PDF_META.totalQuestions} terjawab
                </span>
              </div>
            </div>
          </div>

          {/* Center: Mode Switch (Desktop) or Timer */}
          <div className="flex items-center gap-3 shrink-0">
            {mode === 'tryout' && !tryoutSubmitted ? (
              <div
                aria-label="Sisa waktu Try Out"
                className={`font-mono-num inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold whitespace-nowrap ${
                  timerUrgent
                    ? 'bg-rose-500/15 border-rose-400/60 text-rose-200'
                    : 'bg-slate-900/90 border-slate-700 text-amber-300'
                }`}
              >
                <Clock className="w-4 h-4 shrink-0" />
                <span>{formatCountdown(tryoutRemainingSeconds)}</span>
              </div>
            ) : (
              <div className="hidden md:inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800">
                <button
                  type="button"
                  onClick={() => onSwitchMode('latihan')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'latihan'
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Latihan
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('tryout')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    mode === 'tryout'
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Try Out
                </button>
              </div>
            )}
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setNavDrawerOpen((v) => !v)}
              aria-expanded={navDrawerOpen}
              aria-label="Daftar nomor soal"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800/90 text-slate-100 border border-slate-700 hover:bg-slate-700 transition-colors whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Nomor</span>
              <span className="font-mono-num">
                {currentQuestion.id}/{PDF_META.totalQuestions}
              </span>
            </button>

            <button
              type="button"
              onClick={onRequestReset}
              aria-label="Reset progres"
              title="Reset progres"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-slate-800/90 text-rose-200 border border-slate-700 hover:bg-rose-500/20 hover:border-rose-400/50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline">Reset Progres</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar fullscreen' : 'Masuk fullscreen'}
              title={isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
              className="p-2 rounded-lg bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-colors shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Slide-specific witty SNBT 2027 header motivational bar */}
        <div className="border-t border-slate-800/60 bg-slate-950/60 px-4 sm:px-6 lg:px-8 py-1.5">
          <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
            <p className="text-xs sm:text-[13px] font-medium text-sky-200/95 truncate">
              {motivation.header}
            </p>
            <span className="hidden sm:inline font-mono-num text-[11px] text-slate-400 whitespace-nowrap shrink-0">
              {currentGroup.label} · {currentGroup.questionRangeLabel}
            </span>
          </div>
        </div>

        {/* Progress hairline bar */}
        <div className="h-[2px] w-full bg-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-sky-400 via-indigo-400 to-teal-300 transition-all duration-300"
            style={{ width: `${(answeredCount / PDF_META.totalQuestions) * 100}%` }}
          />
        </div>
      </header>

      {/* Collapsible Question Map Drawer */}
      {navDrawerOpen && (
        <div className="border-b border-slate-800 bg-[#0d1527] px-4 sm:px-6 lg:px-8 py-4">
          <div className="max-w-[1440px] mx-auto space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-bold text-sm text-white">
                Navigasi Cepat Semua Soal (01–20)
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
                <span>■ Terjawab ({answeredCount})</span>
                <span>⚐ Ditandai ({flaggedIds.length})</span>
                <span>□ Kosong ({PDF_META.totalQuestions - answeredCount})</span>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-5">
              {STIMULUS_GROUPS.map((grp) => (
                <div key={grp.id} className="space-y-2">
                  <div className={`text-xs font-semibold ${grp.theme.textClass}`}>{grp.label}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {grp.questionIds.map((id) => {
                      const q = QUESTION_BY_ID[id];
                      const ans = isQuestionAnswered(q, answers[id]);
                      const flag = flaggedIds.includes(id);
                      const isCurrent = id === currentQuestion.id;
                      const ok = isAnswerCorrect(q, answers[id]);
                      const showResult = (mode === 'latihan' || tryoutSubmitted) && ans;

                      let btnStyle = 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500';
                      if (isCurrent) {
                        btnStyle = `${grp.theme.chipActiveClass} border-transparent ring-2 ring-white/40`;
                      } else if (flag) {
                        btnStyle = 'bg-amber-500/20 border-amber-400/70 text-amber-200';
                      } else if (showResult && q.type === 'mcq') {
                        btnStyle = ok
                          ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                          : 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                      } else if (ans) {
                        btnStyle = 'bg-sky-500/20 border-sky-400/60 text-sky-100';
                      }

                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            onSelectQuestion(id);
                            setNavDrawerOpen(false);
                          }}
                          aria-label={`Buka soal nomor ${id}${flag ? ', ditandai' : ans ? ', sudah dijawab' : ', belum dijawab'}`}
                          className={`font-mono-num w-9 h-9 rounded-lg border text-xs font-semibold transition-colors cursor-pointer relative ${btnStyle}`}
                        >
                          {id}
                          {flag && !isCurrent && (
                            <span
                              aria-hidden="true"
                              className="absolute -top-1 -right-1 text-[9px] leading-none text-amber-300"
                            >
                              ●
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Group Switcher Strip */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Pilih kelompok stimulus"
            className="flex flex-wrap items-center gap-1.5"
          >
            {STIMULUS_GROUPS.map((grp) => {
              const active = grp.id === currentGroup.id;
              const grpDone = grp.questionIds.filter((id) =>
                isQuestionAnswered(QUESTION_BY_ID[id], answers[id])
              ).length;
              return (
                <button
                  key={grp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectQuestion(grp.questionIds[0])}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? `${grp.theme.softBgClass} ${grp.theme.borderClass} ${grp.theme.textClass}`
                      : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  <span>{grp.label}</span>
                  <span className="font-mono-num ml-1.5 opacity-80">
                    ({grpDone}/{grp.questionIds.length})
                  </span>
                </button>
              );
            })}
          </div>

          {mode === 'tryout' && !tryoutSubmitted ? (
            <button
              type="button"
              onClick={onRequestFinish}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5 shrink-0" />
              <span>SELESAI TRY OUT</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenResults}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-500/18 text-emerald-200 border border-emerald-400/45 hover:bg-emerald-500/28 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpenCheck className="w-3.5 h-3.5 shrink-0" />
              <span>LIHAT SKOR IRT</span>
            </button>
          )}
        </div>

        {/* Two-column Stimulus + Question Split (or full centered layout for Mandiri) */}
        <div
          className={
            hasStimulus
              ? 'grid lg:grid-cols-12 gap-6 items-start'
              : 'max-w-4xl mx-auto'
          }
        >
          {/* Left Sticky Stimulus Reading Pane */}
          {hasStimulus && (
            <div className="lg:col-span-5 lg:sticky lg:top-[116px]">
              <EnergyFrame
                theme={currentGroup.theme}
                soft
                speedSeconds={12}
                surfaceColor="#0e172a"
                innerClassName="p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-slate-800/90">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono-num">
                      <span className={`font-bold ${currentGroup.theme.textClass}`}>
                        {currentGroup.label}
                      </span>
                      <span className="text-slate-500">·</span>
                      <span className="text-slate-400">{currentGroup.questionRangeLabel}</span>
                    </div>
                    <h2 className="mt-1 font-display font-bold text-lg text-white">
                      {currentGroup.title}
                    </h2>
                  </div>

                  {/* Reading comfort font-size controls */}
                  <div className="inline-flex items-center rounded-lg bg-slate-950/70 border border-slate-800 overflow-hidden shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setFontScale((s) => (s === 'lg' ? 'md' : 'sm'))
                      }
                      aria-label="Perkecil ukuran teks bacaan"
                      className="px-2.5 py-1.5 text-xs font-mono-num text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                    >
                      A−
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFontScale((s) => (s === 'sm' ? 'md' : 'lg'))
                      }
                      aria-label="Perbesar ukuran teks bacaan"
                      className="px-2.5 py-1.5 text-xs font-mono-num text-slate-300 hover:text-white hover:bg-slate-800 border-l border-slate-800 cursor-pointer"
                    >
                      A+
                    </button>
                  </div>
                </div>

                {/* Exact PDF Stimulus Body */}
                <div className={`space-y-4 text-slate-100/95 lg:max-h-[calc(100vh-305px)] lg:overflow-y-auto clean-scroll pr-1 ${stimulusFontClass}`}>
                  {currentGroup.paragraphs.map((para) => (
                    <p key={para.id} className="text-justify sm:text-left">
                      <RichText runs={para.runs} />
                    </p>
                  ))}

                  {currentGroup.source && (
                    <p className="pt-2 text-right text-xs italic text-slate-400">
                      {currentGroup.source}
                    </p>
                  )}

                  {currentGroup.instruction && (
                    <p className="pt-3 border-t border-slate-800/70 text-[13px] italic leading-relaxed text-slate-300">
                      {currentGroup.instruction}
                    </p>
                  )}
                </div>
              </EnergyFrame>
            </div>
          )}

          {/* Right Question Pane */}
          <div className={hasStimulus ? 'lg:col-span-7 space-y-4' : 'space-y-4'}>
            {/* Group Question Number Switcher (keeps stimulus intact!) */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400 mr-1">
                  Soal dalam kelompok ini:
                </span>
                {currentGroup.questionIds.map((id) => {
                  const q = QUESTION_BY_ID[id];
                  const active = id === currentQuestion.id;
                  const ans = isQuestionAnswered(q, answers[id]);
                  const flag = flaggedIds.includes(id);
                  const ok = isAnswerCorrect(q, answers[id]);
                  const showCheck = (mode === 'latihan' || tryoutSubmitted) && ans && q.type === 'mcq';

                  let chipClass =
                    'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white';
                  if (active) {
                    chipClass = `${currentGroup.theme.chipActiveClass} border-transparent`;
                  } else if (flag) {
                    chipClass = 'bg-amber-500/20 border-amber-400/70 text-amber-200';
                  } else if (showCheck) {
                    chipClass = ok
                      ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                      : 'bg-rose-500/20 border-rose-400/60 text-rose-200';
                  } else if (ans) {
                    chipClass = `${currentGroup.theme.softBgClass} ${currentGroup.theme.borderClass} ${currentGroup.theme.textClass}`;
                  }

                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectQuestion(id)}
                      aria-label={`Pilih soal nomor ${id}`}
                      aria-current={active ? 'step' : undefined}
                      className={`font-mono-num min-w-[40px] h-9 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${chipClass}`}
                    >
                      {id}
                      {flag && !active ? ' ⚐' : ''}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onToggleFlag(currentQuestion.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  isFlagged
                    ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
                    : 'bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
                }`}
              >
                <Flag className="w-3.5 h-3.5 shrink-0" />
                <span>{isFlagged ? 'Ditandai Ragu' : 'Tandai Soal'}</span>
              </button>
            </div>

            {/* Speech Narrator Controls */}
            <NarratorBar
              supported={narrator.supported}
              status={narrator.status}
              activeTarget={narrator.activeTarget}
              activeLang={narrator.activeLang}
              rate={narrator.rate}
              onRateChange={narrator.setRate}
              onPlayTarget={handlePlayTarget}
              onPause={narrator.pause}
              onResume={narrator.resume}
              onStop={narrator.stop}
              canNarrateStimulus={hasStimulus}
              canNarrateExplanation={canRevealExplanation && isExplanationOpen}
            />

            {/* Flowing Energy-Outline Question Box */}
            <EnergyFrame
              theme={currentGroup.theme}
              speedSeconds={8}
              surfaceColor="#101a2f"
              innerClassName="p-5 sm:p-7"
            >
              {/* Mandiri PDF instruction line */}
              {!hasStimulus && currentGroup.instruction && (
                <p className="mb-4 pb-3 border-b border-slate-800 text-sm italic text-slate-300">
                  {currentGroup.instruction}
                </p>
              )}

              {/* Question metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 mb-4">
                <div className="flex items-center gap-2 font-mono-num">
                  <span className={`font-bold text-sm ${currentGroup.theme.textClass}`}>
                    Soal {String(currentQuestion.id).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {currentQuestion.type === 'short_numeric' ? 'Isian Angka' : 'Pilihan Ganda'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-slate-300">{currentQuestion.topic}</span>
                </div>
                <span className="font-mono-num text-[11px] text-slate-500">
                  PDF Hal. {currentQuestion.pdfPage}
                </span>
              </div>

              {/* Verbatim Question Prompt */}
              <h1 className="text-base sm:text-[18px] font-medium text-white leading-[1.68]">
                <RichText runs={currentQuestion.promptRuns} />
                {currentQuestion.type === 'short_numeric' && (
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center align-middle mx-1.5 min-w-[46px] h-[30px] px-2 rounded-md border border-slate-400/70 bg-slate-950/70 font-mono-num text-sm font-bold text-sky-200"
                  >
                    {currentRawAnswer || ''}
                  </span>
                )}
              </h1>

              {/* Highlighted insert sentence (e.g. Soal 9) */}
              {currentQuestion.highlightRuns && (
                <div className="my-4 rounded-xl bg-slate-950/75 border border-slate-700/80 px-4 py-3 text-base text-sky-100 leading-relaxed">
                  <RichText runs={currentQuestion.highlightRuns} />
                </div>
              )}

              {currentQuestion.afterHighlightRuns && (
                <p className="text-base sm:text-[17px] font-medium text-white leading-relaxed">
                  <RichText runs={currentQuestion.afterHighlightRuns} />
                </p>
              )}

              {/* Options or Numeric Input */}
              <div className="mt-6">
                {currentQuestion.type === 'mcq' && currentQuestion.options ? (
                  <div className="space-y-3" role="radiogroup" aria-label={`Pilihan jawaban soal ${currentQuestion.id}`}>
                    {currentQuestion.options.map((opt) => {
                      const selected =
                        normalizeAnswer('mcq', currentRawAnswer) === opt.key;
                      const isCorrectKey = opt.key === currentQuestion.correctAnswer;

                      let cardClass =
                        'bg-slate-900/75 border-slate-700/80 text-slate-100 hover:bg-slate-800/85 hover:border-slate-500';
                      let badgeClass = 'bg-slate-800 text-slate-300 border-slate-600';

                      if (showInstantFeedback && isExplanationOpen) {
                        if (isCorrectKey) {
                          cardClass =
                            'bg-emerald-500/14 border-emerald-400 text-emerald-50 ring-1 ring-emerald-400/35';
                          badgeClass = 'bg-emerald-500 text-slate-950 border-emerald-400';
                        } else if (selected && !isCorrectKey) {
                          cardClass =
                            'bg-rose-500/14 border-rose-400 text-rose-50 ring-1 ring-rose-400/35';
                          badgeClass = 'bg-rose-500 text-white border-rose-400';
                        }
                      } else if (selected) {
                        cardClass = currentGroup.theme.activeOptionClass;
                        badgeClass = `${currentGroup.theme.chipActiveClass} border-transparent`;
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => onSelectAnswer(currentQuestion.id, opt.key)}
                          className={`w-full text-left flex items-start gap-3.5 px-4 py-3.5 rounded-xl border transition-all duration-150 cursor-pointer ${cardClass}`}
                        >
                          <span
                            className={`font-mono-num w-8 h-8 rounded-lg border flex items-center justify-center text-sm font-bold shrink-0 transition-colors ${badgeClass}`}
                          >
                            {opt.key}
                          </span>
                          <span className="pt-1 text-[15px] sm:text-[15.5px] leading-relaxed flex-1">
                            <RichText runs={opt.runs} />
                          </span>
                          {showInstantFeedback && isExplanationOpen && isCorrectKey && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-1.5" />
                          )}
                          {showInstantFeedback && isExplanationOpen && selected && !isCorrectKey && (
                            <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-1.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label
                      htmlFor={`numeric-q-${currentQuestion.id}`}
                      className="block text-sm text-slate-300 italic"
                    >
                      {currentQuestion.suffixInstruction ?? 'Tuliskan jawaban Anda dengan angka!'}
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        id={`numeric-q-${currentQuestion.id}`}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={2}
                        value={currentRawAnswer}
                        onChange={(e) => {
                          const cleaned = e.target.value.replace(/[^0-9]/g, '');
                          onSelectAnswer(currentQuestion.id, cleaned);
                        }}
                        placeholder="Tulis angka"
                        className="font-mono-num w-36 px-4 py-3 rounded-xl text-xl font-bold text-center bg-slate-950/90 border border-slate-600 text-white placeholder:text-slate-600 focus:border-sky-400"
                      />
                      {currentRawAnswer && (
                        <button
                          type="button"
                          onClick={() => onSelectAnswer(currentQuestion.id, '')}
                          className="text-xs text-slate-400 hover:text-slate-200 underline underline-offset-4 cursor-pointer"
                        >
                          Hapus isian
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Instant evaluation feedback line in Latihan mode */}
              {showInstantFeedback && (
                <div
                  className={`mt-5 rounded-xl px-4 py-3 text-sm flex items-center gap-2.5 border ${
                    currentCorrect
                      ? 'bg-emerald-500/12 border-emerald-500/35 text-emerald-100'
                      : 'bg-rose-500/12 border-rose-500/35 text-rose-100'
                  }`}
                >
                  {currentCorrect ? (
                    <>
                      <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                      <span>
                        <strong>Tepat!</strong> Jawabanmu sesuai dengan kaidah dan naskah sumber.
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4.5 h-4.5 text-rose-400 shrink-0" />
                      <span>
                        <strong>Belum tepat.</strong> Tekan <strong>Buka Pembahasan</strong> di
                        bawah untuk melihat analisis lengkap dan cara cepatnya.
                      </span>
                    </>
                  )}
                </div>
              )}

              {/* Pembahasan Toggle (Hidden/Locked during active Try Out!) */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                {canRevealExplanation ? (
                  <button
                    type="button"
                    aria-expanded={isExplanationOpen}
                    onClick={() => onToggleExplanation(currentQuestion.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isExplanationOpen
                        ? 'bg-slate-800 text-slate-100 border border-slate-600 hover:bg-slate-700'
                        : 'bg-gradient-to-r from-sky-400 to-indigo-400 text-slate-950 hover:opacity-95 shadow-lg shadow-sky-500/15'
                    }`}
                  >
                    {isExplanationOpen ? (
                      <>
                        <EyeOff className="w-4 h-4 shrink-0" />
                        <span>TUTUP PEMBAHASAN</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>BUKA PEMBAHASAN</span>
                      </>
                    )}
                  </button>
                ) : (
                  <p className="text-xs text-slate-400">
                    Pembahasan terkunci selama simulasi Try Out dan akan terbuka setelah ujian
                    diselesaikan.
                  </p>
                )}

                <span className="font-mono-num text-xs text-slate-400">
                  {currentAnswered ? `Terjawab: ${normalizeAnswer(currentQuestion.type, currentRawAnswer)}` : 'Belum dijawab'}
                </span>
              </div>

              {/* Dual Explanation Panel (ONLY rendered when user opens it) */}
              {isExplanationOpen && (
                <ExplanationPanel
                  question={currentQuestion}
                  isNarrating={
                    narrator.activeTarget === 'explanation' && narrator.status === 'playing'
                  }
                  onNarrate={() => handlePlayTarget('explanation')}
                />
              )}
            </EnergyFrame>
          </div>
        </div>
      </main>

      {/* Footer Navigation + Unique Slide-Specific Motivational Copy */}
      <footer className="mt-auto border-t border-slate-800/90 bg-[#090f1d]/95">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prevQuestion}
              onClick={() => prevQuestion && onSelectQuestion(prevQuestion.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Sebelumnya</span>
            </button>

            <div className="text-center hidden md:block">
              <p className="text-sm font-semibold text-amber-200/95">
                “{motivation.footer}”
              </p>
            </div>

            {nextQuestion ? (
              <button
                type="button"
                onClick={() => onSelectQuestion(nextQuestion.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Berikutnya</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={mode === 'tryout' && !tryoutSubmitted ? onRequestFinish : onOpenResults}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-400 text-slate-950 hover:bg-emerald-300 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" />
                <span>{mode === 'tryout' && !tryoutSubmitted ? 'Selesai Try Out' : 'Lihat Hasil IRT'}</span>
              </button>
            )}
          </div>

          <p className="md:hidden text-center text-xs font-medium text-amber-200/95">
            “{motivation.footer}”
          </p>
        </div>
      </footer>
    </div>
  );
}
