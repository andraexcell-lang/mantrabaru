// Probe semua rute member sebagai admin: cek HTTP status + judul H1.
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.argv[2] || 'andraexcell@gmail.com';
const PASS = process.argv[3] || '321palembang';
let cookie = '';

const login = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'demo-token', callbackUrl: '/dashboard/member' }),
});
for (const c of (login.headers.getSetCookie ? login.headers.getSetCookie() : [])) {
  const kv = c.split(';')[0];
  if (kv.includes('session-token')) cookie = kv;
}
console.log('Login HTTP', login.status, '| cookie:', !!cookie);

const routes = [
  '/dashboard/member', '/dashboard/member/asisten', '/dashboard/member/komunitas', '/dashboard/member/dosen-ai',
  '/dashboard/member/turnitin', '/dashboard/member/drillbit', '/dashboard/member/proyek', '/dashboard/member/proyek-baru',
  '/dashboard/member/pedoman-kampus', '/dashboard/member/brainstorming', '/dashboard/member/kelayakan-judul',
  '/dashboard/member/novelty', '/dashboard/member/citation', '/dashboard/member/cari-ebook', '/dashboard/member/olah-data',
  '/dashboard/member/ppt', '/dashboard/member/custom', '/dashboard/member/sidang', '/dashboard/member/verifikasi-referensi',
  '/dashboard/member/revisi', '/dashboard/member/rapihkan', '/dashboard/member/parafrase', '/dashboard/member/penulisan',
  '/dashboard/member/word', '/dashboard/member/karil', '/dashboard/member/artikel-sinta', '/dashboard/member/artikel-sinta/baru',
  '/dashboard/member/artikel-scopus', '/dashboard/member/tutorial', '/dashboard/member/pembelajaran', '/dashboard/member/tuton',
  '/dashboard/member/kredit', '/dashboard/member/billing', '/dashboard/member/billing/peninjauan', '/dashboard/member/affiliate',
  '/dashboard/member/settings', '/dashboard/member/studio',
];

let gagal = 0;
for (const r of routes) {
  const res = await fetch(BASE + r, { headers: { cookie }, redirect: 'manual' });
  const html = res.status === 200 ? await res.text() : '';
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1];
  const bersih = h1 ? h1.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
  const ok = res.status === 200;
  if (!ok) gagal++;
  console.log(`${ok ? 'OK ' : 'XX '} ${String(res.status).padEnd(3)} ${r.padEnd(42)} ${bersih}`);
}
console.log('\nGagal:', gagal, '/', routes.length);
