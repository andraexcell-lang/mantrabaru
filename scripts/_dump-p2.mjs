import fs from 'fs';
const files = { live: 'docs/live-capture/_dxm/live/word/document.xml', rep: 'docs/live-capture/_dxm/rep/word/document.xml' };
const a = Number(process.argv[2] || 336), b = Number(process.argv[3] || 342);
for (const [nama, f] of Object.entries(files)) {
  const xml = fs.readFileSync(f, 'utf8');
  const ps = [...xml.matchAll(/<w:p\b[^>]*>[\s\S]*?<\/w:p>/g)].map((m) => m[0]);
  console.log('===== ' + nama + ' =====');
  for (let i = a; i <= b && i < ps.length; i++) {
    const t = [...ps[i].matchAll(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g)].map((x) => x[1]).join('');
    const st = (ps[i].match(/<w:pStyle w:val="([^"]+)"/) || [])[1] || '';
    const flags = [];
    if (/<w:drawing/.test(ps[i])) flags.push('DRAWING');
    if (/<w:pict/.test(ps[i])) flags.push('PICT');
    if (/<w:br\b/.test(ps[i])) flags.push('BR');
    console.log(i, '[' + st + ']', flags.join('+'), JSON.stringify(t.slice(0, 60)));
  }
}
