import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const out = [];
const w = (s) => { out.push(s); console.log(s); };

w('==== SECTPR ====');
const sect = doc.match(/<w:sectPr\b[\s\S]*?<\/w:sectPr>/g) || [];
sect.forEach((s, i) => w(`-- sect ${i} --\n${s}`));

w('\n==== HEADING PPR (pertama tiap gaya) ====');
const paras = doc.match(/<w:p>[\s\S]*?<\/w:p>|<w:p\/>/g) || [];
const seen = new Set();
for (const p of paras) {
  const st = (p.match(/w:pStyle w:val="([^"]+)"/) || [])[1];
  if (!st || seen.has(st)) continue;
  seen.add(st);
  const pr = (p.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0];
  w(`-- ${st} --\n${pr}`);
}

w('\n==== FOOTERS ====');
for (const f of ['footer1.xml','footer2.xml','footer3.xml']) {
  w(`-- ${f} --\n` + fs.readFileSync(B + f, 'utf8'));
}

w('\n==== DRAWING (pertama) ====');
const dr = doc.match(/<w:drawing>[\s\S]*?<\/w:drawing>/g) || [];
if (dr[0]) w(dr[0]);

w('\n==== TABEL PERTAMA (tblPr + baris pertama) ====');
const tbl = (doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/) || [])[0] || '';
w((tbl.match(/<w:tblPr>[\s\S]*?<\/w:tblPr>/) || [''])[0]);
w((tbl.match(/<w:tblGrid>[\s\S]*?<\/w:tblGrid>/) || [''])[0]);
const tr = tbl.match(/<w:tr>[\s\S]*?<\/w:tr>/g) || [];
w('-- tr pertama (2 tc) --');
w((tbl.match(/<w:tr>[\s\S]*?<\/w:tr>/) || [''])[0].slice(0, 2500));
// semua tblGrid
w('\n==== SEMUA TBLGRID ====');
(doc.match(/<w:tbl>[\s\S]*?<\/w:tbl>/g) || []).forEach((t, i) => {
  const g = (t.match(/<w:tblGrid>[\s\S]*?<\/w:tblGrid>/) || [''])[0];
  const cols = (g.match(/w:w="(\d+)"/g) || []).join(' ');
  w(`tbl${i + 1}: ${cols}`);
});

fs.writeFileSync('docs/live-capture/_dump-live-parts.txt', out.join('\n'));
