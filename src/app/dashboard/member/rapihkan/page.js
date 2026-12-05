import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Rapihkan Dokumen" };

export default function Page() {
  return (
    <ToolPage
      kind="rapihkan"
      judul="Rapihkan Dokumen"
      desc="Periksa skor format naskah Word, rapikan margin, huruf, spasi, judul, nomor, daftar isi, dan nomor halaman — isi naskah tidak diubah"
      kredit={TOOL_FORM["rapihkan"].kredit}
    />
  );
}
