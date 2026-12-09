'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  simpanKontenSubbabAction, simpanBagianNaskahAction, tandaiWordTersinkronAction,
} from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { RibbonOnlyoffice, BarStatusOnlyoffice } from '@/components/RibbonOnlyoffice';

// ---------------------------------------------------------------------------
// Mode Word — meniru halaman /studio/<id>/word mantrariset.com:
// bilah biru #446995 (Studio · judul · status versi · A−/A+/Mendeley/Perbarui/
// Riwayat/Mantra AI/Unduh/Unduh bersih/Layar penuh), spanduk "isi Studio berubah",
// lalu lembar A4 Times New Roman berisi naskah lengkap (sampul → lampiran).
// Pengganti ONLYOFFICE: penyuntingan langsung pada lembar, tersimpan saat fokus
// berpindah; berkas .docx diunduh dari mesin DOCX yang sama dengan Studio.
// ---------------------------------------------------------------------------

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function formatWaktu(iso) {
  if (!iso) return 'baru saja';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'baru saja';
  const jam = `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
  const hari = new Date();
  const beda = Math.round((new Date(hari.getFullYear(), hari.getMonth(), hari.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  if (beda <= 0) return `hari ini ${jam}`;
  if (beda === 1) return `kemarin ${jam}`;
  return `${d.getDate()} ${BULAN[d.getMonth()]} ${jam}`;
}

const ANGKA_ROMAWI = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
export function romawi(n = 1) {
  let sisa = Math.max(1, Math.min(3999, Number(n) || 1));
  let hasil = '';
  for (const [nilai, tulis] of ANGKA_ROMAWI) {
    while (sisa >= nilai) { hasil += tulis; sisa -= nilai; }
  }
  return hasil;
}

// --- ikon (lucide, sama dengan halaman live) -------------------------------
// live memakai lucide-react sehingga tiap ikon punya kelas "lucide lucide-<nama>"
// (mis. "lucide lucide-arrow-left size-4"). Kelas itu disamakan di sini supaya DOM
// & CSS replika benar-benar cocok dengan halaman live.
const svg = (nama, isi, className = 'size-4') => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-${nama} ${className}`} aria-hidden="true">{isi}</svg>
);
const Ikon = {
  panah: svg('arrow-left', <><path d="m12 19-7-7 7-7" /><path d="M19 12H5" /></>),
  file: svg('file-text', <><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" /></>, 'size-4 shrink-0 text-white/90'),
  centang: svg('circle-check', <><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></>, 'size-3.5'),
  pustaka: svg('library', <><path d="m16 6 4 14" /><path d="M12 6v14" /><path d="M8 8v12" /><path d="M4 4v16" /></>),
  segarkan: svg('refresh-cw', <><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" /><path d="M8 16H3v5" /></>),
  riwayat: svg('history', <><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /><path d="M12 7v5l4 2" /></>),
  kilau: svg('sparkles', <><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" /><path d="M20 3v4" /><path d="M22 5h-4" /><path d="M4 17v2" /><path d="M5 18H3" /></>),
  unduh: svg('download', <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></>),
  bersih: svg('file-check2', <><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="m3 15 2 2 4-4" /></>),
  penuh: svg('maximize2', <><polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" /><line x1="21" x2="14" y1="3" y2="10" /><line x1="3" x2="10" y1="21" y2="14" /></>),
  kecil: svg('minimize2', <><polyline points="4 14 10 14 10 20" /><polyline points="20 10 14 10 14 4" /><line x1="14" x2="21" y1="10" y2="3" /><line x1="3" x2="10" y1="21" y2="14" /></>),
  amaran: svg('triangle-alert', <><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" /></>),
  tutup: svg('x', <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>, 'size-3.5'),
};

function Lembar({ children, nomor, kunci }) {
  return (
    <div key={kunci} data-lembar="" className="lembar-a4 relative">
      {children}
      {nomor ? (
        <span className="pointer-events-none absolute bottom-[1.1cm] left-0 right-0 text-center font-serif text-[12px] text-slate-800">{nomor}</span>
      ) : null}
    </div>
  );
}

function teksRata(html) {
  return String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

export default function WordEditor({ proyek = [], idRute = '', oo = null }) {
  const router = useRouter();
  const p = proyek[0];
  const [zoom, setZoom] = useState(100);
  const [penuh, setPenuh] = useState(false);
  const [riwayatBuka, setRiwayatBuka] = useState(false);
  const [aiBuka, setAiBuka] = useState(true);
  const [status, setStatus] = useState('Tersimpan');
  const [versi, setVersi] = useState(Number(p?.wordVersi) || 1);
  const [waktu, setWaktu] = useState(p?.wordSnap || p?.diperbarui || '');
  const [basi, setBasi] = useState(() => !p?.wordSnap || (p?.diperbarui && new Date(p.diperbarui) > new Date(p.wordSnap)));
  const akar = useRef(null);
  const docRef = useRef(null);
  const [halaman, setHalaman] = useState(1);
  const idUnduh = p?.id || idRute;

  // Variabel tampilan kertas persis live (--hw-*), agar .naskah-a4 memakai metrik naskah Word.
  const _st = p?.setelan || {};
  const _mg = String(_st.margin || '4-3-3-3 cm').replace(/cm/gi, ' ').trim().split(/[-\s]+/).map(Number);
  const _cqw = (cm) => (Math.round((cm / 21) * 100000) / 1000).toFixed(3);
  const _pt = Number(String(_st.font || '').match(/(\d+(?:[.,]\d+)?)\s*$/)?.[1]?.replace(',', '.')) || 12;
  const _nm = String(_st.font || 'Times New Roman 12').replace(/\s*\d+(?:[.,]\d+)?\s*$/, '').trim() || 'Times New Roman';
  const gayaHw = {
    '--hw-kiri': `${_cqw(_mg[0] || 4)}cqw`, '--hw-kanan': `${_cqw(_mg[2] || 3)}cqw`,
    '--hw-atas': `${_cqw(_mg[1] || 3)}cqw`, '--hw-bawah': `${_cqw(_mg[3] || 3)}cqw`,
    '--hw-ukuran': `${Math.round((_pt * 4) / 3)}px`,
    '--hw-spasi': String(Math.round((Number(String(_st.spasi || 1.5).replace(',', '.')) || 1.5) * 1.15 * 1000) / 1000),
    '--hw-font': `"${_nm}", "${_nm}", Times, serif`,
  };

  useEffect(() => {
    const ubah = () => setPenuh(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', ubah);
    return () => document.removeEventListener('fullscreenchange', ubah);
  }, []);

  // Nomor halaman aktif — bilah status meniru ONLYOFFICE: "Halaman X dari N".
  function hitungHalaman() {
    const c = docRef.current; if (!c) return;
    const batas = c.getBoundingClientRect().top + 12;
    let n = 1;
    c.querySelectorAll('[data-lembar]').forEach((el, i) => { if (el.getBoundingClientRect().top <= batas) n = i + 1; });
    setHalaman(n);
  }
  useEffect(() => { hitungHalaman(); }, []);

  // ==== ONLYOFFICE Document Server (sama seperti halaman live) ===============
  // Live memuat api.js dari https://docs.mantrariset.com lalu membuat
  // DocsAPI.DocEditor dengan konfigurasi + token JWT dari server. Replika ini
  // memakai Document Server sendiri (Docker, lihat src/lib/ooffice.js) sehingga
  // dokumen benar-benar bisa disunting, disimpan, dan diunduh.
  const wadahRef = useRef(null);
  const edRef = useRef(null);
  const [ooSiap, setOoSiap] = useState(false);
  const [ooGalat, setOoGalat] = useState('');
  const [ooMati, setOoMati] = useState(false);
  const pakaiOo = !!(oo && oo.urlPublik && oo.konfigurasi) && !ooMati;

  useEffect(() => {
    if (!pakaiOo) return undefined;
    let batal = false;
    const alamat = `${oo.urlPublik}/web-apps/apps/api/documents/api.js`;

    function buat() {
      if (batal || !wadahRef.current) return;
      if (!window.DocsAPI || typeof window.DocsAPI.DocEditor !== 'function') {
        setOoGalat('Server Dokumen ONLYOFFICE tidak menjawab.');
        return;
      }
      try {
        edRef.current = new window.DocsAPI.DocEditor('mw-editor', {
          ...oo.konfigurasi,
          token: oo.token,
          events: {
            onDocumentReady: () => { if (!batal) setOoSiap(true); },
            onDocumentStateChange: (e) => {
              if (batal) return;
              setStatus(e?.data ? 'Menyimpan…' : 'Tersimpan');
              if (!e?.data) setWaktu(new Date().toISOString());
            },
            onError: (e) => {
              if (!batal) setOoGalat(e?.data?.errorDescription || 'Editor ONLYOFFICE menolak dokumen ini.');
            },
          },
        });
        // Rujukan instance editor (dipakai uji otomatis & kait lain).
        window.__editorOnlyoffice = edRef.current;
      } catch (err) {
        setOoGalat(err?.message || 'Gagal membuat editor ONLYOFFICE.');
      }
    }
    const lama = document.querySelector('script[data-oo-api]');
    if (window.DocsAPI) buat();
    else if (lama) lama.addEventListener('load', buat);
    else {
      const s = document.createElement('script');
      s.src = alamat;
      s.async = true;
      s.setAttribute('data-oo-api', '1');
      s.addEventListener('load', buat);
      s.addEventListener('error', () => { if (!batal) { setOoMati(true); setOoGalat(''); } });
      document.body.appendChild(s);
    }

    return () => {
      batal = true;
      try { edRef.current?.destroyEditor?.(); } catch { /* biarkan */ }
      edRef.current = null;
      const tag = document.querySelector('script[data-oo-api]');
      if (tag) tag.removeEventListener('load', buat);
    };
  }, [pakaiOo, oo?.token, oo?.urlPublik]);

  if (!p) return <p className="p-6 text-sm text-muted-fg">Belum ada proyek. Buat proyek terlebih dahulu di menu Proyek.</p>;

  const bab = p.bab || [];
  const depan = p.depan?.halaman || [];
  const referensi = p.referensi || [];
  const lampiran = p.lampiran?.sub || [];
  const totalHalaman = 1 + depan.length + bab.length + (referensi.length ? 1 : 0) + lampiran.length;
  const totalKata = [
    ...depan.map((h) => h.konten),
    ...bab.flatMap((b) => b.sub.map((s) => s.konten)),
    ...lampiran.map((s) => s.konten),
  ].reduce((a, h) => a + teksRata(h).split(' ').filter(Boolean).length, 0);

  async function simpanSub(babNomor, subId, html) {
    setStatus('Menyimpan…');
    const r = await simpanKontenSubbabAction({ proyekId: p.id, bab: babNomor, subId, konten: html });
    if (r.ok) { setStatus('Tersimpan'); setWaktu(new Date().toISOString()); setBasi(true); }
    else { setStatus('Gagal menyimpan'); toast(r.error || 'Gagal menyimpan.', 'error'); }
  }

  async function simpanBagian(jenis, id, html) {
    setStatus('Menyimpan…');
    const r = await simpanBagianNaskahAction({ proyekId: p.id, jenis, id, konten: html });
    if (r.ok) { setStatus('Tersimpan'); setWaktu(new Date().toISOString()); setBasi(true); }
    else { setStatus('Gagal menyimpan'); toast(r.error || 'Gagal menyimpan.', 'error'); }
  }

  async function perbarui() {
    const r = await tandaiWordTersinkronAction({ proyekId: p.id });
    if (!r.ok) { toast(r.error || 'Gagal memperbarui.', 'error'); return; }
    setVersi(r.versi);
    setWaktu(r.waktu);
    setBasi(false);
    setStatus('Tersimpan');
    router.refresh();
    toast('Word diperbarui dari Studio.', 'ok');
  }

  async function layarPenuh() {
    try {
      if (!document.fullscreenElement) { await akar.current?.requestFullscreen(); }
      else { await document.exitFullscreen(); }
    } catch {
      toast('Peramban menolak mode layar penuh.', 'error');
    }
  }

  // Referensi proyek → berkas .ris untuk diimpor ke Mendeley.
  function kirimMendeley() {
    if (!referensi.length) { toast('Belum ada referensi tersimpan di proyek ini.', 'error'); return; }
    const isi = referensi.map((r) => [
      'TY  - JOUR',
      `TI  - ${r.judul || ''}`,
      `AU  - ${r.penulis || ''}`,
      `PY  - ${String(r.tahun || '').replace(/[^0-9]/g, '')}`,
      r.sumber ? `JO  - ${r.sumber}` : '',
      r.doi ? `DO  - ${r.doi}` : '',
      'ER  - ',
      '',
    ].filter(Boolean).join('\r\n')).join('\r\n');
    const blob = new Blob([`\ufeff${isi}`], { type: 'application/x-research-info-systems;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mendeley-${String(p.judul || 'proyek').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60)}.ris`;
    a.click();
    URL.revokeObjectURL(url);
    toast(`${referensi.length} referensi diunduh (.ris) — impor ke pustaka Mendeley.`, 'ok');
  }

  const labelStatus = `${status} · versi ${versi} · ${formatWaktu(waktu)}`;
  const gelar = p.jenjang === 'S1' ? 'Sarjana' : (p.jenjang || 'Sarjana');

  return (
    <div
      ref={akar}
      className="-m-3 flex flex-col overflow-hidden bg-[#f3f3f3] lg:-m-5"
      style={{ height: 'calc(100dvh - 0px)', minHeight: 520 }}
    >
      {/* ===== Bilah atas (persis live) ===== */}
      <div className="flex h-10 shrink-0 items-center gap-2 px-2 text-white sm:px-3" style={{ backgroundColor: '#446995' }}>
        <Link href={`/dashboard/member/studio/${idRute || idUnduh}`} title="Kembali ke Studio proyek (generate, Lab Revisi, sitasi)" className="inline-flex items-center gap-1 rounded px-1.5 py-1 text-xs font-medium text-white/90 hover:bg-white/15 hover:text-white">
          {Ikon.panah}<span className="hidden sm:inline">Studio</span>
        </Link>
        <span className="h-5 w-px bg-white/25" aria-hidden="true" />
        {Ikon.file}
        <span className="min-w-0 truncate px-1.5 py-1 text-sm font-semibold" title={p.judul}>{p.judul}</span>
        <span className="hidden items-center gap-1 whitespace-nowrap text-xs text-white/85 md:inline-flex" aria-live="polite">
          {Ikon.centang} {status} · <button type="button" onClick={() => setRiwayatBuka(true)} className="rounded px-0.5 underline decoration-white/40 underline-offset-2 hover:bg-white/15" title="Buka riwayat versi">versi {versi}</button> · {formatWaktu(waktu)}
        </span>

        <div className="ml-auto flex items-center gap-1">
          <div className={`${pakaiOo ? 'hidden' : 'hidden sm:inline-flex'} items-center rounded bg-white/10`} role="group" aria-label="Ukuran tampilan editor">
            <button type="button" className="rounded-l px-2 py-1 text-xs font-semibold hover:bg-white/15 disabled:opacity-40" title="Perkecil ikon & menu editor" aria-label="Perkecil tampilan editor" onClick={() => setZoom((z) => Math.max(70, z - 10))} disabled={zoom <= 70}>A−</button>
            <span className="min-w-[3rem] text-center text-[11px] tabular-nums text-white/90" title="Ukuran ikon & menu editor">{zoom}%</span>
            <button type="button" className="rounded-r px-2 py-1 text-xs font-semibold hover:bg-white/15 disabled:opacity-40" title="Perbesar ikon & menu editor" aria-label="Perbesar tampilan editor" onClick={() => setZoom((z) => Math.min(160, z + 10))} disabled={zoom >= 160}>A+</button>
          </div>

          <button type="button" onClick={kirimMendeley} className="relative inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15" title="Kirim referensi proyek ini ke pustaka Mendeley-mu — sesudah itu bisa disitir lewat plugin Mendeley di editor">
            {Ikon.pustaka}<span className="hidden lg:inline">Mendeley</span>
          </button>

          <div className="relative">
            <button type="button" onClick={perbarui} aria-expanded="false" className={basi ? 'inline-flex items-center gap-1 rounded bg-white px-2 py-1 text-xs font-semibold text-[#446995] shadow-sm hover:bg-white/90 disabled:opacity-50' : 'inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15 disabled:opacity-50'} title={basi ? 'Isi Studio lebih baru dari salinan Word ini — pilih cara memperbaruinya' : 'Salinan Word sudah sama dengan isi Studio.'}>
              {Ikon.segarkan}<span className="hidden sm:inline">{basi ? 'Ada isi baru dari Studio' : 'Perbarui dari Studio'}</span>
            </button>
          </div>
          <span className="mx-1.5 h-5 w-px bg-white/30" aria-hidden="true" />

          <div className="relative">
            <button type="button" onClick={() => setRiwayatBuka((v) => !v)} aria-expanded={riwayatBuka} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15 disabled:opacity-50" title="Riwayat versi salinan Word: unduh atau pulihkan">
              {Ikon.riwayat}<span className="hidden lg:inline">Riwayat</span>
            </button>
            {riwayatBuka && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setRiwayatBuka(false)} />
                <div className="absolute right-0 top-9 z-50 w-72 rounded-md border border-line bg-card p-1 text-brand-dark shadow-xl">
                  <p className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-fg">Riwayat versi</p>
                  {Array.from({ length: Math.max(1, versi) }, (_, i) => Math.max(1, versi) - i).map((v) => (
                    <div key={v} className="flex items-center gap-2 rounded px-2 py-1.5 text-xs hover:bg-secondary">
                      <span className="font-semibold">Versi {v}</span>
                      <span className="text-[11px] text-muted-fg">{v === versi ? formatWaktu(waktu) : 'tersimpan'}</span>
                      <a href={`/api/studio/${idUnduh}/docx?versi=${v}`} className="ml-auto font-semibold text-brand-blue hover:underline">Unduh</a>
                    </div>
                  ))}
                  <p className="border-t border-line px-2 py-1.5 text-[11px] text-muted-fg">Versi baru dibuat setiap kali “Perbarui dari Studio”.</p>
                </div>
              </>
            )}
          </div>

          <button type="button" onClick={() => setAiBuka((v) => !v)} aria-pressed={aiBuka} className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15 ${aiBuka ? 'bg-white/15' : ''}`} title={aiBuka ? 'Sembunyikan panel Mantra AI (menu klik kanan Mantra AI ikut nonaktif). Editor dimuat ulang; dokumen sudah tersimpan.' : 'Tampilkan panel Mantra AI di samping dokumen'}>
            {Ikon.kilau}<span className="hidden sm:inline">Mantra AI</span><span className="hidden text-[10px] font-normal text-white/75 lg:inline">· aktif</span>
          </button>

          <a href={`/api/studio/${idUnduh}/docx`} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15" title="Unduh versi yang tersimpan di server (.docx)">
            {Ikon.unduh}<span className="hidden sm:inline">Unduh</span>
          </a>
          <a href={`/api/studio/${idUnduh}/docx?bersih=1`} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15" title="Unduh versi bersih: semua tanda perubahan diterima, komentar & stabilo dari Mantra AI dihapus — siap diserahkan. Dokumen di sini tidak berubah." aria-label="Unduh versi bersih">
            {Ikon.bersih}<span className="hidden sm:inline">Unduh bersih</span>
          </a>
          <button type="button" onClick={layarPenuh} className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium hover:bg-white/15" title="Layar penuh" aria-pressed={penuh}>
            {penuh ? Ikon.kecil : Ikon.penuh}<span className="hidden sm:inline">Layar penuh</span>
          </button>
        </div>
      </div>

      {/* ===== Area editor (tiruan ONLYOFFICE Document Editor live) ===== */}
      <div className="relative min-h-0 flex-1">
        <div className="h-full w-full">
          <div className="flex h-full w-full flex-col bg-[#e2e2e2]">
            <div className={pakaiOo ? 'hidden' : ''}><RibbonOnlyoffice aktif="Halaman Depan" /></div>
            {/* Penggaris horizontal (tiruan ONLYOFFICE Document Editor live) */}
            <div className={`relative h-[20px] shrink-0 border-y border-[#cbcbcb] bg-[#e2e2e2] ${pakaiOo ? 'hidden' : ''}`}>
              <div className="absolute left-1/2 top-[5px] flex h-[14px] w-[21cm] -translate-x-1/2 border-y border-[#cbcbcb]">
                <div className="h-full w-[4cm] shrink-0 bg-[#d6d6d6]" />
                <div className="relative h-full flex-1 bg-white">
                  <div className="absolute inset-x-0 bottom-[1px] flex items-end justify-between px-[2px]">
                    {Array.from({ length: 30 }).map((_, i) => (<span key={i} className={`w-px bg-[#555] ${i % 5 === 0 ? 'h-[5px]' : 'h-[3px]'}`} />))}
                  </div>
                  <div className="flex h-full items-center justify-between px-1 text-[7px] leading-none text-[#888]">
                    {Array.from({ length: 13 }).map((_, i) => (<span key={i}>{i + 1}</span>))}
                  </div>
                </div>
                <div className="h-full w-[3cm] shrink-0 bg-[#d6d6d6]" />
              </div>
            </div>
            <div className="flex min-h-0 flex-1">
              {/* Wadah ONLYOFFICE Document Editor (live). Placeholder ber-id
                  mw-editor sama seperti frameEditorId pada halaman live. */}
              <div className={pakaiOo ? 'relative min-h-0 flex-1' : 'hidden'}>
                <div id="mw-editor" ref={wadahRef} className="h-full w-full" />
                {pakaiOo && !ooSiap && !ooGalat ? (
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#e2e2e2] text-sm text-slate-600">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-400 border-t-transparent" />
                    Memuat editor ONLYOFFICE…
                  </div>
                ) : null}
                {ooGalat ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#e2e2e2] p-6 text-center text-sm text-brand-dark">
                    <p className="font-semibold">Editor ONLYOFFICE tidak bisa dibuka.</p>
                    <p className="max-w-md text-muted-fg">{ooGalat}</p>
                    <p className="max-w-md text-xs text-muted-fg">
                      Salinan Word tetap bisa diunduh lewat tombol <b>Unduh</b> di kanan atas.
                    </p>
                  </div>
                ) : null}
              </div>
              <div ref={docRef} onScroll={hitungHalaman} className={`min-h-0 flex-1 overflow-auto px-2 pb-4 pt-[26px] sm:px-6 ${pakaiOo ? 'hidden' : ''}`}>
                <div className="mx-auto flex w-max flex-col items-center gap-5" style={{ zoom: `${zoom}%`, ...gayaHw }}>
            {/* Sampul */}
            <Lembar kunci="sampul">
              <div className="flex min-h-[21.4cm] flex-col items-center justify-center gap-5 text-center font-serif uppercase">
                <p className="text-[15px] font-bold tracking-wide">{p.depan?.judulHalaman || p.jenis || 'Skripsi'}</p>
                <h1 className="max-w-[13.5cm] text-[19px] font-bold leading-snug">{p.judul}</h1>
                <p className="max-w-[12cm] text-[13px] normal-case">Diajukan untuk memenuhi salah satu syarat memperoleh gelar {gelar} {p.jurusan ? `pada Program Studi ${p.jurusan}` : ''}</p>
                <div className="mt-4 space-y-1 text-[13px]">
                  <p>Disusun oleh:</p>
                  <p className="text-[15px] font-bold">{p.nama || '(Nama Mahasiswa)'}</p>
                  <p>NIM. {p.nim || '—'}</p>
                </div>
                <div className="mt-4 space-y-1 text-[13px] font-bold">
                  {p.jurusan ? <p>{p.jurusan}</p> : null}
                  {p.fak ? <p>{p.fak}</p> : null}
                  {p.kampus ? <p>{p.kampus}</p> : null}
                  <p>{p.tahun || new Date().getFullYear()}</p>
                </div>
              </div>
            </Lembar>

            {/* Halaman depan (angka romawi) */}
            {depan.map((h, i) => (
              <Lembar key={h.id} nomor={romawi(i + 1).toLowerCase()}>
                <h2 className="mb-4 text-center font-serif text-[15px] font-bold uppercase tracking-wide">{h.judul}</h2>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                  onBlur={(e) => simpanBagian('depan', h.id, e.currentTarget.innerHTML)}
                  className="naskah-a4"
                  dangerouslySetInnerHTML={{ __html: h.konten || '<p><br /></p>' }}
                />
              </Lembar>
            ))}

            {/* Bab (angka arab) */}
            {bab.map((b) => (
              <Lembar key={b.id} nomor={null}>
                <h2 className="mb-5 text-center font-serif text-[15px] font-bold uppercase tracking-wide">
                  Bab {romawi(b.nomor)}<br />{b.judul}
                </h2>
                {b.sub.map((s) => (
                  <section key={s.id} className="mb-4">
                    <h3 className="mb-1 font-serif text-[15px] font-bold">{s.judul}</h3>
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      spellCheck={false}
                      onBlur={(e) => simpanSub(b.nomor, s.id, e.currentTarget.innerHTML)}
                      className="naskah-a4"
                      dangerouslySetInnerHTML={{ __html: s.konten || '<p><br /></p>' }}
                    />
                  </section>
                ))}
              </Lembar>
            ))}

            {/* Daftar Pustaka */}
            {referensi.length > 0 && (
              <Lembar kunci="pustaka">
                <h2 className="mb-4 text-center font-serif text-[15px] font-bold uppercase tracking-wide">Daftar Pustaka</h2>
                <ol className="naskah-a4 tanpa-inden space-y-1.5">
                  {referensi.map((r) => (
                    <li key={r.n} style={{ paddingLeft: '1.27cm', textIndent: '-1.27cm' }}>
                      {r.penulis} ({r.tahun}). {r.judul}. <span className="italic">{r.sumber}</span>
                      {r.doi ? <> <a href={r.doi} target="_blank" rel="noreferrer">{r.doi}</a></> : null}
                    </li>
                  ))}
                </ol>
              </Lembar>
            )}

            {/* Lampiran */}
            {lampiran.map((s) => (
              <Lembar key={s.id}>
                <h2 className="mb-4 text-center font-serif text-[15px] font-bold uppercase tracking-wide">Lampiran</h2>
                <h3 className="mb-2 font-serif text-[15px] font-bold">{s.judul}</h3>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  spellCheck={false}
                  onBlur={(e) => simpanBagian('lampiran', s.id, e.currentTarget.innerHTML)}
                  className="naskah-a4"
                  dangerouslySetInnerHTML={{ __html: s.konten || '<p><br /></p>' }}
                />
              </Lembar>
            ))}
                </div>
              </div>

              {/* Panel Mantra AI (di dalam area editor, seperti live) */}
              {aiBuka && (
          <aside className="hidden w-[320px] shrink-0 flex-col border-l border-line bg-card lg:flex">
            <div className="flex h-10 shrink-0 items-center gap-2 border-b border-line px-3">
              <span className="text-brand-blue">{Ikon.kilau}</span>
              <p className="text-sm font-semibold text-brand-dark">Mantra AI</p>
              <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">aktif</span>
              <button type="button" onClick={() => setAiBuka(false)} className="ml-auto rounded p-1 text-muted-fg hover:bg-secondary" aria-label="Sembunyikan panel">{Ikon.tutup}</button>
            </div>
            <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3 text-xs">
              <p className="text-muted-fg">Panel AI bekerja pada proyek ini. Pilih tindakan — hasilnya masuk ke Studio dan bisa disalin ke Word lewat <b>Perbarui dari Studio</b>.</p>
              <div className="grid gap-1.5">
                {[
                  ['Tulis ulang satu sub-bab', 'generate'],
                  ['Perkaya / ringkas bagian', 'revisi'],
                  ['Tambah sitasi & pustaka', 'citation'],
                  ['Periksa plagiarisme', 'turnitin'],
                ].map(([label, tujuan]) => (
                  <Link key={tujuan} href={`/dashboard/member/${tujuan === 'generate' ? 'studio/' + (idRute || idUnduh) : tujuan}`} className="rounded-md border border-line px-2.5 py-2 font-medium text-brand-dark hover:border-brand-blue/50 hover:bg-brand-blue/5">
                    {label}
                  </Link>
                ))}
              </div>
              <div className="mt-1 rounded-md bg-surface p-2 text-[11px] text-muted-fg">
                <p className="font-semibold text-brand-dark">Naskah ini</p>
                <p className="mt-1">{bab.length} bab · {depan.length} halaman depan · {referensi.length} referensi · {lampiran.length} lampiran</p>
                <p className="mt-1">{totalKata.toLocaleString('id-ID')} kata · font {p.setelan?.font || 'Times New Roman 12'} · spasi {p.setelan?.spasi || 1.5}</p>
              </div>
            </div>
            <div className="border-t border-line p-2">
              <Link href={`/dashboard/member/asisten`} className="flex items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-semibold text-white" style={{ backgroundColor: '#446995' }}>
                Buka asisten Mantra AI
              </Link>
            </div>
              </aside>
              )}
            </div>
            <BarStatusOnlyoffice halaman={halaman} total={totalHalaman} kata={totalKata} zoom={zoom} onZoom={(d) => setZoom((z) => Math.max(50, Math.min(160, z + d)))} simpan={labelStatus} />
          </div>
        </div>
      </div>
    </div>
  );
}