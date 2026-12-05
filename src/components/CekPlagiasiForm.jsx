'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ajukanCekPlagiasiAction, batalkanCekPlagiasiAction } from '@/server/actions/extra';
import { toast } from '@/components/Toaster';

export function CekPlagiasiForm({ alat = 'Turnitin', kredit = 45, maksMb = 50 }) {
  const [berkas, setBerkas] = useState(null);
  const [kecualikan, setKecualikan] = useState(true);
  const [muat, setMuat] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    if (!berkas) { toast('Pilih berkas terlebih dahulu.', 'error'); return; }
    if (berkas.size > maksMb * 1024 * 1024) { toast(`Ukuran maksimal ${maksMb} MB.`, 'error'); return; }
    setMuat(true);
    const ukuran = `${(berkas.size / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
    const r = await ajukanCekPlagiasiAction({ nama: berkas.name, ukuran, alat, kecualikan });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal mengajukan.', 'error'); return; }
    toast(r.pesan, 'ok');
    setBerkas(null);
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="card-pad space-y-4">
      <div>
        <label className="label">Berkas naskah (.docx / .doc / .pdf)</label>
        <label className="flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line px-4 py-8 text-center hover:border-brand-blue">
          <span className="text-3xl">📄</span>
          <span className="text-sm font-semibold">{berkas ? berkas.name : 'Klik untuk memilih berkas'}</span>
          <span className="muted text-xs">{berkas ? `${(berkas.size / 1024 / 1024).toFixed(2)} MB` : `Maksimal ${maksMb} MB`}</span>
          <input type="file" accept=".doc,.docx,.pdf" className="hidden" onChange={(e) => setBerkas(e.target.files?.[0] || null)} />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={kecualikan} onChange={(e) => setKecualikan(e.target.checked)} />
        Kecualikan daftar pustaka & kutipan langsung
      </label>
      <div className="flex items-center justify-between rounded-xl border border-line bg-surface p-3 text-sm">
        <span>Biaya pemeriksaan</span>
        <span className="font-semibold">{kredit} kredit (ekuivalen Rp {(kredit * 500).toLocaleString('id-ID')})</span>
      </div>
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Mengirim…' : `Ajukan pemeriksaan ${alat}`}</button>
      <p className="muted text-xs">Kredit dikembalikan penuh bila berkas ditolak atau pemeriksaan dibatalkan sebelum diproses.</p>
    </form>
  );
}

export function BatalkanCek({ id }) {
  const [muat, setMuat] = useState(false);
  const router = useRouter();
  async function batal() {
    if (!window.confirm('Batalkan pemeriksaan ini? Kredit dikembalikan.')) return;
    setMuat(true);
    const r = await batalkanCekPlagiasiAction({ id });
    setMuat(false);
    toast(r.ok ? 'Pemeriksaan dibatalkan, kredit dikembalikan.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }
  return <button className="btn-ghost btn-sm text-red-600" onClick={batal} disabled={muat}>{muat ? '…' : 'Batalkan'}</button>;
}