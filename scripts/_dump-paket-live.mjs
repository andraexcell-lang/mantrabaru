import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const out = [];
const w = (s) => out.push(s);

w('==== SEMUA DRAWING (ringkas) ====');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>/g) || [];
paras.forEach((p, i) => {
  if (!/<w:drawing>/.test(p)) return;
  const pr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ').replace(/> </g, '><');
  const d = p.match(/<w:drawing>[\s\S]*?<\/w:drawing>/)[0];
  const ext = d.match(/<wp:extent[^>]*>/)[0];
  const rid = (d.match(/r:embed="([^"]+)"/) || [])[1];
  const did = (d.match(/<wp:docPr[^>]*>/) || [])[0];
  const cid = (d.match(/<pic:cNvPr[^>]*>/) || [])[0];
  w(`#${i} rid=${rid} ${ext} | ${did} | ${cid} | ${pr}`);
});

w('\n==== FILES DI live/word ====');
w(fs.readdirSync(B).join(' '));
w('\n==== document.xml.rels ====');
w(fs.readFileSync(B + '_rels/document.xml.rels', 'utf8'));
w('\n==== settings.xml ====');
w(fs.readFileSync(B + 'settings.xml', 'utf8'));
w('\n==== styles.xml ====');
w(fs.readFileSync(B + 'styles.xml', 'utf8'));
w('\n==== numbering.xml (2000 char) ====');
w(fs.readFileSync(B + 'numbering.xml', 'utf8').slice(0, 2000));
w('\n==== [Content_Types].xml ====');
w(fs.readFileSync('docs/live-capture/_dxm/live/[Content_Types].xml', 'utf8'));

fs.writeFileSync('docs/live-capture/_dump-paket-live.txt', out.join('\n'));
console.log('ok', out.length);
