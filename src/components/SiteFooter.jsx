import Link from 'next/link';
import Ikon from './Ikon';

const BRAND = 'Mantra Riset';
const tahun = new Date().getFullYear();

const UNDUH = 'inline-flex items-center border border-white/15 bg-[#0b0b0f] text-left text-white shadow-md transition hover:bg-black hover:shadow-lg active:scale-[0.98] dark:border-white/25 min-w-[9rem] gap-2 rounded-lg px-3 py-1.5';
const TAUTAN_KOL = 'text-[13px] text-muted-fg transition-colors hover:text-brand-dark hover:underline hover:underline-offset-2';

const PRODUK = [
  ['Fitur', '/fitur'],
  ['Cari Artikel Jurnal', '/asisten'],
  ['Coba Dasbor Tanpa Daftar', '/dashboard/member'],
  ['Plugin Word', '/plugin-word'],
  ['Harga', '/harga'],
  ['FAQ', '/faq'],
];
const PERUSAHAAN = [
  ['Tentang', '/tentang'],
  ['Kontak', '/kontak'],
  ['Blog', '/blog'],
];
const LEGAL = [
  ['Syarat & Ketentuan', '/syarat'],
  ['Kebijakan Privasi', '/privasi'],
  ['Kebijakan Refund', '/refund'],
];

// Ikon lucide yang belum ada di Ikon.jsx (laptop/smartphone/tablet-smartphone).
function IkonApp({ nama, className }) {
  const isi = {
    laptop: (
      <>
        <path d="M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z" />
        <path d="M20.054 15.987H3.946" />
      </>
    ),
    smartphone: (
      <>
        <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
        <path d="M12 18h.01" />
      </>
    ),
    'tablet-smartphone': (
      <>
        <rect width="10" height="14" x="3" y="8" rx="2" />
        <path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4" />
        <path d="M8 18h.01" />
      </>
    ),
  }[nama];
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-${nama} ${className}`} aria-hidden="true">
      {isi}
    </svg>
  );
}

function Kolom({ judul, tautan }) {
  return (
    <div>
      <h4 className="text-xs font-semibold text-brand-dark">{judul}</h4>
      <ul className="mt-4 space-y-2.5">
        {tautan.map(([label, href]) => (
          <li key={href}>
            <Link href={href} className={TAUTAN_KOL}>{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-8 pt-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Mantra Riset — Beranda" className="group flex items-center gap-2.5 transition-opacity hover:opacity-90">
              <img src="/logo-mantra.svg" alt="Mantra Riset" className="shrink-0 transition-transform duration-200 group-hover:scale-105 h-7 w-auto" />
              <span className="font-heading font-bold tracking-tight text-brand-dark text-[1.0625rem]">Mantra Riset</span>
            </Link>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-muted-fg">Platform AI untuk mahasiswa S1–S3 dan peneliti. Susun skripsi, tesis, disertasi, hingga artikel jurnal (SINTA & Scopus) secara otomatis — lengkap dengan referensi jurnal valid, verifikasi sitasi yang bisa diklik, parafrase anti-plagiasi, dan ekspor Word/PPT.</p>
            <div className="mt-6 max-w-xs">
              <h4 className="text-xs font-semibold text-brand-dark">Kontak Support</h4>
              <ul className="mt-3 space-y-2.5 text-[13px] text-muted-fg">
                <li className="flex gap-2">
                  <Ikon nama="map-pin" tebal={1.75} className="mt-0.5 size-4 shrink-0 text-muted-fg" />
                  <span>Komplek Bojong Malaka Indah Blok G7 No. 15, Bojong Malaka, Baleendah, Kabupaten Bandung, Jawa Barat</span>
                </li>
                <li>
                  <a href="mailto:official@mantrariset.com" className="flex gap-2 transition-colors hover:text-brand-blue">
                    <Ikon nama="mail" tebal={1.75} className="mt-0.5 size-4 shrink-0 text-muted-fg" />
                    <span>official@mantrariset.com</span>
                  </a>
                </li>
                <li>
                  <a href="/wa-admin?teks=Halo%20Admin%20Mantra%20Riset%2C%20saya%20ingin%20bertanya." target="_blank" rel="noopener noreferrer" className="flex gap-2 transition-colors hover:text-brand-blue">
                    <Ikon nama="message-circle" tebal={1.75} className="mt-0.5 size-4 shrink-0 text-muted-fg" />
                    <span>WhatsApp Admin</span>
                  </a>
                </li>
              </ul>
            </div>
            <p className="mt-6 text-xs font-semibold text-brand-dark">Download aplikasi</p>
            <div className="flex flex-wrap items-center gap-3 mt-2 justify-start">
              <button type="button" aria-label="Download untuk Komputer" className={UNDUH}>
                <IkonApp nama="laptop" className="shrink-0 size-5" />
                <span className="leading-none">
                  <span className="block font-medium text-white/80 text-[9px]">Download untuk</span>
                  <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-sm">Komputer</span>
                </span>
              </button>
              <button type="button" aria-label="Download untuk Android" className={UNDUH}>
                <IkonApp nama="smartphone" className="shrink-0 size-5" />
                <span className="leading-none">
                  <span className="block font-medium text-white/80 text-[9px]">Download untuk</span>
                  <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-sm">Android</span>
                </span>
              </button>
              <button type="button" aria-label="Download untuk iPhone & iPad" className={UNDUH}>
                <IkonApp nama="tablet-smartphone" className="shrink-0 size-5" />
                <span className="leading-none">
                  <span className="block font-medium text-white/80 text-[9px]">Download untuk</span>
                  <span className="mt-0.5 block whitespace-nowrap font-semibold tracking-tight text-sm">iPhone & iPad</span>
                </span>
              </button>
            </div>
          </div>
          <Kolom judul="Produk" tautan={PRODUK} />
          <Kolom judul="Perusahaan" tautan={PERUSAHAAN} />
          <Kolom judul="Legal" tautan={LEGAL} />
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line pt-5 text-xs text-muted-fg sm:flex-row sm:items-center">
          <p>© {tahun} {BRAND}. Seluruh hak cipta dilindungi.</p>
          <p>Dibuat untuk mahasiswa Indonesia.</p>
        </div>
      </div>
    </footer>
  );
}
