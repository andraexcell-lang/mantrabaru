import fs from 'fs';
const B = 'docs/live-capture/_dxm/live/word/';
const doc = fs.readFileSync(B + 'document.xml', 'utf8');
const body = doc.slice(doc.indexOf('<w:body>'));
const out = [];
let pi = 0;
const tok = /<w:tbl>|<w:p\b[^>]*>[\s\S]*?<\/w:p>|<w:p\/>/g;
let m;
let tblN = 0;
while ((m = tok.exec(body))) {
  const s = m[0];
  if (s === '<w:tbl>') { tblN += 1; out.push({ i: pi, k: 'TBL', v: `#${tblN}` }); continue; }
  const st = (s.match(/w:pStyle w:val="([^"]+)"/) || [])[1] || 'Normal';
  const pr = (s.match(/<w:pPr>[\s\S]*?<\/w:pPr>/) || [''])[0].replace(/\s+/g, ' ').replace(/> </g, '><');
  let tag = 'P';
  if (/w:bidi/.test(pr)) tag += 'B';
  if (/after="60"/.test(pr) && !/line=/.test(pr)) tag = 'SPACER60';
  if (/after="120" w:before="120"/.test(pr)) tag = 'PRETBL';
  if (/framePr/.test(pr)) tag = 'FRAME';
  if (/sectPr/.test(pr)) tag = 'SECT';
  const t = (s.match(/<w:t(?:\s[^>]*)?>([\s\S]*?)<\/w:t>/g) || []).map((x) => x.replace(/<[^>]+>/g, '')).join('').slice(0, 40);
  out.push({ i: pi, k: tag, v: `${st} ${t}` });
  pi += 1;
}
// cetak konteks antar tabel
let buf = [];
out.forEach((o, idx) => {
  if (o.k === 'TBL') {
    buf.push('   >>> ' + out.slice(Math.max(0, idx - 3), idx + 4).map((x) => (x.k === 'TBL' ? `[[TBL${x.v}]]` : `${x.i}:${x.k}${x.v ? ' ' + x.v : ''}`)).join(' | '));
  }
});
console.log(buf.join('\n'));
console.log('\n--- total paragraf:', pi, ' tabel:', tblN);
// hitung tag
const hit = {};
out.forEach((o) => { hit[o.k] = (hit[o.k] || 0) + 1; });
console.log(JSON.stringify(hit));
