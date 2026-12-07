import Ikon from '@/components/Ikon';

export const metadata = { title: 'Kontak' };

const KARTU = [
  {
    href: '/cdn-cgi/l/email-protection#523d34343b313b333e123f333c262033203b2137267c313d3f',
    ikon: 'mail',
    judul: 'Email',
    ketHtml:
      '<span class="__cf_email__" data-cfemail="e9868f8f808a808885a98488879d9b889b809a8c9dc78a8684">[email&#160;protected]</span>',
  },
  { href: '/wa-admin?teks=Halo%20Admin%20Mantra%20Riset%2C%20saya%20ingin%20bertanya.', ikon: 'message-circle', judul: 'WhatsApp', ket: 'Chat tim kami' },
  { href: 'https://instagram.com/mantrariset', ikon: 'instagram', judul: 'Instagram', ket: '@mantrariset' },
];

export default function Page() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue">Kontak</span>
        <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">Ada pertanyaan? Kami siap bantu</h1>
        <p className="mt-4 text-lg text-muted-fg">Pilih kanal yang paling nyaman untukmu.</p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {KARTU.map((k) => (
            <a key={k.judul} href={k.href} target="_blank" rel="noopener noreferrer" className="rounded-card bg-card p-6 shadow-soft transition-all duration-300 hover:border-line-kuat">
              <span className="mx-auto flex size-12 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama={k.ikon} className="size-6" /></span>
              <h3 className="mt-4 font-heading text-brand-dark">{k.judul}</h3>
              <p
                className="mt-1 text-sm text-muted-fg"
                {...(k.ketHtml ? { dangerouslySetInnerHTML: { __html: k.ketHtml } } : { children: k.ket })}
              />
            </a>
          ))}
        </div>
        <div className="mt-6 flex items-start justify-center gap-3 rounded-card bg-card p-6 text-left shadow-soft">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="map-pin" className="size-6" /></span>
          <div>
            <h3 className="font-heading text-brand-dark">Alamat Usaha</h3>
            <p className="mt-1 text-sm text-muted-fg">Komplek Bojong Malaka Indah Blok G7 No. 15, Bojong Malaka, Baleendah, Kabupaten Bandung, Jawa Barat</p>
          </div>
        </div>
      </div>
    </section>
  );
}
