// Cek halaman Studio proyek nyata (6f36b7fe) merender markup gaya live.
// Login memakai endpoint authjs milik replika; redirect:'manual' agar Set-Cookie tak hilang.
import fs from 'node:fs';

const BASE = 'http://localhost:3000';
const r = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
});
const raw = r.headers.getSetCookie ? r.headers.getSetCookie() : [];
const cookie = raw.map((c) => c.split(';')[0]).join('; ');
console.log('login status', r.status, '| set-cookie:', JSON.stringify(raw.map((c) => c.split(';')[0])), '| cookie:', cookie ? 'ADA' : 'KOSONG');

for (const path of [
  '/dashboard/member/studio/6f36b7fe-3156-45da-8907-df845d161421',
  '/dashboard/member/studio/6f36b7fe-3156-45da-8907-df845d161421/word',
  '/dashboard/member/studio/09dbb143-751e-4d62-a514-618c1f349816/word',
]) {
  const res = await fetch(BASE + path, { headers: { cookie } });
  const h = await res.text();
  const isLogin = h.includes('Masuk ke akun Anda');
  fs.writeFileSync(path.endsWith('/word') ? 'docs/live-capture/_ssr-word-6f.html' : 'docs/live-capture/_ssr-studio-6f.html', h);
  const punya = (s) => h.includes(s);
  console.log(path, '->', res.status, h.length, 'b', isLogin ? '(SHELL LOGIN)' : '(konten)',
    '| naskah-a4:', punya('naskah-a4'),
    '| prose-naskah:', punya('prose-naskah'),
    '| setelan ref:', punya('Setelan referensi proyek ini'),
    '| space-y-3:', punya('space-y-3'),
    '| DOI:', punya('DOI'));
}
