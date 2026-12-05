import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Verifikasi Referensi & Kutipan" };

export default function Page() {
  return (
    <ToolPage
      kind="verifikasi-referensi"
      judul="Verifikasi Referensi & Kutipan"
      desc="Periksa apakah setiap klaim benar-benar didukung artikel."
      kredit={TOOL_FORM["verifikasi-referensi"].kredit}
    />
  );
}
