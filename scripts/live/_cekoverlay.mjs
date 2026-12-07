// Hitung overlay bg-black/50 pada HTML replika (SSR) untuk banding dengan capture live.
// Jalankan: node scripts/live/_cekoverlay.mjs <route>
const BASE = 'http://localhost:3000';
const route = process.argv[2] || '/dashboard/member/studio/c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c';

const r = await fetch(BASE + '/api/auth/callback/credentials', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  redirect: 'manual',
});
const cookie = (r.headers.getSetCookie ? r.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
const p = await fetch(BASE + route, { headers: { cookie } });
const h = await p.text();
const hitung = (re) => (h.match(re) || []).length;
console.log(route, '->', p.status);
console.log('bg-black/50 =', hitung(/bg-black\/50/g), '| z-[60] =', hitung(/z-\[60\]/g), '| z-50(fixed) =', hitung(/fixed inset-0 z-50/g));
for (const m of h.match(/class="fixed inset-0[^"]*"/g) || []) console.log('  ', m);
