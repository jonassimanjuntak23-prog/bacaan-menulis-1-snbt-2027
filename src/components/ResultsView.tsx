import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  MinusCircle,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { PDF_META, QUESTION_BY_ID, STIMULUS_GROUPS } from '../data/pbmData';
import type { IRTResult } from '../types/exam';
import { EnergyFrame } from './EnergyFrame';
import { ExplanationPanel } from './ExplanationPanel';
import { RichText } from './RichText';

interface ResultsViewProps {
  result: IRTResult;
  onBackToWorkspace: () => void;
  onGoHome: () => void;
  onStartTryoutAgain: () => void;
  onRequestReset: () => void;
  onJumpToQuestion: (questionId: number) => void;
}

export function ResultsView({
  result,
  onBackToWorkspace,
  onGoHome,
  onStartTryoutAgain,
  onRequestReset,
  onJumpToQuestion,
}: ResultsViewProps) {
  const [openReviewIds, setOpenReviewIds] = useState<number[]>([]);
  const [filterStatus, setFilterStatus] = useState<'all' | 'incorrect' | 'unanswered' | 'correct'>(
    'all'
  );

  const toggleReview = (id: number) => {
    setOpenReviewIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // SVG gauge geometry (200 - 800 mapped to 0 - 1)
  const normalizedScore = Math.max(0, Math.min(1, (result.score - 200) / 600));
  const radius = 84;
  const circumference = Math.PI * radius; // semicircle
  const strokeDashoffset = circumference * (1 - normalizedScore);

  const filteredEvaluations = result.evaluations.filter((ev) =>
    filterStatus === 'all' ? true : ev.status === filterStatus
  );

  const accentTheme = STIMULUS_GROUPS[0].theme;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-[#090f1d]/92 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToWorkspace}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>Kembali ke Soal</span>
            </button>
            <span className="hidden sm:inline font-display font-bold text-sm text-white">
              Laporan Skor IRT Simulasi
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onStartTryoutAgain}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Timer className="w-3.5 h-3.5 shrink-0" />
              <span>Try Out Baru</span>
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-rose-200 border border-slate-700 hover:bg-rose-500/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Reset Progres</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-5 sm:px-8 py-8 space-y-8">
        {/* Top Hero Score Card */}
        <EnergyFrame
          theme={accentTheme}
          speedSeconds={11}
          surfaceColor="#0f182c"
          innerClassName="p-6 sm:p-8"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            {/* Semicircle Score Gauge */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[260px]">
                <svg viewBox="0 0 220 130" className="w-full h-auto" aria-label={`Skor estimasi IRT ${result.score} dari rentang 200 sampai 800`}>
                  <defs>
                    <linearGradient id="scoreArcGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="55%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#2dd4bf" />
                    </linearGradient>
                  </defs>
                  {/* Track */}
                  <path
                    d="M 26 110 A 84 84 0 0 1 194 110"
                    fill="none"
                    stroke="#1e293b"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  {/* Active Arc */}
                  <path
                    d="M 26 110 A 84 84 0 0 1 194 110"
                    fill="none"
                    stroke="url(#scoreArcGrad)"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-700"
                  />
                  <text
                    x="110"
                    y="92"
                    textAnchor="middle"
                    fill="#f8fafc"
                    fontSize="44"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {result.score}
                  </text>
                  <text
                    x="26"
                    y="128"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    200
                  </text>
                  <text
                    x="194"
                    y="128"
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    800
                  </text>
                </svg>
              </div>
              <p className="mt-1 text-xs font-mono-num text-sky-300 font-medium">
                Estimasi Latihan IRT (Bukan Skor Resmi SNBT)
              </p>
            </div>

            {/* Right Summary Details */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-mono-num text-slate-400">
                  {PDF_META.examTag} · {PDF_META.appName}
                </p>
                <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {result.tierLabel}
                </h1>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {result.tierDescription}
                </p>
              </div>

              {/* Counts Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-emerald-500/12 border border-emerald-500/30 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Benar</span>
                  </div>
                  <div className="font-mono-num mt-1 text-2xl font-bold text-white">
                    {result.correctCount}
                  </div>
                </div>

                <div className="rounded-xl bg-rose-500/12 border border-rose-500/30 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-rose-300 font-medium">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Salah</span>
                  </div>
                  <div className="font-mono-num mt-1 text-2xl font-bold text-white">
                    {result.incorrectCount}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-800/75 border border-slate-700 p-3.5">
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 font-medium">
                    <MinusCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>Kosong</span>
                  </div>
                  <div className="font-mono-num mt-1 text-2xl font-bold text-white">
                    {result.unansweredCount}
                  </div>
                </div>
              </div>

              {/* Transparent IRT Methodology Note */}
              <div className="rounded-xl bg-slate-950/60 border border-slate-800 px-4 py-3 text-xs text-slate-400 leading-relaxed flex items-start gap-2.5">
                <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-200">Transparansi Model Penilaian:</strong> Skor
                  dihitung dengan model simulasi <strong className="text-slate-200">IRT 2PL (MAP)</strong>{' '}
                  yang memperhitungkan tingkat kesulitan (<span className="font-mono-num">b</span>)
                  dan daya beda (<span className="font-mono-num">a</span>) tiap soal (kemampuan{' '}
                  <span className="font-mono-num">θ = {result.theta.toFixed(2)}</span>, galat baku{' '}
                  <span className="font-mono-num">SE = {result.standardError.toFixed(2)}</span>),
                  lalu diskalakan ke rentang 200–800. Karena parameter kalibrasi resmi SNPMB tidak
                  bersifat publik, angka ini adalah <strong className="text-amber-300">estimasi latihan</strong>{' '}
                  dan bukan skor resmi SNBT.
                </div>
              </div>
            </div>
          </div>
        </EnergyFrame>

        {/* Per-Group Accuracy & Recommendations */}
        <div className="grid lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-2xl bg-[#10192d]/90 border border-slate-800 p-6">
            <h2 className="font-display font-bold text-lg text-white mb-4">
              Evaluasi Ketepatan per Kelompok Stimulus
            </h2>
            <div className="space-y-4">
              {result.groupSummaries.map((gs) => (
                <div key={gs.groupId} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 text-sm">
                    <div className="flex flex-wrap items-baseline gap-x-2 min-w-0">
                      <span className="font-semibold text-white whitespace-nowrap">{gs.label}</span>
                      <span className="text-slate-400 text-xs">{gs.title}</span>
                    </div>
                    <span className="font-mono-num text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0">
                      {gs.correct}/{gs.total} benar ({gs.accuracyPct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        gs.accuracyPct >= 75
                          ? 'bg-emerald-400'
                          : gs.accuracyPct >= 50
                            ? 'bg-amber-400'
                            : 'bg-rose-400'
                      }`}
                      style={{ width: `${gs.accuracyPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 rounded-2xl bg-[#10192d]/90 border border-slate-800 p-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-bold text-lg text-white mb-4">
                Rekomendasi Belajar Lanjutan
              </h2>
              <ul className="space-y-3 text-sm text-slate-300 leading-relaxed list-disc list-inside">
                {result.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onGoHome}
                className="text-xs font-semibold text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                Kembali ke Cover
              </button>
              <span className="font-mono-num text-xs text-slate-400">
                Akurasi Mentah: {result.rawPercent}%
              </span>
            </div>
          </section>
        </div>

        {/* Detailed Question Review with Unlocked Explanations */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-bold text-xl text-white">
              Tinjauan & Pembahasan Lengkap ({result.totalQuestions} Soal)
            </h2>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
              {(
                [
                  ['all', `Semua (${result.totalQuestions})`],
                  ['incorrect', `Salah (${result.incorrectCount})`],
                  ['unanswered', `Kosong (${result.unansweredCount})`],
                  ['correct', `Benar (${result.correctCount})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterStatus(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filterStatus === key
                      ? 'bg-sky-500 text-slate-950'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredEvaluations.length === 0 ? (
              <div className="rounded-2xl bg-[#10192d]/80 border border-slate-800 p-8 text-center text-sm text-slate-400">
                Tidak ada soal pada kategori filter ini.
              </div>
            ) : (
              filteredEvaluations.map((ev) => {
                const q = QUESTION_BY_ID[ev.questionId];
                const isOpen = openReviewIds.includes(q.id);
                const statusLabel =
                  ev.status === 'correct'
                    ? 'Benar'
                    : ev.status === 'incorrect'
                      ? 'Salah'
                      : 'Kosong';
                const statusColor =
                  ev.status === 'correct'
                    ? 'text-emerald-300'
                    : ev.status === 'incorrect'
                      ? 'text-rose-300'
                      : 'text-slate-400';

                return (
                  <div
                    key={q.id}
                    className="rounded-2xl bg-[#10192d]/90 border border-slate-800/90 p-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1.5 flex-1 min-w-[240px]">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono-num">
                          <span className="font-bold text-white">Soal {String(q.id).padStart(2, '0')}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-sans text-slate-300">
                            {STIMULUS_GROUPS.find((g) => g.id === q.groupId)?.label ?? q.groupId}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className={`font-semibold ${statusColor}`}>{statusLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-400">
                            Jawabanmu: <strong className="text-slate-200">{ev.userAnswer || '—'}</strong>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-400">
                            Kunci: <strong className="text-emerald-300">{ev.correctAnswer}</strong>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-500">
                            b = {ev.difficulty.toFixed(2)}
                          </span>
                        </div>

                        <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                          <RichText runs={q.promptRuns} />
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onJumpToQuestion(q.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800 border border-slate-700 hover:text-white hover:bg-slate-700 cursor-pointer whitespace-nowrap"
                        >
                          Lihat di Slide
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleReview(q.id)}
                          aria-expanded={isOpen}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/18 text-sky-200 border border-sky-400/40 hover:bg-sky-500/28 cursor-pointer whitespace-nowrap"
                        >
                          <span>{isOpen ? 'Tutup Pembahasan' : 'Buka Pembahasan'}</span>
                          {isOpen ? (
                            <ChevronUp className="w-3.5 h-3.5" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {isOpen && <ExplanationPanel question={q} />}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
