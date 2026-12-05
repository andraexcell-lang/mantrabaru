'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { hapusProyekAction, pulihkanProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';

export function HapusProyek({ id, judul }) {
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [muat, setMuat] = useState(false);
  const router = useRouter();

  async function hapus() {
    setMuat(true);
    const r = await hapusProyekAction({ id });
    setMuat(false);
    setKonfirmasi(false);
    toast(r.ok ? r.pesan : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  if (!konfirmasi) {
    return <button className="btn-ghost btn-sm text-red-600" onClick={() => setKonfirmasi(true)}>Hapus</button>;
  }
  return (
    <span className="flex items-center gap-1">
      <span className="muted text-xs">Yakin?</span>
      <button className="btn-sm bg-red-600 text-white rounded-lg px-2 py-1 text-xs" onClick={hapus} disabled={muat}>{muat ? '…' : 'Ya'}</button>
      <button className="btn-ghost btn-sm" onClick={() => setKonfirmasi(false)}>Batal</button>
    </span>
  );
}

export function PulihkanProyek({ id }) {
  const [muat, setMuat] = useState(false);
  const router = useRouter();
  async function pulihkan() {
    setMuat(true);
    const r = await pulihkanProyekAction({ id });
    setMuat(false);
    toast(r.ok ? 'Proyek dipulihkan.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }
  return <button className="btn-ghost btn-sm" onClick={pulihkan} disabled={muat}>{muat ? '…' : 'Pulihkan'}</button>;
}