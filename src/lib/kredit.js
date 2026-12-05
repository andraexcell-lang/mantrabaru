import { getDb, saveDb, uid, now } from './db.js';

// Akun admin: bebas langganan & bebas kredit (tidak pernah ditolak gerbang).
export function isAdmin(userId) {
  const db = getDb();
  return (db.users || []).some((u) => u.id === userId && u.role === 'admin');
}

export const TAK_TERBATAS = 999999;

export function saldo(userId) {
  const db = getDb();
  if (isAdmin(userId)) return TAK_TERBATAS;
  return db.kredit[userId]?.saldo ?? 0;
}

export function ringkasanKredit(userId) {
  const db = getDb();
  if (isAdmin(userId)) return { total: TAK_TERBATAS, saldo: TAK_TERBATAS, terpakai: 0, admin: true };
  return db.kredit[userId] || { total: 0, saldo: 0, terpakai: 0 };
}

export function tambahKredit(userId, jumlah, ket) {
  const db = getDb();
  if (!db.kredit[userId]) db.kredit[userId] = { total: 0, saldo: 0, terpakai: 0 };
  db.kredit[userId].total += jumlah;
  db.kredit[userId].saldo += jumlah;
  db.ledger.unshift({ id: uid('l'), userId, delta: jumlah, jenis: 'kredit_masuk', ket, at: now() });
  saveDb();
  return db.kredit[userId];
}

export function potongKredit(userId, jumlah, ket) {
  const db = getDb();
  if (isAdmin(userId)) {
    // admin: pemakaian tetap dicatat di riwayat, tetapi saldo tidak pernah berkurang
    db.ledger.unshift({ id: uid('l'), userId, delta: 0, jenis: 'kredit_keluar', ket: `${ket} (admin — bebas kredit)`, at: now() });
    saveDb();
    return ringkasanKredit(userId);
  }
  const k = db.kredit[userId] || { total: 0, saldo: 0, terpakai: 0 };
  if (k.saldo < jumlah) {
    const err = new Error(`Kredit tidak cukup. Dibutuhkan ${jumlah} kredit, saldo Anda ${k.saldo}.`);
    err.code = 'KREDIT_KURANG';
    throw err;
  }
  k.saldo -= jumlah;
  k.terpakai += jumlah;
  db.kredit[userId] = k;
  db.ledger.unshift({ id: uid('l'), userId, delta: -jumlah, jenis: 'kredit_keluar', ket, at: now() });
  saveDb();
  return k;
}

export function refund(userId, jumlah, ket) {
  const db = getDb();
  const k = db.kredit[userId] || { total: 0, saldo: 0, terpakai: 0 };
  k.saldo += jumlah;
  k.terpakai = Math.max(0, k.terpakai - jumlah);
  db.kredit[userId] = k;
  db.ledger.unshift({ id: uid('l'), userId, delta: jumlah, jenis: 'refund', ket, at: now() });
  saveDb();
  return k;
}

export function riwayat(userId, limit = 50) {
  return getDb().ledger.filter((l) => l.userId === userId).slice(0, limit);
}

// Model live: kredit dipotong SEKALI per bab (bukan per sub-bab).
export function biayaBab(nomor) {
  return Number(nomor) >= 5 ? 2 : 6;
}

export function perkiraanBiaya(jumlahBab = 5, jenis = 'skripsi') {
  const n = Math.max(1, Number(jumlahBab) || 5);
  let total = 0;
  for (let i = 1; i <= n; i++) total += biayaBab(i);
  return total;
}

// Gerbang langganan: masa aktif berakhir (bukan soal kredit).
export function langgananAktif(userId) {
  const db = getDb();
  if (isAdmin(userId)) {
    return {
      aktif: true,
      bebas: true,
      langganan: { paketId: 'admin', nama: 'Admin — tanpa batas', aktif: true, mulai: now(), sampai: '2099-12-31T00:00:00.000Z', perpanjanganOtomatis: true, hariBonus: 0 },
    };
  }
  const l = db.langganan?.[userId];
  if (!l || !l.aktif) return { aktif: false, alasan: 'Tidak ada paket aktif.' };
  if (l.sampai && new Date(l.sampai).getTime() < Date.now()) {
    return { aktif: false, alasan: 'Masa aktifmu sudah berakhir.', langganan: l };
  }
  return { aktif: true, langganan: l };
}