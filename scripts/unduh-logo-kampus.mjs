// Unduh logo kampus dari live ke public/logo-kampus/<slug>.png
import fs from 'node:fs';
import path from 'node:path';
import { KAMPUS_LIVE } from '../src/lib/seed/kampus-live.js';

const DIR = path.join(process.cwd(), 'public', 'logo-kampus');
fs.mkdirSync(DIR, { recursive: true });

let ok = 0, lewat = 0, gagal = [];
const antre = [...KAMPUS_LIVE];

async function satu(k) {
  const tujuan = path.join(DIR, `${k.slug}.png`);
  if (fs.existsSync(tujuan) && fs.statSync(tujuan).size > 500) { lewat++; return; }
  for (const ext of ['png', 'webp', 'jpg', 'svg']) {
    try {
      const r = await fetch(`https://mantrariset.com/logo-kampus/${k.slug}.${ext}`);
      if (!r.ok) continue;
      const ct = r.headers.get('content-type') || '';
      if (!/image/.test(ct)) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length < 300) continue;
      fs.writeFileSync(path.join(DIR, `${k.slug}.${ext}`), buf);
      ok++;
      return;
    } catch { /* lanjut */ }
  }
  gagal.push(k.slug);
}

async function pekerja() {
  while (antre.length) {
    const k = antre.shift();
    await satu(k);
  }
}

await Promise.all([pekerja(), pekerja(), pekerja(), pekerja(), pekerja(), pekerja()]);
console.log(`selesai: ${ok} diunduh, ${lewat} sudah ada, ${gagal.length} gagal`);
if (gagal.length) console.log('gagal:', gagal.join(', '));
const file = fs.readdirSync(DIR);
console.log('total berkas di public/logo-kampus:', file.length);