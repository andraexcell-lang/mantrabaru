import Link from 'next/link';
import { KAMPUS_LIVE, KAMPUS_TERATAS } from '@/lib/seed/kampus-live';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pedoman Kampus' };

export default async function PedomanKampusPage({ searchParams }) {
  const { q = '' } = await searchParams;
  const kunci = String(q).toLowerCase().trim();
  const cocok = (k) => !kunci || k.nama.toLowerCase().includes(kunci) || k.kota.toLowerCase().includes(kunci) || k.slug.includes(kunci);

  const teratas = KAMPUS_LIVE.filter((k) => KAMPUS_TERATAS.includes(k.slug)).slice(0, 12);
  const semua = KAMPUS_LIVE.filter(cocok).sort((a, b) => a.nama.localeCompare(b.nama, 'id'));

  const Kartu = ({ k }) => (
    <Link href={`/dashboard/member/pedoman-kampus/${k.slug}`} className="group flex h-full flex-col items-center gap-2 rounded-xl border border-line bg-card p-3 text-center shadow-soft transition-all hover:-translate-y-px hover:border-brand-blue/40">
      <span className="grid h-16 w-16 place-items-center rounded-lg bg-white p-1.5 dark:bg-white/95">
        <span className="text-lg font-black text-brand-blue">{k.slug.slice(0, 3).toUpperCase()}</span>
      </span>
      <span className="line-clamp-2 text-sm font-semibold leading-snug text-slate-700 dark:text-slate-200">{k.nama}</span>
      <span className="muted text-xs">{k.kota}</span>
      {!k.tersedia && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] text-muted-fg dark:bg-slate-800">Pedoman belum tersedia</span>}
    </Link>
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="h-title text-2xl">Pilih pedoman kampus untuk mengerjakan skripsi, tesis, dan disertasi</h1>
        <p className="muted mt-1 text-sm">Lihat struktur bab, isi tiap sub-bab, dan format penulisan sesuai pedoman kampusmu — lalu buat proyek langsung darinya.</p>
      </div>

      <form className="mb-6">
        <input name="q" defaultValue={q} className="field" placeholder="Cari nama atau singkatan kampus, mis. UNPAM, Universitas Negeri Yogyakarta…" />
      </form>

      {!kunci && (
        <section className="mb-6">
          <h2 className="mb-2 text-[15px] font-semibold">Kampus teratas</h2>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {teratas.map((k) => <Kartu key={k.slug} k={k} />)}
          </div>
        </section>
      )}

      <section className="space-y-2">
        <h2 className="text-[15px] font-semibold">{kunci ? `Hasil pencarian (${semua.length})` : `Semua kampus (${KAMPUS_LIVE.length})`}</h2>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {semua.map((k) => <Kartu key={k.slug} k={k} />)}
        </div>
        {semua.length === 0 && <p className="muted text-sm">Tidak ada kampus yang cocok dengan “{q}”.</p>}
      </section>
    </div>
  );
}
