'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN_BASE, SEL } from '@/lib/kelas';
import { toast } from '@/components/Toaster';
import { mulaiSidangAction } from '@/server/actions/extra';

// Data proyek dipakai apa adanya sesuai capture live (urutan & id persis).
const PROYEK = [
  { id: '09dbb143-751e-4d62-a514-618c1f349816', judul: 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan' },
  { id: '8ee249b2-1f79-447c-afc6-97d503e85a24', judul: 'PENGARUH BUDAYA KERJA DIGITAL DAN BEBAN KERJA BERLEBIH TERHADAP KINERJA ASN MELALUI MOTIVASI KERJA DI SEKRETARIAT DAERAH KABUPATEN PALI' },
  { id: 'c79e4bc0-4b43-4d3d-b0f2-41977e9c9f6c', judul: 'PENGARUH MOTIVASI KERJA DAN DISIPLIN KERJA TERHADAP KINERJA PEGAWAI DINAS PEDIDIKAN KOTA MAGELANG' },
  { id: '706d725f-efdc-46d3-92c5-6e6a7a41bcb1', judul: 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang' },
];

const PENGUJI = [
  { id: 'sarah', foto: '/penguji/sarah.svg', alt: 'Dr. Sarah Wijaya', nama: 'Dr. Sarah Wijaya', gelar: 'M.Pd.', sub: 'Dosen metodologi — teliti & sistematis', suara: 'wanita' },
  { id: 'bima', foto: '/penguji/bima.svg', alt: 'Dr. Bima Pratama', nama: 'Dr. Bima Pratama', gelar: 'M.M.', sub: 'Dosen praktisi — logika & relevansi', suara: 'pria' },
  { id: 'jenderal', foto: '/penguji/jenderal.svg', alt: 'Jenderal (Purn.) Surya Wibawa', nama: 'Jenderal (Purn.) Surya Wibawa', gelar: 'M.Si.', sub: 'Gaya militer — komando, to the point ⚡', suara: 'pria' },
  { id: 'orator', foto: '/penguji/orator.svg', alt: 'Prof. Rendra Mahardika', nama: 'Prof. Rendra Mahardika', gelar: 'M.A.', sub: 'Sang orator — retoris & menjebak 🎙️', suara: 'pria' },
];

export default function SidangLive() {
  const [data, setData] = useState({
    proyekId: PROYEK[0].id,
    jenis: 'Seminar Hasil',
    bahasa: 'Indonesia',
    penguji: 'sarah',
    gaya: 'Kritis',
    durasi: 30,
    panggilan: 'dedi busro5',
  });
  const [karya, setKarya] = useState('studio');
  const [muat, setMuat] = useState(false);
  const set = (k) => (e) => setData({ ...data, [k]: e.target.value });

  async function mulai() {
    setMuat(true);
    const r = await mulaiSidangAction(data);
    setMuat(false);
    if (!r.ok) { toast(r.error || 'Gagal memulai sidang.', 'error'); return; }
    toast(`Sesi dimulai · ${r.biaya} kredit terpakai.`, 'ok');
  }

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue">
          <Ikon nama="gavel" className="size-5" />
        </span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Simulasi Sidang</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Latihan sidang lisan dengan AI dosen penguji bersuara — seperti panggilan sungguhan. Penguji membaca isi karyamu, bertanya satu per satu, mengejar jawaban yang lemah, lalu memberi rapor nilai di akhir sesi.</p>
        </div>
      </div>
      <div className="space-y-5">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-4 p-4">
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">1</span>
              <span className="min-w-0">Nama panggilanmu <span className="font-normal text-muted-fg">— penguji akan menyapamu dengan nama ini</span></span>
            </p>
            <input value={data.panggilan} onChange={set('panggilan')} placeholder="Mis. Tiara" maxLength={60} className="h-11 w-full rounded-md border border-line-kuat px-3 text-sm" />
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">2</span>
              <span className="min-w-0">Pilih karya yang mau diujikan</span>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setKarya('studio')} className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${karya === 'studio' ? 'border-brand-blue bg-brand-blue/10 text-brand-blue' : 'border-line-kuat text-muted-fg hover:border-brand-blue/50'}`}>Dari proyek Studio</button>
              <button type="button" onClick={() => setKarya('unggah')} className={`flex-1 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${karya === 'unggah' ? 'border-brand-blue bg-brand-blue/10 text-brand-blue' : 'border-line-kuat text-muted-fg hover:border-brand-blue/50'}`}>Unggah berkas</button>
            </div>
            <div className="relative w-full min-w-0">
              <select value={data.proyekId} onChange={set('proyekId')} className={SEL}>
                {PROYEK.map((p) => <option key={p.id} value={p.id}>{p.judul}</option>)}
              </select>
              <Ikon nama="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-fg" />
            </div>
            <p className="text-xs text-muted-fg">Karya lain yang dikerjakan di luar Mantra?{' '}<a href="/dashboard/member/impor" className="font-semibold text-brand-blue hover:underline">Unggah lewat Impor</a>{' '}lalu pilih di daftar ini.</p>
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">3</span>
              <span className="min-w-0">Jenis sidang</span>
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <button type="button" onClick={() => setData({ ...data, jenis: 'Seminar Proposal' })} className={`rounded-lg border p-3 text-left ${data.jenis === 'Seminar Proposal' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className={`block text-sm font-semibold ${data.jenis === 'Seminar Proposal' ? 'text-brand-blue' : 'text-brand-dark'}`}>Seminar Proposal</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">Menguji Bab I–III: urgensi, teori, dan rancangan metodologi</span>
              </button>
              <button type="button" onClick={() => setData({ ...data, jenis: 'Seminar Hasil' })} className={`rounded-lg border p-3 text-left ${data.jenis === 'Seminar Hasil' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className={`block text-sm font-semibold ${data.jenis === 'Seminar Hasil' ? 'text-brand-blue' : 'text-brand-dark'}`}>Seminar Hasil</span>
                <span className="mt-0.5 block text-[11px] leading-snug text-muted-fg">Menguji sampai Bab IV–V: temuan, pembahasan, dan simpulan</span>
              </button>
            </div>
            <p className="text-xs text-muted-fg">Penguji membaca seluruh karyamu dan menanyakan temuan, pembahasan, serta simpulan.</p>
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">4</span>
              <span className="min-w-0">Bahasa sidang</span>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setData({ ...data, bahasa: 'Indonesia' })} className={`flex-1 rounded-lg border p-3 text-center text-sm font-semibold ${data.bahasa === 'Indonesia' ? 'border-brand-blue bg-brand-blue/5 text-brand-dark' : 'border-line text-muted-fg hover:border-brand-blue/40'}`}>🇮🇩 Bahasa Indonesia</button>
              <button type="button" onClick={() => setData({ ...data, bahasa: 'Inggris' })} className={`flex-1 rounded-lg border p-3 text-center text-sm font-semibold ${data.bahasa === 'Inggris' ? 'border-brand-blue bg-brand-blue/5 text-brand-dark' : 'border-line text-muted-fg hover:border-brand-blue/40'}`}>🇬🇧 English</button>
            </div>
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">5</span>
              <span className="min-w-0">Pilih dosen penguji</span>
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {PENGUJI.map((p) => (
                <button key={p.id} type="button" onClick={() => setData({ ...data, penguji: p.id })} className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${data.penguji === p.id ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                  <span className="relative inline-block size-14 shrink-0">
                    <img src={p.foto} alt={p.alt} className="size-full rounded-full object-cover" />
                    <span className="absolute bottom-0 right-0 flex items-center justify-center rounded-full bg-card shadow ring-2 ring-white size-5 p-0.5">
                      <img src="/logo-mantra.svg" alt="Mantra Riset" className="size-full object-contain" />
                    </span>
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-brand-dark">{p.nama}{', '}{p.gelar}</span>
                    <span className="block text-xs text-muted-fg">{p.sub}</span>
                    <span className="block text-[11px] text-muted">Suara {p.suara}</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">6</span>
              <span className="min-w-0">Gaya menguji</span>
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              <button type="button" onClick={() => setData({ ...data, gaya: 'Ramah' })} className={`rounded-lg border p-3 text-left transition-colors ${data.gaya === 'Ramah' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className="text-sm font-semibold text-brand-dark">Ramah</span>
                <span className="mt-0.5 block text-xs text-muted-fg">Gaya pembimbing — tetap menguji, nada suportif.</span>
              </button>
              <button type="button" onClick={() => setData({ ...data, gaya: 'Kritis' })} className={`rounded-lg border p-3 text-left transition-colors ${data.gaya === 'Kritis' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className="text-sm font-semibold text-brand-dark">Kritis</span>
                <span className="mt-0.5 block text-xs text-muted-fg">Tegas, tidak mudah puas, mencari kelemahan penelitian.</span>
              </button>
              <button type="button" onClick={() => setData({ ...data, gaya: 'Killer' })} className={`rounded-lg border p-3 text-left transition-colors ${data.gaya === 'Killer' ? 'border-red-400 bg-red-50 dark:bg-red-950/20' : 'border-red-200 dark:border-red-400/30 hover:border-red-400'}`}>
                <span className="text-sm font-semibold text-brand-dark">🔥 Killer</span>
                <span className="mt-0.5 block text-xs text-muted-fg">Galak, nada tinggi, tak ramah, membongkar tiap celah. Siap mental!</span>
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-brand-dark">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-brand-blue/10 font-heading text-xs text-brand-blue">7</span>
              <span className="min-w-0">Durasi sesi</span>
            </p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setData({ ...data, durasi: 15 })} className={`flex-1 rounded-lg border p-3 text-center ${data.durasi === 15 ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className="block text-sm font-bold text-brand-dark">{15} menit</span>
                <span className="text-xs text-muted-fg">{15} kredit</span>
              </button>
              <button type="button" onClick={() => setData({ ...data, durasi: 30 })} className={`flex-1 rounded-lg border p-3 text-center ${data.durasi === 30 ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50'}`}>
                <span className="block text-sm font-bold text-brand-dark">{30} menit</span>
                <span className="text-xs text-muted-fg">{25} kredit</span>
              </button>
            </div>
          </div>
          <button type="button" onClick={mulai} className={`${BTN_BASE} bg-brand-blue text-white hover:bg-brand-blue/90 h-12 px-7 text-base w-full`}>
            <Ikon nama="mic" className="size-4" /> Mulai Simulasi Sidang
          </button>
        </div>
      </div>
    </div>
  );
}
