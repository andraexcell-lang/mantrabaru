import fs from 'node:fs';
import path from 'node:path';

/* ------------------------------------------------------------------ *
 * Loader server-side data pedoman kampus (tangkapan langsung dari
 * mantrariset.com). Berkas ±4,9 MB, jadi dibaca sekali lalu di-cache
 * di globalThis agar tidak dibaca ulang tiap request.
 * HANYA boleh diimpor dari komponen server / server component.
 * ------------------------------------------------------------------ */
const BERKAS = path.join(process.cwd(), 'src', 'data', 'pedoman-live.json');

function muat() {
  if (!globalThis.__MR_PEDOMAN) {
    globalThis.__MR_PEDOMAN = JSON.parse(fs.readFileSync(BERKAS, 'utf8'));
  }
  return globalThis.__MR_PEDOMAN;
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
      logo: k.logo || `/logo-kampus/${k.slug}.png`,
    }))
    .sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
}
