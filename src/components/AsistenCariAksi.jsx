'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/Toaster';

/**
 * AsistenCariAksi — interaktivitas halaman /asisten (pencari artikel jurnal).
 *
 * Markup direkam dari live. Komponen ini memasang listener pada textarea, tombol
 * kirim, dan tombol perintah:
 *  - mengetik mengaktifkan tombol kirim (di live tombol mati saat kosong),
 *  - Enter / tombol kirim -> buka alat pencarian artikel,
 *  - perintah gratis (/cari artikel, /kelayakan judul) -> alat terkait,
 *  - perintah khusus member -> arahkan ke /login dengan pesan.
 */

const GRATIS = {
  '/cari artikel': '/coba/artikel-sinta',
  '/kelayakan judul': '/dashboard/member/kelayakan-judul',
};

export default function AsistenCariAksi() {
  const router = useRouter();

  useEffect(() => {
    const area = document.querySelector('textarea');
    const kirim = document.querySelector('button[aria-label="Kirim"]');
    if (!area || !kirim) return;

    const segarkan = () => {
      kirim.disabled = !area.value.trim();
    };
    segarkan();

    const jalan = (tujuan) => {
      if (tujuan) router.push(tujuan);
    };

    const cari = () => {
      const teks = area.value.trim();
      if (!teks) return;
      if (teks.startsWith('/')) {
        const kunci = Object.keys(GRATIS).find((k) => teks.toLowerCase().startsWith(k));
        if (kunci) return jalan(GRATIS[kunci]);
        toast('Perintah itu khusus member. Masuk dulu, ya.', 'info');
        return jalan('/login');
      }
      // topik bebas -> alat artikel SINTA (publik, tanpa login)
      jalan('/coba/artikel-sinta');
    };

    const onInput = () => segarkan();
    const onKey = (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        cari();
      }
    };
    const onClickKirim = () => cari();
    const onClickSaran = (e) => {
      const btn = e.target.closest('button[type="button"]');
      if (!btn || btn === kirim) return;
      const isi = btn.querySelector('span');
      const teks = (isi?.textContent || '').trim();
      if (!teks.startsWith('/')) return;
      const kunci = Object.keys(GRATIS).find((k) => teks.startsWith(k));
      if (kunci) return jalan(GRATIS[kunci]);
      toast('Perintah itu khusus member. Masuk dulu, ya.', 'info');
      jalan('/login');
    };

    area.addEventListener('input', onInput);
    area.addEventListener('keydown', onKey);
    kirim.addEventListener('click', onClickKirim);
    document.addEventListener('click', onClickSaran, true);

    return () => {
      area.removeEventListener('input', onInput);
      area.removeEventListener('keydown', onKey);
      kirim.removeEventListener('click', onClickKirim);
      document.removeEventListener('click', onClickSaran, true);
    };
  }, [router]);

  return null;
}