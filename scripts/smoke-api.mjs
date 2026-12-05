// Uji endpoint POST/PUT/DELETE (jalur tulis) dengan sesi terautentikasi.
const BASE = process.env.BASE || 'http://localhost:3000';

const body = new URLSearchParams({ email: 'dedibusro5@gmail.com', password: '321penelitianku', 'cf-turnstile-response': 'turnstile-uji-otomatis' }).toString();
const l = await fetch(BASE + '/api/auth/callback/credentials', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body, redirect: 'manual' });
const cookie = (l.headers.getSetCookie() || []).map((c) => c.split(';')[0]).join('; ');

let gagal = 0;
async function uji(nama, p, { method = 'POST', json, form, auth = true, harap = 200, periksa } = {}) {
  const headers = {};
  if (auth) headers.cookie = cookie;
  let isi;
  if (json !== undefined) { headers['content-type'] = 'application/json'; isi = JSON.stringify(json); }
  if (form) { headers['content-type'] = 'application/x-www-form-urlencoded'; isi = new URLSearchParams(form).toString(); }
  const r = await fetch(BASE + p, { method, headers, body: isi });
  const teks = await r.text();
  let data = null;
  try { data = JSON.parse(teks); } catch (e) {}
  const ok = r.status === harap && (!periksa || periksa(data, r));
  if (!ok) gagal++;
  console.log(`${ok ? 'OK  ' : 'GAGAL'} ${method} ${p} → HTTP ${r.status} ${teks.slice(0, 140)}`);
  return data;
}

await uji('kirim pesan grup', '/api/komunitas/pesan', { json: { grupId: 'g-umum', teks: 'Uji otomatis: apakah grup ini aktif?' }, periksa: (d) => d.ok && d.pesan?.teks });
await uji('polling pesan grup', '/api/komunitas/pesan?grupId=g-umum', { method: 'GET', periksa: (d) => Array.isArray(d.pesan) });
await uji('denyut presence', '/api/komunitas/denyut', { json: {}, periksa: (d) => typeof d.online === 'number' });
await uji('kirim DM', '/api/komunitas/dm', { json: { ke: 'u-dedi', teks: 'Halo, ini uji DM.' } });
await uji('ambil DM', '/api/komunitas/dm', { method: 'GET' });
await uji('simpan pengaturan push', '/api/push/pengaturan', { json: { turnitin: true, kredit: true, proyek: false, promo: false } });
await uji('daftar langganan push', '/api/push/langganan', { json: { endpoint: 'https://example.test/push/uji', keys: { p256dh: 'x', auth: 'y' } } });
await uji('kunci publik push', '/api/push/kunci', { method: 'GET', periksa: (d) => d.kunci || d.publicKey });
await uji('verifikasi referensi', '/api/verifikasi-referensi', { json: { kalimat: 'Literasi digital berpengaruh positif terhadap kinerja guru.', referensi: 'Anwar, M. (2023). Digital literacy and teacher performance. Jurnal Manajemen Pendidikan, 15(2), 101-118. https://doi.org/10.1234/jmp.v15i2.101' } });
await uji('pairing perangkat', '/api/v1/pair', { json: {}, auth: false, periksa: (d) => d.userCode && d.deviceCode });
await uji('meta track', '/api/meta/track', { json: { event: 'Lead', value: 0 }, auth: false });
await uji('log klien', '/api/log-klien', { json: { pesan: 'Uji otomatis', halaman: '/uji' }, auth: false });
await uji('aktivitas paket', '/api/aktivitas-paket', { method: 'GET' });
await uji('harga paket', '/api/harga-paket', { method: 'GET' });
await uji('versi', '/api/versi', { method: 'GET' });
await uji('signout', '/api/signout', { method: 'POST', json: {} });

console.log(gagal ? `\n${gagal} endpoint gagal` : '\nSemua endpoint tulis lulus');
process.exitCode = gagal ? 1 : 0;