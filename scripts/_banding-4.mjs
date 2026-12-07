import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const norm = (s) => ({
  kelas: [...s.matchAll(/class="([^"]*)"/g)].map((m) => m[1].trim().replace(/\s+/g, ' ')),
  teks: s.replace(/<[^>]+>/g, '\u0001').split('\u0001').map((t) => dec(t).replace(/\s+/g, ' ').trim()).filter(Boolean),
});
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : ''; };
const potong = (h) => mainOf(h) || h;
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
for (const n of process.argv.slice(2)) {
  const route = n === 'dashboard__member' ? '/dashboard/member' : '/' + n.replace(/__/g, '/');
  const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
  const rep = norm(potong(await res.text()));
  const root = fs.existsSync('docs/live-capture/' + n + '.html') ? norm(potong(fs.readFileSync('docs/live-capture/' + n + '.html', 'utf8'))) : null;
  const fresh = fs.existsSync('docs/live-capture/fresh/' + n + '.html') ? norm(potong(fs.readFileSync('docs/live-capture/fresh/' + n + '.html', 'utf8'))) : null;
  const rnd = fs.existsSync('docs/live-capture/render/' + n + '.html') ? norm(potong(fs.readFileSync('docs/live-capture/render/' + n + '.html', 'utf8'))) : null;
  const f = (x) => x ? `${x.kelas.length}k/${x.teks.length}t` : '-';
  console.log(n.padEnd(46), 'root', f(root), '| fresh', f(fresh), '| render', f(rnd), '| REPLIKA', f(rep));
}
