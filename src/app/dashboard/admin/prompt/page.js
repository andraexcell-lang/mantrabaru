import { getDb } from '@/lib/db.js';
import { StatCard, Judul, Badge } from '@/components/AdminUi';
import { pratinjauPrompt, daftarTugasPrompt } from '@/lib/prompt-mesin';

// Halaman admin: STRUKTUR PROMPT per jenis tugas (bukan satu prompt untuk semua fitur).
// Halaman ini tidak ada di capture live → tidak mengubah identitas banding 199/0.
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin — Struktur Prompt AI' };

export default async function AdminPromptPage() {
  const db = getDb();
  const daftar = pratinjauPrompt(db, '');
  const tugas = daftarTugasPrompt();
  const berbayar = tugas.filter((t) => t.kredit === 'bab').length;
  const denganData = tugas.filter((t) => t.butuhData).length;
  const rata = Math.round(daftar.reduce((a, x) => a + x.panjangPrompt, 0) / (daftar.length || 1));

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-4">
        <StatCard label="Jenis Prompt" nilai={`${tugas.length}`} sub="satu prompt khusus per fitur (bukan satu untuk semua)" ikon="newspaper" warna="ungu" />
        <StatCard label="Tugas Berbayar" nilai={`${berbayar}`} sub="menulis naskah (sub-bab / bab utuh) — potong kredit per bab" ikon="coins" warna="emas" />
        <StatCard label="Alat Bantu Gratis" nilai={`${tugas.length - berbayar}`} sub="abstrak, kerangka, hipotesis, parafrase, dll." ikon="wand-sparkles" warna="hijau" />
        <StatCard label="Butuh Lampiran Data" nilai={`${denganData}`} sub={`rata-rata panjang prompt ± ${rata} karakter`} ikon="clipboard-paste" warna="biru" />
      </div>

      <section className="card-pad">
        <Judul
          ikon="layers"
          judul="Struktur Prompt per Jenis Fitur"
          sub="Setiap tugas punya: (1) peran/system prompt sendiri, (2) blok KONTEKS PROYEK + daftar referensi RAG yang boleh dikutip, (3) instruksi tugas khusus. Klik untuk melihat prompt aslinya."
          aksi={<Badge warna="biru">{tugas.length} prompt</Badge>}
        />
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 pr-3">Tugas (id)</th>
                <th className="py-2 pr-3">Kegunaan</th>
                <th className="py-2 pr-3">Keluaran</th>
                <th className="py-2 pr-3">Kredit</th>
              </tr>
            </thead>
            <tbody>
              {tugas.map((t) => (
                <tr key={t.id} className="border-t border-slate-100 align-top">
                  <td className="py-2 pr-3"><strong>{t.nama}</strong><br /><code className="text-[11px] text-slate-500">{t.id}</code></td>
                  <td className="py-2 pr-3 text-slate-600">{t.deskripsi}</td>
                  <td className="py-2 pr-3 whitespace-nowrap">{t.keluaran}</td>
                  <td className="py-2 pr-3">
                    <Badge warna={t.kredit === 'bab' ? 'emas' : 'hijau'}>{t.kredit === 'bab' ? 'per bab' : 'gratis'}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card-pad">
        <Judul ikon="file-text" judul="Pratinjau prompt (contoh proyek nyata)" sub="Dibangun dari proyek penelitian yang ada di aplikasi ini — tampilan apa adanya (APA, anti-halusinasi sitasi)." />
        <div className="mt-3 space-y-2">
          {daftar.map((p) => (
            <details key={p.id} className="rounded-lg border border-slate-200 bg-white p-3">
              <summary className="cursor-pointer text-sm font-semibold text-slate-800">
                {p.nama} <span className="ml-2 text-[11px] font-normal text-slate-500">{p.id} · system {p.panjangSistem} kar · prompt {p.panjangPrompt} kar</span>
              </summary>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">System prompt (peran)</div>
                  <pre className="max-h-56 overflow-auto rounded bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">{p.sistem}</pre>
                </div>
                <div>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">Prompt tugas</div>
                  <pre className="max-h-80 overflow-auto rounded bg-slate-900 p-3 text-[11px] leading-relaxed text-slate-100">{p.prompt}</pre>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
