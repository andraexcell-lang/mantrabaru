// Simpan SSR replika utk beberapa rute ke docs/live-capture/_rep_<slug>.html
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
for (const route of process.argv.slice(2)) {
  const res = await fetch(BASE + route, { headers: { cookie }, redirect: 'manual' });
  const slug = route.replace(/^\//, '').replace(/\//g, '__') || 'root';
  fs.writeFileSync('docs/live-capture/_rep_' + slug + '.html', await res.text());
  console.log('saved', route, res.status, '-> _rep_' + slug + '.html');
}
