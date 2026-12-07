// Uji manual panel admin replika: login admin → /dashboard/admin tampil;
// login member → /dashboard/admin dialihkan ke /dashboard/member.
const BASE = 'http://localhost:3000';

async function login(email, password) {
  const res = await fetch(BASE + '/api/auth/callback/credentials', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ email, password, 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
    redirect: 'manual',
  });
  const set = res.headers.getSetCookie ? res.headers.getSetCookie() : [res.headers.get('set-cookie')].filter(Boolean);
  const cookie = set.map((c) => c.split(';')[0]).join('; ');
  return { status: res.status, cookie };
}

async function get(path, cookie) {
  const res = await fetch(BASE + path, { headers: { cookie }, redirect: 'manual' });
  const html = res.status === 200 ? await res.text() : '';
  return { status: res.status, loc: res.headers.get('location'), html };
}

const ADMIN_EMAIL = 'andraexcell@gmail.com';
const ADMIN_PASS = '321palembang';
const MEMBER_EMAIL = 'dedibusro5@gmail.com';
const MEMBER_PASS = '321penelitianku';

const RUTE = ['/dashboard/admin', '/dashboard/admin/pengguna', '/dashboard/admin/proyek', '/dashboard/admin/transaksi', '/dashboard/admin/kredit', '/dashboard/admin/langganan', '/dashboard/admin/voucher', '/dashboard/admin/institusi', '/dashboard/admin/komunitas', '/dashboard/admin/afiliasi', '/dashboard/admin/pengaturan'];

let lulus = 0, gagal = 0;
const cek = (ok, pesan) => { if (ok) { lulus++; console.log('  ✓ ' + pesan); } else { gagal++; console.log('  ✗ ' + pesan); } };

console.log('== ADMIN ==');
const a = await login(ADMIN_EMAIL, ADMIN_PASS);
cek(a.status === 307, `login admin → ${a.status} (harap 307)`);
for (const r of RUTE) {
  const g = await get(r, a.cookie);
  cek(g.status === 200 && g.html.includes('Panel Admin'), `${r} → ${g.status} (200 + 'Panel Admin')`);
}
const ringkas = await get('/dashboard/admin', a.cookie);
cek(/Total Pengguna[\s\S]*Proyek[\s\S]*Pendapatan/.test(ringkas.html.replace(/<[^>]+>/g, ' ')), 'ringkasan memuat kartu statistik');

console.log('== MEMBER ==');
const m = await login(MEMBER_EMAIL, MEMBER_PASS);
cek(m.status === 307, `login member → ${m.status}`);
for (const r of ['/dashboard/admin', '/dashboard/admin/pengguna', '/dashboard/admin/pengaturan']) {
  const g = await get(r, m.cookie);
  cek(g.status === 307 && (g.loc || '').includes('/dashboard/member'), `${r} → ${g.status} ${g.loc}`);
}

console.log(`\nHASIL: ${lulus} lulus / ${gagal} gagal`);
process.exit(gagal ? 1 : 0);
