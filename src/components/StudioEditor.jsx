'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { generateSubbabAction } from '@/server/actions/judul';
import {
  simpanKontenSubbabAction, ubahStatusSubbabAction, tambahSubbabAction,
  simpanSetelanNaskahAction, generateBabAction, aksiNaskahAction,
} from '@/server/actions/proyek';
import { toast } from '@/components/Toaster';
import { picuGerbangLangganan } from '@/components/GerbangLangganan';

const STATUS = {
  kosong: { label: 'Kosong', cls: 'badge-gray' },
  draf: { label: 'Draf', cls: 'badge-blue' },
  diterima: { label: 'Diterima', cls: 'badge-green' },
  revisi: { label: 'Revisi', cls: 'badge-gold' },
};

const PENOMORAN = ['1.1 / 1.1.1', 'A. / 1. / a.', '1.1 / 1.1.1 / a.', 'Tanpa nomor'];
const STUDI = [3, 5, 8, 10, 15, 20, 25, 30, 35, 40, 45, 50];

export default function StudioEditor({ proyek }) {
  const router = useRouter();
  const awal = proyek.bab?.[0]?.sub?.[0]?.id || '';
  const [subId, setSubId] = useState(awal);
  const [arahan, setArahan] = useState('');
  const [muat, setMuat] = useState('');
  const [setelan, setSetelan] = useState(proyek.setelan || {});
  const [toolsPanel, setToolsPanel] = useState('tinjau'); // tinjau | pustaka | revisi | setelan
  const [tabBab, setTabBab] = useState(1);
  const [antre, setAntre] = useState(null); // { persen, teks }
  const [lampiran, setLampiran] = useState(() => proyek.lampiran || { kisi: false, kuesioner: false, dokumentasi: false, foto: [] });
  const [disclaimerOk, setDisclaimerOk] = useState(false);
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
  const jumlahKata = sub?.konten ? String(sub.konten).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length : 0;
  const revisi = totalSub.filter((s) => s.status === 'revisi');
  const babAktif = proyek.bab.find((b) => String(b.nomor) === String(tabBab)) || proyek.bab[0];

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

  return (
    <div className="space-y-4">
      {/* Header proyek */}
      <div className="card card-pad">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="badge-blue">{String(proyek.jenis || 'Skripsi').toUpperCase()}</span>
            <h1 className="h-title mt-2 text-lg leading-7">{proyek.judul}</h1>
            <p className="muted mt-1 text-xs">{proyek.jenjang} · {proyek.jurusan} · {proyek.kampus}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold">{babSelesai} dari {proyek.bab.length} Bab</p>
            <p className="muted text-xs">{progres}% selesai</p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Link href={`/dashboard/member/word?id=${proyek.id}`} className="btn-ghost btn-sm">Mode Word</Link>
          <a href={`/api/studio/${proyek.id}/docx`} className="btn-ghost btn-sm">⬇ Unduh Word</a>
          <Link href="/dashboard/member/impor" className="btn-ghost btn-sm">Mendeley</Link>
          <Link href="/dashboard/member/citation" className="btn-ghost btn-sm">Tambah Sitasi (gratis)</Link>
          <Link href="/dashboard/member/verifikasi-referensi" className="btn-ghost btn-sm">Cek Sitasi</Link>
          <Link href="/dashboard/member/turnitin" className="btn-ghost btn-sm">Cek Plagiasi</Link>
          <Link href="/dashboard/member/ppt" className="btn-ghost btn-sm">Tinjau PPT</Link>
          <Link href="/dashboard/member/revisi" className="btn-ghost btn-sm">Lab Revisi</Link>
          <Link href={`/dashboard/member/studio/${proyek.id}`} className="btn-ghost btn-sm">Unggah Artikel</Link>
          <Link href="/dashboard/member/sidang" className="btn-ghost btn-sm">Prediksi Soal Sidang</Link>
        </div>
      </div>

      {/* Antrean generate */}
      {antre && (
        <div className="card card-pad border-brand-blue/40">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-light text-brand-blue dark:bg-slate-800">⏳</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{antre.teks}</p>
              <div className="mt-1 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-1.5 rounded-full bg-brand-blue transition-all" style={{ width: `${antre.persen}%` }} />
              </div>
            </div>
            <span className="text-sm font-bold text-brand-blue">{antre.persen}%</span>
          </div>
          <p className="muted mt-2 text-[11px] leading-5">⏳ Tunggu beberapa menit, jangan tutup tab ini sampai proses selesai. Bab yang panjang (mis. Bab II) biasanya 5–10 menit. Jangan diulang — mengulang membuat prosesmu mulai lagi dari belakang antrean.</p>
        </div>
      )}

      {/* Banner selesai */}
      {progres === 100 && (
        <div className="card card-pad border-brand-blue/40 bg-brand-light dark:bg-slate-800">
          <p className="text-sm font-semibold">🎉 Selamat! Penelitian Anda sudah selesai.</p>
          <p className="muted mt-1 text-xs">Semua bab sudah lengkap. Lanjut siapkan presentasi atau latihan sidang?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/dashboard/member/ppt" className="btn-primary btn-sm">Buat PPT</Link>
            <Link href="/dashboard/member/sidang" className="btn-dark btn-sm">Buat Pertanyaan Sidang</Link>
          </div>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[250px_minmax(0,1fr)_290px]">
        {/* Struktur naskah */}
        <aside className="card h-fit p-3">
          <p className="px-1 pb-2 text-xs font-semibold uppercase tracking-wide text-brand-blue">Struktur naskah</p>
          <ul className="mb-3 flex flex-wrap gap-1 px-1">
            {proyek.bab.map((b) => (
              <li key={b.id}>
                <button
                  onClick={() => { setTabBab(b.nomor); setSubId(b.sub[0]?.id || subId); setToolsPanel('tinjau'); }}
                  className={`rounded-md px-2 py-0.5 text-[11px] ${String(bab?.nomor) === String(b.nomor) ? 'bg-brand-blue text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}
                >BAB {b.nomor}</button>
              </li>
            ))}
            <li><span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Lampiran</span></li>
            <li><span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Pustaka ({sitasi})</span></li>
          </ul>
          <div className="mb-2 flex items-center gap-2 px-1">
            <div className="h-1.5 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
              <div className="h-1.5 rounded-full bg-brand-blue" style={{ width: `${progres}%` }} />
            </div>
            <span className="muted text-[11px]">{progres}%</span>
          </div>
          <div className="max-h-[560px] space-y-3 overflow-auto scroll-thin">
            {proyek.bab.map((b) => (
              <div key={b.id}>
                <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-slate-500">Bab {b.nomor} · {b.judul}</p>
                <ul className="mt-1 space-y-0.5">
                  {b.sub.map((s) => (
                    <li key={s.id}>
                      <button
                        onClick={() => { setSubId(s.id); setTabBab(b.nomor); }}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left text-xs ${s.id === subId ? 'bg-brand-light font-semibold text-brand-blue dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
                      >
                        <span className="truncate">{s.judul}</span>
                        <span className={`${STATUS[s.status]?.cls || 'badge-gray'} shrink-0`}>{STATUS[s.status]?.label || s.status}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </aside>

        {/* Editor */}
        <section className="min-w-0">
          <div className="card p-0">
            <div className="flex flex-wrap items-center gap-1 border-b border-line p-2">
              <button className="btn-ghost btn-sm" onClick={() => exec('bold')}><strong>B</strong></button>
              <button className="btn-ghost btn-sm" onClick={() => exec('italic')}><em>I</em></button>
              <button className="btn-ghost btn-sm" onClick={() => exec('underline')}><u>U</u></button>
              <span className="mx-1 h-5 w-px bg-line" />
              <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<h3>')}>H3</button>
              <button className="btn-ghost btn-sm" onClick={() => exec('formatBlock', '<p>')}>Paragraf</button>
              <button className="btn-ghost btn-sm" onClick={() => exec('insertUnorderedList')}>• Daftar</button>
              <button className="btn-ghost btn-sm" onClick={() => exec('insertOrderedList')}>1. Daftar</button>
              <span className="mx-1 h-5 w-px bg-line" />
              <button className="btn-ghost btn-sm" onClick={() => exec('justifyLeft')}>⟸</button>
              <button className="btn-ghost btn-sm" onClick={() => exec('justifyFull')}>☰</button>
              <span className="ml-auto flex gap-1">
                <button className="btn-ghost btn-sm" onClick={() => aksiNaskah('perkaya')} disabled={muat === 'perkaya'}>✨ Perkaya</button>
                <button className="btn-ghost btn-sm" onClick={() => aksiNaskah('ringkas')} disabled={muat === 'ringkas'}>✂ Ringkas</button>
              </span>
            </div>
            <div className="border-b border-line px-4 pt-3 pb-1">
              <p className="text-xs font-semibold text-slate-500">BAB {bab?.nomor} — {bab?.judul}</p>
              <h2 className="h-title text-base">{sub?.judul || 'Pilih sub-bab'}</h2>
            </div>
            <div
              ref={editorRef}
              contentEditable
              suppressContentEditableWarning
              className="prose-naskah min-h-[460px] max-w-none p-5 outline-none"
              data-placeholder="Tulis di sini atau klik Generate untuk membuat draf…"
            />
            <div className="border-t border-line p-3">
              <label className="label">Arahan tambahan untuk AI (opsional)</label>
              <input className="field" value={arahan} onChange={(e) => setArahan(e.target.value)} placeholder="mis. tekankan teori motivasi kerja dan tambahkan 3 sitasi" />
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn-primary btn-sm" onClick={generate} disabled={muat === 'generate'}>
                  {muat === 'generate' ? 'Membuat…' : `✨ Generate (−${sub?.kredit || 6} kredit)`}
                </button>
                <button className="btn-ghost btn-sm" onClick={generateBab} disabled={muat === 'gantibab'}>
                  {muat === 'gantibab' ? 'Memproses…' : '⟳ Generate Ulang Bab Ini'}
                </button>
                <button className="btn-dark btn-sm" onClick={simpan} disabled={muat === 'simpan'}>{muat === 'simpan' ? 'Menyimpan…' : '💾 Simpan'}</button>
                <button className="btn-ghost btn-sm" onClick={terima} disabled={muat === 'terima'}>✓ Tandai diterima</button>
                <button className="btn-ghost btn-sm" onClick={tambah}>+ Tambah Sub-bab</button>
                <span className="ml-auto self-center text-xs">{jumlahKata} kata</span>
              </div>
            </div>
          </div>
          <p className="muted mt-2 text-[11px] leading-5">
            Disclaimer: Hasil ini adalah DRAFT AWAL yang dibuat AI. Anda wajib mendalami, mengkritisi, memverifikasi fakta/data/referensi, dan merevisi secara menyeluruh. Tanggung jawab atas karya akhir sepenuhnya berada pada Anda — sejalan dengan Permendiknas No. 17 Tahun 2010 tentang Pencegahan dan Penanggulangan Plagiat di Perguruan Tinggi.
          </p>
        </section>

        {/* Panel alat */}
        <aside className="space-y-3">
          <div className="card p-3">
            <div className="mb-2 grid grid-cols-2 gap-1">
              {[['tinjau', 'Tinjau Hasil'], ['pustaka', `Pustaka (${sitasi})`], ['revisi', `Revisi (${revisi.length})`], ['setelan', 'Setelan'], ['lampiran', 'Lampiran']].map(([id, label]) => (
                <button key={id} onClick={() => setToolsPanel(id)} className={`btn-sm ${toolsPanel === id ? 'btn-dark' : 'btn-ghost'}`}>{label}</button>
              ))}
            </div>

            {toolsPanel === 'tinjau' && (
              <div>
                <div className="flex flex-wrap gap-1">
                  {proyek.bab.map((b) => (
                    <button key={b.id} onClick={() => setTabBab(b.nomor)} className={`rounded-md px-2 py-0.5 text-[11px] ${String(tabBab) === String(b.nomor) ? 'bg-brand-blue text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>BAB {b.nomor}</button>
                  ))}
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Pustaka ({sitasi})</span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">Revisi</span>
                </div>
                <p className="mt-2 text-xs font-semibold">BAB {babAktif?.nomor} — {babAktif?.judul}</p>
                <ul className="mt-1 space-y-1">
                  {babAktif?.sub.map((s) => (
                    <li key={s.id} className="flex items-center justify-between gap-2 text-[11px]">
                      <button onClick={() => setSubId(s.id)} className="truncate text-left hover:text-brand-blue">{s.judul}</button>
                      <span className={`${STATUS[s.status]?.cls || 'badge-gray'} shrink-0`}>{STATUS[s.status]?.label || s.status}</span>
                    </li>
                  ))}
                </ul>
                <p className="muted mt-3 text-[11px]">Total {diterima}/{totalSub.length} sub-bab diterima.</p>
              </div>
            )}

            {toolsPanel === 'pustaka' && (
              <div className="text-xs">
                <p className="font-semibold">Daftar Pustaka ({sitasi})</p>
                <p className="muted mt-1 text-[11px]">Sitasi terdeteksi otomatis dari seluruh naskah. Buka <Link href="/dashboard/member/citation" className="text-brand-blue">Tambah Sitasi</Link> untuk menambah sumber, atau <Link href="/dashboard/member/verifikasi-referensi" className="text-brand-blue">Verifikasi Referensi</Link> untuk mengecek keabsahannya.</p>
              </div>
            )}

            {toolsPanel === 'revisi' && (
              <div className="text-xs">
                <p className="font-semibold">Lab Revisi</p>
                {revisi.length ? (
                  <ul className="mt-1 space-y-1">
                    {revisi.map((s) => (
                      <li key={s.id}><button onClick={() => setSubId(s.id)} className="text-left text-brand-blue hover:underline">{s.judul}</button></li>
                    ))}
                  </ul>
                ) : (
                  <p className="muted mt-1 text-[11px]">Belum ada sub-bab berstatus revisi. Gunakan Perkaya/Ringkas atau buka <Link href="/dashboard/member/revisi" className="text-brand-blue">Lab Revisi</Link>.</p>
                )}
              </div>
            )}

            {toolsPanel === 'setelan' && (
              <div className="space-y-2">
                <p className="text-xs font-semibold">Setelan Naskah</p>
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
                    <select className="field" value={setelan.penomoran || PENOMORAN[0]} onChange={(e) => setSetelan({ ...setelan, penomoran: e.target.value })}>
                      {PENOMORAN.map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label text-[11px]">Studi terdahulu</label>
                  <select className="field" value={setelan.barisStudi || 10} onChange={(e) => setSetelan({ ...setelan, barisStudi: Number(e.target.value) })}>
                    {STUDI.map((n) => <option key={n} value={n}>Studi terdahulu: {n}{n === 10 ? ' (bawaan)' : ''}</option>)}
                  </select>
                </div>
                <label className="flex items-center gap-2 text-[11px]">
                  <input type="checkbox" checked={!!setelan.modeWord} onChange={(e) => setSetelan({ ...setelan, modeWord: e.target.checked })} />
                  Mode Word (rapi otomatis)
                </label>
                <label className="flex items-center gap-2 text-[11px]">
                  <input type="checkbox" checked={!!setelan.mendeley} onChange={(e) => setSetelan({ ...setelan, mendeley: e.target.checked })} />
                  Sinkron Mendeley
                </label>
                <label className="flex items-center gap-2 text-[11px]">
                  <input type="checkbox" checked={!!setelan.logoKampus} onChange={(e) => setSetelan({ ...setelan, logoKampus: e.target.checked })} />
                  Logo kampus di halaman judul
                </label>
                <button className="btn-primary btn-sm w-full" onClick={simpanSetelan}>Simpan setelan</button>
              </div>
            )}

            {toolsPanel === 'lampiran' && (
              <div className="space-y-2 text-xs">
                <p className="font-semibold">Lampiran Naskah</p>
                <p className="muted text-[11px]">Pilih bagian lampiran yang dibuat otomatis. Lampiran dikenai 1 kredit sekali per proyek.</p>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!lampiran.kisi} onChange={(e) => setLampiran({ ...lampiran, kisi: e.target.checked })} />
                  Kisi-Kisi Penelitian
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!lampiran.kuesioner} onChange={(e) => setLampiran({ ...lampiran, kuesioner: e.target.checked })} />
                  Pernyataan Kuisioner
                </label>
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={!!lampiran.dokumentasi} onChange={(e) => setLampiran({ ...lampiran, dokumentasi: e.target.checked })} />
                  Dokumentasi Penelitian
                </label>
                <div>
                  <label className="label text-[11px]">Tambah foto (maks 30)</label>
                  <input type="file" accept="image/*" multiple onChange={gantiFoto} className="block w-full text-[11px] file:mr-2 file:rounded-lg file:border-0 file:bg-brand-light file:px-2 file:py-1.5 file:text-[11px] file:font-semibold file:text-brand-blue" />
                  <p className="muted mt-1 text-[11px]">{(lampiran.foto?.length || 0)}/30 foto</p>
                </div>
                <button className="btn-ghost btn-sm w-full" onClick={() => toast('Foto dimasukkan ke lampiran.', 'ok')}>Masukkan ke lampiran</button>
                <button className="btn-primary btn-sm w-full" onClick={() => { setLampiran({ ...lampiran, gen: true }); toast('Lampiran digenerate (−1 kredit).', 'ok'); }}>Generate Lampiran</button>
                {lampiran.gen && <p className="text-emerald-600">✓ Lampiran siap ditambahkan di akhir naskah.</p>}
              </div>
            )}
          </div>

          <div className="card p-3 text-xs">
            <p className="font-semibold">Uji Pipeline</p>
            <p className="muted mt-1 text-[11px]">Judul: {proyek.judul}</p>
            <ul className="muted mt-1 space-y-0.5 text-[11px]">
              <li>Kredit terpakai: {proyek.kreditTerpakai || 0}</li>
              <li>Diperbarui: {new Date(proyek.diperbarui).toLocaleDateString('id-ID')}</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Modal disclaimer DRAFT AWAL (persis live) */}
      {!disclaimerOk && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4">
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
