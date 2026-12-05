'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/Toaster';

export default function HapusPpt({ id }) {
  const [muat, setMuat] = useState(false);
  const router = useRouter();
  async function hapus() {
    if (!window.confirm('Hapus riwayat presentasi ini?')) return;
    setMuat(true);
    const r = await fetch(`/api/ppt/history/${id}`, { method: 'DELETE' });
    const j = await r.json().catch(() => ({}));
    setMuat(false);
    toast(j.ok ? 'Dihapus.' : 'Gagal menghapus.', j.ok ? 'ok' : 'error');
    router.refresh();
  }
  return <button className="btn-ghost btn-sm text-red-600" onClick={hapus} disabled={muat}>{muat ? '…' : 'Hapus'}</button>;
}