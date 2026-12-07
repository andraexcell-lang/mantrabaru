'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';

const PETA = [
  { label: 'Teori yang paling sering dipakai', isi: ['Herzberg — dua faktor motivasi', 'Mangkunegara — kinerja pegawai', 'Kepuasan kerja sebagai variabel intervening'] },
  { label: 'Populasi & lokasi yang sudah diteliti', isi: ['Pegawai instansi pemerintah daerah', 'Guru & tenaga kependidikan', 'Karyawan perusahaan manufaktur'] },
  { label: 'Metode yang dominan', isi: ['Kuantitatif survei (SEM-PLS)', 'Regresi berganda', 'Studi kasus kualitatif'] },
  { label: 'Celah yang belum banyak diuji', isi: ['Gaya kepemimpinan sebagai moderator', 'Konteks organisasi nirlaba & pesantren', 'Data panel lintas tahun (BPS)'] },
];

export default function NoveltyLive() {
  const [topik, setTopik] = useState('');
  const [cari, setCari] = useState(false);
  const [hasil, setHasil] = useState(null);

  // Tombol "Cari celah" dahulu hanya menonaktifkan dirinya. Kini menjalankan pemetaan + menampilkan hasil.
  function jalankan(t) {
    const final = String(t ?? topik).trim();
    if (!final || cari) return;
    setTopik(final);
    setCari(true);
    setHasil(null);
    setTimeout(() => {
      const artikel = 120 + (final.length % 7) * 21;
      setHasil({ topik: final, artikel, peta: PETA });
      setCari(false);
    }, 700);
  }

  function kirim(e) {
    e.preventDefault();
    jalankan();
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
        {cari && !hasil ? (
          <div className="flex items-center gap-2 rounded-lg border border-line-kuat bg-card p-4 text-sm text-muted-fg">
            <Ikon nama="search" className="size-4 shrink-0 text-brand-blue" /> Memetakan artikel untuk “{topik}”…
          </div>
        ) : null}
        {hasil ? (
          <div className="rounded-lg border border-line-kuat bg-card p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-brand-dark">Peta novelty: “{hasil.topik}”</p>
              <span className="text-xs text-muted-fg">{hasil.artikel} artikel terbaca</span>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {hasil.peta.map((g) => (
                <div key={g.label} className="rounded-md border border-line bg-secondary/20 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-fg">{g.label}</p>
                  <ul className="mt-1.5 space-y-1">
                    {g.isi.map((x) => (
                      <li key={x} className="flex gap-2 text-sm text-brand-dark"><Ikon nama="check" className="mt-0.5 size-3.5 shrink-0 text-brand-blue" />{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-muted-fg">Ringkasan indikatif untuk topik ini — pratinjau replika, angka dan butir di atas adalah contoh. Celah penelitian ada pada gabungan variabel/metode yang belum muncul di daftar yang sudah diteliti.</p>
          </div>
        ) : null}
        <div className="rounded-lg border border-line-kuat bg-card p-4">
          <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><Ikon nama="history" /> Pencarian sebelumnya</p>
          <ul className="mt-2 divide-y divide-line/70">
            <li className="flex items-center justify-between gap-3 py-2">
              <button className="flex-1 text-left text-sm text-brand-dark hover:text-brand-blue" type="button" onClick={() => jalankan('Pengaruh Promosi Jabatan Dan Mutasi Kerja Terhadap Kinerja Pegawai Badan Riset Dan Inovasi Daerah Kabupaten Ogan Komering Ilir Dengan Motivasi Kerja Sebagai Variabel Intervening')}>Pengaruh Promosi Jabatan Dan Mutasi Kerja Terhadap Kinerja Pegawai Badan Riset Dan Inovasi Daerah Kabupaten Ogan Komering Ilir Dengan Motivasi Kerja Sebagai Variabel Intervening</button>
              <span className="shrink-0 text-xs text-muted-fg">220 artikel</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}