'use client';
import { useRef, useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, INP, KARTU } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

// NB: ekspor BTN_OUT di kelas.js keliru (tak ada `text-sm`); pakai salinan lokal
// agar urutan kelas sama persis dengan live. (Sudah dilaporkan — lihat catatan tugas.)
const OUTLINE = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 border border-line-kuat bg-card text-brand-dark hover:bg-secondary';

const TABS = [
  ['dokumen', 'Dokumen'],
  ['arsip', 'Arsip'],
  ['sampah', 'Sampah'],
];

export default function WordListLive() {
  const [tab, setTab] = useState('dokumen');
  const [cari, setCari] = useState('');
  const [urut, setUrut] = useState('diubah');
  const berkasRef = useRef(null);

  function belumTersedia() {
    toast('Fitur ini belum tersedia di replika.', 'error');
  }
  function impor(e) {
    const f = e.target.files && e.target.files[0];
    if (f) toast(`Berkas \u201c${f.name}\u201d siap diproses.`, 'ok');
    e.target.value = '';
  }

  const kelasTab = (id) =>
    `rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${tab === id ? 'bg-card text-brand-dark shadow-sm' : 'text-muted-fg hover:text-brand-dark'}`;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-heading text-brand-dark"><Ikon nama="file-pen-line" className="size-5 text-brand-blue" /> Mantra Word</h1>
          <p className="mt-1 text-sm text-muted-fg">Dokumen Word milikmu — buat baru, impor .docx, lalu sunting langsung di peramban.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className={`${BTN} h-11 px-5 py-2`} aria-expanded="false" title="Buat naskah skripsi/tesis/disertasi/artikel: sampul &amp; halaman awal gratis, sub-bab ditulis Mantra AI di dalam editor" onClick={belumTersedia}><Ikon nama="sparkles" className="" /> Tulis Skripsi dengan AI</button>
          <button className={`${OUTLINE} h-11 px-5 py-2`} aria-expanded="false" onClick={belumTersedia}><Ikon nama="file-plus2" className="" /> Dokumen baru</button>
          <button className={`${OUTLINE} h-11 px-5 py-2`} aria-expanded="false" title="Pindai judul &amp; rapikan format berkas Word dari luar — 2 kredit, hanya bila berhasil" onClick={belumTersedia}><Ikon nama="scan-text" className="" /> Scan Word</button>
          <button className={`${OUTLINE} h-11 px-5 py-2`} onClick={() => berkasRef.current && berkasRef.current.click()}><Ikon nama="upload" className="" />Impor .docx</button>
          <input ref={berkasRef} type="file" accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" className="hidden" onChange={impor} />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div role="tablist" aria-label="Kelompok dokumen" className="flex gap-1 rounded-full bg-secondary p-1">
          {TABS.map(([id, label]) => (
            <button key={id} role="tab" type="button" aria-selected={tab === id} className={kelasTab(id)} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
        <div className="relative flex-1">
          <Ikon nama="search" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input className={`${INP} pl-9`} placeholder="Cari judul dokumen…" aria-label="Cari judul dokumen" value={cari} onChange={(e) => setCari(e.target.value)} />
        </div>
        <select className="h-11 rounded-lg border border-line-kuat bg-card px-3 text-sm text-brand-dark" aria-label="Urutkan" value={urut} onChange={(e) => setUrut(e.target.value)}>
          <option value="diubah">Terakhir diubah</option>
          <option value="dibuat">Terbaru dibuat</option>
          <option value="judul">Judul A–Z</option>
        </select>
      </div>
      <div className={`${KARTU} p-8 text-center text-sm text-muted-fg`}>Belum ada dokumen. Buat dokumen baru atau impor berkas .docx.</div>
    </div>
  );
}
