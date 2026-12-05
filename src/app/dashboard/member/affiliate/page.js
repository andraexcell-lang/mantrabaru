import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import AffiliateClient from '@/components/AffiliateClient';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Affiliate' };

export default async function AffiliatePage() {
  const user = await getCurrentUser();
  const db = getDb();
  const data = db.affiliate?.[user.id] || { kode: '—', klik: 0, pendaftar: 0, komisi: 0, saldo: 0, dicairkan: 0, persen: 10 };
  const pencairan = (db.pencairan || []).filter((p) => p.userId === user.id);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.affiliate.ikon} {TOOLS.affiliate.label}</p>
        <h1 className="h-title mt-1 text-2xl">Program affiliate 10%</h1>
        <p className="muted mt-1 text-sm">Bagikan kode, dapat komisi berulang dari setiap pembelian referral.</p>
      </div>

      <AffiliateClient data={data} />

      <div className="card-pad mt-4">
        <h2 className="h-title text-base">Riwayat pencairan</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {pencairan.map((p) => (
            <li key={p.id} className="flex justify-between border-b border-line pb-1.5">
              <span>{new Date(p.at).toLocaleDateString('id-ID')} · {p.metode}</span>
              <span className="flex items-center gap-2"><span className="font-semibold">Rp {p.jumlah.toLocaleString('id-ID')}</span><span className="badge-gold">{p.status}</span></span>
            </li>
          ))}
          {pencairan.length === 0 && <li className="muted text-xs">Belum ada pencairan.</li>}
        </ul>
      </div>
    </div>
  );
}