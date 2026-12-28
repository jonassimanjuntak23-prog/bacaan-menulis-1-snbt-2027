import { ArrowRight, BookOpen, Headphones, Maximize2, Minimize2, Timer, TrendingUp } from 'lucide-react';
import { PDF_META, STIMULUS_GROUPS } from '../data/pbmData';
import { EnergyFrame } from './EnergyFrame';

interface CoverPageProps {
  answeredCount: number;
  hasSavedSession: boolean;
  isFullscreen: boolean;
  onStartPractice: () => void;
  onStartTryout: () => void;
  onToggleFullscreen: () => void;
}

export function CoverPage({
  answeredCount,
  hasSavedSession,
  isFullscreen,
  onStartPractice,
  onStartTryout,
  onToggleFullscreen,
}: CoverPageProps) {
  const coverTheme = STIMULUS_GROUPS[0].theme;

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      {/* Subtle ambient background architectural grid */}
      <div className="cover-grid absolute inset-0 pointer-events-none" aria-hidden="true" />

      {/* Top Bar Contract: 3 clean single-line zones */}
      <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Mister Jonas 1
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
          <a
            href="#struktur-paket"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Struktur Paket
          </a>
          <a
            href="#keunggulan"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Keunggulan
          </a>
          <a
            href="#estimasi-irt"
            className="hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Estimasi IRT
          </a>
        </nav>

        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-100 bg-slate-800/80 hover:bg-slate-700/90 border border-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 shrink-0" />
              <span>Keluar Layar Penuh</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 shrink-0" />
              <span>Fullscreen</span>
            </>
          )}
        </button>
      </header>

      {/* Main Hero */}
      <main id="top" className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pt-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Hero Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="font-mono-num text-xs sm:text-sm font-medium tracking-wider text-sky-300 mb-4">
              {PDF_META.examTag} · Literasi Bahasa Indonesia · Paket 01
            </p>

            <h1 className="font-display font-extrabold tracking-tight text-balance leading-[1.06] text-[clamp(2.25rem,4.8vw,3.85rem)] text-white">
              <span>{PDF_META.appName}</span>
              <span className="block mt-2 hero-gradient-text">{PDF_META.brandSubtitle}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              {PDF_META.motto}
            </p>

            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-xl">
              Latihan soal dan simulasi Try Out berbasis naskah asli lengkap — stimulus tetap
              terikat dengan seluruh soalnya, dilengkapi pembahasan formal, cara cepat, narator
              suara otomatis, dan estimasi skor IRT 200–800.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base bg-sky-400 text-slate-950 hover:bg-sky-300 shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="w-4.5 h-4.5 shrink-0" />
                <span>{hasSavedSession && answeredCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="w-4.5 h-4.5 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onStartTryout}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-display font-bold text-sm sm:text-base bg-slate-900/90 text-white hover:bg-slate-800 border border-slate-600/80 hover:border-amber-400/60 transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <Timer className="w-4.5 h-4.5 text-amber-300 shrink-0" />
                <span>TRY OUT</span>
              </button>
            </div>

            {/* Quiet unboxed metadata line (Zero-pill discipline) */}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400 font-mono-num">
              <span>{PDF_META.totalQuestions} Soal Asli</span>
              <span aria-hidden="true">·</span>
              <span>{PDF_META.durationMinutes} Menit Simulasi</span>
              <span aria-hidden="true">·</span>
              <span>4 Teks Stimulus + 2 Mandiri</span>
              {hasSavedSession && answeredCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-sky-300">{answeredCount}/20 tersimpan</span>
                </>
              )}
            </div>
          </div>

          {/* Right Editorial Literacy Showcase */}
          <div className="lg:col-span-5 flex">
            <EnergyFrame
              theme={coverTheme}
              speedSeconds={10}
              className="w-full"
              innerClassName="h-full p-6 sm:p-7 flex flex-col justify-between bg-gradient-to-br from-[#0f1930] via-[#0d1629] to-[#111c34]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono-num">
                  <span>Pratinjau Paket Soal</span>
                  <span>200–800 IRT</span>
                </div>

                {/* Custom crisp SVG editorial literacy & verbal intelligence illustration */}
                <div className="mt-5 rounded-xl bg-slate-950/60 border border-slate-800/80 p-4 overflow-hidden">
                  <svg
                    viewBox="0 0 360 156"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Ilustrasi kurva estimasi skor IRT SNBT 2027 dan struktur literasi bacaan"
                  >
                    <defs>
                      <linearGradient id="irtGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="55%" stopColor="#818cf8" />
                        <stop offset="100%" stopColor="#2dd4bf" />
                      </linearGradient>
                      <linearGradient id="irtArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {/* Grid lines */}
                    <line x1="28" y1="28" x2="340" y2="28" stroke="#1e293b" strokeWidth="1" />
                    <line x1="28" y1="68" x2="340" y2="68" stroke="#1e293b" strokeWidth="1" />
                    <line x1="28" y1="108" x2="340" y2="108" stroke="#334155" strokeWidth="1" />

                    {/* Text-structure visual lines on left side */}
                    <rect x="28" y="16" width="84" height="6" rx="3" fill="#38bdf8" fillOpacity="0.45" />
                    <rect x="28" y="34" width="110" height="4" rx="2" fill="#475569" fillOpacity="0.6" />
                    <rect x="28" y="44" width="96" height="4" rx="2" fill="#475569" fillOpacity="0.45" />

                    {/* Smooth logistic IRT curve */}
                    <path
                      d="M 28 106 C 95 104, 130 96, 178 66 C 226 36, 265 24, 340 22 L 340 108 L 28 108 Z"
                      fill="url(#irtArea)"
                    />
                    <path
                      d="M 28 106 C 95 104, 130 96, 178 66 C 226 36, 265 24, 340 22"
                      fill="none"
                      stroke="url(#irtGrad)"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />

                    {/* Key calibration points */}
                    <circle cx="178" cy="66" r="5" fill="#0f172a" stroke="#818cf8" strokeWidth="2.5" />
                    <circle cx="272" cy="28" r="5" fill="#0f172a" stroke="#2dd4bf" strokeWidth="2.5" />

                    {/* Axis labels */}
                    <text x="28" y="130" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      200
                    </text>
                    <text x="166" y="130" fill="#cbd5e1" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      500
                    </text>
                    <text x="318" y="130" fill="#99f6e4" fontSize="11" fontFamily="JetBrains Mono, monospace">
                      800
                    </text>
                    <text x="28" y="148" fill="#64748b" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif">
                      Model Estimasi Simulasi IRT 2PL (θ → Skala SNBT)
                    </text>
                  </svg>
                </div>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-800/80 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Komposisi Jenis Soal</span>
                  <span className="font-mono-num font-semibold text-slate-100">
                    18 PG · 2 Isian Angka
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Bahasa Narator Otomatis</span>
                  <span className="font-medium text-sky-300">Indonesia & English</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Mode Pembahasan</span>
                  <span className="font-medium text-amber-300">Formal & Cara Cepat</span>
                </div>
              </div>
            </EnergyFrame>
          </div>
        </div>

        {/* Section 1: Exact PDF Package Structure (4-column strip) */}
        <section id="struktur-paket" className="mt-20 pt-10 border-t border-slate-800/80">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Struktur Paket Soal Berdasarkan Naskah Asli
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Setiap stimulus tetap terkunci pada layar ketika kamu mengerjakan seluruh soal
                yang berkaitan dengannya.
              </p>
            </div>
            <span className="font-mono-num text-xs text-slate-400">
              Urutan 01–20 sesuai dokumen sumber
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STIMULUS_GROUPS.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl bg-[#10192d]/90 border border-slate-800/90 p-5 flex flex-col justify-between hover:border-slate-600 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-num">
                    <span className={`font-semibold ${group.theme.textClass}`}>{group.label}</span>
                    <span className="text-slate-400">{group.questionRangeLabel}</span>
                  </div>
                  <h3 className="mt-2.5 font-display font-bold text-base text-white leading-snug">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-4 text-xs text-slate-400">
                  {group.questionIds.length} soal{' '}
                  {group.id === 'teks-1' || group.id === 'teks-2' ? '(4 PG + 1 Isian)' : '(PG)'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Core Features */}
        <section id="keunggulan" className="mt-16 pt-10 border-t border-slate-800/80">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-8">
            Dirancang untuk Latihan Fokus & Efektif
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#10192d]/80 border border-slate-800/80 p-6">
              <BookOpen className="w-6 h-6 text-sky-300" />
              <h3 className="mt-4 font-display font-bold text-lg text-white">
                Pembahasan Ganda Mendalam
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Setiap soal memiliki tombol <strong className="text-white">Buka Pembahasan</strong>{' '}
                yang memuat analisis akademis formal serta strategi cara cepat untuk menghindari
                jebakan SNBT.
              </p>
            </div>

            <div className="rounded-2xl bg-[#10192d]/80 border border-slate-800/80 p-6">
              <Headphones className="w-6 h-6 text-teal-300" />
              <h3 className="mt-4 font-display font-bold text-lg text-white">
                Narator Suara Otomatis
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Dukungan Text-to-Speech Bahasa Indonesia otomatis beralih ke English untuk istilah
                asing seperti <em className="italic">brain-drain</em> atau{' '}
                <em className="italic">visceral</em>, lengkap dengan kontrol kecepatan.
              </p>
            </div>

            <div id="estimasi-irt" className="rounded-2xl bg-[#10192d]/80 border border-slate-800/80 p-6">
              <TrendingUp className="w-6 h-6 text-amber-300" />
              <h3 className="mt-4 font-display font-bold text-lg text-white">
                Estimasi Skor IRT 200–800
              </h3>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Menghitung perkiraan kemampuan laten (θ) menggunakan model simulasi 2-Parameter
                Logistic (2PL) dengan pembobotan tingkat kesulitan tiap soal secara transparan.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 py-6 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span className="font-medium text-slate-300">
            PEMAHAMAN BACAAN DAN MENULIS GACOR MISTER JONAS 1
          </span>
          <span>SNBT 2027 · Estimasi skor bersifat simulasi latihan, bukan skor resmi SNBT</span>
        </div>
      </footer>
    </div>
  );
}
