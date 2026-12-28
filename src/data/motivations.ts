export interface SlideMotivation {
  header: string;
  footer: string;
}

/**
 * 20 unique pairs of witty, smart, encouraging SNBT 2027 motivational lines
 * so every single question slide displays fresh copy without repetition.
 */
export const SLIDE_MOTIVATIONS: Record<number, SlideMotivation> = {
  1: {
    header: 'Pemanasan dulu, biar neuron gak kaget ketemu teks panjang.',
    footer: 'Bacaan boleh panjang, perjuangan jangan pendek!',
  },
  2: {
    header: 'Satu kata kecil bisa menyelamatkan satu tiket PTN impian.',
    footer: 'Jangan takut paragraf panjang, takutlah kalau belum membaca!',
  },
  3: {
    header: 'Tanda koma memang mungil, tapi dampaknya bisa sebesar IPK 4.0.',
    footer: 'Calon mahasiswa hebat tidak menyerah hanya karena satu tanda koma.',
  },
  4: {
    header: 'Cari inti kalimat, bukan inti masalah mantan.',
    footer: 'Fokus subjek dan predikat, biar hubunganmu dengan jawaban makin kuat!',
  },
  5: {
    header: 'Diksi tepat bikin tulisan rapi, pilihan tepat bikin hati happy.',
    footer: 'Otak jangan loading terus, masa depan sudah menunggu!',
  },
  6: {
    header: 'Tagar boleh viral, tapi ketelitianmu harus tetap paling terkenal.',
    footer: 'Fokus membaca, jangan sampai jawaban benar malah di-PHP!',
  },
  7: {
    header: 'Konjungsi antarkalimat itu jembatan, jangan sampai kamu salah nyebrang.',
    footer: 'Kalau masih bingung, tarik napas dulu — bukan tarik diri dari SNBT!',
  },
  8: {
    header: 'Dua sisi selalu ada, yang penting kamu ada di sisi jawaban benar.',
    footer: 'Mimpi besar butuh teliti kecil yang dikerjakan setiap hari.',
  },
  9: {
    header: 'Menyisipkan kalimat butuh perasaan logis, bukan asal nempel kayak stiker.',
    footer: 'Semangat! Skor 700+ tidak turun dari langit, tapi dari latihan konsisten.',
  },
  10: {
    header: 'Kata depan dipisah, perjuangan menuju kampus impian jangan dipisah.',
    footer: 'Detail kecil hari ini adalah senyum besar di hari pengumuman!',
  },
  11: {
    header: 'Teksnya bahas kurang tidur — ingat, kamu tetap harus cukup istirahat ya.',
    footer: 'Kurangi scroll tanpa arah, perbanyak baca dengan penuh gairah!',
  },
  12: {
    header: 'Angka dan fakta jangan dicampur asumsi, ini SNBT bukan tebak-tebakan.',
    footer: 'Kalau opsi lain terasa menggoda, uji dulu dengan bukti di teks!',
  },
  13: {
    header: 'Judul yang pas itu seperti jas almamater: tidak kebesaran, tidak kesempitan.',
    footer: 'Satu soal lagi ditaklukkan, satu langkah lebih dekat ke gerbang kampus!',
  },
  14: {
    header: 'Paralelisme itu adil: kiri aktif, kanan juga aktif!',
    footer: 'Otak tajam dibangun dari kebiasaan memeriksa pola kalimat.',
  },
  15: {
    header: 'Ada kata yang hilang? Jangan biarkan fokusmu ikut menghilang!',
    footer: 'Pelan-pelan tapi pasti, yang terpenting tidak berhenti.',
  },
  16: {
    header: 'Menggabungkan kalimat sama seperti kerja tim: harus efektif dan nyambung.',
    footer: 'Kalimat efektif saja enak dibaca, apalagi usaha yang efektif!',
  },
  17: {
    header: 'Hati-hati dengan kata "yang" — kadang dia bikin kalimat kehilangan predikat.',
    footer: 'Cek ulang tiap opsi, biar gak menyesal saat kunci terbuka.',
  },
  18: {
    header: 'Visual yang tepat merangkum ribuan kata dalam sekali pandang.',
    footer: 'Tiga langkah lagi menuju garis finis — gas terus tanpa kendor!',
  },
  19: {
    header: 'Huruf kapital juga punya aturan, seperti kamu punya standar masa depan.',
    footer: 'EYD itu sahabat terbaik pejuang PBM — kenalan lebih dekat yuk!',
  },
  20: {
    header: 'Soal terakhir! Tutup dengan teliti, elegan, dan penuh percaya diri.',
    footer: 'SNBT 2027 – Belajar cerdas, berlatih tuntas, lolos kampus impian!',
  },
};

export const GROUP_HEADER_MOTIVATIONS: Record<string, string> = {
  'teks-1': 'Teks 1 aktif — mari bedah kearifan lokal Nusantara dengan kepala dingin.',
  'teks-2': 'Teks 2 aktif — isu hangat diaspora, baca tajam jangan mudah tergocek.',
  'teks-3': 'Teks 3 aktif — sains dan kesehatan tidur, perhatikan data angka dengan jeli.',
  'teks-4': 'Teks 4 aktif — fosil dan evolusi mamalia, fokus pada logika penggabungan kalimat.',
  mandiri: 'Sesi soal mandiri — uji refleks EYD, kapital, dan kata baku andalanmu!',
};

export const FALLBACK_MOTIVATION: SlideMotivation = {
  header: 'Baca dengan teliti, jawab dengan logika, melaju menuju SNBT 2027!',
  footer: 'SNBT 2027 – Belajar cerdas, berlatih tuntas, lolos kampus impian!',
};
