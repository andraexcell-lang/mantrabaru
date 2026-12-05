'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { buatPptAction } from '@/server/actions/extra';
import { toast } from '@/components/Toaster';
import { TEMA_PPT } from '@/lib/seed/akademik';

export default function PptForm({ proyek = [] }) {
  const [data, setData] = useState({ proyekId: proyek[0]?.id || '', jenis: 'Seminar Proposal', tema: 'Biru Pro', bahasa: 'Indonesia' });
  const [muat, setMuat] = useState(false);
  const router = useRouter();
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setMuat(true);
    const r = await buatPptAction(data);
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal membuat PPT.', 'error'); return; }
    toast('Presentasi dibuat. Unduh file .pptx di riwayat.', 'ok');
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="card-pad space-y-4">
      <div>
        <label className="label">Proyek sumber</label>
        <select className="field" value={data.proyekId} onChange={set('proyekId')}>
          {proyek.map((p) => <option key={p.id} value={p.id}>{p.judul.slice(0, 60)}</option>)}
          {proyek.length === 0 && <option value="">(belum ada proyek)</option>}
        </select>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">Jenis presentasi</label>
          <select className="field" value={data.jenis} onChange={set('jenis')}>
            <option>Seminar Proposal</option><option>Seminar Hasil</option><option>Sidang Tertutup</option><option>Presentasi Kelas</option>
          </select>
        </div>
        <div>
          <label className="label">Bahasa</label>
          <select className="field" value={data.bahasa} onChange={set('bahasa')}>
            <option>Indonesia</option><option>Inggris</option>
          </select>
        </div>
      </div>
      <div>
        <label className="label">Tema ({TEMA_PPT.length} pilihan)</label>
        <select className="field" value={data.tema} onChange={set('tema')}>
          {TEMA_PPT.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="rounded-xl border border-line bg-surface p-3 text-xs">
        <p className="font-semibold">Yang akan dihasilkan</p>
        <p className="muted mt-1">13–16 slide: judul, latar belakang, rumusan masalah, tujuan, teori, metode, hasil, kesimpulan, daftar pustaka. Format 16:9, siap diedit di PowerPoint.</p>
      </div>
      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Menyusun…' : 'Generate PPT (−6 kredit)'}</button>
    </form>
  );
}