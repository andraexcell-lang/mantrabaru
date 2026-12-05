'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ajukanPencairanAffiliateAction } from '@/server/actions/billing';
import { toast } from '@/components/Toaster';
import { rp } from '@/lib/ui';

export default function AffiliateClient({ data }) {
  const [jumlah, setJumlah] = useState('');
  const [metode, setMetode] = useState('transfer');
  const [muat, setMuat] = useState(false);
  const router = useRouter();
  const [disalin, setDisalin] = useState(false);
  const tautan = typeof window !== 'undefined' ? `${window.location.origin}/daftar?ref=${data.kode}` : `/daftar?ref=${data.kode}`;

  async function salin() {
    try { await navigator.clipboard.writeText(tautan); setDisalin(true); toast('Tautan referral disalin.', 'ok'); setTimeout(() => setDisalin(false), 2000); }
    catch { toast('Gagal menyalin. Salin manual dari kolom.', 'error'); }
  }

  async function cairkan(e) {
    e.preventDefault();
    setMuat(true);
    const r = await ajukanPencairanAffiliateAction({ jumlah: Number(jumlah), metode });
    setMuat(false);
    toast(r.ok ? r.pesan : r.error, r.ok ? 'ok' : 'error');
    if (r.ok) { setJumlah(''); router.refresh(); }
  }

  return (
    <div className="space-y-4">
      <div className="card-pad">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Kode referral Anda</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-xl border border-line bg-surface px-4 py-2 font-mono text-lg font-bold tracking-widest">{data.kode}</span>
          <button className="btn-ghost btn-sm" onClick={salin}>{disalin ? '✓ Tersalin' : 'Salin tautan'}</button>
        </div>
        <div className="mt-2 overflow-auto rounded-lg bg-slate-50 p-2 text-[11px] dark:bg-slate-900">{tautan}</div>
        <p className="muted mt-2 text-xs">Komisi {data.persen}% dari setiap pembelian yang memakai kode Anda. Berlaku 12 bulan sejak klik.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-4">
        {[['Klik tautan', data.klik], ['Pendaftar', data.pendaftar], ['Komisi', rp(data.komisi)], ['Saldo', rp(data.saldo)]].map(([l, v]) => (
          <div key={l} className="card p-4"><p className="muted text-xs">{l}</p><p className="h-title mt-1 text-xl">{v}</p></div>
        ))}
      </div>

      <form onSubmit={cairkan} className="card-pad space-y-3">
        <h2 className="h-title text-base">Ajukan pencairan</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="label">Jumlah (min. Rp 50.000)</label>
            <input className="field" type="number" min={50000} max={data.saldo} value={jumlah} onChange={(e) => setJumlah(e.target.value)} placeholder="50000" />
          </div>
          <div>
            <label className="label">Metode</label>
            <select className="field" value={metode} onChange={(e) => setMetode(e.target.value)}>
              <option value="transfer">Transfer bank</option><option value="ewallet">E-wallet</option><option value="qris">QRIS</option>
            </select>
          </div>
        </div>
        <button className="btn-primary btn-sm" disabled={muat}>{muat ? 'Mengajukan…' : 'Ajukan pencairan'}</button>
        <p className="muted text-xs">Diproses 3–7 hari kerja. Saldo dicairkan: {rp(data.dicairkan)}.</p>
      </form>
    </div>
  );
}