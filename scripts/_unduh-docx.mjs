// Unduh DOCX replika (proyek 6f36b7fe) lalu banding struktur dengan live
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const EMAIL = 'dedibusro5@gmail.com';
const PASS = '321penelitianku';
const ID = '6f36b7fe-3156-45da-8907-df845d161421';
const OUT = 'docs/live-capture';

const login = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, callbackUrl: '/dashboard/member' }),
});
const raw = login.headers.getSetCookie ? login.headers.getSetCookie() : [login.headers.get('set-cookie')];
const cookie = raw.map((c) => String(c).split(';')[0]).join('; ');
console.log('login:', login.status, '| cookie:', cookie.slice(0, 40));

const unduh = async (qs, nama) => {
  const res = await fetch(`${BASE}/api/studio/${ID}/docx${qs}`, { headers: { cookie } });
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(`${OUT}/${nama}`, buf);
  console.log(nama, res.status, buf.length, 'b', '| ct:', res.headers.get('content-type'));
  return buf;
};

await unduh('', 'replika-naskah.docx');
await unduh('?bersih=1', 'replika-naskah-bersih.docx');
await unduh('?versi=1', 'replika-naskah-v1.docx');
