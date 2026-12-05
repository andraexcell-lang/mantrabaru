import { FAQ, KONTAK } from '@/lib/seed/konten.js';
import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { title: 'FAQ' };

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="FAQ" judul="Pertanyaan yang sering diajukan" desc="Belum terjawab? Hubungi tim kami." />
      <div className="container-x max-w-3xl space-y-3 py-12">
        {FAQ.map((f) => (
          <details key={f.q} className="card group p-5">
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="mr-2 text-brand-blue group-open:hidden">＋</span>
              <span className="mr-2 hidden text-brand-blue group-open:inline">−</span>
              {f.q}
            </summary>
            <p className="muted mt-3">{f.a}</p>
          </details>
        ))}
        <div className="card-pad mt-6 text-center">
          <p className="muted">Masih ada pertanyaan? Kirim email ke <strong>{KONTAK.email}</strong> atau WhatsApp {KONTAK.wa}.</p>
          <Link href="/kontak" className="btn-primary mt-4">Hubungi kami</Link>
        </div>
      </div>
    </>
  );
}
