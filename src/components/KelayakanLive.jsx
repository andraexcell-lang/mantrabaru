'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

const KELAS_AREA = 'flex min-h-[80px] w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2.5 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 resize-none text-[15px]';

export default function KelayakanLive() {
  const [judul, setJudul] = useState('');
  const [muat, setMuat] = useState(false);
  const [hasil, setHasil] = useState(null);
  const n = judul.length;

  async function submit(e) {
    e.preventDefault();
    setMuat(true);
    setHasil(null);
    try {
      const r = await fetch('/api/alat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'kelayakan-judul', data: { judul } }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal menjalankan alat.', 'error'); return; }
      setHasil(j.hasil);
      toast('Selesai.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4 sm:p-5">
        <form className="space-y-3" onSubmit={submit}>
          <label htmlFor="judul-kelayakan" className="text-sm font-semibold text-brand-dark">Judul penelitian</label>
          <textarea
            className={KELAS_AREA}
            id="judul-kelayakan"
            maxLength={300}
            rows={3}
            placeholder="Contoh: Pengaruh Literasi Keuangan dan Gaya Hidup terhadap Perilaku Menabung Mahasiswa di Kota Bandung"
            value={judul}
            onChange={(e) => setJudul(e.target.value)}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted-fg">{n}/{300} huruf · tulis judulnya saja</p>
            <button className={`${BTN} h-11 px-5 py-2`} type="submit" disabled={!judul.trim() || muat}><Ikon nama="sparkles" className="" />{muat ? 'Mengecek…' : 'Cek kelayakan'}</button>
          </div>
        </form>
      </div>

      {hasil && (
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5 text-sm">
          <div className="flex items-center gap-3">
            <span className="text-3xl font-heading text-brand-blue">{hasil.skor}</span>
            <div><p className="font-semibold text-brand-dark">{hasil.kategori}</p><p className="text-xs text-muted-fg">Skor kelayakan /100</p></div>
          </div>
          <div><p className="font-semibold text-brand-dark">Kekuatan</p><ul className="list-disc pl-5 text-muted-fg">{(hasil.kekuatan || []).map((k) => <li key={k}>{k}</li>)}</ul></div>
          <div><p className="font-semibold text-brand-dark">Celah penelitian</p><ul className="list-disc pl-5 text-muted-fg">{(hasil.gap || []).map((k) => <li key={k}>{k}</li>)}</ul></div>
          <div><p className="font-semibold text-brand-dark">Saran penajaman</p><ul className="list-disc pl-5 text-muted-fg">{(hasil.saran || []).map((k) => <li key={k}>{k}</li>)}</ul></div>
        </div>
      )}
    </div>
  );
}
