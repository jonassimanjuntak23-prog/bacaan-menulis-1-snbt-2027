import type { Question, StimulusGroup } from '../types/exam';

export const PDF_META = {
  title: 'Pemahaman Bacaan dan Menulis',
  appName: 'PEMAHAMAN BACAAN DAN MENULIS',
  brandSubtitle: 'GACOR MISTER JONAS 1',
  examTag: 'SNBT 2027',
  motto: 'SNBT 2027 – BELAJAR CERDAS, BERLATIH TUNTAS, LOLOS KAMPUS IMPIAN!',
  totalQuestions: 20,
  durationMinutes: 25,
  durationSeconds: 25 * 60,
  pdfSourcePath: '/assets/aistudio/PEMAHAMAN_BACAAN_DAN_MENULIS_1_72c294b7.pdf',
} as const;

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    label: 'Teks 1',
    title: 'Cerita Rakyat & Legenda Setempat',
    questionRangeLabel: 'Soal 01–05',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 01 s.d. 05, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    source: 'Diadaptasi dari https://indonesiakaya.com/',
    questionIds: [1, 2, 3, 4, 5],
    theme: {
      id: 'sky-indigo',
      name: 'Biru Safir',
      beamA: '#38bdf8',
      beamB: '#818cf8',
      glowA: 'rgba(56, 189, 248, 0.34)',
      glowB: 'rgba(129, 140, 248, 0.28)',
      textClass: 'text-sky-300',
      softBgClass: 'bg-sky-500/12',
      borderClass: 'border-sky-400/35',
      activeOptionClass: 'bg-sky-500/18 border-sky-400 text-sky-50 ring-1 ring-sky-400/40',
      chipActiveClass: 'bg-sky-500 text-slate-950 font-semibold',
    },
    paragraphs: [
      {
        id: 't1-p1',
        runs: [
          { text: '1', sup: true },
          {
            text: ' Indonesia tak hanya kaya akan keberagaman bahasa, suku, makanan, dan tarian, tapi juga warisan budaya. ',
          },
          { text: '2', sup: true },
          {
            text: ' Salah satunya yakni cerita rakyat yang turun-temurun disampaikan dari mulut ke mulut oleh orang tua, kakek, nenek hingga guru di sekolah. ',
          },
          { text: '3', sup: true },
          {
            text: ' Cerita yang mengandung kearifan lokal dan tradisi-tradisi dari suatu daerah ini hadir dalam berbagai versi. ',
          },
          { text: '4', sup: true },
          {
            text: ' Meski begitu, cerita rakyat pada dasarnya tetap sama, terutama pada cerita-cerita yang bersifat sakral. ',
          },
          { text: '5', sup: true },
          {
            text: ' Dan karena penyebarannya tidak tertulis, cerita rakyat umumnya anonim. ',
          },
          { text: '6', sup: true },
          {
            text: ' Masing-masing daerah di Indonesia memiliki cerita rakyatnya sendiri-sendiri. ',
          },
          { text: '7', sup: true },
          {
            text: ' Hal itu disebut legenda setempat, yakni cerita yang berhubungan dengan suatu tempat, nama tempat, atau bentang alam—asal-usul terbentuknya Danau Toba atau Gunung Tangkuban Perahu, misalnya. ',
          },
          { text: '8', sup: true },
          {
            text: ' Pada masa lalu, nenek moyang Nusantara memang belum memiliki pengetahuan sehebat sekarang untuk mengetahui bagaimana proses bentang alam terbentuk. ',
          },
          { text: '9', sup: true },
          {
            text: ' Namun, legenda-legenda itu merupakan salah satu “kenang-kenangan” dari para leluhur yang perlu dilestarikan.',
          },
        ],
      },
    ],
  },
  {
    id: 'teks-2',
    label: 'Teks 2',
    title: 'Tagar #KaburAjaDulu & Diaspora',
    questionRangeLabel: 'Soal 06–10',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 06 s.d. 10, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    source: 'Diadaptasi dari https://ugm.ac.id/',
    questionIds: [6, 7, 8, 9, 10],
    theme: {
      id: 'teal-cyan',
      name: 'Teal Zamrud',
      beamA: '#2dd4bf',
      beamB: '#38bdf8',
      glowA: 'rgba(45, 212, 191, 0.34)',
      glowB: 'rgba(56, 189, 248, 0.28)',
      textClass: 'text-teal-300',
      softBgClass: 'bg-teal-500/12',
      borderClass: 'border-teal-400/35',
      activeOptionClass: 'bg-teal-500/18 border-teal-400 text-teal-50 ring-1 ring-teal-400/40',
      chipActiveClass: 'bg-teal-400 text-slate-950 font-semibold',
    },
    paragraphs: [
      {
        id: 't2-p1',
        runs: [
          { text: '1', sup: true },
          { text: ' Belakangan ini tagar #KaburAjaDulu viral di media sosial. ' },
          { text: '2', sup: true },
          { text: ' Tagar ini ' },
          { text: 'disebar luas', bold: true },
          { text: ' di berbagai akun media sosial di kalangan anak muda. ' },
          { text: '3', sup: true },
          { text: ' Munculnya tagar tersebut semakin menguat ketika beberapa pejabat ' },
          { text: 'mempertanyakan', bold: true },
          {
            text: ' rasa nasionalisme para diaspora dan kekhawatiran terjadinya ',
          },
          { text: 'brain-drain', italic: true, lang: 'en-US' },
          { text: ' dari Indonesia. ' },
          { text: '4', sup: true },
          {
            text: ' Fenomena ini mencerminkan sikap kritis dan sindiran generasi muda terhadap situasi sosial-politik yang terjadi di tanah air saat ini. ',
          },
          { text: '5', sup: true },
          {
            text: ' Negara dianggap “kurang hadir” di dalam memecahkan berbagai persoalan yang dihadapi rakyat. ',
          },
          { text: '6', sup: true },
          {
            text: ' Dalam konteks pengetahuan, misalnya, ada kekhawatiran bahwa efisiensi anggaran akan menyebabkan masa depan pendidikan terancam. ',
          },
          { text: '7', sup: true },
          { text: ' Inilah yang mendorong generasi muda untuk memilih pergi ' },
          { text: 'keluar negeri', bold: true },
          { text: ', baik itu untuk bekerja maupun menempuh studi.' },
        ],
      },
      {
        id: 't2-p2',
        runs: [
          { text: '8', sup: true },
          { text: ' Kondisi ini sebenarnya bisa dilihat dari dua sisi, [...]. ' },
          { text: '9', sup: true },
          {
            text: ' Jika mereka yang pergi lalu kembali ke Indonesia dan selanjutnya membagikan pengalaman selama studi atau bekerja ',
          },
          { text: 'di luar negeri', bold: true },
          {
            text: ', ini bisa menjadi peluang untuk mendukung pembangunan di tanah air. ',
          },
          { text: '10', sup: true },
          {
            text: ' [...], di sisi lain, bisa juga menjadi ancaman jika para diaspora ini tidak kembali ke tanah air karena bangsa ini masih kekurangan tenaga-tenaga ',
          },
          { text: 'terampil', bold: true },
          { text: '. ' },
          { text: '11', sup: true },
          { text: ' Padahal, ' },
          { text: 'inilah', italic: true },
          {
            text: ' yang selama ini telah memunculkan ketimpangan ekonomi antarnegara serta lambatnya akselerasi pembangunan di Indonesia. ',
          },
          { text: '12', sup: true },
          {
            text: ' Ditambah lagi, ekosistem inovasi dan riset di Indonesia belum sepenuhnya baik, mulai dari ',
          },
          { text: 'insentif', bold: true },
          { text: ', gaji, dukungan regulasi, sampai perlindungan hak cipta.' },
        ],
      },
    ],
  },
  {
    id: 'teks-3',
    label: 'Teks 3',
    title: 'Kurang Tidur & Obesitas Perut',
    questionRangeLabel: 'Soal 11–15',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 11 s.d. 15, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    source: 'Diadaptasi dari https://www.health.harvard.edu/',
    questionIds: [11, 12, 13, 14, 15],
    theme: {
      id: 'amber-gold',
      name: 'Emas Amber',
      beamA: '#fbbf24',
      beamB: '#fb923c',
      glowA: 'rgba(251, 191, 36, 0.3)',
      glowB: 'rgba(251, 146, 60, 0.25)',
      textClass: 'text-amber-300',
      softBgClass: 'bg-amber-500/12',
      borderClass: 'border-amber-400/35',
      activeOptionClass: 'bg-amber-500/18 border-amber-400 text-amber-50 ring-1 ring-amber-400/40',
      chipActiveClass: 'bg-amber-400 text-slate-950 font-semibold',
    },
    paragraphs: [
      {
        id: 't3-p1',
        runs: [
          { text: '1', sup: true },
          {
            text: ' Obesitas perut sangat mungkin terjadi akibat kurang tidur atau kualitas tidur yang rendah. ',
          },
          { text: '2', sup: true },
          {
            text: ' Kurang tidur terbukti meningkatkan asupan kalori dan diakibatkan akumulasi lemak, khususnya lemak perut yang tidak sehat. ',
          },
          { text: '3', sup: true },
          {
            text: ' Tidur yang tidak memadai juga memicu yang sebelumnya tidak diketahui untuk deposisi lemak ',
          },
          { text: 'visceral', italic: true, lang: 'en-US' },
          { text: '. ' },
          { text: '4', sup: true },
          { text: ' Lemak ' },
          { text: 'visceral', italic: true, lang: 'en-US' },
          {
            text: ' adalah lemak yang membungkus organ dalam jauh di dalam perut. ',
          },
          { text: '5', sup: true },
          {
            text: ' Ketika tidak bisa tidur cukup, maka akan terjadi kecenderungan konsumsi kalori ekstra, apalagi jika tidak aktif secara fisik. ',
          },
          { text: '6', sup: true },
          {
            text: ' Kondisi ini berisiko memunculkan kondisi kronis, seperti terkena tekanan darah tinggi, diabetes, strok, dan penyakit jantung.',
          },
        ],
      },
      {
        id: 't3-p2',
        runs: [
          { text: '7', sup: true },
          {
            text: ' Penelitian yang dipublikasikan secara daring pada 1 Juni 2021 oleh ',
          },
          { text: 'JAMA Network Open', italic: true, lang: 'en-US' },
          {
            text: ' yang melibatkan hampir 137.000 orang dengan berbagai tingkat pendapatan dari 26 negara membuktikan bahwa orang yang tidur di atas pukul 22.00 berisiko 20% lebih besar untuk mengalami obesitas. ',
          },
          { text: '8', sup: true },
          {
            text: ' Risikonya bahkan lebih tinggi lagi (35% hingga 38%) di antara orang-orang yang tidur antara pukul 02.00 dan 06.00. ',
          },
          { text: '9', sup: true },
          {
            text: ' Walau bersifat observasional, para ahli berspekulasi bahwa menunda waktu tidur dapat mengganggu ritme sirkadian (siklus tidur-bangun). ',
          },
          { text: '10', sup: true },
          {
            text: ' Ini akan meningkatkan kadar hormon stres kortisol dan dapat berperan dalam obesitas perut.',
          },
        ],
      },
    ],
  },
  {
    id: 'teks-4',
    label: 'Teks 4',
    title: 'Pohon Silsilah 117 Spesies Eutheria',
    questionRangeLabel: 'Soal 16–18',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 16 s.d. 17, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    questionIds: [16, 17, 18],
    theme: {
      id: 'violet-indigo',
      name: 'Indigo Violet',
      beamA: '#a78bfa',
      beamB: '#60a5fa',
      glowA: 'rgba(167, 139, 250, 0.34)',
      glowB: 'rgba(96, 165, 250, 0.28)',
      textClass: 'text-violet-300',
      softBgClass: 'bg-violet-500/12',
      borderClass: 'border-violet-400/35',
      activeOptionClass: 'bg-violet-500/18 border-violet-400 text-violet-50 ring-1 ring-violet-400/40',
      chipActiveClass: 'bg-violet-400 text-slate-950 font-semibold',
    },
    paragraphs: [
      {
        id: 't4-p1',
        runs: [
          { text: '1', sup: true },
          {
            text: ' Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta. ',
          },
          { text: '2', sup: true },
          { text: ' Mengukur dan melihat perbedaan anatomi antarspesies. ' },
          { text: '3', sup: true },
          {
            text: ' Informasi yang didapat kemudian digunakan untuk memperbarui pohon silsilah 117 spesies Eutheria—kelompok mamalia yang lebih dekat kekerabatan dengan manusia daripada kanguru. ',
          },
          { text: '4', sup: true },
          {
            text: ' Sebanyak 4 fosil di antaranya berasal dari era Paleosen. ',
          },
          { text: '5', sup: true },
          {
            text: ' Ini adalah pohon silsilah terbesar yang menggambarkan mamalia era Paleosen. ',
          },
          { text: '6', sup: true },
          {
            text: ' Silsilah yang dianalisis dengan pembagian waktu mulai 140 juta tahun lalu hingga hari ini. ',
          },
          { text: '7', sup: true },
          {
            text: ' Silsilah tersebut menunjukkan perubahan keragaman spesies mamalia.',
          },
        ],
      },
    ],
  },
  {
    id: 'mandiri',
    label: 'Soal Mandiri',
    title: 'Ejaan, Kapitalisasi & Penulisan Kata',
    questionRangeLabel: 'Soal 19–20',
    instruction:
      'Pilihlah jawaban A, B, C, D, atau E untuk menjawab soal di bawah ini!',
    questionIds: [19, 20],
    theme: {
      id: 'rose-amber',
      name: 'Mawar Koral',
      beamA: '#fb7185',
      beamB: '#fbbf24',
      glowA: 'rgba(251, 113, 133, 0.3)',
      glowB: 'rgba(251, 191, 36, 0.24)',
      textClass: 'text-rose-300',
      softBgClass: 'bg-rose-500/12',
      borderClass: 'border-rose-400/35',
      activeOptionClass: 'bg-rose-500/18 border-rose-400 text-rose-50 ring-1 ring-rose-400/40',
      chipActiveClass: 'bg-rose-400 text-slate-950 font-semibold',
    },
    paragraphs: [],
  },
];

export const QUESTIONS: Question[] = [
  // ============ TEKS 1: Soal 1 - 5 ============
  {
    id: 1,
    groupId: 'teks-1',
    type: 'mcq',
    pdfPage: 1,
    topic: 'Perbaikan Kalimat Efektif',
    irtDifficulty: -0.35,
    irtDiscrimination: 1.15,
    promptRuns: [{ text: 'Kalimat manakah yang merupakan perbaikan dari kalimat (6)?' }],
    options: [
      {
        key: 'A',
        plainText: 'Masing-masing daerah di Indonesia memiliki cerita rakyatnya.',
        runs: [{ text: 'Masing-masing daerah di Indonesia memiliki cerita rakyatnya.' }],
      },
      {
        key: 'B',
        plainText: 'Tiap-tiap daerah-daerah di Indonesia memiliki cerita rakyatnya sendiri.',
        runs: [{ text: 'Tiap-tiap daerah-daerah di Indonesia memiliki cerita rakyatnya sendiri.' }],
      },
      {
        key: 'C',
        plainText: 'Masing-masing daerah di Indonesia memiliki cerita rakyatnya sendiri-sendiri.',
        runs: [
          { text: 'Masing-masing daerah di Indonesia memiliki cerita rakyatnya sendiri-sendiri.' },
        ],
      },
      {
        key: 'D',
        plainText: 'Tiap-tiap daerah di Indonesia memiliki cerita rakyatnya masing-masing.',
        runs: [{ text: 'Tiap-tiap daerah di Indonesia memiliki cerita rakyatnya masing-masing.' }],
      },
      {
        key: 'E',
        plainText: 'Tiap-tiap daerah di Indonesia masing-masing memiliki cerita rakyatnya sendiri.',
        runs: [
          { text: 'Tiap-tiap daerah di Indonesia masing-masing memiliki cerita rakyatnya sendiri.' },
        ],
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formalIntro:
        'Kalimat (6) berbunyi: “Masing-masing daerah di Indonesia memiliki cerita rakyatnya sendiri-sendiri.” Kalimat tersebut tidak efektif karena melanggar kaidah pemakaian kata bilangan distribusi “masing-masing” dan mengandung kelewahan (pleonasme).',
      formalPoints: [
        'Menurut kaidah bahasa Indonesia baku (TBBI/EYD), kata “masing-masing” tidak boleh diikuti langsung oleh kata benda (nomina). Kata yang tepat untuk mendampingi nomina adalah “tiap-tiap” atau “setiap”.',
        'Frasa “masing-masing … sendiri-sendiri” bersifat mubazir karena keduanya sama-sama menyatakan sifat individual/terpisah.',
        'Perbaikan yang tepat adalah mengganti “Masing-masing daerah” menjadi “Tiap-tiap daerah” (nomina tunggal, tidak diulang) serta menaruh “masing-masing” secara benar di akhir frasa tanpa diikuti nomina: “cerita rakyatnya masing-masing”.',
      ],
      optionAnalysis: {
        A: 'Masih keliru karena kata “Masing-masing” diikuti langsung oleh nomina “daerah”.',
        B: 'Tidak efektif karena penjamakan ganda “Tiap-tiap daerah-daerah” (setelah “tiap-tiap” nomina tidak boleh diulang).',
        C: 'Identik dengan kalimat asal yang masih mengandung dua kesalahan sekaligus.',
        D: 'Tepat dan sesuai kaidah: “Tiap-tiap” diikuti nomina tunggal “daerah”, dan “masing-masing” berdiri tanpa nomina.',
        E: 'Pleonasme karena menggabungkan “tiap-tiap”, “masing-masing”, dan “sendiri” dalam satu kalimat.',
      },
      fastStrategyTitle: 'Rumus Emas: Tiap-tiap vs Masing-masing',
      fastSteps: [
        'Ingat pola cepat: “TIAP-TIAP / SETIAP + benda tunggal”, sedangkan “MASING-MASING tidak diikuti benda”.',
        'Eliminasi langsung opsi A dan C karena diawali “Masing-masing daerah”.',
        'Eliminasi opsi B karena bentuk ganda “Tiap-tiap daerah-daerah”.',
        'Eliminasi opsi E karena tumpukan kata distribusi (“tiap-tiap” + “masing-masing” + “sendiri”).',
      ],
      keywords: ['masing-masing', 'tiap-tiap', 'sendiri-sendiri', 'nomina tunggal'],
      trapWarning:
        'Banyak siswa memilih A karena terdengar paling pendek dan enak dibaca. Padahal secara baku, “masing-masing” tetap dilarang mendahului kata benda “daerah”.',
    },
  },
  {
    id: 2,
    groupId: 'teks-1',
    type: 'mcq',
    pdfPage: 1,
    topic: 'Ketepatan Penggunaan Kata (Kebakuan)',
    irtDifficulty: 0.45,
    irtDiscrimination: 1.05,
    promptRuns: [
      { text: 'Penggunaan kata yang ' },
      { text: 'kurang', italic: true },
      { text: ' tepat terdapat pada ...' },
    ],
    options: [
      { key: 'A', plainText: 'kalimat (1).', runs: [{ text: 'kalimat (1).' }] },
      { key: 'B', plainText: 'kalimat (3).', runs: [{ text: 'kalimat (3).' }] },
      { key: 'C', plainText: 'kalimat (4).', runs: [{ text: 'kalimat (4).' }] },
      { key: 'D', plainText: 'kalimat (5).', runs: [{ text: 'kalimat (5).' }] },
      { key: 'E', plainText: 'kalimat (7).', runs: [{ text: 'kalimat (7).' }] },
    ],
    correctAnswer: 'A',
    explanation: {
      formalIntro:
        'Pada kalimat (1): “Indonesia tak hanya kaya akan keberagaman bahasa, suku, makanan, dan tarian, tapi juga warisan budaya.” Terdapat penggunaan kata ragam tidak baku/percakapan yang kurang tepat dalam tulisan ilmiah maupun artikel formal.',
      formalPoints: [
        'Kata “tapi” dalam KBBI berlabel cak (percakapan/tidak baku). Bentuk baku dalam bahasa tulis resmi adalah “tetapi”, sehingga struktur korelatif yang tepat adalah “tidak hanya …, tetapi juga …”.',
        'Kata “tak” juga merupakan bentuk singkat yang kurang formal dibandingkan “tidak” pada paragraf eksposisi resmi.',
        'Catatan penting mengenai kalimat (5): penggunaan kata “Dan” di awal kalimat juga kerap dipermasalahkan sebagai konjungsi intrakalimat. Namun, pada konteks pertanyaan “penggunaan kata yang kurang tepat” (pilihan diksi/kebakuan kata), kata tidak baku “tapi” pada kalimat (1) adalah ketidaksesuaian kata yang paling nyata.',
      ],
      optionAnalysis: {
        A: 'Tepat sebagai jawaban: terdapat kata ragam tidak baku “tapi” (seharusnya “tetapi”) serta “tak” (lebih baku “tidak”).',
        B: 'Kalimat (3) efektif dan seluruh katanya baku.',
        C: 'Kalimat (4) menggunakan diksi baku (“meski begitu”, “sakral”, “pada dasarnya”).',
        D: 'Kalimat (5) menyoroti penempatan konjungsi intrakalimat “Dan” di awal kalimat (isu struktur/konjungsi antarkalimat), bukan kesalahan kebakuan kata tunggal.',
        E: 'Kalimat (7) menggunakan kata “yakni” (baku, bersinonim dengan “yaitu”) serta ejaan nama diri yang tepat.',
      },
      fastStrategyTitle: 'Pindai Kata Ragam Lisan Terlebih Dahulu',
      fastSteps: [
        'Saat ditanya “penggunaan kata yang kurang tepat”, cari kata percakapan (cak) yang menyelinap di teks formal.',
        'Kata jebakan langganan SNBT: tapi (tetapi), nggak (tidak), cuma (hanya), bikin (membuat), banget (sangat).',
        'Di kalimat (1), mata langsung menangkap “tapi” dan “tak” — keduanya bentuk tidak formal.',
      ],
      keywords: ['tapi → tetapi', 'tak → tidak', 'kata tidak baku', 'ragam formal'],
      trapWarning:
        'Waspadai pengecoh kalimat (5) karena diawali “Dan”. Ingat perbedaan soal: “kata kurang tepat” mengutamakan diksi/kebakuan (“tapi”), sedangkan “kesalahan konjungsi” secara eksplisit menyoroti “Dan” di awal kalimat.',
    },
  },
  {
    id: 3,
    groupId: 'teks-1',
    type: 'short_numeric',
    pdfPage: 1,
    topic: 'Tanda Baca (Tanda Koma)',
    irtDifficulty: 0.75,
    irtDiscrimination: 1.25,
    promptRuns: [
      { text: 'Penggunaan tanda koma yang salah terdapat pada kalimat nomor ' },
    ],
    suffixInstruction: '(Tuliskan jawaban Anda dengan angka!)',
    correctAnswer: '2',
    explanation: {
      formalIntro:
        'Perhatikan kalimat (2): “Salah satunya yakni cerita rakyat yang turun-temurun disampaikan dari mulut ke mulut oleh orang tua, kakek, nenek hingga guru di sekolah.”',
      formalPoints: [
        'Berdasarkan EYD V tentang pemakaian tanda koma dalam pemerincian/pembilangan: tanda koma wajib dipakai di antara unsur-unsur dalam suatu pemerincian yang terdiri atas lebih dari dua unsur, termasuk sebelum kata penghubung terakhir.',
        'Pada kalimat (2), terdapat perincian empat unsur: (1) orang tua, (2) kakek, (3) nenek, (4) guru di sekolah.',
        'Setelah kata “nenek” tidak dibubuhkan tanda koma sebelum kata “hingga”. Penulisan yang sesuai kaidah adalah: “… oleh orang tua, kakek, nenek, hingga guru di sekolah.”',
        'Sebagai pembanding, kalimat (1) sudah menggunakan koma perincian (“bahasa, suku, makanan, dan tarian”) dan koma sebelum “tapi/tetapi”. Kalimat (4), (5), (7), (8), dan (9) seluruhnya telah memenuhi kaidah penempatan tanda koma keterangan awal kalimat, konjungsi antarkalimat (“Namun,”), maupun penjelas akhir (“…, misalnya.”).',
      ],
      fastStrategyTitle: 'Cek Daftar Pemerincian dengan Pola A, B, C, dan D',
      fastSteps: [
        'Cari kalimat yang memuat deretan kata (pemerincian) di dalam teks.',
        'Periksa tanda koma pada kalimat (1): “bahasa, suku, makanan, dan tarian” → lengkap.',
        'Periksa kalimat (2): “orang tua, kakek, nenek hingga guru” → koma setelah “nenek” hilang!',
        'Ketik angka 2 saja pada kotak jawaban (tanpa kata “kalimat”).',
      ],
      keywords: ['pemerincian', 'koma serial', 'nenek, hingga', 'EYD V'],
      trapWarning:
        'Jangan menuliskan “kalimat 2” atau “dua” — petunjuk soal tegas meminta Anda menuliskan jawaban dengan angka (2).',
    },
  },
  {
    id: 4,
    groupId: 'teks-1',
    type: 'mcq',
    pdfPage: 1,
    topic: 'Kalimat Inti (S-P-K)',
    irtDifficulty: -0.15,
    irtDiscrimination: 1.2,
    promptRuns: [{ text: 'Manakah yang paling tepat sebagai kalimat inti dari kalimat (3)?' }],
    options: [
      {
        key: 'A',
        plainText: 'Cerita mengandung kearifan lokal dan tradisi-tradisi.',
        runs: [{ text: 'Cerita mengandung kearifan lokal dan tradisi-tradisi.' }],
      },
      {
        key: 'B',
        plainText: 'Cerita tradisi-tradisi dari suatu daerah dalam berbagai versi.',
        runs: [{ text: 'Cerita tradisi-tradisi dari suatu daerah dalam berbagai versi.' }],
      },
      {
        key: 'C',
        plainText: 'Cerita kearifan lokal dan tradisi-tradisi ini hadir.',
        runs: [{ text: 'Cerita kearifan lokal dan tradisi-tradisi ini hadir.' }],
      },
      {
        key: 'D',
        plainText: 'Cerita mengandung kearifan lokal.',
        runs: [{ text: 'Cerita mengandung kearifan lokal.' }],
      },
      {
        key: 'E',
        plainText: 'Cerita ini hadir dalam berbagai versi.',
        runs: [{ text: 'Cerita ini hadir dalam berbagai versi.' }],
      },
    ],
    correctAnswer: 'E',
    explanation: {
      formalIntro:
        'Kalimat (3) berbunyi: “Cerita yang mengandung kearifan lokal dan tradisi-tradisi dari suatu daerah ini hadir dalam berbagai versi.”',
      formalPoints: [
        'Struktur inti kalimat (3) adalah: Subjek (S) = “Cerita [yang mengandung kearifan lokal dan tradisi-tradisi dari suatu daerah] ini”, Predikat (P) = “hadir”, Keterangan (K) = “dalam berbagai versi”.',
        'Klausa “yang mengandung kearifan lokal dan tradisi-tradisi dari suatu daerah” hanyalah anak kalimat perluasan subjek (ditandai kata “yang”), sehingga bukan bagian inti kalimat.',
        'Jika perluasan subjek dipangkas, tersisa inti klausa utama yang lengkap maknanya: “Cerita ini hadir dalam berbagai versi.”',
      ],
      optionAnalysis: {
        A: 'Keliru karena mengambil anak kalimat perluasan subjek (“mengandung kearifan lokal…”), bukan predikat utama.',
        B: 'Tidak memiliki predikat (bukan kalimat).',
        C: 'Mengubah struktur subjek dengan menempelkan objek perluasan langsung ke subjek.',
        D: 'Keliru karena kembali mengambil klausa bawahan setelah kata “yang”.',
        E: 'Tepat mempertahankan subjek utama (“Cerita ini”), predikat utama (“hadir”), dan pelengkap keterangan esensial (“dalam berbagai versi”).',
      },
      fastStrategyTitle: 'Teknik Tutup Tangan untuk Klausa “yang…”',
      fastSteps: [
        'Tandai kata “yang” sampai batas akhir penjelas subjeknya (biasanya sampai kata “ini / tersebut / itu”).',
        'Coret bagian “yang mengandung kearifan lokal dan tradisi-tradisi dari suatu daerah”.',
        'Baca langsung sisanya: “Cerita … ini hadir dalam berbagai versi.” → langsung ketemu E!',
      ],
      keywords: ['perluasan subjek', 'kata yang', 'klausa utama', 'predikat hadir'],
      trapWarning:
        'Jebakan terbesar soal kalimat inti adalah memilih opsi yang berisi kata kerja dari dalam anak kalimat (“mengandung”). Pastikan Anda mengambil predikat di luar jangkauan “yang”.',
    },
  },
  {
    id: 5,
    groupId: 'teks-1',
    type: 'mcq',
    pdfPage: 1,
    topic: 'Makna Kata & Padanan Istilah Sastra',
    irtDifficulty: -0.65,
    irtDiscrimination: 1.0,
    promptRuns: [
      { text: 'Kata yang paling tepat menggantikan ' },
      { text: 'cerita-cerita yang bersifat sakral', italic: true },
      { text: ' dalam kalimat (4) adalah ....' },
    ],
    options: [
      { key: 'A', plainText: 'tradisi', runs: [{ text: 'tradisi' }] },
      { key: 'B', plainText: 'mitos', runs: [{ text: 'mitos' }] },
      { key: 'C', plainText: 'fabel', runs: [{ text: 'fabel' }] },
      { key: 'D', plainText: 'gaib', runs: [{ text: 'gaib' }] },
      { key: 'E', plainText: 'epos', runs: [{ text: 'epos' }] },
    ],
    correctAnswer: 'B',
    explanation: {
      formalIntro:
        'Pada kalimat (4): “Meski begitu, cerita rakyat pada dasarnya tetap sama, terutama pada cerita-cerita yang bersifat sakral.” Diperlukan satu istilah khusus yang bermakna jenis cerita rakyat yang dianggap suci atau sakral.',
      formalPoints: [
        'Dalam ilmu sastra dan KBBI, “mitos” adalah cerita suatu bangsa tentang dewa dan pahlawan zaman dahulu yang mengandung penafsiran tentang asal-usul semesta, manusia, serta bangsa tersebut, yang diyakini benar-benar terjadi dan bersifat sakral.',
        'Kelas kata “mitos” adalah nomina (jenis cerita rakyat), sehingga dapat langsung menggantikan frasa nominal “cerita-cerita yang bersifat sakral”.',
      ],
      optionAnalysis: {
        A: 'Tradisi berarti adat kebiasaan turun-temurun, bukan jenis cerita.',
        B: 'Tepat — mitos secara definisi merujuk pada cerita rakyat yang diyakini kebenarannya dan bersifat sakral.',
        C: 'Fabel adalah cerita bertokoh binatang yang berperilaku seperti manusia.',
        D: 'Gaib adalah kata sifat (adjektiva) yang berarti tersembunyi/tidak kelihatan, tidak sepadan dengan frasa nomina “cerita-cerita”.',
        E: 'Epos adalah cerita/syair panjang tentang kepahlawanan.',
      },
      fastStrategyTitle: 'Peta Cepat 3 Jenis Cerita Rakyat',
      fastSteps: [
        'Fabel = binatang. Legenda = asal-usul tempat. Epos = kepahlawanan.',
        'Mitos = dewa/asal-usul alam yang dianggap suci atau SAKRAL.',
        'Frasa yang diminta = “cerita-cerita yang bersifat sakral” → langsung kunci B (mitos)!',
      ],
      keywords: ['sakral', 'mitos', 'cerita rakyat', 'kelas kata nomina'],
      trapWarning:
        'Jangan terkecoh kata “gaib” hanya karena bernuansa mistis. “Gaib” tidak bermakna “cerita” dan tidak cocok menggantikan posisi frasa benda.',
    },
  },

  // ============ TEKS 2: Soal 6 - 10 ============
  {
    id: 6,
    groupId: 'teks-2',
    type: 'mcq',
    pdfPage: 2,
    topic: 'Kata Rujukan (Kohesi)',
    irtDifficulty: 0.35,
    irtDiscrimination: 1.25,
    promptRuns: [
      { text: 'Kata ' },
      { text: 'inilah', italic: true },
      { text: ' pada kalimat (11) merujuk pada ....' },
    ],
    options: [
      {
        key: 'A',
        plainText: 'Ancaman para diaspora tidak kembali ke tanah air.',
        runs: [{ text: 'Ancaman para diaspora tidak kembali ke tanah air.' }],
      },
      {
        key: 'B',
        plainText: 'Tidak adanya dukungan pembangunan di tanah air.',
        runs: [{ text: 'Tidak adanya dukungan pembangunan di tanah air.' }],
      },
      {
        key: 'C',
        plainText: 'Indonesia masih kekurangan tenaga terampil.',
        runs: [{ text: 'Indonesia masih kekurangan tenaga terampil.' }],
      },
      {
        key: 'D',
        plainText: 'Para diaspora yang pergi ke luar negeri.',
        runs: [{ text: 'Para diaspora yang pergi ke luar negeri.' }],
      },
      {
        key: 'E',
        plainText: 'Diaspora yang keluar negeri, tetapi tidak kembali ke tanah air.',
        runs: [{ text: 'Diaspora yang keluar negeri, tetapi tidak kembali ke tanah air.' }],
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formalIntro:
        'Perhatikan hubungan kalimat (10) dan (11): “(10) […], di sisi lain, bisa juga menjadi ancaman jika para diaspora ini tidak kembali ke tanah air karena bangsa ini masih kekurangan tenaga-tenaga terampil. (11) Padahal, inilah yang selama ini telah memunculkan ketimpangan ekonomi antarnegara serta lambatnya akselerasi pembangunan di Indonesia.”',
      formalPoints: [
        'Kata rujukan “inilah” pada kalimat (11) bersifat anaforis — merujuk pada klausa sebab/inti persoalan yang tepat mendahuluinya di akhir kalimat (10).',
        'Klausa akhir kalimat (10) berbunyi: “karena bangsa ini masih kekurangan tenaga-tenaga terampil.”',
        'Secara logika sebab-akibat, hal yang memunculkan ketimpangan ekonomi antarnegara dan lambatnya akselerasi pembangunan selama ini adalah fakta bahwa “Indonesia masih kekurangan tenaga terampil” (frasa “bangsa ini” merujuk pada Indonesia).',
      ],
      optionAnalysis: {
        A: 'Kurang tepat: “ancaman” merujuk pada risiko masa depan apabila diaspora tidak pulang, sedangkan kalimat (11) memakai frasa “selama ini telah memunculkan”.',
        B: 'Tidak disebutkan sebagai penyebab pada kalimat (10).',
        C: 'Tepat dan kohesif secara anaforis maupun sebab-akibat dengan klausa penutup kalimat (10).',
        D: 'Terlalu umum dan tidak sesuai dengan konjungsi pertentangan “Padahal,”.',
        E: 'Menyatakan tindakan diaspora semata, bukan akar masalah utama yang ditekankan (“kekurangan tenaga-tenaga terampil”).',
      },
      fastStrategyTitle: 'Uji Substitusi Mundur 1 Klausa',
      fastSteps: [
        'Ganti kata “inilah” dengan setiap opsi lalu baca kalimat (11) secara utuh.',
        'Ambil klausa paling dekat sebelum titik kalimat (10): “bangsa ini masih kekurangan tenaga-tenaga terampil”.',
        'Uji baca: “Padahal, [Indonesia masih kekurangan tenaga terampil] yang selama ini telah memunculkan ketimpangan ekonomi…” → sangat nyambung!',
      ],
      keywords: ['inilah', 'anaforis', 'kekurangan tenaga terampil', 'selama ini'],
      trapWarning:
        'Opsi A memang terdengar mirip isi kalimat (10), tetapi perhatikan penanda waktu “selama ini telah memunculkan” — itu mengarah ke kondisi nyata kekurangan tenaga terampil, bukan sekadar “ancaman”.',
    },
  },
  {
    id: 7,
    groupId: 'teks-2',
    type: 'mcq',
    pdfPage: 2,
    topic: 'Konjungsi Antarkalimat',
    irtDifficulty: -0.45,
    irtDiscrimination: 1.15,
    promptRuns: [
      { text: 'Kata penghubung yang paling tepat melengkapi kalimat (10) adalah ....' },
    ],
    options: [
      { key: 'A', plainText: 'Jadi', runs: [{ text: 'Jadi' }] },
      { key: 'B', plainText: 'Selain itu', runs: [{ text: 'Selain itu' }] },
      { key: 'C', plainText: 'Dengan demikian', runs: [{ text: 'Dengan demikian' }] },
      { key: 'D', plainText: 'Sedangkan', runs: [{ text: 'Sedangkan' }] },
      { key: 'E', plainText: 'Sementara itu', runs: [{ text: 'Sementara itu' }] },
    ],
    correctAnswer: 'E',
    explanation: {
      formalIntro:
        'Kalimat (9) memaparkan sisi positif (“peluang untuk mendukung pembangunan di tanah air”), lalu kalimat (10) memaparkan sisi sebaliknya (“[…], di sisi lain, bisa juga menjadi ancaman…”).',
      formalPoints: [
        'Hubungan logis antara kalimat (9) dan (10) adalah pertentangan/perbandingan dua sisi paralel.',
        'Karena berada di awal kalimat baru dan diikuti tanda koma, kata penghubung yang diperlukan wajib berjenis konjungsi antarkalimat.',
        '“Sementara itu,” merupakan konjungsi antarkalimat yang tepat untuk menjembatani kontras atau sisi lain dari pernyataan sebelumnya.',
      ],
      optionAnalysis: {
        A: 'Menyatakan simpulan — tidak sesuai dengan hubungan dua sisi yang berlawanan.',
        B: 'Menyatakan penambahan sejajar (bukan kontras “peluang” vs “ancaman”).',
        C: 'Menyatakan simpulan — salah secara relasi logis.',
        D: 'Konjungsi intrakalimat (tidak baku ditempatkan di awal kalimat).',
        E: 'Tepat: konjungsi antarkalimat yang serasi dengan frasa “di sisi lain”.',
      },
      fastStrategyTitle: 'Eliminasi Jenis Konjungsi dalam 5 Detik',
      fastSteps: [
        'Posisi rumpang di AWAL kalimat + diikuti koma → wajib konjungsi antarkalimat (coret D “Sedangkan”).',
        'A & C sama-sama bermakna simpulan → otomatis saling mengeliminasi.',
        'Bandingkan “peluang” (9) vs “ancaman” (10): kontras → coret B (“Selain itu”), pilih E (“Sementara itu”)!',
      ],
      keywords: ['di sisi lain', 'konjungsi antarkalimat', 'peluang vs ancaman'],
      trapWarning:
        '“Sedangkan” sering digunakan dalam percakapan di awal kalimat, tetapi dalam SNBT PBM kata tersebut tergolong konjungsi intrakalimat sehingga salah jika dipakai mengawali kalimat.',
    },
  },
  {
    id: 8,
    groupId: 'teks-2',
    type: 'mcq',
    pdfPage: 2,
    topic: 'Melengkapi Kalimat Rumpang',
    irtDifficulty: -0.95,
    irtDiscrimination: 1.0,
    promptRuns: [
      { text: 'Pernyataan yang paling tepat untuk melengkapi kalimat (8) adalah ....' },
    ],
    options: [
      {
        key: 'A',
        plainText: 'tergantung pemahaman dari pembaca',
        runs: [{ text: 'tergantung pemahaman dari pembaca' }],
      },
      {
        key: 'B',
        plainText: 'yang pastinya tidak berpihak pada kebenaran mutlak',
        runs: [{ text: 'yang pastinya tidak berpihak pada kebenaran mutlak' }],
      },
      {
        key: 'C',
        plainText: 'dan ini membutuhkan kearifan yang terbaik dari pemerintah',
        runs: [{ text: 'dan ini membutuhkan kearifan yang terbaik dari pemerintah' }],
      },
      {
        key: 'D',
        plainText: 'sisi para pekerja atau pemangku kebijakan',
        runs: [{ text: 'sisi para pekerja atau pemangku kebijakan' }],
      },
      {
        key: 'E',
        plainText: 'bisa menguntungkan, tetapi bisa juga merugikan',
        runs: [{ text: 'bisa menguntungkan, tetapi bisa juga merugikan' }],
      },
    ],
    correctAnswer: 'E',
    explanation: {
      formalIntro:
        'Kalimat (8) berfungsi sebagai kalimat utama paragraf kedua: “Kondisi ini sebenarnya bisa dilihat dari dua sisi, […].” Pernyataan rumpang harus merangkum kedua sisi yang langsung dijabarkan pada kalimat (9) dan (10).',
      formalPoints: [
        'Kalimat (9) menjelaskan sisi positif: diaspora pulang lalu menjadi “peluang untuk mendukung pembangunan di tanah air” (menguntungkan).',
        'Kalimat (10) menjelaskan sisi negatif: diaspora tidak pulang sehingga menjadi “ancaman” (merugikan).',
        'Dengan demikian, klausa penjelas yang paling tepat dan koheren untuk mengisi rumpang kalimat (8) adalah “bisa menguntungkan, tetapi bisa juga merugikan”.',
      ],
      optionAnalysis: {
        A: 'Tidak nyambung dengan rincian peluang dan ancaman di kalimat (9)–(10).',
        B: 'Menambah opini filosofis di luar konteks isi paragraf.',
        C: 'Tidak menjelaskan “dua sisi” yang disebutkan sebelum koma.',
        D: 'Teks tidak membagi pembahasan berdasarkan sudut pandang pekerja vs pemangku kebijakan.',
        E: 'Tepat merangkum dua sisi: peluang (menguntungkan) dan ancaman (merugikan).',
      },
      fastStrategyTitle: 'Intip Kalimat Setelah Rumpang!',
      fastSteps: [
        'Lihat penanda kunci di kalimat (8): “dua sisi, […]”.',
        'Skimming cepat kalimat (9): kata kunci “peluang” (+).',
        'Skimming cepat kalimat (10): kata kunci “ancaman” (−).',
        'Cari opsi yang berpasangan positif dan negatif → langsung E!',
      ],
      keywords: ['dua sisi', 'peluang', 'ancaman', 'koherensi paragraf'],
      trapWarning:
        'Opsi D terdengar pintar karena memakai kata “sisi”, tetapi isi kalimat (9) dan (10) tidak membandingkan sudut pandang pekerja dengan pemerintah.',
    },
  },
  {
    id: 9,
    groupId: 'teks-2',
    type: 'mcq',
    pdfPage: 2,
    topic: 'Menyisipkan Kalimat (Kepaduan Paragraf)',
    irtDifficulty: 0.25,
    irtDiscrimination: 1.2,
    promptRuns: [{ text: 'Anda perlu menambahkan kalimat berikut dalam teks tersebut.' }],
    highlightRuns: [{ text: 'Situasi di dalam negeri dianggap kurang menguntungkan.', italic: true }],
    afterHighlightRuns: [{ text: 'Kalimat tersebut paling tepat ditempatkan setelah kalimat ....' }],
    options: [
      { key: 'A', plainText: '(4)', runs: [{ text: '(4)' }] },
      { key: 'B', plainText: '(5)', runs: [{ text: '(5)' }] },
      { key: 'C', plainText: '(6)', runs: [{ text: '(6)' }] },
      { key: 'D', plainText: '(7)', runs: [{ text: '(7)' }] },
      { key: 'E', plainText: '(8)', runs: [{ text: '(8)' }] },
    ],
    correctAnswer: 'A',
    explanation: {
      formalIntro:
        'Kalimat sisipan berbunyi: “Situasi di dalam negeri dianggap kurang menguntungkan.” Kalimat ini harus diletakkan tepat pada titik transisi yang memiliki kesatuan topik dan pengikatan kata (kohesi leksikal) dengan kalimat sebelum dan sesudahnya.',
      formalPoints: [
        'Kalimat (4) berakhir dengan gagasan: “… terhadap situasi sosial-politik yang terjadi di tanah air saat ini.”',
        'Menempatkan kalimat sisipan tepat setelah kalimat (4) menghasilkan repetisi kohesif: “situasi sosial-politik … di tanah air” → “Situasi di dalam negeri dianggap kurang menguntungkan.”',
        'Kalimat sisipan tersebut sekaligus menjadi pernyataan umum yang langsung diperjelas secara paralel oleh kalimat (5): “Negara dianggap ‘kurang hadir’ di dalam memecahkan berbagai persoalan yang dihadapi rakyat.” (perhatikan kesejajaran pola “dianggap kurang menguntungkan” → “dianggap ‘kurang hadir’”), lalu contoh konkret di kalimat (6).',
      ],
      optionAnalysis: {
        A: 'Tepat: menjembatani penyebutan “situasi sosial-politik” di (4) menuju perincian “Negara dianggap ‘kurang hadir’” di (5).',
        B: 'Kurang koheren karena menyisipkan kalimat umum di antara perincian umum (5) dan contoh langsungnya (6).',
        C: 'Terlalu jauh dan mengganggu rujukan “Inilah” pada kalimat (7) yang mengacu langsung ke ancaman masa depan pendidikan pada (6).',
        D: 'Tidak padu karena kalimat (7) sudah menjadi penutup paragraf pertama.',
        E: 'Merusak alur paragraf kedua yang fokus membahas dua sisi fenomena (peluang dan ancaman).',
      },
      fastStrategyTitle: 'Cari Kata Kunci Kembar di Kiri & Kanan!',
      fastSteps: [
        'Tandain kata kunci kalimat sisipan: “Situasi di dalam negeri” dan “dianggap kurang menguntungkan”.',
        'Cek kalimat (4): ada “situasi … di tanah air”!',
        'Cek kalimat (5): ada pola kembar “dianggap ‘kurang hadir’”!',
        'Posisi paling mulus berada tepat di antara (4) dan (5) → setelah kalimat (4) = A.',
      ],
      keywords: ['situasi', 'di dalam negeri', 'dianggap kurang', 'kohesi leksikal'],
      trapWarning:
        'Jangan menaruh kalimat umum setelah contoh spesifik (6). Dalam alur penalaran deduktif, pernyataan umum selalu hadir sebelum contoh.',
    },
  },
  {
    id: 10,
    groupId: 'teks-2',
    type: 'short_numeric',
    pdfPage: 3,
    topic: 'Penulisan Kata Depan (EYD V)',
    irtDifficulty: -0.2,
    irtDiscrimination: 1.3,
    promptRuns: [
      { text: 'Kata bercetak tebal yang salah pada teks tersebut terdapat pada kalimat nomor ' },
    ],
    suffixInstruction: '(Tuliskan jawaban Anda dengan angka!)',
    correctAnswer: '7',
    explanation: {
      formalIntro:
        'Mari periksa seluruh kata bercetak tebal di Teks 2: (2) “disebar luas”, (3) “mempertanyakan”, (7) “keluar negeri”, (9) “di luar negeri”, (10) “terampil”, dan (12) “insentif”.',
      formalPoints: [
        'Pada kalimat (7): “… memilih pergi keluar negeri …”. Kata “ke” pada frasa tersebut berfungsi sebagai kata depan (preposisi) penunjuk arah/tujuan menuju tempat lain (“luar negeri”), bukan bagian dari kata kerja berimbuhan “keluar” (lawan kata “masuk”).',
        'Menurut EYD V, kata depan “di”, “ke”, dan “dari” wajib ditulis terpisah dari kata yang mengikutinya.',
        'Oleh karena itu, penulisan yang benar adalah “ke luar negeri” (sejajar dengan penulisan yang sudah tepat pada kalimat 9: “di luar negeri”).',
        'Seluruh kata bercetak tebal lainnya sudah baku: “disebar luas” (tidak memakai konfiks -kan sehingga dipisah), “mempertanyakan”, “di luar negeri”, “terampil”, dan “insentif”.',
      ],
      fastStrategyTitle: 'Trik Uji Arah vs Lawan Kata',
      fastSteps: [
        'Langsung bandingkan kalimat (7) “keluar negeri” dengan kalimat (9) “di luar negeri”.',
        'Uji penggantian: apakah “negeri” tempat tujuan? YA → “ke” adalah kata depan → WAJIB DIPISAH: “ke luar negeri”.',
        'Ketik angka 7 pada kotak jawaban.',
      ],
      keywords: ['keluar negeri → ke luar negeri', 'kata depan ke', 'kalimat 7'],
      trapWarning:
        'Bandingkan “keluar rumah” (lawan masuk rumah) vs “ke luar rumah” (menuju bagian luar rumah). Khusus “ke luar negeri” selalu bermakna tujuan tempat, sehingga selalu dipisah!',
    },
  },

  // ============ TEKS 3: Soal 11 - 15 ============
  {
    id: 11,
    groupId: 'teks-3',
    type: 'mcq',
    pdfPage: 3,
    topic: 'Keefektifan Kalimat (Konjungsi Ganda)',
    irtDifficulty: -0.8,
    irtDiscrimination: 1.1,
    promptRuns: [{ text: 'Kata yang harus dihilangkan pada kalimat (5) adalah ....' }],
    options: [
      { key: 'A', plainText: 'ketika', runs: [{ text: 'ketika' }] },
      { key: 'B', plainText: 'bisa', runs: [{ text: 'bisa' }] },
      { key: 'C', plainText: 'maka', runs: [{ text: 'maka' }] },
      { key: 'D', plainText: 'akan', runs: [{ text: 'akan' }] },
      { key: 'E', plainText: 'jika', runs: [{ text: 'jika' }] },
    ],
    correctAnswer: 'C',
    explanation: {
      formalIntro:
        'Kalimat (5) berbunyi: “Ketika tidak bisa tidur cukup, maka akan terjadi kecenderungan konsumsi kalori ekstra, apalagi jika tidak aktif secara fisik.”',
      formalPoints: [
        'Kalimat majemuk bertingkat yang diawali konjungsi anak kalimat (“Ketika …”) tidak boleh sekaligus disertai konjungsi penghubung di awal induk kalimat (“maka …”).',
        'Penggunaan “Ketika …, maka …” membuat kalimat menjadi rancu karena kedua klausanya sama-sama diperlakukan sebagai anak kalimat.',
        'Menghilangkan kata “maka” memulihkan kejelasan struktur: “Ketika tidak bisa tidur cukup, akan terjadi kecenderungan konsumsi kalori ekstra, apalagi jika tidak aktif secara fisik.”',
      ],
      optionAnalysis: {
        A: 'Jika “ketika” dihapus, “maka” tetap tidak lazim membuka kalimat sesudah klausa tanpa konjungsi.',
        B: 'Kata “bisa” mendukung makna kemampuan tidur dan tidak menyebabkan kerancuan sintaksis.',
        C: 'Tepat: menghilangkan “maka” menghilangkan kesalahan konjungsi ganda.',
        D: 'Kata “akan” menunjukkan aspek waktu/kemungkinan dan tidak bermasalah.',
        E: 'Kata “jika” diperlukan untuk menghubungkan klausa syarat tambahan di akhir kalimat.',
      },
      fastStrategyTitle: 'Pantangan Konjungsi Kembar SNBT',
      fastSteps: [
        'Ingat pasangan haram di kalimat baku: Jika… maka…, Ketika… maka…, Karena… sehingga…, Walaupun… tetapi…',
        'Setiap kali melihat “Ketika […], maka […]”, coret langsung kata “maka”!',
        'Jawaban langsung C dalam hitungan detik.',
      ],
      keywords: ['ketika … maka', 'konjungsi ganda', 'kalimat efektif'],
      trapWarning:
        'Jangan menghapus “ketika” tanpa mengubah struktur, karena “Tidak bisa tidur cukup, maka akan terjadi…” tetap terasa rancu dalam ragam tulis baku.',
    },
  },
  {
    id: 12,
    groupId: 'teks-3',
    type: 'mcq',
    pdfPage: 3,
    topic: 'Kesamaan Isi Kalimat (Parafrasa)',
    irtDifficulty: -0.55,
    irtDiscrimination: 1.15,
    promptRuns: [{ text: 'Kalimat manakah yang isinya sama dengan kalimat (7)?' }],
    options: [
      {
        key: 'A',
        plainText: 'Sebanyak 137.000 orang dari 26 negara mengikuti penelitian tentang obesitas.',
        runs: [
          { text: 'Sebanyak 137.000 orang dari 26 negara mengikuti penelitian tentang obesitas.' },
        ],
      },
      {
        key: 'B',
        plainText: 'Orang yang tidur di atas pukul 22.00 berisiko 20% lebih besar untuk mengalami obesitas.',
        runs: [
          {
            text: 'Orang yang tidur di atas pukul 22.00 berisiko 20% lebih besar untuk mengalami obesitas.',
          },
        ],
      },
      {
        key: 'C',
        plainText:
          'JAMA Network Open memublikasikan hasil penelitiannya secara daring bahwa obesitas berhubungan dengan kualitas tidur.',
        runs: [
          { text: 'JAMA Network Open', italic: true, lang: 'en-US' },
          {
            text: ' memublikasikan hasil penelitiannya secara daring bahwa obesitas berhubungan dengan kualitas tidur.',
          },
        ],
      },
      {
        key: 'D',
        plainText:
          'Penelitian JAMA Network Open membuktikan bahwa orang akan mengalami obesitas jika tidur di atas pukul 22.00.',
        runs: [
          { text: 'Penelitian ' },
          { text: 'JAMA Network Open', italic: true, lang: 'en-US' },
          {
            text: ' membuktikan bahwa orang akan mengalami obesitas jika tidur di atas pukul 22.00.',
          },
        ],
      },
      {
        key: 'E',
        plainText: 'Risiko yang besar (20% lebih besar) akan terjadi jika kita mengalami obesitas.',
        runs: [
          {
            text: 'Risiko yang besar (20% lebih besar) akan terjadi jika kita mengalami obesitas.',
          },
        ],
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formalIntro:
        'Kalimat (7) menyatakan: “Penelitian yang dipublikasikan secara daring pada 1 Juni 2021 oleh JAMA Network Open yang melibatkan hampir 137.000 orang dengan berbagai tingkat pendapatan dari 26 negara membuktikan bahwa orang yang tidur di atas pukul 22.00 berisiko 20% lebih besar untuk mengalami obesitas.”',
      formalPoints: [
        'Inti temuan setelah kata “bahwa” berbunyi persis: “orang yang tidur di atas pukul 22.00 berisiko 20% lebih besar untuk mengalami obesitas.”',
        'Opsi B menyajikan kembali klausa inti hasil penelitian tersebut secara utuh tanpa mengubah tingkat kepastian (“berisiko”, bukan “pasti”), kuantitas, maupun hubungan sebab-akibat.',
      ],
      optionAnalysis: {
        A: 'Salah data kuantitatif: teks menulis “hampir 137.000 orang”, bukan pasti “sebanyak 137.000 orang”.',
        B: 'Tepat 100% sesuai dengan isi pokok klausa hasil penelitian pada kalimat (7).',
        C: 'Salah isi: kalimat (7) membahas waktu tidur di atas pukul 22.00 (bukan kualitas tidur), dan JAMA Network Open adalah media/jurnal publikasi, bukan pemilik tunggal riset.',
        D: 'Mengubah modalitas: “akan mengalami obesitas” bermakna kepastian, sedangkan teks menyatakan “berisiko 20% lebih besar”.',
        E: 'Membalik logika sebab-akibat (obesitas dijadikan sebab, bukan akibat).',
      },
      fastStrategyTitle: 'Trik Cari Kata “bahwa” + Waspadai Kata Ekstrem',
      fastSteps: [
        'Temukan kata “bahwa” di kalimat (7) — inti informasi biasanya berada setelahnya.',
        'Coret A karena kehilangan kata “hampir”.',
        'Coret D karena mengganti “berisiko” menjadi “akan” (terlalu pasti).',
        'Coret E karena sebab-akibat kebalik → tersisa B!',
      ],
      keywords: ['hampir 137.000', 'berisiko 20% lebih besar', 'di atas pukul 22.00'],
      trapWarning:
        'Jebakan paling licik di soal kesamaan isi adalah penghilangan satu kata pelembut seperti “hampir” (opsi A) atau penggantian “berisiko” menjadi “akan” (opsi D).',
    },
  },
  {
    id: 13,
    groupId: 'teks-3',
    type: 'mcq',
    pdfPage: 3,
    topic: 'Menentukan Judul Teks',
    irtDifficulty: -0.1,
    irtDiscrimination: 1.15,
    promptRuns: [{ text: 'Apa judul yang paling tepat untuk teks tersebut?' }],
    options: [
      { key: 'A', plainText: 'Obesitas dan Risikonya', runs: [{ text: 'Obesitas dan Risikonya' }] },
      {
        key: 'B',
        plainText: 'Faktor-Faktor Pencetus Obesitas Perut',
        runs: [{ text: 'Faktor-Faktor Pencetus Obesitas Perut' }],
      },
      {
        key: 'C',
        plainText: 'Hubungan Kualitas Tidur Rendah dengan Obesitas Perut',
        runs: [{ text: 'Hubungan Kualitas Tidur Rendah dengan Obesitas Perut' }],
      },
      {
        key: 'D',
        plainText: 'Hubungan antara Tidur dan Obesitas Perut',
        runs: [{ text: 'Hubungan antara Tidur dan Obesitas Perut' }],
      },
      {
        key: 'E',
        plainText: 'Dampak dari Kurang Tidur terhadap Kesehatan',
        runs: [{ text: 'Dampak dari Kurang Tidur terhadap Kesehatan' }],
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formalIntro:
        'Judul yang baik wajib mencakup gagasan utama seluruh paragraf — tidak terlalu sempit (hanya sebagian paragraf) dan tidak terlalu luas (melampaui bahasan teks).',
      formalPoints: [
        'Paragraf 1 membahas keterkaitan kurang tidur serta kualitas tidur yang rendah dengan obesitas perut (akumulasi lemak visceral dan risiko penyakit kronis).',
        'Paragraf 2 memaparkan hasil penelitian tentang waktu/jam tidur (di atas pukul 22.00 maupun 02.00–06.00) dan menunda waktu tidur yang berpengaruh pada obesitas perut.',
        'Karena teks membicarakan aspek tidur secara luas (durasi, kualitas, dan jadwal tidur) serta hubungannya dengan obesitas perut, judul “Hubungan antara Tidur dan Obesitas Perut” adalah yang paling proporsional dan menyeluruh.',
      ],
      optionAnalysis: {
        A: 'Terlalu luas dan menghilangkan variabel utama “tidur”.',
        B: 'Terlalu luas karena teks hanya fokus pada faktor tidur, bukan banyak faktor lain (pola makan, genetik, dsb.).',
        C: 'Terlalu sempit — hanya menyoroti “kualitas tidur rendah” dan mengabaikan bahasan jam tidur serta kurang tidur di paragraf 2.',
        D: 'Tepat: merangkum variabel “tidur” (kualitas, durasi, jadwal) dan fokus utama “obesitas perut” di kedua paragraf.',
        E: 'Terlalu luas karena memakai kata “Kesehatan” alih-alih fokus spesifik teks, yakni “Obesitas Perut”.',
      },
      fastStrategyTitle: 'Uji Ukuran Baju Almamater pada Judul',
      fastSteps: [
        'Pastikan dua kata kunci utama muncul: TIDUR dan OBESITAS PERUT.',
        'Coret A (gak ada tidur), B (gak ada tidur), E (gak ada obesitas perut).',
        'Sisa C vs D: cek paragraf 2 apakah bahas “kualitas tidur” atau “waktu/jam tidur” → bahas jam tidur! Jadi pilih D yang lebih pas.',
      ],
      keywords: ['tidur', 'obesitas perut', 'kualitas & waktu tidur'],
      trapWarning:
        'Opsi C tampak sangat spesifik dan ilmiah, padahal terlalu sempit karena paragraf 2 fokus pada waktu mulai tidur (pukul 22.00 dan 02.00–06.00), bukan semata kualitas tidur.',
    },
  },
  {
    id: 14,
    groupId: 'teks-3',
    type: 'mcq',
    pdfPage: 4,
    topic: 'Keparalelan & Bentuk Kata (Aktif-Pasif)',
    irtDifficulty: -0.9,
    irtDiscrimination: 1.05,
    promptRuns: [
      { text: 'Kata yang paling tepat menggantikan kata ' },
      { text: 'diakibatkan', italic: true },
      { text: ' dalam kalimat (2) adalah ....' },
    ],
    options: [
      { key: 'A', plainText: 'dikarenakan', runs: [{ text: 'dikarenakan' }] },
      { key: 'B', plainText: 'disebabkan', runs: [{ text: 'disebabkan' }] },
      { key: 'C', plainText: 'mengakibatkan', runs: [{ text: 'mengakibatkan' }] },
      { key: 'D', plainText: 'terjadi', runs: [{ text: 'terjadi' }] },
      { key: 'E', plainText: 'mengarenakan', runs: [{ text: 'mengarenakan' }] },
    ],
    correctAnswer: 'C',
    explanation: {
      formalIntro:
        'Kalimat (2) berbunyi: “Kurang tidur terbukti meningkatkan asupan kalori dan diakibatkan akumulasi lemak, khususnya lemak perut yang tidak sehat.”',
      formalPoints: [
        'Kata hubung setara “dan” menuntut kesejajaran bentuk gramatikal (paralelisme) di antara dua predikat yang dihubungkannya.',
        'Predikat pertama adalah verba aktif transitif “meningkatkan” (mengambil objek “asupan kalori”).',
        'Oleh karena itu, predikat kedua juga harus berbentuk verba aktif transitif yang selaras maknanya terhadap objek “akumulasi lemak”, yakni “mengakibatkan”.',
      ],
      optionAnalysis: {
        A: 'Verba pasif dan tidak logis (“kurang tidur” adalah sebab, bukan akibat).',
        B: 'Verba pasif sehingga melanggar paralelisme dengan “meningkatkan” dan membalik sebab-akibat.',
        C: 'Tepat: sejajar aktif (“meningkatkan … dan mengakibatkan …”) serta logis secara sebab-akibat.',
        D: 'Verba intransitif, kurang tepat untuk menerangkan hubungan langsung ke objek “akumulasi lemak”.',
        E: 'Bentuk tidak baku / bukan kata standar dalam bahasa Indonesia.',
      },
      fastStrategyTitle: 'Hukum Simetri Kata “dan”',
      fastSteps: [
        'Lihat kiri kata “dan”: “meningkatkan” (awalan me-).',
        'Cari pasangan kanan berawalan me- yang baku: C “mengakibatkan” vs E “mengarenakan”.',
        'E bukan kata baku → langsung kunci C!',
      ],
      keywords: ['paralelisme', 'meningkatkan … dan …', 'mengakibatkan'],
      trapWarning:
        'Hati-hati pada opsi E (“mengarenakan”) yang dibuat sekadar mirip pola me-…-kan, padahal tidak lazim dan salah secara makna sebab-akibat.',
    },
  },
  {
    id: 15,
    groupId: 'teks-3',
    type: 'mcq',
    pdfPage: 4,
    topic: 'Kelengkapan Unsur Objek Kalimat',
    irtDifficulty: 0.9,
    irtDiscrimination: 1.2,
    promptRuns: [
      { text: 'Kata ' },
      { text: 'memicu', italic: true },
      { text: ' dalam kalimat (3) seharusnya ...' },
    ],
    options: [
      {
        key: 'A',
        plainText: 'dibiarkan saja (sudah tepat).',
        runs: [{ text: 'dibiarkan saja (sudah tepat).' }],
      },
      { key: 'B', plainText: 'dihilangkan.', runs: [{ text: 'dihilangkan.' }] },
      {
        key: 'C',
        plainText: 'diikuti kata hal.',
        runs: [{ text: 'diikuti kata ' }, { text: 'hal', italic: true }, { text: '.' }],
      },
      {
        key: 'D',
        plainText: 'diganti kata menimbulkan.',
        runs: [
          { text: 'diganti kata ' },
          { text: 'menimbulkan', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'E',
        plainText: 'diganti kata mendorong.',
        runs: [{ text: 'diganti kata ' }, { text: 'mendorong', italic: true }, { text: '.' }],
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formalIntro:
        'Perhatikan kalimat (3): “Tidur yang tidak memadai juga memicu yang sebelumnya tidak diketahui untuk deposisi lemak visceral.”',
      formalPoints: [
        'Kata kerja transitif “memicu” wajib diikuti oleh objek berupa kata benda (nomina/frasa nominal).',
        'Pada kalimat (3), setelah “memicu” langsung muncul kata penunjuk klausa “yang” tanpa adanya nomina inti yang diterangkan (“memicu apa yang sebelumnya tidak diketahui?”). Hal ini biasanya terjadi akibat terjemahan yang kehilangan kata benda dari teks asli.',
        'Menambahkan kata benda umum “hal” tepat setelah “memicu” membuat struktur objek menjadi lengkap dan bermakna jelas: “… juga memicu hal yang sebelumnya tidak diketahui untuk deposisi lemak visceral.”',
      ],
      optionAnalysis: {
        A: 'Keliru karena struktur “memicu yang sebelumnya tidak diketahui” kehilangan nomina inti pada objek.',
        B: 'Jika dihilangkan, kalimat menjadi tanpa predikat (“Tidur yang tidak memadai juga yang sebelumnya…”).',
        C: 'Tepat: menghadirkan nomina “hal” sebagai inti frasa objek sebelum anak kalimat “yang…”.',
        D: 'Mengganti ke “menimbulkan” tidak memperbaiki masalah hilangnya kata benda sebelum “yang”.',
        E: 'Mengganti ke “mendorong” tetap menyisakan frasa menggantung “mendorong yang sebelumnya…”.',
      },
      fastStrategyTitle: 'Tanya “APA?” Setelah Verba Transitif',
      fastSteps: [
        'Ajukan pertanyaan: “Tidur tidak memadai memicu APA?”',
        'Jawaban di teks langsung lompat ke “yang sebelumnya tidak diketahui” → benda intinya hilang!',
        'Sisipkan nomina umum “hal” → “memicu HAL yang sebelumnya tidak diketahui” → langsung C!',
      ],
      keywords: ['memicu', 'nomina inti', 'objek hilang', 'diikuti kata hal'],
      trapWarning:
        'Opsi D dan E sama-sama hanya mengganti sinonim kata “memicu”, padahal kesalahan utamanya bukan pada pilihan diksi “memicu”, melainkan pada hilangnya kata benda setelahnya.',
    },
  },

  // ============ TEKS 4: Soal 16 - 18 ============
  {
    id: 16,
    groupId: 'teks-4',
    type: 'mcq',
    pdfPage: 4,
    topic: 'Penggabungan Kalimat Efektif & EYD',
    irtDifficulty: -0.25,
    irtDiscrimination: 1.25,
    promptRuns: [
      { text: 'Kalimat manakah yang paling efektif sebagai penggabungan kalimat (1) dan (2)?' },
    ],
    options: [
      {
        key: 'A',
        plainText:
          'Para peneliti memelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta dalam mengukur dan melihat perbedaan anatomi antarspesies.',
        runs: [
          {
            text: 'Para peneliti memelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta dalam mengukur dan melihat perbedaan anatomi antarspesies.',
          },
        ],
      },
      {
        key: 'B',
        plainText:
          'Para peneliti memelajari tulang dan gigi sembilan fosil dari 50 mamalia berplasenta demi mengukur dan melihat perbedaan anatomi antar spesies.',
        runs: [
          {
            text: 'Para peneliti memelajari tulang dan gigi sembilan fosil dari 50 mamalia berplasenta demi mengukur dan melihat perbedaan anatomi antar spesies.',
          },
        ],
      },
      {
        key: 'C',
        plainText:
          'Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta yang bertujuan mengukur dan melihat perbedaan anatomi antarspesies.',
        runs: [
          {
            text: 'Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta yang bertujuan mengukur dan melihat perbedaan anatomi antarspesies.',
          },
        ],
      },
      {
        key: 'D',
        plainText:
          'Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta untuk mengukur dan melihat perbedaan anatomi antarspesies.',
        runs: [
          {
            text: 'Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta untuk mengukur dan melihat perbedaan anatomi antarspesies.',
          },
        ],
      },
      {
        key: 'E',
        plainText:
          'Para peneliti mempelajari tulang dan gigi sembilan fosil dari lima puluh mamalia berplasenta agar mengukur dan melihat pembedaan anatomi antar spesies.',
        runs: [
          {
            text: 'Para peneliti mempelajari tulang dan gigi sembilan fosil dari lima puluh mamalia berplasenta agar mengukur dan melihat pembedaan anatomi antar spesies.',
          },
        ],
      },
    ],
    correctAnswer: 'D',
    explanation: {
      formalIntro:
        'Kalimat (1): “Para peneliti mempelajari tulang dan gigi 9 fosil dari 50 mamalia berplasenta.” Kalimat (2): “Mengukur dan melihat perbedaan anatomi antarspesies.” Hubungan kedua kalimat adalah tujuan tindakan.',
      formalPoints: [
        'Penggabungan harus memakai konjungsi tujuan yang tepat diikuti frasa verba: “untuk mengukur dan melihat…”.',
        'Kata baku turunan dari “ajar” dengan imbuhan mem-per-…-i adalah “mempelajari” (bukan “memelajari” — fonem /p/ tidak luluh pada gugus prefiks memper-).',
        'Bentuk terikat “antar-” wajib ditulis serangkai dengan kata yang mengikutinya: “antarspesies” (bukan “antar spesies”).',
      ],
      optionAnalysis: {
        A: 'Salah ejaan (“memelajari” seharusnya “mempelajari”) dan konjungsi “dalam” kurang tepat menyatakan tujuan.',
        B: 'Salah ejaan (“memelajari” dan “antar spesies” dipisah), serta “demi” kurang tepat dalam konteks ilmiah ini.',
        C: 'Rancu secara sintaksis: “yang bertujuan” menempel pada “mamalia berplasenta”, padahal yang bertujuan adalah kegiatan para peneliti.',
        D: 'Tepat: “mempelajari” (baku), “untuk” (tepat menyatakan tujuan), “perbedaan” (tepat), dan “antarspesies” (serangkai, baku).',
        E: 'Tidak baku (“agar” semestinya diikuti klausa bersubjek, bukan langsung verba), diksi “pembedaan” kurang tepat, serta “antar spesies” salah dipisah.',
      },
      fastStrategyTitle: 'Tiga Filter Cepat EYD di Opsi Panjang',
      fastSteps: [
        'Filter 1 — “mempelajari” (baku): coret A & B yang menulis “memelajari”.',
        'Filter 2 — “antarspesies” (serangkai): coret E yang menulis “antar spesies”.',
        'Filter 3 — Konjungsi tujuan: C “yang bertujuan” merujuk salah ke mamalia, D “untuk” tepat → kunci D!',
      ],
      keywords: ['mempelajari', 'antarspesies', 'untuk', 'hubungan tujuan'],
      trapWarning:
        'Banyak siswa tertipu mengira “mempelajari” harus luluh menjadi “memelajari”. Aturan peluluhan K-P-T-S tidak berlaku pada prefiks gabungan memper-!',
    },
  },
  {
    id: 17,
    groupId: 'teks-4',
    type: 'mcq',
    pdfPage: 4,
    topic: 'Menyempurnakan Kalimat (Subjek & Predikat)',
    irtDifficulty: -0.4,
    irtDiscrimination: 1.3,
    promptRuns: [{ text: 'Kalimat (6) perlu disempurnakan dengan cara ...' }],
    options: [
      {
        key: 'A',
        plainText: 'menambahkan kata tersebut setelah kata silsilah.',
        runs: [
          { text: 'menambahkan kata ' },
          { text: 'tersebut', italic: true },
          { text: ' setelah kata ' },
          { text: 'silsilah', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'B',
        plainText: 'menghilangkan kata yang.',
        runs: [{ text: 'menghilangkan kata ' }, { text: 'yang', italic: true }, { text: '.' }],
      },
      {
        key: 'C',
        plainText: 'menghilangkan kata mulai.',
        runs: [{ text: 'menghilangkan kata ' }, { text: 'mulai', italic: true }, { text: '.' }],
      },
      {
        key: 'D',
        plainText: 'menambahkan kata dari sebelum 140 juta.',
        runs: [
          { text: 'menambahkan kata ' },
          { text: 'dari', italic: true },
          { text: ' sebelum ' },
          { text: '140 juta', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'E',
        plainText: 'menulis dianalisis menjadi dianalisa.',
        runs: [
          { text: 'menulis ' },
          { text: 'dianalisis', italic: true },
          { text: ' menjadi ' },
          { text: 'dianalisa', italic: true },
          { text: '.' },
        ],
      },
    ],
    correctAnswer: 'B',
    explanation: {
      formalIntro:
        'Kalimat (6) berbunyi: “Silsilah yang dianalisis dengan pembagian waktu mulai 140 juta tahun lalu hingga hari ini.”',
      formalPoints: [
        'Kalimat ini bukan kalimat utuh (fragment/kalimat buntung) karena tidak memiliki predikat utama.',
        'Penyebabnya adalah kehadiran kata “yang” tepat setelah “Silsilah”, yang mengubah verba “dianalisis” menjadi perluasan subjek semata sehingga seluruh baris hanya berupa frasa benda (Subjek saja).',
        'Dengan menghilangkan kata “yang”, kalimat langsung menjadi lengkap dan efektif: “Silsilah” (S) + “dianalisis” (P) + “dengan pembagian waktu mulai 140 juta tahun lalu hingga hari ini” (K).',
      ],
      optionAnalysis: {
        A: 'Penambahan “tersebut” tetap membiarkan kata “yang” sehingga kalimat tetap kehilangan predikat.',
        B: 'Tepat: menghilangkan “yang” langsung memunculkan predikat utama “dianalisis”.',
        C: 'Tidak menyelesaikan persoalan utama kalimat tanpa predikat.',
        D: 'Tidak menyelesaikan persoalan hilangnya predikat.',
        E: 'Justru salah: bentuk baku KBBI adalah “dianalisis”, bukan “dianalisa”.',
      },
      fastStrategyTitle: 'Cek Penyakit Kalimat Tanpa Predikat',
      fastSteps: [
        'Baca pola awal kalimat (6): “[Subjek] + yang + [kata kerja] …” tanpa kata kerja lain sesudahnya!',
        'Diagnosa instan: penyakit “tertelan kata yang”.',
        'Obat mujarab: hapus kata “yang” → langsung pilih B!',
      ],
      keywords: ['kalimat buntung', 'tanpa predikat', 'hilangkan yang'],
      trapWarning:
        'Jangan tergoda opsi A (“silsilah tersebut”). Sekalipun terdengar lebih rapi di telinga, ketiadaan predikat akibat kata “yang” membuat kalimat tetap salah secara tata bahasa.',
    },
  },
  {
    id: 18,
    groupId: 'teks-4',
    type: 'mcq',
    pdfPage: 5,
    topic: 'Ilustrasi Pendukung Bacaan',
    irtDifficulty: -0.7,
    irtDiscrimination: 1.05,
    promptRuns: [
      { text: 'Ilustrasi yang tepat untuk melengkapi penjelasan bacaan tersebut adalah ...' },
    ],
    options: [
      {
        key: 'A',
        plainText: 'gambar pohon silsilah 117 spesies Eutheria.',
        runs: [{ text: 'gambar pohon silsilah 117 spesies Eutheria.' }],
      },
      {
        key: 'B',
        plainText: 'foto spesies Eutheria.',
        runs: [{ text: 'foto spesies Eutheria.' }],
      },
      {
        key: 'C',
        plainText: 'gambaran fosil mamalia berplasenta.',
        runs: [{ text: 'gambaran fosil mamalia berplasenta.' }],
      },
      {
        key: 'D',
        plainText: 'bagan silsilah mamalia era Paleosen.',
        runs: [{ text: 'bagan silsilah mamalia era Paleosen.' }],
      },
      {
        key: 'E',
        plainText: 'diagram anatomi fosil mamalia berplasenta.',
        runs: [{ text: 'diagram anatomi fosil mamalia berplasenta.' }],
      },
    ],
    correctAnswer: 'A',
    explanation: {
      formalIntro:
        'Ilustrasi pelengkap harus memvisualisasikan inti temuan utama dari keseluruhan teks, bukan sekadar satu detail pendukung kecil.',
      formalPoints: [
        'Teks 4 berfokus pada pembaruan “pohon silsilah 117 spesies Eutheria” (kalimat 3) yang dianalisis dengan rentang waktu 140 juta tahun lalu hingga hari ini dan memperlihatkan perubahan keragaman spesies mamalia (kalimat 6–7).',
        'Oleh karena itu, ilustrasi paling komprehensif dan informatif adalah gambar pohon silsilah 117 spesies Eutheria.',
      ],
      optionAnalysis: {
        A: 'Tepat: memuat subjek utama teks sekaligus rentang penuh 117 spesies Eutheria yang diperbarui peneliti.',
        B: 'Hanya menampilkan foto fisik spesies tanpa informasi kekerabatan, evolusi, ataupun rentang waktu.',
        C: 'Hanya mengilustrasikan objek awal penelitian (kalimat 1), bukan hasil utamanya.',
        D: 'Terlalu sempit — hanya mencakup sebagian kecil dari era Paleosen (4 fosil), bukan seluruh 117 spesies selama 140 juta tahun.',
        E: 'Hanya menampilkan detail anatomi fosil, tidak menjelaskan perubahan keragaman spesies mamalia.',
      },
      fastStrategyTitle: 'Pilih Visual yang Mewakili Kalimat Utama',
      fastSteps: [
        'Kata yang paling sering diulang di Teks 4: “pohon silsilah” / “silsilah” (muncul 4 kali!).',
        'Coret B, C, E yang tidak memuat kata “silsilah”.',
        'Bandingkan A (117 spesies Eutheria = keseluruhan) vs D (era Paleosen = sebagian kecil) → pilih A!',
      ],
      keywords: ['pohon silsilah', '117 spesies Eutheria', 'gagasan utama'],
      trapWarning:
        'Opsi D juga memakai kata “silsilah”, tetapi cakupannya hanya era Paleosen. Selalu pilih ilustrasi yang merangkum keseluruhan bacaan.',
    },
  },

  // ============ SOAL MANDIRI: Soal 19 - 20 ============
  {
    id: 19,
    groupId: 'mandiri',
    type: 'mcq',
    pdfPage: 5,
    topic: 'Penggunaan Huruf Kapital (EYD V)',
    irtDifficulty: 0.65,
    irtDiscrimination: 1.35,
    promptRuns: [{ text: 'Penulisan kapital yang tepat terdapat pada kalimat ....' }],
    options: [
      {
        key: 'A',
        plainText:
          'UPI resmi mendirikan Program Studi Dokter Fakultas Kedokteran UPI pada 5 Mei 2023 berdasarkan izin dari Konsil Kedokteran Indonesia (KKI).',
        runs: [
          {
            text: 'UPI resmi mendirikan Program Studi Dokter Fakultas Kedokteran UPI pada 5 Mei 2023 berdasarkan izin dari Konsil Kedokteran Indonesia (KKI).',
          },
        ],
      },
      {
        key: 'B',
        plainText:
          'UPI (Universitas Pendidikan Indonesia) membuka Fakultas Kedokteran dengan keunggulan sport medicine and tourism.',
        runs: [
          { text: 'UPI (Universitas Pendidikan Indonesia) membuka Fakultas Kedokteran dengan keunggulan ' },
          { text: 'sport medicine and tourism', italic: true, lang: 'en-US' },
          { text: '.' },
        ],
      },
      {
        key: 'C',
        plainText:
          'Fakultas Kedokteran UPI telah bekerja sama dengan banyak Rumah Sakit, seperti RS Polri Sarika Asih Bandung, RS Banyuasih Purwakarta, RS Olahraga Cibubur, serta puskesmas di Kabupaten Bandung.',
        runs: [
          {
            text: 'Fakultas Kedokteran UPI telah bekerja sama dengan banyak Rumah Sakit, seperti RS Polri Sarika Asih Bandung, RS Banyuasih Purwakarta, RS Olahraga Cibubur, serta puskesmas di Kabupaten Bandung.',
          },
        ],
      },
      {
        key: 'D',
        plainText:
          'Harapannya adalah dokter-dokter muda lulusan UPI dapat memberikan warna baru bagi Fakultas Kedokteran khususnya sport medicine and tourism di Indonesia.',
        runs: [
          {
            text: 'Harapannya adalah dokter-dokter muda lulusan UPI dapat memberikan warna baru bagi Fakultas Kedokteran khususnya ',
          },
          { text: 'sport medicine and tourism', italic: true, lang: 'en-US' },
          { text: ' di Indonesia.' },
        ],
      },
      {
        key: 'E',
        plainText:
          'Selain itu, diharapkan juga mampu melayani masyarakat dari segi kesehatan, baik di dalam skala Pemerintah Daerah maupun nasional.',
        runs: [
          {
            text: 'Selain itu, diharapkan juga mampu melayani masyarakat dari segi kesehatan, baik di dalam skala Pemerintah Daerah maupun nasional.',
          },
        ],
      },
    ],
    correctAnswer: 'A',
    explanation: {
      formalIntro:
        'Berdasarkan kaidah huruf kapital EYD V, huruf kapital digunakan pada huruf pertama nama resmi lembaga, badan, organisasi, serta satuan pendidikan yang diikuti nama diri/spesifiknya — bukan bila disebutkan secara umum/berdiri sendiri.',
      formalPoints: [
        'Pada kalimat A, “Program Studi Dokter Fakultas Kedokteran UPI” merupakan nama resmi spesifik yang diikuti nama universitas (UPI), “Mei” merupakan nama bulan, dan “Konsil Kedokteran Indonesia (KKI)” adalah nama lembaga resmi.',
        'Pada kalimat B, C, D, dan E terdapat penulisan huruf kapital pada kata jenis/lembaga umum yang tidak diikuti nama spesifik: “Fakultas Kedokteran” (B & D), “banyak Rumah Sakit” (C), serta “Pemerintah Daerah” (E).',
      ],
      optionAnalysis: {
        A: 'Tepat seluruhnya: nama resmi spesifik, nama bulan, dan nama lembaga resmi dikapitalisasi secara konsisten.',
        B: 'Salah: “Fakultas Kedokteran” tidak diikuti nama diri universitas, seharusnya ditulis “fakultas kedokteran”.',
        C: 'Salah: “banyak Rumah Sakit” merujuk umum, seharusnya ditulis “banyak rumah sakit”.',
        D: 'Salah: “bagi Fakultas Kedokteran” berdiri sendiri tanpa nama universitas, seharusnya “fakultas kedokteran”.',
        E: 'Salah: “Pemerintah Daerah” tidak diikuti nama daerah spesifik, seharusnya “pemerintah daerah”.',
      },
      fastStrategyTitle: 'Uji “Ada Nama Diri di Belakangnya?”',
      fastSteps: [
        'Cek kata lembaga/instansi di tiap opsi: jika umum (tanpa nama spesifik) → wajib huruf kecil!',
        'C: “banyak Rumah Sakit” → salah! E: “Pemerintah Daerah” → salah!',
        'B & D: “Fakultas Kedokteran” (sendirian) → salah!',
        'A: “Fakultas Kedokteran UPI” + “Konsil Kedokteran Indonesia” + “Mei” → semuanya sah → pilih A!',
      ],
      keywords: ['EYD V kapital', 'nama lembaga spesifik', 'Fakultas Kedokteran UPI'],
      trapWarning:
        'Banyak peserta menganggap “Fakultas Kedokteran” dan “Pemerintah Daerah” selalu dikapitalisasi karena terdengar resmi. Padahal tanpa nama diri spesifik di belakangnya, wajib ditulis huruf kecil.',
    },
  },
  {
    id: 20,
    groupId: 'mandiri',
    type: 'mcq',
    pdfPage: 5,
    topic: 'Penulisan Kata Baku & Bentuk Terikat',
    irtDifficulty: 0.5,
    irtDiscrimination: 1.25,
    promptRuns: [{ text: 'Kalimat manakah yang penulisan katanya tepat?' }],
    options: [
      {
        key: 'A',
        plainText: 'Dengan berolahraga, badan menjadi sehat, apalagi olahraga sepakbola.',
        runs: [{ text: 'Dengan berolahraga, badan menjadi sehat, apalagi olahraga sepakbola.' }],
      },
      {
        key: 'B',
        plainText: 'Pasca integrasi dengan stasiun MRT, trans-Jakarta sekarang menambah armadanya.',
        runs: [
          { text: 'Pasca integrasi dengan stasiun MRT, trans-Jakarta sekarang menambah armadanya.' },
        ],
      },
      {
        key: 'C',
        plainText: 'Mahasiswa wajib proaktif dalam mencari ilmu.',
        runs: [{ text: 'Mahasiswa wajib proaktif dalam mencari ilmu.' }],
      },
      {
        key: 'D',
        plainText:
          'Setelah pengkhianatannya, susah bagiku untuk bersikap manis seperti sedia kala.',
        runs: [
          {
            text: 'Setelah pengkhianatannya, susah bagiku untuk bersikap manis seperti sedia kala.',
          },
        ],
      },
      {
        key: 'E',
        plainText: 'Cenderamata khas Nusa Tenggara Timur adalah tas bere.',
        runs: [{ text: 'Cenderamata khas Nusa Tenggara Timur adalah tas bere.' }],
      },
    ],
    correctAnswer: 'C',
    explanation: {
      formalIntro:
        'Soal ini menguji ketelitian penulisan kata gabung, bentuk terikat, dan kata baku menurut KBBI serta EYD V.',
      formalPoints: [
        'Pada kalimat C, seluruh kata ditulis sesuai kaidah: bentuk terikat “pro-” wajib ditulis serangkai dengan kata dasar “aktif” → “proaktif”.',
        'Kata-kata lain pada kalimat C (“Mahasiswa”, “wajib”, “dalam”, “mencari”, “ilmu”) juga sepenuhnya baku.',
      ],
      optionAnalysis: {
        A: 'Salah: gabungan kata “sepakbola” wajib ditulis terpisah menjadi “sepak bola”.',
        B: 'Salah: bentuk terikat “pasca-” wajib ditulis serangkai menjadi “Pascaintegrasi”, serta penulisan nama layanan transportasi yang baku adalah “Transjakarta” (bukan “trans-Jakarta”).',
        C: 'Tepat 100%: bentuk terikat “pro-” ditulis serangkai menjadi “proaktif” dan semua unsur kata lainnya baku.',
        D: 'Salah: menurut KBBI, bentuk baku ditulis serangkai menjadi “sediakala”, bukan dipisah “sedia kala”.',
        E: 'Tidak tepat: bentuk baku nama tas tenun khas NTT (Flores/Ngada/Nagekeo) maupun konteks penulisan kata gabung/istilah lokal — dibandingkan kalimat C yang baku mutlak tanpa celah ambiguitas (selain itu, bentuk gabungan kata dalam sejumlah pedoman memisahkan “cendera mata”, meski KBBI kini mencatat “cenderamata” serta tidak mencatat “tas bere”).',
      },
      fastStrategyTitle: 'Eliminasi Cepat Hafalan Gabung vs Pisah',
      fastSteps: [
        'A: “sepakbola” → wajib pisah (“sepak bola”) → coret A.',
        'B: “Pasca integrasi” → bentuk terikat wajib gabung (“pascaintegrasi”) → coret B.',
        'D: “sedia kala” → KBBI wajib gabung (“sediakala”) → coret D.',
        'C: “proaktif” → bentuk terikat pro- + aktif = serangkai baku! Pasti C.',
      ],
      keywords: ['proaktif', 'pascaintegrasi', 'sepak bola', 'sediakala'],
      trapWarning:
        '“Sedia kala” (dipisah) adalah salah satu jebakan paling populer di PBM karena terasa natural. Ingat daftar wajib serangkai KBBI: sediakala, olahraga, kacamata, beasiswa, segitiga, saputangan!',
    },
  },
];

export const GROUP_BY_ID: Record<string, StimulusGroup> = Object.fromEntries(
  STIMULUS_GROUPS.map((g) => [g.id, g])
);

export const QUESTION_BY_ID: Record<number, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);
