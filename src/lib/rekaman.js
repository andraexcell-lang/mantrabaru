import fs from 'node:fs';
import path from 'node:path';

/**
 * Baca potongan HTML halaman publik yang direkam dari live (mantrariset.com).
 * Berkas disimpan di public/rekaman/halaman/<slug>.html oleh scripts/rekam-halaman.mjs.
 *
 * Dipakai agar tampilan + teks halaman replika sama persis dengan live, tanpa
 * harus menyalin ulang markup ke JSX (setiap perubahan live cukup rekam ulang).
 */
export function bacaRekamanHalaman(slug) {
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) return '';
  try {
    return fs.readFileSync(path.join(process.cwd(), 'public', 'rekaman', 'halaman', slug + '.html'), 'utf8');
  } catch {
    return '';
  }
}