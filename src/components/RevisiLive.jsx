'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, SEL } from '@/lib/kelas.js';

const CHV = 'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg';
const TXTAREA = 'flex min-h-[80px] w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2.5 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50';

export default function RevisiLive() {
  const [tab, setTab] = useState('web');
  const [proyek, setProyek] = useState('');

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-xl font-heading text-brand-dark">Lab Revisi</h1>
        <p className="mt-1 text-sm text-muted-fg">Pilih proyek &amp; sub-bab, lalu tulis instruksi revisi. AI akan merevisi otomatis dan file Word-mu langsung ter-update. Skripsi, tesis, disertasi, hingga artikel bisa direvisi di sini.</p>
      </div>
      <div className="space-y-4">
        <div className="inline-flex rounded-lg border border-line-kuat bg-secondary/40 p-1">
          <button className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${tab === 'web' ? 'bg-card text-brand-dark shadow-sm' : 'text-muted-fg hover:text-brand-dark'}`} type="button" onClick={() => setTab('web')}><Ikon nama="folder-open" /> Proyek Web</button>
          <button className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${tab === 'luar' ? 'bg-card text-brand-dark shadow-sm' : 'text-muted-fg hover:text-brand-dark'}`} type="button" onClick={() => setTab('luar')}><Ikon nama="upload" /> File dari Luar</button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(340px,440px)_1fr]">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex h-fit flex-col gap-4 p-6">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-dark">1. Pilih Proyek</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} value={proyek} onChange={(e) => setProyek(e.target.value)}>
                  <option value="">— Pilih proyek —</option>
                  <option value="09dbb143-751e-4d62-a514-618c1f349816">[Skripsi]{' '}Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan</option>
                  <option value="706d725f-efdc-46d3-92c5-6e6a7a41bcb1">[Skripsi]{' '}Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-dark">2. Pilih Sub-bab</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="" disabled={!proyek}>
                  <option value="">— Pilih sub-bab —</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-brand-dark">3. Tulis Instruksi Revisi</label>
              <div className="max-h-56 space-y-2 overflow-y-auto rounded-md border border-line-kuat bg-secondary/30 p-3">
                <p className="py-6 text-center text-xs text-muted">Contoh: "tambahkan data terbaru 2024", "buat lebih ringkas", "perjelas kaitan dengan teori".</p>
              </div>
              <textarea className={TXTAREA} rows={5} placeholder="Ketik instruksi revisi di sini..."></textarea>
              <button className={`${BTN} h-11 px-5 py-2 w-full`} type="button" disabled><Ikon nama="send" /> Kirim &amp; Revisi ({'1 kredit'})</button>
            </div>
          </div>
          <div className="space-y-4">
            <p className="sr-only" aria-live="polite" aria-atomic="true"></p>
            <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-h-[320px] flex-col items-center justify-center gap-3 p-10 text-center">
              <Ikon nama="flask-conical" className="size-8 text-muted" />
              <p className="text-sm text-muted-fg">Pilih proyek &amp; sub-bab untuk melihat pratinjau, lalu kirim instruksi.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}