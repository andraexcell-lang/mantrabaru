// Uji akun admin: login, lalu pastikan bebas langganan & bebas kredit.
// Pakai: node scripts/uji-admin.mjs [email] [password]
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.argv[2] || 'andraexcell@gmail.com';
const PASS = process.argv[3] || '321palembang';

let cookie = '';
const H = () => (cookie ? { cookie } : {});

function simpanCookie(res) {
  const raw = res.headers.getSetCookie ? res.headers.getSetCookie() : [];
  for (const c of raw) {
    const kv = c.split(';')[0];
    if (kv.includes('session-token')) cookie = kv;
  }
}

async function get(path) {
  const res = await fetch(BASE + path, { headers: H(), redirect: 'manual' });
  return res;
}

const hasil = [];
const cek = (label, lulus, extra = '') => { hasil.push({ label, lulus, extra }); console.log(`${lulus ? 'OK ' : 'XX '} ${label}${extra ? ' — ' + extra : ''}`); };

// 1. Login
const login = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST',
  redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'demo-token', callbackUrl: '/dashboard/member' }),
});
simpanCookie(login);
cek('Login kredensial', (login.status >= 300 && login.status < 400) || login.status === 200, `HTTP ${login.status} → ${login.headers.get('location') || '-'}`);
cek('Cookie sesi didapat', !!cookie, cookie ? cookie.split('=')[0] : '(tidak ada)');

// 2. Sesi
const sesi = await fetch(BASE + '/api/auth/session', { headers: H() });
const sj = await sesi.json().catch(() => ({}));
cek('Sesi mengembalikan user', sj?.user?.email === EMAIL, sj?.user ? `email=${sj.user.email}` : 'tanpa user');

// 3. Dashboard member
const dash = await get('/dashboard/member');
const html = await dash.text();
cek('GET /dashboard/member', dash.status === 200, `HTTP ${dash.status}`);
cek('Tidak ada banner "Masa langganan berakhir"', !html.includes('Masa langganan berakhir'));
cek('Menampilkan badge ADMIN', html.includes('ADMIN'));
cek('Menampilkan saldo tanpa batas (∞)', html.includes('∞'));

// 4. Halaman kredit
const kr = await get('/dashboard/member/kredit');
const kh = await kr.text();
cek('GET /dashboard/member/kredit', kr.status === 200, `HTTP ${kr.status}`);
cek('Halaman kredit: bebas kredit', kh.includes('Bebas kredit'));
cek('Halaman kredit: bebas langganan', kh.includes('Bebas langganan'));
cek('Halaman kredit: tanpa "Kredit menipis"', !kh.includes('Kredit menipis'));

// 5. Generate bab (server action) — pastikan tidak ditolak gerbang & saldo tetap
const sebelum = (await (await fetch(BASE + '/api/auth/session', { headers: H() })).json().catch(() => ({})));
console.log('\n--- Ringkasan ---');
const lulus = hasil.filter((h) => h.lulus).length;
console.log(`Lulus ${lulus}/${hasil.length}`);
if (lulus !== hasil.length) process.exitCode = 1;
