// Jalankan alur "Proyek Baru" lewat SERVER ACTION asli (seperti UI), sebagai akun admin.
// Pakai: node scripts/uji-proyek-baru.mjs
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'andraexcell@gmail.com';
const PASS = process.env.PASS || '321palembang';

// id server action (dari .next/static/chunks ... createServerReference)
const A_BUAT = '40b2ec415c45665903bda3276d0c99af1355571095';   // buatProyekAction
const A_GEN_BAB = '401db680b5b70f26b0916ccef42c5359f7069c10be'; // generateBabAction

let cookie = '';
function setCookie(res) {
  for (const c of (res.headers.getSetCookie?.() || [])) {
    const kv = c.split(';')[0];
    if (kv.includes('session-token')) cookie = kv;
  }
}
async function action(id, url, arg) {
  const res = await fetch(BASE + url, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'Next-Action': id, 'Content-Type': 'text/plain;charset=UTF-8', cookie, Accept: 'text/x-component' },
    body: JSON.stringify([arg]),
  });
  return { status: res.status, text: await res.text() };
}

// 1) Login
const login = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'demo-token', callbackUrl: '/dashboard/member' }),
});
setCookie(login);
console.log('Login:', login.status, '| cookie:', !!cookie);
if (!cookie) process.exit(1);

// 2) Buat proyek
const proyek = {
  judul: 'PERAN MOTIVASI KERJA DALAM MEMEDIASI PENGARUH KOMPENSASI DAN EFIKASI DIRI TERHADAP KINERJA PEGAWAI DINAS PENDIDIKAN KABUPATEN OGAN KOMERING ILIR',
  jenis: 'Tesis', jenjang: 'S2', metode: 'Kuantitatif', tahap: 'penuh', strukturBaku: true,
  nama: 'M. ERIANSYAH', nim: '255541030',
  kampus: 'UNIVERSITAS TRIDINANTI', jur: 'MAGISTER MANAJEMEN', fak: 'FAKULTAS EKONOMI DAN BISNIS',
  gayaSitasi: 'APA 7th', tahun: '2022', referensiDari: 'all', bahasa: 'id', dataAwal: '',
  variabel: '', logo: '', artikel: [],
};
const r1 = await action(A_BUAT, '/dashboard/member/proyek-baru', proyek);
const m = r1.text.match(/"proyekId":"([^"]+)"/);
const proyekId = m ? m[1] : null;
console.log('Buat proyek: HTTP', r1.status, '| proyekId:', proyekId);
if (!proyekId) { console.log('Respons:', r1.text.slice(0, 800)); process.exit(1); }

// 3) Generate Bab I–V
for (let bab = 1; bab <= 5; bab++) {
  const r = await action(A_GEN_BAB, `/dashboard/member/studio/${proyekId}`, { proyekId, bab, arahan: '' });
  const ok = /"ok":true/.test(r.text);
  const err = (r.text.match(/"error":"([^"]+)"/) || [])[1];
  const biaya = (r.text.match(/"biaya":(\d+)/) || [])[1];
  const jumlah = (r.text.match(/"jumlah":(\d+)/) || [])[1];
  console.log(`Generate Bab ${bab}: HTTP ${r.status} ${ok ? `✓ ${jumlah} sub-bab · biaya ${biaya} kredit` : '✗ ' + (err || r.text.slice(0, 200))}`);
}

console.log('\nBuka: ' + BASE + '/dashboard/member/studio/' + proyekId);
