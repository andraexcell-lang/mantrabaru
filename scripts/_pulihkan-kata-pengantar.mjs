import fs from 'node:fs';
const CUR = '.data/db.json';
const BAK = '.data/db.backup-before-refdocx.json';
const cur = JSON.parse(fs.readFileSync(CUR, 'utf8'));
const bak = JSON.parse(fs.readFileSync(BAK, 'utf8'));
const PID = '6f36b7fe-3156-45da-8907-df845d161421';
const pb = bak.proyek.find((x) => x.id === PID);
const hb = pb.depan.halaman.find((x) => x.id === 'd-kata-pengantar');
const pc = cur.proyek.find((x) => x.id === PID);
const hc = pc.depan.halaman.find((x) => x.id === 'd-kata-pengantar');
console.log('sebelum: panjang', hc.konten.length, '| ada MARK', /ZZTEST/.test(hc.konten));
hc.konten = hb.konten;
console.log('sesudah: panjang', hc.konten.length, '| bersih', !/font-weight|text-align|ZZTEST|<ul>|font-family/.test(hc.konten));
// sapu sisa penanda ZZTEST di mana pun
let sapu = 0;
(function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (typeof o[k] === 'string' && o[k].includes('ZZTEST')) { o[k] = o[k].replace(/ZZTEST\d{6}/g, ''); sapu++; } else walk(o[k]); } })(cur);
console.log('penanda ZZTEST disapu dari', sapu, 'field');
fs.writeFileSync(CUR, JSON.stringify(cur, null, 2));
console.log('db.json ditulis ulang.');