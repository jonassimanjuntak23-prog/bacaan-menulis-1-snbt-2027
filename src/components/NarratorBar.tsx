import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus, NarratorTarget } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  supported: boolean;
  status: NarratorStatus;
  activeTarget: NarratorTarget;
  activeLang: 'id-ID' | 'en-US';
  rate: number;
  onRateChange: (rate: number) => void;
  onPlayTarget: (target: Exclude<NarratorTarget, null>) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  canNarrateStimulus: boolean;
  canNarrateExplanation: boolean;
  compact?: boolean;
}

const RATES = [0.75, 0.9, 1, 1.15, 1.25, 1.5];

export function NarratorBar({
  supported,
  status,
  activeTarget,
  activeLang,
  rate,
  onRateChange,
  onPlayTarget,
  onPause,
  onResume,
  onStop,
  canNarrateStimulus,
  canNarrateExplanation,
  compact = false,
}: NarratorBarProps) {
  if (!supported) {
    return (
      <div className="text-xs text-slate-400 flex items-center gap-2">
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
        <span>Narator suara tidak didukung oleh browser ini.</span>
      </div>
    );
  }

  const isPlaying = status === 'playing';
  const isPaused = status === 'paused';

  const handlePrimaryToggle = () => {
    if (isPlaying) {
      onPause();
    } else if (isPaused) {
      onResume();
    } else {
      onPlayTarget('question');
    }
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-900/75 border border-slate-700/60 ${
        compact ? 'px-3 py-2' : 'px-4 py-2.5'
      }`}
      aria-label="Kontrol narator suara otomatis"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 mr-1 whitespace-nowrap">
          <Volume2 className="w-4 h-4 text-sky-300 shrink-0" />
          <span>Narator</span>
        </span>

        {canNarrateStimulus && (
          <button
            type="button"
            onClick={() =>
              activeTarget === 'stimulus' && isPlaying ? onPause() : onPlayTarget('stimulus')
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTarget === 'stimulus' && (isPlaying || isPaused)
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/50'
                : 'bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700/80'
            }`}
          >
            Bacakan Teks
          </button>
        )}

        <button
          type="button"
          onClick={() =>
            activeTarget === 'question' && isPlaying ? onPause() : onPlayTarget('question')
          }
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTarget === 'question' && (isPlaying || isPaused)
              ? 'bg-sky-500/20 text-sky-200 border border-sky-400/50'
              : 'bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700/80'
          }`}
        >
          Bacakan Soal
        </button>

        {canNarrateExplanation && (
          <button
            type="button"
            onClick={() =>
              activeTarget === 'explanation' && isPlaying
                ? onPause()
                : onPlayTarget('explanation')
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTarget === 'explanation' && (isPlaying || isPaused)
                ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/50'
                : 'bg-slate-800/90 text-slate-200 border border-slate-700 hover:bg-slate-700/80'
            }`}
          >
            Bacakan Pembahasan
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handlePrimaryToggle}
          aria-label={isPlaying ? 'Jeda narator' : 'Putar narator'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 shrink-0" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 shrink-0" />
              <span>PUTAR</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onStop}
          disabled={status === 'idle'}
          aria-label="Hentikan narator"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-200 border border-slate-700 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Square className="w-3 h-3 shrink-0" />
          <span>STOP</span>
        </button>

        <label className="sr-only" htmlFor="narrator-speed">
          Kecepatan suara narator
        </label>
        <select
          id="narrator-speed"
          value={rate}
          onChange={(e) => onRateChange(Number(e.target.value))}
          className="font-mono-num px-2.5 py-1.5 rounded-lg text-xs bg-slate-800 text-slate-100 border border-slate-700 hover:border-slate-500 cursor-pointer"
        >
          {RATES.map((r) => (
            <option key={r} value={r}>
              {r.toFixed(2).replace(/\.00$/, '.0')}x
            </option>
          ))}
        </select>

        {status !== 'idle' && (
          <span className="hidden sm:inline text-[11px] font-medium text-sky-300/90 whitespace-nowrap">
            {activeLang === 'en-US' ? 'EN' : 'ID'}
          </span>
        )}
      </div>
    </div>
  );
}
