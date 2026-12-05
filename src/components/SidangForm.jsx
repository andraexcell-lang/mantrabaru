'use client';
import { useState } from 'react';
import { mulaiSidangAction } from '@/server/actions/extra';
import { toast } from '@/components/Toaster';
import { PENGUJI, GAYA_PENGUJI } from '@/lib/seed/akademik';

export default function SidangForm({ proyek = [], panggilan = 'Dedi' }) {
  const [data, setData] = useState({
    proyekId: proyek[0]?.id || '', jenis: 'Seminar Proposal', bahasa: 'Indonesia',
    penguji: PENGUJI[0].id, gaya: 'Ramah', durasi: 15, panggilan,
  });
  const [sesi, setSesi] = useState(null);
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function mulai(e) {
    e.preventDefault();
    setMuat(true);
    const r = await mulaiSidangAction(data);
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal memulai sidang.', 'error'); return; }
    setSesi(r.sesi);
    toast(`Sesi dimulai · ${r.biaya} kredit terpakai.`, 'ok');
  }

  const penguji = PENGUJI.find((p) => p.id === data.penguji);

  if (sesi) {
    return (
      <div className="space-y-4">
        <div className="card-pad">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Sesi berjalan</p>
              <p className="h-title text-lg">{sesi.jenis} · {sesi.durasi} menit</p>
              <p className="muted text-xs">Penguji: {PENGUJI.find((p) => p.id === sesi.penguji)?.nama} · gaya {sesi.gaya}</p>
            </div>
            <button className="btn-ghost btn-sm" onClick={() => setSesi(null)}>Sesi baru</button>
          </div>
          <div className="mt-4">
            <p className="text-sm font-semibold">Pertanyaan penguji</p>
            <ol className="mt-2 space-y-2 text-sm">
              {sesi.pertanyaan.map((q, i) => (
                <li key={i} className="rounded-xl border border-line bg-surface p-3">
                  <span className="muted mr-2 text-xs">#{i + 1}</span>{q}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="card-pad">
          <p className="text-sm font-semibold">Rapor 6 aspek</p>
          <div className="mt-3 space-y-2">
            {Object.entries(sesi.rapor).map(([k, v]) => (
              <div key={k}>
                <div className="flex justify-between text-xs"><span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span><span>{v}</span></div>
                <div className="mt-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 rounded-full bg-brand-blue" style={{ width: `${v}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="muted mt-3 text-xs">Rapor bersifat formatif. Ulangi sesi dengan gaya penguji berbeda untuk latihan.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={mulai} className="card-pad space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">Nama panggilan</label>
          <input className="field" value={data.panggilan} onChange={set('panggilan')} />
        </div>
        <div>
          <label className="label">Karya yang diuji</label>
          <select className="field" value={data.proyekId} onChange={set('proyekId')}>
            {proyek.map((p) => <option key={p.id} value={p.id}>{p.judul.slice(0, 55)}</option>)}
            {proyek.length === 0 && <option value="">(belum ada proyek)</option>}
          </select>
        </div>
        <div>
          <label className="label">Jenis sidang</label>
          <select className="field" value={data.jenis} onChange={set('jenis')}>
            <option>Seminar Proposal</option><option>Seminar Hasil</option><option>Sidang Tertutup</option>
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
        <label className="label">Pilih penguji</label>
        <div className="grid gap-2 sm:grid-cols-2">
          {PENGUJI.map((p) => (
            <button type="button" key={p.id} onClick={() => setData({ ...data, penguji: p.id })}
              className={`flex items-start gap-2 rounded-xl border p-3 text-left text-xs ${data.penguji === p.id ? 'border-brand-blue bg-brand-light dark:bg-slate-800' : 'border-line'}`}>
              <span className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: p.warna }}>{p.inisial}</span>
              <span>
                <span className="block text-sm font-semibold">{p.nama}</span>
                <span className="muted block">{p.bidang} · {p.gaya}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">Gaya penguji</label>
          <select className="field" value={data.gaya} onChange={set('gaya')}>
            {GAYA_PENGUJI.map((g) => <option key={g.id} value={g.label}>{g.label} — {g.desc}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Durasi</label>
          <select className="field" value={data.durasi} onChange={set('durasi')}>
            <option value={15}>15 menit — 15 kredit</option>
            <option value={30}>30 menit — 25 kredit</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface p-3 text-xs">
        <p className="font-semibold">Penguji terpilih</p>
        <p className="muted mt-1">{penguji?.nama} · {penguji?.bidang} · gaya {data.gaya}</p>
        <p className="muted">Biaya: {Number(data.durasi) === 30 ? 25 : 15} kredit.</p>
      </div>

      <button className="btn-primary w-full" disabled={muat}>{muat ? 'Menyiapkan ruang sidang…' : 'Mulai simulasi sidang'}</button>
    </form>
  );
}