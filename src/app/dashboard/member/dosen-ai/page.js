import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Tanya Dosen AI" };

export default function Page() {
  return (
    <ToolPage
      kind="dosen-ai"
      judul="Tanya apa saja tentang naskahmu"
      desc="Konsultasi metodologi dengan dosen AI. Pilih karakter penguji, pembimbing, atau metodolog."
      kredit={TOOL_FORM["dosen-ai"].kredit}
    />
  );
}
