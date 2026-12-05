// Uji halaman Pedoman Kampus persis live.
// Membandingkan hasil render kita dengan berkas tangkapan live di docs/live-capture.
import fs from 'node:fs';

const BASE = process.env.BASE || 'http://localhost:3000';
const DOC = 'docs/live-capture';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'dedibusro5@gmail.com',
    password: '321penelitianku',
    'cf-turnstile-response': 'turnstile-uji-otomatis',
    callbackUrl: '/',
  }),
  redirect: 'manual',
});
const cookie = r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const ambil = async (p) => (await fetch(BASE + p, { headers: { cookie } })).text();

const bersih = (s) => s.replace(/<!-- -->/g, '');
const hrefDari = (html) => [...html.matchAll(/\/dashboard\/member\/pedoman-kampus\/([a-z0-9-]+)"/g)].map((m) => m[1]);

let gagal = 0;
const uji = (nama, ok, info = '') => {
  console.log((ok ? '✓' : '✗') + ' ' + nama + (ok ? '' : info ? '  → ' + info : ''));
  if (!ok) gagal++;
};

/* ---------------- Halaman DAFTAR ---------------- */
const hDaftar = await ambil('/dashboard/member/pedoman-kampus');
const bDaftar = bersih(hDaftar);
console.log('--- DAFTAR: status len', hDaftar.length);

uji('judul halaman list', hDaftar.includes('Pilih pedoman kampus untuk mengerjakan skripsi, tesis, dan disertasi'));
uji('deskripsi list', hDaftar.includes('Lihat struktur bab, isi tiap sub-bab, dan format penulisan sesuai pedoman kampusmu'));
uji('ikon landmark', hDaftar.includes('lucide-landmark') || /x1="3"[^>]*x2="21"/.test(hDaftar));
uji('placeholder pencarian', hDaftar.includes('Cari nama atau singkatan kampus, mis. UNPAM, Universitas Negeri Yogyakarta…'));
uji('label sr-only cari', hDaftar.includes('Cari kampus'));
uji('heading Kampus teratas', hDaftar.includes('Kampus teratas'));
uji('heading Semua kampus (137)', bDaftar.includes('Semua kampus (137)'));

const hrefKita = hrefDari(hDaftar);
const hrefLive = hrefDari(fs.readFileSync(`${DOC}/dashboard__member__pedoman-kampus.html`, 'utf8'));
uji('jumlah tautan kampus = live', hrefKita.length === hrefLive.length, `${hrefKita.length} vs ${hrefLive.length}`);
uji('urutan tautan kampus = live', hrefKita.join(',') === hrefLive.join(','));

uji('label "Pedoman belum tersedia" ada', hDaftar.includes('Pedoman belum tersedia'));
uji('kelas rounded-chip ada (chip live)', hDaftar.includes('rounded-chip'));
uji('grid kartu live', hDaftar.includes('lg:grid-cols-6'));
const KLS_KARTU_KAMPUS =
  'rounded-card border-kotak border-line bg-card shadow-soft flex h-full flex-col items-center gap-2 rounded-xl p-3 text-center transition-all group-hover:-translate-y-px group-hover:border-brand-blue/40 group-hover:shadow-sm';
uji(
  'kelas kartu kampus = live (rounded-card DIPERTAHANKAN bersama rounded-xl)',
  hDaftar.includes(KLS_KARTU_KAMPUS) &&
    fs.readFileSync(`${DOC}/dashboard__member__pedoman-kampus.html`, 'utf8').includes(KLS_KARTU_KAMPUS),
);

/* ---------------- Halaman DETAIL (dengan pedoman) ---------------- */
const hUnpam = await ambil('/dashboard/member/pedoman-kampus/unpam');
const bUnpam = bersih(hUnpam);
console.log('--- DETAIL unpam: status len', hUnpam.length);

uji('tautan "Semua kampus"', hUnpam.includes('Semua kampus'));
uji('ikon arrow-left', hUnpam.includes('lucide-arrow-left') || /m12 19-7-7 7-7/.test(hUnpam));
uji('logo kampus live', hUnpam.includes('/logo-kampus/unpam.png') || hUnpam.includes('src="/logo-kampus/unpam.png"'));
uji('nama kampus', hUnpam.includes('Universitas Pamulang'));
uji('singkatan · kota', bUnpam.includes('UNPAM · Tangerang Selatan'));
uji('filter Jurusan', hUnpam.includes('Semua / umum'));
uji('filter Jenis', hUnpam.includes('Skripsi / Tugas Akhir'));
uji('filter Metode', hUnpam.includes('Metode'));
uji('kartu Format penulisan', hUnpam.includes('Format penulisan'));
uji('card sumber', hUnpam.includes('Sumber:'));
uji('catatan ringkasan', hUnpam.includes('Ringkasan disusun dari pedoman resmi'));
uji('tombol gunakan pedoman', hUnpam.includes('Gunakan pedoman ini &amp; buat proyek'));
uji('tautan proyek-baru?katalog=unpam', hUnpam.includes('/dashboard/member/proyek-baru?katalog=unpam'));
uji('footer afiliasi', hUnpam.includes('Mantra Riset tidak berafiliasi dengan kampus mana pun'));
uji('kelas border-kotak dipakai', hUnpam.includes('border-kotak'));
uji('kelas snap-x (kartu bab)', hUnpam.includes('snap-x'));
uji('opsi jenjang/prodi tampil', bUnpam.includes('Teknik Informatika S-1'));

/* ---------------- Halaman DETAIL (tanpa pedoman) ---------------- */
const hUntad = await ambil('/dashboard/member/pedoman-kampus/untad');
const bUntad = bersih(hUntad);
uji('empty detail: pesan belum tersedia', bUntad.includes('yang memuat struktur bab belum tersedia di katalog kami'));
uji('empty detail: teks unggah', bUntad.includes('Struktur bab'));
uji('empty detail: tombol Buat proyek biasa', bUntad.includes('Buat proyek biasa'));
uji('empty detail: tombol Unggah pedoman sendiri', bUntad.includes('Unggah pedoman sendiri'));

/* ---------------- 404 untuk slug tak dikenal ---------------- */
const res404 = await fetch(BASE + '/dashboard/member/pedoman-kampus/xyz-tidak-ada', { headers: { cookie } });
uji('slug tak dikenal → 404', res404.status === 404, 'status ' + res404.status);

console.log(gagal === 0 ? 'HASIL: LULUS' : `HASIL: GAGAL (${gagal})`);
