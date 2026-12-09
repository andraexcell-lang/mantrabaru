'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { generateSubbabAction } from '@/server/actions/judul';
import {
  simpanKontenSubbabAction, ubahStatusSubbabAction, tambahSubbabAction,
  simpanSetelanNaskahAction, generateBabAction, aksiNaskahAction,
  simpanBagianNaskahAction,
  generateBagianNaskahAction,
  penjelasanSubbabAction, hapusSubbabAction,
} from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { picuGerbangLangganan } from '@/components/GerbangLangganan';
import AlatAiPanel from '@/components/AlatAiPanel';
import Ikon from '@/components/Ikon';

const STATUS = {
  kosong: { label: 'Kosong', cls: 'badge-gray' },
  draf: { label: 'Draf', cls: 'badge-blue' },
  diterima: { label: 'Diterima', cls: 'badge-green' },
  revisi: { label: 'Revisi', cls: 'badge-gold' },
};

const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const roman = (n) => ROM[Number(n) - 1] || n;

const PENOMORAN = [
  { v: 'angka', l: 'Nomor 1.1 / 1.1.1' },
  { v: 'huruf', l: 'Nomor A. / 1. / a.' },
  { v: 'angka_huruf', l: 'Nomor 1.1 / 1.1.1 / a.' },
  { v: 'tanpa', l: 'Tanpa nomor' },
];
const STUDI = [3, 5, 8, 10, 15, 20, 25, 30, 35, 40, 45, 50];
const studiLabel = (n) => {
  if (n === 10) return `Studi terdahulu: ${n} (bawaan)`;
  if (n <= 8) return `Studi terdahulu: ${n} (tabel ${n} baris)`;
  return `Studi terdahulu: ${n} (1 paragraf/studi)`;
};

// Penanda protokol streaming dari /api/ai/generate.
const MARK = { META: '[[MANTRA-META]]', SELESAI: '[[MANTRA-SELESAI]]', GALAT: '[[MANTRA-GALAT]]' };

export default function StudioEditor({ proyek, aiAktif = false, aiAlasan = '' }) {
  const router = useRouter();
  const awal = proyek.bab?.[0]?.sub?.[0]?.id || '';
  const [subId, setSubId] = useState(awal);
  const [arahan, setArahan] = useState('');
  const [muat, setMuat] = useState('');
  const [sibukBagian, setSibukBagian] = useState('');
  const [setelan, setSetelan] = useState(proyek.setelan || {});
  const [tabBab, setTabBab] = useState(proyek.bab?.[0]?.nomor || 1);
  const [modal, setModal] = useState(''); // tinjau | setelan | sesuaikan
  const [tabTinjau, setTabTinjau] = useState('tinjau');
  const [antre, setAntre] = useState(null);
  const [lampiran, setLampiran] = useState(() => proyek.lampiran || { kisi: false, kuesioner: false, dokumentasi: false, foto: [] });
  const [disclaimerOk, setDisclaimerOk] = useState(false);
  const [penjelasan, setPenjelasan] = useState({}); // subId -> HTML penjelasan
  const [penjelasanBuka, setPenjelasanBuka] = useState('');
  const antreRef = useRef(null);
  const editorRef = useRef(null);

  useEffect(() => {
    try { setDisclaimerOk(localStorage.getItem('mr-disclaimer-ok') === '1'); } catch { setDisclaimerOk(false); }
  }, []);

  function mulaiAntre() {
    setAntre({ persen: 3, teks: 'Menunggu giliran…' });
    if (antreRef.current) clearInterval(antreRef.current);
    antreRef.current = setInterval(() => {
      setAntre((a) => (a ? { ...a, persen: Math.min(95, a.persen + Math.floor(2 + Math.random() * 9)) } : a));
    }, 700);
  }
  function selesaiAntre() {
    if (antreRef.current) clearInterval(antreRef.current);
    setAntre({ persen: 100, teks: '✅ Draf selesai ditulis.' });
    setTimeout(() => setAntre(null), 1400);
  }
  function berhentiAntre() {
    if (antreRef.current) clearInterval(antreRef.current);
    setAntre(null);
  }
  function tutupDisclaimer() {
    try { localStorage.setItem('mr-disclaimer-ok', '1'); } catch {}
    setDisclaimerOk(true);
  }
  function tanganiError(r) {
    if (r.code === 'LANGGANAN_BERAKHIR') { picuGerbangLangganan(r.error); return; }
    toast(r.error, 'error');
  }
  function gantiFoto(e) {
    const files = Array.from(e.target.files || []);
    const gabung = [...(lampiran.foto || []), ...files.map((f) => f.name)].slice(0, 30);
    if (gabung.length >= 30 && (lampiran.foto?.length || 0) + files.length > 30) toast('Maksimal 30 foto.', 'error');
    setLampiran({ ...lampiran, foto: gabung });
  }

  const { bab, sub } = useMemo(() => {
    for (const b of proyek.bab) {
      const s = b.sub.find((x) => x.id === subId);
      if (s) return { bab: b, sub: s };
    }
    return { bab: proyek.bab?.[0], sub: proyek.bab?.[0]?.sub?.[0] };
  }, [proyek, subId]);

  useEffect(() => {
    if (editorRef.current) editorRef.current.innerHTML = sub?.konten || '';
  }, [subId, sub?.konten]);

  const totalSub = proyek.bab.flatMap((b) => b.sub);
  const diterima = totalSub.filter((s) => s.status === 'diterima').length;
  const babSelesai = proyek.bab.filter((b) => b.sub.length && b.sub.every((s) => s.status !== 'kosong')).length;
  const progres = totalSub.length ? Math.round((totalSub.filter((s) => s.status !== 'kosong').length / totalSub.length) * 100) : 0;

  const teksAll = totalSub.map((s) => String(s.konten || '').replace(/<[^>]+>/g, ' ')).join(' ');
  const sitasi = (teksAll.match(/\([A-Z][A-Za-z&.\s]{2,70}?\d{4}[a-z]?\)/g) || []).length;
  const jumlahPustaka = (proyek.referensi || []).length || sitasi;
  const jumlahKata = sub?.konten ? String(sub.konten).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length : 0;
  const revisi = totalSub.filter((s) => s.status === 'revisi');
  const babAktif = proyek.bab.find((b) => String(b.nomor) === String(tabBab)) || proyek.bab[0];
  const jenisLabel = String(proyek.jenis || 'Skripsi').toUpperCase();

  // Variabel tampilan kertas persis live (--hw-*), dihitung dari setelan naskah.
  // cqw: cm relatif lebar 21cm (4cm → 19.048cqw, 3cm → 14.286cqw); ukuran: pt → px (12pt → 16px);
  // spasi: pengali Word (1.5 → 1.725). Urutan margin = KIRI-ATAS-KANAN-BAWAH.
  const _mg = String(setelan.margin || '4-3-3-3 cm').replace(/cm/gi, ' ').trim().split(/[-\s]+/).map(Number);
  const [mKiri, mAtas, mKanan, mBawah] = [_mg[0] || 4, _mg[1] || 3, _mg[2] || 3, _mg[3] || 3];
  const _cqw = (cm) => (Math.round((cm / 21) * 100000) / 1000).toFixed(3);
  const _pt = Number(String(setelan.font || '').match(/(\d+(?:[.,]\d+)?)\s*$/)?.[1]?.replace(',', '.')) || 12;
  const namaFont = String(setelan.font || 'Times New Roman 12').replace(/\s*\d+(?:[.,]\d+)?\s*$/, '').trim() || 'Times New Roman';
  const gayaHw = {
    '--hw-kiri': `${_cqw(mKiri)}cqw`, '--hw-kanan': `${_cqw(mKanan)}cqw`,
    '--hw-atas': `${_cqw(mAtas)}cqw`, '--hw-bawah': `${_cqw(mBawah)}cqw`,
    '--hw-ukuran': `${Math.round((_pt * 4) / 3)}px`, '--hw-spasi': String(Math.round((Number(String(setelan.spasi || 1.5).replace(',', '.')) || 1.5) * 1.15 * 1000) / 1000),
    '--hw-font': `"${namaFont}", "${namaFont}", Times, serif`,
  };
  // Kelas h2 naskah persis live (halaman depan, judul bab, daftar pustaka, lampiran).
  const H2_LIVE = 'mb-4 text-center font-heading text-lg uppercase text-brand-dark lg:mb-[1em] lg:font-[family-name:var(--hw-font)] lg:text-[18.67px] lg:font-bold lg:leading-[var(--hw-spasi)]';

  const meta = `· ${setelan.font || 'Times New Roman 12'} · spasi ${String(setelan.spasi || 1.5).replace('.', ',')} · ${setelan.kertas || 'A4'} ${setelan.margin || '4-3-3-3 cm'}`;

  function pilihSub(b, s) { setTabBab(b.nomor); setSubId(s.id); }

  function exec(cmd, val) {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
  }

  async function generate() {
    if (!sub) return;
    setMuat('generate');
    mulaiAntre();
    const r = await generateSubbabAction({ proyekId: proyek.id, bab: bab.nomor, subId: sub.id, arahan });
    selesaiAntre();
    setMuat('');
    if (!r.ok) { tanganiError(r); return; }
    if (editorRef.current) editorRef.current.innerHTML = r.konten;
    toast(r.biaya > 0 ? `Draf dibuat (−${r.biaya} kredit).` : 'Draf dibuat (gratis — bab ini sudah dibayar).', 'ok');
    router.refresh();
  }

  async function generateBab() {
    setMuat('gantibab');
    mulaiAntre();
    const r = await generateBabAction({ proyekId: proyek.id, bab: bab.nomor, arahan });
    selesaiAntre();
    setMuat('');
    if (!r.ok) { tanganiError(r); return; }
    toast(`Bab ${bab.nomor} dibuat ulang (${r.jumlah} sub-bab, −${r.biaya} kredit).`, 'ok');
    router.refresh();
  }

  // Menulis sub-bab memakai mesin AI sungguhan; jawaban mengalir per paragraf.
  async function streamAi() {
    if (!sub || !aiAktif) return;
    setMuat('stream');
    mulaiAntre();
    let buf = '';
    let isi = '';
    const tulis = (html) => { if (editorRef.current) editorRef.current.innerHTML = html; };
    try {
      const res = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ proyekId: proyek.id, bab: bab.nomor, subId: sub.id, arahan }),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        berhentiAntre();
        setMuat('');
        tanganiError({ ok: false, code: j.code, error: j.error || `Gagal menulis (${res.status}).` });
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let meta = null;
      let selesai = null;
      let galat = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        if (!meta && buf.startsWith(MARK.META)) {
          const nl = buf.indexOf('\n');
          if (nl !== -1) { try { meta = JSON.parse(buf.slice(MARK.META.length, nl)); } catch {} buf = buf.slice(nl + 1); }
        }
        const iSelesai = meta ? buf.indexOf(MARK.SELESAI) : -1;
        if (iSelesai !== -1) {
          isi = buf.slice(0, iSelesai).replace(/\n$/, '');
          try { selesai = JSON.parse(buf.slice(iSelesai + MARK.SELESAI.length)); } catch {}
          buf = '';
          break;
        }
        const iGalat = meta ? buf.indexOf(MARK.GALAT) : -1;
        if (iGalat !== -1) {
          isi = buf.slice(0, iGalat).replace(/\n$/, '');
          galat = buf.slice(iGalat + MARK.GALAT.length).trim();
          buf = '';
          break;
        }
        if (meta) { isi = buf; tulis(isi); }
      }
      if (galat) { berhentiAntre(); setMuat(''); tanganiError({ ok: false, error: galat }); return; }
      if (isi) tulis(isi);
      selesaiAntre();
      setMuat('');
      const kata = selesai?.kata || 0;
      toast(selesai?.biaya > 0 ? `Draf AI selesai (${kata} kata, −${selesai.biaya} kredit).` : `Draf AI selesai (${kata} kata).`, 'ok');
      router.refresh();
    } catch (e) {
      berhentiAntre();
      setMuat('');
      toast('Gagal menulis: ' + String(e?.message || e), 'error');
    }
  }

  async function aksiNaskah(mode) {
    if (!sub) return;
    setMuat(mode);
    const r = await aksiNaskahAction({ proyekId: proyek.id, bab: bab.nomor, subId: sub.id, mode });
    setMuat('');
    if (!r.ok) { toast(r.error, 'error'); return; }
    if (editorRef.current) editorRef.current.innerHTML = r.konten;
    toast(mode === 'ringkas' ? 'Sub-bab diringkas.' : 'Sub-bab diperkaya.', 'ok');
    router.refresh();
  }

  async function aksiSub(b, s, mode) {
    setMuat(`${mode}:${s.id}`);
    const r = await aksiNaskahAction({ proyekId: proyek.id, bab: b.nomor, subId: s.id, mode });
    setMuat('');
    if (!r.ok) { toast(r.error, 'error'); return; }
    toast(mode === 'ringkas' ? 'Sub-bab diringkas.' : 'Sub-bab diperkaya.', 'ok');
    router.refresh();
  }

  // Tombol "Penjelasan": jelaskan sub-bab dengan bahasa sederhana (gratis).
  async function mintaPenjelasan(b, s) {
    if (penjelasanBuka === s.id) { setPenjelasanBuka(''); return; }
    setPenjelasanBuka(s.id);
    if (penjelasan[s.id] || s.penjelasan) return;
    setMuat(`penjelasan:${s.id}`);
    const r = await penjelasanSubbabAction({ proyekId: proyek.id, bab: b.nomor, subId: s.id });
    setMuat('');
    if (!r.ok) { toast(r.error, 'error'); setPenjelasanBuka(''); return; }
    setPenjelasan((p) => ({ ...p, [s.id]: r.konten }));
  }

  // Tombol "Hapus sub-bab": hapus sub-bab dari bab lalu hitung ulang progres.
  async function hapusSub(b, s) {
    if (!window.confirm(`Hapus sub-bab "${s.judul}"? Isi yang sudah ditulis ikut terhapus.`)) return;
    setMuat(`hapus:${s.id}`);
    const r = await hapusSubbabAction({ proyekId: proyek.id, bab: b.nomor, subId: s.id });
    setMuat('');
    if (!r.ok) { toast(r.error, 'error'); return; }
    if (subId === s.id) setSubId('');
    toast('Sub-bab dihapus.', 'ok');
    router.refresh();
  }

  async function simpan() {
    if (!sub) return;
    setMuat('simpan');
    const r = await simpanKontenSubbabAction({ proyekId: proyek.id, bab: bab.nomor, subId: sub.id, konten: editorRef.current?.innerHTML || '' });
    setMuat('');
    toast(r.ok ? 'Tersimpan.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  async function terima() {
    if (!sub) return;
    setMuat('terima');
    const r = await ubahStatusSubbabAction({ proyekId: proyek.id, bab: bab.nomor, subId: sub.id, status: 'diterima' });
    setMuat('');
    toast(r.ok ? 'Sub-bab ditandai diterima.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  async function tambah() {
    const judul = window.prompt('Judul sub-bab baru:', `${bab.nomor}.${bab.sub.length + 1} Sub-bab baru`);
    if (!judul) return;
    const r = await tambahSubbabAction({ proyekId: proyek.id, bab: bab.nomor, judul });
    if (r.ok) { toast('Sub-bab ditambahkan.', 'ok'); setSubId(r.sub.id); router.refresh(); }
    else toast(r.error, 'error');
  }

  async function simpanSetelan() {
    const r = await simpanSetelanNaskahAction({ proyekId: proyek.id, setelan });
    toast(r.ok ? 'Setelan naskah tersimpan.' : r.error, r.ok ? 'ok' : 'error');
    router.refresh();
  }

  // Halaman depan & lampiran disunting langsung di lembar naskah; tersimpan saat fokus berpindah.
  async function simpanBagian(jenis, id, konten) {
    const r = await simpanBagianNaskahAction({ proyekId: proyek.id, jenis, id, konten });
    if (!r.ok) toast(r.error, 'error');
  }

  // Menulis satu halaman depan / lampiran memakai prompt khusus (bukan prompt sub-bab).
  async function genBagian(jenis, id, judul) {
    setSibukBagian(id);
    mulaiAntre();
    const r = await generateBagianNaskahAction({ proyekId: proyek.id, jenis, id, arahan });
    selesaiAntre();
    setSibukBagian('');
    if (!r.ok) { tanganiError(r); return; }
    toast(`${judul} dibuat (${r.kata} kata).`, 'ok');
    router.refresh();
  }

  return (
    <div className="-mx-3 -mb-3 flex min-h-dvh first:-mt-3 lg:-mx-5 lg:-mb-5 lg:first:-mt-5">
      {/* ===== Rail kiri (persis live) ===== */}
      <aside className="hidden w-[230px] shrink-0 flex-col border-r border-line bg-card lg:flex lg:sticky lg:top-0 lg:h-dvh lg:self-start">
        <div className="shrink-0 border-b border-line p-4">
          <p className="line-clamp-2 font-heading text-sm text-brand-dark" title={proyek.judul}>{proyek.judul}</p>
          <p className="mt-1 text-xs text-muted-fg">{jenisLabel}</p>
        </div>
        <div className="shrink-0 px-3 pt-3">
          <div className="rounded-lg border border-line bg-card p-3">
            <p className="font-heading text-sm text-brand-dark">{babSelesai} dari {proyek.bab.length} Bab</p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={progres} aria-valuemin="0" aria-valuemax="100" aria-label={`Progres penulisan ${progres} persen`}>
              <div className="h-full rounded-full bg-brand-blue transition-[width] duration-500" style={{ width: `${progres}%` }} />
            </div>
            <p className="mt-1.5 text-xs text-muted-fg">{progres}% selesai</p>
          </div>
        </div>
        <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto scroll-thin p-3">
          {proyek.bab.map((b) => (
            <button
              key={b.id}
              onClick={() => { setTabBab(b.nomor); setSubId(b.sub[0]?.id || subId); }}
              className={`flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold transition-colors ${String(bab?.nomor) === String(b.nomor) ? 'bg-brand-light text-brand-blue' : 'text-muted-fg hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
            >
              <span className="truncate">Bab {roman(b.nomor)} {b.judul}</span>
            </button>
          ))}
          <div className="my-2 border-t border-line" />
          <button
            onClick={() => { setModal('tinjau'); setTabTinjau('pustaka'); }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span>📖</span> Daftar Pustaka <span className="ml-auto text-xs text-muted-fg">{jumlahPustaka}</span>
          </button>
          <button
            onClick={() => { setModal('tinjau'); setTabTinjau('revisi'); }}
            className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span>🧪</span> Lab Revisi
          </button>
          <div className="px-3 py-2">
            <Link href="/dashboard/member/citation" className="flex w-full items-center gap-2 rounded-md py-0.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:text-brand-dark">
              <span>❝</span>Tambah Sitasi<span className="ml-auto text-[10px] font-semibold text-brand-blue">GRATIS</span>
            </Link>
          </div>
          <Link
            href="/dashboard/member/impor"
            title="Tambahkan artikel PDF milikmu sendiri sebagai referensi (maksimal 20)"
            className="flex w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span className="mt-0.5 shrink-0">⬆</span>
            <span>Unggah Artikel Sendiri<span className="block text-xs font-normal text-muted-fg">PDF dari pembimbing atau jurnal berlangganan — maks 20. Bisa juga menempel Daftar Pustaka naskahmu.</span></span>
          </Link>
          <button
            onClick={tambah}
            title="Sisipkan sub-bab baru ke bab mana pun — atau susun bab & sub-bab mengikuti pedoman kampus"
            className="flex w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span className="mt-0.5 shrink-0">≣</span>
            <span>Tambah Sub-bab<span className="block text-xs font-normal text-muted-fg">Sisipkan sub-bab baru, atau ikuti pedoman kampus (PDF/Word).</span></span>
          </button>
          <Link
            href="/dashboard/member/sidang"
            className="flex w-full items-start gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span className="mt-0.5 shrink-0">❓</span>
            <span>Prediksi Soal Sidang<span className="block text-xs font-normal text-muted-fg">Daftar pertanyaan &amp; jawaban dalam bentuk teks. Ingin berlatih bicara dengan penguji AI? Buka menu <b>Simulasi Sidang</b>.</span></span>
          </Link>
          <button
            onClick={() => { setModal('tinjau'); setTabTinjau('tinjau'); }}
            title="Catatan revisi per bab dalam bentuk PDF"
            className="flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-left text-sm font-semibold text-muted-fg transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
          >
            <span>📋</span> Tinjau Hasil
          </button>
        </nav>
      </aside>

      {/* ===== Kolom utama ===== */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-clip">
        {/* Bar atas mobile */}
        <div className="sticky top-0 z-10 border-b border-line bg-surface lg:hidden">
          <div className="flex items-center gap-2 px-3 pt-2">
            <span className="shrink-0 text-[11px] font-semibold text-brand-dark">{babSelesai}/{proyek.bab.length} Bab</span>
            <div className="h-1 min-w-0 flex-1 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-brand-blue" style={{ width: `${progres}%` }} />
            </div>
            <span className="shrink-0 text-[11px] tabular-nums text-muted-fg">{progres}%</span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto px-3 py-2 [scrollbar-width:none]">
            {proyek.bab.map((b) => (
              <button
                key={b.id}
                onClick={() => { setTabBab(b.nomor); setSubId(b.sub[0]?.id || subId); }}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${String(bab?.nomor) === String(b.nomor) ? 'bg-brand-blue text-white' : 'bg-card text-muted-fg'}`}
              >BAB {b.nomor}</button>
            ))}
            <button onClick={() => { setModal('tinjau'); setTabTinjau('pustaka'); }} className="shrink-0 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">📖 Pustaka ({jumlahPustaka})</button>
            <button onClick={() => { setModal('tinjau'); setTabTinjau('revisi'); }} className="shrink-0 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">🧪 Revisi</button>
          </div>
        </div>

        {/* Pita biru judul (persis live) */}
        <div className="hidden min-h-9 items-center gap-2 bg-[#446995] px-3 py-1.5 text-white lg:flex lg:px-8">
          <span className="shrink-0 opacity-90">📄</span>
          <p className="min-w-0 text-[13px] font-semibold leading-snug">{proyek.judul}</p>
          <span className="hidden shrink-0 text-[11px] text-white/75 xl:inline" title="Setelan halaman yang dipakai — sama dengan berkas Unduh Word">{meta}</span>
          <Link href={`/dashboard/member/studio/${proyek.id}/word`} title="Buka naskah ini di editor Word" className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded px-2 py-1 text-xs font-semibold text-white hover:bg-white/15">📄 Mode Word</Link>
        </div>

        {/* Toolbar (persis live) */}
        <div className="border-b border-line bg-surface px-3 py-3 lg:sticky lg:top-0 lg:z-10 lg:bg-surface/95 lg:px-8 lg:py-2.5">
          <div className="flex flex-wrap gap-1.5 lg:hidden">
            <Link href="/dashboard/member/impor" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">⬆ Unggah Artikel</Link>
            <button onClick={tambah} className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">≣ Tambah Sub-bab</button>
            <Link href="/dashboard/member/sidang" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">❓ Prediksi Soal</Link>
            <button onClick={() => { setModal('tinjau'); setTabTinjau('tinjau'); }} className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">📋 Tinjau</button>
            <Link href="/dashboard/member/ppt" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-3 py-1.5 text-xs font-semibold text-muted-fg">📊 PPT</Link>
            <Link href="/dashboard/member/verifikasi-referensi" className="flex items-center gap-1 whitespace-nowrap rounded-full bg-card px-2.5 py-1 text-xs font-semibold text-muted-fg">🛡 Cek Sitasi</Link>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:gap-2">
            <a href={`/api/studio/${proyek.id}/docx`} className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-brand-blue px-4 text-[13px] font-medium text-white transition hover:bg-blue-700 col-span-2 lg:h-9 lg:flex-1">
              ⬇ Unduh Word
            </a>
            <Link href={`/dashboard/member/studio/${proyek.id}/word`} className="hidden h-9 items-center justify-center gap-2 rounded-full bg-[#446995] px-4 text-[13px] font-medium text-white transition hover:bg-[#34557d] lg:inline-flex lg:flex-1">📄 Mode Word</Link>
            <Link href="/dashboard/member/impor" className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 text-[13px] font-medium text-brand-dark transition hover:bg-slate-50 dark:hover:bg-slate-800 lg:flex-1">📚 Mendeley</Link>
            <Link href="/dashboard/member/turnitin" className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 text-[13px] font-medium text-brand-dark transition hover:bg-slate-50 dark:hover:bg-slate-800 lg:flex-1">🛡 Cek Plagiasi</Link>
            <select
              title="Format penomoran sub-bab"
              className="h-9 w-full min-w-0 truncate rounded-full border border-line bg-card px-3 text-xs text-brand-dark lg:flex-1 lg:text-[13px] lg:font-medium"
              value={setelan.penomoran || 'angka'}
              onChange={(e) => setSetelan({ ...setelan, penomoran: e.target.value })}
            >
              {PENOMORAN.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
            </select>
            <select
              title='Berapa studi yang dibahas di "Penelitian Terdahulu". Berlaku saat sub-bab itu ditulis ulang.'
              className="h-9 w-full min-w-0 truncate rounded-full border border-line bg-card px-3 text-xs text-brand-dark lg:flex-1 lg:text-[13px] lg:font-medium"
              value={setelan.barisStudi || 10}
              onChange={(e) => setSetelan({ ...setelan, barisStudi: Number(e.target.value) })}
            >
              {STUDI.map((n) => <option key={n} value={n}>{studiLabel(n)}</option>)}
            </select>
            <button
              onClick={() => setModal('sesuaikan')}
              title="Rapikan tujuan, hipotesis, kerangka konsep & Bab III agar sesuai rumusan masalah terbaru"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 text-[13px] font-medium text-brand-dark transition hover:bg-slate-50 dark:hover:bg-slate-800 lg:flex-1"
            >✨ Sesuaikan Skripsi</button>
            <button
              onClick={() => setModal('setelan')}
              title="Atur jumlah rumusan masalah dan jumlah referensi"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-line bg-card px-4 text-[13px] font-medium text-brand-dark transition hover:bg-slate-50 dark:hover:bg-slate-800 lg:flex-1"
            >🎚 Setelan Naskah</button>
          </div>

          {/* Bar aksi sub-bab terpilih (fungsional) */}
          <div className="mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-card p-2">
            <span className="shrink-0 text-[11px] font-semibold text-brand-dark">BAB {bab?.nomor} · {sub?.judul || 'Pilih sub-bab'}</span>
            <input
              className="field h-8 min-w-[140px] flex-1 py-1 text-xs"
              value={arahan}
              onChange={(e) => setArahan(e.target.value)}
              placeholder="Arahan tambahan untuk AI (opsional)"
            />
            <button className="btn-primary btn-sm" onClick={generate} disabled={muat === 'generate'}>
              {muat === 'generate' ? 'Membuat…' : `✨ Generate (−${sub?.kredit || 6} kredit)`}
            </button>
            {aiAktif && (
              <button className="btn-ghost btn-sm" onClick={streamAi} disabled={muat === 'stream'} title="Jawaban mengalir per paragraf (mesin AI sungguhan)">
                {muat === 'stream' ? 'Mengalir…' : '⚡ Generate AI (stream)'}
              </button>
            )}
            <button className="btn-ghost btn-sm" onClick={generateBab} disabled={muat === 'gantibab'}>
              {muat === 'gantibab' ? 'Memproses…' : '⟳ Generate Ulang Bab'}
            </button>
            <button className="btn-ghost btn-sm" onClick={() => aksiNaskah('perkaya')} disabled={muat === 'perkaya'}>✨ Perkaya</button>
            <button className="btn-ghost btn-sm" onClick={() => aksiNaskah('ringkas')} disabled={muat === 'ringkas'}>✂ Ringkas</button>
            <button className="btn-dark btn-sm" onClick={simpan} disabled={muat === 'simpan'}>{muat === 'simpan' ? 'Menyimpan…' : '💾 Simpan'}</button>
            <button className="btn-ghost btn-sm" onClick={terima} disabled={muat === 'terima'}>✓ Diterima</button>
            <span className="ml-auto text-[11px] text-muted-fg">{jumlahKata} kata</span>
          </div>
        </div>

        {/* Kanvas naskah */}
        <div className="flex-1 bg-[#e3e6ea] px-2 py-3 sm:p-4 lg:p-8 dark:bg-slate-900">
          {/* Alat AI (gratis) — prompt berbeda per tugas, lihat src/lib/prompt-mesin.js */}
          <details className="mx-auto mb-3 max-w-3xl rounded-xl border border-line bg-card shadow-soft">
            <summary className="cursor-pointer list-none px-3 py-2 text-sm font-semibold text-brand-dark">
              🧰 Alat AI — 12 bantu tulis (gratis, tanpa memotong kredit)
            </summary>
            <div className="border-t border-line p-2">
              <AlatAiPanel
                proyekId={proyek.id}
                bab={bab?.nomor || 1}
                subId={sub?.id || ''}
                onSisipkan={(konten) => { if (editorRef.current) editorRef.current.innerHTML = konten; }}
              />
            </div>
          </details>

          {/* Antrean generate */}
          {antre && (
            <div className="mx-auto mb-3 max-w-3xl rounded-xl border border-brand-blue/40 bg-card p-3 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-light text-brand-blue">⏳</span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{antre.teks}</p>
                  <div className="mt-1 h-1.5 rounded-full bg-line">
                    <div className="h-1.5 rounded-full bg-brand-blue transition-all" style={{ width: `${antre.persen}%` }} />
                  </div>
                </div>
                <span className="text-sm font-bold text-brand-blue">{antre.persen}%</span>
              </div>
              <p className="mt-2 text-[11px] leading-5 text-muted-fg">⏳ Tunggu beberapa menit, jangan tutup tab ini sampai proses selesai. Bab yang panjang (mis. Bab II) biasanya 5–10 menit. Jangan diulang — mengulang membuat prosesmu mulai lagi dari belakang antrean.</p>
            </div>
          )}

          {/* Disclaimer (persis live) */}
          <div className="mx-auto mb-3 flex max-w-3xl items-start gap-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-relaxed text-amber-900 sm:px-4 sm:text-xs dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
            <div className="min-w-0 flex-1">
              <span className="mr-1 font-bold sm:mr-0 sm:shrink-0">⚠️ Disclaimer:</span>
              <span>Hasil ini adalah DRAFT AWAL yang dibuat AI. Anda wajib mendalami, mengkritisi, memverifikasi fakta/data/referensi, dan merevisi secara menyeluruh. Tanggung jawab atas karya akhir sepenuhnya berada pada Anda — sejalan dengan Permendiknas No. 17 Tahun 2010 tentang Pencegahan dan Penanggulangan Plagiat di Perguruan Tinggi. <Link href="/syarat" className="font-semibold underline">Selengkapnya</Link></span>
            </div>
          </div>

          {/* Bar format penyuntingan */}
          <div className="mx-auto mb-2 flex max-w-3xl flex-wrap items-center gap-1 rounded-md border border-line bg-card p-1.5 shadow-soft">
            <button className="btn-ghost btn-sm" onClick={() => exec('bold')} title="Tebal"><strong>B</strong></button>
            <button className="btn-ghost btn-sm" onClick={() => exec('italic')} title="Miring"><em>I</em></button>
            <button className="btn-ghost btn-sm" onClick={() => exec('underline')} title="Garis bawah"><u>U</u></button>
            <span className="mx-1 h-5 w-px bg-line" />
            <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<h3>')}>H3</button>
            <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<p>')}>Paragraf</button>
            <button className="btn-ghost btn-sm" onClick={() => exec('insertUnorderedList')}>• Daftar</button>
            <button className="btn-ghost btn-sm" onClick={() => exec('insertOrderedList')}>1. Daftar</button>
            <span className="mx-1 h-5 w-px bg-line" />
            <button className="btn-ghost btn-sm" onClick={() => exec('justifyLeft')}>⟸</button>
            <button className="btn-ghost btn-sm" onClick={() => exec('justifyFull')}>☰</button>
            <span className="ml-auto text-[11px] text-muted-fg">Menyunting: <b>{sub?.judul || '—'}</b></span>
          </div>

          {progres === 100 && (
            <div className="mx-auto mb-6 max-w-3xl rounded-card border-kotak border-brand-blue/40 bg-brand-blue/5 p-4 text-center font-sans sm:p-6">
              <p className="text-3xl">🎉🥳🎊</p>
              <h3 className="mt-2 font-heading text-lg text-brand-dark">Selamat! Penelitian Anda sudah selesai 🎓✨</h3>
              <p className="mt-1 text-sm text-muted-fg">Semua bab sudah lengkap. Lanjut siapkan presentasi atau latihan sidang? 💪</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <Link href="/dashboard/member/ppt" className="btn-primary btn-sm">📊 Buat PPT</Link>
                <Link href="/dashboard/member/sidang" className="btn-ghost btn-sm">🎤 Buat Pertanyaan Sidang</Link>
              </div>
            </div>
          )}

          {/* Lembar A4 — struktur & kelas persis live (kertas + padding var --hw-*) */}
          <div className="">
            <div
              style={gayaHw}
              className="mx-auto w-full max-w-3xl rounded-md bg-card p-4 font-serif shadow-soft sm:p-8 lg:max-w-[21cm] lg:rounded-[2px] lg:p-0 lg:shadow-[0_0_0_1px_rgba(15,23,42,.07),0_3px_10px_rgba(15,23,42,.18)] lg:[container-type:inline-size]"
            >
            <div className="lg:pb-[var(--hw-bawah)] lg:pl-[var(--hw-kiri)] lg:pr-[var(--hw-kanan)] lg:pt-[var(--hw-atas)] lg:font-[family-name:var(--hw-font)] lg:text-[length:var(--hw-ukuran)] lg:leading-[var(--hw-spasi)]">
            {/* Halaman judul */}
            <div className="mb-10 flex aspect-[210/297] flex-col items-center justify-between gap-6 border-b border-line pb-8 pt-2 text-center">
              <div>
                <p className="text-sm font-semibold text-brand-dark">{jenisLabel}</p>
                <h1 className="mx-auto mt-4 max-w-xl font-heading text-xl uppercase leading-snug text-brand-dark">{proyek.judul}</h1>
              </div>
              <p className="mx-auto max-w-md text-sm text-brand-dark">Diajukan untuk memenuhi salah satu syarat memperoleh gelar akademik</p>
              <div className="space-y-0.5 text-sm text-brand-dark">
                <p>Disusun oleh:</p>
                <p className="font-semibold">{proyek.nama || '(Nama Mahasiswa)'}</p>
                <p>NIM. {proyek.nim || '—'}</p>
              </div>
              <div className="space-y-0.5 text-sm font-semibold uppercase text-brand-dark">
                {proyek.jurusan ? <p>{proyek.jurusan}</p> : null}
                {proyek.fak ? <p>{proyek.fak}</p> : null}
                {proyek.kampus ? <p>{proyek.kampus}</p> : null}
                <p>{proyek.tahun || new Date().getFullYear()}</p>
              </div>
            </div>

            {/* Halaman depan (Kata Pengantar, Lembar Persetujuan/Pengesahan/Pernyataan, Abstrak, Abstract) */}
            {(proyek.depan?.halaman || []).map((h) => (
              <section key={h.id} className="mb-10">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className={H2_LIVE}>{h.judul}</h2>
                  <button
                    type="button"
                    onClick={() => genBagian('depan', h.id, h.judul)}
                    disabled={sibukBagian === h.id}
                    className="btn-ghost btn-sm shrink-0"
                    title="Tulis halaman ini dengan mesin AI (prompt khusus halaman depan)"
                  >
                    {sibukBagian === h.id ? 'Menulis…' : 'Generate'}
                  </button>
                </div>
                <div
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => simpanBagian('depan', h.id, e.currentTarget.innerHTML)}
                  className="naskah-a4 rounded-md px-1 -mx-1 text-brand-dark transition-colors focus:bg-brand-blue/5 focus:outline-none"
                  dangerouslySetInnerHTML={{ __html: h.konten || '' }}
                />
              </section>
            ))}

            {/* Bab & sub-bab */}
            {proyek.bab.map((b) => (
              <div key={b.id} className="mb-10">
                <h2 className={H2_LIVE}><span className="lg:block">BAB {roman(b.nomor)}</span> <span className="lg:block">{b.judul}</span></h2>
                {b.sub.map((s) => (
                  <section key={s.id} className="group mb-8">
                    <div className="flex items-start gap-2">
                      <h3 className="flex-1 font-semibold text-brand-dark lg:font-bold">{s.judul}</h3>
                      <button
                        type="button"
                        title="Perdalam sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Isi yang sudah ada tidak diubah, hanya ditambah"
                        onClick={() => aksiSub(b, s, 'perkaya')}
                        disabled={muat === `perkaya:${s.id}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-1 font-sans text-xs font-semibold text-ai transition-opacity hover:bg-ai/10 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                      >
                        <Ikon nama="sparkles" className="size-4" /> Perkaya
                      </button>
                      <button
                        type="button"
                        title="Ringkas sub-bab ini — gratis sekali per bab, berikutnya 1 kredit. Judul, tabel, dan angka tidak diubah"
                        onClick={() => aksiSub(b, s, 'ringkas')}
                        disabled={muat === `ringkas:${s.id}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-1 font-sans text-xs font-semibold text-brand-blue transition-opacity hover:bg-brand-blue/10 focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shrink size-4" aria-hidden="true"><path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8" /><path d="M9 19.8V15m0 0H4.2M9 15l-6 6" /><path d="M15 4.2V9m0 0h4.8M15 9l6-6" /><path d="M9 4.2V9m0 0H4.2M9 9 3 3" /></svg> <span className="hidden sm:inline">Ringkas</span>
                      </button>
                      <button
                        type="button"
                        title="Penjelasan: bagian-bagian sub-bab ini dan fungsinya, dengan bahasa sederhana — gratis"
                        aria-pressed={penjelasanBuka === s.id}
                        onClick={() => mintaPenjelasan(b, s)}
                        disabled={muat === `penjelasan:${s.id}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-1 font-sans text-xs font-semibold text-emerald-700 transition-opacity hover:bg-emerald-600/10 focus-visible:opacity-100 dark:text-emerald-400 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                      >
                        <Ikon nama="graduation-cap" className="size-4" /> <span className="hidden sm:inline">Penjelasan</span>
                      </button>
                      <button
                        type="button"
                        title="Hapus sub-bab"
                        aria-label="Hapus sub-bab"
                        onClick={() => hapusSub(b, s)}
                        disabled={muat === `hapus:${s.id}`}
                        className="shrink-0 rounded p-1 text-muted transition-opacity hover:bg-red-50 hover:text-red-600 focus-visible:opacity-100 dark:hover:bg-red-400/10 dark:hover:text-red-400 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash2 size-4" aria-hidden="true"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                      </button>
                    </div>
                    {penjelasanBuka === s.id && (
                      <div className="mb-4 rounded-md border border-emerald-600/30 bg-emerald-50/70 p-3 font-sans text-[13px] leading-relaxed text-brand-dark dark:bg-emerald-950/20">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300"><Ikon nama="graduation-cap" className="size-4" /> Penjelasan sub-bab</p>
                          <button type="button" onClick={() => setPenjelasanBuka('')} aria-label="Tutup penjelasan" className="rounded px-1.5 text-xs font-semibold text-muted-fg hover:bg-black/5">✕</button>
                        </div>
                        {muat === `penjelasan:${s.id}` ? (
                          <p className="italic text-muted-fg">Menyusun penjelasan…</p>
                        ) : (
                          <div className="prose-naskah" dangerouslySetInnerHTML={{ __html: penjelasan[s.id] || s.penjelasan || '' }} />
                        )}
                      </div>
                    )}
                    {s.id === subId ? (
                      <div
                        ref={editorRef}
                        contentEditable
                        suppressContentEditableWarning
                        onClick={() => setSubId(s.id)}
                        className="naskah-a4 min-h-[120px] rounded-md px-1 -mx-1 text-brand-dark transition-colors focus:bg-brand-blue/5 focus:outline-none"
                        data-placeholder="Tulis di sini atau klik Generate untuk membuat draf…"
                      />
                    ) : (
                      <div
                        onClick={() => pilihSub(b, s)}
                        className="naskah-a4 cursor-text rounded-md px-1 -mx-1 text-brand-dark transition-colors hover:bg-brand-blue/5"
                      >
                        {s.konten ? (
                          <div dangerouslySetInnerHTML={{ __html: s.konten }} />
                        ) : (
                          <p className="italic text-muted-fg">Belum ada isi — klik untuk memilih lalu Generate.</p>
                        )}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            ))}

            {/* CTA akhir naskah — persis live */}
            <div className="mt-10 flex flex-col items-center gap-2 border-t border-line pt-6 text-center font-sans">
              <p className="text-xs text-muted-fg">Datanya salah atau hasilnya kurang tepat? Bab ini bisa ditulis ulang dari awal.</p>
              <button
                type="button"
                onClick={() => { if (window.confirm(`Tulis ulang seluruh sub-bab Bab ${bab.nomor} dari awal?`)) generateBab(); }}
                disabled={muat === 'gantibab'}
                className="btn-ghost btn-sm"
              >
                <Ikon nama="sparkles" className="size-4" /> Generate Ulang Bab Ini
              </button>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                <button type="button" onClick={tambah} className="btn-ghost btn-sm">
                  <Ikon nama="sparkles" className="size-4" /> Tambah Sub-bab
                </button>
              </div>
            </div>

            {/* Daftar Pustaka */}
            {(proyek.referensi || []).length > 0 && (
              <section className="mb-10">
                <h2 className={H2_LIVE}>Daftar Pustaka</h2>
                <p className="mx-auto mb-4 max-w-xl text-center font-sans text-[11px] leading-snug text-muted-fg">
                  Setelan referensi proyek ini: asal <b>{proyek.setelan?.asal || 'Indonesia + Internasional'}</b> · sumber <b>{proyek.setelan?.sumber || 'Umum'}</b>. Indeks Sinta/Scopus dan batas tahun berlaku untuk artikel jurnal; buku teori &amp; metodologi tidak diindeks.
                </p>
                <ol className="space-y-3">
                  {proyek.referensi.map((r) => (
                    <li key={r.n} className="text-sm leading-relaxed text-brand-dark">
                      <span className="font-semibold">{r.penulis}</span> ({r.tahun}). {r.judul}.
                      {' '}<span className="italic">{r.sumber}</span>
                      {r.doi ? <> <a href={r.doi} target="_blank" rel="noopener noreferrer" className="ml-1 inline-flex items-center gap-1 font-sans text-xs font-semibold text-brand-blue hover:underline"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link size-3"><path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /></svg>DOI</a></> : null}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Lampiran */}
            {(proyek.lampiran?.sub || []).length > 0 && (
              <section className="mb-10">
                <h2 className={H2_LIVE}>Lampiran</h2>
                {proyek.lampiran.sub.map((s) => (
                  <div key={s.id} className="mb-8">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="flex-1 font-semibold text-brand-dark lg:font-bold">{s.judul}</h3>
                      <button
                        type="button"
                        onClick={() => genBagian('lampiran', s.id, s.judul)}
                        disabled={sibukBagian === s.id}
                        className="btn-ghost btn-sm shrink-0"
                        title="Tulis lampiran ini dengan mesin AI (kisi-kisi/kuesioner dalam tabel)"
                      >
                        {sibukBagian === s.id ? 'Menulis…' : 'Generate'}
                      </button>
                    </div>
                    <div
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) => simpanBagian('lampiran', s.id, e.currentTarget.innerHTML)}
                      className="naskah-a4 rounded-md px-1 -mx-1 text-brand-dark transition-colors focus:bg-brand-blue/5 focus:outline-none"
                      dangerouslySetInnerHTML={{ __html: s.konten || '' }}
                    />
                  </div>
                ))}
              </section>
            )}

            {/* Lab Revisi Skripsi — persis live */}
            <button
              type="button"
              onClick={() => { setModal('tinjau'); setTabTinjau('revisi'); }}
              className="mt-8 flex w-full items-center gap-3 rounded-md border border-ai/40 bg-ai/5 p-4 text-left font-sans transition-colors hover:bg-ai/10"
            >
              <Ikon nama="flask-conical" className="size-5 shrink-0 text-ai" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-brand-dark">Lab Revisi Skripsi</p>
                <p className="text-xs text-muted-fg">Revisi isi tiap sub-bab atau format penulisan langsung di sini — dokumen otomatis ter-update.</p>
              </div>
              <Ikon nama="arrow-right" className="size-4 shrink-0 text-ai" />
            </button>
            </div>
            </div>
          </div>

        </div>
      </div>

      {/* ===== Modal: Tinjau / Pustaka / Revisi / Lampiran ===== */}
      {modal === 'tinjau' && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" onClick={() => setModal('')}>
          <div className="card w-full max-w-lg p-5" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex flex-wrap gap-1">
              {[['tinjau', 'Tinjau Hasil'], ['pustaka', `Pustaka (${jumlahPustaka})`], ['revisi', `Revisi (${revisi.length})`], ['lampiran', 'Lampiran']].map(([id, label]) => (
                <button key={id} onClick={() => setTabTinjau(id)} className={`btn-sm ${tabTinjau === id ? 'btn-dark' : 'btn-ghost'}`}>{label}</button>
              ))}
            </div>

            {tabTinjau === 'tinjau' && (
              <div>
                <div className="flex flex-wrap gap-1">
                  {proyek.bab.map((b) => (
                    <button key={b.id} onClick={() => setTabBab(b.nomor)} className={`rounded-md px-2 py-0.5 text-[11px] ${String(tabBab) === String(b.nomor) ? 'bg-brand-blue text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>BAB {b.nomor}</button>
                  ))}
                </div>
                <p className="mt-2 text-xs font-semibold">BAB {babAktif?.nomor} — {babAktif?.judul}</p>
                <ul className="mt-1 space-y-1">
                  {babAktif?.sub.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-2 text-[11px]">
                      <button onClick={() => { setSubId(s.id); setModal(''); }} className="truncate text-left hover:text-brand-blue">{s.judul}</button>
                      <span className={`${STATUS[s.status]?.cls || 'badge-gray'} shrink-0`}>{STATUS[s.status]?.label || s.status}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-[11px] text-muted-fg">Total {diterima}/{totalSub.length} sub-bab diterima.</p>
              </div>
            )}

            {tabTinjau === 'pustaka' && (
              <div className="text-xs">
                <p className="font-semibold">Daftar Pustaka ({jumlahPustaka})</p>
                {(proyek.referensi || []).length > 0 && (
                  <ol className="mt-1 max-h-64 list-decimal space-y-1 overflow-y-auto scroll-thin pl-4">
                    {proyek.referensi.map((r) => (
                      <li key={r.n} className="leading-snug">
                        {r.penulis} ({r.tahun}). {r.judul}. <span className="italic">{r.sumber}</span>
                        {r.doi ? <> <a href={r.doi} target="_blank" rel="noreferrer" className="text-brand-blue break-all">{r.doi}</a></> : null}
                      </li>
                    ))}
                  </ol>
                )}
                <p className="mt-1 text-[11px] text-muted-fg">Sitasi terdeteksi otomatis dari seluruh naskah. Buka <Link href="/dashboard/member/citation" className="text-brand-blue">Tambah Sitasi</Link> untuk menambah sumber, atau <Link href="/dashboard/member/verifikasi-referensi" className="text-brand-blue">Verifikasi Referensi</Link> untuk mengecek keabsahannya.</p>
              </div>
            )}

            {tabTinjau === 'revisi' && (
              <div className="text-xs">
                <p className="font-semibold">Lab Revisi</p>
                {revisi.length ? (
                  <ul className="mt-1 space-y-1">
                    {revisi.map((s) => (
                      <li key={s.id}><button onClick={() => { setSubId(s.id); setModal(''); }} className="text-left text-brand-blue hover:underline">{s.judul}</button></li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-[11px] text-muted-fg">Belum ada sub-bab berstatus revisi. Gunakan Perkaya/Ringkas atau buka <Link href="/dashboard/member/revisi" className="text-brand-blue">Lab Revisi</Link>.</p>
                )}
              </div>
            )}

            {tabTinjau === 'lampiran' && (
              <div className="space-y-2 text-xs">
                <p className="font-semibold">Lampiran Naskah</p>
                <p className="text-[11px] text-muted-fg">Pilih bagian lampiran yang dibuat otomatis. Lampiran dikenai 1 kredit sekali per proyek.</p>
                <label className="flex items-center gap-2"><input type="checkbox" checked={!!lampiran.kisi} onChange={(e) => setLampiran({ ...lampiran, kisi: e.target.checked })} /> Kisi-Kisi Penelitian</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={!!lampiran.kuesioner} onChange={(e) => setLampiran({ ...lampiran, kuesioner: e.target.checked })} /> Pernyataan Kuisioner</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={!!lampiran.dokumentasi} onChange={(e) => setLampiran({ ...lampiran, dokumentasi: e.target.checked })} /> Dokumentasi Penelitian</label>
                <div>
                  <label className="label text-[11px]">Tambah foto (maks 30)</label>
                  <input type="file" accept="image/*" multiple onChange={gantiFoto} className="block w-full text-[11px]" />
                  <p className="mt-1 text-[11px] text-muted-fg">{(lampiran.foto?.length || 0)}/30 foto</p>
                </div>
                <button className="btn-primary btn-sm w-full" onClick={() => { setLampiran({ ...lampiran, gen: true }); toast('Lampiran digenerate (−1 kredit).', 'ok'); }}>Generate Lampiran</button>
                {lampiran.gen && <p className="text-emerald-600">✓ Lampiran siap ditambahkan di akhir naskah.</p>}
              </div>
            )}

            <button className="btn-ghost btn-sm mt-4 w-full" onClick={() => setModal('')}>Tutup</button>
          </div>
        </div>
      )}

      {/* ===== Modal: Setelan Naskah ===== */}
      {modal === 'setelan' && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" onClick={() => setModal('')}>
          <div className="card w-full max-w-lg p-5" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 font-heading text-base text-brand-dark">Setelan Naskah</p>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="label text-[11px]">Font</label>
                <select className="field" value={setelan.font || 'Times New Roman 12'} onChange={(e) => setSetelan({ ...setelan, font: e.target.value })}>
                  {['Times New Roman 12', 'Arial 11', 'Calibri 11', 'Bookman Old Style 12'].map((f) => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-[11px]">Spasi</label>
                <select className="field" value={setelan.spasi || 1.5} onChange={(e) => setSetelan({ ...setelan, spasi: Number(e.target.value) })}>
                  <option value={1}>1.0</option><option value={1.5}>1.5</option><option value={2}>2.0</option>
                </select>
              </div>
              <div>
                <label className="label text-[11px]">Kertas</label>
                <select className="field" value={setelan.kertas || 'A4'} onChange={(e) => setSetelan({ ...setelan, kertas: e.target.value })}>
                  {['A4', 'Letter', 'Legal', 'A5'].map((k) => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-[11px]">Margin</label>
                <select className="field" value={setelan.margin || '4-3-3-3 cm'} onChange={(e) => setSetelan({ ...setelan, margin: e.target.value })}>
                  <option>4-3-3-3 cm</option><option>4-4-3-3 cm</option><option>2,5 cm semua</option>
                </select>
              </div>
              <div>
                <label className="label text-[11px]">Gaya sitasi</label>
                <select className="field" value={setelan.sitasi || 'APA 7'} onChange={(e) => setSetelan({ ...setelan, sitasi: e.target.value })}>
                  {['APA 7', 'IEEE', 'MLA 9', 'Chicago', 'Vancouver'].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-[11px]">Penomoran</label>
                <select className="field" value={setelan.penomoran || 'angka'} onChange={(e) => setSetelan({ ...setelan, penomoran: e.target.value })}>
                  {PENOMORAN.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-2">
              <label className="label text-[11px]">Studi terdahulu</label>
              <select className="field" value={setelan.barisStudi || 10} onChange={(e) => setSetelan({ ...setelan, barisStudi: Number(e.target.value) })}>
                {STUDI.map((n) => <option key={n} value={n}>{studiLabel(n)}</option>)}
              </select>
            </div>
            <label className="mt-2 flex items-center gap-2 text-[11px]"><input type="checkbox" checked={!!setelan.modeWord} onChange={(e) => setSetelan({ ...setelan, modeWord: e.target.checked })} /> Mode Word (rapi otomatis)</label>
            <label className="mt-1 flex items-center gap-2 text-[11px]"><input type="checkbox" checked={!!setelan.mendeley} onChange={(e) => setSetelan({ ...setelan, mendeley: e.target.checked })} /> Sinkron Mendeley</label>
            <label className="mt-1 flex items-center gap-2 text-[11px]"><input type="checkbox" checked={!!setelan.logoKampus} onChange={(e) => setSetelan({ ...setelan, logoKampus: e.target.checked })} /> Logo kampus di halaman judul</label>
            <div className="mt-4 flex gap-2">
              <button className="btn-primary btn-sm flex-1" onClick={async () => { await simpanSetelan(); setModal(''); }}>Simpan setelan</button>
              <button className="btn-ghost btn-sm" onClick={() => setModal('')}>Batal</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal: Sesuaikan Skripsi ===== */}
      {modal === 'sesuaikan' && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" onClick={() => setModal('')}>
          <div className="card w-full max-w-md p-5" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 font-heading text-base text-brand-dark">Sesuaikan Skripsi</p>
            <p className="text-[11px] text-muted-fg">Rapikan tujuan, hipotesis, kerangka konsep &amp; Bab III agar sesuai rumusan masalah terbaru.</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <label className="label text-[11px]">Jumlah rumusan masalah</label>
                <input type="number" min="1" max="6" defaultValue="2" className="field" />
              </div>
              <div>
                <label className="label text-[11px]">Jumlah referensi</label>
                <input type="number" min="10" max="100" defaultValue="25" className="field" />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button className="btn-primary btn-sm flex-1" onClick={() => { toast('Naskah disesuaikan.', 'ok'); setModal(''); }}>Sesuaikan sekarang</button>
              <button className="btn-ghost btn-sm" onClick={() => setModal('')}>Batal</button>
            </div>
          </div>
        </div>
      )}

      {/* ===== Modal disclaimer DRAFT AWAL ===== */}
      {!disclaimerOk && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-black/50 p-4">
          <div className="card w-full max-w-lg p-6">
            <p className="text-lg font-bold text-amber-600">DRAFT AWAL — wajib diperiksa</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Hasil ini adalah <strong>draft awal</strong> yang dibuat AI. Anda wajib mendalami, mengkritisi, memverifikasi fakta/data/referensi, dan merevisi secara menyeluruh sebelum digunakan.
            </p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Sejalan dengan <strong>Permendiknas No. 17 Tahun 2010</strong> tentang Pencegahan dan Penanggulangan Plagiat di Perguruan Tinggi. Tanggung jawab atas karya akhir sepenuhnya berada pada Anda.
            </p>
            <button className="btn-primary btn-sm mt-5 w-full" onClick={tutupDisclaimer}>Saya mengerti</button>
          </div>
        </div>
      )}
    </div>
  );
}
