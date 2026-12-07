'use client';

import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';

const WARNA = {
  blue: { hover: 'hover:border-brand-blue/50', lencana: 'bg-brand-blue/10 text-brand-blue', teks: 'text-brand-blue' },
  ai: { hover: 'hover:border-ai/50', lencana: 'bg-ai/10 text-ai', teks: 'text-ai' },
  success: { hover: 'hover:border-success/50', lencana: 'bg-success/10 text-success', teks: 'text-success' },
};

const ALAT = [
  {
    nama: 'Transkripsi Audio/Video',
    ikon: 'mic',
    chip: 'Kualitatif',
    warna: 'blue',
    tarif: '1 kredit / 10 menit audio',
    desc: (
      <>
        Unggah audio <b>atau video</b> wawancara → transkrip otomatis dengan label pembicara &amp; timestamp. Edit, unduh Word, atau lanjut ke Analisis Kualitatif untuk jadi data Bab IV.
      </>
    ),
  },
  {
    nama: 'Olah Data SPSS',
    ikon: 'chart-column',
    chip: 'Kuantitatif',
    warna: 'ai',
    tarif: '3 kredit / analisis',
    simpan: 1,
    desc: <>Unggah Excel data mentah kuisioner → uji statistik otomatis (validitas, reliabilitas, asumsi klasik, regresi) dengan tabel gaya SPSS + interpretasi.</>,
  },
  {
    nama: 'Olah Data SmartPLS',
    ikon: 'share2',
    chip: 'PLS-SEM · Mediasi',
    warna: 'ai',
    tarif: '5 kredit / analisis',
    desc: <>Unggah Excel kuisioner → model persamaan struktural lengkap: outer loadings, reliabilitas &amp; AVE, validitas diskriminan (HTMT), path coefficients + bootstrap, uji mediasi (VAF), R², f², Q², SRMR.</>,
  },
  {
    nama: 'Olah Data EViews',
    ikon: 'chart-line',
    chip: 'Data Sekunder · Panel & Runtun Waktu',
    warna: 'ai',
    tarif: '3 kredit / analisis',
    desc: <>Unggah Excel data sekunder (BEI, BPS, laporan keuangan) → regresi data panel CEM/FEM/REM + uji Chow, Hausman, LM, uji stasioneritas ADF, asumsi klasik &amp; uji hipotesis dengan tabel gaya EViews + interpretasi.</>,
  },
  {
    nama: 'Analisis Kualitatif',
    ikon: 'network',
    chip: 'Koding & Tema',
    warna: 'success',
    tarif: '1 kredit / 3 informan (min 2)',
    desc: <>Transkrip wawancara → open coding, kategorisasi, tema, matriks tema×informan (Miles &amp; Huberman / Braun &amp; Clarke) — kutipan diverifikasi verbatim.</>,
  },
  {
    nama: 'Analisis Dokumen',
    ikon: 'book-open',
    chip: 'Buku · Novel · Artikel',
    warna: 'success',
    tarif: '1 kredit / 3 segmen (min 2)',
    desc: <>Unggah PDF/Word (buku, novel, artikel) → analisis isi/tematik/naratif/wacana: koding, tema, kutipan + nomor halaman — verbatim, siap jadi Bab IV.</>,
  },
  {
    nama: 'Analisis Visual Video',
    ikon: 'film',
    chip: 'Film · Iklan · Semiotika',
    warna: 'success',
    tarif: '~4 kredit / video',
    desc: <>Unggah video → sistem ambil keyframe → analisis <b>visual</b> (semiotika, mise-en-scène): adegan kunci, makna/simbol, tema visual + narasi.</>,
  },
];

export default function OlahDataLive() {
  function buka(a) {
    toast('Membuka ' + a.nama + '…', 'info');
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <Ikon nama="chart-column" className="size-5" />
        </span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Olah Data</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Pilih jenis olah data sesuai penelitianmu — hasilnya bisa langsung jadi data Bab IV.</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ALAT.map((a) => {
          const w = WARNA[a.warna];
          return (
            <button key={a.nama} className="group text-left" onClick={() => buka(a)}>
              <div className={`rounded-card border-kotak border-line bg-card shadow-soft flex h-full flex-col gap-2.5 rounded-xl p-4 transition-all ${w.hover} hover:shadow-md`}>
                <span className={`flex size-10 items-center justify-center rounded-lg ${w.lencana}`}>
                  <Ikon nama={a.ikon} className="size-5" />
                </span>
                <div>
                  <p className="flex items-center gap-1 font-heading text-base text-brand-dark">
                    {a.nama}
                    <Ikon nama="chevron-right" className="size-4 text-muted transition-transform group-hover:translate-x-0.5" />
                  </p>
                  <p className={`mt-0.5 text-xs font-semibold uppercase tracking-wide ${w.teks}`}>{a.chip}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-fg">{a.desc}</p>
                <p className={`flex items-center gap-1.5 text-xs font-semibold ${w.teks}`}>
                  <Ikon nama="coins" className="size-3.5" /> {' ' + a.tarif}
                </p>
                {a.simpan != null && <p className="mt-auto text-xs text-muted">{a.simpan} analisis tersimpan</p>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
