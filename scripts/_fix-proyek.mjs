import fs from 'fs';
const p = 'src/app/dashboard/member/proyek/page.js';
const L = fs.readFileSync(p, 'utf8').split(/\r?\n/);
const N = L.length;
if (N < 616) throw new Error('unexpected line count ' + N);

function rep(idx1, from, to) {
  const i = idx1 - 1;
  if (!L[i].includes(from)) throw new Error('not found @' + idx1 + ': ' + from + ' :: ' + L[i]);
  L[i] = L[i].replace(from, to);
}

// 1) Medan date 29 Nov -> 7 Des
rep(457, '29 November 2026', '7 Desember 2026');

// 2) reorder: head(1-204) [item1=PALI item2=Malang item3=Medan item4=MAGELANG] tail(609..)
const head = L.slice(0, 204);
const i1 = L.slice(204, 305); // PALI
const i2 = L.slice(305, 406); // Malang
const i3 = L.slice(406, 507); // Medan
const i4 = L.slice(507, 608); // MAGELANG
const tail = L.slice(608);
const out = [...head, ...i3, ...i1, ...i2, ...i4, ...tail];
fs.writeFileSync(p, out.join('\n'));
console.log('OK proyek lines', N, '->', out.length, '| order i3(Medan),i1(PALI),i2(Malang),i4(MAGELANG)');
