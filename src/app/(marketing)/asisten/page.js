import { SLASH_ASISTEN } from '@/lib/seed/tools.js';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { title: 'Asisten AI' };

export default function AsistenPage() {
  return (
    <>
      <PageHero eyebrow="Asisten AI" judul="Ngobrol dengan asisten riset Anda" desc="Ketik perintah slash untuk aksi cepat, atau tanya bebas soal metodologi, referensi, dan penyusunan naskah." />
      <div className="container-x grid gap-8 py-12 lg:grid-cols-2">
        <div className="card-pad">
          <h2 className="h-title mb-4 text-xl">Perintah slash</h2>
          <ul className="divide-y divide-line">
            {SLASH_ASISTEN.map((s) => (
              <li key={s.cmd} className="flex items-center justify-between py-3">
                <code className="rounded-lg bg-brand-light px-2.5 py-1 text-sm font-semibold text-brand-blue dark:bg-blue-950">{s.cmd}</code>
                <span className="muted">{s.desc}</span>
              </li>
            ))}
          </ul>
          <Link href="/daftar" className="btn-primary mt-6 w-full">Buka asisten di dasbor</Link>
        </div>
        <div className="card-pad">
          <h2 className="h-title mb-4 text-xl">Contoh percakapan</h2>
          <div className="space-y-3">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-brand-blue px-4 py-2.5 text-sm text-white">/cari artikel self-regulated learning</div>
            <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-2.5 text-sm leading-6">
              Artikel relevan:<br />• <strong>Self-regulated learning and academic achievement</strong> — Zimmerman &amp; Martinez-Pons (2023), Review of Educational Research, Scopus Q1. https://doi.org/10.3102/00346543…
            </div>
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-brand-blue px-4 py-2.5 text-sm text-white">/kelayakan judul Pengaruh literasi digital terhadap kinerja guru</div>
            <div className="max-w-[90%] rounded-2xl rounded-bl-sm border border-line bg-surface px-4 py-2.5 text-sm leading-6">
              Skor kelayakan: <strong>87/100</strong> (Sangat layak).<br />Saran: tambahkan lokus &amp; periode penelitian.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
