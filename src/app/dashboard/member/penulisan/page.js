import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Penulisan AI" };

export default function Page() {
  return (
    <ToolPage
      kind="penulisan"
      judul="Penulisan AI"
      desc="Tulis bagian naskah dengan sitasi otomatis sesuai gaya yang dipilih."
      kredit={TOOL_FORM["penulisan"].kredit}
    />
  );
}
