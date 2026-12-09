// Cek halaman Studio proyek nyata (6f36b7fe) merender markup gaya live.
const BASE = 'http://localhost:3000';
const r = await fetch(`${BASE}/api/auth/signin/credentials`, {
  method: 'POST', headers: { 'Content-Type': 'application/json', accept: 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', callbackUrl: '/dashboard/member' }),
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
for (const path of [
  '/dashboard/member/studio/6f36b7fe-3156-45da-8907-df845d161421',
  '/dashboard/member/studio/6f36b7fe-3156-45da-8907-df845d161421/word',
]) {
  const res = await fetch(BASE + path, { headers: { cookie } });
  const h = await res.text();
  const fs = await import('node:fs');
  fs.writeFileSync(path.endsWith('/word') ? 'docs/live-capture/_ssr-word-6f.html' : 'docs/live-capture/_ssr-studio-6f.html', h);
  const punya = (s) => h.includes(s);
  console.log(path, '->', res.status, h.length, 'b',
    '| naskah-a4:', punya('naskah-a4'),
    '| prose-naskah:', punya('prose-naskah'),
    '| setelan ref:', punya('Setelan referensi proyek ini'),
    '| space-y-3:', punya('space-y-3'));
}
