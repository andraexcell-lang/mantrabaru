import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Karil UT" };

export default function Page() {
  return (
    <ToolPage
      kind="karil"
      judul="Karil UT"
      desc="Karya Ilmiah (artikel ilmiah) Universitas Terbuka · MKWI4560"
      kredit={TOOL_FORM["karil"].kredit}
    />
  );
}
