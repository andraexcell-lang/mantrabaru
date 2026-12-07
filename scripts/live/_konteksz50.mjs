// Tampilkan konteks di sekitar setiap elemen 'fixed inset-0 z-50' pada HTML (berkas live atau HTML replika dari stdin).
import fs from 'node:fs';
const src = process.argv[2];
const h = src === '-'
  ? fs.readFileSync(0, 'utf8')
  : src.startsWith('route:')
    ? await (async () => {
        const BASE = 'http://localhost:3000';
        const r = await fetch(BASE + '/api/auth/callback/credentials', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
          redirect: 'manual',
        });
        const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
        return await (await fetch(BASE + src.slice(6), { headers: { cookie } })).text();
      })()
    : fs.readFileSync(src, 'utf8');
let i = -1;
let n = 0;
while ((i = h.indexOf('fixed inset-0 z-50', i + 1)) > 0) {
  n++;
  console.log(`\n===== #${n} =====`);
  console.log('SEBELUM:', h.slice(Math.max(0, i - 260), i).replace(/\s+/g, ' ').slice(-260));
  console.log('ELEMEN :', h.slice(i, i + 140).replace(/\s+/g, ' '));
}
