// Banding fresh-live (docs/live-capture/fresh) vs REPLIKA, pakai logika sama cek-halaman.mjs.
import fs from 'node:fs';
import path from 'node:path';
const BASE = 'http://localhost:3000';
const DIR = 'docs/live-capture/fresh';
const names = process.argv.slice(2);
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const bodyOf = (h) => { const m = bersih(h).match(/<body\b[^>]*>([\s\S]*?)<\/body>/); return m ? m[1] : ''; };
const potong = (h) => { const m = mainOf(h); return m ? m : bodyOf(h); };

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
for (const n of names) {
  const f = path.join(DIR, n + '.html');
  if (!fs.existsSync(f)) { console.log('SKIP (tak ada fresh)', n); continue; }
  const route = n === 'dashboard__member' ? '/dashboard/member' : '/' + n.replace(/__/g, '/');
  const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
  const html = res.status === 200 ? await res.text() : '';
  const mq = norm(potong(fs.readFileSync(f, 'utf8')));
  const rq = norm(potong(html));
  let dk = -1, dt = -1;
  for (let i = 0; i < Math.max(mq.kelas.length, rq.kelas.length); i++) if (mq.kelas[i] !== rq.kelas[i]) { dk = i; break; }
  for (let i = 0; i < Math.max(mq.teks.length, rq.teks.length); i++) if (mq.teks[i] !== rq.teks[i]) { dt = i; break; }
  const beda = dk >= 0 || dt >= 0 || mq.kelas.length !== rq.kelas.length || mq.teks.length !== rq.teks.length;
  console.log(beda ? 'BEDA' : 'OK  ', n, `live ${mq.kelas.length}k/${mq.teks.length}t  rep ${rq.kelas.length}k/${rq.teks.length}t`);
  if (beda) {
    if (dk >= 0) console.log('   kelas#' + dk + ' live="' + (mq.kelas[dk] || '').slice(0, 80) + '" rep="' + (rq.kelas[dk] || '').slice(0, 80) + '"');
    if (dt >= 0) console.log('   teks #' + dt + ' live="' + (mq.teks[dt] || '').slice(0, 70) + '" rep="' + (rq.teks[dt] || '').slice(0, 70) + '"');
  }
}
