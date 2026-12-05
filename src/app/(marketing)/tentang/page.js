import PageHero from '@/components/PageHero';
import { KONTAK, STATISTIK } from '@/lib/seed/konten.js';
import { Stat } from '@/components/Bits';

export const metadata = { title: 'Tentang' };

export default function TentangPage() {
  return (
    <>
      <PageHero eyebrow="Tentang" judul="Membantu mahasiswa menyelesaikan penelitian dengan jujur" desc="Mantra Riset adalah alat bantu penulisan akademik. Bukan jasa pembuatan skripsi, tetapi rekan kerja yang mempercepat proses berpikir Anda." />
      <div className="container-x space-y-12 py-12">
        <div className="grid gap-4 sm:grid-cols-4">
          {STATISTIK.map((s) => <div key={s.label} className="card-pad"><Stat {...s} /></div>)}
        </div>
        <section className="grid gap-6 lg:grid-cols-3">
          {[
            ['Prinsip kami', 'Transparansi kredit, referensi yang bisa diverifikasi, dan draf yang selalu bisa Anda periksa. Tidak ada klaim berlebihan.'],
            ['Cara kami bekerja', 'Metadata jurnal diambil dari sumber ber-DOI (Crossref, OpenAlex, DOAJ) dan direktori SINTA. Setiap kutipan dapat dicek ke sumber aslinya.'],
            ['Batas yang kami pegang', 'AI menghasilkan draf, bukan karya akhir. Integritas akademik tetap milik Anda. Kami memblokir crawler AI agar data pengguna tidak dipakai melatih model lain.'],
          ].map(([j, d]) => (
            <div key={j} className="card-pad"><p className="h-title text-lg">{j}</p><p className="muted mt-2">{d}</p></div>
          ))}
        </section>
        <section className="card-pad">
          <h2 className="h-title text-xl">Kontak</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div><p className="muted text-xs">Umum</p><p className="font-semibold">{KONTAK.email}</p></div>
            <div><p className="muted text-xs">Billing</p><p className="font-semibold">{KONTAK.billing}</p></div>
            <div><p className="muted text-xs">Privasi</p><p className="font-semibold">{KONTAK.privasi}</p></div>
            <div><p className="muted text-xs">Jam layanan</p><p className="font-semibold">{KONTAK.jam}</p></div>
          </div>
        </section>
      </div>
    </>
  );
}
