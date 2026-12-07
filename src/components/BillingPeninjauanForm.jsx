'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, SEL, KARTU } from '@/lib/kelas.js';

const TXT = 'flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2.5 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 mt-1 min-h-[120px]';

export default function BillingPeninjauanForm() {
  const [masalah, setMasalah] = useState('');
  const [cerita, setCerita] = useState('');
  const [daftar, setDaftar] = useState([]);
  const siap = masalah !== '' && cerita.trim().length >= 20;

  function kirim() {
    if (!siap) return;
    setDaftar([...daftar, { masalah, cerita }]);
    setCerita('');
    setMasalah('');
  }

  return (
    <>
      <div className={`${KARTU} p-5`}>
        <h2 className="mb-4 font-heading text-lg text-brand-dark">Ajukan peninjauan</h2>
        <div className="space-y-3">
          <label className="block text-sm font-medium text-brand-dark">Pembayaran yang dimaksud<div className="mt-1"><div className="relative w-full min-w-0"><select className={SEL} defaultValue="MS-1791214237402-54814e48"><option value="MS-1791214237402-54814e48">5 Oktober 2026 · Paket Profesor bulanan · Rp&nbsp;159.903</option></select><Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" /></div></div></label>
          <label className="block text-sm font-medium text-brand-dark">Masalahnya<div className="mt-1"><div className="relative w-full min-w-0"><select className={SEL} defaultValue="" onChange={(e) => setMasalah(e.target.value)}><option value="">— pilih —</option><option value="bayar_dobel">Terbayar dua kali / dobel</option><option value="salah_paket">Salah membeli paket</option><option value="paket_tidak_aktif">Sudah bayar tapi paket tidak aktif</option><option value="masalah_teknis">Fitur bermasalah / tidak bisa dipakai</option><option value="lainnya">Lainnya</option></select><Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" /></div></div></label>
          <label className="block text-sm font-medium text-brand-dark">Ceritakan yang terjadi<textarea className={TXT} maxLength={2000} placeholder="Contoh: saya membayar paket Mahasiswa Bulanan dua kali pada 3 Okt pukul 14.10 karena QR pertama tidak terbaca." value={cerita} onChange={(e) => setCerita(e.target.value)} /><span className="mt-1 block text-xs font-normal text-muted">{cerita.length}/{2000} huruf · min. {20}</span></label>
          <button className={`${BTN} h-11 px-5 py-2`} disabled={!siap} onClick={kirim}><Ikon nama="send" className="size-4" /> Kirim pengajuan</button>
        </div>
      </div>
      <div>
        <h2 className="mb-3 font-heading text-lg text-brand-dark">Pengajuanmu</h2>
        <div className={`${KARTU} divide-y divide-line`}>
          {daftar.length === 0 ? (
            <p className="p-6 text-center text-sm text-muted">Belum ada pengajuan.</p>
          ) : (
            daftar.map((p, i) => (
              <div key={i} className="p-4 text-sm">
                <p className="font-semibold text-brand-dark">{p.masalah}</p>
                <p className="mt-1 text-muted-fg">{p.cerita}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
