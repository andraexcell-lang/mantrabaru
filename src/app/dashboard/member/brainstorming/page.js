import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Brainstorming Judul' };

export default function Page() {
  return (
    <ToolPage
      kind="brainstorming"
      judul="Brainstorming Judul"
      desc="Hasilkan 5–10 judul beserta variabel, metode, dan catatan kelayakan."
      kredit={TOOL_FORM.brainstorming.kredit}
      fields={[
        { type: 'heading', label: 'Topik penelitian' },
        { name: 'bidang', label: 'Bidang / konsentrasi', type: 'text', required: true, placeholder: 'Manajemen SDM' },
        { name: 'topik', label: 'Topik atau fenomena', type: 'textarea', required: true, placeholder: 'Fenomena turnover pada startup teknologi' },
        { type: 'heading', label: 'Jenis dan metode' },
        { name: 'metode', label: 'Metode', type: 'select', options: ['Kuantitatif', 'Kualitatif', 'Mixed Method'] },
        { name: 'jenjang', label: 'Jenjang', type: 'select', options: ['S1', 'S2', 'S3'] },
        { type: 'heading', label: 'Pengaturan variabel' },
        { name: 'jumlah', label: 'Jumlah judul', type: 'select', options: ['5', '8', '10'] },
      ]}
    />
  );
}