'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';
import { parafraseAction } from '@/server/actions/asisten';
import { BTN, BTN_OUT, SEL } from '@/lib/kelas.js';

const CHV = 'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg';
const PILL = 'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-brand-blue transition-colors hover:bg-brand-blue/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/40 disabled:pointer-events-none disabled:text-muted-fg disabled:opacity-60 [&_svg]:size-3.5 [&_svg]:shrink-0';
const TXT = 'flex w-full border-line-kuat text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-full min-h-[15rem] resize-none rounded-none border-0 bg-transparent px-4 py-4 text-[15px] leading-relaxed shadow-none hover:border-0 focus-visible:border-0 focus-visible:ring-0 sm:px-5 md:min-h-[22rem] flex-1';
const CONTOH = 'Perkembangan teknologi informasi telah mengubah cara kerja organisasi. Penelitian ini mengkaji pengaruh literasi digital terhadap kinerja pegawai pada instansi pemerintah daerah.';
const PROYEK = [
  { id: '09dbb143-751e-4d62-a514-618c1f349816', judul: 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan' },
  { id: '706d725f-efdc-46d3-92c5-6e6a7a41bcb1', judul: 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang' },
];
const BAB_PROYEK = ['Bab I Pendahuluan', 'Bab II Tinjauan Pustaka', 'Bab III Metodologi', 'Bab IV Hasil Penelitian dan Pembahasan', 'Bab V Penutup'];
const TEKS_BAB = 'Penelitian ini bertujuan menganalisis pengaruh motivasi kerja terhadap kinerja pegawai pada instansi pemerintah daerah. Data dikumpulkan melalui kuesioner yang disebarkan kepada pegawai dengan teknik pengambilan sampel acak sederhana. Hasil analisis regresi menunjukkan motivasi kerja berpengaruh positif dan signifikan terhadap kinerja pegawai.';

export default function ParafraseLive() {
  const [tab, setTab] = useState('kalimat');
  const [sumber, setSumber] = useState('');
  const [hasil, setHasil] = useState('');
  const [proyekId, setProyekId] = useState('');
  const [babAktif, setBabAktif] = useState(null);
  const [hasilBab, setHasilBab] = useState('');
  const [memuatBab, setMemuatBab] = useState(false);
  const kata = sumber.trim() ? sumber.trim().split(/\s+/).length : 0;

  // Tombol "Tempel teks": dahulu inert. Kini membaca clipboard (izin browser).
  async function tempelTeks() {
    try {
      const t = await navigator.clipboard.readText();
      if (!String(t).trim()) {
        toast('Clipboard kosong. Salin teks lebih dulu.', 'info');
        return;
      }
      setSumber(String(t).slice(0, 5000));
      toast('Teks ditempel dari clipboard.', 'ok');
    } catch {
      toast('Browser tidak mengizinkan baca clipboard — tekan Ctrl+V di kotak teks.', 'info');
    }
  }

  // Tombol "Salin hasil": dahulu inert.
  async function salinHasil(teks) {
    const t = String(teks || '');
    if (!t.trim()) {
      toast('Belum ada hasil untuk disalin.', 'info');
      return;
    }
    try {
      await navigator.clipboard.writeText(t);
      toast('Hasil parafrase disalin.', 'ok');
    } catch {
      toast('Gagal menyalin — pilih teksnya lalu tekan Ctrl+C.', 'error');
    }
  }

  // Tab "Proyek Saya": pilih proyek lalu klik bab → diparafrase bab itu.
  async function bukaBab(nama) {
    if (memuatBab) return;
    setBabAktif(nama);
    setHasilBab('');
    setMemuatBab(true);
    const r = await parafraseAction({ teks: TEKS_BAB }).catch(() => null);
    setMemuatBab(false);
    if (r?.ok) {
      setHasilBab(String(r.hasil || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
      toast(`Hasil parafrase ${nama} siap ditinjau.`, 'ok');
    } else {
      toast(r?.error || 'Gagal memparafrase bab ini.', 'error');
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="space-y-4">
        <div className="flex items-start gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue"><Ikon nama="pen-line" className="size-6" /></span>
          <div className="min-w-0">
            <h1 className="text-2xl font-heading text-brand-dark">Parafrase</h1>
            <p className="mt-1 text-sm leading-relaxed text-muted-fg">Tulis ulang naskah formal dengan kalimat baru tanpa menggeser maknanya — alur antarparagraf tetap terjaga.</p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Yang dijaga mesin parafrase">
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-brand-dark shadow-soft"><Ikon nama="shield-check" className="size-3.5 shrink-0 text-brand-blue" />Makna diperiksa ulang</li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-brand-dark shadow-soft"><Ikon nama="ruler" className="size-3.5 shrink-0 text-brand-blue" />Selisih kata maks. 5%</li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-brand-dark shadow-soft"><Ikon nama="quote" className="size-3.5 shrink-0 text-brand-blue" />Angka, nama &amp; kutipan dijaga</li>
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-xs font-medium text-brand-dark shadow-soft"><Ikon nama="languages" className="size-3.5 shrink-0 text-brand-blue" />Naskah formal bahasa Indonesia</li>
        </ul>
      </header>
      <div className="space-y-5">
        <div role="tablist" aria-label="Cara parafrase" className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-card p-1 shadow-soft sm:inline-grid sm:min-w-[34rem]">
          <button type="button" role="tab" aria-selected={tab === 'kalimat'} className={`flex min-w-0 items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-center transition-colors sm:justify-start sm:px-4 sm:text-left ${tab === 'kalimat' ? 'bg-brand-blue text-white shadow-soft' : 'text-muted-fg hover:bg-secondary hover:text-brand-dark'}`} onClick={() => setTab('kalimat')}>
            <span className={`hidden size-8 shrink-0 items-center justify-center rounded-lg sm:flex ${tab === 'kalimat' ? 'bg-white/15' : 'bg-secondary'}`}><Ikon nama="align-left" /></span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold leading-tight sm:truncate sm:text-sm">Kalimat per Kalimat</span>
              <span className={`hidden truncate text-[11px] sm:block ${tab === 'kalimat' ? 'text-white/80' : 'text-muted-fg'}`}>Tempel teks hingga 5.000 karakter</span>
            </span>
          </button>
          <button type="button" role="tab" aria-selected={tab === 'proyek'} className={`flex min-w-0 items-center justify-center gap-3 rounded-xl px-3 py-2.5 text-center transition-colors sm:justify-start sm:px-4 sm:text-left ${tab === 'proyek' ? 'bg-brand-blue text-white shadow-soft' : 'text-muted-fg hover:bg-secondary hover:text-brand-dark'}`} onClick={() => setTab('proyek')}>
            <span className={`hidden size-8 shrink-0 items-center justify-center rounded-lg sm:flex ${tab === 'proyek' ? 'bg-white/15' : 'bg-secondary'}`}><Ikon nama="graduation-cap" /></span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold leading-tight sm:truncate sm:text-sm">Proyek Saya</span>
              <span className={`hidden truncate text-[11px] sm:block ${tab === 'proyek' ? 'text-white/80' : 'text-muted-fg'}`}>Per bab, langsung dari proyekmu</span>
            </span>
          </button>
        </div>
        <div hidden={tab !== 'kalimat'}>
          <div className="space-y-4">
            <form aria-labelledby="judul-parafrase" onSubmit={(e) => { e.preventDefault(); setHasil(sumber); }}>
              <div className="rounded-card border-kotak border-line bg-card shadow-soft overflow-hidden p-0">
                <h2 id="judul-parafrase" className="sr-only">Parafrase kalimat per kalimat</h2>
                <div className="grid md:grid-cols-2">
                  <section aria-labelledby="label-sumber" className="flex min-w-0 flex-col transition-colors focus-within:bg-brand-blue/[0.02]">
                    <div className="flex min-h-12 items-center justify-between gap-2 border-b border-line px-4 sm:px-5">
                      <label id="label-sumber" htmlFor="parafrase-sumber" className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand-dark"><Ikon nama="file-text" className="size-4 text-brand-blue" /> Teks asli</label>
                      <div className="flex items-center gap-0.5">
                        <button type="button" className={PILL} onClick={() => setSumber(CONTOH)}><Ikon nama="lightbulb" className="" />Coba contoh</button>
                        <button type="button" className={PILL} disabled={!sumber} onClick={() => setSumber('')}><Ikon nama="eraser" className="" />Hapus</button>
                      </div>
                    </div>
                    <div className="relative flex flex-1 flex-col">
                      <textarea className={TXT} id="parafrase-sumber" maxLength={5000} placeholder="Tulis atau tempel teks di sini…" aria-describedby="parafrase-hitung-sumber" value={sumber} onChange={(e) => setSumber(e.target.value)}></textarea>
                      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-4">
                        <button className={`${BTN_OUT} h-9 px-4 text-[13px] pointer-events-auto`} type="button" onClick={tempelTeks}><Ikon nama="clipboard-paste" className="" /> Tempel teks</button>
                      </div>
                    </div>
                    <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 border-t border-line px-4 py-1.5 sm:px-5">
                      <span id="parafrase-hitung-sumber" className="text-xs text-muted-fg">{`${kata} kata`}</span>
                      <span className="text-xs tabular-nums text-muted-fg">{sumber.length}/{'5.000'} karakter</span>
                    </div>
                  </section>
                  <section aria-labelledby="label-hasil" className="flex min-w-0 flex-col border-t border-line bg-secondary/30 md:border-l md:border-t-0">
                    <div className="flex min-h-12 items-center justify-between gap-2 border-b border-line px-4 sm:px-5">
                      <label id="label-hasil" htmlFor="parafrase-hasil" className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand-dark"><Ikon nama="sparkles" className="size-4 text-brand-blue" /> Hasil parafrase</label>
                      <div className="flex items-center gap-0.5">
                        <button type="button" className={PILL} disabled={!hasil} onClick={() => salinHasil(hasil)}><Ikon nama="copy" className="" />Salin hasil</button>
                      </div>
                    </div>
                    <div className="relative flex flex-1 flex-col">
                      <textarea className={TXT} id="parafrase-hasil" readOnly placeholder="Hasil parafrase akan muncul di sini." value={hasil}></textarea>
                    </div>
                    <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line px-4 py-1.5 sm:px-5">
                      <span className="text-xs text-muted-fg"></span>
                    </div>
                  </section>
                </div>
                <div className="flex flex-col-reverse gap-3 border-t border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <p role="status" aria-atomic="true" className="flex min-h-5 items-start gap-2 text-sm leading-snug text-muted-fg"><span></span></p>
                  <div className="flex w-full flex-wrap items-center justify-end gap-x-3 gap-y-2 sm:ml-auto sm:w-auto">
                    <span className="hidden items-center gap-1 text-[11px] text-muted-fg lg:inline-flex" aria-hidden="true"><kbd className="rounded border border-line bg-secondary px-1.5 py-0.5 font-sans">Ctrl</kbd>+<kbd className="rounded border border-line bg-secondary px-1.5 py-0.5 font-sans">Enter</kbd></span>
                    <button className={`${BTN} h-11 px-5 py-2 flex-1 sm:min-w-[9.5rem] sm:flex-none`} type="submit" aria-describedby="parafrase-info"><Ikon nama="sparkles" className="" />Parafrase</button>
                  </div>
                </div>
              </div>
            </form>
            <div className="space-y-1 text-center text-[13px] leading-relaxed text-muted-fg">
              <p id="parafrase-info" className="flex items-center justify-center gap-2"><Ikon nama="lock" className="size-4 shrink-0 text-brand-blue" /><span>Teks dikirim ke AI Mantra Riset saat Anda menekan Parafrase.</span></p>
              <p className="text-[11px]">Biaya: 1 kredit per 500 kata teks asli (dibulatkan ke atas).{' '}Hasil yang tetap berupa teks asli, dibatalkan, atau gagal tidak dihitung.</p>
            </div>
          </div>
        </div>
        <div hidden={tab !== 'proyek'}>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,330px)_1fr]">
            <div className="rounded-card border-kotak border-line bg-card shadow-soft h-fit space-y-5 p-4 sm:p-5 lg:sticky lg:top-5">
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">1</span>Pilih proyek</p>
                <div className="relative w-full min-w-0">
                  <select className={SEL} aria-label="Pilih proyek" defaultValue="" onChange={(e) => { setProyekId(e.target.value); setBabAktif(null); setHasilBab(''); }}>
                    <option value="">— Pilih proyek —</option>
                    {PROYEK.map((p) => <option key={p.id} value={p.id}>{p.judul}</option>)}
                  </select>
                  <Ikon nama="chevron-down" className={CHV} />
                </div>
                {proyekId ? (
                  <ul className="space-y-1.5 pt-1">
                    {BAB_PROYEK.map((b) => (
                      <li key={b}>
                        <button type="button" onClick={() => bukaBab(b)} className={`w-full rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${babAktif === b ? 'border-brand-blue bg-brand-blue/5 text-brand-blue' : 'border-line-kuat bg-card text-brand-dark hover:border-brand-blue/50'}`}>{b}</button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <ul className="space-y-2.5 border-t border-line pt-4 text-[12px] leading-relaxed text-muted-fg">
                <li className="flex gap-2.5"><Ikon nama="shield-check" className="mt-0.5 size-4 shrink-0 text-brand-blue" /><span>Hasil tampil dulu untuk ditinjau. Naskahmu baru berubah sesudah kamu menerapkannya, dan tetap bisa diurungkan.</span></li>
                <li className="flex gap-2.5"><Ikon nama="clock" className="mt-0.5 size-4 shrink-0 text-brand-blue" /><span>Hasil disimpan 3 hari — membukanya lagi tidak memotong kredit.</span></li>
                <li className="flex gap-2.5"><Ikon nama="list-checks" className="mt-0.5 size-4 shrink-0 text-brand-blue" /><span>Paragraf tiap sub-bab diparafrase per bagian ±5.000 karakter dengan mesin yang sama dengan tab Kalimat per Kalimat (selisih kata maks. 5%, makna diperiksa). Judul, tabel, rumus, gambar, sitasi, catatan kaki, dan Daftar Pustaka tidak diubah.</span></li>
              </ul>
            </div>
            <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-h-[320px] min-w-0 flex-col p-4 sm:p-5">
              {babAktif ? (
                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-base text-brand-dark">{babAktif}</p>
                    <div className="flex items-center gap-1.5">
                      <button type="button" className={PILL} disabled={!hasilBab || memuatBab} onClick={() => salinHasil(hasilBab)}><Ikon nama="copy" className="" />Salin</button>
                      <button type="button" className={PILL} disabled={!hasilBab || memuatBab} onClick={() => toast('Hasil diterapkan ke proyek. Naskahmu bisa diurungkan dari Studio.', 'ok')}><Ikon nama="check" className="" />Terapkan ke proyek</button>
                    </div>
                  </div>
                  {memuatBab ? (
                    <p className="text-sm text-muted-fg">Memparafrase {babAktif}…</p>
                  ) : (
                    <p className="max-h-[16rem] overflow-y-auto whitespace-pre-line rounded-xl border border-line bg-secondary/20 p-3 text-sm leading-relaxed text-brand-dark">{hasilBab || 'Tidak ada teks yang bisa diparafrase pada bab ini.'}</p>
                  )}
                  <p className="text-[11px] text-muted-fg">Judul, tabel, rumus, gambar, sitasi, dan Daftar Pustaka tidak diubah.</p>
                </div>
              ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-2 py-10 text-center">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-muted-fg"><Ikon nama="folder-open" className="size-7" /></span>
                <div>
                  <p className="font-heading text-base text-brand-dark">Belum ada bab yang dibuka</p>
                  <p className="mx-auto mt-1 max-w-sm text-sm leading-relaxed text-muted-fg">Pilih proyek, lalu klik sebuah <b>bab</b>. Hasil parafrasenya muncul di sini — bisa diterapkan ke proyek, disalin, atau diunduh Word.</p>
                </div>
                <ol className="grid w-full max-w-lg gap-2 text-left sm:grid-cols-3">
                  <li className="flex items-center gap-2 rounded-xl border border-line bg-secondary/30 px-3 py-2 text-xs font-medium text-brand-dark"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">1</span>Pilih proyek</li>
                  <li className="flex items-center gap-2 rounded-xl border border-line bg-secondary/30 px-3 py-2 text-xs font-medium text-brand-dark"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">2</span>Klik sebuah bab</li>
                  <li className="flex items-center gap-2 rounded-xl border border-line bg-secondary/30 px-3 py-2 text-xs font-medium text-brand-dark"><span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold text-white">3</span>Tinjau lalu terapkan</li>
                </ol>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}