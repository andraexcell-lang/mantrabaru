# Temuan: banding LANGSUNG mantrariset.com vs replika

Cara ambil: `node scripts/banding-live.mjs` — mengambil halaman **langsung dari
https://mantrariset.com** memakai cookie sesi (`.data/live-cookies.json`), lalu
membandingkan urutan `class` + urutan simpul teks di subtree `<main>` dengan replika
`http://localhost:3000` (SSR, login via `/api/auth/callback/credentials`).
Bukan mengandalkan rekaman di `docs/live-capture/aktivitas/*`.

## Ringkasan (satu putaran, 7 Des 2026 ~23:20 WIB)

| Rute | Kelas cocok | Teks cocok | Sifat beda |
|---|---|---|---|
| `/dashboard/member` | 221/221 (100%) | 58/69 (84%) | data + modal kondisional |
| `/dashboard/member/proyek` | 152/152 (100%) | 47/55 (85%) | data proyek |
| `/dashboard/member/olah-data` | 78/78 (100%) | 35/35 (100%) | identik |
| `/dashboard/member/brainstorming` | 151/151 (100%) | 55/55 (100%) | identik |
| `/dashboard/member/studio/09dbb143…` | 2267/2267 (100%) | 2102/2201 (96%) | gaya penomoran + judul sub-bab |
| `/dashboard/member/studio/09dbb143…/word` | 0/40 (0%) | 0/14 (0%) | **arsitektur** (ONLYOFFICE iframe) |

Kesimpulan: **struktur/kelas halaman replika sudah sama persis** di semua rute kecuali
`/word`. Sisanya perbedaan **teks** yang berasal dari **data** dan **pengaturan proyek**,
bukan dari markup.

## 1. Perbedaan yang hanya DATA (bukan bug markup)

Dashboard (`/dashboard/member`) & `/proyek` menampilkan daftar proyek milik akun. Saat
pengambilan langsung, live menampilkan:

- Pengaruh Motivasi Kerja dan Budaya Organisasi… (Medan) — **Diperbarui 7 Desember 2026**, 5/5 bab 100%
- PENGARUH BUDAYA KERJA DIGITAL… (Pali) — 5 Desember 2026, 0/5 bab 0%
- Pengaruh Motivasi Kerja dan Budaya Organisasi… (Malang) — 30 November 2026, 3/5 bab 60%
- PENGARUH MOTIVASI KERJA DAN DISIPLIN KERJA… (Magelang) — 3 November 2026, 0/5 bab 0%

Replika (`.data/db.json`) memuat judul/tanggal berbeda. Judul, tanggal, dan persen
kemajuan berubah seiring aktivitas akun, jadi tidak bisa "disamakan permanen" — kalau
ingin screenshot identik, samakan data demo `db.json` dengan cuplikan live saat itu
(lihat `scripts/set-*`, `scripts/bersih-uji.mjs`).

Modal "Install App Mantra Riset" muncul di replika tetapi tidak di live saat itu: ini
**UI kondisional** (prompt PWA). Capture rekaman lama memang memuatnya (karena itu
`cek-halaman` tetap 100%), jadi bukan cacat.

## 2. Perbedaan yang PENGATURAN proyek (bisa disamakan)

Di dalam Studio, live memakai **gaya penomoran "A. / 1. / a."**:

- live: `A. Latar Belakang`, `1. Motivasi Kerja`, `a. Teori yang Mendasari…`
- replika: `1.1 Latar Belakang`, `2.1.1 Motivasi Kerja`, `2.1.1.1 Teori…`

Artinya `setelan.penomoran` proyek contoh di `db.json` replika memakai gaya desimal,
sedangkan proyek live memakai gaya outline. Ini **bisa disamakan** cukup dengan mengubah
nilai setelan proyek (bukan kode). Live juga menampilkan
`· Times New Roman 12 · spasi 1,5 · A4 4-3-3-3 cm`.

## 3. GAP NYATA: `/studio/[id]/word` = editor ONLYOFFICE di iframe

Live **tidak** merender editor React di DOM-nya. `<main>` hanya berisi bilah chrome tipis
(40 kelas) + satu `<iframe>`:

```
https://docs.mantrariset.com/10.0.0-dcf94e073f7515f37582453c6b9d7fc6/web-apps/apps/documenteditor/main/index.html
  ?_dc=10.0.0-169&lang=id&customer=ONLYOFFICE&type=desktop&frameEditorId=mw-editor&fileType=docx
```

Bilah chrome live (yang perlu ditiru), dari kiri ke kanan:

- `← Studio` (tautan balik ke Studio proyek) · pemisah · ikon `file-text` · **judul proyek**
- status: `✓ Tersimpan · versi 1 · <n> menit lalu`
- grup kanan: `A−` `100%` `A+` · `Mendeley` · `Perbarui dari Studio` · `Riwayat` ·
  `Mantra AI · aktif` · `Unduh` (`.docx`) · `Unduh bersih` · `Layar penuh`
- area isi: `Membuka editor…` (loader) + `<iframe>`

Replika saat ini merender `WordEditor` sendiri (toolbar `B I U / Judul / Subjudul / Isi /
• / 1. / Rata / ↶ / ↷` + `Simpan` + `DOCX`) sehingga 0% cocok: **beda arsitektur**, bukan
sekadar beda teks.

### Pilihan penyamaan
1. **Tiru chrome + iframe lokal** — bikin bilah chrome persis seperti live, isi di dalam
   `<iframe>` (mis. `srcdoc` editor lokal). DOM induk jadi 1:1 dengan live; editor tetap
   berfungsi offline. (Disarankan.)
2. **Embed iframe ONLYOFFICE asli** ke `docs.mantrariset.com` — paling mirip, tapi butuh
   koneksi + konfigurasi DocEditor dari induk; tidak jalan offline.
3. Biarkan `WordEditor` lokal, hanya **samakan bilah chrome** (label, warna `#446995`,
   urutan tombol) tanpa iframe — perbaikan visual, tapi `class` di `<main>` tetap beda.

Catatan: route ini **tidak** termasuk berkas uji `cek-halaman.mjs` (tidak ada capture
`dashboard__member__studio__*__word.html`), jadi menyamakannya tidak mengubah hasil uji
202/202.
