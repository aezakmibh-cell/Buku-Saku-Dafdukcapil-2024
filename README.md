# Buku Saku Dafduk Capil 2024 — Web Interaktif

Laman web interaktif berbasis Next.js 14 untuk *Buku Saku Pendaftaran Penduduk dan Pencatatan Sipil 2024* (terbitan Ditjen Dukcapil, revisi 19 Juni 2024). Menyajikan **188 tanya-jawab** dalam **24 subbab tematik**, dengan pencarian instan dan navigasi cepat.

## Cuplikan fitur

- **Pencarian instan**: indeks penuh terhadap pertanyaan dan jawaban, dengan highlight kata kunci dan cuplikan konteks.
- **Navigasi sidebar**: 24 subbab dari A (Identitas Penduduk) hingga X (Pencatatan Peristiwa Penting Orang Asing Tanpa Dokumen Keimigrasian).
- **Tautan dalam (deep link)**: setiap pertanyaan punya anchor `#q-X-NN` yang dapat disalin dan dibagikan.
- **Static-site**: semua halaman pre-rendered, no server. Cepat, hemat, mudah di-cache CDN.
- **Mobile-first**: drawer navigation, layout responsif, font yang nyaman dibaca di layar kecil.

## Stack teknologi

| Komponen | Versi |
|---|---|
| Next.js | 14.2.35 (App Router) |
| React | 18.3.x |
| TypeScript | 5.5.x |
| Tailwind CSS | 3.4.x |
| Typography | Fraunces (display) + IBM Plex Sans (body) |

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Untuk produksi:

```bash
npm run build
npm start
```

---

# Panduan Deploy ke Vercel

> **Catatan jujur:** saya (asisten AI yang membuat situs ini) **tidak bisa membuat tautan Vercel hidup untuk Anda** — deployment harus dilakukan dari akun Vercel Anda sendiri. Yang bisa saya berikan adalah panduan langkah demi langkah ini. Setelah Anda mengikutinya, Anda akan mendapatkan tautan resmi Vercel berformat `https://buku-saku-dafdukcapil.vercel.app/` atau serupa.

## Prasyarat

Sebelum mulai, siapkan dua hal berikut:

1. **Akun GitHub** (gratis di [github.com](https://github.com/signup)). Vercel akan menarik kode dari sini.
2. **Akun Vercel** (gratis di [vercel.com/signup](https://vercel.com/signup), bisa pakai akun GitHub Anda).

Tidak butuh kartu kredit. Tier gratis Vercel sudah cukup untuk situs ini.

## Langkah 1 — Unggah kode ke GitHub

Buka terminal di folder proyek (`buku-saku-dafdukcapil/`), lalu jalankan urutan perintah berikut:

```bash
# Inisialisasi git
git init
git add .
git commit -m "Initial: Buku Saku Dukcapil 2024 web app"
```

Setelah itu, buat repository baru di GitHub:

1. Buka [github.com/new](https://github.com/new).
2. Nama repository, misal: `buku-saku-dafdukcapil`.
3. Pilih **Public** atau **Private** (keduanya bisa di-deploy ke Vercel gratis).
4. **Jangan** centang opsi *Initialize this repository with a README* (sudah ada di lokal).
5. Klik **Create repository**.

GitHub akan menampilkan instruksi push. Salin dan jalankan dua perintah berikut (ganti `USERNAME` dengan nama akun GitHub Anda):

```bash
git remote add origin https://github.com/USERNAME/buku-saku-dafdukcapil.git
git branch -M main
git push -u origin main
```

Refresh halaman repository di GitHub — semua file proyek harus sudah terlihat.

## Langkah 2 — Hubungkan repository ke Vercel

1. Buka [vercel.com/new](https://vercel.com/new).
2. Login dengan akun GitHub Anda jika belum.
3. Pada layar **Import Git Repository**, Anda akan melihat daftar repository. Cari `buku-saku-dafdukcapil`, lalu klik **Import**. (Jika tidak muncul, klik **Adjust GitHub App Permissions** untuk memberikan Vercel akses ke repository tersebut.)
4. Vercel akan otomatis mendeteksi bahwa ini adalah project Next.js — Anda akan melihat:
   - **Framework Preset**: Next.js (otomatis)
   - **Build Command**: `next build` (otomatis)
   - **Output Directory**: `.next` (otomatis)
   - **Install Command**: `npm install` (otomatis)
5. **Tidak perlu mengubah apa pun.** Anda juga tidak perlu menyetel Environment Variables — proyek ini sepenuhnya statis tanpa rahasia.
6. (Opsional) Pada bagian **Project Name**, ubah nama jika ingin URL kustom. Misal: `buku-saku-dukcapil-2024` akan menghasilkan `https://buku-saku-dukcapil-2024.vercel.app/`.
7. Klik **Deploy**.

## Langkah 3 — Tunggu build selesai

Vercel akan menjalankan `npm install` lalu `npm run build`. Lama proses sekitar **40-90 detik**. Anda dapat memantau log secara real-time di layar deploy.

Saat berhasil, Anda akan melihat layar konfirmasi dengan animasi confetti dan tombol **Continue to Dashboard**. Klik tombol itu, lalu Anda akan melihat tautan publik proyek, biasanya berformat:

```
https://buku-saku-dafdukcapil-USERNAME.vercel.app
```

Klik tautan tersebut — situs Anda sudah live.

## Langkah 4 — (Opsional) Pasang domain kustom

Jika Anda punya domain sendiri:

1. Di dashboard Vercel proyek, buka tab **Settings** → **Domains**.
2. Masukkan domain Anda (misal `dukcapil.example.com`).
3. Vercel akan menampilkan dua atau tiga DNS record (A record dan/atau CNAME) yang harus Anda tambahkan ke panel DNS provider domain Anda.
4. Setelah DNS propagasi (biasanya 5-30 menit), Vercel akan otomatis menerbitkan sertifikat SSL.

## Pembaruan otomatis

Setiap kali Anda `git push` ke branch `main`, Vercel akan otomatis melakukan deploy ulang. Untuk uji coba sebelum publish, gunakan branch lain — Vercel akan membuat *preview deployment* dengan URL unik untuk tiap branch/PR.

## Pemecahan masalah

| Masalah | Solusi |
|---|---|
| Build gagal dengan error `Module not found` | Pastikan semua file pada repo sudah di-push. Cek `package.json` punya semua dependensi. |
| Halaman 404 setelah deploy | Cek apakah `next.config.js` punya konfigurasi yang membatasi routing. Tidak perlu untuk proyek ini. |
| Font tidak muncul (Fraunces/IBM Plex) | Browser butuh akses ke `fonts.googleapis.com`. Cek tidak ada Content Security Policy yang memblokir. |
| Pencarian tidak bekerja | Buka DevTools (F12) → Console. Lihat ada error JavaScript atau tidak. Pastikan JS aktif di browser. |
| URL terlalu panjang | Di **Settings** → **General**, ubah **Project Name** menjadi nama lebih pendek. |

## Struktur proyek

```
buku-saku-dafdukcapil/
├── app/
│   ├── layout.tsx           # Root layout (font, sidebar, footer)
│   ├── page.tsx             # Beranda (hero + search + chapter grid)
│   ├── globals.css          # Stylesheet global
│   ├── bab/[letter]/
│   │   └── page.tsx         # Halaman per-bab (dynamic route)
│   └── tentang/
│       └── page.tsx         # Halaman tentang & disclaimer
├── components/
│   ├── Sidebar.tsx          # Navigasi desktop
│   ├── MobileNav.tsx        # Navigasi mobile (top bar + drawer)
│   ├── QACard.tsx           # Kartu accordion Q&A
│   └── SearchInterface.tsx  # Komponen pencarian client-side
├── lib/
│   ├── data.ts              # Loader data + fungsi search
│   └── types.ts             # Definisi TypeScript
├── data/
│   └── chapters.json        # 188 Q&A terstruktur (~308 KB)
├── public/                  # Asset statis (favicon, dll)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Lisensi konten

Isi tanya-jawab pada situs ini berasal dari dokumen resmi Ditjen Dukcapil Kemendagri RI yang merupakan **dokumen publik**. Penyajian ulang dalam bentuk web ini ditujukan sebagai alat bantu navigasi non-resmi. Untuk keperluan hukum, selalu rujuk pada dokumen sumber asli.

## Cakupan dan keterbatasan

- **Cakupan**: 188 dari ~190 tanya-jawab pada Buku Saku resmi (~99%).
- **Beberapa pertanyaan** mungkin masih mengandung artefak ekstraksi karena tata letak PDF multikolom yang kompleks. Lihat halaman `/tentang` untuk daftar keterbatasan lengkap.
- **Bukan rujukan hukum resmi**. Selalu verifikasi dengan dokumen asli dan peraturan perundang-undangan yang berlaku saat ini.
