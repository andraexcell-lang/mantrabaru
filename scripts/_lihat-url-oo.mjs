import crypto from 'node:crypto';
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const rahasia = fs.readFileSync('.data/oo-jwt-secret.txt', 'utf8').trim();

const masuk = await fetch(`${BASE}/api/auth/callback/credentials`, {
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
});
const kue = (masuk.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');

const r = await fetch(`${BASE}/dashboard/member/studio/${ID}/word`, { headers: { cookie: kue } });
const html = await r.text();
fs.writeFileSync('.data/uji-word.html', html);
console.log('HTTP', r.status, 'panjang', html.length);

const i = html.indexOf('/api/mantra-word/ds/berkas');
console.log('berkas:', JSON.stringify(html.slice(i - 60, i + 260)));
const j = html.indexOf('/api/mantra-word/ds/callback');
console.log('callback:', JSON.stringify(html.slice(j - 20, j + 220)));

// Uji mandiri: hitung ulang tanda tangan dari URL yang ditemukan.
const m = html.slice(i - 60, i + 300).match(/ds\/berkas\/([0-9a-f-]+)\?v=(\d+)&exp=(\d+)&sig=([A-Za-z0-9_\-=]+)/);
if (m) {
  const [, idd, v, exp, sig] = m;
  const benar = crypto.createHmac('sha256', rahasia).update(`berkas.${idd}.${v}.${exp}`).digest('base64url');
  console.log('sig di URL:', sig, '| panjang', sig.length);
  console.log('sig dihitung:', benar, '| cocok:', benar === sig);
}
