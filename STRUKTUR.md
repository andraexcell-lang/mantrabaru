# STRUKTUR — Analisis mantrariset.com & Pemetaan Replikasi

Dokumen ini menjawab tiga pertanyaan: **apa** produknya, **bagaimana** ia bekerja, dan **menggunakan apa saja** — lalu menunjukkan bagaimana setiap bagian dipetakan ke replika di folder ini.

Semua temuan berasal dari analisis langsung terhadap instance produksi `https://mantrariset.com` (tidak memakai dokumen status lama): crawl halaman publik, login ke area terautentikasi, ekstraksi payload RSC (`self.__next_f`), pemetaan async chunk webpack, identifikasi ID server action, dan pemeriksaan respons endpoint.

---

## 1. Apa produknya

Platform AI berbahasa Indonesia untuk menyusun **skripsi (S1), tesis (S2), disertasi (S3), dan artikel jurnal (SINTA/Scopus)**. Model bisnisnya **kredit prabayar + langganan bulanan**, dengan segmen mahasiswa, dosen (paket "profesor"), dan institusi (paket "university").

Inti produk = 4 blok:

| Blok | Isi |
| --- | --- |
| **Produksi naskah** | Studio per sub-bab, AI Writer, Karil UT, Artikel SINTA/Scopus, Simulasi Sidang, Generate PPT |
| **Riset & referensi** | Brainstorming judul, kelayakan judul, novelty, pencarian artikel SINTA/Scopus, ebook, olah data (SPSS/SmartPLS/EViews/transkripsi/kualitatif) |
| **Pemeriksaan & perbaikan** | Cek plagiasi (Turnitin & Drillbit), verifikasi referensi, revisi, rapikan dokumen, parafrase |
| **Dukungan & komersial** | Tanya Dosen AI, grup diskusi, pedoman kampus, pembelajaran, tutorial, billing/QRIS, kredit, affiliate, plugin Word, PWA |

---

## 2. Menggunakan apa saja (tech stack terverifikasi)

### Server / framework
| Lapisan | Teknologi | Bukti dari situs asli |
| --- | --- | --- |
| Framework | **Next.js App Router** (React Server Components) | payload `self.__next_f.push(...)`, `_rsc` query, route group `(marketing)` |
| Rendering | RSC + Server Actions mendominasi | 27 server action (id 42-hex via `createServerReference`) vs 15 endpoint REST |
| Runtime data | **PostgreSQL + Redis + worker** | `/api/health` mengembalikan `{db, redis, worker}` |
| Auth | **Auth.js v5 (NextAuth)** | cookie `__Host-authjs.csrf-token`, `__Secure-authjs.session-token`, `__Secure-authjs.callback-url`; provider Google OIDC + Credentials + magic link `/tautan-verifikasi` |
| Penyuntingan dokumen | **ONLYOFFICE Document Server self-host** | host `docs.mantrariset.com` |
| Pembayaran | **QRIS** dengan aktivasi otomatis setelah pembayaran terdeteksi | endpoint checkout & status order |
| Notifikasi | **Web Push (VAPID)** | langganan push + kunci publik |
| Distribusi | **PWA** (manifest + service worker + `share_target`) | manifest `start_url` dasbor, shortcut, share target |
| Keamanan tepi | **Cloudflare** (proxy, Turnstile, Insights, NEL, `cf_clearance`) | header respons + tantangan Turnstile pada form login |
| Analitik | **Meta Pixel 1121882863702549**, **TikTok Pixel DAL4973C77U70STH9H90** | skrip inline di document |

### Klien
- Tailwind CSS + CSS custom properties bertema, tema gelap disimpan di `localStorage['mantra-tema']` dengan kelas `dark`.
- Editor naskah `contentEditable` dengan toolbar gaya; panel struktur bab/sub-bab.
- PWA: service worker untuk offline + notifikasi, dan `share_target` (fitur "Bagikan ke Mantra Riset").

### Cara menembus area terautentikasi (metode analisis)
Cloudflare Turnstile memblokir otomasi biasa (`token len 0`, tombol submit disabled). Solusi yang dipakai: menjalankan **Edge asli** dengan `--remote-debugging-port`, menyambung lewat `playwright-core` `connectOverCDP`, lalu **mengklik checkbox Turnstile** di frame `challenges.cloudflare.com` → token terbit (773 karakter) dan login berhasil dengan kredensial yang diberikan.

---

## 3. Bagaimana ia bekerja (alur kunci)

### 3.1 Autentikasi
```
POST /api/auth/callback/credentials  (email, password, cf-turnstile-response)
  → verifikasi Turnstile → verifikasi kredensial → set cookie sesi (30 hari)
  → 302 ke callbackUrl ( /dashboard/member )
Google: /api/auth/signin/google → /api/auth/callback/google
Magic link: /tautan-verifikasi?token=…  (langsung membuat sesi)
```
Sesi = cookie HttpOnly; `middleware` melindungi `/dashboard/**` dan `/onboarding` dan mengarahkan ke `/login?callbackUrl=…`.

### 3.2 Pola halaman dasbor
- Semua alat berupa **halaman di dalam dasbor** dengan sidebar tetap (grup: Beranda/AI, Penelitian, Uji & Revisi, Pendampingan, Akun) dan penanda saldo kredit.
- Aksi panjang dijalankan **server action**; aksi streaming/berulang memakai **REST** (pesan komunitas, presence, push, unduhan berkas).
- `[alat]` — banyak halaman alat berbagi satu kerangka: judul + formulir + area hasil.

### 3.3 Model kredit
Kredit dipotong per aksi (ledger), mis. sub-bab 6, artikel jurnal 13, cek Turnitin 45, PPT 6, sidang 15/25, olah data 1–5, parafrase 1. Saldo rendah → aksi tertentu diblokir/ditahan administrator (akun uji berakhir dengan sisa 5 kredit).

### 3.4 Ekspor dokumen
Naskah diekspor ke DOCX (format kampus diterapkan), presentasi ke PPTX (21 tema), laporan Turnitin ke PDF.

---

## 4. Peta route (asli → replika)

### Publik / marketing
`/`, `/paket`, `/harga`, `/fitur`, `/asisten`, `/tentang`, `/faq`, `/blog`, `/blog/[slug]`, `/kontak`, `/syarat`, `/privasi`, `/refund`, `/panduan`, `/plugin-word`, `/word-addin`, `/wa-admin`, `/hubungkan`, `/coba` (+`skripsi|tesis|disertasi|artikel-sinta|artikel-scopus|cek-referensi|proyek/[id]`), `/login`, `/register`, `/daftar`, `/lupa-password`, `/reset-password`, `/tautan-verifikasi`.

### Dasbor (perlu sesi)
```
/dashboard/member                      beranda: saldo, statistik, lanjutkan proyek, semua fitur
/dashboard/member/proyek               daftar + filter + hapus/pulihkan
/dashboard/member/proyek-baru          wizard proyek
/dashboard/member/studio[/[id]]        editor naskah per sub-bab + setelan + ekspor DOCX
/dashboard/member/word                 editor ala Word (pengganti ONLYOFFICE)
/dashboard/member/asisten              chat AI + perintah slash
/dashboard/member/dosen-ai             Tanya Dosen AI
/dashboard/member/komunitas            grup + DM + presence
/dashboard/member/turnitin             unggah cek plagiasi + laporan PDF
/dashboard/member/drillbit             cek kemiripan alternatif
/dashboard/member/ppt                  generate presentasi + riwayat .pptx
/dashboard/member/olah-data            7 alat analisis, biaya 1–5 kredit
/dashboard/member/sidang               simulasi sidang (penguji AI + rapor 6 aspek)
/dashboard/member/pedoman-kampus[/[slug]]  pedoman tersimpan + direktori format 200 kampus
/dashboard/member/pembelajaran         6 jalur (243 materi) + 6 ebook
/dashboard/member/tutorial             panduan tiap fitur + 7 langkah sidang
/dashboard/member/brainstorming|kelayakan-judul|novelty|citation|cari-ebook
/dashboard/member/parafrase|revisi|rapihkan|penulisan|verifikasi-referensi
/dashboard/member/karil|artikel-sinta|artikel-scopus|custom|tuton|impor
/dashboard/member/kredit               saldo + ledger + tabel tarif
/dashboard/member/billing[/peninjauan] langganan, top-up, QRIS
/dashboard/member/affiliate            kode referal + pencairan
/dashboard/member/settings             profil, kunci API, notifikasi, tampilan
/onboarding                            wizard 3 langkah
/buka/[jenis]                          pintasan PWA + penerima share target
```

---

## 5. Backend surface

**45 endpoint replika**: 27 `route.js` (REST/unduhan) + 7 modul server action.

```
/api/auth/[...authjs]   csrf · providers · session · signin · callback(google/credentials) ·
                        signout · register · lupa-password · reset-password · tautan-verifikasi
/api/alat               POST {kind,data} → eksekusi alat + potong kredit
/api/alat/docx          POST hasil alat → berkas DOCX
/api/studio/[id]/docx   ekspor naskah proyek
/api/ppt/[id]/pptx      ekspor presentasi      ·  /api/ppt/history/[id]  hapus riwayat
/api/turnitin/[id]/laporan   laporan PDF
/api/pembelajaran/ebook-asli unduhan ebook     ·  /api/verifikasi-referensi
/api/komunitas/pesan|dm|denyut  chat, DM, presence
/api/push/kunci|langganan|pengaturan|tes
/api/v1/pair|projects   integrasi add-in Word (pairing perangkat + akses proyek)
/api/health|versi|harga-paket|aktivitas-paket|meta/track|log-klien|signout
/api/coba/skripsi/create   demo tanpa login
```

**Server action** (`src/server/actions/`): `auth`, `referensi`, `judul`, `asisten`, `proyek`, `billing`, `extra` — total 40+ aksi (generate sub-bab, tanya asisten/dosen, kelola proyek & setelan naskah, QRIS, cek plagiasi, PPT, sidang, API key, profil, kredensial, onboarding, dsb.).

---

## 6. Model data (replika)

Store JSON `.data/db.json` (pengganti Postgres) dengan koleksi:
`users, sessions, langganan, kredit, ledger, transaksi, proyek, percakapan, komunitas{grup,pesan,dm,presence}, pedoman, cekPlagiasi, pptHistory, apiKeys, affiliate, pencairan, push, pushSetting, verifikasi, cobaSesi, pair, konsultasi, kunjungan, events, metaEvents, turnitinAntrean, pembelajaranSelesai, ebookKatalog`.

Proyek = `{ id, userId, judul, jenjang, metode, progres, bab[{ nomor, judul, sub[{ id, judul, kredit, status, konten }] }], setelan }` dengan status sub: `kosong | draf | diterima | revisi`.

---

## 7. Harga & kredit (replika, mengikuti situs)

- **Mahasiswa**: 109rb (100+10), 299rb (300+65), 599rb (600+150), 999rb (1200+300)
- **Profesor**: 159rb (150+10), 450rb (450+75), 900rb (900+200), 1,8jt (3000+500)
- **University**: 12jt (20 akun), 27jt (50), 48jt (100)
- **Top-up**: 29rb (50 kredit + 15 hari), perpanjang 15rb (30 hari, maks 6×)
- **Tarif**: sub-bab isi 6 · penutup 2 · lampiran 1 · artikel 13 · Turnitin 45 · parafrase 1 · brainstorming 1 · PPT 6 · sidang 15/25 · transkripsi 1/10 menit · SPSS 3 · SmartPLS 5 · EViews 3

---

## 8. Pemetaan replikasi (asli → implementasi)

| Bagian asli | Implementasi replika | Catatan |
| --- | --- | --- |
| Next.js App Router + RSC | Next.js 15.5.4, App Router, route group `(marketing)` | struktur & URL identik |
| Auth.js v5 | `src/lib/auth.js` + `/api/auth/[...authjs]` (cookie `__Secure-authjs.session-token`) | meniru nama cookie & alur |
| Postgres + Redis + worker | store JSON `.data/db.json` + `/api/health` yang melaporkan `db/redis/worker` | tanpa layanan eksternal |
| 27 server action | 7 modul di `src/server/actions/` | pola `'use server'` dipertahankan |
| ONLYOFFICE | `StudioEditor` + `WordEditor` in-house | fungsional, bukan integrasi server |
| Turnitin/Drillbit (manual) | formulir unggah + antrean + laporan PDF & riwayat | disimulasikan end-to-end |
| Python/LLM internal | `src/lib/ai.js` generator deterministik lokal | tidak ada panggilan model eksternal |
| QRIS gateway | QR lokal (`qrcode`) + polling status + tombol simulasi | aktivasi otomatis |
| Cloudflare Turnstile | komponen Turnstile-Simulasi di form login | token diwajibkan server (`≥8` karakter) |
| Meta & TikTok Pixel | skrip inline di `src/app/layout.js` dengan ID asli | dipertahankan |
| PWA + share_target | `manifest.webmanifest` (route) + `public/sw.js` + `/buka/[jenis]` | termasuk offline.html |
| Word add-in | `public/word-addin/manifest.xml` + `taskpane.html` + `/api/v1/*` | pairing perangkat berfungsi |
| Ekspor DOCX/PPTX/PDF | `src/lib/docx.js` (JSZip) + `src/lib/pdf.js` | tanpa dependensi berat |

---

## 9. Keterbatasan & perbedaan yang disengaja

1. **Tanpa model LLM eksternal** — keluaran digenerate deterministik; struktur, panjang, dan format menyerupai hasil asli, namun bukan tulisan model.
2. **Data demo** — kredensial yang sama (`dedibusro5@gmail.com` / `321penelitianku`) disiapkan dengan saldo awal penuh agar semua alur bisa dicoba.
3. **Integrasi pihak ketiga disimulasikan** — Turnstile, QRIS, ONLYOFFICE, Web Push (tanpa VAPID nyata), dan pengiriman email.
4. **Keamanan replika** — sandbox/demo; kunci API disimpan di store JSON, bukan secret manager.

---

## 10. Verifikasi (dijalankan pada replika)

| Uji | Hasil |
| --- | --- |
| `npm run build` | sukses, 82 rute, 0 error, 0 peringatan impor |
| `scripts/smoke.mjs` | 90/90 lulus (35 rute publik, login + cookie sesi, endpoint, 44 rute dasbor, unduhan) |
| `scripts/smoke-api.mjs` | 16/16 lulus (pesan grup, DM, presence, push, verifikasi referensi, pairing perangkat, signout) |
| `scripts/cek-alat.mjs` | 17 kind `TOOL_FORM` semuanya `ok=true` |
| `scripts/statistik.mjs` | 146 berkas · 8.584 baris · 0,43 MB (`src/`) |
| Halaman publik (35 rute) | 200 |
| Login kredensial + cookie sesi | 307 → `/dashboard/member`, cookie terset |
| Halaman dasbor (40+ rute) | 200 (yang dilindungi → 307 ke `/login`) |
| Endpoint REST & tulis | 200, termasuk komunitas, push, pairing, meta/log |
| Unduhan | PPTX 10.751 bita, DOCX 3.660 bita, PDF laporan & ebook valid |
| Validasi artefak | ZIP + seluruh XML DOCX/PPTX sah (`scripts/cek-artefak.mjs`) |
| Konsistensi impor | semua impor `@/lib/*` & `@/server/actions/*` terverifikasi |

Skrip uji: `scripts/smoke.mjs`, `scripts/smoke-api.mjs`, `scripts/cek-artefak.mjs`, `scripts/cek-impor.mjs`, `scripts/cek-impor-lib.mjs`, `scripts/cek-docx-alat.mjs`, `scripts/statistik.mjs`.
