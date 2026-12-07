// Cetak SEMUA divergensi teks/kelas untuk satu/lebih halaman.
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const dir = 'docs/live-capture/fresh';
const names = process.argv.slice(2);
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
for (const name of names) {
  const route = '/' + name.replace(/__/g, '/');
  const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
  const rq = norm(mainOf(await res.text()) || (await res.text()));
  const lq = norm(mainOf(fs.readFileSync(dir + '/' + name + '.html', 'utf8')));
  const t = [], k = [];
  for (let i = 0; i < Math.max(lq.teks.length, rq.teks.length); i++) if (lq.teks[i] !== rq.teks[i]) t.push([i, lq.teks[i], rq.teks[i]]);
  for (let i = 0; i < Math.max(lq.kelas.length, rq.kelas.length); i++) if (lq.kelas[i] !== rq.kelas[i]) k.push([i, lq.kelas[i], rq.kelas[i]]);
  console.log(`\n##### ${name}  (live ${lq.kelas.length}k/${lq.teks.length}t | rep ${rq.kelas.length}k/${rq.teks.length}t)  bedaT=${t.length} bedaK=${k.length}`);
  for (const [i, a, b] of t) console.log(`  T#${i} LIVE ${JSON.stringify((a||'').slice(0, 120))}\n        REP ${JSON.stringify((b||'').slice(0, 120))}`);
  for (const [i, a, b] of k) console.log(`  K#${i} LIVE ${JSON.stringify((a||'').slice(0, 120))}\n        REP ${JSON.stringify((b||'').slice(0, 120))}`);
}
