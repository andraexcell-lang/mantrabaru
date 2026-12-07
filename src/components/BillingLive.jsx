'use client';
import { useState } from 'react';
import Link from 'next/link';
import Ikon from '@/components/Ikon';
import { BTN, BTN_BASE, BTN_OUT } from '@/lib/kelas';
import { rp, tanggal } from '@/lib/ui';
import { toast } from '@/components/Toaster';

/* Tombol outline ber-ukuran teks `text-sm` (persis live): BTN memiliki `text-sm`,
   BTN_OUT tidak. Turunkan dari BTN agar urutan kelas tetap sama. */
const BTN_OUT_SM = BTN.replace('bg-brand-blue text-white hover:bg-brand-blue/90', 'border border-line-kuat bg-card text-brand-dark hover:bg-secondary');

/* Data paket — teks PERSIS mengikuti capture dashboard__member__billing. */
const PAKET_MAHASISWA = [
  { kunci: 'bulanan', durasi: 'Bulanan', harga: 109000, per: 'bulan', kredit: 100, bonus: 10, skripsi: 4 },
  { kunci: '3bulan', durasi: '3 Bulan', harga: 299000, per: '3 bulan', kredit: 300, bonus: 65, skripsi: 13 },
  { kunci: 'semester', durasi: 'Semester (6 bln)', harga: 599000, per: '6 bulan', kredit: 600, bonus: 150, skripsi: 27 },
  { kunci: 'tahunan', durasi: 'Tahunan', harga: 999000, per: 'tahun', kredit: 1200, bonus: 300, skripsi: 55 },
];

const PAKET_PROFESOR = [
  { kunci: 'bulanan', durasi: 'Bulanan', harga: 159000, per: 'bulan', kredit: 150, bonus: 10, skripsi: 5 },
  { kunci: '3bulan', durasi: '3 Bulan', harga: 450000, per: '3 bulan', kredit: 450, bonus: 75, skripsi: 19 },
  { kunci: 'semester', durasi: 'Semester (6 bln)', harga: 900000, per: '6 bulan', kredit: 900, bonus: 200, skripsi: 40 },
  { kunci: 'tahunan', durasi: 'Tahunan', harga: 1800000, per: 'tahun', kredit: 3000, bonus: 500, skripsi: 129 },
];

const FITUR_MAHASISWA = [
  'Skripsi lengkap Bab 1–5',
  'Unduh Word & Generate PPT',
  'Parafrase Bab 1–5',
  'Sitasi otomatis',
  'Lab Revisi',
  'Generate pertanyaan sidang',
  'Simulasi Sidang dengan AI',
  'Cek Turnitin (plagiarisme)',
  'Grup WA konsultasi selamanya',
  'Mantra Word + jatah AI harian',
];
const KUNCI_MAHASISWA = 'Tesis, Disertasi & Artikel Jurnal';

const FITUR_PROFESOR = [
  'Skripsi (S1) + semua fitur Mahasiswa',
  'Tesis (S2) & Disertasi (S3)',
  'Cek kecocokan referensi',
  'Cari & ubah referensi otomatis',
  'Ubah skripsi → artikel',
  'Artikel Scopus',
  'Artikel SINTA',
  'Cek Turnitin (plagiarisme)',
];

function Kartu({ p, grup, terpilih, onPilih, fitur, terkunci }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={terpilih}
      onClick={() => onPilih(grup, p.kunci)}
      className={`flex cursor-pointer flex-col rounded-card bg-card p-6 shadow-soft transition-all ${terpilih ? 'ring-2 ring-brand-blue' : 'ring-1 ring-line hover:ring-brand-blue/40'}`}
    >
      <div className="mb-2 flex h-6 items-center">
        {terpilih && (
          <span className="inline-flex items-center gap-1 rounded-chip bg-brand-blue/10 px-2.5 py-1 text-xs font-semibold text-brand-blue">
            <Ikon nama="star" className="size-3.5 fill-brand-blue" /> Populer
          </span>
        )}
      </div>
      <div className="text-xs font-semibold uppercase tracking-wide text-muted-fg">{p.durasi}</div>
      <div className="mt-2 flex flex-wrap items-end gap-x-1.5">
        <span className="font-heading text-3xl text-brand-dark">{rp(p.harga)}</span>
        <span className="mb-1 text-xs text-muted-fg">/ {p.per}</span>
      </div>
      <div className="mt-4 rounded-xl border border-brand-blue/15 bg-brand-blue/5 p-4">
        <div className="whitespace-nowrap font-heading text-xl text-brand-dark">{p.kredit} + {p.bonus} bonus <span className="text-sm font-normal text-muted-fg">kredit</span></div>
        <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-brand-blue">
          <Ikon nama="file-text" className="size-4 shrink-0" /> ≈ {p.skripsi} skripsi lengkap (Bab 1–5)
        </div>
        <div className="mt-1 text-xs text-muted-fg">bila kreditnya hanya dipakai menulis bab — parafrase, cek plagiasi, PPT &amp; simulasi sidang memakai kredit yang sama</div>
      </div>
      <ul className="mt-4 flex-1 space-y-2">
        {fitur.map((f) => (
          <li className="flex items-start gap-2" key={f}>
            <Ikon nama="circle-check" className="mt-0.5 size-4 shrink-0 fill-success text-white" />
            <span className="text-xs leading-tight text-brand-dark">{f}</span>
          </li>
        ))}
        {terkunci && (
          <li className="flex items-start gap-2 mt-3 border-t border-line pt-3">
            <Ikon nama="lock" className="mt-0.5 size-4 shrink-0 text-muted" />
            <span className="text-xs leading-tight text-muted-fg">{terkunci}</span>
          </li>
        )}
      </ul>
      <div className="mt-5">
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onPilih(grup, p.kunci); }}
          className={`${terpilih ? BTN : BTN_OUT_SM} h-11 px-5 py-2 w-full`}
        >{`Pilih ${p.durasi}`}</button>
      </div>
    </div>
  );
}

export default function BillingLive({
  namaPlan = 'Profesor',
  durasiPaket = 'bulanan',
  aktif = true,
  transaksi = [],
  kredit = { total: 160, saldo: 5 },
  berlakuHingga = '19 November 2026',
  kedaluwarsa = true,
}) {
  const [pilih, setPilih] = useState({ mahasiswa: '3bulan', profesor: '3bulan' });
  const saldo = kredit?.saldo ?? 0;
  const total = kredit?.total ?? 0;
  const pct = total > 0 ? (saldo / total) * 100 : 0;

  const pilihPaket = (grup, kunci) => setPilih((prev) => ({ ...prev, [grup]: kunci }));
  const jenis = (t) => (t?.paketId || '').split('_')[1] || 'bulanan';

  return (
    <div className="mx-auto w-full max-w-[1340px] space-y-5">
      <div className="mx-auto w-full max-w-5xl space-y-5">
        <div>
          <h1 className="text-xl font-heading text-brand-dark">Billing</h1>
          <p className="mt-1 text-sm text-muted-fg">Kelola paket dan kreditmu.</p>
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft grid gap-6 p-6 lg:grid-cols-2 lg:gap-8">
          <div className="lg:border-r lg:border-line lg:pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-heading text-lg text-brand-dark">Paket {`${namaPlan} (${durasiPaket})`}</p>
              {aktif && (
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-success/10 text-success">aktif</span>
              )}
            </div>
            <p className="mt-2 text-sm font-semibold text-brand-dark">{`${saldo} dari ${total} kredit tersisa`}</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-amber-50 dark:bg-amber-400/100" style={{ width: `${pct}%` }} />
              </div>
              <span className="shrink-0 text-xs text-muted-fg">{saldo} / {total} kredit</span>
            </div>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-muted">
              <Ikon nama="calendar-plus" className="size-3.5" /> Berlaku hingga {berlakuHingga}
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-amber-300 dark:border-amber-400/40 bg-amber-50 dark:bg-amber-400/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <Ikon nama="triangle-alert" className="size-5 shrink-0 text-amber-600 dark:text-amber-300" />
              <div>
                <p className="font-semibold text-amber-900 dark:text-amber-200">Kredit menipis</p>
                <p className="mt-0.5 text-sm text-amber-800 dark:text-amber-300">{saldo} kredit tersisa. Top-up agar tidak terputus di tengah pengerjaan.</p>
              </div>
            </div>
            <div className="shrink-0">
              <button type="button" onClick={() => toast('Top-up 50 kredit + 15 hari — Rp 29.000', 'ok')} className={`${BTN_BASE} bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px]`}>
                <Ikon nama="plus" className="size-4" />Top-up {50} kredit + {15} hari — {rp(29000)}
              </button>
              <p className="mt-1.5 max-w-[16rem] text-[11px] leading-snug text-muted-fg">Kredit top-up <b>ditambahkan</b> ke sisa kredit kamu (tidak menghanguskannya) dan berlaku sampai masa aktif paket berakhir.</p>
            </div>
          </div>
        </div>

        {kedaluwarsa && (
          <div className="rounded-card border-kotak shadow-soft flex flex-col gap-3 border-l-4 border-brand-blue/60 bg-brand-blue/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <Ikon nama="calendar-plus" className="size-5 shrink-0 text-brand-blue" />
              <div>
                <p className="text-sm font-semibold text-brand-dark">Masa aktifmu sudah habis — lanjutkan +30 hari</p>
                <p className="mt-0.5 text-xs text-muted-fg">Kredit yang tersisa <b>tidak hangus</b> — masa aktifnya saja yang perlu dihidupkan lagi, dihitung {30} hari dari sekarang. {' '}Bisa dipakai berulang, maksimal {6}× per akun (sisa {6}×).</p>
              </div>
            </div>
            <button type="button" onClick={() => toast('Perpanjang 30 hari — Rp 15.000', 'ok')} className={`${BTN_OUT} h-9 px-4 text-[13px]`}>
              <Ikon nama="calendar-plus" className="size-4" />Perpanjang {30} hari — {rp(15000)}
            </button>
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-4 font-heading text-lg text-brand-dark">Pilih Paket</h2>
        <div className="space-y-10">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Ikon nama="graduation-cap" className="size-5 text-brand-blue" />
              <h3 className="font-heading text-brand-dark">Paket Mahasiswa</h3>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {PAKET_MAHASISWA.map((p) => (
                <Kartu key={p.kunci} p={p} grup="mahasiswa" terpilih={pilih.mahasiswa === p.kunci} onPilih={pilihPaket} fitur={FITUR_MAHASISWA} terkunci={KUNCI_MAHASISWA} />
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2">
              <Ikon nama="sparkles" className="size-5 text-brand-blue" />
              <h3 className="font-heading text-brand-dark">Paket Profesor</h3>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {PAKET_PROFESOR.map((p) => (
                <Kartu key={p.kunci} p={p} grup="profesor" terpilih={pilih.profesor === p.kunci} onPilih={pilihPaket} fitur={FITUR_PROFESOR} terkunci={null} />
              ))}
            </div>
          </div>

          <div className="rounded-card border border-brand-blue/50 bg-brand-blue/5 p-7 ring-1 ring-brand-blue/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-heading text-lg text-brand-dark">University</h3>
                <p className="text-sm text-muted-fg">Untuk kampus/fakultas — banyak akun, tahunan, semua fitur.</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-accent/10 text-accent">Institusi</span>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[20, 50, 100].map((n) => (
                <div className="rounded-lg border border-line-kuat bg-card p-5 text-center" key={n}>
                  <p className="font-heading text-xl text-brand-dark">{n} akun</p>
                  <p className="mt-1 text-sm font-semibold text-brand-blue">Hubungi kami</p>
                  <p className="text-xs text-muted-fg">harga khusus institusi</p>
                </div>
              ))}
            </div>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {['Semua fitur Profesor', 'Kelola banyak akun mahasiswa/dosen', 'Dashboard admin institusi', 'Prioritas dukungan & pendampingan'].map((f) => (
                <li className="flex items-start gap-2 text-sm text-muted-fg" key={f}>
                  <Ikon nama="check" className="mt-0.5 size-4 shrink-0 text-success" />{' '}{f}
                </li>
              ))}
            </ul>
            <Link href="/kontak" className={`${BTN_OUT_SM} h-11 px-5 py-2 mt-6 w-fit`}>Hubungi Tim Kami</Link>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-muted">Pembayaran via QRIS — scan, bayar, paket langsung aktif otomatis. Tanpa auto-charge.</p>
      </div>

      <div className="mx-auto w-full max-w-5xl">
        <h2 className="mb-4 font-heading text-lg text-brand-dark">Riwayat Transaksi</h2>
        <div className="rounded-card border-kotak border-line bg-card shadow-soft divide-y divide-line">
          {transaksi.map((t) => (
            <div className="flex items-center justify-between p-4" key={t.id}>
              <div>
                <p className="text-sm font-semibold capitalize text-brand-dark">{jenis(t)} · {rp(t.nominal)}</p>
                <p className="text-xs text-muted">{tanggal(t.at)} · {t.metode}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-success/10 text-success">{t.status}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-right text-xs text-muted">Ada masalah dengan pembayaran?{' '}<a href="/dashboard/member/billing/peninjauan" className="font-medium text-brand-blue underline underline-offset-2">Ajukan peninjauan</a></p>
      </div>
    </div>
  );
}