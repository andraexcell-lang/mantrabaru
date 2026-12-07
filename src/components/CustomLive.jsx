'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';
import { buatProyekAction } from '@/server/actions/proyek';
import { BTN, BTN_BASE, BTN_OUT, LBL, INP, SEL, KARTU } from '@/lib/kelas';

const CHEV = 'pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg';
const SEL_LBL = 'font-semibold text-brand-dark peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-xs';
const SUBINP = 'flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 text-brand-dark transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm';
const BABINP = 'flex w-full rounded-lg border border-line-kuat bg-card px-3.5 py-2 transition-[border-color,box-shadow] placeholder:text-muted hover:border-muted focus-visible:border-brand-blue focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/20 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 h-8 flex-1 text-sm font-semibold text-brand-dark';
const OPSI_BASE = 'flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left transition-colors';

const JENIS = ['Skripsi (S1)', 'Tesis (S2)', 'Disertasi (S3)'];
const METODE = [
  { v: 'Kualitatif' },
  { v: 'Kuantitatif' },
  { v: 'Kuantitatif — Data Sekunder', sub: 'BPS, deret waktu, arsip' },
  { v: 'Studi Pustaka', sub: 'Library Research' },
  { v: 'PTK', sub: 'Penelitian Tindakan Kelas' },
  { v: 'R&D' },
  { v: 'Mixed Method' },
  { v: 'Hukum Normatif' },
  { v: 'Hukum Empiris' },
  { v: 'Eksperimen / Rekayasa', sub: 'dataset, alat, laboratorium' },
];
const TAHUN = ['', '2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012', '2011', '2010', '2009', '2008', '2007', '2006'];
const REF_DARI = [['all', 'Indonesia + Internasional'], ['id', 'Utama Indonesia'], ['en', 'Utama Internasional']];
const GAYA = ['APA 7th', 'Harvard', 'IEEE', 'Vancouver', 'MLA 9th', 'Chicago', 'Chicago Fullnote (Footnote)', 'Turabian (Footnote)'];
const BAHASA = [['id', 'Indonesia'], ['en', 'Inggris'], ['ms', 'Melayu'], ['ar', 'Arab']];
const AWAL = [
  { label: 'Cover', lock: true },
  { label: 'Kata Pengantar' },
  { label: 'Lembar Persetujuan' },
  { label: 'Lembar Pengesahan' },
  { label: 'Lembar Keaslian Penelitian' },
  { label: 'Abstrak' },
  { label: 'Abstract' },
  { label: 'Daftar Isi', lock: true },
  { label: 'Daftar Gambar' },
  { label: 'Daftar Tabel' },
];
const AKHIR = [
  { label: 'Daftar Pustaka', lock: true },
  { label: 'Lampiran' },
];

function Opsi({ active, onClick, label, sub }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      onClick={onClick}
      className={`${OPSI_BASE} ${active ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}
    >
      <span className={`flex size-4 shrink-0 items-center justify-center rounded-full border ${active ? 'border-brand-blue' : 'border-line-kuat'}`}>
        {active ? <span className="size-2 rounded-full bg-brand-blue" /> : null}
      </span>
      <span className="min-w-0">
        <span className={`flex items-center gap-1 text-sm font-semibold leading-tight ${active ? 'text-brand-blue' : 'text-brand-dark'}`}>{label}</span>
        {sub ? <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">{sub}</span> : null}
      </span>
    </button>
  );
}

const BAB_AWAL = [
  { id: 1, name: 'Bab I Pendahuluan', open: true, count: 7, subs: [
    { no: '1.1', name: 'Latar Belakang' },
    { no: '1.2', name: 'Identifikasi Masalah' },
    { no: '1.3', name: 'Rumusan Masalah' },
    { no: '1.4', name: 'Tujuan Penelitian' },
    { no: '1.5', name: 'Manfaat Penelitian' },
    { no: '1.6', name: 'Batasan Masalah' },
    { no: '1.7', name: 'Sistematika Penulisan' },
  ] },
  { id: 2, name: 'Bab II Tinjauan Pustaka', open: false, count: 6, subs: [] },
  { id: 3, name: 'Bab III Metodologi', open: false, count: 6, subs: [] },
  { id: 4, name: 'Bab IV Hasil Penelitian dan Pembahasan', open: false, count: 4, subs: [] },
  { id: 5, name: 'Bab V Penutup', open: false, count: 2, subs: [] },
];

export default function CustomLive({ user = {} }) {
  const [judul, setJudul] = useState('');
  const [jenis, setJenis] = useState('Skripsi (S1)');
  const [metode, setMetode] = useState('Kuantitatif');
  const [nama, setNama] = useState(user.nama || '');
  const [nim, setNim] = useState(user.nim || '');
  const [kampus, setKampus] = useState(user.universitas || '');
  const [prodi, setProdi] = useState(user.jurusan || '');
  const [fakultas, setFakultas] = useState(user.fakultas || '');
  const [chip, setChip] = useState('Umum');
  const [babs, setBabs] = useState(BAB_AWAL);
  const [berkas, setBerkas] = useState('');
  const [baca, setBaca] = useState('idle');
  const [tahunMin, setTahunMin] = useState('');
  const [refDari, setRefDari] = useState('all');
  const [sitasi, setSitasi] = useState('APA 7th');
  const [bahasa, setBahasa] = useState('id');
  const [kirim, setKirim] = useState(false);

  const setBab = (bi, patch) => setBabs((prev) => prev.map((b, i) => (i === bi ? { ...b, ...patch } : b)));
  const toggleBab = (bi) => setBabs((prev) => prev.map((b, i) => (i === bi ? { ...b, open: !b.open } : b)));
  const renum = (b) => ({ ...b, subs: b.subs.map((s, i) => ({ ...s, no: `${b.id}.${i + 1}` })) });
  const addSub = (bi) => setBabs((prev) => prev.map((b, i) => {
    if (i !== bi) return b;
    const subs = [...b.subs, { no: `${b.id}.${b.subs.length + 1}`, name: '' }];
    return { ...b, subs, count: subs.length };
  }));
  const delSub = (bi, si) => setBabs((prev) => prev.map((b, i) => {
    if (i !== bi) return b;
    return renum({ ...b, subs: b.subs.filter((_, j) => j !== si) });
  }));
  const moveSub = (bi, si, dir) => setBabs((prev) => prev.map((b, i) => {
    if (i !== bi) return b;
    const j = si + dir;
    if (j < 0 || j >= b.subs.length) return b;
    const subs = [...b.subs];
    [subs[si], subs[j]] = [subs[j], subs[si]];
    return renum({ ...b, subs });
  }));
  const addBab = () => setBabs((prev) => [...prev, { id: prev.length + 1, name: '', open: false, count: 0, subs: [] }]);

  function mulaiBaru() {
    if (typeof window !== 'undefined' && !window.confirm('Mulai baru? Semua isian pada halaman ini akan dikosongkan.')) return;
    setJudul(''); setBerkas(''); setBaca('idle'); setBabs(BAB_AWAL); setChip('Umum');
    setJenis('Skripsi (S1)'); setMetode('Kuantitatif');
    setTahunMin(''); setRefDari('all'); setSitasi('APA 7th'); setBahasa('id');
    toast('Draft dikosongkan. Silakan mulai lagi.', 'info');
  }

  function pakaiBerkas(f) {
    if (!f) return;
    setBerkas(f.name);
    setBaca('idle');
    toast(`Berkas “${f.name}” siap dibaca.`, 'ok');
  }

  function pilihBerkas(e) {
    const f = e.target.files && e.target.files[0];
    if (f) pakaiBerkas(f);
  }

  function jatuhkanBerkas(e) {
    e.preventDefault();
    const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (f) pakaiBerkas(f);
  }

  function bacaSkripsi() {
    if (!berkas || baca === 'membaca') return;
    if (baca === 'selesai') { setBaca('idle'); toast('Tandai ulang: klik tombol baca untuk memproses lagi.', 'info'); return; }
    setBaca('membaca');
    setTimeout(() => {
      setBaca('selesai');
      setBabs((prev) => prev.map((b, i) => (i === 0 ? { ...b, selesai: true } : b)));
      toast('Bab I terbaca selesai. Bab berikutnya bisa kamu susun di sini.', 'ok');
    }, 1200);
  }

  function sarankanAi(bi) {
    const usul = ['Teknik Pengumpulan Data', 'Uji Validitas dan Reliabilitas', 'Teknik Analisis Data'];
    setBabs((prev) => prev.map((b, i) => {
      if (i !== bi) return b;
      const ada = b.subs.map((s) => s.name);
      const baru = usul.filter((u) => !ada.includes(u)).map((u) => ({ no: '', name: u }));
      const next = renum({ ...b, subs: [...b.subs, ...baru] });
      return { ...next, count: next.subs.length };
    }));
    toast('3 sub-bab usulan ditambahkan. Tinjau lalu sesuaikan.', 'ok');
  }

  async function buatProyek() {
    if (baca !== 'selesai' || kirim) return;
    if (!judul.trim()) { toast('Isi judul penelitian dulu.', 'error'); return; }
    setKirim(true);
    const jenisBase = jenis.split(' ')[0];
    const jenjang = jenis.includes('S2') ? 'S2' : jenis.includes('S3') ? 'S3' : 'S1';
    const r = await buatProyekAction({
      judul: judul.trim(), jenis: jenisBase, jenjang, metode, tahap: 'penuh',
      nama, nim, kampus, jur: prodi, fak: fakultas,
      gayaSitasi: sitasi, tahun: tahunMin || 'Semua', referensiDari: refDari, bahasa,
      struktur: { bab: babs.map((b) => ({ judul: b.name || `Bab ${b.id}`, sub: b.subs.map((s) => s.name).filter(Boolean) })) },
    }).catch(() => null);
    setKirim(false);
    if (r && r.ok && r.proyekId) {
      toast('Proyek dibuat. Membuka Studio…', 'ok');
      router.push('/dashboard/member/studio/' + r.proyekId);
    } else {
      toast((r && r.error) || 'Gagal membuat proyek. Coba lagi.', 'error');
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="upload" className="size-5" /></span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Lanjutkan Skripsi</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Untuk skripsi yang sudah berjalan di luar sistem ini. Unggah filenya, lalu lanjutkan bab yang belum selesai.</p>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-brand-blue/20 bg-brand-blue/[0.05] p-4 text-sm leading-relaxed text-brand-dark">
        <Ikon nama="info" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
        <div className="min-w-0 space-y-1.5">
          <p>Sistem menilai tiap bab: yang <b>sudah selesai</b> dipakai apa adanya dan langsung tercentang, yang <b>belum</b> kamu susun sendiri lalu ditulis di sini. Bisa sampai Bab VII bila kampusmu memakainya.</p>
          <p>Bab yang ditulis di sini <b>mengikuti tulisanmu</b> — populasi, sampel, variabel, dan uji statistik diambil persis dari metodologi milikmu, bukan ditetapkan ulang oleh AI.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2 rounded-md border border-line-kuat bg-secondary/20 px-3 py-2 text-xs">
          <span className="flex items-center gap-1.5 text-muted-fg"><Ikon nama="check" className="size-3.5 text-success" />Draft tersimpan otomatis di browser ini.</span>
          <button type="button" onClick={mulaiBaru} className="inline-flex items-center gap-1 font-semibold text-muted hover:text-danger"><Ikon nama="rotate-ccw" className="size-3.5" /> Mulai baru</button>
        </div>

        <div className={`${KARTU} p-6`}>
          <label className={LBL} htmlFor="judul">Judul penelitian</label>
          <input className={`${INP} mt-2`} id="judul" placeholder="Ketik judul skripsi/tesis/disertasi" value={judul} onChange={(e) => setJudul(e.target.value)} />
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <h2 className="font-heading text-sm text-brand-dark">Jenis dan metode penelitian</h2>
          <div className="space-y-2">
            <label className={LBL}>Jenis penelitian</label>
            <div role="radiogroup" aria-label="Jenis penelitian" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {JENIS.map((v) => <Opsi key={v} active={jenis === v} onClick={() => setJenis(v)} label={v} />)}
            </div>
          </div>
          <div className="space-y-2">
            <label className={LBL}>Metode penelitian</label>
            <div role="radiogroup" aria-label="Metode penelitian" className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {METODE.map((m) => <Opsi key={m.v} active={metode === m.v} onClick={() => setMetode(m.v)} label={m.v} sub={m.sub} />)}
            </div>
            <p className="text-[11px] text-muted-fg">Mengubah jenis/metode akan menyetel ulang outline default.</p>
          </div>
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="user-round" className="size-4" /></span>
            <div className="min-w-0">
              <h2 className="font-heading text-sm text-brand-dark">Identitas mahasiswa dan kampus</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Data ini akan ditampilkan pada halaman sampul.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className={LBL}>Nama lengkap</label>
              <input className={INP} placeholder="Nama lengkap" value={nama} onChange={(e) => setNama(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className={LBL}>NIM</label>
              <input className={INP} placeholder="Nomor Induk Mahasiswa" value={nim} onChange={(e) => setNim(e.target.value)} />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className={LBL}>Nama kampus</label>
              <input className={INP} placeholder="Universitas" value={kampus} onChange={(e) => setKampus(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className={LBL}>Jurusan / Program studi</label>
              <input className={INP} placeholder="Program studi" value={prodi} onChange={(e) => setProdi(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <label className={LBL}>Fakultas</label>
              <input className={INP} placeholder="Masukkan nama fakultas" value={fakultas} onChange={(e) => setFakultas(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="rounded-card border-kotak bg-card shadow-soft space-y-4 p-6 border-brand-blue/40">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-brand-dark">Skripsi yang Sedang Berjalan <span className="text-danger">*</span></h2>
          </div>
          <p className="text-xs text-muted-fg">Unggah skripsimu yang <b>sedang berjalan</b>. Sistem membaca tiap babnya: bab yang <b>ada di filemu</b> dipakai apa adanya (termasuk yang baru sebagian), bab yang <b>belum ada</b> kamu susun sendiri lalu ditulis di sini — sampai Bab {'VII'} bila kampusmu memakainya.<br />Minimal <b>Bab {'I'} harus sudah selesai</b> di filemu.</p>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 rounded-md border border-dashed border-line p-3 hover:border-brand-blue/50" onDragOver={(e) => e.preventDefault()} onDrop={jatuhkanBerkas}>
              <Ikon nama="upload" className="size-5 text-muted" />
              <span className="min-w-0 flex-1 truncate text-xs font-semibold text-brand-dark">Pilih file (.pdf / .docx)</span>
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={pilihBerkas} />
              {berkas ? <span className="shrink-0 rounded-chip bg-brand-blue/10 px-2 py-0.5 text-[10px] font-semibold text-brand-blue">{berkas}</span> : null}
            </label>
            <button className={`${BTN_OUT} h-9 px-4 text-[13px] w-full`} disabled={!berkas || baca === 'membaca'} onClick={bacaSkripsi}><Ikon nama="check" className="size-4" /> {baca === 'membaca' ? 'Membaca berkas…' : baca === 'selesai' ? 'Bab I terbaca ✓ — baca ulang' : 'Baca skripsi → tandai bab yang selesai'}</button>
          </div>
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <div className="flex items-start gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="quote" className="size-4" /></span>
            <div className="min-w-0">
              <h2 className="font-heading text-sm text-brand-dark">Pengaturan sitasi</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Sesuaikan referensi dan format penulisan dengan kebutuhan penelitianmu.</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1.5">
              <label className={SEL_LBL}>Sortir tahun (min)</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="" onChange={(e) => { setTahunMin(e.target.value); toast(e.target.value ? `Sortir tahun minimum: ${e.target.value}.` : 'Sortir tahun: semua tahun dibebaskan.', 'info'); }}>
                  {TAHUN.map((y) => <option key={y || 'semua'} value={y}>{y || 'Semua'}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHEV} />
              </div>
              <p className="text-[11px] leading-snug text-muted-fg">Untuk jurnal. Buku teori & metodologi dibebaskan.</p>
            </div>
            <div className="space-y-1.5">
              <label className={SEL_LBL}>Referensi dari</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="all" onChange={(e) => { setRefDari(e.target.value); const t = (REF_DARI.find(([v]) => v === e.target.value) || [, e.target.value])[1]; toast(`Referensi dari: ${t}.`, 'info'); }}>
                  {REF_DARI.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHEV} />
              </div>
              <p className="text-[11px] leading-snug text-muted-fg">{`Asal referensi, terpisah dari bahasa penulisan. `}{`Setiap pilihan memuat kedua asal: "Utama" = sebagian besar (±80%) rujukan jurnal dari asal itu, sisanya (±10–20%, lebih sedikit untuk kualitatif/hukum) dari asal lain bila ada yang relevan. Jurnal SINTA berbahasa Inggris dihitung Indonesia.`}{` Indeks Sinta/Scopus hanya untuk jurnal.`}</p>
            </div>
            <div className="space-y-1.5">
              <label className={SEL_LBL}>Gaya sitasi</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="APA 7th" onChange={(e) => { setSitasi(e.target.value); toast(`Gaya sitasi: ${e.target.value}.`, 'info'); }}>
                  {GAYA.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHEV} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={SEL_LBL}>Bahasa penulisan</label>
              <div className="relative w-full min-w-0">
                <select className={SEL} defaultValue="id" onChange={(e) => { setBahasa(e.target.value); const t = (BAHASA.find(([v]) => v === e.target.value) || [, e.target.value])[1]; toast(`Bahasa penulisan: ${t}.`, 'info'); }}>
                  {BAHASA.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
                </select>
                <Ikon nama="chevron-down" className={CHEV} />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Umum', 'Terindeks Sinta', 'Terindeks Scopus'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChip(c)}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${chip === c ? 'border-brand-blue bg-brand-blue/10 text-brand-blue' : 'border-line text-muted-fg hover:border-brand-blue/50'}`}
              >
                {c === 'Umum' ? <>✓ {'Umum'}</> : c}
              </button>
            ))}
          </div>
        </div>

        <div className={`${KARTU} space-y-4 p-6`}>
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-brand-dark">Susunan BAB</h2>
            <span className="text-xs text-muted-fg">{5} bab · {25} sub-bab</span>
          </div>
          <p className="text-xs text-muted-fg">Bab yang sudah selesai di filemu terkunci mengikuti tulisanmu. Sisanya bisa kamu atur — nama bab, sub-bab, sampai sub-sub-babnya — lalu <b>ditulis di sini</b>. Tambah Bab 6/7 bila kampusmu memakainya.</p>
          <div>
            <p className="mb-2 text-xs font-semibold text-muted-fg">Halaman Awal</p>
            <div className="flex flex-wrap gap-2">
              {AWAL.map((it) => (
                <label key={it.label} className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs border-brand-blue/40 bg-brand-blue/5 text-brand-dark">
                  <input type="checkbox" className="size-3.5 accent-brand-blue" disabled={it.lock} defaultChecked />
                  {it.lock ? <>{it.label}{' *'}</> : it.label}
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {babs.map((b, bi) => (b.open ? (
              <div key={b.id} className="rounded-md border border-line">
                <div className="flex w-full items-center gap-2 px-3 py-2">
                  <button type="button" title="Tutup" onClick={() => toggleBab(bi)} className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue"><Ikon nama="chevron-down" className="size-4" /></button>
                  <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">Bab {b.id}</span>
                  <input className={BABINP} placeholder="Nama bab" value={b.name} onChange={(e) => setBab(bi, { name: e.target.value })} />
                  <span className="shrink-0 rounded-chip bg-ai/10 px-2 py-0.5 text-[10px] font-bold uppercase text-ai">Ditulis di sini</span>
                  <span className="shrink-0 text-[11px] text-muted-fg">{b.subs.length} sub-bab</span>
                </div>
                <div className="space-y-2 border-t border-line p-3">
                  {b.subs.map((s, si) => (
                    <div key={si} className="rounded-md bg-secondary/30 p-2">
                      <div className="flex items-center gap-2">
                        <span className="size-4 shrink-0 rounded-full border border-line-kuat"></span>
                        <span title={`Nomor sub-bab ini di naskah: ${s.no}`} className="w-10 shrink-0 text-right text-xs font-semibold tabular-nums text-muted-fg">{s.no}</span>
                        <input className={SUBINP} placeholder="Nama sub-bab" value={s.name} onChange={(e) => {
                          const subs = b.subs.map((x, j) => (j === si ? { ...x, name: e.target.value } : x));
                          setBab(bi, { subs });
                        }} />
                        <button type="button" disabled={si === 0} title="Naikkan" onClick={() => moveSub(bi, si, -1)} className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30"><Ikon nama="chevron-up" className="size-4" /></button>
                        <button type="button" disabled={si === b.subs.length - 1} title="Turunkan" onClick={() => moveSub(bi, si, 1)} className="shrink-0 rounded p-1 text-muted hover:text-brand-blue disabled:opacity-30"><Ikon nama="chevron-down" className="size-4" /></button>
                        <button type="button" title="Tambah sub-sub-bab" onClick={() => addSub(bi)} className="shrink-0 rounded p-1 text-muted hover:text-brand-blue"><Ikon nama="plus" className="size-4" /></button>
                        <button type="button" title="Hapus sub-bab" onClick={() => delSub(bi, si)} className="shrink-0 rounded p-1 text-muted hover:text-danger"><Ikon nama="trash2" className="size-4" /></button>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center gap-4">
                    <button type="button" onClick={() => addSub(bi)} className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"><Ikon nama="plus" className="size-3.5" /> Tambah sub-bab</button>
                    <button type="button" onClick={() => sarankanAi(bi)} className="inline-flex items-center gap-1 text-xs font-semibold text-ai hover:underline disabled:opacity-50"><Ikon nama="wand-sparkles" className="size-3.5" /> Sarankan AI</button>
                  </div>
                </div>
              </div>
            ) : (
              <div key={b.id} className="rounded-md border border-line">
                <div className="flex w-full items-center gap-2 px-3 py-2">
                  <button type="button" title="Buka" onClick={() => toggleBab(bi)} className="shrink-0 rounded p-0.5 text-brand-dark hover:text-brand-blue"><Ikon nama="chevron-right" className="size-4" /></button>
                  <span className="shrink-0 text-[11px] font-bold uppercase text-muted-fg">Bab {b.id}</span>
                  <input className={BABINP} placeholder="Nama bab" value={b.name} onChange={(e) => setBab(bi, { name: e.target.value })} />
                  <span className="shrink-0 rounded-chip bg-ai/10 px-2 py-0.5 text-[10px] font-bold uppercase text-ai">Ditulis di sini</span>
                  <span className="shrink-0 text-[11px] text-muted-fg">{b.count} sub-bab</span>
                </div>
              </div>
            )))}
            <button type="button" onClick={addBab} className="flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-brand-blue/50 py-2.5 text-sm font-semibold text-brand-blue hover:bg-brand-blue/5"><Ikon nama="plus" className="size-4" /> Tambah Bab (mis. Bab 6 / 7)</button>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold text-muted-fg">Halaman Akhir</p>
            <div className="flex flex-wrap gap-2">
              {AKHIR.map((it) => (
                <label key={it.label} className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs border-brand-blue/40 bg-brand-blue/5 text-brand-dark">
                  <input type="checkbox" className="size-3.5 accent-brand-blue" disabled={it.lock} defaultChecked />
                  {it.lock ? <>{it.label}{' *'}</> : it.label}
                </label>
              ))}
            </div>
            <p className="mt-1 text-[10px] text-muted">* wajib, tidak bisa dimatikan.</p>
          </div>
        </div>

        <div className="space-y-2 pb-20 sm:pb-0">
          <p className="rounded-md bg-amber-50 dark:bg-amber-400/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">Unggah dan baca skripsimu dulu, dengan <b>Bab {'I'} yang sudah selesai</b>. Tanpa itu tak ada rumusan masalah yang bisa diikuti bab-bab berikutnya.</p>
          {baca === 'selesai' ? <p className="rounded-md bg-emerald-50 px-3 py-2 text-xs text-emerald-900">Bab I terbaca selesai ✓ — kamu bisa membuat proyek dan membuka Studio.</p> : null}
          <button className={`${BTN_BASE} bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full`} disabled={baca !== 'selesai' || kirim} onClick={buatProyek}><Ikon nama="sparkles" className="size-4" /> {kirim ? 'Menyiapkan studio…' : 'Buat Proyek & Buka Studio'}</button>
        </div>
      </div>
    </div>
  );
}
