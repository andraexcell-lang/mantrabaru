// Uji "sama persis" antar halaman: bandingkan URUTAN kelas + URUTAN simpul teks
// subtree <main> replika vs capture HTML live di docs/live-capture/.
// Pemakaian: node scripts/cek-halaman.mjs [filter]
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://localhost:3000';
const DIR = path.resolve('docs/live-capture');
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const FILTER = process.argv.slice(2).find((a) => !a.startsWith('--')) || '';
const MODE = process.argv.includes('--body') ? 'body' : 'auto';
// --hanya=nama1,nama2 : uji hanya capture dengan NAMA TEPAT (tanpa .html) — untuk uji terarah.
const HANYA = (process.argv.find((a) => a.startsWith('--hanya=')) || '').replace('--hanya=', '').split(',').filter(Boolean);

const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (html) => html.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (html) => {
  const m = bersih(html).match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : '';
};
// sebagian capture tidak punya <main> (halaman auth/daftar) -> bandingkan isi <body> saja
const bodyOf = (html) => {
  const m = bersih(html).match(/<body\b[^>]*>([\s\S]*?)<\/body>/);
  return m ? m[1] : '';
};
const potong = (html) => {
  const m = mainOf(html);
  if (MODE !== 'body' && m) return { bagian: 'main', isi: m };
  const b = bodyOf(html);
  return { bagian: 'body', isi: b || m };
};

// ---- login ----
const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login', r.status, '| cookie:', !!cookie);

// wa-admin = halaman WhatsApp (wa.me), bukan halaman replika -> dikecualikan
const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.html') && !f.startsWith('mobile__') && !f.startsWith('debug-') && !f.startsWith('_') && f !== 'wa-admin.html' && f.includes(FILTER) && (!HANYA.length || HANYA.includes(f.replace(/\.html$/, ''))));
files.sort();

let lulus = 0, gagal = 0;
const rincian = [];
for (const f of files) {
  let name = f.replace(/\.html$/, '');
  let route;
  if (/^dashboard__member__studio__/.test(name)) {
    // tiap capture studio diuji ke proyeknya sendiri (nama berkas memuat id proyek)
    route = '/dashboard/member/studio/' + name.replace(/^dashboard__member__studio__/, '');
  } else {
    route = '/' + name.replace(/__/g, '/');
    if (name === 'beranda') route = '/';
    // alias: capture ini dibuat saat sesi sudah login, jadi halamannya = dashboard member
    if (name === 'login' || name === 'register') route = '/dashboard/member';
    // alias: /asisten di live = halaman asisten di dalam dasbor (capture memakai chrome dasbor)
    if (name === 'asisten') route = '/dashboard/member/asisten';
    // alias: klik tautan unduhan tidak berpindah halaman -> sama dengan studio proyek c79e4bc0
    if (name === 'unduh__MantraRisetWordSetup.exe') route = '/dashboard/member/studio/c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c';
  }
  let res;
  try { res = await fetch(BASE + route, { headers: cookie ? { cookie } : {}, redirect: 'manual' }); }
  catch (e) { rincian.push(['ERR', name, e.message]); gagal++; continue; }
  const html = res.status === 200 ? await res.text() : '';
  const live = fs.readFileSync(path.join(DIR, f), 'utf8');
  const bl = potong(live);
  const br = potong(html);
  const mq = norm(bl.isi);
  const rq = norm(br.isi);
  const bedaKelas = mq.kelas.length !== rq.kelas.length || mq.kelas.some((x, i) => x !== rq.kelas[i]);
  const bedaTeks = mq.teks.length !== rq.teks.length || mq.teks.some((x, i) => x !== rq.teks[i]);
  if (!mq.kelas.length && !mq.teks.length) { rincian.push(['SKIP', name, `live tanpa <main>/<body>`]); continue; }
  if (res.status !== 200) { gagal++; rincian.push(['HTTP' + res.status, name, route]); continue; }
  if (bedaKelas || bedaTeks) {
    gagal++;
    let dk = -1, dt = -1;
    for (let i = 0; i < Math.max(mq.kelas.length, rq.kelas.length); i++) if (mq.kelas[i] !== rq.kelas[i]) { dk = i; break; }
    for (let i = 0; i < Math.max(mq.teks.length, rq.teks.length); i++) if (mq.teks[i] !== rq.teks[i]) { dt = i; break; }
    rincian.push(['BEDA', name, route, `kelas#${dk} teks#${dt}`, dk >= 0 ? `live="${(mq.kelas[dk] || '').slice(0, 70)}" replika="${(rq.kelas[dk] || '').slice(0, 70)}"` : '', dt >= 0 ? `live="${(mq.teks[dt] || '').slice(0, 60)}" replika="${(rq.teks[dt] || '').slice(0, 60)}"` : '']);
  } else {
    lulus++;
    rincian.push(['OK', name, route, `${mq.kelas.length} kelas / ${mq.teks.length} teks`]);
  }
}

for (const x of rincian) console.log(x.join('  '));
console.log(`\nRingkasan: ${lulus} identik, ${gagal} beda/gagal, dari ${files.length} berkas capture.`);

// Rekap per kategori supaya mudah melihat kelompok halaman mana yang belum disamakan.
const katOf = (n) => (/^dashboard__member__pedoman-kampus/.test(n) ? 'pedoman-kampus'
  : /^dashboard__member__studio/.test(n) ? 'studio'
  : /^dashboard__member/.test(n) ? 'member'
  : 'publik');
const rekap = {};
for (const x of rincian) {
  const k = katOf(x[1]);
  rekap[k] = rekap[k] || { OK: 0, BEDA: 0, lain: 0 };
  if (x[0] === 'OK') rekap[k].OK++; else if (x[0] === 'BEDA') rekap[k].BEDA++; else rekap[k].lain++;
}
console.log('\nRekap kategori (identik / beda / lain):');
for (const k of ['pedoman-kampus', 'member', 'studio', 'publik']) if (rekap[k]) console.log(`  ${k}: ${rekap[k].OK} / ${rekap[k].BEDA} / ${rekap[k].lain}`);

console.log('\nDaftar halaman BELUM sama (BEDA):');
for (const x of rincian) if (x[0] === 'BEDA') console.log('  - ' + x[1]);
process.exit(gagal ? 1 : 0);
