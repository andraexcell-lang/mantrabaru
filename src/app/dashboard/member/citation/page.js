import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Cari Artikel" };

export default function Page() {
  return (
    <ToolPage
      kind="citation"
      judul="Cari Artikel"
      desc="Telusuri jurnal SINTA & Scopus, lalu ekspor ke RIS/CSV (Mendeley/Zotero)."
      kredit={TOOL_FORM["citation"].kredit}
    />
  );
}
