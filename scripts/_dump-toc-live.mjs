import fs from 'fs';
const s = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const ps = s.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
const a = Number(process.argv[2] || 70);
const b = Number(process.argv[3] || 130);
for (let i = a; i < b; i++) {
  const p = ps[i];
  const t = (p.match(/<w:t[^>]*>[\s\S]*?<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('|');
  const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || '-';
  const fc = (p.match(/fldChar w:fldCharType="(\w+)"/) || [])[1] || '';
  const ins = (p.match(/<w:instrText[^>]*>([\s\S]*?)<\/w:instrText>/) || [])[1] || '';
  const dirty = /w:dirty="true"/.test(p) ? 'DIRTY' : '';
  console.log(i, st, fc, dirty, JSON.stringify(ins), JSON.stringify(t.slice(0, 80)));
}
