import ToolPage from '@/components/ToolPage';
import { TOOL_FORM } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: "Penulisan AI" };

export default function Page() {
  return (
    <ToolPage
      kind="penulisan"
      judul="Penulisan AI"
      desc="Ruang menulis bebas dengan sitasi otomatis: tulis atau tempel teks, blok sebuah kalimat, klik Tambah Sitasi — sistem mencarikan artikel pendukung dan memasukkan bodynote APA 7."
      kredit={TOOL_FORM["penulisan"].kredit}
    />
  );
}
