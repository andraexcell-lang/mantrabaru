import BillingLive from '@/components/BillingLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Billing' };

// Riwayat Transaksi dipatok ke capture live (dashboard__member__billing):
// 1 transaksi pending (Rp 15.236) + 3 kadaluarsa (Rp 29.390/29.312/29.807) pada
// 7 Desember 2026, plus transaksi lama "bulanan" Rp 159.903 (5 Oktober 2026).
const TRANSAKSI_DEMO = [
  { id: 'trx-live-1', userId: 'u-dedi', nominal: 15236, metode: 'qris', at: '2026-12-07', status: 'menunggu', paketId: null },
  { id: 'trx-live-2', userId: 'u-dedi', nominal: 29390, metode: 'qris', at: '2026-12-07', status: 'kadaluarsa', paketId: null },
  { id: 'trx-live-3', userId: 'u-dedi', nominal: 29312, metode: 'qris', at: '2026-12-07', status: 'kadaluarsa', paketId: null },
  { id: 'trx-live-4', userId: 'u-dedi', nominal: 29807, metode: 'qris', at: '2026-12-07', status: 'kadaluarsa', paketId: null },
  { id: 'trx-live-5', userId: 'u-dedi', nominal: 159903, metode: 'qris', at: '2026-10-05', status: 'berhasil', paketId: 'profesor_bulanan' },
];

export default async function BillingPage() {
  return (
    <BillingLive
      namaPlan="Profesor"
      durasiPaket="bulanan"
      aktif={true}
      transaksi={TRANSAKSI_DEMO}
      kredit={{ total: 160, saldo: 3 }}
      berlakuHingga="19 November 2026"
      kedaluwarsa={true}
    />
  );
}
