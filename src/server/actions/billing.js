'use server';
import { revalidatePath } from 'next/cache';
import QRCode from 'qrcode';
import { getDb, saveDb, now, uid } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { PAKET, TOPUP } from '@/lib/seed/paket';
import { tambahKredit } from '@/lib/kredit';

function nomorOrder() {
  const d = new Date();
  return `MR-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function createQrisCheckoutAction({ paketId = '', topupId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const paket = PAKET[paketId];
  const topup = TOPUP.find((t) => t.id === topupId);
  if (!paket && !topup) return { ok: false, error: 'Paket tidak ditemukan.' };
  const nominal = paket ? paket.harga : topup.harga;
  const kodeUnik = Math.floor(100 + Math.random() * 899);
  const total = nominal + kodeUnik;
  const orderId = nomorOrder();

  const payload = `00020101021226${('MANTRA RISET').length.toString().padStart(2, '0')}MANTRA RISET520458165303360540${total}5802ID5914MANTRA RISET6007YOGYAKA6304`;
  const qr = await QRCode.toDataURL(payload, { margin: 1, width: 420, color: { dark: '#0F172A', light: '#FFFFFF' } });

  const trx = {
    id: uid('trx'), orderId, userId: user.id,
    paketId: paket?.id || null, topupId: topup?.id || null,
    nominal: total, nominalDasar: nominal, kodeUnik, metode: 'qris', status: 'menunggu',
    qr, kadaluarsa: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
    at: now(), detail: paket ? `${paket.nama} ${paket.durasi}` : topup.nama,
    kredit: paket ? paket.kredit + paket.bonus : topup.kredit,
  };
  db.transaksi.unshift(trx);
  saveDb();
  revalidatePath('/dashboard/member/billing');
  return { ok: true, transaksi: trx };
}

export async function getQrisStatusAction({ orderId = '', simulate = false } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const trx = db.transaksi.find((t) => t.orderId === orderId && t.userId === user.id);
  if (!trx) return { ok: false, error: 'Transaksi tidak ditemukan.' };
  if (trx.status === 'menunggu' && (simulate || Date.now() > new Date(trx.kadaluarsa).getTime() + 1000 * 60 * 60)) {
    // Simulasi callback gateway: aktivasi otomatis
    trx.status = 'berhasil';
    trx.dibayar = now();
    const paket = PAKET[trx.paketId];
    if (paket) {
      db.langganan[user.id] = {
        paketId: paket.id, nama: paket.nama, aktif: true, mulai: now(),
        sampai: new Date(Date.now() + paket.bulan * 30 * 86400000).toISOString(),
        perpanjanganOtomatis: false, hariBonus: 15,
      };
      tambahKredit(user.id, paket.kredit + paket.bonus, `Pembelian ${paket.nama} ${paket.durasi}`);
    } else if (trx.topupId) {
      const t = TOPUP.find((x) => x.id === trx.topupId);
      if (t.kredit) tambahKredit(user.id, t.kredit, t.nama);
      const l = db.langganan[user.id];
      if (l) l.sampai = new Date(new Date(l.sampai).getTime() + (t.hari || 0) * 86400000).toISOString();
    }
    saveDb();
    revalidatePath('/dashboard/member/billing');
    revalidatePath('/dashboard/member/kredit');
  }
  return { ok: true, status: trx.status, orderId: trx.orderId, nominal: trx.nominal, kadaluarsa: trx.kadaluarsa };
}

export async function batalkanTransaksiAction({ orderId = '' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const trx = db.transaksi.find((t) => t.orderId === orderId && t.userId === user.id);
  if (!trx) return { ok: false, error: 'Transaksi tidak ditemukan.' };
  if (trx.status !== 'menunggu') return { ok: false, error: 'Transaksi tidak dapat dibatalkan.' };
  trx.status = 'dibatalkan';
  saveDb();
  revalidatePath('/dashboard/member/billing');
  return { ok: true };
}

export async function ajukanPencairanAffiliateAction({ jumlah = 0, metode = 'transfer' } = {}) {
  const user = await getCurrentUser();
  if (!user) return { ok: false, error: 'Belum masuk.' };
  const db = getDb();
  const a = db.affiliate[user.id];
  if (!a) return { ok: false, error: 'Akun affiliate belum aktif.' };
  const n = Number(jumlah) || 0;
  if (n < 50000) return { ok: false, error: 'Minimal pencairan Rp 50.000.' };
  if (n > a.saldo) return { ok: false, error: `Saldo komisi Anda Rp ${a.saldo.toLocaleString('id-ID')}.` };
  a.saldo -= n;
  a.dicairkan += n;
  db.pencairan = db.pencairan || [];
  db.pencairan.unshift({ id: uid('pc'), userId: user.id, jumlah: n, metode, status: 'diproses', at: now() });
  saveDb();
  revalidatePath('/dashboard/member/affiliate');
  return { ok: true, pesan: `Pengajuan Rp ${n.toLocaleString('id-ID')} diproses 3–7 hari kerja.` };
}