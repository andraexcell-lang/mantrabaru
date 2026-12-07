'use server';
// Aksi PANEL ADMIN replika. Semua aksi WAJIB sesi role 'admin'.
// Dipanggil langsung dari <form action={...}> di Server Components; setelah
// mengubah db, revalidatePath memicu render ulang halaman admin terkait.
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { PAKET } from '@/lib/seed/paket';

const HALAMAN = [
  '/dashboard/admin',
  '/dashboard/admin/pengguna',
  '/dashboard/admin/proyek',
  '/dashboard/admin/transaksi',
  '/dashboard/admin/kredit',
  '/dashboard/admin/langganan',
  '/dashboard/admin/voucher',
  '/dashboard/admin/institusi',
  '/dashboard/admin/komunitas',
  '/dashboard/admin/afiliasi',
  '/dashboard/admin/pengaturan',
];

async function wajibAdmin() {
  const user = await getCurrentUser();
  if (!user) redirect('/login?callbackUrl=/dashboard/admin');
  if (user.role !== 'admin') redirect('/dashboard/member');
  return user;
}

function segarkan() {
  for (const p of HALAMAN) revalidatePath(p);
}

const teks = (fd, k, d = '') => String(fd.get(k) ?? d).trim();
const bulat = (fd, k, d = 0) => {
  const n = Number(fd.get(k));
  return Number.isFinite(n) ? Math.trunc(n) : d;
};

// ---------- PENGGUNA ----------
export async function adminUbahRole(fd) {
  await wajibAdmin();
  const db = getDb();
  const userId = teks(fd, 'userId');
  const role = teks(fd, 'role') === 'admin' ? 'admin' : 'user';
  const u = (db.users || []).find((x) => x.id === userId);
  if (u) {
    u.role = role;
    saveDb();
  }
  segarkan();
}

export async function adminSetKredit(fd) {
  await wajibAdmin();
  const db = getDb();
  const userId = teks(fd, 'userId');
  const saldoBaru = Math.max(0, bulat(fd, 'saldo'));
  if (!(db.users || []).some((u) => u.id === userId)) return segarkan();
  const k = db.kredit[userId] || { total: 0, saldo: 0, terpakai: 0 };
  const delta = saldoBaru - k.saldo;
  k.saldo = saldoBaru;
  k.total = Math.max(k.total, saldoBaru + (k.terpakai || 0));
  db.kredit[userId] = k;
  db.ledger.unshift({
    id: uid('l'),
    userId,
    delta,
    jenis: 'kredit_masuk',
    ket: `Penyesuaian saldo oleh admin (${delta >= 0 ? '+' : ''}${delta})`,
    at: now(),
  });
  saveDb();
  segarkan();
}

export async function adminHapusUser(fd) {
  const admin = await wajibAdmin();
  const db = getDb();
  const userId = teks(fd, 'userId');
  if (!userId || userId === admin.id) return segarkan(); // jangan hapus diri sendiri
  db.users = (db.users || []).filter((u) => u.id !== userId);
  if (db.kredit) delete db.kredit[userId];
  if (db.langganan) delete db.langganan[userId];
  if (db.affiliate) delete db.affiliate[userId];
  if (db.pushSetting) delete db.pushSetting[userId];
  db.sessions = Object.fromEntries(Object.entries(db.sessions || {}).filter(([, s]) => s.userId !== userId));
  db.proyek = (db.proyek || []).filter((p) => p.userId !== userId);
  db.apiKeys = (db.apiKeys || []).filter((k) => k.userId !== userId);
  db.ledger = (db.ledger || []).filter((l) => l.userId !== userId);
  saveDb();
  segarkan();
}

// ---------- PROYEK ----------
export async function adminHapusProyek(fd) {
  await wajibAdmin();
  const db = getDb();
  const id = teks(fd, 'id');
  db.proyek = (db.proyek || []).filter((p) => p.id !== id);
  saveDb();
  segarkan();
}

// ---------- TRANSAKSI ----------
const STATUS_TRX = ['berhasil', 'menunggu', 'gagal', 'refund'];
export async function adminUbahTransaksi(fd) {
  await wajibAdmin();
  const db = getDb();
  const id = teks(fd, 'id');
  const status = teks(fd, 'status');
  const t = (db.transaksi || []).find((x) => x.id === id);
  if (t && STATUS_TRX.includes(status)) {
    t.status = status;
    saveDb();
  }
  segarkan();
}

// ---------- VOUCHER ----------
export async function adminTambahVoucher(fd) {
  await wajibAdmin();
  const db = getDb();
  db.voucher = db.voucher || [];
  const kode = teks(fd, 'kode').toUpperCase().replace(/\s+/g, '');
  const persen = Math.min(100, Math.max(1, bulat(fd, 'persen', 10)));
  const maksPakai = Math.max(0, bulat(fd, 'maksPakai', 0));
  if (!kode) return segarkan();
  if (db.voucher.some((v) => v.kode === kode)) return segarkan();
  db.voucher.unshift({ id: uid('vc'), kode, persen, maksPakai, terpakai: 0, aktif: true, dibuat: now() });
  saveDb();
  segarkan();
}

export async function adminHapusVoucher(fd) {
  await wajibAdmin();
  const db = getDb();
  const id = teks(fd, 'id');
  db.voucher = (db.voucher || []).filter((v) => v.id !== id);
  saveDb();
  segarkan();
}

// ---------- LANGGANAN ----------
export async function adminUbahLangganan(fd) {
  await wajibAdmin();
  const db = getDb();
  const userId = teks(fd, 'userId');
  if (!(db.users || []).some((u) => u.id === userId)) return segarkan();
  const paketId = teks(fd, 'paketId');
  const aktif = teks(fd, 'aktif') === 'on' || teks(fd, 'aktif') === '1';
  const sampai = teks(fd, 'sampai');
  const p = PAKET[paketId];
  const lama = db.langganan[userId] || {};
  db.langganan[userId] = {
    ...lama,
    paketId,
    nama: paketId === 'admin' ? 'Admin — tanpa batas' : p ? p.nama : lama.nama || 'Paket',
    aktif,
    sampai: sampai ? new Date(sampai + 'T23:59:59.000Z').toISOString() : lama.sampai || null,
    perpanjanganOtomatis: lama.perpanjanganOtomatis || false,
    hariBonus: lama.hariBonus || 0,
  };
  saveDb();
  segarkan();
}

// ---------- INSTITUSI ----------
export async function adminVerifikasiInstitusi(fd) {
  await wajibAdmin();
  const db = getDb();
  db.institusiVerifikasi = db.institusiVerifikasi || {};
  const nama = teks(fd, 'nama');
  if (!nama) return segarkan();
  db.institusiVerifikasi[nama] = !db.institusiVerifikasi[nama];
  saveDb();
  segarkan();
}

// ---------- KOMUNITAS ----------
export async function adminHapusPesan(fd) {
  await wajibAdmin();
  const db = getDb();
  const id = teks(fd, 'id');
  if (db.komunitas) db.komunitas.pesan = (db.komunitas.pesan || []).filter((m) => m.id !== id);
  saveDb();
  segarkan();
}

// ---------- AFILIASI ----------
export async function adminCairkanAfiliasi(fd) {
  await wajibAdmin();
  const db = getDb();
  const userId = teks(fd, 'userId');
  const a = db.affiliate?.[userId];
  if (!a) return segarkan();
  const diminta = bulat(fd, 'nominal');
  const nominal = Math.max(0, Math.min(a.saldo || 0, diminta || a.saldo || 0));
  a.saldo = (a.saldo || 0) - nominal;
  a.dicairkan = (a.dicairkan || 0) + nominal;
  saveDb();
  segarkan();
}

// ---------- PENGATURAN / INFO UPDATE ----------
export async function adminSimpanInfo(fd) {
  await wajibAdmin();
  const db = getDb();
  const lama = db.infoUpdate || {};
  db.infoUpdate = {
    ...lama,
    aktif: teks(fd, 'aktif') === 'on' || teks(fd, 'aktif') === '1',
    judul: teks(fd, 'judul', lama.judul || ''),
    pesan: String(fd.get('pesan') ?? lama.pesan ?? ''),
    videoUrl: teks(fd, 'videoUrl', lama.videoUrl || ''),
    versi: teks(fd, 'versi', lama.versi || String(Date.now())),
  };
  saveDb();
  segarkan();
}