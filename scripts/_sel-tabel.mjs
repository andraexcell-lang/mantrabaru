import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
// tandai kedalaman tabel
const tok = /<w:tbl>|<\/w:tbl>|<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:p\/>/g;
let m; const dalam = []; let d = 0;
while ((m = tok.exec(body))) {
  const s = m[0];
  if (s === '<w:tbl>') { d++; continue; }
  if (s === '</w:tbl>') { d--; continue; }
  const pPr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ');
  const gaya = (pPr.match(/w:pStyle w:val="([^"]+)"/) || [, 'Normal'])[1];
  const teks = [...s.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((z) => z[1]).join('').slice(0, 22);
  dalam.push({ d, gaya, ppr: pPr, teks });
}
const dalamTabel = dalam.filter((p) => p.d > 0);
const luar = dalam.filter((p) => p.d === 0);
console.log('par dalam tabel:', dalamTabel.length, '| di luar:', luar.length);
const hit = {};
for (const p of dalamTabel) hit[p.gaya + ' | ' + p.ppr] = (hit[p.gaya + ' | ' + p.ppr] || 0) + 1;
Object.entries(hit).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log('x' + n, k));
console.log('--- contoh 3 par dalam tabel ---');
dalamTabel.slice(0, 3).forEach((p) => console.log(JSON.stringify(p)));
