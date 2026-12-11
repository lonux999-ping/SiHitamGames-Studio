/**
 * DATABASE PORTOFOLIO SIHITAMGAMES STUDIO
 * ------------------------------------------------------------------
 * Tambah game baru cukup menambah satu objek ke array `games`.
 * - `thumbnail`  : path relatif ke folder `public/` (tanpa titik depan).
 *                   Kalau kosong (null), kartu memakai placeholder CSS.
 * - `screenshots`: gallery di modal (maks. 4 gambar).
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
      play: 'https://github.com/lonux999-ping/WHO-AM-I-Horror-Quiz',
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