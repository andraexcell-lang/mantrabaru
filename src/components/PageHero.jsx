export default function PageHero({ eyebrow, judul, desc, children }) {
  return (
    <section className="hero-grid border-b border-line">
      <div className="container-x py-12 sm:py-16">
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-widest text-brand-blue">{eyebrow}</p>}
        <h1 className="h-title text-3xl sm:text-4xl">{judul}</h1>
        {desc && <p className="muted mt-3 max-w-2xl">{desc}</p>}
        {children}
      </div>
    </section>
  );
}
