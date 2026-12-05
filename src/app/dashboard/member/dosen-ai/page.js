import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Tanya Dosen AI" };

export default function Page() {
  return (
    <ToolPage
      kind="dosen-ai"
      judul="Tanya apa saja tentang naskahmu"
      desc="Privat — tidak tampil di grup, tidak terlihat pengguna lain. Dosen AI membaca isi babmu lalu menjawab seperti dosen pembimbing."
      kredit={TOOL_FORM["dosen-ai"].kredit}
    />
  );
}
