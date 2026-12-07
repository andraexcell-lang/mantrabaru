'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { hapusProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';

/**
 * MemberAksi — interaktivitas halaman dasbor member (dashboard/member & proyek).
 *
 * SSR = null (tidak menambah markup) sehingga uji cek-halaman tetap lulus.
 * Semua aksi dipasang lewat event listener DOM setelah halaman hidup.
 *
 * Menangani:
 *  - Tab filter proyek (button[aria-pressed]: Semua / Skripsi / Artikel)
 *  - Tombol "Hapus proyek"   -> konfirmasi + hapusProyekAction + refresh
 *  - Tombol "Tutup" strip Install App -> sembunyikan strip
 *  - Tombol "Tambah Kredit" (aria-expanded) -> panel paket top-up
 *  - Kotak cari "Buka asisten" -> buka Panel Asisten apung (event mr-tanya)
 *
 * TIDAK menangani (sudah ditangani AksiGlobal): Install App, Download untuk ...,
 * Notifikasi, Menu akun.
 */

const JENIS = ['Skripsi', 'Tesis', 'Disertasi', 'Artikel'];
const TAB_AKTIF = 'rounded-md px-3 py-1 text-xs font-medium transition-colors bg-card text-brand-blue shadow-sm';
const TAB_NONAKTIF = 'rounded-md px-3 py-1 text-xs font-medium transition-colors text-muted-fg hover:text-brand-dark';

const TOPUP = [
  { kredit: 25, bonus: 5, harga: 'Rp 15.000' },
  { kredit: 50, bonus: 15, harga: 'Rp 29.000' },
  { kredit: 120, bonus: 40, harga: 'Rp 65.000' },
];

export default function MemberAksi() {
  const router = useRouter();

  useEffect(() => {
    const akar = document.querySelector('main') || document.body;
    const bersih = [];

    // ---------- 1. Tab filter proyek ----------
    const grupTab = new Map();
    akar.querySelectorAll('button[aria-pressed]').forEach((b) => {
      const induk = b.parentElement;
      if (!induk) return;
      if (!grupTab.has(induk)) grupTab.set(induk, []);
      grupTab.get(induk).push(b);
    });

    grupTab.forEach((tombol, induk) => {
      // cari <ul> daftar terdekat di atas (maks 4 level)
      let node = induk;
      let daftar = null;
      for (let i = 0; i < 4 && node; i++) {
        daftar = node.querySelector('ul');
        if (daftar) break;
        node = node.parentElement;
      }
      if (!daftar) return;
      const item = Array.from(daftar.children).filter((el) => el.tagName === 'LI');

      const jenisLi = (li) => {
        const spans = Array.from(li.querySelectorAll('span'));
        const j = spans.map((s) => s.textContent.trim()).find((t) => JENIS.includes(t));
        return j || '';
      };

      const terapkan = (label) => {
        item.forEach((li) => {
          const j = jenisLi(li);
          const tampil = label === 'Semua' || !j || j === label || j.includes(label) || label.includes(j);
          li.style.display = tampil ? '' : 'none';
        });
      };

      tombol.forEach((b) => {
        const klik = () => {
          tombol.forEach((lain) => {
            const aktif = lain === b;
            lain.setAttribute('aria-pressed', aktif ? 'true' : 'false');
            lain.className = aktif ? TAB_AKTIF : TAB_NONAKTIF;
          });
          terapkan(b.textContent.trim());
        };
        b.addEventListener('click', klik);
        bersih.push(() => b.removeEventListener('click', klik));
      });
    });

    // ---------- 2. Hapus proyek ----------
    akar.querySelectorAll('button[aria-label="Hapus proyek"]').forEach((b) => {
      const klik = async () => {
        const li = b.closest('li');
        const a = li?.querySelector('a[href*="/studio/"], a[href*="/proyek/"]');
        const href = a ? a.getAttribute('href') : '';
        const id = (href.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/i) || [])[1] || '';
        const judul = (li?.querySelector('p')?.textContent || 'proyek ini').trim();
        if (!id) {
          toast('Data proyek tidak ditemukan.', 'error');
          return;
        }
        if (!window.confirm('Hapus "' + judul.slice(0, 80) + '"?\n\nProyek dipindahkan ke sampah dan bisa dipulihkan 30 hari.')) return;
        b.disabled = true;
        const r = await hapusProyekAction({ id }).catch(() => ({ ok: false, error: 'Gagal menghapus proyek.' }));
        b.disabled = false;
        toast(r.ok ? r.pesan || 'Proyek dipindahkan ke sampah.' : r.error || 'Gagal menghapus.', r.ok ? 'ok' : 'error');
        if (r.ok) {
          li?.remove();
          router.refresh();
        }
      };
      b.addEventListener('click', klik);
      bersih.push(() => b.removeEventListener('click', klik));
    });

    // ---------- 3. Tutup strip Install App ----------
    akar.querySelectorAll('.mr-strip-hp button[aria-label="Tutup"]').forEach((b) => {
      const strip = b.closest('.mr-strip-hp');
      if (!strip) return;
      const klik = () => {
        strip.style.display = 'none';
        toast('Panduan install ditutup.', 'info');
      };
      b.addEventListener('click', klik);
      bersih.push(() => b.removeEventListener('click', klik));
    });

    // ---------- 4. Tambah Kredit (aria-expanded) ----------
    akar.querySelectorAll('button[aria-expanded="false"]').forEach((b) => {
      const kotak = b.parentElement;
      if (!kotak) return;
      let panel = null;
      const klik = () => {
        const terbuka = b.getAttribute('aria-expanded') === 'true';
        b.setAttribute('aria-expanded', terbuka ? 'false' : 'true');
        if (terbuka) {
          if (panel) panel.remove();
          panel = null;
          return;
        }
        panel = document.createElement('div');
        panel.className = 'mt-3 w-full rounded-xl border border-line bg-card p-3 text-left';
        panel.innerHTML =
          '<p class="mb-2 text-xs font-semibold text-brand-dark">Pilih paket kredit tambahan</p>' +
          '<div class="space-y-1.5">' +
          TOPUP.map(
            (t) =>
              '<a href="/dashboard/member/billing" class="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs transition hover:border-brand-blue/50 hover:bg-brand-blue/5">' +
              '<span class="font-semibold text-brand-dark">' +
              t.kredit +
              ' kredit' +
              (t.bonus ? ' <span class="text-success">+' + t.bonus + ' bonus</span>' : '') +
              '</span><span class="font-bold text-brand-dark">' +
              t.harga +
              '</span></a>',
          ).join('') +
          '</div>';
        kotak.appendChild(panel);
      };
      b.addEventListener('click', klik);
      bersih.push(() => {
        b.removeEventListener('click', klik);
        if (panel) panel.remove();
      });
    });

    // ---------- 5. Kotak cari "Buka asisten" ----------
    const btnCari = akar.querySelector('button[aria-label="Buka asisten"]:not(.mr-apung)');
    const kotakCari = btnCari?.closest('div.cursor-text');
    if (btnCari && kotakCari) {
      const input = kotakCari.querySelector('input');
      const kirim = () => {
        const teks = (input?.value || '').trim();
        if (!teks) {
          input?.focus();
          return;
        }
        window.dispatchEvent(new CustomEvent('mr-tanya', { detail: { teks } }));
        if (input) input.value = '';
      };
      btnCari.addEventListener('click', kirim);
      bersih.push(() => btnCari.removeEventListener('click', kirim));
      if (input) {
        const onKey = (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            kirim();
          }
        };
        input.addEventListener('keydown', onKey);
        bersih.push(() => input.removeEventListener('keydown', onKey));
      }
    }

    return () => {
      bersih.forEach((f) => f());
    };
  }, [router]);

  return null;
}
