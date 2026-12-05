import { KAMPUS_TERATAS } from '@/lib/seed/kampus-live';
import { daftarKampusPedoman } from '@/lib/pedoman-data';
import DaftarKampus from '@/components/DaftarKampus';
import Ikon from '@/components/Ikon';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Pedoman Kampus' };

export default function PedomanKampusPage() {
  const kampus = daftarKampusPedoman();

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <Ikon nama="landmark" className="size-5" />
        </span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">
            Pilih pedoman kampus untuk mengerjakan skripsi, tesis, dan disertasi
          </h1>
          <p className="mt-0.5 text-sm text-muted-fg">
            Lihat struktur bab, isi tiap sub-bab, dan format penulisan sesuai pedoman kampusmu — lalu buat proyek
            langsung darinya.
          </p>
        </div>
      </div>

      <DaftarKampus kampus={kampus} teratas={KAMPUS_TERATAS} />

      <p className="text-xs text-muted-fg">
        Mantra Riset tidak berafiliasi dengan kampus mana pun; logo milik kampus masing-masing.
      </p>
    </div>
  );
}
