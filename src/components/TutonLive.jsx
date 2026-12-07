'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, INP, LBL } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

export default function TutonLive({ nama = '', nim = '' }) {
  const [f, setF] = useState({ matkul: '', kode: '', nama, nim, upbjj: '', masa: '' });
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  async function kirim(e) {
    e.preventDefault();
    setMuat(true);
    try {
      const r = await fetch('/api/alat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: 'tuton', data: { mk: f.matkul, ...f } }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal memproses.', 'error'); return; }
      toast('Proyek Tuton dibuat.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  const Box = ({ id, label, value, onChange, placeholder, maxLength, inputMode, autoFocus }) => (
    <div className="space-y-1.5">
      <label className={LBL} htmlFor={id}>{label}</label>
      <input className={INP} id={id} placeholder={placeholder} maxLength={maxLength} inputMode={inputMode} autoFocus={autoFocus} value={value} onChange={onChange} />
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2.5 rounded-lg border border-brand-blue/25 bg-brand-blue/5 p-3 text-sm leading-relaxed text-brand-dark">
        <Ikon nama="info" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
        <p>Halaman ini untuk <b>Tugas &amp; Diskusi tutorial online</b> Universitas Terbuka — satu mata kuliah satu proyek. Sedang menulis <b>skripsi</b>?{' '}<a className="font-semibold text-brand-blue hover:underline" href="/dashboard/member/proyek-baru?jenis=skripsi">Buat proyek skripsi di sini</a>.</p>
      </div>
      <form className="space-y-4" onSubmit={kirim}>
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
          <h2 className="font-heading text-sm text-brand-dark">Mata kuliah</h2>
          <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
            <Box id="tuton-matkul" label="Nama mata kuliah *" value={f.matkul} onChange={set('matkul')} placeholder="mis. Perilaku Organisasi" maxLength={120} autoFocus />
            <Box id="tuton-kode" label="Kode mata kuliah" value={f.kode} onChange={set('kode')} placeholder="mis. EKMA4158" maxLength={40} />
          </div>
        </div>
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
          <div>
            <h2 className="font-heading text-sm text-brand-dark">Identitas di sampul BJT</h2>
            <p className="mt-0.5 text-xs text-muted-fg">Tercetak di halaman depan Buku Jawaban Tugas. Bisa diubah nanti.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Box id="tuton-nama" label="Nama lengkap *" value={f.nama} onChange={set('nama')} maxLength={120} />
            <Box id="tuton-nim" label="NIM *" value={f.nim} onChange={set('nim')} inputMode="numeric" maxLength={40} />
            <Box id="tuton-upbjj" label="UPBJJ" value={f.upbjj} onChange={set('upbjj')} placeholder="mis. 21 / Jakarta" maxLength={120} />
            <Box id="tuton-masa" label="Masa ujian" value={f.masa} onChange={set('masa')} placeholder="mis. 2026.2" maxLength={40} />
          </div>
        </div>
        <button className={`${BTN} h-11 px-5 py-2 w-full sm:w-auto`} type="submit" disabled={muat}>Buat &amp; tempel soal <Ikon nama="arrow-right" className="size-4" /></button>
      </form>
    </div>
  );
}
