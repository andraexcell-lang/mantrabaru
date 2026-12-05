// Uji halaman Studio detail (halaman yang direplikasi dari studio/[id])
const BASE = process.env.BASE || 'http://localhost:3000';
const PID = process.env.PID || '09dbb143-751e-4d62-a514-618c1f349816';
let cookie = '';
async function req(p, { method = 'GET', body, json = false } = {}) {
  const headers = {};
  if (cookie) headers.cookie = cookie;
  if (json) headers['content-type'] = 'application/json';
  if (body && !json) headers['content-type'] = 'application/x-www-form-urlencoded';
  const res = await fetch(BASE + p, { method, headers, body, redirect: 'manual' });
  for (const c of res.headers.getSetCookie?.() || []) {
    const [pair] = c.split(';'); const [k, v] = pair.split('=');
    if (k.includes('session-token') && v) cookie = `${k}=${v}`;
  }
  return { status: res.status, teks: await res.text() };
}
const body = new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis' }).toString();
const lg = await req('/api/auth/callback/credentials', { method: 'POST', body });
console.log('login:', lg.status, cookie ? 'cookie ok' : 'TANPA COOKIE');
const r = await req('/dashboard/member/studio/' + PID);
console.log('/dashboard/member/studio/[id]:', r.status);
const tanda = ['Daftar Pustaka', 'Unggah Artikel Sendiri', 'Tambah Sitasi', 'Generate Ulang Bab', 'Tinjau Hasil', 'Setelan Naskah', 'Perkaya', 'Ringkas', 'Studi terdahulu', 'Lab Revisi', 'Unduh Word', 'Mode Word', 'Cek Plagiasi', 'Prediksi Soal Sidang', 'Sesuaikan Skripsi', 'Disclaimer'];
for (const t of tanda) console.log((r.teks.includes(t) ? 'OK   ' : 'GAGAL') + ' memuat "' + t + '"');
console.log('panjang HTML:', r.teks.length);
