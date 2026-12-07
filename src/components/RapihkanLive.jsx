'use client';
import { useRef, useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

export default function RapihkanLive() {
  const ref = useRef(null);
  const [muat, setMuat] = useState(false);
  const [hasil, setHasil] = useState(null);

  async function kirim(berkas) {
    if (!berkas) return;
    setMuat(true);
    setHasil(null);
    try {
      const fd = new FormData();
      fd.append('berkas', berkas);
      const r = await fetch('/api/rapihkan', { method: 'POST', body: fd });
      const j = await r.json();
      if (!j.ok) { toast(j.error || 'Gagal memeriksa berkas.', 'error'); return; }
      setHasil(j);
      toast('Pemeriksaan selesai.', 'ok');
    } catch { toast('Terjadi kesalahan jaringan.', 'error'); } finally { setMuat(false); }
  }

  return (
    <div className="space-y-3">
      <div className="rounded-card border-kotak border-line bg-card shadow-soft p-3">
        <input ref={ref} type="file" accept=".docx" className="hidden" onChange={(e) => kirim(e.target.files?.[0])} />
        <div className="flex flex-wrap items-center gap-3">
          <button className={`${BTN} px-5 py-2 h-9`} onClick={() => ref.current?.click()} disabled={muat}><Ikon nama="upload" className="size-4" />{muat ? 'Memeriksa…' : 'Unggah naskah .docx'}</button>
          <p className="min-w-0 flex-1 text-[12px] text-muted-fg">Word (.docx) dari mana pun, maks {20} MB — atau seret berkas ke sini. Pemeriksaan gratis; berkas disimpan {30} hari untuk riwayat &amp; unduh ulang, bisa kamu hapus kapan saja.</p>
        </div>
      </div>
      {hasil && (
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-2 p-5">
          <p className="text-sm font-semibold text-brand-dark">Skor format: {hasil.skor}/100</p>
          <ul className="list-disc pl-5 text-sm text-muted-fg">
            {(hasil.catatan || []).map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
