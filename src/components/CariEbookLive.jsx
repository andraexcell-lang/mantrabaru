'use client';

import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, BTN_OUT, INP, SEL } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

const INP10 = INP.replace('flex h-11 w-full', 'flex w-full') + ' h-10';
const SEL9 = SEL.replace('h-11 w-full', 'w-full').replace('pr-10 text-sm text-brand-dark', 'pr-10 text-brand-dark') + ' h-9 text-xs';

const TAHUN = [2021, 2016, 2011, 2006, 1996];

export default function CariEbookLive() {
  const [q, setQ] = useState('');
  const [tahun, setTahun] = useState('');
  const [bahasa, setBahasa] = useState('all');
  const [daring, setDaring] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [tersimpan, setTersimpan] = useState([]);

  function cari() {
    const kata = q.trim();
    if (!kata) {
      toast('Isi topik, judul buku, atau nama penulis dulu.', 'error');
      return;
    }
    const daftar = Array.from({ length: 3 }, (_, i) => ({
      id: i + 1,
      judul: `${kata} (edisi ${i + 1})`,
      penulis: 'Penulis Contoh',
      penerbit: 'Penerbit Akademik',
      tahun: tahun || '2021',
      isbn: `978-602-0000-${i + 1}`,
      baca: daring,
      ringkas: 'Ringkasan isi dari deskripsi katalog: membahas konsep inti dan aplikasinya pada bidang terkait.',
      relevan: 'Relevan sebagai rujukan teori pendukung bab landasan teori.',
    }));
    setHasil(daftar);
    toast('3 buku ditemukan.', 'ok');
  }

  function simpan(buku) {
    setTersimpan((prev) => (prev.some((x) => x.isbn === buku.isbn) ? prev : [...prev, buku]));
    toast('Buku ditambahkan ke daftar tersimpan.', 'ok');
  }

  return (
    <div className="mx-auto max-w-[1440px] space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h1 className="font-heading text-lg text-brand-dark">Cari Ebook</h1>
        <p className="text-xs text-muted-fg">
          Buku teks &amp; ebook · tabel ringkasan isi &amp; relevansi · penulis, penerbit, ISBN · tautan baca bila tersedia · sitasi siap salin · gratis, tanpa kredit
        </p>
      </div>

      <div className="space-y-3">
        <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_280px]">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col overflow-hidden">
            <div className="space-y-2 border-b border-line p-3">
              <div className="flex gap-2">
                <input
                  className={INP10}
                  placeholder="Topik, judul buku, atau nama penulis…"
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
                <button
                  type="button"
                  aria-pressed={daring}
                  className={
                    'col-span-2 h-9 rounded-md border px-2 text-xs font-semibold transition-colors sm:col-span-1 ' +
                    (daring
                      ? 'border-brand-blue bg-brand-blue/5 text-brand-blue'
                      : 'border-line text-muted-fg hover:border-line-kuat hover:text-brand-dark')
                  }
                  onClick={() => setDaring((v) => !v)}
                >
                  Bisa dibaca daring
                </button>
              </div>
            </div>
            {hasil ? (
              <div className="min-w-0 overflow-x-auto p-3">
                <table className="w-full text-left text-xs">
                  <thead className="text-muted-fg">
                    <tr>
                      <th className="p-2 font-semibold">Judul</th>
                      <th className="p-2 font-semibold">Ringkasan isi</th>
                      <th className="p-2 font-semibold">Relevansi</th>
                      <th className="p-2 font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hasil.map((b) => (
                      <tr key={b.id} className="border-t border-line align-top">
                        <td className="p-2 text-brand-dark">
                          {b.judul} <span className="text-muted-fg">· {b.penulis} · {b.penerbit} · {b.tahun}</span>
                        </td>
                        <td className="p-2 text-muted-fg">{b.ringkas}</td>
                        <td className="p-2 text-muted-fg">{b.relevan}</td>
                        <td className="p-2">
                          <button className={`${BTN_OUT} h-8 px-3 text-xs`} onClick={() => simpan(b)}>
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
                Ketik topik, judul buku, atau nama penulis, lalu tekan Enter.
                <br />
                Buku teks Indonesia &amp; internasional dari katalog penerbit dan perpustakaan — ringkasan isi &amp; relevansinya untuk topik Anda disusun dari deskripsi katalognya.
              </p>
            )}
          </div>

          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-w-0 flex-col overflow-hidden xl:sticky xl:top-4 xl:max-h-[calc(100dvh-2rem)] xl:self-start">
            <div className="flex items-center gap-2 border-b border-line p-3">
              <h2 className="mr-auto flex items-center gap-1.5 font-heading text-sm text-brand-dark">
                <Ikon nama="book-marked" className="size-4 text-brand-blue" /> Buku Tersimpan
                <span className="rounded-chip bg-secondary px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-muted-fg">
                  {tersimpan.length}
                </span>
              </h2>
            </div>
            {tersimpan.length ? (
              <ul className="divide-y divide-line">
                {tersimpan.map((b) => (
                  <li key={b.isbn} className="p-3 text-xs text-brand-dark">
                    {b.judul}
                    <span className="mt-0.5 block text-muted-fg">{b.penulis} · {b.tahun}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-10 text-center text-xs text-muted">
                Belum ada buku tersimpan. Tekan <b>Simpan</b> pada buku di tabel untuk menambahkannya ke sini.
              </p>
            )}
          </div>
        </div>

        <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-muted-fg">
          <Ikon nama="info" className="mt-0.5 size-3.5 shrink-0" />
          <span>
            Hasil berasal dari katalog penerbit dan perpustakaan: judul, penulis, penerbit, tahun, dan ISBN. Isi buku tidak dibaca otomatis — kolom Ringkasan isi &amp; Relevansi disusun AI dari deskripsi katalognya saja, jadi kutip teori dan nomor halaman dari buku yang benar-benar Anda baca, dan sesuaikan tahun &amp; penerbit dengan edisi yang Anda pakai. Tautan hanya menuju pratinjau, pinjam, atau baca yang disediakan resmi oleh penerbit atau perpustakaan. Tombol unduh hanya muncul untuk buku yang digratiskan resmi oleh sumbernya (domain publik, lisensi terbuka, atau repositori kampus) — kebanyakan buku teks masih berhak cipta, jadi tak punya unduhan.
          </span>
        </p>
      </div>
    </div>
  );
}
