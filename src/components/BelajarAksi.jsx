'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/Toaster';

/**
 * BelajarAksi — interaktivitas halaman Pembelajaran & Riwayat Kredit.
 * SSR = null. Dipasang lewat event listener DOM (uji cek-halaman tetap lulus).
 */

const MATERI = {
  Skripsi: [
    'Mencari masalah & fenomena',
    'Menyusun judul & rumusan masalah',
    'Bab I Pendahuluan',
    'Kajian teori & kerangka berpikir',
    'Bab III Metodologi',
    'Olah data & Bab IV',
    'Pembahasan & Bab V Penutup',
    'Daftar pustaka & lampiran',
    'Format & pedoman kampus',
    'Persiapan sidang',
    'Revisi & finalisasi',
  ],
  Tesis: ['Cari gap & novelty', 'Landasan teori', 'Metode & instrumen', 'Analisis lanjutan', 'Pembahasan kritis', 'Publikasi jurnal', 'Persiapan ujian'],
  Disertasi: ['Novelty & kontribusi', 'Kerangka teoretis', 'Rancangan penelitian', 'Analisis mendalam', 'Pembahasan & temuan', 'Publikasi Scopus', 'Ujian terbuka'],
  'Artikel Jurnal': ['Memilih jurnal', 'Struktur IMRAD', 'Menulis abstrak', 'Menyusun pendahuluan', 'Hasil & pembahasan', 'Submit & revisi', 'Etika publikasi'],
  'Ragam Metode': ['Kualitatif', 'Kuantitatif', 'Mixed method', 'PTK', 'R&D', 'Studi pustaka', 'Hukum normatif', 'Eksperimen'],
  'Karya Ilmiah Lain': ['Makalah', 'Proposal', 'Laporan PKL', 'Karil UT', 'Esai ilmiah', 'Ringkasan eksekutif', 'Presentasi', 'Poster penelitian'],
};

const KUNCI = 'mr-progres-belajar';

function bacaProgres() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI) || '{}') || {};
  } catch {
    return {};
  }
}

export default function BelajarAksi() {
  const router = useRouter();

  useEffect(() => {
    const akar = document.querySelector('main') || document.body;
    const bersih = [];

    const unduhEbook = (id) => {
      const url = '/api/pembelajaran/ebook-asli' + (id ? '?id=' + encodeURIComponent(id) : '');
      toast('Menyiapkan ebook… unduhan akan dimulai.', 'info');
      window.open(url, '_blank', 'noopener');
    };

    // ---------- Pembelajaran: hero CTA ----------
    const semuaTombol = Array.from(akar.querySelectorAll('button'));

    const btnMulai = semuaTombol.find((b) => b.textContent.includes('Mulai dari Skripsi'));
    const btnEbook = semuaTombol.find((b) => b.textContent.includes('Unduh Ebook Gratis'));
    const kartuJalur = semuaTombol.filter((b) => b.className.includes('pembelajaran_muncul__'));

    if (btnEbook) {
      btnEbook.addEventListener('click', () => unduhEbook());
      bersih.push(() => btnEbook.removeEventListener('click', unduhEbook));
    }

    // ---------- Kartu jalur -> daftar materi + progres ----------
    const wadah = akar.querySelector('div.scroll-mt-20 > div.rounded-2xl.border-dashed');
    const progres = bacaProgres();

    const gambarkan = (judul, jumlah) => {
      if (!wadah) return;
      const daftar = MATERI[judul] || Array.from({ length: Math.min(jumlah || 6, 8) }, (_, i) => 'Materi ' + (i + 1));
      const selesai = progres[judul] || [];
      const persen = Math.round((selesai.length / daftar.length) * 100);
      wadah.className = 'scroll-mt-20';
      wadah.innerHTML =
        '<div class="rounded-2xl border border-line bg-card p-5">' +
        '<div class="flex flex-wrap items-center justify-between gap-3">' +
        '<h3 class="text-lg font-extrabold text-brand-dark">Materi: ' +
        judul +
        '</h3>' +
        '<span class="text-xs font-semibold text-brand-blue">' +
        selesai.length +
        '/' +
        daftar.length +
        ' selesai · ' +
        persen +
        '%</span>' +
        '</div>' +
        '<div class="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"><div class="h-full rounded-full bg-brand-blue" style="width:' +
        persen +
        '%"></div></div>' +
        '<ul class="mt-4 grid gap-2 sm:grid-cols-2">' +
        daftar
          .map(
            (m, i) =>
              '<li><button type="button" data-materi="' +
              i +
              '" class="flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition ' +
              (selesai.includes(i) ? 'border-brand-blue/50 bg-brand-blue/5' : 'border-line hover:border-brand-blue/40') +
              '"><span class="flex size-5 shrink-0 items-center justify-center rounded-full border ' +
              (selesai.includes(i) ? 'border-brand-blue bg-brand-blue text-white' : 'border-line-kuat text-transparent') +
              ' text-[10px] font-bold">✓</span><span class="font-semibold text-brand-dark">' +
              m +
              '</span></button></li>',
          )
          .join('') +
        '</ul></div>';

      wadah.querySelectorAll('button[data-materi]').forEach((bm) => {
        bm.addEventListener('click', () => {
          const i = Number(bm.dataset.materi);
          const arr = progres[judul] || [];
          const pos = arr.indexOf(i);
          if (pos >= 0) arr.splice(pos, 1);
          else arr.push(i);
          progres[judul] = arr;
          try {
            localStorage.setItem(KUNCI, JSON.stringify(progres));
          } catch {}
          gambarkan(judul, jumlah);
        });
      });
      wadah.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    kartuJalur.forEach((b) => {
      const judul = (b.querySelector('span.text-lg')?.textContent || b.textContent.split('\n')[0] || '').trim();
      const klik = () => gambarkan(judul, 8);
      b.addEventListener('click', klik);
      bersih.push(() => b.removeEventListener('click', klik));
    });

    if (btnMulai) {
      const klik = () => {
        const kartu = kartuJalur.find((b) => b.textContent.includes('Skripsi'));
        if (kartu) kartu.click();
        else if (wadah) wadah.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      btnMulai.addEventListener('click', klik);
      bersih.push(() => btnMulai.removeEventListener('click', klik));
    }

    // ---------- Ebook per jalur ----------
    semuaTombol
      .filter((b) => b.textContent.includes('Ebook Panduan'))
      .forEach((b) => {
        const klik = () => unduhEbook();
        b.addEventListener('click', klik);
        bersih.push(() => b.removeEventListener('click', klik));
      });

    // ---------- Kredit: top-up -> billing ----------
    const btnTopup = semuaTombol.find((b) => b.textContent.includes('kredit +') && /Rp/.test(b.textContent));
    if (btnTopup) {
      const klik = () => {
        toast('Buka halaman Billing untuk menyelesaikan top-up.', 'info');
        router.push('/dashboard/member/billing');
      };
      btnTopup.addEventListener('click', klik);
      bersih.push(() => btnTopup.removeEventListener('click', klik));
    }

    return () => bersih.forEach((f) => f());
  }, [router]);

  return null;
}
