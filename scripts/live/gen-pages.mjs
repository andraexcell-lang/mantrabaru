import fs from 'node:fs';
import path from 'node:path';

const base = 'src/app/dashboard/member';
const simple = [
  ['dosen-ai', 'Tanya Dosen AI', 'Tanya apa saja tentang naskahmu', 'Konsultasi metodologi dengan dosen AI. Pilih karakter penguji, pembimbing, atau metodolog.'],
  ['kelayakan-judul', 'Kelayakan Judul', 'Kelayakan Judul', 'Skor kelayakan judul, kekuatan, celah penelitian, dan saran perbaikan.'],
  ['novelty', 'Temukan Novelty', 'Temukan Novelty', 'Petakan teori, populasi, metode, dan celah kebaruan penelitian Anda.'],
  ['citation', 'Cari Artikel', 'Cari Artikel', 'Telusuri jurnal SINTA & Scopus, lalu ekspor ke RIS/CSV (Mendeley/Zotero).'],
  ['cari-ebook', 'Cari Ebook', 'Cari Ebook', 'Telusuri buku dan ebook akademik berdasarkan judul, penulis, atau ISBN.'],
  ['verifikasi-referensi', 'Verifikasi Referensi & Kutipan', 'Verifikasi Referensi & Kutipan', 'Periksa apakah setiap klaim benar-benar didukung artikel.'],
  ['revisi', 'Lab Revisi', 'Lab Revisi', 'Revisi terarah sesuai instruksi pembimbing, per paragraf.'],
  ['rapihkan', 'Rapihkan Dokumen', 'Rapihkan Dokumen', 'Format ulang dokumen mengikuti pedoman kampus/APA 7.'],
  ['parafrase', 'Parafrase', 'Parafrase', 'Parafrase kalimat per kalimat tanpa mengubah makna.'],
  ['penulisan', 'Penulisan AI', 'Penulisan AI', 'Tulis bagian naskah dengan sitasi otomatis sesuai gaya yang dipilih.'],
  ['karil', 'Karil UT', 'Karil UT', 'Karya ilmiah Universitas Terbuka (MKWI4560) sesuai format resmi.'],
  ['artikel-scopus', 'Buat Artikel Scopus', 'Buat Artikel Scopus', 'Artikel berbahasa Inggris dengan protokol PRISMA opsional.'],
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