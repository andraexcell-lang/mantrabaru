# Panduan replika halaman (untuk agen penulis halaman)

## Tujuan
Membuat replika Next.js sehingga **subtree `<main>`** hasil SSR identik dengan capture HTML live:
1. **URUTAN atribut `class="…"`** harus sama persis (string per tag).
2. **URUTAN simpul teks** harus sama persis.
Isi `<svg>` (path) TIDAK dibandingkan; hanya atribut class pada `<svg>` dan simpul teks.

## Repo & cara kerja
- Root repo: `E:\GOOSE\mantra-riset` (Next.js 15 App Router, JSX, JS).
- Capture live: `docs/live-capture/<nama>.html` (mis. `dashboard__member__tutorial.html`).
- Skrip bantu (jalankan dari root repo, pakai `node`):
  - `node scripts/live/lihat-main.mjs <cap> [panjang]` → cetak isi `<main>` (tanpa `<svg>…</svg>`, spasi dirapikan).
  - `node scripts/live/potong-main.mjs <cap> <mulai> [akhir]` → substring mentah isi `<main>`.
  - `node scripts/live/svg-nama.mjs <cap>` → daftar nama lucide + class tiap `<svg>` berurutan di dalam `<main>`.

## Aturan kelas (class)
- Baca `src/lib/kelas.js` lebih dulu. Pakai ekspornya:
  - `BTN` = kelas tombol solid shadcn lengkap (tanpa ukuran). Tambahkan sufiks ukuran PERSIS dari live, mis.
    `className={`${BTN} h-11 px-5 py-2`}` atau urutan-peka live `px-5 py-2 h-9`.
  - `BTN_OUT` = tombol outline.
  - `LBL`, `INP`, `SEL` = label/input/select standar.
  - `KARTU` = `rounded-card border-kotak border-line bg-card shadow-soft`.
- Ikon: `import Ikon from '@/components/Ikon';`
  - `<Ikon nama="arrow-right" className="size-4" />` → `<svg class="lucide lucide-arrow-right size-4">`.
  - `className` default `"size-4"` (lihat `src/components/Ikon.jsx`). Bila live tak punya `size-*`, kirim `className=""`.
  - Semua nama ikon dikenali (ada fallback), jadi cukup pakai nama lucide yang benar dari `svg-nama.mjs`.
- Kelas/token yang tersedia: `rounded-card` (20px), `border-kotak` (border 1px), warna `surface card secondary muted muted-fg line line-kuat danger success accent ai sel sel-fg rail ring`, `brand-blue brand-dark brand-light brand-gold`, `font-heading font-serif`, `shadow-soft shadow-lift`. Semua sudah ada di `tailwind.config.js` — JANGAN ubah config.

## Aturan simpul teks (SANGAT PENTING)
Uji memisahkan simpul teks berdasarkan tag HTML. React SSR menyisipkan `<!-- -->` sebagai pemisah di antara ekspresi `{…}`.
- Jika live punya `<!-- -->` di tengah teks, replika harus memakai `{}` untuk memisahkannya.
- Contoh (dari live):
  - `<span>Langkah <!-- -->1</span>` → JSX `Langkah {1}`.
  - `?<!-- --> <a>` → JSX `?{' '}<a>` (spasi murni dibuang uji, aman).
  - `<b>2<!-- -->×24 jam</b>` → JSX `<b>{2}×24 jam</b>` (dua simpul: `2`, `×24 jam`).
  - `<span>0<!-- -->/<!-- -->2000<!-- --> huruf · min. <!-- -->20</span>` → JSX `{0}/{2000} huruf · min. {20}`.
- Jika live TIDAK punya `<!-- -->` (satu simpul teks utuh), tulis sebagai satu string literal.
- Simpul teks yang hanya berisi spasi di-`trim` lalu dibuang, jadi `{' '}` aman dipakai sebagai pemisah.

## Cara memastikan teks PERSIS
- Salin teks apa adanya dari capture, termasuk tanda `·`, `—`, `–`, `×`, dan entitas `&amp;` (→ `&`, tulis `&amp;` di JSX) dsb.
- Jangan menerjemahkan/memperbaiki teks. Ikuti live.

## Halaman contoh yang SUDAH LULUS uji (jadikan acuan gaya)
- `src/app/dashboard/member/karil/page.js`
- `src/app/dashboard/member/artikel-sinta/page.js`
- `src/app/dashboard/member/artikel-scopus/page.js`
- `src/app/dashboard/member/tuton/page.js` + `src/components/TutonLive.jsx`

## Larangan (file bersama)
JANGAN ubah file bersama: `src/lib/kelas.js`, `src/components/Ikon.jsx`, `tailwind.config.js`,
`src/app/globals.css`, `package.json`, dan semua file di `src/lib/`. Bila butuh perubahan di sana,
**laporkan saja** ke penanggung jawab; jangan edit sendiri.

Bila butuh komponen klien baru, buat file baru dengan nama unik (mis. `src/components/<NamaUnik>.jsx`) dan
`'use client'` di baris pertama. Jangan menimpa komponen milik tugas lain.

## Verifikasi mandiri (TANPA build/server)
- Bandingkan hasil tulisanmu dengan capture memakai `lihat-main.mjs` / `potong-main.mjs` / `svg-nama.mjs`.
- JANGAN menjalankan `npm run build`/`npm run start` (dipakai bersama).
- Perhatikan: nilai data (nama user, saldo kredit, dsb) harus diambil/ditulis agar sama dengan capture
  pada akun uji `dedibusro5@gmail.com`.

## Laporan tugas
Setelah selesai, laporkan singkat: daftar file yang dibuat/diubah, dan daftar permintaan
perubahan file bersama (bila ada).
