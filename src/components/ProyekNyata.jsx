'use client';
// ============================================================================
// ProyekNyata — mengganti daftar proyek CONTOH (markup statis hasil capture)
// di Dashboard & halaman Proyek dengan DAFTAR PROYEK NYATA milik pengguna.
//
// Sengaja mengembalikan null saat SSR supaya markup identitas (banding 199/0)
// tidak berubah; penggantian dilakukan di useEffect setelah halaman hidup
// (pola yang sama dengan MemberAksi).
// ============================================================================
import { useEffect } from 'react';
import { daftarProyekRingkasAction, hapusProyekAction } from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const IKON = {
  kual: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  kuant: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-6 4 3 5-8"/></svg>',
};

function baris(p) {
  const kual = String(p.metode || '').toLowerCase().startsWith('kual');
  const jenis = esc(p.jenis || 'Skripsi');
  const tanggal = p.diperbarui ? new Date(p.diperbarui).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  return `<li class="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-surface sm:items-center" data-jenis="${jenis}">
  <span class="flex size-9 shrink-0 items-center justify-center rounded-lg ${kual ? 'bg-ai/10 text-ai' : 'bg-brand-blue/10 text-brand-blue'}">${kual ? IKON.kual : IKON.kuant}</span>
  <a class="min-w-0 flex-1" href="/dashboard/member/studio/${esc(p.id)}">
    <p class="truncate text-sm font-semibold text-brand-dark">${esc(p.judul)}</p>
    <p class="mt-0.5 truncate text-xs text-muted-fg"><span>${jenis}</span> · ${esc(p.metode || '-')} · ${esc(p.jenjang || '')} · ${p.subIsi}/${p.jumlahSub} sub-bab · ${p.progres}%${tanggal ? ` · ${tanggal}` : ''}</p>
  </a>
  <span class="hidden shrink-0 rounded-full bg-brand-blue/10 px-2 py-0.5 text-[11px] font-semibold text-brand-blue sm:inline">${p.progres}%</span>
  <a class="shrink-0 rounded-md bg-brand-blue px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700" href="/dashboard/member/studio/${esc(p.id)}">Buka</a>
  <button aria-label="Hapus proyek nyata" data-id="${esc(p.id)}" title="Hapus proyek" class="shrink-0 rounded-md p-2 text-muted transition-colors hover:bg-danger/10 hover:text-danger">
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
  </button>
</li>`;
}

export default function ProyekNyata() {
  useEffect(() => {
    let batal = false;
    const akar = document.querySelector('main') || document.body;
    const tombolHapus = [...akar.querySelectorAll('button[aria-label="Hapus proyek"]')];
    if (!tombolHapus.length) return undefined;
    const uls = [...new Set(tombolHapus.map((b) => b.closest('li')?.parentElement).filter(Boolean))];
    if (!uls.length) return undefined;

    const induk = uls[0];
    const kartu = induk.parentElement;

    daftarProyekRingkasAction()
      .then((r) => {
        if (batal || !r?.ok) return;
        uls.forEach((ul) => { ul.style.display = 'none'; });

        const daftar = document.createElement('ul');
        daftar.className = 'divide-y divide-line mr-proyek-nyata';
        daftar.innerHTML = r.hasil.length
          ? r.hasil.map(baris).join('')
          : `<li class="px-4 py-8 text-center text-xs text-muted-fg">Belum ada proyek di akun ini. <a class="font-semibold text-brand-blue" href="/dashboard/member/proyek-baru?jenis=skripsi">Buat proyek pertama</a>.</li>`;
        induk.after(daftar);

        // Filter tab (Semua / Skripsi / Artikel / Tesis / Disertasi) untuk daftar nyata.
        (kartu?.querySelectorAll('button[aria-pressed]') || []).forEach((b) => {
          b.addEventListener('click', () => {
            const label = b.textContent.trim();
            daftar.querySelectorAll('li[data-jenis]').forEach((li) => {
              li.style.display = label === 'Semua' || li.dataset.jenis === label ? '' : 'none';
            });
          });
        });

        // Hapus proyek (pindah ke sampah, bisa dipulihkan).
        daftar.addEventListener('click', async (e) => {
          const b = e.target.closest('button[data-id]');
          if (!b) return;
          const li = b.closest('li');
          const judul = li?.querySelector('p')?.textContent || 'proyek ini';
          if (!window.confirm(`Hapus "${judul.slice(0, 80)}"?\n\nProyek dipindahkan ke sampah dan bisa dipulihkan 30 hari.`)) return;
          b.disabled = true;
          const h = await hapusProyekAction({ id: b.dataset.id }).catch(() => ({ ok: false, error: 'Gagal menghapus proyek.' }));
          b.disabled = false;
          toast(h.ok ? h.pesan || 'Proyek dipindahkan ke sampah.' : h.error || 'Gagal menghapus.', h.ok ? 'ok' : 'error');
          if (h.ok) li?.remove();
        });
      })
      .catch(() => {});

    return () => {
      batal = true;
      document.querySelectorAll('.mr-proyek-nyata').forEach((e) => e.remove());
    };
  }, []);

  return null;
}