import PageHero from '@/components/PageHero';
import { KONTAK } from '@/lib/seed/konten.js';

export const metadata = { title: 'WhatsApp Admin' };

export default function WaAdminPage() {
  const wa = KONTAK.wa.replace(/[^0-9]/g, '');
  return (
    <>
      <PageHero eyebrow="Dukungan" judul="Hubungi admin via WhatsApp" desc="Untuk pertanyaan cepat soal pembayaran, aktivasi, atau kendala teknis." />
      <div className="container-x max-w-xl py-12">
        <div className="card-pad space-y-4">
          <p className="text-sm">Nomor admin: <strong>{KONTAK.wa}</strong></p>
          <p className="muted text-sm">{KONTAK.jam}. Untuk refund, sertakan ID transaksi (mis. MR-20261005-8841).</p>
          <a className="btn-primary w-full" href={`https://wa.me/${wa}?text=${encodeURIComponent('Halo admin Mantra Riset, saya butuh bantuan.')}`} target="_blank" rel="noreferrer">
            Buka WhatsApp
          </a>
          <a className="btn-ghost w-full" href={`mailto:${KONTAK.email}`}>Kirim email</a>
        </div>
      </div>
    </>
  );
}
