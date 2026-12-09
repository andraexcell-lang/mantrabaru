// Unduh DOCX halaman Mode Word replika (proyek salinan 6f36b7fe) untuk dibandingkan.
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const ID = '6f36b7fe-3156-45da-8907-df845d161421';

const res = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: `${BASE}/dashboard/member` }),
  redirect: 'manual',
});
const cookie = (res.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; ');
console.log('login', res.status, 'cookie?', !!cookie);

for (const [nama, url] of [['_replika-word.docx', `${BASE}/api/studio/${ID}/docx`], ['_replika-word-bersih.docx', `${BASE}/api/studio/${ID}/docx?bersih=1`]]) {
  const r = await fetch(url, { headers: { cookie } });
  const buf = Buffer.from(await r.arrayBuffer());
  console.log(nama, r.status, buf.length, 'b');
  if (r.status === 200 && buf.length > 2000) fs.writeFileSync(`docs/live-capture/${nama}`, buf);
}