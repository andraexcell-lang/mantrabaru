'use client';

import { useState } from 'react';
import Ikon from '@/components/Ikon';
import { BTN, INP, LBL } from '@/lib/kelas.js';
import { toast } from '@/components/Toaster';

const TA = INP.replace('flex h-11 w-full', 'flex min-h-[80px] w-full').replace(
  'px-3.5 py-2 ',
  'px-3.5 py-2.5 '
);

const BAHASA = ['Indonesia', 'Inggris (English)'];
const JENIS = ['Skripsi', 'Tesis', 'Disertasi', 'Artikel Sinta', 'Artikel Scopus', 'Review Literatur (SLR)'];
const METODE = [
  'Kualitatif',
  'Kuantitatif',
  'Kuantitatif (Data Sekunder)',
  'Studi Pustaka',
  'PTK',
  'R&D',
  'Mixed Method',
  'Hukum Normatif',
  'Hukum Empiris',
  'Eksperimen/Rekayasa',
  'Belum tahu',
];
const JUMLAH = ['1 variabel', '2 variabel', '3 variabel', '4 variabel'];
const TAMBAHAN = ['Mediasi', 'Moderasi', 'Kontrol'];

const RADIO_ON =
  'flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-sm transition-colors border-brand-blue bg-brand-blue/5 font-semibold text-brand-blue';
const RADIO_OFF =
  'flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-sm transition-colors border-line text-brand-dark hover:border-brand-blue/40';
const DOT_ON =
  'flex size-4 shrink-0 items-center justify-center border transition-colors rounded-full border-brand-blue bg-brand-blue';
const DOT_OFF =
  'flex size-4 shrink-0 items-center justify-center border transition-colors rounded-full border-line-kuat';
const BOX_ON =
  'flex size-4 shrink-0 items-center justify-center border transition-colors rounded border-brand-blue bg-brand-blue';
const BOX_OFF =
  'flex size-4 shrink-0 items-center justify-center border transition-colors rounded border-line-kuat';

function Pilihan({ aktip, onClick, children }) {
  return (
    <button type="button" role="radio" aria-checked={aktip} className={aktip ? RADIO_ON : RADIO_OFF} onClick={onClick}>
      <span className={aktip ? DOT_ON : DOT_OFF}>{aktip && <Ikon nama="check" className="size-2.5 text-white" />}</span>
      <span className="min-w-0">{children}</span>
    </button>
  );
}

function Centang({ aktip, onClick, children }) {
  return (
    <button type="button" role="checkbox" aria-checked={aktip} className={aktip ? RADIO_ON : RADIO_OFF} onClick={onClick}>
      <span className={aktip ? BOX_ON : BOX_OFF}>{aktip && <Ikon nama="check" className="size-2.5 text-white" />}</span>
      <span className="min-w-0">{children}</span>
    </button>
  );
}

function Kepala({ nomor, judul, sub }) {
  return (
    <div className="flex items-center justify-center gap-2.5 border-b-2 border-line px-3.5 py-2.5 text-center">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 font-heading text-xs text-brand-blue">
        {nomor}
      </span>
      <div className="min-w-0">
        <h2 className="font-heading text-sm leading-tight text-brand-dark">{judul}</h2>
        <p className="text-xs leading-snug text-muted-fg">{sub}</p>
      </div>
    </div>
  );
}

export default function BrainstormingLive({ bidang = '' }) {
  const [topik, setTopik] = useState('');
  const [bahasa, setBahasa] = useState('Indonesia');
  const [bidangIlmu, setBidangIlmu] = useState(bidang);
  const [lokasi, setLokasi] = useState('');
  const [jenis, setJenis] = useState('Skripsi');
  const [metode, setMetode] = useState('Kuantitatif');
  const [jumlah, setJumlah] = useState('2 variabel');
  const [tambahan, setTambahan] = useState([]);
  const [hasil, setHasil] = useState(null);
  const [sibuk, setSibuk] = useState(false);

  const siap = topik.trim().length > 0;
  const sisa = 3;

  function toggleTambahan(nama) {
    setTambahan((prev) => (prev.includes(nama) ? prev.filter((x) => x !== nama) : [...prev, nama]));
  }

  function kirim() {
    if (!siap || sibuk) return;
    setSibuk(true);
    setTimeout(() => {
      const ide = Array.from({ length: 10 }, (_, i) => {
        const x = `${topik.trim().split(/\s+/).slice(0, 4).join(' ')}`;
        return `${metode.split(' ')[0]} ${x} terhadap ${i + 1 === 1 ? 'kinerja' : 'variabel Y'}: Studi pada ${
          lokasi || 'lokasi penelitian'
        } (${i + 1})`;
      });
      setHasil(ide);
      setSibuk(false);
      toast('10 judul berhasil dibuat.', 'ok');
    }, 400);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-3">
      <div className="flex items-center gap-2.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue">
          <Ikon nama="lightbulb" className="size-4" />
        </span>
        <div>
          <h1 className="text-lg font-heading leading-tight text-brand-dark">Brainstorming Judul</h1>
          <p className="text-xs leading-snug text-muted-fg">Temukan 10 ide judul penelitian sesuai topik dan kebutuhanmu.</p>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-card border-kotak border-line bg-card shadow-soft overflow-hidden rounded-xl">
          <Kepala nomor="1" judul="Topik penelitian" sub="Mulai dari topik yang ingin kamu teliti." />
          <div className="space-y-1.5 p-3.5">
            <label className={LBL} htmlFor="topik">
              Topik umum
            </label>
            <textarea
              className={TA}
              id="topik"
              rows={2}
              placeholder="Contoh: Pengaruh media sosial terhadap prestasi belajar siswa SMA"
              value={topik}
              onChange={(e) => setTopik(e.target.value)}
            />
          </div>
          <div className="space-y-1.5 border-t-2 border-line p-3.5">
            <label className={LBL}>Bahasa judul</label>
            <div role="radiogroup" aria-label="Bahasa judul" className="grid max-w-md grid-cols-2 gap-1.5">
              {BAHASA.map((b) => (
                <Pilihan key={b} aktip={bahasa === b} onClick={() => setBahasa(b)}>
                  {b}
                </Pilihan>
              ))}
            </div>
            <p className="text-[11px] leading-snug text-muted-fg">Dipilih otomatis dari bahasa topikmu — klik untuk mengganti.</p>
          </div>
          <div className="grid border-t-2 border-line sm:grid-cols-2 sm:divide-x-2 sm:divide-line">
            <div className="space-y-1.5 p-3.5">
              <label className={LBL} htmlFor="bidang">
                Bidang ilmu
              </label>
              <input
                className={INP}
                id="bidang"
                placeholder="Contoh: Pendidikan, Ilmu Tafsir, Manajemen"
                value={bidangIlmu}
                onChange={(e) => setBidangIlmu(e.target.value)}
              />
            </div>
            <div className="space-y-1.5 border-t-2 border-line p-3.5 sm:border-t-0">
              <label className={LBL} htmlFor="lokasi">
                Lokasi penelitian <span className="ml-1 font-normal text-muted">Opsional</span>
              </label>
              <input
                className={INP}
                id="lokasi"
                placeholder="Contoh: SMA Negeri 1 Bandung"
                value={lokasi}
                onChange={(e) => setLokasi(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft overflow-hidden rounded-xl">
          <Kepala nomor="2" judul="Jenis dan metode" sub="Pilih jenis karya dan metode penelitian yang sesuai." />
          <div className="grid lg:grid-cols-5 lg:divide-x-2 lg:divide-line">
            <div className="space-y-1.5 p-3.5 lg:col-span-2">
              <label className={LBL}>Jenis karya</label>
              <div role="radiogroup" aria-label="Jenis karya" className="grid gap-1.5 sm:grid-cols-2">
                {JENIS.map((j) => (
                  <Pilihan key={j} aktip={jenis === j} onClick={() => setJenis(j)}>
                    {j}
                  </Pilihan>
                ))}
              </div>
              <p className="text-[11px] leading-snug text-muted-fg">Judul terpilih akan diarahkan ke jenis karya ini.</p>
            </div>
            <div className="space-y-1.5 border-t-2 border-line p-3.5 lg:col-span-3 lg:border-t-0">
              <label className={LBL}>Metode penelitian</label>
              <div role="radiogroup" aria-label="Metode penelitian" className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                {METODE.map((m) => (
                  <Pilihan key={m} aktip={metode === m} onClick={() => setMetode(m)}>
                    {m}
                  </Pilihan>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-card border-kotak border-line bg-card shadow-soft overflow-hidden rounded-xl">
          <Kepala nomor="3" judul="Pengaturan variabel" sub="Atur jumlah variabel dan peran variabel tambahan jika ada." />
          <div className="grid lg:grid-cols-2 lg:divide-x-2 lg:divide-line">
            <div className="space-y-1.5 p-3.5">
              <label className={LBL}>Jumlah variabel bebas (X)</label>
              <div role="radiogroup" aria-label="Jumlah variabel bebas" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {JUMLAH.map((j) => (
                  <Pilihan key={j} aktip={jumlah === j} onClick={() => setJumlah(j)}>
                    {j}
                  </Pilihan>
                ))}
              </div>
              <p className="text-[11px] leading-snug text-muted-fg">Setiap judul menyertakan 1 variabel terikat (Y).</p>
            </div>
            <div className="space-y-1.5 border-t-2 border-line p-3.5 lg:border-t-0">
              <label className={LBL}>
                Variabel tambahan <span className="ml-1 font-normal text-muted">Opsional</span>
              </label>
              <div className="grid gap-1.5 sm:grid-cols-3">
                {TAMBAHAN.map((t) => (
                  <Centang key={t} aktip={tambahan.includes(t)} onClick={() => toggleTambahan(t)}>
                    {t}
                  </Centang>
                ))}
              </div>
              <p className="text-[11px] leading-snug text-muted-fg">Pilihan ini akan disertakan pada setiap judul.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <span className="flex items-center gap-2 text-xs text-muted-fg">
            <Ikon nama="info" className="size-4 shrink-0 text-muted" />
            Lengkapi topik untuk mulai membuat judul.
            <span className="rounded-full px-2 py-0.5 text-[11px] font-semibold bg-success/10 text-success">
              {`Gratis 3× cari judul — sisa ${sisa}×`}
            </span>
          </span>
          <button className={`${BTN} py-2 h-10 px-5`} disabled={!siap || sibuk} onClick={kirim}>
            <Ikon nama="sparkles" className="size-4" /> Buat 10 Judul <Ikon nama="arrow-right" className="size-4" />
          </button>
        </div>

        <div className="space-y-4">
          {hasil ? (
            <div className="rounded-card border-kotak border-line bg-card shadow-soft p-4">
              <ol className="list-decimal space-y-1.5 pl-5 text-sm text-brand-dark">
                {hasil.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ol>
            </div>
          ) : (
            <div className="rounded-card border-kotak border-line bg-card shadow-soft flex min-h-[300px] flex-col items-center justify-center gap-3 p-10 text-center">
              <Ikon nama="sparkles" className="size-8 text-muted" />
              <p className="text-sm text-muted-fg">Hasil judul akan muncul di sini setelah kamu generate.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
