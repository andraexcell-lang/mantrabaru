# Mantra Riset — Replika

Replika fungsional `mantrariset.com`: platform AI berbahasa Indonesia untuk menyusun skripsi (S1), tesis (S2), disertasi (S3), karya ilmiah UT, dan artikel jurnal SINTA/Scopus. Dibangun dari hasil analisis langsung situs produksi — struktur, alur, dan cakupan fitur mengikuti aslinya; lihat **[STRUKTUR.md](./STRUKTUR.md)** untuk analisis lengkap (apa, bagaimana, menggunakan apa saja).

## Menjalankan

### Cara termudah (klik dua kali, tanpa perintah)

| Berkas | Fungsi |
| --- | --- |
| **`jalankan.bat`** | Cara utama. Cek Node.js, pasang dependensi bila perlu, build bila perlu, nyalakan server di `http://localhost:3000`, lalu buka browser otomatis. |
| **`dev.bat`** | Mode pengembangan (hot reload) di `http://localhost:3000` — perubahan kode langsung tampil. |
| **`reset-data.bat`** | Kembalikan data demo ke kondisi awal (hapus `.data/db.json`). |
| **`uji.bat`** | Jalankan seluruh uji otomatis (server harus sudah berjalan). |

Cukup klik dua kali **`jalankan.bat`**. Saat pertama kali, ia memasang dependensi (`npm install`) dan menyiapkan aplikasi (`npm run build`) secara otomatis — butuh koneksi internet dan beberapa menit. Untuk menghentikan server: tutup jendelanya atau tekan `Ctrl+C`.

> Catatan: jangan menjalankan `jalankan.bat` dan `dev.bat` bersamaan — keduanya memakai porta 3000 dan folder build yang sama.

### Lewat perintah (opsional)

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm run start   # mode produksi
```

**Kredensial demo** (sama seperti akun uji):

```
email    : dedibusro5@gmail.com
kata sandi: 321penelitianku
```

Pendaftaran baru juga berfungsi (`/register`) dan langsung memberi paket uji + kredit.

## Yang tersedia

- **Marketing**: beranda, paket, harga, fitur, blog, FAQ, panduan, kontak, dokumen legal, plugin Word, word add-in, halaman demo `/coba/*`, login/registrasi/magic-link, onboarding 3 langkah.
- **Dasbor**: beranda, proyek, studio per sub-bab, editor Word, asisten AI (slash command), Tanya Dosen AI, grup diskusi + DM + presence, cek plagiasi Turnitin & Drillbit, generate PPT, olah data, simulasi sidang, pedoman kampus, pembelajaran, tutorial, brainstorming/kelayakan judul/novelty, pencarian artikel & ebook, parafrase/revisi/rapihkan/penulisan, verifikasi referensi, karil, artikel SINTA/Scopus, kredit, billing QRIS, affiliate, pengaturan.
- **Integrasi**: pairing add-in Word (`/api/v1/*`), Web Push, PWA + service worker + share target (`/buka/[jenis]`), Meta & TikTok Pixel, `/api/health`, `/api/versi`.

## Struktur singkat

```
src/app            halaman (route group (marketing)) + 27 route.js endpoint
src/components     32 komponen klien (editor, chat, form alat, shell dasbor)
src/server/actions 7 modul server action (40+ aksi)
src/lib            auth, db (store JSON), kredit, ai, docx/pptx/pdf, refsearch, ui
src/lib/seed       konten & katalog: tools, paket, konten marketing, akademik, proyek
public             service worker, offline, ikon, manifest add-in Word
scripts            uji asap & verifikasi artefak
.data/db.json      basis data runtime (dibuat otomatis, JSON)
```

## Uji cepat

```bash
npm run build
npm run start &            # atau npm run dev
node scripts/smoke.mjs         # halaman publik + login + dasbor + unduhan
node scripts/smoke-api.mjs     # endpoint tulis (komunitas, push, pairing, …)
node scripts/cek-artefak.mjs   # validasi ZIP/XML DOCX & PPTX
node scripts/statistik.mjs     # ukuran kode
```

Ubah `BASE=http://localhost:3001` bila server berjalan di porta lain.

## Catatan implementasi

- Tanpa layanan eksternal: data disimpan di `.data/db.json`, autentikasi memakai cookie menyerupai Auth.js, dan generator naskah (`src/lib/ai.js`) bersifat deterministik (bukan panggilan model).
- Turnstile, QRIS, ONLYOFFICE, Web Push, dan pengiriman email disimulasikan agar semua alur tetap dapat dicoba tanpa kredensial pihak ketiga.
- Untuk mengatur ulang data demo: hapus `.data/db.json` lalu muat ulang halaman.
