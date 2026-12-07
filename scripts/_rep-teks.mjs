// Cetak teks <main> replika untuk sebuah route (untuk membandingkan struktur pedoman).
import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const name = process.argv[2];
const r = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }), redirect: 'manual' });
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const res = await fetch(BASE + '/' + name.replace(/__/g, '/'), { headers: { cookie }, redirect: 'manual' });
const h = await res.text();
const m = h.replace(/<script[\s\S]*?<\/script>/gi, '').match(/<main[^>]*>([\s\S]*?)<\/main>/);
const s = m ? m[1] : h;
fs.writeFileSync('tmp_' + name + '.rep.html', s);
const t = s.replace(/<[^>]+>/g, '|').split('|').map((x) => x.replace(/\s+/g, ' ').trim()).filter(Boolean);
console.log(JSON.stringify(t));
