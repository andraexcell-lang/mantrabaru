import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Cari Ebook" };

export default function Page() {
  return (
    <ToolPage
      kind="cari-ebook"
      judul="Cari Ebook"
      desc="Telusuri buku dan ebook akademik berdasarkan judul, penulis, atau ISBN."
      kredit={TOOL_FORM["cari-ebook"].kredit}
    />
  );
}
