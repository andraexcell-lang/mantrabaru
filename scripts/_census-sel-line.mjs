import fs from 'fs';
const doc = fs.readFileSync('docs/live-capture/_dxm/live/word/document.xml', 'utf8');
const tbls = doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g) || [];
tbls.forEach((t, i) => {
  const tcs = t.match(/<w:tc>[\s\S]*?<\/w:tc>/g) || [];
  const kolom = (t.match(/<w:gridCol /g) || []).length;
  const lines = new Set();
  tcs.forEach((tc) => {
    const m = tc.match(/<w:spacing [^/]*\/>/);
    if (m) lines.add(m[0]);
  });
  console.log(`tbl${i + 1} kolom=${kolom} sel=${tcs.length} spacing=${[...lines].join(' | ')}`);
});
