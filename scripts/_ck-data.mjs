import fs from 'fs';
const pedObj = JSON.parse(fs.readFileSync('src/data/pedoman-live.json', 'utf8'));
const ped = Object.values(pedObj);
const baku = JSON.parse(fs.readFileSync('src/data/pedoman-baku.json', 'utf8'));
const itb = pedObj.itb;
console.log('itb pedoman count', itb.pedoman.length);
const p0 = itb.pedoman[0];
console.log('first pedoman id', p0.id, 'judul', p0.judul, 'jenjang', p0.jenjang);
console.log('varian[0].nama', p0.varian[0].nama);
console.log('varian[0] keys', Object.keys(p0.varian[0]));
console.log('bab0 keys', Object.keys(p0.varian[0].bab[0]));
console.log('bab0', JSON.stringify(p0.varian[0].bab[0]).slice(0, 400));
console.log('bab[1]', JSON.stringify(p0.varian[0].bab[1]).slice(0, 300));
// check peta keys for itb ids
const ids = new Set(itb.pedoman.map((p) => p.id));
const pk = Object.keys(baku.peta).filter((k) => ids.has(k.split('|')[0]));
console.log('itb peta keys in merged:', pk.length);
console.log('sample:', pk.slice(0, 5));
console.log('daftar len', baku.daftar.length, 'jelas len', baku.jelas.length);
// any varian with tata/pelengkap?
let tata = 0, pel = 0, tambahan = 0, bakuFlag = 0, labelPen = 0;
for (const k of ped) for (const p of k.pedoman) for (const v of p.varian) {
  if (v.tata) tata++;
  if (v.pelengkap) pel++;
  for (const b of v.bab) { if (b.tambahan) tambahan++; if (b.baku) bakuFlag++; if (b.labelPenjelasan) labelPen++; for (const s of b.sub || []) { if (s.tambahan) tambahan++; if (s.labelPenjelasan) labelPen++; } }
}
console.log({ tata, pel, tambahan, bakuFlag, labelPen });
