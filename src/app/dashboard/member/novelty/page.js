import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Temukan Novelty" };

export default function Page() {
  return (
    <ToolPage
      kind="novelty"
      judul="Temukan Novelty"
      desc="Tulis topik atau calon judulmu. Sistem membaca ratusan artikel terbit, lalu menunjukkan apa yang sudah diteliti — teori, populasi, metode, dan variabel moderasi yang pernah dicoba."
      kredit={TOOL_FORM["novelty"].kredit}
    />
  );
}
