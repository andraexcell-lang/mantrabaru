'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

export default function AffiliateLive({ data }) {
  const [af, setAf] = useState(data);
  const [muat, setMuat] = useState(false);

  async function aktifkan() {
    setMuat(true);
    try {
      const r = await fetch('/api/affiliate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ aksi: 'aktifkan' }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal mengaktifkan affiliate.', 'error'); return; }
      setAf(j.data);
      toast('Akun affiliate aktif.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-heading text-brand-dark">Program Affiliate</h1>
          <p className="mt-1 text-muted-fg">Ajak orang lain berlangganan dan dapatkan komisi. Komisi saat ini:{' '}<span className="font-semibold text-brand-dark">10% per transaksi referral</span>.</p>
        </div>

        {af ? (
          <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-6">
            <p className="text-sm font-semibold text-brand-dark">Link referral kamu</p>
            <code className="block break-all rounded-lg border border-line bg-surface px-3 py-2 text-sm">{`https://mantrariset.com/daftar?ref=${af.kode}`}</code>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div><p className="text-xl font-heading text-brand-dark">{af.klik || 0}</p><p className="text-xs text-muted-fg">Klik</p></div>
              <div><p className="text-xl font-heading text-brand-dark">{af.pendaftar || 0}</p><p className="text-xs text-muted-fg">Pendaftar</p></div>
              <div><p className="text-xl font-heading text-brand-dark">Rp {(af.saldo || 0).toLocaleString('id-ID')}</p><p className="text-xs text-muted-fg">Saldo</p></div>
            </div>
          </div>
        ) : (
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="gift" className="size-6" /></span>
            <p className="max-w-sm text-muted-fg">Aktifkan akun affiliate-mu untuk mendapatkan link referral unik.</p>
            <button className={`${BTN} h-11 px-5 py-2`} onClick={aktifkan} disabled={muat}><Ikon nama="gift" className="size-4" />Aktifkan Affiliate</button>
          </div>
        )}
      </div>
    </div>
  );
}
