'use client';
/* Komponen Pedoman Kampus — SALINAN SETIA komponen live
 * (chunk page-b91ee34735f1dd60.js / modul 37794 "PedomanKampusClient").
 * Semua kelas, urutan simpul, dan teks disamakan dengan live mantrariset.com. */
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Card } from '@/components/Card';
import Ikon from '@/components/Ikon';
import {
  AWALAN_BAKU,
  AWALAN_BAB_BAKU,
  CATATAN_KERANGKA,
  CATATAN_RINGKASAN,
  CATATAN_TAMBAHAN,
  LABEL_JELAS_UMUM,
  LABEL_JENIS,
  LABEL_JENIS_PENDEK,
  NOTE_JUDUL,
  PENDEKATAN,
  PESAN_TANPA_BAB,
  TAMBAHAN_MANTRA,
  TEKS_RINCI,
  catatanBaku,
  formatRows,
  adalahBagianAkhir,
  jenisJenjang,
  jenisOf,
  kelasGridKartu,
  kunciPeta,
  normJudulBab,
  nomorBabValid,
  opsiJurusan,
  pendekatanDariNama,
  pilihPendekatan,
  ringkasJudul,
  slugPeta,
  urutPedoman,
} from '@/lib/pedoman';

const URUTAN_JENIS = ['skripsi', 'tesis', 'disertasi', 'proposal'];
const KELAS_SELECT =
  'h-10 w-full rounded-lg border border-line bg-card px-3 text-sm text-brand-dark outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20';

const gabung = (...kelas) => kelas.filter(Boolean).join(' ');

/* Kelas tombol PERSIS komponen Button live (cn/twMerge sudah diperhitungkan:
 * h-11 & px-5 dari default tergantikan oleh h-9 / px sesuai className). */
const BTN =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';
const BTN_UTAMA = `${BTN} bg-brand-blue text-white hover:bg-brand-blue/90 py-2 h-9 shrink-0 px-3.5`;
const BTN_UTAMA_KOSONG = `${BTN} bg-brand-blue text-white hover:bg-brand-blue/90 py-2 h-9 px-3.5`;
const BTN_KEDUA = `${BTN} border border-line-kuat bg-card text-brand-dark hover:bg-secondary py-2 h-9 px-3.5`;
const BTN_KEDUA_PENUH = `${BTN} border border-line-kuat bg-card text-brand-dark hover:bg-secondary py-2 h-9 w-full px-3`;

function Field({ label, children }) {
  return (
    <label className="block min-w-0 space-y-1">
      <span className="text-xs font-semibold text-muted-fg">{label}</span>
      {children}
    </label>
  );
}

/* live: N — catatan "Terisi otomatis dari judulmu:". */
function Catatan({ judul, metode }) {
  const baris = catatanBaku(judul, metode);
  if (!baris) return null;
  return (
    <div className="mb-1 ml-6 mr-1.5 rounded-md bg-brand-blue/[0.04] px-2 py-1">
      <p className="text-[11px] font-semibold text-muted-fg">{NOTE_JUDUL}</p>
      <ul>
        {baris.map((t) => (
          <li key={t} className="text-xs italic leading-snug text-muted-fg">
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* live: y — renderer penjelasan. */
function PenjelasanRenderer({ s }) {
  if (s.penjelasan) {
    return (
      <>
        {s.labelPenjelasan && (
          <span
            className={gabung(
              'mb-0.5 block text-[10.5px] font-semibold not-italic',
              s.asalPenjelasan === 'umum' ? 'text-muted-fg' : 'text-brand-blue',
            )}
          >
            {s.labelPenjelasan}
          </span>
        )}
        <span className={s.asalPenjelasan === 'umum' ? 'text-muted-fg' : undefined}>{s.penjelasan}</span>
      </>
    );
  }
  return <>{TEKS_RINCI}</>;
}

/* live: w — item baku (label + penjelasan opsional + catatan). */
function ItemBaku({ label, jelas, metode, labelJelas = LABEL_JELAS_UMUM }) {
  const [buka, setBuka] = useState(false);
  return (
    <li>
      {jelas ? (
        <button
          type="button"
          onClick={() => setBuka((v) => !v)}
          aria-expanded={buka}
          className={gabung(
            'flex w-full items-start gap-1 rounded-md px-1 py-0.5 text-left text-[13px] leading-snug text-muted-fg hover:bg-brand-blue/[0.06]',
            buka && 'bg-brand-blue/[0.06]',
          )}
        >
          <Ikon
            nama="chevron-down"
            ariaHidden={false}
            className={gabung('mt-0.5 size-3.5 shrink-0 transition-transform', !buka && '-rotate-90')}
          />
          <span className="min-w-0 [overflow-wrap:anywhere]">{label}</span>
        </button>
      ) : (
        <span className="flex items-start gap-1.5 px-1 text-[13px] leading-snug text-muted-fg [overflow-wrap:anywhere]">
          <span className="mt-[7px] size-1 shrink-0 rounded-full bg-muted-fg/60" aria-hidden="true" />
          {label}
        </span>
      )}
      {buka && jelas && (
        <p className="mx-1 mb-1 rounded-md border-l-2 border-line bg-brand-blue/[0.03] px-2 py-1.5 text-xs leading-relaxed">
          <PenjelasanRenderer s={{ penjelasan: jelas, asalPenjelasan: 'umum', labelPenjelasan: labelJelas }} />
        </p>
      )}
      {metode && <Catatan judul={label} metode={metode} />}
    </li>
  );
}

/* live: $ — item sub-bab. */
function ItemSub({ s, tingkat, metode }) {
  const [buka, setBuka] = useState(false);
  return (
    <li>
      <button
        type="button"
        onClick={() => setBuka((v) => !v)}
        aria-expanded={buka}
        className={gabung(
          /* cn() live membuang `leading-snug` karena diikuti kelas font-size
           * (text-[..px]) — efek konflik grup font-size↔leading tailwind-merge. */
          'flex w-full items-start gap-1 rounded-md px-1 py-1 text-left hover:bg-brand-blue/[0.06]',
          tingkat > 1 ? 'text-[12.5px] text-muted-fg' : 'text-[13px] text-brand-dark',
          buka && 'bg-brand-blue/[0.06]',
        )}
      >
        <Ikon
          nama="chevron-down"
          ariaHidden={false}
          className={gabung('mt-0.5 size-3.5 shrink-0 text-muted-fg transition-transform', !buka && '-rotate-90')}
        />
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {s.nomor && <span className="mr-1 font-semibold">{s.nomor}</span>}
          {s.judul}
          {s.tambahan && (
            <span
              title={CATATAN_TAMBAHAN}
              className="ml-1.5 inline-block rounded border border-dashed border-amber-500/70 bg-amber-50 px-1.5 py-px align-[1px] text-[10.5px] font-semibold text-amber-800"
            >
              {TAMBAHAN_MANTRA}
            </span>
          )}
        </span>
      </button>
      {buka && (
        <p
          className={gabung(
            'mx-1.5 mb-1 rounded-md border-l-2 border-brand-blue/40 bg-brand-blue/[0.04] px-2 py-1.5 text-xs leading-relaxed',
            s.penjelasan ? 'text-brand-dark' : 'italic text-muted-fg',
          )}
        >
          {s.tambahan && <span className="mb-1 block text-[11px] font-semibold not-italic text-amber-800">{CATATAN_TAMBAHAN}</span>}
          <PenjelasanRenderer s={s} />
        </p>
      )}
      {s.sub?.length ? (
        <ul className="ml-2.5 border-l border-line pl-1">
          {s.sub.map((c, i) => (
            <ItemSub key={`${c.judul}-${i}`} s={c} tingkat={tingkat + 1} metode={metode} />
          ))}
        </ul>
      ) : (
        <Catatan judul={s.judul} metode={metode} />
      )}
    </li>
  );
}

/* live: z — kartu bab. */
function KartuBab({ bab, urut, baku, bakuJelas, metode }) {
  const [buka, setBuka] = useState(false);
  const adaSub = !!bab.sub?.length;
  const tunggal = !!baku && baku.length === 1 && normJudulBab(baku[0]) === normJudulBab(bab.judul);
  const bagianAkhir = adalahBagianAkhir(bab);
  const jmlh = adaSub ? bab.sub.length : baku && !tunggal ? baku.length : 0;
  return (
    <Card className={gabung('flex min-w-0 flex-col rounded-xl p-3', bab.baku && 'border-dashed')}>
      <div className="border-b border-line pb-2">
        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
          <span className="rounded-md bg-brand-blue/10 px-1.5 py-0.5 text-brand-blue">
            {bagianAkhir ? 'Bagian akhir' : `BAB ${bab.nomor && nomorBabValid(bab.nomor) ? bab.nomor.trim() : urut}`}
          </span>
          {bab.baku && (
            <span className="rounded border border-dashed border-line px-1 py-px text-[10px] font-semibold normal-case tracking-normal text-muted-fg">
              Baku
            </span>
          )}
          {jmlh > 0 && (
            <span className="ml-auto text-[10.5px] font-medium normal-case tracking-normal text-muted-fg">{jmlh} sub-bab</span>
          )}
        </p>
        {adaSub ? (
          <button
            type="button"
            onClick={() => setBuka((v) => !v)}
            className="mt-1.5 text-left font-heading text-[14.5px] font-semibold leading-snug text-brand-dark [overflow-wrap:anywhere] hover:text-brand-blue"
            aria-expanded={buka}
          >
            {bab.judul}
          </button>
        ) : (
          <p className="mt-1.5 font-heading text-[14.5px] font-semibold leading-snug text-brand-dark [overflow-wrap:anywhere]">
            {bab.judul}
          </p>
        )}
        {bab.baku && <p className="mt-0.5 text-[11px] italic leading-snug text-muted-fg">{AWALAN_BAB_BAKU}</p>}
        {adaSub && buka && (
          <p className={gabung('mt-1 text-xs leading-relaxed', bab.penjelasan ? 'text-muted-fg' : 'italic text-muted-fg')}>
            <PenjelasanRenderer s={bab} />
          </p>
        )}
      </div>
      {adaSub ? (
        <ul className="mt-2 space-y-0.5">
          {bab.sub.map((s, i) => (
            <ItemSub key={`${s.judul}-${i}`} s={s} tingkat={1} metode={metode} />
          ))}
        </ul>
      ) : (
        <div className="mt-2 space-y-2">
          {bab.penjelasan && (
            <p className="text-xs leading-relaxed text-muted-fg">
              <PenjelasanRenderer s={bab} />
            </p>
          )}
          {bagianAkhir ? null : baku?.length ? (
            <div className="rounded-lg border border-dashed border-line p-2">
              <p className="text-[11px] leading-snug text-muted-fg">
                {tunggal
                  ? 'Pedoman tidak menetapkan sub-bab — bab ini ditulis sebagai satu bagian:'
                  : `${AWALAN_BAKU} ${metode}:`}
              </p>
              <ul className="mt-1 space-y-0.5">
                {baku.map((lbl, i) => (
                  <ItemBaku key={`${lbl}-${i}`} label={lbl} jelas={bakuJelas?.[i] ?? null} metode={metode} />
                ))}
              </ul>
            </div>
          ) : (
            <p className="text-xs italic text-muted-fg">Pedoman tidak merinci sub-bab untuk bab ini.</p>
          )}
        </div>
      )}
    </Card>
  );
}

/* live: C — kerangka Mantra (kampus tanpa pedoman berbab). */
function KerangkaMantra({ km, kampus }) {
  return (
    <section className="space-y-2">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h2 className="font-heading text-[15px] text-brand-dark">
          Kerangka {LABEL_JENIS_PENDEK[km.jenis] ?? km.jenis} yang paling banyak dipakai mahasiswa {kampus} di Mantra
        </h2>
        <span className="text-xs text-muted-fg">
          dipakai {km.mahasiswa} mahasiswa ({km.porsi}%){km.metode.length ? ` · ${km.metode.join(', ')}` : ''}
        </span>
      </div>
      <p className="flex items-start gap-1.5 rounded-lg border border-dashed border-line px-2.5 py-1.5 text-xs text-muted-fg">
        <Ikon nama="info" ariaHidden={false} className="mt-0.5 size-3.5 shrink-0" /> {CATATAN_KERANGKA}
      </p>
      <div className={kelasGridKartu(km.bab.length)}>
        {km.bab.map((b, i) => (
          <Card key={`${b.judul}-${i}`} className="flex min-w-0 flex-col rounded-xl border-dashed p-3">
            <div className="border-b border-line pb-2">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide">
                <span className="rounded-md bg-brand-blue/10 px-1.5 py-0.5 text-brand-blue">BAB {i + 1}</span>
                {b.sub.length > 0 && (
                  <span className="ml-auto text-[10.5px] font-medium normal-case tracking-normal text-muted-fg">
                    {b.sub.length} sub-bab
                  </span>
                )}
              </p>
              <p className="mt-1.5 font-heading text-[14.5px] font-semibold leading-snug text-brand-dark [overflow-wrap:anywhere]">
                {b.judul}
              </p>
            </div>
            {b.sub.length ? (
              <ul className="mt-2 space-y-0.5">
                {b.sub.map((lbl, j) => (
                  <ItemBaku
                    key={`${lbl}-${j}`}
                    label={lbl}
                    jelas={b.jelas?.[j] ?? null}
                    metode=""
                    labelJelas="Penjelasan umum Mantra — bukan dari pedoman kampus"
                  />
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs italic text-muted-fg">Sub-bab bab ini berbeda-beda antarmahasiswa.</p>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}

/* live: E — keterangan tata letak & bagian tambahan varian. */
function VarianTambahan({ varian }) {
  const awal = varian.pelengkap?.awal ?? [];
  const akhir = varian.pelengkap?.akhir ?? [];
  if (!varian.tata && !awal.length && !akhir.length) return null;
  return (
    <div className="flex items-start gap-2 rounded-xl border border-brand-blue/20 bg-brand-blue/[0.04] px-3 py-2 text-xs leading-relaxed text-brand-dark">
      <Ikon nama="info" ariaHidden={false} className="mt-0.5 size-3.5 shrink-0 text-brand-blue" />
      <div className="min-w-0 space-y-1">
        {varian.tata && <p>{varian.tata}</p>}
        {(awal.length > 0 || akhir.length > 0) && (
          <p className="text-muted-fg">
            Bukan bab — disusun saat ekspor (sampul, halaman awal, daftar pustaka) atau kamu lengkapi sendiri:
            {awal.length > 0 && (
              <>
                {' '}
                <span className="font-semibold">bagian awal</span> ({ringkasJudul(awal)})
              </>
            )}
            {awal.length > 0 && akhir.length > 0 && ';'}
            {akhir.length > 0 && (
              <>
                {' '}
                <span className="font-semibold">bagian akhir</span> ({ringkasJudul(akhir)})
              </>
            )}
            .
          </p>
        )}
      </div>
    </div>
  );
}

export default function PedomanKampusClient({ kampus, baku }) {
  const [jurusan, setJurusan] = useState('');
  const [jenis, setJenis] = useState('');
  const [metode, setMetode] = useState('');
  const [dokumenId, setDokumenId] = useState('');
  const [pendekatan, setPendekatan] = useState('Kuantitatif');

  const opsi = useMemo(() => opsiJurusan(kampus.pedoman), [kampus.pedoman]);

  const semuaVarian = useMemo(
    () =>
      urutPedoman(kampus.pedoman, jurusan).flatMap((p) =>
        p.varian.map((v, vi) => ({ p, vi, jenis: jenisOf(p, v), metode: v.nama })),
      ),
    [kampus.pedoman, jurusan],
  );

  const jenisTersedia = URUTAN_JENIS.filter((j) => semuaVarian.some((x) => x.jenis === j));
  const jenisAktif = jenis && jenisTersedia.includes(jenis) ? jenis : jenisTersedia[0] ?? '';

  const perJenis = semuaVarian.filter((x) => x.jenis === jenisAktif);
  const daftarMetode = [...new Set(perJenis.map((x) => x.metode))];
  const metodeAktif = daftarMetode.includes(metode) ? metode : daftarMetode[0] ?? '';

  const perMetode = perJenis.filter((x) => x.metode === metodeAktif);
  const dokumenUnik = [...new Map(perMetode.map((x) => [x.p.id, x.p])).values()];
  const dokumenAktif = dokumenUnik.some((p) => p.id === dokumenId) ? dokumenId : dokumenUnik[0]?.id ?? '';

  const pilihan = perMetode.find((x) => x.p.id === dokumenAktif) ?? null;

  if (kampus.pedoman.length === 0) {
    return (
      <div className="space-y-4">
        <Card className="space-y-3 rounded-xl p-4">
          <p className="flex items-start gap-2 text-sm text-brand-dark">
            <Ikon nama="info" ariaHidden={false} className="mt-0.5 size-4 shrink-0 text-brand-blue" />
            Pedoman resmi {kampus.singkatan || kampus.nama} yang memuat struktur bab belum tersedia di katalog kami.
          </p>
          <p className="text-sm text-muted-fg">
            Kamu tetap bisa membuat proyek dengan struktur baku, atau mengunggah berkas pedoman kampusmu sendiri di
            bagian “Struktur bab” formulir proyek baru — susunan bab &amp; sub-babnya dibaca dari berkas itu.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/member/proyek-baru" className={BTN_UTAMA_KOSONG}>
              <Ikon nama="plus" ariaHidden={false} className="size-4" /> Buat proyek biasa
            </Link>
            <Link href="/dashboard/member/proyek-baru" className={BTN_KEDUA}>
              <Ikon nama="file-text" ariaHidden={false} className="size-4" /> Unggah pedoman sendiri
            </Link>
          </div>
        </Card>
        {kampus.kerangkaMantra?.map((km, i) => (
          <KerangkaMantra key={i} km={km} kampus={kampus.singkatan || kampus.nama} />
        ))}
      </div>
    );
  }

  const varian = pilihan ? pilihan.p.varian[pilihan.vi] : null;
  const baris = pilihan ? formatRows(pilihan.p.format) : [];
  const sumber = pilihan ? pilihan.p.urlHalaman ?? pilihan.p.urlDokumen : null;
  const murniNama = !!varian && !pendekatanDariNama(varian.nama);
  const pendekatanEfektif = varian ? pilihPendekatan(varian.nama, pendekatan) : '';
  const indeks =
    pilihan && varian
      ? baku.peta[kunciPeta(pilihan.p.id, pilihan.vi, slugPeta(jenisJenjang(pilihan.p.jenjang), pendekatanEfektif))]
      : undefined;
  const tautan = pilihan
    ? `/dashboard/member/proyek-baru?${new URLSearchParams({
        katalog: kampus.slug,
        p: pilihan.p.id,
        v: String(pilihan.vi),
        ...(jurusan ? { j: jurusan } : {}),
        ...(murniNama ? { m: pendekatanEfektif } : {}),
      })}`
    : null;

  return (
    <div className="space-y-4">
      <Card className={gabung('grid gap-3 rounded-xl p-3', murniNama ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3')}>
        <Field label="Jurusan">
          <select value={jurusan} onChange={(e) => setJurusan(e.target.value)} className={KELAS_SELECT}>
            <option value="">Semua / umum</option>
            {[...new Set(opsi.map((o) => o.grup))].map((grup) => (
              <optgroup key={grup} label={grup}>
                {opsi
                  .filter((o) => o.grup === grup)
                  .map((o) => (
                    <option key={o.nilai} value={o.nilai}>
                      {o.label}
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field label="Jenis">
          <select
            value={jenisAktif}
            onChange={(e) => setJenis(e.target.value)}
            className={KELAS_SELECT}
            disabled={!jenisTersedia.length}
          >
            {jenisTersedia.map((j) => (
              <option key={j} value={j}>
                {LABEL_JENIS[j]}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Metode">
          <select
            value={metodeAktif}
            onChange={(e) => setMetode(e.target.value)}
            className={KELAS_SELECT}
            disabled={!daftarMetode.length}
          >
            {daftarMetode.map((mt) => (
              <option key={mt} value={mt}>
                {mt}
              </option>
            ))}
          </select>
        </Field>
        {murniNama && (
          <Field label="Pendekatan penelitianmu">
            <select value={pendekatanEfektif} onChange={(e) => setPendekatan(e.target.value)} className={KELAS_SELECT}>
              {PENDEKATAN.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </Field>
        )}
        {dokumenUnik.length > 1 && (
          <div className={murniNama ? 'sm:col-span-2 lg:col-span-4' : 'sm:col-span-3'}>
            <Field label={`Dokumen pedoman (${dokumenUnik.length} cocok)`}>
              <select value={dokumenAktif} onChange={(e) => setDokumenId(e.target.value)} className={KELAS_SELECT}>
                {dokumenUnik.map((p) => (
                  <option key={p.id} value={p.id}>
                    {[p.prodi?.join(', ') ?? p.fakultas ?? 'Seluruh kampus', p.jenjang, p.tahun]
                      .filter(Boolean)
                      .join(' · ')} — {p.judul}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        )}
      </Card>

      {pilihan && varian ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:flex-nowrap">
            <p className="min-w-0 flex-1 text-sm text-muted-fg">
              <span className="font-semibold text-brand-dark">{varian.bab.length} bab</span> ·{' '}
              {pilihan.p.fakultas ?? 'Seluruh kampus'}
              {pilihan.p.prodi ? ` (${pilihan.p.prodi.join(', ')})` : ''} · {pilihan.p.jenjang}
              <span className="hidden sm:inline"> · klik sub-bab untuk melihat penjelasannya</span>
            </p>
            {tautan && (
              <Link href={tautan} className={BTN_UTAMA}>
                <Ikon nama="plus" ariaHidden={false} className="size-4" /> Gunakan pedoman ini &amp; buat proyek
              </Link>
            )}
          </div>

          <VarianTambahan varian={varian} />

          <div className={kelasGridKartu(varian.bab.length)}>
            {varian.bab.map((b, i) => {
              const l = indeks ? indeks[i] : null;
              return (
                <KartuBab
                  key={`${pilihan.p.id}-${pilihan.vi}-${i}`}
                  bab={b}
                  urut={i + 1}
                  baku={l == null ? null : baku.daftar[l]}
                  bakuJelas={l == null ? null : baku.jelas?.[l]}
                  metode={pendekatanEfektif}
                />
              );
            })}
          </div>

          <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <Card className="rounded-xl p-3">
              <h2 className="font-heading text-[15px] text-brand-dark">Format penulisan</h2>
              {baris.length ? (
                <dl className="mt-2 grid gap-x-4 gap-y-1.5 text-sm sm:grid-cols-[max-content_minmax(0,1fr)]">
                  {baris.map((d) => (
                    <div key={d.label} className="contents">
                      <dt className="text-xs font-semibold text-muted-fg sm:pt-0.5">{d.label}</dt>
                      <dd className="text-brand-dark">{d.nilai}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-2 text-sm text-muted-fg">
                  Pedoman ini tidak merinci format penulisan; proyekmu memakai format baku.
                </p>
              )}
            </Card>

            <Card className="space-y-2 rounded-xl p-3 text-sm">
              <p className="text-muted-fg">
                Sumber:{' '}
                {sumber ? (
                  <a
                    href={sumber}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    className="font-semibold text-brand-blue hover:underline"
                  >
                    {pilihan.p.judul}
                    {pilihan.p.tahun ? ` (${pilihan.p.tahun})` : ''}{' '}
                    <Ikon nama="external-link" ariaHidden={false} className="inline size-3" />
                  </a>
                ) : (
                  <span className="font-semibold text-brand-dark">
                    {pilihan.p.judul}
                    {pilihan.p.tahun ? ` (${pilihan.p.tahun})` : ''}
                  </span>
                )}
                {varian.halaman ? <span className="block text-xs">{varian.halaman}</span> : null}
              </p>
              <p className="flex items-start gap-1.5 text-xs text-muted-fg">
                <Ikon nama="info" ariaHidden={false} className="mt-0.5 size-3.5 shrink-0" /> {CATATAN_RINGKASAN}
              </p>
              {tautan && (
                <Link href={tautan} className={BTN_KEDUA_PENUH}>
                  <Ikon nama="plus" ariaHidden={false} className="size-4" /> Gunakan pedoman ini &amp; buat proyek
                </Link>
              )}
            </Card>
          </div>
        </>
      ) : (
        <Card className="rounded-xl p-4 text-sm text-muted-fg">{PESAN_TANPA_BAB}</Card>
      )}
    </div>
  );
}
