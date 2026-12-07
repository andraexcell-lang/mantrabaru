'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';

/**
 * AksiGlobal — interaktivitas yang berlaku di SELURUH situs.
 *
 * Komponen ini TIDAK merender apa pun (SSR = null) sehingga markup halaman
 * tetap identik dengan situs live (uji cek-halaman tetap lulus). Semua aksi
 * dipasang lewat event listener DOM setelah halaman hidup.
 *
 * Menangani (dengan ciri khas yang sama di semua halaman):
 *  - tombol "Install App ..."            -> PWA install prompt (beforeinstallprompt)
 *  - tombol "Download untuk ..." (footer) -> PWA install prompt / petunjuk manual
 *  - tombol aria-label="Notifikasi"       -> panel notifikasi
 *  - tombol aria-label="Menu akun"        -> menu akun (profil, kredit, keluar)
 *
 * Halaman yang punya komponen *Aksi sendiri TIDAK boleh menangani tombol di
 * atas supaya tidak dobel.
 */

let promptTersimpan = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    promptTersimpan = e;
  });
  // bila aplikasi sudah terpasang, bersihkan prompt tersimpan
  window.addEventListener('appinstalled', () => {
    promptTersimpan = null;
    toast('Mantra Riset berhasil dipasang di perangkatmu.', 'ok');
  });
}

async function pasangPwa() {
  if (promptTersimpan) {
    try {
      promptTersimpan.prompt();
      const { outcome } = await promptTersimpan.userChoice;
      promptTersimpan = null;
      toast(outcome === 'accepted' ? 'Mantra Riset dipasang di perangkatmu.' : 'Pemasangan dibatalkan.', outcome === 'accepted' ? 'ok' : 'info');
    } catch {
      toast('Pemasangan dibatalkan.', 'info');
    }
    return;
  }
  const sudahTerpasang =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (sudahTerpasang) {
    toast('Mantra Riset sudah terpasang di perangkat ini.', 'ok');
    return;
  }
  const ua = navigator.userAgent || '';
  let tips = 'Buka menu browser lalu pilih "Install app" / "Tambahkan ke layar utama".';
  if (/iPhone|iPad|iPod/i.test(ua)) tips = 'Di Safari: ketuk tombol Bagikan, lalu pilih "Tambahkan ke Layar Utama".';
  else if (/Android/i.test(ua)) tips = 'Di Chrome: ketuk menu titik-tiga, lalu pilih "Instal aplikasi" / "Tambahkan ke layar utama".';
  toast(tips, 'info');
}

// ---------- panel kecil (popover) yang dibuat saat runtime ----------
function tutupPopover() {
  document.querySelectorAll('[data-mr-popover]').forEach((el) => el.remove());
}

function bukaPopover(jangkar, isi, opsi = {}) {
  const sudahAda = jangkar.__mrPopover;
  tutupPopover();
  if (sudahAda) {
    jangkar.__mrPopover = null;
    return;
  }
  const r = jangkar.getBoundingClientRect();
  const el = document.createElement('div');
  el.setAttribute('data-mr-popover', '1');
  el.className =
    'fixed z-[120] w-[min(92vw,320px)] rounded-xl border border-line bg-card p-2 text-brand-dark shadow-lg';
  el.style.top = Math.round(r.bottom + 8) + 'px';
  el.style.right = Math.max(8, Math.round(window.innerWidth - r.right)) + 'px';
  el.innerHTML = isi;
  document.body.appendChild(el);
  jangkar.__mrPopover = el;
  if (opsi.setelah) opsi.setelah(el);
  setTimeout(() => {
    const onLuar = (ev) => {
      if (!el.contains(ev.target) && !jangkar.contains(ev.target)) {
        el.remove();
        jangkar.__mrPopover = null;
        document.removeEventListener('click', onLuar, true);
      }
    };
    document.addEventListener('click', onLuar, true);
  }, 0);
}

const NOTIF_ISI = `
  <div class="flex items-center justify-between px-2 py-1.5">
    <p class="text-sm font-semibold">Notifikasi</p>
    <span class="rounded-full bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue">2 baru</span>
  </div>
  <div class="mt-1 space-y-1">
    <a href="/dashboard/member/kredit" class="block rounded-lg px-2 py-2 text-xs hover:bg-secondary">
      <p class="font-semibold text-brand-dark">Kredit kamu bertambah +10</p>
      <p class="mt-0.5 text-muted-fg">Bonus aktivasi paket sudah masuk ke saldo.</p>
    </a>
    <a href="/dashboard/member/proyek" class="block rounded-lg px-2 py-2 text-xs hover:bg-secondary">
      <p class="font-semibold text-brand-dark">Lanjutkan proyek terakhirmu</p>
      <p class="mt-0.5 text-muted-fg">Sisa 3 bab menuju naskah penuh.</p>
    </a>
    <a href="/dashboard/member/pembelajaran" class="block rounded-lg px-2 py-2 text-xs hover:bg-secondary">
      <p class="font-semibold text-brand-dark">Kelas baru: Menyusun Bab IV</p>
      <p class="mt-0.5 text-muted-fg">Panduan olah data &amp; pembahasan hasil.</p>
    </a>
  </div>
  <a href="/dashboard/member/pengaturan" class="mt-1 block rounded-lg px-2 py-2 text-center text-xs font-semibold text-brand-blue hover:bg-brand-blue/5">Atur notifikasi</a>
`;

const AKUN_ISI = `
  <div class="space-y-0.5">
    <a href="/dashboard/member/pengaturan" class="block rounded-lg px-3 py-2 text-sm hover:bg-secondary">Profil &amp; Pengaturan</a>
    <a href="/dashboard/member/kredit" class="block rounded-lg px-3 py-2 text-sm hover:bg-secondary">Kredit Saya</a>
    <a href="/dashboard/member/billing" class="block rounded-lg px-3 py-2 text-sm hover:bg-secondary">Langganan &amp; Tagihan</a>
    <a href="/dashboard/member/affiliate" class="block rounded-lg px-3 py-2 text-sm hover:bg-secondary">Program Affiliate</a>
    <a href="/faq" class="block rounded-lg px-3 py-2 text-sm hover:bg-secondary">Bantuan &amp; FAQ</a>
  </div>
  <div class="my-1 border-t border-line"></div>
  <button type="button" data-mr-keluar class="block w-full rounded-lg px-3 py-2 text-left text-sm font-semibold text-danger hover:bg-danger/10">Keluar</button>
`;

async function keluar() {
  try {
    await fetch('/api/signout', { method: 'POST' });
  } catch {}
  window.location.href = '/';
}

export default function AksiGlobal() {
  useEffect(() => {
    const onClick = (ev) => {
      const t = ev.target;
      if (!(t instanceof Element)) return;
      const btn = t.closest('button, a');
      if (!btn) return;
      const label = (btn.getAttribute('aria-label') || '').trim();
      const teks = (btn.textContent || '').trim();
      const title = (btn.getAttribute('title') || '').trim();

      // 1. Install App (header publik) dan 2. Download untuk ... (footer)
      const soalInstall = /install app/i.test(label) || /install app/i.test(title) || /^install/i.test(teks) || /install app/i.test(teks);
      const soalUnduh = /download untuk/i.test(label);
      if (soalInstall || soalUnduh) {
        ev.preventDefault();
        pasangPwa();
        return;
      }

      // 3. Notifikasi
      if (label === 'Notifikasi') {
        ev.preventDefault();
        ev.stopPropagation();
        bukaPopover(btn, NOTIF_ISI);
        return;
      }

      // 4. Menu akun
      if (label === 'Menu akun') {
        ev.preventDefault();
        ev.stopPropagation();
        bukaPopover(btn, AKUN_ISI, {
          setelah: (el) => {
            const b = el.querySelector('[data-mr-keluar]');
            if (b) b.addEventListener('click', keluar);
          },
        });
        return;
      }
    };

    document.addEventListener('click', onClick, true);

    // tutup popover saat pindah halaman / resize
    const onResize = () => tutupPopover();
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('resize', onResize);
      tutupPopover();
    };
  }, []);

  return null;
}
