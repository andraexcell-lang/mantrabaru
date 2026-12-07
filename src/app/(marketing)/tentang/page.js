export const metadata = { title: 'Tentang' };

export default function Page() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl">
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue">Tentang Kami</span>
        <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">Membantu mahasiswa Indonesia lulus tepat waktu</h1>
        <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-fg">
          <p>Mantra Riset lahir dari satu keyakinan sederhana: setiap mahasiswa berhak menyelesaikan skripsinya dengan percaya diri, tanpa tersesat di tengah kerumitan metodologi dan format kampus yang berbeda-beda.</p>
          <p>Kami menggabungkan kecerdasan buatan dengan bimbingan mentor manusia. AI membantu menyusun struktur, menarik referensi ilmiah yang valid, dan menjaga konsistensi antar bab. Mentor, yaitu dosen dan profesor terverifikasi, hadir untuk memberi arahan yang tidak bisa digantikan mesin.</p>
          <p>Prinsip kami: kamu tidak perlu jadi ahli prompt. Cukup isi data sederhana, dan sistem yang bekerja di balik layar, selalu menyesuaikan hasil dengan standar kampusmu.</p>
        </div>
      </div>
    </section>
  );
}
