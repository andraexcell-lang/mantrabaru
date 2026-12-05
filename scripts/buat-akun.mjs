// Buat / perbarui akun di .data/db.json
// Contoh admin : node scripts/buat-akun.mjs andraexcell@gmail.com 321palembang "Andra Excell" admin
// Contoh biasa : node scripts/buat-akun.mjs nama@gmail.com sandi "Nama" user
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [, , email, password, nama, peran = 'user'] = process.argv;
if (!email || !password) {
  console.log('Pemakaian: node scripts/buat-akun.mjs <email> <password> ["Nama"] [admin|user]');
  process.exit(1);
}

const FILE = path.join(process.cwd(), '.data', 'db.json');
if (!fs.existsSync(FILE)) {
  console.log('Belum ada .data/db.json — jalankan dulu aplikasinya sekali (jalankan.bat) atau reset-data.bat.');
  process.exit(1);
}

const hash = (pw) => crypto.scryptSync(String(pw), 'mantra-riset', 32).toString('hex');
const now = () => new Date().toISOString();
const db = JSON.parse(fs.readFileSync(FILE, 'utf8'));
db.users ||= [];
db.kredit ||= {};
db.ledger ||= [];
db.langganan ||= {};
db.sessions ||= {};

const emailKecil = String(email).toLowerCase().trim();
let user = db.users.find((u) => String(u.email).toLowerCase() === emailKecil);
const baru = !user;
if (baru) {
  user = {
    id: 'u-' + crypto.randomUUID().slice(0, 8),
    nama: nama || emailKecil.split('@')[0],
    panggilan: (nama || emailKecil.split('@')[0]).split(' ')[0],
    email: emailKecil,
    password: hash(password),
    foto: '',
    universitas: '',
    jurusan: '',
    jenjang: 'S1',
    nim: '',
    role: peran,
    onboarding: true,
    createdAt: now(),
    consent: { syarat: true, privasi: true, at: now() },
  };
  db.users.push(user);
} else {
  user.password = hash(password);
  user.role = peran;
  if (nama) { user.nama = nama; user.panggilan = nama.split(' ')[0]; }
}

if (peran === 'admin') {
  db.langganan[user.id] = {
    paketId: 'admin',
    nama: 'Admin — tanpa batas',
    aktif: true,
    mulai: now(),
    sampai: '2099-12-31T00:00:00.000Z',
    perpanjanganOtomatis: true,
    hariBonus: 0,
  };
  db.kredit[user.id] = { total: 999999, saldo: 999999, terpakai: 0 };
  db.ledger.unshift({
    id: 'l-' + crypto.randomUUID().slice(0, 8),
    userId: user.id,
    delta: 0,
    jenis: 'kredit_masuk',
    ket: 'Akun admin diaktifkan — bebas langganan & bebas kredit',
    at: now(),
  });
} else if (!db.kredit[user.id]) {
  db.kredit[user.id] = { total: 0, saldo: 0, terpakai: 0 };
}

// cabut sesi lama supaya login berikutnya memakai kredensial baru
for (const [k, v] of Object.entries(db.sessions)) {
  if (v && v.userId === user.id) delete db.sessions[k];
}

fs.writeFileSync(FILE, JSON.stringify(db, null, 2));
console.log(`${baru ? 'Dibuat' : 'Diperbarui'}: ${user.email} · peran=${user.role} · id=${user.id}`);
if (peran === 'admin') console.log('Langganan: aktif s.d. 2099-12-31 · Kredit: 999999 (tidak pernah dipotong)');