import fs from 'node:fs';
import path from 'node:path';
const BASE = 'http://localhost:3000';
const dir = 'docs/banding-klik/rep-html';
fs.mkdirSync(dir, { recursive: true });
// login
const res = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const setc = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
const jar = setc.map((c) => c.split(';')[0]).join('; ');
console.log('login status', res.status, 'cookies', jar ? 'ada' : 'TIDAK ADA');
for (const r of process.argv.slice(2)) {
  const rr = await fetch(BASE + r, { headers: { cookie: jar }, redirect: 'follow' });
  const h = await rr.text();
  const nama = r.replace(/^\//, '').replace(/\//g, '__') + '.html';
  fs.writeFileSync(path.join(dir, nama), h);
  console.log(rr.status, r, '->', nama, h.length, /Keluar/.test(h) ? '[masuk]' : '[?]');
}
