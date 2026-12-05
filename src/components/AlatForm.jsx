'use client';
import { useState } from 'react';
import { toast } from '@/components/Toaster';

function Hasil({ hasil, onUnduh }) {
  if (!hasil) return null;
  return (
    <div className="card-pad mt-5 animate-fade-up">
      <div className="mb-3 flex items-center justify-between">
        <p className="h-title text-base">{hasil.judul || 'Hasil'}</p>
        {hasil.kreditDipakai ? <span className="badge-gold">−{hasil.kreditDipakai} kredit{typeof hasil.saldo === 'number' ? ` · sisa ${hasil.saldo}` : ''}</span> : <span className="badge-green">Gratis</span>}
      </div>
      {hasil.meta && <p className="muted mb-3 text-xs">{hasil.meta}</p>}

      {hasil.teks && <div className="whitespace-pre-line rounded-xl border border-line bg-surface p-4 text-sm leading-7">{hasil.teks}</div>}

      {hasil.html && <div className="prose-naskah max-h-[520px] overflow-auto rounded-xl border border-line bg-surface p-5" dangerouslySetInnerHTML={{ __html: hasil.html }} />}

      {hasil.items && Array.isArray(hasil.items) && (
        <ul className="mt-2 divide-y divide-line">
          {hasil.items.map((it, i) => (
            <li key={i} className="py-3 text-sm">
              {it.judul ? (
                <>
                  <p className="font-semibold">{it.judul}</p>
                  <p className="muted mt-0.5 text-xs">
                    {[it.penulis, it.tahun, it.jurnal, it.indeks && `${it.indeks}${it.kuartil ? ' ' + it.kuartil : ''}`, it.doi && `doi:${it.doi}`, it.penerbit, it.halaman && `${it.halaman} hlm`].filter(Boolean).join(' · ')}
                  </p>
                </>
              ) : (
                <div>
                  <p className={it.status === 'perlu-bukti' ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'}>
                    {it.status === 'perlu-bukti' ? '⚠️ Perlu bukti tambahan' : '✓ Didukung'}{it.no ? ` · ${it.no}.` : ''}
                  </p>
                  <p className="mt-1">{it.klaim || it.judul}</p>
                  {it.variabel && <p className="muted mt-1 text-xs">{it.variabel} · {it.metode} · {it.catatan}</p>}
                  {it.sumber && <p className="muted mt-1 text-xs">{it.sumber} · {it.jurnal} · hlm. {it.halaman} · doi:{it.doi} — {it.catatan}</p>}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {hasil.hasil && (
        <div className="space-y-3 text-sm">
          {typeof hasil.hasil.skor === 'number' && (
            <>
              <div className="flex items-center gap-3">
                <span className="h-title text-3xl text-brand-blue">{hasil.hasil.skor}</span>
                <div><p className="font-semibold">{hasil.hasil.kategori}</p><p className="muted text-xs">Skor kelayakan /100</p></div>
              </div>
              <div><p className="font-semibold">Kekuatan</p><ul className="muted list-disc pl-5">{hasil.hasil.kekuatan.map((k) => <li key={k}>{k}</li>)}</ul></div>
              <div><p className="font-semibold">Gap</p><ul className="muted list-disc pl-5">{hasil.hasil.gap.map((k) => <li key={k}>{k}</li>)}</ul></div>
              <div><p className="font-semibold">Saran</p><ul className="muted list-disc pl-5">{hasil.hasil.saran.map((k) => <li key={k}>{k}</li>)}</ul></div>
            </>
          )}
          {hasil.hasil.peta && (
            <table className="table-basic"><tbody>{hasil.hasil.peta.map((p) => (<tr key={p.aspek}><td className="font-semibold">{p.aspek}</td><td>{p.isi}</td></tr>))}</tbody></table>
          )}
          {hasil.hasil.celah && (
            <div><p className="font-semibold">Celah penelitian</p><ul className="muted list-disc pl-5">{hasil.hasil.celah.map((c) => <li key={c}>{c}</li>)}</ul></div>
          )}
          {hasil.hasil.rekomendasi && <p className="rounded-xl border border-line bg-surface p-3">{hasil.hasil.rekomendasi}</p>}
        </div>
      )}

      {hasil.tabel && (
        <div className="mt-3 overflow-auto"><table className="table-basic">{hasil.tabel.map((row, i) => (
          <tr key={i}>{row.map((c, j) => (i === 0 ? <th key={j}>{c}</th> : <td key={j}>{c}</td>))}</tr>
        ))}</table></div>
      )}

      {hasil.sidang && (
        <div className="space-y-4 text-sm">
          <p className="muted">{hasil.meta}</p>
          <div><p className="font-semibold">Pertanyaan penguji</p><ol className="muted list-decimal pl-5">{hasil.sidang.pertanyaan.map((q) => <li key={q}>{q}</li>)}</ol></div>
          <div><p className="font-semibold">Rapor 6 aspek</p>
            <div className="mt-2 space-y-2">{hasil.sidang.rapor.map((r) => (
              <div key={r.aspek}>
                <div className="flex justify-between text-xs"><span>{r.aspek}</span><span>{r.nilai}</span></div>
                <div className="mt-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-2 rounded-full bg-brand-blue" style={{ width: r.nilai + '%' }} /></div>
              </div>
            ))}</div>
          </div>
        </div>
      )}

      {hasil.ppt && (
        <div className="space-y-3">
          <p className="muted text-xs">{hasil.meta}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {hasil.ppt.slides.map((s, i) => (
              <div key={i} className="rounded-xl border border-line p-3">
                <p className="text-xs font-semibold text-brand-blue">Slide {i + 1}</p>
                <p className="font-semibold">{s.judul}</p>
                <ul className="muted mt-1 list-disc pl-4 text-xs">{s.poin.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {(hasil.ris || hasil.csv || onUnduh) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {hasil.ris && <button className="btn-ghost btn-sm" onClick={() => unduh('referensi.ris', hasil.ris, 'application/x-research-info-systems')}>⬇ RIS</button>}
          {hasil.csv && <button className="btn-ghost btn-sm" onClick={() => unduh('referensi.csv', hasil.csv, 'text/csv')}>⬇ Excel (CSV)</button>}
          {onUnduh && <button className="btn-primary btn-sm" onClick={onUnduh}>Unduh dokumen</button>}
        </div>
      )}
    </div>
  );
}

function unduh(nama, isi, tipe) {
  const blob = new Blob([isi], { type: tipe });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nama; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function AlatForm({ kind, fields = [], aksi = 'Jalankan', kredit = 0, catatan, presetNama }) {
  const init = {};
  fields.forEach((f) => { if (f.name) init[f.name] = f.defaultValue || (f.type === 'select' ? f.options?.[0] : ''); });
  const [data, setData] = useState(init);
  const [hasil, setHasil] = useState(null);
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function unduhDokumen() {
    if (!hasil) return;
    if (!hasil.html && !hasil.teks) { toast('Hasil ini tidak berbentuk naskah.', 'error'); return; }
    try {
      const r = await fetch('/api/alat/docx', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ judul: hasil.judul || 'Dokumen Mantra Riset', html: hasil.html || hasil.teks || '' }),
      });
      if (!r.ok) { const j = await r.json().catch(() => ({})); toast(j.error || 'Gagal membuat DOCX.', 'error'); return; }
      const blob = await r.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${String(hasil.judul || 'dokumen').replace(/[^a-zA-Z0-9]+/g, '-').slice(0, 50)}.docx`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      toast('DOCX diunduh.', 'ok');
    } catch { toast('Kesalahan jaringan saat mengunduh.', 'error'); }
  }

  async function submit(e) {
    e.preventDefault(); setMuat(true); setHasil(null);
    try {
      const r = await fetch('/api/alat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind, data }) });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal menjalankan alat.', 'error'); setMuat(false); return; }
      setHasil(j);
      toast('Selesai.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  return (
    <div>
      <form onSubmit={submit} className="card-pad space-y-4">
        <div className="flex items-center justify-between">
          <p className="h-title text-base">{presetNama || aksi}</p>
          {kredit > 0 ? <span className="badge-gold">{kredit} kredit</span> : <span className="badge-green">Gratis</span>}
        </div>
        {fields.map((f) => f.type === 'heading' ? (
          <div key={'h-' + f.label} className="border-b border-line pt-2 pb-1">
            <h2 className="h-title text-base">
              {f.nomor && <span className="mr-2 inline-grid h-5 w-5 place-items-center rounded-full bg-brand-blue text-[11px] font-bold text-white align-middle">{f.nomor}</span>}
              {f.label}
            </h2>
            {f.sub && <p className="muted text-xs">{f.sub}</p>}
          </div>
        ) : f.type === 'note' ? (
          <p key={'n-' + (f.label || '')} className="muted -mt-1 text-xs">{f.label}</p>
        ) : (
          <div key={f.name}>
            <label className="label">{f.label}{f.required && <span className="text-red-500"> *</span>}{f.optional && <span className="muted ml-1 font-normal">Opsional</span>}</label>
            {f.type === 'textarea' ? (
              <textarea className="field" rows={f.rows || 5} required={f.required} placeholder={f.placeholder} value={data[f.name]} onChange={set(f.name)} />
            ) : f.type === 'select' ? (
              <select className="field" value={data[f.name]} onChange={set(f.name)}>{(f.options || []).map((o) => <option key={o}>{o}</option>)}</select>
            ) : (
              <input className="field" required={f.required} placeholder={f.placeholder} value={data[f.name]} onChange={set(f.name)} />
            )}
            {f.hint && <p className="muted mt-1 text-xs">{f.hint}</p>}
          </div>
        ))}
        {catatan && <p className="muted text-xs">{catatan}</p>}
        <button className="btn-primary w-full" disabled={muat}>{muat ? 'Memproses…' : aksi}</button>
      </form>
      <Hasil hasil={hasil} onUnduh={hasil && (hasil.html || hasil.teks) ? unduhDokumen : undefined} />
    </div>
  );
}
