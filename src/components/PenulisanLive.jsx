'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, BTN_OUT } from '@/lib/kelas.js';

const BTN_NOSM = BTN.replace('text-sm ', '');

export default function PenulisanLive() {
  const [dokumen, setDokumen] = useState([]);

  function buatBaru() {
    setDokumen((d) => [...d, { id: 'doc-' + (d.length + 1), judul: 'Dokumen tanpa judul' }]);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <h1 className="mr-auto font-heading text-lg text-brand-dark">Penulisan AI</h1>
        <button className={`${BTN_NOSM} px-4 text-[13px] h-8`} type="button" onClick={buatBaru}><Ikon nama="plus" /> Dokumen Baru</button>
        <button className={`${BTN_OUT} px-4 text-[13px] h-8`} type="button"><Ikon nama="import" /> Ambil dari Proyek</button>
      </div>
      {dokumen.length === 0 ? (
        <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-col items-center gap-3 p-8 text-center">
          <Ikon nama="file-text" className="size-7 text-muted" />
          <p className="max-w-md text-sm text-muted-fg">Ruang menulis bebas dengan <b>sitasi otomatis</b>: tulis atau tempel teks, blok sebuah kalimat, klik <b>Tambah Sitasi</b> — sistem mencarikan artikel pendukung dan memasukkan bodynote APA 7 untukmu.</p>
          <button className={`${BTN} h-11 px-5 py-2`} type="button" onClick={buatBaru}><Ikon nama="plus" /> Buat Dokumen Pertama</button>
        </div>
      ) : (
        <div className="space-y-3">
          {dokumen.map((d) => (
            <div key={d.id} className="rounded-card border-kotak border-line bg-card shadow-soft p-6">
              <h2 className="font-heading text-sm text-brand-dark">{d.judul}</h2>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
