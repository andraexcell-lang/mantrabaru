'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

// Beri garis biru + bisa diklik pada sitasi (Author, tahun)
function tautkanSitasi(html = '') {
  return String(html).replace(/\(([A-Z][A-Za-z&.\s-]{2,80}?,\s?\d{4}[a-z]?)\)/g,
    (m, isi) => `<span class="cursor-pointer border-b border-brand-blue text-brand-blue" title="Kalimat pendukung dari artikel asli beserta nomor halaman dan tautan ke penerbit">${m}</span>`);
}

const BAB_LIVE = [
  { nomor: 1, judul: 'Pendahuluan', status: 'aktif', sub: 7 },
  { nomor: 2, judul: 'Tinjauan Pustaka', status: 'terkunci', sub: 5 },
  { nomor: 3, judul: 'Metodologi', status: 'terkunci', sub: 5 },
  { nomor: 4, judul: 'Hasil Penelitian dan Pembahasan', status: 'terkunci', sub: 4 },
  { nomor: 5, judul: 'Penutup', status: 'terkunci', sub: 2 },
];

export default function CobaHasil({ proyek, daftarPustaka = [] }) {
  const [persen, setPersen] = useState(3);
  const [selesai, setSelesai] = useState(false);
  const [bukaBuka, setBukaBuka] = useState(false);

  useEffect(() => {
    const tangga = [3, 6, 19, 100];
    let i = 0;
    const t = setInterval(() => {
      i++;
      if (i >= tangga.length) { clearInterval(t); setSelesai(true); return; }
      setPersen(tangga[i]);
    }, 900);
    return () => clearInterval(t);
  }, []);

  const bab1 = proyek.bab?.find((b) => b.nomor === 1);
  const latar = bab1?.sub?.find((s) => /latar belakang/i.test(s.judul));
  const kontenLatar = useMemo(() => tautkanSitasi(latar?.konten || ''), [latar?.konten]);

  return (
    <div className="container-x max-w-5xl py-10">
      <div className="mb-4">
        <Link href="/coba/skripsi" className="muted text-xs">← Coba lagi</Link>
      </div>

      {/* Header + progres */}
      <div className="card-pad mb-5 border-brand-blue/30 bg-brand-light dark:bg-slate-800">
        {!selesai ? (
          <>
            <p className="text-sm font-semibold">AI sedang menulis contoh Bab I.</p>
            <p className="muted mt-1 text-xs">⏱ 1–3 menit. Referensi jurnal nyata sedang dicari &amp; kutipannya diperiksa sesuai judulmu.</p>
            <div className="mt-3 h-2 rounded-full bg-white/60 dark:bg-slate-900">
              <div className="h-2 rounded-full bg-brand-blue transition-all duration-700" style={{ width: `${persen}%` }} />
            </div>
            <p className="muted mt-1 text-xs">Menulis contoh Bab I untuk judulmu. • Latar Belakang {persen}%</p>
          </>
        ) : (
          <p className="text-sm font-semibold">✅ Contoh Bab I selesai ditulis. Buka semua isi dengan mengaktifkan paket.</p>
        )}
      </div>

      {/* Identitas + bab */}
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="min-w-0">
          <h1 className="h-title text-2xl leading-8">{proyek.judul}</h1>
          <p className="muted mt-1 text-sm">{proyek.nama && proyek.nama !== '(Nama Mahasiswa)' ? `${proyek.nama} · NIM ${proyek.nim} · ` : ''}{proyek.jenjang} · {proyek.metode} · {proyek.jurusan} · {proyek.kampus}</p>

          {/* Daftar bab */}
          <div className="card-pad mt-5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Struktur naskah</p>
            <ul className="mt-3 space-y-2">
              {BAB_LIVE.map((b) => (
                <li key={b.nomor} className={`flex items-center justify-between rounded-xl border p-3 ${b.status === 'aktif' ? 'border-brand-blue/40 bg-brand-light dark:bg-slate-800' : 'border-line'}`}>
                  <div>
                    <p className="text-sm font-semibold">BAB {['I', 'II', 'III', 'IV', 'V'][b.nomor - 1]} — {b.judul}</p>
                    <p className="muted text-xs">{b.sub} sub-bab</p>
                  </div>
                  {b.status === 'aktif'
                    ? <span className="badge-blue">Aktif</span>
                    : <span className="badge-gray">Belum selesai · Terkunci 🔒</span>}
                </li>
              ))}
              <li className="flex items-center justify-between rounded-xl border border-line p-3">
                <div><p className="text-sm font-semibold">DAFTAR PUSTAKA</p><p className="muted text-xs">{daftarPustaka.length} referensi jurnal</p></div>
                <span className="badge-gray">Terkunci 🔒</span>
              </li>
            </ul>
          </div>

          {/* Halaman depan */}
          <div className="card-pad mt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Halaman depan skripsi</p>
              <button className="btn-ghost btn-sm" onClick={() => setBukaBuka((v) => !v)}>{bukaBuka ? 'Sembunyikan' : 'Tampilkan'}</button>
            </div>
            {bukaBuka && (
              <div className="mt-4 space-y-6">
                {(proyek.depan || []).map((d) => (
                  <div key={d.judul} className="rounded-xl border border-line p-4">
                    <p className="mb-2 text-center text-xs font-bold uppercase tracking-wide text-slate-500">{d.judul}</p>
                    <div className="prose-naskah text-sm" dangerouslySetInnerHTML={{ __html: d.isi }} />
                  </div>
                ))}
              </div>
            )}
            {!bukaBuka && <p className="muted mt-2 text-xs">Sampul, lembar persetujuan, pengesahan, pernyataan keaslian, kata pengantar, abstrak, daftar isi/tabel/gambar.</p>}
          </div>

          {/* BAB I */}
          <div className="card-pad mt-5">
            <p className="h-title text-lg">BAB I PENDAHULUAN</p>
            <div className="prose-naskah mt-4" dangerouslySetInnerHTML={{ __html: `<h3>1.1 Latar Belakang</h3>${kontenLatar}` }} />
            <div className="mt-4 rounded-xl border border-dashed border-line bg-surface p-4 text-center dark:bg-slate-800/50">
              <p className="text-sm font-semibold">Buka semua isi — aktifkan paket</p>
              <p className="muted mt-1 text-xs">Sisa sub-bab Bab I (Identifikasi Masalah sampai Sistematika Penulisan) serta Bab II–V terbuka setelah paket aktif.</p>
            </div>
            <p className="muted mt-3 text-[11px]">Sitasi yang bergaris biru bisa diklik — muncul kalimat pendukung dari artikel aslinya beserta nomor halaman, dan tautan ke penerbitnya.</p>
          </div>

          {/* Daftar pustaka */}
          <div className="card-pad mt-5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">DAFTAR PUSTAKA</p>
            <p className="muted mt-1 text-xs">{daftarPustaka.length} referensi jurnal yang dipakai contoh Bab I ini — klik untuk membuka artikel aslinya.</p>
            <ol className="mt-3 space-y-2 text-sm">
              {daftarPustaka.map((d, i) => {
                const doi = (d.match(/doi\.org\/(.+)$/) || [])[1];
                return (
                  <li key={i} className="flex gap-2">
                    <span className="muted">{i + 1}.</span>
                    <span>{d} {doi && <a href={`https://doi.org/${doi}`} target="_blank" rel="noreferrer" className="text-brand-blue hover:underline">[buka]</a>}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Upsell */}
        <aside className="space-y-4">
          <div className="card-pad border-brand-gold/40">
            <p className="h-title text-base">Skripsimu siap ditulis penuh</p>
            <p className="muted mt-2 text-sm">Yang kamu lihat di bawah ini asli hasil AI untuk judulmu — bukan contoh orang lain. Aktifkan Paket Mahasiswa untuk menulis Bab I–V penuh.</p>
            <ul className="muted mt-3 space-y-1.5 text-xs">
              <li>✓ Bab I–IV 6 kredit/bab · Bab V 2 kredit</li>
              <li>✓ Referensi jurnal nyata + pemeriksaan kutipan</li>
              <li>✓ Unduh Word, ekspor PPT, mode Word</li>
            </ul>
            <Link href="/paket" className="btn-primary mt-4 w-full">Aktifkan &amp; Tulis Penuh — Rp 92.650</Link>
            <p className="muted mt-2 text-center text-[11px]">110 kredit · 45 hari · bayar sekali via QRIS</p>
          </div>
          <div className="card-pad">
            <p className="h-title text-base">Lanjutkan</p>
            <p className="muted mt-2 text-sm">Buat akun untuk menyimpan, melanjutkan bab lain, dan mengunduh .docx.</p>
            <Link href="/daftar" className="btn-secondary mt-3 w-full btn-sm">Daftar gratis</Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
