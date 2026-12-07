'use client';

import { useEffect } from 'react';
import { toast } from '@/components/Toaster';

/**
 * Interaktivitas halaman /daftar.
 *
 * Komponen ini TIDAK merender apa pun (SSR = null) sehingga markup halaman
 * tetap identik dengan situs live (docs/live-capture/daftar.html). Seluruh
 * pekerjaan dilakukan lewat event listener DOM setelah halaman hidup:
 *  - pilih paket (radio + harga CTA ikut berubah)
 *  - isi nama / WhatsApp / email + centang persetujuan
 *  - tombol "Aktifkan Paket Saya" & "Checkout Sekarang" -> buka WhatsApp admin
 *    dengan rincian pesanan (paket, harga, nama, nomor, email)
 *  - FAQ: akordeon satu-terbuka (item pertama terbuka seperti live)
 *  - bilah bawah sticky muncul setelah halaman digeser
 */

const WA_ADMIN = '6285624948716';

const JAWABAN = {
  'Apakah Mantra Riset menjamin saya pasti lulus atau di-ACC?':
    'Tidak. Mantra Riset adalah alat bantu riset yang mempercepat pencarian referensi, penyusunan struktur, dan penulisan draf. Hasil akhir tetap bergantung pada proses bimbingan dan penyempurnaan yang kamu lakukan.',
  'Bagaimana cara membayar?':
    'Pembayaran aman via QRIS. Setelah lunas, kamu diarahkan membuat akun dan paket otomatis aktif.',
  'Apakah paket langsung aktif setelah bayar?':
    'Ya. Paket aktif otomatis setelah bayar — kamu tidak perlu menunggu lama.',
  'Apakah data saya aman?':
    'Aman. Data hanya untuk keperluan layanan dan tidak dibagikan ke pihak lain.',
  'Untuk jenjang apa saja?':
    'Semua jenjang: D3, S1, S2, hingga S3, termasuk kebutuhan jurnal ilmiah.',
};

const KELAS_PAKET = {
  dasar: 'flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition',
  aktif: ' border-brand-blue bg-brand-blue/5',
  nonaktif: ' border-line hover:border-brand-blue/40',
  radioDasar: 'flex size-4 items-center justify-center rounded-full border',
  radioAktif: ' border-brand-blue',
  radioNonaktif: ' border-muted',
};

export default function DaftarAksi() {
  useEffect(() => {
    const akar = document.querySelector('.min-h-dvh.bg-surface');
    if (!akar) return;

    const semuaTombol = Array.from(akar.querySelectorAll('button'));

    // ---------- elemen formulir ----------
    const elNama = akar.querySelector('#lp-nama');
    const elWa = akar.querySelector('#lp-wa');
    const elEmail = akar.querySelector('#lp-email');
    const elSetuju = akar.querySelector('input[type="checkbox"]');

    // ---------- tombol ----------
    const btnPaket = semuaTombol.filter(
      (b) => b.className.includes('rounded-lg') && b.className.includes('px-3.5') && b.className.includes('justify-between'),
    );
    const btnAktifkan = semuaTombol.find((b) => b.textContent.includes('Aktifkan Paket Saya'));
    const btnCheckout = semuaTombol.filter((b) => b.textContent.includes('Checkout Sekarang'));
    const btnAmbil = semuaTombol.find((b) => b.textContent.includes('Ambil sekarang'));

    const infoPaket = btnPaket.map((b) => {
      const namaEl = b.querySelector('span.text-sm.font-semibold');
      const hargaEl = b.querySelector('span.text-sm.font-bold');
      const radioEl = b.querySelector('span.flex.size-4');
      return {
        nama: namaEl ? namaEl.textContent.trim() : '',
        harga: hargaEl ? hargaEl.textContent.trim() : '',
        radio: radioEl,
      };
    });

    let terpilih = -1;

    function terapkanPilihan() {
      btnPaket.forEach((b, j) => {
        const aktif = j === terpilih;
        b.className = KELAS_PAKET.dasar + (aktif ? KELAS_PAKET.aktif : KELAS_PAKET.nonaktif);
        const radio = infoPaket[j].radio;
        if (radio) {
          radio.className = KELAS_PAKET.radioDasar + (aktif ? KELAS_PAKET.radioAktif : KELAS_PAKET.radioNonaktif);
          const titik = radio.querySelector('span');
          if (aktif && !titik) {
            const dot = document.createElement('span');
            dot.className = 'size-2 rounded-full bg-brand-blue';
            radio.appendChild(dot);
          } else if (!aktif && titik) {
            titik.remove();
          }
        }
      });

      if (btnAktifkan) {
        const simpulTeks = Array.from(btnAktifkan.childNodes).filter((n) => n.nodeType === 3);
        const harga = infoPaket[terpilih] ? infoPaket[terpilih].harga : '';
        if (simpulTeks.length > 1) simpulTeks[simpulTeks.length - 1].nodeValue = harga;
      }
    }

    // paket default = yang sudah aktif pada markup live (Profesor)
    terpilih = infoPaket.findIndex((p) => p.nama === 'Profesor');
    if (terpilih < 0) terpilih = 0;

    const bersih = btnPaket.map((b, j) => {
      const klik = () => {
        terpilih = j;
        terapkanPilihan();
      };
      b.addEventListener('click', klik);
      return () => b.removeEventListener('click', klik);
    });

    // ---------- validasi & checkout ----------
    const bersihWa = elWa
      ? (() => {
          const onInput = () => {
            const digit = elWa.value.replace(/[^\d+]/g, '');
            if (digit !== elWa.value) elWa.value = digit;
          };
          elWa.addEventListener('input', onInput);
          return () => elWa.removeEventListener('input', onInput);
        })()
      : null;

    function tandai(el) {
      if (!el) return;
      el.classList.add('border-danger', 'ring-4', 'ring-danger/20');
      setTimeout(() => el.classList.remove('border-danger', 'ring-4', 'ring-danger/20'), 2500);
    }

    function ambil() {
      return {
        nama: elNama ? elNama.value.trim() : '',
        wa: elWa ? elWa.value.trim() : '',
        email: elEmail ? elEmail.value.trim() : '',
        setuju: elSetuju ? elSetuju.checked : false,
      };
    }

    function keFormulir() {
      const tujuan = elNama ? elNama.closest('div.rounded-card') || elNama : null;
      if (tujuan) tujuan.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (elNama) setTimeout(() => elNama.focus({ preventScroll: true }), 450);
    }

    function validasi() {
      const d = ambil();
      if (!d.nama) {
        tandai(elNama);
        toast('Isi nama lengkapmu dulu ya.', 'error');
        return false;
      }
      if (!/^(\+?62|0)8\d{7,13}$/.test(d.wa.replace(/[\s-]/g, ''))) {
        tandai(elWa);
        toast('Nomor WhatsApp belum benar. Contoh: 081234567890', 'error');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
        tandai(elEmail);
        toast('Email belum benar. Contoh: nama@email.com', 'error');
        return false;
      }
      if (!d.setuju) {
        tandai(elSetuju);
        toast('Centang persetujuan Syarat & Ketentuan dulu ya.', 'error');
        return false;
      }
      return true;
    }

    function bukaPesanan() {
      const paket = infoPaket[terpilih];
      const d = ambil();
      const teks = [
        'Halo Mantra Riset! Saya mau aktifkan paket.',
        '',
        'Paket: ' + (paket ? paket.nama : '-'),
        'Harga: ' + (paket ? paket.harga : '-'),
        'Nama: ' + d.nama,
        'No. WhatsApp: ' + d.wa,
        'Email: ' + d.email,
        '',
        'Mohon dibantu proses aktivasinya ya. Terima kasih!',
      ].join('\n');
      window.open('https://wa.me/' + WA_ADMIN + '?text=' + encodeURIComponent(teks), '_blank', 'noopener');
    }

    function checkoutLengkap() {
      if (!validasi()) {
        keFormulir();
        return;
      }
      bukaPesanan();
    }

    const bersihAksi = [];
    if (btnAktifkan) {
      btnAktifkan.addEventListener('click', checkoutLengkap);
      bersihAksi.push(() => btnAktifkan.removeEventListener('click', checkoutLengkap));
    }
    btnCheckout.forEach((b) => {
      b.addEventListener('click', checkoutLengkap);
      bersihAksi.push(() => b.removeEventListener('click', checkoutLengkap));
    });
    if (btnAmbil) {
      btnAmbil.addEventListener('click', keFormulir);
      bersihAksi.push(() => btnAmbil.removeEventListener('click', keFormulir));
    }

    // ---------- FAQ akordeon (satu terbuka) ----------
    const KELAS_P = 'px-5 pb-4 text-sm leading-relaxed text-muted-fg';
    const bersihFaq = [];
    const itemFaq = Array.from(akar.querySelectorAll('div.rounded-card')).filter((d) =>
      Array.from(d.querySelectorAll('button span')).some((s) => JAWABAN[s.textContent.trim()] !== undefined),
    );

    function tutupFaq(item) {
      const p = item.querySelector(':scope > p');
      if (p) p.remove();
      const panah = item.querySelector('svg');
      if (panah) panah.setAttribute('class', panah.getAttribute('class').replace(' rotate-180', ''));
    }

    function bukaFaq(item, judul) {
      if (!item.querySelector(':scope > p')) {
        const p = document.createElement('p');
        p.className = KELAS_P;
        p.textContent = JAWABAN[judul];
        item.appendChild(p);
      }
      const panah = item.querySelector('svg');
      if (panah && !panah.getAttribute('class').includes('rotate-180')) {
        panah.setAttribute('class', panah.getAttribute('class') + ' rotate-180');
      }
    }

    itemFaq.forEach((item) => {
      const tombol = item.querySelector('button');
      if (!tombol) return;
      const judul = tombol.textContent.trim();
      const klik = () => {
        const terbuka = !!item.querySelector(':scope > p');
        itemFaq.forEach((lain) => {
          if (lain !== item) tutupFaq(lain);
        });
        if (terbuka) tutupFaq(item);
        else bukaFaq(item, judul);
      };
      tombol.addEventListener('click', klik);
      bersihFaq.push(() => tombol.removeEventListener('click', klik));
    });

    // pastikan hanya item pertama yang terbuka (kondisi awal = seperti live)
    const faqTerbuka = itemFaq.filter((it) => it.querySelector(':scope > p'));
    faqTerbuka.forEach((it, i) => {
      if (i > 0) tutupFaq(it);
    });

    // ---------- bilah bawah sticky ----------
    const bilah = akar.querySelector('div.fixed.inset-x-0.bottom-0');
    let bersihScroll = null;
    if (bilah) {
      const KELAS_TAMPIL = 'fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ease-out';
      const KELAS_SEMBUNYI = KELAS_TAMPIL + ' translate-y-full';
      const sinkron = () => {
        const lewat = window.scrollY > 480;
        bilah.className = lewat ? KELAS_TAMPIL : KELAS_SEMBUNYI;
      };
      sinkron();
      window.addEventListener('scroll', sinkron, { passive: true });
      bersihScroll = () => window.removeEventListener('scroll', sinkron);
    }

    return () => {
      bersih.forEach((f) => f());
      if (bersihWa) bersihWa();
      bersihAksi.forEach((f) => f());
      bersihFaq.forEach((f) => f());
      if (bersihScroll) bersihScroll();
    };
  }, []);

  return null;
}
