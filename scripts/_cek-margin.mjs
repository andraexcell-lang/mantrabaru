import fs from 'fs';
for (const [t, f] of [['LIVE', 'docs/live-capture/_dxm/live/word/document.xml'], ['REP', 'docs/live-capture/_dxm/rep/word/document.xml']]) {
  const x = fs.readFileSync(f, 'utf8');
  const sec = x.match(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/g) || [];
  console.log('== ' + t + ' sectPr (' + sec.length + ')');
  sec.forEach((s, i) => console.log(' [' + i + ']', s.replace(/\s+/g, ' ')));
}
for (const [t, f] of [['LIVE', 'docs/live-capture/_dxm/live/word/styles.xml'], ['REP', 'docs/live-capture/_dxm/rep/word/styles.xml']]) {
  const x = fs.readFileSync(f, 'utf8');
  const tabs = [...x.matchAll(/w:pos="(\d+)"/g)].map((m) => m[1]);
  console.log('== ' + t + ' styles.xml pos:', [...new Set(tabs)].join(','), '| docDefaults?', /docDefaults/.test(x), '| panjang', x.length);
}
