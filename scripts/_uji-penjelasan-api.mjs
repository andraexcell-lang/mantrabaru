import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
const p = db.proyek.find((x) => x.id === '6f36b7fe-3156-45da-8907-df845d161421');
const b = p.bab[0];
const s = b.sub[0];
console.log('proyek:', p.judul.slice(0, 60));
console.log('bab:', b.nomor, '| sub:', s.judul, '| isi:', String(s.konten || '').length, 'char');

const r0 = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
});
const cookie = (r0.headers.getSetCookie ? r0.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login', r0.status, cookie ? 'cookie ADA' : 'cookie TIDAK ADA');

const isi = String(s.konten || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 6000);
const r = await fetch(BASE + '/api/ai/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', cookie },
  body: JSON.stringify({ proyekId: p.id, bab: b.nomor, subId: s.id, tugas: 'penjelasan', data: { sub: s.judul, isi } }),
});
console.log('status', r.status, r.headers.get('content-type'));
const teks = await r.text();
console.log('panjang', teks.length);
console.log('--- potongan ---');
console.log(teks.slice(0, 1200));
fs.writeFileSync('_tmp-penjelasan.txt', teks);