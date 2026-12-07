import fs from 'node:fs';
import path from 'node:path';

/* ------------------------------------------------------------------ *
 * Loader server-side data pedoman kampus (tangkapan langsung dari
 * mantrariset.com). Berkas ±4,9 MB, jadi dibaca sekali lalu di-cache
 * di globalThis agar tidak dibaca ulang tiap request.
 * HANYA boleh diimpor dari komponen server / server component.
 * ------------------------------------------------------------------ */
const BERKAS = path.join(process.cwd(), 'src', 'data', 'pedoman-live.json');
const BERKAS_BAKU = path.join(process.cwd(), 'src', 'data', 'pedoman-baku.json');
const BERKAS_KATALOG = path.join(process.cwd(), 'src', 'data', 'kampus-index.json');

function muat() {
  if (!globalThis.__MR_PEDOMAN) {
    globalThis.__MR_PEDOMAN = JSON.parse(fs.readFileSync(BERKAS, 'utf8'));
  }
  return globalThis.__MR_PEDOMAN;
}

/** Struktur baku (prop `baku` live): { daftar, jelas, peta }. Dicache global. */
export function bakuPedoman() {
  if (!globalThis.__MR_BAKU) {
    globalThis.__MR_BAKU = JSON.parse(fs.readFileSync(BERKAS_BAKU, 'utf8'));
  }
  return globalThis.__MR_BAKU;
}

/** Katalog kampus (halaman indeks) — 254 entri, urutan persis prop live. */
export function katalogKampus() {
  if (!globalThis.__MR_KATALOG) {
    globalThis.__MR_KATALOG = JSON.parse(fs.readFileSync(BERKAS_KATALOG, 'utf8'));
  }
  return globalThis.__MR_KATALOG;
}

/** Semua kampus (objek berindeks slug). */
export function semuaKampusPedoman() {
  return muat();
}

/** Satu kampus lengkap dengan daftar pedomannya. */
export function kampusPedoman(slug) {
  return muat()[slug] || null;
}

/** Daftar kampus untuk halaman katalog — bentuk PERSIS prop live:
 *  {slug,nama,singkatan,kota,punyaPedoman,logo}, urut abjad nama (id-ID). */
export function daftarKampusPedoman() {
  return Object.values(muat())
    .map((k) => ({
      slug: k.slug,
      nama: k.nama,
      singkatan: k.singkatan || '',
      kota: k.kota || '',
      punyaPedoman: Array.isArray(k.pedoman) && k.pedoman.length > 0,
      kerangkaMantra: Array.isArray(k.kerangkaMantra) && k.kerangkaMantra.length > 0,
      logo: k.logo || `/logo-kampus/${k.slug}.png`,
    }))
    .sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
}
