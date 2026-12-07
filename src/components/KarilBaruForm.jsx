'use client';

import { useState } from 'react';
import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';
import { BTN, BTN_OUT, LBL, INP, SEL, KARTU } from '@/lib/kelas.js';

const DOI_BTN = `${BTN_OUT.replace('gap-2 ', '')} h-9 px-4 text-[13px] shrink-0 gap-1.5`;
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

const METODE = [
  ['Kualitatif', 'Wawancara, observasi, dokumen'],
  ['Kuantitatif', 'Survei/angket, uji pengaruh atau hubungan'],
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

export default function KarilBaruForm({ nama = '', afiliasi = '' }) {
  const [judul, setJudul] = useState('');
  const [metode, setMetode] = useState('Kualitatif');
  const [fenomena, setFenomena] = useState('');
  const [scopus, setScopus] = useState(false);
  const [halaman, setHalaman] = useState(12);
  const [doi, setDoi] = useState('');
  const [sumber, setSumber] = useState([]);
  const [tahunMin, setTahunMin] = useState('');
  const [refDari, setRefDari] = useState('id');
  const [gaya, setGaya] = useState('APA 7th');
  const [bahasa, setBahasa] = useState('id');
  const [targetRef, setTargetRef] = useState('');
  const [berkasTpl, setBerkasTpl] = useState('');
  const [berkasPendukung, setBerkasPendukung] = useState('');
  const [kirim, setKirim] = useState(false);

  function tambahDOI() {
    const d = doi.trim();
    if (!d) { toast('Tempel DOI atau tautan dulu.', 'error'); return; }
    if (sumber.length >= 10) { toast('Maksimal 10 sumber referensi.', 'error'); return; }
    setSumber((s) => [...s, { id: 'sr-' + Date.now() + '-' + s.length, jenis: 'doi', judul: d, doi: d }]);
    setDoi('');
    toast('Sumber lewat DOI ditambahkan. Periksa identitasnya sebelum disimpan.', 'ok');
  }

  function pilihFileSumber(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (sumber.length >= 10) { toast('Maksimal 10 sumber referensi.', 'error'); return; }
    setSumber((s) => [...s, { id: 'sr-' + Date.now() + '-' + s.length, jenis: 'berkas', judul: f.name, doi: '' }]);
    toast(`Berkas “${f.name}” ditambahkan sebagai sumber. Periksa identitasnya.`, 'ok');
  }

  function manual(jenis) {
    if (sumber.length >= 10) { toast('Maksimal 10 sumber referensi.', 'error'); return; }
    setSumber((s) => [...s, { id: 'sr-' + Date.now() + '-' + s.length, jenis, judul: '', doi: '', isiManual: true }]);
    toast(jenis === 'artikel' ? 'Sumber artikel ditambahkan — lengkapi identitasnya.' : 'Sumber buku ditambahkan — lengkapi identitasnya.', 'ok');
  }

  const ubahJudulSumber = (id, val) => setSumber((s) => s.map((x) => (x.id === id ? { ...x, judul: val } : x)));
  const hapusSumber = (id) => setSumber((s) => s.filter((x) => x.id !== id));

  function pilihBerkasUmum(e, jenis) {
    const f = e.target.files && e.target.files[0];
    if (jenis === 'template') setBerkasTpl(f ? f.name : '');
    else setBerkasPendukung(f ? f.name : '');
    if (f) toast(jenis === 'template' ? `Template “${f.name}” dipakai untuk format Word.` : `Berkas pendukung “${f.name}” diunggah.`, 'ok');
  }

  function kirimForm(e) {
    e.preventDefault();
    if (!judul.trim()) { toast('Isi judul Karil dulu.', 'error'); return; }
    if (kirim) return;
    setKirim(true);
    setTimeout(() => { setKirim(false); toast('Karil siap digenerate. Susun isinya di Studio.', 'ok'); }, 900);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex items-start gap-3">
        <img src="/ut/logo.png" alt="" width="40" height="40" aria-hidden="true" className="shrink-0 object-contain" />
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Buat Karil UT</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Tulis Karya Ilmiah (MKWI4560) langsung dengan sistematika &amp; format Panduan Karil UT — tanpa memilih jurnal tujuan. Isi datanya, lalu AI menyusun naskahnya untuk kamu sempurnakan di Studio.</p>
        </div>
      </div>

      <form className="space-y-6" onSubmit={kirimForm}>
        <div className={`${KARTU} p-6 scroll-mt-28 transition-shadow`}>
          <div className="flex items-center justify-between">
            <label className={LBL} htmlFor="judul">Judul Karil</label>
            <Link href="/dashboard/member/brainstorming?return=karil" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"><Ikon nama="circle-help" className="size-3.5" /> Belum punya judul?</Link>
          </div>
          <input id="judul" className={`${INP} mt-2`} placeholder="Ketik judul Karil, atau gunakan Brainstorming Judul" value={judul} onChange={(e) => setJudul(e.target.value)} />
        </div>

        <div className={`${KARTU} space-y-4 p-6 scroll-mt-28 transition-shadow`}>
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
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className={`${KARTU} space-y-4 p-6`}>
            <label className={LBL}>Identitas Penulis</label>
            <input className={INP} placeholder="Nama lengkap" defaultValue={nama} />
            <input className={INP} placeholder="NIM" />
            <input className={INP} placeholder="Universitas / institusi" defaultValue={afiliasi} />
          </div>

          <div className={`${KARTU} space-y-3 p-6`}>
            <label className={LBL}>Template Karil <span className="font-normal text-muted-fg">(opsional)</span></label>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-md border border-dashed border-line p-5 text-center hover:border-brand-blue/50">
              <Ikon nama="upload" className="size-7 text-muted" />
              <span className="text-xs font-semibold text-brand-dark">Unggah template (.pdf/.docx, ≤10MB) — boleh dilewati</span>
              <span className="text-[11px] text-muted">Bila diunggah: font, margin, penomoran &amp; sistematika Word mengikuti template. Bila tidak: format Panduan Karil UT (MKWI4560).</span>
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => pilihBerkasUmum(e, 'template')} />
              {berkasTpl ? <span className="rounded-chip bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue">{berkasTpl}</span> : null}
            </label>
          </div>
        </div>

        <div className={`${KARTU} space-y-3 p-6`}>
          <label className={LBL}>Fenomena di Lokasi Penelitian <span className="font-normal text-muted-fg">(opsional)</span></label>
          <p className="text-xs text-muted-fg">Data/kondisi nyata di lapangan (angka, kejadian, hasil observasi awal) agar latar belakang &amp; pembahasan Karil berbasis fakta, bukan generik.</p>
          <textarea className={TXTAREA} placeholder="Contoh: Di SMAN 1 X, 62% siswa belum memanfaatkan e-library; rata-rata skor literasi digital 48/100 (survei 2024)…" value={fenomena} onChange={(e) => setFenomena(e.target.value)}></textarea>
          <label className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line p-3 text-center hover:border-brand-blue/50">
            <Ikon nama="upload" className="size-5 text-muted" />
            <span className="text-xs font-semibold text-brand-dark">Unggah file pendukung (.pdf/.docx, ≤10MB)</span>
            <input type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => pilihBerkasUmum(e, 'pendukung')} />
            {berkasPendukung ? <span className="rounded-chip bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue">{berkasPendukung}</span> : null}
          </label>
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="quote" className="size-4" /></span>
            <div className="min-w-0">
              <h2 className="font-heading text-sm text-brand-dark">Pengaturan sitasi</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Sesuaikan referensi dan format penulisan dengan kebutuhan Karil-mu.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className={LBL_XS}>Sortir tahun (minimal)</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="" onChange={(e) => { setTahunMin(e.target.value); toast(e.target.value ? `Sortir tahun minimum: ${e.target.value}.` : 'Sortir tahun: semua tahun.', 'info'); }}>
                  <option value="">Semua</option>
                  {TAHUN.map((y) => <option key={y} value={String(y)}>{y}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={LBL_XS}>Referensi dari</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="id" onChange={(e) => { setRefDari(e.target.value); toast(`Referensi dari: ${e.target.options[e.target.selectedIndex].text}.`, 'info'); }}>
                  <option value="all">Indonesia + Internasional</option>
                  <option value="id">Utama Indonesia</option>
                  <option value="id_saja">Bahasa Indonesia saja</option>
                  <option value="en">Utama Internasional</option>
                </select>
                <Ikon nama="chevron-down" className={CHV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={LBL_XS}>Gaya sitasi</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="APA 7th" onChange={(e) => { setGaya(e.target.value); toast(`Gaya sitasi: ${e.target.value}.`, 'info'); }}>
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
                <select className={SEL} defaultValue="id" onChange={(e) => { setBahasa(e.target.value); toast(`Bahasa penulisan: ${e.target.value}.`, 'info'); }}>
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
              <p className="mt-0.5 text-xs text-muted-fg">Karil UT umumnya 10–20 halaman (di luar Daftar Pustaka).</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setHalaman((h) => Math.max(10, h - 1))} className={STEP_BTN}>−</button>
              <input type="number" min="10" max="20" value={halaman} onChange={(e) => setHalaman(Number(e.target.value))} className="h-9 w-16 rounded-md border border-line-kuat bg-card text-center text-sm text-brand-dark" />
              <button type="button" onClick={() => setHalaman((h) => Math.min(20, h + 1))} className={STEP_BTN}>+</button>
              <span className="text-xs text-muted-fg">halaman</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-md border border-line-kuat p-3">
            <div className="min-w-0 flex-1">
              <label className={LBL_SM}>Target jumlah referensi</label>
              <p className="mt-0.5 text-xs text-muted-fg">Minimal 10 sumber, sedikitnya 5 artikel jurnal terbitan 5 tahun terakhir.</p>
            </div>
            <div className="relative w-full min-w-0">
              <select className={SEL_W40} aria-label="Target jumlah referensi" defaultValue="" onChange={(e) => { setTargetRef(e.target.value); toast(e.target.value ? `Target ${e.target.value} referensi.` : 'Jumlah referensi: otomatis.', 'info'); }}>
                <option value="">Otomatis</option>
                <option value="10">± {10}{' referensi'}</option>
                <option value="15">± {15}{' referensi'}</option>
                <option value="20">± {20}{' referensi'}</option>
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
              <p className="mt-0.5 text-xs leading-snug text-muted-fg">Jurnal atau buku pilihanmu — setiap sumber <b>wajib dikutip</b> di Karil dan masuk Daftar Pustaka.</p>
            </div>
            <span className="shrink-0 rounded-chip bg-secondary px-2.5 py-1 text-[11px] font-semibold text-muted-fg">{sumber.length}/{10}{' sumber'}</span>
          </div>
          <div className="space-y-4">
            <div>
              <input type="file" accept=".pdf" className={FILE_INP} onChange={pilihFileSumber} />
              <p className="mt-1 text-[11px] text-muted">Maks 15MB. PDF hasil scan tak bisa dibaca otomatis.</p>
              <div className="mt-3 space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input className={DOI_INP} placeholder="atau tempel DOI / tautan doi.org, mis. 10.1234/jurnal.2023.5" aria-label="DOI referensi" value={doi} onChange={(e) => setDoi(e.target.value)} />
                  <button type="button" onClick={tambahDOI} disabled={!doi.trim()} className={DOI_BTN}><Ikon nama="plus" className="size-3.5" /> Tambah lewat DOI</button>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                  <span>Tak punya PDF maupun DOI?</span>
                  <button type="button" onClick={() => manual('artikel')} className="font-semibold text-brand-blue hover:underline">Isi manual (artikel)</button>
                  <span aria-hidden="true">·</span>
                  <button type="button" onClick={() => manual('buku')} className="font-semibold text-brand-blue hover:underline">Isi manual (buku)</button>
                </div>
                {sumber.length ? (
                  <div className="space-y-2 rounded-md border border-line-kuat bg-card p-2.5">
                    <p className="text-[11px] font-semibold text-muted-fg">Sumber ditambahkan ({sumber.length}/10)</p>
                    {sumber.map((s) => (
                      <div key={s.id} className="flex items-center gap-2">
                        <span className="shrink-0 rounded-chip bg-secondary px-1.5 py-0.5 text-[10px] font-bold uppercase text-muted-fg">{s.jenis}</span>
                        <input className={INP} placeholder="Judul / identitas sumber" value={s.judul} onChange={(e) => ubahJudulSumber(s.id, e.target.value)} />
                        <button type="button" title="Hapus sumber" onClick={() => hapusSumber(s.id)} className="shrink-0 rounded p-1 text-muted hover:text-danger"><Ikon nama="trash2" className="size-4" /></button>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <button type="submit" disabled={kirim} className={SUBMIT_BTN + ' h-12 px-7 text-base w-full'}><Ikon nama="sparkles" className="size-4" />{' Lanjut Generate '}{'Karil'}</button>
      </form>
    </div>
  );
}
