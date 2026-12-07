// Peta ID server action dari hasil build (.next/static/chunks).
//
// Next.js menuliskan di chunk klien: createServerReference("<ID>", callServer, void 0,
// findSourceMapURL, "<namaAksi>") — jadi nama fungsi aksi bisa dipetakan ke ID-nya.
// ID berubah tiap build, jadi skrip uji tidak boleh menyalin ID secara manual.
//
// Pakai:
//   import { idAksi } from './lib-aksi.mjs';
//   const A_BUAT = idAksi('buatProyekAction');
import fs from 'node:fs';
import path from 'node:path';

let peta = null;

export function petaAksi(akar = '.next/static/chunks') {
  if (peta) return peta;
  peta = new Map();
  if (!fs.existsSync(akar)) return peta;
  const berkas = [];
  (function jelajah(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) jelajah(p);
      else if (e.name.endsWith('.js')) berkas.push(p);
    }
  })(akar);
  for (const f of berkas) {
    const s = fs.readFileSync(f, 'utf8');
    for (const m of s.matchAll(/createServerReference\)?\(\s*"([0-9a-f]{40,})"[\s\S]{0,160}?"([A-Za-z0-9_$]+)"\s*\)/g)) {
      const [, id, nama] = m;
      if (!peta.has(nama)) peta.set(nama, id);
    }
  }
  return peta;
}

export function idAksi(nama, akar) {
  const p = petaAksi(akar);
  const id = p.get(nama);
  if (!id) throw new Error(`ID server action "${nama}" tidak ditemukan di chunk build. Jalankan "npm run build" dulu. Tersedia: ${[...p.keys()].slice(0, 12).join(', ')}…`);
  return id;
}
