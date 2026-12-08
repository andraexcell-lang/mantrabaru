'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from '@/components/Toaster';
import { buatProyekAction } from '@/server/actions/proyek';
import { TAHAP, rincianKredit, biayaBab } from '@/lib/harga';
import { analisisJudul } from '@/lib/judul';

/**
 * ProyekBaruAksi — interaktivitas halaman /dashboard/member/proyek-baru.
 *
 * Komponen ini TIDAK merender apa pun (SSR = null) sehingga markup halaman
 * tetap identik dengan situs live (uji cek-halaman tetap lulus). Semua aksi
 * dipasang lewat event listener DOM setelah halaman hidup.
 *
 * Menangani:
 *  - pilihan radio: jenis penelitian, metode, tahap (kelas aktif + aria-checked)
 *  - pilihan pill: gaya sitasi (ikon centang ikut pindah)
 *  - checkbox sumber referensi: Umum / Sinta / Scopus
 *  - switch: struktur bab kustom (membuka editor bab) & data fenomena
 *  - akordeon "Pengaturan lanjutan" (2 buah) + chip ringkasannya
 *  - editor struktur bab: geser/tambah/hapus sub-bab, buka-tutup bab,
 *    tambah bab, sarankan AI, reset bab
 *  - unggah: pedoman, logo, file pendukung, artikel (nama berkas ditampilkan)
 *  - input teks -> pratinjau sampul, ringkasan, perkiraan kredit ikut berubah
 *  - tombol "ubah" pada ringkasan -> gulir & fokus ke bagiannya
 *  - "Pakai data proyek terakhir" (localStorage), "Kembalikan ke bawaan"
 *  - tombol submit "Buat proyek" -> buatProyekAction -> studio/<id>
 *
 * TIDAK menangani (sudah ditangani AksiGlobal): Install App, Download untuk ...,
 * Notifikasi, Menu akun.
 */

const KELAS_AKTIF = 'border-brand-blue bg-brand-blue/5';
const KELAS_NONAKTIF = 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50';

// Token kelas yang menandai keadaan aktif/nonaktif; dibuang saat menghitung
// "kelas dasar" supaya tombol bisa diwarnai ulang tanpa kehilangan kelas asli.
const TOKEN_PILIHAN = new Set([
  'border-brand-blue',
  'bg-brand-blue/5',
  'bg-brand-blue',
  'border-line-kuat',
  'bg-card',
  'shadow-soft',
  'hover:border-brand-blue/50',
  'font-semibold',
  'text-brand-blue',
  'text-brand-dark',
]);

const NAMA_BAB = [
  'Bab I Pendahuluan',
  'Bab II Tinjauan Pustaka',
  'Bab III Metodologi',
  'Bab IV Hasil Penelitian dan Pembahasan',
  'Bab V Penutup',
];

const ASAL = {
  all: 'Indonesia + Internasional',
  id: 'Utama Indonesia',
  id_saja: 'Bahasa Indonesia saja',
  en: 'Utama Internasional',
};

const KUNCI_IDENTITAS = 'mr-identitas-proyek';

const SVG_CHECK_PIL = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check size-3.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';
const SVG_CHECK_KOTAK = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check size-2.5 text-white"><path d="M20 6 9 17l-5-5"></path></svg>';

function kelasDasar(kelas = '') {
  return String(kelas)
    .split(/\s+/)
    .filter((c) => c && !TOKEN_PILIHAN.has(c))
    .join(' ');
}

function gantiTokenWarna(kelas = '', aktif) {
  return String(kelas).replace(/\btext-brand-(?:blue|dark)\b/g, aktif ? 'text-brand-blue' : 'text-brand-dark');
}

export default function ProyekBaruAksi() {
  const router = useRouter();

  useEffect(() => {
    const akar = document.querySelector('main') || document.body;
    if (!akar) return;

    const bersih = [];
    const q = (sel, root = akar) => root.querySelector(sel);
    const qa = (sel, root = akar) => Array.from(root.querySelectorAll(sel));
    const pasang = (target, ev, fn, opt) => {
      if (!target) return;
      target.addEventListener(ev, fn, opt);
      bersih.push(() => target.removeEventListener(ev, fn, opt));
    };

    // ================= state =================
    let jenisIdx = 0;
    let metodeIdx = -1;
    let tahapIdx = 2;
    let sitasiIdx = 0;
    let sumber = new Set([0]);
    let strukturKustom = false;
    let fenomena = true;
    let namaLogo = '';
    let namaArtikel = [];
    let sedangKirim = false;

    const teksLabel = (b) => {
      const blok = b.querySelector('span.block');
      return (blok ? blok.textContent : b.textContent).trim();
    };

    // ================= pilihan radio (jenis / metode / tahap) =================
    function buatGrupRadio(namaGrup, opsi = {}) {
      const grup = akar.querySelector(`div[role="radiogroup"][aria-label="${namaGrup}"]`);
      if (!grup) return null;
      const anggota = qa('button[role="radio"]', grup).filter((b) => b.querySelector('span.flex.size-4'));
      const data = anggota.map((b) => {
        const radio = b.querySelector('span.flex.size-4');
        return { b, radio, dasar: kelasDasar(b.className), dasarRadio: kelasDasar(radio.className) };
      });
      let aktif = Math.max(0, data.findIndex((d) => d.b.getAttribute('aria-checked') === 'true'));

      const gambar = () => {
        data.forEach((d, i) => {
          const on = i === aktif;
          d.b.className = d.dasar + ' ' + (on ? KELAS_AKTIF : KELAS_NONAKTIF);
          d.b.setAttribute('aria-checked', on ? 'true' : 'false');
          d.radio.className = d.dasarRadio + (on ? ' border-brand-blue' : ' border-line-kuat');
          const titik = Array.from(d.radio.children).find((c) => c.classList && c.classList.contains('size-2'));
          if (on && !titik) {
            const dot = document.createElement('span');
            dot.className = 'size-2 rounded-full bg-brand-blue';
            d.radio.appendChild(dot);
          } else if (!on && titik) {
            titik.remove();
          }
          Array.from(d.b.querySelectorAll('span')).forEach((s) => {
            if (/text-brand-(blue|dark)/.test(s.className)) s.className = gantiTokenWarna(s.className, on);
          });
        });
      };

      data.forEach((d, i) => {
        pasang(d.b, 'click', () => {
          aktif = i;
          gambar();
          if (opsi.onPilih) opsi.onPilih(i);
        });
      });
      gambar();

      return {
        indeks: () => aktif,
        label: () => (data[aktif] ? teksLabel(data[aktif].b) : ''),
      };
    }

    const grupJenis = buatGrupRadio('Jenis penelitian', { onPilih: () => render() });
    const grupMetode = buatGrupRadio('Metode penelitian', {
      onPilih: (i) => {
        metodeIdx = i;
        render();
      },
    });
    const grupTahap = buatGrupRadio('Tahap pengerjaan', {
      onPilih: (i) => {
        tahapIdx = i;
        render();
      },
    });

    if (grupJenis) jenisIdx = grupJenis.indeks();
    if (grupMetode) metodeIdx = grupMetode.indeks();
    if (grupTahap) tahapIdx = grupTahap.indeks();

    // tombol "Ubah Skripsi → Artikel" (bukan radio, membuka formulir artikel)
    const btnArtikel = qa('button', akar).find((b) => /Ubah Skripsi/.test(b.textContent) && !b.getAttribute('role'));
    if (btnArtikel) {
      pasang(btnArtikel, 'click', () => {
        router.push('/dashboard/member/artikel-sinta/baru');
      });
    }

    // ================= gaya sitasi (pill) =================
    const grupSitasi = akar.querySelector('div[role="radiogroup"][aria-label="Gaya sitasi"]');
    const tombolSitasi = grupSitasi ? qa('button[role="radio"]', grupSitasi) : [];
    const dataSitasi = tombolSitasi.map((b) => ({ b, dasar: kelasDasar(b.className), label: b.textContent.trim() }));
    sitasiIdx = Math.max(0, dataSitasi.findIndex((d) => d.b.getAttribute('aria-checked') === 'true'));

    function gambarSitasi() {
      dataSitasi.forEach((d, i) => {
        const on = i === sitasiIdx;
        d.b.className =
          d.dasar + ' ' + (on ? 'border-brand-blue bg-brand-blue/5 font-semibold text-brand-blue' : 'border-line-kuat bg-card text-brand-dark shadow-soft hover:border-brand-blue/50');
        d.b.setAttribute('aria-checked', on ? 'true' : 'false');
        const svg = d.b.querySelector('svg');
        if (on && !svg) d.b.insertAdjacentHTML('afterbegin', SVG_CHECK_PIL);
        if (!on && svg) svg.remove();
      });
    }
    dataSitasi.forEach((d, i) => {
      pasang(d.b, 'click', () => {
        sitasiIdx = i;
        gambarSitasi();
        render();
      });
    });
    gambarSitasi();

    // ================= sumber referensi (checkbox) =================
    const tombolSumber = qa('button[role="checkbox"]', akar);
    const dataSumber = tombolSumber.map((b) => {
      const kotak = b.querySelector('span.flex.size-4');
      return {
        b,
        kotak,
        dasar: kelasDasar(b.className),
        dasarKotak: kotak ? kelasDasar(kotak.className) : '',
        label: b.textContent.trim(),
      };
    });
    const idxTercentang = dataSumber.findIndex((d) => d.b.getAttribute('aria-checked') === 'true');
    sumber = new Set(idxTercentang >= 0 ? [idxTercentang] : []);

    function gambarSumber() {
      dataSumber.forEach((d, i) => {
        const on = sumber.has(i);
        d.b.className = d.dasar + ' ' + (on ? KELAS_AKTIF : KELAS_NONAKTIF);
        d.b.setAttribute('aria-checked', on ? 'true' : 'false');
        if (d.kotak) {
          d.kotak.className = d.dasarKotak + (on ? ' border-brand-blue bg-brand-blue' : ' border-line-kuat');
          const svg = d.kotak.querySelector('svg');
          if (on && !svg) d.kotak.innerHTML = SVG_CHECK_KOTAK;
          if (!on && svg) svg.remove();
        }
        Array.from(d.b.querySelectorAll('span')).forEach((s) => {
          if (/text-brand-(blue|dark)/.test(s.className)) s.className = gantiTokenWarna(s.className, on);
        });
      });
    }
    dataSumber.forEach((d, i) => {
      pasang(d.b, 'click', () => {
        if (sumber.has(i)) {
          if (sumber.size <= 1) {
            toast('Minimal pilih satu sumber referensi.', 'info');
            return;
          }
          sumber.delete(i);
        } else {
          sumber.add(i);
        }
        gambarSumber();
        render();
      });
    });
    gambarSumber();

    // ================= switch =================
    function setSwitch(sw, on) {
      if (!sw) return;
      sw.setAttribute('aria-checked', on ? 'true' : 'false');
      sw.className =
        sw.className
          .split(/\s+/)
          .filter((c) => c && c !== 'bg-brand-blue' && c !== 'bg-line-kuat')
          .join(' ') + (on ? ' bg-brand-blue' : ' bg-line-kuat');
      const knob = sw.querySelector('span');
      if (knob) {
        knob.className =
          knob.className
            .split(/\s+/)
            .filter((c) => c && c !== 'left-0.5' && c !== 'left-[22px]')
            .join(' ') + (on ? ' left-[22px]' : ' left-0.5');
      }
    }

    // struktur bab kustom
    const swStruktur = akar.querySelector('button[role="switch"][aria-label="Aktifkan struktur bab kustom"]');
    const panelStruktur = swStruktur ? swStruktur.closest('div.flex.items-start')?.nextElementSibling : null;
    const editor = panelStruktur ? panelStruktur.querySelector('[aria-busy]') : null;
    const snapshotEditor = editor ? editor.innerHTML : '';
    strukturKustom = swStruktur ? swStruktur.getAttribute('aria-checked') === 'true' : false;

    function tampilkanStruktur(on) {
      strukturKustom = on;
      setSwitch(swStruktur, on);
      if (panelStruktur) panelStruktur.classList.toggle('hidden', !on);
      render();
    }
    if (swStruktur) pasang(swStruktur, 'click', () => tampilkanStruktur(!strukturKustom));

    // data fenomena
    const swFenomena = akar.querySelector('button[role="switch"][aria-label="Cari data fenomena di internet"]');
    fenomena = swFenomena ? swFenomena.getAttribute('aria-checked') === 'true' : true;
    if (swFenomena) {
      pasang(swFenomena, 'click', () => {
        fenomena = !fenomena;
        setSwitch(swFenomena, fenomena);
        render();
      });
    }

    // ================= akordeon "Pengaturan lanjutan" =================
    const btnAcc = qa('button[aria-expanded]', akar).filter((b) => b.textContent.includes('Pengaturan lanjutan'));
    const btnAcc1 = btnAcc[0] || null;
    const btnAcc2 = btnAcc[1] || null;

    function pasangAkordeon(btn) {
      if (!btn) return;
      const panel = btn.nextElementSibling;
      if (!panel) return;
      pasang(btn, 'click', () => {
        const buka = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', buka ? 'true' : 'false');
        panel.classList.toggle('hidden', !buka);
        const chev = btn.querySelector('svg.lucide-chevron-down');
        if (chev) chev.style.transform = buka ? 'rotate(180deg)' : '';
      });
    }
    pasangAkordeon(btnAcc1);
    pasangAkordeon(btnAcc2);

    const chipsAcc1 = btnAcc1 ? qa('span.rounded-chip', btnAcc1) : [];
    const chipsAcc2 = btnAcc2 ? qa('span.rounded-chip', btnAcc2) : [];
    const asliChips1 = chipsAcc1.map((c) => c.textContent);
    const asliChips2 = chipsAcc2.map((c) => c.textContent);

    function renderChips1() {
      if (!chipsAcc1.length) return;
      if (strukturKustom) {
        chipsAcc1[0].textContent = 'Struktur bab kustom';
        if (chipsAcc1[1]) chipsAcc1[1].textContent = 'Bab & sub-bab bisa diatur';
      } else {
        chipsAcc1.forEach((c, i) => {
          c.textContent = asliChips1[i];
        });
      }
    }

    function labelSumber() {
      const labels = Array.from(sumber)
        .sort((a, b) => a - b)
        .map((i) => dataSumber[i]?.label)
        .filter(Boolean);
      if (!labels.length) return asliChips2[2] || 'Sumber umum';
      if (labels.length === 1 && labels[0] === 'Umum') return 'Sumber umum';
      return labels.join(' · ');
    }

    function renderChips2() {
      if (!chipsAcc2.length) return;
      if (chipsAcc2[0] && selTahun) chipsAcc2[0].textContent = selTahun.value ? `≥ ${selTahun.value}` : asliChips2[0];
      if (chipsAcc2[1] && selAsal) chipsAcc2[1].textContent = ASAL[selAsal.value] || asliChips2[1];
      if (chipsAcc2[2]) chipsAcc2[2].textContent = labelSumber();
      if (chipsAcc2[3] && selBahasa) chipsAcc2[3].textContent = 'Bahasa ' + (selBahasa.options[selBahasa.selectedIndex]?.textContent.trim() || 'Indonesia');
      if (chipsAcc2[4]) chipsAcc2[4].textContent = 'Cari data fenomena: ' + (fenomena ? 'ya' : 'tidak');
    }

    // ================= select bawaan =================
    const semuaSelect = qa('select', akar);
    const selTahun = semuaSelect[0] || null;
    const selAsal = semuaSelect[1] || null;
    const selBahasa = semuaSelect[2] || null;
    [selTahun, selAsal, selBahasa].forEach((s) => pasang(s, 'change', () => render()));

    // ================= unggahan =================
    const inputFile = qa('input[type="file"]', akar);
    const inLogo = inputFile.find((i) => (i.getAttribute('accept') || '').includes('image'));
    const inArtikel = inputFile.find((i) => (i.getAttribute('accept') || '') === '.pdf');
    const inPedoman = inputFile.filter((i) => (i.getAttribute('accept') || '').includes('.docx'))[0] || null;
    const inPendukung = inputFile.filter((i) => (i.getAttribute('accept') || '').includes('.docx'))[1] || null;

    if (inLogo) {
      pasang(inLogo, 'change', () => {
        const f = inLogo.files && inLogo.files[0];
        if (!f) {
          namaLogo = '';
          render();
          return;
        }
        if (f.size > 2 * 1024 * 1024) {
          toast('Ukuran logo maksimal 2MB.', 'error');
          inLogo.value = '';
          namaLogo = '';
          render();
          return;
        }
        namaLogo = f.name;
        const catatan = inLogo.closest('div')?.querySelector('p');
        if (catatan) catatan.textContent = `Terunggah: ${f.name}`;
        toast('Logo kampus siap dipakai di sampul.', 'ok');
        render();
      });
    }

    if (inArtikel) {
      pasang(inArtikel, 'change', () => {
        const f = inArtikel.files && inArtikel.files[0];
        if (!f) {
          namaArtikel = [];
          render();
          return;
        }
        if (f.size > 15 * 1024 * 1024) {
          toast('Ukuran artikel maksimal 15MB.', 'error');
          inArtikel.value = '';
          namaArtikel = [];
          render();
          return;
        }
        namaArtikel = Array.from(inArtikel.files).slice(0, 20).map((x) => x.name);
        toast('Sumber diunggah. Sistem akan membaca identitasnya dulu.', 'ok');
        render();
      });
    }

    if (inPedoman) {
      pasang(inPedoman, 'change', () => {
        const f = inPedoman.files && inPedoman.files[0];
        if (!f) return;
        if (f.size > 15 * 1024 * 1024) {
          toast('Ukuran pedoman maksimal 15MB.', 'error');
          inPedoman.value = '';
          return;
        }
        const span = inPedoman.closest('label')?.querySelector('span.min-w-0');
        if (span) span.textContent = f.name;
        toast('Pedoman kampus dipilih.', 'ok');
      });
    }

    if (inPendukung) {
      pasang(inPendukung, 'change', () => {
        const f = inPendukung.files && inPendukung.files[0];
        if (!f) return;
        if (f.size > 10 * 1024 * 1024) {
          toast('Ukuran file pendukung maksimal 10MB.', 'error');
          inPendukung.value = '';
          return;
        }
        const span = inPendukung.closest('label')?.querySelector('span.min-w-0');
        if (span) span.textContent = f.name;
        toast('File pendukung dipilih.', 'ok');
      });
    }

    // ================= elemen pratinjau =================
    const sampul = akar.querySelector('aside[aria-label="Pratinjau proyek"] div.bg-white');
    const cover = sampul
      ? {
          jenis: sampul.children[0],
          judul: sampul.children[1] ? sampul.children[1].querySelector('span') : null,
          logo: sampul.children[2],
          nama: sampul.children[4] ? sampul.children[4].children[1] : null,
          nim: sampul.children[4] && sampul.children[4].children[2] ? sampul.children[4].children[2].querySelector('span') : null,
          prodi: sampul.children[5] ? sampul.children[5].children[0] : null,
          fak: sampul.children[5] && sampul.children[5].children[1] ? sampul.children[5].children[1].querySelector('span') : null,
          kampus: sampul.children[5] ? sampul.children[5].children[2] : null,
        }
      : null;
    const logoAsli = cover && cover.logo ? cover.logo.innerHTML : '';

    const kartuBab = (() => {
      const p = qa('aside p', akar).find((x) => x.textContent.includes('Bab yang akan ditulis'));
      return p ? p.closest('div.rounded-card') : null;
    })();
    const chipBab = kartuBab ? kartuBab.querySelector('span.rounded-chip') : null;
    const descBab = kartuBab ? kartuBab.querySelector('p.mt-2.text-xs') : null;
    const chipBabAsli = chipBab ? chipBab.textContent : '';
    const descBabAsli = descBab ? descBab.textContent : '';
    let ulBab = null;

    const kartuKredit = (() => {
      const p = qa('aside p', akar).find((x) => x.textContent.includes('Perkiraan kredit'));
      return p ? p.closest('div.rounded-card') : null;
    })();
    const descKredit = kartuKredit ? kartuKredit.querySelector('p.mt-2.text-xs') : null;
    const descKreditAsli = descKredit ? descKredit.textContent : '';

    const inputJudul = q('#judul');
    const inputNama = q('#nama');
    const inputNim = q('#nim');
    const inputKampus = q('#kampus');
    const inputJur = q('#jur');
    const inputFak = q('#fak');
    const taData = akar.querySelector('textarea[placeholder^="Contoh: Di SMAN"]');

    const chipArtikel = inArtikel ? inArtikel.closest('div.rounded-card')?.querySelector('span.rounded-chip') : null;

    // PETA TAHAP: grup radio "Tahap pengerjaan" hanya menampilkan sebagian TAHAP
    // (Proposal, Skripsi Penuh) sehingga indeks grup != indeks TAHAP. Cocokkan labelnya.
    function tahapAktif() {
      const label = grupTahap ? grupTahap.label() : '';
      const i = label ? TAHAP.findIndex((t) => t.nama === label) : -1;
      if (i >= 0) return TAHAP[i];
      return TAHAP[tahapIdx] || TAHAP[2];
    }

    function baca() {
      return {
        judul: (inputJudul?.value || '').trim(),
        nama: (inputNama?.value || '').trim(),
        nim: (inputNim?.value || '').trim(),
        kampus: (inputKampus?.value || '').trim(),
        jur: (inputJur?.value || '').trim(),
        fak: (inputFak?.value || '').trim(),
        dataAwal: (taData?.value || '').trim(),
        jenis: grupJenis ? grupJenis.label() : 'Skripsi (S1)',
        metode: grupMetode ? grupMetode.label() : '',
        tahap: tahapAktif(),
        sitasi: dataSitasi[sitasiIdx] ? dataSitasi[sitasiIdx].label : 'APA 7th',
        tahun: selTahun ? selTahun.value || 'Semua' : 'Semua',
        asal: selAsal ? selAsal.value : 'all',
        bahasa: selBahasa ? selBahasa.value : 'id',
        bahasaLabel: selBahasa && selBahasa.options[selBahasa.selectedIndex] ? selBahasa.options[selBahasa.selectedIndex].textContent.trim() : 'Indonesia',
      };
    }

    function setRingkas(label, teks, kosong) {
      qa('section.rounded-lg dl > div', akar).forEach((row) => {
        const dt = row.querySelector('dt');
        if (!dt || dt.textContent.trim() !== label) return;
        const dd = row.querySelector('dd');
        if (!dd) return;
        dd.textContent = teks;
        dd.className =
          dd.className
            .replace(/\btext-(?:muted|brand-dark)\b/g, '')
            .replace(/\s+/g, ' ')
            .trim() + (kosong ? ' text-muted' : ' text-brand-dark');
      });
    }

    function render() {
      const d = baca();
      const nBab = (d.tahap.bab || [1, 2, 3, 4, 5]).length;
      const est = rincianKredit({ tahap: d.tahap.id, withLampiran: true }).total;

      // ----- pratinjau sampul -----
      if (cover) {
        if (cover.jenis) cover.jenis.textContent = d.jenis.replace(/\s*\(S\d\)\s*/i, '').toUpperCase();
        if (cover.judul) {
          cover.judul.textContent = d.judul || 'JUDUL PENELITIAN';
          cover.judul.classList.toggle('text-[#9aa1ab]', !d.judul);
        }
        if (cover.logo) {
          if (namaLogo) {
            cover.logo.innerHTML = 'Logo ✓';
            cover.logo.title = namaLogo;
          } else {
            cover.logo.innerHTML = logoAsli;
            cover.logo.removeAttribute('title');
          }
        }
        if (cover.nama) cover.nama.textContent = d.nama || '(Nama)';
        if (cover.nim) cover.nim.textContent = 'NIM. ' + (d.nim || '———');
        if (cover.prodi) cover.prodi.textContent = d.jur || 'NAMA PROGRAM STUDI - MOHON DIGANTI';
        if (cover.fak) cover.fak.textContent = d.fak ? 'FAKULTAS ' + d.fak : 'FAKULTAS …';
        if (cover.kampus) cover.kampus.textContent = d.kampus || 'NAMA UNIVERSITAS - MOHON DIGANTI';
      }

      // ----- ringkasan bagian 4 -----
      setRingkas('Judul', d.judul || 'Belum diisi', !d.judul);
      setRingkas('Jenis', d.jenis, false);
      setRingkas('Metode', d.metode || 'Belum dipilih', !d.metode);
      setRingkas('Tahap', d.tahap.nama, false);
      setRingkas('Struktur bab', strukturKustom ? 'Kustom' : 'Baku', false);
      setRingkas('Nama', d.nama || 'Belum diisi', !d.nama);
      setRingkas('NIM', d.nim || 'Belum diisi', !d.nim);
      setRingkas('Kampus', d.kampus || 'Belum diisi', !d.kampus);
      setRingkas('Program studi', d.jur || 'Belum diisi', !d.jur);
      setRingkas('Fakultas', d.fak || 'Tidak diisi', !d.fak);
      setRingkas('Logo', namaLogo || 'Tanpa logo', !namaLogo);
      setRingkas('Gaya sitasi', d.sitasi, false);
      setRingkas('Asal referensi', ASAL[d.asal] || ASAL.all, false);
      setRingkas('Sumber referensi', labelSumber(), false);
      setRingkas('Tahun terbit', d.tahun === 'Semua' ? 'Semua tahun' : `≥ ${d.tahun}`, false);
      setRingkas('Bahasa tulisan', d.bahasa === 'en' ? 'Inggris' : d.bahasa === 'id' ? 'Indonesia' : d.bahasaLabel, false);
      setRingkas('Data fenomena', fenomena ? 'Dicari otomatis' : 'Tidak dicari', false);
      setRingkas('Data awal', d.dataAwal ? 'Terisi' : 'Tidak diisi', !d.dataAwal);
      setRingkas('Unggahan', namaArtikel.length ? `${namaArtikel.length} berkas` : 'Tidak ada', !namaArtikel.length);

      // ----- bilah total lengket (desktop & mobile) -----
      qa('div.sticky.bottom-3 b', akar).forEach((b) => {
        b.textContent = d.judul ? String(est) : '—';
      });

      // ----- kartu "Bab yang akan ditulis" -----
      if (kartuBab) {
        if (!d.judul) {
          if (ulBab) {
            ulBab.remove();
            ulBab = null;
          }
          if (chipBab) chipBab.textContent = chipBabAsli;
          if (descBab) descBab.textContent = descBabAsli;
        } else {
          if (chipBab) chipBab.textContent = `${nBab} bab`;
          if (descBab) descBab.textContent = 'Susunan bab mengikuti tahap dan metode pilihanmu.';
          if (!ulBab) {
            ulBab = document.createElement('ul');
            ulBab.className = 'mt-3 space-y-1 text-xs';
            kartuBab.appendChild(ulBab);
          }
          ulBab.innerHTML = NAMA_BAB.slice(0, nBab)
            .map((t, i) => `<li class="flex items-center justify-between"><span>${t}</span><span class="text-muted-fg">${biayaBab(i + 1)} kredit</span></li>`)
            .join('');
        }
      }

      // ----- kartu "Perkiraan kredit" -----
      if (descKredit) {
        descKredit.textContent = d.judul ? `Total ${est} kredit untuk tahap ini — dipotong per bab saat bab ditulis.` : descKreditAsli;
      }

      // ----- chip akordeon -----
      renderChips1();
      renderChips2();

      // ----- chip jumlah sumber diunggah -----
      if (chipArtikel) chipArtikel.textContent = `${namaArtikel.length}/20 sumber`;
    }

    // input teks -> render ulang pratinjau
    [inputJudul, inputNama, inputNim, inputKampus, inputJur, inputFak, taData].forEach((n) => {
      pasang(n, 'input', render);
      pasang(n, 'change', render);
    });

    // ================= editor struktur bab (delegasi) =================
    function kartuDari(el) {
      let n = el;
      while (n && n !== editor) {
        if (n.classList && n.classList.contains('rounded-md') && n.classList.contains('border-kotak')) return n;
        n = n.parentElement;
      }
      return null;
    }

    function isiBab(kartu) {
      return kartu ? kartu.querySelector(':scope > div.space-y-2.border-t') : null;
    }

    function barisSub(kartu) {
      const isi = isiBab(kartu);
      return isi ? Array.from(isi.querySelectorAll('div[class*="bg-secondary/30"]')) : [];
    }

    function nomori() {
      if (!editor) return;
      const kartuBabSemua = qa('div.rounded-md.border-kotak', editor);
      kartuBabSemua.forEach((kartu, i) => {
        const label = qa('span', kartu).find((s) => s.textContent.trim().startsWith('Bab '));
        if (label) label.textContent = 'Bab ' + (i + 1);
        const baris = barisSub(kartu);
        baris.forEach((row, j) => {
          const nomor = row.querySelector('span[title^="Nomor sub-bab"]');
          if (nomor) {
            nomor.textContent = `${i + 1}.${j + 1}`;
            nomor.title = `Nomor sub-bab ini di naskah: ${i + 1}.${j + 1}`;
          }
        });
        const hitung = qa('span', kartu).find((s) => /^\d+\s*sub-bab$/.test(s.textContent.trim()));
        if (hitung) hitung.textContent = `${baris.length} sub-bab`;
      });
    }

    function klikStruktur(ev) {
      const b = ev.target.closest ? ev.target.closest('button') : null;
      if (!b || !editor.contains(b)) return;
      if (b.disabled) return;
      const title = (b.getAttribute('title') || '').trim();
      const teks = b.textContent.trim();

      if (title === 'Naikkan' || title === 'Turunkan') {
        const row = b.closest('div[class*="bg-secondary/30"]');
        if (!row) return;
        if (title === 'Naikkan' && row.previousElementSibling) row.parentElement.insertBefore(row, row.previousElementSibling);
        if (title === 'Turunkan' && row.nextElementSibling) row.parentElement.insertBefore(row.nextElementSibling, row);
        nomori();
        return;
      }

      if (title === 'Hapus sub-bab') {
        const row = b.closest('div[class*="bg-secondary/30"]');
        const kartu = kartuDari(b);
        if (!row) return;
        if (barisSub(kartu).length <= 1) {
          toast('Minimal satu sub-bab per bab.', 'info');
          return;
        }
        row.remove();
        nomori();
        return;
      }

      if (title === 'Tambah sub-sub-bab' || teks.includes('Tambah sub-bab')) {
        const kartu = kartuDari(b);
        const isi = isiBab(kartu);
        if (!isi) return;
        const baris = barisSub(kartu);
        const contoh = baris[baris.length - 1];
        const row = contoh ? contoh.cloneNode(true) : null;
        if (!row) {
          toast('Buka bab dulu untuk menambah sub-bab.', 'info');
          return;
        }
        const input = row.querySelector('input');
        if (input) input.value = '';
        const footer = Array.from(isi.children).find((c) => c.className.includes('flex-wrap'));
        isi.insertBefore(row, footer || null);
        nomori();
        if (input) input.focus();
        return;
      }

      if (teks.includes('Sarankan AI')) {
        const kartu = kartuDari(b);
        const isi = isiBab(kartu);
        const baris = barisSub(kartu);
        const contoh = baris[baris.length - 1];
        if (!isi || !contoh) {
          toast('Buka bab dulu untuk memakai saran AI.', 'info');
          return;
        }
        const nomorBab = qa('div.rounded-md.border-kotak', editor).indexOf(kartu);
        const usulan =
          nomorBab <= 0
            ? ['Konteks & Urgensi Penelitian', 'Kebaruan (Novelty) Penelitian']
            : nomorBab === 1
              ? ['Kajian Teori Pendukung', 'Penelitian Terdahulu Relevan']
              : ['Instrumen & Kisi-kisi', 'Teknik Analisis Tambahan'];
        const footer = Array.from(isi.children).find((c) => c.className.includes('flex-wrap'));
        usulan.forEach((u) => {
          const row = contoh.cloneNode(true);
          const input = row.querySelector('input');
          if (input) input.value = u;
          isi.insertBefore(row, footer || null);
        });
        nomori();
        toast('Saran sub-bab ditambahkan. Periksa & sesuaikan.', 'ok');
        return;
      }

      if (teks.includes('Reset bab ini')) {
        const kartu = kartuDari(b);
        if (!kartu) return;
        const nomor = qa('div.rounded-md.border-kotak', editor).indexOf(kartu);
        const awal = qa('div.rounded-md.border-kotak', document.createElement('div'));
        void awal;
        const asli = new DOMParser().parseFromString(`<div>${snapshotEditor}</div>`, 'text/html');
        const kartuAsli = qa('div.rounded-md.border-kotak', asli.body);
        const sumberAsli = kartuAsli[nomor];
        if (sumberAsli) {
          kartu.innerHTML = sumberAsli.innerHTML;
          nomori();
          toast('Bab dikembalikan ke susunan awal.', 'ok');
        }
        return;
      }

      if (title === 'Buka' || title === 'Tutup') {
        const kartu = kartuDari(b);
        const isi = isiBab(kartu);
        if (!isi) return;
        const buka = isi.classList.contains('hidden');
        isi.classList.toggle('hidden', !buka);
        b.setAttribute('title', buka ? 'Tutup' : 'Buka');
        return;
      }

      if (teks.includes('Tambah Bab')) {
        const kontainer = editor.querySelector('div.space-y-2');
        if (!kontainer) return;
        const kartu = qa(':scope > div.rounded-md.border-kotak', kontainer);
        const terakhir = kartu[kartu.length - 1];
        if (!terakhir) return;
        const baru = terakhir.cloneNode(true);
        const isi = baru.querySelector(':scope > div.space-y-2.border-t');
        if (isi) isi.remove();
        const input = baru.querySelector('input');
        if (input) input.value = '';
        const tombol = qa(':scope > button', kontainer).find((x) => x.textContent.includes('Tambah Bab'));
        kontainer.insertBefore(baru, tombol || null);
        nomori();
        toast('Bab baru ditambahkan. Beri nama bab-nya ya.', 'ok');
      }
    }

    if (editor) {
      pasang(editor, 'click', klikStruktur);
      nomori();
    }

    // ================= "Pakai data proyek terakhir" =================
    const btnTerakhir = qa('button', akar).find((b) => b.textContent.includes('Pakai data proyek terakhir'));
    if (btnTerakhir) {
      pasang(btnTerakhir, 'click', () => {
        let data = null;
        try {
          data = JSON.parse(localStorage.getItem(KUNCI_IDENTITAS) || 'null');
        } catch {
          data = null;
        }
        if (!data) {
          toast('Belum ada data proyek sebelumnya. Isi dulu — isian ini otomatis tersimpan.', 'info');
          inputNama?.focus();
          return;
        }
        if (inputNama && data.nama) inputNama.value = data.nama;
        if (inputNim && data.nim) inputNim.value = data.nim;
        if (inputKampus && data.kampus) inputKampus.value = data.kampus;
        if (inputJur && data.jur) inputJur.value = data.jur;
        if (inputFak && data.fak) inputFak.value = data.fak;
        render();
        toast('Data identitas terakhir dipakai.', 'ok');
      });
    }

    // ================= "Kembalikan ke bawaan" =================
    const btnBawaan = qa('button', akar).find((b) => b.textContent.includes('Kembalikan ke bawaan'));
    if (btnBawaan) {
      pasang(btnBawaan, 'click', () => {
        if (selTahun) selTahun.value = '';
        if (selAsal) selAsal.value = 'all';
        if (selBahasa) selBahasa.value = 'id';
        sumber = new Set([0]);
        gambarSumber();
        fenomena = true;
        setSwitch(swFenomena, true);
        if (strukturKustom) tampilkanStruktur(false);
        chipsAcc2.forEach((c, i) => {
          c.textContent = asliChips2[i];
        });
        render();
        toast('Pengaturan lanjutan dikembalikan ke bawaan.', 'ok');
      });
    }

    // ================= tombol "ubah" pada ringkasan =================
    function gulirKe(judulBagian, fokusEl) {
      const h = qa('h2', akar).find((x) => x.textContent.trim() === judulBagian);
      const target = h ? h.closest('.scroll-mt-24') || h : null;
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (fokusEl) setTimeout(() => fokusEl.focus({ preventScroll: true }), 450);
    }

    qa('button[aria-label^="Ubah "]', akar).forEach((b) => {
      const label = b.getAttribute('aria-label') || '';
      pasang(b, 'click', () => {
        if (label.includes('Judul')) gulirKe('Judul & penelitian', inputJudul);
        else if (label.includes('Identitas')) gulirKe('Identitas & kampus', inputNama);
        else if (label.includes('Referensi')) gulirKe('Referensi & sitasi', dataSitasi[0]?.b || null);
      });
    });

    // ================= submit =================
    const form = q('form', akar);

    function tandai(n) {
      if (!n) return;
      n.classList.add('border-danger', 'ring-4', 'ring-danger/20');
      setTimeout(() => n.classList.remove('border-danger', 'ring-4', 'ring-danger/20'), 2500);
    }

    async function kirim(ev) {
      if (ev) ev.preventDefault();
      if (sedangKirim) return;
      const d = baca();
      if (!d.judul) {
        tandai(inputJudul);
        toast('Isi judul penelitian dulu.', 'error');
        if (inputJudul) {
          inputJudul.scrollIntoView({ behavior: 'smooth', block: 'center' });
          inputJudul.focus({ preventScroll: true });
        }
        return;
      }
      if (!d.kampus || /MOHON DIGANTI/i.test(d.kampus)) {
        tandai(inputKampus);
        toast('Isi nama kampus yang sebenarnya dulu.', 'error');
        if (inputKampus) {
          inputKampus.scrollIntoView({ behavior: 'smooth', block: 'center' });
          inputKampus.focus({ preventScroll: true });
        }
        return;
      }

      const jenisInti = (d.jenis.match(/^(Skripsi|Tesis|Disertasi)/) || [])[1] || 'Skripsi';
      const jenjang = (d.jenis.match(/\((S\d)\)/) || [])[1] || 'S1';
      const tombolKirim = qa('button[type="submit"]', akar);

      sedangKirim = true;
      tombolKirim.forEach((b) => {
        b.disabled = true;
      });

      try {
        const r = await buatProyekAction({
          judul: d.judul,
          jenis: jenisInti,
          jenjang,
          metode: d.metode || 'Kuantitatif',
          tahap: d.tahap.id,
          strukturBaku: !strukturKustom,
          nama: d.nama,
          nim: d.nim,
          kampus: d.kampus,
          jur: d.jur,
          fak: d.fak,
          logo: namaLogo,
          gayaSitasi: d.sitasi,
          tahun: d.tahun,
          referensiDari: d.asal,
          sumberReferensi: Array.from(sumber)
            .sort((a, b) => a - b)
            .map((i) => dataSumber[i]?.label)
            .filter(Boolean),
          bahasa: d.bahasa,
          fenomena,
          dataAwal: d.dataAwal,
          artikel: namaArtikel,
          variabel: analisisJudul(d.judul).judul,
        });

        if (!r || !r.ok) {
          toast((r && r.error) || 'Gagal membuat proyek.', 'error');
          return;
        }

        try {
          localStorage.setItem(
            KUNCI_IDENTITAS,
            JSON.stringify({ nama: d.nama, nim: d.nim, kampus: d.kampus, jur: d.jur, fak: d.fak }),
          );
        } catch {}

        toast('Proyek dibuat! Memulai generate…', 'ok');
        router.push(`/dashboard/member/studio/${r.proyekId}`);
      } catch {
        toast('Gagal membuat proyek. Coba lagi.', 'error');
      } finally {
        sedangKirim = false;
        tombolKirim.forEach((b) => {
          b.disabled = false;
        });
      }
    }

    if (form) pasang(form, 'submit', kirim);
    qa('button[type="submit"]', akar).forEach((b) => pasang(b, 'click', kirim));

    // render awal (mengisi pratinjau sesuai nilai SSR)
    render();

    return () => {
      bersih.forEach((f) => f());
    };
  }, [router]);

  return null;
}