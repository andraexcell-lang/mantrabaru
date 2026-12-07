// Cek KESESUAIAN JALUR (route) replika.
// Pemakaian: node scripts/cek-jalur.mjs            (server :3000 harus hidup)
//            BASE=http://localhost:3001 node scripts/cek-jalur.mjs
//
// Bagian:
//  1) inventaris rute (src/app) + status HTTP tiap rute statis
//  2) bandingkan capture live (docs/live-capture)  <->  rute src/app (pola dinamis didukung)
//  3) crawl seluruh <a href> internal (BFS) -> status tiap tautan
//  4) rute dinamis (studio/[id], coba/proyek/[id], pedoman-kampus/[slug], blog/[slug], buka/[jenis])
//  5) rute API (route.js) -> status
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const BATAS_TAUTAN = Number(process.env.BATAS_TAUTAN || 1200);
let masalah = 0;
const gagal = (pesan) => { masalah++; console.log('   \u2717 ' + pesan); };
const ok = (pesan) => console.log('   \u2713 ' + pesan);

/* ---------- login ---------- */
const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');
if (!cookie) { console.log('GAGAL login'); process.exit(1); }
console.log(`login ${r.status} | cookie OK | BASE=${BASE}\n`);

const ambil = async (rute) => {
  try {
    const res = await fetch(BASE + rute, { headers: { cookie }, redirect: 'manual' });
    const body = res.status === 200 ? await res.text() : '';
    return { status: res.status, lokasi: res.headers.get('location') || '', body, tipe: res.headers.get('content-type') || '', panjang: res.headers.get('content-length') || '' };
  } catch (e) { return { status: 0, lokasi: '', body: '', galat: e.message }; }
};

/* ---------- 1. inventaris rute dari src/app ---------- */
const daftar = [];
(function jelajah(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) jelajah(p);
    else if (e.name === 'page.js') daftar.push(p.replace(/\\/g, '/'));
  }
})('src/app');
const keRute = (f) => '/' + f.replace(/^src\/app/, '').replace(/\/page\.js$/, '').split('/').filter(Boolean).filter((s) => !/^\(.*\)$/.test(s)).join('/');
const inventaris = [...new Set(daftar.map(keRute))].sort();
const statis = inventaris.filter((x) => !x.includes('['));
const dinamis = inventaris.filter((x) => x.includes('['));
console.log(`=== 1. INVENTARIS: ${inventaris.length} rute (${statis.length} statis, ${dinamis.length} dinamis)`);
console.log('  dinamis: ' + dinamis.join(', '));

/* 1b. status HTTP tiap rute statis */
console.log(`\n--- 1b. STATUS RUTE STATIS (${statis.length}) ---`);
const statusRute = new Map();
const DIHARAP_REDIRECT = new Set(['/login', '/register', '/hubungkan', '/dashboard', '/onboarding']);
for (const p of statis) {
  const res = await ambil(p);
  statusRute.set(p, res);
  if (res.status === 200) ok(`${p}`);
  else if (res.status === 307 || res.status === 308) {
    const wajar = DIHARAP_REDIRECT.has(p) || p.startsWith('/dashboard');
    (wajar ? ok : gagal)(`${p} -> ${res.status} -> ${res.lokasi}`);
  } else gagal(`${p} -> ${res.status}${res.lokasi ? ' -> ' + res.lokasi : ''}${res.galat ? ' (' + res.galat + ')' : ''}`);
}

/* ---------- 2. bandingkan dengan capture live ---------- */
const CAP = 'docs/live-capture';
const semuaCapture = fs.readdirSync(CAP).filter((f) => f.endsWith('.html'));
const namaCapture = semuaCapture.map((f) => f.replace(/\.html$/, ''))
  .filter((n) => !n.startsWith('mobile__') && !n.startsWith('debug-') && !n.startsWith('_') && n !== 'wa-admin');
const ruteCapture = new Set(namaCapture.map((n) => {
  if (/^dashboard__member__studio__/.test(n)) return '/dashboard/member/studio/[id]';
  // capture unduhan (klik tautan .exe tidak berpindah halaman) bukan rute halaman -> dilewati
  if (n.startsWith('unduh__')) return null;
  let rute = '/' + n.replace(/__/g, '/');
  if (n === 'beranda') rute = '/';
  if (n === 'login' || n === 'register') rute = '/dashboard/member';
  // 'asisten' = halaman pemasaran /asisten (capture lama diganti); capture dasbor kini
  // terpisah sebagai 'dashboard__member__asisten' -> pemetaan otomatis di bawah sudah benar.
  return rute;
}).filter(Boolean));
// pola dinamis -> regex
const pola = dinamis.map((x) => ({ rute: x, re: new RegExp('^' + x.replace(/\[[^\]]+\]/g, '[^/]+').replace(/\//g, '\\/') + '$') }));
const ruteAda = (x) => inventaris.includes(x) || pola.some((p) => p.re.test(x));
console.log(`\n=== 2. CAPTURE LIVE: ${ruteCapture.size} rute unik dari ${namaCapture.length} capture (dikecualikan ${semuaCapture.length - namaCapture.length})`);
const tidakTercapture = statis.filter((x) => !ruteCapture.has(x));
console.log(`  a) Rute statis TANPA capture live (${tidakTercapture.length}): ${tidakTercapture.join(', ') || '\u2014'}`);
const captureTanpaRute = [...ruteCapture].filter((x) => !ruteAda(x));
console.log(`  b) Capture TANPA rute di src/app (${captureTanpaRute.length}): ${captureTanpaRute.join(', ') || '\u2014'}`);
captureTanpaRute.forEach((x) => gagal('capture tanpa rute: ' + x));

/* ---------- 3. crawl seluruh tautan internal ---------- */
const BENIH = [
  '/', '/daftar', '/paket', '/paket/mahasiswa', '/paket/profesor', '/harga', '/fitur', '/faq',
  '/tentang', '/kontak', '/privasi', '/refund', '/syarat', '/plugin-word', '/panduan', '/blog',
  '/hubungkan', '/login', '/register', '/lupa-password', '/reset-password', '/tautan-verifikasi', '/wa-admin',
  '/coba', '/coba/skripsi', '/coba/artikel-sinta',
  '/coba/artikel-scopus', '/coba/cek-referensi', '/asisten', '/onboarding',
  ...statis.filter((x) => x.startsWith('/dashboard')),
].filter((x) => statis.includes(x) || x === '/');

const LEWATI = /^\/(_next|favicon|logo|pwa)\/|\.(css|js|json|woff2?|png|jpg|jpeg|svg|webp|ico|apk|zip|pdf)$/i;
const kunjungi = new Map();
const ditemukanDi = new Map();
const antre = [...BENIH];
const sudahMasukAntre = new Set(antre);
const rapikan = (href) => {
  try {
    const u = new URL(href, BASE);
    if (u.origin !== new URL(BASE).origin) return null;
    let p = decodeURI(u.pathname.replace(/\/+$/, '')) || '/';
    if (u.search) p += u.search;
    return p;
  } catch { return null; }
};
while (antre.length && kunjungi.size < BATAS_TAUTAN) {
  const rute = antre.shift();
  const jalur = rute.split('?')[0];
  if (LEWATI.test(jalur)) continue;
  if (kunjungi.has(rute)) continue;
  const res = await ambil(rute);
  kunjungi.set(rute, { status: res.status, lokasi: res.lokasi });
  if (!res.body) continue;
  for (const m of res.body.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const h = m[1];
    if (!h || h.startsWith('#') || /^(mailto|tel|javascript|data):/i.test(h)) continue;
    const p = rapikan(h);
    if (!p) continue;
    if (p.split('?')[0].startsWith('/api/')) continue;
    if (!ditemukanDi.has(p)) ditemukanDi.set(p, new Set());
    ditemukanDi.get(p).add(rute);
    if (!sudahMasukAntre.has(p)) { sudahMasukAntre.add(p); antre.push(p); }
  }
}
const tautan = [...ditemukanDi.keys()].sort();
const rusak = [], alih = [], belum = [];
for (const t of tautan) {
  const k = kunjungi.get(t);
  if (!k) belum.push(t);
  else if (k.status === 200) continue;
  else if (k.status === 301 || k.status === 302 || k.status === 303 || k.status === 307 || k.status === 308) { if (t !== '/login' && t !== '/register') alih.push([t, k]); }
  else rusak.push([t, k]);
}
console.log(`\n=== 3. CRAWL TAUTAN: ${ditemukanDi.size} tautan unik, ${kunjungi.size} halaman dikunjungi (batas ${BATAS_TAUTAN})`);
console.log(`  a) TAUTAN RUSAK (${rusak.length}):`);
if (!rusak.length) console.log('     \u2014 tidak ada \u2014');
for (const [t, k] of rusak) gagal(`${t} -> ${k.status}${k.lokasi ? ' -> ' + k.lokasi : ''}   (dari: ${[...(ditemukanDi.get(t) || [])].slice(0, 3).join(', ')})`);
console.log(`  b) Tautan yang dialihkan/redirect (${alih.length}):`);
for (const [t, k] of alih) console.log(`     \u2192 ${t} -> ${k.status} -> ${k.lokasi}   (dari: ${[...(ditemukanDi.get(t) || [])].slice(0, 2).join(', ')})`);
if (belum.length) console.log(`  c) Tautan TIDAK dikunjungi karena batas crawl (${belum.length}): ${belum.slice(0, 15).join(', ')}${belum.length > 15 ? ' \u2026' : ''}`);

/* ---------- 4. rute dinamis ---------- */
console.log('\n=== 4. RUTE DINAMIS');
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const uji = async (rute, harap, ket) => {
  const res = await ambil(rute);
  const okv = Array.isArray(harap) ? harap.includes(res.status) : res.status === harap;
  const baris = `${rute} -> ${res.status}${res.lokasi ? ' -> ' + res.lokasi : ''}   ${ket || ''}`;
  (okv ? ok : gagal)(baris);
  return res;
};
const iniUser = (db.users || []).find((u) => u.email === EMAIL);
const milikSaya = (db.proyek || []).filter((p) => p.userId === iniUser?.id);
const milikOrang = (db.proyek || []).filter((p) => p.userId !== iniUser?.id);
if (milikSaya.length) {
  await uji('/dashboard/member/studio/' + milikSaya[0].id, 200, `studio milik sendiri "${String(milikSaya[0].judul).slice(0, 26)}\u2026"`);
  await uji('/dashboard/member/studio/' + milikSaya[0].id + '/word', 200, 'studio/word');
} else console.log('   (tidak ada proyek milik ' + EMAIL + ')');
if (milikOrang.length) await uji('/dashboard/member/studio/' + milikOrang[0].id, 404, 'studio proyek orang lain -> harus 404 (privasi)');
await uji('/dashboard/member/studio/tidak-ada-id', 404, 'id palsu harus 404');
await uji('/dashboard/member/tidak-ada-alat', 404, '[alat] tidak dikenal harus 404');
if ((db.cobaSesi || []).length) await uji('/coba/proyek/' + db.cobaSesi[0].id, 200, 'coba/proyek/[id] nyata');
await uji('/coba/proyek/tidak-ada-id', 404, 'coba/proyek id palsu harus 404');

const TUJUAN_BUKA = { grup: '/dashboard/member/komunitas', proyek: '/dashboard/member/proyek', affiliate: '/dashboard/member/affiliate', jurnal: '/dashboard/member/citation', kredit: '/dashboard/member/kredit', billing: '/dashboard/member/billing', studio: '/dashboard/member/studio' };
for (const [j, tujuan] of Object.entries(TUJUAN_BUKA)) {
  const res = await ambil('/buka/' + j);
  const benar = res.status === 307 && res.lokasi.endsWith(tujuan);
  (benar ? ok : gagal)(`/buka/${j} -> ${res.status} -> ${res.lokasi}   (harus ke ${tujuan})`);
}
await uji('/buka/bagikan', 200, 'buka/bagikan merender halaman');

const slugsPedoman = [...new Set(namaCapture.filter((n) => /^dashboard__member__pedoman-kampus__/.test(n)).map((n) => n.replace('dashboard__member__pedoman-kampus__', '')))];
let gagalSlug = 0;
for (const s of slugsPedoman) { const res = await ambil('/dashboard/member/pedoman-kampus/' + s); if (res.status !== 200) { gagalSlug++; gagal(`pedoman-kampus/${s} -> ${res.status}`); } }
ok(`pedoman-kampus/[slug]: ${slugsPedoman.length - gagalSlug}/${slugsPedoman.length} slug dari capture -> 200`);
await uji('/dashboard/member/pedoman-kampus/tidak-ada-kampus', 404, 'slug palsu harus 404');

const slugBlog = semuaCapture.filter((f) => /^blog__/.test(f)).map((f) => f.replace(/^blog__/, '').replace(/\.html$/, ''));
if (slugBlog.length) { for (const s of slugBlog) await uji('/blog/' + s, 200, 'blog/[slug]'); }
else {
  const resBlog = await ambil('/blog');
  const m = resBlog.body.match(/href="\/blog\/([^"?]+)"/);
  if (m) await uji('/blog/' + m[1], 200, 'blog/[slug] (dari /blog)');
  else console.log('   (tidak ada capture blog__* dan /blog tidak menautkan artikel)');
}
await uji('/blog/tidak-ada-slug-xyz', 404, 'blog slug palsu harus 404');

/* ---------- 5. rute API ---------- */
console.log('\n=== 5. RUTE API');
const apiFiles = [];
(function jel(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) jel(p); else if (e.name === 'route.js') apiFiles.push(p.replace(/\\/g, '/')); } })('src/app/api');
let apiDinamis = 0;
for (const f of apiFiles.sort()) {
  const rute = '/' + f.replace(/^src\/app\//, '').replace(/\/route\.js$/, '').split('/').map((s) => s.replace(/^\((.*)\)$/, '$1')).join('/');
  if (rute.includes('[')) { apiDinamis++; continue; }
  const res = await ambil(rute);
  const wajar = res.status !== 0 && res.status < 500;
  (wajar ? ok : gagal)(`${rute} -> ${res.status}${res.lokasi ? ' -> ' + res.lokasi : ''}`);
}
console.log(`   (${apiDinamis} rute API dinamis dilewati: butuh id)`);

console.log(`\n=== RINGKASAN: ${masalah} masalah jalur ditemukan ===`);
process.exit(masalah ? 1 : 0);
