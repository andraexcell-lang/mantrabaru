import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { KAMPUS_SLUG } from '@/lib/seed/akademik';
import { PEDOMAN_POPULER } from '@/lib/seed/referensi';
import { TOOLS } from '@/lib/seed/tools';
import { tanggal } from '@/lib/ui';
import PedomanForm from '@/components/PedomanForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pedoman Kampus' };

export default async function PedomanKampusPage({ searchParams }) {
  const { q = '' } = await searchParams;
  const user = await getCurrentUser();
  const db = getDb();
  const milikSaya = (db.pedoman || []).filter((p) => p.userId === user.id);

  const kunci = String(q).toLowerCase().trim();
  const hasil = kunci
    ? KAMPUS_SLUG.filter((k) => k.nama.toLowerCase().includes(kunci) || k.kota.toLowerCase().includes(kunci)).slice(0, 24)
    : KAMPUS_SLUG.filter((k) => PEDOMAN_POPULER.includes(k.nama));

  return (
    <div>
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">{TOOLS['pedoman-kampus'].ikon} {TOOLS['pedoman-kampus'].label}</p>
        <h1 className="h-title mt-1 text-2xl">Pedoman kampus</h1>
        <p className="muted mt-1 text-sm">Format resmi {KAMPUS_SLUG.length} kampus diterapkan otomatis ke naskah & ekspor DOCX.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section>
            <h2 className="h-title mb-2 text-base">Pedoman tersimpan</h2>
            <div className="space-y-2">
              {milikSaya.map((p) => (
                <div key={p.id} className="card flex flex-wrap items-center justify-between gap-3 p-3">
                  <div>
                    <p className="text-sm font-semibold">{p.kampus}</p>
                    <p className="muted text-xs">{p.sumber} · {p.ukuran} · {tanggal(p.dibuat)}</p>
                    <p className="muted mt-1 text-xs">{p.format?.font} · spasi {p.format?.spasi} · margin {p.format?.margin} · {p.format?.sitasi}</p>
                  </div>
                  <Link href={`/dashboard/member/pedoman-kampus/${p.slug}`} className="btn-ghost btn-sm">Detail</Link>
                </div>
              ))}
              {milikSaya.length === 0 && <p className="muted text-sm">Belum ada pedoman tersimpan. Tambahkan di samping.</p>}
            </div>
          </section>

          <section>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <h2 className="h-title text-base">Direktori format kampus</h2>
              <form className="flex gap-1.5">
                <input name="q" defaultValue={q} className="field !w-56 !py-1.5 text-sm" placeholder="Cari kampus / kota…" />
                <button className="btn-dark btn-sm">Cari</button>
              </form>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {hasil.map((k) => (
                <Link key={k.slug} href={`/dashboard/member/pedoman-kampus/${k.slug}`} className="card card-pad lift">
                  <p className="text-sm font-semibold">{k.nama}</p>
                  <p className="muted text-xs">{k.kota}</p>
                  <p className="mt-2 text-xs">{k.format.font} · {k.format.spasi} · {k.format.sitasi}</p>
                </Link>
              ))}
              {hasil.length === 0 && <p className="muted text-sm">Tidak ada kampus yang cocok dengan “{q}”.</p>}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div>
            <h2 className="h-title mb-2 text-base">Tambah pedoman</h2>
            <PedomanForm />
          </div>
          <div className="card card-pad">
            <h3 className="text-sm font-semibold">Yang diekstrak</h3>
            <ul className="muted mt-2 space-y-1 text-sm">
              <li>• Font & ukuran (TNR 12, Arial 11, …)</li>
              <li>• Spasi baris (1,5 / 2)</li>
              <li>• Margin 4-3-3-3 cm</li>
              <li>• Gaya sitasi (APA 7, IEEE, …)</li>
              <li>• Penomoran bab & sub-bab</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}