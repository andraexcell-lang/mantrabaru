import RapihkanLive from '@/components/RapihkanLive';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Rapihkan Dokumen' };

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl space-y-3">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h1 className="font-heading text-lg text-brand-dark">Rapihkan Dokumen</h1>
        <p className="text-xs text-muted-fg">Periksa skor format naskah Word, rapikan margin, huruf, spasi, judul, nomor, daftar isi, dan nomor halaman — isi naskah tidak diubah</p>
      </div>
      <RapihkanLive />
    </div>
  );
}
