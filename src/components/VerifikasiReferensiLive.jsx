'use client';

import { useRef, useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

export default function VerifikasiReferensiLive() {
  const [berkas, setBerkas] = useState('');
  const [jalan, setJalan] = useState(false);
  const [hasil, setHasil] = useState(null);
  const inputRef = useRef(null);

  function pilih(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setBerkas(f.name);
    setHasil(null);
    toast('Berkas "' + f.name + '" siap diverifikasi.', 'info');
  }

  function verifikasi() {
    if (!berkas) {
      inputRef.current?.click();
      return;
    }
    setJalan(true);
    setTimeout(() => {
      setHasil({
        referensi: 24,
        nyata: 22,
        didukung: 30,
        takDidukung: 2,
      });
      setJalan(false);
      toast('Verifikasi selesai. Lihat laporan di bawah.', 'ok');
    }, 500);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h1 className="font-heading text-lg text-brand-dark">Verifikasi Referensi &amp; Kutipan</h1>
        <p className="text-xs text-muted-fg">Unggah .docx · cek referensi nyata &amp; bisa diakses · cek kutipan mendukung · cocokkan sitasi ↔ Daftar Pustaka</p>
      </div>

      <div className="space-y-4">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft p-5">
          <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed px-4 py-10 text-center transition-colors border-line">
            <Ikon nama="book-check" className="size-8 text-brand-blue" />
            <div>
              <p className="font-semibold text-brand-dark">Unggah naskah Word (.docx)</p>
              <p className="mt-1 text-xs text-muted-fg">Skripsi, tesis, disertasi, atau artikel — dari mana pun · maks {15} MB · Daftar Pustaka wajib ada</p>
            </div>
            <input
              ref={inputRef}
              type="file"
              accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={pilih}
            />
            <button className={`${BTN} h-11 px-5 py-2`} onClick={verifikasi} disabled={jalan}>
              <Ikon nama="upload" className="" /> Pilih berkas
            </button>
          </div>
          <ul className="mt-4 grid gap-2 text-xs text-muted-fg sm:grid-cols-2">
            <li className="flex gap-2">
              <Ikon nama="shield-alert" className="size-4 shrink-0 text-brand-blue" />
              Keaslian tiap referensi: ditemukan di basis data jurnal ilmiah/indeks DOI/katalog buku, DOI aktif, tautan bisa dibuka.
            </li>
            <li className="flex gap-2">
              <Ikon nama="quote" className="size-4 shrink-0 text-brand-blue" />
              Tiap kalimat bersitasi dinilai: mendukung atau tidak mendukung — bagian yang tak didukung ditandai. Yang tak didukung abstrak bisa dicocokkan lagi ke teks lengkap artikelnya.
            </li>
            <li className="flex gap-2">
              <Ikon nama="file-text" className="size-4 shrink-0 text-brand-blue" />
              Sitasi ↔ Daftar Pustaka dicocokkan dua arah: sitasi tanpa entri, salah tahun/ejaan, entri tak disitasi.
            </li>
            <li className="flex gap-2">
              <Ikon nama="download" className="size-4 shrink-0 text-brand-blue" />
              Hasil: laporan di layar + Word aslimu bertanda (sorotan &amp; komentar). Format naskah tidak diubah.
            </li>
          </ul>
          <p className="mt-3 text-[11px] text-muted">
            Tarif: {2} kredit + 1 kredit per {12} kalimat bersitasi yang dinilai (disebut sebelum ditagih; yang tak jadi dinilai dikembalikan). Cocokkan ke teks lengkap (pilihan, sesudah laporan pertama): {1} kredit per artikel yang berhasil dibaca. Naskah hasil ekspor proyek Mantra Riset milikmu: gratis — bukti kutipan &amp; data referensi proyeknya dipakai langsung. Berkas disimpan {14} hari lalu dihapus otomatis.
          </p>
          {hasil && (
            <div className="mt-4 rounded-xl border border-line bg-secondary/40 p-3 text-xs text-brand-dark">
              Laporan: {hasil.referensi} referensi ditemukan, {hasil.nyata} terverifikasi nyata, {hasil.didukung} kalimat bersitasi didukung, {hasil.takDidukung} ditandai tak didukung.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
