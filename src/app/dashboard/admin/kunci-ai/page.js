import { getDb } from '@/lib/db.js';
import { PENYEDIA, ringkasKunci, jalurAi } from '@/lib/ai-provider';
import { StatCard, Judul, Badge } from '@/components/AdminUi';
import KunciAiAksi from '@/components/KunciAiAksi';

// Halaman khusus: kelola BANYAK kunci AI + urutan fallback.
// Halaman ini TIDAK ada di capture live (docs/live-capture/fresh) sehingga
// penambahan route tidak mengubah identitas banding 199/0.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Kunci AI (Fallback)' };

export default async function AdminKunciAiPage() {
  const db = getDb();
  const kunci = ringkasKunci(db);
  const jalur = jalurAi(db).length;
  const tambahan = kunci.filter((k) => !k.utama).length;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard label="Kunci di Jalur Fallback" nilai={`${jalur}`} sub="termasuk kunci utama (prioritas 0)" ikon="list-checks" warna={jalur > 1 ? 'hijau' : 'merah'} />
        <StatCard label="Kunci Tambahan" nilai={`${tambahan}`} sub="disimpan di .data/db.json (tidak masuk repo)" ikon="settings" warna="biru" />
        <StatCard label="Provider Dikenali" nilai={`${PENYEDIA.length}`} sub="Ollama, OpenAI, Groq, Gemini, DeepSeek, OpenRouter, TokenHarbor, xAI, Mistral, Together, LM Studio, Kustom" ikon="sparkles" warna="ungu" />
      </div>

      <section className="card-pad">
        <Judul
          ikon="list-checks"
          judul="Kunci AI & Urutan Fallback"
          sub="Tambah beberapa kunci sekaligus (mis. dua akun TokenHarbor + satu Groq). Sistem mencoba sesuai Prioritas; kunci yang kena limit otomatis dilewati."
          aksi={<Badge warna={jalur > 1 ? 'hijau' : 'abu'}>{jalur} kunci siap</Badge>}
        />
        <div className="mt-3">
          <KunciAiAksi awal={kunci} penyedia={PENYEDIA} />
        </div>
      </section>
    </div>
  );
}