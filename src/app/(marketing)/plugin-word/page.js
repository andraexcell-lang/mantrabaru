import Ikon from '@/components/Ikon';

export const metadata = { title: 'Plugin Microsoft Word' };

const FITUR = [
  { ikon: 'list-checks', judul: 'Tahu bagian mana yang kosong', desc: 'Panel membaca struktur dokumenmu dan menampilkan sub-bab yang belum terisi.' },
  { ikon: 'sparkles', judul: 'Menulis di tempat', desc: 'Hasil generate langsung tersisip di posisi kursor, bukan di tab lain.' },
  { ikon: 'file-text', judul: 'Daftar pustaka otomatis', desc: 'Setiap selesai generate, daftar pustaka di akhir dokumen ditulis ulang.' },
];

const LANGKAH = [
  { judul: 'Unduh & pasang', desc: 'Jalankan installer-nya. Tidak perlu hak administrator dan tidak mengubah setelan Word lainnya.' },
  { judul: 'Buka ulang Word', desc: 'Tutup Microsoft Word lalu buka kembali. Tombol “Buka Panel” muncul di tab Home.' },
  { judul: 'Hubungkan akun', desc: 'Klik “Hubungkan akun” di panel — kode singkat akan tampil dan browser terbuka sendiri untuk kamu setujui.' },
  { judul: 'Mulai menulis', desc: 'Pilih proyekmu, lalu klik Generate pada sub-bab yang masih kosong. Daftar pustaka menyusun sendiri di akhir dokumen.' },
];

const TANYA = [
  { q: 'Apakah aman untuk dokumen saya?', a: 'Plugin hanya menyisipkan teks di posisi kursor dan menulis ulang bagian Daftar Pustaka. Bagian dokumen lain tidak disentuh, dan tidak ada dokumen yang diunggah tanpa kamu minta.' },
  { q: 'Apakah memakai kredit?', a: 'Ya, aturannya sama persis dengan Studio: kredit dipotong sekali per bab, bukan per sub-bab.' },
  { q: 'Bisa dipakai di Mac?', a: 'Belum. Versi ini khusus Windows. Dukungan Mac menyusul lewat Microsoft AppSource.' },
  { q: 'Bagaimana memutus perangkat?', a: 'Buka Pengaturan → Kunci API di dasbor, lalu cabut kunci perangkat tersebut. Panel di Word akan langsung meminta hubung ulang.' },
];

export default function Page() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-10 px-4 py-12">
      <div className="text-center">
        <span className="inline-flex items-center gap-2 rounded-chip bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue"><Ikon nama="plug" className="size-3.5" /> Baru</span>
        <h1 className="mt-3 font-heading text-3xl text-brand-dark sm:text-4xl">Mantra Riset di dalam Microsoft Word</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-fg">Tak perlu lagi bolak-balik unggah dan unduh. Buka draf skripsimu di Word, klik sub-bab yang masih kosong, dan biarkan Mantra menuliskannya — lengkap dengan sitasi dan daftar pustaka.</p>
        <div className="mt-6 flex flex-col items-center gap-2">
          <a href="/unduh/MantraRisetWordSetup.exe" className="inline-flex items-center gap-2 rounded-lg bg-brand-blue px-6 py-3 text-sm font-semibold text-white hover:opacity-90"><Ikon nama="download" className="size-4" /> Unduh untuk Windows</a>
          <p className="text-[11px] text-muted">Microsoft Word 2016 ke atas · Windows 10/11 · gratis untuk semua paket berbayar</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {FITUR.map((f) => (
          <div key={f.judul} className="rounded-card border-kotak border-line bg-card shadow-soft space-y-2 p-5">
            <Ikon nama={f.ikon} className="size-5 text-brand-blue" />
            <p className="font-heading text-sm text-brand-dark">{f.judul}</p>
            <p className="text-xs leading-relaxed text-muted-fg">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-5 p-6">
        <h2 className="font-heading text-lg text-brand-dark">Cara memasang</h2>
        <div className="space-y-4">
          {LANGKAH.map((l, i) => (
            <div key={l.judul} className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-xs font-bold text-brand-blue">{i + 1}</span>
              <div>
                <p className="text-sm font-semibold text-brand-dark">{l.judul}</p>
                <p className="text-xs leading-relaxed text-muted-fg">{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-card border-kotak shadow-soft flex items-start gap-3 border-l-4 border-amber-400 bg-amber-50 dark:bg-amber-400/10 p-4">
        <Ikon nama="shield-check" className="mt-0.5 size-5 shrink-0 text-amber-600" />
        <div className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
          <p className="font-semibold">Soal peringatan Windows saat memasang</p>
          <p className="mt-1">Untuk sementara Windows mungkin menampilkan pesan <b>“Windows protected your PC”</b> karena sertifikat penerbit kami masih dalam proses penerbitan. Klik <b>More info → Run anyway</b> untuk melanjutkan. Peringatan ini akan hilang begitu sertifikat kami aktif.</p>
        </div>
      </div>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-6">
        <h2 className="font-heading text-lg text-brand-dark">Pertanyaan yang sering muncul</h2>
        {TANYA.map((t) => (
          <div key={t.q} className="border-t border-line pt-3 first:border-0 first:pt-0">
            <p className="text-sm font-semibold text-brand-dark">{t.q}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-fg">{t.a}</p>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-muted">Belum punya akun? <a className="font-semibold text-brand-blue hover:underline" href="/daftar">Daftar dulu</a> — plugin ini gratis untuk semua paket berbayar.</p>
    </div>
  );
}
