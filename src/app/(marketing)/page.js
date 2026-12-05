import Link from 'next/link';
import { FITUR, TESTIMONI, FAQ, STATISTIK } from '@/lib/seed/konten.js';
import { PAKET } from '@/lib/seed/paket.js';
import { Section, Stat, PricingTable } from '@/components/Bits';

export const metadata = { title: 'Mantra Riset — AI Skripsi, Tesis, Disertasi & Artikel Jurnal' };

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero-grid relative overflow-hidden border-b border-line">
        <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <span className="badge-blue">✨ Referensi nyata · Verifikasi sitasi</span>
            <h1 className="h-title mt-4 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              Selesaikan <span className="text-brand-blue">skripsi</span>, tesis, hingga artikel jurnal dengan AI yang jujur.
            </h1>
            <p className="muted mt-5 max-w-xl text-base">
              Mantra Riset menyusun naskah Anda <strong>per sub-bab</strong> (Bab I–V), dengan referensi jurnal SINTA &amp; Scopus yang benar-benar ada,
              verifikasi kutipan, cek plagiasi, sampai simulasi sidang. Draf siap Anda periksa dan sesuaikan.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/daftar" className="btn-primary">Mulai sekarang — 3 judul gratis</Link>
              <Link href="/coba" className="btn-ghost">Coba tanpa daftar</Link>
            </div>
            <div className="mt-8 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {STATISTIK.map((s) => <Stat key={s.label} {...s} />)}
            </div>
          </div>
          <div className="card animate-fade-up p-5 shadow-lift">
            <div className="mb-3 flex items-center justify-between">
              <p className="h-title text-sm">Studio — Bab II · Kajian Teori</p>
              <span className="badge-blue">Draf AI</span>
            </div>
            <div className="space-y-2 rounded-xl border border-line bg-surface p-4 text-sm leading-7">
              <p><strong>2.1 Landasan Teori</strong></p>
              <p className="muted">Perkembangan literasi digital dalam beberapa tahun terakhir menjadi perhatian utama dalam kajian manajemen pendidikan. Tekanan kompetisi yang meningkat menuntut organisasi menyesuaikan strategi secara berkelanjutan (Wijaya, 2024).</p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="chip">🪙 6 kredit / sub-bab</span>
                <span className="chip">📄 Ekspor .docx</span>
                <span className="chip">🔗 Cek sitasi</span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
              {[['Bab I', 'Selesai'], ['Bab II', 'Draf'], ['Bab III', 'Belum']].map(([b, s]) => (
                <div key={b} className="rounded-lg border border-line p-2"><p className="font-semibold">{b}</p><p className="muted">{s}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FITUR */}
      <Section eyebrow="Fitur" judul="Satu platform untuk seluruh perjalanan penelitian" desc="Dari mencari judul sampai menjawab penguji sidang.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FITUR.map((f) => (
            <div key={f.id} className="card p-5">
              <div className="mb-3 flex items-start justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-xl dark:bg-blue-950">{f.ikon}</span>
                <span className="badge-gray">{f.tag}</span>
              </div>
              <p className="h-title text-base">{f.judul}</p>
              <p className="muted mt-1">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CARA KERJA */}
      <Section eyebrow="Cara kerja" judul="Empat langkah, tanpa drama" className="border-y border-line bg-card">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['1', 'Buat proyek', 'Tentukan jenjang, metode, variabel, dan unggah pedoman kampus Anda.'],
            ['2', 'Generate per sub-bab', 'Pilih bab → sub-bab, tulis arahan, lalu generate (6 kredit/sub-bab).'],
            ['3', 'Tinjau & verifikasi', 'Tandai Diterima, cek setiap sitasi lewat Verifikasi Referensi.'],
            ['4', 'Ekspor & sidang', 'Unduh .docx sesuai gaya Word, latih diri dengan Simulasi Sidang.'],
          ].map(([n, j, d]) => (
            <div key={n} className="card p-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-blue font-bold text-white">{n}</span>
              <p className="h-title mt-3 text-base">{j}</p>
              <p className="muted mt-1">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* HARGA */}
      <Section eyebrow="Harga" judul="Paket sesuai kebutuhan Anda" desc="Semua paket berbasis kredit. Kredit tidak hangus selama langganan aktif.">
        <PricingTable paket={PAKET} hanyaTier="mahasiswa" ke="/daftar" />
        <div className="mt-6 text-center">
          <Link href="/paket" className="btn-ghost">Lihat paket Profesor &amp; University →</Link>
        </div>
      </Section>

      {/* TESTIMONI */}
      <Section eyebrow="Testimoni" judul="Dipakai mahasiswa, dosen, dan peneliti" className="border-y border-line bg-card">
        <div className="grid gap-4 sm:grid-cols-2">
          {TESTIMONI.map((t) => (
            <figure key={t.nama} className="card p-5">
              <blockquote className="text-sm leading-7">“{t.teks}”</blockquote>
              <figcaption className="mt-3 text-xs font-semibold text-brand-blue">{t.nama} · <span className="text-muted-fg">{t.kampus}</span></figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section eyebrow="FAQ" judul="Pertanyaan yang sering diajukan">
        <div className="mx-auto max-w-3xl space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="card group p-5 open:shadow-lift">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                <span className="mr-2 text-brand-blue group-open:hidden">＋</span>
                <span className="mr-2 hidden text-brand-blue group-open:inline">−</span>
                {f.q}
              </summary>
              <p className="muted mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-x">
          <div className="card relative overflow-hidden p-10 text-center shadow-lift">
            <div className="hero-grid absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 className="h-title text-3xl">Mulai Bab I Anda hari ini</h2>
              <p className="muted mx-auto mt-3 max-w-xl">Gratis 3 kali brainstorming judul. Tanpa kartu kredit. Batalkan kapan saja.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/daftar" className="btn-primary">Daftar gratis</Link>
                <Link href="/kontak" className="btn-ghost">Bicara dengan kami</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
