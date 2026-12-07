// UJI JALUR BERBAYAR PENUH (akun non-admin):
// login -> Proyek Baru -> Studio -> generate Bab I -> pastikan kredit terpotong 6.
// Pakai: node scripts/uji-jalur-berbayar.mjs
import { readFileSync } from 'node:fs';
import { idAksi } from './lib-aksi.mjs';
const BASE = process.env.BASE || 'http://localhost:3000';
const EMAIL = process.env.EMAIL || 'dedibusro5@gmail.com';
const PASS = process.env.PASS || '321penelitianku';

// ID server action dibaca dari hasil build (berubah tiap build) — lihat scripts/lib-aksi.mjs
const A_BUAT = idAksi('buatProyekAction');
const A_GEN_BAB = idAksi('generateBabAction');

let cookie = '';
function setCookie(res) {
  for (const c of (res.headers.getSetCookie?.() || [])) {
    const kv = c.split(';')[0];
    if (kv.includes('session-token')) cookie = kv;
  }
}
async function action(id, url, arg) {
  const res = await fetch(BASE + url, {
    method: 'POST', redirect: 'manual',
    headers: { 'Next-Action': id, 'Content-Type': 'text/plain;charset=UTF-8', cookie, Accept: 'text/x-component' },
    body: JSON.stringify([arg]),
  });
  return { status: res.status, text: await res.text() };
}
const db = () => JSON.parse(readFileSync('.data/db.json', 'utf8'));
const uid = db().users.find((u) => u.email === EMAIL).id;
const saldo = () => db().kredit[uid]?.saldo;

// 1) Login
const login = await fetch(BASE + '/api/auth/signin/credentials', {
  method: 'POST', redirect: 'manual',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: EMAIL, password: PASS, 'cf-turnstile-response': 'demo-token', callbackUrl: '/dashboard/member' }),
});
setCookie(login);
console.log('1. Login', EMAIL, '->', login.status, '| cookie:', !!cookie);
if (!cookie) process.exit(1);

const saldoAwal = saldo();
console.log('   Saldo awal:', saldoAwal);

// 2) Proyek Baru
const proyek = {
  judul: 'PENGARUH KOMPETENSI DAN MOTIVASI KERJA TERHADAP KINERJA PEGAWAI DINAS PERHUBUNGAN KABUPATEN PALI',
  jenis: 'Tesis', jenjang: 'S2', metode: 'Kuantitatif', tahap: 'penuh', strukturBaku: true,
  nama: 'UJI BERBAYAR', nim: '250000001', kampus: 'UNIVERSITAS TRIDINANTI',
  jur: 'MAGISTER MANAJEMEN', fak: 'FAKULTAS EKONOMI DAN BISNIS',
  gayaSitasi: 'APA 7th', tahun: '2022', referensiDari: 'all', bahasa: 'id', dataAwal: '', variabel: '', logo: '', artikel: [],
};
const r1 = await action(A_BUAT, '/dashboard/member/proyek-baru', proyek);
const proyekId = (r1.text.match(/"proyekId":"([^"]+)"/) || [])[1];
console.log('2. Buat proyek ->', r1.status, '| proyekId:', proyekId);
if (!proyekId) { console.log('   Respons:', r1.text.slice(0, 600)); process.exit(1); }
console.log('   Saldo setelah buat proyek (harus tetap):', saldo());

// 3) Generate Bab I (Studio)
const r2 = await action(A_GEN_BAB, `/dashboard/member/studio/${proyekId}`, { proyekId, bab: 1, arahan: '' });
const ok = /"ok":true/.test(r2.text);
const err = (r2.text.match(/"error":"([^"]+)"/) || [])[1];
const biaya = (r2.text.match(/"biaya":(\d+)/) || [])[1];
const jumlah = (r2.text.match(/"jumlah":(\d+)/) || [])[1];
console.log('3. Generate Bab I ->', r2.status, ok ? `✓ ${jumlah} sub-bab · biaya ${biaya} kredit` : '✗ ' + (err || r2.text.slice(0, 300)));

const saldoAkhir = saldo();
const delta = saldoAwal - saldoAkhir;
console.log('4. Saldo akhir:', saldoAkhir, '| terpotong:', delta, delta === 6 ? '✓ (6 kredit)' : '✗');

// 5) Ledger terakhir
const led = db().ledger.filter((l) => l.userId === uid).slice(0, 3);
console.log('5. Ledger terakhir:');
led.forEach((l) => console.log(`   ${l.jenis} ${l.delta} — ${l.ket}`));

console.log('\n' + (ok && delta === 6 ? 'HASIL: LULUS — jalur berbayar memotong 6 kredit per bab.' : 'HASIL: PERIKSA LAGI.'));
console.log('Buka: ' + BASE + '/dashboard/member/studio/' + proyekId);
