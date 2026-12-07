export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="p-6">
        <a className="inline-flex items-center gap-2" href="/">
          <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-9 shrink-0" />
          <span className="font-heading text-lg text-brand-dark">Mantra<span className="text-brand-blue">Riset</span></span>
        </a>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 pb-16">{children}</main>
    </div>
  );
}
