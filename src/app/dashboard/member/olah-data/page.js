import ToolPage from '@/components/ToolPage';
import { OLAH_DATA_ALAT } from '@/lib/seed/akademik';
import { TOOLS } from '@/lib/seed/tools';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Olah Data' };

export default function OlahDataPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS['olah-data'].ikon} {TOOLS['olah-data'].label}</p>
        <h1 className="h-title mt-1 text-2xl">Tujuh alat analisis dalam satu tempat</h1>
        <p className="muted mt-1 text-sm">Pilih alat, tempel data, dan dapatkan tabel + interpretasi siap masuk Bab IV.</p>
      </div>

      <div className="mb-5 grid gap-2 sm:grid-cols-2">
        {OLAH_DATA_ALAT.map((a) => (
          <div key={a.id} className="card p-3">
            <div className="flex items-start justify-between">
              <span className="text-lg">{a.ikon}</span>
              <span className="badge-gold">{a.kredit} kredit / {a.satuan}</span>
            </div>
            <p className="mt-1 text-sm font-semibold">{a.nama}</p>
            <p className="muted mt-0.5 text-xs leading-5">{a.desc}</p>
          </div>
        ))}
      </div>

      <ToolPage
        kind="olah-data"
        judul="Jalankan analisis"
        desc="Tempel data mentah (CSV/tabulasi) atau ringkasan statistik. Hasil berupa tabel dan narasi."
        kredit={3}
        aksi="Analisis data"
        fields={[
          { name: 'alat', label: 'Alat analisis', type: 'select', options: OLAH_DATA_ALAT.map((a) => a.nama.replace('Analisis ', '').replace(' Audio/Video', '')) },
          { name: 'variabel', label: 'Variabel / kolom', type: 'text', placeholder: 'X1, X2, Y' },
          { name: 'data', label: 'Data atau ringkasan', type: 'textarea', required: true, rows: 7, placeholder: 'Tempel data responden, atau ringkasan: n=120, r=0,42, p=0,003 …' },
        ]}
        catatan="Biaya mengikuti alat: Transkripsi 1, SPSS 3, SmartPLS 5, EViews 3, Kualitatif 1, Dokumen 1, Visual 4 kredit."
      />
    </div>
  );
}