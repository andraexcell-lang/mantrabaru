import crypto from 'node:crypto';
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const ID = '09dbb143-751e-4d62-a514-618c1f349816';
const rahasia = fs.readFileSync('.data/oo-jwt-secret.txt', 'utf8').trim();

// Masuk sebagai pemilik proyek (u-dedi) supaya halaman Mode Word bisa dibuka.
const masuk = await fetch(`${BASE}/api/auth/callback/credentials`, {
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: 'dedibusro5@gmail.com',
    password: '321penelitianku',
    'cf-turnstile-response': 'turnstile-uji-otomatis',
    callbackUrl: '/',
  }),
});
const kue = (masuk.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');
console.log('login HTTP', masuk.status, '| kue:', kue.slice(0, 60) || '(kosong)');

const r = await fetch(`${BASE}/dashboard/member/studio/${ID}/word`, { headers: { cookie: kue } });
const html = await r.text();
fs.writeFileSync('.data/uji-word.html', html);
console.log('halaman HTTP', r.status, 'panjang', html.length);

console.log('penanda:', JSON.stringify({
  apiJs: html.includes('localhost:8080/web-apps/apps/api/documents/api.js'),
  mwEditor: html.includes('mw-editor'),
  bertanda: /host\.docker\.internal:3000\/api\/mantra-word\/ds\/berkas/.test(html),
  callback: /host\.docker\.internal:3000\/api\/mantra-word\/ds\/callback/.test(html),
  token: /eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9/.test(html),
}));

const jwt = html.match(/eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/);
if (jwt) {
  const [h, b, s] = jwt[0].split('.');
  console.log('JWT panjang', jwt[0].length, '| sah:', crypto.createHmac('sha256', rahasia).update(`${h}.${b}`).digest('base64url') === s);
  const isi = JSON.parse(Buffer.from(b, 'base64url').toString('utf8'));
  console.log('payload kunci:', Object.keys(isi).join(','), '| document:', isi.document?.title, '| key:', isi.document?.key);
}

// Payload RSC meng-escape "&" menjadi \u0026, jadi URL harus dibersihkan dulu.
const ambilUrl = (jenis) => {
  const m = html.match(new RegExp(`http://host\\.docker\\.internal:3000/api/mantra-word/ds/${jenis}/[^"]+`));
  return m ? m[0].replace(/\\u0026/g, '&').replace(/\\\//g, '/').replace(/\\+$/, '') : null;
};

const urlBerkas = ambilUrl('berkas');
if (urlBerkas) {
  const uji = urlBerkas.replace('host.docker.internal', 'localhost');
  console.log('\nURL berkas:', uji);
  const rb = await fetch(uji);
  const buf = Buffer.from(await rb.arrayBuffer());
  console.log('  -> HTTP', rb.status, rb.headers.get('content-type'), buf.length, 'B | zip:', buf.slice(0, 2).toString() === 'PK');
  if (buf.slice(0, 2).toString() === 'PK') fs.writeFileSync('.data/uji-berkas.docx', buf);
} else console.log('\nURL berkas TIDAK DITEMUKAN.');

const urlCb = ambilUrl('callback');
if (urlCb) {
  const uji = urlCb.replace('host.docker.internal', 'localhost');
  console.log('URL callback:', uji);
  const rc = await fetch(uji, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' });
  console.log('  -> POST HTTP', rc.status, await rc.text());
}
