'use client';

import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, BTN_OUT, INP, SEL } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

const INP10 = INP.replace('flex h-11 w-full', 'flex w-full') + ' h-10';
const SEL9 = SEL.replace('h-11 w-full', 'w-full').replace('pr-10 text-sm text-brand-dark', 'pr-10 text-brand-dark') + ' h-9 text-xs';
const BTN_BASE = BTN.replace('font-sans text-sm font-medium', 'font-sans font-medium');

const TAHUN = [];
for (let y = 2026; y >= 2006; y -= 1) TAHUN.push(y);

export default function CitationLive() {
  const [q, setQ] = useState('');
  const [tahun, setTahun] = useState('');
  const [bahasa, setBahasa] = useState('all');
  const [indeks, setIndeks] = useState('all');
  const [hasil, setHasil] = useState(null);
  const [refs, setRefs] = useState([]);

  function cari() {
    const kata = q.trim();
    if (!kata) {
      toast('Isi topik atau judul artikel dulu.', 'error');
      return;
    }
    const daftar = Array.from({ length: 3 }, (_, i) => ({
      id: i + 1,
      judul: `${kata} — kajian ${tahun || 'terbaru'} (${i + 1})`,
      jurnal: indeks === 'scopus' ? 'Scopus Q1' : 'Sinta S2',
      doi: `10.1000/contoh.${i + 1}`,
      gap: 'Gap penelitian: variabel kontekstual belum banyak diuji pada sampel serupa.',
      hasil: 'Hasil: pengaruh positif signifikan, dimoderasi oleh kondisi lingkungan.',
    }));
    setHasil(daftar);
    toast('3 artikel ber-DOI ditemukan.', 'ok');
  }

  function simpan(artikel) {
    setRefs((prev) => (prev.some((x) => x.doi === artikel.doi) ? prev : [...prev, artikel]));
    toast('Artikel ditambahkan ke Daftar Referensi.', 'ok');
  }

  function ekspor() {
    if (!refs.length) return;
    toast('Ekspor ' + refs.length + ' referensi (Excel).', 'ok');
  }

  function doi() {
    toast('Hanya artikel ber-DOI yang ditampilkan.', 'info');
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h1 className="font-heading text-lg text-brand-dark">Cari Artikel</h1>
        <p className="text-xs text-muted-fg">Jurnal ber-DOI · tabel Gap &amp; Hasil dari abstrak · saring tahun, bahasa, SINTA/Scopus · gratis, tanpa kredit</p>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col overflow-hidden">
          <div className="space-y-2 border-b border-line p-3">
            <div className="flex gap-2">
              <input
                className={INP10}
                placeholder="Topik atau judul artikel…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') cari();
                }}
              />
              <button className={`${BTN} py-2 h-10 shrink-0 px-4`} aria-label="Cari" onClick={cari}>
                <Ikon nama="search" className="size-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:max-w-xl sm:grid-cols-3">
              <div className="relative w-full min-w-0">
                <select className={SEL9} value={tahun} onChange={(e) => setTahun(e.target.value)}>
                  <option value="">Semua tahun</option>
                  {TAHUN.map((y) => (
                    <option key={y} value={y}>
                      Sejak {y}
                    </option>
                  ))}
                </select>
                <Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" />
              </div>
              <div className="relative w-full min-w-0">
                <select className={SEL9} value={bahasa} onChange={(e) => setBahasa(e.target.value)}>
                  <option value="all">Semua bahasa</option>
                  <option value="id">Indonesia</option>
                  <option value="en">Inggris</option>
                </select>
                <Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="relative w-full min-w-0">
                  <select className={SEL9} value={indeks} onChange={(e) => setIndeks(e.target.value)}>
                    <option value="all">Semua indeks</option>
                    <option value="sinta">Sinta (Indonesia)</option>
                    <option value="scopus">Scopus (internasional)</option>
                    <option value="acak">Acak</option>
                  </select>
                  <Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" />
                </div>
              </div>
            </div>
          </div>
          {hasil ? (
            <div className="min-w-0 overflow-x-auto p-3">
              <table className="w-full text-left text-xs">
                <thead className="text-muted-fg">
                  <tr>
                    <th className="p-2 font-semibold">Judul</th>
                    <th className="p-2 font-semibold">Gap</th>
                    <th className="p-2 font-semibold">Hasil</th>
                    <th className="p-2 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {hasil.map((a) => (
                    <tr key={a.id} className="border-t border-line align-top">
                      <td className="p-2 text-brand-dark">
                        {a.judul} <span className="text-muted-fg">· {a.jurnal}</span>
                      </td>
                      <td className="p-2 text-muted-fg">{a.gap}</td>
                      <td className="p-2 text-muted-fg">{a.hasil}</td>
                      <td className="p-2">
                        <button className={`${BTN_OUT} h-8 px-3 text-xs`} onClick={() => simpan(a)}>
                          Simpan
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="px-4 py-10 text-center text-xs leading-relaxed text-muted">
              Ketik topik atau judul, lalu tekan Enter.
              <br />
              Hasilnya tabel: Gap &amp; Hasil tiap artikel diringkas dari abstraknya — tambah kolom lain bila perlu.
              <br />
              Hanya artikel ber-DOI yang ditampilkan — semuanya bisa disitasi.
            </p>
          )}
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col overflow-hidden xl:sticky xl:top-4 xl:max-h-[calc(100dvh-2rem)] xl:self-start">
          <div className="space-y-2 border-b border-line p-3">
            <h2 className="flex items-center gap-1.5 font-heading text-sm text-brand-dark">
              <Ikon nama="book-open" className="size-4 text-brand-blue" /> Daftar Referensi
              <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-muted-fg">
                {refs.length}
              </span>
            </h2>
            <div className="flex gap-1.5">
              <button className={`${BTN_BASE} h-8 flex-1 px-3 text-xs`} disabled={refs.length === 0} onClick={ekspor}>
                <Ikon nama="download" className="size-3.5" /> Ekspor Excel
              </button>
              <button className={`${BTN_OUT} h-8 shrink-0 px-3 text-xs`} onClick={doi}>
                <Ikon nama="link2" className="size-3.5" /> DOI
              </button>
            </div>
          </div>
          {refs.length ? (
            <ul className="divide-y divide-line">
              {refs.map((a) => (
                <li key={a.doi} className="p-3 text-xs text-brand-dark">
                  {a.judul}
                  <span className="mt-0.5 block text-muted-fg">{a.doi}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-10 text-center text-xs text-muted">
              Belum ada referensi tersimpan. Tekan <b>Simpan</b> pada artikel di tabel untuk menambahkannya ke sini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
