import PageHero from '@/components/PageHero';
import KontakForm from '@/components/KontakForm';
import { KONTAK } from '@/lib/seed/konten.js';

export const metadata = { title: 'Kontak' };

export default function KontakPage() {
  return (
    <>
      <PageHero eyebrow="Kontak" judul="Ada yang bisa kami bantu?" desc="Tim dukungan aktif Senin–Jumat, 09.00–17.00 WIB." />
      <div className="container-x grid gap-8 py-12 lg:grid-cols-[1.4fr_1fr]">
        <KontakForm />
        <div className="space-y-4">
          <div className="card-pad">
            <p className="h-title text-lg">Email</p>
            <ul className="muted mt-3 space-y-2">
              <li>Umum: <strong>{KONTAK.email}</strong></li>
              <li>Billing: <strong>{KONTAK.billing}</strong></li>
              <li>Privasi: <strong>{KONTAK.privasi}</strong></li>
            </ul>
          </div>
          <div className="card-pad">
            <p className="h-title text-lg">WhatsApp & alamat</p>
            <p className="muted mt-3">{KONTAK.wa}</p>
            <p className="muted">{KONTAK.alamat}</p>
            <p className="muted mt-2 text-xs">{KONTAK.jam}</p>
          </div>
        </div>
      </div>
    </>
  );
}
