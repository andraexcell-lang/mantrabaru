'use client';
import { useEffect, useRef, useState } from 'react';
import { tanyaAsistenAction, ambilPercakapanAction, hapusPercakapanAction } from '@/server/actions/asisten';
import { SLASH_ASISTEN } from '@/lib/seed/tools';
import { toast } from '@/components/Toaster';

export default function AsistenChat({ awalDaftar = [], awalPesan = [], awalId = '' }) {
  const [daftar, setDaftar] = useState(awalDaftar);
  const [aktifId, setAktifId] = useState(awalId);
  const [pesan, setPesan] = useState(awalPesan);
  const [teks, setTeks] = useState('');
  const [muat, setMuat] = useState(false);
  const [saran, setSaran] = useState([]);
  const bawah = useRef(null);

  useEffect(() => {
    bawah.current?.scrollIntoView({ behavior: 'smooth' });
  }, [pesan, muat]);

  function ubah(v) {
    setTeks(v);
    if (v.startsWith('/') && !v.includes(' ')) {
      setSaran(SLASH_ASISTEN.filter((s) => s.cmd.startsWith(v)).slice(0, 6));
    } else setSaran([]);
  }

  async function kirim(e) {
    e?.preventDefault();
    const isi = teks.trim();
    if (!isi || muat) return;
    setMuat(true);
    setPesan((p) => [...p, { role: 'user', teks: isi, at: new Date().toISOString() }]);
    setTeks(''); setSaran([]);
    const r = await tanyaAsistenAction({ pesan: isi, percakapanId: aktifId });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal.', 'error'); return; }
    setAktifId(r.percakapanId);
    setPesan((p) => [...p, { role: 'assistant', teks: r.jawab, at: new Date().toISOString() }]);
    if (!daftar.find((d) => d.id === r.percakapanId)) {
      setDaftar((d) => [{ id: r.percakapanId, judul: r.judul, jumlah: 2 }, ...d]);
    }
  }

  async function buka(id) {
    const r = await ambilPercakapanAction({ id });
    if (!r.ok) { toast(r.error, 'error'); return; }
    setAktifId(id);
    setPesan(r.percakapan.pesan);
  }

  function baru() { setAktifId(''); setPesan([]); setTeks(''); }

  async function hapus(id, e) {
    e.stopPropagation();
    if (!window.confirm('Hapus percakapan ini?')) return;
    const r = await hapusPercakapanAction({ id });
    if (r.ok) { setDaftar((d) => d.filter((x) => x.id !== id)); if (id === aktifId) baru(); }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="card h-fit p-2">
        <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-widest text-muted-fg">AI Mantra Riset</p>
        <button className="btn-primary btn-sm w-full" onClick={baru}>+ Percakapan baru</button>
        <p className="muted mt-2 px-2 text-[11px] font-bold uppercase tracking-widest">Riwayat</p>
        <ul className="mt-2 max-h-[520px] space-y-0.5 overflow-auto scroll-thin">
          {daftar.map((d) => (
            <li key={d.id}>
              <button
                onClick={() => buka(d.id)}
                className={`group flex w-full items-center justify-between gap-1 rounded-lg px-2 py-2 text-left text-xs ${d.id === aktifId ? 'bg-brand-light font-semibold text-brand-blue dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
              >
                <span className="truncate">{d.judul}</span>
                <span className="muted shrink-0 text-[10px] group-hover:hidden">{d.jumlah}</span>
                <span className="hidden shrink-0 text-[10px] text-red-500 group-hover:inline" onClick={(e) => hapus(d.id, e)}>hapus</span>
              </button>
            </li>
          ))}
          {daftar.length === 0 && <li className="muted px-2 py-2 text-[11px]">Belum ada percakapan.</li>}
        </ul>
      </aside>

      <section className="card flex min-h-[560px] flex-col p-0">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div>
            <p className="text-sm font-semibold">AI Mantra Riset</p>
            <p className="muted text-xs">Asisten riset: judul, metodologi, analisis, publikasi.</p>
          </div>
          <span className="badge-green">online</span>
        </div>

        <div className="flex-1 space-y-3 overflow-auto scroll-thin p-4">
          {pesan.length === 0 && (
            <div className="rounded-xl border border-line bg-surface p-4">
              <p className="text-base font-semibold">Apa yang ingin kamu kerjakan?</p>
              <p className="muted mt-0.5 text-xs">Saya bisa menyusun judul, lalu memandu sampai proyeknya siap ditulis.</p>
              <ul className="mt-3 space-y-1.5">
                {SLASH_ASISTEN.map((s) => (
                  <li key={s.cmd}>
                    <button type="button" className="flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-brand-light dark:hover:bg-slate-800" onClick={() => ubah(s.cmd + ' ')}>
                      <span className="shrink-0 text-xs font-bold text-brand-blue">{s.cmd}</span>
                      <span className="muted text-xs">{s.desc}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {pesan.map((m, i) => (
            <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
              <div className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-6 ${m.role === 'user' ? 'bg-brand-blue text-white' : 'border border-line bg-surface'}`}>
                {m.teks}
              </div>
            </div>
          ))}
          {muat && <p className="muted text-xs">AI sedang menulis…</p>}
          <div ref={bawah} />
        </div>

        <form onSubmit={kirim} className="border-t border-line p-3">
          {saran.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {saran.map((s) => (
                <button type="button" key={s.cmd} className="chip" onClick={() => { ubah(s.cmd + ' '); }}>{s.cmd} — {s.desc}</button>
              ))}
            </div>
          )}
          <div className="flex gap-2">
            <input className="field" value={teks} onChange={(e) => ubah(e.target.value)} placeholder="Tulis pertanyaan atau /perintah…" />
            <button className="btn-primary" disabled={muat}>{muat ? '…' : 'Kirim'}</button>
          </div>
          <p className="muted mt-1.5 text-[11px]">Enter untuk kirim · Shift+Enter baris baru · / untuk perintah</p>
        </form>
      </section>
    </div>
  );
}