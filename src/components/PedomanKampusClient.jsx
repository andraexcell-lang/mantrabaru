'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Card } from '@/components/Card';
import Ikon from '@/components/Ikon';
import {
  CATATAN_RINGKASAN,
  LABEL_JENIS,
  TEKS_RINCI,
  formatRows,
  jenisOf,
  opsiJurusan,
  urutPedoman,
} from '@/lib/pedoman';

const URUTAN_JENIS = ['skripsi', 'tesis', 'disertasi', 'proposal'];
const KELAS_SELECT =
  'h-10 w-full rounded-lg border border-line bg-card px-3 text-sm text-brand-dark outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20';

const gabung = (...kelas) => kelas.filter(Boolean).join(' ');

/* Kelas tombol PERSIS komponen Button live (variasi primary/secondary). */
const BTN =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans text-sm font-medium transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';
const BTN_UTAMA = `${BTN} bg-brand-blue text-white hover:bg-brand-blue/90 py-2 h-9 px-3.5`;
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

function ItemSub({ s, tingkat }) {
  const [buka, setBuka] = useState(false);
  return (
    <li>
      <button
        type="button"
        onClick={() => setBuka((v) => !v)}
        aria-expanded={buka}
        className={gabung(
          'flex w-full items-start gap-1.5 rounded-md px-1.5 py-1 text-left',
          tingkat > 1
            ? 'hover:bg-brand-blue/[0.06] text-[13px] text-muted-fg'
            : 'text-sm leading-snug hover:bg-brand-blue/[0.06] text-brand-dark',
          buka && 'bg-brand-blue/[0.06]',
        )}
      >
        <Ikon
          nama="chevron-down"
          className={gabung('mt-0.5 size-3.5 shrink-0 text-muted-fg transition-transform', !buka && '-rotate-90')}
        />
        <span className="min-w-0">
          {s.nomor && <span className="mr-1 font-semibold">{s.nomor}</span>}
          {s.judul}
        </span>
      </button>
      {buka && (
        <p
          className={gabung(
            'mx-1.5 mb-1 rounded-md border-l-2 border-brand-blue/40 bg-brand-blue/[0.04] px-2 py-1.5 text-xs leading-relaxed',
            s.penjelasan ? 'text-brand-dark' : 'italic text-muted-fg',
          )}
        >
          {s.penjelasan ?? TEKS_RINCI}
        </p>
      )}
      {!!s.sub?.length && (
        <ul className="ml-3 border-l border-line pl-1.5">
          {s.sub.map((c, i) => (
            <ItemSub key={`${c.judul}-${i}`} s={c} tingkat={tingkat + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

function KartuBab({ bab, urut }) {
  const [buka, setBuka] = useState(false);
  return (
    <Card className="flex min-w-[260px] max-w-[340px] flex-[1_0_260px] snap-start flex-col rounded-xl p-3">
      <div className="border-b border-line pb-2">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-brand-blue">BAB {bab.nomor ?? urut}</p>
        <button
          type="button"
          onClick={() => setBuka((v) => !v)}
          className="text-left font-heading text-[15px] leading-snug text-brand-dark hover:text-brand-blue"
          aria-expanded={buka}
        >
          {bab.judul}
        </button>
        {buka && (
          <p className={gabung('mt-1 text-xs leading-relaxed', bab.penjelasan ? 'text-muted-fg' : 'italic text-muted-fg')}>
            {bab.penjelasan ?? TEKS_RINCI}
          </p>
        )}
      </div>
      {bab.sub?.length ? (
        <ul className="mt-2 space-y-0.5">
          {bab.sub.map((s, i) => (
            <ItemSub key={`${s.judul}-${i}`} s={s} tingkat={1} />
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-xs italic text-muted-fg">Pedoman tidak merinci sub-bab untuk bab ini.</p>
      )}
    </Card>
  );
}

export default function PedomanKampusClient({ kampus }) {
  const [jurusan, setJurusan] = useState('');
  const [jenis, setJenis] = useState('');
  const [metode, setMetode] = useState('');
  const [dokumenId, setDokumenId] = useState('');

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
      <Card className="space-y-3 rounded-xl p-4">
        <p className="flex items-start gap-2 text-sm text-brand-dark">
          <Ikon nama="info" className="mt-0.5 size-4 shrink-0 text-brand-blue" />
          Pedoman resmi {kampus.singkatan || kampus.nama} yang memuat struktur bab belum tersedia di katalog kami.
        </p>
        <p className="text-sm text-muted-fg">
          Kamu tetap bisa membuat proyek dengan struktur baku, atau mengunggah berkas pedoman kampusmu sendiri di
          bagian “Struktur bab” formulir proyek baru — susunan bab &amp; sub-babnya dibaca dari berkas itu.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/dashboard/member/proyek-baru" className={BTN_UTAMA}>
            <Ikon nama="plus" className="size-4" /> Buat proyek biasa
          </Link>
          <Link href="/dashboard/member/proyek-baru" className={BTN_KEDUA}>
            <Ikon nama="file-text" className="size-4" /> Unggah pedoman sendiri
          </Link>
        </div>
      </Card>
    );
  }

  const varian = pilihan ? pilihan.p.varian[pilihan.vi] : null;
  const baris = pilihan ? formatRows(pilihan.p.format) : [];
  const sumber = pilihan ? pilihan.p.urlHalaman ?? pilihan.p.urlDokumen : null;
  const tautan = pilihan
    ? `/dashboard/member/proyek-baru?${new URLSearchParams({
        katalog: kampus.slug,
        p: pilihan.p.id,
        v: String(pilihan.vi),
        ...(jurusan ? { j: jurusan } : {}),
      })}`
    : null;

  return (
    <div className="space-y-4">
      <Card className="grid gap-3 rounded-xl p-3 sm:grid-cols-3">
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
        {dokumenUnik.length > 1 && (
          <div className="sm:col-span-3">
            <Field label={`Dokumen pedoman (${dokumenUnik.length} cocok)`}>
              <select value={dokumenAktif} onChange={(e) => setDokumenId(e.target.value)} className={KELAS_SELECT}>
                {dokumenUnik.map((p) => (
                  <option key={p.id} value={p.id}>
                    {[p.prodi?.join(', ') ?? p.fakultas ?? 'Seluruh kampus', p.jenjang, p.tahun]
                      .filter(Boolean)
                      .join(' · ')}{' '}
                    — {p.judul}
                  </option>
                ))}
              </select>
            </Field>
          </div>
        )}
      </Card>

      {pilihan && varian ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-fg">
              <span className="font-semibold text-brand-dark">{varian.bab.length} bab</span> ·{' '}
              {pilihan.p.fakultas ?? 'Seluruh kampus'}
              {pilihan.p.prodi ? ` (${pilihan.p.prodi.join(', ')})` : ''} · {pilihan.p.jenjang}
              <span className="hidden sm:inline"> · klik sub-bab untuk melihat penjelasannya</span>
            </p>
            {tautan && (
              <Link href={tautan} className={BTN_UTAMA}>
                <Ikon nama="plus" className="size-4" /> Gunakan pedoman ini &amp; buat proyek
              </Link>
            )}
          </div>

          <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
            {varian.bab.map((b, i) => (
              <KartuBab key={`${pilihan.p.id}-${pilihan.vi}-${i}`} bab={b} urut={i + 1} />
            ))}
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
                    <Ikon nama="external-link" className="inline size-3" />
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
                <Ikon nama="info" className="mt-0.5 size-3.5 shrink-0" /> {CATATAN_RINGKASAN}
              </p>
              {tautan && (
                <Link href={tautan} className={BTN_KEDUA_PENUH}>
                  <Ikon nama="plus" className="size-4" /> Gunakan pedoman ini &amp; buat proyek
                </Link>
              )}
            </Card>
          </div>
        </>
      ) : (
        <Card className="rounded-xl p-4 text-sm text-muted-fg">
          Belum ada pedoman berbab untuk pilihan ini. Pilih “Semua / umum” pada Jurusan untuk melihat pedoman yang
          berlaku umum.
        </Card>
      )}
    </div>
  );
}
