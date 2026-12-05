import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Cari Artikel" };

export default function Page() {
  return (
    <ToolPage
      kind="citation"
      judul="Cari Artikel"
      desc="Jurnal ber-DOI · tabel Gap & Hasil dari abstrak · saring tahun, bahasa, SINTA/Scopus · gratis, tanpa kredit"
      kredit={TOOL_FORM["citation"].kredit}
    />
  );
}
