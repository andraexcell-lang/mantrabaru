import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Rapihkan Dokumen" };

export default function Page() {
  return (
    <ToolPage
      kind="rapihkan"
      judul="Rapihkan Dokumen"
      desc="Format ulang dokumen mengikuti pedoman kampus/APA 7."
      kredit={TOOL_FORM["rapihkan"].kredit}
    />
  );
}
