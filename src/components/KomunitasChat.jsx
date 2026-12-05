'use client';
import { useEffect, useRef, useState } from 'react';
import { toast } from '@/components/Toaster';

function waktu(iso) {
  try { return new Date(iso).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); } catch { return ''; }
}

export default function KomunitasChat({ user, grup = [] }) {
  const [grupId, setGrupId] = useState(grup[0]?.id || 'g-umum');
  const [pesan, setPesan] = useState([]);
  const [teks, setTeks] = useState('');
  const [online, setOnline] = useState(1);
  const [mode, setMode] = useState('grup');
  const [dm, setDm] = useState([]);
  const [lawan, setLawan] = useState('u-nadia');
  const [teksDm, setTeksDm] = useState('');
  const bawah = useRef(null);

  async function muatPesan(id = grupId) {
    try {
      const r = await fetch(`/api/komunitas/pesan?grupId=${encodeURIComponent(id)}`);
      const j = await r.json();
      if (j.ok) setPesan(j.pesan);
    } catch {}
  }
  async function muatDm() {
    try {
      const r = await fetch('/api/komunitas/dm');
      const j = await r.json();
      if (j.pesan) setDm(j.pesan);
    } catch {}
  }

  useEffect(() => {
    muatPesan(grupId);
    muatDm();
    const t = setInterval(() => muatPesan(grupId), 8000);
    const p = setInterval(async () => {
      try {
        const r = await fetch('/api/komunitas/denyut', { method: 'POST' });
        const j = await r.json();
        if (j.online) setOnline(j.online);
      } catch {}
    }, 30000);
    fetch('/api/komunitas/denyut', { method: 'POST' }).then((r) => r.json()).then((j) => setOnline(j.online || 1)).catch(() => {});
    return () => { clearInterval(t); clearInterval(p); };
  }, [grupId]);

  useEffect(() => { bawah.current?.scrollIntoView({ behavior: 'smooth' }); }, [pesan, dm]);

  async function kirim(e) {
    e.preventDefault();
    const isi = mode === 'grup' ? teks : teksDm;
    if (!isi.trim()) return;
    if (mode === 'grup') {
      const r = await fetch('/api/komunitas/pesan', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ grupId, teks: isi }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal mengirim.', 'error'); return; }
      setTeks(''); setPesan((p) => [...p, j.pesan]);
    } else {
      const r = await fetch('/api/komunitas/dm', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ke: lawan, teks: isi }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal mengirim.', 'error'); return; }
      setTeksDm(''); setDm((p) => [...p, j.pesan]);
    }
  }

  const pesanDm = dm.filter((m) => m.dari === lawan || m.ke === lawan);
  const grupAktif = grup.find((g) => g.id === grupId);

  return (
    <div className="grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)_260px]">
      <aside className="card h-fit p-2">
        <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Grup diskusi</p>
        <ul className="space-y-0.5">
          {grup.map((g) => (
            <li key={g.id}>
              <button onClick={() => { setMode('grup'); setGrupId(g.id); }} className={`w-full rounded-lg px-2 py-2 text-left text-xs ${grupId === g.id && mode === 'grup' ? 'bg-brand-light font-semibold text-brand-blue dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}>
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: g.warna }} />{g.nama}</span>
                <span className="muted mt-0.5 block pl-4 text-[10px]">{g.anggota.toLocaleString('id-ID')} anggota</span>
              </button>
            </li>
          ))}
        </ul>
        <button onClick={() => setMode('dm')} className={`mt-2 w-full rounded-lg px-2 py-2 text-left text-xs ${mode === 'dm' ? 'bg-brand-light font-semibold text-brand-blue dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}>💬 Pesan langsung</button>
        <div className="mt-3 rounded-xl border border-line p-2 text-[11px]">
          <p className="muted">Pengguna online</p>
          <p className="font-semibold text-emerald-600">● {online} aktif</p>
        </div>
      </aside>

      <section className="card flex min-h-[540px] flex-col p-0">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <p className="text-sm font-semibold">{mode === 'grup' ? grupAktif?.nama : 'Pesan langsung'}</p>
            <p className="muted text-xs">{mode === 'grup' ? grupAktif?.deskripsi : 'Percakapan pribadi antar anggota'}</p>
          </div>
          <span className="badge-green">● {online} online</span>
        </div>

        <div className="flex-1 space-y-3 overflow-auto scroll-thin p-4">
          {mode === 'grup' ? pesan.map((m) => {
            const sendiri = m.userId === user.id;
            return (
              <div key={m.id} className={sendiri ? 'flex justify-end' : 'flex justify-start'}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${sendiri ? 'bg-brand-blue text-white' : 'border border-line bg-surface'}`}>
                  {!sendiri && <p className="text-[11px] font-semibold text-brand-blue">{m.nama}</p>}
                  <p className="mt-0.5 leading-6">{m.teks}</p>
                  <p className={`mt-1 text-right text-[10px] ${sendiri ? 'text-blue-100' : 'muted'}`}>{waktu(m.at)}</p>
                </div>
              </div>
            );
          }) : pesanDm.map((m) => {
            const sendiri = m.dari === user.id;
            return (
              <div key={m.id} className={sendiri ? 'flex justify-end' : 'flex justify-start'}>
                <div className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${sendiri ? 'bg-brand-blue text-white' : 'border border-line bg-surface'}`}>
                  <p className="leading-6">{m.teks}</p>
                  <p className={`mt-1 text-right text-[10px] ${sendiri ? 'text-blue-100' : 'muted'}`}>{waktu(m.at)}</p>
                </div>
              </div>
            );
          })}
          {((mode === 'grup' && pesan.length === 0) || (mode === 'dm' && pesanDm.length === 0)) && (
            <p className="muted text-xs">Belum ada pesan. Mulai percakapan.</p>
          )}
          <div ref={bawah} />
        </div>

        <form onSubmit={kirim} className="border-t border-line p-3">
          {mode === 'grup' ? (
            <div className="flex gap-2">
              <input className="field" value={teks} onChange={(e) => setTeks(e.target.value)} placeholder={`Tulis pesan ke ${grupAktif?.nama || 'grup'}…`} />
              <button className="btn-primary">Kirim</button>
            </div>
          ) : (
            <div className="flex gap-2">
              <select className="field max-w-[150px]" value={lawan} onChange={(e) => setLawan(e.target.value)}>
                {[...new Set([...dm.map((m) => (m.dari === user.id ? m.ke : m.dari))])].filter((x) => x && x !== user.id).map((x) => <option key={x} value={x}>{x === 'u-nadia' ? 'Nadia P.' : x}</option>)}
              </select>
              <input className="field" value={teksDm} onChange={(e) => setTeksDm(e.target.value)} placeholder="Tulis pesan langsung…" />
              <button className="btn-primary">Kirim</button>
            </div>
          )}
        </form>
      </section>

      <aside className="card h-fit p-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Aturan grup</p>
        <ul className="muted mt-2 list-disc space-y-1 pl-4 text-[11px] leading-5">
          <li>Dilarang meminta jasa joki atau menjual naskah.</li>
          <li>Sertakan sumber saat membagikan data.</li>
          <li>Gunakan bahasa sopan; moderasi 24 jam.</li>
        </ul>
        <div className="mt-3 rounded-xl border border-line bg-surface p-2">
          <p className="text-[11px] font-semibold">Anggota aktif</p>
          <ul className="muted mt-1 space-y-1 text-[11px]">
            <li>🟢 Nadia P. — Metodologi</li>
            <li>🟢 Rizky A. — Bab IV</li>
            <li>🟢 Bu Retno — Dosen tamu</li>
            <li>⚪ {user.nama} (Anda)</li>
          </ul>
        </div>
        <p className="muted mt-3 text-[10px]">Presence diperbarui tiap 30 detik lewat /api/komunitas/denyut.</p>
      </aside>
    </div>
  );
}