import Ikon from '@/components/Ikon';
import { BTN_BASE } from '@/lib/kelas.js';
import BelajarAksi from '@/components/BelajarAksi';

// Varian outline live tanpa `gap-2` (dipakai tombol kecil sekunder).
const OUT_NOGAP = `${BTN_BASE.replace('justify-center gap-2 ', 'justify-center ')} border border-line-kuat bg-card text-brand-dark hover:bg-secondary`;

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Riwayat Kredit' };

const AKHIR_AKTIF = '19 November 2026';
const TOTAL_KREDIT = 160;
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const MEDAN = 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Medan';
const MALANG = 'Pengaruh Motivasi Kerja dan Budaya Organisasi terhadap Kinerja Pegawai Dinas Pendidikan Kota Malang';

const LEDGER = [
  { judul: 'Generate Pertanyaan Sidang', proyek: MEDAN, tanggal: '7 Desember 2026', nilai: '-2', tone: 'ai', muted: false },
  { judul: 'Tulis ulang bab — Bab 1', proyek: MEDAN, tanggal: '7 November 2026', nilai: '-1', tone: 'ai', muted: false },
  { judul: 'Generate Bab V Penutup', proyek: MEDAN, tanggal: '1 November 2026', nilai: '-3', tone: 'ai', muted: false },
  { judul: 'Generate Bab IV Hasil Penelitian dan Pembahasan', proyek: MEDAN, tanggal: '1 November 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate Bab III Metodologi', proyek: MEDAN, tanggal: '1 November 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate Bab II Tinjauan Pustaka', proyek: MEDAN, tanggal: '1 November 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate Bab I Pendahuluan', proyek: MEDAN, tanggal: '1 November 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate Bab II Tinjauan Pustaka', proyek: MALANG, tanggal: '1 November 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate generate ppt', proyek: null, tanggal: '31 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate generate ppt', proyek: null, tanggal: '31 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate Pertanyaan Sidang', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-2', tone: 'ai', muted: false },
  { judul: 'Generate Pertanyaan Sidang', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-2', tone: 'ai', muted: false },
  { judul: 'Ringkas Isi — Bab 1 (gratis)', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '—', tone: 'ai', muted: true },
  { judul: 'Generate Bab III Metodologi', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate Pertanyaan Sidang', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-2', tone: 'ai', muted: false },
  { judul: 'Tulis ulang bab — Bab 1', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-1', tone: 'ai', muted: false },
  { judul: 'Perkaya Isi — Bab 1 (gratis)', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '—', tone: 'ai', muted: true },
  { judul: 'Generate Bab I Pendahuluan', proyek: MALANG, tanggal: '31 Oktober 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate latar belakang', proyek: null, tanggal: '30 Oktober 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Generate latar belakang', proyek: null, tanggal: '18 Oktober 2026', nilai: '-9', tone: 'ai', muted: false },
  { judul: 'Generate jenis desain penelitian', proyek: null, tanggal: '11 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate landasan teori', proyek: null, tanggal: '10 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate latar belakang', proyek: null, tanggal: '10 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Temukan Novelty — pencarian topik baru', proyek: null, tanggal: '7 Oktober 2026', nilai: '-5', tone: 'ai', muted: false },
  { judul: 'Generate jenis desain penelitian', proyek: null, tanggal: '6 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate landasan teori', proyek: null, tanggal: '6 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate latar belakang', proyek: null, tanggal: '6 Oktober 2026', nilai: '-8', tone: 'ai', muted: false },
  { judul: 'Generate latar belakang', proyek: null, tanggal: '5 Oktober 2026', nilai: '-7', tone: 'ai', muted: false },
  { judul: 'Aktivasi paket Profesor bulanan', proyek: 'Pembayaran Rp159.903', tanggal: '5 Oktober 2026', nilai: '—', tone: 'success', muted: true },
];

export default function KreditPage() {
  const terpakai = 157;
  const sisa = TOTAL_KREDIT - terpakai;
  const now = new Date();
  const sufiksBulan = `${BULAN[now.getMonth()]} ${now.getFullYear()}`;
  const bulanIni = LEDGER.reduce((a, l) => { const n = parseInt(l.nilai, 10); return a + (Number.isFinite(n) && n < 0 && l.tanggal.includes(sufiksBulan) ? -n : 0); }, 0);
  return (
    <div className="space-y-6">
      <BelajarAksi />
      <div>
        <h1 className="font-heading text-xl text-brand-dark">Riwayat Kredit</h1>
        <p className="text-sm text-muted-fg">Sisa kredit dan rincian setiap aktivitas yang memakainya.</p>
      </div>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-fg">Sisa kredit</p>
            <p className="font-heading text-4xl text-danger">{sisa}</p>
            <p className="mt-1 text-xs text-muted">Terpakai {terpakai} dari {TOTAL_KREDIT} kredit{bulanIni > 0 ? ` · ${bulanIni} kredit bulan ini` : ''}</p>
            <p className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-fg">
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-success/10 text-success"></span>
              <span>Aktif sampai {AKHIR_AKTIF}</span>
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <button className={`${BTN_BASE} bg-brand-blue text-white hover:bg-brand-blue/90 h-9 px-4 text-[13px]`}>
              <Ikon nama="plus" className="size-4" />Top-up {50} kredit + {15} hari — {'Rp 29.000'}
            </button>
            <p className="mt-1.5 max-w-[16rem] text-[11px] leading-snug text-muted-fg">Kredit top-up <b>ditambahkan</b> ke sisa kredit kamu (tidak menghanguskannya) dan berlaku sampai masa aktif paket berakhir.</p>
            <a className={`${OUT_NOGAP} h-9 px-4 text-[13px] gap-1.5`} href="/dashboard/member/billing">
              <Ikon nama="plus" className="size-4" />{' '}Lihat paket &amp; upgrade
            </a>
          </div>
        </div>
        <p className="mt-4 rounded-lg border border-danger/30 bg-danger/5 p-3 text-xs text-danger">Kredit menipis. Tambah kredit agar proses generate tidak terhenti di tengah bab.</p>
      </div>

      <div className="rounded-card border-kotak border-line bg-card shadow-soft p-0">
        <div className="border-b border-line px-5 py-4">
          <p className="font-heading text-brand-dark">Rincian Aktivitas</p>
          <p className="text-xs text-muted-fg">Kredit dipotong SEKALI per bab — sub-bab berikutnya di bab yang sama tidak menambah biaya.</p>
          <p className="mt-1 text-xs text-muted-fg">Proyek yang struktur bab-nya diambil dari <b>pedoman kampus</b> yang kamu unggah dikenai{' '}<b>+{2} kredit sekali per proyek</b>, ditagih bersama bab berbayar pertama — tetap sekali walau hasil bacaannya kamu sunting dulu. Membaca pedoman sendiri gratis, dan struktur yang kamu susun sendiri lewat Custom Bab tanpa mengunggah pedoman tidak dikenai tarif ini.</p>
        </div>
        <ul className="divide-y divide-line">
          {LEDGER.map((l, i) => (
            <li key={i} className="flex items-start gap-3 px-5 py-3">
              <span className={l.tone === 'success' ? 'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-success/10 text-success' : 'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-ai/10 text-ai'}>
                <Ikon nama={l.tone === 'success' ? 'arrow-up-right' : 'arrow-down-right'} className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-brand-dark">{l.judul}</p>
                {l.proyek ? <p className="truncate text-xs text-muted-fg">{l.proyek}</p> : null}
                <p className="text-[11px] text-muted">{l.tanggal}</p>
              </div>
              <span className={l.muted ? 'shrink-0 text-sm font-bold text-muted' : 'shrink-0 text-sm font-bold text-brand-dark'}>{l.nilai}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="flex items-start gap-2 text-xs text-muted"><Ikon nama="coins" className="mt-0.5 size-3.5 shrink-0" />Sisa kredit di atas adalah angka resmi akunmu. Bila ada penyesuaian saldo oleh admin, riwayat penggunaan lama tetap ditampilkan sebagai catatan aktivitas.</p>
    </div>
  );
}
