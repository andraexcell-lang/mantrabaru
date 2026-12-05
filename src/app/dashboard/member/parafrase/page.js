import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Parafrase" };

export default function Page() {
  return (
    <ToolPage
      kind="parafrase"
      judul="Parafrase"
      desc="Parafrase kalimat per kalimat tanpa mengubah makna."
      kredit={TOOL_FORM["parafrase"].kredit}
    />
  );
}
