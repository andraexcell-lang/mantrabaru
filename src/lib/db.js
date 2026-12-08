import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PROYEK_AWAL, PERCAKAPAN_AWAL, PEDOMAN_AWAL, PPT_AWAL, CEK_AWAL } from './seed/proyek.js';
import { INFO_UPDATE_DEFAULT } from './seed/info.js';

const DIR = path.join(process.cwd(), '.data');
const FILE = path.join(DIR, 'db.json');

export const uid = (p = '') => p + crypto.randomUUID();
export const now = () => new Date().toISOString();

export function hashPassword(pw, salt = 'mantra-riset') {
  return crypto.scryptSync(String(pw), salt, 32).toString('hex');
}

function initial() {
  const userId = 'u-dedi';
  const seed = {
    users: [{
      id: userId,
      nama: 'Dedi Busro5',
      panggilan: 'Dedi',
      email: 'dedibusro5@gmail.com',
      password: hashPassword('321penelitianku'),
      foto: '',
      universitas: 'Universitas Terbuka',
      jurusan: 'Manajemen',
      jenjang: 'S1',
      nim: '041234567',
      role: 'user',
      onboarding: true,
      createdAt: '2026-09-18T03:21:00.000Z',
      consent: { syarat: true, privasi: true, at: '2026-09-18T03:21:00.000Z' },
    }, {
      id: 'u-admin',
      nama: 'Andra Excell',
      panggilan: 'Andra',
      email: 'andraexcell@gmail.com',
      password: hashPassword('321palembang'),
      foto: '',
      universitas: '',
      jurusan: '',
      jenjang: 'S1',
      nim: '',
      role: 'admin',
      onboarding: true,
      createdAt: '2026-12-05T23:49:00.000Z',
      consent: { syarat: true, privasi: true, at: '2026-12-05T23:49:00.000Z' },
    }],
    sessions: {},
    langganan: {
      [userId]: {
        paketId: 'profesor_bulanan', nama: 'Profesor', aktif: true,
        mulai: '2026-10-19T00:00:00.000Z', sampai: '2026-11-19T00:00:00.000Z',
        perpanjanganOtomatis: false, hariBonus: 15,
      },
      'u-admin': {
        paketId: 'admin', nama: 'Admin — tanpa batas', aktif: true,
        mulai: '2026-12-05T00:00:00.000Z', sampai: '2099-12-31T00:00:00.000Z',
        perpanjanganOtomatis: true, hariBonus: 0,
      },
    },
    kredit: {
      [userId]: { total: 160, saldo: 160, terpakai: 0 },
      'u-admin': { total: 999999, saldo: 999999, terpakai: 0 },
    },
    ledger: [
      { id: 'l1', userId, delta: 160, jenis: 'kredit_masuk', ket: 'Aktivasi Paket Profesor Bulanan (150 + 10 bonus)', at: '2026-10-19T02:11:00.000Z' },
      { id: 'l-admin', userId: 'u-admin', delta: 0, jenis: 'kredit_masuk', ket: 'Akun admin diaktifkan — bebas langganan & bebas kredit', at: '2026-12-05T23:49:00.000Z' },
    ],
    transaksi: [{
      id: 'trx-159903', userId, orderId: 'MR-20261005-8841', paketId: 'profesor_bulanan',
      nominal: 159903, metode: 'qris', status: 'berhasil', at: '2026-10-05T09:14:00.000Z',
      detail: 'Paket Profesor Bulanan + kode unik',
    }],
    proyek: PROYEK_AWAL,
    percakapan: PERCAKAPAN_AWAL,
    komunitas: {
      grup: [
        { id: 'g-umum', nama: 'Diskusi Umum', deskripsi: 'Tanya jawab seputar skripsi & penelitian.', anggota: 1284, warna: '#2563EB' },
        { id: 'g-metode', nama: 'Metodologi Kuantitatif', deskripsi: 'SPSS, SEM, dan uji asumsi.', anggota: 642, warna: '#7C3AED' },
        { id: 'g-kualitatif', nama: 'Penelitian Kualitatif', deskripsi: 'Koding, tema, dan rigor.', anggota: 431, warna: '#059669' },
        { id: 'g-sinta', nama: 'Publikasi SINTA', deskripsi: 'Strategi submit & revisi.', anggota: 388, warna: '#D97706' },
      ],
      pesan: [
        { id: 'm1', grupId: 'g-umum', userId, nama: 'Dedi Busro5', teks: 'Ada yang sudah coba fitur Verifikasi Referensi? Akurat tidak?', at: '2026-12-05T10:02:00.000Z' },
        { id: 'm2', grupId: 'g-umum', userId: 'u-nadia', nama: 'Nadia P.', teks: 'Saya pakai, beberapa kutipan ditandai tidak didukung. Ternyata benar, jurnalnya beda konteks.', at: '2026-12-05T10:07:00.000Z' },
        { id: 'm3', grupId: 'g-umum', userId: 'u-rizky', nama: 'Rizky A.', teks: 'Kalau butuh bantuan Bab IV, mulai dari tabel deskriptif dulu ya.', at: '2026-12-05T10:12:00.000Z' },
        { id: 'm4', grupId: 'g-metode', userId: 'u-bu-retno', nama: 'Bu Retno', teks: 'Jangan lupa uji linearitas kalau pakai regresi sederhana.', at: '2026-12-05T09:41:00.000Z' },
      ],
    },
    pedoman: PEDOMAN_AWAL,
    cekPlagiasi: CEK_AWAL,
    apiKeys: [
      { id: 'ak1', userId, nama: 'Plugin Word', kunci: 'mtr_qTD9NUFC7x2mK8pR4vN1sL6yB3wQ0aZ', dibuat: '2026-10-05T02:40:00.000Z', terakhir: '2026-11-09T13:22:00.000Z' },
      { id: 'ak2', userId, nama: 'Plugin Word', kunci: 'mtr_lSb10QzfA9nD3hJ7tU2cE5rG8kM4pX', dibuat: '2026-10-05T06:02:00.000Z', terakhir: '2026-10-05T08:15:00.000Z' },
      { id: 'ak3', userId, nama: 'Plugin Word', kunci: 'mtr_4z4uK8-N1pQ6yT0vB5mC9dF3hJ7kL2s', dibuat: '2026-10-05T11:31:00.000Z', terakhir: '2026-10-12T09:20:00.000Z' },
    ],
    // Kunci AI tambahan untuk sistem fallback (diisi dari Admin → Mesin AI).
    aiKunci: [],
    affiliate: {
      [userId]: { kode: 'DEDI10', klik: 42, pendaftar: 3, komisi: 47700, saldo: 47700, dicairkan: 0, persen: 10 },
    },
    push: [],
    pushSetting: { [userId]: { chat: true, grup: true, proyek: true, affiliate: true } },
    verifikasi: [],
    pptHistory: PPT_AWAL,
    cobaSesi: [],
    events: [],
    metaEvents: [],
    turnitinAntrean: [],
    pair: {},
    konsultasi: [],
    keluhan: [],
    asistenNilai: [],
    // Info Update (mirror live: InfoUpdateModal) — muncul sekali per `versi` per perangkat.
    infoUpdate: INFO_UPDATE_DEFAULT,
    // Proyek studio yang di live menampilkan modal "Masa langganan berakhir" (gate perpanjangan).
    // Di live pemicunya bersifat per-proyek (terekam 2026-12-05): dua proyek di bawah ini memunculkan
    // modal, dua proyek lain pada akun yang sama tidak. Dipakai DashShell + GerbangLangganan.
    gerbangProyek: ['8ee249b2-1f79-447c-afc6-97d503e85a24', 'c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c'],
    kunjungan: 0,
  };
  return seed;
}

export function getDb() {
  if (!globalThis.__MR_DB) {
    try {
      fs.mkdirSync(DIR, { recursive: true });
      if (fs.existsSync(FILE)) globalThis.__MR_DB = JSON.parse(fs.readFileSync(FILE, 'utf8'));
      else { globalThis.__MR_DB = initial(); fs.writeFileSync(FILE, JSON.stringify(globalThis.__MR_DB, null, 2)); }
    } catch (e) {
      globalThis.__MR_DB = initial();
    }
  }
  return globalThis.__MR_DB;
}

export function saveDb() {
  try {
    fs.mkdirSync(DIR, { recursive: true });
    fs.writeFileSync(FILE, JSON.stringify(globalThis.__MR_DB, null, 2));
  } catch (e) { /* read-only fs: state tetap di memori */ }
  return globalThis.__MR_DB;
}

export function resetDb() {
  globalThis.__MR_DB = initial();
  saveDb();
  return globalThis.__MR_DB;
}