// BANDING hasil uji klik: LIVE (docs/uji-live-edge/_hasil) vs REPLIKA (docs/uji-replika-edge/_hasil)
// Bandingkan per halaman: judul/heading, daftar label tombol (hanya-live / hanya-replika),
// dan label yang sama tapi fungsinya berbeda. Keluaran: docs/banding-klik/laporan.md
import fs from 'node:fs';
import path from 'node:path';

const R = (d) => { const o = new Map(); for (const f of fs.readdirSync(d).filter((x) => x.endsWith('.json'))) { const p = JSON.parse(fs.readFileSync(path.join(d, f), 'utf8')); o.set(p.rute, p); } return o; };
const live = R(path.resolve('docs/uji-live-edge/_hasil'));
const rep = R(path.resolve('docs/uji-replika-edge/_hasil'));
const OUT = path.resolve('docs/banding-klik');
fs.mkdirSync(OUT, { recursive: true });

const kat = (f) => {
  if (/^pindah halaman/.test(f)) return 'pindah:' + f.replace('pindah halaman → ', '');
  if (/^membuka dialog/.test(f)) return 'dialog';
  if (/^membuka menu\/popover/.test(f)) return 'popover';
  if (/membuka menu\/dialog\/panel/.test(f)) return 'panel';
  if (/^pesan \(toast\)/.test(f)) return 'toast';
  if (/ganti tema/.test(f)) return 'tema';
  if (/^DOM berubah/.test(f)) return 'dom';
  if (/^tautan keluar/.test(f)) return 'luar';
  if (/proses berat|tidak merespons/.test(f)) return 'berat';
  if (/tidak ada di DOM/.test(f)) return 'hilang';
  if (/tidak bisa diklik/.test(f)) return 'kondisional';
  if (/nonaktif/.test(f)) return 'disabled';
  if (/^DILEWATI/.test(f)) return 'lewat';
  return 'diam';
};
const map = (p) => { const m = new Map(); for (const [t, f] of p.baris) if (!m.has(t)) m.set(t, kat(f)); return m; };

const md = ['# Banding UJI KLIK: LIVE mantrariset.com vs REPLIKA', '', `Dibuat: ${new Date().toISOString()}`, ''];
const ring = [];
const hanyaLiveAll = [], hanyaRepAll = [], bedaFungsiAll = [], judulBedaAll = [];
const rutes = [...live.keys()];
for (const rute of rutes) {
  const L = live.get(rute); const Rp = rep.get(rute);
  if (!Rp) { md.push(`## ${rute}`, '', '_Tidak diuji di replika._', ''); continue; }
  const mL = map(L), mR = map(Rp);
  const hanyaLive = [...mL.keys()].filter((k) => !mR.has(k));
  const hanyaRep = [...mR.keys()].filter((k) => !mL.has(k));
  const bedaFungsi = [...mL.keys()].filter((k) => mR.has(k) && mL.get(k) !== mR.get(k)).map((k) => [k, mL.get(k), mR.get(k)]);
  const judulL = L.info.judul.join(' · '), judulR = Rp.info.judul.join(' · ');
  if (judulL !== judulR) judulBedaAll.push([rute, judulL, judulR]);
  hanyaLiveAll.push(...hanyaLive.map((k) => [rute, k])); hanyaRepAll.push(...hanyaRep.map((k) => [rute, k])); bedaFungsiAll.push(...bedaFungsi.map((x) => [rute, ...x]));
  ring.push([rute, L.jumlahUnik, Rp.jumlahUnik, hanyaLive.length, hanyaRep.length, bedaFungsi.length, judulL !== judulR ? 'YA' : '']);
  md.push(`## ${rute}`, '');
  md.push(`- Heading live    : \`${judulL || '-'}\``);
  md.push(`- Heading replika : \`${judulR || '-'}\`${judulL === judulR ? ' ✅' : ' ⚠️ BEDA'}`);
  md.push(`- Elemen unik: live ${L.jumlahUnik} · replika ${Rp.jumlahUnik}`);
  if (hanyaLive.length) { md.push('', `### Hanya ada di LIVE (${hanyaLive.length}) → replika belum punya`); for (const k of hanyaLive) md.push(`- ${k}  _(${mL.get(k)})_`); }
  if (hanyaRep.length) { md.push('', `### Hanya ada di REPLIKA (${hanyaRep.length}) → tidak ada di live`); for (const k of hanyaRep) md.push(`- ${k}  _(${mR.get(k)})_`); }
  if (bedaFungsi.length) { md.push('', `### Fungsi berbeda (${bedaFungsi.length})`); md.push('| Tombol | live | replika |', '|---|---|---|'); for (const [k, a, b] of bedaFungsi) md.push(`| ${k} | ${a} | ${b} |`); }
  md.push('');
}

const head = [];
head.push('## Tabel ringkas per halaman', '', '| Halaman | unik live | unik replika | hanya live | hanya replika | fungsi beda | heading beda |', '|---|---|---|---|---|---|---|');
for (const r of ring) head.push('| `' + r[0] + '` | ' + r.slice(1).join(' | ') + ' |');
head.push('');

const isi = md.slice(0, 3).concat(['## Rekap temuan', '',
  `- Halaman diuji live: ${live.size} · di replika: ${rep.size}`,
  `- Label **hanya di LIVE** (belum ada di replika): **${hanyaLiveAll.length}**`,
  `- Label **hanya di REPLIKA**: **${hanyaRepAll.length}**`,
  `- Label sama tapi **fungsi beda**: **${bedaFungsiAll.length}**`,
  `- Halaman dengan **heading beda**: **${judulBedaAll.length}**`,
  '', '### Daftar label hanya di LIVE (gabungan)', ...hanyaLiveAll.map(([r, k]) => `- \`${r}\` → ${k}`),
  '', '### Daftar label hanya di REPLIKA (gabungan)', ...hanyaRepAll.map(([r, k]) => `- \`${r}\` → ${k}`),
  '', '### Daftar fungsi beda (gabungan)', ...bedaFungsiAll.map(([r, k, a, b]) => `- \`${r}\` → ${k}: live=${a} / replika=${b}`),
  '', '### Heading beda', ...judulBedaAll.map(([r, a, b]) => `- \`${r}\`:\n    - live: ${a}\n    - replika: ${b}`),
  '']).concat(head).concat(md.slice(3));

fs.writeFileSync(path.join(OUT, 'laporan.md'), isi.join('\n'));
console.log(`Laporan: docs/banding-klik/laporan.md`);
console.log(`hanya-live=${hanyaLiveAll.length} hanya-replika=${hanyaRepAll.length} fungsi-beda=${bedaFungsiAll.length} heading-beda=${judulBedaAll.length}`);
