export const metadata = { title: 'Blog' };

export default function Page() {
  return (
    <section className="py-20">
      <div className="mx-auto w-full px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-brand-blue/10 text-brand-blue">Blog</span>
        <h1 className="mt-4 text-4xl font-heading text-brand-dark md:text-5xl">Tips &amp; wawasan menulis ilmiah</h1>
        <p className="mt-4 text-lg text-muted-fg">Artikel sedang kami siapkan. Pantau terus untuk panduan metodologi, tips referensi, dan kabar fitur terbaru.</p>
        <div className="mt-12 rounded-card border border-dashed border-line bg-card p-12 text-muted">Belum ada artikel. Segera hadir 🚀</div>
      </div>
    </section>
  );
}
