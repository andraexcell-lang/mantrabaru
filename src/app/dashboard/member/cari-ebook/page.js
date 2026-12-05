import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Cari Ebook" };

export default function Page() {
  return (
    <ToolPage
      kind="cari-ebook"
      judul="Cari Ebook"
      desc="Buku teks & ebook · tabel ringkasan isi & relevansi · penulis, penerbit, ISBN · tautan baca bila tersedia · sitasi siap salin · gratis, tanpa kredit"
      kredit={TOOL_FORM["cari-ebook"].kredit}
    />
  );
}
