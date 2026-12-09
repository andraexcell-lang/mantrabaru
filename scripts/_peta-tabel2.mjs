import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const body = doc.slice(doc.indexOf('<w:body>'));
const seq = [];
let pi = 0, tblN = 0, depth = 0;
const tok = /<w:tbl>|<\/w:tbl>|<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:p\/>/g;
let m;
while ((m = tok.exec(body))) {
  const s = m[0];
  if (s === '<w:tbl>') { depth += 1; tblN += 1; seq.push({ i: pi, k: `TBL#${tblN}` }); continue; }
  if (s === '</w:tbl>') { depth -= 1; continue; }
  const pr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ').replace(/> </g, '><');
  const t = (s.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').slice(0, 28);
  let tag = 'n';
  if (depth) tag = 'CELL';
  else if (/after="60"/.test(pr)) tag = 'SPACER60';
  else if (/after="120" w:before="120"/.test(pr)) tag = 'PRETBL';
  else if (/after="40" w:before="120"/.test(pr)) tag = 'CAPTION';
  else if (/bidi/.test(pr)) tag = 'BODY';
  seq.push({ i: pi, k: tag, t, pr });
  pi += 1;
}
// tabel N: cetak 4 paragraf sebelum & sesudah tabel (di luar sel)
const tl = seq.filter((x) => String(x.k).startsWith('TBL#'));
tl.forEach((t) => {
  const idx = seq.indexOf(t);
  let before = [], after = [];
  for (let j = idx - 1; j >= 0 && before.length < 4; j--) { if (seq[j].k === 'CELL') break; before.unshift(seq[j]); }
  for (let j = idx + 1; j < seq.length && after.length < 4; j++) { if (seq[j].k === 'CELL') continue; after.push(seq[j]); }
  console.log(`${t.k}`);
  console.log('   BEFORE: ' + before.map((x) => `${x.i}:${x.k}${x.t ? ' "' + x.t + '"' : ''}`).join(' ; '));
  console.log('   AFTER : ' + after.map((x) => `${x.i}:${x.k}${x.t ? ' "' + x.t + '"' : ''}`).join(' ; '));
});
