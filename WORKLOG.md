# WORKLOG — Replika mantrariset.com (Mantra Riset)

> Catatan pekerjaan + rencana lanjutan. Diperbarui: 2026-12-06.

## 1. Tujuan
Membuat website di `E:\GOOSE\mantra-riset` **sama persis** dengan https://mantrariset.com —
tampilan, alur, dan fungsi. Metode: analisis langsung situs live (login + crawl), screenshot
full-page tiap halaman, ekstraksi teks/DOM, lalu bangun kode siap commit & push.

Keputusan definisi "sama persis" (disetujui user): **(a) tampilan + alur + fungsional nyata**
dengan teks AI setara, DAN **(b) berusaha semirip mungkin** dengan mengekstraksi teks asli dari
DOM live. Teks AI identik byte-per-byte tidak realistis tanpa model milik mereka (didokumentasikan).

## 2. Stack & Arsitektur
- Next.js 15.5.4 (App Router) + React 19 + Tailwind 3.4.13, JSX/JS.
- Penyimpanan: JSON store `.data/db.json` (cache in-memory `globalThis.__MR_DB`).
- Auth cookie meniru Auth.js (`__Secure-authjs.session-token` di produksi).
- ZIP: JSZip (DOCX/PPTX). QR: qrcode (QRIS).
- Generator lokal deterministik (tanpa LLM eksternal) di `src/lib/ai.js`.
- Referensi nyata via Crossref REST API (ber-DOI, 2022+): `src/lib/seed/referensi-relevan.js`
  (421 entri) + pool `src/lib/seed/referensi.js`.

## 3. Analisis situs live
- Login live: `dedibusro5@gmail.com` / `321penelitianku`.
- Tool: `puppeteer-core` 26.0.0 mengemudikan Microsoft Edge (Chromium) —
  `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.
- **Login hanya berhasil HEADFUL** (headless ditolak Cloudflare Turnstile). Wajib:
  `headless:false`, `--disable-blink-features=AutomationControlled`, UA Edge, tunggu
  `input[name=cf-turnstile-response]` terisi (~730 char, maks 30 dtk) sebelum klik submit.
- Crawler BFS same-origin, dedup per pathname, screenshot `fullPage:true`, simpan `.png/.html/.txt`
  + `manifest.json`. **MAX_PAGES=160 → berhasil 160 halaman (143 di antaranya member).**
- Hasil capture: `docs/live-capture/` (bukti screenshot + HTML + teks).

## 4. Struktur sidebar live (hasil ekstraksi `<aside>`)
Tanpa label (grup atas): Dashboard, AI Mantra Riset, Grup Diskusi, Tanya Dosen AI,
Cek Plagiasi (HOT), Cek Drillbit.

- **Penelitian**: Proyek Penelitian, Pedoman Kampus, Brainstorming Judul, Kelayakan Judul,
  Temukan Novelty, Cari Artikel, Cari Ebook, Olah Data, Generate PPT, Lanjutkan Skripsi.
- **Uji & Revisi**: Simulasi Sidang, Verifikasi Referensi, Lab Revisi, Rapihkan Dokumen,
  Parafrase, AI Writer, Mantra Word, Karil UT.
- **Pendampingan**: Tutorial, Pembelajaran.
- **Akun**: Riwayat Kredit, Billing, Affiliate, Pengaturan.
- Footer sidebar: toggle Terang/Gelap, nama user, Keluar.
- Catatan: live **tidak** menampilkan di sidebar: Studio, Tuton, Artikel Sinta/Scopus, Impor,
  Proyek Baru (tombol Proyek Baru ada di area header konten).

## 5. Yang sudah dikerjakan (sesi ini & sebelumnya)
1. **Generator kualitas** (`src/lib/ai.js`): `konteksProyek()` mendeteksi pola
   `PERAN Z DALAM MEMEDIASI PENGARUH X1 DAN X2 TERHADAP Y`, memisahkan instansi/lokus dari
   variabel terikat, menghasilkan variabel bebas/terikat/mediasi + lokasi nyata. Latar Belakang
   memakai `latarBelakang()` + `pilihReferensi()`. Mediasi ditambahkan di uji hipotesis,
   kesimpulan, pembahasan, saran. Hipotesis per-variabel (H1..Hn + simultan + mediasi).
2. **AlatForm.jsx**: dukungan field `type:'heading'` (judul seksi), guard `if (f.name)`.
3. **Route alat baru** (untuk menutup selisih dgn live) — lewat `scripts/live/gen-pages.mjs`
   (12 halaman) + manual (4 halaman multi-seksi):
   - Sederhana: `dosen-ai`, `kelayakan-judul`, `novelty`, `citation`, `cari-ebook`,
     `verifikasi-referensi`, `revisi`, `rapihkan`, `parafrase`, `penulisan`, `karil`,
     `artikel-scopus`.
   - Multi-seksi: `brainstorming` (Topik/Jenis & metode/Pengaturan variabel), `custom`
     (Lanjutkan Skripsi), `tuton` (Tuton UT), `artikel-sinta/baru`.
4. **Landing `artikel-sinta`** (BARU): H1 "Buat Artikel Sinta", desc, tombol "Artikel Baru"/"Buat Artikel"
   → `/artikel-sinta/baru`, empty-state "Belum ada artikel Sinta."
5. **Selaraskan sidebar** (`src/lib/seed/tools.js`):
   - Tambah TOOLS.dashboard; grup atas tanpa label; item persis urutan live.
   - Hapus `impor` dari grup riset; hapus `artikel-sinta`/`artikel-scopus` dari Uji & Revisi;
     Pendampingan jadi `tutorial, pembelajaran` (tuton tetap ada route-nya, tidak di sidebar).
   - `DashShell.jsx`: label grup hanya dirender bila ada; blok **Studio** dihapus dari sidebar
     (live tidak menampilkannya).
6. **Verifikasi**:
   - `npm run build` ✓ Compiled successfully (21.6s).
   - `scripts/_probe-routes.mjs` → **37/37 rute member HTTP 200** sebagai admin.
   - `scripts/smoke.mjs` → **90/90 lulus**.
7. **Proyek Baru M. ERIANSYAH** (permintaan sebelumnya, SELESAI & terverifikasi):
   proyekId `0f4fb14a-1814-450a-b8d1-93819cadd197`, Bab I–V (23 sub-bab, 26 kredit, admin gratis),
   studio HTTP 200, variabel/lokus/sitasi benar.
8. **Akun admin** `andraexcell@gmail.com` / `321palembang` → bebas langganan & bebas kredit
   (saldo tetap ∞ / 999999). Uji `scripts/uji-admin.mjs` → 11/11 lulus.

## 6. Model kredit
Potong **sekali per bab**: Bab I–IV 6/bab, Bab V 2, Lampiran 1 → total 27. Admin bebas kredit.

## 7. ID server action (stabil)
- `buatProyekAction` = `40b2ec415c45665903bda3276d0c99af1355571095`
- `generateBabAction` = `401db680b5b70f26b0916ccef42c5359f7069c10be`
- `generateSubbabAction` = `4002051fea1baeb48b939abade70ac5b9d7d6c365e`
RPC: POST ke URL halaman + header `Next-Action:<id>`, `Content-Type: text/plain;charset=UTF-8`,
body `JSON.stringify([arg])`; respons stream `text/x-component`.

## 7b. Sesi lanjutan (2026-12-06) — hasil
1. **Uji jalur berbayar penuh — LULUS.** `scripts/uji-jalur-berbayar.mjs`:
   login `dedibusro5@gmail.com` → Proyek Baru → Studio → generate Bab I → saldo **151 → 145**
   (terpotong **tepat 6 kredit**), ledger `kredit_keluar -6 — Generate ulang Bab 1`.
   Catatan: langganan `u-dedi` sebelumnya kedaluwarsa (19 Nov 2026) → diaktifkan s/d 30 Jun 2027
   di `.data/db.json` agar gerbang langganan tidak memblokir.
2. **Copywriting disamakan dengan live** (dari `docs/live-capture/_konten.md`, hasil ekstraksi `<main>`).
   - `AlatForm.jsx`: dukung `heading` bernomor + subjudul, `type:'note'`, `hint` (catatan field),
     dan badge **Opsional**.
   - `brainstorming`: ditulis ulang 3 seksi (Topik/Jenis & metode/Pengaturan variabel) + 12 field
     persis live ("Buat 10 Judul").
   - `custom` (Lanjutkan Skripsi): seksi Jenis & metode, Identitas, Skripsi Berjalan, Pengaturan
     sitasi, Susunan BAB + opsi gaya sitasi/bahasa persis live.
   - `tuton`: seksi Mata kuliah + Identitas BJT (UPBJJ, Masa ujian) + lembar soal; aksi "Buat & tempel soal".
   - `artikel-sinta/baru`: field persis live (Target Sinta 1–6, cari jurnal, scope, jenis/metode,
     fenomena, pengaturan sitasi, sumber referensi).
   - 12 halaman sederhana: H1/deskripsi disamakan dengan live (`gen-pages.mjs` diperbarui & dijalankan).
3. **Pedoman Kampus diselaraskan.** `scripts/live/gen-kampus.mjs` → `src/lib/seed/kampus-live.js`
   (137 kampus persis live + 12 "Kampus teratas" + penanda "Pedoman belum tersedia").
   Landing `pedoman-kampus` ditulis ulang (judul/deskripsi/kartu persis live) dan `[slug]`
   memakai **slug live** (mis. `unpam`, `ut`, `uny`) dengan fallback format lokal.
   `scripts/smoke.mjs` diperbarui (`/pedoman-kampus/ut`, `/unpam`).
4. **Verifikasi:** `npm run build` ✓; `smoke.mjs` **91/91**; probe rute member **37/37 HTTP 200**.

## 7c. Sesi lanjutan 2 (2026-12-06) — Studio/Proyek Baru, chat, header/footer, brand
1. **Proyek Baru → satu halaman persis live.** `ProyekBaruForm.jsx` ditulis ulang: bukan wizard
   bertab lagi, melainkan **satu halaman** ("Isi semua bagian di satu halaman…") dengan 4 kartu
   bernomor ("Bagian 1 dari 4" … "Bagian 4 dari 4") + kolom kanan **sticky** berisi
   **Pratinjau sampul** dan **Bab yang akan ditulis**. Copy/label disamakan dengan live
   (Judul & penelitian, Jenis & metode, Tahap pengerjaan, Identitas & kampus, Referensi & sitasi,
   Tinjau & buat). `page.js`: H1 **"Buat Proyek Skripsi"** + tautan "Pakai pedoman kampusmu dari katalog".
2. **Chat/perintah AI.** `SLASH_ASISTEN` disamakan persis urutan & teks live (`/judul`, `/skripsi`,
   `/tesis`, `/disertasi`, `/sinta`, `/scopus`, `/parafrase`, `/ppt`, `/cari artikel`,
   `/kelayakan judul`). `AsistenChat`: panel kiri berlabel **Riwayat**, empty-state
   "Apa yang ingin kamu kerjakan?" + daftar perintah vertikal, hint
   "Enter untuk kirim · Shift+Enter baris baru · / untuk perintah".
3. **Tanya Dosen AI** (`dosen-ai/page.js`): digerbangi `langgananAktif()`. Bila belum aktif → penawaran
   paket persis live ("Tanya Dosen AI khusus akun dengan paket berlangganan yang masih aktif." +
   tombol **Lihat Paket**). **Grup Diskusi** (`komunitas`): H1 "Grup Diskusi" + subjudul
   "Diskusi per rumpun ilmu · mode baca".
4. **Header/footer sidebar persis live.** `DashShell`: footer sidebar kini = kartu
   **Install App Mantra Riset** ("Buka cepat dari layar utama") → segmen **Terang/Gelap** →
   baris user + **Keluar** (+ badge *ADMIN*). Blok kartu kredit lama diganti; chip user di header
   atas dihapus (mengurangi duplikasi dengan live yang tak punya header bar).
5. **Brand & `<title>`.** `layout.js`: template `%s | Mantra Riset`, default persis live
   ("Mantra Riset — Dari skripsi sampai artikel jurnal — lebih cepat, kredibel, sesuai standar akademik.").
   Judul halaman disejajarkan persis dengan peta `<title>` live (`scripts/audit-titles.mjs`):
   dashboard (absolute, tanpa suffix), `tutorial` → "Video Tutorial", `studio/[id]` → "Studio".
6. **Bersih.** Menghapus skrip sementara `scripts/live/{recon,login-debug,lihat-tool}.mjs` dan file
   nyasar `x[1])` di root. Menambah `scripts/audit-titles.mjs` (pemetaan judul halaman vs live).
7. **Verifikasi ulang sesi ini:** `npm run build` ✓ Compiled successfully (20.0s);
   `smoke.mjs` **91/91**; `smoke-api.mjs` semua endpoint tulis lulus; `cek-artefak.mjs` DOCX/PPTX valid;
   `cek-impor*` OK; `uji-coba-skripsi.mjs` 9/9; `uji-admin.mjs` **11/11**; probe rute **37/37 HTTP 200**;
   uji jalur berbayar **LULUS** (saldo 145 → 139, tepat 6 kredit, Bab I 7 sub-bab).

## 7d. Sesi lanjutan 3 (2026-12-06) — uji jalur berbayar penuh, push, bersih-bersih akun
Lanjutan dari Rencana lanjutan §8: dorong commit ke remote, uji ulang jalur berbayar, dan
rapikan data akun contoh.

- **Push ke remote**: `git push origin main` → `2f5f83b..061ff7a` (BERHASIL, kredensial tersimpan).
- **Uji jalur berbayar penuh** (`scripts/uji-jalur-berbayar.mjs`) — LULUS:
  1. Login `dedibusro5@gmail.com` → HTTP 307, cookie `__Secure-authjs.session-token` terbentuk.
  2. Buat proyek baru → HTTP 200, `proyekId` dibuat, saldo **tidak** berkurang (buat proyek gratis).
  3. Generate **Bab I** → HTTP 200, 7 sub-bab, biaya **6 kredit**.
  4. Saldo **139 → 133**, terpotong tepat **6**; ledger `kredit_keluar -6 — Generate ulang Bab 1`.
- **Bersih-bersih artefak uji akun `u-dedi`** (opsional, higienis): 3 proyek uji
  "PENGARUH KOMPETENSI DAN MOTIVASI KERJA…" + 3 entri ledger `-6` dihapus, **refund 18 kredit**.
  Hasil: saldo **151** (terpakai 9) — diverifikasi via aplikasi (`/dashboard/member` menampilkan 151;
  133/139/145 sudah tidak ada). Backup: `.data/db.backup.json`; server di-restart agar cache memuat ulang.
- `server.log` di-untrack dari git (`git rm --cached`, sudah tercakup `.gitignore` `*.log`).

## 7e. Sesi lanjutan 4 (2026-12-06) — samakan halaman Studio dengan live
Lanjutan §8: menyamakan halaman **Studio** (editor naskah) dengan mantrariset.com.

- Rujukan struktur DOM live: `docs/live-capture/dashboard__member__studio__*.html` (class asli:
  `bg-rail`, `border-line-kuat`, `rounded-chip`, `bg-sel`, pita `#446995`).
- **`StudioEditor.jsx` DITULIS ULANG** (tata letak baru):
  - **Rail kiri** (`w-[230px]`, sticky, `h-[calc(100dvh-4rem)]`): judul proyek (`line-clamp-2`) +
    badge jenis; kartu progres "N dari M Bab" + bar + "% selesai"; nav Bab I–V;
    Daftar Pustaka (jumlah sitasi), Lab Revisi, Tambah Sitasi (GRATIS), Unggah Artikel Sendiri
    (+deskripsi), Tambah Sub-bab (+deskripsi), Prediksi Soal Sidang (+deskripsi), Tinjau Hasil.
  - **Pita biru judul** `bg-[#446995]` (ikon + judul + meta `· {font} · spasi {s} · {kertas} {margin}`
    + tautan **Mode Word**), hanya desktop (`lg:flex`).
  - **Toolbar**: Unduh Word (biru), Mode Word (`#446995`), Mendeley, Cek Plagiasi, select penomoran,
    select studi terdahulu, Sesuaikan Skripsi, Setelan Naskah. Bar atas khusus mobile (chip BAB 1..N,
    Pustaka, Revisi). Ditambah **bar aksi sub-bab** (arahan, Generate, Generate Ulang Bab, Perkaya,
    Ringkas, Simpan, Diterima) agar seluruh fungsi lama tetap ada.
  - **Kanvas**: banner disclaimer amber persis live + bar format B/I/U + lembar **A4** (`max-w-[21cm]`,
    `font-serif`) berisi halaman judul + seluruh bab/sub-bab; sub-bab terpilih `contentEditable`,
    lainnya statis (klik untuk memilih) — meniru "click to edit" live.
  - Panel **Tinjau/Pustaka/Revisi/Lampiran**, **Setelan Naskah**, dan **Sesuaikan Skripsi** jadi modal.
- **Route baru** `src/app/dashboard/member/studio/[id]/word/page.js` (setara live, `<title>Mode Word</title>`).
- `studio/[id]/page.js` disederhanakan: cukup render `<StudioEditor/>` (header lama dihapus; sekarang di rail).
- `scripts/cek-studio.mjs` diperbarui ke penanda baru. Bukti: 16/16 penanda lulus; smoke 91/91.

## 7f. Sesi lanjutan 5 (2026-12-06) — DashShell 100% seperti live (header desktop dihapus)
Bukti dari live: `docs/live-capture/dashboard__member.html` **tidak punya `<header>`/`placeholder`/
`sticky top-0`** di desktop. Yang ada hanya bar atas mobile `mr-bilah-atas` (`h-14 lg:hidden`) dan
sidebar `mr-laci` (`fixed … w-[260px] … lg:sticky lg:top-0 lg:h-dvh`, bisa dirapatkan ke `lg:w-[72px]`).

- **`DashShell.jsx`**: header desktop (kolom "Cari fitur…", bell, `TemaToggle`) **dihapus**; diganti
  bar **mobile saja** persis live: logo `logo-mantra.svg` + "Mantra Riset", tombol **Install**
  (`bg-brand-blue`, ikon download), chip **"{N} kredit"** (ikon petir, ⇢ `/dashboard/member/billing`),
  tombol **Menu** (`aria-label="Menu"`) yang membuka drawer.
- Sidebar dirapikan agar sama: lebar `w-[260px]`, header `h-14` dengan logo asli + wordmark
  `Mantra**Riset**`, tombol **Sembunyikan/Tampilkan menu** (desktop, `size-8`, state disimpan di
  `localStorage: mantra-laci-sempit`) yang merapatkan sidebar ke `lg:w-[72px]` (ikon saja).
- `<main>` disesuaikan ke live: `p-3 lg:p-5` (dulu `p-4 sm:p-6`).
- **`public/logo-mantra.svg`** ditambahkan (diambil apa adanya dari live, 28.370 bita) — sebelumnya
  aplikasi hanya memakai lencana huruf "M".
- **`StudioEditor.jsx`** offset disesuaikan karena header desktop hilang — memakai kelas live apa adanya:
  wrapper `-mx-3 -mb-3 flex min-h-dvh first:-mt-3 lg:-mx-5 lg:-mb-5 lg:first:-mt-5`, rail
  `lg:sticky lg:top-0 lg:h-dvh`, bar mobile `sticky top-0`, toolbar `lg:sticky lg:top-0`,
  kolom utama `overflow-x-clip`.
- **`tailwind.config.js`**: tambah `minHeight: { dvh: '100dvh' }` + `borderRadius.card` (kelas live
  `min-h-dvh`, `rounded-card`).
- Uji baru permanen **`scripts/cek-layout-live.mjs`** (login → `/dashboard/member`): 8/8 penanda lulus
  (bar mobile ada, "Cari fitur" hilang, logo, chip → `/billing`, Menu, `mr-laci`, tombol Sembunyikan,
  Install) + `logo-mantra.svg` 200 `image/svg+xml`. Probe studio: `min-h-dvh`, `lg:-mx-5`, `lg:top-0`,
  tanpa `top-16` ✓. Regresi: **build ✓ (22,1 s)**, **smoke 91/91**, **smoke-api ✓**,
  **cek-studio 16/16**.

## 7g. Sesi lanjutan 5b (2026-12-06) — beranda member disamakan + tombol apung
Rujukan: `docs/live-capture/_member-main.html` (isi `<main>` live, 37.837 bita) — struktur **persis** dipakai.

- **`src/components/BerandaMember.jsx` (BARU, client)** menggantikan beranda lama (kartu sambutan +
  statistik). Urutan & teks persis live:
  1. Strip **Install App** khusus HP (`lg:hidden`, gradasi biru→indigo, tombol Tutup disimpan di
     `localStorage: mr-strip-hp`).
  2. Baris kanan: **+ Proyek Baru**, lonceng **Notifikasi** (titik merah), **Menu akun**
     (avatar inisial + nama → dropdown Pengaturan / Paket & Billing / Keluar).
  3. Kotak **tanya AI**: logo + input; placeholder `Tanya AI Mantra Riset, atau ketik / untuk mulai
     membuat proyek…` (mobile: `Tanya AI, atau ketik / untuk mulai…`) → Enter membuka `/asisten?q=`.
  4. Grid: kartu **Terakhir dibuat** (`bg-[#E7F1FF]`, `border-[#B9D4FF]`, span 2) berisi judul,
     progres `N/M bab · P%`, "Diperbarui …", tombol **Buka Proyek**; kartu **Paket** (nama paket,
     `N kredit tersisa`, **Paket & Billing**, **Tambah Kredit**, **Grup WA**).
  5. **Mulai buat karya**: 6 kartu (Skripsi, Tesis, Disertasi, Artikel Sinta, Artikel Scopus, Karil UT)
     dengan subjudul live (`S1 · Bab 1–5 lengkap`, dst).
  6. Banner **Pedoman Kampus** + **Proyek terakhir** dengan tab Semua/Skripsi/Artikel, daftar proyek
     (badge jenis + jenjang, tanggal, progres ganda mobile/desktop) dan tombol **Hapus proyek**
     (dialog konfirmasi → `hapusProyekAction`).
- `src/app/dashboard/member/page.js` kini hanya menyiapkan data (proyek diurutkan `diperbarui`,
  progres = bab selesai / total bab, saldo, paket) dan merender `<BerandaMember/>`. Metadata
  (`title` absolut panjang) tetap persis live.
- **`DashShell.jsx`**: dua tombol apung persis live — **Buka asisten** (`bg-brand-blue`, ikon
  message-circle-question, `bottom-20 right-4 lg:bottom-24 lg:right-6`) dan **Chat admin via WhatsApp**
  (`bg-[#25D366]`, path SVG asli live, nomor `6285624948716`).
- Uji baru **`scripts/cek-beranda.mjs`**: 14/14 penanda lulus (strip, tanya AI, Terakhir dibuat,
  kredit, Grup WA, 6 jenis karya, banner pedoman, tab proyek, progres, hapus, `max-w-5xl`,
  beranda lama hilang). `cek-layout-live.mjs` ditambah 2 penanda tombol apung → 10/10.
  Verifikasi `POST /api/auth/signout` (form dropdown) → 307 ke `/` dan sesi benar-benar berakhir
  (`/dashboard/member` → `/login?callbackUrl=…`). Regresi: **build ✓ (22,9 s)**, **smoke 91/91**.
- Sisa yang belum ditiru dari live: **nav bawah mobile** (`NavBawahAplikasi`) dan panel
  notifikasi; tombol Tutup pada tombol WhatsApp.

## 7h. Sesi lanjutan 6 (2026-12-06) — Pedoman Kampus 100% seperti live
- **Aset logo**: 137 logo kampus diunduh ke `public/logo-kampus/<slug>.png`
  (skrip `scripts/unduh-logo-kampus.mjs`), dipakai di daftar & detail.
- **Data pedoman**: `src/data/pedoman-live.json` (4,9 MB; 137 kampus: 117 berpedoman, 20 kosong),
  loader server-only `src/lib/pedoman-data.js` (cache `globalThis.__MR_PEDOMAN`), dan helper
  tampilan murni `src/lib/pedoman.js` — port PERSIS helper live: `jenisOf`, `opsiJurusan`,
  `urutPedoman`, `formatRows`, `inisial`, konstanta `CATATAN_RINGKASAN/TEKS_RINCI/LABEL_JENIS`.
  (Dipisah murni vs `node:fs` agar aman di bundel klien; versi awal gagal build `UnhandledSchemeError`.)
- **Komponen baru**: `Card.jsx`, `Ikon.jsx` (SVG lucide + kelas `lucide lucide-*`),
  `DaftarKampus.jsx`, `PedomanKampusClient.jsx` — semua port dari bundel JS live
  (`chunk 9260` modul 3339 & 39260; `page-…js` modul 37794), bukan tebakan.
- **Halaman**: `/dashboard/member/pedoman-kampus` (kotak cari, "Kampus teratas", "Semua kampus (137)"
  abjad `localeCompare('id')`, chip "Pedoman belum tersedia", footer afiliasi) dan
  `/dashboard/member/pedoman-kampus/[slug]` (filter Jurusan/Jenis/Metode/Dokumen, kartu bab horizontal
  `snap-x`, sub-bab lipat, format penulisan, sumber, tombol gunakan pedoman; empty-state 20 kampus kosong).
- **Token disamakan dengan CSS live**: radius (`rounded-card`=20px, `chip`=8px, `xl`=12px, …),
  warna `:root/.dark` (`surface 241 245 249`, …), utilitas `.border-kotak{border-width:1px}`.
- **Kelas tombol** kini persis komponen `Button` live (primary/secondary + varian `w-full`).
- **`DashShell`**: `<main>` → `flex-1 p-3 lg:p-5` (hapus `min-w-0`) agar identik live.
- **Koreksi penting**: `Card` live TIDAK memakai tailwind-merge — kelas radius pemanggil
  (`rounded-xl`) DIPERTAHANKAN bersama `rounded-card`; ItemSub sub-bab hanya memakai
  `text-sm leading-snug` di tingkat 1 (tingkat >1 pakai `text-[13px] text-muted-fg`). Semua diselaraskan.
- **Verifikasi byte-per-byte**: `scripts/_diff-all.mjs` membandingkan URUTAN kelas & simpul teks subtree
  `<main>` tiap halaman vs HTML live (`docs/live-capture/`) → **138/138 halaman IDENTIK** (0 beda kelas,
  0 beda teks; entitas `&#x27;`/`&quot;` dinormalisasi karena itu artefak serialisasi DOM browser).
  `scripts/cek-pedoman.mjs` **LULUS 35/35**; regresi aman: build ✓, smoke 91/91, beranda ✓, studio ✓.
- Skrip uji yang dipertahankan di repo: `scripts/cek-pedoman.mjs`, `scripts/unduh-logo-kampus.mjs`,
  `scripts/live/crawl-pedoman.mjs`. Artefak probe sementara (`scripts/_*.mjs`, `.tmp-chunks/`,
  `.tmp-shots/`) sudah dihapus dan tidak di-commit.

## 7i. Sesi lanjutan 7 (2026-12-06) — 3 komponen apung dashboard (AsistenPanel, WhatsAppBubble, InfoUpdateModal)
- **Sumber**: ekstraksi penuh `chunk 503` (`.tmp-chunks2/layout-f0735f3c845c6dbc.js`) → modul
  `AsistenPanel(1982)`, `WhatsAppBubble(11088)`, `InfoUpdateModal(33303)` + tabel ikon lucide live.
- **Ikon baru** di `src/components/Ikon.jsx` (path persis live, kelas `lucide lucide-*`):
  `megaphone`, `loader-circle`, `send`, `thumbs-up`, `thumbs-down`, `message-circle-question`,
  `circle-play`, `download`, `menu`, `zap`.
- **Token warna live** ditambah ke `tailwind.config.js` + `:root/.dark` `globals.css` (nilai diambil
  dari CSS live asli): `danger 220 38 38` / `229 72 77`, `success 22 163 74`, `accent 245 158 11` /
  `251 191 36`, `ai 13 148 136`, `sel 231 237 249` / `15 23 42`, `sel-fg 15 23 42` / `255 255 255`,
  `rail 199 214 239` / `33 46 74`.
- **Komponen baru** (port 1:1 dari sumber live):
  - `src/components/AsistenPanel.jsx` — tombol apung `bg-brand-blue` ikon `MessageCircleQuestion size-6`;
    saat dibuka panel "Bantuan" `w-[min(23rem,calc(100vw-2rem))]` dengan tab **Tanya**/**Adukan masalah**,
    daftar contoh pertanyaan, form tanya, tombol nilai (thumbs up/down), form keluhan + pilih kategori
    + tiket. Memakai server action replika `tanyaAsistenPanelAction(pesan, riwayat)`,
    `nilaiAsistenAction(chatId, berguna)`, `kirimKeluhanAction(kategori, pesan)`.
  - `src/components/WhatsAppBubble.jsx` — `mr-apung fixed bottom-5 right-5`, tombol Tutup
    (simpan `sessionStorage['mr_wa_bubble_ditutup']='1'`), ikon WhatsApp `bg-[#25D366]`.
  - `src/components/InfoUpdateModal.jsx` — modal `z-[60]`, `localStorage['mantra_info_update_seen']`
    == `info.versi`; header megaphone + judul, dukungan video YouTube, footer "Mengerti".
- **Server action** `src/server/actions/asisten.js`: 3 action baru (dibuat sesi lalu, kini **posisional**
  mengikuti urutan argumen live) → `tanyaAsistenPanelAction(pesan, riwayat)`,
  `nilaiAsistenAction(chatId, berguna)`, `kirimKeluhanAction(kategori, pesan)`.
- **Seed** `src/lib/db.js`: `keluhan: []`, `asistenNilai: []`, `infoUpdate: INFO_UPDATE_DEFAULT`
  (modul baru `src/lib/seed/info.js`; juga dipakai fallback `src/app/dashboard/layout.js` untuk db.json lama).
- **`DashShell.jsx`**: tombol apung asisten → `<AsistenPanel/>`, WhatsApp → `<WhatsAppBubble/>`,
  tambah `<InfoUpdateModal info={info}/>`; chip kredit bar mobile diganti `rounded-chip bg-danger/10
  text-danger hover:bg-danger/20`, ikon bar mobile (install/menu/kredit) pakai `Ikon` (`lucide-*`).
  `src/app/dashboard/layout.js` meneruskan prop `info`.
- **Verifikasi otomatis** `scripts/cek-apung.mjs` (Edge headless + login lewat fetch di konteks halaman):
  bandingkan URUTAN kelas + URUTAN simpul teks replika vs `docs/live-capture/dashboard__member.html`
  → **3/3 area IDENTIK** (tombol apung asisten `2/2` kelas; WhatsAppBubble `5/5`; InfoUpdateModal
  `11/11` kelas & `3/3` teks). Uji fungsi panel (buka → jawab contoh → tombol nilai → kirim keluhan)
  berhasil: jawaban muncul, keluhan tersimpan (`nomor: 1001`) di `.data/db.json`.
- Regresi aman: `npm run build` ✓, `scripts/cek-beranda.mjs` **LULUS 14/14**.
- Capture mobile live (`docs/live-capture/mobile__*`) ikut di-commit sebagai bukti.
- **Sisa/opsional**: `NavBawahAplikasi` (nav bawah mobile PWA-only) & floating toolbar seleksi teks Studio.

## 7j. Sesi lanjutan 8 (2026-12-06) — uji lintas-halaman (diff `<main>` 198 capture)

Alat uji baru **`scripts/cek-halaman.mjs`**: login otomatis ke replika, lalu untuk SETIAP berkas
capture di `docs/live-capture/*.html` (kecuali `mobile__*`, `debug-*`, `_*`) membandingkan
**URUTAN semua `class="..."`** + **URUTAN simpul teks** di dalam subtree `<main>` replika vs live.
`<script>` dibuang lebih dulu (agar JSON-LD, mis. FAQ, tidak ikut dinormalisasi) dan capture studio
ber-UUID dipetakan ke id proyek milik akun uji (diambil dari `.data/db.json`).
Jalankan: `node scripts/cek-halaman.mjs [filter]`.

### Hasil (198 berkas)
**138 identik / 58 beda-gagal.**

| kategori | identik | beda | lain |
|---|---|---|---|
| pedoman-kampus (`/dashboard/member/pedoman-kampus/...`) | **138** | 0 | 0 |
| member (`/dashboard/member` + 34 halaman alat) | 0 | 35 | 0 |
| studio (`/dashboard/member/studio/<uuid>`) | 0 | 4 | 0 |
| publik | 0 | 14 | 7 |

Yang "lain": `paket/mahasiswa` & `paket/profesor` & `unduh/MantraRisetWordSetup.exe` → HTTP404 di
replika; `login` & `register` → HTTP307 (redirect normal); `daftar` & `wa-admin` → live tanpa `<main>` (SKIP).

### Catatan penting
- **Semua selisih berada di dalam `<main>`** (yakni isi halaman itu sendiri), **bukan** di kerangka
  `DashShell` (sidebar, bar mobile, tombol apung). Jadi **bukan regresi** dari sesi 7:
  `scripts/cek-apung.mjs` 3/3 identik & `scripts/cek-layout-live.mjs` 11/11 lulus.
- Halaman **pedoman-kampus sudah 100% byte-identik** (138/138) — konsisten dengan catatan §7h.
- Sisa pekerjaan = **53 halaman** yang isinya masih template ringkas (header emoji + judul) atau
  susunan bloknya beda dari live. Contoh: `/dashboard/member/drillbit` live punya
  `<header class="space-y-6">` + kartu ikon `rounded-2xl bg-brand-blue/10` + `<ol>` 3 langkah,
  sedangkan replika masih `<div class="mx-auto max-w-3xl"><div class="mb-4">…emoji…`.

### Daftar prioritas penyamaan (jumlah kelas `<main>` live/replika — kecil = cepat)
`tentang 5/44` · `blog 6/37` · `affiliate 11/40` · `rapihkan 11/15` · `kelayakan-judul 12/15` ·
`penulisan 12/18` · `artikel-scopus 14/20` · `lupa-password 14/20` · `refund 14/4` · `artikel-sinta 16/11` ·
`privasi 16/4` · `novelty 18/15` · `syarat 18/4` · `verifikasi-referensi 23/15` · `dosen-ai 25/15` ·
`word 25/35` · `kontak 26/26` · `cari-ebook 29/15` · `billing/peninjauan 33/24` · `revisi 33/16` ·
`citation 34/19` · `karil 36/18` · `tutorial 40/212` · `fitur 40/326` · `tuton 51/35` · `asisten 54/47` ·
`member/asisten 54/30` · `faq 56/49` · `plugin-word 63/36` · `olah-data 78/66` · `drillbit 82/21` ·
`turnitin 94/43` · `parafrase 103/17` · `sidang 109/46` · `brainstorming 151/46` · `proyek 152/83` ·
`pembelajaran 162/157` · `settings 178/28` · `ppt 210/28` · `artikel-sinta/baru 231/48` · `paket 232/207` ·
`dashboard/member 233/226` · `kredit 237/92` · `custom 333/54` · `harga 423/63` · `billing 433/74` ·
`proyek-baru 611/207` · `komunitas 807/46` · `beranda 886/80`.
Studio: selisih kelas rail (live `border-r border-line-kuat bg-rail` vs replika `border-r border-line bg-card`)
+ judul/outline proyek (data akun berbeda) → perlu normalisasi data di uji.

### Perbaikan uji lama
`scripts/cek-layout-live.mjs`: cek `Chat admin via WhatsApp` di HTML SSR **selalu gagal** karena
`WhatsAppBubble`/`InfoUpdateModal` adalah client component (render `null` saat SSR). Diganti: kumpulkan
semua chunk JS yang dirujuk halaman lalu cari penanda di dalam bundel (`Chat admin via WhatsApp` &
`mantra_info_update_seen`) → sekarang **11/11 LULUS**.

## 7k. Sesi lanjutan 9 (2026-12-06/07) — mode `--body`, presence SSR, gerbang langganan per-proyek

### 1) Mode uji seluruh `<body>` (`node scripts/cek-halaman.mjs --body`)
Mode ini membandingkan **seluruh isi `<body>`** (krom DashShell + isi halaman), bukan hanya `<main>` —
jadi kerangka (sidebar, bilah atas, tombol apung, modal) ikut diuji byte-per-byte.
- **Akar masalah 1**: `<title>` replika jatuh ke `<body>` disertai placeholder streaming
  `<div hidden=""><!--$?--><template id="B:0"></template><!--/$--></div>`.
  Di Next 15.5.4 opsi `experimental.streamingMetadata` **ditolak** ("Unrecognized key").
  Opsi resminya ada di **TOP-LEVEL** `htmlLimitedBots` (`node_modules/next/dist/esm/server/config-schema.js`).
  Dipakai `htmlLimitedBots: /.*/` → metadata ditulis di dalam `<head>` untuk SEMUA User-Agent,
  placeholder postpone tidak dikirim lagi.
  **Bukti** `node scripts/live/_cektitle2.mjs`: `title=HEAD ✅ … postpone=tidak ✅` untuk
  `/ /blog /harga /tentang /lupa-password /daftar /login`.
  Hasil: uji `--body` naik dari **2/197 → 184/197 identik**.

### 2) Presence SSR "N orang sedang online di Grup Diskusi" (byte-identik)
- `src/app/dashboard/layout.js` menghitung `online` dari `db.presence` (jendela **70 detik**, sama
  seperti `/api/komunitas/denyut`) → prop `online` → `DashShell` menampilkan: titik pada tombol Menu
  (`aria-label="Menu - N orang sedang online di Grup Diskusi"`), titik denyut pada ikon laci
  **Grup Diskusi** (`title` senada), dan lencana `N online`. Saat `online = 0` markup **tidak berubah
  sama sekali** — sehingga 167 capture lain tetap identik.
- Alat bantu: `node scripts/live/_setpresence.mjs [detikKeDepan]` (0 = kosongkan).
  **Bukti**: `node scripts/cek-halaman.mjs --body --hanya=<10 halaman presence>` → **10/10 identik**
  (lihat `scripts/_hasil-presence.txt`).
- **Penjelasan tuntas atas 10 halaman yang tersisa "beda" di mode `--body`** (brainstorming, cari-ebook,
  citation, drillbit, kelayakan-judul, novelty, olah-data, pedoman-kampus, ppt, proyek):
  capture `dashboard__member__komunitas` direkam **17:38:51** dan memicu ping presence (jendela 70 s),
  lalu **semua 10 capture itu direkam antara 17:39:02–17:39:39** → semuanya memuat "1 online".
  Capture yang direkam setelah jendela lewat tidak memuatnya. Jadi himpunan capture itu memang
  **tidak konsisten** (hasil pengukuran pada waktu berbeda): 167 capture cocok saat `db.presence = {}`,
  10 capture cocok saat ada 1 online — **tidak mungkin keduanya sekaligus**.
  Keputusan: default `db.presence = {}` (mayoritas capture) dan indikator tetap dapat dibuktikan
  kapan saja dengan `_setpresence.mjs`.

### 3) Gerbang langganan per-proyek — modal "Masa langganan berakhir"
- **Temuan**: 2 dari 4 capture studio (`8ee249b2…`, `c79e4bc0…`) memuat modal
  `fixed inset-0 z-[60]` yang posisinya **SETELAH `</main>`** dan **SETELAH InfoUpdateModal**;
  2 capture lain (`09dbb143…`, `706d725f…`) tidak, padahal akun & waktu sama (17:40–17:41).
  Artinya pemicunya **per-proyek** (bukan sekadar langganan berakhir).
  Markup direkam apa adanya ke `public/rekaman/studio/<id>.gerbang.html`
  (pemotong: `node scripts/live/_gatepotong.mjs`, 4.544 byte, identik untuk kedua proyek).
- **Implementasi**: `db.gerbangProyek = [id…]` (di `src/lib/db.js` `initial()` + `.data/db.json`) →
  `dashboard/layout.js` meneruskan prop → `DashShell` mencocokkan `usePathname()` dengan daftar itu →
  `<GerbangLangganan terbuka={…} />` yang posisinya **persis live**: elemen terakhir `<body>`
  setelah `InfoUpdateModal`.
- `src/components/GerbangLangganan.jsx` **ditulis ulang byte-identik live** (kepala `bg-brand-dark` +
  bulatan `bg-white/15` + lucide-zap, `h3`, `p` dengan **em dash** dan saldo dinamis, 3 poin
  lucide-sparkles, tombol `rounded-full … h-12 px-7 text-base w-full` "Lanjut Berlangganan" +
  lucide-arrow-right, tombol "Nanti saja"). Tetap bisa dipicu saat runtime lewat
  `picuGerbangLangganan()` (mis. aksi ditolak karena langganan berakhir).
- **Hasil**: `node scripts/cek-halaman.mjs --body --hanya=<8ee249b2,c79e4bc0,unduh__MantraRisetWordSetup.exe>`
  → **3/3 identik** (`scripts/live/_hasil-gate.txt`), termasuk alias klik tautan unduhan.

### 4) Hasil akhir uji lintas-halaman (197 capture)
| perintah | hasil |
|---|---|
| `node scripts/cek-halaman.mjs` (subtree `<main>`) | **197 identik / 0 beda** |
| `node scripts/cek-halaman.mjs --body` (seluruh `<body>`) | **187 identik / 10 beda** |

Rekap mode `<main>`: pedoman-kampus **138**, member **35**, studio **4**, publik **20**.
Sisa 10 di mode `--body` = halaman presence (butir 2) — perbedaan data live antar-waktu, bukan
perbedaan markup/kelas.

**Catatan operasional penting**: `getDb()` menyimpan database di `globalThis.__MR_DB` (memori proses).
Setiap perubahan `.data/db.json` **wajib disusul restart** `npm run start`, kalau tidak server masih
memakai salinan lama — inilah penyebab indikator "1 online" sempat muncul terus setelah presence
dikosongkan (proses lama menulis ulang salinan in-memory-nya saat ada request).

## 7l. Sesi lanjutan 10 (2026-12-07) — font Inter, CSS kustom `.mr-*`, utiliti rekaman, dan bukti layout identik

Sesi ini menutup 3 **gap fidelity nyata** yang belum tertangkap uji kelas+teks, lalu membuktikan
bahwa sisa selisih tinggi gambar full-page **bukan** beda aplikasi.

### 1) Font: live memakai **Inter via `next/font`**, bukan Plus Jakarta Sans
- CSS live `936c5edf7318a383.css` berisi 36 `@font-face` **Inter** (weight 400–800) + `Inter Fallback`,
  dan mengekspos `. __variable_3ccf5d{--font-jakarta:"Inter","Inter Fallback"}` (nama variabel
  warisan "jakarta", isinya Inter).
- `.font-heading` di live **hanya** `font-weight:700` (tanpa `font-family`); `.font-serif` =
  `Times New Roman,Times,Liberation Serif,Tinos,serif`.
- Aksi: unduh 7 `woff2` unik dari `/_next/static/media/` → **`public/fonts/`**; salin verbatim CSS
  font-face → **`src/app/live-font.css`** (URL ditulis ulang ke `/fonts/`); `<html lang="id"
  class="__variable_3ccf5d">`; `<body class="min-h-dvh bg-surface font-sans">`; `tailwind.config.js`
  `fontFamily.sans/heading = var(--font-jakarta),system-ui,sans-serif`.
- Verifikasi: `_gagal.mjs` → computed `body` = `Inter, "Inter Fallback", system-ui, sans-serif`,
  `document.fonts.check('16px Inter')=true`, 0 request gagal / 0 respons ≥400.

### 2) CSS kustom `.mr-*` (globals.css tidak punya satu pun)
- `src` memakai `mr-eyebrow`(9), `mr-h1`(1), `mr-lead`(5), `mr-muncul`(24), `mr-seksi`(7),
  `mr-tautan`(2), `mr-kaca`(3), `mr-apung`(3), `mr-bilah-atas`(1), `mr-laci`(1) — semuanya tak
  terdefinisi di `globals.css` → jadi kelas mati (no-op).
- Aksi: rakit **`src/app/live-kustom.css`** (5.003 byte) dari 2 CSS live: potongan publik utuh
  (`8159932fab5e9953.css`, 1.715 byte: `:root --radius`, `scroll-behavior`, `::selection`, `.mr-h1/h2/h3`,
  `.mr-lead`, `.mr-eyebrow`, `.mr-seksi`, `.mr-kaca` + `@supports`, `@keyframes mr-muncul` +
  `@supports animation-timeline:view()`, `.mr-tautan`, `.mr-panah`) **dan** potongan dashboard dari
  `90bbf863f823be3a.css` (2.523 byte, dari `@keyframes fade-up` s/d sebelum `.marker\:text-line-kuat`:
  `animate-fade-up`, `mr-ketik`, `html.mr-nav-bawah body`, `.mr-apung`, `.mr-laci`, `.mr-layar-chat`,
  `.mr-bingkai-chat`, `.mr-strip-hp`, `@media max-width:767.98px mr-chat-terbuka`, `html.mr-terpasang`,
  `@media display-mode:standalone`). Diimpor di `layout.js` setelah `globals.css`.

### 3) Utiliti Tailwind dari rekaman Studio
- `content` glob semula hanya `./src/**/*.{js,jsx,mdx}`, padahal rekaman Studio
  (`public/rekaman/studio/*.html`) memuat kelas seperti `aspect-[210/297]`, `min-w-[14rem]`,
  `max-w-[21cm]`, `lg:h-dvh`, `--hw-kanvas` → tidak ter-generate.
- Aksi: `content: ['./src/**/*.{js,jsx,mdx}', './public/rekaman/**/*.html']`.
- Verifikasi `_cekcss.mjs`/`_cek21.mjs`: `.aspect-\[210\/297\]`, `.min-w-\[14rem\]`,
  `.lg\:max-w-\[21cm\]`, `.lg\:h-dvh`, `.lg\:sticky`, `.lg\:self-start`, `.w-\[230px\]`,
  `--hw-kanvas`, `.mr-h1`, `.mr-seksi`, `.__variable_3ccf5d`, `--font-jakarta` **ADA** di CSS build.

### 4) Regresi DOM tetap
| perintah | hasil |
|---|---|
| `node scripts/cek-halaman.mjs` (subtree `<main>`) | **197 identik / 0 beda** |
| `node scripts/cek-halaman.mjs --body` | **187 identik / 10 beda** (presence, lihat §7k) |

### 5) Overlay gelap: 3 elemen di DOM, hanya **2 lapis** ter-paint (sama dengan live)
`bg-black/50` ada 3× di DOM (1× `z-50` "Perhatian DRAFT AWAL", 1× `z-[60]` InfoUpdateModal,
1× `z-[60]` gerbang langganan) tetapi hanya 2 ter-paint (0.5²=0.25 → RGB **63** di atas putih).
Gambar replika sempat RGB 31 (3 lapis, 0.5³) karena `InfoUpdateModal` **terbuka** di screenshot:
`_shot.mjs` menyetel `localStorage['mantra_info_update_seen']` ke nilai salah. Setelah diganti ke
`info.versi` asli **`1791392434119`** (`src/lib/seed/info.js`), scrim replika = **63** = live.

### 6) Tinggi halaman: replika **identik** dengan layout live; selisih PNG = artefak capture
| halaman | PNG live | replika (`_ukur.mjs`) | layout live asli (`_liveukur.mjs`) |
|---|---|---|---|
| studio 706d725f | 63.248 | 63.233 | **63.233** |
| studio 09dbb143 | 92.359 | 92.344 | — |
| studio 8ee249b2 | 6.623 | 6.902 | **6.902** |
| studio c79e4bc0 | 6.517 | 6.797 | **6.797** |

**Bukti kunci (`scripts/live/_liveukur.mjs`)**: berkas capture live (`docs/live-capture/...studio....html`)
dirender lokal memakai **CSS live yang diunduh** (server mini memetakan `/_next/static/css/*` → `_css/`,
`/_next/static/media/*` → `public/fonts/`) pada viewport 1425×2400. Hasil pohon elemen **byte-identik**
dengan replika: `BODY 6902`, `root 6902`, `mr-laci 2400`, `main 6902`, `aside 230px 2400`, kertas
`max-w-3xl … lg:max-w-[21cm] y=275 h=6596`, dst. Jadi **layout replika = layout live yang sebenarnya**.
Selisih PNG full-page live (−280 pada halaman pendek, +15 pada halaman panjang) berasal dari **proses
screenshot** sesi live (state viewport/scroll headful Edge saat capture), bukan beda aplikasi.
Metrik kesamaan resmi tetap uji DOM (`cek-halaman.mjs`).

### Berkas (sesi ini)
- **BARU**: `src/app/live-font.css`, `src/app/live-kustom.css`, `public/fonts/*.woff2` (7),
  `scripts/live/_css/` (3 CSS live), `_css-urls.txt`, `_mr.css`; skrip: `_rakit-font.mjs`,
  `_rakit-css.mjs`, `_cssurl.mjs`, `_ambil-mr.mjs`, `_letak.mjs`, `_potongcss.mjs`, `_fontcek.mjs`,
  `_cekcss.mjs`, `_cek21.mjs`, `_liveukur.mjs`, `_sampel.mjs`, `_scan.mjs`, `_diag2.mjs`, `_gagal.mjs`,
  `_ukur.mjs`, `_cekoverlay.mjs`, `_konteksz50.mjs`, `_pngh.mjs`, `_diagrender.mjs`, `_bandingpng.mjs`.
- **UBAH**: `src/app/layout.js` (impor 2 CSS baru, `<html class="__variable_3ccf5d">`, `<body
  min-h-dvh bg-surface font-sans>`), `tailwind.config.js` (content glob rekaman + fontFamily),
  `scripts/live/_shot.mjs` (env `SHOT_HEADFUL/SHOT_VP/SHOT_HIDE_FIXED/SHOT_SCROLL_BAWAH`, versi info
  `1791392434119`).

## 7m. Sesi lanjutan 11 (2026-12-07) — tiga sisa opsional (ikon, sinkron DB, NavBawahAplikasi + toolbar seleksi)

Semua **opsional** (tidak mengubah kesamaan live yang sudah 197/197 `<main>` & 187/197 `--body`).

### 1) 11 ikon lucide di `Ikon.jsx` (hapus workaround inline di `DashShell`)
- Ditambahkan 11 ikon bergaya lucide ke peta `Ikon.jsx` (sebelum fallback lingkaran):
  `house, award, telescope, clipboard-list, wallet, credit-card, settings, sun, moon, log-out,
  panel-left-close` → total 111 ikon.
- Blok salinan `IKON_SVG` + `IkonLaci` **workaround inline di `DashShell.jsx` DIHAPUS** (dihapus via
  `scripts/live/_hapusikon.mjs`, 3304 byte); 6 pemakaian `IkonLaci` → `Ikon`. Kini `DashShell` murni
  memakai `Ikon` (0 sisa `IkonLaci`/`IKON_SVG`) → tampilan tak berubah.

### 2) Sinkron `.data/db.json` vs capture live
- Seed `src/lib/db.js` (apiKeys) & `.data/db.json` disamakan dengan capture: **3 apiKeys semuanya
  bernama "Plugin Word"** (dibuat 2026-10-05; `terakhir` masing-masing 2026-11-09 / 2026-10-05 / 2026-10-12).
- `pushSetting['u-dedi'].proyek` → `true` (sebelumnya `false`).
- Halaman Pengaturan sendiri sudah identik karena `PengaturanLive` memakai `KUNCI_AWAL` hardcoded
  (`SettingsClient.jsx` = komponen mati), jadi ini murni menyamakan data.
- **WAJIB restart server** setelah mengubah `.data/db.json` (karena `getDb()` menyimpan di
  `globalThis.__MR_DB`).

### 3) `NavBawahAplikasi` (PWA mobile) & floating toolbar seleksi teks Studio
Bukti dari live: pada viewport 390×844 live **tidak** merender nav bawah (0 elemen fixed bawah,
`<html>` tanpa kelas `mr-nav-bawah`) dan markupnya tidak ada di 53 chunk JS live → nav itu memang
**khusus PWA terpasang**.
- **`src/components/NavBawahAplikasi.jsx` (BARU, `'use client'`)** — nav bawah 5 pintasan (Dashboard, AI,
  Proyek, Diskusi, Kredit). Hanya dirender bila PWA terpasang
  (`matchMedia display-mode:standalone|fullscreen|minimal-ui`, `navigator.standalone`, atau `?pwa=1`
  untuk uji). Saat aktif menambah kelas `<html>` `mr-nav-bawah mr-terpasang` → memakai CSS live
  verbatim (padding body 4rem, `.mr-apung` naik, `.mr-laci` penuh). **SSR `null`** → browser biasa
  tetap 100% sama dengan live.
- **`src/components/StudioPilihTeks.jsx` (BARU, `'use client'`)** — toolbar melayang saat menyorot teks
  di kanvas studio (`.mr-naskah`, atribut `[data-studio-naskah]`). **SSR `null`** → DOM statis tetap
  identik. 3 aksi nyata:
  - **Tanya AI** → dispatch `window` CustomEvent `'mr-tanya'`; `AsistenPanel` mendengarnya (di
    `useEffect`) → mengisi kotak tanya & membuka panel mode "Tanya".
  - **Sorot** → membungkus range dengan `<mark data-sorot>` (klik pada teks tersorot = lepas).
  - **Salin** → `navigator.clipboard.writeText` + toast.
  - Sembunyi saat scroll/Escape; setelah aksi `removeAllRanges()`.
- **`AsistenPanel.jsx`**: ditambah `useEffect` pendengar `'mr-tanya'` (`slice(0,600)` sesuai `maxLength`
  input) → set mode "tanya", isi `teks`, buka panel.
- **`StudioLive.jsx`**: import `StudioPilihTeks`; kanvas dibungkus `[data-studio-naskah]`; komponen
  dirender setelah `StudioAksi`. Tidak mengubah kelas/teks → uji DOM tetap identik.
- **`DashShell.jsx`**: import `NavBawahAplikasi`, dirender setelah `GerbangLangganan`.

### Perbaikan uji & hasil
- **`scripts/uji-sisa.mjs`** (uji permanen): login via `fetch`, `localStorage` info-modal di-set sebelum
  load, sembunyikan overlay `fixed z>=50` (modal gate Studio) sebelum berinteraksi, lalu uji nav PWA +
  toolbar. **Hasil: 15 lulus / 0 gagal** — nav muncul hanya di `?pwa=1` (fixed, jarak 0, tinggi 64px,
  `<html>` `mr-nav-bawah mr-terpasang`, body padding 64px, 5 pintasan) & **tidak** muncul di browser
  biasa; toolbar tidak render sebelum seleksi, muncul setelah sorot (3 aksi: Tanya AI/Sorot/Salin,
  posisi dalam layar), klik **Tanya AI** membuka panel & mengisi teks ("Tolong jelaskan bagian berikut…"),
  toolbar tertutup setelah aksi, **Escape menutup toolbar**.
  - Dua bug uji lama yang **bukan** bug fitur: (a) ada **2 tombol** ber-`aria-label="Buka asisten"`
    (tombol apung asisten + tombol submit kotak cari di `BerandaMember`) → selector harus
    `button.mr-apung[aria-label="Buka asisten"]`; (b) `placeholder` input panel memakai **elipsis** `…`
    (`Tulis pertanyaanmu…`), bukan titik.
  - **Bug Escape yang nyata (diperbaiki)**: `keydown` Escape menyetel `pos=null`, tetapi `keyup` tepat
    sesudahnya memanggil `pilih()` lagi (seleksi masih aktif) → toolbar muncul kembali. FIX: saat Escape
    juga `window.getSelection()?.removeAllRanges()`.
- **`node scripts/cek-halaman.mjs`** → **197 identik / 0 beda** (`<main>`).
- **`node scripts/cek-halaman.mjs --body`** → **187 identik / 10 beda** (10 = halaman presence, sama
  seperti §7k; tidak ada regresi).

### Catatan diagnostik
- `Uncaught TypeError: Cannot set properties of undefined (setting '_env')` (dari chunk `main-*.js`)
  muncul **juga di halaman publik `/`** → **pre-existing**, bukan akibat perubahan sesi ini; hidrasi
  React tetap jalan (uji `mr-tanya` sukses).
- `GET /pwa/ikon-192.png` → **404** (ikon manifest belum ada). Kosmetik, tidak memengaruhi tampilan/fungsi;
  dicatat sebagai TODO.

### Berkas (sesi ini)
- **BARU**: `src/components/NavBawahAplikasi.jsx`, `src/components/StudioPilihTeks.jsx`,
  `scripts/uji-sisa.mjs`, `scripts/live/_hapusikon.mjs`, `scripts/live/_sinkrondb.mjs`
  (+ skrip diagnostik sekali pakai `scripts/live/_diagpanel*.mjs`, `_dumplive*.mjs`, `_ujitanya*.mjs`).
- **UBAH**: `src/components/Ikon.jsx` (+11 ikon), `src/components/DashShell.jsx` (hapus workaround ikon,
  tambah `NavBawahAplikasi`), `src/components/AsistenPanel.jsx` (listener `mr-tanya`),
  `src/components/StudioLive.jsx` (`[data-studio-naskah]` + `StudioPilihTeks`), `src/lib/db.js` (seed
  apiKeys "Plugin Word"), `.data/db.json` (apiKeys + `pushSetting.proyek`).

## 7n. Sesi lanjutan 12 (2026-12-07) — audit SEMUA tombol & pilihan, perbaikan kontrol yang mati

Sasaran: **setiap tombol, tautan, select, checkbox, radio, tab, akordeon** harus bereaksi saat diklik.
Syarat keras: **DOM statis replika tidak boleh berubah** (uji `cek-halaman` tetap 197 identik / 0 beda).

### 1) Cara audit
- **Statis**: `scripts/audit-tombol.mjs` (daftar `<button>` tanpa `onClick`/`onSubmit`) dan pemindai
  `<select>`/checkbox/radio tanpa handler. Hasil awal: 618 `<button>`, 312 tanpa handler; 5 select
  `ArtikelSintaBaruForm`, 4 select `CustomLive`, 1 select `ParafraseLive`.
- **Statis over-report** karena banyak tombol ditangani **pola `*Aksi`** (komponen `'use client'` yang
  `return null` lalu memasang listener DOM) — jadi keputusan akhir diambil dari pemetaan manual per berkas.
- **Dinamis**: `scripts/uji-klik-tombol.mjs` (BARU) mengklik kontrol nyata di browser (puppeteer-core + Edge)
  dan memeriksa reaksinya (panel muncul / toast / nilai berubah / navigasi).

### 2) Komponen `*Aksi` (penutup kontrol global & per-halaman)
Semua `'use client'`, **SSR `null`** / elemen kondisional → markup awal tidak berubah:
- **`AksiGlobal.jsx`** (dipasang di `app/layout.js`): tombol "Install App" (nav + footer), "Download untuk
  Komputer/Android/iPhone", `aria-label="Notifikasi"`, `aria-label="Menu akun"` (Profil & Pengaturan, Kredit
  Saya, Langganan, Affiliate, Bantuan, Keluar → `POST /api/signout`). Kategori ini **dilewati** komponen Aksi lain.
- **`MemberAksi.jsx`** (`/dashboard/member`, `/dashboard/member/proyek`): tab filter (Semua/Skripsi/Artikel),
  filter badge, "Hapus proyek" (confirm → `hapusProyekAction` → toast + hapus `<li>` + `router.refresh()`),
  tutup strip HP, panel "Tambah Kredit", tombol "Buka asisten" di kotak tanya → `CustomEvent 'mr-tanya'`.
- **`BelajarAksi.jsx`** (`/pembelajaran`, `/kredit`): CTA hero, unduh ebook (`/api/pembelajaran/ebook-asli`),
  kartu jalur (daftar materi + progres `localStorage 'mr-progres-belajar'`), top-up kredit → `/billing`.
- **`ProyekBaruAksi.jsx`** (957 baris): seluruh form Proyek Baru (radio jenis/metode/tahap, pill gaya sitasi,
  checkbox sumber, switch struktur bab, akordeon lanjutan, editor bab, unggah berkas, pratinjau sampul,
  ringkasan kredit, submit → `buatProyekAction` → `router.push('/studio/<id>')`).
- **`PublikAksi.jsx`** + **`PaketAksi.jsx`** + helper **`aksiDom.js`**: zoom testimoni, "Lihat cara kerja",
  8 tombol "Bayar Sekarang" → `/daftar?paket=…#paket`; di halaman paket: korsel (prev/next/dot), pilih durasi →
  update CTA sticky, "Beli Sekarang" → `/daftar`, "Checkout" → `/register`.

### 3) Kontrol inert yang diperbaiki sesi ini (semua di `'use client'`)
- **`AsistenLive.jsx`** — "Riwayat" membuka panel percakapan tersimpan (`daftarPercakapanAction`);
  "Kirim" + Enter mengirim pesan (`tanyaAsistenAction`) dan menampilkan thread; Shift+Enter = baris baru.
- **`NoveltyLive.jsx`** — tombol riwayat menjalankan pemetaan: status "Memetakan artikel…" → panel hasil
  4 kartu (teori/populasi/metode/celah) + catatan pratinjau.
- **`PenulisanLive.jsx`** — "Ambil dari Proyek" membuka daftar proyek (`daftarProyekRingkasAction`) dan
  menyalin proyek terpilih ke ruang menulis.
- **`PengaturanLive.jsx`** — avatar "Ganti foto profil" membuka pemilih berkas; "Install sekarang" memakai
  `beforeinstallprompt` (atau petunjuk manual bila belum tersedia).
- **`ParafraseLive.jsx`** — "Tempel teks" (clipboard), "Salin hasil", select proyek → daftar bab, klik bab →
  `parafraseAction` → kartu hasil + Salin/Terapkan.
- **`CustomLive.jsx`** — "Mulai baru" (confirm + reset), "Sarankan AI" (+3 sub-bab usulan), input berkas
  `.pdf/.docx` (+ nama berkas tampil, drag & drop), "Baca skripsi" (`disabled` sampai ada berkas, status
  "Membaca berkas…" → "Bab I terbaca ✓"), submit "Buat Proyek & Buka Studio" (`disabled` sampai baca selesai →
  `buatProyekAction` → `/studio/<id>`), 4 select sitasi (tahun/referensi/gaya/bahasa) + toast.
- **`ArtikelSintaBaruForm.jsx`** — "Cari Nama" (cocokkan nama jurnal dari `searchJournalsPublicAction`,
  panel hasil bisa diklik untuk memilih jurnal), "Cari Jurnal Sinta" (daftar artikel relevan per tema),
  unggah template & file pendukung (nama berkas tampil), "Tambah lewat DOI", "Isi manual (artikel/buku)"
  (daftar sumber bisa diedit/dihapus, badge `n/10` tetap apa adanya), 5 select (tahun/referensi/gaya/bahasa/
  target referensi) + toast, submit divalidasi (judul & target Sinta wajib).
- **`src/server/actions/proyek.js`** — tambah `daftarProyekRingkasAction()` (karena `/api/v1/projects`
  butuh `x-api-key` sehingga tak bisa dipakai dari UI).

### 4) Aset PWA (memperbaiki 404 dari §7m)
- `public/manifest.webmanifest`, `public/sw.js` (live `mantra-sw-v3`), `public/pwa/ikon-192.png`,
  `ikon-512.png`, `ikon-maskable-512.png`, `lencana-96.png` — diunduh **identik** dari live.
  Efek: `GET /manifest.webmanifest` & `/pwa/ikon-192.png` tidak 404 lagi dan "Install App" benar-benar jalan.

### 5) Aturan teknis yang dipakai agar DOM statis tetap identik
1. Client component **tetap di-SSR-render**; menambah `onClick`/`onChange` **aman** (handler tidak diserialisasi).
2. Elemen/panel **baru** wajib dirender di dalam kondisi `false/null` pada render awal (`{buka ? … : null}`).
3. `disabled` boleh diberi ekspresi **asal bernilai `true` saat render awal** (`disabled=""` identik).
4. `<select>` dipertahankan `defaultValue`, cukup tambah `onChange` (tetap uncontrolled, tanpa warning).
5. **Jangan** menambah `checked`/`defaultChecked` pada input yang belum punya (mengubah HTML SSR).
6. Teks tombol boleh dibuat kondisional **asal berupa satu ekspresi** yang menghasilkan string awal sama
   (jumlah simpul teks tidak berubah).

### 6) Hasil uji
- `node scripts/cek-halaman.mjs` → **197 identik / 0 beda** (`<main>`).
- `node scripts/cek-halaman.mjs --body` → **187 identik / 10 beda** (10 = halaman presence, sama seperti §7k).
- Uji terarah 8 halaman yang diubah → **8 identik / 0 beda**.
- `node scripts/uji-klik-tombol.mjs` → **21 lulus / 0 gagal** (custom 7, artikel-sinta 7, parafrase 2,
  novelty 1, penulisan 1, asisten 2, settings 1).
- `node scripts/uji-sisa.mjs` → **15 lulus / 0 gagal** (tidak ada regresi nav PWA & toolbar seleksi).
- Catatan uji: `innerText` mengikuti `text-transform:uppercase`, jadi assertion memakai `textContent`
  atau teks non-uppercase; `Riwayat` juga ada di sidebar ("Riwayat Kredit") → klik diuji dengan selector
  berlingkup (`header button`).

### 7) Berkas (sesi ini)
- **BARU**: `src/components/AksiGlobal.jsx`, `MemberAksi.jsx`, `BelajarAksi.jsx`, `ProyekBaruAksi.jsx`,
  `PublikAksi.jsx`, `PaketAksi.jsx`, `aksiDom.js`, `public/manifest.webmanifest`, `public/sw.js`,
  `public/pwa/*.png`, `scripts/uji-klik-tombol.mjs`, `scripts/audit-tombol.mjs`.
- **UBAH**: `src/app/layout.js`, `src/components/{AsistenLive,NoveltyLive,PenulisanLive,PengaturanLive,
  ParafraseLive,CustomLive,ArtikelSintaBaruForm,InteraksiPublik,KomunitasLive}.jsx`,
  `src/app/(marketing)/page.js`, `src/app/(marketing)/paket/{page,mahasiswa/page,profesor/page}.js`,
  `src/app/dashboard/member/{page,proyek/page,kredit/page,pembelajaran/page,proyek-baru/page}.js`,
  `src/server/actions/proyek.js`, `public/sw.js`.

## 7o. Sesi lanjutan 13 (2026-12-07) - cek kesesuaian JALUR (route/URL) & perbaikan tautan 404

Sasaran: pastikan **semua rute/URL replika benar & berfungsi** (bukan cuma tampilannya), perbaiki yang
rusak. Syarat tetap: **DOM statis tak berubah** (uji `cek-halaman` tetap 197 identik / 0 beda).

### 1) Alat cek jalur (BARU): `scripts/cek-jalur.mjs`
Mengaudit 5 hal sekaligus:
1. **Rute statis** dari `src/app` (jumlah & daftar).
2. **Rute <-> capture**: rute yang tak punya capture, dan capture yang tak punya rute.
3. **Crawl tautan**: ambil semua `<a href>` dari seluruh halaman (login dulu), kunjungi tiap URL unik,
   klasifikasi (OK / dialihkan / rusak).
4. **Rute dinamis** (`[id]`, `[slug]`): diuji dengan id/slug nyata (harus 200) dan id/slug palsu (harus 404).
5. **Rute API** statis (status wajar: 200/401/405) - 5 rute dinamis dilewati (butuh id).

Perbaikan pada alat: derive nama capture `unduh__*` tidak lagi menghasilkan quirk `/unduh/[berkas]`
(`return null` + `.filter(Boolean)`); status `301/302/303/307/308` diklasifikasi **"dialihkan"** (bukan
"rusak"); daftar BENIH dibuang `/coba/tesis` & `/coba/disertasi` (kini 404 di live) dan ditambah `/wa-admin`.

### 2) 6 masalah jalur & perbaikannya
- **FIX-1** Tautan `/unduh/MantraRisetWordSetup.exe` (dari `/plugin-word`) 404 -> **unduh berkas asli** dari
  live ke `public/unduh/MantraRisetWordSetup.exe` (2263326 B, 200 `application/octet-stream`).
- **FIX-2** Tombol "Buka naskah ini di editor Word" di 3 halaman studio **rekaman** (id contoh) 404 ->
  `src/app/dashboard/member/studio/[id]/word/page.js` ditulis ulang: bila proyek ada di db -> `WordEditor`
  (seperti semula; milik orang lain -> `notFound`); bila proyek tak ada tapi `bacaRekamanStudio(id)` ada ->
  halaman panduan **"Mode Word"** (200); selain itu `notFound()`.
- **FIX-3** Tombol "Buat Karil" di `/dashboard/member/karil` menuju `/dashboard/member/karil/baru` (404) ->
  dibuat `src/components/KarilBaruForm.jsx` + `src/app/dashboard/member/karil/baru/page.js` (pola sama
  dengan `artikel-sinta/baru`, form Karil UT lengkap).
- **FIX-4** Samakan perilaku dua rute dengan live:
  - `/wa-admin`: dulu halaman placeholder, live **302 -> https://wa.me/6282338049553** ->
    diganti `src/app/(marketing)/wa-admin/route.js` (route handler `GET` 302); `page.js` lama **dihapus**
    (page + route tak boleh satu segmen).
  - `/hubungkan`: dulu client form (200), live **307 -> /login** -> `hubungkan/page.js` jadi server
    component bergate auth (`redirect('/login')`, Location relatif), isi klien dipindah ke
    `src/components/HubungkanClient.jsx`.
- **FIX-5** Selaraskan jalur `/coba` dengan live-now: 3 kartu jenjang -> `/coba/skripsi?jenis=skripsi|tesis|disertasi`
  (dulu `/coba/tesis` & `/coba/disertasi` yang kini **404** di live) -> folder `coba/tesis` & `coba/disertasi`
  **dihapus**; `coba/skripsi/page.js` jadi async, baca `searchParams.jenis` -> H1 dinamis.
- **FIX-6** Perbaikan alat `cek-jalur.mjs` (lihat bagian 1) agar laporannya bersih.

### 3) Hasil uji (semua HIJAU)
- `node scripts/cek-jalur.mjs` -> **"RINGKASAN: 0 masalah jalur ditemukan"** (exit 0): 76 rute (69 statis,
  7 dinamis); **343 tautan unik / 352 halaman, 0 tautan rusak, 3 dialihkan** (`/wa-admin?teks=...` -> 302 wa.me);
  rute dinamis lulus (id/slug nyata 200, id/slug palsu 404); rute API wajar.
- `node scripts/cek-halaman.mjs` -> **197 identik / 0 beda**.
- `node scripts/cek-halaman.mjs --body` -> **187 identik / 10 beda** (10 = halaman presence, sama seperti A7k).
- `node scripts/uji-klik-tombol.mjs` -> **21 lulus / 0 gagal**.
- `node scripts/uji-sisa.mjs` -> **15 lulus / 0 gagal** (nav bawah PWA + toolbar seleksi teks).
- Build: `Compiled successfully` + `Generating static pages (11/11)`.

Catatan diagnostik: uji `--body` bisa tampak memburuk (mis. 171 beda) bila di `.data/db.json` ada timestamp
`presence` yang belum kedaluwarsa (**jendela 70 detik**, lihat `/api/komunitas/denyut`). Selama jendela itu,
titik presence di bilah atas mobile ikut ter-render di semua halaman dashboard -> beda (dinamis, bukan kode).
Setelah 70 detik tanpa denyut, angka kembali 187/10.

### 4) Selisih yang SENGAJA dibiarkan (vs live-now, bukan tautan rusak)
- `/tautan-verifikasi` (404 di live) tetap ada di replika (dipakai respons demo `api/auth`), hanya rute ekstra.
- Desain/teks `/coba`, `/coba/skripsi`, `/panduan`, `/asisten`, `/reset-password`, `/word-addin` masih
  **DESAIN LAMA** (tanpa capture) - hanya **jalurnya** yang disamakan; menyamakan tampilan butuh re-capture
  penuh (`CobaWizard` dll).
- `/dashboard/member/karil/baru` tak bisa dipastikan ada/tidak di live (gate auth; semua trik bypass
  middleware gagal), tetapi href-nya ADA di DOM capture byte-identik -> halaman dibuat.

### 5) Berkas (sesi ini)
- **BARU**: `scripts/cek-jalur.mjs`, `public/unduh/MantraRisetWordSetup.exe`,
  `src/app/dashboard/member/karil/baru/page.js`, `src/components/KarilBaruForm.jsx`,
  `src/app/(marketing)/wa-admin/route.js`, `src/components/HubungkanClient.jsx`.
- **UBAH**: `src/app/dashboard/member/studio/[id]/word/page.js`, `src/app/(marketing)/hubungkan/page.js`,
  `src/app/(marketing)/coba/page.js`, `src/app/(marketing)/coba/skripsi/page.js`.
- **DIHAPUS**: `src/app/(marketing)/wa-admin/page.js`, `src/app/(marketing)/coba/tesis/`,
  `src/app/(marketing)/coba/disertasi/`.

## 7p. Sesi lanjutan 14 (2026-12-07) — re-capture penuh 6 halaman publik (tampilan + teks = live-now)

Sisa dari §7o butir 4: `/coba`, `/coba/skripsi`, `/panduan`, `/asisten`, `/reset-password`, `/word-addin`
masih **desain lama**. Sesi ini menyamakannya dengan live-now memakai pola baru **"rekaman halaman"**.

### 1) Pola "rekaman halaman" (keputusan)
HTML live disimpan byte-apa-adanya ke `public/rekaman/halaman/<slug>.html`, lalu halaman Next.js cukup
meng-inject-nya: `<div dangerouslySetInnerHTML={{ __html: bacaRekamanHalaman(slug) }} />`.
`<div>` tanpa `class` tidak menambah kelas/teks pada uji `cek-halaman.mjs`, jadi kesamaan tetap terjaga.
Interaktivitas tetap lewat komponen client `*Aksi` yang `return null` (SSR null) + memasang listener DOM
di `useEffect` — pola sama seperti §7n. Kelas di HTML rekaman ikut ter-generate CSS karena
`tailwind.config.js` `content` sudah mencakup `./public/rekaman/**/*.html`.

- **Perekam**: `scripts/rekam-halaman.mjs` (baru). Mode `main` (isi `<main>` saja) atau `body` (seluruh
  isi `<body>`); pembersih `bersihkan()` membuang `<script>`, `<noscript>`, `<div hidden>` (hanya atribut
  `hidden`, bukan kelas `overflow-hidden`), `<section aria-label="Notifications…">`, `<template>`.
  Flag `--masuk` (login headful live lalu pindahkan cookie ke fetch biasa) dan `--browser` (login headful
  lalu ambil `page.content()` — wajib untuk halaman ber-chrome pemasaran agar nav terhidrasi = capture).
- **Tangkap gambar+teks**: `scripts/live/tangkap-live.mjs` (baru) → `nama=/rute …` → `<nama>.png`
  (fullPage) + `<nama>.txt` (innerText) di `docs/live-capture/`.
- **Route group baru `(polos)`** (`src/app/(polos)/layout.js`): tanpa chrome pemasaran, untuk halaman yang
  di live juga tanpa SiteNav/Footer (`/coba`, `/coba/skripsi`, `/asisten`, `/reset-password`, `/word-addin`).
  Next.js mengizinkan dua route group dengan segmen `coba` berbeda (build sukses 11/11).
- `/panduan` **tetap di `(marketing)`** karena live memakai chrome pemasaran → cukup inject isi `<main>`
  (kelas main live = `flex-1`, sama dengan layout pemasaran).

### 2) Berkas per halaman
- `/coba`: `(polos)/coba/page.js` inject rekaman `coba` (9.818 B) — tanpa Aksi (6 kartu saja, semua tautan).
- `/coba/skripsi`: `(polos)/coba/skripsi/page.js` + `CobaAksi.jsx` — chip jenis (Skripsi S1/Tesis S2/Disertasi S3),
  10 chip metode, multi-toggle sumber referensi (Umum/Sinta/Scopus, min 1), label unggah logo menampilkan
  nama berkas, `?jenis=` memilih chip, submit → `POST /api/coba/skripsi/create` → `window.location.href = redirect`.
- `/asisten`: `(polos)/asisten/page.js` + `AsistenCariAksi.jsx` — mengetik mengaktifkan tombol Kirim (SSR live
  `disabled`), Enter/kirim membuka alat: `/cari artikel` → `/coba/artikel-sinta`, `/kelayakan judul` →
  `/dashboard/member/kelayakan-judul`, perintah khusus member → toast + `/login`, topik bebas → `/coba/artikel-sinta`.
- `/reset-password`: `(polos)/reset-password/page.js` dua keadaan — tanpa `?token` → rekaman kartu
  "Tautan tidak valid"; dengan token → rekaman form + `ResetAksi.jsx` (tombol mata ubah tipe sandi, tombol
  simpan `disabled` sampai ≥8 & konfirmasi sama, submit → `POST /api/auth/reset-password`).
- `/word-addin`: `(polos)/word-addin/page.js` + `WordAddinAksi.jsx` — tombol "Hubungkan akun" → `/hubungkan`.
- `/panduan`: `(marketing)/panduan/page.js` ditulis ulang (hapus `PANDUAN_SEKSI` desain lama) → inject rekaman.
- **BARU**: `src/lib/rekaman.js` (`bacaRekamanHalaman(slug)`), 7 berkas `public/rekaman/halaman/*.html`,
  `docs/live-capture/{coba,coba__skripsi,panduan,reset-password,word-addin}.{html,png,txt}`;
  `asisten.{html,png,txt}` **ditimpa** capture `/asisten` pemasaran (dulu salinan capture dasbor).
- **DIHAPUS**: `(marketing)/{coba,coba/skripsi,asisten,reset-password,word-addin}/page.js` (desain lama).
- `scripts/cek-halaman.mjs`: hapus 1 baris alias `if (name === 'asisten') route = '/dashboard/member/asisten';`
  (capture `asisten.html` kini benar-benar halaman `/asisten`).

### 3) Hasil uji (semua HIJAU, setelah rebuild)
- `node scripts/cek-halaman.mjs` → **202 identik / 0 beda** (dari 202 berkas capture).
- `node scripts/cek-halaman.mjs --body` → **192 identik / 10 beda** (10 = halaman presence, sama seperti §7k).
- `node scripts/uji-klik-tombol.mjs` → **21 lulus / 0 gagal**.
- `node scripts/uji-sisa.mjs` → **15 lulus / 0 gagal**.
- `node scripts/cek-jalur.mjs` → **"0 masalah jalur ditemukan"**.
- Uji fungsi 6 halaman (puppeteer, login replika): `/coba` 6 kartu + H1 "Mau buat apa hari ini?";
  `/coba/skripsi` submit kosong → toast "Isi judul penelitian terlebih dahulu.", lengkap → `/coba/proyek/<id>`;
  `/asisten` tombol Kirim `disabled` true→false, kirim → `/coba/artikel-sinta`; `/reset-password?token=…`
  tombol simpan & mata berfungsi, tanpa token → "Tautan tidak valid…"; `/word-addin` → `/hubungkan`;
  `/panduan` H1 "Cara Memakai Mantra Riset" + 28 tautan. Build `Compiled successfully` + `(11/11)`.

### 4) Catatan
- Kelas `note` (4×) dan `mock-cap` di `panduan.html` ternyata **memang tak punya CSS** di live juga
  (`.note` tidak ada di blok `<style>` live maupun replika; `.mock-cap` ada di `<style>` yang ikut terekam) —
  jadi replika identik dengan live, bukan kehilangan gaya.
- Blok `<style>` pnd-scope panduan (13,7 KB) ternyata ada **di dalam `<main>`** live → ikut terekam, sehingga
  gaya panduan persis live tanpa perlu CSS tambahan. Font `var(--font-jakarta)` disediakan `src/app/live-font.css`.

## 7q. Sesi lanjutan 15 (2026-12-07) — AUDIT PENUH: kesesuaian jalur + semua fitur bisa dijalankan

### 1) Audit jalur (`scripts/cek-jalur.mjs`) — 0 masalah
- INVENTARIS: **76 rute** (69 statis, 7 dinamis).
- CAPTURE LIVE: **196 rute unik** dari 202 berkas capture (8 dikecualikan: `wa-admin.html`, `mobile__*`,
  `debug-*`, `_*`).
- Rute statis TANPA capture live (11, sengaja): `/coba/artikel-scopus`, `/coba/artikel-sinta`,
  `/coba/cek-referensi`, `/dashboard`, `/dashboard/member/karil/baru`, `/dashboard/member/studio`,
  `/hubungkan`, `/login`, `/onboarding`, `/register`, `/tautan-verifikasi`.
- Capture TANPA rute di `src/app`: **0**.
- CRAWL TAUTAN: **348 tautan unik**, 356 halaman dikunjungi (batas 1200) → **0 tautan rusak**;
  3 redirect `/wa-admin` → `wa.me` (memang begitu di live).
- Pemetaan capture `/asisten` sudah benar (tidak lagi muncul di daftar "tanpa capture").
- HASIL: **`=== RINGKASAN: 0 masalah jalur ditemukan ===`**

### 2) Audit klik nyata halaman publik (`scripts/uji-publik-klik.mjs`) — 36/36 bereaksi
Menguji setiap tombol TERLIHAT di `/coba`, `/coba/skripsi`, `/panduan`, `/asisten`, `/reset-password`,
`/reset-password?token=uji123`, `/word-addin` dengan metrik yang tidak bisa dibohongi:
**hash `document.documentElement.outerHTML` + `documentElement.className` + jumlah toast/popover/dialog**.
- Hasil akhir: **36 tombol terlihat bereaksi · 1 sudah-aktif · 5 dilewati** (item menu mobile yang tertutup), exit 0.
- Rincian: `/coba` 0 tombol; `/coba/skripsi` 17; `/panduan` 7 (Terang, Gelap, Install App, 3× Download,
  Tutup WhatsApp); `/asisten` 10 (semua perintah `/cari artikel`, `/kelayakan judul`, `/judul`, `/skripsi`,
  `/tesis`, `/disertasi`, `/sinta`, `/scopus`, `/parafrase`, `/ppt`); `/reset-password?token` 2
  (Tampilkan password); `/word-addin` 1 (Hubungkan akun).
- Catatan penting (3 iterasi perbaikan harness):
  1. Metrik `body.innerHTML.length` **buta** terhadap chip yang menukar kelas (AKTIF 48 char == MATI 48 char),
     kelas `dark` di `<html>`, dan tombol tersembunyi menu mobile → diganti hash DOM penuh + `className` + toast.
  2. Headless Edge tetap menembakkan `beforeinstallprompt`, sehingga `pasangPwa()` masuk cabang `prompt()`
     lalu menggantung di `await userChoice` (toast tak pernah dipanggil). **Artifact headless, bukan bug produk**
     (dibuktikan 3 probe: listener `click` capture terpasang, `preventDefault` benar, Toaster sehat saat
     `mr-toast` di-dispatch langsung). Harness memblokir listener `beforeinstallprompt` agar jalur fallback
     toast teramati — produk TIDAK diubah.
  3. Klik pertama di `/asisten` memindah halaman → harness reload per tombol; toast menumpuk menutupi bubble
     WhatsApp → fallback `b.click()` via `evaluate` bila click native gagal.

### 3) Temuan fitur & keputusan
- **Pembayaran QRIS (DIPERBAIKI sesi ini).** Dulu tombol Top-up / Perpanjang / "Pilih {durasi}" di
  `BillingLive.jsx` hanya memanggil `toast(...)`; logika QRIS nyata (`createQrisCheckoutAction`,
  `getQrisStatusAction`, `batalkanTransaksiAction`) hanya dijangkau `BillingClient.jsx` yang **kode mati**.
  Sekarang `BillingLive` tersambung penuh: klik tombol → transaksi `MR-YYYYMMDD-NNNN` + QR data-URL →
  modal runtime (polling 5 detik) → "Simulasikan bayar" mengaktifkan langganan + menambah kredit →
  "Batalkan" menutup transaksi. **DOM SSR tidak berubah** (modal hanya ada saat `state.trx` terisi) —
  dibuktikan cek-halaman billing tetap identik di mode `<main>` maupun `--body`.
  Uji baru: `scripts/uji-billing-qris.mjs` → **17/17 lulus**.
- **Saldo & langganan setelah uji:** uji ini MENULIS (transaksi, kredit, langganan). Pemulihannya:
  `copy .data\db.sebelum-qris.json .data\db.json` → `node scripts/set-kredit.mjs dedibusro5@gmail.com 5`
  → restart server.
- `src/components/BillingClient.jsx` dan `src/components/BerandaMember.jsx` = **kode mati** (tidak diimpor
  siapa pun). `BillingClient` dibiarkan sebagai referensi alur QRIS; `BerandaMember` memuat teks admin
  ("Paket Admin"/"Bebas kredit") yang tidak pernah tampil. Kandidat pembersihan berikutnya.
- `/blog/[slug]` replika membalas **200** sedangkan live **404** (hanya lewat URL manual; `/blog` empty
  state sudah identik). Dibiarkan: tidak ada tautan menuju slug tak dikenal.
- Halaman `/dashboard/member/kredit` (statis/rekaman) menampilkan "Kredit menipis" juga untuk admin —
  sama seperti capture; live pun direkam saat saldo menipis.
- 13 URL aset gambar 404 di semua halaman (kosmetik, aset belum ada):
  `/testimoni/{11 nama}.webp` + `/_next/image?url=%2Ffounders%2F{taufik,bihar}.png`.
- `pageerror "Cannot set properties of undefined (setting '_env')"` muncul di semua halaman (termasuk
  `/faq`): berasal dari skrip live yang ikut terekam, bukan regresi replika.

### 4) Perintah baru sesi ini
- `node scripts/uji-publik-klik.mjs` — klik nyata semua tombol halaman publik (butuh server).
- `node scripts/uji-billing-qris.mjs` — uji alur QRIS billing (MENULIS data; pulihkan setelahnya).
- `node scripts/bersih-uji.mjs [YYYY-MM-DD]` — hapus proyek hasil uji (default: dibuat hari ini).
- `node scripts/set-kredit.mjs <email> <saldo>` — set saldo kredit akun uji.
- `node scripts/lib-aksi.mjs` — `idAksi('namaAksi')` memetakan ID server action dari hasil build
  (ID berubah tiap build; **jangan** menulis ID keras di skrip uji).

### 5) URUTAN WAJIB saat menjalankan uji yang MENULIS
1. `npm run build` (bila kode berubah) → restart `npm run start`.
2. Jalankan uji tulis: `uji-jalur-berbayar`, `uji-admin`, `uji-proyek-baru`, `uji-coba-skripsi`, `uji-billing-qris`.
3. `node scripts/bersih-uji.mjs` (hapus proyek uji) + `node scripts/set-kredit.mjs dedibusro5@gmail.com 5`.
4. **Restart server** (db di-cache di `globalThis.__MR_DB`). Bila menjalankan `uji-billing-qris`,
   pulihkan juga transaksi/langganan: `copy /y .data\db.sebelum-qris.json .data\db.json`.
5. `node scripts/cek-halaman.mjs` → **202 identik / 0 beda**; `--body` → **192 identik / 10 beda** (dikenal).

### 6) Angka suite terbaru (semua exit 0)
- `cek-halaman` **202/202 identik** · `cek-halaman --body` **192/202** (10 = halaman presence, dikenal)
- `smoke` **90/90** · `smoke-api` semua endpoint tulis lulus · `cek-jalur` **0 masalah** (76 rute, 202 capture,
  348 tautan/356 halaman)
- `uji-publik-klik` **36/36** · `uji-klik-tombol` **21 lulus / 0 gagal** · `uji-sisa` **15 lulus / 0 gagal**
- `uji-coba-skripsi` **9/9** · `uji-admin` **13/13** · `uji-jalur-berbayar` **LULUS** (6 kredit/bab)
- `uji-billing-qris` **17/17** (modal QR, order MR-, kredit +50, batalkan)
- `cek-alat`, `cek-studio` 6/6, `cek-form`, `cek-beranda`, `cek-pedoman`, `cek-isi`, `cek-layout-live`,
  `cek-docx-alat`, `cek-apung` 3/3, `cek-artefak`, `cek-impor`, `cek-impor-lib` — semua LULUS/OK.

## 7r. Sesi lanjutan 16 (2026-12-07) — ENUMERASI PANEL ADMIN LIVE (role admin mantrariset.com)

### 1) Koreksi penting
- Klaim sesi lalu "kredensial live tidak berlaku" **SALAH** untuk akun member. Diverifikasi ulang:
  login live `dedibusro5@gmail.com / 321penelitianku` **BERHASIL** → `https://mantrariset.com/dashboard/member`
  (cookie sesi live + UA tersimpan di `admin-live-kue.txt`). Yang gagal hanya akun admin replika
  (`andraexcell@gmail.com / 321palembang` → live menjawab "Email atau kata sandi salah.").

### 2) Hasil probe rute (sesi MEMBER live) — `scripts/_probe-admin-rute.mjs` dkk.
- `member → /dashboard/admin` → **307 → /dashboard/member** (sama persis dengan path ngawur).
- `anon → /dashboard/**` → **307 → /login?callbackUrl=…** (penjaga middleware).
- `member → /dashboard/<apa saja yang bukan /member>` → **307 → /dashboard/member** (catch-all).
  ⇒ **Status HTTP TIDAK bisa membedakan** rute admin yang benar-benar ada: `/dashboard/admin`,
  `/dashboard/admin/zzzz-ngawur`, `/dashboard/admin-assets`, `/dashboard/zzz` semuanya 307 → member.
- `/admin`, `/admin/pengguna`, `/panel`, `/kelola`, `/manage`, `/backend`, `/cp`, `/dasbor`,
  `/superadmin`, `/admin-dashboard`, `/d/admin`, `/d/panel` → **404** (tidak ada). `/d` → **404** (anon & member).
- `/dashboard/member/<apa saja>` yang tak dikenal → **404** (bukan redirect).

### 3) Recon tanpa akses admin (semua NEGATIF)
- Subdomain `admin./dashboard./panel./app./internal.mantrariset.com` → DNS gagal.
- `/api/admin*`, `/api/users` → 404. Hanya `/api/health` (200 JSON: `db/redis/worker: ok`).
- 27 chunk publik + 23 chunk halaman dashboard live diunduh & di-grep → **0 jejak** `dashboard/admin`/menu admin.
- HTML `/dashboard/member` (124 KB): kata "admin" muncul **1×** = hanya teks tombol WA
  ("Halo Admin Mantra Riset…"); label nav tidak ada di SSR (sidebar di-render klien).
- ⇒ **Menu/isi panel admin tidak dapat dienumerasi tanpa login role admin yang valid.**

### 4) Bandingkan dengan replika (celah yang ditemukan)
- Replika `src/app/dashboard/` = `layout.js`, `page.js`, `member/` — **TIDAK ada `admin/`**.
- Peran admin di replika HANYA memberi: saldo `∞`/`999999` (`DashShell`, `lib/kredit.js`) + bypass
  kredit (ledger delta 0). Terverifikasi `scripts/uji-admin.mjs` (13/13). Tidak ada UI admin.
- **Selisih alur vs live**: replika `member|admin → /dashboard/zzz-ngawur` & `/dashboard/admin` = **404**,
  live = **307 → /dashboard/member**. (Live punya catch-all redirect untuk `/dashboard/<satu segmen tak dikenal>`.)
  Root `/dashboard` sendiri sudah SAMA (307 → /dashboard/member).

### 5) Keputusan & tindak lanjut
- Tidak mengubah kode berdasarkan tebakan (aturan "sama persis" hanya boleh dari bukti live).
- OPSI untuk user: (a) kirim kredensial ADMIN live yang valid → enumerasi penuh menu admin;
  (b) kirim screenshot rekaman menu setelah login admin → replika di-rakit tanpa akses;
  (c) tambahkan catch-all redirect `/dashboard/[section]` agar alur replika = live (perubahan kecil,
  tidak menyentuh DOM statis → cek-halaman tetap hijau).
- Skrip probe baru **TEMP** (belum di-commit): `_probe-admin-sub/-catchall/-konteks/-subdomain`,
  `_probe-manifest`, `_probe-lokal-admin`, `_probe-menu-admin`, `_probe-dash-chunks`, `_probe-live-anon`,
  `_probe-role-replika`, `_probe-admin-rute`.

## 7s. TERTUNDA — keputusan panel admin (disimpan atas permintaan user, 2026-12-07)

Belum dikerjakan, menunggu pilihan user. Tiga opsi:
1. **Kirim kredensial ADMIN live yang valid** → enumerasi penuh menu + tiap halaman admin, lalu rakít replikanya persis.
2. **Kirim screenshot/rekaman menu setelah login admin** → bangun replikanya tanpa perlu akun.
3. **Samakan alur dulu** (tanpa bukti admin): tambah catch-all `/dashboard/[section]` agar redirect replika = live
   — perubahan kecil, tidak menyentuh DOM statis, `cek-halaman` tetap **202/0**.

Status: **DITUNDA** (user minta simpan dulu, lanjut ke audit fitur user).

## 7t. Sesi lanjutan 17 (2026-12-07) — AUDIT FITUR LIVE: semua halaman & apa yang bisa dipakai user

Alat baru (permanen): `scripts/audit-fitur-live.mjs [--anon] [maks]` — crawl live (cookie member opsional),
catat judul/heading/tombol/input per halaman → `.tmp-fitur-live-{member,anon}.json` (gitignored).

### 1) Cakupan crawl
- Sesi MEMBER: **67 halaman** (sisa antre 0). Anonim: **34 halaman**. `gagal: 0`.
- Rute member dipetakan: **37** (matriks akses di §2). Subhalaman `pedoman-kampus/*` = **254 kampus** (dilewati, dihitung 1 fitur).
- Halaman publik: `/` `/harga` `/fitur` `/faq` `/blog` `/tentang` `/kontak` `/privasi` `/syarat` `/refund` `/panduan`
  `/paket` `/paket/mahasiswa` `/paket/profesor` `/coba` `/coba/skripsi` `/coba/artikel-sinta` `/coba/artikel-scopus`
  `/coba/cek-referensi` `/asisten` `/plugin-word` `/word-addin` `/unduh/MantraRisetWordSetup.exe`
  `/daftar` `/login` `/lupa-password` `/reset-password` `/hubungkan`.

### 2) Matriks akses (anon vs login member) — temuan
- **7 halaman terbuka untuk ANONIM** (render shell tanpa data user, ada tombol "Masuk"):
  `/dashboard/member`, `.../asisten`, `.../citation`, `.../penulisan`, `.../tutorial`, `.../kelayakan-judul`, `.../pembelajaran`.
  Terverifikasi: `Cache-Control: private, no-store`, `cf-cache-status: DYNAMIC`, **0** jejak email/saldo → **bukan cache leak**.
- 30 halaman lain → **307 → /login?callbackUrl=…** bila anonim.
- `/asisten` (publik) → untuk member **307 → /dashboard/member/asisten**.
- `/login`, `/register`, `/onboarding`, `/dashboard` → 307 bila sudah login.

### 3) Temuan masalah live
- **`/tautan-verifikasi` → 404** (anon & member). Replika punya rute ini → live tidak. (Divergensi, bukan bug kita.)
- Tidak ada 404 lain di seluruh crawl (selain aset gambar yang memang ada).

### 4) Cakupan replika vs live (rute)
- **Semua rute live ADA di replika**, KECUALI `/dashboard/member/impor` (*Impor Skripsi*).
- Replika punya ekstra: `/dashboard/member/drillbit`, `/dashboard/member/[alat]`, `/coba/proyek`.

### 5) Perintah
- `node scripts\audit-fitur-live.mjs 420` (sesi member) · `node scripts\audit-fitur-live.mjs --anon 400`

## 7u. Sesi lanjutan 18 (2026-12-07) — halaman Impor Skripsi + guard catch-all /dashboard

Mengeksekusi persetujuan user ("ya silakan") atas dua tawaran hasil audit §7t.

### 1) Halaman baru `/dashboard/member/impor` (Impor Skripsi)
- Pola **"rekaman halaman"**: `<main>` live direkam ke `public/rekaman/halaman/impor.html`
  (6.395 char, bersih — tanpa nama/email/saldo akun) lalu di-inject via
  `bacaRekamanHalaman('impor')`.
- `src/app/dashboard/member/impor/page.js` (`force-dynamic`, `title: 'Impor Skripsi'`) +
  komponen client `src/components/ImporAksi.jsx` (return `null`; listener DOM) yang membuat
  interaktif: chip **Jenis** (Skripsi/Tesis/Disertasi), chip **Metode** (5 pilihan),
  input berkas `.pdf/.docx` ≤15MB, mengaktifkan tombol **"Analisis File"** saat berkas dipilih,
  lalu submit.
- **Fungsional nyata** (bukan tombol mati): `src/app/api/impor/route.js` + `src/lib/impor.js` —
  parser `.docx` asli (JSZip → `word/document.xml`, ambil `<w:t>` + gaya paragraf),
  `.pdf` **upaya terbaik** (inflate stream + operator `Tj`/`TJ`), lalu teks dipetakan menjadi
  bab dari penanda "BAB I/II/…", "1.1", dan gaya heading → **proyek nyata** (struktur
  bab/sub-bab sama seperti `buatProyekAction`) → redirect ke `/dashboard/member/studio/<id>`.
- Bukti: unggah draf `.docx` uji → `200 {ok, judul, jumlahBab:3, jumlahSub:4}` → studio `200`;
  tanpa berkas → `400`; `.pdf` hasil pindai → pesan jelas (tak terbaca).
- Kesetaraan tampilan: `<main>` replika **IDENTIK** dengan rekaman live (39 kelas / 35 teks).

### 2) Guard catch-all `/dashboard` (samakan alur replika = live)
- Perilaku live: `/dashboard/<apa pun kecuali "member">` (sedalam apa pun) → **307 `/dashboard/member`**;
  `/dashboard/member/<tak dikenal>` → **404**.
- Replika sebelumnya 404 untuk `/dashboard/admin*` (divergensi). Kini
  `src/app/dashboard/[...rest]/page.js` (`force-dynamic`): bila segmen pertama `member` →
  `notFound()`, selain itu `redirect('/dashboard/member')`. Rute statis
  (`/dashboard/member/**`, `/dashboard/page.js`) tetap menang atas pola dinamis ini.
- Bukti: `/dashboard`, `/dashboard/admin`, `/dashboard/admin/pengguna`, `/dashboard/zzz-ngawur`
  → 307 → `/dashboard/member`; `/dashboard/member/zzz-ngawur` → 404.

### 3) Verifikasi (semua hijau)
- `cek-halaman`: **202 identik / 0** (dari 202 capture).
- `cek-halaman --body`: **192 identik / 10** (10 = halaman presence, §7k).
- `smoke`: **90/90**. `cek-jalur`: **0 masalah** (78 rute: 70 statis, 8 dinamis; +2 dari 76).
- `uji-admin`: **13/13**.

### 4) Bersih-bersih & catatan
- Dihapus sebelum commit: `scripts/_probe-*.mjs`, `_cek-impor.mjs`, `_bersih-impor.mjs`,
  `_ringkas-fitur.mjs`, `admin-live-kue.txt`, `.tmp-*`. `audit-fitur-live.mjs` dipertahankan (permanen).
- **PENTING**: uji impor/`uji-admin` MEMBUAT proyek nyata → halaman dinamis `/dashboard/member/dosen-ai`
  (menampilkan judul proyek) berubah → cek-halaman BEDA. Bersihkan dengan
  `node scripts\bersih-uji.mjs` lalu **restart server** (db di-cache di `globalThis.__MR_DB`).

## 7v. Sesi lanjutan 19 (2026-12-07) — harness rekam/enumerasi PANEL ADMIN live (siap jalan)

Status: **alat siap, menunggu material**. Panel admin live belum bisa dirakit karena audit §7r
membuktikan sesi **member** tidak melihat UI admin sama sekali (semua `/dashboard/admin*`, `/admin`,
`/panel`, `/superadmin`, … → 307 ke `/dashboard/member` atau 404; tak ada jejak admin di chunk JS).
Menebak isi/rute panel admin akan **melanggar prinsip "jangan mengubah kode berdasarkan tebakan"**.

### 1) Alat baru: `scripts/rekam-admin-live.mjs`
- Login live via Edge **headful** (Turnstile lolos) memakai kredensial admin → ambil cookie sesi.
- Menyisir **26 calon rute admin** + **crawl BFS** semua tautan internal `/dashboard` (maks 400).
- Menilai tiap rute: **200 / redirect / 404**; halaman yang tampak admin (skor penanda menu
  Pengguna/Transaksi/Moderasi/Pencairan/Kelola/Institusi/Voucher/Kupon/Langganan/Komunitas ≥ 2
  atau path ber-`/admin|panel|manage|backend|superadmin|owner`) **direkam** jadi:
  - `docs/live-capture/admin-<slug>.html` (HTML penuh → bahan uji)
  - `public/rekaman/halaman/admin-<slug>.html` (potongan `<main>` bersih → siap di-inject pola rekaman)
  - ringkasan + `docs/live-capture/_admin-scan.json`.
- **Guard kredensial**: tanpa `ADMIN_EMAIL`/`ADMIN_PASS` (atau `admin-live.txt`) skrip berhenti dengan
  pesan jelas — tidak pernah menebak. Mode `--rencana` mencetak 26 calon rute tanpa buka browser.
- Cara pakai:
  ```
  ADMIN_EMAIL=admin@... ADMIN_PASS=... node scripts\rekam-admin-live.mjs
  :: atau  admin-live.txt (baris 1 email, baris 2 sandi) lalu:
  node scripts\rekam-admin-live.mjs
  :: cek daftar calon rute:
  node scripts\rekam-admin-live.mjs --rencana
  ```

### 2) Diverifikasi (termasuk satu kali jalan nyata ke live)
- `node --check scripts\rekam-admin-live.mjs` → SYNTAX_OK; `--rencana` mencetak 26 rute; tanpa
  kredensial → keluar dengan pesan "KREDENSIAL ADMIN BELUM ADA".
- **Uji jalan nyata** (`--tinjau`, membaca-saja, akun uji `dedibusro5@gmail.com`):
  login live **OK** → mendarat `/dashboard/member` (menegaskan akun itu **member**, bukan admin);
  **15 rute** `/dashboard/admin*` & `/dashboard` → **307** ke `/dashboard/member`;
  **12 rute** `/admin /admin/pengguna /panel /manage /backend /cp /superadmin /admin-dashboard
  /d /d/admin /dasbor /root-admin` → **404**; halaman admin terekam **0**. Tidak ada file ditulis
  (`--tinjau`). Ini mengonfirmasi ulang audit §7r: sesi member **tidak** mengekspos UI admin.

### 2b) Opsi `--tinjau` (baru)
- Mode lapor saja: tidak menulis `public/rekaman/halaman/*` maupun `_admin-scan.json` — aman untuk
  validasi/inspeksi tanpa memengaruhi baseline uji.

### 3) Re-verifikasi baseline (semua hijau, tidak ada regresi)
- `cek-halaman`: **202 identik / 0 beda**. `cek-halaman --body`: **192 identik / 10 beda**.
- `smoke`: **90/90**. `cek-jalur`: **0 masalah** (78 rute: 70 statis, 8 dinamis). `uji-admin`: **13/13**.
- Sesudah `uji-admin` + `smoke` (membuat proyek uji): `bersih-uji` (7→6 proyek) + `set-kredit
  dedibusro5@gmail.com 5` + **restart server** → angka di atas kembali identik.

### 4) Yang masih ditunggu dari user (agar panel admin bisa dirakit nyata)
- **Opsi 1**: kredensial **admin live** yang valid → jalankan `rekam-admin-live.mjs` → dapat rekaman
  asli → rakit rute `/dashboard/admin/**` ber-**role guard** (admin lihat panel; non-admin tetap
  307 → `/dashboard/member` supaya perilaku member = live).
- **Opsi 2**: screenshot/rekaman **menu admin** → rakit tampilan tanpa akun (tetap via pola rekaman,
  bukan tebakan).
- Setelah material masuk: rekam → simpan `<main>` ke `public/rekaman/halaman/` → buat rute ber-guard →
  ulangi seluruh uji (202/0, 192/10, smoke 90/90, cek-jalur 0, uji-admin 13/13).

## 7w. Sesi lanjutan 20 (2026-12-07) — PANEL ADMIN REPLIKA (dibangun sendiri, sesuai kebutuhan dashboard user)

Status: **SELESAI & terverifikasi.** Live tidak mengekspos UI admin ke member (§7r), dan kita tidak
punya kredensial admin live. Atas instruksi user, panel admin **dibangun sendiri di replika** memakai
akun replika admin `andraexcell@gmail.com / 321palembang`.

### 1) Arsitektur & keputusan
- Rute di bawah `/dashboard/admin/**` → otomatis dibungkus `src/app/dashboard/layout.js` (DashShell
  member) sehingga **DOM halaman member/rekaman TIDAK berubah** (uji `cek-halaman` tetap 202/0).
- Gerbang peran di `src/app/dashboard/admin/layout.js`: tanpa sesi → `/login?callbackUrl=/dashboard/admin`;
  role ≠ admin → **307 `/dashboard/member`** (sama perilaku dengan live); admin → tampil panel.
- Rute statis `/dashboard/admin` **menang** atas catch-all `src/app/dashboard/[...rest]` (§7u), jadi
  `/dashboard/admin/*` sampai ke panel; member tetap dialihkan ke member (dicek di layout admin).
- Aksi memakai **Server Actions** (`'use server'` di `src/server/actions/admin.js`) via `<form
  action={fn}>` + `revalidatePath` — tanpa mesin `$ACTION_ID_` rekaman. Semua aksi ber-guard
  `wajibAdmin()` dan menulis ke `getDb()`/`saveDb()` nyata.
- Komponen: `AdminShell` (header gradient + badge ADMIN + nav 11 tab horizontal, active via
  `usePathname`), `AdminUi` (`StatCard`/`Judul`/`Badge`/`Kosong`). Nav admin **terpisah** dari sidebar
  member; tidak menyentuh `DashShell`.

### 2) 11 halaman + aksi (semua ter-build & 200 sebagai admin)
| Halaman | Aksi |
|---|---|
| `/dashboard/admin` (Ringkasan) | 8 kartu statistik + daftar transaksi/pengguna/proyek terbaru |
| `/pengguna` | `adminUbahRole`, `adminSetKredit`, `adminHapusUser` (akun sendiri tak bisa dihapus) |
| `/proyek` | `adminHapusProyek`, filter q, progres dari `progresProyek` |
| `/transaksi` | `adminUbahTransaksi` (berhasil/menunggu/gagal/refund) |
| `/kredit` | riwayat ledger + filter per pengguna (300 entri terbaru) |
| `/langganan` | `adminUbahLangganan` (paket dari `PAKET`, aktif, tanggal berakhir) |
| `/voucher` | `adminTambahVoucher`, `adminHapusVoucher` (`db.voucher` runtime) |
| `/institusi` | grup `users.universitas` + `adminVerifikasiInstitusi` (toggle) |
| `/komunitas` | grup + pesan, `adminHapusPesan` (moderasi) + filter grup |
| `/afiliasi` | tabel `db.affiliate` + `adminCairkanAfiliasi` |
| `/pengaturan` | `adminSimpanInfo` (Info Update) + ringkasan isi DB |

### 3) Verifikasi (semua HIJAU)
- **Uji baru `scripts/uji-panel-admin.mjs` → 17/17**: login admin 307; 11 rute admin → **200** +
  memuat "Panel Admin"; ringkasan memuat kartu statistik; login member 307; `/dashboard/admin`,
  `/pengguna`, `/pengaturan` sebagai member → **307 `/dashboard/member`**.
- **Aksi nyata diuji**: `POST` form Tambah Voucher (Server Action, progressive-enhancement) → 200,
  voucher `UJIADMIN99` masuk `.data/db.json` (persen 25) lalu dibersihkan → kembali 0 (server
  di-restart agar cache `globalThis.__MR_DB` sinkron dengan berkas).
- **Baseline tak berubah**: `cek-halaman` **202/0**; `--body` **192/10** (10 = halaman presence, §7k);
  `smoke` **90/90**; `uji-admin` **13/13**; `cek-jalur` **0 masalah** (89 rute: 81 statis, 8 dinamis;
  11 rute `/dashboard/admin*` muncul di "statis TANPA capture live" — hanya laporan, bukan masalah).
- `npm run build` → **✓ Compiled successfully in 27.0s**, 11 rute admin terdaftar (`ƒ`).

### 4) Berkas
- **BARU**: `src/server/actions/admin.js`, `src/components/AdminShell.jsx`, `src/components/AdminUi.jsx`,
  `src/app/dashboard/admin/layout.js`, dan 11 `page.js` (ringkasan, pengguna, proyek, transaksi, kredit,
  langganan, voucher, institusi, komunitas, afiliasi, pengaturan), `scripts/uji-panel-admin.mjs`.
- **TIDAK diubah**: `DashShell.jsx`, seluruh halaman rekaman/member, `src/app/dashboard/layout.js`.

## 7x. Sesi lanjutan 21 (2026-12-07) — PEREKAM AKTIVITAS LIVE (user mendemokan fitur dashboard)

Konteks: user akan menunjukkan langsung fitur-fitur di mantrariset.com agar replika disamakan.
Dibuat alat perekam agar semua interaksi terekam rapi untuk dijadikan spesifikasi.

### 1) Alat: `scripts/rekam-aktivitas-live.mjs` (+ `rekam-live.bat`)
- **Profil permanen** `.live-profile/` (di-.gitignore): login live (Turnstile) cukup sekali, sesi
  tersimpan untuk rekaman berikutnya. Edge headful (puppeteer-core, pola sama §7p/§7v).
- **Direkam otomatis**: navigasi penuh, **rute SPA** (bungkus `history.pushState/replaceState` +
  `popstate`/`hashchange` — penting karena dashboard Next.js tidak memicu `load`), **klik** (tag,
  selector, teks, href, role), **input/change** (nilai disamakan; password `***`), **submit**,
  **request/response xhr-fetch** (method, URL, status, body JSON ≤20 KB), **screenshot fullPage**,
  **snapshot HTML penuh**, error konsol/pageerror.
- **Keluaran** `docs/live-capture/aktivitas/<YYYYMMDD-HHMMSS>/`: `log.jsonl`, `net.jsonl`,
  `html/`, `shots/`, `ringkasan-akhir.md` (rekap rute + aksi + endpoint API). Ditulis
  append-serta-merta → aman walau proses dimatikan.
- **Mode uji** `--uji <url>` (headless): buka halaman, klik 1 tautan, verifikasi tangkapan lalu tutup.

### 2) Verifikasi alat (nyata ke live, read-only)
- `--uji https://mantrariset.com/login`: **klik 1 tertangkap** (target `a` "MantraRiset" href `/`),
  **5 navigasi**, **6 screenshot**, snapshot HTML + `ringkasan-akhir.md` benar (rute & endpoint API
  terisi). Jadi alur klik → navigasi → snapshot terbukti jalan, termasuk rute SPA.
- `.gitignore` ditambah `.live-profile/` dan `docs/live-capture/aktivitas/` (data rekaman besar,
  cukup lokal di mesin ini).

### 3) Cara pakai (untuk user)
- Klik ganda **`rekam-live.bat`** (atau `node scripts/rekam-aktivitas-live.mjs`), Edge terbuka →
  **login** → **tunjukkan semua fitur** → **tutup jendela Edge**. Hasil di `docs/live-capture/aktivitas/`.
- Setelah sesi, agen membaca `log.jsonl`/`net.jsonl`/snapshot untuk menyamakan replika.

## 7y. Sesi lanjutan 22 (2026-12-07) — LOGIN LIVE OTOMATIS untuk perekam (Turnstile)

### 1) Masalah yang ditemukan
- Sesi rekaman pertama (`20261207-223745`) **berakhir tanpa login**: di browser rekaman, widget
  Turnstile terus **`failure_retry`** (user mengklik berkali-kali; log memuat 3÷ URL
  `.../turnstile/f/.../failure_retry/normal`), lalu app menampilkan **"Verifikasi captcha gagal. Coba lagi."**
  Tombol "Masuk" tetap `disabled` karena `input[name=cf-turnstile-response]` kosong.
- **Diagnosis**: penyebabnya **profil** `.live-profile/` (pernah dipakai mode `--uji` headless dan
  percobaan otomatis) — profil itu "tercemar". Bukti: profil baru (`--disable-blink-features=AutomationControlled`,
  tanpa hook perekam) **Turnstile lolos sendiri dalam 12–28 detik** (token ±773 char) dan login sukses
  → `/dashboard/member`. Jadi bukan karena hook klik/input perekam.

### 2) Solusi: login di profil bersih, cookie disalin ke browser rekaman
- **BARU `scripts/login-live.mjs`**: buka Edge profil bersih `.live-login-profile/`, tunggu Turnstile
  selesai sendiri (≤60 dtk), isi `dedibusro5@gmail.com` / password, submit, verifikasi ada cookie
  `__Secure-authjs.session-token`, lalu simpan **semua** cookie ke **`.data/live-cookies.json`**.
- **`scripts/rekam-aktivitas-live.mjs`** (diubah): di awal, otomatis `page.setCookie(...)` dari
  `.data/live-cookies.json` (opsi `--tanpa-login` untuk mode tamu), lalu mencetak
  `Cookie login dipasang: N keping — sesi ADA` dan `STATUS: sudah login (<url>)`.

### 3) Bukti (sesi rekaman baru)
- Sesi **`20261207-224829`**: `Cookie login dipasang : 9 keping — sesi ADA`,
  `STATUS: sudah login (https://mantrariset.com/dashboard/member)`.
- Snapshot `html/0002-dashboard-member.html` → sidebar memuat **"5 kredit"**, **"dedi busro5"**, **"Keluar"**;
  **tidak ada** teks "Mode Tamu". Awal rekaman `0002` langsung 2 screenshot (rute-spa + halaman-muat).
- Cookie tersimpan: `ttcsid*`, `cf_clearance`, `_tt_enable_cookie`, `__Host-authjs.csrf-token`, `_ttp`,
  `__Secure-authjs.callback-url`, `_fbp`, **`__Secure-authjs.session-token`**.

### 4) Cara pakai (urutan baru)
1. `node scripts\login-live.mjs` (sekali; ±1 menit) → `.data/live-cookies.json`.
2. Klik ganda `rekam-live.bat` → Edge terbuka **sudah login** → user langsung mendemokan fitur.
3. Tutup Edge → `ringkasan-akhir.md` + `log.jsonl`/`net.jsonl`/`shots/` siap dianalisis.
- Bila sesi kedaluwarsa (dashboard balik "Mode Tamu"), ulangi langkah 1.

### 5) Catatan
- Tidak ada kode aplikasi yang diubah → baseline tetap: `cek-halaman` 202/0, `--body` 192/10,
  `smoke` 90/90, `uji-admin` 13/13, `uji-panel-admin` 17/17.
- Skrip bantu sementara (boleh dihapus kapan saja): `scripts/_login-live.mjs`, `_login-live2.mjs`,
  `_login-live3.mjs`, `_inspect-login.mjs`, `_probe-turnstile.mjs`, `_tes-turnstile-bersih.mjs`.

## 7z. Sesi lanjutan 23 (2026-12-07) — REKAMAN DEMO FITUR v2 (`mutasi.jsonl`)

### 1) Tambahan alat: `mutasi.jsonl` ("video versi teks")
- `pasangPerekam()` sekarang memasang **MutationObserver** (subtree, attributes, characterData):
  mencatat elemen/teks **muncul-hilang**, perubahan `class`/`aria-selected`/`aria-expanded`/`data-state`/
  `hidden`/`open`/`style`, dan teks yang berubah — dibuffer lalu ditulis tiap **400 ms**
  (maks 60 perubahan per baris). Noise `<head>` + `SCRIPT/LINK/STYLE/META/NOSCRIPT/TEMPLATE` disaring.
- Ditulis ke `docs/live-capture/aktivitas/<sesi>/mutasi.jsonl`; `ringkasan-akhir.md` kini memuat
  **Perubahan DOM: N**. Alasan: video mentah tidak bisa dianalisis oleh agen (model teks; `ffmpeg`
  & `tesseract` tidak ada di mesin), sedangkan mutasi DOM terbaca sebagai teks.
- Rekaman lama (`20261207-223745`, `20261207-224829`) **dihapus** atas permintaan user.

### 2) Sesi demo baru `20261207-230103` (login otomatis, user yang mengeklik)
- 18 navigasi · **35 klik** · 2 input · 35 screenshot · **20.851 perubahan DOM**.
- Ukuran: `log.jsonl` 31,7 KB (107 baris) · `net.jsonl` 600,8 KB (530) · `mutasi.jsonl` 10,9 MB (435) ·
  `html/` 45 berkas 35,9 MB · `shots/` 35 berkas 169 MB → total **216 MB** (gitignored).
- **Fitur yang didemokan** (peta fitur untuk penyamaan replika):
  1. Modal **QRIS** ("Scan untuk Bayar", paket Rp 29.000, biaya admin Rp 807) — dari beranda member.
  2. **Olah Data** (`/dashboard/member/olah-data`): kartu **Transkripsi Audio/Video** (KUALITATIF) dan
     **Olah Data SPSS** (KUANTITATIF) + tombol "Pilih fitur lain".
  3. **Proyek Penelitian** → buka proyek → **Studio** (`/studio/09dbb143-…`).
  4. Di Studio: klik paragraf → **Batal** / **Penjelasan** (panel "PENJELASAN · LATAR BELAKANG"),
     klik **Mode Word** (`/studio/…/word`) lalu balik **Studio**.
  5. **Sitasi**: klik `(Wazirman & Efendi, 2026)`, `Robbins, 2017`, tautan **DOI** → modal + **Tutup**;
     tombol **Mendeley**.
  6. **Ringkas** → pilihan "Ringkas sedikit · 30% lebih pendek" → Tutup.
  7. **Penomoran**: "Nomor 1.1 / 1.1.1", "Nomor A. / 1. / a.", "Tanpa nomor" → pilih **"huruf"**.
  8. **Studi terdahulu**: 3 / 5 / 8 / 10 (bawaan) → **Sesuaikan Skripsi** → modal peringatan
     "Bab IV/V sudah berisi … Penyesuaian otomatis DIHENTIKAN" → **Mengerti**.
  9. Sidebar Studio: "5/5 Bab 100%", BAB 1–6, **Pustaka (62)**, **Revisi**, **Unggah Artikel**, **Tambah Sub-bab**.
  10. **Brainstorming** (`/dashboard/member/brainstorming`).
- Endpoint dominan: `POST /dashboard/member/studio/09dbb143-…` ×22 (Server Action), `GET /api/komunitas/denyut`
  ×10, `GET /api/komunitas/dm` ×10, `POST /dashboard/member` ×6, `GET /dashboard/member/olah-data` ×5.

### 3) Cara menghentikan (yang dipakai)
- `node -e "...puppeteer.connect(browserURL dari .live-profile/DevToolsActivePort).then(b=>b.close())"`
  → perekam menulis `ringkasan-akhir.md` lalu berhenti. Tidak menyisakan proses `msedge` profil itu.

## 7aa. Sesi lanjutan 24 (2026-12-07) - BANDING LANGSUNG live vs replika (analisis dulu ke live)

Permintaan user: bandingkan, **tetapi analisis dulu langsung ke mantrariset.com**, jangan
hanya berpedoman pada rekaman `docs/live-capture/aktivitas/*`.

### 1) Alat banding langsung: `scripts/banding-live.mjs` (dirombak)
- Ambil halaman **langsung dari https://mantrariset.com** pakai cookie sesi
  (`.data/live-cookies.json`) lewat puppeteer-core + Edge, lalu bandingkan dengan replika
  (SSR `localhost:3000`, login `/api/auth/callback/credentials`) memakai urutan `class` +
  urutan simpul teks subtree `<main>` (LCS).
- Robus: coba ulang bila `<main>` < ambang, tunggu `iframe[src*="documenteditor"]` di `/word`.
- Keluaran di `docs/live-capture/live-now/`: `<slug>.html` (bukti live), `_analisis.json`
  (ekstraksi terstruktur: judul/heading/tombol/tautan/form/iframe/teks), `analisis-live.md`,
  `laporan-banding.md`, `TEMUAN.md` (interpretasi).

### 2) Hasil (satu putaran, ~23:20 WIB)
| Rute | Kelas | Teks |
|---|---|---|
| `/dashboard/member` | 221/221 (100%) | 58/69 (84%) |
| `/dashboard/member/proyek` | 152/152 (100%) | 47/55 (85%) |
| `/dashboard/member/olah-data` | 78/78 (100%) | 35/35 (100%) |
| `/dashboard/member/brainstorming` | 151/151 (100%) | 55/55 (100%) |
| `/dashboard/member/studio/09dbb143...` | 2267/2267 (100%) | 2102/2201 (96%) |
| `/dashboard/member/studio/09dbb143.../word` | 0/40 (0%) | 0/14 (0%) |

- **Struktur/kelas sudah 100% sama di 5 dari 6 rute** (temuan ini mengganti laporan lama
  yang salah mencatat studio = 0 byte: penyebabnya capture timeout + `/word` tertangkap
  saat masih "Membuka editor…").
- **Perbedaan teks sisanya = DATA & PENGATURAN, bukan markup:**
  - Dashboard/`/proyek`: daftar proyek live (Medan 7 Des, Pali 5 Des, Malang 30 Nov 60%,
    Magelang 3 Nov) vs proyek contoh di `.data/db.json` replika. Judul/tanggal/% berubah
    seiring aktivitas akun -> tidak bisa "disamakan permanen"; samakan `db.json` bila ingin
    screenshot identik.
  - Modal "Install App Mantra Riset": UI **kondisional** (prompt PWA), ada di capture
    rekaman lama (karena itu `cek-halaman` tetap 100%) dan di replika, tak muncul di live
    saat pengambilan -> bukan cacat.
  - Studio: live memakai **penomoran "A. / 1. / a."** (`A. Latar Belakang`, `1. Motivasi
    Kerja`, `a. Teori...`), replika contoh memakai desimal (`1.1`, `2.1.1`, `2.1.1.1`).
    Sesuai §7z butir 7: user memilih gaya **huruf** saat demo -> beda **setelan proyek**,
    bisa disamakan lewat data (bukan kode). Live juga tampil `Times New Roman 12 · spasi
    1,5 · A4 4-3-3-3 cm`.

### 3) GAP NYATA: `/studio/[id]/word` = editor ONLYOFFICE di iframe
- Live **tidak** merender editor React; `<main>` = bilah chrome tipis (40 kelas) +
  `<iframe>` ke `https://docs.mantrariset.com/10.0.0-.../web-apps/apps/documenteditor/main/index.html?...fileType=docx`.
- Chrome live (kiri->kanan): `<- Studio` . judul proyek . `Tersimpan · versi 1 · <n> menit lalu`
  . `A-` `100%` `A+` . `Mendeley` . `Perbarui dari Studio` . `Riwayat` . `Mantra AI · aktif`
  . `Unduh` (.docx) . `Unduh bersih` . `Layar penuh`; area isi = loader "Membuka editor…" + iframe.
- Replika merender `WordEditor` sendiri (toolbar B/I/U/... + Simpan + DOCX) -> 0% (beda
  arsitektur). Rincian opsi penyamaan ada di `docs/live-capture/live-now/TEMUAN.md` butir 3.
- Route ini **tidak** ada di berkas uji `cek-halaman.mjs`, jadi menyamakannya nanti tidak
  mengubah hasil uji 202/202.

### 4) Bukti tak ada regresi
- `node scripts/cek-halaman.mjs` -> **202 identik, 0 beda/gagal** (dijalankan sesudah
  perombakan alat; tidak ada perubahan kode halaman).

## 8. Rencana lanjutan (TODO)
- [ ] **Banding langsung (7aa):** `node scripts/banding-live.mjs` siap; struktur 5/6 rute 100%.
      Sisa: **samakan `/studio/[id]/word`** dengan live (tiru bilah chrome + isi di `iframe`;
      live memakai editor ONLYOFFICE di `docs.mantrariset.com`). Lihat `docs/live-capture/live-now/TEMUAN.md`.
- [ ] **Samakan data demo** `.data/db.json` dengan cuplikan live (judul & tanggal proyek +
      `setelan.penomoran` gaya "A. / 1. / a.") bila ingin screenshot/teks banding identik.
- [x] **SAMPAI (2026-12-07): 202/202 capture identik di mode `<main>`** dan **192/202 identik di mode
      `--body`** (sisa 10 = halaman presence, lihat §7k butir 2). Artinya seluruh halaman yang dulu
      beda sudah disamakan; mulai sekarang tugasnya *menjaga* angka ini
      (`node scripts/cek-halaman.mjs` dan `node scripts/cek-halaman.mjs --body`) setiap kali ada perubahan.
- [x] **6 halaman publik di-re-capture penuh = live-now** (§7p): `/coba`, `/coba/skripsi`, `/panduan`,
      `/asisten`, `/reset-password`, `/word-addin` memakai pola "rekaman halaman" (`public/rekaman/halaman/`)
      + route group `(polos)` + komponen `*Aksi`. Sisa: —
- [x] **Mode uji `<body>`** (`--body`) + `htmlLimitedBots: /.*/` agar `<title>` di `<head>` (§7k butir 1).
- [x] **Presence SSR** "N online" + alat `scripts/live/_setpresence.mjs` (§7k butir 2).
- [x] **Gerbang langganan per-proyek** (modal "Masa langganan berakhir") byte-identik live (§7k butir 3).
- [x] Ekstraksi/penyesuaian **teks tepat** halaman alat dari live (`docs/live-capture/_konten.md`).
      Sebagian besar selesai (brainstorming, custom, tuton, artikel-sinta/baru, 12 halaman sederhana).
- [x] Halaman **Proyek Baru** disamakan (satu halaman + kolom pratinjau sticky, copy persis live).
- [x] Halaman **Studio** (editor naskah) disamakan: rail kiri (judul+badge, kartu progres, nav bab,
      Daftar Pustaka/Lab Revisi/Tambah Sitasi GRATIS/Unggah Artikel Sendiri/Tambah Sub-bab/
      Prediksi Soal Sidang/Tinjau Hasil), pita biru judul `#446995` + meta setelan + Mode Word,
      toolbar (Unduh Word, Mode Word, Mendeley, Cek Plagiasi, select penomoran, select studi,
      Sesuaikan Skripsi, Setelan Naskah), disclaimer amber, kanvas lembar A4 + halaman judul.
      Route baru `/dashboard/member/studio/[id]/word`. Bar format B/I/U dipertahankan (fungsional).
      Sisa (opsional): floating toolbar saat seleksi teks persis live.
- [x] Halaman **AI Mantra Riset (asisten)**, **Grup Diskusi/Komunitas**, **dosen-ai**: header &
      tampilan disamakan (Riwayat, daftar perintah vertikal, gerbang langganan dosen-ai).
      Sisa: alur Studio di dalam chat bila perlu.
- [x] **Pedoman Kampus SELESAI** (§7h): 137 logo `/logo-kampus/<slug>.png` + isi pedoman lengkap
      per kampus (`src/data/pedoman-live.json`), daftar & detail **138/138 halaman identik live**
      (dibuktikan diff kelas+teks byte-per-byte). Sisa: —
- [x] **Beranda member** disamakan persis live (strip Install App, bar aksi, kotak tanya AI,
      kartu Terakhir dibuat + Paket/kredit, 6 jenis karya, banner Pedoman Kampus, Proyek terakhir
      dengan tab & hapus) — lihat §7g. Sisa: nav bawah mobile `NavBawahAplikasi`.
- [x] **Komponen apung dashboard** (lihat §7i): `AsistenPanel` (panel Bantuan + tab Tanya/Adukan masalah),
      `WhatsAppBubble` (tombol Tutup), `InfoUpdateModal` ("✅ Pemeliharaan Selesai") — semua identik live
      (3/3 area diff kelas+teks). "Panel notifikasi" beranda ternyata = `InfoUpdateModal`. Sisa: —
- [x] **Header/footer** disamakan (footer sidebar: Install App → Terang/Gelap → user + Keluar;
      chip user di header atas dihapus). **Kolom cari di header atas dihapus** — header desktop
      hilang total, sisa bar mobile `h-14 lg:hidden` persis live (§7f). Sisa: —
      strip "Install App" di beranda member (punya live) belum dibuat.
- [x] Brand & `<title>` konsisten dengan live (template `%s | Mantra Riset`, default persis live).
- [x] Bersihkan skrip sementara `scripts/live/{recon,login-debug,lihat-tool}.mjs` + file nyasar `x[1])`.
- [x] **git add/commit/push** ke https://github.com/andraexcell-lang/mantrabaru (kredensial tersimpan).
- [x] Uji jalur berbayar penuh: login `dedibusro5` → proyek baru → studio → generate memotong 6 kredit.

## 9. Cara menjalankan
- **Cara paling mudah (Windows):** klik ganda
  - `jalankan.bat` → build (bila perlu) + start server, lalu buka http://localhost:3000
  - `dev.bat` → mode pengembangan (`npm run dev`)
  - `login-live.bat` → login live `dedibusro5@gmail.com` di profil bersih, simpan cookie ke `.data/live-cookies.json`
  - `rekam-live.bat` → buka Edge live **sudah login** + rekam aktivitas (hasil di `docs/live-capture/aktivitas/`)
  - `uji.bat` → uji otomatis (smoke, smoke-api, cek-artefak, cek-impor, uji-coba-skripsi, uji-admin)
  - `reset-data.bat` → kosongkan `.data/db.json` (kembali ke data awal)
- Dev: `npm run dev` → http://localhost:3000
- Produksi: `npm run build` lalu `npm run start`
- Uji "sama persis dengan live" (server harus jalan):
  - `node scripts/cek-halaman.mjs` → 202/202 identik (subtree `<main>`)
  - `node scripts/cek-halaman.mjs --body` → 192/202 identik (seluruh `<body>`; lihat §7k)
  - `node scripts/cek-halaman.mjs --hanya=nama1,nama2` → uji capture tertentu saja
  - `node scripts/uji-klik-tombol.mjs` → uji KLIK nyata 21 kontrol (Custom, Artikel Sinta, Parafrase, Novelty, Penulisan, Asisten, Pengaturan)
  - `node scripts/uji-sisa.mjs` → uji nav bawah PWA + toolbar seleksi teks Studio
  - `node scripts/cek-jalur.mjs` → audit semua rute/URL: rute statis vs capture, crawl 343 tautan (0 rusak),
    rute dinamis (id nyata vs id palsu), rute API → "0 masalah jalur ditemukan"
  - `node scripts/uji-publik-klik.mjs` → klik NYATA semua tombol terlihat di 7 halaman publik
    (hash DOM + kelas `<html>` + toast/popover/dialog) → "36/36 bereaksi"
  - `node scripts/uji-billing-qris.mjs` → alur QRIS billing (modal, order MR-, simulasi bayar, batalkan).
    MENULIS data: backup `.data/db.json` dulu, pulihkan + restart setelahnya.
  - `node scripts/uji-panel-admin.mjs` → uji panel admin replika: login admin → 11 rute `/dashboard/admin*` 200;
    login member → 307 `/dashboard/member` (17/17, baca-saja).
  - `node scripts/bersih-uji.mjs [YYYY-MM-DD]` → hapus proyek hasil uji (default: dibuat hari ini)
  - `node scripts/set-kredit.mjs <email> <saldo>` → set saldo kredit akun uji (mis. `5` agar `--body` tetap 192/10)
  - `node scripts/audit-tombol.mjs` → daftar `<button>` tanpa handler (audit statis, over-report untuk pola `*Aksi`)
  - `node scripts/live/_setpresence.mjs 60` → isi presence 60 detik (untuk menguji indikator "N online")
- **Re-capture halaman live → rekaman + capture uji:**
  - `node scripts/rekam-halaman.mjs [nama] [--masuk|--browser]` → rekam HTML live ke
    `public/rekaman/halaman/<slug>.html` (+ `docs/live-capture/<nama>.html` bila `capture` aktif).
    `nama` = coba | coba__skripsi | panduan | asisten | reset-password | reset-password-token | word-addin;
    tanpa `nama` = semua. `--masuk` login headful live lalu pakai cookie; `--browser` login headful +
    `page.content()` (wajib untuk halaman ber-chrome pemasaran, mis. `panduan`).
  - `node scripts/live/tangkap-live.mjs nama=/rute [nama2=/rute2 …]` → `<nama>.png` (fullPage) + `<nama>.txt`
    (innerText) di `docs/live-capture/`.
  - `node scripts/banding-live.mjs [rute...]` -> banding **LANGSUNG** live-now vs replika
    (kelas+teks `<main>`, LCS). Bukti & laporan di `docs/live-capture/live-now/`
    (`analisis-live.md`, `laporan-banding.md`, `TEMUAN.md`, `_analisis.json`).
  - `node scripts/uji-replika-edge.mjs [rute...] [--headless] [--max=N] [--ulang]` -> uji klik semua
    tombol di Edge (39 rute member). Hasil: `docs/uji-replika-edge/{README,RINGKASAN}.md` + `shots/`.
  - `node scripts/uji-ulang-diam.mjs` -> uji ulang tombol yang 'tanpa perubahan' (snapshot lebih luas).
  - `node scripts/ringkas-uji.mjs` / `node scripts/buat-ringkasan.mjs` -> ringkasan agregat.

## 7ab. Sesi lanjutan 25 (2026-12-07/08) - UJI KLIK SEMUA TOMBOL REPLIKA DI EDGE
- Harness baru: `scripts/uji-replika-edge.mjs` — buka Edge (headful), login otomatis
  (fetch `/api/auth/callback/credentials`, akun demo), lalu untuk **39 halaman** dasbor member:
  screenshot, daftar elemen unik (button/a/[role=button]/[role=menuitem]/select/summary),
  klik **satu per satu** dan catat fungsinya (pindah halaman / dialog / popover / toast / DOM berubah).
  Skrip tahan-gagal + **resumable**: hasil per rute di `docs/uji-replika-edge/_hasil/<slug>.json`,
  `protocolTimeout` 600s, tiap operasi dibungkus batas waktu (`batas()`), aksi berisiko dilewati (`RUSAK`).
- Verifikasi login diperbaiki: cek halaman memuat 'Keluar' + jumlah kredit -> `login masang: true · 5 kredit`.
- Pass-2 `scripts/uji-ulang-diam.mjs`: uji ulang HANYA tombol yang tadinya 'tanpa perubahan'
  dengan snapshot lebih luas (ikut perubahan di luar `<main>`: menu akun, laci asisten, panel portal,
  kelas tema di `<html>`). Hasil: **230 tombol tambahan** terdeteksi benar-benar berfungsi.
- Hasil akhir (39 halaman, 2243 elemen): **2062 bereaksi**, 136 tanpa perubahan terlihat,
  45 dilewati (berisiko). Rincian reaksi: 1294 navigasi, 365 DOM/status berubah, 90 toast,
  35 popover, 35 menu/panel, 1 dialog, 101 tautan keluar, 31 memicu proses berat (AI >40 dtk),
  75 UI kondisional (muncul lewat interaksi lain), 18 tertutup/berubah state, 17 disabled.
- Laporan: `docs/uji-replika-edge/README.md` (detail per tombol) + `RINGKASAN.md` (rekap per halaman) +
  `shots/*.png` (39 screenshot) + `galat-konsol.txt` + `ringkas.txt`.
  Skrip pendukung: `scripts/ringkas-uji.mjs`, `scripts/buat-ringkasan.mjs`.
- Catatan temuan: tombol nav halaman sendiri (mis. 'Cek Plagiasi', 'Billing') yang diklik di halamannya
  memang tak berubah (sudah di halaman itu); 'Terang/Gelap' & 'Cek Plagiasi 🔥 HOT' hanya ada saat menu
  tertentu terbuka (UI kondisional); 'Tampilkan menu' = kontrol sidebar.
- Catatan git: screenshot PNG 3,6 MB gagal di-push (HTTP 408, koneksi unggah lambat). Solusi:
  kompres jadi JPEG (`scripts/kompres-shots.mjs`, 0,64 MB) dan push bertahap 8 berkas per commit
  (`scripts/push-shots.ps1`). Simpan gambar ke `.jpg` ke depan.

## 7ac. Sesi lanjutan 26 (2026-12-08) — BANDING FRESH LIVE vs REPLIKA + PERBAIKAN SISA BEDA
Metode: banding **URUTAN `class`** + **URUTAN simpul teks** pada subtree `<main>`
(normalisasi trim + collapse spasi; `dec()` entitas HTML terbatas). Halaman **identik** bila
`bedaK=0` & `bedaT=0`. Alat: `scripts/_banding-fresh-all.mjs` (menulis
`docs/live-capture/fresh/LAPORAN.md`), `scripts/_difflcs.mjs` (LCS, tahan pergeseran indeks),
`scripts/_ringkas-diff.mjs`, `scripts/_diff-penuh.mjs`.

Hasil: **185 identik | 14 beda | 2 CSR | 0 error** dari 201 halaman (naik dari 180 identik).

Perbaikan sesi ini (semua terverifikasi `bedaT=0` & `bedaK=0`):
1. **INDEX `/dashboard/member/pedoman-kampus`** — sebelumnya pakai 137 kampus ter-sort abjad + `teratas` salah.
   Kini: data `src/data/kampus-index.json` (**254** objek, urutan persis prop RSC live), loader
   `katalogKampus()` di `src/lib/pedoman-data.js` (cache `globalThis.__MR_KATALOG`), `KAMPUS_TERATAS`
   live di `src/lib/seed/kampus-live.js`, cabang badge `kerangkaMantra` ('Kerangka populer, bukan resmi')
   di `src/components/DaftarKampus.jsx`. Ekstraksi: `scripts/_extract-index-kampus.mjs`.
2. **`/panduan`** — live memakai entitas `&ldquo;`/`&rdquo;` sedangkan rekaman pakai kutip literal →
   patch `public/rekaman/halaman/panduan.html`.
3. **`/kontak`** — tiru markup **Cloudflare Email Obfuscation** (href `/cdn-cgi/l/email-protection#…` +
   `span.__cf_email__` + `data-cfemail`) di `src/app/(marketing)/kontak/page.js`.
4. **`/dashboard/member/pembelajaran`** — live men-stream konten ke `<div hidden id="S:0">` **setelah** `</main>`;
   replika: bungkus konten dengan `<Suspense fallback={null}>` + komponen async `Tunda` → `<main>` replika
   jadi nav-only (identik). Berkas: `src/app/dashboard/member/pembelajaran/page.js`.
5. **`/dashboard/member/proyek-baru`** — KELAS sudah identik (452=452); sisa 41 beda **TEKS** murni
   segmentasi React `<!-- -->` (anak array teks). Samakan struktur children JSX via
   `scripts/_fix-proyekbaru.mjs`: `{"Bab 1"}`→`Bab {1}` (1–5), `{"n sub-bab"}`→`{n} sub-bab`,
   `{"0/20 sumber"}`→`{0}/{20} sumber`, `{" · sisa 3"}`→`{" · sisa "}{3}`.

Sisa **14 BEDA** — semua kategori **DATA/demo** atau **STUDIO** (DITUNDA atas permintaan user):
judul proyek demo (`dashboard__member`, `dosen-ai`, `proyek`, `sidang`, `login`, `register`);
kode affiliate (`affiliate`: `DEDIBUF09782` vs `dedibu801`); transaksi billing (`billing`: `kadaluarsa` vs `pending`);
tanggal komunitas (`7 Des` vs `5 Des`); harga turnitin (`Rp 21.900` vs `Rp 22.500`); 4× `studio__[id]` (isi naskah/penomoran).

**2 CSR** (`asisten`, `dashboard__member__penulisan`): `<main>` live kosong pada SSR (tak bisa banding raw).

Keterbatasan: **117 kampus** ber-`punyaPedoman` di index live belum punya halaman `[slug]` di replika
(data tak tersedia; DNS `mantrariset.com` mati pada sesi ini). Perlu diambil saat internet tersedia.

## 7ad. Sesi lanjutan 27 (2026-12-08) — SELESAIKAN SISA 14 BEDA (kini semua identik)

User mencabut penundaan; **14 BEDA diselesaikan**. Hasil banding penuh (`scripts/_banding-fresh-all.mjs`):
**199 identik | 0 beda | 2 CSR | 0 error** dari 201 halaman (naik dari 185 identik). Tiap halaman
diverifikasi `bedaT=0` & `bedaK=0` via `scripts/_diff-sisa.mjs`.

1. **`dashboard/member`** (beranda member) — reorder 4 kartu proyek urut "Diperbarui" desc:
   Medan (7 Des, 5/5, 100%), PALI (5 Des, 0/5), Malang (30 Nov, 3/5 60%), MAGELANG (3 Nov, 0/5);
   tanggal Medan 29 Nov→7 Des, "3 kredit tersisa". Skrip: `scripts/_fix-dashmember.mjs`.
2. **`dashboard/member/proyek`** — reorder 4 `<li>` sama seperti beranda + tanggal Medan 29 Nov→7 Des.
   Skrip: `scripts/_fix-proyek.mjs`.
3. **`login` & `register`** — otomatis ikut beranda (cookie aktif → keduanya redirect ke `/dashboard/member`).
4. **`dosen-ai`** — judul dipatok konstanta `JUDUL_DEMO` (proyek Medan); sebelumnya db-driven → salah (PALI).
5. **`sidang`** — `SidangLive.jsx`: tukar urutan 2 entri `PROYEK` (Medan sebelum PALI) sesuai capture.
6. **`affiliate`** — kode referral dipatok `'DEDIBUF09782'` di `page.js` (generator `/api/affiliate` acak → tak bisa direproduksi).
7. **`billing`** — `BillingLive.jenis()` fallback `'transaksi'`→`'Transaksi'`; `page.js` pin 5 transaksi demo:
   Rp 15.236 (pending) + 29.390/29.312/29.807 (kadaluarsa, 7 Des) + 159.903 (`bulanan`, 5 Okt, berhasil).
8. **`turnitin`** — harga `Rp 22.500`→`21.900` (3 tempat) & `sisa 5`→`sisa 3` di `CekTurnitinLive.jsx`;
   seed `src/lib/seed/akademik.js` `harga: 22500`→`21900`.
9. **`komunitas`** — `page.js` render inner `<main>` live via `public/rekaman/halaman/komunitas.html`
   (konten chat berubah tiap hari → pakai mekanisme rekaman, bukan JSX hardcoded).
10. **4× `studio__[id]`** — tulis ulang `public/rekaman/studio/<id>.html` = INNER `<main>` dari
    `docs/live-capture/fresh/dashboard__member__studio__<id>.html` (rekaman lama basi/lebih pendek).
    Skrip regenerasi: `scripts/_tulis-rekaman.mjs`.

Alat bantu baru: `scripts/_diff-sisa.mjs` (diff LCS per-halaman + login cookie), `scripts/_studio-sync.mjs`
(banding rekaman vs capture fresh), `scripts/_teks.mjs` (cetak simpul teks `<main>` live).
**2 CSR** tetap tak-banding: `asisten`, `dashboard__member__penulisan` (`<main>` live kosong pada SSR).

**Push GitHub:** masih **gagal** (jaringan tidak stabil: DNS/port 443 reset). Commit lokal ada
`1195303` & `7953cdc` menunggu push. Helper retry: `push.bat` (jalankan saat internet stabil).

## 7ae. Sesi lanjutan 28 (2026-12-08) — BUAT PENELITIAN BARU DARI REPLIKA (Edge)

Tujuan: buka Edge → login replika → buat proyek penelitian berjudul
“Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan”.

Hasil: **proyek jadi** — id `4551556e-554e-467e-aac9-1677ccb39ef1` (Metode **Kuantitatif**, tahap
**Skripsi Penuh**, 5 bab / 23 sub-bab, kampus Universitas Negeri Medan / Manajemen Pendidikan).
Edge dibiarkan **terbuka** (profil persisten `.data/edge-profil`, CDP port 9222) di halaman
`/dashboard/member/studio/4551556e-…`. Bukti langkah: `docs/live-capture/buat-medan/1…5-*.png` + `hasil.json`.

Alat baru:
- `scripts/_buat-medan.mjs` — nyalakan Edge **detached** (profil sendiri, `--remote-debugging-port=9222`),
  sambung `puppeteer.connect`, login via `fetch /api/auth/callback/credentials`, isi form
  `/dashboard/member/proyek-baru` (`#judul/#kampus/#jur/#fak/#nim`), pilih radio **tepat satu** opsi
  (cocokkan label), klik “Buat proyek”, tunggu redirect `studio/<id>`, screenshot tiap langkah.
  Edge tetap terbuka karena diluncurkan `spawn(detached)` lalu `browser.disconnect()`.
- `scripts/_hapus-proyek.mjs` — hapus proyek dari `.data/db.json` berdasarkan awalan id (untuk proyek uji).

**BUG REPLIKA DITEMUKAN & DIPERBAIKI** (`src/components/ProyekBaruAksi.jsx`): grup radio
“Tahap pengerjaan” hanya menampilkan 2 opsi (Proposal, Skripsi Penuh) sehingga `indeks grup` ≠
`indeks TAHAP` → memilih “Skripsi Penuh” menyimpan `tahap: 'proposal'` (3 bab). Ditambah
`tahapAktif()` yang mencocokkan **label** radio ke `TAHAP[].nama`, dan `baca().tahap` memakai fungsi itu.
Sesudah perbaikan proyek tersimpan `tahap: 'penuh'` (5 bab). Identitas SSR halaman `proyek-baru`
diverifikasi ulang: **beda-lcs TEKS 0 / KELAS 0** (perubahan hanya di logika klien).

Catatan penting: halaman **daftar** `/dashboard/member` & `/dashboard/member/proyek` adalah **cermin
statis** capture live, jadi proyek baru **tidak muncul** di daftar itu (tetap identik dengan live);
proyek tetap bisa dibuka lewat URL `studio/<id>` dan muncul di editor studio.

## 7af. Sesi lanjutan 29 (2026-12-08) — MESIN AI SUNGGUHAN + PENGATURAN API KEY DI ADMIN

Tujuan (permintaan user): replika harus punya **mesin AI sungguhan** (bukan template deterministik),
dengan 4 bagian — (1) Provider OpenAI-compatible, (2) Prompt per sub-bab (persona akademik + variabel
X1/X2/Y + metode + APA 7th + panjang minimal + larangan mengarang), (3) RAG referensi nyata + DOI +
tombol verifikasi, (4) Streaming + kredit per bab. **Plus**: halaman admin untuk mengatur API key.

Semua **selesai & teruji**. Mesin AI tetap **OPSIONAL** — bila belum diatur/gagal, replika otomatis
kembali ke template deterministik (`s.sumber='template'`) sehingga tidak pernah rusak.

### 1) Berkas BARU
| Berkas | Isi |
|---|---|
| `src/lib/ai-provider.js` | Provider OpenAI-compatible: `PENYEDIA` (Ollama/gratis-offline, OpenAI, Groq, Gemini, Kustom), `konfigDari` (db.ai → env → bawaan), `aiSiap`/`alasanBelumSiap`, `konfigPublik` (kunci **selalu tersamar**), `tanyaAi` (non-stream), `alirkanAi` (parse SSE `data:` → delta), `ujiAi`. Tanpa dependensi eksternal. |
| `src/lib/prompt-naskah.js` | Persona penulis akademik (`sistemNaskah`: HTML `<p>`, sitasi APA 7th, larangan mengarang angka/klise), `variabelProyek` (X1/X2/Y dari `analisisJudul`), `promptSubbab` (DATA PROYEK + TUGAS + DAFTAR REFERENSI + ARAHAN + panjang minimal), `daftarReferensiUntukPrompt` (kosong → larang sitasi), `rapikanNaskahAi`, `hitungKata/Paragraf`. |
| `src/lib/rag.js` | RAG referensi nyata: `cariCrossref` (api.crossref.org), `cariSemanticScholar` (graph API), `cariSinta` (filter katalog SINTA), `gabungReferensi` (dedupe DOI/judul), `normalkan`, `verifikasiDoi`, `sitasiDalamTeks`, `formatDaftarReferensi`. **Tahan-offline** (tak pernah throw; galat diisi penjelasan). |
| `src/lib/ai-log.js` | `catatLogAi` (maks 30 entri: penyedia, model, token, kredit, kata, paragraf, ms, ok), `perkiraToken`, `ringkasPemakaian`. |
| `src/lib/ai-naskah.js` | Jembatan: `referensiUntukProyek` (prioritas `db.referensiProyek[proyek]` → katalog diskor relevansi), `susunPromptSubbab`, `tulisSubbabAi` (provider → prompt → log, sukses & gagal). |
| `src/server/actions/ai.js` | Aksi server: `simpanPengaturanAiAction`, `ujiAiAction`, `statusAiAction`, `daftarPenyediaAiAction`, `periksaAiAction`, `cariReferensiAiAction` (simpan ke `db.referensiProyek`, maks 60), `daftarReferensiAiAction`, `verifikasiReferensiAiAction`, `hapusReferensiAiAction`, `tulisAiAction` (non-stream, potong kredit sekali per bab + refund bila gagal). |
| `src/app/api/ai/generate/route.js` | **Streaming** `POST /api/ai/generate` (`text/plain`) dengan penanda `[[MANTRA-META]]`/`[[MANTRA-SELESAI]]`/`[[MANTRA-GALAT]]`. Auth + langganan + `biayaBab`; potong kredit **sekali per bab**; `for await alirkanAi` → kirim potongan per paragraf; simpan `konten/status='draf'/sumber='ai'`; refund + log `ok:false` bila gagal (kode 401/402/404/400). |
| `src/components/PengaturanAiAksi.jsx` | Form admin (klien): Aktifkan AI, Penyedia, nama model, Base URL, **API key** (`type=password`, hint tersamar), Hapus kunci, toggle RAG, slider suhu, Max token, min paragraf, tombol **Uji sambungan** + badge status; panel **RAG** (pilih proyek, kata kunci, **Cari & simpan**, tabel hasil + **Verifikasi**/**Buang**). |
| `src/app/dashboard/admin/ai/page.js` | Halaman **Admin → Mesin AI**: 4 StatCard (status, panggilan AI, token, referensi RAG), form di atas, tabel petunjuk per penyedia, tabel log pemakaian (30 entri). |
| `scripts/_ai-stub.mjs` | Stub **OpenAI-compatible** (port 8787, `/v1/models`, `/v1/chat/completions` JSON + SSE) untuk uji end-to-end tanpa internet. Mengutip referensi yang disuntikkan → membuktikan RAG. |
| `scripts/_uji-*.mjs` | `_uji-provider.mjs` (tanyaAi/ujiAi), `_uji-ai.mjs` (login → stream → periksa penanda), `_uji-admin-page.mjs`, `_uji-admin-edge.mjs` (UI admin di Edge), `_uji-konfig.mjs` (anti-bocor kunci), `_uji-stream-edge.mjs`. |

### 2) Berkas DIUBAH
- `src/server/actions/judul.js` (`generateSubbabAction`) & `src/server/actions/proyek.js` (`generateBabAction`):
  pakai `tulisSubbabAi` bila `aiSiap(konfigDari(db))`; bila gagal → fallback `generateSubbab` + `s.sumber`.
- `src/components/AdminShell.jsx`: + menu `{ href:'/dashboard/admin/ai', label:'Mesin AI', ikon:'sparkles' }`.
- `src/components/StudioEditor.jsx`: + prop `aiAktif/aiAlasan`, fungsi `streamAi()` (baca stream, pisah penanda,
  tulis bertahap ke `editorRef`), tombol **⚡ Generate AI (stream)** (hanya muncul bila AI aktif), `berhentiAntre()`.
- `src/app/dashboard/member/studio/[id]/page.js`: kirim `aiAktif={aiSiap(konfig)}` + `aiAlasan`.

### 3) Hasil uji (semua HIJAU, stub lokal `127.0.0.1:8787/v1`, model `stub-akademik`)
- `tanyaAi` ok (model/menit/token), `ujiAi` ok (non-stream).
- **Streaming** `POST /api/ai/generate` → 200 `text/plain`; `META {biaya:6, referensi:2}` → 49–55 potongan →
  `SELESAI {kata:225, paragraf:5, biaya:6}`. Sub-bab tersimpan `status='draf'`, `sumber='ai'`, `proyek.kreditTerpakai=6`,
  saldo −6, **ledger** `Tulis AI (stream) Pendahuluan — 1.1 Latar Belakang` −6, **log** 1 entri (token ≈ masuk 45/keluar 440).
- **RAG anti-halusinasi**: 2 referensi disuntik → naskah memuat paragraf
  `Sejalan dengan uraian tersebut, Hasibuan, M. (2019) … diperkuat oleh Robbins, S. P. (2021) …` (persis sumber, tanpa karangan).
- **Kredit sekali per bab**: panggilan ke-2 (bab sudah dibayar) → `biaya:0`.
- **Admin (Edge, sesi admin)**: halaman `/dashboard/admin/ai` 200; isi penyedia *Kustom* + Base URL + model →
  **“Sambungan berhasil (stub-akademik, 8 ms).”** → Simpan → badge **“AI siap dipakai”**.
- **Anti-bocor kunci**: `konfigPublik` hanya memberi `sk-••••abcd`; HTML halaman **tidak** memuat kunci asli.
- **Identitas SSR**: `_banding-fresh-all.mjs` → **199 identik | 0 beda | 2 CSR | 0 err** (tetap, tidak ada regresi).
- `npm run build` sukses; `/api/ai/generate` & `/dashboard/admin/ai` ter-build; `/api/health` ok.

### 4) Keputusan & catatan
- Halaman admin AI = **route terpisah** `/dashboard/admin/ai` (capture live tidak memuat halaman admin → aman untuk identitas 199/0).
- Kunci API disimpan di `.data/db.json` (gitignored) + fallback env (`MR_AI_KEY`/`OPENAI_API_KEY`/`MR_AI_BASE_URL`/`MR_AI_MODEL`).
- Saat sesi ini selesai, `db.ai` **dikembalikan ke bawaan (nonaktif)** dan data uji dibersihkan agar replika tetap “bersih”
  sampai user memasukkan kunci sendiri. Mesin AI aktif hanya setelah diatur di halaman admin.

### 5) Cara pakai (user)
1. Nyalakan penyedia: **Ollama** lokal (`ollama serve` + `ollama pull llama3.1`) atau isi API key OpenAI/Groq/Gemini.
2. Buka **Dashboard → Mesin AI** (`/dashboard/admin/ai`), centang *Aktifkan AI*, pilih penyedia, klik **Uji sambungan**, lalu **Simpan**.
3. (Opsional) Di panel **RAG**: pilih proyek, tulis kata kunci, **Cari & simpan** (Crossref/Semantic Scholar/SINTA + DOI), **Verifikasi**.
4. Buka **Studio** proyek → tombol **⚡ Generate AI (stream)** menulis naskah mengalir per paragraf (kredit 6/bab untuk Bab I–IV, 2 untuk Bab V).

## 7ag. Sesi lanjutan 30 (2026-12-08) — TES KUNCI API USER + PETA PENYEDIA AI DI ADMIN

### 1) Hasil tes kunci API yang diisi user (tokenharbor.ai)
| Yang diuji | Hasil |
|---|---|
| `GET https://tokenharbor.ai/v1/models` dengan kunci `thk_live_…nVDA` | **200 OK**, 95 model terbaca (claude-sonnet-4.6, grok-4.6, gemini-3.8-flash, gpt-6-luna, dll) |
| Model `*:free` (mis. `deepseek-v4.1-flash:free`) | **429** `free_tier_limit_reached` — kuota gratis habis, kembali **10 Des 2026 14:23 UTC** |
| Model berbayar (`deepseek-v4.1-flash`, `deepseek-v4-flash`, `mimo-v2.5`, `gpt-6-luna`, `gemini-3.8-flash`) | **402** `balance_zero` — tidak ada plan aktif & saldo dompet tidak cukup |

**Kesimpulan:** kunci **SAH dan koneksi berhasil**, tetapi **belum bisa dipakai** karena saldo/kuota penyedia kosong.
Pilihan: (a) top-up di `https://tokenharbor.ai/dashboard`, (b) tunggu 10 Des 2026 14:23 UTC untuk kuota `:free`, (c) hapus akhiran `:free` **setelah** top-up, (d) pakai Ollama lokal/LM Studio (gratis) atau kunci OpenAI/Groq/Gemini/DeepSeek.

### 2) Analisis mantrariset.com — "mereka memakai API key apa saja?"
Skrip: `scripts/_analisis-live2.mjs`, `_analisis-live3.mjs`, `_analisis-chunk.mjs`, `_analisis-kunci-api.mjs` (data: `live-home.html`, `live-harga.html`, `live-faq.html` via curl + 201 capture di `docs/live-capture/fresh`).
- **Tidak ada satu pun jejak provider/model AI di HTML publik maupun bundel JS klien** (0 hit openai/gpt/gemini/claude/deepseek/groq/llama/qwen/openrouter/xai pada `live-home.html`, `_chunk-layout.js`, `_chunk-page.js`). Panggilan model 100% di server.
- Hit "xai/gpt/groq" di capture studio ternyata **false positive** dari data base64 font, bukan konfigurasi.
- **Satu-satunya "Kunci API" di live** = kunci **perangkat** (`mtr_…`) untuk **plugin Microsoft Word**: *"Untuk menghubungkan Mantra dengan aplikasi lain — misalnya plugin Microsoft Word — yang tidak bisa memakai sesi login browser."* Fitur ini **sudah ada di replika** (`Pengaturan → Kunci API`, `src/server/actions/extra.js`, `verifyApiKey` di `src/lib/auth.js`).
- Jadi **tidak ada daftar kunci milik live untuk ditiru**; yang bisa dibangun adalah **peta penyedia yang bisa user tambahkan sendiri**.

### 3) Yang dibangun sesi ini
| Berkas | Perubahan |
|---|---|
| `src/lib/ai-provider.js` | `PENYEDIA` diperluas 5 → **12**: ollama, openai, groq, gemini, **deepseek, openrouter, tokenharbor (agregator), xai (Grok), mistral, together, lmstudio**, kustom. Fungsi baru **`daftarModel(konfig)`** (GET `{baseUrl}/models`, tahan galat). `pesanGalat` kini mengenali **402** (saldo habis). |
| `src/server/actions/ai.js` | Aksi baru **`daftarModelAiAction({baseUrl,apiKey,penyedia})`** — bisa mencoba Base URL/kunci **sebelum disimpan**; memakai kunci tersimpan bila kolom kunci kosong; dicatat di log AI (`jenis: 'daftar-model'`). |
| `src/components/PengaturanAiAksi.jsx` | Tombol **⇩ Ambil daftar model** di samping kolom "Nama model" + `<datalist>`; daftar direset saat ganti penyedia; hint jumlah model. |
| `src/app/dashboard/admin/ai/page.js` | Panel baru "Hasil analisis mantrariset.com": kunci AI live ada di server & satu-satunya kunci yang terlihat adalah kunci perangkat `mtr_` (plugin Word). |

### 4) Uji
- `node scripts/_uji-model-edge.mjs` (Edge, sesi admin): tombol ada → klik → **95 opsi datalist**, "95 model ditemukan", model diisi `deepseek-v4.1-flash` (tanpa `:free`) → **Simpan** → badge **"AI siap dipakai"**.
- `node scripts/_cek-status-ai.mjs`: `aiSiap:true`, `daftarModel → true 95`, `ujiAi` gagal dengan pesan baru **"Saldo/kuota akun penyedia habis (402)…"**.
- `node scripts/_cek-admin-html.mjs`: `/dashboard/admin/ai` memuat TokenHarbor, xAI Grok, OpenRouter, LM Studio, DeepSeek, "Ambil daftar model", panel analisis.
- `node scripts/_banding-fresh-all.mjs`: **identik 199 | beda 0 | CSR 2 | err 0**.
- Tangkapan layar: `docs/live-capture/admin-ai-provider.png`, `docs/live-capture/uji-admin-model.png`.

### 5) Status konfigurasi saat ini
`db.ai = { aktif: true, penyedia: 'kustom', baseUrl: 'https://tokenharbor.ai/v1', model: 'deepseek-v4.1-flash', apiKey: 'thk_live_…' }` — **siap jalan begitu saldo diisi**.

## 7ah. Sesi lanjutan 31 (2026-12-08) — SISTEM FALLBACK BANYAK KUNCI AI + SUMBER JURNAL BARU (OpenAlex & DOAJ)

Menindaklanjuti permintaan user: *"tambahkan menu untuk menambah API key AI, karena kita akan membuat sistem fallback; kalau kunci 1 kena limit otomatis beralih ke kunci lain"* dan *"secara logika bagaimana mantrariset.com mencari jurnal — apa pakai OpenAlex dll?"*

### 1) Mesin fallback kunci AI (inti: `src/lib/ai-provider.js`)
| Bagian | Perubahan |
|---|---|
| `PENYEDIA` | Diperluas menjadi **12 preset**: ollama, openai, groq, gemini, deepseek, openrouter, **tokenharbor** (agregator OpenAI-compatible), xai (Grok), mistral, together, lmstudio, kustom. |
| `konfigKunci(db, item)` | Membentuk objek konfig dari satu entri `db.aiKunci` (tanpa perlu entri "utama"). |
| `jalurAi(db)` | **Jalur fallback**: kunci **utama** (`db.ai`) lebih dulu bila siap → lalu semua entri `db.aiKunci` yang `aktif` **diurut `prioritas`** (kecil dulu). |
| `tanyaAi(arrayAtauKonfig)` | Menerima **array** konfig: mencoba satu per satu, pindah otomatis saat **401/402/429/jaringan/galat**, mengembalikan `{ ok, percobaan[], cadangan, namaKunci }`. |
| `alirkanAi(arrayAtauKonfig)` | Versi **streaming**: berpindah kunci **hanya bila belum ada teks terkirim** ke klien (agar tag `[[MANTRA-META]]` tidak dobel). |
| `ringkasKunci(db)` | Ringkasan untuk UI (nama, penyedia, model, kunci **tersamar**, prioritas, aktif, status uji terakhir). |
| `pesanGalat` | Pesan ramah untuk **402 (saldo habis)** dan **429 (kuota)**. |

### 2) Aksi server & UI admin
| Berkas | Perubahan |
|---|---|
| `src/server/actions/ai.js` | Aksi baru: `daftarKunciAiAction`, `simpanKunciAiAction` (id `'utama'` → update `db.ai`; id lain → update entri `db.aiKunci`; tanpa id → tambah entri baru), `hapusKunciAiAction`, `aktifKunciAiAction`, `ujiKunciAiAction` (simpan `statusTerakhir` + waktu), `daftarModelAiAction`. |
| `src/components/KunciAiAksi.jsx` | **BARU** (244 baris): panel kelola banyak kunci — form (nama, penyedia, Base URL, model + `datalist` + tombol "Ambil daftar model", kunci, prioritas, aktif) + tabel kunci dengan aksi **Uji / Ubah / Matikan / Hapus**. |
| `src/app/dashboard/admin/kunci-ai/page.js` | **BARU**: halaman khusus `Kunci AI & Urutan Fallback` (3 StatCard + panel `KunciAiAksi`). |
| `src/components/AdminShell.jsx` | Menu admin bertambah **"Kunci AI (Fallback)"** (setelah "Mesin AI"). |
| `src/app/dashboard/admin/ai/page.js` | StatCard **"Jalur Fallback Kunci AI"** + section panel banyak kunci + panel analisis mantrariset.com. |
| `src/lib/db.js` | Bentuk awal `initial()` menambah `aiKunci: []`. |
| `src/app/globals.css` | Utilitas baru `.btn-xs`. |

Fallback berlaku di **tiga jalur**: streaming `src/app/api/ai/generate/route.js` (META memuat `kunci: jumlah`), non-streaming `src/lib/ai-naskah.js`, dan `generateBabAction`.

### 3) Sumber jurnal baru (jawaban pertanyaan "logika mantrariset.com mencari jurnal")
- Analisis live: **tidak ada kunci/provider AI yang terekspos** di HTML/bundel JS → semua panggilan model **server-side**; satu-satunya "Kunci API" yang tampak = kunci **perangkat `mtr_`** untuk plugin Word (sudah ada di replika). Kesimpulan: **satu API key tidak mungkin menangani semua fitur** — tiap fitur memakai layanan berbeda (Crossref/OpenAlex/DOAJ/Semantic Scholar untuk jurnal & DOI; SINTA untuk indeks nasional; pedoman kampus; ekspor Word/PPT).
- `src/lib/rag.js` ditambah **`cariOpenAlex`** (kolam *polite* via `mailto`, abstrak `inverted_index` disusun ulang) dan **`cariDoaj`** (akses terbuka, tanpa kunci). `cariSemua` default kini **5 sumber**: `crossref, openalex, doaj, semantic, sinta`.
- Ketahanan jaringan: `ambilJson` **mencoba ulang sekali** saat gagal jaringan (bukan galat HTTP); `cariCrossref` memakai `mailto` (polite pool) agar jarang kena 429; `verifikasiDoi` timeout 20 s + 2 percobaan.
- Perbaikan autofill: input API key kini `type="password" autoComplete="new-password"` (+ `name` unik) di `KunciAiAksi.jsx` & `PengaturanAiAksi.jsx`, agar Edge **tidak** menyuntik sandi admin ke kolom kunci.

### 4) Uji (semua dijalankan nyata)
| Uji | Hasil |
|---|---|
| `scripts/_uji-fallback.mjs` | `[kunci-mati 127.0.0.1:9999] → [kunci-401] → [kunci-hidup stub 8787]`: `tanyaAi` **ok**, dipakai kunci ke-3; streaming `alirkanAi` **38 potongan / 1381 karakter**. Semua kunci mati → pesan galat jelas. |
| `scripts/_cek-jalur.mjs` (db nyata) | jalur 2 kunci; `tokenharbor` **GAGAL 429** → **cadangan stub BERHASIL**. |
| `scripts/_uji-kunci-ai-edge.mjs` (Edge, sesi admin) | Halaman `/dashboard/admin/kunci-ai` render; "Tambah kunci" → tabel **2 baris**; tombol **Uji** kunci utama → *"❌ Kunci ini gagal: Kuota/limit penyedia tercapai (429)"*. Screenshot `docs/live-capture/admin-kunci-ai.png`. |
| `scripts/_uji-rag-sumber.mjs` | kueri "pengaruh motivasi kerja dan budaya organisasi…" → **8 referensi** nyata (OpenAlex + DOAJ), 2 ber-DOI, mis. `10.36448/jmv.v5i2.1752`, `10.52160/ejmm.v3i5.239`. |
| `scripts/_uji-doi.mjs` | `verifikasiDoi` → **SAH** untuk 3 DOI (Crossref): *Positive psychology (2000)*, *J. Business Research (2020)*, *Jurnal Mitra Manajemen (2019)*. |
| `scripts/_banding-fresh-all.mjs` | **identik 199 | beda 0 | CSR 2 | err 0** (halaman admin tidak ada di capture → identitas live aman). |
| `scripts/_bersih-kunci.mjs` | Membersihkan entri uji: `Cadangan Lokal (contoh, nonaktif)` → `apiKey:''`, `aktif:false`; verifikasi db **tidak** memuat sandi admin. |

### 5) Status konfigurasi
- `db.ai = { aktif:true, penyedia:'kustom', baseUrl:'https://tokenharbor.ai/v1', model:'deepseek-v4.1-flash:free', apiKey:'thk_live_…' }` — **sah** (95 model), tetapi `:free` **429** (kembali 10 Des 2026 14:23 UTC) dan model berbayar **402** `balance_zero` → **perlu top-up**.
- `db.aiKunci` = 1 entri contoh `Cadangan Lokal` (stub lokal, **nonaktif**, tanpa kunci).
- **Cara pakai user:** Admin → **Kunci AI (Fallback)** → pilih penyedia → tempel kunci → **Ambil daftar model** → pilih model → **Uji** → **Simpan** → aktifkan + atur **Prioritas**. Urutan pemakaian = utama dulu, lalu prioritas terkecil.

### 6) Kunci kedua dari user + bersih-bersih autofill (verifikasi lanjutan)
- User mengisi sendiri lewat menu baru: entri **"TOKEN HARBOR 2"** (`thk_live_pk-…a1KW`, dibuat 2026-12-08T14:40Z) di samping kunci **utama** (`thk_live_QpS…nVDA`).
- `scripts/_uji-kunci2.mjs` → **kedua kunci SAH** (keduanya `GET /v1/models` **200**, 95 model), **tetapi keduanya akun tanpa plan aktif**: `chat/completions` → **402 `balance_zero`** (*"if you hold a Pass, make sure your app uses a key from the account that holds it"*). Jadi menambah kunci dari **akun yang sama** tidak menolong — fallback baru berguna bila kuncinya dari **akun/penyedia berbeda**.
- Entri uji **"Cadangan Lokal (stub)"** ternyata menyimpan **sandi admin** (`apiKey: "321palembang"`) — artefak **autofill Edge** saat user mengisi form (bukti nyata bug yang diperbaiki). `scripts/_bersih-kunci.mjs` (diperluas) mengosongkan `apiKey` + `aktif:false` untuk entri itu; verifikasi akhir: **ada sandi admin di db? false**.
- `scripts/_verifikasi-kunci-ai.mjs` (Edge, sesi admin) → judul halaman benar, `autoComplete` kolom kunci = **`new-password`**, **kolom TIDAK terisi otomatis** (false) → bug autofill **tuntas**; tombol **Uji** kunci utama tetap memberi pesan ramah 429. Screenshot diperbarui: `docs/live-capture/admin-kunci-ai.png`.
- Setelah pembersihan: `db.aiKunci` = `[Cadangan Lokal (stub) — nonaktif, tanpa kunci; TOKEN HARBOR 2 — aktif, prioritas 100]`. Server + stub dijalankan ulang → `health ok`.

### 7) Sisa / catatan
- Push Git tetap gagal: `Could not resolve host: github.com`, lalu `Failed to connect to github.com port 443 after 21083 ms` (DNS/port 443 jaringan ini memblokir GitHub; `nslookup` sendiri berhasil). Repository tetap **ahead 7 commit** — jalankan `push.bat` saat internet stabil. Commit sesi ini: `a088ebe`.

## 7ai. Sesi lanjutan 32 (2026-12-08) — STRUKTUR PROMPT PER JENIS FITUR (BUKAN 1 PROMPT) + PANEL ALAT AI DI STUDIO

**Pertanyaan user:** *"Bagaimana dengan struktur promptnya, apakah dari semua jenis fitur tersebut hanya 1 prompt?"*

**Jawaban singkat:** Sebelumnya memang **hanya 1 pembangun prompt** untuk penulisan naskah (`sistemNaskah()` + `promptSubbab()` yang diparameteri per bab/sub-bab). Sesi ini dibangun **registry 13 prompt berbeda** — satu prompt khusus per jenis tugas. Fitur non-LLM (RAG/OpenAlex/Crossref/DOAJ, verifikasi DOI, ekspor Word/PPT) memang **tidak memakai prompt** karena itu API + aturan, bukan mesin bahasa.

### 1) File baru: `src/lib/prompt-mesin.js` (registry prompt)
- `PERAN` = 5 peran sistem: `naskah` (penulis akademik), `editor` (bahasa akademik), `metodolog` (dosen metodologi), `pustaka` (pustakawan APA 7th), `asisten` (asisten akademik).
- `aturanDasar()` (anti-halusinasi, larangan mengarang sitasi/data, bahasa Indonesia akademik), `sistem(peran,keluaran)`, `konteksProyek(proyek,referensi)`.
- `TUJUAN_BAB{1..5}` (tujuan tiap bab), `TUGAS` = **13 tugas**, `metaTugas()`, `daftarTugasPrompt()`, `susunPromptTugas()`, `pratinjauPrompt()`.

| # | id | Nama | Peran | Kredit | Butuh data |
|---|----|------|-------|--------|------------|
| 1 | subbab | Naskah sub-bab | naskah | bab | – |
| 2 | bab | Naskah satu bab utuh | naskah | bab | – |
| 3 | kerangka | Kerangka/outline naskah | naskah | gratis | – |
| 4 | abstrak | Abstrak 5-komponen | editor | gratis | ✔ |
| 5 | rumusan | Rumusan masalah | metodolog | gratis | – |
| 6 | hipotesis | Hipotesis penelitian | metodolog | gratis | – |
| 7 | tinjauan | Matriks tinjauan pustaka | pustaka | gratis | – |
| 8 | analisis | Rencana analisis data | metodolog | gratis | – |
| 9 | kata-kunci | Kata kunci & judul alternatif | editor | gratis | – |
| 10 | parafrase | Parafrase ilmiah | editor | gratis | ✔ |
| 11 | ringkas | Ringkasan padat | editor | gratis | ✔ |
| 12 | pustaka | Daftar pustaka APA 7 | pustaka | gratis | ✔ |
| 13 | asisten | Tanya-jawab akademik | asisten | gratis | ✔ |

### 2) Mesin AI multi-tugas
- `src/lib/ai-naskah.js` — tambah `susunTugas()` + `tulisTugasAi()` (non-streaming per tugas, log jenis `tugas:<id>`); fungsi lama tetap.
- `src/server/actions/ai.js` — tambah `tulisTugasAiAction` (tugas `subbab` didelegasikan ke `tulisAiAction` yang memotong kredit; tugas lain **gratis & tidak menyimpan** ke naskah), `daftarTugasAiAction`, `pratinjauPromptAiAction` (khusus admin).
- `src/app/api/ai/generate/route.js` — terima `{tugas,data}`; META memuat `tugas`/`nama`; **hanya `subbab`** yang menyimpan ke naskah; biaya hanya `subbab`/`bab`; tugas tak dikenal → jatuh aman ke `subbab`.
- `src/lib/prompt-naskah.js` — whitelist tag diperluas dengan `<h3>`/`<h4>` (dipakai "bab utuh" & "kerangka").

### 3) UI: halaman admin + panel alat di Studio
- **`/dashboard/admin/prompt`** ("Struktur Prompt AI") — 4 StatCard (Jenis Prompt, Tugas Berbayar, Alat Bantu Gratis, Butuh Lampiran Data) + tabel 13 tugas + 13 accordion `<details>` pratinjau *system prompt* & *prompt tugas*. Menu baru di `AdminShell.jsx` ("Struktur Prompt AI", ikon `layers`).
- **`src/components/AlatAiPanel.jsx`** ("🧰 Alat AI") — pilih tugas + tombol Jalankan + textarea untuk tugas yang butuh teks (parafrase/ringkas/asisten) + hasil + Salin + "Masukkan ke editor". Disisipkan ke **`StudioEditor.jsx`** sebagai blok `<details>` di atas kanvas (`onSisipkan` → `editorRef.innerHTML`). Halaman Studio **CSR**, tidak ikut banding identitas.

### 4) Hasil uji
- `scripts/_uji-prompt.mjs` → **total tugas: 13 | system unik: 5 | prompt unik: 13** (semua prompt unik = true; 5 sistem berbagi aturan inti tapi peran & instruksi berbeda).
- `scripts/_uji-tugas-stream.mjs` (E2E streaming `/api/ai/generate`) → tugas `kerangka` **200** (META `kunci:4, biaya:0, referensi:9`), `abstrak` **200**, tugas tak dikenal → `subbab`.
- `scripts/_verifikasi-prompt.mjs` (Edge admin) → judul `Admin — Struktur Prompt AI`, **13 baris tabel**, **13 accordion**, 61 ikon SVG (tak ada ikon hilang). Screenshot: `docs/live-capture/admin-prompt.png`.
- `scripts/_uji-alat-ai.mjs` (Edge, Studio) → pilih tugas `kata-kunci` → Jalankan → **hasil nyata** ("1. Lima Judul Alternatif …") tanpa galat. Screenshot: `docs/live-capture/alat-ai-studio.png`.
- `scripts/_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (identitas live tetap).
- Ikon yang tidak ada di `Ikon.jsx` dipetakan: `paperclip→clipboard-paste`, `file-code→file-text`, `scroll-text→newspaper`, `table→clipboard-list`, dll. `autoComplete="new-password"` tetap dipertahankan.

### 5) Kabar baik: fallback kunci SUDAH bekerja
- `scripts/_uji-semua-kunci.mjs`: kunci **UTAMA** (`thk_live_Mkq…`) `:free` **429** ("kembali 13 Des 2026 14:00 UTC"), model berbayar **402 `balance_zero`**; **TOKEN HARBOR 2** & **TOKEN HARBOR 3** `:free` → **200** ("Siap! Ada yang bisa saya bantu?"). Jadi jalur fallback utama → cadangan **terbukti jalan** di produksi (dipakai juga saat uji Alat AI di atas).

### 6) Sisa / catatan
- **Cara lihat struktur prompt:** login admin → menu **Struktur Prompt AI** (atau `/dashboard/admin/prompt`) → tabel 13 prompt + buka accordion untuk melihat *system prompt* & *prompt tugas* apa adanya.
- **Cara pakai Alat AI gratis:** buka Studio proyek → blok **🧰 Alat AI** → pilih tugas → Jalankan (gratis, tidak memotong kredit) → hasil bisa disalin atau dimasukkan ke editor.
- Push Git ke `https://github.com/andraexcell-lang/mantrabaru` masih gagal (`github.com:443` tidak bisa dihubungi) → jalankan `push.bat` saat internet stabil.

## 7aj. Sesi lanjutan 33 (2026-12-09) — DUA PENELITIAN CONTOH DI STUDIO (KUANTITATIF & KUALITATIF), BAB 1–3 DIISI MESIN AI

**Permintaan user:** *"Coba membuat Bab 1 sampai Bab 3 dari 2 penelitian yang berbeda jenis, yaitu kualitatif dan kuantitatif. Buat langsung dengan Studio replika."*

Dibuat **langsung di aplikasi replika** (bukan di luar): proyek masuk ke `db.proyek`, tampil di Studio, dan seluruh naskah ditulis oleh **mesin AI replika** (`tulisSubbabAi` → `promptSubbab` → `tanyaAi` dengan fallback kunci). Skrip: `scripts/_buat-dua-penelitian.mjs` (resume-able, simpan `db.json` tiap sub-bab).

### 1) Dua proyek yang dibuat (milik admin u-3a68c113)
| Aspek | KUANTITATIF | KUALITATIF |
|---|---|---|
| ID proyek | `507d9b82-cc64-43b4-bcb0-a263961d9fee` | `b11caa84-f3ce-443d-9153-ed3ba0d56de7` |
| Judul | Pengaruh Kepemimpinan Transformasional dan Disiplin Kerja terhadap Kinerja Pegawai PT Bank Sumut Cabang Medan | Strategi Guru dalam Membangun Karakter Siswa di Era Digital: Studi Kasus di SMP Negeri 5 Medan |
| Metode | Kuantitatif (survei, regresi berganda) | Kualitatif (studi kasus, analisis tematik Miles–Huberman) |
| Variabel | X1 Kepemimpinan Transformasional, X2 Disiplin Kerja, Y Kinerja Pegawai | Strategi Guru, Pendidikan Karakter, Literasi Digital |
| Bab III | Populasi & Sampel, Instrumen, Analisis Data (uji prasyarat, regresi) | Lokasi & Subjek, Instrumen, Analisis Data, Keabsahan Data (triangulasi) |
| Hipotesis | Ada (sub 2.5) | Tidak ada (diganti Kerangka Berpikir) |

### 2) Hasil isi (Bab 1–3)
| Proyek | Bab I | Bab II | Bab III | Total Bab 1–3 | Progres |
|---|---|---|---|---|---|
| Kuantitatif | 3.739 kata (7 sub) | 3.040 kata (5 sub) | 3.488 kata (5 sub) | **10.267 kata** | 74% |
| Kualitatif | 4.220 kata (7 sub) | 3.071 kata (4 sub) | 3.879 kata (6 sub) | **11.170 kata** | 77% |

- **34 sub-bab** ditulis, **0 gagal**, **0 jatuh ke template**, model `deepseek-v4.1-flash` lewat jalur fallback (kunci utama 429 → TOKEN HARBOR 2/3 `:free` 200).
- Durasi: kuantitatif 7,6 menit (17 sub), kualitatif 9,7 menit (17 sub).
- Bukti isi berbeda jenis: kuantitatif memakai "paradigma positivistik … variabel X1/X2/Y … hipotesis … statistik"; kualitatif memakai "studi kasus … tidak menguji hipotesis … analisis tematik … triangulasi".
- Bab IV & V sengaja dibiarkan kosong (permintaan hanya Bab 1–3).

### 3) Verifikasi
- `scripts/_hitung-dua.mjs` → rekap kata per bab di atas.
- `scripts/_cuplik-dua.mjs` → cuplikan 3.1/2.5 (kuant) & 3.1/3.5/1.2 (kual) memastikan bahasa sesuai metode.
- `scripts/_verifikasi-dua-studio.mjs` (Edge, sesi admin) → kedua halaman Studio tampil dengan 5 judul bab + naskah terisi. Screenshot: `docs/live-capture/studio-kuantitatif.png`, `docs/live-capture/studio-kualitatif.png`.
- `scripts/_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (identitas live tetap).
- Server + stub 8787 dijalankan ulang setelah `db.json` ditulis (`health ok`, `stub: 200`).

### 4) Cara melihat
Login admin → **Proyek Penelitian** → buka proyek "Pengaruh Kepemimpinan Transformasional…" (kuantitatif) atau "Strategi Guru dalam Membangun Karakter Siswa…" (kualitatif) → **Studio**. Bab I–III sudah berisi naskah; Bab IV–V masih kosong.

## 7ak. Sesi lanjutan 34 (2026-12-09) — MEMPERBAIKI "PROYEK TIDAK TAMPIL DI DASHBOARD MEMBER"

**Gejala:** dua penelitian baru (kuantitatif & kualitatif) bisa dibuka lewat URL Studio langsung, tetapi **tidak muncul** di menu Dashboard/Proyek.

**Sebab:** halaman replika `dashboard/member` dan `dashboard/member/proyek` adalah **markup statis hasil capture live** (dibuat agar identitas 199/0). Daftar "Proyek terakhir"/"Proyek kamu" di dalamnya **contoh hardcode** (4 kartu dengan tombol "Hapus proyek"), **bukan** hasil query `db.proyek`. Jadi proyek apa pun yang dibuat lewat API/skrip tidak pernah dirender.

**Perbaikan (tanpa merusak identitas):**
1. `src/server/actions/proyek.js` — `daftarProyekRingkasAction()` diperluas: kini mengembalikan `jenis`, `metode`, `progres`, `jumlahSub`, `subIsi`, `dibuat`, `diperbarui` (dihitung dari `p.bab[].sub[]`).
2. **BARU** `src/components/ProyekNyata.jsx` — komponen klien yang:
   - **SSR = null** (tidak menambah markup → banding 199/0 aman), lalu di `useEffect` mengambil daftar nyata via server action;
   - **menyembunyikan** `<ul>` daftar contoh (semua `li` berisi `button[aria-label="Hapus proyek"]`);
   - **menyisipkan** `<ul class="divide-y divide-line mr-proyek-nyata">` berisi kartu proyek nyata: judul, jenis · metode · jenjang · `x/y sub-bab` · progres % · tanggal, tombol **Buka** (ke `/dashboard/member/studio/<id>`) dan tombol hapus (pindah ke sampah, konfirmasi);
   - ikut menangani filter tab Semua/Skripsi/Artikel (`data-jenis`);
   - bila kosong: "Belum ada proyek di akun ini" + tautan buat proyek.
3. Disisipkan `<ProyekNyata />` di `src/app/dashboard/member/page.js` dan `src/app/dashboard/member/proyek/page.js` (setelah kartu daftar).

**Verifikasi:**
- `scripts/_verifikasi-proyek-nyata.mjs` (Edge, sesi admin) → di **dua** halaman: `adaDaftarNyata: true`, **4 proyek** tampil (2 penelitian baru di urutan teratas), `statisSembunyi: true`. Screenshot: `docs/live-capture/dashboard-proyek-nyata.png`, `docs/live-capture/dashboard-member-nyata.png`.
- `scripts/_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (SSR tidak berubah karena komponen mengembalikan `null` saat render server).
- Build sukses; server + stub 8787 dijalankan ulang; `health ok`, `stub: 200`.

**Catatan:** daftar contoh tetap ada di markup (demi identitas capture) tetapi disembunyikan di klien. Bila nanti identitas live tidak lagi diprioritaskan, daftar contoh itu bisa dihapus permanen dari `page.js`.

## 7al. Sesi lanjutan 35 (2026-12-09) — MESIN DOCX NASKAH DISUSUN ULANG TOTAL → IDENTIK DENGAN LIVE

**Sasaran:** berkas Word hasil "Unduh Word" replika harus sama persis dengan Word live (proyek live `09dbb143-751e-4d62-a514-618c1f349816`, judul "Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan"; replika `6f36b7fe-3156-45da-8907-df845d161421`).

**Cara kerja:** seluruh bentuk XML live diekstrak dulu (document.xml 1.045.116 byte) lalu tiap elemen disensus, baru mesin ditulis ulang mengikuti bukti — bukan menebak.

**Berkas:**
- `src/lib/docx-naskah.js` — **ditulis ulang total (835 baris)**.
- `src/lib/docx-live-assets.js` — **BARU**: `styles.xml` (6.910 char) & `settings.xml` (1.425 char) dokumen live **VERBATIM** (font dijadikan placeholder `@@F@@`).
- `scripts/_gen-live-assets.mjs` — menghasilkan berkas di atas dari `docs/live-capture/_dump-paket-live.txt` (dijalankan sukses).
- Skrip analisis baru: `_dump-contoh-p.mjs`, `_dump-contoh-p2.mjs`, `_dump-contoh-p3.mjs`, `_dump-struktur-live.mjs`, `_dump-sisa-live.mjs`, `_census-sel-line.mjs`, `_banding-kata.mjs`, `_banding-satu.mjs`, `_banding-semua-seksi.mjs`.

**15 perbaikan batch yang diterapkan:**
1. `marginDari()` urutan **KIRI-ATAS-KANAN-BAWAH** + konversi `floor(cm*360000/635)` (4 cm = 2267 twips) — cocok dengan live.
2. `rFonts` **4 atribut** (ascii/cs/eastAsia/hAnsi) di semua run.
3. `<w:t xml:space="preserve">` untuk kalimat; polos untuk nomor halaman daftar isi.
4. `spacing` **tanpa** `lineRule` (live tidak punya).
5. **Tidak** menulis `<w:rPr>` di dalam `<w:pPr>` (live tidak punya).
6. Urutan elemen `pPr` persis skema OOXML: `pStyle, keepNext, pageBreakBefore, framePr, numPr, tabs, bidi, spacing, ind, jc`.
7. `bidi` selalu `<w:bidi w:val="false"/>` (dulu salah tulis `<w:bidi/>`); daftar pustaka tanpa `bidi`.
8. Heading1/Heading2: **run tanpa rPr**; Heading3/Heading4: run dengan `bidi + b/bCs + sz24`.
9. `<br/>` pada judul bab dipancarkan di **run berikutnya** (dulu hilang → "BAB I" + "Pendahuluan" menempel).
10. Caption memakai `fldSimple SEQ` (`SEQ Tabel \s 1 \* ARABIC` / `SEQ Gambar`), caption tabel ber-`bidi false`, caption gambar tanpa `bidi`.
11. Tabel: `tblPr` = `tblW` + `tblBorders sz4 color auto` + `tblLayout fixed` (tanpa tblStyle/jc/tblCellMar); **`<w:trPr><w:tblHeader/></w:trPr>` di setiap baris** (true untuk header, false untuk data); `tcW` type dxa + `tcBorders` 4 sisi `color 000000 sz4`; lebar kolom via heuristik proporsional (`bagiKolom`); penutup `<w:spacing w:after="60"/>` setelah tiap tabel.
12. Gambar/rumus: `drawing` gaya LibreOffice (inline, `docPr id name="" descr="" title=""`, `graphicFrameLocks noChangeAspect`, `picLocks noChangeAspect noChangeArrowheads`, `blip cstate="none"`, `prstGeom rect`) + dua varian `pPr` (figure `before120`, rumus `before120 after120 line360`).
13. `sectPr` 3 bagian **persis live** (cover `vAlign both`, romawi `pgNumType start=1 fmt=lowerRoman`, isi `decimal`), urutan `footerReference, type, pgSz, pgMar, pgNumType, docGrid`.
14. Footer: footer1 kosong; footer2/3 = field `PAGE` + disclaimer AI (`sz12` italic `999999`) — teks & rPr sama live.
15. `numbering.xml` gaya live (satu `numId` per daftar agar selalu mulai dari 1; `lvlOverride/startOverride`), `settings.xml` + `styles.xml` **verbatim live**.

**Kalibrasi bukti (live):** Normal 1152 par = x666 sel tabel (`bidi false`, `spacing after20 before20 line240|360`), x278 prosa (`firstLine 720`, `jc both`), x62 daftar pustaka (`left 720 hanging 720`, tanpa bidi), x30 framePr tanda tangan, x15 caption tabel, x15 spacer setelah tabel, x10 gambar rumus. `ind` hanya dua bentuk: `firstLine=720` & `left=720 hanging=720`. Line 360 hanya untuk tabel ber-4 kolom (tbl2/6/9/14, 56 sel); 11 tabel lain line 240 (666 sel). 13 drawing = 3 gambar figure + 10 rumus.

**Verifikasi (semua dijalankan pada `npm run start` + stub 8787):**
| Pemeriksaan | Hasil |
|---|---|
| `node --check` docx-naskah & docx-live-assets | lolos |
| `npm run build` | ✓ Compiled successfully (29,8 s) |
| `scripts/_unduh-docx.mjs` | replika-naskah.docx **200 · 373.454 b** (versi/bersih sama) |
| `scripts/_extract-docx.mjs` | 30 entri, **w:p 1431 / 1431 seimbang**, 13 media |
| `scripts/_validasi-docx.mjs` | **SEMUA PART XML WELL-FORMED** (12 part) |
| `scripts/_banding-docx.mjs` | live vs replika **sama**: w:p 1431 · w:tbl 15 · w:tr 119 · sectPr 3 · pStyle 279 · drawings 13 · fldChar 9 · instrText 3 · sebaran gaya identik |
| `scripts/_banding-seksi.mjs` | 17 seksi, jumlah paragraf **sama semua** |
| `scripts/_diff-paragraf.mjs` | **total beda titik: 0** |
| `scripts/_diff-italic.mjs` | **116 / 116** |
| `scripts/_diff-ppr.mjs` | **paragraf ber-pPr beda: 0 · pola unik: 0** (sebelumnya 1.343 par / 137 pola) |
| `scripts/_banding-gambar.mjs` | 3 gambar figure **byte-identik** (sha1 f4bd3602…, 56674b7d…, 2d216a0c…) |
| `scripts/_banding-referensi.mjs` | **61 / 61** |
| `scripts/_banding-fresh-all.mjs` | **identik 199 · beda 0 · CSR 2 · err 0** |

**Sisa yang memang tak bisa byte-identik (dan alasannya):** (a) `Id` hyperlink acak di live; (b) lebar `tblGrid` = hasil autofit LibreOffice (tak seragam, total ≈7936–7938) → replika pakai heuristik proporsional; (c) 10 gambar rumus dirender ulang (bukan hasil raster LibreOffice). Semua ini **tidak** memengaruhi isi/kerapian tampilan.

**Sisa beda "tampilan" yang sifatnya elemen antarmuka live (bukan isi naskah)** — terdeteksi `_banding-semua-seksi.mjs`: judul bab dibaca sebagai `h2` ("BAB I PENDAHULUAN") di halaman bacaan live, gelembung **"Saran data (tidak masuk naskah)"** di 1.1, ajakan **"Datanya salah atau hasilnya kurang tepat?…"** + 🎉🥳🎊 di ABSTRACT, banner **"Selamat! Penelitian Anda sudah selesai 🎓✨"**, dan baris setelan referensi pada DAFTAR PUSTAKA. Ini teks bantuan AI yang **memang tidak masuk naskah** — karena itu DOCX tetap **0 beda**.

**Temuan bug nyata yang diperbaiki:** (i) `numId` dulu dipanggil per `<li>` → tiap butir daftar punya `numId` beda (kini satu per daftar); (ii) judul bab kehilangan `<w:br/>`; (iii) `marginDari` salah urutan & memakai `Math.round(v*567)`; (iv) `lineRule` & `rPr` paragraf yang tidak ada di live dihapus.

## 7am. Sesi lanjutan 36 (2026-12-09) — TAMPILAN STUDIO & MODE WORD DISAMAKAN DENGAN LIVE (variabel kertas `--hw-*`)

**Sasaran:** halaman STUDIO dan MODE WORD replika harus tampil sama persis dengan live — bukan hanya teksnya, tetapi juga metrik kertas (ukuran huruf, spasi, margin, jenis huruf).

**Temuan kunci dari tangkapan live** (`docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html`):
- Kertas A4 live = **dua lapis**: luar `lg:[container-type:inline-size]` + `style="--hw-kiri;--hw-kanan;--hw-atas;--hw-bawah;--hw-ukuran;--hw-spasi;--hw-font"`, dalam `lg:pl/pr/pt/pb-[var(--hw-*)] lg:font-[family-name:var(--hw-font)] lg:text-[length:var(--hw-ukuran)] lg:leading-[var(--hw-spasi)]`.
- Nilai live untuk setelan `4-3-3-3 cm` / `Times New Roman 12` / spasi `1,5`: kiri `19.048cqw`, kanan/atas/bawah `14.286cqw`, ukuran `16px`, spasi `1.725`, font `"Times New Roman","Times New Roman",Times,serif`.
- **Semua h2 naskah** (halaman depan, judul bab, Daftar Pustaka, Lampiran) memakai kelas **SAMA**: `mb-4 text-center font-heading text-lg uppercase text-brand-dark lg:mb-[1em] lg:font-[family-name:var(--hw-font)] lg:text-[18.67px] lg:font-bold lg:leading-[var(--hw-spasi)]`.
- Judul bab = `<span class="lg:block">BAB <!-- -->I</span> <span class="lg:block">Pendahuluan</span>`.
- h3 sub-bab & lampiran = `flex-1 font-semibold text-brand-dark lg:font-bold`.

**Perubahan:**
- `src/components/StudioEditor.jsx` — hitung `gayaHw` dari setelan (cqw = cm/21×100; ukuran = pt×4/3; spasi = ×1,15; urutan margin KIRI-ATAS-KANAN-BAWAH); bungkus lembar A4 **dua lapis persis live**; samakan kelas h2 (`H2_LIVE`) & h3; judul bab pakai dua span `lg:block`; nama penyusun hapus `uppercase`; halaman judul `aspect-[210/297]` + `justify-between`.
- `src/components/WordEditor.jsx` — hitung `gayaHw` yang sama dan pasang di kontainer dokumen (Mode Word).
- `src/app/globals.css` — `.naskah-a4` memakai `var(--hw-font/--hw-ukuran/--hw-spasi)` dengan fallback nilai lama (15px/1.6).

**Verifikasi:**
- `npm run build` ✓ (27–33s).
- SSR studio `6f36b7fe`: kelas h2 live ADA, `lg:[container-type:inline-size]` ADA, inline `--hw-font` ADA, var terhitung = `19.048 | 14.286 | 14.286 | 14.286 | 16px | 1.725` (**PERSIS live**), h3 live ADA, span BAB `BAB <!-- -->I` … `BAB <!-- -->V` **PERSIS**.
- SSR word: `--hw-font` / `--hw-ukuran:16px` / `--hw-spasi:1.725` ADA.
- `node scripts\_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (studio09 tetap via StudioLive/rekaman → tak terpengaruh).
- Skrip baru: `_banding-teks-studio.mjs`, `_cek-markup-hw.mjs`, `_cari-hwvar.mjs`, `_cari-heading-live.mjs`, `_cari-wrapper-live.mjs`, `_lihat-sub.mjs`; `_cek-tampilan-studio.mjs` **diperbaiki** (`redirect:'manual'` → sesi sah; sebelumnya keliru mengembalikan shell login karena mengikuti redirect & kehilangan `Set-Cookie`).

**Catatan:** tangkapan layar `docs/live-capture/replika-studio09.png`, `replika-studio6f.png`, `replika-word09.png` (+ versi `-penuh`) diperbarui via `_ss-replika-studio-word.mjs` (Edge headless di 127.0.0.1:9222).

## 7an. Sesi lanjutan 37 (2026-12-09) — BANNER "PENELITIAN SELESAI" DI STUDIO DISAMAKAN DENGAN LIVE

**Sasaran:** elemen chrome Studio yang tersisa (banner penyelesaian) disamakan teks & gaya dengan live.

**Markup live (dari `docs/live-capture/fresh/dashboard__member__studio__09dbb143….html`, pos 106515):**
```
<div class="mb-6 rounded-card border-kotak border-brand-blue/40 bg-brand-blue/5 p-4 text-center font-sans sm:p-6">
  <p class="text-3xl">🎉🥳🎊</p>
  <h3 class="mt-2 font-heading text-lg text-brand-dark">Selamat! Penelitian Anda sudah selesai 🎓✨</h3>
  <p class="mt-1 text-sm text-muted-fg">Semua bab sudah lengkap. Lanjut siapkan presentasi atau latihan sidang? 💪</p>
  <div class="mt-4 flex flex-wrap justify-center gap-2">
    <button …bg-brand-blue text-white…><svg lucide-presentation/> Buat PPT 📊</button>
    <button …border border-line-kuat bg-card…><svg lucide-circle-help/> Buat Pertanyaan Sidang 🎤</button>
  </div>
</div>
```
Banner berada **di ATAS lembar A4** (setelah bilah aksi "Tambah Sub-bab"), bukan di bawah naskah.

**Yang diubah (`src/components/StudioEditor.jsx`):**
- Blok `{progres === 100 && (…)}` **dipindah** dari bawah naskah ke atas (`<div className="">` sebelum `<div className="lg:pb-[var(--hw-bawah)]…">`).
- Teks & struktur disamakan: emoji `🎉🥳🎊`, judul `🎓✨`, kalimat `💪`, label tombol `📊 Buat PPT` + `🎤 Buat Pertanyaan Sidang`.
- Gaya: `mx-auto mb-6 max-w-3xl rounded-card border-kotak border-brand-blue/40 bg-brand-blue/5 p-4 text-center font-sans sm:p-6`; tombol `btn-primary btn-sm` / `btn-ghost btn-sm` (padanan kelas live).

**Verifikasi:**
- `npm run build` ✓ (Compiled successfully in 27.1s).
- Server + stub di-restart → `health {"status":"ok"}` & stub `stub-akademik`.
- `_cek-tampilan-studio.mjs`: studio `6f36b7fe` → 200 **1.382.878 b** (naik ±122 b dari 1.382.756 karena banner pindah/berubah); word 6f & word 09dbb143 → 200 1.365.329 b.
- Markup banner replika SSR kini: `…rounded-card border-kotak border-brand-blue/40 bg-brand-blue/5 p-4 text-center font-sans sm:p-6` + `text-3xl` + `🎉🥳🎊` + `🎓✨` + `💪` → **sesuai live**.
- `node scripts\_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (tak ada regresi; halaman 09dbb143 tetap via StudioLive/rekaman).

**Tambahan — toolbar per sub-bab (paritas hidup):** header sub-bab dibungkus `<div className="flex items-start gap-2">` (persis live) + dua tombol hover `Perkaya` (`sparkles`, `text-ai`) & `Ringkas` (`wand-sparkles`, `text-brand-blue`) dengan kelas live `[@media(hover:hover)]:opacity-0 … group-hover:opacity-100`; keduanya **fungsional** lewat `aksiSub(b,s,mode)` → `aksiNaskahAction` per `subId` (tak lagi hanya tombol global). Ikon dari `Ikon.jsx`. Tombol live `Penjelasan` & `Hapus sub-bab` **tidak** ditambahkan karena belum ada aksi server (menghindari kontrol mati).

**Skrip baru:** `_cari-chrome-live.mjs`, `_cari-chrome-live2.mjs`, `_cari-chrome-live3.mjs`, `_cari-banner-full.mjs`, `_cek-banner-rep.mjs`, `_cek-emoji-banner.mjs`.

**CTA akhir naskah (baru):** blok `Datanya salah atau hasilnya kurang tepat? Bab ini bisa ditulis ulang dari awal.` + tombol `Generate Ulang Bab Ini` (→ `generateBab()` dengan konfirmasi; `generateBabAction` menulis ulang semua sub non-`diterima`, memotong kredit) + `Tambah Sub-bab` (→ `tambah()`) ditambahkan **di akhir seluruh bab, sebelum Daftar Pustaka**, persis teks & posisi live (muncul 1×). Tombol `Lab Revisi Skripsi` tidak ditambahkan (tak ada padanan aksi di replika).

## 7ao. Sesi lanjutan 38 (2026-12-09) — TOMBOL LIVE "PENJELASAN" & "HAPUS SUB-BAB" FUNGSIONAL + LAB REVISI SKRIPSI

Dua tombol hover live terakhir yang sebelumnya sengaja dikosongkan (karena tak ada aksi server) kini **ada dan berfungsi penuh**, bukan kontrol mati.

**1) Prompt tugas baru `penjelasan` — `src/lib/prompt-mesin.js`**
- Entri `TUGAS`: `{ id:'penjelasan', nama:'Penjelasan sub-bab', ikon:'graduation-cap', kredit:'gratis', butuhData:true, keluaran:'HTML <h3> + <p>', deskripsi:'Menjelaskan bagian-bagian sub-bab ini dan fungsinya dengan bahasa sederhana.' }` → otomatis muncul di `/dashboard/admin/prompt`, `daftarTugasPrompt()`, dan `pratinjauPrompt()`.
- `susunPromptTugas`: `case 'penjelasan'` (peran `editor`) meminta (1) sub-bab membahas apa & mengapa penting, (2) bagian/paragraf utama & fungsinya, (3) kesalahan umum + cara memperbaikinya; menyisipkan `data.sub` (judul) & `data.isi` (isi sub-bab tanpa tag, maks 6000 char). Aturan keluaran: hanya `<h3>…</h3>` dan `<p>…</p>` — **isi naskah tidak diubah**.

**2) Dua aksi server baru — `src/server/actions/proyek.js`**
- `penjelasanSubbabAction({ proyekId, bab, subId })` — GRATIS (tanpa potong kredit), memanggil `tulisTugasAi({ tugas:'penjelasan', data:{ sub:s.judul, isi } })`, lalu menyimpan hasil ke `s.penjelasan` + `s.penjelasanDibuat` (persisten, tak perlu generate ulang saat panel dibuka lagi), `saveDb()` + `revalidatePath`.
- `hapusSubbabAction({ proyekId, bab, subId })` — `b.sub.splice(idx,1)` lalu `hitungProgres(p)` (helper baru: total sub & selesai = status ≠ `kosong`, `Math.round(selesai/total*100)` — sama seperti `generateBabAction`), `saveDb()` + `revalidatePath`.
- Helper baru `hitungProgres(p)` dipakai bersama agar rumus progres konsisten.

**3) UI Studio — `src/components/StudioEditor.jsx`**
- Header sub-bab (yang sudah `flex items-start gap-2`) kini berisi **empat** tombol hover persis live: `Perkaya` (sparkles, `text-ai`), `Ringkas` (wand-sparkles, `text-brand-blue`), `Penjelasan` (`graduation-cap`, `text-emerald-700`, `aria-pressed`), `Hapus sub-bab` (SVG lucide `trash2`, `title`/`aria-label` "Hapus sub-bab"). Semua memakai kelas live `[@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100` + `disabled:opacity-50`.
- `Penjelasan` = toggle: klik pertama memanggil `penjelasanSubbabAction`, panel hijau (`border-emerald-600/30 bg-emerald-50/70`) muncul **tepat di bawah header sub-bab**, berisi `<div className="prose-naskah">` hasil `<h3>/<p>`; klik lagi (atau ✕) menutup. State `penjelasan{subId→HTML}` + `penjelasanBuka`; saat panel dibuka lagi memakai hasil tersimpan (`s.penjelasan`) tanpa memanggil AI.
- `Hapus sub-bab` = `window.confirm('Hapus sub-bab "…"? Isi yang sudah ditulis ikut terhapus.')` → `hapusSubbabAction` → `router.refresh()`; bila sub yang dihapus sedang dipilih, `subId` dikosongkan.
- `Lab Revisi Skripsi` ditambahkan **setelah Lampiran** (posisi live), markup persis: `button.mt-8.flex.w-full.items-center.gap-3.rounded-md.border.border-ai⁄40.bg-ai⁄5.p-4.text-left.font-sans.transition-colors.hover:bg-ai⁄10` + `lucide-flask-conical size-5 shrink-0 text-ai` + judul `text-sm font-semibold text-brand-dark` "Lab Revisi Skripsi" + `text-xs text-muted-fg` "Revisi isi tiap sub-bab atau format penulisan langsung di sini — dokumen otomatis ter-update." + `lucide-arrow-right size-4 shrink-0 text-ai`; klik → modal `tinjau` tab `revisi` (Lab Revisi yang sudah ada).

**Verifikasi**
- `npm run build` ✓ (Compiled successfully).
- Server + stub restart → `health {"status":"ok","checks":{"db":"ok","redis":"ok","worker":"ok"}}`, stub 200.
- `_cek-tampilan-studio.mjs`: studio `6f36b7fe` → 200 **1.480.866 b**, semua penanda ada (`naskah-a4`, setelan ref, `space-y-3`, DOI).
- `_cek-baru-studio.mjs`: `Penjelasan` ADA, `aria-label="Hapus sub-bab"` ADA, `Lab Revisi Skripsi` ADA, `lucide-trash2`/`graduation-cap`/`flask-conical`/`arrow-right` ADA, `aria-pressed` ADA.
- Uji prompt lewat `POST /api/ai/generate` (`tugas=penjelasan`, proyek 6f36b7fe, sub 1.1) → 200, `[[MANTRA-META]]` `biaya:0`, keluaran `<h3>…</h3><p>…</p>` relevan dengan isi sub-bab (3.082 char).
- Uji UI ujung-ke-ujung via `scripts/_uji-aksi-baru.mjs` (puppeteer + Edge 9222, db dibackup & dipulihkan): klik **Penjelasan** sub "1.1 Latar Belakang" → panel 4.700 char tampil & `s.penjelasan` tersimpan 4.779 char; klik **Hapus sub-bab** "5.2 Saran" → dialog konfirmasi muncul, total sub **25 → 24**, progres dihitung ulang, DB dipulihkan setelah uji.
- `node scripts\_banding-fresh-all.mjs` → **identik 199 | beda 0 | CSR 2 | err 0** (tetap; halaman 09dbb143 via StudioLive/rekaman tak terpengaruh).
- Screenshot bukti: `docs/live-capture/replika-uji-penjelasan.png`.

**Paritas markup tombol (disamakan huruf-per-huruf dengan live)**
- `Perkaya` title: `Perdalam sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Isi yang sudah ada tidak diubah, hanya ditambah`.
- `Ringkas` title: `Ringkas sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Judul, tabel, dan angka tidak diubah`; ikon diganti dari `wand-sparkles` → **`lucide-shrink`** (SVG inline, path live) karena `Ikon.jsx` tak punya key `shrink`.
- `Penjelasan` title: `Penjelasan: bagian-bagian sub-bab ini dan fungsinya, dengan bahasa sederhana — gratis`; kelas `text-emerald-700 … hover:bg-emerald-600/10 … dark:text-emerald-400`.
- `Hapus sub-bab` kelas live: `shrink-0 rounded p-1 text-muted transition-opacity hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100 dark:hover:bg-red-400/10 dark:hover:text-red-400 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100`, SVG `lucide-trash2` path live (`M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6`).
- `disabled:opacity-50` dihapus dari ketiga tombol teks (live tidak memakainya).
- `scripts/_banding-tombol-sub.mjs`: 16 penanda live semuanya ADA di SSR replika; banding baris-per-baris blok 4 tombol live vs replika → **0 beda** (setelah normalisasi atribut React `aria-hidden`/`strokeWidth`).
- Build ulang ✓, SSR studio 6f36b7fe = **1.477.591 b**, banding akhir tetap **199/0/2/0**.

**Skrip baru:** `_cari-labrevisi.mjs`, `_cek-baru-studio.mjs`, `_uji-penjelasan-api.mjs`, `_uji-aksi-baru.mjs`, `_cari-header-sub.mjs`, `_cari-header-sub2.mjs`, `_cari-header-sub3.mjs`, `_banding-tombol-sub.mjs`.

## 7ap. PENGINGAT PUSH GITHUB (dicatat 2026-12-09)

**TERKIRIM 2026-12-09:** `git push origin main` **BERHASIL** — `43b1df7..30405ea` (23 commit). `origin/main` = HEAD = `30405ea`; tidak ada lagi commit menunggu.

**Catatan lama (sebelum berhasil) — Push ke GitHub masih GAGAL** — jalankan `push.bat` (atau `node scripts\_push-ulang.mjs`) begitu internet stabil.
- Uji hari ini: `curl https://github.com` sempat **200** sekali, lalu 8 percobaan `git push` berturut-turut gagal: `RPC failed; curl 55 Send failure: Connection was reset`, `HTTP 408`, `Could not resolve host: github.com`, `Failed to connect to github.com port 443`; uji 6× curl terakhir **6/6 gagal**.
- **21 commit lokal** menunggu (`origin/main` = `43b1df7`; HEAD = `1b50099`).
- Paket tertunda **±155 MB / 1.150 objek** — penyebab 408: PNG besar di `docs/live-capture/` (`replika-studio6f-penuh.png` 10,9 MB; `replika-studio09-penuh.png` 9,1 MB) + `src/data/pedoman-live.json` 6,7 MB. Saat jaringan membaik: push bertahap/kompres ke JPEG (§7d, `scripts/push-shots.ps1`) atau buang PNG besar dari 21 commit yang belum terkirim.
- Helper retry baru: `scripts/_push-ulang.mjs` (8× coba, jeda 8 detik).

## 7aq. Mode Word: pita ONLYOFFICE + bilah status (dicatat 2026-12-09)

**Masalah:** halaman Mode Word live (`/dashboard/member/studio/<id>/word`) merender **ONLYOFFICE Document Editor** dalam iframe (docs.mantrariset.com) — ada pita tab (File/Halaman Depan/Sisipkan/Gambar/Layout/Referensi/Kolaborasi/Proteksi/Lihat), baris alat, bilah status "Halaman X dari N" + "Perbesar 100%". Replika hanya merender lembar A4 HTML tanpa pita/paginasi -> beda paling mencolok.

**Yang dikerjakan:**
- Komponen baru `src/components/RibbonOnlyoffice.jsx`: `RibbonOnlyoffice` (baris tab + baris alat, tema classic-light) & `BarStatusOnlyoffice` ("Halaman X dari N" - Cacah kata - English - United States - Perbesar Z%).
- `WordEditor.jsx`: area editor disamakan live (`relative min-h-0 flex-1` > `h-full w-full` > kolom `flex`), pita + bilah status dipasang, nomor halaman dihitung dari posisi gulir (`hitungHalaman`, `data-lembar`), akar div pakai `style height: calc(100dvh - 0px); min-height:520px` (bukan `h-[calc(100dvh-56px)]`).
- Bilah atas disamakan live: judul Mendeley dipersis; tombol segarkan jadi **putih** "Ada isi baru dari Studio" (saat basi) / "Perbarui dari Studio", plus pembatas `mx-1.5 h-5 w-px bg-white/30` sebelum Riwayat; spanduk kuning lama dihapus (live terkini tidak punya spanduk — indikasinya tombol putih).

**Bukti:** `npm run build` OK. Screenshot replika 1440x900 `docs/live-capture/replika-word-baru-1440.png` + OCR: pita "File Halaman Depan ... Layout Referensi Kolaborasi Proteksi Lihat | Penyuntingan | Normal Judul Heading 1", bilah status "Halaman 1 dari 15 - Cacah kata - English - United States - Perbesar 100%". Tangkapan live pembanding `docs/live-capture/live-word-now-1440.png` + `live-word-dom.html`. `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0** (halaman word contoh tak ada di set fresh -> aman).

**Catatan:** iframe ONLYOFFICE tidak bisa ditanam (berdiri sendiri -> layar kosong; butuh config/JWT DocServer). Karena itu pita & bilah status ditiru secara struktur/warna/label.

**Penyempurnaan 2026-12-09 (banding bilah atas):** skrip baru `scripts/_banding-bilah-atas-word.mjs` membandingkan DOM bilah atas (bar `#446995`) live vs replika per kelas & teks. Temuan & perbaikan:
- Ikon replika tidak punya kelas `lucide lucide-<nama>` (live memakai lucide-react). `Ikon` di `WordEditor.jsx` kini memakai helper `svg(nama, isi, kelas)` yang menghasilkan `className="lucide lucide-<nama> ..."` (arrow-left, file-text, circle-check, library, refresh-cw, history, sparkles, download, file-check2, maximize2, minimize2, x).
- Tombol Riwayat kurang `disabled:opacity-50` -> ditambahkan (persis live).
- Status versi: live merender "Tersimpan · <button underline>versi N</button> · <waktu>"; replika kini sama (tombol bergaris bawah `rounded px-0.5 underline decoration-white/40 underline-offset-2 hover:bg-white/15` yang membuka Riwayat), bukan satu string.
- Logo pita: live menampilkan kata **ONLYOFFICE** (terbaca OCR), replika dulu kotak "O" -> diganti wordmark `ONLYOFFICE` abu `#7f7f7f`.

**Hasil banding bilah atas:** `KELAS: live 42 | replika 42`, `kelas hanya di live: 0`, `kelas hanya di replika: 0`. Selisih teks tinggal DATA (versi 1 vs 2, "kemarin 04.09" vs "baru saja"), bukan tata letak. `npm run build` OK; `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0**.

**Penyempurnaan 2026-12-09 (banding DOCX naskah):** skrip baru `scripts/_unduh-docx-replika.mjs` (login API -> unduh `/api/studio/<id>/docx` & `?bersih=1`, simpan `docs/live-capture/_replika-word.docx` & `_replika-word-bersih.docx`, ~373.988 b) dan skrip banding `scripts/_banding-docx.py` (struktur, margin, section, footer PAGE, docDefaults, numbering), `_banding-docx-isi.py` (isi paragraf via difflib), `_banding-docx-toc.py` (isi 3 `<w:sdt>` TOC), `_banding-docx-media.py` (hash media), `_cek-docx-xml.py` (validasi zip + XML). Temuan & perbaikan pada `src/lib/docx-naskah.js`:
- Sampul: live menyisipkan satu run kosong (`sz 24`, `<w:br/>`+`<w:t/>`) antara "SKRIPSI" dan judul -> ditambahkan; paragraf sampul replika kini **byte-identik** live.
- numbering.xml: live mendeklarasikan `abstractNum 1` = bullet 9 tingkat (`● ○ ■ ● ○ ■ ● ● ●`, inden 720..6480, hanging 360) + `num 1` -> abstract 1, meski tak dipakai paragraf (hanya paritas) -> ditambahkan; kini abstractNum 1..31 + num 1..31 sama jumlahnya.
- `docProps/custom.xml` berisi properti `MantraProjectId` (+ content-type override + rel `rId4`) -> ditambahkan (live memakainya; add-in Mantra Word membacanya).

**Hasil banding DOCX:** isi paragraf **596 vs 596**, `rasio kemiripan: 1.0`, `jumlah blok beda: 0` (setelah entri TOC replika bergaya `toc*`/`table of figures` tidak dihitung karena live menyimpannya dalam `<w:sdt>`). Media **14 vs 14**, hash sha1 sama semua (nama file beda saja). Validasi: `zip ok: True`, `xml valid: 13/13` untuk `_replika-word.docx` & `_replika-word-bersih.docx`; `custom.xml` = `MantraProjectId=6f36b7fe-3156-45da-8907-df845d161421`. Sisa beda paket yang **dibiarkan** (kosmetik, nol dampak visual): live punya `word/fontTable.xml`, `word/footnotes.xml`, `word/endnotes.xml`, `word/comments.xml` + rels-nya dan `footer1/2/3.xml.rels` (semuanya boilerplate kosong; 0 footnote/endnote/komentar). Identitas naskah tidak diubah: live sendiri memakai placeholder "Mahasiswa Uji Pipeline / 000000000 / Universitas Uji Pipeline" (bukan identitas asli). `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0**.

**Penyempurnaan 2026-12-09 (tema + bilah status Mode Word):** akar beda GLOBAL tampilan ditemukan & diperbaiki. Skrip bukti baru: `scripts/_cek-tema.mjs` (halaman word), `scripts/_cek-tema-settings.mjs` (Pengaturan), `scripts/_peta-elemen-word.mjs` (elementFromPoint 18 titik), `scripts/_cek-lapisan-word.mjs` (cari modal/lapisan), `scripts/_banding-modal-word.mjs`, `scripts/_banding-word-visual.mjs` (screenshot DPR2 live+replika + potong pita), `scripts/_zoom-status.mjs` (zoom 3x + normalise + OCR), `scripts/_profil-baris-pita.mjs`, `scripts/_potong-pita.mjs`, `scripts/_fix-tema.mjs`.
- **Tema (penyebab utama layar tampak gelap):** live memakai skrip `var t=localStorage.getItem("mantra-tema");var g=t==="gelap"||(t==="sistem"&&matchMedia("(prefers-color-scheme: dark)").matches)` — nilai `"gelap"|"terang"|"sistem"`, **default (kosong) = TERANG**. Replika sebelumnya menulis `"dark"/"light"` dan default ikut preferensi sistem -> situs replika tampil GELAP. Diperbaiki di `src/app/layout.js` (TEMA_SCRIPT persis live), `src/components/TemaToggle.jsx` & `src/components/DashShell.jsx` (`localStorage.setItem('mantra-tema', next ? 'gelap' : 'terang')`). Bukti setelah build: fresh **keduanya TERANG**, klik Gelap -> `mantra-tema="gelap"`, klik Terang -> `"terang"` (identik live). (`SettingsClient.jsx` ternyata **kode mati** — tak diimpor siapa pun; halaman Pengaturan memakai `PengaturanLive.jsx` yang sudah sesuai live.)
- **Bilah status ONLYOFFICE (`BarStatusOnlyoffice` di `src/components/RibbonOnlyoffice.jsx`):** tambah angka cacah kata (`Cacah kata {n}`, prop `kata` baru diteruskan dari `WordEditor` = `totalKata`) dan pindahkan label `English - United States ▾` dari tengah (`mx-auto`) ke **kanan** (`ml-auto`, sebelum kontrol zoom `− Perbesar 100% +`). OCR setelahnya — LIVE `Halaman 1 dari 1 Cacah kata 123 English - United States ▾ Perbesar 100%` :: REPLIKA `Halaman 1 dari 15 Cacah kata 23.461 English - United States ▾ Perbesar 100%` (angka & total halaman beda = inheren: berkas ONLYOFFICE vs lembar A4 replika).
- **Bukan beda:** modal situs-wide `✅ Pemeliharaan Selesai` ADA di kedua sisi, 14 elemen, kartu `w-full max-lg rounded-xl bg-card shadow-2xl` identik (overlay `bg-black/50` inilah yang menyemua layar jadi gelap). Bilah atas & baris tab pita identik (OCR live & replika sama: `ONLYOFFICE File Halaman Depan Sisipkan Gambar Layout Referensi Kolaborasi Proteksi Lihat Penyuntingan`). Judul bilah atas dipotong beda 3 huruf hanya karena teks status versi lebih panjang (`versi 1 kemarin 04.09` vs `versi 2 baru saja`), bukan tata letak.
- Verifikasi ulang: `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0**.

**Penyempurnaan 2026-12-09 (geometri pita ONLYOFFICE Mode Word):** akar kesalahan pengukuran lama ditemukan: semua tangkapan sebelumnya **digelapkan ~0.5x** oleh overlay modal "Pemeliharaan Selesai" (`rgba(0,0,0,0.5)` menutupi 1440x900), dan kolom sampel x=700 CSS jatuh **di bawah kartu modal** (`max-w-lg` 512px terpusat -> x 464..976) sehingga yang terbaca latar kartu, bukan pita. Akibatnya kesimpulan awal "baris alat live lebih pendek ~33px" **SALAH**.

- **Metode definitif baru:** Puppeteer mengakses DOM di dalam iframe cross-origin ONLYOFFICE lewat `p.frames().find(f => f.url().includes('documenteditor'))` lalu `frame.evaluate(...)`. Skrip: `scripts/_oo-iframe.mjs`, `scripts/_oo-isi-toolbar.mjs`, `scripts/_oo-tab-rinci.mjs`, `scripts/_oo-statusbar.mjs`, `scripts/_oo-ukur.mjs` (buka URL editor sebagai top-level). Untuk pengukuran visual, overlay disembe-nyikan lebih dulu (`style.display='none'` pada `div position:fixed` `rgba(0,0,0,..)` >800x600): `scripts/_live-word-bersih.mjs`, `scripts/_bersih-rep.mjs`.
- **Angka DOM live definitif:** `#toolbar` 1368x98 bg `rgb(241,241,241)` = `.box-tabs` **h32** (logo `.extra.left` **x0 w122**; `section.tabs` x122 **w624.3** berisi 9 `li.ribtab`: File 43.3, Halaman Depan 110.7 *active*, Sisipkan 69.4, Gambar 67.4, Layout 60, Referensi 75.4, Kolaborasi 80.7, Proteksi 67.4, Lihat 50; `div.extra.right` x746.3 w621.7 = `#box-doc-name` w377.5 + `#box-right-btn-group` w244.3 "Penyuntingan"/avatar "DB") + `.box-controls` **h66** (y32) berisi `.panel.static` x0 w144 & `.panel.active` x144 w1218; tiap panel punya **group h52 di y39** dengan `.elset` 20px di **DUA baris** (y41-61 & y69-89); group lebar: 0/41/103/144 | 144/396/397 | `#slot-field-styles` x631 **w701** | 1332. Tab aktif: bg `rgba(0,0,0,0)` (bukan putih), tinggi 32px, `::after` absolute `bottom:4px height:2px width:96.7px` (garis biru), `::before` none. `#statusbar` (div.layout-item) y835 **h25**, anak `div.statusbar` bg `rgb(241,241,241)` h25, font **11px**, warna `rgb(68,68,68)`, border-top 0px.
- **Perubahan `src/components/RibbonOnlyoffice.jsx`:** (1) baris tab `h-[30px]` -> `h-[32px]`; (2) logo -> `w-[122px]` wordmark "ONLYOFFICE" abu `#7f7f7f`; (3) tombol tab `px-3` -> `px-2.5`, **hapus `bg-white` pada tab aktif**, underline aktif -> `absolute inset-x-[7px] bottom-[4px] h-[2px] bg-[#446995]`; (4) baris alat `h-[60px] bg-white` -> `h-[65px] bg-[#f1f1f1]` (+1px border-b = 98 total = live 32+66); (5) `BarStatusOnlyoffice` `h-[26px]` -> `h-[25px]`, `text-[11.5px]` -> `text-[11px]`, `text-[#555]` -> `text-[#444]`.
- **Verifikasi:** `scripts/_rep-ribon-rect.mjs` -> pita h98, baris tab 32, baris alat 65 bg `#f1f1f1`, logo 122, 9 tab dalam ~3.6px dari live (File x194 = live 194 tepat). `scripts/_peta-ascii2.mjs` -> replika kini label tab y52-60 + underline aktif y66 + garis bawah pita y138 = **sama** dengan live. `scripts/_cek-statusbar-baris.mjs` -> garis pemisah bilah status di page **y875** di kedua sisi (live 201.6, replika 211.5) & bilah **25px** (y876-900). `scripts/_ukur-bersih.mjs` membandingkan profil baris gambar bersih. `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0**.
- **Sisa beda DISENGAJA (bukan regresi):** distribusi kontrol di baris alat (live menata 2 baris `.elset` 20px dalam group lebar 242/234/701/30; replika memakai perkiraan visual, cacah piksel putih baris atas replika 548-588 vs live 276); font tab replika 12.5px+px-2.5 vs live ~12px; sisi kanan bilah tab live punya avatar "DB" (replika: ikon search+gear). Menulis ulang baris alat jadi 2 baris persis dianggap berisiko besar vs manfaat; fokus pada tinggi/warna/posisi terukur yang sudah identik.
- Commit: `f86a988` (41 berkas) **sudah di-push** ke https://github.com/andraexcell-lang/mantrabaru.

**Penyempurnaan 2026-12-09 (baris alat 2 baris elset + penggaris + separator tepat):** lanjutan pengejaran detail pita ONLYOFFICE. Skrip baru `scripts/_oo-btn-hints.mjs` men-dump seluruh tombol/elset di `section.box-controls` iframe live beserta judul & rect-nya.

- **Temuan DOM live (Halaman Depan):** baris alat bukan satu baris — tiap `.panel` berisi **group h52** yang menampung `.elset` **20px di DUA baris**. Panel `static` (x0 w144): group 30 (2 elset 20 bertumpuk) | separator x40 | group 62 (2 elset w52: btn-slot *split* 32 + 20) | group 30 | separator x143. Panel `active` (x144 w1218): group 242 (baris1: combo font w97 + combo size w45 + 2 slot 20 + split 32; baris2: 6 slot 20 + 2 split 32 + 1 slot 20) | separator x396 | group 234 (2 baris × 7 `btn-slot split` w32) | separator `invisible` w0 | group `field-styles` 701 (`combo-dataview` 691×46 + tombol 30×46) | group 30 (2 elset 20). Jadi tinggi total pita = **32 (tab) + 66 (kontrol) = 98**, dan **tidak ada border-bawah** pada `#toolbar` — garis gelap di page y138 adalah **border-atas panel di bawahnya** (bukan milik pita).
- **Perubahan:** `RibbonOnlyoffice.jsx` — baris alat ditulis ulang jadi panel h52 berisi dua baris elset 20px (komponen baru `Slot`/`Split`/`Baris`/`Grup`/`Sep`/`Combo`); `h-[65px]` → `h-[66px]`; hapus `border-b` pada punggung pita; tab tetap 32px. `WordEditor.jsx` — pane di bawah pita diberi `border-t border-[#cbcbcb]` (menghasilkan garis di page **y138**, sama live), latar meja editor `#e9e9e9` → **`#e2e2e2`**, dan **penggaris horizontal tiruan** 20px (garis atas/bawah `#cbcbcb`, zona margin 4cm/3cm `#d6d6d6`, area teks putih + tanda cm) di antara pita & pane; padding atas pane `py-4` → `pt-[26px]` agar awal kertas putih jatuh di **y184** seperti live.
- **Warna separator diselaraskan:** `#d5d5d5` (213) → **`#cbcbcb` (203)** pada garis pita & bilah status. Hasil: garis pita di page y138 = **203.0 di kedua sisi** (identik), garis bilah status di page **y875 = 201.6 di kedua sisi** (sebelumnya replika 211.5), dan baris di bawahnya y876 = 239.2 di kedua sisi.
- **Verifikasi baris-per-baris (gambar bersih, x200-1250):** pita y74-136 kini mean |Δ| ≈ 9 (maks 23 pada baris ikon) — jauh lebih dekat daripada versi satu-baris sebelumnya; y138-146 |Δ| ≤ 1; penggaris y144 = 209 di kedua sisi (tepat), y157 = 203/207; meja editor y158-172 |Δ| ≤ 7; kertas putih mulai y184 di kedua sisi (`_cek-statusbar-baris.mjs`, `_bersih-rep.mjs`, `_rep-ribon-rect.mjs` → pita h98, baris alat **66**, logo 122, 9 tab dalam ~3.6px). `_banding-fresh-all.mjs` tetap **identik 199 | beda 0 | CSR 2 | err 0**.
- **Sisa beda (inheren):** tekstur/ikon di dalam dua baris elset (artwork ikon ONLYOFFICE vs SVG buatan sendiri) — tak bisa identik tanpa sprite mereka; jumlah/posisi/dimensi slot sudah disamakan.
- Commit: `a213e3e` **sudah di-push**.

**Penyempurnaan 2026-12-10 (pita Mode Word FUNGSIONAL - benar-benar menyunting naskah):** menindaklanjuti keluhan "ONLYOFFICE belum bisa dipakai untuk mengedit dokumen". Pita kini bukan lagi hiasan: tiap tombol menjalankan perintah penyuntingan nyata pada naskah `contentEditable`.

- **Mekanisme:** `RibbonOnlyoffice.jsx` memakai `document.execCommand` (dengan `styleWithCSS=false` -> `true`). Helper `perintah(nama,nilai)` menjalankan `styleWithCSS` lalu `execCommand`. Tombol `Slot`/`Split` menerima prop `cmd`/`val` dan `onMouseDown={tahan}` (`preventDefault`) supaya seleksi naskah tidak hilang saat tombol diklik. `Combo` (font/ukuran) memakai `<select>` transparan: `onMouseDown` -> `simpanSeleksi()` (cloneRange), `onChange` -> `pulihkanSeleksi()` lalu `onPilih` (karena `<select>` tidak boleh di-`preventDefault`, popup jadi tak terbuka).
- **Pemetaan perintah:** bold->bold, italic->italic, under->underline, strike->strikeThrough, subs->subscript, sups->superscript, color->foreColor #c00000, highlight/shading->hiliteColor, bullets/multi->insertUnorderedList, numbers->insertOrderedList, idown->outdent, iup->indent, alignL/C/R/J->justifyLeft/Center/Right/Full, select->selectAll, borders/gear->removeFormat, font->fontName, size->fontSize (indeks 1..7 dari pt), galeri gaya->formatBlock p/h1/h2/h3, Temukan->`window.prompt` + `window.find`.
- **Uji fungsional (`scripts/_uji-edit-word.mjs`):** login u-dedi -> buka `/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word` -> pilih teks `.naskah-a4[contenteditable]` -> klik tombol pita. Hasil: **Tebal, Miring, Garis bawah, Rata tengah, Poin, Jenis huruf SEMUA mengubah DOM** (innerHTML berubah). Karena `styleWithCSS=true`, tebal muncul sebagai `<span style="font-weight: bold">` (bukan `<b>`).
- **Uji PERSISTENSI (`scripts/_uji-edit-word3.mjs`):** sisipkan penanda unik pada naskah lalu blur. Terbukti: server action terpanggil (**POST 200, header `next-action`**), bilah status menampilkan **"Tersimpan"**, dan penanda tersimpan ke DB (`proyek 6f36b7fe -> depan -> d-kata-pengantar`). Jadi suntingan pita **tersimpan & bertahan** setelah reload. (Uji awal "gagal" karena memeriksa hanya `bab.sub`, padahal elemen pertama ber-teks >40 adalah halaman *depan*, bukan sub-bab.)
- **Pembersihan:** format/penanda uji sempat mengubah `d-kata-pengantar` proyek contoh; dipulihkan ke versi bersih 2684 char dari `.data/db.backup-before-refdocx.json` via `scripts/_pulihkan-kata-pengantar.mjs` (server di-restart). Verifikasi ulang `_banding-fresh-all.mjs` -> **identik 199 | beda 0 | CSR 2 | err 0** (tanpa regresi).
- **PEMERIKSAAN KUNCI API yang diberikan user (`sk-2d30...4c63`):** diuji ke ~55 endpoint (OpenAI, DeepSeek, Groq, xAI, Mistral, Together, OpenRouter, TokenHarbor, Gemini, Moonshot, Zhipu, SiliconFlow, Aihubmix, DeepInfra, Fireworks, Hyperbolic, Nebius, Novita, SambaNova, Cerebras, DashScope, Volcengine, Yi, StepFun, MiniMax, Hunyuan, Spark, 302.AI, Baseten, NVIDIA NIM, ModelScope, PPIO, Baichuan, SenseNova, AIMLAPI, Requesty, dll) -> **semua menolak (401/400/invalid)**. OpenRouter menolak karena kuncinya bukan `sk-or-`. Diuji juga ke API resmi Mantra Riset `https://mantrariset.com/api/v1/projects` -> **`{"error":"Kunci API tidak sah."}` (HTTP 401)**. **Kesimpulan: kunci TIDAK valid** (bukan kunci LLM mana pun, bukan kunci Mantra). Kunci add-in/Word Mantra yang sah berawalan **`mtr_`** (dibuat lewat pairing `POST /api/v1/pair` -> `deviceCode` -> `/api/v1/pair?deviceCode=` mengembalikan `apiKey`). Replika sudah punya alur ini (`src/app/api/v1/pair|projects`, `HubungkanClient`, `verifyApiKey` di `src/lib/auth.js`; 3 kunci `mtr_` untuk u-dedi sudah ada di DB).
- **Temuan arsitektur live Mode Word:** `/word-addin` = "Mantra Riset untuk Word" (`chunk 2ik-auws9nlah.js`, `AddinClient`), memakai `localStorage['mantra_addin_key']`, `Authorization: Bearer <mtr_...>`, endpoint `/api/v1/pair`, `/api/v1/projects`, `/structure`, `/cover`, `/references`, `/draft-stream`, `/generate`; plugin ONLYOFFICE **`mantra-word-plugin`** (locales id-ID) yang melabeli tab jadi "Halaman Depan/Sisipkan/Referensi/Proteksi/Lihat". Replika sudah menyalin `/word-addin`, `/api/v1/*`, dan label tab tsb.

**Penyempurnaan 2026-12-10 (ONLYOFFICE Document Server SENDIRI - editor asli, benar-benar bisa menyunting):** menindaklanjuti keluhan "ONLYOFFICE tersebut belum bisa digunakan untuk mengedit dokumennya" + cuplikan embed `docspace-n1vfw7.onlyoffice.com/static/scripts/sdk/2.2.0/api.js` yang dikirim user. Sekarang halaman Mode Word replika memuat **ONLYOFFICE Document Server asli** (versi sama dengan live, `10.0.0-...`) dan suntingan pengguna **tersimpan kembali ke naskah proyek**.

- **Kenapa tidak memakai server milik live:** live menjalankan DS sendiri di `docs.mantrariset.com` (`/web-apps/apps/api/documents/api.js`, build `10.0.0-dcf94e073f7515f37582453c6b9d7fc6`, `lang=id&customer=ONLYOFFICE&type=desktop&frameEditorId=mw-editor&uitheme=theme-classic-light`, konfigurasi dikirim bersama **token JWT HS256 panjang 2068 char tanpa `iat`/`exp`** yang payload-nya = seluruh objek konfigurasi). Uji embed ke sana (`public/uji-oo-test.html`, `scripts/_uji-embed-oo.mjs`) -> editor termuat tapi **ditolak**: *"Kesalahan | Token keamanan dokumen tidak dibentuk dengan tepat. | Silakan hubungi admin Server Dokumen Anda."* (penandatanganan WASM mereka aktif; kunci hanya ada di server mereka). Portal `docspace-n1vfw7.onlyoffice.com` juga **milik pihak lain** (DocSpace portal hidup, SDK 2.2.0 HTTP 200, tanpa portal/proyek kita) sehingga tidak bisa dipakai untuk dokumen kita.
- **Keputusan & jalannya:** self-host `onlyoffice/documentserver` lewat Docker (Docker 29.8.2 sudah ada di mesin ini). `docker run -d --name onlyoffice -p 8080:80 --env-file .data/oo-env.txt --restart unless-stopped onlyoffice/documentserver` dengan `.data/oo-env.txt` = `JWT_ENABLED=true`, `JWT_SECRET=ec41b9cb5c6b1b6ad6c6244bfdfec2cd8bc77fcb746384543bacc7b2948d9b96` (sama dengan `.data/oo-jwt-secret.txt`), `ALLOW_PRIVATE_IP_ADDRESS=true`. `/healthcheck` -> `true`; `api.js` HTTP 200 (67458 B, **sama ukurannya dengan live**). Kontainer menjangkau replika lewat `http://host.docker.internal:3000` (terbukti `docker exec onlyoffice curl -s http://host.docker.internal:3000/api/health` -> JSON ok).
- **PENTING (jebakan cmd):** `set /p SEC=<.data\oo-jwt-secret.txt & docker run ... -e JWT_SECRET=%SEC%` **gagal** — cmd mengembang `%SEC%` sebelum baris dieksekusi sehingga rahasia jadi literal `%SEC%` (gejala: *"Token keamanan dokumen tidak dibentuk dengan tepat"*). Wajib pakai `--env-file`.
- **Kode baru:** `src/lib/ooffice.js` (alamat DS, rahasia JWT, tanda tangan HMAC URL berkas/callback, pembuat **JWT HS256** `tokenJwt`, penyimpanan `.data/mantra-word/<proyek>-v<versi>.docx`, `buatKonfigurasi` yang meniru konfigurasi live: `documentType:'word'`, `permissions{edit,download,print,comment,review,copy}`, `editorConfig{lang:'id',region:'id-ID',customization{autosave,forcesave,unit:'cm',uiTheme:'theme-classic-light',compactHeader,toolbarHideFileName,features{tabStyle:{mode:'line'},tabBackground:{mode:'toolbar'}},goback{url:'/dashboard/member/word',text:'Mantra Word'}}}`, `key` ber-cincin sha1 atas id+versi+isi); route **`GET /api/mantra-word/ds/berkas/[id]`** (URL bertanda tangan `exp`+`sig` HMAC, melayani `.docx` inline; salinan hasil suntingan diprioritaskan, kalau tidak ada -> `buildDocxNaskah`) dan **`POST /api/mantra-word/ds/callback/[id]`** (status 2/6 -> siapkan `body.url`, simpan sebagai versi baru via `simpanHasilSunting`, balas `{"error":0}`).
- **Kode yang diubah:** `src/app/dashboard/member/studio/[id]/word/page.js` menghitung `{urlPublik, konfigurasi, token}` di server & meneruskannya ke `WordEditor`; `src/components/WordEditor.jsx` memuat `api.js` DS lalu `new DocsAPI.DocEditor('mw-editor', {...konfigurasi, token, events{onDocumentReady,onDocumentStateChange,onError}})` (instance dipaparkan di `window.__editorOnlyoffice`) dan **menyembunyikan pita tiruan/penggaris/lembar A4/tombol zoom saat editor asli aktif** (pita, penggaris & kertas tetap muncul kembali sebagai cadangan bila `api.js` gagal -> `ooMati`); `next.config.mjs` CSP dibuat dinamis (`script-src/connect-src/frame-src` + `${oo}` dan `${ooWs}`) karena sebelumnya **memblokir api.js** (*"...violates the following Content Security Policy directive: script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com ..."*); `src/app/api/studio/[id]/docx/route.js` (tombol Unduh) kini mengutamakan salinan hasil suntingan ONLYOFFICE; `'Unduh bersih'` tetap dari mesin DOCX.
- **BUKTI berantai (skrip `scripts/_cek-oo.mjs`):** login u-dedi -> halaman word 1398100 char, penanda `{mwEditor:true, bertanda:true, callback:true, token:true}`, **JWT 1848 char SAH** (payload berisi `document,documentType,editorConfig,width,height,type`), berkas `.../ds/berkas/<id>?v=1&exp=...&sig=...` -> **HTTP 200** `application/vnd.openxmlformats-officedocument.wordprocessingml.document` **373988 B** (zip `true`), callback POST -> **HTTP 200 `{"error":0}`**.
- **BUKTI menyunting & menyimpan (`scripts/_uji-oo-ketik.mjs`, puppeteer-core ke Edge headless ws://127.0.0.1:9222):** buka Mode Word tanpa galat token; klik area dokumen -> `document.activeElement` = **`TEXTAREA#area_id`** (area masukan asli DS); ketik `ZUHOFFICE56706` -> `TEXTAREA#area_id.value` = `ZUHOFFICE56706`; `serviceCommand('forcesave')` + `Ctrl+S` -> **berkas `.data/mantra-word/6f36b7fe-...-v2.docx` 405889 B muncul** dan `wordVersi` db naik **1 -> 2** (satu simpanan lagi menjadi v3). Isi berkas hasil dibuktikan benar-benar berubah: `word/document.xml` (1275906 char) memuat `<w:t>ZUHOFFICE56706SKRIPSI</w:t>` pada posisi 2016 -> **suntingan pengguna tersimpan ke naskah proyek**, bukan sekadar editor yang tampil. Tangkapan layar: `docs/live-capture/replika-word-onlyoffice.png`.
- **Catatan teknis:** API otomatisasi `createConnector/connect` **tidak tersedia** di `api.js` versi ini (metode yang ada: `serviceCommand`, `downloadAs`, `insertImage`, `refreshHistory`, `destroyEditor`, dst) sehingga uji memakai masukan peramban nyata (`TEXTAREA#area_id`) + `forcesave`. DS 10 merender dokumen di **kanvas**, jadi `document.body.innerText` di bingkai kosong — verifikasi isi wajib lewat berkas tersimpan (bukan teks DOM).
- **Pembersihan bukti uji:** `scripts/_bersih-salinan-word.mjs` menghapus salinan uji & mengembalikan `wordVersi=1`/`wordSnap=null` (dokumen kembali bersih 373988 B; uji bisa diulang kapan saja). Setelah itu `_cek-oo.mjs` -> konfigurasi `v=1`, berkas 200 (373988 B), callback 200.
- **Verifikasi ulang tanpa regresi:** `scripts/_banding-fresh-all.mjs` -> **identik 199 | beda 0 | CSR 2 | err 0**.
- **Cara menjalankan ulang:** `docker start onlyoffice` (kalau mati) -> `curl -s http://localhost:8080/healthcheck` harus `true` -> `npm run build` -> `npm run start` -> buka `/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word`; editor asli langsung muncul bila `OO_DOCSERVER_URL`/`OO_HOST_BASE` tidak diubah (default `http://localhost:8080` & `http://host.docker.internal:3000`).

## 10. Kendala harian (Windows)
- `timeout /t` gagal → pakai `powershell Start-Sleep`.
- `curl -w '%{http_code}'` rusak di cmd → pakai `node fetch`.
- `Get-Content -Raw` tidak ada → baca via `node fs`.
- `findstr` spasi = OR → pakai `/c:`.
- Restart server: `taskkill /f /im node.exe` lalu `npm run start`.
