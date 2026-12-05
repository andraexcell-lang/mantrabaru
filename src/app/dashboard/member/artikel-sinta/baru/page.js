import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Buat Artikel Sinta' };

export default function Page() {
  return (
    <ToolPage
      kind="artikel-sinta"
      judul="Buat Artikel Sinta"
      desc="Susun artikel IMRAD/SLR siap submit ke jurnal SINTA, lengkap dengan sitasi dan daftar rujukan."
      kredit={TOOL_FORM['artikel-sinta'].kredit}
      fields={[
        { name: 'judul', label: 'Judul artikel', type: 'text', required: true },
        { name: 'abstrak', label: 'Abstrak penelitian', type: 'textarea', required: true, rows: 6 },
        { name: 'jenis', label: 'Jenis', type: 'select', options: ['Penelitian empiris (IMRAD)', 'SLR / PRISMA'] },
        { name: 'issn', label: 'ISSN jurnal target', type: 'text', placeholder: 'mis. 2549-1234' },
        { type: 'heading', label: 'Pengaturan sitasi' },
        { name: 'gayaSitasi', label: 'Gaya sitasi', type: 'select', options: ['APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago'] },
        { name: 'tahun', label: 'Rentang tahun referensi', type: 'select', options: ['2022 ke atas', '2020 ke atas', '2018 ke atas', 'Semua'] },
        { type: 'heading', label: 'Referensi dari luar (Opsional)' },
        { name: 'referensi', label: 'DOI / daftar pustaka tambahan', type: 'textarea', rows: 4, placeholder: 'Tempel DOI atau daftar pustaka yang ingin dipakai.' },
      ]}
    />
  );
}