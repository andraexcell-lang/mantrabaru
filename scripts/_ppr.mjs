import fs from 'fs';
const x = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const body = x.slice(x.indexOf('<w:body>'), x.indexOf('</w:body>'));
const re = /<w:p\b[^>]*>[\s\S]*?<\/w:p>/g;
let m; const P = [];
while ((m = re.exec(body))) P.push(m[0]);
const mau = process.argv.slice(2).map(Number);
for (const i of mau) {
  const p = P[i]; if (!p) { console.log(i, '(tidak ada)'); continue; }
  const pPr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  const teks = [...p.matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((z) => z[1]).join('').slice(0, 30);
  console.log('#' + i, '|', pPr.replace(/\s+/g, ' '), '|', JSON.stringify(teks));
}
