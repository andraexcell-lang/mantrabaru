// Cetak divergensi teks & kelas antara fresh-live dan replika untuk satu nama halaman.
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const name = process.argv[2];
const dir = process.argv[3] || 'docs/live-capture/fresh';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const potong = (h) => { const m = mainOf(h); return m || h; };
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const route = name === 'dashboard__member' ? '/dashboard/member' : '/' + name.replace(/__/g, '/');
const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
const rq = norm(potong(await res.text()));
const lq = norm(potong(fs.readFileSync(dir + '/' + name + '.html', 'utf8')));
console.log('===== TEKS (live | replika) =====');
const n = Math.max(lq.teks.length, rq.teks.length);
let beda = 0;
for (let i = 0; i < n; i++) {
  const a = lq.teks[i], b = rq.teks[i];
  const sama = a === b;
  if (!sama) { beda++; console.log(`#${i}  LIVE: ${JSON.stringify(a)}\n     REP : ${JSON.stringify(b)}`); }
}
console.log(`\ntotal teks beda: ${beda} / live ${lq.teks.length} rep ${rq.teks.length}`);
console.log('\n===== KELAS =====');
let bedaK = 0;
for (let i = 0; i < Math.max(lq.kelas.length, rq.kelas.length); i++) {
  if (lq.kelas[i] !== rq.kelas[i]) { bedaK++; if (bedaK <= 25) console.log(`#${i}\n  LIVE: ${JSON.stringify((lq.kelas[i]||'').slice(0,150))}\n  REP : ${JSON.stringify((rq.kelas[i]||'').slice(0,150))}`); }
}
console.log(`\ntotal kelas beda: ${bedaK} / live ${lq.kelas.length} rep ${rq.kelas.length}`);
