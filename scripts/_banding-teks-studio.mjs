// Banding TEKS render replika vs LIVE untuk studio 09dbb143 & studio 6f36b7fe.
// Live = docs/live-capture/fresh/dashboard__member__studio__09dbb143-....html
// Replika = docs/live-capture/replika-studio09.txt / replika-studio6f.txt (innerText hasil screenshot).
import fs from 'node:fs';

const dec = (t) => t.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&#x2F;/g, '/');
const bersih = (h) => h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
const mainOf = (h) => { const m = bersih(h).match(/<main\b[^>]*>([\s\S]*?)<\/main>/); return m ? m[1] : bersih(h); };
const teksDariHtml = (h) => dec(mainOf(h).replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const live = teksDariHtml(fs.readFileSync('docs/live-capture/fresh/dashboard__member__studio__09dbb143-751e-4d62-a514-618c1f349816.html', 'utf8'));
const rep09 = fs.readFileSync('docs/live-capture/replika-studio09.txt', 'utf8').replace(/\s+/g, ' ').trim();

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const A = norm(live).split(' '), B = norm(rep09).split(' ');
let i = 0, j = 0; const hl = [], hr = [];
while (i < A.length && j < B.length) {
  if (A[i] === B[j]) { i++; j++; continue; }
  let k = 1; while (k < 40 && i + k < A.length && A[i + k] !== B[j]) k++;
  let m = 1; while (m < 40 && j + m < B.length && B[j + m] !== A[i]) m++;
  if (k <= m) { hl.push(A.slice(i, i + k).join(' ')); i += k; } else { hr.push(B.slice(j, j + m).join(' ')); j += m; }
}
if (i < A.length) hl.push(A.slice(i).join(' '));
if (j < B.length) hr.push(B.slice(j).join(' '));
console.log('live kata:', A.length, '| replika kata:', B.length);
console.log('blok hanya-LIVE:', hl.length, '| blok hanya-REPLIKA:', hr.length);
if (hl.length) console.log('\n-- HANYA-LIVE --\n' + hl.join('\n'));
if (hr.length) console.log('\n-- HANYA-REPLIKA --\n' + hr.join('\n'));
