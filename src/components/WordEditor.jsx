'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { simpanKontenSubbabAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';

export default function WordEditor({ proyek = [] }) {
  const [proyekId, setProyekId] = useState(proyek[0]?.id || '');
  const p = useMemo(() => proyek.find((x) => x.id === proyekId) || proyek[0], [proyekId, proyek]);
  const subs = useMemo(() => (p?.bab || []).flatMap((b) => b.sub.map((s) => ({ ...s, bab: b.nomor, babJudul: b.judul }))), [p]);
  const [subId, setSubId] = useState(subs[0]?.id || '');
  const sub = subs.find((s) => s.id === subId) || subs[0];
  const ref = useRef(null);
  const [kata, setKata] = useState(0);

  useEffect(() => { setSubId(subs[0]?.id || ''); }, [proyekId]);
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = sub?.konten || '';
    hitung();
  }, [subId, sub?.konten]);

  function hitung() {
    const t = (ref.current?.innerText || '').trim();
    setKata(t ? t.split(/\s+/).length : 0);
  }
  function exec(cmd, val) { ref.current?.focus(); document.execCommand(cmd, false, val); hitung(); }

  async function simpan() {
    if (!sub) return;
    const r = await simpanKontenSubbabAction({ proyekId: p.id, bab: sub.bab, subId: sub.id, konten: ref.current?.innerHTML || '' });
    toast(r.ok ? 'Dokumen tersimpan.' : r.error, r.ok ? 'ok' : 'error');
  }

  if (!p) return <p className="muted text-sm">Belum ada proyek. Buat proyek terlebih dahulu di menu Proyek.</p>;

  return (
    <div className="space-y-3">
      <div className="card flex flex-wrap items-center gap-2 p-2">
        <select className="field max-w-[240px]" value={proyekId} onChange={(e) => setProyekId(e.target.value)}>
          {proyek.map((x) => <option key={x.id} value={x.id}>{x.judul.slice(0, 45)}</option>)}
        </select>
        <select className="field max-w-[260px]" value={subId} onChange={(e) => setSubId(e.target.value)}>
          {subs.map((s) => <option key={s.id} value={s.id}>{s.bab}. {s.judul}</option>)}
        </select>
        <span className="ml-auto flex items-center gap-1.5">
          <button className="btn-dark btn-sm" onClick={simpan}>💾 Simpan</button>
          <a className="btn-ghost btn-sm" href={`/api/studio/${p.id}/docx`}>⬇ DOCX</a>
        </span>
      </div>

      <div className="card p-0">
        <div className="flex flex-wrap items-center gap-1 border-b border-line bg-surface p-2">
          <button className="btn-ghost btn-sm" onClick={() => exec('bold')}><strong>B</strong></button>
          <button className="btn-ghost btn-sm" onClick={() => exec('italic')}><em>I</em></button>
          <button className="btn-ghost btn-sm" onClick={() => exec('underline')}><u>U</u></button>
          <span className="mx-1 h-5 w-px bg-line" />
          <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<h2>')}>Judul</button>
          <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<h3>')}>Subjudul</button>
          <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<p>')}>Isi</button>
          <span className="mx-1 h-5 w-px bg-line" />
          <button className="btn-ghost btn-sm" onClick={() => exec('insertUnorderedList')}>•</button>
          <button className="btn-ghost btn-sm" onClick={() => exec('insertOrderedList')}>1.</button>
          <button className="btn-ghost btn-sm" onClick={() => exec('justifyFull')}>Rata</button>
          <span className="mx-1 h-5 w-px bg-line" />
          <button className="btn-ghost btn-sm" onClick={() => exec('undo')}>↶</button>
          <button className="btn-ghost btn-sm" onClick={() => exec('redo')}>↷</button>
          <span className="muted ml-auto text-[11px]">{kata} kata · {p.setelan?.font} · spasi {p.setelan?.spasi}</span>
        </div>
        <div className="bg-slate-100 p-4 dark:bg-slate-900">
          <div className="mx-auto max-w-[720px] bg-white p-10 shadow-soft dark:bg-slate-950">
            <p className="mb-4 text-center text-xs font-semibold uppercase">{p.judul}</p>
            <p className="mb-2 text-xs font-semibold">{sub?.babJudul} — {sub?.judul}</p>
            <div
              ref={ref}
              contentEditable
              suppressContentEditableWarning
              onInput={hitung}
              className="prose-naskah min-h-[520px] outline-none"
            />
          </div>
        </div>
      </div>
      <p className="muted text-xs">Editor berjalan di browser (pengganti ONLYOFFICE Document Server). Format akhir mengikuti setelan proyek saat diekspor ke DOCX.</p>
    </div>
  );
}