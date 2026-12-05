import PageHero from '@/components/PageHero';
import Link from 'next/link';

export const metadata = { title: 'Plugin Microsoft Word' };

const LANGKAH = [
  'Daftar dan masuk ke akun Mantra Riset Anda.',
  'Buka Pengaturan → Kunci API, lalu buat kunci baru (format mtr_…).',
  'Unduh manifest.xml dari halaman Word Add-in ini.',
  'Sideload ke Word: Windows (folder %APPDATA%\\Microsoft\\Word\\wef atau via Network Share) atau Mac (folder wef).',
  'Buka tab Home → grup Mantra → panel akan muncul di sisi kanan.',
  'Alternatif cepat: buka /hubungkan, masukkan kode pairing 8 karakter yang tampil di plugin.',
];

export default function PluginWordPage() {
  return (
    <>
      <PageHero eyebrow="Plugin" judul="Mantra Word — Add-in Microsoft Word" desc="Tulis sub-bab kosong langsung di dokumen Word Anda, tanpa berpindah aplikasi." />
      <div className="container-x grid gap-8 py-12 lg:grid-cols-2">
        <div className="card-pad">
          <h2 className="h-title text-xl">Cara memasang</h2>
          <ol className="mt-4 space-y-3">
            {LANGKAH.map((l, i) => (
              <li key={l} className="flex gap-3 text-sm">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-blue text-xs font-bold text-white">{i + 1}</span>
                <span className="pt-0.5">{l}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/word-addin" className="btn-primary">Buka halaman add-in</Link>
            <a href="/word-addin/manifest.xml" className="btn-ghost" download>Unduh manifest.xml</a>
          </div>
        </div>
        <div className="card-pad">
          <h2 className="h-title text-xl">Apa yang bisa dilakukan?</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-fg">
            <li>• Membaca struktur dokumen Word (heading &amp; paragraf).</li>
            <li>• Menulis sub-bab kosong di posisi kursor.</li>
            <li>• Menulis ulang Daftar Pustaka otomatis (dari koleksi referensi tersimpan).</li>
            <li>• Tambah sitasi, parafrase, dan tinjau teks dari panel samping.</li>
            <li>• Biaya mengikuti per bab (lihat tabel harga).</li>
          </ul>
          <div className="mt-6 rounded-xl border border-line bg-surface p-4 text-xs text-muted-fg">
            <p className="font-semibold text-slate-700 dark:text-slate-200">Spesifikasi add-in</p>
            <p className="mt-2">TaskPaneApp · GUID 7f3c1e42-9b64-4d18-a5c7-2e0d6b8a4f91</p>
            <p>Permission: ReadWriteDocument · SourceLocation /word-addin</p>
          </div>
        </div>
      </div>
    </>
  );
}
