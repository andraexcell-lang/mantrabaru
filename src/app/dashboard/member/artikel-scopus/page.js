import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Buat Artikel Scopus" };

export default function Page() {
  return (
    <ToolPage
      kind="artikel-scopus"
      judul="Buat Artikel Scopus"
      desc="Artikel berbahasa Inggris siap submit ke jurnal terindeks Scopus (Q1–Q4)."
      kredit={TOOL_FORM["artikel-scopus"].kredit}
    />
  );
}
