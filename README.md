# Scrapbook Birthday

Website kado ulang tahun interaktif berbasis web dengan konsep meja scrapbook digital. Dibuka lewat layar kunci PIN, lalu pengunjung bisa menjelajahi objek di atas meja—mulai dari buku scrapbook, digicam, pemutar kaset, kalender, sampai menemukan 9 kepingan puzzle tersembunyi untuk membuka pesan rahasia.

---

## Tech Stack

<p>
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Zustand-5-443E38?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
  <img src="https://img.shields.io/badge/Motion-15-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Motion" />
  <img src="https://img.shields.io/badge/GSAP-3-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP" />
  <img src="https://img.shields.io/badge/Howler.js-2-FF6B6B?style=for-the-badge&logo=webaudio&logoColor=white" alt="Howler.js" />
</p>

| Layer | Teknologi | Peran |
|-------|-----------|-------|
| UI & Framework | React 19 + TypeScript | Komponen interaktif dan type safety |
| Build Tool | Vite 8 (`base: './'`) | Dev server cepat dan bundle statis siap deploy |
| Styling | Tailwind CSS 4 (`@tailwindcss/vite`) | Utility styling + font lokal (`Fredoka`, `Gaegu`) |
| State | Zustand 5 | Menyimpan progres puzzle, toast, dan status mute |
| Animasi | Motion & GSAP | Transisi modal, interaksi meja, dan efek visual |
| Audio | Howler.js | Pemutaran efek suara dan loop kotak musik |
| Utilitas | Node (`qrcode`) & Python (`wave`/`math`) | Generator QR code dan sintesis ulang SFX `.wav` |

---

## Fitur Utama

- **Layar Kunci PIN & Deteksi Layar HP** — Input PIN 4 digit (klik tombol atau keyboard). Pengunjung di layar HP mendapat saran membuka versi laptop untuk pengalaman terbaik.
- **Meja Interaktif** — Adegan utama dengan objek klikabel (buku, digicam, pemutar musik, kalender, papan kepingan, kucing, kelinci, matcha, lampu, jendela).
- **Scrapbook Digital** — Buku interaktif berisi ucapan, daftar favorit, pencapaian, alasan, dan quest hari ulang tahun.
- **Digicam & Polaroid** — Galeri foto bergaya kamera digital dengan fitur zoom; salah satu foto menyimpan kepingan puzzle.
- **Pemutar Kaset & Spotify** — Kaset interaktif yang bisa dibalik ke sisi B, catatan lagu, dan dukungan embed playlist Spotify.
- **Puzzle 9 Kepingan** — Progres terkumpul otomatis tersimpan per browser. Saat semua kepingan terkumpul, papan di dinding membuka pesan rahasia.
- **Efek Suara & Toggle Mute** — Seluruh aksi punya SFX `.wav` yang dibuat secara prosedural dengan `scripts/sounds.py`, plus tombol mute di layar.
- **Generator QR Code** — Script CLI untuk mencetak QR code langsung menuju URL deploy (warna `#27506f`, 1200×1200px).

---

## Struktur Folder

```text
.
├── public/
│   ├── photos/          # Aset foto galeri (SVG placeholder / JPG / PNG)
│   └── sounds/          # Efek suara & loop kotak musik (.wav)
├── scripts/
│   ├── qr.js            # CLI generator QR code -> qr-untuk-gina.png
│   └── sounds.py        # Generator ulang seluruh file .wav prosedural
├── src/
│   ├── components/
│   │   ├── art.tsx      # Ilustrasi SVG kustom
│   │   ├── Book.tsx     # Scrapbook digital interaktif
│   │   ├── Camera.tsx   # Viewer digicam & zoom foto
│   │   ├── Desk.tsx     # Scene meja utama & interaksi objek
│   │   ├── Extras.tsx   # Kalender, papan puzzle, dan tray
│   │   ├── Music.tsx    # Pemutar kaset & playlist
│   │   ├── Polaroid.tsx # Komponen kartu polaroid
│   │   └── ui.tsx       # Modal, ikon kepingan, dan UI bersama
│   ├── lib/
│   │   ├── sound.ts     # Wrapper Howler.js & kontrol mute
│   │   └── store.ts     # Zustand store & TOTAL konstanta puzzle
│   ├── App.tsx          # Alur utama (phone → lock → desk) & toast
│   ├── config.ts        # Sumber tunggal konten, PIN, foto, dan playlist
│   ├── index.css        # Tema global & styling layout
│   └── main.tsx         # Entry point React
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js LTS >= 22**.

```bash
# Install dependensi
npm install

# Jalankan dev server (default: http://localhost:5173)
npm run dev

# Type-check & build produksi ke folder dist/
npm run build

# Preview hasil build lokal
npm run preview
```

### Script Tambahan

```bash
# Membuat QR code menuju URL deploy (hasil: qr-untuk-gina.png)
npm run qr -- https://alamat-web-kamu.com

# Membuat ulang seluruh file audio di public/sounds/
python scripts/sounds.py
```

---

## Kustomisasi Konten

Hampir seluruh isi website dikontrol dari satu file: **[`src/config.ts`](src/config.ts)** (cari komentar `✏️`).

- **Teks & PIN** — Ubah `nama`, `password`, `petunjukPassword`, `ucapan`, `tentangKamu`, `favorit`, `pencapaian`, `alasan`, `quest`, `penutup`, dan `pesanRahasia`.
- **Foto** — Taruh file gambar di `public/photos/` (lebar ideal ±1200px, konversi HEIC ke JPG dulu), lalu sesuaikan array `foto` di `src/config.ts`. Foto ke-5 menyimpan kepingan puzzle.
- **Playlist Spotify** — Salin link playlist publik lewat *Share → Copy link* lalu tempel ke `playlistSpotify`.
- **Tanggal Kalender** — Tanggal pengecoh di kalender bisa diubah langsung di `src/components/Extras.tsx`.
- **Audio** — Ganti file di `public/sounds/` dengan nama yang sama, atau sesuaikan sintesisnya di `scripts/sounds.py`.

---

## Deploy & Catatan Teknis

- **Static SPA** — `vite.config.ts` memakai `base: './'`, jadi folder hasil `npm run build` (`dist/`) bisa langsung di-deploy ke **Vercel**, **Netlify**, atau static hosting lain tanpa konfigurasi path tambahan.
- **Penyimpanan Lokal** — Progres puzzle tersimpan di sisi klien (per browser), jadi perangkat baru selalu mulai dari 0.
- **Keamanan PIN** — Layar kunci PIN bersifat *lightweight gate* di sisi frontend (bukan autentikasi server). Hindari menaruh foto atau data sensitif di `public/photos/`.
- **SEO & Privasi** — `index.html` menyertakan `<meta name="robots" content="noindex, nofollow" />` agar tidak diindeks mesin pencari.

<details>
<summary><strong>Kunci jawaban 9 kepingan puzzle (spoiler)</strong></summary>

1. **Kucing** — elus 3 kali
2. **Jendela** — klik kupu-kupu ungu
3. **Matcha** — minum sampai habis (3 klik)
4. **Kalender** — klik tanggal 14, lalu ambil kepingannya
5. **Kelinci** — peluk 2 kali
6. **Buku** — geser stiker kelinci di halaman *"Favoritmu (2)"*
7. **Digicam** — buka foto ke-5, lalu zoom
8. **Music player** — balik kaset ke sisi B
9. **Lampu** — matikan, lalu ambil kepingan yang bersinar

</details>
