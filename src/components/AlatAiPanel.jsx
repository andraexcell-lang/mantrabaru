'use client';
// Panel ALAT AI di Studio: menjalankan tugas-tugas bantu dengan PROMPT BERBEDA per tugas
// (lihat src/lib/prompt-mesin.js). Semua alat di sini gratis (tidak memotong kredit).
import { useState } from 'react';
import { daftarTugasPrompt } from '@/lib/prompt-mesin';
import { tulisTugasAiAction } from '@/server/actions/ai';
import { toast } from '@/components/Toaster';

const BUTUH_TEKS = ['parafrase', 'ringkas', 'asisten'];

export default function AlatAiPanel({ proyekId = '', bab = 1, subId = '', onSisipkan }) {
  const tugas = daftarTugasPrompt().filter((t) => t.id !== 'subbab');
  const [pilih, setPilih] = useState('kerangka');
  const [teks, setTeks] = useState('');
  const [muat, setMuat] = useState(false);
  const [hasil, setHasil] = useState(null);
  const meta = tugas.find((t) => t.id === pilih) || tugas[0];

  async function jalankan() {
    setMuat(true);
    setHasil(null);
    const r = await tulisTugasAiAction({ proyekId, bab, subId, tugas: pilih, data: { teks, tanya: teks } });
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal menjalankan alat AI.', 'error'); setHasil({ galat: r.error }); return; }
    setHasil({ konten: r.konten, kata: r.kata, model: r.model, ms: r.ms });
    toast(`${r.nama} selesai (${r.kata} kata).`, 'ok');
  }

  async function salin() {
    try { await navigator.clipboard.writeText(String(hasil?.konten || '').replace(/<[^>]*>/g, '')); toast('Disalin.', 'ok'); }
    catch { toast('Gagal menyalin — salin manual dari kotak hasil.', 'error'); }
  }

  return (
    <div className="rounded-xl border border-line bg-card p-3">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">🧰 Alat AI</span>
        <select className="field h-8 py-1 text-xs" value={pilih} onChange={(e) => { setPilih(e.target.value); setHasil(null); }}>
          {tugas.map((t) => <option key={t.id} value={t.id}>{t.nama}</option>)}
        </select>
        <button className="btn-primary btn-sm" onClick={jalankan} disabled={muat}>
          {muat ? 'Memproses…' : 'Jalankan'}
        </button>
        <span className="text-[11px] text-muted-fg">{meta?.deskripsi} <b className="text-emerald-600">Gratis</b>.</span>
      </div>

      {BUTUH_TEKS.includes(pilih) && (
        <textarea
          className="field mt-2 min-h-[90px] w-full text-xs"
          value={teks}
          onChange={(e) => setTeks(e.target.value)}
          placeholder={pilih === 'asisten' ? 'Tulis pertanyaan akademikmu…' : 'Tempel teks yang mau diolah di sini…'}
        />
      )}

      {hasil?.galat && <p className="mt-2 text-xs text-danger">⚠ {hasil.galat}</p>}

      {hasil?.konten && (
        <div className="mt-2 rounded-lg border border-line bg-muted/30 p-2">
          <div
            className="prose prose-sm max-h-64 overflow-auto text-xs leading-relaxed"
            dangerouslySetInnerHTML={{ __html: hasil.konten }}
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button className="btn-ghost btn-xs" onClick={salin}>⧉ Salin teks</button>
            {onSisipkan && meta?.keluaran?.includes('<p>') && (
              <button className="btn-ghost btn-xs" onClick={() => onSisipkan(hasil.konten)}>↵ Masukkan ke editor</button>
            )}
            <span className="ml-auto text-[11px] text-muted-fg">{hasil.kata} kata · {hasil.model} · {Math.round((hasil.ms || 0) / 1000)} s</span>
          </div>
        </div>
      )}
    </div>
  );
}
