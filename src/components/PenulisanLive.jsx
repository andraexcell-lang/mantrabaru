'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';
import { daftarProyekRingkasAction } from '@/server/actions/proyek';
import { BTN, BTN_OUT } from '@/lib/kelas.js';

const BTN_NOSM = BTN.replace('text-sm ', '');

export default function PenulisanLive() {
  const [dokumen, setDokumen] = useState([]);
  const [ambilBuka, setAmbilBuka] = useState(false);
  const [proyek, setProyek] = useState(null);
  const [memuat, setMemuat] = useState(false);

  function buatBaru() {
    setDokumen((d) => [...d, { id: 'doc-' + (d.length + 1), judul: 'Dokumen tanpa judul' }]);
  }

  // Tombol "Ambil dari Proyek": dahulu inert. Kini memuat daftar proyek lalu menyalinnya ke ruang menulis.
  async function bukaAmbil() {
    const buka = !ambilBuka;
    setAmbilBuka(buka);
    if (!buka || proyek) return;
    setMemuat(true);
    const r = await daftarProyekRingkasAction().catch(() => null);
    setProyek(r?.hasil ?? []);
    setMemuat(false);
  }

  function ambil(p) {
    setDokumen((d) => [...d, { id: 'doc-' + (d.length + 1) + '-' + p.id, judul: p.judul }]);
    setAmbilBuka(false);
    toast(`“${p.judul}” diambil ke ruang menulis.`, 'ok');
  }

  return (
    <div className="mx-auto max-w-7xl space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <h1 className="mr-auto font-heading text-lg text-brand-dark">Penulisan AI</h1>
        <button className={`${BTN_NOSM} px-4 text-[13px] h-8`} type="button" onClick={buatBaru}><Ikon nama="plus" /> Dokumen Baru</button>
        <button className={`${BTN_OUT} px-4 text-[13px] h-8`} type="button" onClick={bukaAmbil}><Ikon nama="import" /> Ambil dari Proyek</button>
      </div>
      {ambilBuka ? (
        <div className="rounded-card border-kotak border-line bg-card p-4 shadow-soft">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-brand-dark">Ambil dari proyek</p>
            <button type="button" onClick={() => setAmbilBuka(false)} className="rounded p-1 text-muted hover:text-brand-dark" aria-label="Tutup"><Ikon nama="x" className="size-4" /></button>
          </div>
          {memuat ? (
            <p className="mt-2 text-sm text-muted-fg">Memuat proyek…</p>
          ) : proyek && proyek.length ? (
            <ul className="mt-2 divide-y divide-line/70">
              {proyek.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 flex-1 truncate text-sm text-brand-dark">{p.judul}</span>
                  <span className="shrink-0 text-xs text-muted-fg">{p.jenjang || 'S1'} · {p.progres ?? 0}%</span>
                  <button type="button" onClick={() => ambil(p)} className="shrink-0 rounded-md border border-line-kuat px-2.5 py-1 text-xs font-semibold text-brand-blue hover:bg-secondary">Ambil</button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-muted-fg">Belum ada proyek. <a href="/dashboard/member/proyek-baru" className="font-semibold text-brand-blue hover:underline">Buat proyek baru</a> lebih dulu.</p>
          )}
        </div>
      ) : null}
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
