import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Parafrase" };

export default function Page() {
  return (
    <ToolPage
      kind="parafrase"
      judul="Parafrase"
      desc="Tulis ulang naskah formal dengan kalimat baru tanpa menggeser maknanya — alur antarparagraf tetap terjaga."
      kredit={TOOL_FORM["parafrase"].kredit}
    />
  );
}
