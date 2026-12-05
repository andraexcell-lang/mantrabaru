import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Temukan Novelty" };

export default function Page() {
  return (
    <ToolPage
      kind="novelty"
      judul="Temukan Novelty"
      desc="Petakan teori, populasi, metode, dan celah kebaruan penelitian Anda."
      kredit={TOOL_FORM["novelty"].kredit}
    />
  );
}
