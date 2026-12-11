# SiHitamGames Studio — Company Profile

Website profil studio game indie **SiHitamGames Studio** dengan tema *Retro Pixel Art Modern*.
Proyek statis ini dibangun dengan **Vite + Vanilla JavaScript + HTML5 + CSS3** dan siap di-deploy ke **GitHub Pages**.

Studio berdiri sejak **2024**.

---

## Quick Start

```bash
cd sihitamgames-web
npm install
npm run dev
```

Buka `http://localhost:5173/` secara otomatis (atau sesuai yang tampil di terminal).

Folder `dist/` sudah hasil build produksi dan bisa langsung di-hosting (misalnya diunggah ke GitHub Pages) tanpa menjalankan build ulang.

Build produksi:

```bash
npm run build
```

Hasil akhir ada di folder `dist/`. Folder ini bisa langsung diunggah ke GitHub Pages / host statis apa pun.

Pratinjau build lokal:

```bash
npm run preview
```

---

## Struktur Folder

```
sihitamgames-web/
├── index.html                  # struktur halaman (navbar, hero, filter, modal, footer)
├── vite.config.js              # base: './' untuk GitHub Pages subpath
├── package.json
├── package-lock.json
├── assets/                     # aset statis (dev, build, dan root deploy)
│   ├── logo/
│   │   └── sihitam-logo.webp
│   └── games/
│       ├── who-am-i/
│       │   ├── poster.webp
│       │   ├── title-screen.webp
│       │   ├── corridor.webp
│       │   ├── middle-room.webp
│       │   ├── question-paper.webp
│       │   └── walkway.webp
│       ├── rempah/
│       │   ├── rempah-1.webp
│       │   ├── rempah-2.webp
│       │   └── rempah-3.webp
│       ├── beach-rash-quiz-kart/
│       │   ├── poster.webp
│       │   └── screenshot-1..3.webp
│       └── wiratama/
│           ├── poster.webp
│           ├── menu.webp
│           └── screenshot-1..9.webp
└── src/
    ├── main.js                 # render kartu, filter, modal, SFX
    ├── data/
    │   └── games.js            # DATABASE game (mudah diubah)
    ├── styles/
    │   └── main.css            # design system pixel + aset/responsif
    └── utils/
        └── sound.js            # sintesis suara 8-bit Web Audio API
├── .github/workflows/deploy.yml
└── dist/                       # hasil build siap hosting (npm run build)
```

---

## Menambah / Mengubah Game

Semua data game ada di **`src/data/games.js`** — jangan sentuh HTML/CSS.

Contoh menambah game:

```js
{
  id: 'my-game',
  title: 'My Game — Subtitle',
  genre: 'Platformer / 2D Pixel Art',
  year: '2025',
  status: 'released',          // 'released' atau 'dev'
  thumbnail: 'assets/games/my-game/thumbnail.webp',
  screenshots: [
    'assets/games/my-game/screenshot-1.webp',
    'assets/games/my-game/screenshot-2.webp'
  ],
  shortDesc: 'Deskripsi singkat untuk kartu (1–2 baris).',
  fullDesc: 'Deskripsi lengkap untuk modal.',
  links: {
    play: 'https://itch.io/my-game',       // bisa "#" kalau belum ada
    github: 'https://github.com/username/repo'
  }
}
```

Langkah:

1. Simpan gambar ke `assets/games/<id>/` (webp/png/jpg, disarankan webp agar ringan).
2. Tambahkan objek game ke array `games` di `src/data/games.js`.
3. Jalankan `npm run dev` untuk cek, lalu `npm run build`.
4. Filter otomatis mendeteksi `status`: `released` → badge hijau, `dev` → badge merah.

Aturan path:

- Path di `games.js` **relatif ke root proyek**, tanpa slash di depan (mis. `assets/...`).
- Jangan pakai `/assets/...` absolut — akan rusak saat hosting di subpath GitHub Pages.
- `thumbnail` bisa `null` untuk memakai placeholder CSS (bergaya pixel).

---

## Fitur

- **Navbar HUD** dengan logo, navigasi, dan toggle SFX.
- **Hero** dengan logo studio, badge `EST. 2024`, dan CTA arcade.
- **Game archive** berbasis data, filter `ALL / RELEASED / IN DEV`, kartu bergaya cartridge.
- **Modal detail RPG** dengan galeri screenshot, deskripsi, tombol PLAY NOW, dan GitHub.
- **Web Audio API**: efek hover/click 8-bit tanpa file audio, tombol SFX ON/OFF.
- **Profil developer** dengan info mahasiswa semester akhir, indie game developer, dan sosial media IG / Threads / TikTok `@unissinformatika_23`.
- **Responsif** di mobile (360px), tablet (768px), dan desktop (1440px).
- Semua gambar memakai `image-rendering: pixelated`.

---

## Deploy ke GitHub Pages

### Opsi 1 — GitHub Actions (direkomendasikan)

1. Push proyek ini ke repository GitHub (mis. `sihitamgames-web`).
2. Buka **Settings → Pages → Source** pilih **GitHub Actions**.
3. Push ke branch `main` (atau jalankan workflow manual dari tab **Actions**).
4. Workflow `.github/workflows/deploy.yml` akan membangun `dist/` dan mendeploy otomatis.
5. Situs live di `https://<user>.github.io/<repo>/`.

> Catatan: letakkan isi folder ini di **root repository** (bukan di dalam subfolder) agar `npm ci`, folder `dist/`, dan workflow cocok.

### Opsi 2 — Branch deploy statis

1. Build: `npm run build`.
2. Unggah isi folder `dist/` ke branch `gh-pages` (atau root repo bila repo bernama `sihitamgames-studio`).
3. **Settings → Pages** pilih branch/folder tujuan.
4. Tunggu deployment selesai.

---

## Mengubah Link Sosial / GitHub

Link GitHub di halaman ini memakai akun `lonux999-ping`:

- Footer: `https://github.com/lonux999-ping`
- REREMPAH → `https://github.com/lonux999-ping`

Tombol **PLAY NOW** mengarah langsung ke game yang sudah live:

- WHO AM I? → `https://lonux999-ping.github.io/WHO-AM-I-Horror-Quiz/`
- Beach Rash Quiz Kart → `https://lonux999-ping.github.io/Beach-Rush-Quiz-Kart/`
- WIRATAMA: Jawara Nusantara → `https://lonux999-ping.github.io/WIRATAMA-Jawara-Nusantara-3D-Martial-Arts-Action-Game/`

Sosial media developer memakai handle `@unissinformatika_23`:

- Instagram: `https://www.instagram.com/unissinformatika_23`
- Threads: `https://www.threads.net/@unissinformatika_23`
- TikTok: `https://www.tiktok.com/@unissinformatika_23`

Semua tautan tersebut ada di footer dan di kartu profil developer pada section `#about` di `index.html`.

---

## Catatan Aset

Seluruh aset visual (logo, poster, dan screenshot) berada di `assets/` dengan nama file bersih (tanpa spasi) agar aman untuk URL. Format **WebP** dipakai untuk menjaga ukuran ringan; browser modern mendukung WebP.

Folder `assets/` sengaja diletakkan di root agar halaman tetap berfungsi ketika GitHub Pages men-deploy langsung dari root repository. Saat `npm run build`, aset disalin ke `dist/assets/` oleh konfigurasi Vite.

Jika menambahkan game baru, tempatkan asetnya di `assets/games/<id>/` dan perbarui `games.js`.

---

## Keterbatasan

- Tidak ada backend, database, atau pembayaran; semuanya statis.
- Tombol PLAY NOW untuk game tanpa URL langsung akan disembunyikan (modal hanya menampilkan GITHUB dan CLOSE).
- Aset 3D/sound game tidak disematkan di situs profil; ini halaman company profile, bukan platform bermain.