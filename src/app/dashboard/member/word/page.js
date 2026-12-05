import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import WordEditor from '@/components/WordEditor';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Mantra Word' };

export default async function WordPage() {
  const user = await getCurrentUser();
  const db = getDb();
  const proyek = db.proyek.filter((p) => p.userId === user.id).map((p) => JSON.parse(JSON.stringify(p)));
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS.word.ikon} {TOOLS.word.label}</p>
        <h1 className="h-title mt-1 text-2xl">Editor dokumen ala Word</h1>
        <p className="muted mt-1 text-sm">Sunting naskah langsung, simpan otomatis ke proyek, ekspor DOCX. Gratis.</p>
      </div>
      <WordEditor proyek={proyek} />
    </div>
  );
}