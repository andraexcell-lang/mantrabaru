import Link from 'next/link';
import { KONTAK } from '@/lib/seed/konten.js';

const KOL = [
  { judul: 'Produk', item: [['Fitur', '/fitur'], ['Paket & Harga', '/paket'], ['Asisten AI', '/asisten'], ['Plugin Word', '/plugin-word'], ['Coba Gratis', '/coba']] },
  { judul: 'Sumber', item: [['Panduan', '/panduan'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Tentang', '/tentang'], ['Kontak', '/kontak']] },
  { judul: 'Legal', item: [['Syarat & Ketentuan', '/syarat'], ['Kebijakan Privasi', '/privasi'], ['Kebijakan Refund', '/refund'], ['Word Add-in', '/word-addin']] },
];

export default function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-line bg-card">
      <div className="container-x grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-blue text-lg font-black text-white">M</span>
            <span className="h-title text-lg">Mantra Riset</span>
          </div>
          <p className="muted mt-4 max-w-xs">Alat bantu penulisan akademik berbasis AI: skripsi, tesis, disertasi, dan artikel jurnal dengan referensi nyata.</p>
          <p className="muted mt-4 text-xs">{KONTAK.alamat} · {KONTAK.jam}</p>
          <p className="muted mt-1 text-xs">{KONTAK.email}</p>
        </div>
        {KOL.map((k) => (
          <div key={k.judul}>
            <p className="h-title mb-3 text-sm">{k.judul}</p>
            <ul className="space-y-2">
              {k.item.map(([label, href]) => (
                <li key={href}><Link href={href} className="text-sm text-muted-fg transition hover:text-brand-blue">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-fg sm:flex-row">
          <p>© {new Date().getFullYear()} Mantra Riset. Draf AI wajib diverifikasi sebelum diserahkan.</p>
          <p>Dibangun dengan Next.js · Ditenagai referensi ber-DOI (Crossref/OpenAlex/DOAJ)</p>
        </div>
      </div>
    </footer>
  );
}
