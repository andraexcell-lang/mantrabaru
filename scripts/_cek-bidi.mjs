import fs from 'fs';
for (const [tag, f] of [['LIVE', 'docs/live-capture/_dxm/live/word/document.xml'], ['REP', 'docs/live-capture/_dxm/rep/word/document.xml']]) {
  let x = '';
  try { x = fs.readFileSync(f, 'utf8'); } catch (e) { console.log(tag, 'tidak ada'); continue; }
  const n = (x.match(/<w:bidi\b/g) || []).length;
  console.log(tag, 'w:bidi =', n);
  const ps = x.split('<w:p>').map((s) => '<w:p>' + s.split('</w:p>')[0]);
  const gaya = {};
  for (const p of ps) {
    if (p.includes('<w:bidi')) {
      const g = (p.match(/<w:pStyle w:val="([^"]+)"/) || [, '(Normal)'])[1];
      gaya[g] = (gaya[g] || 0) + 1;
    }
  }
  console.log(tag, 'per gaya:', JSON.stringify(gaya));
}
