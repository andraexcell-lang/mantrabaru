'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';

export default function NoveltyLive() {
  const [topik, setTopik] = useState('');
  const [cari, setCari] = useState(false);

  function kirim(e) {
    e.preventDefault();
    if (!topik.trim()) return;
    setCari(true);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="font-heading text-xl text-brand-dark">Temukan Novelty</h1>
        <p className="mt-1 text-sm text-muted-fg">Tulis topik atau calon judulmu. Sistem membaca ratusan artikel terbit, lalu menunjukkan apa yang <b>sudah</b> diteliti — teori, populasi, metode, dan variabel moderasi yang pernah dicoba. Celahmu ada di yang belum muncul di daftar itu.</p>
      </div>
      <div className="space-y-6">
        <form className="rounded-lg border border-line-kuat bg-card p-4" onSubmit={kirim}>
          <label htmlFor="topik" className="text-sm font-semibold text-brand-dark">Topik atau calon judul penelitian</label>
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input id="topik" placeholder="mis. pengaruh literasi keuangan terhadap perilaku menabung mahasiswa" maxLength={300} className="flex-1 rounded-md border border-line-kuat px-3 py-2 text-sm text-brand-dark outline-none focus:border-brand-blue disabled:bg-secondary/40" value={topik} onChange={(e) => setTopik(e.target.value)} />
            <button className="flex items-center justify-center gap-2 rounded-md bg-brand-blue px-5 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60" type="submit" disabled={cari}><Ikon nama="search" />Cari celah</button>
          </div>
          <p className="mt-2 text-xs text-muted-fg">Makin spesifik topiknya, makin tajam petanya. Pencarian pertama pada topik baru ±1 menit; topik yang sudah pernah dipetakan muncul seketika.</p>
        </form>
        <div className="rounded-lg border border-line-kuat bg-card p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Ikon nama="history" /> Pencarian sebelumnya</p>
          <ul className="mt-2 divide-y divide-line/70">
            <li className="flex items-center justify-between gap-3 py-2">
              <button className="flex-1 text-left text-sm text-brand-dark hover:text-brand-blue" type="button">Pengaruh Promosi Jabatan Dan Mutasi Kerja Terhadap Kinerja Pegawai Badan Riset Dan Inovasi Daerah Kabupaten Ogan Komering Ilir Dengan Motivasi Kerja Sebagai Variabel Intervening</button>
              <span className="shrink-0 text-xs text-muted-fg">220 artikel</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}