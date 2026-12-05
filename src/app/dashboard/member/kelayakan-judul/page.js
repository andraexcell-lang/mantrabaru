import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Kelayakan Judul" };

export default function Page() {
  return (
    <ToolPage
      kind="kelayakan-judul"
      judul="Kelayakan Judul"
      desc="Tulis judul penelitianmu — dapatkan skor kelayakan, kekuatan, celah penelitian yang bisa digarap, dan saran penajamannya. Gratis, tanpa kredit."
      kredit={TOOL_FORM["kelayakan-judul"].kredit}
    />
  );
}
