import { notFound } from 'next/navigation';
import ToolPage from '@/components/ToolPage';
import { TOOL_FORM, TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';

const KETERANGAN = {
  'dosen-ai': 'Dosen AI menjawab dengan gaya yang Anda pilih. 1 kredit per pertanyaan.',
  brainstorming: 'Hasilkan 5–10 judul beserta variabel, metode, dan catatan kelayakan.',
  'kelayakan-judul': 'Skor 0–100, kekuatan, celah penelitian, dan saran perbaikan. Gratis.',
  novelty: 'Petakan teori, populasi, metode, serta celah kebaruan penelitian Anda.',
  citation: 'Cari jurnal SINTA & Scopus, lalu ekspor ke RIS atau CSV (Mendeley/Zotero).',
  'cari-ebook': 'Telusuri buku dan ebook akademik berdasarkan judul, penulis, atau ISBN.',
  parafrase: 'Ubah diksi tanpa menghilangkan makna. 1 kredit per proses (maks. 3.000 kata).',
  revisi: 'Tempel catatan pembimbing, sistem menghasilkan revisi terarah per paragraf.',
  rapihkan: 'Format ulang dokumen mengikuti pedoman kampus/APA 7.',
  penulisan: 'Tulis bagian naskah dengan sitasi otomatis sesuai gaya yang dipilih.',
  'verifikasi-referensi': 'Setiap klaim diperiksa: didukung atau perlu bukti tambahan.',
  'artikel-sinta': 'Susun artikel IMRAD/SLR siap submit ke jurnal SINTA. 13 kredit.',
  'artikel-scopus': 'Artikel berbahasa Inggris dengan protokol PRISMA opsional. 13 kredit.',
  karil: 'Karya ilmiah Universitas Terbuka (MKWI4560) sesuai format resmi. 13 kredit.',
  custom: 'Lanjutkan skripsi yang sudah berjalan tanpa mengulang bab sebelumnya. 6 kredit.',
  tuton: 'Jawaban diskusi tuton UT yang runtut dan berbasis rujukan.',
  impor: 'Tempel daftar pustaka, DOI, BibTeX, atau RIS untuk diimpor menjadi referensi.',
};

export async function generateMetadata({ params }) {
  const { alat } = await params;
  return { title: TOOLS[alat]?.label || 'Alat' };
}

export default async function HalamanAlat({ params }) {
  const { alat } = await params;
  const cfg = TOOL_FORM[alat];
  if (!cfg) notFound();
  const tool = TOOLS[alat] || {};
  return (
    <ToolPage
      kind={alat}
      judul={tool.label}
      desc={tool.desc}
      catatan={KETERANGAN[alat]}
      kredit={cfg.kredit}
    />
  );
}