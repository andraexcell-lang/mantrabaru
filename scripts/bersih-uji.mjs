// Bersihkan data UJI dari .data/db.json agar uji cek-halaman tetap identik.
//
// Latar: uji jalur berbayar / proyek baru MEMBUAT proyek sungguhan. Store menyimpan
// proyek baru di depan daftar, sehingga halaman dinamis /dashboard/member/dosen-ai
// (menampilkan judul proyek milik pengguna) berubah dan cek-halaman jadi BEDA.
//
// Skrip ini menghapus proyek yang DIBUAT PADA/SEJAK tanggal tertentu (default: hari ini)
// hanya untuk akun uji, lalu mengingatkan restart server (db di-cache di globalThis).
//
// Pakai: node scripts/bersih-uji.mjs [YYYY-MM-DD]
import { readFileSync, writeFileSync } from 'node:fs';

const AKAR = '.data/db.json';
const AKUN_UJI = ['dedibusro5@gmail.com', 'andraexcell@gmail.com'];
const sejak = (process.argv[2] || new Date().toISOString().slice(0, 10)).slice(0, 10);

const db = JSON.parse(readFileSync(AKAR, 'utf8'));
const idUji = new Set((db.users || []).filter((u) => AKUN_UJI.includes(u.email)).map((u) => u.id));
const tanggal = (p) => String(p.dibuat || p.createdAt || '').slice(0, 10);

const sebelum = (db.proyek || []).length;
const dihapus = (db.proyek || []).filter((p) => idUji.has(p.userId) && tanggal(p) >= sejak);
db.proyek = (db.proyek || []).filter((p) => !(idUji.has(p.userId) && tanggal(p) >= sejak));

if (!dihapus.length) {
  console.log(`Tidak ada proyek uji (dibuat >= ${sejak}) untuk akun uji. Tidak ada perubahan.`);
} else {
  writeFileSync(AKAR, JSON.stringify(db, null, 2));
  console.log(`Menghapus ${dihapus.length} proyek uji (dibuat >= ${sejak}) dari akun uji:`);
  for (const p of dihapus) {
    const u = db.users.find((x) => x.id === p.userId);
    console.log(`  - [${p.id.slice(0, 8)}] ${u?.email} · ${String(p.judul).slice(0, 60)}`);
  }
  console.log(`Proyek: ${sebelum} -> ${db.proyek.length}`);
}

// Proyek pertama akun uji (dipakai /dashboard/member/dosen-ai) — info cepat
for (const em of AKUN_UJI) {
  const u = db.users.find((x) => x.email === em);
  if (!u) continue;
  const p = db.proyek.find((x) => x.userId === u.id);
  console.log(`  ${em} proyek#1: ${p ? String(p.judul).slice(0, 60) : '(kosong)'}`);
}

console.log('\nJANGAN LUPA restart server (db di-cache di globalThis.__MR_DB):');
console.log('  for /f "tokens=5" %a in (\'netstat -ano ^| findstr :3000 ^| findstr LISTENING\') do taskkill /PID %a /T /F');
console.log('  lalu: npm run start');