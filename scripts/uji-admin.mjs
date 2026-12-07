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
cek('Saldo shell tanpa batas (∞)', html.includes('∞'));

// 4. Halaman kredit
const kr = await get('/dashboard/member/kredit');
const kh = await kr.text();
cek('GET /dashboard/member/kredit', kr.status === 200, `HTTP ${kr.status}`);
cek('Halaman kredit: shell admin tanpa batas (∞)', kh.includes('∞'));
// 4b. Kontrol negatif: akun NON-admin tidak boleh menampilkan ∞
{
  const l2 = await fetch(BASE + '/api/auth/callback/credentials', {
    method: 'POST', redirect: 'manual', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis', callbackUrl: '/' }),
  });
  const c2 = (l2.headers.getSetCookie ? l2.headers.getSetCookie() : []).map((c) => c.split(';')[0]).join('; ');
  const h2 = await (await fetch(BASE + '/dashboard/member', { headers: { cookie: c2 } })).text();
  cek('Kontrol negatif: non-admin TIDAK menampilkan ∞', !h2.includes('∞'));
}

// 5. Generate bab (server action) — pastikan tidak ditolak gerbang & saldo tetap
const sebelum = (await (await fetch(BASE + '/api/auth/session', { headers: H() })).json().catch(() => ({})));
// 5. Uji fungsional: admin bebas kredit (generate bab tidak memotong saldo)
{
  const { readFileSync } = await import('node:fs');
  const { idAksi } = await import('./lib-aksi.mjs');
  const A_BUAT = idAksi('buatProyekAction');
  const A_GEN = idAksi('generateBabAction');
  const action = async (id, url, arg) => {
    const res = await fetch(BASE + url, {
      method: 'POST', redirect: 'manual',
      headers: { 'Next-Action': id, 'Content-Type': 'text/plain;charset=UTF-8', cookie, Accept: 'text/x-component' },
      body: JSON.stringify([arg]),
    });
    return await res.text();
  };
  const db = () => JSON.parse(readFileSync('.data/db.json', 'utf8'));
  const uid = db().users.find((u) => u.email === EMAIL)?.id;
  const saldo = () => db().kredit?.[uid]?.saldo;
  const awal = saldo();
  const proyek = {
    judul: 'UJI ADMIN BEBAS KREDIT: PENGARUH MOTIVASI TERHADAP KINERJA PEGAWAI DINAS PENDIDIKAN',
    jenis: 'Skripsi', jenjang: 'S1', metode: 'Kuantitatif', tahap: 'penuh', strukturBaku: true,
    nama: 'UJI ADMIN', nim: '200000001', kampus: 'UNIVERSITAS SRIWIJAYA',
    jur: 'ADMINISTRASI PUBLIK', fak: 'FAKULTAS ILMU SOSIAL DAN ILMU POLITIK',
    gayaSitasi: 'APA 7th', tahun: '2022', referensiDari: 'all', bahasa: 'id', dataAwal: '', variabel: '', logo: '', artikel: [],
  };
  const t1 = await action(A_BUAT, '/dashboard/member/proyek-baru', proyek);
  const proyekId = (t1.match(/"proyekId":"([^"]+)"/) || [])[1];
  cek('Admin bisa membuat proyek', !!proyekId, proyekId || t1.slice(0, 160));
  if (proyekId) {
    const t2 = await action(A_GEN, `/dashboard/member/studio/${proyekId}`, { proyekId, bab: 1, arahan: '' });
    const okGen = /"ok":true/.test(t2);
    const errGen = (t2.match(/"error":"([^"]+)"/) || [])[1] || '';
    cek('Admin bisa generate bab (tanpa gerbang kredit)', okGen, okGen ? 'ok:true' : errGen || t2.slice(0, 160));
    cek('Saldo admin tidak terpotong', saldo() === awal, `${awal} -> ${saldo()}`);
    const st = await get('/dashboard/member/studio/' + proyekId);
    const sh = await st.text();
    cek('Studio admin 200 & tanpa gerbang "Masa langganan berakhir"',
      st.status === 200 && !sh.includes('Masa langganan berakhir'), `HTTP ${st.status}`);
  }
}

console.log('\n--- Ringkasan ---');
const lulus = hasil.filter((h) => h.lulus).length;
console.log(`Lulus ${lulus}/${hasil.length}`);
if (lulus !== hasil.length) process.exitCode = 1;
