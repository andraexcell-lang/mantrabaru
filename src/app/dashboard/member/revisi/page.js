import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Lab Revisi" };

export default function Page() {
  return (
    <ToolPage
      kind="revisi"
      judul="Lab Revisi"
      desc="Pilih proyek & sub-bab, lalu tulis instruksi revisi. AI akan merevisi otomatis dan file Word-mu langsung ter-update. Skripsi, tesis, disertasi, hingga artikel bisa direvisi di sini."
      kredit={TOOL_FORM["revisi"].kredit}
    />
  );
}
