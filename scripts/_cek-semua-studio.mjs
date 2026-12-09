import fs from 'node:fs';
const BASE = 'http://localhost:3000';
const r = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
console.log('login', r.status, 'cookie', cookie ? 'ADA' : 'TIDAK');
const db = JSON.parse(fs.readFileSync('.data/db.json', 'utf8'));
for (const p of db.proyek) {
  const url = `${BASE}/dashboard/member/studio/${p.id}`;
  const res = await fetch(url, { headers: { cookie }, redirect: 'manual' });
  const html = await res.text();
  const ada = (k) => (html.includes(k) ? 'y' : '-');
  console.log(
    `${p.id.slice(0, 8)} ${res.status} ${html.length}b progres=${p.progres ?? '?'} | banner(${ada('Selamat! Penelitian Anda sudah selesai')}) perkaya(${ada('Perkaya<')}) cta(${ada('Generate Ulang Bab Ini')}) kertas(${ada('--hw-kiri')})`
  );
}