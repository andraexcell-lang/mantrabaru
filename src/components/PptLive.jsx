'use client';
import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { toast } from '@/components/Toaster';
import { BTN } from '@/lib/kelas';

const TEMA = [
  ['Sempro Pro', '#1B2233', '#1E2761'],
  ['Navy Emas', '#1B2A4A', '#B8893A'],
  ['Biru Pro', '#14274E', '#2563EB'],
  ['Biru Langit', '#133D53', '#0293DE'],
  ['Indigo', '#1A1551', '#7A72D9'],
  ['Ungu Royal', '#3B2170', '#6D28D9'],
  ['Magenta', '#4D1353', '#D342E1'],
  ['Pink Rose', '#53132E', '#E84589'],
  ['Merah', '#531313', '#E44E4E'],
  ['Maroon', '#5B1E2D', '#C69A5B'],
  ['Oranye Hangat', '#7C2D12', '#C2410C'],
  ['Kuning Emas', '#533E13', '#C38504'],
  ['Coklat Kopi', '#47301F', '#BA7A4A'],
  ['Hijau Army', '#38471F', '#789B3B'],
  ['Hijau Daun', '#375313', '#69A814'],
  ['Hijau Emerald', '#0F3B2E', '#0B7A53'],
  ['Teal Modern', '#0F3D3E', '#0EA5A5'],
  ['Toska', '#134653', '#099BBE'],
  ['Abu Slate', '#29313D', '#6089C3'],
  ['Hitam Emas', '#161616', '#B08A1E'],
];

const JUDUL_RIWAYAT = 'Seminar Proposal: Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang';
const RIWAYAT = [
  'cmvws3xd00009jlefrcskf6ht',
  'cmvws2ajl0007jlefh5ra7nkw',
];

const BNT_TEMA = 'flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors ';
const BNT_TEMA_ON = 'border-brand-blue bg-brand-blue/5';
const BNT_TEMA_OFF = 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50';
const BNT_SUMBER = 'flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ';
const BNT_SUMBER_ON = 'border-brand-blue bg-brand-blue text-white';
const BNT_SUMBER_OFF = 'border-line text-muted-fg hover:border-brand-blue/40 hover:text-brand-dark';

export default function PptLive() {
  const [jenis, setJenis] = useState('Seminar Proposal');
  const [tema, setTema] = useState('Sempro Pro');
  const [sumber, setSumber] = useState('unggah');

  function pilihFile(e) {
    const f = e.target.files && e.target.files[0];
    if (f) toast(`Berkas “${f.name}” siap dijadikan presentasi.`, 'ok');
    e.target.value = '';
  }

  return (
    <div className="mx-auto max-w-5xl space-y-4">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue"><Ikon nama="presentation" className="size-5" /></span>
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Generate PPT</h1>
          <p className="mt-0.5 text-sm text-muted-fg">Buat slide presentasi dari dokumen atau skripsi yang sudah kamu kerjakan di Studio.</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5">
          <h2 className="font-heading text-brand-dark">Jenis presentasi</h2>
          <div role="radiogroup" aria-label="Jenis presentasi" className="grid gap-3 sm:grid-cols-2">
            <button type="button" role="radio" aria-checked={jenis === 'Seminar Proposal'} onClick={() => setJenis('Seminar Proposal')} className={'flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ' + (jenis === 'Seminar Proposal' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50')}>
              <span className={'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ' + (jenis === 'Seminar Proposal' ? 'border-brand-blue' : 'border-line-kuat')}>{jenis === 'Seminar Proposal' && <span className="size-2 rounded-full bg-brand-blue"></span>}</span>
              <span className="min-w-0">
                <span className={'block font-heading text-sm ' + (jenis === 'Seminar Proposal' ? 'text-brand-blue' : 'text-brand-dark')}>Seminar Proposal</span>
                <span className="mt-0.5 block text-xs font-semibold text-brand-blue">10–15 slide</span>
                <span className="mt-1 block text-xs leading-snug text-muted-fg">Fokus pada latar belakang, gap, teori, dan metode.</span>
              </span>
            </button>
            <button type="button" role="radio" aria-checked={jenis === 'Seminar Hasil'} onClick={() => setJenis('Seminar Hasil')} className={'flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ' + (jenis === 'Seminar Hasil' ? 'border-brand-blue bg-brand-blue/5' : 'border-line-kuat bg-card shadow-soft hover:border-brand-blue/50')}>
              <span className={'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border ' + (jenis === 'Seminar Hasil' ? 'border-brand-blue' : 'border-line-kuat')}>{jenis === 'Seminar Hasil' && <span className="size-2 rounded-full bg-brand-blue"></span>}</span>
              <span className="min-w-0">
                <span className={'block font-heading text-sm ' + (jenis === 'Seminar Hasil' ? 'text-brand-blue' : 'text-brand-dark')}>Seminar Hasil</span>
                <span className="mt-0.5 block text-xs font-semibold text-brand-blue">12–18 slide</span>
                <span className="mt-1 block text-xs leading-snug text-muted-fg">Fokus pada hasil, pembahasan, kesimpulan, dan saran.</span>
              </span>
            </button>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5 lg:col-span-2">
            <div>
              <h2 className="font-heading text-brand-dark">Tema warna</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Pilih tampilan warna untuk presentasimu.</p>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
              <div role="radiogroup" aria-label="Tema warna" className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3 md:grid-cols-4">
                {TEMA.map(([nama, a, b]) => {
                  const aktif = tema === nama;
                  return (
                    <button key={nama} type="button" role="radio" aria-checked={aktif} title={nama} onClick={() => setTema(nama)} className={BNT_TEMA + (aktif ? BNT_TEMA_ON : BNT_TEMA_OFF)}>
                      <span className="relative flex shrink-0">
                        <span className="size-6 rounded-full ring-2 ring-card" style={{ backgroundColor: a }}></span>
                        <span className="-ml-2 size-6 rounded-full ring-2 ring-card" style={{ backgroundColor: b }}></span>
                        {aktif && <span className="absolute -bottom-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-brand-blue ring-2 ring-card"><Ikon nama="check" className="size-2 text-white" /></span>}
                      </span>
                      <span className={'min-w-0 text-xs font-semibold leading-tight ' + (aktif ? 'text-brand-blue' : 'text-brand-dark')}>{nama}</span>
                    </button>
                  );
                })}
                <button type="button" role="radio" aria-checked={tema === '__custom__'} onClick={() => setTema('__custom__')} className={'col-span-full flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors ' + (tema === '__custom__' ? BNT_TEMA_ON : BNT_TEMA_OFF)}>
                  <span className="size-6 shrink-0 rounded-full ring-2 ring-card" style={{ background: 'conic-gradient(#ef4444,#f59e0b,#eab308,#22c55e,#06b6d4,#3b82f6,#8b5cf6,#ec4899,#ef4444)' }}></span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-brand-dark">Warna sendiri</span>
                    <span className="block text-[11px] text-muted-fg">Pilih warna apa pun, misalnya warna kampusmu.</span>
                  </span>
                </button>
              </div>
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-muted-fg">Pratinjau</p>
                <div className="grid grid-cols-2 gap-2" aria-hidden="true">
                  <div className="relative aspect-video overflow-hidden rounded-md border border-line" style={{ backgroundColor: '#1B2233' }}>
                    <span className="absolute -right-4 -top-5 size-14 rounded-full opacity-20" style={{ backgroundColor: '#1E2761' }}></span>
                    <span className="absolute -bottom-5 -left-3 size-12 rounded-full opacity-15" style={{ backgroundColor: '#9AA7BD' }}></span>
                    <div className="relative flex h-full flex-col items-center justify-center gap-1 px-2 text-center">
                      <span className="text-[7px] font-bold tracking-widest" style={{ color: '#6775D0' }}>SEMINAR PROPOSAL</span>
                      <span className="text-[9px] font-bold leading-tight text-white">Judul Penelitian Kamu</span>
                      <span className="mt-0.5 h-0.5 w-8 rounded" style={{ backgroundColor: '#6775D0' }}></span>
                    </div>
                  </div>
                  <div className="relative flex aspect-video overflow-hidden rounded-md border border-line" style={{ backgroundColor: '#FBFCFE' }}>
                    <span className="w-1 shrink-0" style={{ backgroundColor: '#1B2233' }}></span>
                    <div className="flex min-w-0 flex-1 flex-col gap-1 p-1.5">
                      <span className="text-[6px] font-bold tracking-wider" style={{ color: '#1E2761' }}>BAB I · PENDAHULUAN</span>
                      <span className="text-[8px] font-bold leading-none" style={{ color: '#1B2233' }}>Rumusan Masalah</span>
                      <span className="flex items-center gap-1 rounded-sm px-1 py-0.5" style={{ backgroundColor: '#EAF1FC' }}>
                        <span className="flex size-2.5 shrink-0 items-center justify-center rounded-full text-[5px] font-bold text-white" style={{ backgroundColor: '#1E2761' }}>1</span>
                        <span className="h-0.5 flex-1 rounded" style={{ backgroundColor: '#5B6472', opacity: '0.5' }}></span>
                      </span>
                      <span className="flex items-center gap-1 rounded-sm px-1 py-0.5" style={{ backgroundColor: '#EAF1FC' }}>
                        <span className="flex size-2.5 shrink-0 items-center justify-center rounded-full text-[5px] font-bold text-white" style={{ backgroundColor: '#9AA7BD' }}>2</span>
                        <span className="h-0.5 flex-1 rounded" style={{ backgroundColor: '#5B6472', opacity: '0.5' }}></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-card border-kotak border-line bg-card shadow-soft space-y-3 p-5 lg:col-span-2">
            <div>
              <h2 className="font-heading text-brand-dark">Sumber materi</h2>
              <p className="mt-0.5 text-xs text-muted-fg">Pilih dokumen yang akan dijadikan presentasi.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" aria-pressed={sumber === 'unggah'} onClick={() => setSumber('unggah')} className={BNT_SUMBER + (sumber === 'unggah' ? BNT_SUMBER_ON : BNT_SUMBER_OFF)}><Ikon nama="upload" className="size-4 shrink-0" />{' '}Unggah file</button>
              <button type="button" aria-pressed={sumber === 'studio'} onClick={() => setSumber('studio')} className={BNT_SUMBER + (sumber === 'studio' ? BNT_SUMBER_ON : BNT_SUMBER_OFF)}><Ikon nama="file-text" className="size-4 shrink-0" />{' '}Dari Studio Skripsi</button>
            </div>
            <label className="flex cursor-pointer flex-col items-center gap-1.5 rounded-lg border border-dashed border-brand-blue/30 p-6 text-center transition-colors hover:border-brand-blue/60">
              <span className="flex size-10 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="upload" className="size-5" /></span>
              <span className="mt-1 max-w-full truncate text-sm font-semibold text-brand-dark">Unggah dokumen penelitian</span>
              <span className="text-xs text-muted-fg">PDF atau DOCX, maksimal 10 MB</span>
              <span className="mt-1.5 rounded-md border border-brand-blue/40 px-3 py-1.5 text-xs font-semibold text-brand-blue">Pilih file</span>
              <input type="file" accept=".pdf,.docx" className="hidden" onChange={pilihFile} />
            </label>
            <p className="flex items-start gap-2 rounded-lg border border-brand-blue/20 bg-brand-blue/[0.06] p-3 text-xs leading-snug text-brand-dark"><Ikon nama="info" className="mt-0.5 size-4 shrink-0 text-brand-blue" />AI merangkum isi dokumen menjadi slide sesuai jenis presentasi yang dipilih.</p>
          </div>
          <div className="rounded-card border-kotak border-line bg-card shadow-soft flex flex-wrap items-center gap-4 p-5">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue"><Ikon nama="file-text" className="size-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="font-heading text-sm text-brand-dark">Hasil unduhan: PowerPoint (.pptx)</p>
              <p className="mt-0.5 text-xs text-muted-fg">Jumlah slide mengikuti jenis presentasi.</p>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-xs text-muted-fg">Biaya</p>
              <p className="font-heading text-sm text-brand-blue">{6} kredit</p>
            </div>
            <div className="shrink-0 border-line sm:border-l sm:pl-4">
              <button className={`${BTN} py-2 h-10 w-full px-5`} disabled><Ikon nama="presentation" className="size-4" /> Generate PPT</button>
              <p className="mt-1.5 text-[11px] text-muted-fg">Pilih dokumen atau proyek Studio untuk melanjutkan</p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg text-brand-dark">Riwayat PPT</h2>
            <span className="text-xs text-muted-fg">{2} presentasi</span>
          </div>
          <div className="divide-y divide-line overflow-hidden rounded-lg border border-line-kuat bg-card">
            {RIWAYAT.map((id) => (
              <div key={id} className="flex items-center gap-3 p-3 hover:bg-surface/50">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-brand-dark">{JUDUL_RIWAYAT}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg">Seminar Proposal</span>
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-secondary text-muted-fg">{15} slide</span>
                    <span className="text-xs text-muted-fg">31 Okt 2026</span>
                  </div>
                </div>
                <a href={`/api/ppt/history/${id}`} download className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line-kuat px-3 py-1.5 text-sm font-semibold text-brand-dark transition-colors hover:border-brand-blue hover:text-brand-blue"><Ikon nama="download" className="size-4" /> Unduh</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}