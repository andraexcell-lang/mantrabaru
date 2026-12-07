// Bandingkan kelas & teks dua sumber (live capture vs replika SSR) pada rentang indeks.
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const name = process.argv[2];
const a = parseInt(process.argv[3] || '0', 10);
const b = parseInt(process.argv[4] || '40', 10);
const dir = 'docs/live-capture/fresh';
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : bersih(h); };
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
});
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const route = '/' + name.replace(/__/g, '/');
const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
const rep = norm(mainOf(await res.text())).kelas;
const live = norm(mainOf(fs.readFileSync(dir + '/' + name + '.html', 'utf8'))).kelas;
console.log(`live ${live.length}k | rep ${rep.length}k`);
for (let i = a; i < b; i++) {
  const L = live[i], R = rep[i];
  const mark = L === R ? '  ' : '**';
  console.log(mark, i, 'L:', JSON.stringify(L || ''), '\n        R:', JSON.stringify(R || ''));
}
