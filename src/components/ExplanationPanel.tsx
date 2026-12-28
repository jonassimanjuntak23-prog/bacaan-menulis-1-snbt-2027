import { BookOpen, CheckCircle2, ShieldAlert, Volume2, Zap } from 'lucide-react';
import { useState } from 'react';
import type { OptionKey, Question } from '../types/exam';

interface ExplanationPanelProps {
  question: Question;
  onNarrate?: () => void;
  isNarrating?: boolean;
  onClose?: () => void;
}

export function ExplanationPanel({
  question,
  onNarrate,
  isNarrating = false,
}: ExplanationPanelProps) {
  const [tab, setTab] = useState<'formal' | 'cepat'>('formal');
  const { explanation } = question;
  const optionEntries = explanation.optionAnalysis
    ? (Object.entries(explanation.optionAnalysis) as Array<[OptionKey, string]>)
    : [];

  return (
    <section
      aria-label={`Pembahasan soal nomor ${question.id}`}
      className="mt-5 rounded-2xl bg-[#0b1325] border border-slate-700/80 overflow-hidden"
    >
      {/* Top answer key & tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-slate-800 bg-slate-900/60">
        <div className="flex items-center gap-2.5 text-sm">
          <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
          <span className="text-slate-300">Kunci Jawaban:</span>
          <span className="font-mono-num font-bold text-emerald-300 text-base">
            {question.type === 'short_numeric'
              ? `Kalimat (${question.correctAnswer})`
              : question.correctAnswer}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onNarrate && (
            <button
              type="button"
              onClick={onNarrate}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isNarrating
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isNarrating ? 'Sedang Dibaca' : 'Dengarkan'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode selector */}
      <div className="px-5 pt-4">
        <div
          role="tablist"
          aria-label="Pendekatan pembahasan"
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'formal'}
            onClick={() => setTab('formal')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'formal'
                ? 'bg-sky-500 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>PEMBAHASAN FORMAL</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'cepat'}
            onClick={() => setTab('cepat')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'cepat'
                ? 'bg-amber-400 text-slate-950 shadow-sm'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4 shrink-0" />
            <span>PEMBAHASAN CARA CEPAT</span>
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div className="p-5 text-sm leading-relaxed text-slate-200 space-y-4">
        {tab === 'formal' ? (
          <>
            <p className="text-slate-200 leading-7">{explanation.formalIntro}</p>

            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold tracking-wide text-sky-300">
                Analisis Kaidah & Stimulus
              </h4>
              <ol className="space-y-2 list-decimal list-inside text-slate-300 leading-7">
                {explanation.formalPoints.map((pt, i) => (
                  <li key={i} className="pl-1">
                    {pt}
                  </li>
                ))}
              </ol>
            </div>

            {optionEntries.length > 0 && (
              <div className="pt-3 border-t border-slate-800/80 space-y-2">
                <h4 className="text-xs font-semibold tracking-wide text-sky-300">
                  Evaluasi Setiap Pilihan Jawaban
                </h4>
                <div className="grid gap-2">
                  {optionEntries.map(([key, analysis]) => {
                    const isKey = key === question.correctAnswer;
                    return (
                      <div
                        key={key}
                        className={`rounded-xl px-3.5 py-2.5 text-sm leading-6 border ${
                          isKey
                            ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-100'
                            : 'bg-slate-900/60 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span
                          className={`font-mono-num font-bold mr-2 ${
                            isKey ? 'text-emerald-300' : 'text-slate-400'
                          }`}
                        >
                          {key}.
                        </span>
                        <span>{analysis}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-4">
              <h4 className="font-display text-base font-bold text-amber-200">
                {explanation.fastStrategyTitle}
              </h4>
              <ol className="mt-3 space-y-2.5 list-decimal list-inside text-slate-100 leading-7">
                {explanation.fastSteps.map((step, i) => (
                  <li key={i} className="pl-1">
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-400">Kata Kunci Utama: </span>
              <span className="text-sm font-medium text-sky-200">
                {explanation.keywords.join('  ·  ')}
              </span>
            </div>

            <div className="rounded-xl bg-rose-500/10 border border-rose-400/25 p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-semibold text-rose-200 mb-1">
                  Waspadai Jebakan Soal SNBT
                </h5>
                <p className="text-sm text-slate-200 leading-6">{explanation.trapWarning}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
