import Link from 'next/link';
import Ikon from '@/components/Ikon';
import BillingPeninjauanForm from '@/components/BillingPeninjauanForm';
import { KARTU } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Peninjauan Pembayaran' };

export default function PeninjauanPage() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6">
      <div>
        <Link className="inline-flex items-center gap-1 text-sm text-muted-fg hover:text-brand-dark" href="/dashboard/member/billing"><Ikon nama="arrow-left" className="size-4" /> Billing</Link>
        <h1 className="mt-2 font-heading text-2xl text-brand-dark">Peninjauan Pembayaran</h1>
        <p className="mt-1 text-sm text-muted-fg">Ada yang keliru dengan pembayaranmu? Jelaskan di sini, tim kami akan memeriksanya.</p>
      </div>
      <div className={`${KARTU} flex gap-3 p-4 text-sm leading-relaxed text-muted-fg`}>
        <Ikon nama="info" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
        <div className="space-y-1.5">
          <p>Pembayaran paket bersifat final untuk periode berjalan (<Link className="text-brand-blue underline" href="/refund">Kebijakan Refund</Link>,{' '}<Link className="text-brand-blue underline" href="/syarat">S&amp;K bagian 5</Link>). Peninjauan ini untuk kekeliruan: terbayar dua kali, salah membeli paket, sudah bayar tapi paket tidak aktif, atau fitur yang tidak bisa dipakai.</p>
          <p>Kami tinjau paling lambat <b className="text-brand-dark">{2}×24 jam</b>. <b className="text-brand-dark">Paketmu tetap aktif selama ditinjau.</b>{' '}{'Bila pengembalian dana disetujui, paket yang direfund dihentikan dan kreditnya dihapus; kredit yang sudah terpakai mengurangi nominal pengembalian.'}</p>
        </div>
      </div>
      <BillingPeninjauanForm />
    </div>
  );
}
