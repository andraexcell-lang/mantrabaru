import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Lab Revisi" };

export default function Page() {
  return (
    <ToolPage
      kind="revisi"
      judul="Lab Revisi"
      desc="Revisi terarah sesuai instruksi pembimbing, per paragraf."
      kredit={TOOL_FORM["revisi"].kredit}
    />
  );
}
