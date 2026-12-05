import fs from 'node:fs';
import path from 'node:path';

const base = 'src/app/dashboard/member';
const simple = [
  ['dosen-ai', 'Tanya Dosen AI', 'Tanya apa saja tentang naskahmu', 'Privat — tidak tampil di grup, tidak terlihat pengguna lain. Dosen AI membaca isi babmu lalu menjawab seperti dosen pembimbing.'],
  ['kelayakan-judul', 'Kelayakan Judul', 'Kelayakan Judul', 'Tulis judul penelitianmu — dapatkan skor kelayakan, kekuatan, celah penelitian yang bisa digarap, dan saran penajamannya. Gratis, tanpa kredit.'],
  ['novelty', 'Temukan Novelty', 'Temukan Novelty', 'Tulis topik atau calon judulmu. Sistem membaca ratusan artikel terbit, lalu menunjukkan apa yang sudah diteliti — teori, populasi, metode, dan variabel moderasi yang pernah dicoba.'],
  ['citation', 'Cari Artikel', 'Cari Artikel', 'Jurnal ber-DOI · tabel Gap & Hasil dari abstrak · saring tahun, bahasa, SINTA/Scopus · gratis, tanpa kredit'],
  ['cari-ebook', 'Cari Ebook', 'Cari Ebook', 'Buku teks & ebook · tabel ringkasan isi & relevansi · penulis, penerbit, ISBN · tautan baca bila tersedia · sitasi siap salin · gratis, tanpa kredit'],
  ['verifikasi-referensi', 'Verifikasi Referensi & Kutipan', 'Verifikasi Referensi & Kutipan', 'Unggah .docx · cek referensi nyata & bisa diakses · cek kutipan mendukung · cocokkan sitasi ↔ Daftar Pustaka'],
  ['revisi', 'Lab Revisi', 'Lab Revisi', 'Pilih proyek & sub-bab, lalu tulis instruksi revisi. AI akan merevisi otomatis dan file Word-mu langsung ter-update. Skripsi, tesis, disertasi, hingga artikel bisa direvisi di sini.'],
  ['rapihkan', 'Rapihkan Dokumen', 'Rapihkan Dokumen', 'Periksa skor format naskah Word, rapikan margin, huruf, spasi, judul, nomor, daftar isi, dan nomor halaman — isi naskah tidak diubah'],
  ['parafrase', 'Parafrase', 'Parafrase', 'Tulis ulang naskah formal dengan kalimat baru tanpa menggeser maknanya — alur antarparagraf tetap terjaga.'],
  ['penulisan', 'Penulisan AI', 'Penulisan AI', 'Ruang menulis bebas dengan sitasi otomatis: tulis atau tempel teks, blok sebuah kalimat, klik Tambah Sitasi — sistem mencarikan artikel pendukung dan memasukkan bodynote APA 7.'],
  ['karil', 'Karil UT', 'Karil UT', 'Karya Ilmiah (artikel ilmiah) Universitas Terbuka · MKWI4560'],
  ['artikel-scopus', 'Buat Artikel Scopus', 'Buat Artikel Scopus', 'Artikel berbahasa Inggris siap submit ke jurnal terindeks Scopus (Q1–Q4).'],
];

for (const [slug, title, h1, desc] of simple) {
  const dir = path.join(base, slug);
  fs.mkdirSync(dir, { recursive: true });
  const src = `import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: ${JSON.stringify(title)} };

export default function Page() {
  return (
    <ToolPage
      kind=${JSON.stringify(slug)}
      judul=${JSON.stringify(h1)}
      desc=${JSON.stringify(desc)}
      kredit={TOOL_FORM[${JSON.stringify(slug)}].kredit}
    />
  );
}
`;
  fs.writeFileSync(path.join(dir, 'page.js'), src);
  console.log('dibuat:', path.join(dir, 'page.js'));
}