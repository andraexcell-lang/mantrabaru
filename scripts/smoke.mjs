// Uji asap replika: halaman publik, halaman dasbor terautentikasi, dan endpoint API.
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';

let cookie = '';
async function req(pathname, { method = 'GET', body, json = false, auth = false, raw = false } = {}) {
  const headers = {};
  if (auth && cookie) headers.cookie = cookie;
  if (json) headers['content-type'] = 'application/json';
  if (body && !json) headers['content-type'] = 'application/x-www-form-urlencoded';
  const res = await fetch(BASE + pathname, { method, headers, body, redirect: 'manual' });
  const set = res.headers.getSetCookie?.() || [];
  for (const c of set) {
    const [pair] = c.split(';');
    const [k, v] = pair.split('=');
    if (k.includes('session-token') && v) cookie = `${k}=${v}`;
  }
  if (raw) return { status: res.status, buf: Buffer.from(await res.arrayBuffer()), type: res.headers.get('content-type') };
  const teks = await res.text();
  return { status: res.status, teks };
}

const hasil = [];
const catat = (nama, ok, info = '') => {
  hasil.push({ nama, ok, info });
  console.log(`${ok ? 'OK  ' : 'GAGAL'} ${nama}${info ? ' — ' + info : ''}`);
};

// 1. Halaman publik
const publik = ['/', '/coba', '/coba/skripsi', '/coba/artikel-sinta',
  '/coba/artikel-scopus', '/coba/cek-referensi', '/paket', '/harga', '/fitur', '/asisten', '/tentang', '/faq',
  '/blog', '/kontak', '/syarat', '/privasi', '/refund', '/panduan',
  '/plugin-word', '/word-addin', '/register', '/daftar', '/login', '/lupa-password',
  '/reset-password', '/tautan-verifikasi', '/manifest.webmanifest', '/sw.js', '/offline.html', '/icon.svg'];
for (const p of publik) {
  const r = await req(p);
  catat(`publik ${p}`, r.status === 200, `HTTP ${r.status}`);
}
// rute yang MEMANG mengalihkan (menyamai live-now, lihat WORKLOG §7o)
for (const [p, harus] of [['/wa-admin', 302], ['/hubungkan', 307]]) {
  const r = await req(p);
  catat(`alih ${p}`, r.status === harus, `HTTP ${r.status} -> ${r.lokasi || '-'}`);
}
// rute lama yang di live-now sudah 404 (tidak boleh hidup lagi)
for (const p of ['/coba/tesis', '/coba/disertasi']) {
  const r = await req(p);
  catat(`404 ${p}`, r.status === 404, `HTTP ${r.status}`);
}

// 2. Login
{
  const body = new URLSearchParams({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis' }).toString();
  const r = await req('/api/auth/callback/credentials', { method: 'POST', body });
  catat('login kredensial', r.status === 307);
  catat('kuki sesi tersimpan', !!cookie);
}

// 3. Endpoint API
for (const [p, m] of [['/api/health', 'GET'], ['/api/versi', 'GET'], ['/api/harga-paket', 'GET'],
  ['/api/aktivitas-paket', 'GET'], ['/api/meta/track', 'POST'], ['/api/log-klien', 'POST']]) {
  const r = await req(p, { method: m, json: m === 'POST', body: m === 'POST' ? '{}' : undefined, auth: true });
  catat(`api ${m} ${p}`, r.status === 200, `HTTP ${r.status}`);
}

// 4. API terautentikasi
{
  const r = await req('/api/alat', { method: 'POST', json: true, auth: true, body: JSON.stringify({ kind: 'kelayakan-judul', data: { judul: 'Pengaruh Literasi Digital terhadap Kinerja Guru SMK' } }) });
  catat('api POST /api/alat', r.status === 200 && JSON.parse(r.teks).ok, `HTTP ${r.status}`);
}
{
  const r = await req('/api/versi?proyek=1', { auth: true });
  catat('api GET /api/versi (auth)', r.status === 200);
}

// 5. Halaman dasbor
const dasbor = ['/dashboard/member', '/dashboard/member/proyek', '/dashboard/member/proyek-baru', '/dashboard/member/studio',
  '/dashboard/member/asisten', '/dashboard/member/komunitas', '/dashboard/member/dosen-ai', '/dashboard/member/turnitin',
  '/dashboard/member/drillbit', '/dashboard/member/ppt', '/dashboard/member/olah-data', '/dashboard/member/sidang',
  '/dashboard/member/word', '/dashboard/member/billing', '/dashboard/member/billing/peninjauan', '/dashboard/member/kredit',
  '/dashboard/member/affiliate', '/dashboard/member/settings', '/dashboard/member/pembelajaran', '/dashboard/member/tutorial',
  '/dashboard/member/pedoman-kampus', '/dashboard/member/pedoman-kampus/ut', '/dashboard/member/pedoman-kampus/unpam',
  '/dashboard/member/brainstorming', '/dashboard/member/kelayakan-judul', '/dashboard/member/novelty', '/dashboard/member/citation',
  '/dashboard/member/cari-ebook', '/dashboard/member/parafrase', '/dashboard/member/revisi', '/dashboard/member/rapihkan',
  '/dashboard/member/penulisan', '/dashboard/member/karil', '/dashboard/member/artikel-sinta', '/dashboard/member/artikel-scopus',
  '/dashboard/member/custom', '/dashboard/member/verifikasi-referensi', '/dashboard/member/tuton', '/dashboard/member/impor',
  '/buka/grup', '/buka/bagikan', '/buka/proyek', '/onboarding'];
for (const p of dasbor) {
  const r = await req(p, { auth: true });
  const ok = r.status === 200 || r.status === 307 || r.status === 308;
  catat(`dasbor ${p}`, ok, `HTTP ${r.status}`);
}

// 6. Unduhan (berkas biner)
{
  const r = await req('/api/ppt/ppt1/pptx', { auth: true, raw: true });
  catat('unduh PPTX', r.status === 200 && r.buf.length > 1000, `${r.type} ${r.buf.length} bita`);
}
{
  const r = await req('/api/turnitin/ck1/laporan', { auth: true, raw: true });
  catat('unduh laporan Turnitin', r.status === 200 && r.buf.slice(0, 5).toString() === '%PDF-', `${r.buf.length} bita`);
}
{
  const r = await req('/api/pembelajaran/ebook-asli?id=ebook-1', { auth: true, raw: true });
  catat('unduh ebook PDF', r.status === 200 && r.buf.slice(0, 5).toString() === '%PDF-', `${r.buf.length} bita`);
}

const gagal = hasil.filter((x) => !x.ok);
console.log(`\nRingkasan: ${hasil.length - gagal.length}/${hasil.length} lulus`);
if (gagal.length) {
  console.log('Gagal:');
  for (const g of gagal) console.log(' -', g.nama, g.info);
  process.exitCode = 1;
}