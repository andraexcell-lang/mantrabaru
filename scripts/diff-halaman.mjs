// Diff rinci untuk satu capture: tampilkan semua perbedaan urutan kelas & teks.
// Pemakaian: node scripts/diff-halaman.mjs <nama-capture> [maxTampil]
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.env.BASE || 'http://localhost:3000';
const DIR = path.resolve('docs/live-capture');
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';
const NAME = (process.argv[2] || '').replace(/\.html$/, '');
const MAX = Number(process.argv[3] || 12);

const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const mainOf = (html) => {
  const m = html.replace(/<script[\s\S]*?<\/script>/gi, '').match(/<main\b[^>]*>([\s\S]*?)<\/main>/);
  return m ? m[1] : '';
};

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');

let proyekId = '';
try {
  const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
  const uid = db.users?.find((u) => u.email === EMAIL)?.id;
  proyekId = (db.proyek?.find((p) => p.userId === uid) || db.proyek?.[0] || {}).id || '';
} catch {}

let route = '/' + NAME.replace(/__/g, '/');
if (/^dashboard__member__studio__/.test(NAME)) route = '/dashboard/member/studio/' + proyekId;
if (NAME === 'beranda') route = '/';

const res = await fetch(BASE + route, { headers: cookie ? { cookie } : {}, redirect: 'manual' });
const html = res.status === 200 ? await res.text() : '';
const live = fs.readFileSync(path.join(DIR, NAME + '.html'), 'utf8');
const mq = norm(mainOf(live));
const rq = norm(mainOf(html));

console.log(`== ${NAME}  ${route}  HTTP ${res.status}`);
console.log(`live  : ${mq.kelas.length} kelas / ${mq.teks.length} teks`);
console.log(`replica: ${rq.kelas.length} kelas / ${rq.teks.length} teks`);

const bandingKelas = [];
for (let i = 0; i < Math.max(mq.kelas.length, rq.kelas.length); i++) {
  if (mq.kelas[i] !== rq.kelas[i]) bandingKelas.push([i, mq.kelas[i], rq.kelas[i]]);
}
const bandingTeks = [];
for (let i = 0; i < Math.max(mq.teks.length, rq.teks.length); i++) {
  if (mq.teks[i] !== rq.teks[i]) bandingTeks.push([i, mq.teks[i], rq.teks[i]]);
}

console.log(`\n--- KELAS beda: ${bandingKelas.length} (tampil ${Math.min(MAX, bandingKelas.length)}) ---`);
for (const [i, l, rr] of bandingKelas.slice(0, MAX)) console.log(`  #${i}\n    live   : ${l}\n    replica: ${rr}`);

console.log(`\n--- TEKS beda: ${bandingTeks.length} (tampil ${Math.min(MAX, bandingTeks.length)}) ---`);
for (const [i, l, rr] of bandingTeks.slice(0, MAX)) console.log(`  #${i}\n    live   : ${JSON.stringify(l)}\n    replica: ${JSON.stringify(rr)}`);
