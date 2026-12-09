import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getDb } from '@/lib/db';
import WordEditor from '@/components/WordEditor';
import { bacaRekamanStudio } from '@/components/StudioLive';
import { buatKonfigurasi } from '@/lib/ooffice';
import { BTN, BTN_OUT } from '@/lib/kelas.js';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Mode Word' };

// Halaman Studio contoh (rekaman) tidak ada sebagai proyek di basis data replika.
// Naskah live-nya sudah diimpor ke proyek replika di bawah ini, jadi Mode Word untuk
// id rekaman tetap menampilkan editor penuh — sama seperti mantrariset.com.
const PEMETAAN_REKAMAN = {
  '09dbb143-751e-4d62-a514-618c1f349816': '6f36b7fe-3156-45da-8907-df845d161421',
};

export default async function StudioWordPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  const db = getDb();

  // Id rekaman (halaman Studio contoh dari live) diperlakukan lebih dulu: naskahnya
  // sudah diimpor ke proyek replika di bawah ini, jadi Mode Word-nya menampilkan
  // salinan yang sama persis — bukan proyek lain yang kebetulan ber-id sama.
  const idNyata = PEMETAAN_REKAMAN[id];
  const salinan = idNyata ? db.proyek.find((x) => x.id === idNyata) : null;
  if (salinan) {
    // Rekaman Studio boleh dibuka siapa pun yang bisa melihat halamannya; tombol
    // simpan tetap dijaga kepemilikan di server action.
    return (
      <WordEditor
        proyek={[JSON.parse(JSON.stringify(salinan))]}
        idRute={id}
        oo={JSON.parse(JSON.stringify(buatKonfigurasi(salinan, { user, versi: Number(salinan.wordVersi || 1) })))}
      />
    );
  }

  const proyek = db.proyek.find((x) => x.id === id);
  if (proyek) {
    if (user && proyek.userId !== user.id) notFound();
    return (
      <WordEditor
        proyek={[JSON.parse(JSON.stringify(proyek))]}
        idRute={id}
        oo={JSON.parse(JSON.stringify(buatKonfigurasi(proyek, { user, versi: Number(proyek.wordVersi || 1) })))}
      />
    );
  }

  if (bacaRekamanStudio(id)) {
    return (
      <div className="mx-auto max-w-2xl space-y-4 py-6">
        <h1 className="font-heading text-xl text-brand-dark">Mode Word</h1>
        <p className="text-sm text-muted-fg">
          Naskah ini adalah rekaman contoh dari Studio, jadi salinan Word-nya belum tersedia di sini.
          Buat proyek milikmu untuk memakai Mode Word.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href={`/dashboard/member/studio/${id}`} className={`${BTN} h-11 px-5 py-2`}>Kembali ke Studio</Link>
          <Link href="/dashboard/member/proyek" className={`${BTN_OUT} h-11 px-5 py-2`}>Proyek Saya</Link>
        </div>
      </div>
    );
  }
  notFound();
}