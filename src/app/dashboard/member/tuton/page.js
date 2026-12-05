import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Tuton UT' };

export default function Page() {
  return (
    <ToolPage
      kind="tuton"
      judul="Tuton UT"
      desc="Bantu jawab soal tutorial online Universitas Terbuka (BJT)."
      kredit={TOOL_FORM.tuton.kredit}
      fields={[
        { type: 'heading', label: 'Mata kuliah' },
        { name: 'mk', label: 'Mata kuliah', type: 'text', placeholder: 'mis. Manajemen Strategik' },
        { name: 'kode', label: 'Kode mata kuliah', type: 'text', placeholder: 'mis. MKWI4560' },
        { type: 'heading', label: 'Identitas di sampul BJT' },
        { name: 'nama', label: 'Nama', type: 'text' },
        { name: 'nim', label: 'NIM', type: 'text' },
        { name: 'upbjj', label: 'UPBJJ', type: 'text', placeholder: 'mis. UT Palembang' },
        { name: 'soal', label: 'Soal diskusi tuton', type: 'textarea', required: true, rows: 6 },
      ]}
    />
  );
}