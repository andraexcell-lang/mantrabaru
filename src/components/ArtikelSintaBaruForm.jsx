'use client';

import { useState } from 'react';
import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN, BTN_OUT, LBL, INP, SEL, KARTU } from '@/lib/kelas.js';

const CARI_NAMA_BTN = `${BTN_OUT.replace('font-sans ', 'font-sans text-sm ')} h-11 px-5 py-2`;
const DOI_BTN = `${BTN_OUT.replace('gap-2 ', '')} h-9 px-4 text-[13px] shrink-0 gap-1.5`;
const CARI_JURNAL_BTN = BTN.replace('rounded-full ', '');
const SUBMIT_BTN = BTN.replace('text-sm ', '');
const LBL_XS = `${LBL.replace('text-sm ', '')} text-xs`;
const LBL_SM = `${LBL.replace('text-sm ', '')} text-sm`;
const SEL_W40 = `${SEL.replace('w-full ', '')} w-40`;
const CHV = 'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg';
const TXTAREA = 'flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2.5 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 min-h-[96px]';
const FILE_INP = 'flex h-11 w-full rounded-lg border border-line-kuat px-3.5 py-2 text-sm text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer bg-card file:mr-3 file:rounded-md file:border-0 file:bg-brand-blue/10 file:px-3 file:py-1 file:text-xs file:font-semibold file:text-brand-blue';
const DOI_INP = 'flex h-11 w-full rounded-lg border border-line-kuat px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 bg-card text-xs';
const STEP_BTN = 'flex size-8 items-center justify-center rounded-md border border-line-kuat text-brand-dark hover:border-brand-blue/50';
const KARTU_BTN = 'flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors ';

const SINTA = [1, 2, 3, 4, 5, 6];
const JENIS = [
  ['Empiris', 'Data penelitianmu: angket, wawancara, tes & observasi kelas, eksperimen, data sekunder, bahan pustaka'],
  ['Systematic Literature Review', 'Data dari literatur/artikel (PRISMA)'],
];
const METODE = [
  ['Kuantitatif', 'Survei/angket, uji pengaruh atau hubungan'],
  ['Kualitatif', 'Wawancara, observasi, dokumen'],
  ['Mixed Method', 'Gabungan kuantitatif & kualitatif'],
  ['Eksperimen / Rekayasa', 'Kelas eksperimen–kontrol, laboratorium, alat, dataset'],
  ['R&D (Pengembangan)', 'Produk/media, validasi ahli & uji coba'],
  ['PTK (Penelitian Tindakan Kelas)', 'Siklus tindakan, tes & observasi kelas'],
  ['Kuantitatif — Data Sekunder', 'BPS, laporan keuangan, bursa, arsip lembaga'],
  ['Studi Pustaka', 'Kajian buku, teks, dokumen — tanpa lapangan'],
  ['Hukum Normatif', 'Peraturan, putusan, doktrin'],
  ['Hukum Empiris', 'Pelaksanaan hukum di lapangan'],
];
const TAHUN = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010, 2009, 2008, 2007, 2006];

export default function ArtikelSintaBaruForm({ nama = '', afiliasi = '' }) {
  const [judul, setJudul] = useState('');
  const [namaJurnal, setNamaJurnal] = useState('');
  const [scope, setScope] = useState('');
  const [sinta, setSinta] = useState(null);
  const [jenis, setJenis] = useState('Empiris');
  const [metode, setMetode] = useState('Kuantitatif');
  const [penulis, setPenulis] = useState([{ nama, afiliasi, email: '', orcid: '' }]);
  const [fenomena, setFenomena] = useState('');
  const [scopus, setScopus] = useState(false);
  const [halaman, setHalaman] = useState(12);
  const [doi, setDoi] = useState('');
  const [sumber] = useState([]);

  const setP = (i, key, val) => setPenulis((ps) => ps.map((p, j) => (j === i ? { ...p, [key]: val } : p)));
  const tambahPenulis = () => setPenulis((ps) => (ps.length >= 5 ? ps : [...ps, { nama: '', afiliasi: '', email: '', orcid: '' }]));

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <span className="relative inline-block shrink-0" style={{ width: 30, height: 30 }} aria-hidden="true">
            <img src="/sinta/wayang.png" alt="" width="30" height="30" className="size-full rounded-full object-contain" />
          </span>
        </span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Buat Artikel Sinta</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Pilih target Sinta & jurnal, lalu AI menyusun artikel IMRAD. Template jurnal opsional — bila diunggah, format Word mengikuti pedoman jurnalmu.</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div className={`${KARTU} p-6 scroll-mt-28 transition-shadow`}>
          <div className="flex items-center justify-between">
            <label className={LBL} htmlFor="judul">Judul Artikel</label>
            <Link href="/dashboard/member/brainstorming?return=sinta" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"><Ikon nama="circle-help" className="size-3.5" /> Belum punya judul?</Link>
          </div>
          <input id="judul" className={`${INP} mt-2`} placeholder="Ketik judul artikel, atau gunakan Brainstorming Judul" value={judul} onChange={(e) => setJudul(e.target.value)} />
        </div>

        <div className={`${KARTU} space-y-4 p-6 scroll-mt-28 transition-shadow`}>
          <div className="space-y-2">
            <label className={LBL}>Target publikasi Sinta</label>
            <div role="radiogroup" aria-label="Target publikasi Sinta" className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SINTA.map((n) => (
                <button key={n} type="button" role="radio" aria-checked={sinta === n} onClick={() => setSinta(n)} className={KARTU_BTN + (sinta === n ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50')}>
                  <span className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${sinta === n ? 'border-brand-blue' : 'border-line-kuat'}`}>{sinta === n ? <span className="size-2 rounded-full bg-brand-blue" /> : null}</span>
                  <span className="min-w-0"><span className={`block text-sm font-semibold leading-tight ${sinta === n ? 'text-brand-blue' : 'text-brand-dark'}`}>{`Sinta ${n}`}</span></span>
                </button>
              ))}
            </div>
            <p className="text-[11px] text-muted-fg">Sinta 1 = akreditasi tertinggi, Sinta 6 = terendah.</p>
          </div>

          <div className="space-y-2 rounded-md border border-brand-blue/30 bg-brand-blue/5 p-4">
            <label className={LBL} htmlFor="namaJurnal">Sudah punya jurnal tujuan? Cari dari namanya</label>
            <div className="flex gap-2">
              <input id="namaJurnal" className={INP} placeholder="Mis. Jurnal Pendidikan Matematika, Cakrawala Pendidikan, JIPI…" value={namaJurnal} onChange={(e) => setNamaJurnal(e.target.value)} />
              <button type="button" disabled={!namaJurnal.trim()} className={CARI_NAMA_BTN}>Cari Nama</button>
            </div>
            <p className="text-[11px] text-muted-fg">Mencocokkan setiap kata ke judul jurnal di direktori Sinta kami. Belum tahu mau ke jurnal mana? Pakai pencarian tema di bawah.</p>
          </div>

          <div className="space-y-2">
            <label className={LBL} htmlFor="scope">Scope / Tema Artikel</label>
            <input id="scope" className={INP} placeholder="Mis. Pendidikan Matematika, Teknik Informatika, Kesehatan Masyarakat…" value={scope} onChange={(e) => setScope(e.target.value)} />
          </div>

          <div className="space-y-2">
            <label className={LBL}>Jenis Penelitian</label>
            <div className="grid gap-2 sm:grid-cols-2">
              {JENIS.map(([j, desc]) => (
                <button key={j} type="button" onClick={() => setJenis(j)} className={'rounded-md border px-3 py-2 text-left transition-colors ' + (jenis === j ? 'border-brand-blue bg-brand-blue/10' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50')}>
                  <span className={`block text-sm font-semibold ${jenis === j ? 'text-brand-blue' : 'text-brand-dark'}`}>{j}</span>
                  <span className="block text-xs text-muted-fg">{desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className={LBL}>Metode penelitian</label>
            <div role="radiogroup" aria-label="Metode penelitian" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {METODE.map(([m, desc]) => (
                <button key={m} type="button" role="radio" aria-checked={metode === m} onClick={() => setMetode(m)} className={KARTU_BTN + (metode === m ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50')}>
                  <span className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${metode === m ? 'border-brand-blue' : 'border-line-kuat'}`}>{metode === m ? <span className="size-2 rounded-full bg-brand-blue" /> : null}</span>
                  <span className="min-w-0"><span className={`block text-sm font-semibold leading-tight ${metode === m ? 'text-brand-blue' : 'text-brand-dark'}`}>{m}</span><span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">{desc}</span></span>
                </button>
              ))}
            </div>
          </div>

          <button type="button" className={CARI_JURNAL_BTN + ' h-11 py-2 self-start rounded-full px-6'}><Ikon nama="search" className="size-4" />{' '}Cari Jurnal Sinta</button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className={`${KARTU} space-y-4 p-6`}>
            <div className="flex items-center justify-between">
              <label className={LBL}>Penulis <span className="text-muted-fg">(maks 5)</span></label>
              <button type="button" onClick={tambahPenulis} disabled={penulis.length >= 5} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline disabled:opacity-50"><Ikon nama="plus" className="size-3.5" /> Tambah penulis</button>
            </div>
            {penulis.map((p, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-line-kuat p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-muted-fg">Penulis {i + 1}{i === 0 ? ' (utama)' : ''}</span>
                </div>
                <input className={INP} placeholder="Nama lengkap" value={p.nama} onChange={(e) => setP(i, 'nama', e.target.value)} />
                <div className="grid gap-2 sm:grid-cols-2">
                  <input className={INP} placeholder="Afiliasi / institusi" value={p.afiliasi} onChange={(e) => setP(i, 'afiliasi', e.target.value)} />
                  <input className={INP} placeholder="Email (opsional)" value={p.email} onChange={(e) => setP(i, 'email', e.target.value)} />
                </div>
                <input className={INP} placeholder="ORCID iD (opsional), mis. 0000-0002-1825-0097" value={p.orcid} onChange={(e) => setP(i, 'orcid', e.target.value)} />
              </div>
            ))}
          </div>

          <div className={`${KARTU} space-y-3 p-6`}>
            <label className={LBL}>Template Jurnal <span className="font-normal text-muted-fg">(opsional)</span></label>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-line p-5 text-center hover:border-brand-blue/50">
              <Ikon nama="upload" className="size-7 text-muted" />
              <span className="text-xs font-semibold text-brand-dark">Unggah template (.pdf/.docx, ≤10MB) — boleh dilewati</span>
              <span className="text-[11px] text-muted">Bila diunggah: font, margin, penomoran & sistematika Word mengikuti template. Bila tidak: format IMRAD standar.</span>
              <input type="file" accept=".pdf,.docx" className="hidden" />
            </label>
            <p className="text-[11px] text-muted-fg">💡 Unduh template resmi di situs/OJS jurnal yang kamu pilih (biasanya di menu <em>Author Guidelines</em> / <em>Template</em>), lalu unggah di sini.</p>
          </div>
        </div>

        <div className={`${KARTU} space-y-3 p-6`}>
          <div className="flex items-center justify-between">
            <label className={LBL}>Fenomena di Lokasi Penelitian <span className="font-normal text-muted-fg">(opsional)</span></label>
          </div>
          <p className="text-xs text-muted-fg">Data/kondisi nyata di lapangan (angka, kejadian, hasil observasi awal) agar latar belakang & pembahasan artikel berbasis fakta, bukan generik. Boleh diketik, diunggah, atau keduanya.</p>
          <textarea className={TXTAREA} placeholder="Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024)…" value={fenomena} onChange={(e) => setFenomena(e.target.value)}></textarea>
          <label className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line p-3 text-center hover:border-brand-blue/50">
            <Ikon nama="upload" className="size-5 text-muted" />
            <span className="text-xs font-semibold text-brand-dark">Unggah file pendukung (.pdf/.docx, ≤10MB)</span>
            <input type="file" accept=".pdf,.docx" className="hidden" />
          </label>
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="quote" className="size-4" /></span>
            <div className="min-w-0">
              <h2 className="font-heading text-sm text-brand-dark">Pengaturan sitasi</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Sesuaikan referensi dan format penulisan dengan kebutuhan artikelmu.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className={LBL_XS}>Sortir tahun (minimal)</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="">
                  <option value="">Semua</option>
                  {TAHUN.map((y) => <option key={y} value={String(y)}>{y}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={LBL_XS}>Referensi dari</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="id">
                  <option value="all">Indonesia + Internasional</option>
                  <option value="id">Utama Indonesia</option>
                  <option value="en">Utama Internasional</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={LBL_XS}>Gaya sitasi</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="APA 7th">
                  <option value="APA 7th">APA 7th</option>
                  <option value="Harvard">Harvard</option>
                  <option value="IEEE">IEEE</option>
                  <option value="Vancouver">Vancouver</option>
                  <option value="MLA 9th">MLA 9th</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Chicago Fullnote (Footnote)">Chicago Fullnote (Footnote)</option>
                  <option value="Turabian (Footnote)">Turabian (Footnote)</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={LBL_XS}>Bahasa penulisan</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="id">
                  <option value="id">Indonesia</option>
                  <option value="en">Inggris (English)</option>
                  <option value="ms">Melayu</option>
                  <option value="es">Spanyol (Español)</option>
                  <option value="fr">Prancis (Français)</option>
                  <option value="zh">Mandarin (中文)</option>
                  <option value="hi">Hindi (हिन्दी)</option>
                  <option value="ar">Arab (العربية)</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
          </div>

          <div className="space-y-2 rounded-md border border-line-kuat p-3">
            <p className="text-sm font-medium text-brand-dark">Sumber referensi</p>
            <label className="flex items-start gap-2.5">
              <input type="checkbox" disabled checked onChange={() => {}} className="mt-0.5 size-4 cursor-not-allowed accent-brand-blue" />
              <span className="text-sm"><span className="font-medium text-brand-dark">Referensi dari jurnal terindeks Sinta <span className="text-[11px] font-normal text-brand-blue">(wajib)</span></span><span className="mt-0.5 block text-xs text-muted-fg">Rujukan Indonesia selalu dari jurnal terindeks Sinta. Tidak bisa dinonaktifkan.</span></span>
            </label>
            <label className="flex cursor-pointer items-start gap-2.5">
              <input type="checkbox" checked={scopus} onChange={(e) => setScopus(e.target.checked)} className="mt-0.5 size-4 accent-brand-blue" />
              <span className="text-sm"><span className="font-medium text-brand-dark">Tambahkan referensi dari jurnal terindeks Scopus</span><span className="mt-0.5 block text-xs text-muted-fg">Tanpa centang pun, rujukan internasional (porsinya mengikuti pilihan “Referensi dari”) tetap diambil dari jurnal terindeks Scopus non-Sinta. Bila dicentang, porsi jurnal Scopus boleh lebih besar.</span></span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-md border border-line-kuat p-3">
            <div className="min-w-0 flex-1">
              <label className={LBL_SM}>Target jumlah halaman</label>
              <p className="mt-0.5 text-xs text-muted-fg">Panjang artikel diatur agar mendekati jumlah ini. Umumnya 10–15 halaman.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setHalaman((h) => Math.max(5, h - 1))} className={STEP_BTN}>−</button>
              <input type="number" min="5" max="40" value={halaman} onChange={(e) => setHalaman(Number(e.target.value))} className="h-9 w-16 rounded-md border border-line-kuat bg-card text-center text-sm text-brand-dark" />
              <button type="button" onClick={() => setHalaman((h) => Math.min(40, h + 1))} className={STEP_BTN}>+</button>
              <span className="text-xs text-muted-fg">halaman</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-md border border-line-kuat p-3">
            <div className="min-w-0 flex-1">
              <label className={LBL_SM}>Target jumlah referensi</label>
              <p className="mt-0.5 text-xs text-muted-fg">Sumber dibagi ke Pendahuluan, Tinjauan, Metode, dan Pembahasan. Sesuaikan dengan ketentuan jurnal tujuanmu (Author Guidelines).</p>
            </div>
            <div className="relative w-full min-w-0">
              <select className={SEL_W40} aria-label="Target jumlah referensi" defaultValue="">
                <option value="">Otomatis</option>
                <option value="30">± {30}{' referensi'}</option>
                <option value="40">± {40}{' referensi'}</option>
                <option value="50">± {50}{' referensi'}</option>
              </select>
              <Ikon nama="chevron-down" className={CHV} />
            </div>
          </div>
        </div>

        <div className={`${KARTU} space-y-3 p-6`}>
          <div className="flex flex-wrap items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="upload" className="size-4" /></span>
            <div className="min-w-0 flex-1">
              <h2 className="flex flex-wrap items-center gap-2 font-heading text-sm text-brand-dark">Referensi dari luar<span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">Opsional</span></h2>
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">Jurnal atau buku pilihanmu — setiap sumber <b>wajib dikutip</b> di artikel dan masuk Daftar Pustaka.</p>
            </div>
            <span className="shrink-0 rounded-chip bg-secondary px-2.5 py-1 text-[11px] font-semibold text-muted-fg">{sumber.length}/{10}{' sumber'}</span>
          </div>
          <div className="space-y-4">
            <p className="rounded-lg border-kotak border-brand-blue/30 bg-brand-blue/5 p-3 text-xs leading-relaxed text-brand-dark">Untuk sumber yang <b>wajib kamu pakai</b> — arahan pembimbing atau jurnal pilihanmu (maksimal {10}). Setiap sumber yang kamu tambahkan <b>pasti dikutip</b> di isi artikel (minimal sekali, dengan nama & tahun persis seperti datanya) dan <b>masuk Daftar Pustaka</b>. Sistem membaca identitasnya, lalu <b>kamu periksa dulu</b> sebelum disimpan — pastikan tahun & abstraknya benar, karena kalimat yang mengutipnya disusun dari abstrak itu.</p>
            <div>
              <input type="file" accept=".pdf" className={FILE_INP} />
              <p className="mt-1 text-[11px] text-muted">Maks 15MB. PDF hasil scan tak bisa dibaca otomatis.</p>
              <div className="mt-3 space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input className={DOI_INP} placeholder="atau tempel DOI / tautan doi.org, mis. 10.1234/jurnal.2023.5" aria-label="DOI referensi" value={doi} onChange={(e) => setDoi(e.target.value)} />
                  <button type="button" disabled={!doi.trim()} className={DOI_BTN}><Ikon nama="plus" className="size-3.5" /> Tambah lewat DOI</button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                  <span>Tak punya PDF maupun DOI?</span>
                  <button type="button" className="font-semibold text-brand-blue hover:underline">Isi manual (artikel)</button>
                  <span aria-hidden="true">·</span>
                  <button type="button" className="font-semibold text-brand-blue hover:underline">Isi manual (buku)</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className={SUBMIT_BTN + ' h-12 px-7 text-base w-full'}><Ikon nama="sparkles" className="size-4" />{' Lanjut Generate '}{'Artikel Sinta'}</button>
      </form>
    </div>
  );
}
