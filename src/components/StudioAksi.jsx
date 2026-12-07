'use client';
// Menghidupkan lagi tombol-tombol pada naskah Studio hasil rekaman (markup live apa adanya).
// Komponen ini tidak merender apa pun (render null) sehingga tampilan tetap sama persis.
import { useEffect } from 'react';

const TUJUAN = [
  ['tambah sitasi', '/dashboard/member/citation'],
  ['lab revisi', '/dashboard/member/revisi'],
  ['tinjau hasil', '/dashboard/member/revisi'],
  ['tinjau', '/dashboard/member/revisi'],
  ['unggah artikel sendiri', '/dashboard/member/impor'],
  ['unggah artikel', '/dashboard/member/impor'],
  ['mendeley', '/dashboard/member/impor'],
  ['prediksi soal sidang', '/dashboard/member/sidang'],
  ['prediksi soal', '/dashboard/member/sidang'],
  ['ppt', '/dashboard/member/ppt'],
  ['cek sitasi', '/dashboard/member/verifikasi-referensi'],
  ['cek plagiasi', '/dashboard/member/turnitin'],
  ['daftar pustaka', '/dashboard/member/citation'],
];

export default function StudioAksi({ id }) {
  useEffect(() => {
    const wadah = document.querySelector('main');
    if (!wadah) return;

    function ke(tujuan) {
      window.location.href = tujuan;
    }

    function babKe(teks) {
      // gulir ke bagian bab yang sesuai di kanvas (section ke-n)
      const cocok = teks.match(/bab\s+(i{1,3}|iv|v|vi)\b/i) || teks.match(/lampiran/i);
      if (!cocok) return;
      const bagian = Array.from(document.querySelectorAll('main section'));
      const idx = /lampiran/i.test(teks) ? bagian.length - 1 : ['i', 'ii', 'iii', 'iv', 'v', 'vi'].indexOf(cocok[1].toLowerCase());
      const el = bagian[idx];
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function onClick(e) {
      let el = e.target;
      while (el && el !== wadah && el.tagName !== 'BUTTON' && el.tagName !== 'A') el = el.parentElement;
      if (!el || el === wadah) return;
      const teks = (el.textContent || '').trim().toLowerCase();
      if (el.tagName === 'A') return; // tautan asli sudah bekerja

      // gulir ke bab pada daftar bab di sidebar
      if (/^bab\s+(i{1,3}|iv|v|vi)\b/.test(teks) && el.closest('aside')) { babKe(teks); return; }

      for (const [kunci, tujuan] of TUJUAN) {
        if (teks.includes(kunci)) { e.preventDefault(); ke(tujuan); return; }
      }
      if (teks.includes('unduh word')) { e.preventDefault(); ke(`/api/studio/${id}/docx`); return; }
    }

    wadah.addEventListener('click', onClick);
    return () => wadah.removeEventListener('click', onClick);
  }, [id]);

  return null;
}
