import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Kelayakan Judul" };

export default function Page() {
  return (
    <ToolPage
      kind="kelayakan-judul"
      judul="Kelayakan Judul"
      desc="Skor kelayakan judul, kekuatan, celah penelitian, dan saran perbaikan."
      kredit={TOOL_FORM["kelayakan-judul"].kredit}
    />
  );
}
