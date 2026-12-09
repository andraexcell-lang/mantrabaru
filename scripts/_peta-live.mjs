import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const re = /<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:tbl>[\s\S]*?<\/w:tbl>/g;
let m; const out = [];
let idx = -1;
while ((m = re.exec(body))) {
  const s = m[0];
  if (s.startsWith('<w:tbl')) {
    const baris = (s.match(/<w:tr\b/g) || []).length;
    const pars = (s.match(/<w:p\b/g) || []).length;
    const bidi = (s.match(/<w:bidi\b/g) || []).length;
    out.push(`      [TABEL ${baris} baris, ${pars} par, ${bidi} bidi]`);
    continue;
  }
  idx++;
  const pPr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  const gaya = (pPr.match(/<w:pStyle w:val="([^"]+)"/) || [, ''])[1] || 'Normal';
  const bidi = /<w:bidi\b/.test(pPr) ? 'B' : '-';
  const teks = [...s.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((z) => z[1]).join('').slice(0, 40);
  const numId = (pPr.match(/<w:numId w:val="(\d+)"/) || [, ''])[1];
  out.push(`${String(idx).padStart(5)} ${bidi} ${gaya.padEnd(16)}${numId ? ' num' + numId : '      '} ${teks}`);
}
fs.writeFileSync('docs/live-capture/_peta-live.txt', out.join('\n'), 'utf8');
console.log('baris', out.length, '-> docs/live-capture/_peta-live.txt');
