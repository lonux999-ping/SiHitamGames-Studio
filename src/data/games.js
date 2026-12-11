/**
 * DATABASE PORTOFOLIO SIHITAMGAMES STUDIO
 * ------------------------------------------------------------------
 * Tambah game baru cukup menambah satu objek ke array `games`.
 * - `thumbnail`  : path relatif ke folder `public/` (tanpa titik depan).
 *                   Kalau kosong (null), kartu memakai placeholder CSS.
 * - `screenshots`: gallery di modal (disarankan 4–8 gambar).
 * - `credit`     : opsional, keterangan kolaborator yang tampil di modal.
 * - `links.play` : tombol PLAY NOW (itch.io / Steam / Google Play / repo).
 * - `links.github`: tombol GITHUB di modal.
 * Semua path aset harus ada di `public/assets/...`.
 */

export const games = [
  {
    id: 'who-am-i',
    title: 'WHO AM I? — Horror Quiz Game',
    genre: 'Horror Quiz / First-Person 3D',
    year: '2026',
    status: 'released',
    thumbnail: 'assets/games/who-am-i/poster.webp',
    screenshots: [
      'assets/games/who-am-i/poster.webp',
      'assets/games/who-am-i/title-screen.webp',
      'assets/games/who-am-i/corridor.webp',
      'assets/games/who-am-i/middle-room.webp',
      'assets/games/who-am-i/question-paper.webp',
      'assets/games/who-am-i/walkway.webp'
    ],
    shortDesc: 'Horor first-person 3D: jelajah rumah tua, kutip 10 soal, dan lawan pocong yang mulai mengejar setiap kali kamu salah.',
    fullDesc:
      'WHO AM I? adalah game horor first-person berbasis web. Pemain dibangun di dalam rumah tua yang gelap dan harus menemukan serta menjawab 10 soal pengetahuan umum agar pintu keluar terbuka. Setiap lembar soal adalah objek 3D yang letaknya berubah antar-sesi. Jawaban salah atau waktu habis memicu fase perburuan: pocong state machine (Patrol, Investigate, Chase, Search, Return) mendapatkan petunjuk lokasi dan mengejar. Jika tertangkap, terjadi jumpscare singkat lalu seluruh progres di-reset ke 0/10. Game dibuat dengan HTML5, CSS3, JavaScript ES Modules, Three.js, dan Web Audio API, sepenuhnya statis untuk GitHub Pages.',
    links: {
      play: 'https://lonux999-ping.github.io/WHO-AM-I-Horror-Quiz/',
      github: 'https://github.com/lonux999-ping/WHO-AM-I-Horror-Quiz'
    }
  },
  {
    id: 'rempah',
    title: 'REREMPAH — Digital Board Game Edukasi Rempah Nusantara',
    genre: 'Educational Card & Board Game',
    year: '2024',
    status: 'released',
    thumbnail: 'assets/games/rempah/rempah-2.webp',
    screenshots: [
      'assets/games/rempah/rempah-1.webp',
      'assets/games/rempah/rempah-2.webp',
      'assets/games/rempah/rempah-3.webp'
    ],
    shortDesc: 'Board game edukasi kelas 5: kumpulkan kartu rempah, cocokkan resep masakan Nusantara, dan skor otomatis hitung poin.',
    fullDesc:
      'REREMPAH adalah digitalisasi board game edukasi rempah Nusantara untuk siswa SD kelas 5. Bermain bergiliran dengan dadu, pemain mengambil kartu rempah atau tantangan, lalu menyusun kombinasi resep untuk memenangkan kartu masakan dan mengumpulkan poin. Sistem penghitungan skor otomatis memperbaiki kelemahan versi fisik. Adaptasi setia dari alur game jurnal Rismarinandyo et al. (2023), dengan 25 kartu rempah dan 10 kartu masakan berbasis rempah asli Indonesia.',
    links: {
      play: 'https://github.com/lonux999-ping',
      github: 'https://github.com/lonux999-ping'
    }
  },
  {
    id: 'beach-rash-quiz-kart',
    title: 'Beach Rash Quiz Kart',
    genre: 'Kart Racing / Educational Quiz',
    year: '2026',
    status: 'released',
    credit: 'Kolaborasi dengan Alamsyah Putra',
    thumbnail: 'assets/games/beach-rash-quiz-kart/poster.webp',
    screenshots: [
      'assets/games/beach-rash-quiz-kart/poster.webp',
      'assets/games/beach-rash-quiz-kart/screenshot-1.webp',
      'assets/games/beach-rash-quiz-kart/screenshot-2.webp',
      'assets/games/beach-rash-quiz-kart/screenshot-3.webp'
    ],
    shortDesc: 'Balapan kart di pantai sambil menjawab kuis: kecepatan, strategi, dan wawasan diadu dalam satu lintasan.',
    fullDesc:
      'Beach Rash Quiz Kart adalah game edutainment yang menggabungkan balapan kart berlatar pantai dengan tantangan kuis interaktif. Pemain mengemudikan kart, menjaga kecepatan, lalu menjawab pertanyaan untuk mengumpulkan poin dan memanfaatkan power-up. Proyek kolaborasi SiHitamGames Studio bersama Alamsyah Putra ini dirancang agar evaluasi pengetahuan terasa seperti bermain, bukan ujian: ada tantangan waktu, penalti kecepatan, dan skor yang terhubung langsung dengan hasil kuis.',
    links: {
      play: 'https://lonux999-ping.github.io/Beach-Rush-Quiz-Kart/',
      github: 'https://github.com/lonux999-ping'
    }
  },
  {
    id: 'wiratama',
    title: 'WIRATAMA: Jawara Nusantara',
    genre: '3D Martial Arts Action',
    year: '2026',
    status: 'released',
    thumbnail: 'assets/games/wiratama/poster.webp',
    screenshots: [
      'assets/games/wiratama/poster.webp',
      'assets/games/wiratama/menu.webp',
      'assets/games/wiratama/screenshot-1.webp',
      'assets/games/wiratama/screenshot-2.webp',
      'assets/games/wiratama/screenshot-3.webp',
      'assets/games/wiratama/screenshot-4.webp',
      'assets/games/wiratama/screenshot-5.webp',
      'assets/games/wiratama/screenshot-6.webp'
    ],
    shortDesc: 'Aksi bela diri 3D sinematik bertema pencak silat Nusantara: parry, kombo, boss multi-fase, dan kontrol keyboard, sentuh, atau gamepad.',
    fullDesc:
      'WIRATAMA: Jawara Nusantara adalah game aksi bela diri side-view 3D berbasis web yang terinspirasi tradisi pencak silat, seni tempa pusaka, dan nilai persaudaraan Nusantara. Campaign berisi Prolog + 8 Stage + Epilog dengan 9 arena 3D, pilihan pusaka Keris atau Karambit, mini-boss Jagabaya, dan final boss Kala Wisesa yang bertarung dalam 3 fase. Sistem combat memisahkan startup, active, dan recovery frame, lengkap dengan parry window, combo scaling, serta audio gamelan prosedural. Dibangun dengan Three.js tanpa backend dan mendukung keyboard, multi-touch, dan gamepad.',
    links: {
      play: 'https://lonux999-ping.github.io/WIRATAMA-Jawara-Nusantara-3D-Martial-Arts-Action-Game/',
      github: 'https://github.com/lonux999-ping'
    }
  },
  {
    id: 'neon-drift',
    title: 'Project: Neon Drift 88',
    genre: 'Arcade Racing',
    year: '2026',
    status: 'dev',
    thumbnail: null,
    screenshots: [],
    shortDesc: 'Balapan arcade retro berkecepatan tinggi dengan visual pseudo-3D ala konsol klasik. Masih dalam pengembangan aktif.',
    fullDesc:
      'Neon Drift 88 adalah proyek balapan arcade retro bertema 80-an dengan sensasi kecepatan ekstrem. Saat ini masih dalam tahap pengembangan aktif: prototipe rendering pseudo-3D, kendali arcade, dan musik chiptune sedang diuji. Follow perkembangan terbarunya di GitHub.',
    links: {
      play: '#',
      github: 'https://github.com/lonux999-ping'
    }
  }
];

export const filters = [
  { id: 'all', label: 'ALL GAMES' },
  { id: 'released', label: 'RELEASED' },
  { id: 'dev', label: 'IN DEV' }
];

export const statusLabel = {
  released: 'RELEASED',
  dev: 'IN DEV'
};